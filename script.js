// Enable JS-only enhancements (fade-ins are hidden only when JS runs).
document.documentElement.classList.add("js");

/* ===== Typed headline: roles appear one by one ===== */
const roles = ["AI Automation Learner", "AI Engineering Student", "Prompt Writer"];
const typedEl = document.getElementById("typed-role");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typedEl) {
  if (reduceMotion) {
    typedEl.textContent = roles[0];
  } else {
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    typedEl.textContent = "";

    function typeNext() {
      const role = roles[roleIndex];

      if (deleting) {
        charIndex -= 1;
        typedEl.textContent = role.slice(0, charIndex);

        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(typeNext, 500);
        } else {
          setTimeout(typeNext, 45);
        }
      } else {
        charIndex += 1;
        typedEl.textContent = role.slice(0, charIndex);

        if (charIndex === role.length) {
          deleting = true;
          setTimeout(typeNext, 1800);
        } else {
          setTimeout(typeNext, 95);
        }
      }
    }

    setTimeout(typeNext, 600);
  }
}

/* ===== Fade sections in softly as they scroll into view ===== */
const fadeElements = document.querySelectorAll(".fade-in");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  fadeElements.forEach((el) => observer.observe(el));
} else {
  fadeElements.forEach((el) => el.classList.add("visible"));
}

/* ===== Contact button shows a thank-you message ===== */
const contactBtn = document.getElementById("contact-btn");
const thankYou = document.getElementById("thank-you");

if (contactBtn && thankYou) {
  contactBtn.addEventListener("click", () => {
    thankYou.classList.add("show");
    contactBtn.textContent = "Thank You!";
    contactBtn.disabled = true;
  });
}

/* ===== Current year in the footer ===== */
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
