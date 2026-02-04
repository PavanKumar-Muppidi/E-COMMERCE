let form = document.getElementById("registerForm");
let togglePassword = document.getElementById("togglePassword");
let passwordInput = document.getElementById("password");
let error = document.getElementById("error");


togglePassword.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    togglePassword.textContent = "🔒";
  } else {
    passwordInput.type = "password";
    togglePassword.textContent = "👁";
  }
});


form.addEventListener("submit", (e) => {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = passwordInput.value.trim();
  let mobile = document.getElementById("mobile").value.trim();

  if (name === "" || email === "" || password === "" || mobile === "") {
    error.textContent = "All fields are required!";
    return;
  }

  // Strong password regex
let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).{6,}$/;

if (!passwordPattern.test(password)) {
  error.textContent =
    "Password must be at least 6 characters and include uppercase, lowercase, number (0-9), and special character";
  return;
}


  if (mobile.length !== 10) {
    error.textContent = "Mobile number must be 10 digits";
    return;
  }

  error.textContent = "";

  let user = {
    name,
    email,
    password,
    mobile
  };

  localStorage.setItem("userData", JSON.stringify(user));

  alert("Registration Successful 🎉");
  form.reset();
  window.location.href = "../LOGIN/login.html";
});
