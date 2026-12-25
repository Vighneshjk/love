
// ==========================================
// CHRISTMAS & NEW YEAR SURPRISE WEBSITE
// ==========================================


// ----------------------------------
// 1. HTML ELEMENTS
// ----------------------------------

const petals = document.getElementById("petals");

const song = document.getElementById("song");
const musicBtn = document.getElementById("musicBtn");

const intro = document.getElementById("intro");
const quiz = document.getElementById("quiz");
const ending = document.getElementById("ending");

const content = document.getElementById("questionContent");
const progress = document.getElementById("progressBar");

let current = 0;
let isStarted = false;


// ----------------------------------
// 2. FALLING HEART ANIMATION
// ----------------------------------

function makeHeart() {

    const el = document.createElement("span");

    el.className = "heart";

    el.textContent =
        Math.random() > 0.25 ? "♥" : "♡";

    el.style.left =
        Math.random() * 100 + "vw";

    el.style.fontSize =
        (10 + Math.random() * 17) + "px";

    el.style.setProperty(
        "--drift",
        (Math.random() * 130 - 65) + "px"
    );

    el.style.animationDuration =
        (6 + Math.random() * 7) + "s";

    petals.appendChild(el);

    setTimeout(() => el.remove(), 14000);
}

setInterval(makeHeart, 420);

for (let i = 0; i < 14; i++) {
    setTimeout(makeHeart, i * 160);
}


// ----------------------------------
// 3. BACKGROUND MUSIC
// ----------------------------------

async function playMusic() {

    try {

        song.volume = 0.7;

        await song.play();

        musicBtn.textContent = "♫ Music: On";

    } catch (error) {

        console.error("Music playback error:", error);

        musicBtn.textContent = "♫ Tap to play music";
    }
}


// Music ON / OFF button

musicBtn.addEventListener("click", () => {

    if (song.paused) {

        playMusic();

    } else {

        song.pause();

        musicBtn.textContent = "♫ Music: Off";
    }

});


// Update button if music ends or is paused

song.addEventListener("pause", () => {
    musicBtn.textContent = "♫ Music: Off";
});

song.addEventListener("play", () => {
    musicBtn.textContent = "♫ Music: On";
});


// ----------------------------------
// 4. OPEN ENVELOPE
// ----------------------------------

function start() {

    if (isStarted) return;

    isStarted = true;

    const envelope =
        document.getElementById("envelope");

    envelope.classList.add("open");

    // Start music after user interaction
    playMusic();

    setTimeout(() => {

        intro.classList.add("hidden");

        quiz.classList.remove("hidden");

        current = 0;

        showQuestion();

    }, 650);

}

document.getElementById("openBtn")
    .addEventListener("click", start);

document.getElementById("envelope")
    .addEventListener("click", start);


// ----------------------------------
// 5. QUESTIONS
// ----------------------------------

const questions = [

    {
        title: "1. Engane undayirunnu Christmas? 🎄",

        options: [
            "Good 😊",
            "Bad 🥺"
        ],

        response:
            "Thank you for sharing that with me. 💗"
    },

    {
        title: "2. Are you really happy in this moment? 💞",

        options: [
            "Yes ❤️",
            "No 🥺"
        ],

        response:
            "I hope more happiness finds you every day. 💗"
    },

    {
        title:
            "3. Enthokke aayalum, puthiya year aanu varunne! ✨",

        message:
            "Be prepared for the next year with more success, happiness and beautiful moments. You deserve all the good things coming your way!",

        options: [
            "Continue 💗"
        ],

        response: ""
    }

];


// ----------------------------------
// 6. DISPLAY QUESTIONS
// ----------------------------------

function showQuestion() {

    const q = questions[current];

    progress.style.width =
        ((current + 1) / 4 * 100) + "%";

    content.innerHTML = `

        <div class="step">

            <div class="eyebrow">
                A LITTLE QUESTION FOR YOU
            </div>

            <h2>${q.title}</h2>

            ${q.message ? `<p>${q.message}</p>` : ""}

            <div class="choices">

                ${q.options.map((option, i) => `

                    <button
                        class="choice"
                        data-choice="${i}">

                        ${option}

                    </button>

                `).join("")}

            </div>

            <p class="small" id="response"></p>

        </div>

    `;


    content.querySelectorAll("[data-choice]")
        .forEach(button => {

            button.addEventListener("click", () => {

                const response =
                    document.getElementById("response");

                response.textContent = q.response;

                // Prevent multiple clicks

                content.querySelectorAll("button")
                    .forEach(btn => {
                        btn.disabled = true;
                    });


                setTimeout(() => {

                    current++;

                    if (current < questions.length) {

                        showQuestion();

                    } else {

                        showFinalQuestion();

                    }

                }, 950);

            });

        });

}


// ----------------------------------
// 7. LAST QUESTION
// ----------------------------------

function showFinalQuestion() {

    progress.style.width = "100%";

    content.innerHTML = `

        <div class="step">

            <div class="eyebrow">
                THE LAST QUESTION
            </div>

            <h2>
                Ready for one last message? 💌
            </h2>

            <p>
                Something special is waiting for you...
            </p>

            <div class="choices">

                <button class="choice" id="lastBtn">

                    Open my message ❤️

                </button>

            </div>

        </div>

    `;


    document.getElementById("lastBtn")
        .addEventListener("click", () => {

            quiz.classList.add("hidden");

            ending.classList.remove("hidden");

            celebrate();

        });

}


// ----------------------------------
// 8. CELEBRATION EFFECT
// ----------------------------------

function celebrate() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            makeHeart();

        }, i * 100);

    }

}


// ----------------------------------
// 9. RESTART WEBSITE
// ----------------------------------

document.getElementById("againBtn")
    .addEventListener("click", () => {

        ending.classList.add("hidden");

        intro.classList.remove("hidden");

        document.getElementById("envelope")
            .classList.remove("open");

        // Stop and reset music

        song.pause();

        song.currentTime = 0;

        musicBtn.textContent = "♫ Music: Off";

        // Reset questions

        current = 0;

        isStarted = false;

        progress.style.width = "0%";

    });