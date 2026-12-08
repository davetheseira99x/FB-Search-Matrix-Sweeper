(function() {
  function injectSweeperPanel() { //
    if (document.getElementById('fb-matrix-sweeper-panel')) return; //

    const panel = document.createElement('div'); //[cite: 2]
    panel.id = 'fb-matrix-sweeper-panel'; //[cite: 2]
    panel.style.cssText = 'position:fixed; top:50%; right:25px; background:#18191a; border:2px solid #3a3b3c; border-radius:8px; padding:12px; z-index:999999; box-shadow:0 6px 20px rgba(0,0,0,0.7); display:flex; flex-direction:column; gap:10px; font-family:Arial, sans-serif; width:160px;'; //[cite: 2]

    const label = document.createElement('span'); //[cite: 2]
    label.innerText = "🧹 Sweeper Matrix:"; //[cite: 2]
    label.style.cssText = 'color:#e4e6eb; font-weight:bold; font-size:12px; letter-spacing:0.5px; text-align:center;'; //[cite: 2]
    panel.appendChild(label); //[cite: 2]

    const select = document.createElement('select'); //[cite: 2]
    select.id = 'sweeper-tab-limit'; //[cite: 2]
    select.style.cssText = 'background:#242526; color:#e4e6eb; border:1px solid #3a3b3c; border-radius:4px; padding:6px; font-size:11px; cursor:pointer; font-weight:bold; text-align:center;'; //[cite: 2]
    [5, 10, 15].forEach(num => { //[cite: 2]
      const opt = document.createElement('option'); //[cite: 2]
      opt.value = num; //[cite: 2]
      opt.innerText = `Open ${num} Tabs`; //[cite: 2]
      select.appendChild(opt); //[cite: 2]
    }); //[cite: 2]
    panel.appendChild(select); //[cite: 2]

    const btn = document.createElement('button'); //[cite: 2]
    btn.innerText = "Extract & Blast"; //[cite: 2]
    btn.style.cssText = 'background:#2374e1; color:#fff; border:none; padding:8px; border-radius:4px; font-size:11px; font-weight:bold; cursor:pointer; transition: background 0.2s; box-shadow:0 2px 5px rgba(0,0,0,0.2); text-align:center;'; //[cite: 2]
    btn.onmouseover = () => btn.style.backgroundColor = '#3982e4'; //[cite: 2]
    btn.onmouseout = () => btn.style.backgroundColor = '#2374e1'; //[cite: 2]

    btn.onclick = () => {
      btn.innerText = "Scanning Matrix..."; //[cite: 2]
      btn.disabled = true; //[cite: 2]

      // Local DOM Scraping - Zero server overhead
      const anchors = document.querySelectorAll('a[href*="/groups/"]'); //[cite: 2]
      const uniqueGroupUrls = new Set(); //[cite: 2]

      anchors.forEach(a => { //[cite: 2]
        const href = a.href; //[cite: 2]
        if (href.includes('/groups/') && !href.includes('/user/') && !href.includes('/share') && !href.includes('/posts/') && !href.includes('/search')) { //[cite: 2]
          try {
            const urlObj = new URL(href); //[cite: 2]
            const segments = urlObj.pathname.split('/'); //[cite: 2]
            const groupsIndex = segments.indexOf('groups'); //[cite: 2]
            if (groupsIndex !== -1 && segments[groupsIndex + 1]) { //[cite: 2]
              const targetUrl = urlObj.origin + '/groups/' + segments[groupsIndex + 1]; //[cite: 2]
              uniqueGroupUrls.add(targetUrl); //[cite: 2]
            }
          } catch(e) {}
        }
      });

      const urlArray = Array.from(uniqueGroupUrls); //[cite: 2]
      const chosenLimit = parseInt(select.value); //[cite: 2]

      if (urlArray.length === 0) {
        btn.innerText = "❌ No Groups Found"; //[cite: 2]
        setTimeout(() => { btn.innerText = "Extract & Blast"; btn.disabled = false; }, 2000); //[cite: 2]
        return;
      }

      chrome.runtime.sendMessage({ //[cite: 2]
        action: "filterAndOpenTabs", //[cite: 2]
        urls: urlArray, //[cite: 2]
        limit: chosenLimit //[cite: 2]
      }, (response) => { //[cite: 2]
        if (response) {
          btn.innerText = `⏳ Launching Staggered...`;
          setTimeout(() => {
            btn.innerText = "Extract & Blast"; //[cite: 2]
            btn.disabled = false; //[cite: 2]
          }, 4000);
        }
      });
    };

    panel.appendChild(btn); //[cite: 2]
    document.body.appendChild(panel); //[cite: 2]
  }

  function evaluateRouteAndInject() { //[cite: 2]
    const currentUrl = window.location.href; //[cite: 2]
    const isTargetSearchPage = 
      currentUrl.includes('groups_home') ||  //[cite: 2]
      currentUrl.includes('/search/groups') ||  //[cite: 2]
      currentUrl.includes('filter=groups'); //[cite: 2]
    
    if (isTargetSearchPage) { //[cite: 2]
      injectSweeperPanel(); //[cite: 2]
    } else {
      const existingPanel = document.getElementById('fb-matrix-sweeper-panel'); //[cite: 2]
      if (existingPanel) existingPanel.remove(); //[cite: 2]
    }
  }

  setTimeout(evaluateRouteAndInject, 1000); //[cite: 2]

  let lastUrl = location.href; //[cite: 2]
  new MutationObserver(() => { //[cite: 2]
    if (location.href !== lastUrl) { //[cite: 2]
      lastUrl = location.href; //[cite: 2]
      setTimeout(evaluateRouteAndInject, 1000); //[cite: 2]
    }
  }).observe(document, { subtree: true, childList: true }); //[cite: 2]
})();