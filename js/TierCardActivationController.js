// ============================================================
// TierCardActivationController — opening a card on the tier board.
// A card opens (onActivate(entryId)) with a mouse click or Enter. On a
// touch screen the first tap only shows the card's tooltip, so the
// visitor can read it; tapping the same card again opens it. Whether
// that card's tooltip was already open is asked of the tooltip
// (CardTooltipController.isShowingFor).
// ============================================================
class TierCardActivationController {
  constructor(boardElement, tooltipController, onActivate){
    this.tooltipController = tooltipController;
    this.onActivate = onActivate || function(){};
    // Recorded when the press starts, before the tap itself opens the
    // tooltip.
    this.pressPointerType = 'mouse';
    this.tooltipWasOpenOnPress = false;

    boardElement.addEventListener('pointerdown', event => this.handlePress(event));
    boardElement.addEventListener('click', event => this.handleClick(event));
    boardElement.addEventListener('keydown', event => this.handleKeydown(event));
  }

  findCard(eventTarget){
    return eventTarget && eventTarget.closest ? eventTarget.closest('.tier-card') : null;
  }

  handlePress(event){
    this.pressPointerType = event.pointerType;
    this.tooltipWasOpenOnPress = this.tooltipController.isShowingFor(this.findCard(event.target));
  }

  handleClick(event){
    const cardElement = this.findCard(event.target);
    if (!cardElement) return;
    if (this.pressPointerType === 'touch' && !this.tooltipWasOpenOnPress) return;
    this.activate(cardElement);
  }

  handleKeydown(event){
    if (event.key !== 'Enter') return;
    const cardElement = this.findCard(event.target);
    if (!cardElement) return;
    event.preventDefault();
    this.activate(cardElement);
  }

  activate(cardElement){
    this.onActivate(cardElement.dataset.entry);
  }
}
