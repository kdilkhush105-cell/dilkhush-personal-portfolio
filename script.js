// Contact form demo
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  document.getElementById("form-status").textContent =
    "Thank you! Your demo form was submitted successfully.";

  contactForm.reset();
});
