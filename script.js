(() => {
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  if (!window.gsap || !window.ScrollTrigger || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero .reveal", {
    y: 22,
    autoAlpha: 0,
    duration: 0.8,
    stagger: 0.12,
    ease: "power2.out",
    clearProps: "all"
  });

  gsap.utils.toArray(".work-section .reveal, .capabilities-section .reveal, .contact-section .reveal").forEach((element) => {
    if (element.getBoundingClientRect().top <= window.innerHeight * 0.88) {
      gsap.set(element, { clearProps: "all" });
      return;
    }

    gsap.fromTo(element, {
      y: 24,
      autoAlpha: 0
    }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.7,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true
      },
      clearProps: "all"
    });
  });

  const refreshScrollTrigger = () => {
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  document.querySelectorAll("img").forEach((image) => {
    if (image.complete) {
      return;
    }
    image.addEventListener("load", refreshScrollTrigger, { once: true });
    image.addEventListener("error", refreshScrollTrigger, { once: true });
  });

  window.addEventListener("load", refreshScrollTrigger, { once: true });
  refreshScrollTrigger();
})();