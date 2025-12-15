// Store the active element (input/textarea)
let activeElement = null;

// Capture the element on which a right-click is performed
document.addEventListener(
  "contextmenu",
  (e) => {
    const target = e.target;

    // Check if it's an editable field
    if (
      target.tagName === "INPUT" ||
      target.tagName === "TEXTAREA" ||
      target.isContentEditable
    ) {
      activeElement = target;
    }
  },
  true
);

// Listen for messages from the background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "translate" && activeElement) {
    // Get the selected text or all the text
    let textToTranslate = "";

    if (activeElement.isContentEditable) {
      const selection = window.getSelection();
      textToTranslate = selection.toString() || activeElement.innerText;
    } else {
      const start = activeElement.selectionStart;
      const end = activeElement.selectionEnd;

      if (start !== end) {
        // There is a selection
        textToTranslate = activeElement.value.substring(start, end);
      } else {
        // No selection, take all the text
        textToTranslate = activeElement.value;
      }
    }

    if (textToTranslate.trim()) {
      // Show a loading indicator
      const originalText = activeElement.value || activeElement.innerText;
      const cursorPosition = activeElement.selectionStart;

      // Send the text to the background script for translation
      chrome.runtime.sendMessage(
        {
          action: "translateText",
          text: textToTranslate,
        },
        (response) => {
          // Check if the runtime is still connected
          if (chrome.runtime.lastError) {
            console.error(chrome.runtime.lastError);
            showNotification("✗ Connection error", true);
            return;
          }

          if (response && response.translatedText) {
            if (activeElement.isContentEditable) {
              const selection = window.getSelection();
              if (selection.toString()) {
                // Replace the selection
                document.execCommand(
                  "insertText",
                  false,
                  response.translatedText
                );
              } else {
                // Replace all the content
                activeElement.innerText = response.translatedText;
              }
            } else {
              const start = activeElement.selectionStart;
              const end = activeElement.selectionEnd;

              if (start !== end) {
                // Replace the selection
                activeElement.value =
                  activeElement.value.substring(0, start) +
                  response.translatedText +
                  activeElement.value.substring(end);
                activeElement.selectionStart = start;
                activeElement.selectionEnd =
                  start + response.translatedText.length;
              } else {
                // Replace all the content
                activeElement.value = response.translatedText;
              }

              // Trigger the input event for JS frameworks
              activeElement.dispatchEvent(
                new Event("input", { bubbles: true })
              );
              activeElement.dispatchEvent(
                new Event("change", { bubbles: true })
              );
            }

            // Visual notification
            showNotification("✓ Translated to English");
          } else {
            showNotification("✗ Translation error", true);
          }
        }
      );
    }
  }
});

// Function to display a temporary notification
function showNotification(message, isError = false) {
  const notification = document.createElement("div");
  notification.textContent = message;
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isError ? "#f44336" : "#4CAF50"};
        color: white;
        padding: 12px 24px;
        border-radius: 4px;
        font-family: Arial, sans-serif;
        font-size: 14px;
        z-index: 999999;
        box-shadow: 0 2px 5px rgba(0,0,0,0.3);
        animation: slideIn 0.3s ease-out;
    `;

  // Add the animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
  document.head.appendChild(style);

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.opacity = "0";
    notification.style.transition = "opacity 0.3s";
    setTimeout(() => notification.remove(), 300);
  }, 2000);
}
