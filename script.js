// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("learnMoreBtn");
  const infoSection = document.getElementById("moreInfo");
  const blocks = document.querySelectorAll(".info-block");

  let step = 0;
  let expanded = false;

  btn.addEventListener("click", (e) => {
    e.preventDefault();

    if (!expanded) {
      // Expand container and show first block
      infoSection.classList.add("show-info");
      blocks.forEach((b) => (b.style.display = "none"));
      step = 0;
      showNextBlock();
      expanded = true;
      btn.textContent = "Next ➜";
    } else if (step < blocks.length) {
      // Show next block
      showNextBlock();
      if (step === blocks.length) {
        btn.textContent = "Hide Info";
      }
    } else {
      // Hide all and reset
      infoSection.classList.remove("show-info");
      blocks.forEach((b) => (b.style.display = "none"));
      step = 0;
      expanded = false;
      btn.textContent = "Learn More";
    }
  });

  function showNextBlock() {
    if (step < blocks.length) {
      const current = blocks[step];
      current.style.display = "block";
      current.style.opacity = "0";
      setTimeout(() => {
        current.style.opacity = "1";
      }, 100);
      step++;
    }
  }
});
