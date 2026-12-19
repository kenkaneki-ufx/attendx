/**
 * AttendX app shell interactions.
 * Handles responsive navigation, login helpers, and student section nav.
 */
document.addEventListener('DOMContentLoaded', function () {
    initSidebarDrawer();
    initPublicMenu();
    initPasswordToggles();
    initLoadingForms();
    initStudentSectionNav();
});

function initSidebarDrawer() {
    const sidebar = document.getElementById('axSidebar');
    const overlay = document.getElementById('axSidebarOverlay');
    const openBtn = document.getElementById('axSidebarToggle');
    const closeBtn = document.getElementById('axSidebarClose');

    if (!sidebar || !openBtn) return;

    function isMobile() {
        return window.matchMedia('(max-width: 1023.98px)').matches;
    }

    function openSidebar() {
        sidebar.classList.add('is-open');
        if (overlay) {
            overlay.classList.add('is-visible');
            overlay.setAttribute('aria-hidden', 'false');
        }
        document.body.classList.add('ax-nav-open');
        openBtn.setAttribute('aria-expanded', 'true');
        if (closeBtn) closeBtn.focus();
    }

    function closeSidebar(restoreFocus) {
        if (!sidebar.classList.contains('is-open')) return;
        sidebar.classList.remove('is-open');
        if (overlay) {
            overlay.classList.remove('is-visible');
            overlay.setAttribute('aria-hidden', 'true');
        }
        document.body.classList.remove('ax-nav-open');
        openBtn.setAttribute('aria-expanded', 'false');
        if (restoreFocus) openBtn.focus();
    }

    openBtn.addEventListener('click', openSidebar);
    if (closeBtn) {
        closeBtn.addEventListener('click', function () { closeSidebar(true); });
    }
    if (overlay) {
        overlay.addEventListener('click', function () { closeSidebar(true); });
    }

    sidebar.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            if (isMobile()) closeSidebar(false);
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeSidebar(true);
    });

    window.addEventListener('resize', function () {
        if (!isMobile()) closeSidebar(false);
    });
}

function initPublicMenu() {
    const toggle = document.querySelector('[data-public-menu-toggle]');
    const menu = document.getElementById('publicMenu');
    if (!toggle || !menu) return;

    function closeMenu() {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    toggle.addEventListener('click', function (event) {
        event.stopPropagation();
        const isOpen = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (event) {
        if (menu.classList.contains('is-open') && !menu.contains(event.target) && !toggle.contains(event.target)) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') closeMenu();
    });

    menu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', closeMenu);
    });
}

function initPasswordToggles() {
    document.querySelectorAll('[data-password-toggle]').forEach(function (button) {
        const targetId = button.getAttribute('data-password-toggle');
        const input = document.getElementById(targetId);
        if (!input) return;
        const icon = button.querySelector('i');

        button.addEventListener('click', function () {
            const showing = input.type === 'text';
            input.type = showing ? 'password' : 'text';
            button.setAttribute('aria-pressed', showing ? 'false' : 'true');
            button.setAttribute('aria-label', showing ? 'Show password' : 'Hide password');
            if (icon) {
                icon.classList.toggle('fa-eye', showing);
                icon.classList.toggle('fa-eye-slash', !showing);
            }
        });
    });
}

function initLoadingForms() {
    document.querySelectorAll('form[data-loading-form]').forEach(function (form) {
        form.addEventListener('submit', function () {
            const button = form.querySelector('[type="submit"]');
            if (!button || button.dataset.submitting === 'true') return;
            button.dataset.submitting = 'true';
            button.classList.add('is-loading');
            button.setAttribute('aria-busy', 'true');
            const label = button.querySelector('.ax-submit-label');
            if (label && button.dataset.loadingLabel) {
                label.textContent = button.dataset.loadingLabel;
            }
            window.setTimeout(function () {
                button.disabled = true;
            }, 0);
        });
    });
}

function initStudentSectionNav() {
    const links = Array.from(document.querySelectorAll('.ax-nav-link[data-section]'));
    if (!links.length) return;

    const sections = links
        .map(function (link) { return document.querySelector(link.getAttribute('data-section')); })
        .filter(Boolean);

    if (!sections.length) return;

    function setActive(id) {
        links.forEach(function (link) {
            const active = link.getAttribute('data-section') === id;
            link.classList.toggle('active', active);
            if (active) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    links.forEach(function (link) {
        link.addEventListener('click', function () {
            setActive(link.getAttribute('data-section'));
        });
    });

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                setActive('#' + entry.target.id);
            }
        });
    }, {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(function (section) { observer.observe(section); });
}
