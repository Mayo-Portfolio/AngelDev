// Dark mode
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

// Custom cursor
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));

// Services slider
const pages = document.querySelectorAll('.services-page');
const dots = document.querySelectorAll('.services-dots .dot');

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    pages.forEach(p => p.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    pages[index].classList.add('active');
    dot.classList.add('active');
  });
});
// Portfolio filter
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".portfolio-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    cards.forEach(card => {
      if (filter === "all" || card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
