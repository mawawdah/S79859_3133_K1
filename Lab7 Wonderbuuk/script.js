// ==============================
// 1. LOGIN FORM INTERACTION
// ==============================
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function(event) {
    // Stop the page from refreshing after form submission
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("loginMessage");

    if (username === "" || password === "") {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
    } else {
        message.textContent = "Welcome, " + username + "! This is a demo login.";
        message.style.color = "green";
    }
});


// ==============================
// 2. AUTOMATIC IMAGE SLIDESHOW
// ==============================
const slides = [
    { image: "slide1.webp", caption: "Nature & Peaceful Views" },
    { image: "slide2.webp", caption: "A Memorable Visit to Tasik Puteri" },
    { image: "slide3.webp", caption: "Travel Memories & Photography" },
    { image: "slide4.webp", caption: "Exploring Beautiful Places" }
];

let currentSlide = 0;
const slideImage = document.getElementById("slideImage");
const slideCaption = document.getElementById("slideCaption");
const slideDots = document.getElementById("slideDots");

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slideImage.src = slides[currentSlide].image;
    slideCaption.textContent = slides[currentSlide].caption;

    // Update active dot
    document.querySelectorAll(".slide-dot").forEach(function(dot, dotIndex) {
        dot.classList.toggle("active", dotIndex === currentSlide);
    });
}

// Create one dot for each slide
slides.forEach(function(slide, index) {
    const dot = document.createElement("button");
    dot.className = "slide-dot";
    dot.setAttribute("aria-label", "Show slide " + (index + 1));
    dot.addEventListener("click", function() {
        showSlide(index);
    });
    slideDots.appendChild(dot);
});

document.getElementById("prevSlide").addEventListener("click", function() {
    showSlide(currentSlide - 1);
});

document.getElementById("nextSlide").addEventListener("click", function() {
    showSlide(currentSlide + 1);
});

// Display the first slide and change automatically every 4 seconds
showSlide(0);
setInterval(function() {
    showSlide(currentSlide + 1);
}, 4000);


// ==============================
// 3. PROGRESS BAR ANIMATION
// ==============================
const progressBars = document.querySelectorAll(".progress-fill");

const progressObserver = new IntersectionObserver(function(entries, observer) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            const bar = entry.target;
            bar.style.width = bar.dataset.progress + "%";
            observer.unobserve(bar);
        }
    });
}, { threshold: 0.3 });

progressBars.forEach(function(bar) {
    progressObserver.observe(bar);
});


// ==============================
// 4. COLLAPSIBLE FAQ SECTION
// ==============================
const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const faqItem = button.parentElement;
        const isOpen = faqItem.classList.toggle("open");

        button.setAttribute("aria-expanded", isOpen);
        button.querySelector("span").textContent = isOpen ? "−" : "+";
    });
});


// ==============================
// 5. ACTIVE SIDE NAVIGATION
// ==============================
const navLinks = document.querySelectorAll(".sidebar a");
const pageSections = document.querySelectorAll("main section");

window.addEventListener("scroll", function() {
    let currentSection = "";

    pageSections.forEach(function(section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + currentSection
        );
    });
});
