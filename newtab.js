const frame = document.getElementById('frame');
const setup = document.getElementById('setup');

document.getElementById('options-link').addEventListener('click', () => {
  chrome.runtime.openOptionsPage();
});

chrome.storage.sync.get('terminalUrl', ({ terminalUrl }) => {
  if (terminalUrl) {
    frame.src = terminalUrl;
    frame.style.display = 'block';
    setup.style.display = 'none';
  }
});
