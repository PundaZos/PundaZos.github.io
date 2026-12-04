// ============================================================
// CharacterReviewView — builds the evaluation panel that opens under
// a row of the Characters table. One renderer serves both lists: what
// differs between A0 and High Awaken (the rating fields, the tier's
// name) comes from MODE_CONFIG and the RatingEntry, so the panel only
// ever shows what that entry actually holds.
//
//   header   — icon, name, role; the evaluated awaken (High Awaken
//              only) and the list's tier as the main verdict
//   ratings  — one card per supporting rating field of this list
//   review   — the written review exactly as stored (plus any field
//              note that says something the review doesn't)
//   related  — this character's other evaluations: the other awaken
//              levels on the High Awaken list, and the other list
//
// It only builds markup. Opening a related evaluation is handled by
// CharacterTableView, which owns the rows and the expand state.
// ============================================================
class CharacterReviewView {
  constructor(characterRepository, imageResolver){
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
  }

  // The id the panel is reachable by (the row's aria-controls).
  // "D-Ramis|A2" → "review-D-Ramis-A2".
  static getPanelId(entry){
    return `review-${entry.mode}-${entry.id.replace(/[^A-Za-z0-9_-]+/g, '-')}`;
  }

  getListName(mode){
    return t(mode === 'a0' ? 'shared.modeA0Full' : 'shared.modeHighAwakenFull');
  }

  // "D-Ramis A2" / "D-Ramis": how an evaluation is named in messages.
  getEvaluationName(entry){
    const name = getDisplayName(entry.character);
    return entry.mode === 'highAwaken' ? `${name} ${entry.awakenLabel}` : name;
  }

  // The written review, or null when there isn't one yet (missing,
  // empty, or the roster's "not yet written" placeholder).
  getReviewText(entry){
    const text = getLocalizedField(entry.data, 'review');
    if (typeof text !== 'string' || text.trim() === '') return null;
    if (entry.mode === 'a0' && entry.data.review === PLACEHOLDER_A0_REVIEW) return null;
    return text;
  }

  // Paragraphs are kept as written: a blank line starts a new
  // paragraph, a single line break stays a line break.
  renderParagraphs(text){
    return text.trim().split(/\n\s*\n/)
      .map(paragraph => `<p>${escapeHtml(paragraph.trim()).replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  renderRoles(entry){
    const roles = CharacterQuery.splitRoles(getLocalizedField(entry.data, 'role'));
    return roles.map(role => `<span class="role-part">${escapeHtml(role)}</span>`).join(' / ');
  }

  // ---------- Header ----------

  renderVerdict(entry){
    const tier = entry.tier;
    const tierLabel = escapeHtml(t(MODE_CONFIG[entry.mode].tierLabelKey));
    const isGraded = GRADE_LETTERS.includes(tier);
    const meaning = isGraded ? escapeHtml(t(GRADE_MEANING_KEY[tier])) : escapeHtml(t('shared.notRated'));
    let badge;
    if (!isGraded){
      badge = `<span class="overall-badge review-tier-badge is-unrated" aria-hidden="true">–</span>`;
    } else if (entry.isProvisional){
      badge = `<span class="overall-badge review-tier-badge is-provisional" data-grade="${tier}" title="${escapeHtml(t('shared.provisionalTitle'))}">${tier}</span>`;
    } else {
      badge = `<span class="overall-badge review-tier-badge" data-grade="${tier}">${tier}</span>`;
    }
    const provisional = entry.isProvisional && isGraded
      ? `<span class="review-verdict-prov">${escapeHtml(t('shared.provisionalShort'))}</span>` : '';
    return `
      <div class="review-verdict">
        <div class="review-verdict-text">
          <span class="review-verdict-label">${tierLabel}</span>
          <span class="review-verdict-meaning">${meaning}${provisional}</span>
        </div>
        ${badge}
      </div>`;
  }

  renderHeader(entry){
    const character = entry.character;
    const collabIcon = character.isCollab
      ? `<span class="char-name-collab" title="${escapeHtml(t('shared.collabBadge'))}">${COLLAB_ICON}</span>`
      : '';
    // Only the High Awaken list names a level: every A0 review is A0.
    const awaken = entry.mode === 'highAwaken'
      ? `<span class="awaken-badge review-awaken" data-awaken="${entry.awakenLevel}">${escapeHtml(entry.awakenLabel)}</span>`
      : '';
    return `
      <header class="review-header">
        <img class="char-avatar review-icon" src="${escapeHtml(this.imageResolver.getClosedUpIconSrc(character))}" alt="" loading="lazy" decoding="async" data-initial="${escapeHtml(this.imageResolver.getInitial(character))}">
        <div class="review-identity">
          <h2 class="review-name">${escapeHtml(getDisplayName(character))}${collabIcon}</h2>
          <p class="review-role">${this.renderRoles(entry)}</p>
        </div>
        <div class="review-badges">${awaken}${this.renderVerdict(entry)}</div>
      </header>`;
  }

  // ---------- Supporting ratings ----------

  // The picture after a rating's meaning (RATING_ICON), if this grade has
  // one in the current language. Decorative: the word says it already.
  ratingIconHtml(grade){
    const icon = RATING_ICON[grade];
    if (!icon || !icon.languages.includes(currentLanguage)) return '';
    return `<img class="rating-icon" src="${escapeHtml(icon.src)}" alt="" width="16" height="16">`;
  }

  renderRatings(entry){
    const fields = MODE_CONFIG[entry.mode].fields;
    const cards = fields.map(field => {
      const grade = entry.data[field.key];
      const label = escapeHtml(t(field.labelKey));
      if (!GRADE_LETTERS.includes(grade)){
        // A missing rating stays missing: no letter, no default.
        return `
          <div class="review-stat is-unrated">
            <dt class="review-stat-label">${label}</dt>
            <dd class="review-stat-value"><span class="review-stat-grade">–</span><span class="review-stat-meaning">${escapeHtml(t('shared.notRated'))}</span></dd>
          </div>`;
      }
      return `
        <div class="review-stat">
          <dt class="review-stat-label">${label}</dt>
          <dd class="review-stat-value"><span class="review-stat-grade" data-grade="${grade}">${grade}</span><span class="review-stat-meaning">${escapeHtml(t(RATING_MEANING_KEY[grade]))}${this.ratingIconHtml(grade)}</span></dd>
        </div>`;
    }).join('');
    return `
      <section class="review-section">
        <h3 class="review-section-title">${escapeHtml(t('review.ratingsTitle'))}</h3>
        <dl class="review-stats" style="--review-stat-count: ${fields.length}">${cards}</dl>
      </section>`;
  }

  // ---------- Written review ----------

  // A field gets its own paragraph block only when its note says
  // something different from the review (none do today, so normally
  // only the review shows). reviewText is the stored review as is.
  renderFieldNotes(entry, reviewText){
    return MODE_CONFIG[entry.mode].fields
      .filter(field => {
        const note = field.noteKey && getLocalizedField(entry.data, field.noteKey);
        return typeof note === 'string' && note.trim() !== ''
          && note !== reviewText && note !== PLACEHOLDER_A0_REVIEW;
      })
      .map(field => `
        <div class="review-note">
          <h4 class="review-note-title">${escapeHtml(t(field.labelKey))}</h4>
          <div class="review-text">${this.renderParagraphs(getLocalizedField(entry.data, field.noteKey))}</div>
        </div>`).join('');
  }

  renderReview(entry){
    const reviewText = this.getReviewText(entry);
    const title = t(entry.mode === 'a0' ? 'review.textA0' : 'review.textHighAwaken');
    const body = reviewText
      ? `<div class="review-text">${this.renderParagraphs(reviewText)}</div>`
      : `<p class="review-missing">${escapeHtml(t('review.missing'))}</p>`;
    return `
      <section class="review-section">
        <h3 class="review-section-title">${escapeHtml(title)}</h3>
        ${body}${this.renderFieldNotes(entry, getLocalizedField(entry.data, 'review'))}
      </section>`;
  }

  // ---------- Related evaluations ----------

  // A control for one High Awaken evaluation: "[A2] [C]". The one being
  // viewed is marked and isn't a button.
  renderAwakenChip(target, current, isTargetVisible){
    const tierLabel = t(MODE_CONFIG.highAwaken.tierLabelKey);
    const grade = GRADE_LETTERS.includes(target.tier) ? target.tier : null;
    const gradeBadge = grade
      ? `<span class="grade-badge" data-grade="${grade}">${grade}</span>`
      : `<span class="grade-badge is-unrated">–</span>`;
    const inner = `<span class="awaken-badge" data-awaken="${target.awakenLevel}">${escapeHtml(target.awakenLabel)}</span>${gradeBadge}`;
    const description = formatText(t('review.chipLabel'), {
      awaken: target.awakenLabel, tierLabel, grade: grade || t('shared.notRated')
    });
    if (current && target.id === current.id){
      return `<span class="review-chip is-current" aria-current="true" aria-label="${escapeHtml(`${description} — ${t('review.current')}`)}">${inner}<span class="review-chip-note" aria-hidden="true">${escapeHtml(t('review.current'))}</span></span>`;
    }
    const filteredNote = isTargetVisible ? '' : ` — ${t('review.chipFiltered')}`;
    return `<button type="button" class="review-chip${isTargetVisible ? '' : ' is-filtered'}" data-action="open-evaluation" data-target-mode="highAwaken" data-target-entry="${escapeHtml(target.id)}" aria-label="${escapeHtml(description + filteredNote)}">${inner}</button>`;
  }

  // isVisible(mode, id) says whether the current search and filters
  // would show that evaluation, so hidden targets can be marked.
  renderRelated(entry, isVisible){
    const highAwakenEntries = this.characterRepository.getEntriesForMode('highAwaken')
      .filter(candidate => candidate.character === entry.character);
    const groups = [];

    if (entry.mode === 'highAwaken'){
      // The other levels of this character (all listed, the open one marked).
      if (highAwakenEntries.length > 1){
        groups.push(`
          <div class="review-related-group">
            <h3 class="review-section-title">${escapeHtml(t('review.otherAwakens'))}</h3>
            <div class="review-chips">${highAwakenEntries.map(target => this.renderAwakenChip(target, entry, isVisible('highAwaken', target.id))).join('')}</div>
          </div>`);
      }
      const a0Entry = this.characterRepository.findEntry('a0', entry.character.name);
      if (a0Entry){
        const hidden = !isVisible('a0', a0Entry.id);
        groups.push(`
          <div class="review-related-group">
            <button type="button" class="review-link${hidden ? ' is-filtered' : ''}" data-action="open-evaluation" data-target-mode="a0" data-target-entry="${escapeHtml(a0Entry.id)}">
              <span>${escapeHtml(t('review.viewA0'))}</span>${hidden ? `<span class="visually-hidden"> — ${escapeHtml(t('review.chipFiltered'))}</span>` : ''}<span class="icon icon-arrow-right" aria-hidden="true"></span>
            </button>
          </div>`);
      }
    } else if (highAwakenEntries.length > 0){
      // From A0, every High Awaken evaluation is offered; the visitor picks.
      groups.push(`
        <div class="review-related-group">
          <h3 class="review-section-title">${escapeHtml(t('review.viewHighAwaken'))}</h3>
          <div class="review-chips">${highAwakenEntries.map(target => this.renderAwakenChip(target, null, isVisible('highAwaken', target.id))).join('')}</div>
        </div>`);
    }

    if (groups.length === 0) return '';
    return `
      <section class="review-section review-related">
        ${groups.join('')}
        <div class="review-notice" role="status"></div>
      </section>`;
  }

  // ---------- Whole panel ----------

  render(entry, isVisible, options){
    const isEntering = options && options.isEntering;
    const label = entry.mode === 'highAwaken'
      ? `${this.getEvaluationName(entry)} — ${this.getListName(entry.mode)}`
      : `${getDisplayName(entry.character)} — ${this.getListName(entry.mode)}`;
    const accent = GRADE_LETTERS.includes(entry.tier) ? entry.tier : 'none';
    return `
      <div class="char-detail" data-review-tier="${accent}">
        <article class="review-panel${isEntering ? ' is-entering' : ''}" id="${CharacterReviewView.getPanelId(entry)}" aria-label="${escapeHtml(label)}">
          ${this.renderHeader(entry)}
          ${this.renderRatings(entry)}
          ${this.renderReview(entry)}
          ${this.renderRelated(entry, isVisible)}
        </article>
      </div>`;
  }

  // Shown in a panel when the evaluation the visitor picked is hidden by
  // the current search or filters. Nothing is reset until they ask.
  renderFilteredNotice(target){
    const listName = this.getListName(target.mode);
    const message = formatText(t('review.filteredOut'), { name: this.getEvaluationName(target), list: listName });
    return `
      <div class="review-notice-body">
        <p class="review-notice-text">${escapeHtml(message)}</p>
        <button type="button" class="review-notice-button" data-action="reset-and-open" data-target-mode="${target.mode}" data-target-entry="${escapeHtml(target.id)}">${escapeHtml(t('review.resetAndOpen'))}</button>
      </div>`;
  }
}
