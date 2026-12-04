// script.js

// Select the paragraph and the button from the page
const workshopMessage = document.querySelector("#workshop-message");
const detailsButton = document.querySelector("#details-button");

// Boolean state: false means show the summary, true means show the details
let showingDetails = false;

// Return the message for the current state, so the text lives in one place
function getWorkshopMessage() {
  if (showingDetails) {
    // Details: what to bring, when to arrive, and the mosquito truth from Louisiana
    return "Preparation details: bring a sketchbook, pencils, and a water bottle. Wear layers for the evening breeze, arrive 15 minutes early to pick a good spot. Bring mosquito repellent — it's always mosquito time here.";
  }
  // Summary first, before any click
  return "A calm evening workshop to sketch the sunset, no experience needed.";
}

// Handle: flip the state, then update the paragraph and the button
function handleDetailsClick() {
  showingDetails = !showingDetails;
  workshopMessage.textContent = getWorkshopMessage();
  detailsButton.textContent = showingDetails
    ? "Show summary"
    : "Show preparation details";
}

// Listen: when the button is clicked, run the handler — no (), don't run it now
detailsButton.addEventListener("click", handleDetailsClick);

// Initial render: show the summary first, before any click
workshopMessage.textContent = getWorkshopMessage();
