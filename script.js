document.addEventListener("DOMContentLoaded", function () {
 
    /* ================================
       YES BUTTON
       index.html → date.html
    ================================= */
 
    const yesBtn = document.getElementById("yesBtn");
 
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            window.location.href = "date.html";
        });
    }
 
 
    /* ================================
       NO BUTTON
       MAX X = 300
       MAX Y = 300
    ================================= */
 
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
 
 
    /* ================================
       DATE + TIME
       date.html → style.html
    ================================= */
 
    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");
    const continueBtn = document.getElementById("continueBtn");
    const selectedMessage = document.getElementById("selectedMessage");
 
    if (dateInput && timeInput && continueBtn) {
 
        continueBtn.addEventListener("click", function () {
 
            const selectedDate = dateInput.value;
            const selectedTime = timeInput.value;
 
            if (!selectedDate || !selectedTime) {
 
                if (selectedMessage) {
                    selectedMessage.textContent =
                        "Please choose both a day and time 🥺💕";
                }
 
                return;
            }
 
            localStorage.setItem(
                "chosenDate",
                selectedDate
            );
 
            localStorage.setItem(
                "chosenTime",
                selectedTime
            );
 
            if (selectedMessage) {
                selectedMessage.textContent =
                    "Perfect! 🥰💕";
            }
 
            setTimeout(function () {
                window.location.href = "style.html";
            }, 700);
        });
    }
 
 
    /* ================================
       STYLE PAGE
       style.html → thankyou.html
    ================================= */
 
    const styleButtons =
        document.querySelectorAll(".style-options button");
 
    styleButtons.forEach(function (button, index) {
 
        button.addEventListener("click", function () {
 
            let chosenStyle = "";
 
            if (index === 0) {
                chosenStyle = "formal";
            }
 
            if (index === 1) {
                chosenStyle = "everyday";
            }
 
            if (index === 2) {
                chosenStyle = "comfy";
            }
 
            localStorage.setItem(
                "chosenStyle",
                chosenStyle
            );
 
            window.location.href = "thankyou.html";
        });
    });
 
 
    /* ================================
       FINISH BUTTON
    ================================= */
 
    const finishBtn =
        document.getElementById("finishBtn");
 
    if (finishBtn) {
 
        finishBtn.addEventListener("click", function () {
            window.location.href = "thankyou.html";
        });
 
    }
 
});