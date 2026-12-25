// ============================================================
// TierBoardView — renders the S-D tier board for whichever system
// is active. High Awaken chips additionally show the evaluated
// breakpoint (e.g. "A2") so visitors never confuse the two systems.
// ============================================================
class TierBoardView {
  constructor(boardElement, characterRepository, imageResolver, pageScroller){
    this.boardElement = boardElement;
    this.pageScroller = pageScroller;
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
    this.mode = 'a0';
    this.revealTimer = null;
  }

  setMode(mode){
    this.mode = mode;
  }

  // Brings one card into view, centred under the bar, focuses it and
  // marks it for a moment: the visitor arrived from its review.
  revealCard(entryId){
    const cardElement = [...this.boardElement.querySelectorAll('.tier-card')]
      .find(card => card.dataset.entry === entryId);
    if (!cardElement) return false;
    this.pageScroller.bringBelowBar(cardElement, { center: true });
    cardElement.focus({ preventScroll: true });
    cardElement.classList.remove('is-revealed');
    void cardElement.offsetWidth;
    cardElement.classList.add('is-revealed');
    clearTimeout(this.revealTimer);
    this.revealTimer = setTimeout(() => cardElement.classList.remove('is-revealed'), 1600);
    return true;
  }

  // Entries arrive sorted by name, then breakpoint; that order is kept
  // inside each tier. An entry whose tier isn't S–D has no row to go in:
  // it is left off the board (and reported in the console) instead of
  // stopping the whole board from drawing.
  groupEntriesByTier(){
    const buckets = Object.fromEntries(GRADE_LETTERS.map(grade => [grade, []]));
    for (const entry of this.characterRepository.getEntriesForMode(this.mode)){
      if (buckets[entry.tier]) buckets[entry.tier].push(entry);
      else console.warn(`Tier board: "${entry.id}" has no S–D tier (${entry.tier}) and is not shown.`);
    }
    return buckets;
  }

  renderChip(entry){
    const character = entry.character;
    // Only a list rated per awaken level names the level on the card.
    const breakpointBadge = MODE_CONFIG[this.mode].hasAwakenLevels
      ? EvaluationMarkup.awakenBadge(entry, 'tier-card-breakpoint')
      : '';
    const isProvisional = entry.isProvisional;
    const provisionalBadge = isProvisional
      ? `<span class="tier-card-provisional" title="${escapeHtml(t(MODE_CONFIG[this.mode].provisionalTitleKey))}">${escapeHtml(t('shared.provisionalShort'))}</span>`
      : '';
    // Every badge sits in the top-right corner, stacked when there are
    // several: awaken level, then "PROV.", then "UP".
    const badges = [breakpointBadge, provisionalBadge, EvaluationMarkup.upBadge(character, 'tier-card-up')].filter(Boolean);
    const cornerBadges = badges.length > 0
      ? `<span class="tier-card-badges">${badges.join('')}</span>` : '';
    const art = this.imageResolver.renderHalfBodyArt(character, {
      className: 'tier-card-img', fallbackClass: 'tier-card-fallback'
    });
    // The tier diamond takes its colour from the row (--card-tier-color
    // in css/tier-list.css), as does the card border.
    return `
      <div class="tier-card${isProvisional ? ' is-provisional' : ''}" role="link" tabindex="0" data-entry="${escapeHtml(entry.id)}">
        ${art}
        <span class="tier-card-grade"></span>
        ${cornerBadges}
        ${EvaluationMarkup.collabMark(character, 'tier-card-collab')}
        <div class="tier-card-scrim"></div>
        <div class="tier-card-name">${escapeHtml(getDisplayName(character))}</div>
      </div>`;
  }

  renderTierRow(grade, entries){
    // An empty tier still gets its row (all five always show), with a
    // one-line message instead of a card-height gap.
    const isEmpty = entries.length === 0;
    const chipsHtml = isEmpty
      ? `<span class="tier-empty">${escapeHtml(t('tierList.emptyTier'))}</span>`
      : entries.map(entry => this.renderChip(entry)).join('');
    return `
    <div class="tier-row" data-tier="${grade}">
      <div class="tier-plaque">${grade}<small>${escapeHtml(t('shared.tier'))}</small></div>
      <div class="tier-chips${isEmpty ? ' is-empty' : ''}">${chipsHtml}</div>
    </div>`;
  }

  render(){
    const buckets = this.groupEntriesByTier();
    this.boardElement.innerHTML = GRADE_LETTERS
      .map(grade => this.renderTierRow(grade, buckets[grade]))
      .join('');
  }
}
