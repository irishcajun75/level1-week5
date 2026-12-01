// Select the button and message paragraph by their IDs.
const detailsButton = document.querySelector("#details-button");
const activityMessage = document.querySelector("#activity-message");
// Track which message to show. false = short message, true = long message.
let showDetails = false;
// Return the message for the given state.
function getStarGazingMessage(isDetailed) {
  if (isDetailed) {
    return "Star Gazing Night meets outside after sunset. Bring a blanket and a warm jacket.";
  } else {
    return "Star Gazing Night: a beginner-friendly activity.";
  }
}
// When the button is clicked, flip the state and update the message.
function handleDetailsClick() {
  showDetails = !showDetails;
  activityMessage.textContent = getStarGazingMessage(showDetails);

  if (showDetails) {
    detailsButton.textContent = "Show summary";
  } else {
    detailsButton.textContent = "Show details";
  }
}

detailsButton.addEventListener("click", handleDetailsClick);

// using the function's return value. A second activation must restore the first message.
