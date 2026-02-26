const cards = document.querySelectorAll(".portfolio-item");
cards.forEach(card => {const img = card.querySelector("img");
    card.addEventListener("mouseenter", () => {
        img.style.transform = "scale(1.8)";
    });
    card.addEventListener("mouseleave", () => {
        img.style.transform = "scale(1)";
    });
});