
let form = document.getElementById("myForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    if (password.length < 8) {
        error.textContent = "Password must contain 8 characters";
    }
    else if (!/[A-Z]/.test(password)) {
        error.textContent = "Add at least one uppercase letter";
    }
    else if (!/[a-z]/.test(password)) {
        error.textContent = "Add at least one lowercase letter";
    }
    else if (!/[0-9]/.test(password)) {
        error.textContent = "Add at least one number";
    }
    else if (!/[^A-Za-z0-9]/.test(password)) {
        error.textContent = "Add one special character";
    }
    else {
        error.textContent = "Password is valid!";
        error.style.color = "green";
    }

});
