// Get the form fields and progress display elements.
const membershipForm = document.getElementById("membershipForm");
const formFields = [
    document.getElementById("fullName"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressTrack = document.getElementById("progressTrack");
const progressMessage = document.getElementById("progressMessage");
const formMessage = document.getElementById("formMessage");

// Count completed fields. Each completed required field contributes 25%.
function updateProgress() {
    let completedFields = 0;

    formFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedFields++;
        }
    });

    const percentage = completedFields * 25;

    // Update the bar width, percentage text and accessible progress value.
    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    progressTrack.setAttribute("aria-valuenow", percentage);

    // Show the required message only when all four fields are filled.
    if (percentage === 100) {
        progressMessage.textContent = "Ready to submit!";
    } else {
        progressMessage.textContent = "";
    }
}

// Recalculate progress whenever a user types, changes or clears a field.
formFields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});

// Demonstration submit handler. Browser required-field validation still applies.
membershipForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!membershipForm.checkValidity()) {
        membershipForm.reportValidity();
        return;
    }

    formMessage.textContent = "Thank you! Your KampusFit registration form is complete.";
});

// Keep the progress display accurate if the form is reset.
membershipForm.addEventListener("reset", function () {
    window.setTimeout(function () {
        updateProgress();
        formMessage.textContent = "";
    }, 0);
});
