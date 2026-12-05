// ============================================================
// CharacterToolbarController — the search box, the Role / Tier /
// Awaken filters and the Reset button above the Characters table.
// It keeps a CharacterQuery up to date and calls onChange after
// every change; the table reads the query when it renders.
// The search and filters are kept in the store it's given (the
// app passes its session store: they survive a reload, but a new
// visit starts with the full list).
// ============================================================
class CharacterToolbarController {
  constructor(elements, query, characterRepository, preferenceStore, onChange){
    this.searchInput = elements.searchInput;
    this.clearButton = elements.clearButton;
    this.roleSelect = elements.roleSelect;
    this.tierSelect = elements.tierSelect;
    this.awakenSelect = elements.awakenSelect;
    this.awakenField = elements.awakenField;
    this.resetButton = elements.resetButton;
    this.query = query;
    this.characterRepository = characterRepository;
    this.preferenceStore = preferenceStore;
    this.onChange = onChange || function(){};
    this.mode = 'a0';

    query.search = preferenceStore.get('search') || '';
    query.role = preferenceStore.get('filterRole') || '';
    query.tier = preferenceStore.get('filterTier') || '';
    query.awaken = preferenceStore.get('filterAwaken') || '';

    this.searchInput.addEventListener('input', () => {
      this.query.search = this.searchInput.value;
      this.commit();
    });
    // Escape empties a search that has text, like the clear button.
    this.searchInput.addEventListener('keydown', event => {
      if (event.key === 'Escape' && this.searchInput.value){
        event.preventDefault();
        this.clearSearch();
      }
    });
    this.clearButton.addEventListener('click', () => this.clearSearch());
    this.roleSelect.addEventListener('change', () => {
      this.query.role = this.roleSelect.value;
      this.commit();
    });
    this.tierSelect.addEventListener('change', () => {
      this.query.tier = this.tierSelect.value;
      this.commit();
    });
    this.awakenSelect.addEventListener('change', () => {
      this.query.awaken = this.awakenSelect.value;
      this.commit();
    });
    this.resetButton.addEventListener('click', () => this.reset());
  }

  setMode(mode){
    this.mode = mode;
    this.refreshOptions();
  }

  // Rebuilds the filter menus from the entries currently on the list
  // (call after a mode, language or collab change). A chosen value
  // that no longer exists on the list is dropped.
  refreshOptions(){
    const entries = this.characterRepository.getEntriesForMode(this.mode);
    const config = MODE_CONFIG[this.mode];

    this.fillSelect(this.roleSelect, t('filter.allRoles'),
      CharacterQuery.getRoleOptions(entries));
    this.fillSelect(this.tierSelect, t('filter.allTiers'),
      CharacterQuery.getTierOptions(entries).map(grade => ({
        value: grade, label: `${grade} · ${t(GRADE_MEANING_KEY[grade])}`
      })));
    this.tierSelect.setAttribute('aria-label', t(config.tierColumnKey));

    // Only a list rated per awaken level has the awaken filter.
    const hasAwakenLevels = config.hasAwakenLevels;
    this.awakenField.hidden = !hasAwakenLevels;
    if (hasAwakenLevels){
      this.fillSelect(this.awakenSelect, t('filter.allAwaken'),
        CharacterQuery.getAwakenOptions(entries).map(level => ({ value: String(level), label: `A${level}` })));
    }

    if (!this.hasOption(this.roleSelect, this.query.role)) this.query.role = '';
    if (!this.hasOption(this.tierSelect, this.query.tier)) this.query.tier = '';
    if (hasAwakenLevels && !this.hasOption(this.awakenSelect, this.query.awaken)) this.query.awaken = '';
    this.save();
    this.syncControls();
  }

  fillSelect(selectElement, allLabel, options){
    selectElement.innerHTML = [`<option value="">${escapeHtml(allLabel)}</option>`]
      .concat(options.map(option =>
        `<option value="${escapeHtml(option.value)}">${escapeHtml(option.label)}</option>`))
      .join('');
  }

  hasOption(selectElement, value){
    return value === '' || [...selectElement.options].some(option => option.value === value);
  }

  // Puts the query's values into the controls, shows the clear button
  // only when there is text, and turns Reset off when there's nothing
  // to reset.
  syncControls(){
    if (this.searchInput.value !== this.query.search) this.searchInput.value = this.query.search;
    this.roleSelect.value = this.query.role;
    this.tierSelect.value = this.query.tier;
    this.awakenSelect.value = this.query.awaken;
    this.clearButton.hidden = this.query.search === '';
    this.roleSelect.classList.toggle('is-active', this.query.role !== '');
    this.tierSelect.classList.toggle('is-active', this.query.tier !== '');
    this.awakenSelect.classList.toggle('is-active', this.query.awaken !== '');
    this.resetButton.disabled = !(this.query.hasSearch() || this.query.hasFilters(this.mode));
  }

  save(){
    this.preferenceStore.set('search', this.query.search);
    this.preferenceStore.set('filterRole', this.query.role);
    this.preferenceStore.set('filterTier', this.query.tier);
    this.preferenceStore.set('filterAwaken', this.query.awaken);
  }

  commit(){
    this.save();
    this.syncControls();
    this.onChange();
  }

  clearSearch(){
    this.query.search = '';
    this.commit();
    this.searchInput.focus();
  }

  // Clears the search and this list's filters. Focus goes to the search
  // box, since the button that was pressed is now disabled (or, from
  // the empty-results message, gone).
  reset(){
    this.query.reset(this.mode);
    this.commit();
    this.searchInput.focus();
  }
}
