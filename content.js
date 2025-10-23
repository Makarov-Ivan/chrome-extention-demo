// Handles DOM operations like autofilling inputs from stored data.

// Listen for messages from background or popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "autofill") {
    autofillForm(message.data);
  }
});

// Fills visible form fields with saved profile data
function autofillForm(profileData) {
  for (const [key, value] of Object.entries(profileData)) {
    const input = document.querySelector(`[name="${key}"]`);
    if (input && input.offsetParent !== null) {
      input.value = value;
    }
  }
}
