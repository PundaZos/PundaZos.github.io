// ============================================================
// HomeEntryController — the two tier-list cards on the Home page.
// Each card is a real link (#tier-list/a0, #tier-list/high-awaken), so
// it is keyboard-accessible and can be opened in a new tab. A plain
// click is handled in place instead: onSelect(mode) switches to the
// Tier List view with that mode selected, without reloading the page.
// ============================================================
class HomeEntryController {
  constructor(containerElement, onSelect){
    this.containerElement = containerElement;
    this.onSelect = onSelect || function(){};

    this.containerElement.addEventListener('click', event => this.handleClick(event));
  }

  handleClick(event){
    const cardElement = event.target.closest('.entry-card');
    if (!cardElement) return;
    // Let the browser handle "open in new tab/window" gestures.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    this.onSelect(cardElement.dataset.mode);
  }
}
