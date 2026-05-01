gsap.registerPlugin(ScrollTrigger);

// reveal animations
gsap.utils.toArray(".reveal").forEach(el => {
  gsap.from(el, {
    opacity: 0,
    y: 50,
    duration: 1,
    scrollTrigger: {
      trigger: el,
      start: "top 80%"
    }
  });
});

// parallax hero
gsap.to(".hero-inner", {
  y: 80,
  scrollTrigger: {
    trigger: ".hero",
    scrub: true
  }
});

// smooth scroll
document.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

// form
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  alert("We'll contact you soon.");
});