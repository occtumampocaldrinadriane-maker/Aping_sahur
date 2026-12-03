// ========================================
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

document.addEventListener('click', function (event) {

    if (!event.target.closest('.field-flower')) {

        flowerMessage.classList.remove('show');

    }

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

    flower.classList.add('flower-glow');

    for (let i = 0; i < 8; i++) {

        const sparkle = document.createElement('span');

        sparkle.classList.add('flower-sparkle');

        sparkle.style.left = `${20 + Math.random() * 60}%`;

        sparkle.style.top = `${10 + Math.random() * 70}%`;

        sparkle.style.animationDelay = `${Math.random() * 0.3}s`;

        const size = Math.random() * 5 + 4;

        sparkle.style.width = `${size}px`;

        sparkle.style.height = `${size}px`;

        flower.appendChild(sparkle);

        sparkle.addEventListener('animationend', function () {

            sparkle.remove();

        });

    }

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

        size = Math.random() * 15 + 25;
        bottom = Math.random() * 100 + 100;
        depth = 1;

    } else if (index < totalFlowers * 0.75) {

        size = Math.random() * 20 + 40;
        bottom = Math.random() * 65 + 35;
        depth = 2;

    } else {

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


    // INTERACTIVE FLOWER CLICK

    flower.style.cursor = 'pointer';

    flower.setAttribute('role', 'button');

    flower.setAttribute('tabindex', '0');


    function showFlowerMessage(event) {

        event.stopPropagation();

        // FLOWER SPARKLES

        createFlowerSparkles(flower);


        // RANDOM FLOWER MESSAGE

        const randomMessage = flowerMessages[
            Math.floor(Math.random() * flowerMessages.length)
        ];

        flowerMessage.textContent = randomMessage;

        flowerMessage.classList.add('show');


        // MAKE WAGURI REACT

        showWaguriFlowerReaction();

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

    const numberOfButterflies = isSmallScreen ? 4 : 7;

    for (let i = 0; i < numberOfButterflies; i++) {

        const butterfly = document.createElement('div');

        butterfly.classList.add('garden-butterfly');

        butterfly.textContent = '🦋';

        butterfly.style.cursor = 'pointer';

        butterfly.setAttribute('role', 'button');

        butterfly.setAttribute('tabindex', '0');

        butterfly.setAttribute('aria-label', 'Talk about this butterfly');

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

    dayButton.addEventListener('click', function (event) {

        event.stopPropagation();

        changeAtmosphere('day');

        showWaguriAtmosphereReaction('day');

    });

}


// =========================================
// 16. NIGHT BUTTON
// =========================================

if (nightButton) {

    nightButton.addEventListener('click', function (event) {

        event.stopPropagation();

        changeAtmosphere('night');

        showWaguriAtmosphereReaction('night');

    });

}


// =========================================
// 17. SUNSET BUTTON
// =========================================

if (sunsetButton) {

    sunsetButton.addEventListener('click', function (event) {

        event.stopPropagation();

        changeAtmosphere('sunset');

        showWaguriAtmosphereReaction('sunset');

    });

}


// =========================================
// 18. CONTINUOUS MUSIC PLAYER
// =========================================

const MUSIC_POSITION_KEY = 'bouquetMusicPosition';

const MUSIC_PLAYING_KEY = 'bouquetMusicPlaying';

let isNavigating = false;


// RESTORE PREVIOUS MUSIC POSITION

if (music) {

    const savedPosition = sessionStorage.getItem(MUSIC_POSITION_KEY);

    const wasPlaying = sessionStorage.getItem(MUSIC_PLAYING_KEY);

    if (savedPosition !== null) {

        music.addEventListener('loadedmetadata', function restoreMusic() {

            const position = Number(savedPosition);

            if (Number.isFinite(position) && position >= 0) {

                music.currentTime = position;

            }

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


    // SAVE MUSIC POSITION REGULARLY

    music.addEventListener('timeupdate', function () {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            music.currentTime
        );

    });


    // SAVE MUSIC STATE BEFORE NAVIGATION

    function saveMusicState() {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            music.currentTime
        );

        sessionStorage.setItem(
            MUSIC_PLAYING_KEY,
            String(!music.paused)
        );

    }


    // DETECT NAVIGATION LINKS

    document.addEventListener('click', function (event) {

        const link = event.target.closest('a');

        if (
            link &&
            link.href &&
            link.origin === window.location.origin &&
            link.target !== '_blank'
        ) {

            isNavigating = true;

            saveMusicState();

        }

    });


    // SAVE WHEN LEAVING THE PAGE

    window.addEventListener('pagehide', function () {

        if (!isNavigating) {

            saveMusicState();

        } else {

            sessionStorage.setItem(
                MUSIC_POSITION_KEY,
                music.currentTime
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


        // UPDATE BUTTON WHEN MUSIC STARTS

        music.addEventListener('play', function () {

            musicButton.textContent = '♫ Pause Music';

            musicButton.classList.add('active');

            sessionStorage.setItem(
                MUSIC_PLAYING_KEY,
                'true'
            );

        });


        // UPDATE BUTTON WHEN MUSIC STOPS

        music.addEventListener('pause', function () {

            musicButton.textContent = '♫ Play Music';

            musicButton.classList.remove('active');

            if (!isNavigating) {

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


// =========================================
// 20. WAGURI COMPANION SYSTEM
// =========================================

const waguriButton = document.getElementById('waguri-button');
const waguriMessage = document.getElementById('waguri-message');
const waguriImage = document.getElementById('waguri-image');


// =========================================
// WAGURI EXPRESSIONS
// =========================================

const waguriExpressions = {

    happy: './assets/images/waguri-happy.jpg',

    surprised: './assets/images/waguri-surprised.jpg',

    sleepy: './assets/images/waguri-sleepy.jpg',

    excited: './assets/images/waguri-excited.jpg',

    default: './assets/images/waguri.gif'

};


// =========================================
// WAGURI DIALOGUES
// =========================================

const waguriMessages = {

    day: [

        "Good morning! Isn't the sunshine lovely? ☀️",
        "The flowers look so happy under this sunlight!",
        "I think today is a wonderful day to explore.",
        "Look at those butterflies enjoying the sunshine! 🦋",
        "The garden feels so warm and cheerful today.",
        "I wonder if the flowers enjoy sunny days too.",
        "A little sunshine can make everything brighter. ♡",
        "Let's enjoy this beautiful afternoon together!",
        "The daisies look especially pretty today!",
        "I wish every day could be this peaceful."

    ],

    sunset: [

        "The sky looks like it's painted with warm colors.",
        "I really love watching the sunset. 🌅",
        "Everything looks so dreamy in this light.",
        "The flowers look golden under the evening sky.",
        "I wonder if the sun knows how beautiful it looks.",
        "Let's stay here until the sky changes colors.",
        "There's something special about quiet evenings.",
        "The sunset makes this garden feel magical. ♡",
        "I think orange and pink are lovely colors!",
        "What a beautiful way to end the day."

    ],

    night: [

        "Look at all those beautiful stars! ✨",
        "The moon is keeping us company tonight.",
        "I love how peaceful the garden feels at night.",
        "The little fireflies look like tiny stars!",
        "I wonder what the stars are dreaming about.",
        "The night sky is so beautiful, isn't it?",
        "Let's enjoy this quiet little moment.",
        "I think the flowers are resting now. 🌷",
        "The stars make everything feel magical.",
        "It's a lovely night to stay a little longer. ♡"

    ],

    general: [

        "Hello! I'm happy you're here! ♡",
        "Look at all these lovely flowers!",
        "Did you see that butterfly? So pretty!",
        "Every flower has its own little story.",
        "Remember to take a little break sometimes.",
        "You don't have to rush everything. Take your time.",
        "Even the smallest progress is still progress!",
        "I hope something wonderful happens to you today.",
        "Hehe! I think I'll stay here a little longer.",
        "See you again! I'll be right here. ♡"

    ]

};


// =========================================
// GET CURRENT ATMOSPHERE
// =========================================

function getWaguriAtmosphere() {

    if (document.body.classList.contains('night-mode')) {
        return 'night';
    }

    if (document.body.classList.contains('sunset-mode')) {
        return 'sunset';
    }

    return 'day';

}


// =========================================
// CHANGE WAGURI EXPRESSION
// =========================================

function changeWaguriExpression(expression) {

    if (!waguriImage) return;

    const newImage = waguriExpressions[expression] ||
        waguriExpressions.default;

    waguriImage.src = newImage;

}


// =========================================
// DETERMINE EXPRESSION FROM DIALOGUE
// =========================================

function getWaguriExpression(message) {

    const text = message.toLowerCase();


    // NIGHTTIME / SLEEPY

    if (
        text.includes('stars') ||
        text.includes('moon') ||
        text.includes('night') ||
        text.includes('sleeping') ||
        text.includes('fireflies')
    ) {

        return 'sleepy';

    }


    // SURPRISED

    if (
        text.includes('look!') ||
        text.includes('oh!') ||
        text.includes('psst') ||
        text.includes('secret')
    ) {

        return 'surprised';

    }


    // EXCITED

    if (
        text.includes('butterfly') ||
        text.includes('flowers') ||
        text.includes('wonderful') ||
        text.includes('sunshine') ||
        text.includes('explore')
    ) {

        return 'excited';

    }


    // DEFAULT HAPPY EXPRESSION

    return 'happy';

}


// =========================================
// SHOW WAGURI MESSAGE
// =========================================

let previousWaguriMessage = '';

let waguriTimer = null;

let waguriHideTimer = null;


function showWaguriMessage() {

    if (!waguriMessage || !waguriButton) return;

    const atmosphere = getWaguriAtmosphere();

    const atmosphereMessages = waguriMessages[atmosphere];

    const allMessages = [
        ...atmosphereMessages,
        ...waguriMessages.general
    ];

    let randomMessage;

    do {

        randomMessage = allMessages[
            Math.floor(Math.random() * allMessages.length)
        ];

    } while (
        randomMessage === previousWaguriMessage &&
        allMessages.length > 1
    );


    previousWaguriMessage = randomMessage;


    // UPDATE DIALOGUE

    waguriMessage.textContent = randomMessage;


    // UPDATE EXPRESSION

    const expression = getWaguriExpression(randomMessage);

    changeWaguriExpression(expression);


    // SHOW SPEECH BUBBLE

    waguriMessage.classList.add('show');

    waguriButton.setAttribute('aria-expanded', 'true');


    // HIDE AFTER 4.5 SECONDS

    clearTimeout(waguriHideTimer);

    waguriHideTimer = setTimeout(() => {

        waguriMessage.classList.remove('show');

        waguriButton.setAttribute('aria-expanded', 'false');

    }, 4500);

}


// =========================================
// AUTOMATIC DIALOGUES EVERY 5 SECONDS
// =========================================

if (waguriButton && waguriMessage) {

    // FIRST GREETING AFTER 1 SECOND

    setTimeout(() => {

        showWaguriMessage();

    }, 1000);


    // NEW MESSAGE EVERY 5 SECONDS

    waguriTimer = setInterval(() => {

        showWaguriMessage();

    }, 5000);


    // CLICK WAGURI FOR AN IMMEDIATE MESSAGE

    waguriButton.addEventListener('click', function (event) {

        event.stopPropagation();

        showWaguriMessage();

    });


    // CLOSE MESSAGE WHEN CLICKING OUTSIDE

    document.addEventListener('click', function (event) {

        if (!event.target.closest('.waguri-companion')) {

            waguriMessage.classList.remove('show');

            waguriButton.setAttribute('aria-expanded', 'false');

        }

    });

}


// =========================================
// 21. WAGURI FLOWER INTERACTIONS
// =========================================

const waguriFlowerReactions = [

    {
        message: "Oh! You found a pretty one! ♡",
        expression: "surprised"
    },

    {
        message: "That's one of my favorites! 🌷",
        expression: "excited"
    },

    {
        message: "Aww, isn't it lovely?",
        expression: "happy"
    },

    {
        message: "I think this flower suits our little garden!",
        expression: "happy"
    },

    {
        message: "Hehe! You're exploring every corner!",
        expression: "excited"
    },

    {
        message: "I wonder what this flower's name is.",
        expression: "surprised"
    },

    {
        message: "Every little flower makes this place special. ♡",
        expression: "happy"
    },

    {
        message: "Be sure to look at the other flowers too!",
        expression: "excited"
    },

    {
        message: "This one looks like it belongs in a fairytale!",
        expression: "surprised"
    },

    {
        message: "I could spend all day looking at these flowers.",
        expression: "happy"
    },

    {
        message: "Oh my! Another beautiful flower!",
        expression: "surprised"
    },

    {
        message: "I think we should plant more flowers someday!",
        expression: "excited"
    }

];


// =========================================
// SHOW WAGURI'S FLOWER REACTION
// =========================================

function showWaguriFlowerReaction() {

    if (!waguriButton || !waguriMessage) return;

    const reaction = waguriFlowerReactions[
        Math.floor(Math.random() * waguriFlowerReactions.length)
    ];

    clearTimeout(waguriHideTimer);

    waguriMessage.textContent = reaction.message;

    changeWaguriExpression(reaction.expression);

    waguriMessage.classList.add('show');

    waguriButton.setAttribute('aria-expanded', 'true');

    waguriHideTimer = setTimeout(() => {

        waguriMessage.classList.remove('show');

        waguriButton.setAttribute('aria-expanded', 'false');

    }, 3500);


    // RESET AUTOMATIC DIALOGUE TIMER

    clearInterval(waguriTimer);

    waguriTimer = setInterval(() => {

        showWaguriMessage();

    }, 5000);

}


// =========================================
// 22. WAGURI SPECIAL INTERACTIONS
// =========================================


// =========================================
// SPECIAL MESSAGE FUNCTION
// =========================================

function showWaguriSpecialMessage(message, expression = 'happy') {

    if (!waguriButton || !waguriMessage) return;

    // CANCEL PREVIOUS HIDE TIMER

    clearTimeout(waguriHideTimer);


    // UPDATE MESSAGE

    waguriMessage.textContent = message;


    // CHANGE EXPRESSION

    changeWaguriExpression(expression);


    // SHOW MESSAGE

    waguriMessage.classList.add('show');

    waguriButton.setAttribute('aria-expanded', 'true');


    // HIDE MESSAGE

    waguriHideTimer = setTimeout(() => {

        waguriMessage.classList.remove('show');

        waguriButton.setAttribute('aria-expanded', 'false');

    }, 4000);


    // RESTART AUTOMATIC DIALOGUE

    clearInterval(waguriTimer);

    waguriTimer = setInterval(() => {

        showWaguriMessage();

    }, 5000);

}


// =========================================
// BUTTERFLY INTERACTIONS
// =========================================

const butterflyMessages = [

    {
        message: "Look! A butterfly! Isn't it beautiful? 🦋",
        expression: "excited"
    },

    {
        message: "I wonder where that little butterfly is going.",
        expression: "happy"
    },

    {
        message: "Hehe! They always make the garden feel magical.",
        expression: "happy"
    },

    {
        message: "That butterfly looks like it's dancing!",
        expression: "excited"
    },

    {
        message: "Oh! There's another one! ♡",
        expression: "surprised"
    },

    {
        message: "I hope the butterflies enjoy our little garden.",
        expression: "happy"
    }

];


if (butterflyLayer) {

    butterflyLayer.addEventListener('click', function (event) {

        const clickedButterfly = event.target.closest('.garden-butterfly');

        if (!clickedButterfly) return;

        event.stopPropagation();

        const reaction = butterflyMessages[
            Math.floor(Math.random() * butterflyMessages.length)
        ];

        showWaguriSpecialMessage(
            reaction.message,
            reaction.expression
        );

    });


    // KEYBOARD ACCESSIBILITY FOR BUTTERFLIES

    butterflyLayer.addEventListener('keydown', function (event) {

        const clickedButterfly = event.target.closest('.garden-butterfly');

        if (!clickedButterfly) return;

        if (event.key === 'Enter' || event.key === ' ') {

            event.preventDefault();

            event.stopPropagation();

            const reaction = butterflyMessages[
                Math.floor(Math.random() * butterflyMessages.length)
            ];

            showWaguriSpecialMessage(
                reaction.message,
                reaction.expression
            );

        }

    });

}


// =========================================
// ATMOSPHERE INTERACTIONS
// =========================================

const atmosphereMessages = {

    day: [

        {
            message: "Yay! The sunshine is back! ☀️",
            expression: "excited"
        },

        {
            message: "Everything looks brighter during the day!",
            expression: "happy"
        },

        {
            message: "I love seeing all the flowers in the sunlight.",
            expression: "happy"
        }

    ],

    sunset: [

        {
            message: "Ohh! Look at those beautiful sunset colors! 🌅",
            expression: "surprised"
        },

        {
            message: "The sky looks like a painting!",
            expression: "excited"
        },

        {
            message: "I think sunset is one of the prettiest times here.",
            expression: "happy"
        }

    ],

    night: [

        {
            message: "It's nighttime! Let's look at the stars! ✨",
            expression: "surprised"
        },

        {
            message: "The fireflies are awake!",
            expression: "excited"
        },

        {
            message: "The garden feels extra peaceful tonight.",
            expression: "sleepy"
        }

    ]

};


function showWaguriAtmosphereReaction(mode) {

    const messages = atmosphereMessages[mode];

    if (!messages) return;

    const reaction = messages[
        Math.floor(Math.random() * messages.length)
    ];

    showWaguriSpecialMessage(
        reaction.message,
        reaction.expression
    );

}


// =========================================
// FIRST VISIT GREETING
// =========================================

const WAGURI_FIRST_VISIT_KEY = 'waguriGardenVisited';

if (!localStorage.getItem(WAGURI_FIRST_VISIT_KEY)) {

    setTimeout(() => {

        showWaguriSpecialMessage(
            "Welcome to our little garden! I'm so happy you're here. Let's explore together! ♡",
            "excited"
        );

        localStorage.setItem(WAGURI_FIRST_VISIT_KEY, 'true');

    }, 1500);

}














// ========================================
// HOMEPAGE MUSIC PLAYER
// ========================================

const homeMusic = document.getElementById('background-music');
const homeMusicButton = document.getElementById('music-button');

if (homeMusic && homeMusicButton) {

    // RESTORE PREVIOUS MUSIC POSITION
    const savedHomePosition = sessionStorage.getItem(MUSIC_POSITION_KEY);
    const savedHomePlaying = sessionStorage.getItem(MUSIC_PLAYING_KEY);

    if (savedHomePosition !== null) {

        homeMusic.addEventListener('loadedmetadata', function restoreHomeMusic() {

            const position = Number(savedHomePosition);

            if (Number.isFinite(position) && position >= 0) {
                homeMusic.currentTime = position;
            }

            if (savedHomePlaying === 'true') {
                homeMusic.play().catch(error => {
                    console.log('Music requires user interaction:', error);
                });
            }

        }, { once: true });

    }

    // SAVE MUSIC POSITION
    homeMusic.addEventListener('timeupdate', function () {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            homeMusic.currentTime
        );

    });

    // PLAY / PAUSE BUTTON
    homeMusicButton.addEventListener('click', async function () {

        if (homeMusic.paused) {

            try {
                await homeMusic.play();
            } catch (error) {
                console.error('Homepage music error:', error);
                homeMusicButton.textContent = '♫ Music Error';
            }

        } else {

            homeMusic.pause();

        }

    });

    // UPDATE BUTTON WHEN PLAYING
    homeMusic.addEventListener('play', function () {

        homeMusicButton.textContent = '♫ Pause Music';
        homeMusicButton.classList.add('active');

        sessionStorage.setItem(MUSIC_PLAYING_KEY, 'true');

    });

    // UPDATE BUTTON WHEN PAUSED
    homeMusic.addEventListener('pause', function () {

        homeMusicButton.textContent = '♫ Play Music';
        homeMusicButton.classList.remove('active');

        sessionStorage.setItem(MUSIC_PLAYING_KEY, 'false');

    });

    // SAVE STATE WHEN LEAVING HOMEPAGE
    window.addEventListener('pagehide', function () {

        sessionStorage.setItem(
            MUSIC_POSITION_KEY,
            homeMusic.currentTime
        );

        sessionStorage.setItem(
            MUSIC_PLAYING_KEY,
            String(!homeMusic.paused)
        );

    });

}