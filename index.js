
const correctPassword = "123";

function typeText(element, speed, callback) {
    const text = element.dataset.text;
    let index = 0;

    element.textContent = "";

    function typeNextCharacter() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;

            setTimeout(typeNextCharacter, speed);
        } else if (callback) {
            callback();
        }
    }

    typeNextCharacter();
}

function startTyping() {
    const title = document.querySelector(".typing-title");
    const messages = document.querySelectorAll(".typing-message");

    messages.forEach(message => {
        message.textContent = "";
    });

    setTimeout(() => {

        typeText(title, 120, () => {

            let currentMessage = 0;

            function typeNextMessage() {
                if (currentMessage < messages.length) {

                    typeText(messages[currentMessage], 45, () => {
                        currentMessage++;

                        setTimeout(typeNextMessage, 400);
                    });

                }
            }

            setTimeout(typeNextMessage, 500);

        });

    }, 1000);
}

function unlockLetter() {
    const password = document.getElementById("password").value;
    const errorMessage = document.getElementById("errorMessage");

    if (password === correctPassword) {
        sessionStorage.setItem("letterUnlocked", "true");

        document.getElementById("lockScreen").hidden = true;
        document.getElementById("letterContent").hidden = false;

        errorMessage.textContent = "";

        startTyping();

    } else {
        errorMessage.textContent = "Incorrect password. Try again! ♡";
    }
}

window.addEventListener("DOMContentLoaded", () => {

    if (sessionStorage.getItem("letterUnlocked") === "true") {

        document.getElementById("lockScreen").hidden = true;
        document.getElementById("letterContent").hidden = false;

        startTyping();
    }

});
