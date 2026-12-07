// Lab 7 & 8: Campus Cafe page (index.html).
// AI use: [I have prior experience coding in js, I am a bit rusty so instead of going online to search up functions I had claude tell me the functions and I applied them]

// ---------- PART B: CHANGE THE PAGE ----------

// Set the page heading with textContent
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Campus Cafe: Today's Menu";

// Hide note button: show or hide the welcome note
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");
  const isHidden = note.classList.contains("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});

// Dark mode button: switch the Bootstrap theme on the <html> element
const root = document.documentElement;
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {
  const isDark = root.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  root.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});

