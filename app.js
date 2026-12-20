document.addEventListener('DOMContentLoaded', () => {
    // Persistent Theme Toggle (Light / Dark)
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;
    const savedTheme = localStorage.getItem('portfolio-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        root.setAttribute('data-theme', 'dark');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = root.getAttribute('data-theme') === 'dark';
            if (isDark) {
                root.removeAttribute('data-theme');
                localStorage.setItem('portfolio-theme', 'light');
                themeToggle.setAttribute('aria-label', 'Switch to dark mode');
            } else {
                root.setAttribute('data-theme', 'dark');
                localStorage.setItem('portfolio-theme', 'dark');
                themeToggle.setAttribute('aria-label', 'Switch to light mode');
            }
        });
    }

    // Navbar scroll effect & scroll progress bar
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.getElementById('scroll-progress');

    const updateScrollUI = () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (scrollProgress) {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
            scrollProgress.style.width = `${pct}%`;
        }
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    // Smooth scrolling for anchor links
    const hamburger = document.getElementById('hamburger') || document.querySelector('.hamburger');
    const navLinks = document.getElementById('nav-links') || document.querySelector('.nav-links');

    const closeMobileMenu = () => {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        }
    };

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || targetId === '#!') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
                closeMobileMenu();
            }
        });
    });

    // Accessible mobile menu toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        document.addEventListener('click', (e) => {
            if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
                closeMobileMenu();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                closeMobileMenu();
            }
        });
    }

    // Hero typing animation for developer roles
    const typedRole = document.getElementById('typed-role');
    if (typedRole) {
        const roles = [
            'Full Stack Developer',
            'AI & LLM Platform Builder',
            'Competitive Programmer',
            'Software Engineer'
        ];
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reducedMotion) {
            let roleIndex = 0;
            let charIndex = roles[0].length;
            let isDeleting = true;

            const typeLoop = () => {
                const current = roles[roleIndex];
                if (isDeleting) {
                    charIndex -= 1;
                    typedRole.textContent = current.slice(0, charIndex);
                    if (charIndex === 0) {
                        isDeleting = false;
                        roleIndex = (roleIndex + 1) % roles.length;
                        setTimeout(typeLoop, 320);
                        return;
                    }
                    setTimeout(typeLoop, 45);
                } else {
                    charIndex += 1;
                    typedRole.textContent = current.slice(0, charIndex);
                    if (charIndex === current.length) {
                        isDeleting = true;
                        setTimeout(typeLoop, 1800);
                        return;
                    }
                    setTimeout(typeLoop, 80);
                }
            };

            setTimeout(typeLoop, 1600);
        }
    }

    // Skill category filtering
    const skillTabs = document.querySelectorAll('[data-skill-filter]');
    const skillCards = document.querySelectorAll('[data-skill-category]');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.skillFilter;
            skillTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            skillCards.forEach(card => {
                const show = filter === 'all' || card.dataset.skillCategory === filter;
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    // Project category filtering
    const projectTabs = document.querySelectorAll('[data-project-filter]');
    const projectCards = document.querySelectorAll('[data-project-category]');

    projectTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.projectFilter;
            projectTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            projectCards.forEach(card => {
                const categories = (card.dataset.projectCategory || '').split(' ');
                const show = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !show);
            });
        });
    });
});
