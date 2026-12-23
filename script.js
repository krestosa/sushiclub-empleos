// Match the reference's line widths using system fonts.
const poster = document.querySelector('.poster');
function fitText() {
  const width = poster.clientWidth;
  if (!width) return;
  for (const line of document.querySelectorAll('.fit')) {
    if (line.offsetWidth) line.style.transform = 'scaleX(' + (width * Number(line.dataset.width) / 100 / line.offsetWidth) + ')';
  }
  const email = document.querySelector('.email');
  const label = email.querySelector('span');
  const icon = email.querySelector('svg');
  label.style.marginInline = '0';
  const gap = parseFloat(getComputedStyle(email).columnGap);
  const available = email.clientWidth - icon.getBoundingClientRect().width - gap - width * .045;
  const natural = label.scrollWidth;
  if (natural) {
    const scale = Math.min(1, available / natural);
    label.style.transform = 'scaleX(' + scale + ')';
    label.style.marginInline = ((natural * scale - natural) / 2) + 'px';
  }
}
fitText();
if (document.fonts) document.fonts.ready.then(fitText);
window.addEventListener('resize', fitText, { passive: true });
