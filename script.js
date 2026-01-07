//  SELECT ELEMENTS 
const passwordInput = document.getElementById("password");
const generateBtn = document.getElementById("generateBtn");
const copyBtn = document.getElementById("copyBtn");
const lengthInput = document.getElementById("length");

const lowercaseCheckbox = document.getElementById("lowercase");
const uppercaseCheckbox = document.getElementById("uppercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const strengthText = document.getElementById("strength");
const messageText = document.getElementById("message");

//  EVENT LISTENERS 
generateBtn.addEventListener("click", generatePassword);
copyBtn.addEventListener("click", copyPassword);

//  GENERATE PASSWORD 
function generatePassword() {
    // clear old messages
    messageText.textContent = "";

    let characters = "";

    if (lowercaseCheckbox.checked) {
        characters += "abcdefghijklmnopqrstuvwxyz";
    }

    if (uppercaseCheckbox.checked) {
        characters += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }

    if (numbersCheckbox.checked) {
        characters += "0123456789";
    }

    if (symbolsCheckbox.checked) {
        characters += "!@#$%^&*()";
    }

    
    if (characters === "") {
        showMessage("Please select at least one option!", "error");
        clearOutput();
        return;
    }

    const passwordLength = parseInt(lengthInput.value);
    let password = "";

    for (let i = 0; i < passwordLength; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        password += characters[randomIndex];
    }

    passwordInput.value = password;
    checkStrength(password);
}

//  CHECK PASSWORD STRENGTH 
function checkStrength(password) {
    strengthText.classList.remove("weak", "medium", "strong");

    let strength = "Weak";
    strengthText.classList.add("weak");

    if (password.length >= 12) {
        strength = "Medium";
        strengthText.classList.remove("weak");
        strengthText.classList.add("medium");
    }

    if (
        password.length >= 16 &&
        /[A-Z]/.test(password) &&
        /[0-9]/.test(password) &&
        /[^A-Za-z0-9]/.test(password)
    ) {
        strength = "Strong";
        strengthText.classList.remove("medium");
        strengthText.classList.add("strong");
    }

    strengthText.textContent = "Strength: " + strength;
}

//  COPY PASSWORD 
function copyPassword() {
    if (passwordInput.value === "") {
        showMessage("Nothing to copy. Generate a password first!", "error");
        return;
    }

    navigator.clipboard.writeText(passwordInput.value);
    showMessage("Password copied!", "success");
}

// CLEAR OUTPUT 
function clearOutput() {
    passwordInput.value = "";
    strengthText.textContent = "Strength:";
    strengthText.classList.remove("weak", "medium", "strong");
}

//  SHOW MESSAGE 
function showMessage(text, type) {
    messageText.textContent = text;
    messageText.className = type;
}


