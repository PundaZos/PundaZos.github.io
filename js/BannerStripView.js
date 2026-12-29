// ============================================================
// BannerStripView — the "Current Banners" strip above the tier board:
// the characters who are up now, in groups (Collab, Event, Regular),
// each with their tier on the list being shown. Pressing one
// calls onSelect(mode, entryId); the app opens that review.
//   - On High Awaken a character shows every evaluated level, and
//     pressing opens the lowest (its review links to the others).
//   - A character without an evaluation on this list is still named,
//     marked "Not rated", and can't be pressed.
//   - Characters hidden by the collab setting are left out, and the
//     visitor can hide the whole strip (settings).
// With nobody to show, the strip is hidden.
// ============================================================
class BannerStripView {
  constructor(element, characterRepository, imageResolver, onSelect){
    this.element = element;
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
    this.onSelect = onSelect || function(){};
    this.mode = 'a0';
    this.element.addEventListener('click', event => this.handleClick(event));
  }

  setMode(mode){
    this.mode = mode;
  }

  handleClick(event){
    const chip = event.target.closest('button.banner-chip');
    if (chip) this.onSelect(this.mode, chip.dataset.entry);
  }

  renderRatings(entries){
    if (entries.length === 0){
      return `<span class="banner-chip-unrated">${escapeHtml(t('shared.notRated'))}</span>`;
    }
    // The awaken level is plain text here, not its usual coloured badge:
    // next to several tiers, only the tier should carry colour.
    return entries.map(entry => {
      const level = MODE_CONFIG[this.mode].hasAwakenLevels
        ? `<span class="banner-chip-level">${escapeHtml(entry.awakenLabel)}</span>` : '';
      return `<span class="banner-chip-rating">${level}${EvaluationMarkup.verdictBadge(entry)}</span>`;
    }).join('');
  }

  renderChip(character){
    const entries = this.characterRepository.getEntriesForMode(this.mode)
      .filter(entry => entry.character === character);
    const icon = this.imageResolver.renderIcon(character, {
      className: 'banner-chip-icon', fallbackClass: 'banner-chip-icon char-avatar-fallback', size: 40
    });
    const content = `
      ${icon}
      <span class="banner-chip-text">
        <span class="banner-chip-name">${escapeHtml(getDisplayName(character))}</span>
        <span class="banner-chip-ratings">${this.renderRatings(entries)}</span>
      </span>`;
    return entries.length > 0
      ? `<li><button type="button" class="banner-chip" data-entry="${escapeHtml(entries[0].id)}">${content}</button></li>`
      : `<li><div class="banner-chip is-unrated">${content}</div></li>`;
  }

  renderGroup(type){
    const characters = BannerSchedule.getCharacterNames(type)
      .map(name => this.characterRepository.findCharacter(name))
      .filter(Boolean);
    if (characters.length === 0) return '';
    return `
      <div class="banner-group">
        <h3 class="banner-group-title">${escapeHtml(t(`banner.${type}`))}</h3>
        <ul class="banner-chips">${characters.map(character => this.renderChip(character)).join('')}</ul>
      </div>`;
  }

  render(){
    const groups = BannerSchedule.types.map(type => this.renderGroup(type)).join('');
    this.element.hidden = groups === '';
    this.element.innerHTML = groups && `
      <h2 class="banner-strip-title" id="bannerStripTitle"><span class="up-badge" aria-hidden="true">${escapeHtml(t('banner.up'))}</span>${escapeHtml(t('banner.title'))}</h2>
      <div class="banner-groups">${groups}</div>`;
  }
}
