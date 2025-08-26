// Simple context menu for LinkJump tool

// Import config for LinkJump base URL
importScripts('utils.js');

// Create LinkJump context menu item
chrome.contextMenus.create({
  id: 'linkjump-analyze',
  title: 'Open in LinkJump',
  contexts: ['link']
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'linkjump-analyze' && info.linkUrl) {
    // Open LinkJump with the link as query parameter
    const linkjumpUrl = `${LINKJUMP_CONFIG.baseUrl}?q=${encodeURIComponent(info.linkUrl)}`;
    chrome.tabs.create({ 
      url: linkjumpUrl,
      active: true // Switch to the new tab immediately
    });
  }
});
