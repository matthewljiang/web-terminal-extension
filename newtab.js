document.getElementById('options-link').addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

chrome.storage.sync.get('terminalUrl', ({ terminalUrl }) => {
  if (terminalUrl) {
    window.location.replace(terminalUrl);
  }
});
