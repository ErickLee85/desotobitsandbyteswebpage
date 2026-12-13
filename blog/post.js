// Script for individual blog posts. Posts have no site navigation or contact
// overlay, so they only need the reading progress bar and the image lightbox.
// The blog front page (index.html) uses blog.js instead.

(function () {
    const progressBar = document.createElement('div');
    progressBar.classList.add('scroll-progress');
    document.body.prepend(progressBar);

    const updateProgress = () => {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
})();

(function () {
    const triggers = document.querySelectorAll('[data-expandable-image]');
    const lightbox = document.getElementById('imageLightbox');
    const lightboxImg = document.getElementById('imageLightboxImg');
    const lightboxCaption = document.getElementById('imageLightboxCaption');
    const lightboxClose = document.getElementById('imageLightboxClose');

    if (!triggers.length || !lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) return;

    let lastTrigger = null;

    const close = () => {
        lightbox.classList.remove('active');
        lightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
        if (lastTrigger) lastTrigger.focus();
    };

    const open = (trigger) => {
        lastTrigger = trigger;
        lightboxImg.src = trigger.dataset.imageSrc || '';
        lightboxImg.alt = trigger.dataset.imageAlt || '';
        lightboxCaption.textContent = trigger.dataset.imageCaption || '';
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        lightboxClose.focus();
    };

    triggers.forEach((trigger) => trigger.addEventListener('click', () => open(trigger)));
    lightboxClose.addEventListener('click', close);

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target.hasAttribute('data-lightbox-close')) close();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && lightbox.classList.contains('active')) close();
    });
})();
