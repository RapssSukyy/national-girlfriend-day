// Handles Floating Particles, Dust, Butterflies, Petals and Parallax
const ParticleController = (() => {
    const container = document.getElementById('particles');
    const flowerParticlesContainer = document.getElementById('flower-particles');
    const heroBg = document.querySelector('.hero-bg');
    let frameId;
    
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const init = () => {
        createParticles();
        setupParallax();
        animate();
    };

    const createParticles = () => {
        if (!container) return;

        // Initial hearts and glow
        for(let i = 0; i < 15; i++) {
            spawnParticle(Math.random() > 0.5 ? 'heart' : 'glow', container);
        }

        // Initial dust
        for(let i = 0; i < 30; i++) {
            spawnParticle('dust', container);
        }
        
        // Continuously spawn hearts & glow
        setInterval(() => {
            spawnParticle(Math.random() > 0.6 ? 'heart' : 'glow', container);
        }, 1500);

        // Continuously spawn dust
        setInterval(() => {
            spawnParticle('dust', container);
        }, 800);
    };

    const spawnParticle = (type, targetContainer = container) => {
        if (!targetContainer) return;

        const el = document.createElement('div');
        el.classList.add('floating-element');
        
        const left = Math.random() * 100;
        let duration, delay, size;

        if (type === 'heart') {
            size = Math.random() * 12 + 10;
            duration = Math.random() * 12 + 12;
            delay = Math.random() * 3;
            
            el.innerHTML = '♥';
            el.classList.add('particle-heart');
            el.style.fontSize = `${size}px`;
            el.style.left = `${left}%`;
            el.style.bottom = '-10%';
            
        } else if (type === 'glow') {
            size = Math.random() * 25 + 10;
            duration = Math.random() * 14 + 10;
            delay = Math.random() * 3;
            
            el.classList.add('particle-glow');
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            el.style.left = `${left}%`;
            el.style.bottom = '-10%';
            
        } else if (type === 'dust') {
            size = Math.random() * 3 + 1;
            duration = Math.random() * 18 + 14;
            delay = Math.random() * 5;
            
            const topPos = Math.random() * 100;
            
            el.classList.add('particle-dust');
            el.style.width = `${size}px`;
            el.style.height = `${size}px`;
            el.style.left = `${left}%`;
            el.style.top = `${topPos}%`;
            el.style.opacity = '0';
        }

        el.style.animationDuration = `${duration}s`;
        el.style.animationDelay = `${delay}s`;

        targetContainer.appendChild(el);

        setTimeout(() => {
            if (el.parentNode) el.parentNode.removeChild(el);
        }, (duration + delay) * 1000);
    };

    // Bloom section special particle effects
    const triggerBloomEffects = () => {
        const target = flowerParticlesContainer || document.getElementById('flower-section') || document.body;

        // 1. Light burst particles (partikel cahaya)
        for (let i = 0; i < 30; i++) {
            setTimeout(() => {
                spawnLightParticle(target);
            }, i * 60);
        }

        // 2. Floating hearts (floating hearts)
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                spawnParticle('heart', target);
            }, i * 180);
        }

        // 3. Butterflies (butterfly)
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                spawnButterfly(target);
            }, i * 700 + 300);
        }

        // 4. Falling Flower Petals (flower petals)
        for (let i = 0; i < 22; i++) {
            setTimeout(() => {
                spawnFallingPetal(target);
            }, i * 220);
        }
    };

    const spawnLightParticle = (target) => {
        const el = document.createElement('div');
        el.classList.add('particle-burst-light');
        const size = Math.random() * 14 + 6;
        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 220 + 90;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;

        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.setProperty('--tx', `${tx}px`);
        el.style.setProperty('--ty', `${ty}px`);

        target.appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 2400);
    };

    const spawnButterfly = (target) => {
        const el = document.createElement('div');
        el.classList.add('butterfly-element');
        el.innerHTML = `
            <div class="butterfly-wing wing-left"></div>
            <div class="butterfly-wing wing-right"></div>
        `;
        const startX = Math.random() * 60 + 20;
        const startY = Math.random() * 40 + 40;
        el.style.left = `${startX}%`;
        el.style.top = `${startY}%`;

        target.appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 5000);
    };

    const spawnFallingPetal = (target) => {
        const el = document.createElement('div');
        el.classList.add('falling-petal');
        const left = Math.random() * 90 + 5;
        const duration = Math.random() * 6 + 6;

        el.style.left = `${left}%`;
        el.style.animationDuration = `${duration}s`;

        target.appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, (duration + 1) * 1000);
    };

    const setupParallax = () => {
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        }, { passive: true });
    };

    const animate = () => {
        targetX += (mouseX - targetX) * 0.02;
        targetY += (mouseY - targetY) * 0.02;

        if (heroBg) {
            heroBg.style.transform = `translate(${targetX * 25}px, ${targetY * 25}px) scale(1.05)`;
        }

        frameId = requestAnimationFrame(animate);
    };

    return { init, triggerBloomEffects };
})();

window.ParticleController = ParticleController;
