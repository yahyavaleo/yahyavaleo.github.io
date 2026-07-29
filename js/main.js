document.addEventListener("DOMContentLoaded", () => {
  const accordions = document.querySelectorAll(".article-accordion");
  const hamburgerMenu = document.querySelector(".hamburger-menu");
  const mobileMenu = document.querySelector(".mobile-menu");
  const mobileLinks = document.querySelectorAll(".mobile-menu a");

  const setTabIndex = (accordion, value) => {
    const focusableElements = accordion.querySelectorAll(
      "a, button, input, textarea, select"
    );
    focusableElements.forEach((el) => {
      el.tabIndex = value;
    });
  };

  const openAccordion = (accordion) => {
    const content = accordion.querySelector(".article-content");
    accordion.classList.add("expanded");
    accordion.style.maxHeight = content.scrollHeight + 90 + "px";
    setTabIndex(accordion, 0);
  };

  const closeAccordion = (accordion) => {
    accordion.classList.remove("expanded");
    accordion.style.maxHeight = null;
    setTabIndex(accordion, -1);
  };

  accordions.forEach((accordion) => {
    const header = accordion.querySelector(".article-header");
    const isExpanded = accordion.classList.contains("expanded");

    if (!isExpanded) {
      setTabIndex(accordion, -1);
    }

    header.onclick = () => {
      if (accordion.style.maxHeight) {
        closeAccordion(accordion);
      } else {
        openAccordion(accordion);
      }
    };
  });

  const currentYear = new Date().getFullYear();
  document.querySelector(".copyright-year").textContent = currentYear;

  hamburgerMenu.addEventListener("click", () => {
    hamburgerMenu.classList.toggle("active");
    mobileMenu.classList.toggle("show");
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      hamburgerMenu.classList.remove("active");
      mobileMenu.classList.remove("show");
    });
  });

  const carouselStage = document.querySelector(".carousel-stage");

  if (carouselStage) {
    const cards = Array.from(
      carouselStage.querySelectorAll(".project-card")
    );
    const count = cards.length;
    const dashes = document.querySelectorAll(".carousel-dash");

    let activeIndex = 0;

    const render = () => {
      cards.forEach((card, i) => {
        const diff = (i - activeIndex + count) % count;
        card.classList.remove("is-active", "is-prev", "is-next", "is-hidden");
        if (diff === 0) {
          card.classList.add("is-active");
        } else if (diff === 1) {
          card.classList.add("is-next");
        } else if (diff === count - 1) {
          card.classList.add("is-prev");
        } else {
          card.classList.add("is-hidden");
        }
      });
      dashes.forEach((dash, i) => {
        dash.classList.toggle("active", i === activeIndex);
      });
    };

    const goTo = (newIndex) => {
      activeIndex = ((newIndex % count) + count) % count;
      render();
    };

    const next = () => goTo(activeIndex + 1);
    const prev = () => goTo(activeIndex - 1);

    cards.forEach((card, i) => {
      card.addEventListener("click", (event) => {
        if (
          card.classList.contains("is-prev") ||
          card.classList.contains("is-next")
        ) {
          event.preventDefault();
          goTo(i);
        }
      });
    });

    dashes.forEach((dash, i) => {
      dash.addEventListener("click", () => goTo(i));
    });

    let wheelLock = false;
    carouselStage.addEventListener(
      "wheel",
      (event) => {
        event.preventDefault();
        if (wheelLock) return;
        wheelLock = true;
        if (event.deltaY > 0 || event.deltaX > 0) {
          next();
        } else {
          prev();
        }
        setTimeout(() => {
          wheelLock = false;
        }, 500);
      },
      { passive: false }
    );

    render();
  }
});
