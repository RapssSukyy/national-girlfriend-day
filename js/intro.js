// Handles Loading and Intro Sequences
const IntroController = (() => {
    const loadingScreen = document.getElementById('loading-screen');
    const introScreen = document.getElementById('intro-screen');
    const mainContent = document.getElementById('main-content');
    const texts = [
        document.querySelector('.text-1'),
        document.querySelector('.text-2'),
        document.querySelector('.text-3')
    ];
    
    const init = () => {
        setTimeout(() => {
            hideLoading();
        }, 2200);
    };

    const hideLoading = () => {
        loadingScreen.classList.add('fade-out');
        
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            introScreen.classList.remove('hidden');
            
            requestAnimationFrame(() => {
                startIntroSequence();
            });
        }, 1500);
    };

    const startIntroSequence = () => {
        let delay = 600;
        
        texts.forEach((text, index) => {
            setTimeout(() => {
                text.classList.add('active');
                
                if (index < texts.length - 1) {
                    setTimeout(() => {
                        text.classList.remove('active');
                        text.classList.add('fade-out');
                    }, 3000);
                } else {
                    // Final text holds, then automatically transitions to Hero Section
                    setTimeout(() => {
                        text.classList.remove('active');
                        text.classList.add('fade-out');
                        
                        setTimeout(() => {
                            transitionToHero();
                        }, 1200);
                    }, 3200);
                }
            }, delay);
            
            delay += 4500;
        });
    };

    const transitionToHero = () => {
        introScreen.classList.add('fade-out');
        
        setTimeout(() => {
            introScreen.classList.add('hidden');
            mainContent.classList.remove('hidden');
            
            requestAnimationFrame(() => {
                mainContent.classList.add('active');
                
                if (window.ParticleController) {
                    window.ParticleController.init();
                }
                if (window.FlowerController) {
                    window.FlowerController.init();
                }
            });
        }, 1800);
    };

    return { init };
})();

window.IntroController = IntroController;
