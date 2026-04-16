const urlInput = document.getElementById('url');
const saveBtn  = document.getElementById('save');
const status   = document.getElementById('status');

chrome.storage.sync.get('terminalUrl', ({ terminalUrl }) => {
  if (terminalUrl) urlInput.value = terminalUrl;
});

saveBtn.addEventListener('click', () => {
  const url = urlInput.value.trim();
  if (!url) {
    status.style.color = '#f44747';
    status.textContent = 'Please enter a URL.';
    return;
  }
  chrome.storage.sync.set({ terminalUrl: url }, () => {
    status.style.color = '#4ec9b0';
    status.textContent = 'Saved!';
    setTimeout(() => { status.textContent = ''; }, 2000);
  });
});
