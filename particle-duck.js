import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

function sampleDuck(model, count) {
    let mesh;
    model.traverseVisible((object) => {
        if (!mesh && object.isMesh && object.geometry.hasAttribute('position')) mesh = object;
    });
    if (!mesh) throw new Error('Duck.glb does not contain a visible mesh.');

    const sampler = new MeshSurfaceSampler(mesh).build();
    const bounds = new THREE.Box3().setFromObject(mesh);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const longestSide = Math.max(size.x, size.y, size.z);
    if (!(longestSide > 0) || !(sampler.distribution.at(-1) > 0)) {
        throw new Error('Duck.glb has no surface to sample.');
    }
    const scale = 2.9 / longestSide;
    const normalMatrix = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
    const map = mesh.material.map;
    let texture;
    if (map?.image && mesh.geometry.hasAttribute('uv')) {
        const image = map.image;
        const scratch = document.createElement('canvas');
        scratch.width = image.width;
        scratch.height = image.height;
        const ctx = scratch.getContext('2d');
        ctx.drawImage(image, 0, 0, scratch.width, scratch.height);
        texture = ctx.getImageData(0, 0, scratch.width, scratch.height);
        map.updateMatrix();
    }

    const position = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const color = new THREE.Color();
    const texel = new THREE.Color();
    const uv = new THREE.Vector2();
    const light = new THREE.Vector3(.5, .9, .8).normalize();
    const home = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
        sampler.sample(position, normal, undefined, uv);
        position.applyMatrix4(mesh.matrixWorld).sub(center).multiplyScalar(scale).toArray(home, i * 3);
        normal.applyNormalMatrix(normalMatrix);
        color.copy(mesh.material.color);
        if (texture) {
            map.transformUv(uv);
            const x = THREE.MathUtils.clamp(Math.floor(uv.x * texture.width), 0, texture.width - 1);
            const y = THREE.MathUtils.clamp(Math.floor(uv.y * texture.height), 0, texture.height - 1);
            const pixel = (y * texture.width + x) * 4;
            const { data } = texture;
            texel.setRGB(data[pixel] / 255, data[pixel + 1] / 255, data[pixel + 2] / 255, THREE.SRGBColorSpace);
            color.multiply(texel);
        }
        color.multiplyScalar(.36 + .78 * Math.max(0, normal.dot(light))).toArray(colors, i * 3);
        seeds[i] = Math.random();
    }
    return { home, colors, seeds };
}

export async function showParticleDuck(canvas) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    const count = matchMedia('(pointer: coarse)').matches ? 8500 : 14000;
    let sample;
    try {
        const { scene: model } = await new GLTFLoader().loadAsync(canvas.dataset.src);
        try {
            sample = sampleDuck(model, count);
        } finally {
            model.traverse((object) => {
                if (!object.isMesh) return;
                object.geometry.dispose();
                for (const material of [object.material].flat()) {
                    material.map?.image?.close?.();
                    material.map?.dispose();
                    material.dispose();
                }
            });
        }
    } catch (error) {
        renderer.dispose();
        throw error;
    }

    const { home, colors, seeds } = sample;
    const pointData = new THREE.BufferAttribute(home.slice(), 3).setUsage(THREE.DynamicDrawUsage);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', pointData);
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('seed', new THREE.BufferAttribute(seeds, 1));
    const material = new THREE.ShaderMaterial({
        vertexColors: true,
        transparent: true,
        uniforms: { diameter: { value: 2 }, time: { value: 0 }, drift: { value: 1 } },
        vertexShader: `
            attribute float seed;
            uniform float diameter, time, drift;
            varying vec3 particleColor;
            void main() {
                vec3 phase = vec3(seed * 123.0, seed * 76.0, seed * 218.0);
                vec3 offset = sin(phase + time * vec3(1.7, 2.3, 1.2)) * .008 * drift;
                vec4 view = modelViewMatrix * vec4(position + offset, 1.0);
                gl_Position = projectionMatrix * view;
                gl_PointSize = clamp(diameter * mix(.65, 1.35, seed) * (4.8 / -view.z), 1.0, 48.0);
                particleColor = color;
            }
        `,
        fragmentShader: `
            varying vec3 particleColor;
            void main() {
                float opacity = 1.0 - smoothstep(.29, .5, length(gl_PointCoord - .5));
                if (opacity < .05) discard;
                gl_FragColor = vec4(particleColor, opacity);
                #include <colorspace_fragment>
            }
        `,
    });
    const duck = new THREE.Points(geometry, material);
    duck.frustumCulled = false;
    const scene = new THREE.Scene();
    scene.add(duck);

    const camera = new THREE.PerspectiveCamera(44, 1, .1, 50);
    camera.position.set(0, .35, 4.8);
    const orbit = new OrbitControls(camera, canvas);
    orbit.enablePan = false;
    orbit.enableZoom = false;
    canvas.style.touchAction = 'pan-y';

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = new THREE.Vector2();
    const raycaster = new THREE.Raycaster();
    const inverse = new THREE.Matrix4();
    const velocity = new Float32Array(home.length);
    let hovering = false, dragging = false, settling = false;
    let visible = false, last = 0, elapsed = 0;

    canvas.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return;
        const box = canvas.getBoundingClientRect();
        hovering = event.clientX >= box.left && event.clientX < box.right &&
            event.clientY >= box.top && event.clientY < box.bottom;
        pointer.set(2 * (event.clientX - box.left) / box.width - 1, 1 - 2 * (event.clientY - box.top) / box.height);
    });
    canvas.addEventListener('pointerleave', () => { hovering = false; });
    canvas.addEventListener('pointercancel', () => { hovering = false; });
    orbit.addEventListener('start', () => { dragging = true; });
    orbit.addEventListener('end', () => { dragging = false; });
    orbit.addEventListener('change', () => {
        if (reducedMotion.matches) renderer.render(scene, camera);
    });

    function simulate(dt, push) {
        const p = pointData.array;
        const damping = Math.exp(-7 * dt);
        const radius = 110 * 2 * camera.position.length() *
            Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) / canvas.clientHeight;
        if (push) {
            camera.updateMatrixWorld();
            duck.updateMatrixWorld();
            // The pointer pushes along a camera ray, expressed in the duck's local space.
            raycaster.setFromCamera(pointer, camera);
            raycaster.ray.applyMatrix4(inverse.copy(duck.matrixWorld).invert());
        }
        const { origin: o, direction: d } = raycaster.ray;
        settling = false;
        for (let i = 0; i < p.length; i += 3) {
            let fx = 55 * (home[i] - p[i]);
            let fy = 55 * (home[i + 1] - p[i + 1]);
            let fz = 55 * (home[i + 2] - p[i + 2]);
            if (push) {
                const x = p[i] - o.x, y = p[i + 1] - o.y, z = p[i + 2] - o.z;
                const depth = x * d.x + y * d.y + z * d.z;
                const rx = x - d.x * depth, ry = y - d.y * depth, rz = z - d.z * depth;
                const dist2 = rx * rx + ry * ry + rz * rz;
                if (dist2 < radius * radius && depth > 0) {
                    const distance = Math.sqrt(dist2);
                    const force = 57 * (1 - distance / radius) ** 2 / Math.max(distance, .008);
                    fx += force * (rx + .6 * (d.y * rz - d.z * ry));
                    fy += force * (ry + .6 * (d.z * rx - d.x * rz));
                    fz += force * (rz + .6 * (d.x * ry - d.y * rx));
                }
            }
            velocity[i] = (velocity[i] + fx * dt) * damping;
            velocity[i + 1] = (velocity[i + 1] + fy * dt) * damping;
            velocity[i + 2] = (velocity[i + 2] + fz * dt) * damping;
            for (let axis = i; axis < i + 3; axis++) {
                p[axis] += velocity[axis] * dt;
                if (Math.abs(p[axis] - home[axis]) > .0001 || Math.abs(velocity[axis]) > .0001) settling = true;
            }
        }
        if (!settling && !push) {
            p.set(home);
            velocity.fill(0);
        }
        pointData.needsUpdate = true;
    }

    function animate(now) {
        const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0;
        last = now;
        elapsed += dt;
        duck.rotation.y = Math.sin(elapsed * .75) * .32;
        duck.position.y = Math.sin(elapsed * 1.3) * .06;
        material.uniforms.time.value = elapsed;
        const push = hovering && !dragging;
        if (dt && (push || settling)) simulate(dt, push);
        renderer.render(scene, camera);
    }

    function resize() {
        const { clientWidth: width, clientHeight: height } = canvas;
        if (!width || !height) return;
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(22)) / Math.min(1, camera.aspect)));
        camera.updateProjectionMatrix();
        material.uniforms.diameter.value = (count < 10000 ? 1.7 : 2) * renderer.getPixelRatio();
        renderer.render(scene, camera);
    }

    function syncAnimation() {
        last = 0;
        const animateDuck = visible && !document.hidden && !reducedMotion.matches;
        if (!animateDuck) hovering = false;
        renderer.setAnimationLoop(animateDuck ? animate : null);
    }

    function syncMotionPreference() {
        material.uniforms.drift.value = reducedMotion.matches ? 0 : 1;
        if (reducedMotion.matches) {
            duck.position.y = 0;
            duck.rotation.y = 0;
            pointData.array.set(home);
            pointData.needsUpdate = true;
            velocity.fill(0);
            settling = false;
        }
        syncAnimation();
        renderer.render(scene, camera);
    }

    reducedMotion.addEventListener('change', syncMotionPreference);
    document.addEventListener('visibilitychange', syncAnimation);
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        syncAnimation();
    }).observe(canvas);
    syncMotionPreference();
    resize();
}
