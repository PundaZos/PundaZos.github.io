// ============================================================
// Utilities
// ============================================================

// Remembered visitor preferences. Most (theme, language, collab
// toggle) use localStorage and are kept across visits. Pass
// { session: true } for ones that should only last while the tab
// is open (the search box), via sessionStorage. Storage can be
// unavailable or throw (private browsing, blocked site data,
// sandboxed previews), so failures fall back to defaults silently.
const PREFERENCE_KEY_PREFIX = 'gachaTierList.';

function getPreferenceStorage(options){
  return (options && options.session) ? sessionStorage : localStorage;
}

function loadPreference(name, options){
  try {
    return getPreferenceStorage(options).getItem(PREFERENCE_KEY_PREFIX + name);
  } catch (error) {
    return null;
  }
}

function savePreference(name, value, options){
  try {
    getPreferenceStorage(options).setItem(PREFERENCE_KEY_PREFIX + name, value);
  } catch (error) {
    // no-op: the preference just won't survive a reload here
  }
}

function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

const CHEVRON_SVG = '<svg viewBox="0 0 8 12" width="8" height="12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M1 1L6 6L1 11" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Two overlapping rings — a simple, recognizable "crossover" mark
// used to flag collaboration characters wherever their name appears.
const COLLAB_ICON_SVG = '<svg viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="7" cy="6" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="13" cy="6" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
