// ============================================================
// CollabToggleController — the topbar "Collab" switch that shows
// or hides collaboration characters. On by default; a visitor who
// turns it off has that choice remembered.
// ============================================================
class CollabToggleController {
  constructor(checkboxElement, preferenceStore, onChange){
    this.checkboxElement = checkboxElement;
    this.preferenceStore = preferenceStore;
    this.onChange = onChange || function(){};

    this.isEnabled = preferenceStore.get('showCollab') !== 'false';
    this.checkboxElement.checked = this.isEnabled;

    this.checkboxElement.addEventListener('change', () => this.setEnabled(this.checkboxElement.checked));
  }

  setEnabled(isEnabled){
    this.isEnabled = isEnabled;
    this.checkboxElement.checked = isEnabled;
    this.preferenceStore.set('showCollab', isEnabled);
    this.onChange(isEnabled);
  }
}
