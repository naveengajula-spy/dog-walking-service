function sanitizeInput(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}

function logAnalytics(action) {
  console.log(`[Analytics] User interacted with Static Landing Page: ${action}`);
}

const initialWalks = [
  { id: 1, dogName: "Bruno", ownerName: "Anjali Mehta", serviceType: "Solo Walk (30 min)", status: "Scheduled" },
  { id: 2, dogName: "Coco", ownerName: "Rohan Das", serviceType: "Group Walk (60 min)", status: "In Progress" }
];

let walks = [...initialWalks];

function initApp() {
  const scheduleList = document.getElementById("schedule-list");
  const emptyState = document.getElementById("empty-state");
  const loadingIndicator = document.getElementById("loading-indicator");
  const searchInput = document.getElementById("search-input");
  const bookingForm = document.getElementById("booking-form");
  const formStatus = document.getElementById("form-status");
  const heroBtn = document.getElementById("hero-book-btn");

  if (!scheduleList || !bookingForm) return;

  function renderWalks(items) {
    scheduleList.innerHTML = "";
    if (!items.length) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;
    items.forEach((walk) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <h3>${sanitizeInput(walk.dogName)}</h3>
        <p><strong>Owner:</strong> ${sanitizeInput(walk.ownerName)}</p>
        <p><strong>Service:</strong> ${sanitizeInput(walk.serviceType)}</p>
        <p><strong>Status:</strong> ${sanitizeInput(walk.status)}</p>
      `;
      scheduleList.appendChild(card);
    });
  }

  function simulateAsyncRender(items) {
    loadingIndicator.hidden = false;
    setTimeout(() => {
      loadingIndicator.hidden = true;
      renderWalks(items);
    }, 300);
  }

  if (heroBtn) {
    heroBtn.addEventListener("click", () => logAnalytics("Clicked Schedule a Walk"));
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = sanitizeInput(e.target.value).toLowerCase();
      const filtered = walks.filter(
        (w) =>
          w.dogName.toLowerCase().includes(query) ||
          w.ownerName.toLowerCase().includes(query)
      );
      simulateAsyncRender(filtered);
      logAnalytics("Searched Schedule");
    });
  }

  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    formStatus.textContent = "";

    const fields = [
      { id: "dog-name", errorId: "dog-name-error", label: "Dog name" },
      { id: "owner-name", errorId: "owner-name-error", label: "Owner name" },
      { id: "owner-email", errorId: "owner-email-error", label: "Owner email", isEmail: true },
      { id: "service-type", errorId: "service-type-error", label: "Service type" }
    ];

    let isValid = true;
    const data = {};

    fields.forEach(({ id, errorId, label, isEmail }) => {
      const input = document.getElementById(id);
      const errorEl = document.getElementById(errorId);
      const rawVal = input.value.trim();

      input.classList.remove("invalid");
      input.removeAttribute("aria-invalid");
      errorEl.textContent = "";

      if (!rawVal) {
        isValid = false;
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = `${label} is required.`;
      } else if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawVal)) {
        isValid = false;
        input.classList.add("invalid");
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = "Please enter a valid email address.";
      } else {
        data[id] = sanitizeInput(rawVal);
      }
    });

    if (!isValid) return;

    walks.unshift({
      id: Date.now(),
      dogName: data["dog-name"],
      ownerName: data["owner-name"],
      serviceType: data["service-type"],
      status: "Scheduled"
    });

    bookingForm.reset();
    simulateAsyncRender(walks);
    formStatus.textContent = "Walk scheduled successfully.";
    logAnalytics("Submitted Walk Booking");
  });

  renderWalks(walks);
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initApp);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { sanitizeInput, logAnalytics };
}