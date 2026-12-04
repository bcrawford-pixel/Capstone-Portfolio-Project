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
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = [
      {
        input: document.getElementById("name"),
        errorEl: document.getElementById("name-error"),
        validate: (val) => (!val ? "Please enter your name before sending." : "")
      },
      {
        input: document.getElementById("email"),
        errorEl: document.getElementById("email-error"),
        validate: (val) => {
          if (!val) return "Please enter your email address.";
          if (!emailPattern.test(val)) return "Please enter a valid email address.";
          return "";
        }
      },
      {
        input: document.getElementById("topic"),
        errorEl: document.getElementById("topic-error"),
        validate: (val) => (!val ? "Please select a topic before sending." : "")
      },
      {
        input: document.getElementById("message"),
        errorEl: document.getElementById("message-error"),
        validate: (val) => (!val ? "Please enter a message before sending." : "")
      }
    ];

    function validateField(field) {
      const errorMessage = field.validate(field.input.value.trim());
      field.errorEl.textContent = errorMessage;

      if (errorMessage) {
        field.input.setAttribute("aria-invalid", "true");
        return false;
      } else {
        field.input.removeAttribute("aria-invalid");
        return true;
      }
    }

    // Clear or update error messages live as the user types or changes a dropdown
    fields.forEach((field) => {
      const eventType = field.input.tagName === "SELECT" ? "change" : "input";
      field.input.addEventListener(eventType, () => {
        if (field.input.hasAttribute("aria-invalid")) {
          validateField(field);
        }
      });
    });

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formStatus.textContent = "";

      let firstInvalidInput = null;
      let isFormValid = true;

      fields.forEach((field) => {
        if (!validateField(field)) {
          isFormValid = false;
          if (!firstInvalidInput) {
            firstInvalidInput = field.input;
          }
        }
      });

      if (!isFormValid) {
        firstInvalidInput.focus();
        return;
      }

      const name = document.getElementById("name").value.trim();
      formStatus.textContent = `Thanks, ${name}! Your message has been received.`;
      contactForm.reset();
    });
  }

