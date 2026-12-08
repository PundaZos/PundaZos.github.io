// ============================================================
// CONFIG — grading scale and the two independent rating systems.
// ============================================================
// Best first. Sorting and every S–D list (legend, tier board, filter)
// follow this order.
const GRADE_LETTERS = ['S', 'A', 'B', 'C', 'D'];
const PLACEHOLDER_A0_REVIEW = 'Placeholder — A0 review not yet written.';

// ------------------------------------------------------------
// Provisional A0 tier inference. The site's real design is that
// the final tier is always a manual editorial call — this exists
// only as a *temporary stand-in* for characters that don't have a
// real, human-set verdict yet, so the board isn't just showing an
// arbitrary placeholder letter for everyone. A character's a0.tier
// is only used directly once a0.tierIsManual is true; until then
// this function stands in with the A0 Priority grade itself, since
// that field already directly answers "is this worth pulling at
// A0" — it's not averaged with Content/Versatility, which measure
// different things. Every place that shows this marks it provisional.
//
// Characters who were never part of a ratings import at all (still
// on the original placeholder review text) skip this entirely —
// they fall back to their own a0.tier field instead, which acts as
// a simple interim placement (usually C or D) set directly in the
// roster data until real ratings exist for them.
// ------------------------------------------------------------
function hasRealA0Data(character){
  return character.a0.review !== PLACEHOLDER_A0_REVIEW;
}

function inferProvisionalA0Tier(character){
  if (!hasRealA0Data(character)) return character.a0.tier;
  return character.a0.priority;
}

function getA0Tier(character){
  return character.a0.tierIsManual ? character.a0.tier : inferProvisionalA0Tier(character);
}

function isA0TierProvisional(character){
  return !character.a0.tierIsManual;
}

// A High Awaken tier is final unless its evaluation says otherwise
// (tierIsManual: false). Unlike A0 nothing is inferred: the tier shown
// is the evaluation's own, only marked as not yet confirmed.
function isHighAwakenTierProvisional(evaluation){
  return evaluation.tierIsManual === false;
}

// When each list's evaluations were last revised, shown as "Last
// updated: …" on the Tier List and Characters pages. Write the date the
// author confirms as 'YYYY-MM-DD' (e.g. '2026-12-04'). While a value is
// null the line is hidden: the page never shows today's date instead.
const UPDATE_METADATA = {
  a0: null,
  highAwaken: null
};

const GRADE_TO_COLOR_VAR = {
  S: '--s-vivid', A: '--a-vivid', B: '--b-vivid', C: '--c-vivid', D: '--d-vivid'
};
// What a tier means as a recommendation (legend, tier filter, the
// tier badge in a review).
const GRADE_MEANING_KEY = {
  S: 'grade.excellent', A: 'grade.strong', B: 'grade.solid', C: 'grade.situational', D: 'grade.notRecommended'
};
// What a single supporting rating means (Damage / Buffs: A = Strong).
// A separate scale: it describes strength, not whether to pull.
const RATING_MEANING_KEY = {
  S: 'rating.superStrong', A: 'rating.strong', B: 'rating.average', C: 'rating.weak', D: 'rating.bricked'
};

// A small picture shown after a rating's meaning, only in the languages
// listed (the English "Bricked" gets a brick; the Chinese wording has none).
const RATING_ICON = {
  D: { src: 'db/icons/brick.png', languages: ['en'] }
};

// A0 system: "is this character worth obtaining at their first copy?"
// Note: `priority` is intentionally NOT one of the displayed fields.
// It's still stored per-character (a0.priority) and used internally
// to infer a provisional tier when no manual verdict exists yet —
// but it's not shown as its own column/section, since its only job
// is feeding the Tier List placement.
//
// Each field: key (the property in data.js), labelKey (its name in
// reviews, the tooltip and the definitions), columnLabelKey (its
// shorter table heading), descKey (what it measures) and, for A0 only,
// noteKey (an optional per-field note in data.js).
const A0_RATING_FIELDS = [
  { key: 'content', labelKey: 'field.content', columnLabelKey: 'col.content', noteKey: 'contentNote', descKey: 'fieldDesc.content' },
  { key: 'versatility', labelKey: 'field.versatility', columnLabelKey: 'col.versatility', noteKey: 'versatilityNote', descKey: 'fieldDesc.versatility' },
  { key: 'longevity', labelKey: 'field.longevity', columnLabelKey: 'col.longevity', noteKey: 'longevityNote', descKey: 'fieldDesc.longevity' }
];

// High Awaken system: "is this breakpoint worth investing more copies into?"
// Rated per breakpoint (see `highAwaken` in data.js). Like A0's
// priority, the spreadsheet's "High Awaken Priority" column isn't a
// separate field: it IS the entry's tier. Entries only carry a brief
// summary (review), so these fields have no per-field notes.
const HIGH_AWAKEN_RATING_FIELDS = [
  { key: 'damage', labelKey: 'field.damage', columnLabelKey: 'col.damage', descKey: 'fieldDesc.damage' },
  { key: 'highDifficulty', labelKey: 'field.highDifficulty', columnLabelKey: 'col.highDifficulty', descKey: 'fieldDesc.highDifficulty' },
  { key: 'costRecovery', labelKey: 'field.costRecovery', columnLabelKey: 'col.costRecovery', descKey: 'fieldDesc.costRecovery' },
  { key: 'cardCycling', labelKey: 'field.cardCycling', columnLabelKey: 'col.cardCycling', descKey: 'fieldDesc.cardCycling' }
];

// Everything that differs between the two evaluation systems lives here,
// in one place, so views can stay mode-agnostic and just read from this.
// (Values ending in Key are translation keys, see i18n.js.)
//   listNameKey      the list's full name ("A0 Tier List")
//   tierLabelKey     the overall tier's name in reviews and the tooltip
//   tierColumnKey    the same, as the table heading and the tier filter
//   hasAwakenLevels  one evaluation per awaken level (A2, A4…): adds
//                    the Awaken column, badge and filter
//   fields           the supporting ratings, in display order
//   reviewTitleKey   the written review's heading
//   explainerKey     the paragraph under each page's list switch
//   tierListCodeKey / charactersCodeKey   the small page code
//   pageTitleKeys    the browser tab's title on each page
const MODE_CONFIG = {
  a0: {
    listNameKey: 'shared.modeA0Full',
    tierLabelKey: 'shared.tierLabelA0',
    tierColumnKey: 'col.a0Tier',
    hasAwakenLevels: false,
    fields: A0_RATING_FIELDS,
    reviewTitleKey: 'review.textA0',
    explainerKey: 'explainer.a0',
    provisionalTitleKey: 'shared.provisionalTitle',
    tierListCodeKey: 'section.tierListA0',
    charactersCodeKey: 'section.charactersA0',
    pageTitleKeys: { tierList: 'pageTitle.tierListA0', characters: 'pageTitle.charactersA0' }
  },
  highAwaken: {
    listNameKey: 'shared.modeHighAwakenFull',
    tierLabelKey: 'shared.tierLabelHighAwaken',
    tierColumnKey: 'col.tier',
    hasAwakenLevels: true,
    fields: HIGH_AWAKEN_RATING_FIELDS,
    reviewTitleKey: 'review.textHighAwaken',
    explainerKey: 'explainer.highAwaken',
    provisionalTitleKey: 'shared.provisionalTitleHighAwaken',
    tierListCodeKey: 'section.tierListHighAwaken',
    charactersCodeKey: 'section.charactersHighAwaken',
    pageTitleKeys: { tierList: 'pageTitle.tierListHighAwaken', characters: 'pageTitle.charactersHighAwaken' }
  }
};
