// ============================================================
// LanguageController — the EN / 中文 dropdown. Restores the
// visitor's saved language and remembers every change.
// ============================================================
class LanguageController {
  constructor(selectElement, preferenceStore, onChange){
    this.selectElement = selectElement;
    this.preferenceStore = preferenceStore;
    this.onChange = onChange || function(){};
    this.supportedLanguages = Array.from(selectElement.options, option => option.value);

    const savedLanguage = preferenceStore.get('language');
    this.language = this.isSupported(savedLanguage) ? savedLanguage : this.supportedLanguages[0];
    this.selectElement.value = this.language;

    this.selectElement.addEventListener('change', () => this.setLanguage(this.selectElement.value));
  }

  isSupported(language){
    return this.supportedLanguages.includes(language);
  }

  setLanguage(language){
    if (!this.isSupported(language)) return;
    this.language = language;
    this.selectElement.value = language;
    this.preferenceStore.set('language', language);
    this.onChange(language);
  }
}
