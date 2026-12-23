// Wait for the actual local typefaces before revealing any text.
document.documentElement.classList.add("fonts-pending");
document.addEventListener("DOMContentLoaded", async () => {
  try {
    if (document.fonts) await document.fonts.ready;
  } finally {
    document.documentElement.classList.remove("fonts-pending");
  }
});