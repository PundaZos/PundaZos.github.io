// ============================================================
// CardTooltipController — the evaluation card that follows the
// cursor (or keyboard focus) over a tier-board character card.
// One renderer for both lists, built from MODE_CONFIG:
//   1. identity: close-up icon, name, role, awaken level (High Awaken)
//   2. the list's overall tier (the author's verdict), with its meaning
//   3. the supporting ratings for that list
//   4. how to open the character's full review, worded for the way the
//      visitor reached the card (opening it is TierCardActivationController's
//      job; isShowingFor() tells it whether a card's tooltip is open)
// The top accent takes the overall tier's colour (data-tier).
// ============================================================
class CardTooltipController {
  constructor(tooltipElement, boardElement, characterRepository, imageResolver){
    this.tooltipElement = tooltipElement;
    this.boardElement = boardElement;
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
    this.mode = 'a0';
    this.cursorOffset = 16;
    this.viewportMargin = 12;
    // Crossing the gap between two cards doesn't close and reopen the
    // tooltip: the close waits this long, and a card entered meanwhile
    // just swaps the content in place.
    this.closeDelay = 60;
    this.closeTimer = null;
    this.activeCard = null;
    // How the visitor reached the card ('mouse', 'touch' or 'keyboard'),
    // so the tooltip names the right action.
    this.inputType = 'mouse';

    boardElement.addEventListener('mouseover', event => this.handlePointerEnter(event));
    boardElement.addEventListener('mousemove', event => this.handlePointerMove(event));
    boardElement.addEventListener('mouseout', event => this.handlePointerLeave(event));
    boardElement.addEventListener('focusin', event => this.handleFocusEnter(event));
    boardElement.addEventListener('focusout', event => this.handleFocusLeave(event));
    boardElement.addEventListener('pointerover', event => this.noteInput(event));
    boardElement.addEventListener('pointerdown', event => this.noteInput(event));
    // Escape dismisses the tooltip without moving focus.
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && this.isVisible()) this.hide();
    });
    // On a touch screen the tooltip stays open after a tap (the browser
    // reports the "mouse" leaving at once) until the next tap outside a
    // card, or a scroll moves the card away from it.
    document.addEventListener('pointerdown', event => {
      if (event.pointerType === 'touch' && this.isVisible() && !this.findCard(event.target)) this.hide();
    });
    // A keyboard-opened tooltip follows its card as the page scrolls.
    window.addEventListener('scroll', () => {
      if (!this.isVisible()) return;
      if (this.inputType === 'touch') this.hide();
      else if (this.inputType === 'keyboard' && this.activeCard) this.positionAtCard(this.activeCard);
    }, { passive: true });
  }

  // A new list (or a re-render for a language change) replaces every
  // card, so any open tooltip is stale.
  setMode(mode){
    this.mode = mode;
    this.hide();
  }

  findCard(eventTarget){
    return eventTarget && eventTarget.closest ? eventTarget.closest('.tier-card') : null;
  }

  // ---------- Content ----------

  renderHeader(entry){
    const character = entry.character;
    // Only a list rated per awaken level names the level.
    const awaken = MODE_CONFIG[this.mode].hasAwakenLevels
      ? EvaluationMarkup.awakenBadge(entry, 'awaken-badge tt-awaken')
      : '';
    // Shown the moment it is drawn, so not lazy-loaded.
    const icon = this.imageResolver.renderIcon(character, {
      className: 'tt-icon', fallbackClass: 'tt-icon tt-icon-fallback', size: 40, eager: true
    });
    return `
      <div class="tt-header">
        ${icon}
        <div class="tt-identity">
          <p class="tt-name">${escapeHtml(getDisplayName(character))}${EvaluationMarkup.upBadge(character, 'char-name-up')}</p>
          <p class="tt-role">${EvaluationMarkup.roles(entry.data)}</p>
        </div>
        ${awaken}
      </div>`;
  }

  // The overall tier as entered by the author (never derived here).
  renderVerdict(entry){
    return EvaluationMarkup.verdictBlock(entry, {
      classPrefix: 'tt-verdict', badgeClass: 'tt-verdict-badge', provisionalKey: 'shared.provisionalSuffix'
    });
  }

  renderRatings(entry){
    const rows = MODE_CONFIG[this.mode].fields.map(field => `
      <div class="tt-row">
        <dt>${escapeHtml(t(field.labelKey))}</dt>
        <dd>${EvaluationMarkup.gradeBadge(entry.data[field.key], 'grade-badge tt-grade')}</dd>
      </div>`).join('');
    return `
      <div class="tt-ratings">
        <p class="tt-section-title">${escapeHtml(t('tooltip.performanceTitle'))}</p>
        <dl class="tt-list">${rows}</dl>
      </div>`;
  }

  // The action that opens the full review, worded for how the visitor
  // is using the board.
  renderReviewHint(){
    const key = { touch: 'tooltip.openReviewTap', keyboard: 'tooltip.openReviewKey' }[this.inputType] || 'tooltip.openReviewClick';
    return `
      <p class="tt-hint"><span>${escapeHtml(t(key))}</span><span class="icon icon-arrow-right" aria-hidden="true"></span></p>`;
  }

  buildContent(cardElement){
    const entry = this.characterRepository.findEntry(this.mode, cardElement.dataset.entry);
    if (!entry) return false;
    this.tooltipElement.dataset.tier = GRADE_LETTERS.includes(entry.tier) ? entry.tier : 'none';
    this.tooltipElement.innerHTML = this.renderHeader(entry) + this.renderVerdict(entry)
      + this.renderRatings(entry) + this.renderReviewHint();
    return true;
  }

  // ---------- Showing and hiding ----------

  cancelClose(){
    if (this.closeTimer !== null){
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
  }

  // Opening from closed fades in (CSS); switching to another card while
  // open swaps the content with no animation.
  show(cardElement){
    this.cancelClose();
    if (this.activeCard === cardElement && this.isVisible()) return true;
    if (!this.buildContent(cardElement)) return false;
    const wasVisible = this.isVisible();
    this.setActiveCard(cardElement);
    if (!wasVisible){
      this.tooltipElement.classList.remove('is-entering');
      this.tooltipElement.style.display = 'block';
      void this.tooltipElement.offsetWidth;
      this.tooltipElement.classList.add('is-entering');
    }
    return true;
  }

  hide(){
    this.cancelClose();
    this.tooltipElement.style.display = 'none';
    this.tooltipElement.classList.remove('is-entering');
    this.setActiveCard(null);
  }

  scheduleHide(){
    this.cancelClose();
    this.closeTimer = setTimeout(() => {
      this.closeTimer = null;
      this.hide();
    }, this.closeDelay);
  }

  // The card being described points at the tooltip (role="tooltip").
  setActiveCard(cardElement){
    if (this.activeCard && this.activeCard !== cardElement){
      this.activeCard.removeAttribute('aria-describedby');
    }
    this.activeCard = cardElement;
    if (cardElement) cardElement.setAttribute('aria-describedby', this.tooltipElement.id);
  }

  isVisible(){
    return this.tooltipElement.style.display === 'block';
  }

  // Whether the tooltip is open on this card.
  isShowingFor(cardElement){
    return Boolean(cardElement) && cardElement === this.activeCard && this.isVisible();
  }

  // ---------- Positioning ----------

  // Places the tooltip below-right of (x, y), flipping to the other
  // side when it would run off the viewport, then clamps it so it
  // always stays fully on screen and below the sticky bar (on a phone
  // neither side may fit). aboveY, when given, is where to flip to
  // (the top of a focused card, so the tooltip never covers it).
  // Uses the rendered size, so any content or language fits.
  positionAt(x, y, aboveY = y){
    const offset = this.cursorOffset;
    const margin = this.viewportMargin;
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const topbar = document.querySelector('.topbar');
    const minTop = (topbar ? Math.max(0, topbar.getBoundingClientRect().bottom) : 0) + margin;
    // Never taller than the space under the bar (the CSS limit can only
    // estimate the bar's height).
    this.tooltipElement.style.maxHeight = Math.max(0, viewportHeight - minTop - margin) + 'px';
    const tooltipRect = this.tooltipElement.getBoundingClientRect();
    let left = x + offset;
    let top = y + offset;
    if (left + tooltipRect.width > viewportWidth - margin) left = x - tooltipRect.width - offset;
    if (top + tooltipRect.height > viewportHeight - margin) top = aboveY - tooltipRect.height - offset;
    left = Math.max(margin, Math.min(left, viewportWidth - tooltipRect.width - margin));
    top = Math.max(minTop, Math.min(top, viewportHeight - tooltipRect.height - margin));
    this.tooltipElement.style.left = left + 'px';
    this.tooltipElement.style.top = top + 'px';
  }

  // ---------- Events ----------

  handlePointerEnter(event){
    const cardElement = this.findCard(event.target);
    if (!cardElement || !this.show(cardElement)) return;
    this.positionAt(event.clientX, event.clientY);
  }

  handlePointerMove(event){
    if (this.isVisible() && this.findCard(event.target) === this.activeCard){
      this.positionAt(event.clientX, event.clientY);
    }
  }

  handlePointerLeave(event){
    if (this.inputType === 'touch') return;
    const cardElement = this.findCard(event.target);
    if (cardElement && !cardElement.contains(event.relatedTarget) && cardElement === this.activeCard){
      this.scheduleHide();
    }
  }

  handleFocusEnter(event){
    const cardElement = this.findCard(event.target);
    // Only keyboard focus opens it: a click or tap has already opened it
    // from the pointer, and a card focused by a script after a click
    // (arriving from its review) is only marked, not described.
    if (!cardElement || !cardElement.matches(':focus-visible')) return;
    this.inputType = 'keyboard';
    if (!this.show(cardElement)) return;
    this.positionAtCard(cardElement);
  }

  // Below the card, or above it near the bottom of the screen.
  positionAtCard(cardElement){
    const cardRect = cardElement.getBoundingClientRect();
    this.positionAt(cardRect.left, cardRect.bottom, cardRect.top);
  }

  // Tabbing straight to the next card swaps the content (focusin
  // follows); focus leaving the board closes it at once.
  handleFocusLeave(event){
    const cardElement = this.findCard(event.target);
    if (!cardElement) return;
    if (this.findCard(event.relatedTarget)) return;
    this.hide();
  }

  // ---------- Input ----------

  noteInput(event){
    this.inputType = event.pointerType === 'touch' ? 'touch' : 'mouse';
  }
}
