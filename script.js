document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark Mode Toggle (Persists across all pages via localStorage)
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    const savedTheme = localStorage.getItem("portfolio-theme");

    if (savedTheme === "dark") {
      document.body.classList.add("dark-theme");
      themeToggle.textContent = "Light Mode";
      themeToggle.setAttribute("aria-label", "Switch to light mode");
    }

    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-theme");
      themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
  }

  // 2. Project Category Filtering (Runs on projects.html)
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Update active button styling and screen-reader state
      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");

      const filterValue = button.getAttribute("data-filter");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filterValue === "all" || filterValue === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 3. Contact Form Validation & Feedback (Runs on contact.html)
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name) {
        formStatus.textContent = "Please enter your name before sending.";
        nameInput.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        emailInput.focus();
        return;
      }

      if (!message) {
        formStatus.textContent = "Please enter a message before sending.";
        messageInput.focus();
        return;
      }

      formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
      contactForm.reset();
    });
  }
});
