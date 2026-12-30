// Visitors' details are not remembered between forms: every form starts empty,
// so nobody wonders where their information is being kept. These functions stay
// so existing imports keep working; they also clear anything an older version saved.

const KEY = 'vg_contact';
try { localStorage.removeItem(KEY); } catch (e) {}

export function loadContact() { return null; }
export function clearContact() { try { localStorage.removeItem(KEY); } catch (e) {} }
export function saveContact() {}
export function prefillForm() { return false; }
