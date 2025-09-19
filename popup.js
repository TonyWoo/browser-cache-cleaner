document.getElementById('clearCache').addEventListener('click', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0]) {
      chrome.runtime.sendMessage({ action: 'clearCache', url: tabs[0].url });
      window.close();
    }
  });
});
