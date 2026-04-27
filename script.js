// Simulated "database"
const users = {
    "admin": "1234" // insecure: plain text password
};

// Track login attempts
let attempts = 0;
const MAX_ATTEMPTS = 3;

document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    // Brute-force protection
    if (attempts >= MAX_ATTEMPTS) {
        message.textContent = "Too many failed attempts. Try later.";
        message.style.color = "red";
        return;
    }

    // Input validation
    if (username.length < 3 || password.length < 4) {
        message.textContent = "Invalid input length.";
        message.style.color = "orange";
        return;
    }

    // Authentication check
    if (users[username] && users[username] === password) {
        message.textContent = "Login successful!";
        message.style.color = "lightgreen";
        attempts = 0;
    } else {
        attempts++;
        message.textContent = `Login failed. Attempts: ${attempts}`;
        message.style.color = "red";
    }
});