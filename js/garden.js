// =========================================
// A LITTLE FLOWER GARDEN
// =========================================


// =========================================
// 1. HTML ELEMENTS
// =========================================

const flowerLayer = document.getElementById('flowers-layer');
const butterflyLayer = document.getElementById('garden-butterflies');
const starsLayer = document.getElementById('stars');
const firefliesLayer = document.getElementById('fireflies');
const shootingStarsLayer = document.getElementById('shooting-stars');

const music = document.getElementById('garden-music');
const musicButton = document.getElementById('garden-music-button');

const dayButton = document.getElementById('day-button');
const nightButton = document.getElementById('night-button');
const sunsetButton = document.getElementById('sunset-button');


// =========================================
// 2. MOBILE PERFORMANCE SETTINGS
// =========================================

// Detect smaller screens

const isSmallScreen = window.matchMedia('(max-width: 600px)').matches;


// =========================================
// 3. INTERACTIVE FLOWER MESSAGES
// =========================================

const flowerMessages = [
    "Even the smallest flowers make the garden beautiful. 🌷",
    "A little reminder that beautiful things take time. 🌸",
    "May your day be filled with little reasons to smile. 🌼",
    "Some things are beautiful simply because they exist. 🌻",
    "Keep growing at your own pace. 🌱",
    "A little flower, carrying a little happiness. 🌺",
    "The world feels softer when we notice the little things. 🌷",
    "Here's a tiny reminder to enjoy the moment. 🌸",
    "Every flower has its own time to bloom. 🌼",
    "May you always find something beautiful in each day. 🌻"
];


// CREATE MESSAGE POPUP

const flowerMessage = document.createElement('div');

flowerMessage.className = 'flower-message';

flowerMessage.setAttribute('aria-live', 'polite');

document.body.appendChild(flowerMessage);


// HIDE MESSAGE WHEN CLICKING OUTSIDE A FLOWER

document.addEventListener('click', function () {

    flowerMessage.classList.remove('show');

});


// =========================================
// 4. FLOWER COLORS
// =========================================

const flowerColors = [
    '#f7a9c4',
    '#fff0a8',
    '#ffffff',
    '#d9b5f5',
    '#f6b58e',
    '#f4d4df',
    '#f7d77c',
    '#e9a7a7',
    '#c6b5e8'
];


// =========================================
// 5. CREATE FLOWER HEAD
// =========================================

function createFlowerHead(flower, variety, color) {

    const head = document.createElement('div');

    head.classList.add('flower-head', variety);

    let petalCount = 8;

    if (variety === 'tulip') {
        petalCount = 5;
    }

    if (variety === 'wildflower') {
        petalCount = 5;
    }

    for (let j = 0; j < petalCount; j++) {

        const petal = document.createElement('span');

        petal.classList.add('field-petal');

        petal.style.setProperty('--petal-color', color);

        if (variety === 'daisy' || variety === 'wildflower') {

            petal.style.transform =
                `rotate(${j * (360 / petalCount)}deg)`;

        }

        if (variety === 'tulip') {

            petal.style.transform =
                `rotate(${(j - 2) * 22}deg)`;

        }

        head.appendChild(petal);

    }

    const center = document.createElement('div');

    center.classList.add('field-center');

    head.appendChild(center);

    flower.appendChild(head);

}


// =========================================
// 6. CREATE FLOWER SPARKLES
// =========================================

function createFlowerSparkles(flower) {

    // Add temporary flower glow

    flower.classList.add('flower-glow');

    // Create sparkle particles

    for (let i = 0; i < 8; i++) {

        const sparkle = document.createElement('span');

        sparkle.classList.add('flower-sparkle');

        // Random position

        sparkle.style.left = `${20 + Math.random() * 60}%`;

        sparkle.style.top = `${10 + Math.random() * 70}%`;

        // Random animation delay

        sparkle.style.animationDelay = `${Math.random() * 0.3}s`;

        // Random sparkle size

        const size = Math.random() * 5 + 4;

        sparkle.style.width = `${size}px`;

        sparkle.style.height = `${size}px`;

        flower.appendChild(sparkle);

        // Remove sparkle after animation

        sparkle.addEventListener('animationend', function () {

            sparkle.remove();

        });

    }

    // Remove glow after animation

    setTimeout(function () {

        flower.classList.remove('flower-glow');

    }, 1200);

}


// =========================================
// 7. CREATE INDIVIDUAL FLOWERS
// =========================================

function createFlower(index, totalFlowers) {

    const flower = document.createElement('div');

    flower.classList.add('field-flower');


    // FLOWER VARIETY

    const varieties = [
        'daisy',
        'tulip',
        'wildflower'
    ];

    const variety = varieties[
        Math.floor(Math.random() * varieties.length)
    ];

    flower.classList.add(variety);


    // FLOWER LAYERS

    let size;
    let bottom;
    let depth;

    if (index < totalFlowers * 0.4) {

        // Background flowers

        size = Math.random() * 15 + 25;
        bottom = Math.random() * 100 + 100;
        depth = 1;

    } else if (index < totalFlowers * 0.75) {

        // Middle flowers

        size = Math.random() * 20 + 40;
        bottom = Math.random() * 65 + 35;
        depth = 2;

    } else {

        // Foreground flowers

        size = Math.random() * 30 + 60;
        bottom = Math.random() * 35;
        depth = 3;

    }


    // RANDOM FLOWER POSITION

    const position = Math.random() * 100;

    const color = flowerColors[
        Math.floor(Math.random() * flowerColors.length)
    ];


    // ANIMATION SETTINGS

    const swayDuration = Math.random() * 2 + 3;

    const bloomDelay = Math.random() * 5;

    const delay = Math.random() * -5;


    // APPLY CSS VARIABLES

    flower.style.setProperty('--flower-size', `${size}px`);

    flower.style.setProperty('--left', `${position}%`);

    flower.style.setProperty('--bottom', `${bottom}px`);

    flower.style.setProperty('--petal-color', color);

    flower.style.setProperty('--sway-duration', `${swayDuration}s`);

    flower.style.setProperty('--delay', `${delay}s`);

    flower.style.setProperty('--bloom-delay', `${bloomDelay}s`);


    // FLOWER DEPTH

    flower.style.zIndex = depth;

    flower.style.opacity =
        depth === 1 ? '0.65' :
        depth === 2 ? '0.85' : '1';


    // CREATE FLOWER HEAD

    createFlowerHead(flower, variety, color);


    // CREATE STEM

    const stem = document.createElement('div');

    stem.classList.add('field-stem');


    // CREATE LEAVES

    const leftLeaf = document.createElement('span');

    leftLeaf.classList.add('field-leaf', 'left-leaf');


    const rightLeaf = document.createElement('span');

    rightLeaf.classList.add('field-leaf', 'right-leaf');


    // ASSEMBLE FLOWER

    flower.appendChild(stem);

    flower.appendChild(leftLeaf);

    flower.appendChild(rightLeaf);


    // =========================================
    // INTERACTIVE FLOWER CLICK
    // =========================================

    flower.style.cursor = 'pointer';

    flower.setAttribute('role', 'button');

    flower.setAttribute('tabindex', '0');


    function showFlowerMessage(event) {

        event.stopPropagation();

        // Create magical sparkles

        createFlowerSparkles(flower);

        // Select a random message

        const randomMessage = flowerMessages[
            Math.floor(Math.random() * flowerMessages.length)
        ];

        // Display message

        flowerMessage.textContent = randomMessage;

        flowerMessage.classList.add('show');

    }


    flower.addEventListener('click', showFlowerMessage);

    flower.addEventListener('keydown', function (event) {

        if (event.key === 'Enter' || event.key === ' ') {

            event.preventDefault();

            showFlowerMessage(event);

        }

    });


    // ADD TO FLOWER FIELD

    flowerLayer.appendChild(flower);

}


// =========================================
// 8. CREATE FLOWER FIELD
// =========================================

function createFlowers() {

    if (!flowerLayer) return;

    flowerLayer.innerHTML = '';

    // Fewer flowers on smaller screens

    const numberOfFlowers = isSmallScreen ? 70 : 100;

    for (let i = 0; i < numberOfFlowers; i++) {

        createFlower(i, numberOfFlowers);

    }

}

createFlowers();


// =========================================
// 9. CREATE BUTTERFLIES
// =========================================

function createButterflies() {

    if (!butterflyLayer) return;

    butterflyLayer.innerHTML = '';

    // Fewer butterflies on smaller screens

    const numberOfButterflies = isSmallScreen ? 4 : 7;

    for (let i = 0; i < numberOfButterflies; i++) {

        const butterfly = document.createElement('div');

        butterfly.classList.add('garden-butterfly');

        butterfly.textContent = '🦋';

        butterfly.style.setProperty(
            '--left',
            `${Math.random() * 90}%`
        );

        butterfly.style.setProperty(
            '--top',
            `${20 + Math.random() * 60}%`
        );

        butterfly.style.setProperty(
            '--duration',
            `${5 + Math.random() * 5}s`
        );

        butterfly.style.setProperty(
            '--delay',
            `${Math.random() * -5}s`
        );

        butterflyLayer.appendChild(butterfly);

    }

}

createButterflies();


// =========================================
// 10. CREATE STARS
// =========================================

function createStars() {

    if (!starsLayer) return;

    starsLayer.innerHTML = '';

    // Fewer stars on smaller screens

    const numberOfStars = isSmallScreen ? 45 : 90;

    for (let i = 0; i < numberOfStars; i++) {

        const star = document.createElement('span');

        star.classList.add('star');

        star.style.left = `${Math.random() * 100}%`;

        star.style.top = `${Math.random() * 75}%`;

        star.style.animationDelay = `${Math.random() * 3}s`;

        const size = Math.random() * 3 + 1;

        star.style.width = `${size}px`;

        star.style.height = `${size}px`;

        starsLayer.appendChild(star);

    }

}

createStars();


// =========================================
// 11. CREATE FIREFLIES
// =========================================

function createFireflies() {

    if (!firefliesLayer) return;

    firefliesLayer.innerHTML = '';

    // Fewer fireflies on smaller screens

    const numberOfFireflies = isSmallScreen ? 10 : 20;

    for (let i = 0; i < numberOfFireflies; i++) {

        const firefly = document.createElement('span');

        firefly.classList.add('firefly');


        // RANDOM POSITION

        firefly.style.setProperty(
            '--left',
            `${Math.random() * 100}%`
        );

        firefly.style.setProperty(
            '--top',
            `${Math.random() * 85}%`
        );


        // FLOATING ANIMATION

        firefly.style.setProperty(
            '--duration',
            `${5 + Math.random() * 7}s`
        );

        firefly.style.setProperty(
            '--delay',
            `${Math.random() * -6}s`
        );


        // RANDOM MOVEMENT

        firefly.style.setProperty(
            '--move-x',
            `${Math.random() * 50 - 25}px`
        );

        firefly.style.setProperty(
            '--move-y',
            `${Math.random() * 50 - 25}px`
        );


        firefliesLayer.appendChild(firefly);

    }

}

createFireflies();


// =========================================
// 12. CREATE SHOOTING STARS
// =========================================

function createShootingStar() {

    if (!shootingStarsLayer) return;

    // Only create shooting stars during Night mode

    if (!document.body.classList.contains('night-mode')) return;

    const star = document.createElement('span');

    star.classList.add('shooting-star');


    // RANDOM POSITION

    star.style.setProperty(
        '--left',
        `${60 + Math.random() * 40}%`
    );

    star.style.setProperty(
        '--top',
        `${Math.random() * 45}%`
    );


    // ANIMATION DURATION

    star.style.setProperty(
        '--duration',
        `${1.5 + Math.random() * 1.5}s`
    );


    shootingStarsLayer.appendChild(star);


    // REMOVE AFTER ANIMATION

    star.addEventListener('animationend', function () {

        star.remove();

    });

}


// =========================================
// 13. SHOOTING STAR INTERVAL
// =========================================

setInterval(function () {

    if (document.body.classList.contains('night-mode')) {

        createShootingStar();

    }

}, 4000);


// =========================================
// 14. CHANGE ATMOSPHERE
// =========================================

function changeAtmosphere(mode) {

    document.body.classList.remove(
        'day-mode',
        'night-mode',
        'sunset-mode'
    );

    document.body.classList.add(`${mode}-mode`);


    // RESET BUTTONS

    if (dayButton) dayButton.classList.remove('active');

    if (nightButton) nightButton.classList.remove('active');

    if (sunsetButton) sunsetButton.classList.remove('active');


    // ACTIVATE SELECTED BUTTON

    if (mode === 'day' && dayButton) {

        dayButton.classList.add('active');

    } else if (mode === 'night' && nightButton) {

        nightButton.classList.add('active');

    } else if (mode === 'sunset' && sunsetButton) {

        sunsetButton.classList.add('active');

    }

}


// =========================================
// 15. DAY BUTTON
// =========================================

if (dayButton) {

    dayButton.addEventListener('click', function () {

        changeAtmosphere('day');

    });

}


// =========================================
// 16. NIGHT BUTTON
// =========================================

if (nightButton) {

    nightButton.addEventListener('click', function () {

        changeAtmosphere('night');

    });

}


// =========================================
// 17. SUNSET BUTTON
// =========================================

if (sunsetButton) {

    sunsetButton.addEventListener('click', function () {

        changeAtmosphere('sunset');

    });

}


// =========================================
// 18. CONTINUOUS MUSIC PLAYER
// =========================================

const MUSIC_POSITION_KEY = 'bouquetMusicPosition';

const MUSIC_PLAYING_KEY = 'bouquetMusicPlaying';

let isLeavingPage = false;


// RESTORE PREVIOUS MUSIC POSITION

if (music) {

    const savedPosition = sessionStorage.getItem(MUSIC_POSITION_KEY);

    const wasPlaying = sessionStorage.getItem(MUSIC_PLAYING_KEY);

    if (savedPosition !== null) {

        music.addEventListener('loadedmetadata', function restoreMusic() {

            music.currentTime = Number(savedPosition);

            music.removeEventListener('loadedmetadata', restoreMusic);

            if (wasPlaying === 'true') {

                music.play().catch(error => {

                    console.log(
                        'Browser requires interaction to resume music:',
                        error
                    );

                });

            }

        });

    }


    // SAVE MUSIC POSITION

    music.addEventListener('timeupdate', function () {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            music.currentTime
        );

    });


    // SAVE STATE BEFORE LEAVING THE PAGE

    window.addEventListener('pagehide', function () {

        isLeavingPage = true;

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            music.currentTime
        );

        sessionStorage.setItem(
            MUSIC_PLAYING_KEY,
            String(!music.paused)
        );

    });


    // DETECT NAVIGATION LINKS

    document.addEventListener('click', function (event) {

        const link = event.target.closest('a');

        if (
            link &&
            link.href &&
            link.origin === window.location.origin &&
            link.target !== '_blank'
        ) {

            isLeavingPage = true;

            sessionStorage.setItem(
                MUSIC_POSITION_KEY,
                music.currentTime
            );

            sessionStorage.setItem(
                MUSIC_PLAYING_KEY,
                String(!music.paused)
            );

        }

    });


    // MUSIC BUTTON

    if (musicButton) {

        musicButton.addEventListener('click', async function () {

            if (music.paused) {

                try {

                    await music.play();

                } catch (error) {

                    console.error(
                        'Garden music could not play:',
                        error
                    );

                    musicButton.textContent = '♫ Music Error';

                }

            } else {

                music.pause();

            }

        });


        music.addEventListener('play', function () {

            musicButton.textContent = '♫ Pause Music';

            musicButton.classList.add('active');

            sessionStorage.setItem(MUSIC_PLAYING_KEY, 'true');

        });


        music.addEventListener('pause', function () {

            musicButton.textContent = '♫ Play Music';

            musicButton.classList.remove('active');

            if (!isLeavingPage) {

                sessionStorage.setItem(
                    MUSIC_PLAYING_KEY,
                    'false'
                );

            }

        });

    }

}


// =========================================
// 19. INITIAL ATMOSPHERE
// =========================================

changeAtmosphere('day');