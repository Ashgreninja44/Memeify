# 🎲 Memeify

**Memeify** is a lightweight Manifest V3 Chrome extension that turns opening new tabs into a gacha-style surprise. About 98% of the time, your browser opens Chrome's native New Tab page completely untouched—but on rare, unexpected rolls, a background service worker hijacks the tab and plays a random meme video clip.

## ✨ Features

- **Zero Bloat on Normal Tabs:** Uses a Manifest V3 background service worker (`chrome.tabs.onCreated`) instead of overriding `chrome://newtab` globally, so regular tabs load natively with zero black-screen lag.
- **Rarity-Based Loot Table:** Weighted probability drops ranging from common 1/50 triggers up to a 1/500 legendary drop.
- **Clean Fullscreen Player:** Plays local `.mp4` meme clips centered on a dark canvas with automatic playback handling.

## 🎯 Probability Loot Table

| Chance | Rarity | Meme Drop |
| :--- | :--- | :--- |
| **1 / 50** | Common | MJ `"HEE-HEE"` (`hee-hee.mp4`) |
| **1 / 100** | Uncommon | Metal Pipe Falling (`metal-pipe.mp4`) |
| **1 / 200** | Rare | Subway Surfers Gameplay (`subway-surfers.mp4`) |
| **1 / 300** | Epic | Nokia Ringtone (`nokia.mp4`) |
| **1 / 500** | Legendary | Clapping Cat (`clapping-cat.mp4`) |

## 📁 Project Structure

```text
Memeify/
├── manifest.json       # Chrome Extension Manifest V3 config
├── background.js       # Service worker handling tab detection & probability rolls
├── newtab.html         # Minimal dark-mode video player container
├── script.js           # Video loader & autoplay/unmute handler
└── memes/              # Local MP4 meme assets
    ├── clapping-cat.mp4
    ├── hee-hee.mp4
    ├── metal-pipe.mp4
    ├── nokia.mp4
    └── subway-surfers.mp4
```

## 🚀 How to Install Locally in Chrome

Because this is an unpacked developer extension, you can install it in under 30 seconds:

1. **Download the repository:**
   - Click the green **`<> Code`** button at the top of this page and select **Download ZIP** (or clone via `git clone https://github.com/Ashgreninja44/Memeify.git`).
2. **Extract the folder:**
   - Unzip the downloaded archive so you have a normal folder containing `manifest.json` and the `memes/` folder.
3. **Open Chrome Extensions:**
   - Open Google Chrome, type `chrome://extensions` into the address bar, and press **Enter**.
4. **Enable Developer Mode:**
   - Toggle **Developer mode** **ON** in the top-right corner of the page.
5. **Load the Extension:**
   - Click **Load unpacked** in the top-left corner and select the extracted `Memeify` folder.
6. **Start Opening Tabs:**
   - Open new tabs (`Ctrl + T` / `Cmd + T`) as usual—most tabs will stay normal, until luck strikes!

---

*Vibe coded by [Darshit (@Ashgreninja44)](https://github.com/Ashgreninja44)*
