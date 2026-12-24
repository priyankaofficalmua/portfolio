(() => {
  "use strict";

  // 1. Mobile navigation drawer
  const navToggle = document.querySelector("[data-nav-toggle]");
  const siteNav = document.querySelector("[data-site-nav]");

  if (navToggle && siteNav) {
    const closeNav = () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // 2. Portfolio category filtering
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  const galleryItems = Array.from(document.querySelectorAll("[data-category]"));

  if (filterButtons.length && galleryItems.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });

        galleryItems.forEach((item) => {
          const category = item.getAttribute("data-category");
          const shouldShow = selected === "all" || category === selected;
          item.hidden = !shouldShow;
        });
      });
    });
  }

  // 3. Accessible keyboard-navigable Lightbox
  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = document.querySelector("[data-lightbox-img]");
  const lightboxCaption = document.querySelector("[data-lightbox-caption]");
  const btnClose = document.querySelector("[data-lightbox-close]");
  const btnPrev = document.querySelector("[data-lightbox-prev]");
  const btnNext = document.querySelector("[data-lightbox-next]");
  const triggers = Array.from(document.querySelectorAll("[data-lightbox-trigger]"));

  if (lightbox && lightboxImg && lightboxCaption && triggers.length) {
    let activeList = [];
    let currentIndex = 0;
    let lastFocused = null;

    const getVisibleTriggersInGroup = (groupName) =>
      triggers.filter((el) => {
        if (el.getAttribute("data-lightbox-group") !== groupName) return false;
        const parentItem = el.closest("[data-category]");
        return !parentItem || !parentItem.hidden;
      });

    const renderSlide = (index) => {
      if (!activeList.length) return;
      currentIndex = (index + activeList.length) % activeList.length;
      const trigger = activeList[currentIndex];
      const fullSrc = trigger.getAttribute("data-full-src");
      const alt = trigger.getAttribute("data-alt") || "";
      const caption = trigger.getAttribute("data-caption") || alt;

      lightboxImg.src = fullSrc;
      lightboxImg.alt = alt;
      lightboxCaption.textContent = caption;
    };

    const openLightbox = (trigger) => {
      const groupName = trigger.getAttribute("data-lightbox-group") || "default";
      activeList = getVisibleTriggersInGroup(groupName);
      const idx = activeList.indexOf(trigger);
      lastFocused = document.activeElement;
      renderSlide(idx >= 0 ? idx : 0);
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (btnClose) btnClose.focus();
    };

    const closeLightbox = () => {
      lightbox.hidden = true;
      lightboxImg.src = "";
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => openLightbox(trigger));
    });

    if (btnClose) btnClose.addEventListener("click", closeLightbox);
    if (btnPrev) btnPrev.addEventListener("click", () => renderSlide(currentIndex - 1));
    if (btnNext) btnNext.addEventListener("click", () => renderSlide(currentIndex + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") renderSlide(currentIndex - 1);
      if (event.key === "ArrowRight") renderSlide(currentIndex + 1);
    });
  }

  // 4. Subtle scroll reveal
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 5. Contact form -> pre-filled WhatsApp enquiry
  const enquiryForm = document.querySelector("[data-enquiry-form]");
  const formStatus = document.querySelector("[data-form-status]");

  if (enquiryForm && formStatus) {
    enquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = enquiryForm.querySelector("[name='name']")?.value?.trim() || "";
      const contact = enquiryForm.querySelector("[name='contact']")?.value?.trim() || "";
      const service = enquiryForm.querySelector("[name='service']")?.value?.trim() || "Beauty Service";
      const date = enquiryForm.querySelector("[name='event_date']")?.value?.trim() || "Not specified";
      const notes = enquiryForm.querySelector("[name='message']")?.value?.trim() || "None";

      const lines = [
        "Hi Priyanka, I would like to enquire about a booking.",
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Service: ${service}`,
        `Date & Location: ${date}`,
        `Notes: ${notes}`,
      ];

      const waUrl = `https://wa.me/918235425501?text=${encodeURIComponent(lines.join("\n"))}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      formStatus.textContent = "";
      const msg = document.createTextNode("Opening WhatsApp with your enquiry details. ");
      const link = document.createElement("a");
      link.href = waUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Click here if WhatsApp did not open.";
      formStatus.append(msg, link);
    });
  }
})();
