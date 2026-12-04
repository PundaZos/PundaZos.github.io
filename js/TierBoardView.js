// ============================================================
// TierBoardView — renders the S-D tier board for whichever system
// is active. High Awaken chips additionally show the evaluated
// breakpoint (e.g. "A2") so visitors never confuse the two systems.
// ============================================================
class TierBoardView {
  constructor(boardElement, characterRepository, imageResolver){
    this.boardElement = boardElement;
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
    this.mode = 'a0';
  }

  setMode(mode){
    this.mode = mode;
  }

  // Entries arrive sorted by name, then breakpoint; that order is kept
  // inside each tier.
  groupEntriesByTier(){
    const buckets = { S: [], A: [], B: [], C: [], D: [] };
    for (const entry of this.characterRepository.getEntriesForMode(this.mode)){
      buckets[entry.tier].push(entry);
    }
    return buckets;
  }

  renderChip(entry){
    const character = entry.character;
    const artSrc = this.imageResolver.getHalfBodyArtSrc(character);
    const initial = this.imageResolver.getInitial(character);
    const breakpointBadge = this.mode === 'highAwaken'
      ? `<span class="tier-card-breakpoint" data-awaken="${entry.awakenLevel}">${escapeHtml(entry.awakenLabel)}</span>`
      : '';
    const isProvisional = entry.isProvisional;
    const provisionalClass = isProvisional ? ' is-provisional' : '';
    const provisionalBadge = isProvisional
      ? `<span class="tier-card-provisional" title="${escapeHtml(t('shared.provisionalTitle'))}">${escapeHtml(t('shared.provisionalShort'))}</span>`
      : '';
    const collabIcon = character.isCollab
      ? `<span class="tier-card-collab" title="${escapeHtml(t('shared.collabBadge'))}">${COLLAB_ICON}</span>`
      : '';
    // The tier diamond takes its colour from the row (--card-tier-color
    // in style.css), as does the card border.
    return `
      <div class="tier-card${provisionalClass}" tabindex="0" data-entry="${escapeHtml(entry.id)}">
        <img class="tier-card-img" src="${escapeHtml(artSrc)}" alt="" loading="lazy" decoding="async" data-initial="${escapeHtml(initial)}">
        <span class="tier-card-grade"></span>
        ${breakpointBadge}
        ${provisionalBadge}
        ${collabIcon}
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

  attachAvatarFallbacks(){
    this.boardElement.querySelectorAll('img.tier-card-img').forEach(imageElement => {
      imageElement.addEventListener('error', () => {
        const fallback = document.createElement('div');
        fallback.className = 'tier-card-fallback';
        fallback.textContent = imageElement.dataset.initial;
        imageElement.replaceWith(fallback);
      }, { once: true });
    });
  }

  render(){
    const buckets = this.groupEntriesByTier();
    this.boardElement.innerHTML = GRADE_LETTERS
      .map(grade => this.renderTierRow(grade, buckets[grade]))
      .join('');
    this.attachAvatarFallbacks();
  }
}
