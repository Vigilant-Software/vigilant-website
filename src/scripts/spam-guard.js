// Stops most automated spam on the website forms without a captcha.
// 1. A hidden "website" box people never see. Bots that fill in every box fill it in.
// 2. A person has to click or type in the form, at least 2 seconds after the page opens.
// When either check fails, the visitor sees the normal thank-you, but nothing is sent to Zoho.

const TRAP = 'company_website';

export function guardForm(form) {
  if (!form || form.querySelector(`input[name="${TRAP}"]`)) return;
  const wrap = document.createElement('div');
  wrap.setAttribute('aria-hidden', 'true');
  wrap.style.cssText = 'position:absolute;left:-10000px;top:auto;width:1px;height:1px;overflow:hidden';
  const input = document.createElement('input');
  input.type = 'text';
  input.name = TRAP;
  input.tabIndex = -1;
  input.autocomplete = 'off';
  wrap.appendChild(input);
  form.appendChild(wrap);
  form.dataset.t0 = String(Date.now());
  const touched = () => { form.dataset.touched = '1'; };
  ['focusin', 'input', 'pointerdown', 'keydown'].forEach((ev) => form.addEventListener(ev, touched));
}

// True when the submission looks automated. Also keeps the hidden box out of what is sent.
export function looksLikeSpam(form) {
  const trap = form.querySelector(`input[name="${TRAP}"]`);
  const filled = !!(trap && trap.value.trim());
  if (trap) trap.disabled = true;
  const t0 = Number(form.dataset.t0 || 0);
  const tooFast = !form.dataset.touched || Date.now() - t0 < 2000;
  return filled || tooFast;
}
