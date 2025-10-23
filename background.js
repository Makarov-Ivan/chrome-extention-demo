// This script acts as a service worker — always running in the background.

chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed and background service worker is active.");
});

// Listen for messages from popup or content scripts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "fillForm") {
    // Inject content script to fill the form
    chrome.scripting.executeScript({
      target: { tabId: sender.tab.id },
      func: fillForm,
      args: [message.data]
    });
  }
});

// The function injected into the webpage
function fillForm(profileData) {
  for (const [key, value] of Object.entries(profileData)) {
    const input = document.querySelector(`[name="${key}"]`);
    if (input) input.value = value;
  }
}
