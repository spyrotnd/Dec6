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
// ---------- PART C: CARDS FROM THE ARRAY ----------

const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

// Returns a friendly label for a price
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return `$${price}`;
  }
}

// Returns the HTML for one menu card
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5 card-title">${item.title}</h2>
          <p class="card-text mb-1">${item.category}</p>
          <p class="card-text fw-bold">${priceLabel(item.price)}</p>
          <button type="button" class="btn-subtle theme-primary save-btn"
            data-id="${item.id}" aria-pressed="false">Save</button>
        </div>
      </div>
    </div>`;
}

// Draws every card in the list into #tourList with map and join
function renderCards(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
  count.textContent = `Showing ${list.length} items`;
}

// Updates #savedCount with the number of Save buttons that are pressed
function updateSavedCount() {
  const saved = tourList.querySelectorAll('.save-btn[aria-pressed="true"]');
  savedCount.textContent = saved.length;
}

// One listener on the whole list handles every Save button
tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const isSaved = button.classList.toggle("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  updateSavedCount();
});

// Draw the cards when the page loads
renderCards(items);
