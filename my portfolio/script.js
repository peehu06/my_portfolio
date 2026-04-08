const textElement = document.getElementById("typing-text");
const words = ["Prachi Nayak!", "a Student ✨", "a Creator 🎀", "an Video Editor 🎬"];
let wordIdx = 0;
let charIdx = 0;
let isDeleting = false;

function type() {
    const currentWord = words[wordIdx];
    if (isDeleting) {
        textElement.textContent = currentWord.substring(0, charIdx - 1);
        charIdx--;
    } else {
        textElement.textContent = currentWord.substring(0, charIdx + 1);
        charIdx++;
    }

    let speed = isDeleting ? 50 : 150;

    if (!isDeleting && charIdx === currentWord.length) {
        speed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        speed = 500;
    }

    setTimeout(type, speed);
}

document.addEventListener("DOMContentLoaded", type);