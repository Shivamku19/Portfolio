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

    // Interactive Project Detail Modal
    const projectData = {
        welth: {
            badge: 'Featured · Fintech AI',
            date: 'July 2026 – August 2026',
            title: 'Welth — Automated Finance Management Platform',
            summary: 'A serverless full-stack financial management platform engineered with Next.js 16 and Tailwind CSS v4 to track income, expenses, budgets, and recurring transactions with automated AI categorization.',
            highlights: [
                'Achieved a 90+ Lighthouse score across core interactive Recharts analytics dashboards.',
                'Structured a serverless backend using 10+ Next.js Server Actions and Prisma ORM across 4 PostgreSQL models.',
                'Integrated the Google Gemini API for 100% automated transaction categorization and receipt intelligence.',
                'Managed asynchronous workflows and scheduled cron jobs via Inngest, protected at the edge with Arcjet.'
            ],
            tech: ['Next.js 16', 'Tailwind CSS v4', 'Prisma ORM', 'PostgreSQL', 'Google Gemini API', 'Inngest', 'Arcjet', 'Recharts'],
            github: 'https://github.com/Shivamku19/Welth'
        },
        careconnect: {
            badge: 'Featured · Telehealth',
            date: 'July 2026 – August 2026',
            title: 'CareConnect — Telehealth & Consultation Platform',
            summary: 'A role-based telemedicine platform enabling patients, doctors, and administrators to schedule appointments, manage credits reliably, and hold secure real-time video consultations.',
            highlights: [
                'Powered 3 role-specific dashboards with Clerk RBAC, 25+ Next.js Server Actions, and 5 PostgreSQL models.',
                'Designed a credit-based appointment booking system using atomic Prisma transactions on Neon Postgres for 100% reliability on bookings and refunds.',
                'Deployed real-time HD video consultations using Vonage Server SDK and WebRTC.',
                'Secured all application routes at the edge using Next.js Middleware.'
            ],
            tech: ['Next.js 16', 'Clerk RBAC', 'Prisma ORM', 'Neon Postgres', 'Vonage SDK', 'WebRTC'],
            github: 'https://github.com/Shivamku19/CareConnect'
        },
        aigym: {
            badge: 'Featured · Computer Vision AI',
            date: 'Present',
            title: 'Realtime-AI-GYM Trainer',
            summary: 'An AI-powered real-time fitness coach that watches live webcam video, tracks joint angles, counts reps and sets automatically, and delivers instant voice coaching feedback.',
            highlights: [
                'Built live pose detection using MediaPipe and OpenCV with automatic rep/set counting across 5 exercises via joint angle tracking.',
                'Integrated Groq LLM (LLaMA 3.3 70B) for intelligent coaching feedback and gTTS 2.5 for instant voice guidance during workouts.',
                'Implemented live webcam streaming via Streamlit-WebRTC with real-time skeleton visualization overlay.',
                'Added persistent SQLite database integration to record and review workout history.'
            ],
            tech: ['Python', 'MediaPipe', 'OpenCV', 'Streamlit-WebRTC', 'Groq LLM', 'LLaMA 3.3 70B', 'gTTS', 'SQLite'],
            github: 'https://github.com/Shivamku19/Realtime-AI-Gym-Trainer'
        },
        thinkmate: {
            badge: 'AI SaaS · MERN',
            date: '2026',
            title: 'Thinkmate — Conversational AI SaaS Platform',
            summary: 'A full-stack conversational AI web application featuring real-time AI chat powered by OpenAI, subscription monetization, and optimized cloud media delivery.',
            highlights: [
                'Built an interactive conversational AI interface using the OpenAI API with responsive Tailwind CSS styling.',
                'Implemented secure JWT authentication and protected user session management across the MERN stack.',
                'Integrated Stripe payments for premium subscription tiers and billing workflows.',
                'Added ImageKit integration for fast, optimized media storage and delivery.'
            ],
            tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenAI API', 'Stripe', 'JWT', 'ImageKit'],
            github: 'https://github.com/Shivamku19/Thinkmate'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const closeProjectModal = () => {
        if (!projectModal) return;
        projectModal.hidden = true;
        document.body.style.overflow = '';
    };

    if (projectModal) {
        const badgeEl = document.getElementById('modal-project-badge');
        const dateEl = document.getElementById('modal-project-date');
        const titleEl = document.getElementById('modal-project-title');
        const summaryEl = document.getElementById('modal-project-summary');
        const highlightsEl = document.getElementById('modal-project-highlights');
        const techEl = document.getElementById('modal-project-tech');
        const githubEl = document.getElementById('modal-project-github');

        document.querySelectorAll('[data-open-project]').forEach(btn => {
            btn.addEventListener('click', () => {
                const info = projectData[btn.dataset.openProject];
                if (!info) return;
                badgeEl.textContent = info.badge;
                dateEl.textContent = info.date;
                titleEl.textContent = info.title;
                summaryEl.textContent = info.summary;
                highlightsEl.innerHTML = info.highlights.map(item => `<li>${item}</li>`).join('');
                techEl.innerHTML = info.tech.map(t => `<span>${t}</span>`).join('');
                githubEl.href = info.github;
                projectModal.hidden = false;
                document.body.style.overflow = 'hidden';
            });
        });

        document.getElementById('project-modal-close')?.addEventListener('click', closeProjectModal);
        document.getElementById('project-modal-done')?.addEventListener('click', closeProjectModal);
        projectModal.addEventListener('click', (e) => {
            if (e.target === projectModal) closeProjectModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !projectModal.hidden) closeProjectModal();
        });
    }

    // Certificate category filtering
    const certTabs = document.querySelectorAll('[data-cert-filter]');
    const certCards = document.querySelectorAll('[data-cert-category]');

    certTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.certFilter;
            certTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            certCards.forEach(card => {
                const categories = (card.dataset.certCategory || '').split(' ');
                const show = filter === 'all' || categories.includes(filter);
                card.classList.toggle('is-hidden', !show);
            });
        });
    });

    // Certificate Image Lightbox
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');

    const closeLightbox = () => {
        if (!lightboxModal) return;
        lightboxModal.hidden = true;
        lightboxImg.src = '';
        document.body.style.overflow = '';
    };

    if (lightboxModal && lightboxImg && lightboxTitle) {
        const openLightbox = (src, title) => {
            lightboxImg.src = src;
            lightboxImg.alt = title || 'Certificate preview';
            lightboxTitle.textContent = title || '';
            lightboxModal.hidden = false;
            document.body.style.overflow = 'hidden';
        };

        document.querySelectorAll('[data-lightbox-src]').forEach(trigger => {
            trigger.addEventListener('click', () => {
                openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxTitle);
            });
            trigger.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxTitle);
                }
            });
        });

        document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
        lightboxModal.addEventListener('click', (e) => {
            if (e.target === lightboxModal) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !lightboxModal.hidden) closeLightbox();
        });
    }

    // Toast Notification helper
    const showToast = (message) => {
        let toast = document.getElementById('toast-banner');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'toast-banner';
            toast.className = 'toast';
            toast.setAttribute('role', 'status');
            toast.setAttribute('aria-live', 'polite');
            document.body.appendChild(toast);
        }
        toast.textContent = message;
        toast.classList.add('show');
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => {
            toast.classList.remove('show');
        }, 2400);
    };

    // One-click copy for email & phone
    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const text = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(text);
                showToast(`Copied ${text}`);
            } catch {
                showToast(`Copy: ${text}`);
            }
        });
    });

    // Contact form validation & mailto handoff
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name || !email || !message) {
                formStatus.textContent = 'Please fill in all fields before sending.';
                formStatus.className = 'form-status error';
                return;
            }
            if (!emailRegex.test(email)) {
                formStatus.textContent = 'Please enter a valid email address.';
                formStatus.className = 'form-status error';
                return;
            }

            const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
            const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
            window.location.href = `mailto:shivamgzp612005@gmail.com?subject=${subject}&body=${body}`;
            formStatus.textContent = 'Opening your email client with the message pre-filled!';
            formStatus.className = 'form-status success';
            showToast('Message ready in email client');
            contactForm.reset();
        });
    }

    // Floating Back-to-Top button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            backToTopBtn.classList.toggle('visible', window.scrollY > 420);
        }, { passive: true });
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Active Navigation Scroll Spy
    const sections = document.querySelectorAll('main section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
    if (sections.length && navAnchors.length) {
        const spyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navAnchors.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        sections.forEach(sec => spyObserver.observe(sec));
    }

    // Scroll Reveal Animations
    const revealTargets = document.querySelectorAll(
        '.section-header, .about-text, .pillar-card, .timeline-item, .skill-category, .project-card, .cert-card, .stat-card, .hackathon-card, .contact-info-card, .contact-form'
    );
    if ('IntersectionObserver' in window && revealTargets.length) {
        revealTargets.forEach(el => el.classList.add('reveal'));
        const revealObserver = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
        revealTargets.forEach(el => revealObserver.observe(el));
    }
});
