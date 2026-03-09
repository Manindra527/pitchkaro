const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const revealItems = Array.from(document.querySelectorAll(".reveal"));
const counters = Array.from(document.querySelectorAll("[data-counter]"));
const chips = Array.from(document.querySelectorAll(".chip"));
const startupCards = Array.from(document.querySelectorAll(".startup-card"));
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const capabilityPanel = document.getElementById("capabilityPanel");
const modalTriggers = Array.from(document.querySelectorAll("[data-open-modal]"));
const pitchModal = document.getElementById("pitchModal");
const closeModalBtn = document.querySelector(".close-modal");
const pitchForm = document.getElementById("pitchForm");
const formMessage = document.getElementById("formMessage");
const floatingShapes = Array.from(document.querySelectorAll(".bg-shape"));

const capabilityContent = {
  media: {
    title: "High-quality startup media engine",
    text: "Consistent founder storytelling and factual reporting help startups build credibility before they pitch."
  },
  community: {
    title: "Strong founder and freelancer community",
    text: "Startup teams and freelancers connect faster through profile visibility and ecosystem-level discovery."
  },
  mentorship: {
    title: "Mentorship and learning support",
    text: "Early-stage founders and students get practical guidance around positioning, careers, and startup execution."
  },
  partnerships: {
    title: "Partnership-driven startup enablement",
    text: "B2B collaborations unlock practical startup support in fintech, tooling, and day-to-day business operations."
  }
};

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mainNav.classList.remove("open");
    });
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
    const filter = chip.dataset.filter || "all";

    startupCards.forEach((card) => {
      const type = card.dataset.type;
      const shouldShow = filter === "all" || filter === type;
      card.style.display = shouldShow ? "" : "none";
    });
  });
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((item) => item.classList.remove("active"));
    btn.classList.add("active");
    const key = btn.dataset.panel;
    const panelData = capabilityContent[key];
    if (!panelData || !capabilityPanel) {
      return;
    }
    capabilityPanel.innerHTML = `<h3>${panelData.title}</h3><p>${panelData.text}</p>`;
  });
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.18 }
  );
  revealItems.forEach((item) => revealObserver.observe(item));

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((item) => counterObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
  counters.forEach((item) => animateCounter(item));
}

function animateCounter(el) {
  const target = Number(el.dataset.counter || 0);
  const durationMs = 1400;
  const start = performance.now();

  function frame(now) {
    const progress = Math.min((now - start) / durationMs, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    el.textContent = value.toLocaleString("en-IN");

    if (progress < 1) {
      requestAnimationFrame(frame);
    } else if (target >= 50) {
      el.textContent = `${target.toLocaleString("en-IN")}+`;
    }
  }

  requestAnimationFrame(frame);
}

modalTriggers.forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (pitchModal && typeof pitchModal.showModal === "function") {
      pitchModal.showModal();
    }
  });
});

if (closeModalBtn && pitchModal) {
  closeModalBtn.addEventListener("click", () => {
    pitchModal.close();
  });
}

if (pitchModal) {
  pitchModal.addEventListener("click", (event) => {
    const rect = pitchModal.getBoundingClientRect();
    const isInside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!isInside) {
      pitchModal.close();
    }
  });
}

if (pitchForm && formMessage && pitchModal) {
  pitchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Thanks. Your pitch has been submitted successfully.";
    setTimeout(() => {
      pitchModal.close();
      pitchForm.reset();
      formMessage.textContent = "";
    }, 1100);
  });
}

window.addEventListener("mousemove", (event) => {
  if (floatingShapes.length < 3) {
    return;
  }
  const x = event.clientX / window.innerWidth;
  const y = event.clientY / window.innerHeight;
  floatingShapes[0].style.transform = `translate(${x * 16}px, ${y * 10}px)`;
  floatingShapes[1].style.transform = `translate(${-x * 12}px, ${y * 14}px)`;
  floatingShapes[2].style.transform = `translate(${x * 10}px, ${-y * 13}px)`;
});
