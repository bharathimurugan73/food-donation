function logout() {
  localStorage.removeItem("loggedInUser");
  alert("👋 Logged out successfully!");
  window.location.href = "index.html";
}