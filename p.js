document.getElementById("welcomeBtn").addEventListener("click", function() {
    alert("Welcome to Dharshini's Portfolio!");
});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.style.border = "3px solid #0077ff";
    });
});

const skills = document.querySelectorAll(".skill");

skills.forEach(skill => {
    skill.addEventListener("mouseenter", () => {
        skill.style.background = "#dbeafe";
    });

    skill.addEventListener("mouseleave", () => {
        skill.style.background = "white";
    });
});
const educationCards = document.querySelectorAll(".education-card");

window.addEventListener("scroll", () => {
    educationCards.forEach(card => {
        const position = card.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});

educationCards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "0.8s";
});