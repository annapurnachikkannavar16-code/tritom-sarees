// Tritom Saree - Interactive Scripts & Animations
document.addEventListener("DOMContentLoaded", () => {
  // Sticky header shadow
  const header = document.querySelector(".site-header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header?.classList.add("scrolled");
    } else {
      header?.classList.remove("scrolled");
    }
  });

  // Mobile navigation toggle
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  menuToggle?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });

  // Scroll Reveal Animation using IntersectionObserver
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealItems.forEach((el) => observer.observe(el));

  // Collection filter buttons (collections.html)
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".saree-card[data-category]");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");
      productCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.style.display = "block";
          setTimeout(() => card.classList.add("visible"), 20);
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // Contact form submission feedback
  const contactForm = document.getElementById("inquiryForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const status = document.getElementById("formStatus");
    if (status) {
      status.textContent = "Thank you for contacting Tritom Saree! We will reach out shortly.";
      status.style.color = "#1f6f43";
      status.style.marginTop = "12px";
      status.style.fontWeight = "600";
    }
    contactForm.reset();
  });
});
