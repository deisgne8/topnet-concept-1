const statsSection = document.querySelector("[data-stats-section]");
const aboutSection = document.querySelector("#about");
const aboutStage = document.querySelector("[data-about-stage]");
const aboutSlider = document.querySelector("[data-about-slider]");
const aboutSliderTrack = document.querySelector("[data-about-slider-track]");
const proofGrid = document.querySelector(".proof-grid");
const whyScrollPrev = document.querySelector(".why-scroll-prev");
const whyScrollNext = document.querySelector(".why-scroll-next");
const whySection = document.querySelector(".why-section");
const contactSection = document.querySelector(".contact-section");
const siteFooter = document.querySelector(".site-footer");
const heroBanner = document.querySelector(".hero-banner");
const integrationOrbit = document.querySelector("[data-integration-orbit]");
const servicesMenuTrigger = document.querySelector(".banner-nav-services");
const servicesMegaMenu = document.querySelector(".services-mega-menu");

function renderIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

if (servicesMenuTrigger && servicesMegaMenu) {
  const serviceContent = {
    connectivity: ["Connectivity Services", "Internet Connectivity", "Data Connectivity", "SD-WAN Connectivity", "VPN Connectivity"],
    clouding: ["Clouding Services", "Rayadah Cloud", "Cloud Migration", "Backup & Recovery", "Cloud Operations"],
    hosting: ["Hosting Services", "Dedicated Hosting", "Managed Hosting", "Application Hosting", "Disaster Recovery"],
    colocation: ["Co-Location Services", "Rack Space", "Private Suites", "Remote Hands", "Cross Connects"],
    cybersecurity: ["Cybersecurity Services", "Security Operations", "Threat Monitoring", "Incident Response", "Vulnerability Management"],
    security: ["Security Services", "Network Security", "Endpoint Protection", "Identity Security", "Security Assessment"],
    professional: ["Professional Services", "Infrastructure Advisory", "Solution Architecture", "Implementation", "Technology Assessment"],
    managed: ["Managed Services", "Managed Network", "Managed Cloud", "Managed Security", "Service Assurance"]
  };
  const categoryButtons = servicesMegaMenu.querySelectorAll("[data-service-category]");
  const detailTitle = servicesMegaMenu.querySelector("[data-service-title]");
  const detailLinks = servicesMegaMenu.querySelector("[data-service-links]");

  const setServicesMenu = (open) => {
    servicesMegaMenu.classList.toggle("is-open", open);
    servicesMegaMenu.setAttribute("aria-hidden", String(!open));
    servicesMenuTrigger.setAttribute("aria-expanded", String(open));
  };

  const selectServiceCategory = (button) => {
    categoryButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-selected", String(active));
    });
    const [title, ...links] = serviceContent[button.dataset.serviceCategory];
    detailTitle.textContent = title;
    detailLinks.innerHTML = links.map((label) => `<a href="#services">${label}<i data-lucide="arrow-up-right"></i></a>`).join("");
    renderIcons();
  };

  servicesMenuTrigger.addEventListener("click", () => setServicesMenu(!servicesMegaMenu.classList.contains("is-open")));
  servicesMenuTrigger.addEventListener("mouseenter", () => setServicesMenu(true));
  servicesMegaMenu.addEventListener("mouseleave", () => setServicesMenu(false));
  categoryButtons.forEach((button) => {
    button.addEventListener("mouseenter", () => selectServiceCategory(button));
    button.addEventListener("focus", () => selectServiceCategory(button));
    button.addEventListener("click", () => selectServiceCategory(button));
  });
  document.addEventListener("click", (event) => {
    if (!servicesMegaMenu.contains(event.target) && !servicesMenuTrigger.contains(event.target)) setServicesMenu(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setServicesMenu(false);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

if (heroBanner && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const heroNav = heroBanner.querySelector(".banner-nav");
  const heroCopyItems = heroBanner.querySelectorAll(
    ".banner-copy > .eyebrow, .banner-copy h1 span, .banner-description, .banner-play, .hero-actions"
  );
  const heroVisual = heroBanner.querySelector(".compute-visual");
  const heroLayers = Array.from(heroBanner.querySelectorAll(".compute-core span"));
  const heroTopLayer = heroBanner.querySelector(".compute-top");
  const heroGlow = heroBanner.querySelector(".compute-glow");
  const ecosystem = heroBanner.querySelector(".banner-ecosystem-stage");
  const ecosystemComplete = ecosystem.querySelector(".ecosystem-complete");
  const ecosystemBase = ecosystem.querySelector(".ecosystem-base");
  const ecosystemCenter = ecosystem.querySelector(".ecosystem-center");
  const ecosystemNodes = Array.from(ecosystem.querySelectorAll(".ecosystem-node"));
  const ecosystemConnectors = Array.from(ecosystem.querySelectorAll(".ecosystem-connector"));
  const ecosystemLines = Array.from(ecosystem.querySelectorAll(".ecosystem-connections path"));
  const ecosystemPulses = Array.from(ecosystem.querySelectorAll(".ecosystem-pulses circle"));
  const ecosystemScanRing = ecosystem.querySelector(".ecosystem-scan-ring");
  const premiumEase = "power4.out";

  const alignEcosystemToStack = () => {
    ecosystem.style.left = `${heroVisual.offsetLeft + (heroVisual.offsetWidth * 0.10)}px`;
    ecosystem.style.right = "auto";
    ecosystem.style.width = `${heroVisual.offsetWidth}px`;
    const ecosystemVisualCenterOffset = ecosystem.offsetHeight * -0.05;
    ecosystem.style.top = `${heroVisual.offsetTop + (heroVisual.offsetHeight * 0.43) + ecosystemVisualCenterOffset}px`;
    ecosystem.style.bottom = "auto";
    ecosystem.style.translate = "none";
  };

  alignEcosystemToStack();
  window.addEventListener("resize", alignEcosystemToStack, { passive: true });

  gsap.set(heroNav, { opacity: 0, y: -18 });
  gsap.set(heroCopyItems, { opacity: 0, y: 30 });
  gsap.set(heroVisual, { x: 42, scale: 0.96 });

  const introTimeline = gsap.timeline({ defaults: { ease: premiumEase }, delay: 0.12 })
    .to(heroNav, { opacity: 1, y: 0, duration: 0.7 })
    .to(heroCopyItems, { opacity: 1, y: 0, duration: 0.72, stagger: 0.09 }, "-=0.38")
    .to(heroVisual, { x: 0, scale: 1, duration: 1 }, "-=0.72");

  const layerDepths = heroLayers.map((_, index) => index * 28);
  gsap.set(heroLayers, { transformOrigin: "50% 50%", willChange: "transform,opacity" });
  gsap.set(heroTopLayer, { xPercent: -50, yPercent: -50, z: 286, opacity: 1 });
  gsap.set(ecosystem, {
    opacity: 0,
    yPercent: -44,
    scale: 0.92,
    rotateX: 0,
    rotateY: 0,
    filter: "saturate(.58) brightness(.82) blur(6px)"
  });
  gsap.set(ecosystemComplete, {
    opacity: 0,
    scale: 0.94,
    y: 0,
    display: "none"
  });
  gsap.set(ecosystemBase, { opacity: 0, scale: 0.96, y: -16 });
  gsap.set([ecosystemCenter, ...ecosystemNodes], { opacity: 0, scale: 0.82, y: 18 });
  gsap.set(ecosystemConnectors, { opacity: 0, scale: 0.72 });
  gsap.set(ecosystemLines, { strokeDasharray: 1, strokeDashoffset: 1, opacity: 0 });
  gsap.set(ecosystemPulses, { opacity: 0, attr: { cx: 600, cy: 380 } });
  gsap.set(ecosystemScanRing, { opacity: 0, scale: 0.45 });

  const compressionOrder = [heroTopLayer, ...[...heroLayers].reverse()];
  const pulseDestinations = [
    { cx: 325, cy: 230 }, { cx: 865, cy: 220 }, { cx: 980, cy: 405 },
    { cx: 840, cy: 610 }, { cx: 585, cy: 660 }, { cx: 275, cy: 555 }
  ];
  const infrastructureTimeline = gsap.timeline({
    repeat: -1,
    repeatDelay: 2,
    paused: true,
    defaults: { ease: premiumEase }
  });

  infrastructureTimeline
    .call(() => ecosystem.classList.remove("is-orbit-active"))
    .set(heroVisual, { visibility: "visible", y: 0 })
    .set(ecosystem, {
      opacity: 1,
      yPercent: -50,
      scale: 1,
      filter: "saturate(.88) brightness(1) blur(0px)"
    })
    .set(ecosystemComplete, {
      opacity: 0,
      scale: 0.94,
      y: 0,
      display: "none"
    })
    .set(ecosystemBase, { opacity: 0, scale: 0.96, y: -16 })
    .set([ecosystemCenter, ...ecosystemNodes], { opacity: 0, scale: 0.82, y: 18 })
    .set(ecosystemConnectors, { opacity: 0, scale: 0.72 })
    .set(ecosystemLines, { strokeDashoffset: 1, opacity: 0 })
    .set(ecosystemPulses, { opacity: 0, attr: { cx: 600, cy: 380 } })
    .set(ecosystemScanRing, { opacity: 0, scale: 0.45 })
    .set(heroLayers, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      z: (index) => layerDepths[index]
    })
    .set(heroTopLayer, { opacity: 1, xPercent: -50, yPercent: -50, z: 286 })
    .to(compressionOrder, {
      opacity: 0,
      y: 24,
      scale: 0.985,
      filter: "blur(3px)",
      duration: 0.17,
      stagger: 0.17,
      ease: "sine.inOut"
    }, 0.15)
    .to({}, { duration: 0.6 }, ">")
    .set(heroVisual, { visibility: "hidden" })
    .to({}, { duration: 0.3 })
    .to(ecosystemCenter, {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px) brightness(1.04)",
      duration: 0.7
    }, "-=0.12")
    .to(ecosystemCenter, {
      filter: "brightness(1.08) drop-shadow(0 0 26px rgba(200,227,187,.22))",
      duration: 0.36,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut"
    }, "-=0.32")
    .to(ecosystemBase, {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px) brightness(1.04)",
      duration: 0.48,
      ease: "power3.out"
    }, "-=0.08")
    .to(ecosystemNodes, {
      opacity: 1,
      scale: 1,
      y: 0,
      filter: "blur(0px) brightness(1.04)",
      duration: 0.38,
      stagger: 0.14,
      ease: "power3.out"
    }, "-=0.04")
    .call(() => ecosystem.classList.add("is-orbit-active"))
    .add("ecosystemLinks", "-=0.06")
    .to(ecosystemConnectors, {
      opacity: 0.96,
      scale: 1,
      duration: 0.5,
      stagger: 0.08,
      ease: "power2.out"
    }, "ecosystemLinks")
    .to(ecosystemLines, {
      strokeDashoffset: 0,
      opacity: 0.9,
      duration: 0.72,
      stagger: 0.08,
      ease: "power2.out"
    }, "ecosystemLinks")
    .to(ecosystemLines, {
      stroke: "rgba(200, 227, 187, 0.58)",
      duration: 0.5,
      stagger: 0.06,
      yoyo: true,
      repeat: 1,
      ease: "sine.inOut"
    }, "ecosystemLinks+=0.14")
    .to({}, { duration: 1.4 });

  pulseDestinations.forEach((destination, index) => {
    const pulseStart = 0.22 + (index * 0.18);
    const pulse = ecosystemPulses[index];
    infrastructureTimeline
      .set(pulse, { attr: { cx: 600, cy: 380 }, opacity: 0 }, "ecosystemLinks+=" + pulseStart)
      .to(pulse, {
        opacity: 1,
        duration: 0.08,
        ease: "power1.out"
      }, "ecosystemLinks+=" + pulseStart)
      .to(pulse, {
        attr: destination,
        duration: 0.6,
        ease: "power1.inOut"
      }, "ecosystemLinks+=" + pulseStart)
      .to(pulse, {
        opacity: 0,
        duration: 0.16,
        ease: "power1.out"
      }, "ecosystemLinks+=" + (pulseStart + 0.52));
  });

  infrastructureTimeline
    .to(ecosystem, {
      yPercent: -51.2,
      duration: 0.9,
      ease: "sine.inOut",
      yoyo: true,
      repeat: 1
    })
    .to({}, { duration: 2 });

  let heroSequenceReady = false;
  let heroIsInView = true;
  introTimeline.eventCallback("onComplete", () => {
    alignEcosystemToStack();
    heroSequenceReady = true;
    if (heroIsInView) infrastructureTimeline.play(0);
  });

  const heroVisibilityObserver = new IntersectionObserver(([entry]) => {
    heroIsInView = entry.isIntersecting;
    if (entry.isIntersecting && heroSequenceReady) infrastructureTimeline.resume();
    else infrastructureTimeline.pause();
  }, { threshold: 0.08 });
  heroVisibilityObserver.observe(heroBanner);

  const visualRotateX = gsap.quickTo(heroVisual, "rotationX", { duration: 0.8, ease: premiumEase });
  const visualRotateY = gsap.quickTo(heroVisual, "rotationY", { duration: 0.8, ease: premiumEase });
  const ecosystemRotateX = gsap.quickTo(ecosystem, "rotationX", { duration: 0.8, ease: premiumEase });
  const ecosystemRotateY = gsap.quickTo(ecosystem, "rotationY", { duration: 0.8, ease: premiumEase });

  heroBanner.addEventListener("pointermove", (event) => {
    const bounds = heroBanner.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    visualRotateX(60 - y * 3);
    visualRotateY(x * 5);
    ecosystemRotateX(-y * 2.4);
    ecosystemRotateY(x * 4);
  });

  heroBanner.addEventListener("pointerleave", () => {
    visualRotateX(60);
    visualRotateY(0);
    ecosystemRotateX(0);
    ecosystemRotateY(0);
  });
}

if (integrationOrbit && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const outerRing = integrationOrbit.querySelector('[data-orbit-ring="outer"]');
  const middleRing = integrationOrbit.querySelector('[data-orbit-ring="middle"]');
  const innerRing = integrationOrbit.querySelector('[data-orbit-ring="inner"]');

  gsap.to([outerRing, middleRing, innerRing], { rotation: 360, duration: 52, repeat: -1, ease: "none" });
}

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });
});

function animateStat(stat) {
  if (stat.dataset.counted === "true") return;
  stat.dataset.counted = "true";

  const number = stat.querySelector(".stat-number");
  const target = Number(stat.dataset.target || 0);
  const decimals = Number(stat.dataset.decimals || 0);
  const duration = 1500;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = target * eased;
    number.textContent = decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      number.textContent = decimals ? target.toFixed(decimals) : target.toLocaleString();
    }
  }

  requestAnimationFrame(tick);
}

if (statsSection) {
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          statsSection.classList.add("stats-loaded");
          statsSection.querySelectorAll(".stat-node").forEach((stat, index) => {
            window.setTimeout(() => animateStat(stat), index * 140);
          });
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.24 }
  );

  statObserver.observe(statsSection);

  statsSection.addEventListener("mousemove", (event) => {
    const rect = statsSection.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    statsSection.style.setProperty("--mx", `${x}%`);
    statsSection.style.setProperty("--my", `${y}%`);
  });
}

if (proofGrid && whyScrollPrev && whyScrollNext) {
  const scrollProofGrid = (direction) => {
    const firstCard = proofGrid.querySelector(".proof-card");
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 320;
    const gap = 34;
    proofGrid.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: "smooth"
    });
  };

  whyScrollPrev.addEventListener("click", () => scrollProofGrid(-1));
  whyScrollNext.addEventListener("click", () => scrollProofGrid(1));
}

if (whySection && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const whyHeadingCopy = whySection.querySelector(".why-heading-copy");
  const whyHeadingActions = whySection.querySelector(".why-heading-actions");
  const whyCards = whySection.querySelectorAll(".proof-card");

  gsap.set([whyHeadingCopy, whyHeadingActions], { opacity: 0, y: 24 });
  gsap.set(whyCards, { opacity: 0, y: 42, scale: 0.97 });

  const whyLoadObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(whyHeadingCopy, { opacity: 1, y: 0, duration: 0.7 })
        .to(whyHeadingActions, { opacity: 1, y: 0, duration: 0.55 }, "-=0.4")
        .to(whyCards, { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.1 }, "-=0.25");

      whyLoadObserver.disconnect();
    },
    { threshold: 0.18 }
  );

  whyLoadObserver.observe(whySection);
}

if (contactSection && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const contactCopy = contactSection.querySelector(".contact-copy");
  const contactFields = contactSection.querySelectorAll(".contact-form > label");
  const contactButton = contactSection.querySelector(".contact-form > button");
  const contactNote = contactSection.querySelector(".contact-form > p");

  gsap.set(contactCopy, { opacity: 0, x: -28 });
  gsap.set(contactFields, { opacity: 0, y: 28 });
  gsap.set([contactButton, contactNote], { opacity: 0, y: 20 });

  const contactLoadObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(contactCopy, { opacity: 1, x: 0, duration: 0.75 })
        .to(contactFields, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12 }, "-=0.42")
        .to(contactButton, { opacity: 1, y: 0, duration: 0.55 }, "-=0.28")
        .to(contactNote, { opacity: 1, y: 0, duration: 0.45 }, "-=0.3");

      contactLoadObserver.disconnect();
    },
    { threshold: 0.2 }
  );

  contactLoadObserver.observe(contactSection);
}

if (siteFooter && window.gsap && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const footerBrand = siteFooter.querySelector(".footer-brand");
  const footerColumns = siteFooter.querySelectorAll(".footer-grid > div:not(.footer-brand):not(.footer-connect)");
  const footerConnect = siteFooter.querySelector(".footer-connect");
  const footerBottom = siteFooter.querySelector(".footer-bottom");

  gsap.set(footerBrand, { opacity: 0, x: -24 });
  gsap.set(footerColumns, { opacity: 0, y: 26 });
  gsap.set(footerConnect, { opacity: 0, x: 24 });
  gsap.set(footerBottom, { opacity: 0, y: 18 });

  const footerLoadObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;

      gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(footerBrand, { opacity: 1, x: 0, duration: 0.7 })
        .to(footerColumns, { opacity: 1, y: 0, duration: 0.58, stagger: 0.12 }, "-=0.4")
        .to(footerConnect, { opacity: 1, x: 0, duration: 0.65 }, "-=0.42")
        .to(footerBottom, { opacity: 1, y: 0, duration: 0.5 }, "-=0.25");

      footerLoadObserver.disconnect();
    },
    { threshold: 0.16 }
  );

  footerLoadObserver.observe(siteFooter);
}

if (aboutSection && aboutStage && aboutSlider && aboutSliderTrack) {
  const slides = [...aboutSliderTrack.querySelectorAll(".about-slide")];
  const positions = [
    { x: 42, y: -230, rotation: -7, opacity: 0.38, scale: 0.68, zIndex: 1 },
    { x: -42, y: 0, rotation: 0, opacity: 1, scale: 1, zIndex: 3 },
    { x: 42, y: 230, rotation: 7, opacity: 0.38, scale: 0.68, zIndex: 1 }
  ];

  const updateAboutSlider = () => {
    if (!window.gsap) return;
    const rect = aboutSection.getBoundingClientRect();
    const range = Math.max(aboutSection.offsetHeight - innerHeight, 1);
    const active = window.innerWidth < 1024
      ? 1
      : Math.round(Math.min(Math.max(-rect.top / range, 0), 1) * 2);
    const cardHeight = slides[0]?.offsetHeight || 310;
    const sideCardHeight = cardHeight * 0.68;
    const maxGap = (aboutSliderTrack.clientHeight - sideCardHeight) / 2 - 24;
    const gap = Math.max(185, Math.min(window.innerWidth < 1024 ? 205 : 245, maxGap));

    slides.forEach((slide, index) => {
      const slotIndex = (index - active + 1 + slides.length) % slides.length;
      const slot = { ...positions[slotIndex], y: Math.sign(positions[slotIndex].y) * gap };
      gsap.to(slide, {
        xPercent: -50,
        yPercent: -50,
        ...slot,
        duration: 0.8,
        ease: "power3.out",
        overwrite: true
      });
    });
  };

  updateAboutSlider();
  window.addEventListener("scroll", updateAboutSlider, { passive: true });
  window.addEventListener("resize", updateAboutSlider);
}

renderIcons();

const saudiCloudMotion = document.querySelector(".saudi-cloud-motion");
if (saudiCloudMotion) {
  const cloudCore = saudiCloudMotion.querySelector(".saudi-cloud-core");
  const cloudNodes = [...saudiCloudMotion.querySelectorAll(".saudi-cloud-node")];
  const energyLink = saudiCloudMotion.querySelector(".saudi-cloud-energy-link");
  const tooltip = saudiCloudMotion.querySelector(".saudi-cloud-tooltip");
  const tooltipTitle = tooltip?.querySelector("strong");
  const tooltipCopy = tooltip?.querySelector("p");

  const positionEnergyLink = (node) => {
    const rootRect = saudiCloudMotion.getBoundingClientRect();
    const coreRect = cloudCore.getBoundingClientRect();
    const nodeRect = node.getBoundingClientRect();
    const x1 = coreRect.left + coreRect.width / 2 - rootRect.left;
    const y1 = coreRect.top + coreRect.height / 2 - rootRect.top;
    const x2 = nodeRect.left + nodeRect.width / 2 - rootRect.left;
    const y2 = nodeRect.top + nodeRect.height / 2 - rootRect.top;
    energyLink.style.left = `${x1}px`;
    energyLink.style.top = `${y1}px`;
    energyLink.style.setProperty("--pulse-length", `${Math.hypot(x2 - x1, y2 - y1)}px`);
    energyLink.style.setProperty("--pulse-angle", `${Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI}deg`);
  };

  const activateService = (node) => {
    cloudNodes.forEach((item) => item.classList.toggle("is-active", item === node));
    saudiCloudMotion.classList.add("has-active-node");
    tooltipTitle.textContent = node.dataset.service;
    tooltipCopy.textContent = node.dataset.description;
    positionEnergyLink(node);
    energyLink.style.animation = "none";
    void energyLink.offsetWidth;
    energyLink.style.animation = "saudiEnergyPulse .72s ease-out";
  };

  const clearService = () => {
    cloudNodes.forEach((node) => node.classList.remove("is-active"));
    saudiCloudMotion.classList.remove("has-active-node");
  };

  cloudNodes.forEach((node) => {
    node.setAttribute("aria-label", node.dataset.service);
    node.addEventListener("mouseenter", () => activateService(node));
    node.addEventListener("focus", () => activateService(node));
    node.addEventListener("blur", clearService);
  });
  saudiCloudMotion.addEventListener("mouseleave", clearService);

  const cloudObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    saudiCloudMotion.classList.add("is-entered");
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cloudNodes.forEach((node, index) => {
        window.setTimeout(() => {
          positionEnergyLink(node);
          energyLink.animate(
            [{ opacity: 0, clipPath: "inset(0 100% 0 0)" }, { opacity: 1, offset: .35 }, { opacity: 0, clipPath: "inset(0 0 0 0)" }],
            { duration: 480, easing: "ease-out" }
          );
        }, 900 + index * 120);
      });
    }
    cloudObserver.disconnect();
  }, { threshold: .35 });

  cloudObserver.observe(saudiCloudMotion);
  window.addEventListener("resize", () => {
    const activeNode = saudiCloudMotion.querySelector(".saudi-cloud-node.is-active");
    if (activeNode) positionEnergyLink(activeNode);
  });
}

const languageMenu = document.querySelector(".banner-language-menu");
if (languageMenu) {
  const trigger = languageMenu.querySelector(".banner-language");
  const options = languageMenu.querySelectorAll("[data-language]");
  const setLanguageMenu = (open) => { languageMenu.classList.toggle("is-open", open); trigger.setAttribute("aria-expanded", String(open)); };
  trigger.addEventListener("click", () => setLanguageMenu(!languageMenu.classList.contains("is-open")));
  options.forEach((option) => option.addEventListener("click", () => {
    options.forEach((item) => item.setAttribute("aria-selected", String(item === option)));
    trigger.firstChild.textContent = `${option.dataset.language} `;
    setLanguageMenu(false);
  }));
  document.addEventListener("click", (event) => { if (!languageMenu.contains(event.target)) setLanguageMenu(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") setLanguageMenu(false); });
}
