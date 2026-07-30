// Handles Interactive Mini Games Section
const GamesController = (() => {
    const gamesSection = document.getElementById('games-section');
    const memoryGrid = document.getElementById('memory-grid');
    const catchContainer = document.getElementById('catch-hearts-container');
    const scoreElement = document.getElementById('game-score');
    const winMsgElement = document.getElementById('game-win-msg');

    let memoryCards = [];
    let flippedCards = [];
    let matchedPairs = 0;
    const totalPairs = 4;

    let score = 0;
    let heartInterval = null;

    const photos = [
        'assets/photos/gallery01.jpg',
        'assets/photos/gallery02.jpg',
        'assets/photos/gallery03.jpg',
        'assets/photos/gallery04.jpg'
    ];

    const init = () => {
        setupTabs();
        initMemoryGame();
        initCatchHeartsGame();
    };

    const setupTabs = () => {
        const tabBtns = document.querySelectorAll('.tab-btn');
        const panels = document.querySelectorAll('.game-panel');

        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('active'));
                panels.forEach(p => p.classList.add('hidden'));

                btn.classList.add('active');
                const targetId = btn.getAttribute('data-target');
                const targetPanel = document.getElementById(targetId);
                if (targetPanel) {
                    targetPanel.classList.remove('hidden');
                }
            });
        });
    };

    // --- GAME 1: MEMORY MATCH ---
    const initMemoryGame = () => {
        if (!memoryGrid) return;
        memoryGrid.innerHTML = '';
        matchedPairs = 0;

        // Duplicate and shuffle photos
        const cardDeck = [...photos, ...photos].sort(() => Math.random() - 0.5);

        cardDeck.forEach((imgUrl, index) => {
            const card = document.createElement('div');
            card.classList.add('memory-card');
            card.setAttribute('data-photo', imgUrl);
            card.setAttribute('data-id', index);

            card.innerHTML = `
                <div class="memory-card-inner">
                    <div class="memory-card-front">♥</div>
                    <div class="memory-card-back">
                        <img src="${imgUrl}" alt="Memory Card">
                    </div>
                </div>
            `;

            card.addEventListener('click', () => handleCardClick(card));
            memoryGrid.appendChild(card);
        });
    };

    const handleCardClick = (card) => {
        if (flippedCards.length >= 2 || card.classList.contains('flipped') || card.classList.contains('matched')) {
            return;
        }

        card.classList.add('flipped');
        flippedCards.push(card);

        if (flippedCards.length === 2) {
            checkMatch();
        }
    };

    const checkMatch = () => {
        const [card1, card2] = flippedCards;
        const photo1 = card1.getAttribute('data-photo');
        const photo2 = card2.getAttribute('data-photo');

        if (photo1 === photo2) {
            card1.classList.add('matched');
            card2.classList.add('matched');
            matchedPairs++;
            flippedCards = [];

            if (matchedPairs === totalPairs) {
                setTimeout(() => {
                    if (winMsgElement) {
                        winMsgElement.textContent = "Matching Complete! You captured all memories ✨";
                    }
                }, 500);
            }
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
            }, 1000);
        }
    };

    // --- GAME 2: CATCH HEARTS ---
    const initCatchHeartsGame = () => {
        if (!catchContainer) return;
        score = 0;
        updateScore();

        // Spawn falling hearts inside container
        catchContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('falling-heart-target')) {
                score += 10;
                updateScore();
                
                // Pop effect
                e.target.style.transform = 'scale(1.5)';
                e.target.style.opacity = '0';
                setTimeout(() => {
                    if (e.target.parentNode) e.target.parentNode.removeChild(e.target);
                }, 200);

                if (score >= 100 && winMsgElement) {
                    winMsgElement.textContent = "100 Points! You hold my entire heart ❤️";
                }
            }
        });

        // Interval to spawn targets
        if (heartInterval) clearInterval(heartInterval);
        heartInterval = setInterval(spawnFallingHeartTarget, 1200);
    };

    const spawnFallingHeartTarget = () => {
        if (!catchContainer || catchContainer.offsetParent === null) return;

        const heart = document.createElement('div');
        heart.classList.add('falling-heart-target');
        heart.innerHTML = '♥';
        
        const left = Math.random() * 85 + 5;
        const duration = Math.random() * 3 + 3;

        heart.style.left = `${left}%`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.color = ['#ff2e63', '#ff6b81', '#e84393', '#ffb6c1'][Math.floor(Math.random() * 4)];

        catchContainer.appendChild(heart);

        setTimeout(() => {
            if (heart.parentNode) heart.parentNode.removeChild(heart);
        }, duration * 1000);
    };

    const updateScore = () => {
        if (scoreElement) {
            scoreElement.textContent = `Hearts Captured: ${score}`;
        }
    };

    return { init };
})();

window.GamesController = GamesController;
