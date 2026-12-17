
/* ==========================================================
   COMMUNITY & EVENTS — Leadership story
   Peacemaking Family | 2024–2025
   Languages: English, Kinyarwanda, French
   ========================================================== */

(() => {
  "use strict";

  const ROOT_SELECTOR = "[data-leadership-story]";
  const SLIDE_INTERVAL = 4500;

  const slides = [
    {
      src: "assets/leadership-recognition.jpg",
      alt: {
        en: "Leadership recognition moment during a school presentation.",
        rw: "Igihe cyo gushimirwa mu buyobozi mu birori by'ishuri.",
        fr: "Moment de reconnaissance du leadership lors d'une présentation scolaire."
      },
      caption: {
        en: "A moment from my student leadership journey",
        rw: "Igihe cyaranze urugendo rwanjye mu buyobozi bw'abanyeshuri",
        fr: "Un moment de mon parcours de leadership étudiant"
      }
    },
    {
      src: "assets/certs/peacemaking-family-leadership.jpeg",
      alt: {
        en: "Peacemaking Family leadership recognition certificate.",
        rw: "Icyemezo cy'ishimwe ry'ubuyobozi muri Peacemaking Family.",
        fr: "Certificat de reconnaissance du leadership au sein de Peacemaking Family."
      },
      caption: {
        en: "Certificate of Leadership — awarded 25 June 2025",
        rw: "Icyemezo cy'ubuyobozi — cyatanzwe ku wa 25 Kamena 2025",
        fr: "Certificat de leadership — décerné le 25 juin 2025"
      }
    }
  ];

  const translations = {
    en: {
      open: "Explore story",
      close: "Close leadership story",
      previous: "Previous photo",
      next: "Next photo",
      slide: "Photo",
      dialogLabel: "Peacemaking Family leadership story",
      eyebrow: "LEADERSHIP & RECOGNITION",
      title: "Peacemaking Family Leadership",
      overviewLabel: "Leadership through responsibility, communication and peacebuilding",
      overview:
        "As Vice-President of Peacemaking Family at Groupe Scolaire Remera Rukoma, I took an active leadership role in student initiatives during the 2024–2025 academic year. The experience called for responsibility, communication and a commitment to creating a more respectful and peaceful school community. It strengthened my ability to listen to others, work collaboratively, encourage understanding and approach disagreements constructively. These are not just values I associate with a school leadership position; they are principles I carry into everyday relationships, community involvement and professional teamwork. The Certificate of Leadership, awarded on 25 June 2025, represents an important part of my growth in responsibility and service.",
      roleLabel: "Leadership role",
      role: "Vice-President · Peacemaking Family",
      institutionLabel: "Institution",
      institution: "Groupe Scolaire Remera Rukoma (GS-Remera Rukoma)",
      organizerLabel: "Programme and coordination",
      organizer: "Peacemaking & Healing Ministries · Coordinated by Rev. Bizimana N. Jerome, with Head Master Ruhigande Aaron",
      recognitionLabel: "Recognition",
      recognition: "Certificate of Leadership",
      periodLabel: "Period and award date",
      period: "2024–2025 · Awarded 25 June 2025",
      locationLabel: "Location",
      location: "Kamonyi, Rwanda",
      highlightsLabel: "Leadership qualities developed",
      highlights: [
        "Responsibility and accountability — taking ownership of leadership responsibilities and supporting fellow students.",
        "Communication and understanding — listening carefully, respecting different perspectives and encouraging constructive dialogue.",
        "Peacebuilding and teamwork — promoting reconciliation, cooperation and mutual respect in the school community.",
        "Everyday application — carrying these principles into relationships, community involvement and working with others."
      ]
    },

    rw: {
      open: "Soma inkuru",
      close: "Funga inkuru y'ubuyobozi",
      previous: "Ifoto ibanza",
      next: "Ifoto ikurikira",
      slide: "Ifoto",
      dialogLabel: "Inkuru y'ubuyobozi muri Peacemaking Family",
      eyebrow: "UBUYOBOZI N'ISHIMIRWA",
      title: "Ubuyobozi muri Peacemaking Family",
      overviewLabel: "Ubuyobozi bushingiye ku nshingano, itumanaho no kwimakaza amahoro",
      overview:
        "Nari Visi Perezida wa Peacemaking Family muri Groupe Scolaire Remera Rukoma, aho nagize uruhare rugaragara mu kuyobora ibikorwa by'abanyeshuri mu mwaka w'amashuri wa 2024–2025. Iyi nshingano yangizeho uruhare mu gukura mu kugira inshingano, kuvugana neza n'abandi no kwimakaza umuco w'ubwumvikane n'amahoro mu muryango w'ishuri. Yanyongereye ubushobozi bwo gutega amatwi abandi, gukorana na bo, kubaka ubwumvikane no kuganira ku kutumvikana mu buryo bwubaka. Izi ndangagaciro si izo mu nshingano z'ubuyobozi bw'ishuri gusa; ni amahame ngenderaho mu mibanire ya buri munsi, ibikorwa by'umuryango no gukorana n'abandi. Icyemezo cy'Ubuyobozi, cyatanzwe ku wa 25 Kamena 2025, kigaragaza intambwe nagezeho mu kugira inshingano no gukorera abandi.",
      roleLabel: "Inshingano mu buyobozi",
      role: "Visi Perezida · Peacemaking Family",
      institutionLabel: "Ishuri",
      institution: "Groupe Scolaire Remera Rukoma (GS-Remera Rukoma)",
      organizerLabel: "Porogaramu n'abayihuzaga",
      organizer: "Peacemaking & Healing Ministries · Yahuzwaga na Rev. Bizimana N. Jerome, afatanyije n'Umuyobozi w'ishuri Ruhigande Aaron",
      recognitionLabel: "Ishimwe",
      recognition: "Icyemezo cy'Ubuyobozi",
      periodLabel: "Igihe n'itariki cyo guhabwa icyemezo",
      period: "2024–2025 · Cyatanzwe ku wa 25 Kamena 2025",
      locationLabel: "Aho byabereye",
      location: "Kamonyi, Rwanda",
      highlightsLabel: "Indangagaciro z'ubuyobozi nungutse",
      highlights: [
        "Kugira inshingano no kuzubahiriza — kwemera inshingano z'ubuyobozi no gushyigikira bagenzi bacu.",
        "Itumanaho no kumva abandi — gutega amatwi, kubaha ibitekerezo bitandukanye no guteza imbere ibiganiro byubaka.",
        "Kubaka amahoro no gukorera hamwe — kwimakaza ubwiyunge, ubufatanye no kubahana mu muryango w'ishuri.",
        "Gushyira mu bikorwa mu buzima bwa buri munsi — gukoresha aya mahame mu mibanire, ibikorwa by'umuryango no gukorana n'abandi."
      ]
    },

    fr: {
      open: "Découvrir le parcours",
      close: "Fermer le récit de leadership",
      previous: "Photo précédente",
      next: "Photo suivante",
      slide: "Photo",
      dialogLabel: "Parcours de leadership au sein de Peacemaking Family",
      eyebrow: "LEADERSHIP ET DISTINCTION",
      title: "Leadership au sein de Peacemaking Family",
      overviewLabel: "Le leadership par la responsabilité, la communication et la construction de la paix",
      overview:
        "En tant que vice-président de Peacemaking Family au Groupe Scolaire Remera Rukoma, j'ai joué un rôle actif dans la conduite d'initiatives étudiantes durant l'année scolaire 2024–2025. Cette expérience exigeait de la responsabilité, une bonne communication et un engagement en faveur d'une communauté scolaire plus respectueuse et pacifique. Elle a renforcé ma capacité à écouter les autres, à collaborer, à favoriser la compréhension et à aborder les désaccords de manière constructive. Ces valeurs ne se limitent pas à une fonction de leadership scolaire : elles guident aussi mes relations quotidiennes, mon engagement communautaire et ma manière de travailler avec les autres. Le Certificat de leadership, décerné le 25 juin 2025, représente une étape importante dans mon développement personnel, ma responsabilité et mon engagement au service des autres.",
      roleLabel: "Fonction de leadership",
      role: "Vice-président · Peacemaking Family",
      institutionLabel: "Établissement",
      institution: "Groupe Scolaire Remera Rukoma (GS-Remera Rukoma)",
      organizerLabel: "Programme et coordination",
      organizer: "Peacemaking & Healing Ministries · Coordonné par le Rév. Bizimana N. Jerome, avec le directeur Ruhigande Aaron",
      recognitionLabel: "Distinction",
      recognition: "Certificat de leadership",
      periodLabel: "Période et date de distinction",
      period: "2024–2025 · Décerné le 25 juin 2025",
      locationLabel: "Lieu",
      location: "Kamonyi, Rwanda",
      highlightsLabel: "Qualités de leadership développées",
      highlights: [
        "Responsabilité et engagement — assumer ses responsabilités de leadership et soutenir les autres élèves.",
        "Communication et compréhension — écouter attentivement, respecter les différents points de vue et encourager le dialogue constructif.",
        "Construction de la paix et travail d'équipe — promouvoir la réconciliation, la coopération et le respect mutuel dans la communauté scolaire.",
        "Application au quotidien — mettre ces principes en pratique dans les relations, l'engagement communautaire et le travail avec les autres."
      ]
    }
  };

  function getLanguage() {
    const language = document.documentElement.lang ||
      localStorage.getItem("cyusa-portfolio-language") ||
      "en";

    return translations[language] ? language : "en";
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

  function makeButton(className, label, symbol) {
    const button = makeElement("button", className);

    button.type = "button";
    button.setAttribute("aria-label", label);

    if (symbol) {
      const icon = makeElement("span", "", symbol);
      icon.setAttribute("aria-hidden", "true");
      button.appendChild(icon);
    }

    return button;
  }

  function makeSlide(slide, index, active, language) {
    const wrapper = makeElement(
      "div",
      `community-story__slide${active ? " is-active" : ""}`
    );

    wrapper.setAttribute("aria-hidden", active ? "false" : "true");

    const image = document.createElement("img");
    image.src = slide.src;
    image.alt = slide.alt[language];
    image.loading = index === 0 ? "eager" : "lazy";
    image.decoding = "async";

    wrapper.appendChild(image);

    return wrapper;
  }

  function initialiseStory(root) {
   const preview = root.querySelector("[data-leadership-slides]");
const indicators = root.querySelector("[data-leadership-indicators]");
const caption = root.querySelector("[data-leadership-caption]");
const openButton = root.querySelector("[data-leadership-open]");

    if (!preview || !indicators || !caption || !openButton) {
      console.warn("Leadership story: required elements are missing.", root);
      return;
    }

    if (root.dataset.leadershipInitialised === "true") {
      return;
    }

    root.dataset.leadershipInitialised = "true";

    let language = getLanguage();
    let activeIndex = 0;
    let timer = null;
    let hovered = false;
    let focused = false;
    let dialogOpen = false;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    slides.forEach((slide, index) => {
      preview.appendChild(makeSlide(slide, index, index === 0, language));
    });
    caption.textContent = slides[activeIndex].caption[language];

    function updateIndicators() {
      Array.from(indicators.children).forEach((button, index) => {
        button.setAttribute(
          "aria-current",
          index === activeIndex ? "true" : "false"
        );
        button.setAttribute(
          "aria-label",
          `${translations[language].slide} ${index + 1} of ${slides.length}`
        );
      });
    }

    slides.forEach((slide, index) => {
      const button = makeButton(
        "community-story__indicator",
        `${translations[language].slide} ${index + 1} of ${slides.length}`
      );

      button.setAttribute(
        "aria-current",
        index === 0 ? "true" : "false"
      );

      button.addEventListener("click", () => {
        showSlide(index);
        refreshAutoplay();
      });

      indicators.appendChild(button);
    });

    const dialog = makeElement("dialog", "community-event-dialog");
    dialog.setAttribute("aria-label", translations[language].dialogLabel);

    const inner = makeElement("div", "community-event-dialog__inner");
    const gallery = makeElement("div", "community-event-dialog__gallery");
    const gallerySlides = makeElement("div", "community-story__slides");

    slides.forEach((slide, index) => {
      gallerySlides.appendChild(
        makeSlide(slide, index, index === 0, language)
      );
    });

    const controls = makeElement(
      "div",
      "community-event-dialog__gallery-controls"
    );

    const previous = makeButton(
      "",
      translations[language].previous,
      "‹"
    );

    const next = makeButton(
      "",
      translations[language].next,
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
    gallery.append(gallerySlides, controls);

    const content = makeElement("div", "community-event-dialog__content");

    const close = makeButton(
      "community-event-dialog__close",
      translations[language].close,
      "×"
    );

    close.addEventListener("click", () => dialog.close());

    const eyebrow = makeElement(
      "p",
      "community-event-dialog__eyebrow",
      translations[language].eyebrow
    );

    const title = makeElement(
      "h2",
      "community-event-dialog__title",
      translations[language].title
    );

    title.id = "community-leadership-dialog-title";
    dialog.setAttribute("aria-labelledby", title.id);

    const overviewLabel = makeElement(
      "h3",
      "community-event-dialog__section-eyebrow",
      translations[language].overviewLabel
    );

    const overview = makeElement(
      "p",
      "community-event-dialog__text",
      translations[language].overview
    );

    const details = makeElement("dl", "community-event-dialog__details");

    const detailKeys = [
      ["roleLabel", "role"],
      ["institutionLabel", "institution"],
      ["organizerLabel", "organizer"],
      ["recognitionLabel", "recognition"],
      ["periodLabel", "period"],
      ["locationLabel", "location"]
    ];

    const detailValues = [];

    detailKeys.forEach(([labelKey, valueKey]) => {
      const group = document.createElement("div");
      const label = makeElement("dt", "", translations[language][labelKey]);
      const value = makeElement("dd", "", translations[language][valueKey]);

      group.append(label, value);
      details.appendChild(group);

      detailValues.push({ label, value, labelKey, valueKey });
    });

    const highlightsLabel = makeElement(
      "h3",
      "community-event-dialog__section-eyebrow",
      translations[language].highlightsLabel
    );

    const highlights = makeElement(
      "ul",
      "community-event-dialog__highlights"
    );

    const highlightItems = [];

    translations[language].highlights.forEach((item) => {
      const listItem = makeElement("li", "", item);
      highlights.appendChild(listItem);
      highlightItems.push(listItem);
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
    document.body.appendChild(dialog);

    function updateGallery(index) {
      activeIndex = (index + slides.length) % slides.length;

      Array.from(gallerySlides.children).forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      counter.textContent = `${activeIndex + 1} / ${slides.length}`;
    }

    function showSlide(index) {
      activeIndex = (index + slides.length) % slides.length;

      Array.from(preview.children).forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });

      caption.textContent = slides[activeIndex].caption[language];
updateGallery(activeIndex);
updateIndicators();
    }

    previous.addEventListener("click", () => showSlide(activeIndex - 1));
    next.addEventListener("click", () => showSlide(activeIndex + 1));

    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        showSlide(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showSlide(activeIndex + 1);
      }
    });

    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", () => {
      dialogOpen = false;
      openButton.focus();
      refreshAutoplay();
    });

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

    function refreshAutoplay() {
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

    openButton.addEventListener("click", () => {
      stopAutoplay();
      dialogOpen = true;
      dialog.showModal();
      close.focus();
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

    document.addEventListener("visibilitychange", refreshAutoplay);
    reducedMotion.addEventListener("change", refreshAutoplay);

    function refreshLanguage() {
      const nextLanguage = getLanguage();

      if (nextLanguage === language) {
        return;
      }

      language = nextLanguage;
const words = translations[language];

caption.textContent = slides[activeIndex].caption[language];

      openButton.setAttribute("aria-label", words.open);
      openButton.querySelector("[data-leadership-open-label]").textContent =
        words.open;

      dialog.setAttribute("aria-label", words.dialogLabel);
      close.setAttribute("aria-label", words.close);
      previous.setAttribute("aria-label", words.previous);
      next.setAttribute("aria-label", words.next);

      eyebrow.textContent = words.eyebrow;
      title.textContent = words.title;
      overviewLabel.textContent = words.overviewLabel;
      overview.textContent = words.overview;
      highlightsLabel.textContent = words.highlightsLabel;

      detailValues.forEach(({ label, value, labelKey, valueKey }) => {
        label.textContent = words[labelKey];
        value.textContent = words[valueKey];
      });

      highlightItems.forEach((item, index) => {
        item.textContent = words.highlights[index];
      });

      Array.from(preview.children).forEach((slide, index) => {
        slide.querySelector("img").alt = slides[index].alt[language];
      });

      Array.from(gallerySlides.children).forEach((slide, index) => {
        slide.querySelector("img").alt = slides[index].alt[language];
      });

      updateIndicators();
    }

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

    root.communityLeadershipRefreshLanguage = refreshLanguage;

    refreshAutoplay();
  }

  function initialise() {
    document.querySelectorAll(ROOT_SELECTOR).forEach(initialiseStory);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialise, { once: true });
  } else {
    initialise();
  }
})();
