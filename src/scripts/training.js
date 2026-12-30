// Training mode: a guided tour of the website for the Vigilant team.
// Turn it on by opening any page with ?training at the end of the address,
// for example https://vigilantsoftware.io/?training
// While it's on, forms and Email me this are practice only: nothing is sent to
// Zoho and no clicks are counted in Google Analytics. "Exit training" turns it off.

const KEY = 'vg_training';
const STEP = 'vg_training_step';

function store(k, v) {
  try { if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {}
}
function read(k) {
  try { return sessionStorage.getItem(k); } catch (e) { return null; }
}

export function trainingOn() {
  if (/[?&]training\b/.test(location.search)) store(KEY, '1');
  return read(KEY) === '1';
}

// Each step: the page it's on, what to point at, and what to show the person.
const STEPS = [
  { path: '/', el: '.site-header', title: 'The header stays with you',
    say: 'Scroll down: the menu, Schedule a demo and the free trial stay at the top of every page.' },
  { path: '/', el: '.hc-open', title: 'Is my hospital using Vigilant?',
    say: 'One field: work email. It creates a Zoho lead marked "Health system check". The team checks Zoho and emails back within one business day whether their hospital or health system already uses Vigilant.' },
  { path: '/', el: '.explore-btn', title: 'Three solutions',
    say: 'IV Verify for ICU lines, OR Verify for anesthesia syringes, and ED, PACU and Med-Surg. Each Explore button opens its page.' },
  { path: '/', el: '.ltry', title: 'Try a label',
    say: 'Pick an item such as a dressing or a tube feed and the label preview updates with the change date. "Email me this label" sends it to their inbox.' },
  { path: '/', el: '.qnav', scrollFirst: 900, title: 'The jump bar',
    say: 'After a short scroll, a gray bar appears at the bottom. Its green buttons jump between solutions; the arrow goes back to the top.' },
  { path: '/our-solutions/intensive-care-units/', el: '#label', title: 'The interactive IV printer',
    say: 'Show the yellow "Tap the screen" cue. Tap the screen, pick a category, then a medication: the label prints with the date hung and the change date. Point out "On your unit, just scan the drug", then the note that change rules and labels are set up for each hospital.' },
  { path: '/our-solutions/intensive-care-units/cardiovascular-icu/', el: '.pd-card', title: 'The Open Heart set (CVICU)',
    say: 'On the printer tap Misc/Other, then Open Heart: 9 labels print in one go. Use the left and right arrows (or the label names) to flip through them, then show "Email me this" under the label.' },
  { path: '/our-solutions/intensive-care-units/', el: '.pd-ctas', title: 'After the print',
    say: 'Right under the printed label: the free 30-day trial, book a demo, and "Email me" for the label they just printed.' },
  { path: '/our-solutions/intensive-care-units/', el: '#units', title: 'Unit pages',
    say: 'Nine ICU pages (CVICU, NICU, burn and more). Each has its own labels on the printer. On a unit page, the jump bar lists all nine units.' },
  { path: '/our-solutions/intensive-care-units/', el: '#resources', title: 'Brochures, case studies and videos',
    say: 'Open a group to see the files. Every row has an "Email me" button, so a nurse can send a brochure to herself or her manager.' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '#print-a-case', title: 'The OR Verify printer',
    say: 'Scan the badge, choose a case type, and the whole syringe label set prints. "Email me" sends that case set.' },
  { path: '/our-solutions/ed-pacu-and-med-surg/', el: '#top', title: 'ED, PACU and Med-Surg',
    say: 'The page for faster-moving units, with its own jump bar to the sections and the other solutions.' },
  { path: '/trial/', el: '#top', title: 'The free 30-day trial',
    say: 'Two paths: a nurse can ask her manager for a trial, and a manager can send the IV Rules form so we set the printer up with the unit\'s own rules.' },
  { path: '/schedule-a-demo/', el: 'form[data-form="demo"]', title: 'Practice the demo form',
    say: 'Fill it in and press the button. In training nothing is sent. On the real site this creates a Zoho lead and the team gets an alert.' },
  { path: '/schedule-a-demo/', el: '.site-footer__co', title: 'Email me this website',
    say: 'In the footer of every page. Try it: in training it shows what would happen instead of sending.' },
  { path: null, el: null, title: 'Behind the scenes: where each form goes',
    say: ['Schedule a demo, IV Rules, Contact us, Nurse trial and Email me this each create a lead in Zoho CRM. The Web Form field on the lead says which form it was.',
      'Every new website lead starts with Jessica as Lead Owner until someone claims it.',
      'Only Email me this emails the visitor automatically (the link, from Jessica\'s email). The other forms show a thank-you message on the page.',
      'The support form sends the customer a confirmation email with support@ on the same thread, so the tech team replies there. It is saved in Zoho Support Requests, not as a lead or a case: the tech team creates the case.'] },
  { path: null, el: null, title: 'The team alert email',
    say: ['Within a minute, inside sales, outside sales, Jeff, Fox and Edielyn get "New website lead: [form] from [hospital] - please review".',
      'It has an "Open this lead in Zoho CRM" button and shows the form, what was requested, name, title, hospital, email, phone and the details they sent, including the page they were on and how they found us.'] },
  { path: null, el: null, title: 'Who takes the lead',
    say: ['Hospital or state in your territory: change Lead Owner to yourself in Zoho, then reply all to the alert saying it is your lead.',
      'No hospital name: search the lead\'s email domain (like @hospitalname.org) in Zoho to find the hospital and territory.',
      'Personal email (Gmail, Yahoo): anyone can take it. Reply all to say you are taking it.'] },
  { path: null, el: null, title: 'What to do in Zoho',
    say: ['Schedule a demo: convert the lead to a deal at Qualifying.',
      'IV Rules form (trial request): convert the lead to a deal at Trial Approval.',
      'Contact us: keep it as a lead and follow up.',
      'Email me this: search their email in your inbox and Zoho first, then follow up within 2 business days. No calls unless they gave a phone number.',
      'Spam or fake: delete the record.',
      'Always convert the lead (never create a separate deal), and give every lead a next step with a date.'] },
  { path: null, el: null, title: 'Already in Zoho? Check Awaiting Leads',
    say: ['If someone who is already a lead fills in a form, Zoho holds it under Leads > Actions > Awaiting Leads.',
      'No alert goes out, and an Email me this visitor gets no email, until someone approves it. Inside sales checks Awaiting Leads once a day.'] },
  { path: null, el: null, title: 'Day 2 and Day 7 reminders',
    say: ['For Email me this leads, whoever owns the lead gets a reminder email 2 business days and 5 business days (about a week) after the request.',
      'Each reminder has an "Open the follow-up draft" button that opens a ready-to-send email to the lead, plus a button to open the lead in Zoho. Review it, then send it from your own email.',
      'Nurses get a version that helps them share it with their unit manager.',
      'If no one changes the Lead Owner, the reminders go to Jessica, who follows up and introduces the territory\'s outside sales rep once she learns the hospital.',
      'Skip a reminder if you are already talking with the lead.'] },
];

// "What's new" list: each item opens its page and points at the feature.
const NEW_DATE = 'Dec 29 to 30';
// What's new: walked through one at a time, like the steps.
const WHATS_NEW = [
  { path: '/our-solutions/intensive-care-units/', el: '.hc-open', title: '"Is my hospital using Vigilant?" button',
    say: 'Top of every product and unit page, in place of the big Schedule a demo button (Schedule a demo is still in the menu). One field, work email: it creates a Zoho lead and the team replies within one business day.' },
  { path: '/our-solutions/intensive-care-units/', el: '.pd-tryme', title: 'Yellow "Tap the screen" cue',
    say: 'Bounces above the interactive printer until the first tap, so visitors know the printer works.' },
  { path: '/our-solutions/intensive-care-units/', el: '.pd-scan', title: '"On your unit, just scan the drug"',
    say: 'Under the printer: on the unit, scanning the medication barcode prints the label. The touchscreen is for anything without a barcode.' },
  { path: '/our-solutions/intensive-care-units/cardiovascular-icu/', el: '.pd-card', title: 'Open Heart set (CVICU)',
    say: 'Tap Misc/Other, then Open Heart: 9 labels print in one go. Flip through them with the arrows, then show "Email me this".' },
  { path: '/our-solutions/intensive-care-units/', el: '#label', title: 'New page order',
    say: 'IV Verify, OR Verify and ED pages now go: results, then the interactive printer, then the blue demo section.' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '#customize', title: 'OR Verify: customized to your department',
    say: 'New section on the drugs and concentrations, case sets, label colors and wording, and sheet sizes we set up for each anesthesia department.' },
  { path: '/our-solutions/intensive-care-units/', el: '.qnav', scrollFirst: 900, title: 'Jump bar restyled',
    say: 'Now says "Jump to", with white buttons. Only the page you are on is green; buttons turn green when you hover.' },
  { path: '/label-maker/', el: '[data-nav="Customization"]', title: 'Customization menu and label maker',
    say: "Piedad's label maker is under Customization in the menu: build a sample IV Verify label and send it to us." },
  { path: '/trial/', el: '#how-the-trial-works', title: 'How the trial works',
    say: 'Now on the free trial page, right under the two choices (nurse or department leader).' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '#print-a-case .pd-tryme', title: 'OR Verify: fully customizable printer',
    say: 'The OR printer now says it is fully customizable, has the yellow "Tap the screen" cue, and its 2D barcodes take the label color.' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '.or-roll', title: 'OR Verify: real case sets on Small and Medium rolls',
    say: 'Each case prints its own drugs on its own label type (for example Small D or Medium A), with the colors of that label stock. Small has 9 cases over 3 pages, Medium has 10; use the arrows on the screen to see more.' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '.or-syr', title: 'OR Verify: see a label on a syringe',
    say: 'Point at or tap any label on the printed sheet and it shows on the syringe below the printer.' },
  { path: '/our-solutions/anesthesia-syringe-labels/', el: '#how', title: 'How it works: shorter, right after the demo section',
    say: 'On IV Verify, OR Verify, ED and every unit page, How it works now sits right after the demo or trial section and is compact. OR Verify starts with getting started: we work with your anesthesia lead and ship the printers ready to use.' },
  { path: null, el: null, title: 'Forms start empty',
    say: 'Forms no longer fill in what a visitor typed before, and nothing is kept in their browser.' },
  { path: null, el: null, title: 'Still in progress',
    say: ['"Is my hospital using Vigilant?" team alert and two reply emails.',
      'Label maker emails: customer copy plus team alert, like Email me this.',
      'Tracking which section people reach before they leave or send a form.'] },
];
// Ideas raised in meetings that we can't do, and why.
const NOT_MADE = [
  { title: 'See labels people make but don\'t send', who: 'Fox (via Piedad, Dec 18)',
    say: 'We can count how many times someone makes a label without sending it, but not who made it. The website only learns who someone is when they send the form.' },
];
const TABS = { steps: STEPS, new: WHATS_NEW };

function css() {
  const s = document.createElement('style');
  s.textContent = `
.vgt{position:fixed;left:16px;bottom:84px;z-index:60;width:min(350px,calc(100vw - 32px));background:#fff;color:#0B2540;border-radius:14px;box-shadow:0 12px 36px rgba(11,37,64,.28);border-top:5px solid #72A93D;font:15px/1.5 'Open Sans',Arial,sans-serif}
.vgt__in{padding:14px 16px 16px}
.vgt__k{font-size:12px;font-weight:700;color:#3F7A1F;display:flex;justify-content:space-between;gap:8px}
.vgt__k button{all:unset;cursor:pointer;color:#5B6B7D;font-weight:700}
.vgt h2{font:700 18px/1.25 Poppins,Arial,sans-serif;margin:6px 0 6px;color:#013F6B}
.vgt p{margin:0 0 12px}
.vgt ul{margin:0 0 12px;padding-left:18px;font-size:14px}.vgt li{margin:0 0 6px}
.vgt__body{max-height:46vh;overflow:auto}
.vgt__bar{height:5px;background:#E9EDF1;border-radius:3px;margin:0 0 12px;overflow:hidden}
.vgt__bar i{display:block;height:100%;background:#72A93D}
.vgt__row{display:flex;gap:8px;flex-wrap:wrap}
.vgt__row button{font:700 14px 'Open Sans',Arial,sans-serif;border-radius:8px;padding:9px 14px;cursor:pointer;border:2px solid #026CB5;background:#fff;color:#026CB5}
.vgt__row .go{background:#026CB5;color:#fff}
.vgt.is-min .vgt__in,.vgt.is-min .vgt__tabs{display:none}
.vgt__bar2{display:flex;align-items:center;gap:8px;padding:8px 10px 8px 12px;background:#F2F6F9;border-radius:10px 10px 0 0;cursor:move;user-select:none;touch-action:none}
.vgt.is-min .vgt__bar2{border-radius:10px}
.vgt__grip{color:#9AA7B4;letter-spacing:-3px;font-size:14px}
.vgt__name{font:700 13px 'Open Sans',Arial,sans-serif;color:#3F7A1F;flex:1}
.vgt__icons{display:flex;gap:4px}
.vgt__icons button{all:unset;cursor:pointer;font:700 13px 'Open Sans',Arial,sans-serif;color:#44505C;padding:3px 7px;border-radius:6px;min-width:14px;text-align:center}
.vgt__icons button:hover{background:#E1E8EF}
.vgt__tabs{display:flex;gap:4px;padding:8px 12px 0;border-bottom:1px solid #E9EDF1}
.vgt__tabs button{all:unset;cursor:pointer;font:700 13px 'Open Sans',Arial,sans-serif;color:#5B6B7D;padding:6px 8px 8px;border-bottom:3px solid transparent}
.vgt__tabs button[aria-selected=true]{color:#013F6B;border-bottom-color:#72A93D}
.vgt.is-drag{opacity:.92;box-shadow:0 18px 44px rgba(11,37,64,.35)}
.vgt-wn{list-style:none;padding:0!important;margin:0 0 12px!important}.vgt-wn li{border-top:1px solid #E9EDF1;padding:8px 0}.vgt-wn b{display:block;font-size:14px}.vgt-wn span{display:block;font-size:13px;color:#44505C;margin:2px 0 6px}.vgt-wn button{font:700 13px 'Open Sans',Arial,sans-serif;border:2px solid #026CB5;background:#fff;color:#026CB5;border-radius:8px;padding:5px 10px;cursor:pointer}
.vgt h3{font:700 14px Poppins,Arial,sans-serif;color:#013F6B;margin:12px 0 4px}
.vgt-hl{outline:4px solid #72A93D!important;outline-offset:6px;border-radius:6px;animation:vgtp 1.6s ease-out 2}
@keyframes vgtp{0%{box-shadow:0 0 0 0 rgba(114,169,61,.6)}100%{box-shadow:0 0 0 18px rgba(114,169,61,0)}}
.vgt-flag{position:fixed;top:0;left:0;right:0;z-index:61;background:#72A93D;color:#fff;text-align:center;font:700 13px/1 'Open Sans',Arial,sans-serif;padding:6px}
.vgt-em{border:0;padding:0;border-radius:14px;width:min(980px,calc(100vw - 24px));max-height:calc(100vh - 40px);box-shadow:0 24px 60px rgba(11,37,64,.35);font:14px/1.5 'Open Sans',Arial,sans-serif;color:#0B2540}
.vgt-em::backdrop{background:rgba(11,37,64,.55)}
.vgt-em__top{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;padding:14px 18px;background:#EEF6E6;border-bottom:1px solid #D7E6C8}
.vgt-em__top button{all:unset;cursor:pointer;font-size:18px;color:#44505C;padding:0 4px}
.vgt-em__tabs{display:flex;gap:6px;padding:10px 18px 0;border-bottom:1px solid #E9EDF1}
.vgt-em__tabs button{all:unset;cursor:pointer;font-weight:700;color:#5B6B7D;padding:6px 10px 9px;border-bottom:3px solid transparent}
.vgt-em__tabs button[aria-selected=true]{color:#013F6B;border-bottom-color:#72A93D}
.vgt-em__img{overflow:auto;max-height:calc(100vh - 170px);background:#E9EDF1}
.vgt-em__img img{display:block;width:100%;height:auto}
.vgt-toast{position:fixed;left:50%;top:44px;transform:translateX(-50%);z-index:62;background:#013F6B;color:#fff;padding:12px 16px;border-radius:10px;max-width:min(460px,calc(100vw - 32px));font:14px/1.45 'Open Sans',Arial,sans-serif;box-shadow:0 10px 30px rgba(11,37,64,.3)}
@media(max-width:600px){.vgt{left:8px;right:8px;width:auto;bottom:76px}}
@media(prefers-reduced-motion:reduce){.vgt-hl{animation:none}}`;
  document.head.appendChild(s);
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'vgt-toast';
  t.setAttribute('role', 'status');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 6000);
}

// Practice mode: stop every form from sending while training is on.
function practiceForms() {
  window.addEventListener('submit', (e) => {
    if (read(KEY) !== '1') return;
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || !form.matches('form[data-form]')) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const type = form.dataset.form;
    if (type === 'email-me') {
      const dlg = form.closest('dialog');
      if (dlg && dlg.open) dlg.close();
      showEmails();
    } else {
      toast('Practice only: nothing was sent. On the real site this creates a Zoho lead and the team gets an alert.');
    }
  }, true);
}

// After a practice "Email me this": show both real emails, with notes on what to point out.
function showEmails() {
  const d = document.createElement('dialog');
  d.className = 'vgt-em';
  d.setAttribute('aria-label', 'What happens after Email me this');
  d.innerHTML = `<div class="vgt-em__top"><div><b>Practice only: nothing was sent.</b> On the real site, two emails go out within a minute:</div><button type="button" data-x aria-label="Close">&#10005;</button></div>
<div class="vgt-em__tabs" role="tablist"><button type="button" role="tab" data-v="customer" aria-selected="true">What the customer gets</button><button type="button" role="tab" data-v="team" aria-selected="false">What our team gets</button></div>
<div class="vgt-em__img"><img alt="" width="1500" height="1089"></div>`;
  const img = d.querySelector('img');
  const show = (v) => {
    img.src = '/images/training/email-me-' + v + '.webp';
    img.alt = v === 'customer' ? 'The email the visitor receives, with notes' : 'The alert email our sales team receives, with notes';
    d.querySelectorAll('[data-v]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.v === v)));
  };
  d.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (e.target === d || (b && b.hasAttribute('data-x'))) { d.close(); d.remove(); return; }
    if (b && b.dataset.v) show(b.dataset.v);
  });
  document.body.appendChild(d);
  show('customer');
  d.showModal();
}

function highlight(sel, scrollFirst) {
  document.querySelectorAll('.vgt-hl').forEach((x) => x.classList.remove('vgt-hl'));
  if (!sel) return;
  const go = () => {
    const el = document.querySelector(sel);
    if (!el) return;
    if (!scrollFirst) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.classList.add('vgt-hl');
  };
  if (scrollFirst) { window.scrollTo({ top: scrollFirst, behavior: 'smooth' }); setTimeout(go, 700); }
  else go();
}

function samePage(path) {
  return path && location.pathname.replace(/\/+$/, '/') === path;
}

function panel() {
  let tab = read('vg_training_tab') || 'steps';
  if (!TABS[tab] && tab !== 'cut') tab = 'steps';
  const pos = { steps: parseInt(read(STEP) || '0', 10) || 0, new: parseInt(read('vg_training_new') || '0', 10) || 0 };
  const box = document.createElement('aside');
  box.className = 'vgt';
  box.setAttribute('aria-label', 'Website training guide');
  document.body.appendChild(box);
  const flag = document.createElement('div');
  flag.className = 'vgt-flag';
  flag.textContent = 'Training mode: practice only, nothing is sent';
  document.body.appendChild(flag);
  if (read('vg_training_min') === '1') box.classList.add('is-min');
  try { const p = JSON.parse(read('vg_training_xy') || 'null'); if (p) { box.style.left = p.x + 'px'; box.style.top = p.y + 'px'; box.style.bottom = 'auto'; } } catch (e) {}

  const list = () => TABS[tab];
  const save = () => { store('vg_training_tab', tab); store(STEP, String(pos.steps)); store('vg_training_new', String(pos.new)); };

  const render = (point) => {
    const min = box.classList.contains('is-min');
    const head = `<div class="vgt__bar2" data-drag="1"><span class="vgt__grip" aria-hidden="true">&#8942;&#8942;</span><span class="vgt__name">Website training</span><span class="vgt__icons"><button type="button" data-a="notes" title="Sticky notes on or off">${notesOn() ? 'Notes on' : 'Notes off'}</button><button type="button" data-a="min" aria-label="${min ? 'Maximize' : 'Minimize'}" title="${min ? 'Maximize' : 'Minimize'}">${min ? '&#9634;' : '&#8212;'}</button><button type="button" data-a="exit" aria-label="Exit training" title="Exit training">&#10005;</button></span></div>
<div class="vgt__tabs" role="tablist"><button type="button" role="tab" data-t="steps" aria-selected="${tab === 'steps'}">Steps</button><button type="button" role="tab" data-t="new" aria-selected="${tab === 'new'}">What's new</button><button type="button" role="tab" data-t="cut" aria-selected="${tab === 'cut'}">Didn't make the cut</button></div>`;
    if (tab === 'cut') {
      box.innerHTML = head + `<div class="vgt__in"><div class="vgt__body"><h2>Didn't make the cut, and why</h2><ul class="vgt-wn"></ul></div></div>`;
      const ul = box.querySelector('.vgt-wn');
      NOT_MADE.forEach((w) => { const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = w.title; const who = document.createElement('span'); who.textContent = 'Asked by ' + w.who; const sp = document.createElement('span'); sp.textContent = w.say; li.append(b, who, sp); ul.appendChild(li); });
      return;
    }
    const L2 = list();
    const i = Math.min(Math.max(pos[tab], 0), L2.length - 1);
    pos[tab] = i;
    const s = L2[i];
    const here = s.path === null || samePage(s.path);
    const label = tab === 'new' ? `What's new (${NEW_DATE}) · ${i + 1} of ${L2.length}` : `Step ${i + 1} of ${L2.length}`;
    box.innerHTML = head + `<div class="vgt__in"><div class="vgt__k">${label}</div>
<div class="vgt__body"><h2></h2><p></p><div class="vgt__bar"><i style="width:${Math.round(((i + 1) / L2.length) * 100)}%"></i></div>
<div class="vgt__row">${i > 0 ? '<button type="button" data-a="back">Back</button>' : ''}${here ? (s.el ? '<button type="button" data-a="show">Show me</button>' : '') : '<button type="button" class="go" data-a="open">Open this page</button>'}${i < L2.length - 1 ? '<button type="button" class="go" data-a="next">Next</button>' : '<button type="button" class="go" data-a="restart">Start over</button>'}</div></div></div>`;
    box.querySelector('h2').textContent = s.title;
    const p = box.querySelector('p');
    if (Array.isArray(s.say)) { const ul = document.createElement('ul'); s.say.forEach((t) => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); }); p.replaceWith(ul); }
    else p.textContent = s.say;
    if (here && point) highlight(s.el, s.scrollFirst);
  };

  const go = (n) => {
    pos[tab] = n;
    save();
    const s = list()[n];
    if (s.path && !samePage(s.path)) { location.href = s.path; return; }
    render(true);
  };

  box.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;
    if (btn.dataset.t) { tab = btn.dataset.t; save(); box.classList.remove('is-min'); store('vg_training_min', null); if (tab === 'cut') render(false); else go(pos[tab] || 0); return; }
    const a = btn.dataset.a;
    if (a === 'next') go(pos[tab] + 1);
    else if (a === 'back') go(pos[tab] - 1);
    else if (a === 'restart') go(0);
    else if (a === 'show') { const s = list()[pos[tab]]; highlight(s.el, s.scrollFirst); }
    else if (a === 'open') location.href = list()[pos[tab]].path;
    else if (a === 'notes') { store(NKEY, notesOn() ? '0' : '1'); drawNotes(); render(false); }
    else if (a === 'min') { box.classList.toggle('is-min'); store('vg_training_min', box.classList.contains('is-min') ? '1' : null); render(false); }
    else if (a === 'exit') { store(KEY, null); store(STEP, null); store('vg_training_tab', null); store('vg_training_new', null); box.remove(); flag.remove(); document.querySelectorAll('.vgn').forEach((n) => n.remove()); document.querySelectorAll('.vgt-hl').forEach((x) => x.classList.remove('vgt-hl')); toast('Training mode is off. Forms send for real again.'); }
  });

  // Drag the guide by its top bar to move it anywhere on the screen.
  let drag = null;
  box.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('[data-drag]') || e.target.closest('button')) return;
    const r = box.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    box.setPointerCapture(e.pointerId);
    box.classList.add('is-drag');
  });
  box.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const x = Math.max(0, Math.min(e.clientX - drag.dx, window.innerWidth - box.offsetWidth));
    const y = Math.max(28, Math.min(e.clientY - drag.dy, window.innerHeight - 60));
    box.style.left = x + 'px'; box.style.top = y + 'px'; box.style.bottom = 'auto'; box.style.right = 'auto';
  });
  const end = () => { if (!drag) return; drag = null; box.classList.remove('is-drag'); store('vg_training_xy', JSON.stringify({ x: parseInt(box.style.left, 10), y: parseInt(box.style.top, 10) })); };
  box.addEventListener('pointerup', end);
  box.addEventListener('pointercancel', end);

  render(true);
}


// Sticky notes: yellow notes pinned next to the features to demo on each page.
const NOTES = [
  { path: /^\/$/, el: '.hc-open', t: 'Is my hospital using Vigilant?', b: 'Work email only. Team checks Zoho and replies in 1 business day.' },
  { path: /^\/$/, el: '.ltry', t: 'Try a label', b: 'Pick an item, then show "Email me this label".' },
  { path: /^\/our-solutions\/(intensive-care-units|anesthesia-syringe-labels|ed-pacu-and-med-surg)\//, el: '.hc-open', t: 'Is my hospital using Vigilant?', b: 'Replaces the big demo button. Creates a lead; team replies in 1 day.' },
  { path: /^\/our-solutions\/intensive-care-units\//, el: '.pd-tryme', t: 'Interactive printer', b: 'Yellow cue bounces until first tap. Tap, pick a category, then an item.' },
  { path: /^\/our-solutions\/intensive-care-units\//, el: '.pd-scan', t: 'Scan the drug', b: 'On the unit they scan; the screen is the backup.' },
  { path: /^\/our-solutions\/intensive-care-units\/cardiovascular-icu\//, el: '.pd-card', t: 'Open Heart set', b: 'Misc/Other > Open Heart: 9 labels. Flip with the arrows. Then Email me this.' },
  { path: /^\/our-solutions\/intensive-care-units\/$/, el: '.pd-card', t: 'Email me this label', b: 'Under the printed label. Customer gets it; team gets an alert.' },
  { path: /^\/our-solutions\/intensive-care-units\/$/, el: '#resources', t: 'Resources', b: 'Every file has "Email me".' },
  { path: /^\/our-solutions\/anesthesia-syringe-labels\//, el: '#print-a-case', t: 'OR Verify printer', b: 'Scan badge, pick a case, whole set prints.' },
  { path: /^\/our-solutions\/anesthesia-syringe-labels\//, el: '#customize', t: 'New: customized', b: 'Drugs, case sets, colors, sheet sizes.' },
  { path: /./, el: '.nav-dd--custom, [data-nav="Customization"]', t: 'New menu', b: 'Customization > label maker.' },
];
const NKEY = 'vg_training_notes';
function notesOn() { return read(NKEY) !== '0'; }
function drawNotes() {
  document.querySelectorAll('.vgn').forEach((n) => n.remove());
  if (!notesOn()) return;
  const p = location.pathname;
  let k = 0;
  NOTES.forEach((n) => {
    if (!n.path.test(p)) return;
    const el = document.querySelector(n.el);
    if (!el || !el.getClientRects().length) return;
    const r = el.getBoundingClientRect();
    const d = document.createElement('div');
    d.className = 'vgn' + (k % 2 ? ' vgn--b' : '');
    d.setAttribute('role', 'note');
    k += 1;
    const t = document.createElement('b'); t.textContent = k + '. ' + n.t;
    const b = document.createElement('span'); b.textContent = n.b;
    d.append(t, b);
    document.body.appendChild(d);
    const w = d.offsetWidth, h = d.offsetHeight;
    let left = r.left + window.scrollX + Math.min(24, r.width / 2);
    left = Math.max(8, Math.min(left, document.documentElement.clientWidth - w - 8));
    let top = r.top + window.scrollY - h - 14;
    if (top < 60) { top = r.bottom + window.scrollY + 14; d.classList.add('vgn--below'); }
    d.style.left = left + 'px';
    d.style.top = top + 'px';
  });
  [...document.querySelectorAll('.vgn')].sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top))
    .forEach((n, j) => { const t = n.querySelector('b'); t.textContent = (j + 1) + '. ' + t.textContent.replace(/^\d+\. /, ''); });
}
function notesCss() {
  const s = document.createElement('style');
  s.textContent = `.vgn{position:absolute;z-index:55;width:210px;background:#FFE680;color:#3B2F00;padding:10px 12px 12px;border-radius:2px;box-shadow:2px 6px 14px rgba(0,0,0,.22);font:13px/1.4 'Open Sans',Arial,sans-serif;transform:rotate(-1.5deg);pointer-events:none}
.vgn--b{transform:rotate(1.5deg)}
.vgn b{display:block;font-size:14px;margin-bottom:3px}
.vgn::after{content:"";position:absolute;left:22px;bottom:-12px;border:12px solid transparent;border-top-color:#FFE680;border-bottom:0}
.vgn--below::after{bottom:auto;top:-12px;border-top-color:transparent;border-bottom:12px solid #FFE680}
@media print{.vgn{display:none}}`;
  document.head.appendChild(s);
}
function startNotes() {
  notesCss();
  const redraw = () => requestAnimationFrame(drawNotes);
  window.addEventListener('load', redraw);
  window.addEventListener('resize', redraw);
  setTimeout(redraw, 400);
  setTimeout(redraw, 1500);
}

if (trainingOn()) {
  css();
  practiceForms();
  startNotes();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', panel);
  else panel();
}