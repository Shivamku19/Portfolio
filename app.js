document.addEventListener('DOMContentLoaded', () => {
    const scrollProgress = document.getElementById('scroll-progress');
    const floatingNav = document.getElementById('floating-nav');
    const menuBtn = document.getElementById('nav-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const backToTop = document.getElementById('back-to-top');

    // Scroll progress bar & auto-hiding navbar
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress) {
            scrollProgress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
        if (backToTop) {
            backToTop.hidden = y < 480;
        }
        if (floatingNav && mobileDrawer?.hidden !== false) {
            if (y > 120 && y > lastY + 5) {
                floatingNav.classList.add('is-hidden');
            } else if (y < lastY - 4 || y <= 80) {
                floatingNav.classList.remove('is-hidden');
            }
        }
        lastY = y;
    }, { passive: true });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Mobile drawer
    const closeDrawer = () => {
        if (!mobileDrawer || !menuBtn) return;
        mobileDrawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.textContent = 'Menu';
    };

    menuBtn?.addEventListener('click', () => {
        const open = mobileDrawer.hidden;
        mobileDrawer.hidden = !open;
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.textContent = open ? 'Close' : 'Menu';
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href');
            if (!id || id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
                closeDrawer();
            }
        });
    });

    // Project Details Modal
    const projects = {
        welth: {
            kicker: 'Fintech · AI · July–Aug 2026',
            title: 'Welth',
            subtitle: 'Automated finance management platform built with Next.js 16 and Tailwind CSS v4.',
            highlights: [
                'Achieved a 90+ Lighthouse score across interactive Recharts dashboards.',
                'Built 10+ Next.js Server Actions with Prisma ORM across 4 PostgreSQL models.',
                'Added Google Gemini API for 100% automated transaction categorization.',
                'Managed scheduled cron jobs with Inngest and security via Arcjet.'
            ],
            tech: ['Next.js 16', 'Tailwind CSS v4', 'Prisma ORM', 'PostgreSQL', 'Gemini API', 'Inngest', 'Arcjet'],
            live: 'https://mywelth.vercel.app/',
            github: 'https://github.com/Shivamku19/Welth'
        },
        careconnect: {
            kicker: 'Telehealth · WebRTC · July–Aug 2026',
            title: 'CareConnect',
            subtitle: 'Role-based telemedicine platform with credit bookings and live video consultations.',
            highlights: [
                'Powered 3 role-specific dashboards using Clerk RBAC, 25+ Server Actions, and 5 PostgreSQL models.',
                'Designed atomic Prisma credit transactions on Neon Postgres for safe bookings and refunds.',
                'Integrated live video consultations via Vonage Server SDK and WebRTC.',
                'Protected all routes at the edge using Next.js Middleware.'
            ],
            tech: ['Next.js 16', 'Clerk RBAC', 'Prisma ORM', 'Neon Postgres', 'Vonage SDK', 'WebRTC'],
            live: 'https://mycareconnect.vercel.app/',
            github: 'https://github.com/Shivamku19/CareConnect'
        },
        thinkmate: {
            kicker: 'AI SaaS · MERN · 2026',
            title: 'Thinkmate',
            subtitle: 'Conversational AI workspace with OpenAI, Stripe billing, and ImageKit media handling.',
            highlights: [
                'Built an interactive AI chat interface using the OpenAI API and Tailwind CSS.',
                'Secured sessions with JWT authentication across the MERN stack.',
                'Integrated Stripe payments for credit and subscription workflows.',
                'Used ImageKit for optimized image and media delivery.'
            ],
            tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenAI API', 'Stripe', 'JWT', 'ImageKit'],
            live: 'https://mythinkmate.vercel.app/',
            github: 'https://github.com/Shivamku19/Thinkmate'
        },
        aigym: {
            kicker: 'Computer Vision · AI · Present',
            title: 'Realtime-AI-GYM Trainer',
            subtitle: 'Real-time AI workout coach with pose detection and instant voice feedback.',
            highlights: [
                'Built pose detection with MediaPipe and OpenCV for automatic rep/set counting across 5 exercises.',
                'Integrated Groq LLM (LLaMA 3.3 70B) and gTTS 2.5 for live voice coaching.',
                'Streamed webcam video using Streamlit-WebRTC with skeleton overlay.',
                'Logged workout history persistently with SQLite.'
            ],
            tech: ['Python', 'MediaPipe', 'OpenCV', 'Streamlit-WebRTC', 'Groq LLM', 'gTTS 2.5', 'SQLite'],
            github: 'https://github.com/Shivamku19/Realtime-AI-Gym-Trainer'
        }
    };

    const caseModal = document.getElementById('case-modal');
    let lastFocusedBeforeCase = null;
    const closeCase = () => {
        if (!caseModal) return;
        caseModal.hidden = true;
        document.body.style.overflow = '';
        lastFocusedBeforeCase?.focus();
        lastFocusedBeforeCase = null;
    };

    document.querySelectorAll('[data-open-case]').forEach(card => {
        const open = () => {
            const p = projects[card.dataset.openCase];
            if (!p || !caseModal) return;
            lastFocusedBeforeCase = document.activeElement;
            document.getElementById('case-kicker').textContent = p.kicker;
            document.getElementById('case-title').textContent = p.title;
            document.getElementById('case-subtitle').textContent = p.subtitle;
            document.getElementById('case-highlights').innerHTML = p.highlights.map(h => `<li>${h}</li>`).join('');
            document.getElementById('case-tech').innerHTML = p.tech.map(t => `<span>${t}</span>`).join('');
            const liveBtn = document.getElementById('case-live');
            if (p.live) {
                liveBtn.href = p.live;
                liveBtn.hidden = false;
            } else {
                liveBtn.hidden = true;
            }
            document.getElementById('case-github').href = p.github;
            caseModal.hidden = false;
            document.body.style.overflow = 'hidden';
            document.getElementById('case-close')?.focus();
        };
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
    });

    document.getElementById('case-close')?.addEventListener('click', closeCase);
    caseModal?.addEventListener('click', (e) => { if (e.target === caseModal) closeCase(); });

    // Certificate Filters
    const filterPills = document.querySelectorAll('[data-cred-filter]');
    const certCards = document.querySelectorAll('[data-cred-category]');

    filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
            const filter = pill.dataset.credFilter;
            filterPills.forEach(p => {
                const active = p === pill;
                p.classList.toggle('active', active);
                p.setAttribute('aria-selected', String(active));
            });
            certCards.forEach(card => {
                const cats = (card.dataset.credCategory || '').split(' ');
                card.classList.toggle('hidden-card', filter !== 'all' && !cats.includes(filter));
            });
        });
    });

    // Image Lightbox
    const lightbox = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    let lastFocusedBeforeLightbox = null;
    const closeLightbox = () => {
        if (!lightbox) return;
        lightbox.hidden = true;
        lightboxImg.src = '';
        document.body.style.overflow = '';
        lastFocusedBeforeLightbox?.focus();
        lastFocusedBeforeLightbox = null;
    };

    document.querySelectorAll('[data-lightbox-src]').forEach(btn => {
        btn.addEventListener('click', () => {
            lastFocusedBeforeLightbox = document.activeElement;
            lightboxImg.src = btn.dataset.lightboxSrc;
            lightboxImg.alt = btn.dataset.lightboxTitle || 'Certificate';
            lightboxTitle.textContent = btn.dataset.lightboxTitle || '';
            lightbox.hidden = false;
            document.body.style.overflow = 'hidden';
            document.getElementById('lightbox-close')?.focus();
        });
    });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (caseModal && !caseModal.hidden) closeCase();
            if (lightbox && !lightbox.hidden) closeLightbox();
            closeDrawer();
        }
    });

    // Toast + Copy buttons
    const toast = document.getElementById('toast-banner');
    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove('show'), 2200);
    };

    document.querySelectorAll('[data-copy]').forEach(btn => {
        const original = btn.textContent;
        let timer;
        btn.addEventListener('click', async () => {
            const val = btn.dataset.copy;
            try { await navigator.clipboard.writeText(val); } catch {}
            btn.textContent = 'Copied!';
            clearTimeout(timer);
            timer = setTimeout(() => { btn.textContent = original; }, 1800);
            showToast(`Copied: ${val}`);
        });
    });

    // Contact form validation
    const form = document.getElementById('contact-form');
    const status = document.getElementById('form-status');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const msg = document.getElementById('contact-message').value.trim();
        if (!name || !email || !msg) {
            status.textContent = 'Please fill in all fields.';
            status.className = 'form-status error';
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            status.textContent = 'Please enter a valid email.';
            status.className = 'form-status error';
            return;
        }
        const subject = `Portfolio Inquiry from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\n\n${msg}`;
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=shivamgzp612005@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        const mailtoUrl = `mailto:shivamgzp612005@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
        status.className = 'form-status';
        status.innerHTML = `<a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="link-accent">Open Gmail ↗</a> · <a href="${mailtoUrl}" class="link-muted">Use mail app ↗</a>`;
        showToast('Opening Gmail compose');
        form.reset();
    });

    // Active nav scroll spy
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${entry.target.id}`));
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach(s => obs.observe(s));
    }

    // Theme Toggle (Dark / Light)
    const themeToggle = document.getElementById('theme-toggle');
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const THEME_KEY = 'portfolio-theme';

    const applyTheme = (theme) => {
        const isLight = theme === 'light';
        document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
        if (themeMeta) {
            themeMeta.setAttribute('content', isLight ? '#f6f3ee' : '#030303');
        }
        if (themeToggle) {
            const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
            themeToggle.setAttribute('aria-pressed', String(isLight));
        }
    };

    if (themeToggle) {
        let initialTheme = 'dark';
        try {
            const saved = localStorage.getItem(THEME_KEY);
            if (saved === 'light' || saved === 'dark') initialTheme = saved;
        } catch {}
        applyTheme(initialTheme);

        themeToggle.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
            const next = current === 'light' ? 'dark' : 'light';
            applyTheme(next);
            try { localStorage.setItem(THEME_KEY, next); } catch {}
        });
    }

    // Stylish Custom Cursor (desktop fine pointers only)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const pointer = { x: -200, y: -200 };

    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
        document.documentElement.classList.add('has-custom-cursor');
        let ringX = -100;
        let ringY = -100;

        const interactiveSelector = 'a, button, [role="button"], .project-card, .cert-card, .stat-item, .copy-pill, label';

        const updateCursorTargetState = (target) => {
            if (!target || typeof target.closest !== 'function') return;
            const isText = Boolean(target.closest('input, textarea'));
            const isInteractive = !isText && Boolean(target.closest(interactiveSelector));
            cursorDot.classList.toggle('is-text', isText);
            cursorRing.classList.toggle('is-text', isText);
            cursorDot.classList.toggle('is-hovering', isInteractive);
            cursorRing.classList.toggle('is-hovering', isInteractive);
        };

        window.addEventListener('mousemove', (e) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;

            cursorDot.classList.remove('is-hidden');
            cursorRing.classList.remove('is-hidden');
            cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
            updateCursorTargetState(e.target);
        }, { passive: true });

        window.addEventListener('mousedown', () => cursorRing.classList.add('is-pressed'));
        window.addEventListener('mouseup', () => cursorRing.classList.remove('is-pressed'));
        document.addEventListener('mouseleave', () => {
            cursorDot.classList.add('is-hidden');
            cursorRing.classList.add('is-hidden');
        });
        document.addEventListener('mouseenter', () => {
            cursorDot.classList.remove('is-hidden');
            cursorRing.classList.remove('is-hidden');
        });

        const animateRing = () => {
            ringX += (pointer.x - ringX) * 0.16;
            ringY += (pointer.y - ringY) * 0.16;
            cursorRing.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0) translate(-50%, -50%)`;
            requestAnimationFrame(animateRing);
        };
        requestAnimationFrame(animateRing);
    }
});
