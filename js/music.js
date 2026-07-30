// Handles Background Music & Web Audio Fallback
const MusicController = (() => {
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    let isPlaying = false;
    let audioCtx = null;

    const init = () => {
        if (musicBtn) {
            musicBtn.addEventListener('click', toggle);
        }
    };

    const startSynthMusic = () => {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            if (!audioCtx) {
                audioCtx = new AudioContext();
            }
            
            const chords = [
                [261.63, 329.63, 392.00, 493.88], // Cmaj7
                [220.00, 261.63, 329.63, 392.00], // Am7
                [174.61, 220.00, 261.63, 329.63], // Fmaj7
                [196.00, 246.94, 293.66, 349.23]  // G7
            ];
            
            let chordIdx = 0;
            const playChord = () => {
                if (!audioCtx || audioCtx.state === 'closed' || !isPlaying) return;
                const now = audioCtx.currentTime;
                const notes = chords[chordIdx % chords.length];
                chordIdx++;
                
                notes.forEach(freq => {
                    const osc = audioCtx.createOscillator();
                    const gain = audioCtx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now);
                    
                    gain.gain.setValueAtTime(0, now);
                    gain.gain.linearRampToValueAtTime(0.04, now + 1.5);
                    gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.5);
                    
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    
                    osc.start(now);
                    osc.stop(now + 6);
                });
            };
            
            playChord();
            setInterval(playChord, 5000);
            isPlaying = true;
            updateBtnState();
        } catch(e) {
            console.log("Synth audio fallback error", e);
        }
    };

    const play = () => {
        if (isPlaying) return;
        if (bgMusic && bgMusic.src) {
            bgMusic.volume = 0;
            bgMusic.play().then(() => {
                isPlaying = true;
                fadeInAudio();
                updateBtnState();
            }).catch(err => {
                console.log("Audio file play failed, launching ambient synth music fallback:", err);
                isPlaying = true;
                startSynthMusic();
            });
        } else {
            isPlaying = true;
            startSynthMusic();
        }
    };

    const fadeInAudio = () => {
        let vol = 0;
        const fadeInterval = setInterval(() => {
            if (vol < 0.6) {
                vol += 0.05;
                if (bgMusic) bgMusic.volume = Math.min(vol, 0.6);
            } else {
                clearInterval(fadeInterval);
            }
        }, 200);
    };

    const toggle = () => {
        if (isPlaying) {
            if (bgMusic) bgMusic.pause();
            if (audioCtx) audioCtx.suspend();
            isPlaying = false;
        } else {
            if (bgMusic && bgMusic.src) {
                bgMusic.play().catch(() => startSynthMusic());
            }
            if (audioCtx) audioCtx.resume();
            isPlaying = true;
        }
        updateBtnState();
    };

    const updateBtnState = () => {
        if (musicBtn) {
            if (isPlaying) {
                musicBtn.classList.remove('paused');
            } else {
                musicBtn.classList.add('paused');
            }
        }
    };

    return { init, play, toggle };
})();

window.MusicController = MusicController;
