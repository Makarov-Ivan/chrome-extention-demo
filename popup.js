// Manages saving and using autofill profiles.

document.addEventListener("DOMContentLoaded", () => {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");

  // Load saved profile from Chrome storage
  chrome.storage.sync.get(["profile"], ({ profile }) => {
    if (profile) {
      nameInput.value = profile.name || "";
      emailInput.value = profile.email || "";
      phoneInput.value = profile.phone || "";
    }
  });

  // Save profile data
  document.getElementById("save").addEventListener("click", () => {
    const profile = {
      name: nameInput.value,
      email: emailInput.value,
      phone: phoneInput.value
    };
    chrome.storage.sync.set({ profile }, () => {
      alert("Profile saved!");
    });
  });

  // Autofill current page with saved profile
  document.getElementById("fill").addEventListener("click", () => {
    chrome.storage.sync.get(["profile"], ({ profile }) => {
      if (!profile) {
        alert("No profile saved!");
        return;
      }
      // Send message to content script or background to fill form
      chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        chrome.tabs.sendMessage(tabs[0].id, { action: "autofill", data: profile });
      });
    });
  });
});
