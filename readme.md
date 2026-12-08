# FB Search Matrix Sweeper (v1.1)

**FB Search Matrix Sweeper** is a lightweight Manifest V3 Chrome Extension designed to speed up Facebook Group discovery. It scrapes group links directly from Facebook's search and discovery pages, cross-references them against your entire Chrome Bookmarks tree to skip groups you've already saved, and opens only fresh, unvisited groups in background tabs using randomized human-like delays.

## ✨ Key Features

* **🎯 Targeted Page Detection (SPA-Aware):** Automatically injects a compact dark-mode floating panel (`🧹 Sweeper Matrix`) on the right side of the screen whenever you visit Facebook Group discovery or search pages (`groups_home`, `/search/groups`, or `filter=groups`), and cleanly removes itself when you navigate away.
* **🔍 Clean Local DOM Extraction:** Scans visible group links (`a[href*="/groups/"]`), strips out noise (`/user/`, `/share`, `/posts/`, `/search`), normalizes each link to its base group URL, and deduplicates the list locally with zero external server overhead.
* **🔖 Full Bookmark Deduplication:** Recursively scans every folder in your Chrome Bookmarks (`chrome.bookmarks.getTree`), normalizes URLs (ignoring trailing slashes, query parameters, and capitalization), and filters out any group you have already bookmarked.
* **⏳ Stealth Staggered Tab Launching:** Choose a batch size (**5**, **10**, or **15** tabs) and click **Extract & Blast**. Fresh groups open silently in background tabs (`active: false`) with a randomized **2.0s – 4.5s** delay between each tab to mimic natural browsing pacing.

## 🚀 Installation (Developer Mode)

1. Download or clone this repository to your local machine.
2. Make sure the filenames match `manifest.json` (`manifest.json`, `background.js`, and `content.js`).
3. Open Google Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the project folder.

## 📖 Usage Guide

1. Go to Facebook and search for groups (e.g., `facebook.com/search/groups/?q=...`) or visit your Groups discovery feed (`groups_home`).
2. Scroll down to load as many group results as you want to sweep.
3. In the floating **🧹 Sweeper Matrix** panel on the right, select how many fresh tabs you want to open (`5`, `10`, or `15`).
4. Click **Extract & Blast**. The extension will filter out already-bookmarked groups and begin opening fresh ones in background tabs at a staggered pace.

## 📁 Project Structure

```
├── manifest.json   # Extension configuration (Manifest V3, permissions, content script rules)
├── background.js   # Service worker for recursive bookmark scanning, URL normalization, and staggered tab opening
├── content.js      # Dark-mode floating panel, local DOM scraper, and SPA route observer
└── README.md       # Project documentation
```

## 🔒 Permissions Used

* `bookmarks`: Required to scan your local bookmark folders and skip groups you have already saved.
* `tabs`: Required to open unvisited Facebook Groups in background tabs.
* `activeTab` & `scripting`: Standard extension permissions for interacting with the active tab.
* `https://*.facebook.com/*`: Host permission required to inject the sweeper panel on Facebook Group search pages.

## 🛠️ Customization

* **Tab Batch Sizes:** Edit the `[5, 10, 15]` array in `content.js` to add or change dropdown options.
* **Stagger Delay:** Adjust the `randomDelay` formula in `background.js` (currently `2000ms` to `4500ms`) to speed up or slow down tab opening.