// Handles Ending Section Experience
const EndingController = (() => {
    const endingSection = document.getElementById('ending-section');
    const btnReplay = document.getElementById('btn-replay');

    const init = () => {
        setupEndingObserver();
        if (btnReplay) {
            btnReplay.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    };

    const setupEndingObserver = () => {
        if (!endingSection) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    
                    // Trigger confetti/particle burst when ending is reached
                    if (window.ParticleController && window.ParticleController.triggerBloomEffects) {
                        window.ParticleController.triggerBloomEffects();
                    }
                }
            });
        }, { threshold: 0.3 });

        observer.observe(endingSection);
    };

    return { init };
})();

window.EndingController = EndingController;
