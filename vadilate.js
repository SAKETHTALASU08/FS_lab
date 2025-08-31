document.getElementById("registrationForm").addEventListener("submit", function(event) {
    let valid = true;
    let errors = [];

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const phone = document.getElementById("phone").value.trim();

    if (name.length < 3) {
        valid = false;
        errors.push("Name must be at least 3 characters.");
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(email)) {
        valid = false;
        errors.push("Enter a valid email address.");
    }

    if (password.length < 6) {
        valid = false;
        errors.push("Password must be at least 6 characters.");
    }

    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) {
        valid = false;
        errors.push("Phone number must be 10 digits.");
    }

    if (!valid) {
        alert(errors.join("\n"));
        event.preventDefault();
    }
});
