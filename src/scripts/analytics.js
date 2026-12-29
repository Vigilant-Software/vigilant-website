// Google Analytics events for the things that tell us a visitor is interested:
// calls to action, the interactive printers, the "Try a label" preview, videos,
// phone and email links. Page views, scrolling, outbound links and PDF downloads
// are counted by Google Analytics on its own (enhanced measurement).
// Form submissions are sent from forms.js with track('generate_lead').
// Nothing personal is sent: no names, emails or form answers.

export function track(name, params = {}) {
  try { if (sessionStorage.getItem('vg_training') === '1' || localStorage.getItem('vg_team') === '1') return; } catch (e) {}
  const p = { page_path: location.pathname, ...params };
  if (typeof window.gtag === 'function') window.gtag('event', name, p);
  else if (location.hostname === 'localhost') console.debug('[analytics]', name, p);
}

const text = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) : '');
const section = (el) => {
  const s = el.closest('section, header, footer, nav, aside, form');
  if (!s) return 'page';
  if (s.tagName === 'HEADER' || s.tagName === 'NAV') return 'menu';
  if (s.tagName === 'FOOTER') return 'footer';
  const h = s.querySelector('h1, h2, h3');
  return h ? text(h).slice(0, 60) : s.className.split(' ')[0] || 'section';
};

// Calls to action, by where they point.
const CTA = [
  [/^\/trial\/?$/, 'trial'],
  [/^\/schedule-a-demo\/?$/, 'demo'],
  [/^\/iv-rules-form\/?$/, 'iv_rules_form'],
  [/^\/contact-us\/?$/, 'contact'],
];

const once = new Set();
function first(key, name, params) {
  if (once.has(key)) return;
  once.add(key);
  track(name, params);
}

// Capture phase, so we read the button before the printer redraws its screen.
document.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;

  // Links: calls to action, phone and email.
  const a = t.closest('a[href]');
  if (a) {
    const href = a.getAttribute('href') || '';
    if (href.startsWith('tel:')) return track('contact_click', { method: 'phone', location: section(a) });
    if (href.startsWith('mailto:')) return track('contact_click', { method: 'email', location: section(a) });
    let path = '';
    try {
      const u = new URL(href, location.href);
      if (u.origin === location.origin) path = u.pathname;
    } catch (err) {}
    const hit = CTA.find(([re]) => re.test(path));
    if (hit) return track('cta_click', { cta: hit[1], cta_text: text(a), location: section(a) });
  }

  const pd = t.closest('.pd');

  // OR Verify interactive printer.
  if (pd && pd.querySelector('.or-screen')) {
    first('or', 'printer_start', { printer: 'or_verify' });
    if (t.closest('[data-act="scan"]')) return track('printer_badge_scan', { printer: 'or_verify' });
    const c = t.closest('.or-item');
    if (c) return track('printer_print', { printer: 'or_verify', item: text(c), kind: 'case_set' });
    return;
  }

  // IV Verify interactive printer.
  if (pd) {
    const unit = pd.querySelector('[data-unit]')?.getAttribute('data-unit') || 'iv-verify';
    first('pd:' + unit, 'printer_start', { printer: 'iv_verify', unit });
    const cat = t.closest('.ps__cat');
    if (cat) return track('printer_category', { printer: 'iv_verify', unit, category: text(cat) });
    const item = t.closest('.ps__item');
    if (item) {
      const set = item.classList.contains('ps__item--set');
      return track('printer_print', { printer: 'iv_verify', unit, item: text(item), kind: set ? 'label_set' : 'label' });
    }
    return;
  }

  // "Try a label" preview.
  const chip = t.closest('.ltry [data-item]');
  if (chip) return track('label_preview', { item: chip.getAttribute('data-item') || text(chip) });
}, true);

// Videos on our own pages: start and finish.
document.querySelectorAll('video').forEach((v) => {
  const name = (v.currentSrc || v.querySelector('source')?.src || v.src || '').split('/').pop() || 'video';
  v.addEventListener('play', () => first('vs:' + name, 'video_start', { video: name }));
  v.addEventListener('ended', () => track('video_complete', { video: name }));
});
