const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#site-menu");
const drops = document.querySelectorAll(".nav-drop");

menuToggle?.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});

drops.forEach((drop) => {
  const button = drop.querySelector(".nav-drop-btn");
  button?.addEventListener("click", (event) => {
    event.stopPropagation();
    const willOpen = !drop.classList.contains("open");
    drops.forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
    });
    drop.classList.toggle("open", willOpen);
    button.setAttribute("aria-expanded", String(willOpen));
  });
});

document.addEventListener("click", () => {
  drops.forEach((drop) => {
    drop.classList.remove("open");
    drop.querySelector(".nav-drop-btn")?.setAttribute("aria-expanded", "false");
  });
});

navMenu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

function bindForm(formId, noteId, errorId) {
  const form = document.querySelector(formId);
  const note = document.querySelector(noteId);
  const error = document.querySelector(errorId);
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = form.querySelector("input")?.value.trim() ?? "";
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (note) note.hidden = true;
    if (error) error.hidden = true;
    if (!valid) {
      if (error) error.hidden = false;
      return;
    }
    form.reset();
    if (note) note.hidden = false;
  });
}

bindForm("#training-form", "#training-note", "#training-error");
bindForm("#insider-form", "#insider-note", "#insider-error");

const modal = document.querySelector("#video-modal");
const videoTitle = document.querySelector("#video-title");
const videoCopy = document.querySelector("#video-copy");

function openModal(title, copy) {
  if (!modal) return;
  if (videoTitle) videoTitle.textContent = title;
  if (videoCopy) videoCopy.textContent = copy;
  modal.hidden = false;
  modal.querySelector("[data-close]")?.focus();
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
}

document.querySelectorAll("[data-open='video-modal']").forEach((button) => {
  button.addEventListener("click", () => {
    openModal(
      "Watch Video",
      "A few moments from the photos on this page."
    );
  });
});

document.querySelectorAll("[data-episode]").forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.getAttribute("data-episode") || "Episode";
    openModal(title, "Episode notes and photos from this page.");
  });
});

modal?.querySelector("[data-close]")?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});
