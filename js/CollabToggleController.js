// ============================================================
// CollabToggleController — the topbar "Collab" switch that shows
// or hides collaboration characters. Off by default; the visitor's
// choice is remembered.
// ============================================================
class CollabToggleController {
  constructor(checkboxElement, preferenceStore, onChange){
    this.checkboxElement = checkboxElement;
    this.preferenceStore = preferenceStore;
    this.onChange = onChange || function(){};

    this.isEnabled = preferenceStore.get('showCollab') === 'true';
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
