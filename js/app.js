// Main App Orchestrator
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Music controller listeners
    if (window.MusicController) {
        window.MusicController.init();
    }
    // Start the intro sequence
    if (window.IntroController) {
        window.IntroController.init();
    }
});
