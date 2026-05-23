const revealItems = document.querySelectorAll(".reveal");
const sunDisc = document.querySelector("[data-parallax]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const updateSun = () => {
  if (!sunDisc) return;
  const shift = Math.min(window.scrollY * 0.12, 84);
  sunDisc.style.transform = `translate3d(0, ${shift}px, 0)`;
};

window.addEventListener("scroll", updateSun, { passive: true });
updateSun();
