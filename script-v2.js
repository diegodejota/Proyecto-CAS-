const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
  const navItems = [...navLinks.querySelectorAll(".nav-item")];
  const closeMenu = () => {
    navLinks.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menú");
    navItems.forEach((item) => {
      item.classList.remove("is-submenu-open");
      item.querySelector(".submenu-toggle")?.setAttribute("aria-expanded", "false");
    });
  };

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  navItems.forEach((item) => {
    const toggle = item.querySelector(".submenu-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-submenu-open");
      navItems.forEach((otherItem) => {
        otherItem.classList.remove("is-submenu-open");
        otherItem.querySelector(".submenu-toggle")?.setAttribute("aria-expanded", "false");
      });
      item.classList.toggle("is-submenu-open", willOpen);
      toggle.setAttribute("aria-expanded", String(willOpen));
    });

    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 900) toggle.setAttribute("aria-expanded", "true");
    });
    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 900 && !item.classList.contains("is-submenu-open")) toggle.setAttribute("aria-expanded", "false");
    });
    item.addEventListener("focusin", () => {
      if (window.innerWidth > 900) toggle.setAttribute("aria-expanded", "true");
    });
    item.addEventListener("focusout", (event) => {
      if (window.innerWidth > 900 && !item.contains(event.relatedTarget) && !item.classList.contains("is-submenu-open")) toggle.setAttribute("aria-expanded", "false");
    });
  });

  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const heroArt = document.querySelector(".hero-art");
const heroImage = document.querySelector("#hero-image");
const heroCopy = document.querySelector(".hero-copy");
const heroEyebrow = document.querySelector("#hero-eyebrow");
const heroTitle = document.querySelector("#hero-title");
const heroLead = document.querySelector("#hero-lead");
const heroCta = document.querySelector("#hero-cta");
const heroSecondary = document.querySelector("#hero-secondary");
const heroCaption = document.querySelector("#hero-caption");
const heroCount = document.querySelector("#hero-count");
const heroSticker = document.querySelector("#hero-sticker");
const heroTimerPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

const heroSlides = [
  {
    image: "imagenes retocadas/lumi.webp",
    position: "68% center",
    alt: "Lumi, personaje de la comunidad CAS, da la bienvenida",
    eyebrow: "Centro de Acción Social · La Pintana",
    title: "Un espacio para caminar a tu propio ritmo.",
    emphasis: "Cada paso cuenta.",
    lead: "Acompañamos a personas autistas y sus familias con respeto, dignidad y comunidad.",
    caption: "Conoce a Lumi",
    cta: "Conócenos",
    href: "#nosotros",
    secondary: "Ver nuestros servicios",
    secondaryHref: "#servicios"
  },
  {
    image: "imagenes retocadas/agendas.webp",
    position: "center 48%",
    alt: "Agendas terapéuticas creadas por la comunidad CAS",
    eyebrow: "Recursos para la comunidad",
    title: "Herramientas para acompañar cada día.",
    emphasis: "Agendas CAS.",
    lead: "Conoce nuestras agendas terapéuticas, pensadas para apoyar las rutinas y procesos de cada familia.",
    caption: "Agendas terapéuticas",
    cta: "Consulta por WhatsApp",
    href: "https://wa.me/56927653017?text=Hola%2C%20me%20gustar%C3%ADa%20conocer%20las%20agendas%20terap%C3%A9uticas.",
    secondary: "Más recursos para familias",
    secondaryHref: "#comunidad"
  },
  {
    image: "imagenes retocadas/habilidades-sociales.webp",
    position: "center 45%",
    alt: "Taller de habilidades sociales para la comunidad CAS",
    eyebrow: "Espacios para encontrarnos",
    title: "Aprender también es hacerlo en compañía.",
    emphasis: "Talleres CAS.",
    lead: "Creamos espacios grupales para compartir, fortalecer habilidades y disfrutar juntos.",
    caption: "Talleres y encuentros",
    cta: "Ver actividades",
    href: "actividades.html",
    secondary: "Conoce nuestros servicios",
    secondaryHref: "#servicios"
  },
  {
    image: "imagenes retocadas/huerto.webp",
    position: "center 44%",
    alt: "Huerto comunitario Raíces Unidas del CAS",
    eyebrow: "Raíces Unidas",
    title: "Un espacio común para sembrar y crecer.",
    emphasis: "Nuestro huerto.",
    lead: "La comunidad CAS se reúne para cuidar un lugar de encuentro, aprendizaje y bienestar.",
    caption: "Huerto comunitario",
    cta: "Conoce la actividad",
    href: "actividades.html",
    secondary: "Conoce nuestra historia",
    secondaryHref: "#nosotros"
  },
  {
    image: "imagenes retocadas/voluntarios2.webp",
    position: "center 48%",
    alt: "Jornada de voluntariado junto a la comunidad CAS",
    eyebrow: "Comunidad que se moviliza",
    title: "Cada aporte ayuda a abrir nuevas posibilidades.",
    emphasis: "Gracias por estar.",
    lead: "Agradecemos a quienes se suman a las actividades y al crecimiento de nuestro centro.",
    caption: "Voluntariado en CAS",
    cta: "Ver actividades",
    href: "actividades.html",
    secondary: "Conoce el centro",
    secondaryHref: "#nosotros"
  },
  {
    image: "imagenes retocadas/apadrinamiento.webp",
    position: "center 46%",
    alt: "Campaña Apadrina una terapia del CAS",
    eyebrow: "Una comunidad que apoya",
    title: "Ayúdanos a acercar terapias a más familias.",
    emphasis: "Apadrina una terapia.",
    lead: "Con tu aporte, contribuyes al acceso a apoyos terapéuticos para niños y niñas de nuestra comunidad.",
    caption: "Apadrina una terapia",
    cta: "Quiero ayudar",
    href: "https://wa.me/56927653017?text=Hola%2C%20me%20gustar%C3%ADa%20conocer%20el%20apadrinamiento%20de%20terapias.",
    secondary: "Conoce más recursos",
    secondaryHref: "#comunidad"
  }
];

if (heroArt && heroImage && heroCopy && heroTitle && heroCta && heroSecondary) {
  const previousButton = document.querySelector("#hero-prev");
  const nextButton = document.querySelector("#hero-next");
  let activeSlide = 0;
  let timer;
  let paused = false;

  heroSlides.forEach(({ image }) => {
    const preload = new Image();
    preload.src = image;
  });

  const updateHero = (index) => {
    activeSlide = (index + heroSlides.length) % heroSlides.length;
    const slide = heroSlides[activeSlide];
    heroCopy.classList.add("is-transitioning");
    heroImage.classList.add("is-transitioning");

    window.setTimeout(() => {
      heroImage.src = slide.image;
      heroImage.alt = slide.alt;
      heroImage.style.objectPosition = slide.position;
      if (heroEyebrow) heroEyebrow.textContent = slide.eyebrow;
      heroTitle.innerHTML = `${slide.title} <em>${slide.emphasis}</em>`;
      heroLead.textContent = slide.lead;
      heroCaption.textContent = slide.caption;
      if (heroSticker) heroSticker.hidden = activeSlide !== 0;
      heroCta.href = slide.href;
      heroCta.innerHTML = `${slide.cta} <span aria-hidden="true">↗</span>`;
      heroSecondary.href = slide.secondaryHref;
      heroSecondary.innerHTML = `${slide.secondary} <span aria-hidden="true">↓</span>`;
      if (slide.href.startsWith("https://")) {
        heroCta.target = "_blank";
        heroCta.rel = "noreferrer";
      } else {
        heroCta.removeAttribute("target");
        heroCta.removeAttribute("rel");
      }
      heroCount.textContent = `${String(activeSlide + 1).padStart(2, "0")} / ${String(heroSlides.length).padStart(2, "0")}`;
      heroImage.classList.remove("is-transitioning");
      heroCopy.classList.remove("is-transitioning");
      heroArt.classList.remove("is-advancing");
      void heroArt.offsetWidth;
      if (!paused && !heroTimerPreference.matches) heroArt.classList.add("is-advancing");
    }, 220);

    startTimer();
  };

  const stopTimer = () => {
    window.clearInterval(timer);
    timer = undefined;
    heroArt.classList.remove("is-advancing");
  };

  function startTimer() {
    stopTimer();
    if (paused || heroTimerPreference.matches || document.hidden) return;
    heroArt.classList.add("is-advancing");
    timer = window.setInterval(() => updateHero(activeSlide + 1), 8000);
  }

  previousButton?.addEventListener("click", () => updateHero(activeSlide - 1));
  nextButton?.addEventListener("click", () => updateHero(activeSlide + 1));
  heroArt.addEventListener("mouseenter", () => { paused = true; stopTimer(); });
  heroArt.addEventListener("mouseleave", () => { paused = false; startTimer(); });
  heroArt.addEventListener("focusin", () => { paused = true; stopTimer(); });
  heroArt.addEventListener("focusout", (event) => {
    if (!heroArt.contains(event.relatedTarget)) { paused = false; startTimer(); }
  });
  document.addEventListener("visibilitychange", startTimer);
  heroTimerPreference.addEventListener("change", startTimer);
  startTimer();
}

const teamViewport = document.querySelector("#team-viewport");
const teamTrack = document.querySelector("#team-track");
const teamGroup = document.querySelector("#team-group");
const teamToggle = document.querySelector("#team-toggle");
const teamPrevious = document.querySelector("#team-prev");
const teamNext = document.querySelector("#team-next");
const teamMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

if (teamViewport && teamTrack && teamGroup) {
  let loopLength = 0;
  let offset = 0;
  let lastFrame = 0;
  let dragging = false;
  let activePointer = null;
  let dragOriginX = 0;
  let dragOriginOffset = 0;
  let paused = teamMotionPreference.matches;

  const trackGap = () => Number.parseFloat(window.getComputedStyle(teamTrack).gap) || 0;
  const addTeamCopy = (groupWidth) => {
    const copy = teamGroup.cloneNode(true);
    copy.removeAttribute("id");
    copy.classList.add("team-group-copy");
    copy.setAttribute("aria-hidden", "true");
    copy.style.width = `${groupWidth}px`;
    copy.style.flex = "0 0 auto";
    teamTrack.append(copy);
  };
  const measureLoop = () => {
    teamTrack.querySelectorAll(".team-group-copy").forEach((copy) => copy.remove());
    const cards = [...teamGroup.querySelectorAll(":scope > .team-card")];
    const cardGap = Number.parseFloat(window.getComputedStyle(teamGroup).gap) || 0;
    const groupWidth = cards.reduce((width, card) => width + card.getBoundingClientRect().width, 0)
      + Math.max(0, cards.length - 1) * cardGap;
    teamGroup.style.width = `${groupWidth}px`;
    teamGroup.style.flex = "0 0 auto";
    loopLength = groupWidth + trackGap();
    const requiredCopies = Math.max(1, Math.ceil(teamViewport.clientWidth / Math.max(loopLength, 1)));
    for (let copy = 0; copy < requiredCopies; copy += 1) addTeamCopy(groupWidth);
    offset = loopLength ? ((offset % loopLength) + loopLength) % loopLength : 0;
    paintTrack();
  };
  const paintTrack = () => {
    teamTrack.style.transform = `translate3d(${-offset}px, 0, 0)`;
  };
  const updateToggle = () => {
    if (!teamToggle) return;
    teamToggle.textContent = paused ? "Reanudar" : "Pausar";
    teamToggle.setAttribute("aria-pressed", String(paused));
    teamToggle.setAttribute("aria-label", paused ? "Reanudar movimiento del carrusel" : "Pausar movimiento del carrusel");
  };
  const frame = (time) => {
    if (!lastFrame) lastFrame = time;
    const delta = Math.min(time - lastFrame, 60);
    lastFrame = time;
    if (!paused && !dragging && loopLength) offset = (offset + delta * 0.035) % loopLength;
    paintTrack();
    window.requestAnimationFrame(frame);
  };
  const moveOneCard = (direction) => {
    const card = teamGroup.querySelector(".team-card");
    const cardGap = Number.parseFloat(window.getComputedStyle(teamGroup).gap) || 0;
    const step = card ? card.getBoundingClientRect().width + cardGap : 240;
    offset = ((offset + direction * step) % loopLength + loopLength) % loopLength;
    paintTrack();
  };

  measureLoop();
  updateToggle();
  window.requestAnimationFrame(frame);
  window.addEventListener("resize", measureLoop);
  teamPrevious?.addEventListener("click", () => moveOneCard(-1));
  teamNext?.addEventListener("click", () => moveOneCard(1));
  teamToggle?.addEventListener("click", () => {
    paused = !paused;
    lastFrame = 0;
    updateToggle();
  });
  teamViewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      moveOneCard(event.key === "ArrowRight" ? 1 : -1);
    }
  });
  teamViewport.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    dragging = true;
    activePointer = event.pointerId;
    dragOriginX = event.clientX;
    dragOriginOffset = offset;
    teamViewport.classList.add("is-dragging");
    teamViewport.setPointerCapture(event.pointerId);
  });
  teamViewport.addEventListener("pointermove", (event) => {
    if (!dragging || event.pointerId !== activePointer) return;
    const distance = event.clientX - dragOriginX;
    if (Math.abs(distance) > 3) event.preventDefault();
    offset = ((dragOriginOffset - distance) % loopLength + loopLength) % loopLength;
    paintTrack();
  });
  const finishDrag = (event) => {
    if (!dragging || event.pointerId !== activePointer) return;
    dragging = false;
    activePointer = null;
    teamViewport.classList.remove("is-dragging");
    lastFrame = 0;
    if (teamViewport.hasPointerCapture(event.pointerId)) teamViewport.releasePointerCapture(event.pointerId);
  };
  teamViewport.addEventListener("pointerup", finishDrag);
  teamViewport.addEventListener("pointercancel", finishDrag);
  teamMotionPreference.addEventListener("change", (event) => {
    if (event.matches) paused = true;
    updateToggle();
    lastFrame = 0;
  });
}
