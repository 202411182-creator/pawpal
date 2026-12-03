document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("pawpal-form");
    const feedback = document.getElementById("form-feedback");

    if (contactForm && feedback) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            feedback.textContent =
                "Thank you! Your enquiry has been received.";

            contactForm.reset();
        });
    }

});