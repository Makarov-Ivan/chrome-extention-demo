# Form Autofill Extension (Demo)

A small Chrome extension that lets you save a simple profile (name, email, phone) and autofill matching form fields on web pages or on the included demo form.

## Features

- Save a profile (Name, Email, Phone) from the popup UI
- Autofill visible form inputs on the active tab that have matching `name` attributes
- Comes with a demo page `example-form.html` for quick testing

## Requirements

- Google Chrome or any Chromium-based browser that supports Manifest V3

## Install (Load unpacked extension)

1. Open Chrome and go to chrome://extensions
2. Enable "Developer mode" (top-right)
3. Click "Load unpacked"
4. Select the extension folder (the folder that contains `manifest.json`, e.g. the project root)
5. The extension should appear in the toolbar (pin it if you want quick access)

Alternatively you can zip the folder and load the packed extension for distribution.

## Quick usage

1. Click the extension icon to open the popup.
2. Enter values for Name, Email and Phone in the popup and click "Save Profile".
   - The profile is stored using Chrome's `storage.sync`.
3. Open a page with a form (or open `example-form.html` in your browser) and make sure the form inputs have `name` attributes matching your profile keys (e.g. `name`, `email`, `phone`).
4. Click the extension icon again and press "Autofill".
   - The extension sends the saved profile to the content script which fills inputs with matching `name` attributes.

## Included demo

- `example-form.html` — a simple registration form to test autofill locally.

## Developer notes

- Manifest: `manifest_version: 3`
- Background: service worker `background.js`
- Content script: `content.js` runs on all pages (`<all_urls>`) at `document_idle`
- Popup UI: `popup.html` and `popup.js` handle saving and sending the profile
- Storage: Uses `chrome.storage.sync` to persist the profile
- Permissions declared in `manifest.json`: `storage`, `scripting`, `activeTab`

## Troubleshooting

- If autofill doesn't work, check that the form inputs have matching `name` attributes (the extension matches keys to `name`).
- Open DevTools on the page to see if `content.js` is loaded and to view console messages.
- To inspect the background service worker, go to chrome://extensions, find the extension, click "service worker" (Inspect views) to open its console.
- If `chrome.tabs.sendMessage` returns an error, make sure you have the page open in the current tab and that the content script is injected (content scripts are injected automatically for loaded pages but may not run on certain protected pages).

## Limitations & Next steps

- Currently only handles simple text inputs by `name` attribute. No support for selects, checkboxes, nested fields, or dynamically generated fields.
- Could be extended to support multiple profiles, better field matching (IDs, labels), form submission, and secure encryption for stored data.

## License

This demo project is provided for educational purposes. Use or modify it as you like.
