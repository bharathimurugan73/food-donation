document.addEventListener("DOMContentLoaded", () => {
  const donorForm = document.getElementById("donorForm");

  donorForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const donorData = {
      orgName: document.getElementById("orgName").value.trim(),
      contactName: document.getElementById("contactName").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      address: document.getElementById("address").value.trim(),
      password: document.getElementById("password").value.trim(),
      role: "donor"
    };

    // ✅ Save donor details to localStorage
    localStorage.setItem("donorUser", JSON.stringify(donorData));

    // ✅ Success message
    alert("✅ Registered Successfully!");

    // Reset & redirect
    donorForm.reset();
    window.location.href = "index.html";
  });
});