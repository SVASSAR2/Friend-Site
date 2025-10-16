// Utility: run after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  // Cache DOM elements we'll interact with
  const yearEl = document.getElementById("year");
  const cards = document.querySelectorAll(".card");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.querySelector(".lightbox-img");
  const lightboxName = document.querySelector(".lightbox-name");
  const lightboxText = document.querySelector(".lightbox-text");
  const closeBtn = document.querySelector(".lightbox-close");

  // 1) Footer year (tiny nicety)
  yearEl.textContent = new Date().getFullYear();

  // 2) Click on any gallery card to open the lightbox
  //    We read details from data-* attributes set in the HTML.
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const src = card.getAttribute("data-src");
      const name = card.getAttribute("data-name") || "";
      const caption = card.getAttribute("data-caption") || "";

      lightboxImg.src = src;
      lightboxImg.alt = `${name} large photo`;
      lightboxName.textContent = name;
      lightboxText.textContent = caption;

      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      // Lock scroll behind the modal for nicer UX
      document.body.style.overflow = "hidden";
    });
  });

  // 3) Close handlers (button, backdrop click, or Escape key)
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = ""; // clear to stop loading if user closes fast
    document.body.style.overflow = ""; // restore scroll
  };

  closeBtn.addEventListener("click", closeLightbox);

  // Clicking the dark backdrop (not the image/caption) closes it
  lightbox.addEventListener("click", (e) => {
    const clickedBackdrop = e.target === lightbox;
    if (clickedBackdrop) closeLightbox();
  });

  // Escape key closes the lightbox
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
});
