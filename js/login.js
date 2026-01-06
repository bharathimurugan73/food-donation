document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupBtn = document.getElementById("signupBtn");
  const roleModal = document.getElementById("roleModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const donorBtn = document.getElementById("donorBtn");
  const receiverBtn = document.getElementById("receiverBtn");

  // ✅ Login form
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email === "" || password === "") {
      alert("⚠ Please enter both email and password!");
      return;
    }

    // Simulate login success (replace with actual check if needed)
    const userData = { email, name: email.split("@")[0], role: "user" };

    localStorage.setItem("loggedInUser", JSON.stringify(userData));

    alert(`✅ Welcome back, ${userData.name}!`);
    window.location.href = "home.html"; // Redirect to home page
  });

  // ✅ Create account button → open modal
  signupBtn.addEventListener("click", () => {
    roleModal.classList.add("show");
  });

  // ✅ Close modal
  closeModalBtn.addEventListener("click", () => {
    roleModal.classList.remove("show");
  });

  // ✅ Role selection redirects
  donorBtn.addEventListener("click", () => {
    window.location.href = "register_donor.html";
  });

  receiverBtn.addEventListener("click", () => {
    window.location.href = "register_receiver.html";
  });
});