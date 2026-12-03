/* Small interactions for the personal page:
   typing effect in the hero, scroll-reveal for cards, and the footer year. */

const PHRASES = [
  "Networking & Distributed Computing",
  "TCP / UDP socket programming",
  "Hadoop & Apache Spark",
  "Machine learning with MLlib",
  "Packet analysis with Wireshark",
];

function typeLoop(el) {
  let phrase = 0, char = 0, deleting = false;
  const tick = () => {
    const current = PHRASES[phrase];
    el.textContent = current.slice(0, char);
    if (!deleting && char < current.length) {
      char += 1;
      setTimeout(tick, 55);
    } else if (!deleting && char === current.length) {
      deleting = true;
      setTimeout(tick, 1600);
    } else if (deleting && char > 0) {
      char -= 1;
      setTimeout(tick, 28);
    } else {
      deleting = false;
      phrase = (phrase + 1) % PHRASES.length;
      setTimeout(tick, 350);
    }
  };
  tick();
}

document.addEventListener("DOMContentLoaded", () => {
  const el = document.getElementById("type-text");
  if (el) typeLoop(el);

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".card, .skill, h2").forEach((node) => {
    node.classList.add("reveal");
    revealObserver.observe(node);
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
});
