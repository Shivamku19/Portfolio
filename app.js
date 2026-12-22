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

    // Stylish Custom Cursor & LeetCode-style Snowfall
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const pointer = { x: -200, y: -200, vx: 0, vy: 0, active: false };
    const sparkles = [];

    // Custom cursor (desktop fine pointers only)
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    if (isFinePointer && !prefersReducedMotion && cursorDot && cursorRing) {
        document.documentElement.classList.add('has-custom-cursor');
        let ringX = -100;
        let ringY = -100;
        let lastMoveX = -100;
        let lastMoveY = -100;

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
            const dx = e.clientX - lastMoveX;
            const dy = e.clientY - lastMoveY;
            pointer.vx = Math.max(-18, Math.min(18, dx));
            pointer.vy = Math.max(-18, Math.min(18, dy));
            pointer.x = e.clientX;
            pointer.y = e.clientY;
            pointer.active = true;

            if (lastMoveX > -50 && sparkles.length < 36 && Math.hypot(dx, dy) > 8) {
                sparkles.push({
                    x: e.clientX + (Math.random() - 0.5) * 6,
                    y: e.clientY + (Math.random() - 0.5) * 6,
                    vx: (Math.random() - 0.5) * 0.6,
                    vy: 0.35 + Math.random() * 0.7,
                    r: 1.1 + Math.random() * 1.4,
                    alpha: 0.75,
                    warm: Math.random() < 0.25
                });
            }

            lastMoveX = e.clientX;
            lastMoveY = e.clientY;

            cursorDot.classList.remove('is-hidden');
            cursorRing.classList.remove('is-hidden');
            cursorDot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
            updateCursorTargetState(e.target);
        }, { passive: true });

        window.addEventListener('mousedown', () => cursorRing.classList.add('is-pressed'));
        window.addEventListener('mouseup', () => cursorRing.classList.remove('is-pressed'));
        document.addEventListener('mouseleave', () => {
            pointer.active = false;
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

    // LeetCode-style Snowfall Canvas
    const snowCanvas = document.getElementById('snow-canvas');
    const snowToggle = document.getElementById('snow-toggle');
    if (snowCanvas && !prefersReducedMotion) {
        const ctx = snowCanvas.getContext('2d');
        const STORAGE_KEY = 'portfolio-snow';
        let snowEnabled = true;
        try { snowEnabled = localStorage.getItem(STORAGE_KEY) !== 'off'; } catch {}
        let width = window.innerWidth;
        let height = window.innerHeight;
        let rafId = null;
        let time = 0;
        let flakes = [];

        const makeFlake = (randomY = true) => {
            const layer = Math.random();
            if (layer < 0.55) {
                // Distant tiny snow dots
                return {
                    x: Math.random() * width,
                    y: randomY ? Math.random() * height : -10,
                    r: 0.9 + Math.random() * 1.1,
                    speedY: 0.45 + Math.random() * 0.55,
                    speedX: 0,
                    swayAmp: 0.25 + Math.random() * 0.35,
                    swayFreq: 0.008 + Math.random() * 0.008,
                    phase: Math.random() * Math.PI * 2,
                    alpha: 0.28 + Math.random() * 0.28,
                    crystal: false,
                    angle: 0,
                    spin: 0
                };
            }
            if (layer < 0.86) {
                // Mid soft glowing flakes
                return {
                    x: Math.random() * width,
                    y: randomY ? Math.random() * height : -14,
                    r: 1.8 + Math.random() * 1.4,
                    speedY: 0.8 + Math.random() * 0.8,
                    speedX: 0,
                    swayAmp: 0.45 + Math.random() * 0.55,
                    swayFreq: 0.01 + Math.random() * 0.01,
                    phase: Math.random() * Math.PI * 2,
                    alpha: 0.48 + Math.random() * 0.32,
                    crystal: false,
                    angle: 0,
                    spin: 0
                };
            }
            // Foreground delicate 6-point crystal snowflakes
            return {
                x: Math.random() * width,
                y: randomY ? Math.random() * height : -18,
                r: 3.4 + Math.random() * 2.1,
                speedY: 1.15 + Math.random() * 0.95,
                speedX: 0,
                swayAmp: 0.65 + Math.random() * 0.65,
                swayFreq: 0.009 + Math.random() * 0.009,
                phase: Math.random() * Math.PI * 2,
                alpha: 0.62 + Math.random() * 0.28,
                crystal: true,
                angle: Math.random() * Math.PI * 2,
                spin: (Math.random() - 0.5) * 0.02
            };
        };

        const drawCrystal = (x, y, r, angle, alpha) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(angle);
            ctx.strokeStyle = `rgba(241, 238, 232, ${alpha})`;
            ctx.lineWidth = Math.max(0.75, r * 0.16);
            ctx.lineCap = 'round';
            for (let i = 0; i < 6; i++) {
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(0, -r);
                ctx.moveTo(0, -r * 0.58);
                ctx.lineTo(-r * 0.24, -r * 0.8);
                ctx.moveTo(0, -r * 0.58);
                ctx.lineTo(r * 0.24, -r * 0.8);
                ctx.stroke();
                ctx.rotate(Math.PI / 3);
            }
            ctx.restore();
        };

        const resize = () => {
            const rect = snowCanvas.getBoundingClientRect();
            const nextW = Math.max(1, Math.round(rect.width || window.innerWidth));
            const nextH = Math.max(1, Math.round(rect.height || window.innerHeight));
            const dpr = Math.min(window.devicePixelRatio || 1, 2);

            width = nextW;
            height = nextH;
            snowCanvas.width = Math.round(width * dpr);
            snowCanvas.height = Math.round(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const targetCount = Math.min(125, Math.max(45, Math.floor(width / 12)));
            if (flakes.length < targetCount) {
                while (flakes.length < targetCount) flakes.push(makeFlake(true));
            } else if (flakes.length > targetCount) {
                flakes.length = targetCount;
            }
            // Spread existing flakes across the full new viewport bounds if resized larger
            for (let i = 0; i < flakes.length; i++) {
                if (flakes[i].x > width || flakes[i].y > height) {
                    flakes[i] = makeFlake(true);
                }
            }
        };

        const render = () => {
            const rect = snowCanvas.getBoundingClientRect();
            if (Math.abs(rect.width - width) > 2 || Math.abs(rect.height - height) > 2) {
                resize();
            }
            ctx.clearRect(0, 0, width, height);
            time += 1;
            const globalWind = Math.sin(time * 0.004) * 0.35;

            for (let i = 0; i < flakes.length; i++) {
                const f = flakes[i];
                const sway = Math.sin(time * f.swayFreq + f.phase) * f.swayAmp;

                // Gentle cursor repulsion so snow parts softly around the pointer
                if (pointer.active) {
                    const dx = f.x - pointer.x;
                    const dy = f.y - pointer.y;
                    const distSq = dx * dx + dy * dy;
                    const radius = 95;
                    if (distSq > 1 && distSq < radius * radius) {
                        const dist = Math.sqrt(distSq);
                        const force = (1 - dist / radius) * 0.45;
                        f.speedX += (dx / dist) * force;
                        f.y += (dy / dist) * force * 0.35;
                    }
                }

                f.speedX *= 0.94;
                f.x += sway + globalWind + f.speedX;
                f.y += f.speedY;
                if (f.crystal) f.angle += f.spin;

                if (f.y > height + 18) {
                    flakes[i] = makeFlake(false);
                } else if (f.x > width + 18) {
                    f.x = -14;
                } else if (f.x < -18) {
                    f.x = width + 14;
                }

                if (f.crystal) {
                    drawCrystal(f.x, f.y, f.r, f.angle, f.alpha);
                } else {
                    ctx.beginPath();
                    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(241, 238, 232, ${f.alpha})`;
                    ctx.fill();
                }
            }

            // Subtle icy-warm cursor sparkles
            for (let i = sparkles.length - 1; i >= 0; i--) {
                const s = sparkles[i];
                s.x += s.vx;
                s.y += s.vy;
                s.alpha -= 0.025;
                if (s.alpha <= 0) {
                    sparkles.splice(i, 1);
                    continue;
                }
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                ctx.fillStyle = s.warm
                    ? `rgba(255, 140, 89, ${s.alpha})`
                    : `rgba(241, 238, 232, ${s.alpha})`;
                ctx.fill();
            }

            rafId = requestAnimationFrame(render);
        };

        const syncSnowState = () => {
            snowCanvas.classList.toggle('is-off', !snowEnabled);
            if (snowToggle) {
                snowToggle.setAttribute('aria-pressed', String(snowEnabled));
                snowToggle.title = snowEnabled ? 'Turn snowfall off' : 'Turn snowfall on';
            }
            if (snowEnabled && !document.hidden && rafId === null) {
                rafId = requestAnimationFrame(render);
            } else if ((!snowEnabled || document.hidden) && rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
                if (!snowEnabled) ctx.clearRect(0, 0, width, height);
            }
        };

        snowToggle?.addEventListener('click', () => {
            snowEnabled = !snowEnabled;
            try { localStorage.setItem(STORAGE_KEY, snowEnabled ? 'on' : 'off'); } catch {}
            syncSnowState();
        });

        document.addEventListener('visibilitychange', syncSnowState);
        window.addEventListener('resize', resize, { passive: true });
        window.visualViewport?.addEventListener('resize', resize, { passive: true });

        resize();
        syncSnowState();
    } else if (snowToggle) {
        snowToggle.hidden = true;
    }
});
