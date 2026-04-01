// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// --- HERO ANIMATIONS ---
window.addEventListener('load', () => {
    const tl = gsap.timeline();

    // Fade in UI
    tl.from('.ui-bar', {
        y: (i) => (i === 0 ? -50 : 50),
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out'
    });

    // Tagline and Title Glitch Entrance
    tl.from('#tagline', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, "-=0.5");

    tl.from('.glitch', {
        y: 50,
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        ease: 'elastic.out(1, 0.7)'
    }, "-=0.6");

    // Roles and Button Group
    tl.from('.roles span, .separator', {
        x: -20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out'
    }, "-=0.8");

    tl.from('.hero-desc', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
    }, "-=0.6");

    tl.from('.cta-group .btn', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: 'back.out(2)'
    }, "-=0.6");

    // Hero Image and its Frame
    tl.from('.hero-img', {
        x: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out'
    }, "-=1.2");

    tl.from('.img-frame', {
        x: -50,
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: 'power4.out'
    }, "-=1.2");
});

// --- SCROLL ANIMATIONS ---

// Revealing Section Titles
gsap.utils.toArray('.section-title').forEach(title => {
    gsap.from(title, {
        scrollTrigger: {
            trigger: title,
            start: 'top 85%',
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out'
    });
});

// About Section Reveals
gsap.from('.reveal-img', {
    scrollTrigger: {
        trigger: '.about',
        start: 'top 70%',
    },
    x: -50,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
});

gsap.from('.stat-box', {
    scrollTrigger: {
        trigger: '.stats-grid',
        start: 'top 80%',
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Project Cards Stagger
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.project-grid',
        start: 'top 75%',
    },
    opacity: 0,
    y: 100,
    duration: 1,
    stagger: 0.2,
    ease: 'power4.out'
});

// Experience Timeline Animation
gsap.from('.timeline-item', {
    scrollTrigger: {
        trigger: '.experience',
        start: 'top 70%',
    },
    opacity: 0,
    x: -30,
    duration: 1,
    stagger: 0.3,
    ease: 'power3.out'
});

// Education Section Animation
gsap.from('.edu-card', {
    scrollTrigger: {
        trigger: '.education',
        start: 'top 80%',
    },
    opacity: 0,
    scale: 0.95,
    duration: 1.2,
    ease: 'power2.out'
});

// --- INTERACTIVE ELEMENTS ---

// Score Counter (Game Feel)
let score = 420;
const scoreDisplay = document.getElementById('score');

lenis.on('scroll', () => {
    // Increase score slightly as users scroll
    score += Math.floor(Math.random() * 5);
    scoreDisplay.innerText = score.toString().padStart(5, '0');
});

// Button Hover Effects (already in CSS mostly, but adding some JS punch)
const btns = document.querySelectorAll('.btn');
btns.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scale: 1.05, duration: 0.3, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { scale: 1, duration: 0.3, ease: 'power2.out' });
    });
});

// Mouse Follower for Grid Background (Dynamic Parallax)
document.addEventListener('mousemove', (e) => {
    const xPos = (e.clientX / window.innerWidth - 0.5) * 50;
    const yPos = (e.clientY / window.innerHeight - 0.5) * 50;
    
    gsap.to('.bg-grid', {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: 'power2.out'
    });
});
