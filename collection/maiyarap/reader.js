(() => {
  'use strict';
  const main = document.getElementById('maiyarap');
  const one = selector => main.querySelector(selector);
  const all = selector => [...main.querySelectorAll(selector)];
  const press = (button, active) => button.setAttribute('aria-pressed', String(active));
  function choose(buttons, current) {
    for (const button of buttons) press(button, current === button);
  }

  const languages = all('[data-lang]');
  const alt = one('#mr-photo img').alt;
  for (const button of languages) {
    button.addEventListener('click', () => {
      main.lang = button.dataset.lang;
      choose(languages, button);
      for (const img of all('img[src="Maiyarap_Silver.jpg"]')) {
        img.alt = main.lang === 'en' ?
          'A cylindrical amulet inside a clear case with metal end caps, lying diagonally on red cloth.' : alt;
      }
    });
  }

  const options = all('[data-pick]');
  const metals = all('.mr-strips article');
  function pick(button) {
    choose(options, button);
    const mode = button.dataset.pick;
    for (const metal of metals) metal.hidden = mode !== 'all' && metal.id !== 'mr-' + mode;
  }
  for (const button of options) button.addEventListener('click', () => pick(button));
  pick(options[0]);

  const verse = one('.mr-verse');
  const lines = all('[data-line]');
  const previous = one('#mr-prev');
  const next = one('#mr-next');
  let position = 0;
  function showLine(index) {
    position = Math.max(0, Math.min(lines.length - 1, index));
    const single = verse.classList.contains('mr-single');
    one('.mr-pagination').hidden = !single;
    lines.forEach((line, i) => { line.hidden = single && position !== i; });
    previous.disabled = position === 0;
    next.disabled = position === lines.length - 1;
    one('#mr-place').value = (position + 1) + ' / ' + lines.length;
  }
  function toggle(selector, className) {
    const button = one(selector);
    button.addEventListener('click', () => {
      press(button, verse.classList.toggle(className));
      showLine(position);
    });
  }
  toggle('#mr-step', 'mr-single');
  toggle('#mr-big', 'mr-large');
  toggle('#mr-mark', 'mr-highlight');
  previous.addEventListener('click', () => showLine(position - 1));
  next.addEventListener('click', () => showLine(position + 1));

  const audio = one('audio');
  for (const button of all('[data-seek]')) {
    button.disabled = true;
    audio.addEventListener('loadedmetadata', () => { button.disabled = !Number.isFinite(audio.duration); });
    button.addEventListener('click', () => {
      if (!Number.isFinite(audio.duration)) return;
      audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + Number(button.dataset.seek)));
    });
  }
  const speed = one('#mr-speed');
  speed.addEventListener('change', () => { audio.defaultPlaybackRate = audio.playbackRate = Number(speed.value); });
  const page = one('#mr-page');
  page.addEventListener('change', () => { one('#mr-pdf').hash = 'page=' + page.value; });

  const dialog = one('#mr-zoom');
  const zoom = one('dialog input');
  const frame = one('.mr-window');
  const detail = one('.mr-window img');
  function setZoom() {
    const x = (frame.scrollLeft + frame.clientWidth / 2) / frame.scrollWidth;
    const y = (frame.scrollTop + frame.clientHeight / 2) / frame.scrollHeight;
    detail.style.width = zoom.value + '%';
    one('dialog output').value = zoom.value + '%';
    frame.scrollLeft = x * frame.scrollWidth - frame.clientWidth / 2;
    frame.scrollTop = y * frame.scrollHeight - frame.clientHeight / 2;
  }
  one('#mr-photo').addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    zoom.value = 100;
    setZoom();
  });
  zoom.addEventListener('input', setZoom);
  all('[data-interactive]').forEach(control => { control.hidden = false; });
})();
