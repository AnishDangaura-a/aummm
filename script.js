/**
 * Aurum Grand - Core Site Script
 * Optimized for multi-page deployment
 */

const pageRoutes = {
  "/": "home",
  "/index.html": "home",
  "/about.html": "about",
  "/rooms.html": "rooms",
  "/amenities.html": "amenities",
  "/dining.html": "dining",
  "/offers.html": "offers",
  "/gallery.html": "gallery",
  "/weddings.html": "weddings",
  "/contact.html": "contact",
};

// Highlights active page navigation items (handles both desktop and mobile menus)
function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  const page = pageRoutes[`/${path}`] || pageRoutes["/"];
  
  document.querySelectorAll(".nav-link, .mobile-menu-link").forEach((el) => {
    el.classList.toggle("active", el.dataset.page === page);
  });
}

// Toggles visibility of the mobile slide-down drawer
function toggleMobileMenu() {
  const menu = document.getElementById("mobileMenu");
  if (!menu) return;

  const isOpen = menu.classList.toggle("open");
  const toggleButton = document.getElementById("mobileToggle");
  if (toggleButton) {
    toggleButton.setAttribute(
      "aria-label",
      isOpen ? "Close menu" : "Open menu",
    );
  }
}

// Clones desktop navigation options straight into a responsive mobile container
function createMobileMenu() {
  const desktopNav = document.getElementById("desktopNav");
  if (!desktopNav || document.getElementById("mobileMenu")) return;

  const mobileMenu = document.createElement("div");
  mobileMenu.id = "mobileMenu";
  mobileMenu.className = "mobile-menu";

  const mobileLinks = Array.from(desktopNav.querySelectorAll(".nav-link"))
    .map(
      (link) =>
        `<a class="mobile-menu-link" href="${link.getAttribute("href")}" data-page="${link.dataset.page}">${link.textContent.trim()}</a>`,
    )
    .join("");

  mobileMenu.innerHTML = `
    <button class="mobile-menu-close" type="button" aria-label="Close menu">Menu</button>
    <div class="mobile-menu-links">${mobileLinks}</div>
    <div class="mobile-menu-actions">
      <button class="nav-btn" id="bookingOpenMobile" type="button">Book Now</button>
    </div>
  `;

  desktopNav.parentElement.appendChild(mobileMenu);

  // Mobile drawer interaction listeners
  mobileMenu
    .querySelector(".mobile-menu-close")
    .addEventListener("click", toggleMobileMenu);
    
  mobileMenu.querySelectorAll(".mobile-menu-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      const toggleButton = document.getElementById("mobileToggle");
      if (toggleButton) toggleButton.setAttribute("aria-label", "Open menu");
    });
  });

  const mobileBooking = document.getElementById("bookingOpenMobile");
  if (mobileBooking) {
    mobileBooking.addEventListener("click", () => {
      toggleMobileMenu();
      openModal();
    });
  }
}

// Opens booking overlay (Optional: auto-selects a preferred room)
function openModal(roomSelection = "") {
  const modal = document.getElementById("bookingModal");
  if (!modal) return;
  
  modal.classList.add("open");
  
  if (roomSelection) {
    const selectEl = document.getElementById("modalRoomSelect");
    if (selectEl) selectEl.value = roomSelection;
  }
}

// Closes booking overlay cleanly
function closeModal() {
  const modal = document.getElementById("bookingModal");
  if (modal) modal.classList.remove("open");
}

// Handles contact page form logic gracefully
function submitContact(event) {
  event.preventDefault();
  const nameEl = document.getElementById("contactName");
  const emailEl = document.getElementById("contactEmail");
  const messageEl = document.getElementById("contactMessage");

  if (!nameEl || !emailEl || !messageEl) return;

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const message = messageEl.value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields before sending your message.");
    return;
  }
  
  alert(`Thank you, ${name}! Your message has been received. We will contact you soon.`);
  event.target.reset();
}

// Renders visual confirmation alert notifications
function notify(message) {
  const toast = document.getElementById("toast");
  if (!toast) {
    alert(message); // Fallback if toast element is missing from the page layout
    return;
  }
  toast.textContent = message;
  toast.classList.add("visible");
  setTimeout(() => toast.classList.remove("visible"), 2800);
}

// Application Orchestrator
function init() {
  setActiveNav();
  createMobileMenu();

  // Navigation action handlers
  const mobileToggle = document.getElementById("mobileToggle");
  if (mobileToggle) mobileToggle.addEventListener("click", toggleMobileMenu);

  const bookingOpen = document.getElementById("bookingOpen");
  if (bookingOpen) bookingOpen.addEventListener("click", () => openModal());

  const modalClose = document.getElementById("modalClose");
  if (modalClose) modalClose.addEventListener("click", closeModal);
  
  // Closes modal instantly if clicking anywhere on the dim dark background container
  const backdrop = document.getElementById("bookingModal");
  if (backdrop) {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal();
    });
  }

  // Links room catalog cards to auto-fill choice options inside the booking overlay modal
  document.querySelectorAll(".reserve-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const targetRoom = button.getAttribute("data-room");
      openModal(targetRoom);
    });
  });

  // Safe form execution hooks
  const contactForm = document.getElementById("contactForm");
  if (contactForm) contactForm.addEventListener("submit", submitContact);
}

// Fire up scripts safely after full Document Object Model tree structure loads
document.addEventListener("DOMContentLoaded", init);