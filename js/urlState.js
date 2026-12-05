// ============================================================
// URL <-> app-state helpers. The current page and, where it has one,
// its evaluation list live in the URL hash, so a view can be shared
// (e.g. on Discord), reloaded, and reached with Back / Forward:
//   #home
//   #tier-list/a0        #tier-list/high-awaken
//   #characters/a0       #characters/high-awaken
// Links written before "high-awaken" (…/highAwaken) still open the
// right list. Hash-only URLs never reach the server, so GitHub Pages
// serves index.html for all of them (no 404s).
// ============================================================
const TAB_TO_SLUG = { 'home-section': 'home', 'tier-list-section': 'tier-list', 'characters-section': 'characters' };
const SLUG_TO_TAB = { home: 'home-section', 'tier-list': 'tier-list-section', characters: 'characters-section' };
const MODE_TO_SLUG = { a0: 'a0', highAwaken: 'high-awaken' };
const SLUG_TO_MODE = { a0: 'a0', 'high-awaken': 'highAwaken', highAwaken: 'highAwaken' };

// Anything unrecognised falls back: an unknown page to Home, an unknown
// list to null (the page keeps the list it already shows).
function parseUrlHash(){
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return { tab: 'home-section', mode: null };
  const [slug, modeSlug] = raw.split('/');
  const tab = SLUG_TO_TAB[slug] || 'home-section';
  const mode = tab === 'home-section' ? null : (SLUG_TO_MODE[modeSlug] || null);
  return { tab, mode };
}

function buildUrlHash(tabId, mode){
  const slug = TAB_TO_SLUG[tabId] || 'home';
  return mode && MODE_TO_SLUG[mode] ? `#${slug}/${MODE_TO_SLUG[mode]}` : `#${slug}`;
}

// push: true adds a history entry (a visitor moved to another view, so
// Back returns to the previous one); otherwise the current entry is
// corrected in place (first load, or the view Back/Forward arrived at).
function writeUrlHash(tabId, mode, options){
  const hash = buildUrlHash(tabId, mode);
  const push = Boolean(options && options.push);
  // Some sandboxed embed contexts (e.g. a srcdoc iframe with an opaque
  // origin, like Claude's artifact preview) block the History API
  // entirely and throw a SecurityError here. The URL is a nice extra,
  // not core functionality, so failing silently is correct — the rest
  // of the app must keep working even where this isn't allowed.
  try {
    if (location.hash === hash) return;
    if (push) history.pushState(null, '', hash);
    else history.replaceState(null, '', hash);
  } catch (error) {
    // no-op: URL state just won't persist in this environment
  }
}
