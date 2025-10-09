// Simple context menu for LinkJump tool
// 注意: MV3 service worker 会重复唤醒, 顶层只需加载一次 utils.js
importScripts('utils.js');

function createLinkJumpMenus() {
  // 创建右键菜单（链接）
  chrome.contextMenus.create({
    id: 'linkjump-analyze',
    title: 'Open in LinkJump',
    contexts: ['link']
  });
  // 创建右键菜单（选中文本）
  chrome.contextMenus.create({
    id: 'linkjump-analyze-selection',
    title: 'Analyze selection in LinkJump',
    contexts: ['selection']
  });
}

function initContextMenus() {
  chrome.contextMenus.removeAll(() => {
    // 忽略 removeAll 可能的错误（例如首次安装不存在任何菜单）
    createLinkJumpMenus();
  });
}

chrome.runtime.onInstalled.addListener(() => {
  initContextMenus();
});

chrome.runtime.onStartup.addListener(() => {
  initContextMenus();
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  // 链接右键
  if (info.menuItemId === 'linkjump-analyze' && info.linkUrl) {
    const linkjumpUrl = `${EXTENSION_BASE_URL}?q=${encodeURIComponent(info.linkUrl)}`;
    chrome.tabs.create({ url: linkjumpUrl, active: true });
    return;
  }
  // 选中文本右键
  if (info.menuItemId === 'linkjump-analyze-selection' && info.selectionText) {
    const text = info.selectionText.trim();
    if (text) {
      const linkjumpUrl = `${EXTENSION_BASE_URL}?q=${encodeURIComponent(text)}`;
      chrome.tabs.create({ url: linkjumpUrl, active: true });
    }
  }
});
