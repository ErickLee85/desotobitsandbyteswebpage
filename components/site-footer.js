// <site-footer> — shared site footer.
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

    function markup() {
        return `
<footer class="footer-section">
    <div class="footer-wrapper">
        <div class="footer-brand">
            <a href="${url('')}" class="footer-logo" aria-label="Desoto Bits and Bytes home">
                <img src="${url('images/logo_light.png')}" alt="Desoto Bits and Bytes" loading="lazy">
            </a>
            <p class="footer-brand-description">Veteran-owned software development company building mobile apps, web applications, company websites, APIs, and AI integrations for businesses across the Mid-South.</p>
            <div class="social-links" aria-label="Social media links">
                <a href="https://www.facebook.com/p/Desoto-Bits-Bytes-LLC-61560805109211/" class="social-link" aria-label="Desoto Bits and Bytes on Facebook">
                    <img src="${url('images/socials/facebook-1-svgrepo-com.svg')}" alt="" class="social-icon" loading="lazy">
                </a>
                <a href="https://www.linkedin.com/company/desoto-bits-bytes/" class="social-link" aria-label="Desoto Bits and Bytes on LinkedIn">
                    <img src="${url('images/socials/linkedin-1-svgrepo-com.svg')}" alt="" class="social-icon" loading="lazy">
                </a>
                <a href="https://www.google.com/search?q=Desoto+Bits+and+Bytes" class="social-link" aria-label="Desoto Bits and Bytes on Google">
                    <img src="${url('images/socials/google-svgrepo-com.svg')}" alt="" class="social-icon" loading="lazy">
                </a>
            </div>
        </div>
        <nav class="footer-column" aria-label="Services">
            <h2 class="footer-heading">Services</h2>
            <a href="${url('mobile-apps/')}">Mobile Apps</a>
            <a href="${url('web-applications/')}">Web Applications</a>
            <a href="${url('company-websites/')}">Company Websites</a>
            <a href="${url('api/')}">API Development</a>
            <a href="${url('ai_integration/')}">AI Integrations</a>
            <a href="${url('on-premise-ai/')}">On-Premise AI</a>
        </nav>
        <nav class="footer-column" aria-label="Company">
            <h2 class="footer-heading">Company</h2>
            <a href="${url('')}">Home</a>
            <a href="${url('about/')}">About</a>
            <a href="${url('blog/')}">Blog</a>
            <a href="${url('contact/')}">Contact</a>
            <a href="${url('auth/login/')}">Client Portal</a>
        </nav>
        <div class="footer-column">
            <h2 class="footer-heading">Contact</h2>
            <a href="tel:16629321047">(662) 932-1047</a>
            <a href="mailto:letsbuildsomething@desotobitsandbytes.com">letsbuildsomething@desotobitsandbytes.com</a>
            <p>Olive Branch, Mississippi</p>
            <p>Mon-Fri: 7:00 AM-7:00 PM<br>Sat-Sun: 8:00 AM-5:00 PM</p>
        </div>
    </div>
    <div class="footer-bottom">
        <p class="footer-copyright">© 2026 Desoto Bits and Bytes LLC. All rights reserved.</p>
        <div class="footer-links" aria-label="Legal links">
            <a href="https://www.freeprivacypolicy.com/live/b6693b85-aefd-4a64-bca6-1269b1a274ef" class="footer-link">Privacy Policy</a>
            <a href="https://www.termsfeed.com/live/92d8be9e-76e1-4b92-8653-7215d6ef66c7" class="footer-link">Terms of Service</a>
        </div>
    </div>
</footer>`;
    }

    class SiteFooter extends HTMLElement {
        connectedCallback() {
            // Replace the placeholder with real markup so existing CSS/JS selectors keep working.
            const template = document.createElement('template');
            template.innerHTML = markup();
            this.replaceWith(template.content);
        }
    }

    if (!customElements.get('site-footer')) {
        customElements.define('site-footer', SiteFooter);
    }
})();
