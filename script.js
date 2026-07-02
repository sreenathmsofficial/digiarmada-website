// script.js
document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  const chatModalBackdrop = document.getElementById("chatModalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const mobileChatTrigger = document.getElementById("mobileChatTrigger");
  const heroChatTrigger = document.getElementById("heroChatTrigger");

  // Mobile nav toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("nav-links--open");
    });

    navLinks.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("nav-links--open");
      }
    });
  }

  // Modal helpers
  const openModal = () => {
    if (!chatModalBackdrop) return;
    chatModalBackdrop.classList.add("is-visible");
    chatModalBackdrop.setAttribute("aria-hidden", "false");
  };

  const closeModal = () => {
    if (!chatModalBackdrop) return;
    chatModalBackdrop.classList.remove("is-visible");
    chatModalBackdrop.setAttribute("aria-hidden", "true");
  };

  if (mobileChatTrigger) {
    mobileChatTrigger.addEventListener("click", openModal);
  }

  if (heroChatTrigger) {
    heroChatTrigger.addEventListener("click", openModal);
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeModal);
  }

  if (chatModalBackdrop) {
    chatModalBackdrop.addEventListener("click", (e) => {
      if (e.target === chatModalBackdrop) {
        closeModal();
      }
    });
  }
});
