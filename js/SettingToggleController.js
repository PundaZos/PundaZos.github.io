// ============================================================
// SettingToggleController — one On/Off switch in the Settings panel
// (collab characters, provisional ratings, current banners). On by
// default; a visitor who turns it off has that choice remembered
// under preferenceKey. What the setting does is up to onChange.
// ============================================================
class SettingToggleController {
  constructor(checkboxElement, preferenceStore, preferenceKey, onChange){
    this.checkboxElement = checkboxElement;
    this.preferenceStore = preferenceStore;
    this.preferenceKey = preferenceKey;
    this.onChange = onChange || function(){};

    this.isEnabled = preferenceStore.get(preferenceKey) !== 'false';
    this.checkboxElement.checked = this.isEnabled;

    this.checkboxElement.addEventListener('change', () => this.setEnabled(this.checkboxElement.checked));
  }

  setEnabled(isEnabled){
    this.isEnabled = isEnabled;
    this.checkboxElement.checked = isEnabled;
    this.preferenceStore.set(this.preferenceKey, isEnabled);
    this.onChange(isEnabled);
  }
}
