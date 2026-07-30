// Handles Secret Letter Experience & Easter Egg Modal
const LetterController = (() => {
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const letterContent = document.getElementById('letter-content');
    const btnContinueLetter = document.getElementById('btn-continue-letter');
    const easterEggModal = document.getElementById('easter-egg-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const easterEggTrigger = document.getElementById('easter-egg-trigger');

    const rawMessage = `Happy National Girlfriend Day. 
Thank you for being the quiet comfort in my noisiest days, and the brightest smile in every room. 
Having you in my life is a reminder of how simple and beautiful happiness can be. 
I created this small digital sanctuary just for you, to celebrate how truly special you are to me. 
Every moment with you is a gift I cherish deeply.`;

    let isLetterOpened = false;
    let typeIndex = 0;

    const init = () => {
        if (btnContinueLetter) {
            btnContinueLetter.addEventListener('click', () => {
                const endingSection = document.getElementById('ending-section');
                if (endingSection) {
                    endingSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }
        if (envelopeWrapper) {
            envelopeWrapper.addEventListener('click', openLetter, { once: true });
        }
        if (closeModalBtn) {
            closeModalBtn.addEventListener('click', closeEasterEgg);
        }
        if (easterEggTrigger) {
            easterEggTrigger.addEventListener('dblclick', triggerEasterEgg);
            easterEggTrigger.addEventListener('click', handleMobileSecretTap);
        }
    };

    let tapCount = 0;
    let tapTimer = null;
    const handleMobileSecretTap = () => {
        tapCount++;
        if (tapCount === 1) {
            tapTimer = setTimeout(() => { tapCount = 0; }, 600);
        } else if (tapCount >= 3) {
            clearTimeout(tapTimer);
            tapCount = 0;
            triggerEasterEgg();
        }
    };

    const openLetter = () => {
        if (isLetterOpened) return;
        isLetterOpened = true;

        envelopeWrapper.classList.add('open');

        // Play soft Web Audio chime when letter unfolds
        playChime();

        // Start Typewriter effect
        setTimeout(() => {
            typeWriter();
        }, 800);
    };

    const typeWriter = () => {
        if (typeIndex < rawMessage.length) {
            if (letterContent) {
                letterContent.innerHTML += rawMessage.charAt(typeIndex) === '\n' ? '<br>' : rawMessage.charAt(typeIndex);
            }
            typeIndex++;
            setTimeout(typeWriter, 35);
        } else {
            // Show continue button after text finishes typing
            if (btnContinueLetter) {
                btnContinueLetter.classList.remove('hidden');
                requestAnimationFrame(() => {
                    btnContinueLetter.classList.add('active');
                });
            }
        }
    };

    const playChime = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const now = ctx.currentTime;
            
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * 0.12);
                
                gain.gain.setValueAtTime(0, now + i * 0.12);
                gain.gain.linearRampToValueAtTime(0.08, now + i * 0.12 + 0.05);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 1.5);
                
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                osc.start(now + i * 0.12);
                osc.stop(now + i * 0.12 + 1.6);
            });
        } catch (e) {
            console.log("Letter chime audio error", e);
        }
    };

    const triggerEasterEgg = () => {
        if (easterEggModal) {
            easterEggModal.classList.add('active');
            playChime();
        }
    };

    const closeEasterEgg = () => {
        if (easterEggModal) {
            easterEggModal.classList.remove('active');
        }
    };

    return { init, triggerEasterEgg };
})();

window.LetterController = LetterController;
