// ============================================================
// SettingsMenuController — the gear button in the topbar that
// opens and closes the Settings panel (the On/Off switches, language).
// Only handles showing/hiding; the controls inside the panel keep
// their own controllers. Closes on a click outside or on Escape.
// ============================================================
class SettingsMenuController {
  constructor(buttonElement, panelElement){
    this.buttonElement = buttonElement;
    this.panelElement = panelElement;

    this.buttonElement.addEventListener('click', () => this.toggle());
    document.addEventListener('click', event => this.handleDocumentClick(event));
    document.addEventListener('keydown', event => this.handleKeydown(event));
  }

  isOpen(){
    return !this.panelElement.hidden;
  }

  open(){
    this.panelElement.hidden = false;
    this.buttonElement.setAttribute('aria-expanded', 'true');
  }

  close(){
    this.panelElement.hidden = true;
    this.buttonElement.setAttribute('aria-expanded', 'false');
  }

  toggle(){
    if (this.isOpen()) this.close();
    else this.open();
  }

  handleDocumentClick(event){
    if (!this.isOpen()) return;
    if (this.buttonElement.contains(event.target) || this.panelElement.contains(event.target)) return;
    this.close();
  }

  handleKeydown(event){
    if (event.key !== 'Escape' || !this.isOpen()) return;
    this.close();
    this.buttonElement.focus();
  }
}
