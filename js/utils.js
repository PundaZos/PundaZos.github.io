// ============================================================
// Utilities
// ============================================================
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

// "DPS Carry/Support" → ["DPS Carry", "Support"]: a character with two
// roles is listed, filtered and shown under each one.
function splitRoles(roleText){
  return String(roleText || '').split('/').map(part => part.trim()).filter(Boolean);
}

// Icon markup. The drawings themselves live in db/icons/ (see .icon in
// css/base.css); these are just the elements that show them.
const CHEVRON_ICON = '<span class="icon icon-chevron-right" aria-hidden="true"></span>';

// Two overlapping rings (db/icons/collab.svg) — a simple, recognizable
// "crossover" mark used to flag collaboration characters wherever their
// name appears.
const COLLAB_ICON = '<span class="icon icon-collab" aria-hidden="true"></span>';
