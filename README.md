# Quick Form Translator

A Chrome extension that instantly translates form text to English via right-click.

## 🚀 Installation

### Prerequisites

- Git
- Google Chrome or Chromium-based browser

### Steps

1. **Clone the repository**

   ```bash
   git clone https://github.com/youraccount/TranslateFormExtension.git
   cd TranslateFormExtension
   ```

2. **Open Chrome and go to extensions**

   - Type `chrome://extensions/` in the address bar
   - Or go to Menu → Settings → Extensions

3. **Enable Developer Mode**

   - Toggle the **Developer mode** button in the top right corner

4. **Load the extension**
   - Click **Load unpacked**
   - Select the `TranslateFormExtension` folder

## 📖 Usage

1. **Right-click** on any text field (input, textarea, etc.)
2. Select **"Translate to English"** from the context menu
3. The text is instantly translated to English

## 🌐 API Used

The extension uses the free Google Translate API:

```
https://translate.googleapis.com/translate_a/single
```

## 📝 Permissions

- `contextMenus` : to create the right-click menu
- `tabs` : to access tabs
- `scripting` : to inject content scripts

## 📄 License

MIT
