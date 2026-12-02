(() => {
  const video = document.getElementById('garden-video');
  const button = document.querySelector('.video-toggle');
  if (!video || !button) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const source = video.querySelector('source');
  video.muted = true;
  video.controls = false;
  button.hidden = false;
  function label() {
    button.textContent = video.paused ? 'Video abspielen' : 'Pause';
    button.setAttribute('aria-label', video.paused ? 'Gartenvideo abspielen' : 'Gartenvideo pausieren');
  }
  function prepare() {
    if (!source.hasAttribute('src')) {
      source.src = source.dataset.src;
      video.load();
    }
  }
  function play() {
    prepare();
    video.play().catch(label);
  }
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  button.addEventListener('click', () => {
    if (video.paused) play(); else video.pause();
  });
  reduced.addEventListener('change', () => { if (reduced.matches) video.pause(); });
  label();
  if (!reduced.matches) play();
})();