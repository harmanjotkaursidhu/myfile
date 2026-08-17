document.addEventListener("DOMContentLoaded", function () {
 
    /* =========================================
       YES BUTTON
       index.html → date.html
    ========================================= */
 
    const yesBtn = document.getElementById("yesBtn");
 
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            window.location.href = "date.html";
        });
    }
 
 
    /* =========================================
       NO BUTTON
       MAX X = 300
       MAX Y = 300
    ========================================= */
 
    const noBtn = document.getElementById("noBtn");
 
    if (noBtn) {
 
        noBtn.addEventListener("mouseover", moveNoButton);
        noBtn.addEventListener("touchstart", moveNoButton);
 
        function moveNoButton(event) {
 
            if (event) {
                event.preventDefault();
            }
 
            const maxX = 300;
            const maxY = 300;
 
            const x =
                Math.floor(Math.random() * 601) - 300;
 
            const y =
                Math.floor(Math.random() * 601) - 300;
 
            noBtn.style.position = "relative";
 
            noBtn.style.transform =
                `translate(${x}px, ${y}px)`;
        }
    }
 
 
    /* =========================================
       DATE + TIME PAGE
       date.html → style.html
    ========================================= */
 
    const dateInput =
        document.getElementById("date");
 
    const timeInput =
        document.getElementById("time");
 
    const continueBtn =
        document.getElementById("continueBtn");
 
    const selectedMessage =
        document.getElementById("selectedMessage");
 
 
    if (
        dateInput &&
        timeInput &&
        continueBtn
    ) {
 
        continueBtn.addEventListener(
            "click",
            function () {
 
                const selectedDate =
                    dateInput.value;
 
                const selectedTime =
                    timeInput.value;
 
 
                if (
                    !selectedDate ||
                    !selectedTime
                ) {
 
                    if (selectedMessage) {
 
                        selectedMessage.textContent =
                            "Please choose both a date and time 🥺💕";
 
                    }
 
                    return;
                }
 
 
                /* Save date */
 
                localStorage.setItem(
                    "chosenDate",
                    selectedDate
                );
 
 
                /* Save time */
 
                localStorage.setItem(
                    "chosenTime",
                    selectedTime
                );
 
 
                if (selectedMessage) {
 
                    selectedMessage.textContent =
                        "Perfect! 🥰💕";
 
                }
 
 
                /* Go to style page */
 
                setTimeout(function () {
 
                    window.location.href =
                        "style.html";
 
                }, 500);
 
            }
        );
    }
 
});