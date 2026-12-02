// ============================================================
// SearchController — the Characters search box. Restores the last
// query from the store it's given (the app passes its session
// store, so a search survives a reload but a new visit starts
// with the full list) and saves each change.
// ============================================================
class SearchController {
  constructor(inputElement, preferenceStore, onChange){
    this.inputElement = inputElement;
    this.preferenceStore = preferenceStore;
    this.onChange = onChange || function(){};

    this.inputElement.value = preferenceStore.get('search') || '';

    this.inputElement.addEventListener('input', () => {
      this.preferenceStore.set('search', this.inputElement.value);
      this.onChange(this.inputElement.value);
    });
  }
}
