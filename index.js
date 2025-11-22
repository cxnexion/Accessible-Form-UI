const inputPassword = document.getElementById("inputPassword");
const confirmPassword = document.getElementById("confirmPassword");
const passwordEye = document.getElementById("showingPassword");
const showPasswordBtn = document.getElementById("showPasswordBtn");
const confirmPasswordEye = document.getElementById("showingConfirmPassword");
const showConfirmPasswordBtn = document.getElementById("showConfirmPasswordBtn");


function showPassword(){
    const isPressed = showPasswordBtn.getAttribute("aria-pressed") === "true";
    if(inputPassword.type === "password"){
        inputPassword.type = "text";
        passwordEye.classList.replace("fa-eye-slash", "fa-eye");
        showPasswordBtn.setAttribute("aria-label", "Hide password");
    }
    else{
        inputPassword.type = "password";
        passwordEye.classList.replace("fa-eye", "fa-eye-slash");
        showPasswordBtn.setAttribute("aria-label", "Show password");
    }
    showPasswordBtn.setAttribute("aria-pressed", !isPressed);
}
function showConfirmPassword(){
    const isPressed = showConfirmPasswordBtn.getAttribute("aria-pressed") === "true";
    if(confirmPassword.type === "password"){
        confirmPassword.type = "text";
        confirmPasswordEye.classList.replace("fa-eye-slash", "fa-eye");
        showConfirmPasswordBtn.setAttribute("aria-label", "Hide password");
    }
    else{
        confirmPassword.type = "password";
        confirmPasswordEye.classList.replace("fa-eye", "fa-eye-slash");
        showConfirmPasswordBtn.setAttribute("aria-label", "Show password");
    }
    showConfirmPasswordBtn.setAttribute("aria-pressed", !isPressed);
}
