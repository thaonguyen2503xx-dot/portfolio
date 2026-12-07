(() => {
  "use strict";

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Scroll Spy for Active Nav Link
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link[data-section]");

  if ("IntersectionObserver" in window && sections.length && navItems.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const currentId = entry.target.getAttribute("id");
          navItems.forEach((item) => {
            item.classList.toggle("active", item.dataset.section === currentId);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => spyObserver.observe(sec));
  }

  // 3. Scroll Reveal Animations
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Extracurricular Category Filter
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const filterCards = document.querySelectorAll("[data-category]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));

      filterCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        const visible = target === "all" || categories.includes(target);
        card.classList.toggle("is-hidden", !visible);
        if (visible) {
          card.classList.add("is-visible");
        }
      });
    });
  });

  // 5. Copy Contact Info + Toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 2400);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Đã sao chép: ${value}`);
      } catch {
        showToast(`Thông tin liên hệ: ${value}`);
      }
    });
  });

  // 6. Mockup / Poster Preview Modal
  const modal = document.getElementById("mockupModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalImgWrap = document.getElementById("modalImgWrap");
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalTip = document.getElementById("modalTip");
  const modalClose = document.getElementById("modalClose");
  const modalOkBtn = document.getElementById("modalOkBtn");

  function openModal(title, desc, imgSrc) {
    if (!modal || !modalTitle || !modalDesc) return;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;

    if (imgSrc && modalImgWrap && modalImg) {
      modalImg.src = imgSrc;
      modalImg.alt = title;
      modalImgWrap.hidden = false;
      if (modalBadge) modalBadge.textContent = "Thiết kế ấn phẩm SEC";
      if (modalTip) modalTip.hidden = true;
    } else {
      if (modalImgWrap) modalImgWrap.hidden = true;
      if (modalBadge) modalBadge.textContent = "Khung Mockup Sẵn Sàng";
      if (modalTip) modalTip.hidden = false;
    }

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll("[data-modal-title]").forEach((el) => {
    el.addEventListener("click", () => {
      openModal(el.dataset.modalTitle, el.dataset.modalDesc || "", el.dataset.modalImg || "");
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalOkBtn) modalOkBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });
})();
