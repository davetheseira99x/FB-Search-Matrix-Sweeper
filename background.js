chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "filterAndOpenTabs") {
    const rawUrls = request.urls; //
    const maxToOpen = request.limit || 5; //[cite: 1]

    // Fetch the entire bookmark tree locally to scan all folders
    chrome.bookmarks.getTree((bookmarkTreeNodes) => { //[cite: 1]
      const bookmarkedUrls = new Set(); //[cite: 1]

      // Recursive helper function to find all saved URLs locally
      function extractUrls(nodes) { //[cite: 1]
        nodes.forEach(node => { //[cite: 1]
          if (node.url) { //[cite: 1]
            bookmarkedUrls.add(cleanUrl(node.url)); //[cite: 1]
          }
          if (node.children) { //[cite: 1]
            extractUrls(node.children); //[cite: 1]
          }
        });
      }
      extractUrls(bookmarkTreeNodes); //[cite: 1]

      // Filter out raw URLs that are already bookmarked
      const unvisitedUrls = rawUrls.filter(url => !bookmarkedUrls.has(cleanUrl(url))); //[cite: 1]
      const urlsToOpen = unvisitedUrls.slice(0, maxToOpen); //[cite: 1]

      if (urlsToOpen.length === 0) {
        sendResponse({ openedCount: 0, totalFreshFound: unvisitedUrls.length });
        return;
      }

      // STEALTH UPGRADE: Stagger tab opening to mimic human pacing
      let index = 0;
      function openNextTab() {
        if (index < urlsToOpen.length) {
          chrome.tabs.create({ url: urlsToOpen[index], active: false }); //[cite: 1]
          index++;
          
          // Generate a random delay between 2000ms (2s) and 4500ms (4.5s)
          const randomDelay = Math.floor(Math.random() * 2500) + 2000;
          setTimeout(openNextTab, randomDelay);
        }
      }
      
      // Start the staggered loop
      openNextTab();

      sendResponse({ openedCount: urlsToOpen.length, totalFreshFound: unvisitedUrls.length }); //[cite: 1]
    });
    return true; // Keeps the messaging channel open for asynchronous response[cite: 1]
  }
});

// Normalization function for perfect matching
function cleanUrl(url) { //[cite: 1]
  try {
    const u = new URL(url); //[cite: 1]
    let path = u.origin + u.pathname; //[cite: 1]
    if (path.endsWith('/')) path = path.slice(0, -1); //[cite: 1]
    return path.toLowerCase(); //[cite: 1]
  } catch(e) {
    return url.toLowerCase(); //[cite: 1]
  }
}