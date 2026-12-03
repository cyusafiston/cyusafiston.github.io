"use strict";

/**
 * CYUSA EDDY FISTON — PORTFOLIO
 * Main JavaScript
 *
 * Responsibilities:
 * 1. Accessible mobile navigation
 * 2. Footer copyright year
 *
 * No external dependencies.
 */

(() => {
  "use strict";

  // ---------------------------------------------------
  // MOBILE NAVIGATION
  // ---------------------------------------------------

  const header = document.querySelector(".site-header");
  const menuButton = document.querySelector(".site-menu-toggle");
  const navigation = document.querySelector("#site-navigation");

  if (header && menuButton && navigation) {
    const setMenuState = (isOpen) => {
      navigation.classList.toggle("is-open", isOpen);

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuButton.setAttribute(
        "aria-label",
        isOpen
          ? "Close navigation menu"
          : "Open navigation menu"
      );
    };

    menuButton.addEventListener("click", () => {
      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      setMenuState(!isOpen);
    });

    // Close after selecting a navigation link.
    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setMenuState(false);
      });
    });

    // Escape closes the menu and restores focus.
    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        menuButton.getAttribute("aria-expanded") === "true"
      ) {
        setMenuState(false);
        menuButton.focus();
      }
    });

    // Close the mobile menu when returning to desktop width.
    const desktopViewport = window.matchMedia("(min-width: 961px)");

    desktopViewport.addEventListener("change", (event) => {
      if (event.matches) {
        setMenuState(false);
      }
    });
  }

  // ---------------------------------------------------
  // FOOTER COPYRIGHT YEAR
  // ---------------------------------------------------

  const currentYear = document.querySelector("#current-year");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

})();