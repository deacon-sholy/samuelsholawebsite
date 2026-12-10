// Modern Website JavaScript

document.addEventListener('DOMContentLoaded', function () {
    initNavbar();
    initScrollProgress();
    initScrollAnimations();
    initTypingEffect();
    initContactForm();
    initScrollToTop();
});

function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    const setMenu = (open) => {
        if (!menuToggle || !navLinks) return;
        navLinks.classList.toggle('active', open);
        menuToggle.classList.toggle('active', open);
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('menu-open', open);
    };

    const onScroll = () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);

        let current = '';
        sections.forEach((section) => {
            const top = section.offsetTop - 140;
            if (window.scrollY >= top) current = section.getAttribute('id');
        });
        navLinksItems.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks && navLinks.classList.contains('active');
            setMenu(!isOpen);
        });
    }

    navLinksItems.forEach((link) => {
        link.addEventListener('click', () => setMenu(false));
    });

    document.addEventListener('click', (e) => {
        if (!navLinks || !menuToggle) return;
        if (!navLinks.classList.contains('active')) return;
        if (navbar && !navbar.contains(e.target)) setMenu(false);
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') setMenu(false);
    });
}

function initScrollProgress() {
    const bar = document.querySelector('.scroll-progress');
    if (!bar) return;
    const update = () => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
}

function initScrollAnimations() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animatedElements = document.querySelectorAll('[data-animate]');
    if (prefersReduced) {
        animatedElements.forEach((el) => el.classList.add('in-view'));
        return;
    }

    // Stagger items within the same parent for a classy cascade
    const groups = new Map();
    animatedElements.forEach((el) => {
        const parent = el.parentElement;
        if (!groups.has(parent)) groups.set(parent, []);
        groups.get(parent).push(el);
    });
    groups.forEach((items) => {
        items.forEach((el, i) => {
            if (!el.style.getPropertyValue('--delay')) {
                el.style.setProperty('--delay', Math.min(i * 90, 450) + 'ms');
            }
        });
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    animatedElements.forEach((el) => observer.observe(el));
}

function initTypingEffect() {
    const el = document.querySelector('.typed-role');
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const roles = ['Full Stack Developer', 'Web & App Builder', 'SEO & Digital Strategist', 'Founder, SSB ICT Solutions'];
    if (prefersReduced) {
        el.textContent = roles[0];
        return;
    }
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
        const current = roles[roleIndex];
        if (!deleting) {
            charIndex++;
            el.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(tick, 1800);
                return;
            }
            setTimeout(tick, 70);
        } else {
            charIndex--;
            el.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, 350);
                return;
            }
            setTimeout(tick, 35);
        }
    }
    tick();
}

function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = (contactForm.querySelector('[name="name"]') || {}).value?.trim() || '';
        const email = (contactForm.querySelector('[name="email"]') || {}).value?.trim() || '';
        const subject = (contactForm.querySelector('[name="subject"]') || {}).value?.trim() || ('Website enquiry from ' + name);
        const message = (contactForm.querySelector('[name="message"]') || {}).value?.trim() || '';

        if (!name || !email || !message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }

        const body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;
        const mailto = 'mailto:sholy.sam007@gmail.com'
            + '?subject=' + encodeURIComponent(subject)
            + '&body=' + encodeURIComponent(body);

        showNotification('Opening your email app to send the message...', 'success');
        window.location.href = mailto;
        contactForm.reset();
    });
}

function showNotification(message, type) {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    const notification = document.createElement('div');
    notification.className = 'notification ' + (type || 'success');
    notification.setAttribute('role', 'status');
    notification.setAttribute('aria-live', 'polite');
    notification.textContent = message;
    document.body.appendChild(notification);
    requestAnimationFrame(() => notification.classList.add('show'));
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3200);
}

function initScrollToTop() {
    const scrollButton = document.querySelector('.scroll-to-top');
    if (!scrollButton) return;
    const toggle = () => {
        scrollButton.classList.toggle('active', window.scrollY > 500);
    };
    window.addEventListener('scroll', toggle, { passive: true });
    toggle();
    scrollButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
