const FlowerController = (() => {
    const mainContent = document.getElementById('main-content');
    const flowerSection = document.getElementById('flower-section');
    const magicFlower = document.getElementById('magic-flower');
    const flowerInstruction = document.getElementById('flower-instruction');
    const flowerMessage = document.getElementById('flower-message');
    const btnContinueFlower = document.getElementById('btn-continue-flower');
    const btnHeroNext = document.getElementById('btn-hero-next');
    let isBloomed = false;
    let isInitialized = false;

    const init = () => {
        if (isInitialized) return;
        isInitialized = true;

        if (btnHeroNext) {
            btnHeroNext.addEventListener('click', enterFlowerSection);
        }
        if (magicFlower) {
            magicFlower.addEventListener('click', bloomFlower, { once: true });
        }
        if (btnContinueFlower) {
            btnContinueFlower.addEventListener('click', enterGallerySection);
        }
    };

    const enterFlowerSection = () => {
        // Play music when Open Your Gift button is pressed for the first time
        if (window.MusicController) {
            window.MusicController.play();
        }

        // Slow cinematic fade out of Hero Section
        mainContent.style.transition = 'opacity 2.5s var(--ease-cinematic), filter 2.5s var(--ease-cinematic), transform 2.5s var(--ease-cinematic)';
        mainContent.style.opacity = '0';
        mainContent.style.filter = 'blur(20px)';
        mainContent.style.transform = 'scale(1.05)';
        
        setTimeout(() => {
            mainContent.classList.add('hidden');
            
            // Show Flower Section
            flowerSection.classList.remove('hidden');
            flowerSection.classList.add('fade-in');
            
            requestAnimationFrame(() => {
                flowerSection.classList.add('active');
            });
        }, 2200);
    };

    const bloomFlower = () => {
        if (isBloomed) return;
        isBloomed = true;

        // Bloom the flower
        magicFlower.classList.add('blooming');

        // Hide instruction
        if (flowerInstruction) {
            flowerInstruction.style.opacity = '0';
        }

        // Trigger particles: light particles, floating hearts, butterfly, flower petals
        if (window.ParticleController && window.ParticleController.triggerBloomEffects) {
            window.ParticleController.triggerBloomEffects();
        }

        // Slow zoom on flower container
        const flowerContainer = document.getElementById('flower-container');
        if (flowerContainer) {
            flowerContainer.classList.add('zoomed');
        }

        // Reveal thank you message after flower blooms (~2.5s)
        setTimeout(() => {
            flowerMessage.classList.remove('hidden');
            requestAnimationFrame(() => {
                flowerMessage.classList.add('active');
            });

            // Reveal Continue button after text
            setTimeout(() => {
                btnContinueFlower.classList.remove('hidden');
                requestAnimationFrame(() => {
                    btnContinueFlower.classList.add('active');
                });
            }, 1200);

        }, 2800);
    };

    const enterGallerySection = () => {
        flowerSection.style.transition = 'opacity 2s var(--ease-cinematic), filter 2s var(--ease-cinematic)';
        flowerSection.style.opacity = '0';
        flowerSection.style.filter = 'blur(20px)';

        setTimeout(() => {
            flowerSection.classList.add('hidden');
            if (window.GalleryController) {
                window.GalleryController.init();
            }
        }, 1800);
    };

    return { init };
})();

window.FlowerController = FlowerController;
