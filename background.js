// Create the context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "translateToEnglish",
    title: "Translate to English",
    contexts: ["editable"],
  });
});

// Handle the click on the context menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "translateToEnglish") {
    chrome.tabs
      .sendMessage(tab.id, {
        action: "translate",
      })
      .catch((err) => {
        console.error("Error sending message:", err);
      });
  }
});

// Translation function using the free Google Translate API
async function translateText(text, sourceLang = "auto", targetLang = "en") {
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
    text
  )}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // The API returns a complex array, we extract the translated text
    let translatedText = "";
    if (data && data[0]) {
      data[0].forEach((item) => {
        if (item[0]) {
          translatedText += item[0];
        }
      });
    }

    return translatedText;
  } catch (error) {
    console.error("Translation error:", error);
    return null;
  }
}

// Listen for messages from the content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "translateText") {
    translateText(request.text)
      .then((translatedText) => {
        sendResponse({ translatedText: translatedText });
      })
      .catch((error) => {
        sendResponse({ error: error.message });
      });
    return true; // Indicates that we will respond asynchronously
  }
});
