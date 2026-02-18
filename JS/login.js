const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

const signupForm = document.querySelector(".sign-up-form");
const signupPassword = document.querySelector("#signup-password");
const confirmPassword = document.querySelector("#confirm-password");
const passwordError = document.querySelector("#password-error");


sign_up_btn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});


const togglePassword = (toggleId, passwordId) => {
  const toggleIcon = document.querySelector(toggleId);
  const passwordField = document.querySelector(passwordId);

  if (toggleIcon && passwordField) {
    toggleIcon.addEventListener("click", () => {
      const isPassword = passwordField.type === "password";

      passwordField.type = isPassword ? "text" : "password";

      if (isPassword) {
        toggleIcon.classList.remove("bi-eye-slash-fill");
        toggleIcon.classList.add("bi-eye-fill");
      } else {
        toggleIcon.classList.remove("bi-eye-fill");
        toggleIcon.classList.add("bi-eye-slash-fill");
      }
    });
  }
};


togglePassword("#toggle-login-password", "#login-password");
togglePassword("#toggle-signup-password", "#signup-password");
togglePassword("#toggle-confirm-password", "#confirm-password");

confirmPassword.addEventListener("input", () => {
  if (signupPassword.value !== confirmPassword.value) {
    passwordError.textContent = "Password does not match";
    passwordError.style.display = "block";
  } else {
    passwordError.textContent = "";
    passwordError.style.display = "none";
  }
});

signupForm.addEventListener("submit", (e) => {
  if (signupPassword.value !== confirmPassword.value) {
    e.preventDefault();
    passwordError.textContent = "Password does not match";
    passwordError.style.display = "block";
  }
});
