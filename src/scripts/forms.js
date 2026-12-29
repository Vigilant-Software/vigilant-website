import { track } from './analytics.js';
import { saveContact, prefillForm } from './contact-memory.js';
import { guardForm, looksLikeSpam } from './spam-guard.js';
// Sends the site's forms to Zoho CRM webforms.
// A form that has no Zoho webform set up yet shows a plain message instead.

export const ZOHO = {
  // Zoho webform "Website - Support request" (Cases)
  support: {
    url: 'https://crm.zoho.com/crm/WebToCaseForm',
    keys: {
      xnQsjsdp: 'c543aa07ff45c31041c4260abda5b4f9da1ac43476338991c20833051592616a',
      xmIwtLD: '570767ddd2832979854e07d36b739c1362b4adc9a5594eeb40e8c6c3132b87350bd7cb226b3098c34f3a65f3d8dadbde',
      actionType: 'Q2FzZXM=',
    },
  },
  // Zoho webform "Website - Support request" (Support Requests module). Sends one
  // confirmation email to the customer with support@ on the same thread; it does not
  // create a Case. Until its keys are filled in, the site keeps using the Cases form above.
  supportRequests: {
    url: 'https://crm.zoho.com/crm/WebForm',
    keys: {
      xnQsjsdp: '352900370354da8951483e598c73dba047021cb16a55b9be14b50e0fcfc595fb',
      xmIwtLD: '502457874a29e5b6df830f96b471377505e52e732febf81358cfe414b2d98544c5a17931a6e48b4f1ee8a72d92102a6b',
      actionType: 'Q3VzdG9tTW9kdWxlMw==',
    },
  },
  // Zoho webform "Website - Demo, contact, trial and IV Rules" (Leads)
  leads: {
    url: 'https://crm.zoho.com/crm/WebToLeadForm',
    keys: {
      xnQsjsdp: '2e1bda515ec1c21213e2ea38ef4c2fcf38c0ecb556df553c76f049786ebf74e8',
      xmIwtLD: '63b3ddc183bb07efd4ee2e8debd23906d86508a12bfad1cd3169da8b1cac24efb696ee21dc8458b7f4b9a3a23a3b1afb',
      actionType: 'TGVhZHM=',
    },
  },
};

const LEAD_FORMS = { demo: 'Schedule a demo', contact: 'Contact us', 'iv-rules': 'IV Rules form (trial)', 'trial-nurse': 'Nurse free trial', 'label-maker': 'Label maker', 'health-system': 'Health system check' };

const THANKS = {
  support: 'Thank you. Your request was sent and our support team will contact you.',
  supportConfirm: 'Thank you. Your request was sent. A confirmation is on its way to your email, and our support team will reply on that email.',
  'trial-nurse': 'Thank you. Our team will reach out to your unit leader within one business day.',
  'label-maker': 'Thank you. We received your label, and a Vigilant specialist will contact you within one business day.',
  'health-system': 'Thank you. We will check and email you back within one business day.',
  lead: 'Thank you. We received your request, and our team will contact you within one business day. A confirmation is on its way to your email.',
};

const val = (fd, k) => String(fd.get(k) || '').trim();

// Campaign tracking: remember the first ad, email or social link that brought the visitor
// to the site (utm_ tags in the address) and the page they came from, for this visit.
const TRACK_KEY = 'vg_first_touch';
export function firstTouch() {
  let t = null;
  try { t = JSON.parse(sessionStorage.getItem(TRACK_KEY) || 'null'); } catch (e) {}
  if (!t) {
    const q = new URLSearchParams(location.search);
    t = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => { if (q.get(k)) t[k] = q.get(k).slice(0, 100); });
    if (document.referrer && !document.referrer.startsWith(location.origin)) t.referrer = document.referrer.slice(0, 250);
    t.landing = location.pathname;
    try { sessionStorage.setItem(TRACK_KEY, JSON.stringify(t)); } catch (e) {}
  }
  return t;
}
firstTouch();

// Zoho "Lead Source" from the campaign tags; anything without tags is a plain website lead.
export function leadSource(t) {
  const src = (t.utm_source || '').toLowerCase();
  const med = (t.utm_medium || '').toLowerCase();
  if (/email|newsletter/.test(med) || /email/.test(src)) return 'Email Marketing';
  if (/cpc|ppc|paid|ads?$|lead_?ad/.test(med)) return 'Ads';
  if (/facebook|instagram|meta|fb|ig/.test(src)) return /social|organic/.test(med) ? 'Social Media' : 'Facebook';
  if (/linkedin|twitter|x\.com|social/.test(src) || /social/.test(med)) return 'Social Media';
  return 'Website Lead';
}

export function trackingLines(t) {
  const lines = [];
  const camp = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].filter((k) => t[k]).map((k) => `${k.replace('utm_', '')}=${t[k]}`);
  lines.push('Campaign: ' + (camp.length ? camp.join(', ') : 'none'));
  if (t.referrer) lines.push('Came from: ' + t.referrer);
  if (t.landing) lines.push('First page: ' + t.landing);
  return lines.join('\n');
}

// "How they found us" block, the same on every form.
export function foundUs(t) {
  return 'HOW THEY FOUND US\n' + `Sent from: ${location.pathname}\nLead source: ${leadSource(t)}\n` + trackingLines(t);
}

// Everything the person filled in, as readable lines, for the record's notes field.
function fieldLines(form, names, skip = []) {
  const fd = new FormData(form);
  const lines = [];
  for (const [k, v] of fd.entries()) {
    if (k === 'agree_privacy_terms' || k === 'company_website') continue;
    if (names && !names.includes(k)) continue;
    if (skip.includes(k) || typeof v !== 'string' || !v.trim()) continue;
    const el = form.querySelector(`[name="${CSS.escape(k)}"]`);
    let label = k.replace(/_/g, ' ');
    const lab = el && el.closest('label');
    if (lab) label = (lab.childNodes[0]?.textContent || label).trim();
    const fs = el && el.closest('fieldset');
    if (fs && fs.querySelector('legend')) label = fs.querySelector('legend').textContent.trim();
    if (SHORT[k]) label = SHORT[k];
    else if (/^if_other_please_specify/.test(k)) label = label + ' (other)';
    lines.push(`${label}: ${v.trim()}`);
  }
  return lines;
}

// Shorter labels for long questions, so the alert stays readable.
const SHORT = {
  generic: 'Generic name only',
  favs: 'Favorites list document',
  cont: 'Continuous infusions',
  hospital_unit_name: 'Units',
  unit: 'Unit type',
  label_details: 'Label',
  anything_else: 'Wants added',
};

function details(form, skip = []) {
  const lines = fieldLines(form, null, skip);
  if (new FormData(form).get('agree_privacy_terms')) lines.push('Agreed to Privacy Policy and Terms of Service: yes');
  return lines.join('\n');
}

// Groups each form's answers under headings, so the team alert reads in sections.
// Name, email, phone, hospital and title are left out here: they have their own Zoho fields.
const SECTIONS = {
  'iv-rules': [
    ['UNITS AND PRINTERS', ['hospital_unit_name', 'number_of_printers', 'unit']],
    ['IV CHANGE RULES', ['cont', 'if_other_please_specify', 'inter', 'if_other_please_specify_2', 'art', 'if_other_please_specify_3', 'tpn', 'if_other_please_specify_4', 'lip', 'if_other_please_specify_5', 'ins', 'if_other_please_specify_6', 'feed', 'if_other_please_specify_7', 'ett', 'if_other_please_specify_8', 'other_notes_or_exceptions']],
    ['LABEL PREFERENCES', ['generic', 'favs']],
    ['SHIPPING', ['ship_to_the_attention_of', 'shipping_address']],
  ],
  'trial-nurse': [['NURSE WHO SENT IT', ['your_name', 'your_email_address', 'a_personal_note_from_you']]],
  'label-maker': [['THE LABEL THEY MADE', ['label_details']], ['WHAT THEY WANT ADDED', ['anything_else']]],
};

function sectionedDetails(form, type) {
  const m = LEAD_MAP[type] || {};
  const contactFields = [m.name, m.company, m.email, m.phone, m.title].filter(Boolean);
  const used = [...contactFields];
  const blocks = [];
  (SECTIONS[type] || []).forEach(([title, names]) => {
    used.push(...names);
    const lines = fieldLines(form, names);
    if (lines.length) blocks.push(title + '\n' + lines.join('\n'));
  });
  const rest = fieldLines(form, null, used);
  if (rest.length) blocks.push('WHAT THEY SENT\n' + rest.join('\n'));
  return blocks;
}

const useSupportRequests = () => Object.values(ZOHO.supportRequests.keys).every(Boolean);

function supportRequestPayload(form) {
  const fd = new FormData(form);
  const sn = val(fd, 'printer_serial_number');
  const issue = val(fd, 'issue');
  const name = val(fd, 'name');
  const out = new FormData();
  Object.entries(ZOHO.supportRequests.keys).forEach(([k, v]) => out.append(k, v));
  out.append('zc_gad', '');
  out.append('returnURL', 'null');
  out.append('aG9uZXlwb3Q', '');
  out.append('NAME', `${issue || 'Support'} - S/N ${sn} - ${name}`);
  out.append('Email', val(fd, 'email'));
  out.append('COBJ3CF7', name);
  out.append('COBJ3CF1', val(fd, 'hospital'));
  out.append('COBJ3CF3', val(fd, 'units'));
  out.append('COBJ3CF2', issue || 'Not given');
  out.append('COBJ3CF5', sn);
  out.append('COBJ3CF4', val(fd, 'phone'));
  out.append('COBJ3CF6', val(fd, 'describe_the_issue') || 'Not given');
  return out;
}

function supportPayload(form) {
  if (useSupportRequests()) return supportRequestPayload(form);
  const fd = new FormData(form);
  const sn = val(fd, 'printer_serial_number');
  const issue = val(fd, 'issue');
  const out = new FormData();
  Object.entries(ZOHO.support.keys).forEach(([k, v]) => out.append(k, v));
  out.append('zc_gad', '');
  out.append('returnURL', 'null');
  out.append('aG9uZXlwb3Q', '');
  out.append('Subject', `Website support request${issue ? ': ' + issue : ''} (S/N ${sn})`);
  out.append('Status', 'In Progress');
  out.append('Case Origin', 'Web');
  out.append('Reported By', val(fd, 'name'));
  out.append('Email', val(fd, 'email'));
  out.append('Phone', val(fd, 'phone'));
  out.append('CASECF11', sn);
  out.append('Description', details(form, ['printer_serial_number', 'name', 'phone', 'email']));
  return out;
}

// Which fields on each site form hold the lead's name, organization, email, phone and title.
const LEAD_MAP = {
  demo: { name: 'full_name', company: 'hospital_or_company', email: 'email_address', phone: 'phone', title: 'job_title_or_department' },
  contact: { name: 'name', email: 'email', phone: 'phone' },
  'iv-rules': { name: 'name', company: 'hospital', email: 'email_address', phone: 'phone' },
  // The nurse nominates their unit leader: the leader becomes the lead, the nurse's details go in the notes.
  'trial-nurse': { name: 'unit_leader_s_name', email: 'unit_leader_s_email_address' },
  'label-maker': { name: 'name', company: 'hospital', email: 'email', title: 'role' },
  'health-system': { email: 'work_email' },
};

function leadPayload(form, type) {
  const fd = new FormData(form);
  const m = LEAD_MAP[type] || {};
  const full = m.name ? val(fd, m.name) : '';
  const parts = full.split(/\s+/).filter(Boolean);
  const last = parts.length > 1 ? parts.pop() : parts[0] || 'Website visitor';
  const out = new FormData();
  Object.entries(ZOHO.leads.keys).forEach(([k, v]) => out.append(k, v));
  out.append('zc_gad', '');
  out.append('returnURL', 'null');
  out.append('aG9uZXlwb3Q', '');
  out.append('Company', (m.company && val(fd, m.company)) || 'Not given (website form)');
  out.append('Last Name', last);
  out.append('First Name', parts.length ? parts.join(' ') : '');
  out.append('Email', m.email ? val(fd, m.email) : '');
  out.append('Designation', m.title ? val(fd, m.title) : '');
  out.append('LEADCF14', m.phone ? val(fd, m.phone) : '');
  out.append('LEADCF29', LEAD_FORMS[type]);
  const t = firstTouch();
  const agreed = new FormData(form).get('agree_privacy_terms') ? '\nAgreed to Privacy Policy and Terms of Service: yes' : '';
  out.append('LEADCF30', [...sectionedDetails(form, type), foundUs(t) + agreed].join('\n\n'));
  return out;
}

function note(form, text, ok) {
  let n = form.querySelector('.form-note');
  if (!n) {
    n = document.createElement('p');
    n.className = 'form-note';
    n.setAttribute('role', 'status');
    form.appendChild(n);
  }
  n.textContent = text;
  n.dataset.ok = ok ? 'true' : 'false';
}

document.querySelectorAll('form[data-form]:not([data-form="email-me"])').forEach((form) => {
  prefillForm(form);
  guardForm(form);
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const type = form.dataset.form;
    const target = type === 'support' ? (useSupportRequests() ? ZOHO.supportRequests : ZOHO.support) : LEAD_FORMS[type] ? ZOHO.leads : null;
    const fallback = type === 'support' ? 'support@vigilantsoftware.io' : 'sales@vigilantsoftware.io';
    if (!target) {
      note(form, 'This form is not connected yet. Please email ' + fallback + '.', false);
      return;
    }
    if (!form.reportValidity()) return;
    if (looksLikeSpam(form)) {
      form.reset();
      note(form, THANKS[type] || THANKS.lead, true);
      return;
    }
    const btn = form.querySelector('[type=submit]');
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(target.url, { method: 'POST', body: type === 'support' ? supportPayload(form) : leadPayload(form, type), cache: 'no-cache' });
      const type_ = res.headers.get('Content-Type') || '';
      const data = type_.includes('application/json') ? await res.json() : null;
      if (!res.ok || (data && (data.actionsubmit === 'error_msg' || data.actionsubmit === 'captcha_error'))) throw new Error('rejected');
      if (type !== 'support') saveContact(form);
      form.reset();
      if (type === 'support') track('support_request', { form: 'support' });
      else track('generate_lead', { form: type, lead_source: leadSource(firstTouch()) });
      note(form, type === 'support' && useSupportRequests() ? THANKS.supportConfirm : THANKS[type] || THANKS.lead, true);
    } catch (err) {
      note(form, 'Sorry, the form could not be sent. Please call ' + (type === 'support' ? '(720) 250-8449' : '214-843-0805') + ' or email ' + fallback + '.', false);
    } finally {
      if (btn) btn.disabled = false;
    }
  });
});
