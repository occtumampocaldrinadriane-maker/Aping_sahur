// =========================================
// A LITTLE BOUQUET
// =========================================


// =========================================
// 1. MUSIC PLAYER WITH CONTINUOUS PLAYBACK
// =========================================

const backgroundMusic = document.getElementById('background-music');
const musicButton = document.getElementById('music-button');

const MUSIC_POSITION_KEY = 'bouquetMusicPosition';
const MUSIC_PLAYING_KEY = 'bouquetMusicPlaying';


// Restore previous playback position
if (backgroundMusic) {

    const savedPosition = sessionStorage.getItem(MUSIC_POSITION_KEY);
    const wasPlaying = sessionStorage.getItem(MUSIC_PLAYING_KEY);

    if (savedPosition !== null) {

        backgroundMusic.addEventListener('loadedmetadata', function restoreMusic() {

            backgroundMusic.currentTime = Number(savedPosition);

            backgroundMusic.removeEventListener('loadedmetadata', restoreMusic);

            if (wasPlaying === 'true') {

                backgroundMusic.play().catch(error => {
                    console.log('Browser requires interaction to resume music:', error);
                });

            }

        });

    }

}


// Save playback position regularly
if (backgroundMusic) {

    backgroundMusic.addEventListener('timeupdate', function () {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            backgroundMusic.currentTime
        );

    });

}


// Music button
if (musicButton && backgroundMusic) {

    musicButton.addEventListener('click', async function () {

        if (backgroundMusic.paused) {

            try {

                await backgroundMusic.play();

            } catch (error) {

                console.error('Music could not play:', error);

                musicButton.textContent = '♫ Music Error';

            }

        } else {

            backgroundMusic.pause();

        }

    });


    backgroundMusic.addEventListener('pause', function () {

        musicButton.textContent = '♫ Play Music';
        musicButton.classList.remove('playing');

        sessionStorage.setItem(MUSIC_PLAYING_KEY, 'false');

    });


    backgroundMusic.addEventListener('play', function () {

        musicButton.textContent = '♫ Pause Music';
        musicButton.classList.add('playing');

        sessionStorage.setItem(MUSIC_PLAYING_KEY, 'true');

    });

}




// =========================================
// SAVE MUSIC BEFORE NAVIGATION
// =========================================

if (backgroundMusic) {

    // Save playback position when leaving the page

    window.addEventListener('pagehide', function () {

        sessionStorage.setItem(
            'bouquetMusicPosition',
            backgroundMusic.currentTime
        );

        sessionStorage.setItem(
            'bouquetMusicPlaying',
            String(!backgroundMusic.paused)
        );

    });


    // Save playback position when clicking another page

    document.addEventListener('click', function (event) {

        const link = event.target.closest('a');

        if (
            link &&
            link.href &&
            link.origin === window.location.origin &&
            link.target !== '_blank'
        ) {

            sessionStorage.setItem(
                'bouquetMusicPosition',
                backgroundMusic.currentTime
            );

            sessionStorage.setItem(
                'bouquetMusicPlaying',
                String(!backgroundMusic.paused)
            );

        }

    });

}






// =========================================
// 2. FLOATING PETALS
// =========================================

const floatingPetals = document.getElementById('floating-petals');

function createFloatingPetals() {

    if (!floatingPetals) return;

    const numberOfPetals = 15;

    for (let i = 0; i < numberOfPetals; i++) {

        const petal = document.createElement('span');

        petal.classList.add('floating-petal');

        const size = Math.random() * 10 + 8;
        const duration = Math.random() * 8 + 10;
        const delay = Math.random() * -18;
        const position = Math.random() * 100;
        const drift = Math.random() * 100 - 50;

        petal.style.left = `${position}%`;

        petal.style.setProperty('--size', `${size}px`);
        petal.style.setProperty('--duration', `${duration}s`);
        petal.style.setProperty('--delay', `${delay}s`);
        petal.style.setProperty('--drift', `${drift}px`);

        floatingPetals.appendChild(petal);

    }

}

createFloatingPetals();


// =========================================
// 3. FLOATING BUTTERFLIES
// =========================================

const butterflyLayer = document.createElement('div');

butterflyLayer.classList.add('butterfly-layer');

document.body.appendChild(butterflyLayer);


function createButterflies() {

    const numberOfButterflies = 3;

    for (let i = 0; i < numberOfButterflies; i++) {

        const butterfly = document.createElement('div');

        butterfly.classList.add('butterfly');

        butterfly.innerHTML = `
            <span class="butterfly-wing left-wing"></span>
            <span class="butterfly-body"></span>
            <span class="butterfly-wing right-wing"></span>
        `;

        const position = 15 + Math.random() * 70;
        const duration = 15 + Math.random() * 8;
        const delay = Math.random() * -15;

        butterfly.style.left = `${position}%`;
        butterfly.style.animationDuration = `${duration}s`;
        butterfly.style.animationDelay = `${delay}s`;

        butterflyLayer.appendChild(butterfly);

    }

}

createButterflies();


// =========================================
// 4. HIDDEN MESSAGE
// =========================================

const messageButton = document.getElementById('message-button');
const hiddenMessage = document.getElementById('hidden-message');

if (messageButton && hiddenMessage) {

    messageButton.addEventListener('click', function () {

        hiddenMessage.classList.toggle('show');

        if (hiddenMessage.classList.contains('show')) {

            messageButton.textContent = '♡ Close the Little Note';

        } else {

            messageButton.textContent = '♡ A Little Note for You';

        }

    });

}