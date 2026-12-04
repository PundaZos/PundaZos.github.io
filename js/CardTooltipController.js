// ============================================================
// CardTooltipController — the evaluation card that follows the
// cursor (or keyboard focus) over a tier-board character card.
// One renderer for both lists, built from MODE_CONFIG:
//   1. identity: close-up icon, name, role, awaken level (High Awaken)
//   2. the list's overall tier (the author's verdict), with its meaning
//   3. the supporting ratings for that list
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

    boardElement.addEventListener('mouseover', event => this.handlePointerEnter(event));
    boardElement.addEventListener('mousemove', event => this.handlePointerMove(event));
    boardElement.addEventListener('mouseout', event => this.handlePointerLeave(event));
    boardElement.addEventListener('focusin', event => this.handleFocusEnter(event));
    boardElement.addEventListener('focusout', event => this.handleFocusLeave(event));
    // Escape dismisses the tooltip without moving focus.
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && this.isVisible()) this.hide();
    });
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

  renderIcon(character){
    const src = escapeHtml(this.imageResolver.getClosedUpIconSrc(character));
    const initial = escapeHtml(this.imageResolver.getInitial(character));
    return `<img class="tt-icon" src="${src}" alt="" width="40" height="40" decoding="async" data-initial="${initial}">`;
  }

  renderRoles(data){
    const roles = CharacterQuery.splitRoles(getLocalizedField(data, 'role') || '');
    return roles.map(role => `<span class="role-part">${escapeHtml(role)}</span>`).join(' / ');
  }

  renderHeader(entry){
    const character = entry.character;
    // Only the High Awaken list names a level: every A0 entry is A0.
    const awaken = this.mode === 'highAwaken'
      ? `<span class="awaken-badge tt-awaken" data-awaken="${entry.awakenLevel}">${escapeHtml(entry.awakenLabel)}</span>`
      : '';
    return `
      <div class="tt-header">
        ${this.renderIcon(character)}
        <div class="tt-identity">
          <p class="tt-name">${escapeHtml(getDisplayName(character))}</p>
          <p class="tt-role">${this.renderRoles(entry.data)}</p>
        </div>
        ${awaken}
      </div>`;
  }

  // The overall tier as entered by the author (never derived here).
  renderVerdict(entry){
    const tier = entry.tier;
    const isGraded = GRADE_LETTERS.includes(tier);
    const label = escapeHtml(t(MODE_CONFIG[this.mode].tierLabelKey));
    const meaning = escapeHtml(isGraded ? t(GRADE_MEANING_KEY[tier]) : t('shared.notRated'));
    const isProvisional = entry.isProvisional && isGraded;
    const provisional = isProvisional
      ? `<span class="tt-verdict-prov">${escapeHtml(t('shared.provisionalSuffix'))}</span>` : '';
    let badge;
    if (!isGraded){
      badge = `<span class="overall-badge tt-verdict-badge is-unrated" aria-hidden="true">–</span>`;
    } else {
      const provisionalAttrs = isProvisional
        ? ` title="${escapeHtml(t('shared.provisionalTitle'))}"` : '';
      badge = `<span class="overall-badge tt-verdict-badge${isProvisional ? ' is-provisional' : ''}" data-grade="${tier}"${provisionalAttrs}>${tier}</span>`;
    }
    return `
      <div class="tt-verdict">
        <div class="tt-verdict-text">
          <span class="tt-verdict-label">${label}</span>
          <span class="tt-verdict-meaning">${meaning}${provisional}</span>
        </div>
        ${badge}
      </div>`;
  }

  // A missing rating shows a dash with "Not rated" for screen readers,
  // never a letter: a missing rating is not a D.
  renderGrade(grade){
    if (!GRADE_LETTERS.includes(grade)){
      const label = escapeHtml(t('shared.notRated'));
      return `<span class="grade-badge tt-grade is-unrated" title="${label}"><span aria-hidden="true">–</span><span class="visually-hidden">${label}</span></span>`;
    }
    return `<span class="grade-badge tt-grade" data-grade="${grade}">${grade}</span>`;
  }

  renderRatings(entry){
    const rows = MODE_CONFIG[this.mode].fields.map(field => `
      <div class="tt-row">
        <dt>${escapeHtml(t(field.labelKey))}</dt>
        <dd>${this.renderGrade(entry.data[field.key])}</dd>
      </div>`).join('');
    return `
      <div class="tt-ratings">
        <p class="tt-section-title">${escapeHtml(t('tooltip.performanceTitle'))}</p>
        <dl class="tt-list">${rows}</dl>
      </div>`;
  }

  buildContent(cardElement){
    const entry = this.characterRepository.findEntry(this.mode, cardElement.dataset.entry);
    if (!entry) return false;
    this.tooltipElement.dataset.tier = GRADE_LETTERS.includes(entry.tier) ? entry.tier : 'none';
    this.tooltipElement.innerHTML = this.renderHeader(entry) + this.renderVerdict(entry) + this.renderRatings(entry);
    this.attachIconFallback();
    return true;
  }

  // Missing icon: the initial letter in the same box, as in the table.
  attachIconFallback(){
    const imageElement = this.tooltipElement.querySelector('img.tt-icon');
    if (!imageElement) return;
    imageElement.addEventListener('error', () => {
      const fallback = document.createElement('span');
      fallback.className = 'tt-icon tt-icon-fallback';
      fallback.setAttribute('aria-hidden', 'true');
      fallback.textContent = imageElement.dataset.initial;
      imageElement.replaceWith(fallback);
    }, { once: true });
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
    const tooltipRect = this.tooltipElement.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const topbar = document.querySelector('.topbar');
    const minTop = (topbar ? Math.max(0, topbar.getBoundingClientRect().bottom) : 0) + margin;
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
    const cardElement = this.findCard(event.target);
    if (cardElement && !cardElement.contains(event.relatedTarget) && cardElement === this.activeCard){
      this.scheduleHide();
    }
  }

  handleFocusEnter(event){
    const cardElement = this.findCard(event.target);
    if (!cardElement || !this.show(cardElement)) return;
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
}
