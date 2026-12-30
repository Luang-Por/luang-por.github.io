(() => {
  'use strict';
  const reader = document.querySelector('#crescent');
  const find = selector => reader.querySelector(selector);
  const list = selector => [...reader.querySelectorAll(selector)];

  // English is an editorial guide. Keep the inscription and all recitations in Thai.
  const translations = list('[data-en]').map(node => [node, node.textContent, node.dataset.en]);
  list('.c-years b').forEach(node => {
    const digits = node.textContent.replace(/[๐-๙]/g, n => '๐๑๒๓๔๕๖๗๘๙'.indexOf(n));
    translations.push([node, node.textContent, 'BE ' + digits]);
  });
  const langButton = find('#lang-switch');
  langButton.hidden = false;
  langButton.onclick = () => {
    const english = reader.lang !== 'en';
    reader.lang = english ? 'en' : 'th';
    langButton.lang = english ? 'th' : 'en';
    langButton.textContent = english ? 'ไทย' : 'EN';
    langButton.setAttribute('aria-label', english ? 'ภาษาไทย' : 'English');
    translations.forEach(([node, thai, en]) => {
      node.textContent = english ? en : thai;
    });
  };

  // Position relative to the original 600 × 915 photograph, without image manipulation.
  const photo = find('#detail-window img');
  const spots = list('[data-point]');
  const scale = find('#scale');
  let point = spots[0];
  function focusPhoto() {
    const [x, y] = point.dataset.point.split(',').map(Number);
    const zoom = Number(scale.value);
    // At low magnification, constrain offsets and move the reticle instead.
    const xBound = 50 / zoom;
    const px = Math.max(xBound, Math.min(100 - xBound, x));
    photo.style.width = (100 * zoom) + '%';
    photo.style.transform = 'translate(-' + px + '%, -' + y + '%)';
    find('#detail-window span').style.left = (50 + (x - px) * zoom) + '%';
    find('#factor').value = zoom.toFixed(1) + '×';
  }
  spots.forEach(spot => spot.addEventListener('toggle', () => {
    if (!spot.open) return;
    point = spot;
    spots.forEach(other => { if (other !== spot) other.open = false; });
    focusPhoto();
  }));
  scale.oninput = focusPhoto;
  focusPhoto();

  const group = find('#lineage-controls');
  const modes = list('#lineage-controls button');
  function showLineage(active) {
    modes.forEach(b => {
      b.setAttribute('aria-pressed', String(active === b));
      find('#' + b.getAttribute('aria-controls')).hidden = active !== b;
    });
  }
  modes.forEach(b => { b.onclick = () => showLineage(b); });
  group.hidden = false;
  showLineage(modes[0]);

  // A manual, in-memory count only. No persistent reader or prayer history.
  const count = find('#tally-value');
  const size = find('#type-size');
  size.oninput = () => reader.style.setProperty('--verse', size.value + 'px');
  find('#tally').onclick = () => { count.value = String(Number(count.value) + 1); };
  find('#reset').onclick = () => { count.value = '0'; };
  find('.c-read-tools').hidden = false;
})();
