// Sends the site's forms to Zoho CRM webforms.
// A form that has no Zoho webform set up yet shows a plain message instead.

const ZOHO = {
  // Zoho webform "Website - Support request" (Cases)
  support: {
    url: 'https://crm.zoho.com/crm/WebToCaseForm',
    keys: {
      xnQsjsdp: 'c543aa07ff45c31041c4260abda5b4f9da1ac43476338991c20833051592616a',
      xmIwtLD: '570767ddd2832979854e07d36b739c1362b4adc9a5594eeb40e8c6c3132b87350bd7cb226b3098c34f3a65f3d8dadbde',
      actionType: 'Q2FzZXM=',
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

const LEAD_FORMS = { demo: 'Schedule a demo', contact: 'Contact us', 'iv-rules': 'IV Rules form (trial)', 'trial-nurse': 'Nurse free trial' };

const val = (fd, k) => String(fd.get(k) || '').trim();

// Everything the person filled in, as readable lines, for the record's notes field.
function details(form, skip = []) {
  const fd = new FormData(form);
  const lines = [];
  for (const [k, v] of fd.entries()) {
    if (skip.includes(k) || typeof v !== 'string' || !v.trim()) continue;
    const el = form.querySelector(`[name="${CSS.escape(k)}"]`);
    let label = k.replace(/_/g, ' ');
    const lab = el && el.closest('label');
    if (lab) label = (lab.childNodes[0]?.textContent || label).trim();
    const fs = el && el.closest('fieldset');
    if (fs && fs.querySelector('legend')) label = fs.querySelector('legend').textContent.trim();
    lines.push(`${label}: ${v.trim()}`);
  }
  return lines.join('\n');
}

function supportPayload(form) {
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
  out.append('LEADCF30', `Sent from: ${location.pathname}\n` + details(form));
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

document.querySelectorAll('form[data-form]').forEach((form) => {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const type = form.dataset.form;
    const target = type === 'support' ? ZOHO.support : LEAD_FORMS[type] ? ZOHO.leads : null;
    const fallback = type === 'support' ? 'support@vigilantsoftware.io' : 'sales@vigilantsoftware.io';
    if (!target) {
      note(form, 'This form is not connected yet. Please email ' + fallback + '.', false);
      return;
    }
    if (!form.reportValidity()) return;
    const btn = form.querySelector('[type=submit]');
    if (btn) btn.disabled = true;
    try {
      const res = await fetch(target.url, { method: 'POST', body: type === 'support' ? supportPayload(form) : leadPayload(form, type), cache: 'no-cache' });
      const type_ = res.headers.get('Content-Type') || '';
      const data = type_.includes('application/json') ? await res.json() : null;
      if (!res.ok || (data && (data.actionsubmit === 'error_msg' || data.actionsubmit === 'captcha_error'))) throw new Error('rejected');
      form.reset();
      note(form, type === 'support' ? 'Thank you. Your request was sent and our support team will contact you.' : 'Thank you. Your request was sent and our team will contact you.', true);
    } catch (err) {
      note(form, 'Sorry, the form could not be sent. Please call 214-843-0805 or email ' + fallback + '.', false);
    } finally {
      if (btn) btn.disabled = false;
    }
  });
});
