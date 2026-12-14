// <site-header> — shared site header + mobile menu.
// Load synchronously in <head> so the markup exists before page scripts (script.js, blog.js) run.
(function () {
    const ROOT = new URL('..', document.currentScript.src);

    // Resolve a site-root-relative path so it works from any page depth,
    // on the live site and when opening files locally (file://).
    function url(path) {
        if (ROOT.protocol !== 'file:') return ROOT.pathname + path;
        const resolved = new URL(path, ROOT);
        if (resolved.pathname.endsWith('/')) resolved.pathname += 'index.html';
        return resolved.href;
    }

    function isHomePage() {
        const path = window.location.pathname;
        return path === ROOT.pathname || path === ROOT.pathname + 'index.html';
    }

    const SERVICES = [
        {
            label: 'Mobile Apps',
            path: 'mobile-apps/',
            icon: 'M200-40v-80q33 0 56.5 23.5T280-40h-80Zm160 0q0-66-47-113t-113-47v-80q100 0 170 70t70 170h-80Zm160 0q0-134-93-227t-227-93v-80q83 0 156 31.5T483-323q54 54 85.5 127T600-40h-80Zm240-800v124q18 7 29 22t11 34v80q0 19-11 34t-29 22v404q0 33-23.5 56.5T680-40v-800H280v320h-80v-320q0-33 23.5-56.5T280-920h400q33 0 56.5 23.5T760-840ZM508.5-731.5Q520-743 520-760t-11.5-28.5Q497-800 480-800t-28.5 11.5Q440-777 440-760t11.5 28.5Q463-720 480-720t28.5-11.5ZM680-40v-800 800Z'
        },
        {
            label: 'Web Applications',
            path: 'web-applications/',
            icon: 'M287-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM80-160v-112q0-33 17-62t47-44q51-26 115-44t141-18h14q6 0 12 2-8 18-13.5 37.5T404-360h-4q-71 0-127.5 18T180-306q-9 5-14.5 14t-5.5 20v32h252q6 21 16 41.5t22 38.5H80Zm560 40-12-60q-12-5-22.5-10.5T584-204l-58 18-40-68 46-40q-2-14-2-26t2-26l-46-40 40-68 58 18q11-8 21.5-13.5T628-460l12-60h80l12 60q12 5 22.5 11t21.5 15l58-20 40 70-46 40q2 12 2 25t-2 25l46 40-40 68-58-18q-11 8-21.5 13.5T732-180l-12 60h-80Zm96.5-143.5Q760-287 760-320t-23.5-56.5Q713-400 680-400t-56.5 23.5Q600-353 600-320t23.5 56.5Q647-240 680-240t56.5-23.5Zm-280-320Q480-607 480-640t-23.5-56.5Q433-720 400-720t-56.5 23.5Q320-673 320-640t23.5 56.5Q367-560 400-560t56.5-23.5ZM400-640Zm12 400Z'
        },
        {
            label: 'Company Websites',
            path: 'company-websites/',
            icon: 'M838-65 720-183v89h-80v-226h226v80h-90l118 118-56 57ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 20-2 40t-6 40h-82q5-20 7.5-40t2.5-40q0-20-2.5-40t-7.5-40H654q3 20 4.5 40t1.5 40q0 20-1.5 40t-4.5 40h-80q3-20 4.5-40t1.5-40q0-20-1.5-40t-4.5-40H386q-3 20-4.5 40t-1.5 40q0 20 1.5 40t4.5 40h134v80H404q12 43 31 82.5t45 75.5q20 0 40-2.5t40-4.5v82q-20 2-40 4.5T480-80ZM170-400h136q-3-20-4.5-40t-1.5-40q0-20 1.5-40t4.5-40H170q-5 20-7.5 40t-2.5 40q0 20 2.5 40t7.5 40Zm34-240h118q9-37 22.5-72.5T376-782q-55 18-99 54.5T204-640Zm172 462q-18-34-31.5-69.5T322-320H204q29 51 73 87.5t99 54.5Zm28-462h152q-12-43-31-82.5T480-798q-26 36-45 75.5T404-640Zm234 0h118q-29-51-73-87.5T584-782q18 34 31.5 69.5T638-640Z'
        },
        {
            label: 'APIs',
            path: 'api/',
            icon: 'm430-30-56-57 73-73H313q-13 35-43.5 57.5T200-80q-50 0-85-35t-35-85q0-39 22.5-69.5T160-313v-334q-35-13-57.5-43.5T80-760q0-50 35-85t85-35q39 0 69.5 22.5T313-800h134l-73-73 56-57 170 170-170 170-56-57 73-73H313q-9 26-28 45t-45 28v334q26 9 45 28t28 45h134l-73-73 56-57 170 170L430-30Zm245-85q-35-35-35-85 0-40 22.5-70.5T720-313v-334q-35-12-57.5-42.5T640-760q0-50 35-85t85-35q50 0 85 35t35 85q0 40-22.5 70.5T800-647v334q35 13 57.5 43.5T880-200q0 50-35 85t-85 35q-50 0-85-35Zm-475-45q17 0 28.5-11.5T240-200q0-17-11.5-28.5T200-240q-17 0-28.5 11.5T160-200q0 17 11.5 28.5T200-160Zm560 0q17 0 28.5-11.5T800-200q0-17-11.5-28.5T760-240q-17 0-28.5 11.5T720-200q0 17 11.5 28.5T760-160ZM200-720q17 0 28.5-11.5T240-760q0-17-11.5-28.5T200-800q-17 0-28.5 11.5T160-760q0 17 11.5 28.5T200-720Zm560 0q17 0 28.5-11.5T800-760q0-17-11.5-28.5T760-800q-17 0-28.5 11.5T720-760q0 17 11.5 28.5T760-720ZM200-200Zm560 0ZM200-760Zm560 0Z'
        },
        {
            label: 'AI Integrations',
            path: 'ai_integration/',
            icon: 'M160-360q-50 0-85-35t-35-85q0-50 35-85t85-35v-80q0-33 23.5-56.5T240-760h120q0-50 35-85t85-35q50 0 85 35t35 85h120q33 0 56.5 23.5T800-680v80q50 0 85 35t35 85q0 50-35 85t-85 35v160q0 33-23.5 56.5T720-120H240q-33 0-56.5-23.5T160-200v-160Zm242.5-97.5Q420-475 420-500t-17.5-42.5Q385-560 360-560t-42.5 17.5Q300-525 300-500t17.5 42.5Q335-440 360-440t42.5-17.5Zm240 0Q660-475 660-500t-17.5-42.5Q625-560 600-560t-42.5 17.5Q540-525 540-500t17.5 42.5Q575-440 600-440t42.5-17.5ZM320-280h320v-80H320v80Zm-80 80h480v-480H240v480Zm240-240Z'
        },
        {
            label: 'On-Premise AI',
            path: 'on-premise-ai/',
            icon: 'M300-720q-25 0-42.5 17.5T240-660q0 25 17.5 42.5T300-600q25 0 42.5-17.5T360-660q0-25-17.5-42.5T300-720Zm0 400q-25 0-42.5 17.5T240-260q0 25 17.5 42.5T300-200q25 0 42.5-17.5T360-260q0-25-17.5-42.5T300-320ZM160-840h640q17 0 28.5 11.5T840-800v280q0 17-11.5 28.5T800-480H160q-17 0-28.5-11.5T120-520v-280q0-17 11.5-28.5T160-840Zm40 80v200h560v-200H200Zm-40 320h640q17 0 28.5 11.5T840-400v280q0 17-11.5 28.5T800-80H160q-17 0-28.5-11.5T120-120v-280q0-17 11.5-28.5T160-440Zm40 80v200h560v-200H200Zm0-400v200-200Zm0 400v200-200Z'
        }
    ];

    const PAGES = [
        { label: 'About', path: 'about/' },
        { label: 'Contact', path: 'contact/' },
        { label: 'Blog', path: 'blog/' }
    ];

    function icon(path, size = 24) {
        return `<svg xmlns="http://www.w3.org/2000/svg" height="${size}px" viewBox="0 -960 960 960" width="${size}px" fill="#FFFFFF"><path d="${path}"/></svg>`;
    }

    function markup() {
        // On the homepage, "Home" scrolls to the top (handled by script.js).
        const homeHref = isHomePage() ? '#home' : url('');

        return `
    <header>
        <div class="top-div">
        <div class="logo">
            <img src="${url('images/logo_light.png')}" alt="Desoto Bits and Bytes" width="40" height="40" decoding="async">
        </div>
        <div class="nav-top">
            ${icon('M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z')}
            <a href="${url('auth/login/')}" class="portal-login">
                <div class="inside-div">
                    ${icon('M234-276q51-39 114-61.5T480-360q69 0 132 22.5T726-276q35-41 54.5-93T800-480q0-133-93.5-226.5T480-800q-133 0-226.5 93.5T160-480q0 59 19.5 111t54.5 93Zm146.5-204.5Q340-521 340-580t40.5-99.5Q421-720 480-720t99.5 40.5Q620-639 620-580t-40.5 99.5Q539-440 480-440t-99.5-40.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm100-95.5q47-15.5 86-44.5-39-29-86-44.5T480-280q-53 0-100 15.5T294-220q39 29 86 44.5T480-160q53 0 100-15.5ZM523-537q17-17 17-43t-17-43q-17-17-43-17t-43 17q-17 17-17 43t17 43q17 17 43 17t43-17Zm-43-43Zm0 360Z')}
                    Portal
                </div>
            </a>
            <div class="phone getQuoteBtn">
                <div class="inside-div">
                    Get in touch
                    ${icon('m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z')}
                </div>
            </div>
            <div class="header-cta">
                <button type="button" class="mobile-menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </div>
        </div>
        <div class="bottom-div">
            <nav>
                <a href="${homeHref}">Home</a>
                <div class="nav-dropdown">
                    <a href="#" class="service-link">
                        Services
                        <svg class="dropdown-arrow" xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="#ffffff">
                            <path d="M480-344 240-584l56-56 184 184 184-184 56 56-240 240Z"/>
                        </svg>
                    </a>
                    <div class="dropdown-menu">
                        ${SERVICES.map((s) => `
                        <a href="${url(s.path)}" class="dropdown-item">
                            ${icon(s.icon)}
                            ${s.label}
                        </a>`).join('')}
                    </div>
                </div>
                ${PAGES.map((p) => `<a href="${url(p.path)}">${p.label}</a>`).join('\n                ')}
            </nav>
        </div>
    </header>

    <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <div class="mm-inner">
            <nav class="mm-nav" aria-label="Mobile">
                <ul class="mm-primary">
                    ${[{ label: 'Home', href: homeHref }, ...PAGES.map((p) => ({ label: p.label, href: url(p.path) }))]
                        .map((p, i) => `
                    <li style="--i:${i}">
                        <a href="${p.href}" class="mm-link">
                            <span class="mm-index">0${i + 1}</span>
                            <span class="mm-label">${p.label}</span>
                            <span class="mm-arrow" aria-hidden="true">${ARROW}</span>
                        </a>
                    </li>`).join('')}
                </ul>

                <section class="mm-section" aria-labelledby="mm-services-title">
                    <h2 class="mm-eyebrow" id="mm-services-title" style="--i:${PAGES.length + 1}">Services</h2>
                    <ul class="mm-services">
                        ${SERVICES.map((s, i) => `
                        <li style="--i:${PAGES.length + 2 + i}">
                            <a href="${url(s.path)}" class="mm-service">
                                <span class="mm-service-icon">${icon(s.icon, 18)}</span>
                                <span class="mm-label">${s.label}</span>
                                <span class="mm-arrow" aria-hidden="true">${ARROW}</span>
                            </a>
                        </li>`).join('')}
                    </ul>
                </section>
            </nav>

            <div class="mm-footer" style="--i:${PAGES.length + SERVICES.length + 2}">
                <a href="${url('contact/')}" class="mm-cta">
                    Start a project
                    ${icon('m560-240-56-58 142-142H160v-80h486L504-662l56-58 240 240-240 240Z', 20)}
                </a>
                <div class="mm-secondary">
                    <a href="tel:16629321047">(662) 932-1047</a>
                    <a href="${url('auth/login/')}">Client portal</a>
                </div>
                <p class="mm-meta">Veteran-owned &middot; Olive Branch, Mississippi</p>
            </div>
        </div>
    </div>`;
    }

    const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" width="20" height="20" fill="currentColor"><path d="m256-240-56-56 384-384H240v-80h480v480h-80v-344L256-240Z"/></svg>';

    const STYLES = `
        .mobile-menu-toggle {
            display: none;
            position: relative;
            z-index: 1001;
            width: 30px;
            height: 24px;
            padding: 0;
            border: 0;
            background: none;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
        }

        .mobile-menu-toggle span {
            position: absolute;
            left: 0;
            width: 100%;
            height: 3px;
            border-radius: 2px;
            background: #fff;
            transition: all 0.3s ease;
        }

        .mobile-menu-toggle span:nth-child(1) { top: 0; }
        .mobile-menu-toggle span:nth-child(2) { top: 50%; transform: translateY(-50%); }
        .mobile-menu-toggle span:nth-child(3) { bottom: 0; }

        .mobile-menu-toggle.active span:nth-child(1) { top: 50%; transform: translateY(-50%) rotate(45deg); }
        .mobile-menu-toggle.active span:nth-child(2) { opacity: 0; }
        .mobile-menu-toggle.active span:nth-child(3) { bottom: 50%; transform: translateY(50%) rotate(-45deg); }

        .mobile-menu-toggle:focus-visible {
            outline: 2px solid #0091ff;
            outline-offset: 4px;
        }

        .mobile-menu {
            position: fixed;
            inset: 0;
            z-index: 999;
            overflow-y: auto;
            overscroll-behavior: contain;
            background:
                radial-gradient(120% 60% at 100% 0%, rgba(0, 145, 255, 0.16) 0%, transparent 55%),
                radial-gradient(80% 50% at 0% 100%, rgba(0, 145, 255, 0.08) 0%, transparent 60%),
                rgba(10, 10, 12, 0.97);
            -webkit-backdrop-filter: blur(24px);
            backdrop-filter: blur(24px);
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.4s ease, visibility 0s linear 0.4s;
        }

        .mobile-menu.active {
            opacity: 1;
            visibility: visible;
            transition: opacity 0.4s ease, visibility 0s;
        }

        .mobile-menu .mm-inner {
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
            min-height: 100%;
            width: min(100%, 520px);
            margin: 0 auto;
            padding: calc(68px + 2rem) 24px calc(2rem + env(safe-area-inset-bottom));
            font-family: 'Inter Tight', sans-serif;
        }

        .mobile-menu .mm-nav {
            display: block;
        }

        .mobile-menu .mm-primary li,
        .mobile-menu .mm-eyebrow,
        .mobile-menu .mm-service,
        .mobile-menu .mm-footer {
            opacity: 0;
            transform: translateY(14px);
            transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .mobile-menu .mm-primary {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .mobile-menu .mm-primary li {
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .mobile-menu.active .mm-primary li,
        .mobile-menu.active .mm-eyebrow,
        .mobile-menu.active .mm-service,
        .mobile-menu.active .mm-footer {
            opacity: 1;
            transform: none;
            transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
            transition-delay: calc(0.08s + var(--i, 0) * 0.04s);
        }

        .mobile-menu .mm-link {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1.05rem 0;
            color: #fff;
            text-decoration: none;
            font-family: 'Inter Tight', sans-serif;
            font-size: 1.75rem;
            font-weight: 500;
            letter-spacing: -0.02em;
            line-height: 1.1;
            -webkit-tap-highlight-color: transparent;
        }

        .mobile-menu .mm-index {
            width: 1.75rem;
            font-size: 0.75rem;
            font-weight: 500;
            letter-spacing: 0.08em;
            color: rgba(255, 255, 255, 0.35);
            font-variant-numeric: tabular-nums;
        }

        .mobile-menu .mm-label {
            flex: 1;
        }

        .mobile-menu .mm-arrow {
            display: flex;
            color: rgba(255, 255, 255, 0.35);
        }

        .mobile-menu .mm-eyebrow {
            margin: 2.5rem 0 0.25rem;
            padding-bottom: 0.85rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.14);
            font-family: 'Inter Tight', sans-serif;
            font-size: 0.72rem;
            font-weight: 600;
            letter-spacing: 0.18em;
            text-transform: uppercase;
            color: rgba(255, 255, 255, 0.5);
        }

        .mobile-menu .mm-services {
            list-style: none;
            margin: 0;
            padding: 0;
        }

        .mobile-menu .mm-services li {
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .mobile-menu .mm-service {
            display: flex;
            align-items: center;
            gap: 0.9rem;
            padding: 0.95rem 0;
            color: rgba(255, 255, 255, 0.88);
            text-decoration: none;
            font-family: 'Inter Tight', sans-serif;
            font-size: 1.05rem;
            font-weight: 500;
            line-height: 1.2;
            -webkit-tap-highlight-color: transparent;
        }

        .mobile-menu .mm-service .mm-arrow svg {
            width: 16px;
            height: 16px;
        }

        .mobile-menu .mm-service-icon {
            display: grid;
            place-items: center;
            flex-shrink: 0;
            width: 32px;
            height: 32px;
            border-radius: 9px;
            background: rgba(0, 145, 255, 0.12);
        }

        .mobile-menu .mm-service-icon svg {
            fill: #6cc0ff;
        }

        .mobile-menu .mm-footer {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin-top: auto;
        }

        .mobile-menu .mm-cta {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 1rem 1.5rem;
            border-radius: 999px;
            background: #fff;
            color: #0a0a0c;
            text-decoration: none;
            font-size: 1rem;
            font-weight: 600;
        }

        .mobile-menu .mm-cta svg {
            fill: currentColor;
        }

        .mobile-menu .mm-secondary {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 10px;
        }

        .mobile-menu .mm-secondary a {
            padding: 0.85rem 1rem;
            border: 1px solid rgba(255, 255, 255, 0.14);
            border-radius: 999px;
            color: #fff;
            text-align: center;
            text-decoration: none;
            font-size: 0.9rem;
            font-weight: 500;
            white-space: nowrap;
        }

        .mobile-menu .mm-meta {
            margin: 0.25rem 0 0;
            text-align: center;
            font-size: 0.78rem;
            letter-spacing: 0.02em;
            color: rgba(255, 255, 255, 0.4);
        }

        @media (max-width: 943px) {
            .mobile-menu-toggle {
                display: block;
            }
        }

        @media (min-width: 944px) {
            .mobile-menu {
                display: none;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .mobile-menu,
            .mobile-menu *,
            .mobile-menu-toggle span {
                transition-duration: 0.01ms !important;
                transition-delay: 0s !important;
            }
        }
    `;

    function injectStyles() {
        if (document.getElementById('site-header-styles')) return;
        const style = document.createElement('style');
        style.id = 'site-header-styles';
        style.textContent = STYLES;
        document.head.appendChild(style);
    }

    function setupMobileMenu(root) {
        const toggle = root.querySelector('.mobile-menu-toggle');
        const menu = root.querySelector('.mobile-menu');
        if (!toggle || !menu) return;

        // Other scripts (e.g. script.js anchor scrolling) may remove .active directly, so derive state from the DOM.
        const isOpen = () => menu.classList.contains('active');

        function setOpen(open) {
            menu.classList.toggle('active', open);
            toggle.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            menu.setAttribute('aria-hidden', String(!open));
            document.body.style.overflow = open ? 'hidden' : '';
        }

        toggle.addEventListener('click', () => setOpen(!isOpen()));

        menu.addEventListener('click', (e) => {
            if (e.target.closest('a')) setOpen(false);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen()) {
                setOpen(false);
                toggle.focus();
            }
        });

        window.matchMedia('(min-width: 944px)').addEventListener('change', (e) => {
            if (e.matches && isOpen()) setOpen(false);
        });
    }

    injectStyles();

    class SiteHeader extends HTMLElement {
        connectedCallback() {
            // Replace the placeholder with real markup so existing CSS/JS selectors keep working.
            const template = document.createElement('template');
            template.innerHTML = markup();
            setupMobileMenu(template.content);
            this.replaceWith(template.content);
        }
    }

    if (!customElements.get('site-header')) {
        customElements.define('site-header', SiteHeader);
    }
})();
