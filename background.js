chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'clearCache' && request.url) {
    const url = new URL(request.url);
    const origin = url.origin;

    chrome.browsingData.remove({
      origins: [origin]
    }, {
      "cache": true,
      "cacheStorage": true,
      "cookies": true,
      "fileSystems": true,
      "indexedDB": true,
      "localStorage": true,
      "serviceWorkers": true,
      "webSQL": true
    }, () => {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icon.png',
        title: 'Cache Cleared',
        message: `Cache cleared for ${origin}`
      }, () => {
        chrome.tabs.create({ url: 'chrome://net-internals/#hsts' });
      });
    });
  }
});
