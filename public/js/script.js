document.addEventListener("DOMContentLoaded", function () {
  // For Mobile Navigation Menu

  const menuIcon = document.getElementById("menu-icon");
  const navLinks = document.querySelector(".nav-links");

  if (menuIcon && navLinks) {
    menuIcon.addEventListener("click", function () {
      // Toggle mobile menu visibility
      navLinks.classList.toggle("active");

      if (navLinks.classList.contains("active")) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-times");
        document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
      } else {
        menuIcon.classList.remove("fa-times");
        menuIcon.classList.add("fa-bars");
        document.body.style.overflow = "auto"; // Re-enable scrolling
      }
    });
  }

  // For Active Link Highlighting

  const currentPath = window.location.pathname;
  const navLinksAll = document.querySelectorAll(".nav-links a");

  navLinksAll.forEach((link) => {
    const linkPath = link.getAttribute("href").replace(/\/$/, "");
    const currentPathClean = currentPath.replace(/\/$/, "");

    if (linkPath === currentPathClean) {
      link.classList.add("active");
    }
  });
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuIcon.classList.remove("fa-times");
      menuIcon.classList.add("fa-bars");
      document.body.style.overflow = "auto";
    });
  });

  // Smooth Scrolling for Anchor Links

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      if (
        this.getAttribute("href").startsWith("#") &&
        window.location.pathname === this.pathname
      ) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 100, // Adjust for fixed header
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Contact Form Validation
  const contactForm = document.querySelector(".contact form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      const email = this.elements["email"].value.trim();
      const name = this.elements["name"].value.trim();
      const message = this.elements["message"].value.trim();
      let isValid = true;

      // To Clear previous error messages
      document.querySelectorAll(".error-message").forEach((el) => el.remove());

      // Name validation
      if (!name) {
        showError(this.elements["name"], "Name is required");
        isValid = false;
      }

      // Email validation
      if (!email) {
        showError(this.elements["email"], "Email is required");
        isValid = false;
      } else if (!isValidEmail(email)) {
        showError(this.elements["email"], "Please enter a valid email");
        isValid = false;
      }

      // Message validation
      if (!message) {
        showError(this.elements["message"], "Message is required");
        isValid = false;
      } else if (message.length < 10) {
        showError(
          this.elements["message"],
          "Message should be at least 10 characters"
        );
        isValid = false;
      }

      if (!isValid) {
        e.preventDefault();
      }
    });
  }

  // Project Card Animations

  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px)";
      this.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
      this.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
    });
  });

  // Helper Functions

  function showError(inputElement, message) {
    const errorElement = document.createElement("div");
    errorElement.className = "error-message";
    errorElement.style.color = "#ff4444";
    errorElement.style.fontSize = "0.8rem";
    errorElement.style.marginTop = "5px";
    errorElement.textContent = message;

    // Insert after the input element
    inputElement.parentNode.insertBefore(
      errorElement,
      inputElement.nextSibling
    );

    // Highlight the input
    inputElement.style.borderColor = "#ff4444";

    // Remove error on input
    inputElement.addEventListener("input", function () {
      if (this.value.trim()) {
        this.style.borderColor = "";
        errorElement.remove();
      }
    });
  }

  function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  // Animation on Scroll

  const animateOnScroll = function () {
    const elements = document.querySelectorAll(
      ".about-container, .project-card, .blog-text"
    );

    elements.forEach((element) => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;

      if (elementPosition < screenPosition) {
        element.style.opacity = "1";
        element.style.transform = "translateY(0)";
      }
    });
  };

  // Set initial state for animated elements
  document
    .querySelectorAll(".about-container, .project-card, .blog-text")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    });

  // Run once on load
  animateOnScroll();

  // Run on scroll
  window.addEventListener("scroll", animateOnScroll);
});
