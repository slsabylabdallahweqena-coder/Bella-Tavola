document.addEventListener("DOMContentLoaded", function () {

    const slides = document.querySelectorAll(".slide");
    const dots = document.querySelectorAll(".dot");
    const currentSlide = document.getElementById("current-slide");

    const nextButton = document.querySelector(".next");
    const prevButton = document.querySelector(".prev");

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelectorAll(".nav-link");

    let currentIndex = 0;

    function showSlide(index) {
        slides.forEach(function (slide) {
            slide.classList.remove("active");
        });

        dots.forEach(function (dot) {
            dot.classList.remove("active");
        });

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        dots[currentIndex].classList.add("active");

        currentSlide.textContent = String(currentIndex + 1).padStart(2, "0");
    }

    nextButton.addEventListener("click", function () {
        showSlide(currentIndex + 1);
    });

    prevButton.addEventListener("click", function () {
        showSlide(currentIndex - 1);
    });

    dots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            showSlide(index);
        });
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.checked = false;
        });
    });

    showSlide(0);

});
