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
    
     <img width="172" height="45" alt="image" src="https://github.com/user-attachments/assets/0486ea1d-212e-4c28-9cba-02fd20f0f86d" />

4. **Load the extension**
   - Click **Load unpacked**
    
     <img width="268" height="53" alt="image" src="https://github.com/user-attachments/assets/24ff6f59-d244-48c6-981e-a74e73d4cc4e" />
   - Select the `TranslateFormExtension` folder
    
     <img width="417" height="223" alt="image" src="https://github.com/user-attachments/assets/2dabf4cc-4237-4927-af83-3cb820710fd3" />


## 📖 Usage

1. **Right-click** on any text field (input, textarea, etc.)
2. Select **"Translate to English"** from the context menu
   
   <img width="162" height="31" alt="image" src="https://github.com/user-attachments/assets/9359106d-1285-4454-b03b-c62715a32c83" />

4. The text is instantly translated to English

## 🌐 API Used

The extension uses the free Google Translate API:

```
https://translate.googleapis.com/translate_a/single
```

## 📄 License

MIT
