document.addEventListener("DOMContentLoaded", () => {
  const loginLink = document.getElementById("loginLink");
  const logoutLink = document.getElementById("logoutLink"); // 🆕
  const learnMoreBtn = document.getElementById("learnMoreBtn");
  const moreInfo = document.getElementById("moreInfo");

  // Check if user is logged in
  const userData = localStorage.getItem("donorUser");

  if (userData) {
    const user = JSON.parse(userData);
    loginLink.textContent = `Welcome, ${user.contactName}`;
    loginLink.style.pointerEvents = "none";
    loginLink.style.opacity = "0";
    loginLink.title = "You are already logged in";
    logoutLink.style.display = "inline"; // 🆕 show logout link

    // ✅ Show login success only once
    if (!localStorage.getItem("loginAlertShown")) {
      alert(`✅ Login successful! Welcome ${user.contactName}`);
      localStorage.setItem("loginAlertShown", "true");
    }

  } else {
    // Not logged in
    loginLink.textContent = "Login";
    loginLink.href = "index.html";
    loginLink.style.pointerEvents = "auto";
    loginLink.style.opacity = "0";
    logoutLink.style.display = "none"; // 🆕 hide logout link
  }

  // 🆕 Logout handler
  logoutLink.addEventListener("click", (e) => {
    e.preventDefault();
    localStorage.removeItem("donorUser");
    localStorage.removeItem("loginAlertShown");
    alert("👋 You have logged out successfully!");
    window.location.href = "index.html"; // back to login page
  });

  // "Learn More" button scrolls to info section
  learnMoreBtn.addEventListener("click", (e) => {
    e.preventDefault();
    moreInfo.scrollIntoView({ behavior: "smooth" });
  });
});