document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault(); // prevent form from reloading the page

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const messageBox = document.getElementById("message");

  // clear any previous message
  messageBox.textContent = "Logging in...";
  messageBox.style.color = "blue";

  try {
    const response = await fetch("https://dummyjson.com/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: username,
        password: password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Login successful
      messageBox.textContent = ` Welcome, ${data.username}!`;
      messageBox.style.color = "green";
      console.log("User Data:", data);

      // Example: save token (if you need it later)
      localStorage.setItem("token", data.token);

        setTimeout(() => {
        window.location.href = "home.html";
      }, 1000);
    } else {
      // Login failed
      messageBox.textContent = `${data.message || "Invalid username or password"}`;
      messageBox.style.color = "red";
    }

  } catch (error) {
    messageBox.textContent = "Network error, please try again.";
    messageBox.style.color = "red";
    console.error("Error:", error);
  }
});