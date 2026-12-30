// Mobile Navigation Toggle

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});
// Contact Form Validation

const contactForm = document.querySelector("#contactForm");
const emailInput = document.querySelector("#email");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (emailInput.value.trim() === "") {

        formMessage.textContent = "Please enter your email.";
        formMessage.style.color = "red";

    } else if (!emailInput.checkValidity()) {

        formMessage.textContent = "Please enter a valid email.";
        formMessage.style.color = "red";

    } else {

        formMessage.textContent = "Form submitted successfully!";
        formMessage.style.color = "green";

        contactForm.reset();

    }

});