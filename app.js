document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const motionToggle = document.getElementById('motion-toggle');
    const motionLabel = document.getElementById('motion-label');
    const scrollProgress = document.getElementById('scroll-progress');
    const floatingNav = document.getElementById('floating-nav');
    const menuBtn = document.getElementById('nav-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');

    // 1. Motion Toggle (persisted + respects prefers-reduced-motion)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const savedMotion = localStorage.getItem('portfolio-motion');
    let motionEnabled = savedMotion ? savedMotion === 'on' : !prefersReduced;

    const applyMotion = () => {
        root.setAttribute('data-motion', motionEnabled ? 'on' : 'off');
        if (motionToggle) motionToggle.setAttribute('aria-pressed', String(motionEnabled));
        if (motionLabel) motionLabel.textContent = motionEnabled ? 'MOTION ON' : 'MOTION OFF';
    };
    applyMotion();

    motionToggle?.addEventListener('click', () => {
        motionEnabled = !motionEnabled;
        localStorage.setItem('portfolio-motion', motionEnabled ? 'on' : 'off');
        applyMotion();
    });

    // 2. Scroll Progress Bar & Auto-Hiding Floating Navbar
    let lastScrollY = window.scrollY;
    const updateScrollChrome = () => {
        const currentY = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress) {
            const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, currentY / maxScroll)) : 0;
            scrollProgress.style.transform = `scaleX(${ratio})`;
        }
        if (floatingNav && mobileDrawer?.hidden !== false) {
            if (currentY > 140 && currentY > lastScrollY + 6) {
                floatingNav.classList.add('is-hidden');
            } else if (currentY < lastScrollY - 4 || currentY <= 120) {
                floatingNav.classList.remove('is-hidden');
            }
        }
        lastScrollY = currentY;
    };
    window.addEventListener('scroll', updateScrollChrome, { passive: true });
    updateScrollChrome();

    // 3. Mobile Dropdown Drawer
    const closeDrawer = () => {
        if (!mobileDrawer || !menuBtn) return;
        mobileDrawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.querySelector('.menu-label').textContent = 'Menu';
        menuBtn.querySelector('.menu-icon').textContent = '≡';
    };

    menuBtn?.addEventListener('click', () => {
        const isOpen = mobileDrawer.hidden;
        mobileDrawer.hidden = !isOpen;
        menuBtn.setAttribute('aria-expanded', String(isOpen));
        menuBtn.querySelector('.menu-label').textContent = isOpen ? 'Close' : 'Menu';
        menuBtn.querySelector('.menu-icon').textContent = isOpen ? '×' : '≡';
    });

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: motionEnabled ? 'smooth' : 'auto' });
                closeDrawer();
            }
        });
    });

    document.getElementById('back-to-top')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: motionEnabled ? 'smooth' : 'auto' });
    });

    // 4. Subtle Signal-Text Scramble Effect on Nav Links
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';
    document.querySelectorAll('[data-scramble]').forEach(el => {
        const original = el.textContent;
        let rafId;
        el.addEventListener('mouseenter', () => {
            if (!motionEnabled) return;
            let step = 0;
            cancelAnimationFrame(rafId);
            const run = () => {
                el.textContent = original
                    .split('')
                    .map((ch, idx) => (idx < step || ch === ' ' ? original[idx] : chars[Math.floor(Math.random() * chars.length)]))
                    .join('');
                step += 0.45;
                if (step < original.length + 1) {
                    rafId = requestAnimationFrame(run);
                } else {
                    el.textContent = original;
                }
            };
            rafId = requestAnimationFrame(run);
        });
    });

    // 5. Interactive Signal Explorer & Animated Dot-Matrix Canvas
    const lensData = {
        build: {
            index: '01 / 03',
            caption: 'Give an idea structure.',
            desc: 'End-to-end architecture with Next.js 16, Prisma ORM, PostgreSQL, and clean RESTful services.',
            cta: 'Explore the products ↗',
            href: '#work',
            freq: 0.045,
            amp: 28,
            speed: 0.025
        },
        solve: {
            index: '02 / 03',
            caption: 'Find clarity in constraints.',
            desc: '1000+ DSA problems solved across LeetCode (1751), CodeChef (1596), and Codolio with graph theory depth.',
            cta: 'See the recognition ↗',
            href: '#impact',
            freq: 0.08,
            amp: 36,
            speed: 0.04
        },
        ship: {
            index: '03 / 03',
            caption: 'Turn prototypes into impact.',
            desc: 'Production internships, atomic credit booking, Stripe webhooks, and AI features running in the real world.',
            cta: 'Read the journey ↗',
            href: '#journey',
            freq: 0.03,
            amp: 22,
            speed: 0.018
        }
    };

    let currentLens = 'build';
    const canvas = document.getElementById('signal-canvas-about');
    const ctx = canvas ? canvas.getContext('2d') : null;
    let phase = 0;

    const drawWave = () => {
        if (!ctx || !canvas) return;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        const cfg = lensData[currentLens];
        const cols = 34;
        const rows = 9;
        const gapX = w / (cols + 1);
        const gapY = h / (rows + 2);

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = (c + 1) * gapX;
                const wave = Math.sin(c * cfg.freq * 6 + phase + r * 0.42) * cfg.amp * (0.45 + r / rows);
                const y = (r + 1.5) * gapY + wave * 0.38;
                const distFromCenter = Math.abs(r - (rows - 1) / 2) / ((rows - 1) / 2);
                const alpha = 0.2 + (1 - distFromCenter) * 0.65;

                ctx.beginPath();
                ctx.arc(x, y, distFromCenter < 0.25 ? 2.1 : 1.4, 0, Math.PI * 2);
                ctx.fillStyle = distFromCenter < 0.2
                    ? `rgba(255, 140, 89, ${alpha})`
                    : `rgba(241, 238, 232, ${alpha * 0.55})`;
                ctx.fill();
            }
        }
        if (motionEnabled) {
            phase += cfg.speed;
        }
        requestAnimationFrame(drawWave);
    };
    if (ctx) drawWave();

    const explorer = document.querySelector('[data-explorer="about"]');
    if (explorer) {
        const counterEl = explorer.querySelector('[data-explorer-counter]');
        const captionEl = explorer.querySelector('[data-explorer-caption]');
        const descEl = explorer.querySelector('[data-explorer-desc]');
        const linkEl = explorer.querySelector('[data-explorer-link]');
        const tabs = explorer.querySelectorAll('.signal-tab');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const key = tab.dataset.lens;
                const info = lensData[key];
                if (!info) return;
                currentLens = key;
                tabs.forEach(t => {
                    const active = t === tab;
                    t.classList.toggle('active', active);
                    t.setAttribute('aria-selected', String(active));
                });
                counterEl.textContent = info.index;
                captionEl.textContent = info.caption;
                descEl.textContent = info.desc;
                linkEl.textContent = info.cta;
                linkEl.href = info.href;
            });
        });
    }

    // 6. Synced Expertise Accordion
    const disciplineSteps = {
        fullstack: {
            label: 'FULL-STACK ENGINEERING',
            steps: [
                ['01', 'Understand the system', 'Map user roles, data models, failure modes, and security boundaries before writing code.'],
                ['02', 'Architect for reliability', 'Design atomic database transactions, clean API contracts, and responsive component trees.'],
                ['03', 'Ship & optimize', 'Measure Core Web Vitals, automate background workflows, and tighten edge protection.']
            ]
        },
        ai: {
            label: 'AI & REAL-TIME SYSTEMS',
            steps: [
                ['01', 'Frame the intelligence', 'Identify high-leverage automation points where LLMs or CV models create genuine user value.'],
                ['02', 'Stream with low latency', 'Connect WebRTC video feeds, OpenCV pose pipelines, and fast inference endpoints cleanly.'],
                ['03', 'Ground & validate', 'Persist session history, handle fallbacks gracefully, and keep user feedback instantaneous.']
            ]
        },
        dsa: {
            label: 'ALGORITHMS & CS CORE',
            steps: [
                ['01', 'Break down constraints', 'Analyze time/space complexity bounds and edge cases before choosing a data structure.'],
                ['02', 'Model cleanly', 'Apply graphs, dynamic programming, greedy invariants, and database indexing principles.'],
                ['03', 'Stress-test solutions', 'Validate against worst-case inputs and translate algorithmic rigor into scalable software.']
            ]
        }
    };

    const accordionItems = document.querySelectorAll('#expertise-accordion .accordion-item');
    const activeDiscLabel = document.getElementById('active-discipline');
    const processStepsEl = document.getElementById('process-steps');

    accordionItems.forEach(item => {
        const trigger = item.querySelector('.accordion-trigger');
        trigger?.addEventListener('click', () => {
            const key = item.dataset.discipline;
            accordionItems.forEach(other => {
                const isTarget = other === item;
                other.classList.toggle('active', isTarget);
                other.querySelector('.accordion-trigger')?.setAttribute('aria-expanded', String(isTarget));
                const sym = other.querySelector('.acc-symbol');
                if (sym) sym.textContent = isTarget ? '−' : '+';
            });
            const cfg = disciplineSteps[key];
            if (cfg && activeDiscLabel && processStepsEl) {
                activeDiscLabel.textContent = cfg.label;
                processStepsEl.innerHTML = cfg.steps.map(([num, title, desc]) => `
                    <li>
                        <span class="step-num">${num}</span>
                        <div><strong>${title}</strong><p>${desc}</p></div>
                    </li>
                `).join('');
            }
        });
    });

    // 7. Sequential Case Study Modal
    const caseOrder = ['welth', 'careconnect', 'aigym', 'thinkmate', 'tip2trip'];
    const caseData = {
        welth: {
            kicker: 'SELECTED WORK / 01 / FINTECH & AI',
            title: 'Welth.',
            subtitle: 'Automated finance management platform built for speed, clarity, and intelligent workflows.',
            context: 'Managing personal finances across accounts, budgets, and recurring bills often requires tedious manual tagging. Welth automates categorization and digests inside a fast serverless Next.js 16 architecture.',
            highlights: [
                'Achieved a 90+ Lighthouse score across core interactive Recharts analytics dashboards.',
                'Structured a serverless backend using 10+ Next.js Server Actions and Prisma ORM across 4 PostgreSQL models.',
                'Integrated the Google Gemini API for 100% automated transaction categorization.',
                'Managed asynchronous workflows and scheduled cron jobs via Inngest, secured by Arcjet.'
            ],
            tech: ['Next.js 16', 'Tailwind CSS v4', 'Prisma ORM', 'PostgreSQL', 'Google Gemini API', 'Inngest', 'Arcjet', 'Recharts'],
            live: 'https://mywelth.vercel.app/',
            github: 'https://github.com/Shivamku19/Welth'
        },
        careconnect: {
            kicker: 'SELECTED WORK / 02 / TELEHEALTH',
            title: 'CareConnect.',
            subtitle: 'End-to-end telemedicine platform with role-based access, atomic credits, and live WebRTC video.',
            context: 'Telehealth platforms demand strict access boundaries and zero race conditions during booking and refunds. CareConnect pairs Clerk RBAC with atomic PostgreSQL transactions on Neon.',
            highlights: [
                'Built 3 role-specific dashboards (Patients, Doctors, Admins) powered by 25+ Server Actions and 5 PostgreSQL models.',
                'Designed a credit-based appointment system via atomic Prisma transactions ensuring 100% booking and refund reliability.',
                'Deployed real-time HD video consultations using Vonage Server SDK and WebRTC.',
                'Secured all application routes at the edge via Next.js Middleware.'
            ],
            tech: ['Next.js 16', 'Clerk RBAC', 'Prisma ORM', 'Neon Postgres', 'Vonage Server SDK', 'WebRTC'],
            live: 'https://mycareconnect.vercel.app/',
            github: 'https://github.com/Shivamku19/CareConnect'
        },
        aigym: {
            kicker: 'SELECTED WORK / 03 / COMPUTER VISION AI',
            title: 'Realtime-AI-GYM Trainer.',
            subtitle: 'Real-time AI gym coach with pose tracking, joint-angle rep counting, and instant voice feedback.',
            context: 'Solo workouts lack real-time form correction and automatic tracking. This project brings live skeleton tracking and conversational LLM coaching directly into a browser webcam stream.',
            highlights: [
                'Built live pose detection using MediaPipe and OpenCV with automatic rep/set counting across 5 exercises via joint angle tracking.',
                'Integrated Groq LLM (LLaMA 3.3 70B) for real-time coaching feedback paired with gTTS 2.5 instant voice output.',
                'Implemented live webcam streaming via Streamlit-WebRTC with real-time skeleton overlay.',
                'Integrated SQLite database storage to track and inspect workout history.'
            ],
            tech: ['Python', 'MediaPipe', 'OpenCV', 'Streamlit-WebRTC', 'Groq LLM', 'LLaMA 3.3 70B', 'gTTS 2.5', 'SQLite'],
            github: 'https://github.com/Shivamku19/Realtime-AI-Gym-Trainer'
        },
        thinkmate: {
            kicker: 'SELECTED WORK / 04 / AI SAAS',
            title: 'Thinkmate.',
            subtitle: 'Conversational AI workspace featuring OpenAI integration, Stripe billing, and media optimization.',
            context: 'Thinkmate explores building a complete SaaS-style conversational interface from scratch on the MERN stack with authentication, subscriptions, and cloud media delivery.',
            highlights: [
                'Built an interactive conversational interface powered by the OpenAI API and responsive Tailwind CSS.',
                'Implemented JWT authentication for secure session handling across client and server.',
                'Integrated Stripe payments for premium subscription tiers and billing workflows.',
                'Added ImageKit for fast, optimized media storage and delivery.'
            ],
            tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'OpenAI API', 'Stripe', 'JWT', 'ImageKit'],
            live: 'https://mythinkmate.vercel.app/',
            github: 'https://github.com/Shivamku19/Thinkmate'
        },
        tip2trip: {
            kicker: 'INDUSTRY EXPERIENCE / 05 / INTERNSHIP',
            title: 'TIP2TRIP LLP.',
            subtitle: 'Full Stack Developer Internship (May 2025 – July 2025 · Remote).',
            context: 'Contributed to a multi-role travel booking platform serving Travelers, Agents, and Administrators with secure APIs and automated payment confirmations.',
            highlights: [
                'Implemented scalable role-specific dashboards using React.js and Tailwind CSS with JWT authentication.',
                'Constructed secure RESTful APIs with Node.js and Express.js, optimizing 10+ core endpoints via Prisma ORM.',
                'Integrated the Stripe API with backend verification, webhook handling, and automated booking confirmations.'
            ],
            tech: ['React.js', 'Node.js', 'Express.js', 'Prisma ORM', 'Tailwind CSS', 'JWT', 'Stripe API'],
            github: 'https://github.com/Shivamku19'
        }
    };

    const caseModal = document.getElementById('case-modal');
    let currentCaseId = 'welth';

    const openCase = (id) => {
        const info = caseData[id];
        if (!info || !caseModal) return;
        currentCaseId = id;
        document.getElementById('case-kicker').textContent = info.kicker;
        document.getElementById('case-title').textContent = info.title;
        document.getElementById('case-subtitle').textContent = info.subtitle;
        document.getElementById('case-context').textContent = info.context;
        document.getElementById('case-highlights').innerHTML = info.highlights.map(h => `<li>${h}</li>`).join('');
        document.getElementById('case-tech').innerHTML = info.tech.map(t => `<span>${t}</span>`).join('');
        const liveEl = document.getElementById('case-live');
        if (liveEl) {
            if (info.live) {
                liveEl.href = info.live;
                liveEl.hidden = false;
            } else {
                liveEl.hidden = true;
            }
        }
        document.getElementById('case-github').href = info.github;
        caseModal.hidden = false;
        document.body.style.overflow = 'hidden';
    };

    const closeCase = () => {
        if (!caseModal) return;
        caseModal.hidden = true;
        document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-open-case]').forEach(card => {
        card.addEventListener('click', () => openCase(card.dataset.openCase));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openCase(card.dataset.openCase);
            }
        });
    });

    document.getElementById('case-close')?.addEventListener('click', closeCase);
    document.getElementById('case-next')?.addEventListener('click', () => {
        const nextIdx = (caseOrder.indexOf(currentCaseId) + 1) % caseOrder.length;
        openCase(caseOrder[nextIdx]);
    });
    caseModal?.addEventListener('click', (e) => {
        if (e.target === caseModal) closeCase();
    });

    // 8. Credentials Filter & Live Counter + Image Lightbox
    const credTabs = document.querySelectorAll('[data-cred-filter]');
    const credCards = document.querySelectorAll('[data-cred-category]');
    const credCounter = document.getElementById('cred-counter');

    credTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const filter = tab.dataset.credFilter;
            credTabs.forEach(t => {
                const active = t === tab;
                t.classList.toggle('active', active);
                t.setAttribute('aria-selected', String(active));
            });
            let visible = 0;
            credCards.forEach(card => {
                const cats = (card.dataset.credCategory || '').split(' ');
                const show = filter === 'all' || cats.includes(filter);
                card.classList.toggle('hidden-card', !show);
                if (show) visible += 1;
            });
            if (credCounter) {
                credCounter.textContent = `${String(visible).padStart(2, '0')} VERIFIED ITEMS`;
            }
        });
    });

    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');

    const closeLightbox = () => {
        if (!lightboxModal) return;
        lightboxModal.hidden = true;
        lightboxImg.src = '';
        document.body.style.overflow = '';
    };

    document.querySelectorAll('[data-lightbox-src]').forEach(el => {
        const trigger = () => {
            lightboxImg.src = el.dataset.lightboxSrc;
            lightboxImg.alt = el.dataset.lightboxTitle || 'Certificate preview';
            lightboxTitle.textContent = el.dataset.lightboxTitle || '';
            lightboxModal.hidden = false;
            document.body.style.overflow = 'hidden';
        };
        el.addEventListener('click', trigger);
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                trigger();
            }
        });
    });

    document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
    lightboxModal?.addEventListener('click', (e) => {
        if (e.target === lightboxModal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (caseModal && !caseModal.hidden) closeCase();
            if (lightboxModal && !lightboxModal.hidden) closeLightbox();
            closeDrawer();
        }
    });

    // 9. Toast + One-Click Copy + Contact Form
    const toast = document.getElementById('toast-banner');
    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove('show'), 2400);
    };

    document.querySelectorAll('[data-copy]').forEach(btn => {
        btn.addEventListener('click', async () => {
            const val = btn.dataset.copy;
            try {
                await navigator.clipboard.writeText(val);
                showToast(`COPIED · ${val}`);
            } catch {
                showToast(val);
            }
        });
    });

    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    contactForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();
        if (!name || !email || !message) {
            formStatus.textContent = 'PLEASE FILL ALL FIELDS.';
            formStatus.className = 'form-status mono-label error';
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            formStatus.textContent = 'PLEASE ENTER A VALID EMAIL.';
            formStatus.className = 'form-status mono-label error';
            return;
        }
        window.location.href = `mailto:shivamgzp612005@gmail.com?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        formStatus.textContent = 'OPENING EMAIL CLIENT...';
        formStatus.className = 'form-status mono-label';
        showToast('MESSAGE READY IN EMAIL CLIENT');
        contactForm.reset();
    });

    // 10. Scroll Spy & Reveal Animations
    const spySections = document.querySelectorAll('main section[id]');
    const spyLinks = document.querySelectorAll('.nav-links-desktop a[href^="#"]');
    if ('IntersectionObserver' in window && spySections.length) {
        const spy = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.id;
                    spyLinks.forEach(link => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        }, { rootMargin: '-35% 0px -55% 0px' });
        spySections.forEach(sec => spy.observe(sec));

        const reveals = document.querySelectorAll('.proof-cell, .signal-explorer, .about-copy, .work-card, .milestone-card, .cred-card, .journey-timeline li, .contact-inner');
        reveals.forEach(el => el.classList.add('reveal'));
        const revObs = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.06 });
        reveals.forEach(el => revObs.observe(el));
    }
});
