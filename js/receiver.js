document.addEventListener("DOMContentLoaded", () => {
  const receiverForm = document.getElementById("receiverForm");

  receiverForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const receiverData = {
      orgName: document.getElementById("orgName").value.trim(),
      contactName: document.getElementById("contactName").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
      password: document.getElementById("password").value.trim(),
      role: "receiver"
    };

    // ✅ Save receiver details in localStorage
    localStorage.setItem("receiverUser", JSON.stringify(receiverData));

    alert("✅ Registered Successfully!");

    // Redirect to login page
    receiverForm.reset();
    window.location.href = "index.html";
  });
});