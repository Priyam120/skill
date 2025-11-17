// Sign Up
function signUp() {
  const username = document.getElementById("signup-username").value.trim();
  const password = document.getElementById("signup-password").value;

  if (!username || !password) {
    alert("Please enter both username and password.");
    return;
  }

  if (localStorage.getItem(username)) {
    alert("Username already exists.");
    return;
  }

  localStorage.setItem(username, password);
  alert("Sign up successful. Please login.");
  window.location.href = "login.html";
}

// Login
function login() {
  const username = document.getElementById("login-username").value.trim();
  const password = document.getElementById("login-password").value;

  if (localStorage.getItem(username) === password) {
    sessionStorage.setItem("loggedInUser", username);
    window.location.href = "home.html";
  } else {
    alert("Invalid username or password.");
  }
}

// Logout
function logout() {
  sessionStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}

// Home page protection
if (window.location.pathname.includes("home.html") && !sessionStorage.getItem("loggedInUser")) {
  window.location.href = "login.html";
}
