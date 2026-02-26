let form = document.querySelector("#registrationForm");

let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let passwordInput = document.querySelector("#password");

let nameError = document.querySelector("#nameError");
let emailError = document.querySelector("#emailError");
let passwordError = document.querySelector("#passwordError");

let successMessage = document.querySelector("#successMessage");

form.addEventListener("submit", function(event) {
    
    event.preventDefault();
    
    
    let nameValue = nameInput.value.trim();
    let emailValue = emailInput.value.trim();
    let passwordValue = passwordInput.value.trim();
    
   
    nameError.textContent = "";
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";
    
    
    let hasErrors = false;
    
    if (nameValue === "") {
        nameError.textContent = "Имя обязательно для заполнения";
        hasErrors = true;
    } else if (nameValue.length < 3) {
        nameError.textContent = "Имя должно содержать не менее 3 символов";
        hasErrors = true;
    }
   
    if (emailValue === "") {
        emailError.textContent = "Email обязателен для заполнения";
        hasErrors = true;
    } else if (!emailValue.includes("@")) {
        emailError.textContent = "Email должен содержать символ @";
        hasErrors = true;
    }
    
    if (passwordValue === "") {
        passwordError.textContent = "Пароль обязателен для заполнения";
        hasErrors = true;
    } else if (passwordValue.length < 6) {
        passwordError.textContent = "Пароль должен содержать не менее 6 символов";
        hasErrors = true;
    }
    
    if (!hasErrors) {
        successMessage.textContent = "Регистрация успешна";
        form.reset();
    }
});