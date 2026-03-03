document.addEventListener('DOMContentLoaded', () => {

    // Check if the device is a touch device (to handle cursor differently)
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

    // 1. Interactive Mouse Effect
    const cursor = document.getElementById('cursor-glow');
    const hoverTargets = document.querySelectorAll('.hover-target, button, a, .tab-btn');

    if (!isTouchDevice && cursor) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        // Add hover effect to interactive elements
        hoverTargets.forEach(target => {
            target.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            target.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });
    }

    // 2. Parallax Hero Section & Mouse Move Effect
    const parallaxHero = document.querySelector('.parallax-hero');
    const layerClear = document.querySelector('.layer-clear');

    // Mouse move effect over the hero section
    if (!isTouchDevice && parallaxHero && layerClear) {
        parallaxHero.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20; // range -10 to 10
            const y = (e.clientY / window.innerHeight - 0.5) * 20; // range -10 to 10

            layerClear.style.transform = `translate(${x * 1.5}px, ${y * 1.5}px) scale(1.05)`;
        });

        // Reset positions when mouse leaves hero
        parallaxHero.addEventListener('mouseleave', () => {
            layerClear.style.transform = `translate(0, 0) scale(1)`;
        });
    }

    // Changing Nav padding on scroll
    const nav = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // 3. Advanced Service Matrix (Tabs)
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active status from all buttons and contents
            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active-content'));

            // Add active class to the clicked button
            btn.classList.add('active');

            // Find matching tab content and show it with animation
            const targetTabId = btn.getAttribute('data-tab');
            const targetContent = document.getElementById(targetTabId);

            if (targetContent) {
                targetContent.classList.add('active-content');
            }
        });
    });

    // Smooth scroll for anchor text
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute('href'));

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // adjust for sticky nav
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Reveal Animations on Scroll using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(function (entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

});
