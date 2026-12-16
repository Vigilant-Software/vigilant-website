// Remembers the details a visitor typed into one of our forms (email, name, role,
// hospital, phone) in their own browser, so the next form they open is already
// filled in. Nothing is sent anywhere by this file. The details are kept for
// 30 days, and every filled-in form shows "Not you? Clear" for shared computers.

const KEY = 'vg_contact';
const DAYS = 30;

// Which field on each form holds each detail.
const FIELDS = {
  demo: { email: 'email_address', name: 'full_name', hospital: 'hospital_or_company', role: 'job_title_or_department', phone: 'phone' },
  'iv-rules': { email: 'email_address', name: 'name', hospital: 'hospital', phone: 'phone' },
  contact: { email: 'email', name: 'name', phone: 'phone' },
  'trial-nurse': { email: 'your_email_address', name: 'your_name' },
  'email-me': { email: 'email', role: 'role', hospital: 'hospital' },
};

export function loadContact() {
  try {
    const c = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!c || !c.saved || Date.now() - c.saved > DAYS * 864e5) return null;
    return c;
  } catch (e) {
    return null;
  }
}

export function clearContact() {
  try { localStorage.removeItem(KEY); } catch (e) {}
}

export function saveContact(form) {
  const map = FIELDS[form.dataset.form];
  if (!map) return;
  const prev = loadContact() || {};
  const next = { ...prev };
  Object.entries(map).forEach(([k, name]) => {
    const el = form.elements.namedItem(name);
    const v = el && typeof el.value === 'string' ? el.value.trim() : '';
    if (v) next[k] = v.slice(0, 120);
  });
  if (!next.email) return;
  next.saved = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (e) {}
}

// Fill the empty fields of a form from what the visitor gave us before.
export function prefillForm(form) {
  const map = FIELDS[form.dataset.form];
  const c = loadContact();
  if (!map || !c) return false;
  const filled = [];
  Object.entries(map).forEach(([k, name]) => {
    const el = form.elements.namedItem(name);
    if (!el || !c[k] || (el.value && el.value.trim())) return;
    if (el.tagName === 'SELECT' && ![...el.options].some((o) => o.value === c[k])) return;
    el.value = c[k];
    filled.push(el);
  });
  if (!filled.length) return false;
  let bar = form.querySelector('.prefill-note');
  if (!bar) {
    bar = document.createElement('p');
    bar.className = 'prefill-note';
    bar.innerHTML = '<span></span> <button type="button">Not you? Clear</button>';
    form.prepend(bar);
  }
  bar.querySelector('span').textContent = `We filled in what you gave us earlier${c.email ? ' (' + c.email + ')' : ''}.`;
  bar.querySelector('button').onclick = () => {
    clearContact();
    filled.forEach((el) => { el.value = ''; });
    bar.remove();
    filled[0] && filled[0].focus();
  };
  return true;
}
