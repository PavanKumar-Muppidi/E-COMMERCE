let form = document.getElementById("loginForm");
let identifierInput = document.getElementById("identifier");
let passwordInput = document.getElementById("password");
let togglePassword = document.getElementById("togglePassword");
let error = document.getElementById("error");

togglePassword.addEventListener("click", () => {
  passwordInput.type =
    passwordInput.type === "password" ? "text" : "password";
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let identifier = identifierInput.value.trim();
  let password = passwordInput.value.trim();

  if (identifier === "" || password === "") {
    error.textContent = "All fields are required!";
    return;
  }

  let storedUser = JSON.parse(localStorage.getItem("userData"));

  if (!storedUser) {
    error.textContent = "No account found. Please register first.";
    return;
  }

  let isEmailMatch = identifier === storedUser.email;
  let isMobileMatch = identifier === storedUser.mobile;

  if (!isEmailMatch && !isMobileMatch) {
    error.textContent = "Email or Mobile number does not match!";
    return;
  }

  if (password !== storedUser.password) {
    error.textContent = "Incorrect password!";
    return;
  }

  error.textContent = "";
  localStorage.setItem("isLoggedIn", "true");

  alert("Login Successful");
  window.location.href = "../Home.html";
});
