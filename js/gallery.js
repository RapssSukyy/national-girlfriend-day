const GalleryController = (() => {
    const flowerSection = document.getElementById('flower-section');
    const museumSection = document.getElementById('museum-section');
    const gamesSection = document.getElementById('games-section');
    const letterSection = document.getElementById('letter-section');
    const endingSection = document.getElementById('ending-section');
    const items = document.querySelectorAll('.gallery-item');

    const init = () => {
        document.body.style.overflow = 'hidden';
        
        flowerSection.style.opacity = '0';
        flowerSection.style.filter = 'blur(20px)';
        
        setTimeout(() => {
            flowerSection.classList.add('hidden');
            
            // Reveal scrollable content sections
            if (museumSection) museumSection.classList.remove('hidden');
            if (gamesSection) gamesSection.classList.remove('hidden');
            if (letterSection) letterSection.classList.remove('hidden');
            if (endingSection) endingSection.classList.remove('hidden');

            document.body.style.overflow = 'auto'; // Unlock scroll
            
            setupIntersectionObserver();
            setupParallax();

            // Initialize remaining section controllers
            if (window.GamesController) window.GamesController.init();
            if (window.LetterController) window.LetterController.init();
            if (window.EndingController) window.EndingController.init();

            // Scroll smoothly to top of Museum of Her
            museumSection.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    };

    const setupIntersectionObserver = () => {
        const options = {
            root: null,
            rootMargin: '0px',
            threshold: 0.25
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, options);

        items.forEach(item => {
            observer.observe(item);
        });
    };

    const setupParallax = () => {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            items.forEach((item) => {
                const img = item.querySelector('.gallery-img-wrapper');
                if (!img) return;
                const offset = item.offsetTop;
                const distance = scrolled - offset;
                
                if (Math.abs(distance) < window.innerHeight) {
                    img.style.transform = `translateY(${distance * 0.08}px)`;
                }
            });
        }, { passive: true });
    };

    return { init };
})();

window.GalleryController = GalleryController;
