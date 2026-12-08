
const intro = document.getElementById("intro");
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openButton");
const letterModal = document.getElementById("letterModal");
const closeButton = document.getElementById("closeButton");
const languageButton = document.getElementById("languageButton");
const englishLetter = document.getElementById("englishLetter");
const spanishLetter = document.getElementById("spanishLetter");
const petals = document.getElementById("petals");

let opened = false;
let spanishSelected = false;

languageButton.addEventListener("click", () => {
    spanishSelected = !spanishSelected;
    englishLetter.hidden = spanishSelected;
    spanishLetter.hidden = !spanishSelected;
    languageButton.textContent = spanishSelected ? "English" : "Español";
    languageButton.setAttribute(
        "aria-label",
        spanishSelected ? "Show the letter in English" : "Show the letter in Spanish"
    );
});

// OPEN THE LOVE LETTER

openButton.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    envelope.classList.add("opening");
    intro.classList.add("opening");

    // Open the letter after the envelope animation
    setTimeout(() => {
        letterModal.classList.add("show");
    }, 900);

    createHearts(30);
});


// CLOSE THE LETTER

closeButton.addEventListener("click", () => {

    letterModal.classList.remove("show");

    setTimeout(() => {
        intro.classList.remove("opening");
        envelope.classList.remove("opening");
        opened = false;
    }, 700);

});


// FLOATING HEARTS

function createHearts(amount) {

    for (let i = 0; i < amount; i++) {

        setTimeout(() => {

            const heart = document.createElement("span");

            heart.className = "petal";

            heart.innerHTML = ["♥", "♡", "💕", "🌸"][
                Math.floor(Math.random() * 4)
            ];

            heart.style.left = Math.random() * 100 + "vw";
            heart.style.fontSize = (15 + Math.random() * 20) + "px";
            heart.style.animationDuration =
                (4 + Math.random() * 5) + "s";

            petals.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 10000);

        }, i * 120);

    }

}


// CONTINUOUS FLOATING HEARTS

setInterval(() => {

    const heart = document.createElement("span");

    heart.className = "petal";
    heart.innerHTML = "♥";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 15) + "px";
    heart.style.animationDuration = (5 + Math.random() * 5) + "s";

    petals.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);

}, 700);


console.log("A little surprise for Victoria Rijos Rios ❤️");
