const modal = document.getElementById("modal");
const title = document.getElementById("modal-title");
const description = document.getElementById("modal-description");

function openModal(place) {
  title.textContent = place;

  if (place === "Paris") {
    description.textContent =
      "Paris offers wheelchair-accessible museums, ramps, and public transport.";
  } else {
    description.textContent =
      "Tokyo has elevators in metro stations and tactile paving.";
  }

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  modal.querySelector("button").focus();
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});
