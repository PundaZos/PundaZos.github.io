// ============================================================
// Utilities
// ============================================================
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
}

// Icon markup. The drawings themselves live in db/icons/ (see .icon in
// style.css); these are just the elements that show them.
const CHEVRON_ICON = '<span class="icon icon-chevron-right" aria-hidden="true"></span>';

// Two overlapping rings (db/icons/collab.svg) — a simple, recognizable
// "crossover" mark used to flag collaboration characters wherever their
// name appears.
const COLLAB_ICON = '<span class="icon icon-collab" aria-hidden="true"></span>';
