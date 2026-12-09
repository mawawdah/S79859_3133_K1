// Automatic slideshow: display one image at a time and repeat continuously.
let slideIndex = 0;

function showSlides() {
    const slides = document.querySelectorAll(".slide");

    // Hide all slides first.
    slides.forEach(function (slide) {
        slide.style.display = "none";
    });

    // Move to the next slide. Modulo (%) returns the index to 0 after the last slide.
    slideIndex = (slideIndex + 1) % slides.length;
    slides[slideIndex].style.display = "block";

    // Pass the function name without parentheses so it runs after 3 seconds.
    setTimeout(showSlides, 3000);
}

// Start the slideshow when the page loads.
showSlides();


// Volunteer progress bar: each click adds 10% until registration is full.
let progress = 0;

const joinButton = document.getElementById("join");
const resetButton = document.getElementById("resetProgress");
const progressBar = document.getElementById("bar");
const percentageText = document.getElementById("percentage");
const progressTrack = document.getElementById("progressTrack");
const fullMessage = document.getElementById("fullMessage");

function updateProgress() {
    // Update the bar width and percentage label.
    progressBar.style.width = progress + "%";
    percentageText.textContent = progress + "%";
    progressTrack.setAttribute("aria-valuenow", progress);

    // At 100%, show the full message and disable the Join button.
    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinButton.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinButton.disabled = false;
    }
}

joinButton.addEventListener("click", function () {
    if (progress < 100) {
        progress = Math.min(progress + 10, 100);
        updateProgress();
    }
});

// Reset the progress bar and enable the Join button again.
resetButton.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});


// FAQ accordion: use querySelectorAll so each question opens and closes independently.
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const answerPanel = button.nextElementSibling;
        const symbol = button.querySelector(".faq-symbol");
        const isOpen = button.getAttribute("aria-expanded") === "true";

        answerPanel.style.display = isOpen ? "none" : "block";
        button.setAttribute("aria-expanded", String(!isOpen));
        symbol.textContent = isOpen ? "+" : "−";
    });
});
