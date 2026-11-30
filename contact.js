// =========================================
// HOPE MEDICAL CENTRE - CONTACT PAGE JS
// =========================================

document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const toast = document.getElementById("toast");

    // Mobile navigation
    menuToggle.addEventListener("click", () => {
        const isOpen = mainNav.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close mobile menu after selecting a link
    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Copy phone number
    document.querySelectorAll(".copy-button").forEach(button => {
        button.addEventListener("click", async () => {
            const value = button.dataset.copy;

            try {
                await navigator.clipboard.writeText(value);
                showToast("Phone number copied: " + value);
            } catch (error) {
                showToast("Phone number: " + value);
            }
        });
    });

    // Simple reveal effect for cards
    const cards = document.querySelectorAll(".contact-card");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = "1";
                        entry.target.style.transform = "translateY(0)";
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        cards.forEach((card, index) => {
            card.style.opacity = "0";
            card.style.transform = "translateY(25px)";
            card.style.transition =
                `opacity .55s ease ${index * 0.12}s, transform .55s ease ${index * 0.12}s, box-shadow .3s ease`;
            observer.observe(card);
        });
    }

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(window.toastTimer);
        window.toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 2500);
    }
});

document.addEventListener("DOMContentLoaded", function () {

    const navBar = document.querySelector(".nav_bar");
    const navList = document.querySelector(".nav_bar > ul");

    // Automatically create the three-line button
    const menuButton = document.createElement("button");

    menuButton.innerHTML = "☰";
    menuButton.className = "menu-toggle";

    navBar.appendChild(menuButton);

    // Show button on small screens
    function checkScreen() {
        if (window.innerWidth <= 768) {
            menuButton.style.display = "block";
        } else {
            menuButton.style.display = "none";
            navBar.classList.remove("mobile-menu");
        }
    }

    // Open and close navigation
    menuButton.addEventListener("click", function () {
        navBar.classList.toggle("mobile-menu");

        menuButton.innerHTML =
            navBar.classList.contains("mobile-menu") ? "✕" : "☰";
    });

    window.addEventListener("resize", checkScreen);

    checkScreen();

});
