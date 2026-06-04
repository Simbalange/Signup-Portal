//3 user input validation
document.getElementById("/signup").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form submission
});

//get alerents with ID
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const usernameError = document.getElementById("usernameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

//perform validation
//username 
if (username.value.trim() === "") {
    usernameError.textContent = "Username is required.";
    isValid = false;
}

//email
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (email.value.trim() === "") {
    emailError.textContent = "Email is required.";
    isValid = false;
} else if (!emailPattern.test(email.value.trim())) {
    emailError.textContent = "Please enter a valid email address.";
    isValid = false;
}

//password
if (password.value.trim() === "") {
    passwordError.textContent = "Password is required.";
    isValid = false;
} else if (password.value.trim().length < 8) {
    passwordError.textContent = "Password must be at least 8 characters long.";
    isValid = false;
}

// if (confirmPassword.value.trim() === "") {
//     confirmPasswordError.textContent = "Please confirm your password.";
//     isValid = false;
// } else if (confirmPassword.value.trim() !== password.value.trim()) {
//     confirmPasswordError.textContent = "Passwords do not match.";
//     isValid = false;
// }
if (isValid) {
    //submit form or perform further actions
    console.log("Form is valid. Submitting...");
    alert("Form submitted successfully!");
}