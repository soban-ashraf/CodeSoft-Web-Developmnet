// Mobile Navigation

let menuIcon = document.getElementById("menuIcon");

let navLinks = document.getElementById("navLinks");

menuIcon.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close Menu After Clicking a Link

let navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function(item) {

    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});


// Contact Form

let contactForm = document.getElementById("contactForm");

let formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;

    let email = document.getElementById("email").value;

    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill all fields.";

    }

    else {

        formMessage.textContent =
        "Thank you " + name + "! Your message is ready.";

        contactForm.reset();

    }

});


// Scroll Reveal Animation

let sections = document.querySelectorAll("section");

let observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.15

});

sections.forEach(function(section) {

    observer.observe(section);

});