
// KALAIVANAN LEGACY - Main JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Mobile Navigation
    const menuButton = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-links");

    if (menuButton && navMenu) {
        menuButton.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }

    // Close mobile menu after clicking a link
    document.querySelectorAll(".nav-links a").forEach(function (link) {
        link.addEventListener("click", function () {
            if (navMenu) {
                navMenu.classList.remove("active");
            }
        });
    });

    // Footer year
    const year = document.getElementById("current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

});
