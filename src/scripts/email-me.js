// "Email me this" buttons: on the interactive printers, the "Try a label" preview,
// videos, brochures and the footer. Each opens a short form (work email required,
// role and hospital optional) that creates a Zoho lead. Zoho then emails the
// visitor the link (a workflow on Web Form = "Email me this").
import { track } from './analytics.js';
import { ZOHO, firstTouch, leadSource, foundUs } from './forms.js';
import { saveContact, prefillForm } from './contact-memory.js';
import { guardForm, looksLikeSpam } from './spam-guard.js';

// Zoho webform field names for the requested item and its link, used by the
// "Email me this" email template. Both also go in Web Form Details.
const ZOHO_ITEM_FIELD = 'LEADCF31'; // Requested Item
const ZOHO_LINK_FIELD = 'LEADCF32'; // Requested Link

const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>';
const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
const abs = (href) => new URL(href, location.href).href;
const pageLink = (id) => location.origin + location.pathname + (id ? '#' + id : '');

function button(label, cls = '') {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'em-btn ' + cls;
  b.innerHTML = ICON + '<span></span>';
  b.querySelector('span').textContent = label;
  return b;
}

// item = what they asked for, kind = label set / video / brochure / website, link = where it lives.
function wire(b, get) {
  b.addEventListener('click', () => open(get()));
  return b;
}

const dlg = document.querySelector('.em-dlg');
const form = dlg && dlg.querySelector('form');
let current = null;

function open(req) {
  if (!dlg) return;
  current = req;
  dlg.querySelector('.em-title').textContent = 'Email me this ' + req.kind;
  dlg.querySelector('.em-item').textContent = req.item;
  const st = dlg.querySelector('.em-status');
  st.textContent = '';
  form.querySelector('.em-send').hidden = false;
  form.querySelector('.prefill-note')?.remove();
  prefillForm(form);
  dlg.showModal();
  const email = form.elements.namedItem('email');
  (email.value ? form.querySelector('.em-send') : email).focus();
  track('email_me_open', { kind: req.kind, item: req.item.slice(0, 80) });
}

function payload(req) {
  const fd = new FormData(form);
  const v = (k) => String(fd.get(k) || '').trim();
  const t = firstTouch();
  const out = new FormData();
  Object.entries(ZOHO.leads.keys).forEach(([k, val]) => out.append(k, val));
  out.append('zc_gad', '');
  out.append('returnURL', 'null');
  out.append('aG9uZXlwb3Q', '');
  out.append('Company', v('hospital') || 'Not given (website form)');
  out.append('Last Name', 'Website visitor');
  out.append('First Name', '');
  out.append('Email', v('email'));
  out.append('Designation', v('role'));
  out.append('LEADCF14', '');
  out.append('LEADCF29', 'Email me this');
  if (ZOHO_ITEM_FIELD) out.append(ZOHO_ITEM_FIELD, req.item);
  if (ZOHO_LINK_FIELD) out.append(ZOHO_LINK_FIELD, req.link);
  out.append('LEADCF30', [
    `WHAT THEY ASKED FOR\nItem: ${req.item} (${req.kind})\nLink: ${req.link}`,
    foundUs(t),
  ].join('\n\n'));
  return out;
}

if (dlg) {
  guardForm(form);
  dlg.querySelector('[data-em-close]').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const st = dlg.querySelector('.em-status');
    if (!form.reportValidity()) return;
    if (looksLikeSpam(form)) {
      form.reset();
      st.dataset.ok = 'true';
      st.textContent = 'Sent. Check your inbox in a few minutes.';
      return;
    }
    const send = form.querySelector('.em-send');
    send.disabled = true;
    try {
      const res = await fetch(ZOHO.leads.url, { method: 'POST', body: payload(current), cache: 'no-cache' });
      const ct = res.headers.get('Content-Type') || '';
      const data = ct.includes('application/json') ? await res.json() : null;
      if (!res.ok || (data && (data.actionsubmit === 'error_msg' || data.actionsubmit === 'captcha_error'))) throw new Error('rejected');
      saveContact(form);
      track('generate_lead', { form: 'email_me', kind: current.kind, lead_source: leadSource(firstTouch()) });
      st.dataset.ok = 'true';
      st.textContent = 'Sent. Check your inbox in a few minutes.';
      send.hidden = true;
    } catch (err) {
      st.dataset.ok = 'false';
      st.textContent = 'Sorry, that did not go through. Please email sales@vigilantsoftware.io.';
    } finally {
      send.disabled = false;
    }
  });

  // IV printer: the label or label set printed last.
  document.querySelectorAll('.pd-ctas:not(#print-a-case .pd-ctas)').forEach((ctas) => {
    const sec = ctas.closest('section');
    let last = null;
    const b = button('Email me this label');
    sec.addEventListener('click', (e) => {
      const it = e.target.closest && e.target.closest('.ps__item');
      if (!it) return;
      last = clean(it.textContent) + (it.classList.contains('ps__item--set') ? ' label set' : ' label');
      b.querySelector('span').textContent = `Email me the ${last}`;
    }, true);
    // The link prints the same label again when the visitor opens the email.
    const printLink = () => {
      const key = sec.querySelector('.pd-printer')?.dataset.lastPrint;
      return key ? location.origin + location.pathname + '?print=' + encodeURIComponent(key) + (sec.id ? '#' + sec.id : '') : pageLink(sec.id);
    };
    ctas.appendChild(wire(b, () => ({ item: last || 'IV Verify label examples', kind: last && / set$/.test(last) ? 'label set' : 'label', link: printLink() })));
  });

  // OR printer: the case set printed last.
  document.querySelectorAll('#print-a-case .pd-ctas').forEach((ctas) => {
    const sec = ctas.closest('section');
    let last = null;
    const b = button('Email me this case set');
    sec.addEventListener('click', (e) => {
      const it = e.target.closest && e.target.closest('.or-item');
      if (!it) return;
      last = clean(it.textContent);
      b.querySelector('span').textContent = `Email me the ${last} case set`;
    }, true);
    ctas.appendChild(wire(b, () => ({ item: last ? `${last} case set` : 'OR Verify case set examples', kind: 'case set', link: pageLink(sec.id) })));
  });

  // "Try a label" preview.
  document.querySelectorAll('.ltry__cta').forEach((cta) => {
    const root = cta.closest('.ltry');
    const sec = cta.closest('section');
    const b = button('Email me this label');
    b.style.alignSelf = 'flex-start';
    cta.after(wire(b, () => ({ item: `${clean(root.querySelector('.ltry__title').textContent)} label`, kind: 'label', link: pageLink(sec && sec.id) })));
  });

  // Product-page resources (brochures, case studies, videos).
  const kindOf = (s) => (/video/i.test(s) ? 'video' : /case/i.test(s) ? 'case study' : /guide|education|instruction/i.test(s) ? 'guide' : 'brochure');
  document.querySelectorAll('.racc__rows li').forEach((li) => {
    const a = li.querySelector('a.racc__row');
    if (!a) return;
    li.classList.add('em-li');
    const title = clean(a.querySelector('b')?.textContent);
    const group = li.closest('details')?.querySelector('.racc__t')?.textContent || '';
    const kind = kindOf(a.querySelector('.racc__btn')?.textContent + ' ' + group);
    const b = button('Email me', 'em-btn--sm');
    b.setAttribute('aria-label', new RegExp(kind + '$', 'i').test(title) ? `Email me the ${title}` : `Email me the ${title} ${kind}`);
    li.appendChild(wire(b, () => ({ item: title, kind, link: abs(a.href) })));
  });

  // Resource cards (resources and clinician resources pages).
  document.querySelectorAll('main a.res').forEach((a) => {
    const wrap = document.createElement('div');
    wrap.className = 'em-res';
    a.replaceWith(wrap);
    wrap.appendChild(a);
    const title = clean(a.querySelector('b')?.textContent);
    const kind = kindOf((a.querySelector('i')?.textContent || '') + ' ' + (a.querySelector('u')?.textContent || ''));
    const b = button('Email me this ' + kind, 'em-btn--sm');
    wrap.appendChild(wire(b, () => ({ item: title, kind, link: abs(a.href) })));
  });

  // Videos played on the page.
  document.querySelectorAll('main video').forEach((v) => {
    const sec = v.closest('section');
    const h = sec && sec.querySelector('h2, h3');
    const title = clean(h && h.textContent) || 'Vigilant video';
    const b = button('Email me this video', 'em-btn--sm');
    b.style.marginTop = '10px';
    v.after(wire(b, () => ({ item: title, kind: 'video', link: pageLink(sec && sec.id) })));
  });

  // Footer: the whole website.
  const co = document.querySelector('.site-footer__co');
  if (co) co.appendChild(wire(button('Email me this website', 'em-btn--foot'), () => ({ item: 'Vigilant website: IV Verify, OR Verify, resources and the free trial', kind: 'website', link: location.origin + '/' })));
}
