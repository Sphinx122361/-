
document.addEventListener("DOMContentLoaded", () => {

    const title = document.querySelector(".typing-title");
    const message = document.querySelector(".typing-message");

    function typeText(element, speed, callback) {
        const text = element.dataset.text;
        let index = 0;

        element.textContent = "";

        const typing = setInterval(() => {
            element.textContent += text.charAt(index);
            index++;

            if (index >= text.length) {
                clearInterval(typing);

                if (callback) {
                    callback();
                }
            }
        }, speed);
    }

    setTimeout(() => {

        typeText(title, 120, () => {

            setTimeout(() => {
                typeText(message, 45);
            }, 500);

        });

    }, 1000);

});
