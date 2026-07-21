/* ═══════════════════════════════════════════════════════
   ALE.DEV — Main JavaScript: Roadmap Interactions
   ═══════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── 0. Theme Toggle ──
    const themeToggleBtn = document.getElementById('theme-toggle');
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Check localStorage or OS preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        document.body.classList.add('theme-light');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('theme-light');
            const isLight = document.body.classList.contains('theme-light');

            if (isLight) {
                localStorage.setItem('theme', 'light');
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            } else {
                localStorage.setItem('theme', 'dark');
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            }
        });
    }

    // ── 1. Accordion toggle for week cards ──
    const weekCards = document.querySelectorAll('.week__card');
    weekCards.forEach(card => {
        const header = card.querySelector('.week__header');
        header.addEventListener('click', () => {
            // Close all other open cards (optional accordion behavior)
            weekCards.forEach(other => {
                if (other !== card && other.classList.contains('is-open')) {
                    other.classList.remove('is-open');
                }
            });
            card.classList.toggle('is-open');
        });
    });

    // ── 2. Scroll-based fade-in animations ──
    const fadeEls = document.querySelectorAll('.fade-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    fadeEls.forEach(el => observer.observe(el));

    // ── 3. Progress bar animation ──
    const progressFill = document.querySelector('.progress-strip__fill');
    const percentLabel = document.querySelector('.progress-strip__percent');
    if (progressFill) {
        // Count total weeks: 13 weeks (1-7, 9-15, skip 8)
        const totalWeeks = 13;
        const completedWeeks = totalWeeks;
        const pct = Math.round((completedWeeks / totalWeeks) * 100);

        // Animate after a short delay for visual impact
        setTimeout(() => {
            progressFill.style.width = pct + '%';
            if (percentLabel) {
                animateCounter(percentLabel, 0, pct, 1400);
            }
        }, 600);
    }

    // ── 4. Counter animation helper ──
    function animateCounter(el, start, end, duration) {
        const startTime = performance.now();
        function tick(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * eased);
            el.textContent = current + '%';
            if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
    }

    // ── 5. Staggered reveal for timeline nodes ──
    const weekNodes = document.querySelectorAll('.week, .milestone');
    weekNodes.forEach((node, i) => {
        node.style.transitionDelay = `${i * 60}ms`;
    });
});
