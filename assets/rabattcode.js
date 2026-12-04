(() => {
  const button = document.querySelector('.rabattcode-button');
  const code = document.querySelector('#eurogreen-code');
  const status = document.querySelector('.rabattcode-status');
  if (!button || !code || !status) return;
  button.hidden = false;
  function selectCode() {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    return selection;
  }
  button.addEventListener('click', async () => {
    const value = code.textContent.trim();
    status.textContent = '';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Zwischenablage nicht verfügbar');
      await navigator.clipboard.writeText(value);
      status.textContent = 'Code kopiert: ' + value;
    } catch {
      const selection = selectCode();
      try {
        if (!document.execCommand('copy')) throw new Error('Kopieren nicht verfügbar');
        selection.removeAllRanges();
        status.textContent = 'Code kopiert: ' + value;
      } catch {
        status.textContent = 'Automatisch kopieren nicht möglich. Der Code ist markiert und kann manuell kopiert werden.';
      }
    }
  });
})();
