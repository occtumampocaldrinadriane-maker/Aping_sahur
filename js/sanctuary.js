/* =========================================
   A LITTLE SANCTUARY
   MAIN JAVASCRIPT + FIREBASE
========================================= */


/* =========================================
   1. FIREBASE IMPORTS
========================================= */

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";


// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAvUiT5Gx7gdPSu5Qb0qk_zltJAimN0WSI",
    authDomain: "aping-sahur-sanctuary.firebaseapp.com",
    projectId: "aping-sahur-sanctuary",
    storageBucket: "aping-sahur-sanctuary.firebasestorage.app",
    messagingSenderId: "372174240807",
    appId: "1:372174240807:web:a9868541a5c077d75b2202",
    measurementId: "G-YLHPFK9CMM"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);


// Initialize Firestore
const db = getFirestore(app);



/* =========================================
   2. ATMOSPHERE CONTROLS
========================================= */

const atmosphereButtons = document.querySelectorAll(
    '.atmosphere-button'
);

const body = document.body;
const sanctuary = document.querySelector('.sanctuary');

const atmosphereModes = [
    'day',
    'sunset',
    'night'
];


function changeAtmosphere(mode) {

    if (!atmosphereModes.includes(mode)) {
        return;
    }

    atmosphereModes.forEach(atmosphere => {

        body.classList.remove(`${atmosphere}-mode`);
        sanctuary.classList.remove(`${atmosphere}-mode`);

    });

    body.classList.add(`${mode}-mode`);
    sanctuary.classList.add(`${mode}-mode`);

    atmosphereButtons.forEach(button => {

        const isActive = button.dataset.mode === mode;

        button.classList.toggle('active', isActive);

        button.setAttribute(
            'aria-pressed',
            isActive ? 'true' : 'false'
        );

    });

    localStorage.setItem('sanctuaryAtmosphere', mode);

}


// Atmosphere button events
atmosphereButtons.forEach(button => {

    button.addEventListener('click', () => {

        changeAtmosphere(button.dataset.mode);

    });

});


// Restore previously selected atmosphere
const savedAtmosphere = localStorage.getItem(
    'sanctuaryAtmosphere'
);

if (atmosphereModes.includes(savedAtmosphere)) {

    changeAtmosphere(savedAtmosphere);

} else {

    changeAtmosphere('day');

}



/* =========================================
   3. THE UNSPOKEN WORDS
   WRITING MODAL ELEMENTS
========================================= */

const openWritingButton = document.getElementById(
    'open-writing-modal'
);

const writingModal = document.getElementById(
    'writing-modal'
);

const closeWritingButton = document.getElementById(
    'close-writing-modal'
);

const writingOverlay = document.getElementById(
    'writing-modal-overlay'
);

const writingForm = document.getElementById(
    'writing-form'
);

const visitorMessage = document.getElementById(
    'visitor-message'
);

const characterCount = document.getElementById(
    'character-count'
);

const writingFeedback = document.getElementById(
    'writing-feedback'
);

const submitWritingButton = document.getElementById(
    'submit-writing'
);

let previousFocusedElement = null;



/* =========================================
   4. OPEN WRITING MODAL
========================================= */

function openWritingModal() {

    if (!writingModal) {
        return;
    }

    previousFocusedElement = document.activeElement;

    writingModal.hidden = false;

    writingModal.setAttribute(
        'aria-hidden',
        'false'
    );

    document.body.style.overflow = 'hidden';

    setTimeout(() => {

        visitorMessage.focus();

    }, 100);

}


if (openWritingButton) {

    openWritingButton.addEventListener('click', () => {

        openWritingModal();

    });

}



/* =========================================
   5. CLOSE WRITING MODAL
========================================= */

function closeWritingModal() {

    if (!writingModal) {
        return;
    }

    writingModal.hidden = true;

    writingModal.setAttribute(
        'aria-hidden',
        'true'
    );

    document.body.style.overflow = '';

    if (previousFocusedElement) {

        previousFocusedElement.focus();

    }

}


// Close button
if (closeWritingButton) {

    closeWritingButton.addEventListener('click', () => {

        closeWritingModal();

    });

}


// Close overlay
if (writingOverlay) {

    writingOverlay.addEventListener('click', () => {

        closeWritingModal();

    });

}


// Escape key
document.addEventListener('keydown', event => {

    if (
        event.key === 'Escape' &&
        writingModal &&
        !writingModal.hidden
    ) {

        closeWritingModal();

    }

});



/* =========================================
   6. CHARACTER COUNTER
========================================= */

if (visitorMessage && characterCount) {

    visitorMessage.addEventListener('input', () => {

        characterCount.textContent =
            visitorMessage.value.length;

    });

}



/* =========================================
   7. FIREBASE MESSAGE SUBMISSION
========================================= */

if (writingForm) {

    writingForm.addEventListener('submit', async event => {

        event.preventDefault();

        const message = visitorMessage.value.trim();


        // Check empty message
        if (!message) {

            showWritingFeedback(
                'Please write something before leaving your words.',
                'error'
            );

            visitorMessage.focus();

            return;

        }


        // Check message length
        if (message.length > 2000) {

            showWritingFeedback(
                'Your message is too long.',
                'error'
            );

            return;

        }


        // Prevent repeated submissions
        submitWritingButton.disabled = true;

        submitWritingButton.textContent = 'Saving your words...';


        try {

            // Save message to Firestore
            await addDoc(
                collection(db, 'sanctuary_messages'),
                {
                    message: message,
                    createdAt: serverTimestamp()
                }
            );


            // Show successful submission
            showWritingFeedback(
                'Your words have found their little place. Thank you for sharing them. ♡',
                'success'
            );


            // Clear the form
            writingForm.reset();

            characterCount.textContent = '0';


        } catch (error) {

            console.error(
                'Error saving Sanctuary message:',
                error
            );

            showWritingFeedback(
                'Something went wrong while saving your words. Please try again.',
                'error'
            );

        } finally {

            // Restore submit button
            submitWritingButton.disabled = false;

            submitWritingButton.textContent = 'Leave My Words ♡';

        }

    });

}



/* =========================================
   8. WRITING FEEDBACK
========================================= */

function showWritingFeedback(message, type) {

    if (!writingFeedback) {
        return;
    }

    writingFeedback.textContent = message;

    writingFeedback.className = 'writing-feedback';

    writingFeedback.classList.add(type);

    writingFeedback.hidden = false;

}