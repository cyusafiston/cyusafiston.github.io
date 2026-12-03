/* ==========================================================
   COMMUNITY & EVENTS — Section 05
   AFSF 2026 interactive event story
   Languages: English, Kinyarwanda, French
   ========================================================== */

(() => {
  "use strict";

  const STORY_SELECTOR = "[data-community-story]";
  const SLIDE_INTERVAL = 4500;

  const translations = {
    en: {
      open: "Explore event story",
      close: "Close event details",
      previous: "Previous photo",
      next: "Next photo",
      slide: "Photo",
      dialogLabel: "Africa Food Systems Forum 2026 event story",
      eyebrow: "EVENT STORY",
      title: "Africa Food Systems Forum 2026",
      overviewLabel: "About the event",
      overview:
        "The Africa Food Systems Forum brought together people and organizations working towards food security, policy development and sustainable agriculture across Africa. The 2026 event was co-hosted by the Government of Rwanda and AGRA.",
      roleLabel: "My role",
      role:
        "Event Operations & Logistics Support (Contract)",
      officialLabel: "Official assignment",
      officialRole: "Runner",
      organizationLabel: "Organization",
      organization: "Emerging Ag Inc.",
      engagementLabel: "Engagement",
      engagement: "Contract — throughout the event",
      dateLabel: "Year",
      date: "2026",
      locationLabel: "Location",
      location: "Kigali Convention Centre, Kigali, Rwanda",
      highlightsLabel: "Experience highlights",
      highlights: [
        "Supported event logistics and venue operations throughout the forum",
        "Helped coordinate workers and the event team",
        "Assisted with room transitions and on-site operational needs",
        "Responded to practical challenges in a fast-paced event environment",
        "Had the opportunity to meet Jeff Koinange at the wrap-up dinner"
      ],
      captions: [
        "Africa Food Systems Forum 2026",
        "Inside the AGRA room",
        "Team and event moments",
        "Working alongside the Emerging Ag team",
        "A moment with Jeff Koinange",
        "A moment with Maddie"
      ]
    },

    rw: {
      open: "Reba inkuru y'iki gikorwa",
      close: "Funga ibisobanuro by'iki gikorwa",
      previous: "Ifoto ibanza",
      next: "Ifoto ikurikira",
      slide: "Ifoto",
      dialogLabel: "Inkuru y'igikorwa Africa Food Systems Forum 2026",
      eyebrow: "INKURU Y'IGIKORWA",
      title: "Africa Food Systems Forum 2026",
      overviewLabel: "Ibyerekeye iki gikorwa",
      overview:
        "Africa Food Systems Forum yahuje abantu n'imiryango bakora mu guteza imbere umutekano w'ibiribwa, politiki n'ubuhinzi burambye muri Afurika. Igikorwa cya 2026 cyateguwe ku bufatanye na Guverinoma y'u Rwanda na AGRA.",
      roleLabel: "Inshingano zanjye",
      role:
        "Ubufasha mu mikorere y'ibikorwa no gutegura ibikenerwa (amasezerano)",
      officialLabel: "Umwanya wanditse ku masezerano",
      officialRole: "Runner",
      organizationLabel: "Umuryango",
      organization: "Emerging Ag Inc.",
      engagementLabel: "Uburyo nakoranye na bo",
      engagement: "Amasezerano — mu gihe cyose igikorwa cyamaze",
      dateLabel: "Umwaka",
      date: "2026",
      locationLabel: "Aho cyabereye",
      location: "Kigali Convention Centre, Kigali, Rwanda",
      highlightsLabel: "Ibyo nakoze n'ibyo nungutse",
      highlights: [
        "Gufasha mu gutegura ibikoresho n'imikorere y'igikorwa",
        "Gufasha guhuza abakozi n'itsinda ryateguraga igikorwa",
        "Gufasha mu guhindura ibyumba no gukemura ibikenerwa aho igikorwa cyaberaga",
        "Gukemura ibibazo by'imikorere mu gihe igikorwa cyari gihuze",
        "Kubona amahirwe yo guhura na Jeff Koinange mu ifunguro risoza igikorwa"
      ],
      captions: [
        "Africa Food Systems Forum 2026",
        "Mu cyumba cya AGRA",
        "Ibihe by'itsinda n'igikorwa",
        "Gukorana n'itsinda rya Emerging Ag",
        "Igihe hamwe na Jeff Koinange",
        "Igihe hamwe na Maddie"
      ]
    },

    fr: {
      open: "Découvrir l'histoire de l'événement",
      close: "Fermer les détails de l'événement",
      previous: "Photo précédente",
      next: "Photo suivante",
      slide: "Photo",
      dialogLabel: "Récit de l'événement Africa Food Systems Forum 2026",
      eyebrow: "RÉCIT D'ÉVÉNEMENT",
      title: "Africa Food Systems Forum 2026",
      overviewLabel: "À propos de l'événement",
      overview:
        "L'Africa Food Systems Forum a réuni des personnes et des organisations engagées dans la sécurité alimentaire, l'élaboration des politiques et l'agriculture durable en Afrique. L'édition 2026 était coorganisée par le Gouvernement du Rwanda et AGRA.",
      roleLabel: "Mon rôle",
      role:
        "Appui aux opérations et à la logistique événementielle (contrat)",
      officialLabel: "Désignation officielle",
      officialRole: "Runner",
      organizationLabel: "Organisation",
      organization: "Emerging Ag Inc.",
      engagementLabel: "Engagement",
      engagement: "Contrat — pendant toute la durée de l'événement",
      dateLabel: "Année",
      date: "2026",
      locationLabel: "Lieu",
      location: "Kigali Convention Centre, Kigali, Rwanda",
      highlightsLabel: "Points marquants",
      highlights: [
        "Soutien à la logistique et aux opérations du lieu pendant le forum",
        "Contribution à la coordination des travailleurs et de l'équipe",
        "Appui aux transitions entre les salles et aux besoins opérationnels sur place",
        "Résolution de problèmes pratiques dans un environnement événementiel dynamique",
        "Occasion de rencontrer Jeff Koinange lors du dîner de clôture"
      ],
      captions: [
        "Africa Food Systems Forum 2026",
        "Dans la salle AGRA",
        "Moments de l'équipe et de l'événement",
        "Collaboration avec l'équipe Emerging Ag",
        "Un moment avec Jeff Koinange",
        "Un moment avec Maddie"
      ]
    }
  };

  const slides = [
    {
      type: "image",
      src: "assets/afsf-26.jpeg",
      alt: {
        en: "Participation in Africa Food Systems Forum 2026",
        rw: "Kwitabira Africa Food Systems Forum 2026",
        fr: "Participation à l'Africa Food Systems Forum 2026"
      }
    },
    {
      type: "image",
      src: "assets/images/community/AFSF%2026/agra-room.jpg",
      alt: {
        en: "The AGRA event room",
        rw: "Icyumba cy'igikorwa cya AGRA",
        fr: "La salle de l'événement AGRA"
      }
    },
    {
      type: "image",
      src: "assets/images/community/AFSF%2026/MEET%20UP%20.jpeg",
      alt: {
        en: "A moment during the event meet-up",
        rw: "Igihe cyo guhurira hamwe mu gikorwa",
        fr: "Un moment de rencontre pendant l'événement"
      }
    },
    {
      type: "image",
      src: "assets/images/community/AFSF%2026/TEAM%20EMERGING%20AG.jpeg",
      alt: {
        en: "The Emerging Ag event team",
        rw: "Itsinda rya Emerging Ag",
        fr: "L'équipe événementielle d'Emerging Ag"
      }
    },
    {
      type: "image",
      src: "assets/images/community/AFSF%2026/with%20Jeff%20koinange.jpeg",
      alt: {
        en: "A moment with Jeff Koinange",
        rw: "Igihe hamwe na Jeff Koinange",
        fr: "Un moment avec Jeff Koinange"
      }
    },
    {
      type: "image",
      src: "assets/images/community/AFSF%2026/with-maddie.jpg",
      alt: {
        en: "A moment with Maddie",
        rw: "Igihe hamwe na Maddie",
        fr: "Un moment avec Maddie"
      }
    }
  ];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  let currentLanguage = getLanguage();

  function getLanguage() {
    const htmlLanguage = document.documentElement.lang.toLowerCase();

    if (translations[htmlLanguage]) {
      return htmlLanguage;
    }

    try {
      const saved = localStorage.getItem("cyusa-portfolio-language");

      if (saved && translations[saved]) {
        return saved;
      }
    } catch (error) {
      // Continue with the default language if storage is unavailable.
    }

    return "en";
  }

  function text(key) {
    return translations[currentLanguage][key] ||
      translations.en[key] ||
      key;
  }

  function makeElement(tag, className, content) {
    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (content !== undefined) {
      element.textContent = content;
    }

    return element;
  }

  function createButton(className, label, content) {
    const button = makeElement("button", className, content);
    button.type = "button";
    button.setAttribute("aria-label", label);
    return button;
  }

  function createSlide(slide, index, isActive) {
    const wrapper = makeElement(
      "div",
      "community-story__slide" + (isActive ? " is-active" : "")
    );

    wrapper.dataset.slideIndex = String(index);
    wrapper.setAttribute("aria-hidden", isActive ? "false" : "true");

    if (slide.type === "video") {
      const video = document.createElement("video");

      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";

      if (slide.poster) {
        video.poster = slide.poster;
      }

      const source = document.createElement("source");
      source.src = slide.src;
      source.type = "video/mp4";

      video.appendChild(source);
      wrapper.appendChild(video);
    } else {
      const image = document.createElement("img");

      image.src = slide.src;
      image.alt = slide.alt[currentLanguage] || slide.alt.en;
      image.loading = index === 0 ? "eager" : "lazy";
      image.decoding = "async";

      wrapper.appendChild(image);
    }

    return wrapper;
  }

  function createIndicators(container, onSelect) {
    container.replaceChildren();

    slides.forEach((slide, index) => {
      const button = createButton(
        "community-story__indicator",
        `${text("slide")} ${index + 1} of ${slides.length}`
      );

      button.setAttribute(
        "aria-current",
        index === 0 ? "true" : "false"
      );

      button.addEventListener("click", () => onSelect(index));
      container.appendChild(button);
    });
  }

  function setActiveSlide(container, index) {
    const children = Array.from(container.children);

    children.forEach((child, childIndex) => {
      const active = childIndex === index;

      child.classList.toggle("is-active", active);
      child.setAttribute("aria-hidden", active ? "false" : "true");

      const video = child.querySelector("video");

      if (video && !active) {
        video.pause();
        video.currentTime = 0;
      }
    });
  }

  function createDialog() {
    const dialog = makeElement("dialog", "community-event-dialog");
    dialog.setAttribute("aria-labelledby", "community-event-dialog-title");
    dialog.setAttribute("aria-label", text("dialogLabel"));

    const inner = makeElement("div", "community-event-dialog__inner");

    const gallery = makeElement(
      "div",
      "community-event-dialog__gallery"
    );

    const gallerySlides = makeElement(
      "div",
      "community-story__slides"
    );

    slides.forEach((slide, index) => {
      gallerySlides.appendChild(createSlide(slide, index, index === 0));
    });

    gallery.appendChild(gallerySlides);

    const controls = makeElement(
      "div",
      "community-event-dialog__gallery-controls"
    );

    const previous = createButton(
      "",
      text("previous"),
      "‹"
    );

    const next = createButton(
      "",
      text("next"),
      "›"
    );

    const counter = makeElement(
      "span",
      "community-event-dialog__counter",
      `1 / ${slides.length}`
    );

    counter.setAttribute("aria-live", "polite");
    counter.setAttribute("aria-atomic", "true");

    controls.append(previous, counter, next);
    gallery.appendChild(controls);

    const content = makeElement(
      "div",
      "community-event-dialog__content"
    );

    const close = createButton(
      "community-event-dialog__close",
      text("close"),
      "×"
    );

    close.addEventListener("click", () => dialog.close());

    const eyebrow = makeElement(
      "p",
      "community-event-dialog__eyebrow",
      text("eyebrow")
    );

    const title = makeElement(
      "h2",
      "community-event-dialog__title",
      text("title")
    );

    title.id = "community-event-dialog-title";

    const overviewLabel = makeElement("h3", "community-event-dialog__section-eyebrow", text("overviewLabel"));
    const overview = makeElement(
      "p",
      "community-event-dialog__text",
      text("overview")
    );

    const details = makeElement(
      "dl",
      "community-event-dialog__details"
    );

    const detailEntries = [
      ["roleLabel", "role"],
      ["officialLabel", "officialRole"],
      ["organizationLabel", "organization"],
      ["engagementLabel", "engagement"],
      ["dateLabel", "date"],
      ["locationLabel", "location"]
    ];

    detailEntries.forEach(([labelKey, valueKey]) => {
      const group = document.createElement("div");
      const label = makeElement("dt", "", text(labelKey));
      const value = makeElement("dd", "", text(valueKey));

      group.append(label, value);
      details.appendChild(group);
    });

    const highlightsLabel = makeElement(
      "h3",
      "",
      text("highlightsLabel")
    );

    const highlights = makeElement(
      "ul",
      "community-event-dialog__highlights"
    );

    translations[currentLanguage].highlights.forEach((item) => {
      highlights.appendChild(makeElement("li", "", item));
    });

    content.append(
      eyebrow,
      title,
      overviewLabel,
      overview,
      details,
      highlightsLabel,
      highlights
    );

    inner.append(gallery, content);
    dialog.append(close, inner);

    let activeIndex = 0;

    function updateGallery(index) {
      activeIndex = (index + slides.length) % slides.length;
      setActiveSlide(gallerySlides, activeIndex);
      counter.textContent = `${activeIndex + 1} / ${slides.length}`;
    }

    previous.addEventListener("click", () => {
      updateGallery(activeIndex - 1);
    });

    next.addEventListener("click", () => {
      updateGallery(activeIndex + 1);
    });

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        updateGallery(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        updateGallery(activeIndex + 1);
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      gallerySlides.querySelectorAll("video").forEach((video) => {
        video.pause();
      });
    });

    return {
      dialog,
      updateGallery,
      closeButton: close
    };
  }

  function initialiseStory(root) {
    const slideContainer = root.querySelector("[data-story-slides]");
    const indicatorContainer = root.querySelector("[data-story-indicators]");
    const openButton = root.querySelector("[data-story-open]");

    if (!slideContainer || !indicatorContainer || !openButton) {
      console.warn(
        "Community story: required story elements are missing.",
        root
      );
      return;
    }

    slides.forEach((slide, index) => {
      slideContainer.appendChild(createSlide(slide, index, index === 0));
    });

    let activeIndex = 0;
    let timer = null;
    let hovered = false;
    let focused = false;
    let dialogOpen = false;

    const modal = createDialog();
    document.body.appendChild(modal.dialog);

    function updateIndicators() {
      Array.from(indicatorContainer.children).forEach(
        (button, index) => {
          button.setAttribute(
            "aria-current",
            index === activeIndex ? "true" : "false"
          );
        }
      );
    }

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;

      setActiveSlide(slideContainer, activeIndex);
      modal.updateGallery(activeIndex);
      updateIndicators();
    }

    function canAutoplay() {
      return !reducedMotion.matches &&
        !hovered &&
        !focused &&
        !dialogOpen &&
        !document.hidden;
    }

    function stopAutoplay() {
      if (timer !== null) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function startAutoplay() {
      stopAutoplay();

      if (!canAutoplay()) {
        return;
      }

      timer = window.setInterval(() => {
        if (canAutoplay()) {
          showSlide(activeIndex + 1);
        }
      }, SLIDE_INTERVAL);
    }

    function refreshAutoplay() {
      if (canAutoplay()) {
        startAutoplay();
      } else {
        stopAutoplay();
      }
    }

    createIndicators(indicatorContainer, (index) => {
      showSlide(index);
      refreshAutoplay();
    });

    root.addEventListener("mouseenter", () => {
      hovered = true;
      refreshAutoplay();
    });

    root.addEventListener("mouseleave", () => {
      hovered = false;
      refreshAutoplay();
    });

    root.addEventListener("focusin", () => {
      focused = true;
      refreshAutoplay();
    });

    root.addEventListener("focusout", (event) => {
      if (!root.contains(event.relatedTarget)) {
        focused = false;
        refreshAutoplay();
      }
    });

    openButton.addEventListener("click", () => {
      stopAutoplay();
      dialogOpen = true;

      showSlide(activeIndex);
      modal.dialog.showModal();
      modal.closeButton.focus();
    });

    modal.dialog.addEventListener("close", () => {
      dialogOpen = false;
      openButton.focus();
      refreshAutoplay();
    });

    document.addEventListener("visibilitychange", refreshAutoplay);

    if (typeof reducedMotion.addEventListener === "function") {
      reducedMotion.addEventListener("change", refreshAutoplay);
    } else if (typeof reducedMotion.addListener === "function") {
      reducedMotion.addListener(refreshAutoplay);
    }

    startAutoplay();

    root.communityStoryRefreshLanguage = () => {
      indicatorContainer.querySelectorAll("button").forEach(
        (button, index) => {
          button.setAttribute(
            "aria-label",
            `${text("slide")} ${index + 1} of ${slides.length}`
          );
        }
      );

      openButton.textContent = text("open");
      modal.dialog.setAttribute("aria-label", text("dialogLabel"));
      modal.closeButton.setAttribute("aria-label", text("close"));

      const galleryControls = modal.dialog.querySelectorAll(
        ".community-event-dialog__gallery-controls button"
      );

      if (galleryControls[0]) {
        galleryControls[0].setAttribute("aria-label", text("previous"));
      }

      if (galleryControls[1]) {
        galleryControls[1].setAttribute("aria-label", text("next"));
      }

      modal.dialog.querySelectorAll(
        ".community-event-dialog__content"
      ).forEach((content) => {
        content.querySelector(".community-event-dialog__eyebrow").textContent =
          text("eyebrow");

        content.querySelector(".community-event-dialog__title").textContent =
          text("title");

        const headings = content.querySelectorAll("h3");
        headings[0].textContent = text("overviewLabel");
        headings[1].textContent = text("highlightsLabel");

        content.querySelector(
          ".community-event-dialog__text"
        ).textContent = text("overview");

        const detailValues = content.querySelectorAll(
          ".community-event-dialog__details div"
        );

        const detailEntries = [
          ["roleLabel", "role"],
          ["officialLabel", "officialRole"],
          ["organizationLabel", "organization"],
          ["engagementLabel", "engagement"],
          ["dateLabel", "date"],
          ["locationLabel", "location"]
        ];

        detailValues.forEach((group, index) => {
          const [labelKey, valueKey] = detailEntries[index];
          group.querySelector("dt").textContent = text(labelKey);
          group.querySelector("dd").textContent = text(valueKey);
        });

        const list = content.querySelector(
          ".community-event-dialog__highlights"
        );

        list.replaceChildren();

        translations[currentLanguage].highlights.forEach((item) => {
          list.appendChild(makeElement("li", "", item));
        });
      });

      slideContainer.querySelectorAll("img").forEach((image, index) => {
        image.alt = slides[index].alt[currentLanguage] || slides[index].alt.en;
      });

      modal.dialog.querySelectorAll(
        ".community-event-dialog__gallery img"
      ).forEach((image, index) => {
        image.alt = slides[index].alt[currentLanguage] || slides[index].alt.en;
      });
    };
  }

  function refreshLanguage() {
    const nextLanguage = getLanguage();

    if (!translations[nextLanguage] || nextLanguage === currentLanguage) {
      return;
    }

    currentLanguage = nextLanguage;

    document.querySelectorAll(STORY_SELECTOR).forEach((root) => {
      if (typeof root.communityStoryRefreshLanguage === "function") {
        root.communityStoryRefreshLanguage();
      }
    });
  }

  function initialise() {
    document.querySelectorAll(STORY_SELECTOR).forEach(initialiseStory);

    const languageObserver = new MutationObserver(refreshLanguage);

    languageObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"]
    });

    window.addEventListener("storage", (event) => {
      if (event.key === "cyusa-portfolio-language") {
        refreshLanguage();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, { once: true });
  } else {
    initialise();
  }
})();