// Mobile menu toggle
function toggleMenu() {
  const menu = document.querySelector(".nav-menu");
  menu.classList.toggle("active");
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    // Close mobile menu after clicking
    document.querySelector(".nav-menu").classList.remove("active");
  });
});

// Text Carousel
const carouselTexts = document.querySelectorAll(".carousel-text");
let currentIndex = 0;

function rotateText() {
  // Fade out current text
  carouselTexts[currentIndex].classList.remove("active");

  // Move to next text
  currentIndex = (currentIndex + 1) % carouselTexts.length;

  // Fade in new text
  carouselTexts[currentIndex].classList.add("active");
}

// Start the carousel
setInterval(rotateText, 3000);

// Animate elements on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("animate-in");
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll("section").forEach((section) => {
  observer.observe(section);
});

// Form submission
document
  .querySelector(".contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for your message! We'll get back to you soon.");
    this.reset();
  });

const filterItems = document.querySelectorAll(".types li");
const portfolioItems = document.querySelectorAll(".portfolio-item");

filterItems.forEach((item) => {
  item.addEventListener("click", function () {
    // Remove filter-active from all
    filterItems.forEach((el) => el.classList.remove("filter-active"));
    // Add filter-active to clicked one
    this.classList.add("filter-active");

    const filter = this.textContent.toLowerCase();

    portfolioItems.forEach((portfolio) => {
      const categories = portfolio.dataset.category.split(" "); // get categories

      if (filter === "all" || categories.includes(filter)) {
        portfolio.style.display = "block"; // show item
      } else {
        portfolio.style.display = "none"; // hide item
      }
    });
  });
});
