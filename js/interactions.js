"use strict";

/**
 * CYUSA EDDY FISTON — PORTFOLIO
 * Scroll Reveal Interactions
 *
 * Native IntersectionObserver.
 * No external dependencies.
 *
 * Progressive enhancement:
 * Content remains visible unless all required
 * browser capabilities and motion conditions pass.
 */

(() => {
  "use strict";

  const revealElements = document.querySelectorAll("[data-reveal]");

  if (!revealElements.length) {
    return;
  }

  const motionPreference = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // Do not initialize animations for reduced-motion users.
  if (motionPreference.matches) {
    return;
  }

  // Unsupported browsers retain the normal visible layout.
  if (!("IntersectionObserver" in window)) {
    return;
  }

  const root = document.documentElement;

  let observer;

  try {
    observer = new IntersectionObserver(
      (entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-revealed");

          // Each element animates only once.
          activeObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px"
      }
    );

    // Activate hidden initial states only after the observer
    // has been successfully constructed.
    root.classList.add("reveal-ready");

    revealElements.forEach((element) => {
      observer.observe(element);
    });

  } catch (error) {
    // Fail open: never leave content hidden after an error.
    if (observer) {
      observer.disconnect();
    }

    root.classList.remove("reveal-ready");

    revealElements.forEach((element) => {
      element.classList.remove("is-revealed");
    });

    console.warn(
      "Scroll reveal initialization failed. Content remains visible.",
      error
    );

    return;
  }

  // If the user enables reduced motion while browsing,
  // permanently disable reveals for the current page session.
  const handleMotionPreferenceChange = (event) => {
    if (!event.matches) {
      return;
    }

    observer.disconnect();
    root.classList.remove("reveal-ready");

    revealElements.forEach((element) => {
      element.classList.remove("is-revealed");
    });
  };

  motionPreference.addEventListener(
    "change",
    handleMotionPreferenceChange
  );

})();