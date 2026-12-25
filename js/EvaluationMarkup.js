// ============================================================
// EvaluationMarkup — the small pieces every view draws the same way:
// rating letters, the overall tier (the author's verdict), awaken
// levels, roles, the collab mark and the UP badge. The table, the review panel, the
// tier board and the tooltip all build them here, so a missing
// rating, a provisional tier or a new awaken level looks and reads
// the same everywhere. Static methods only: there is no state.
//
// Every value shown is the one stored in data.js (via RatingEntry).
// Nothing here works out, rounds or defaults a grade: a missing grade
// is shown as missing ("–", "Not rated"), never as a letter.
// ============================================================
class EvaluationMarkup {
  static isGrade(value){
    return GRADE_LETTERS.includes(value);
  }

  // A rating letter. A missing rating is a dash, with "Not rated" as
  // the hover text and for screen readers: kept apart from D, since a
  // missing rating is not a bad one.
  static gradeBadge(grade, className = 'grade-badge'){
    if (!EvaluationMarkup.isGrade(grade)){
      const label = escapeHtml(t('shared.notRated'));
      return `<span class="${className} is-unrated" title="${label}"><span aria-hidden="true">–</span><span class="visually-hidden">${label}</span></span>`;
    }
    return `<span class="${className}" data-grade="${grade}">${grade}</span>`;
  }

  // The entry's overall tier as a solid badge. A provisional A0 tier
  // (no manual verdict yet) is marked as such. An unrated tier is a
  // bare dash, hidden from screen readers: where this is used, the
  // words next to it already say "Not rated".
  static verdictBadge(entry, extraClass){
    const tier = entry.tier;
    const classes = ['overall-badge', extraClass].filter(Boolean);
    if (!EvaluationMarkup.isGrade(tier)){
      return `<span class="${classes.join(' ')} is-unrated" aria-hidden="true">–</span>`;
    }
    if (entry.isProvisional){
      return `<span class="${classes.join(' ')} is-provisional" data-grade="${tier}" title="${escapeHtml(t(MODE_CONFIG[entry.mode].provisionalTitleKey))}">${tier}</span>`;
    }
    return `<span class="${classes.join(' ')}" data-grade="${tier}">${tier}</span>`;
  }

  // The verdict block of the review panel and the tooltip: the list's
  // tier name, what the tier means, then the badge. classPrefix names
  // the block's classes (review-verdict…, tt-verdict…), badgeClass the
  // badge's own; provisionalKey is the wording added to a provisional
  // tier's meaning.
  static verdictBlock(entry, { classPrefix, badgeClass, provisionalKey }){
    const tier = entry.tier;
    const isGraded = EvaluationMarkup.isGrade(tier);
    const label = escapeHtml(t(MODE_CONFIG[entry.mode].tierLabelKey));
    const meaning = escapeHtml(isGraded ? t(GRADE_MEANING_KEY[tier]) : t('shared.notRated'));
    const provisional = entry.isProvisional && isGraded
      ? `<span class="${classPrefix}-prov">${escapeHtml(t(provisionalKey))}</span>` : '';
    return `
      <div class="${classPrefix}">
        <div class="${classPrefix}-text">
          <span class="${classPrefix}-label">${label}</span>
          <span class="${classPrefix}-meaning">${meaning}${provisional}</span>
        </div>
        ${EvaluationMarkup.verdictBadge(entry, badgeClass)}
      </div>`;
  }

  // "A2": the awaken level an evaluation is for.
  static awakenBadge(entry, className = 'awaken-badge'){
    return `<span class="${className}" data-awaken="${entry.awakenLevel}">${escapeHtml(entry.awakenLabel)}</span>`;
  }

  // The role exactly as written, in the current language; spaces
  // around "/" only so a long pair can wrap onto two lines.
  static roles(data){
    return splitRoles(getLocalizedField(data, 'role'))
      .map(role => `<span class="role-part">${escapeHtml(role)}</span>`)
      .join(' / ');
  }

  // The collab mark after a collaboration character's name.
  static collabMark(character, className){
    if (!character.isCollab) return '';
    return `<span class="${className}" title="${escapeHtml(t('shared.collabBadge'))}">${COLLAB_ICON}</span>`;
  }

  // "UP": the character is on a banner now (banners.js).
  static upBadge(character, className){
    const type = BannerSchedule.getType(character);
    if (!type) return '';
    const label = escapeHtml(t(`banner.${type}Now`));
    return `<span class="up-badge ${className}" title="${label}"><span aria-hidden="true">${escapeHtml(t('banner.up'))}</span><span class="visually-hidden">${label}</span></span>`;
  }
}
