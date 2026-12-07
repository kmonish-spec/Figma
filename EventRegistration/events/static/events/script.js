
// Select event when clicking an event card

const eventButtons = document.querySelectorAll(".choose-event");

eventButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const eventName = button.dataset.event;

        const eventSelect = document.querySelector("#event");

        if (eventSelect) {
            eventSelect.value = eventName;

            document.querySelector("#register")
                .scrollIntoView({ behavior: "smooth" });
        }

    });

});


// Registration form

const registrationForm =
    document.querySelector("#registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.querySelector("#fullName").value;

        document.querySelector("#registrationMessage").innerText =
            "Thank you " + name + "! Registration submitted successfully.";

        registrationForm.reset();

    });

}


// Login form

const loginForm = document.querySelector("#loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.querySelector("#loginMessage").innerText =
            "Login form submitted successfully! (Demo only)";

    });

}
