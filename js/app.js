// ============================================================
// GachaTierListApp — top-level wiring.
// ============================================================
class GachaTierListApp {
  constructor(){
    this.characterRepository = new CharacterRepository(CHARACTER_ROSTER);
    this.imageResolver = new CharacterImageResolver(CHARACTER_IMAGE_CONFIG);
    // Theme, language and collab are kept across visits; the Characters
    // search and filters only while the tab is open.
    this.persistentPreferences = new PreferenceStore(() => window.localStorage, 'gachaTierList.');
    this.sessionPreferences = new PreferenceStore(() => window.sessionStorage, 'gachaTierList.');
  }

  init(){
    const tierBoardElement = document.getElementById('tierBoard');
    const charactersTableHeadElement = document.getElementById('charactersTableHead');
    const rosterTableBodyElement = document.getElementById('rosterBody');

    // ---------- Language (apply before anything else renders) ----------
    this.languageController = new LanguageController(
      document.getElementById('langSelect'), this.persistentPreferences,
      language => this.setLanguage(language)
    );
    currentLanguage = this.languageController.language;
    applyStaticTranslations();

    // ---------- Collab visibility toggle ----------
    // (Future-character toggle removed for now — focusing on current
    // characters only. showFutureCharacters stays false, permanently
    // hiding that group until this is revisited.)
    this.collabToggleController = new CollabToggleController(
      document.getElementById('collabToggle'), this.persistentPreferences,
      isEnabled => {
        showCollabCharacters = isEnabled;
        this.rerenderVisibleData();
      }
    );
    showCollabCharacters = this.collabToggleController.isEnabled;

    // ---------- Views ----------
    this.charactersLegendView = new LegendView(document.getElementById('charactersLegend'));
    this.tierListLegendView = new LegendView(document.getElementById('tierListLegend'));
    this.tierDefinitionsView = new ModeDefinitionsView(document.getElementById('tierFactorDefinitions'));
    this.charactersDefinitionsView = new ModeDefinitionsView(document.getElementById('charactersFactorDefinitions'));
    // The Characters page's search and filters live in one query object,
    // shared by the toolbar (which edits it) and the table (which reads it).
    this.characterQuery = new CharacterQuery();
    this.characterTableView = new CharacterTableView(
      {
        table: document.getElementById('charactersTable'),
        caption: document.getElementById('charactersTableCaption'),
        thead: charactersTableHeadElement,
        tbody: rosterTableBodyElement,
        count: document.getElementById('charactersCount')
      },
      this.characterRepository, this.imageResolver, this.characterQuery,
      new CharacterReviewView(this.characterRepository, this.imageResolver),
      () => this.characterToolbarController.reset()
    );
    // A review panel's "View A0 Evaluation" / High Awaken links switch
    // the Characters page to that list, the same way the selector does.
    this.characterTableView.onModeChangeRequested = mode => {
      this.charactersModeSwitch.setMode(mode, { silent: true });
      this.setCharactersMode(mode);
    };
    this.tierBoardView = new TierBoardView(tierBoardElement, this.characterRepository, this.imageResolver);
    this.cardTooltipController = new CardTooltipController(
      document.getElementById('chipTooltip'), tierBoardElement, this.characterRepository
    );

    this.charactersLegendView.render();
    this.tierListLegendView.render();

    // ---------- Mode switches ----------
    this.tierListModeSwitch = new ModeSwitchController(
      document.getElementById('tierListModeSwitch'),
      mode => this.setTierListMode(mode)
    );
    this.charactersModeSwitch = new ModeSwitchController(
      document.getElementById('charactersModeSwitch'),
      mode => this.setCharactersMode(mode)
    );

    // ---------- Characters: search and filters ----------
    // Created before the first render below, so a restored search and
    // filters are already applied when the table first draws.
    this.characterToolbarController = new CharacterToolbarController(
      {
        searchInput: document.getElementById('searchInput'),
        clearButton: document.getElementById('searchClear'),
        roleSelect: document.getElementById('roleFilter'),
        tierSelect: document.getElementById('tierFilter'),
        awakenSelect: document.getElementById('awakenFilter'),
        awakenField: document.getElementById('awakenFilterField'),
        resetButton: document.getElementById('resetFilters')
      },
      this.characterQuery, this.characterRepository, this.sessionPreferences,
      () => this.characterTableView.render()
    );

    // ---------- Characters: table layout on narrow screens ----------
    this.tableLayoutController = new TableLayoutController(
      document.getElementById('charactersTableWrap'),
      document.getElementById('charactersTable'),
      document.querySelector('.topbar'),
      document.getElementById('tableScrollHint')
    );
    this.characterTableView.onRendered = () => this.tableLayoutController.update();

    // ---------- Settings menu (holds collab, theme, language) ----------
    this.settingsMenuController = new SettingsMenuController(
      document.getElementById('settingsButton'), document.getElementById('settingsPanel')
    );

    // ---------- Theme ----------
    this.themeController = new ThemeController(
      document.getElementById('themeToggle'), document.getElementById('themeLabel'),
      this.persistentPreferences
    );
    this.themeController.apply();

    // ---------- Tabs ----------
    this.tabController = new TabController(
      Array.from(document.querySelectorAll('.topbar-tab')),
      tabId => writeUrlHash(tabId, this.getModeForTab(tabId))
    );

    // ---------- Home: tier list entry cards ----------
    this.homeEntryController = new HomeEntryController(
      document.getElementById('homeEntries'),
      mode => this.openTierList(mode)
    );

    // ---------- Characters "what do these mean" toggle ----------
    this.charactersDefinitionsToggle = new CollapsibleSectionController(
      document.getElementById('charactersDefToggle'),
      document.getElementById('charactersFactorDefinitions')
    );

    // ---------- Restore state from the URL, then render ----------
    const initial = parseUrlHash();
    this.tierListModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.charactersModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.applyTierListMode(this.tierListModeSwitch.mode);
    this.applyCharactersMode(this.charactersModeSwitch.mode);
    this.tabController.showTab(initial.tab, { silent: true });
    writeUrlHash(initial.tab, this.getModeForTab(initial.tab));

    window.addEventListener('hashchange', () => this.applyUrlHash());
  }

  setLanguage(language){
    currentLanguage = language;
    applyStaticTranslations();
    this.themeController.apply();
    this.charactersLegendView.render();
    this.tierListLegendView.render();
    this.applyTierListMode(this.tierListModeSwitch.mode);
    this.applyCharactersMode(this.charactersModeSwitch.mode);
  }

  // Re-renders the two views whose content depends on which
  // characters are currently visible (future/collab filters).
  rerenderVisibleData(){
    this.tierBoardView.render();
    // The filter menus list only what's on the list, so they're rebuilt too.
    this.characterToolbarController.refreshOptions();
    this.characterTableView.render();
  }

  getModeForTab(tabId){
    if (tabId === 'tier-list-section') return this.tierListModeSwitch.mode;
    if (tabId === 'characters-section') return this.charactersModeSwitch.mode;
    return null;
  }

  applyUrlHash(){
    const { tab, mode } = parseUrlHash();
    if (mode){
      if (tab === 'tier-list-section') this.tierListModeSwitch.setMode(mode);
      if (tab === 'characters-section') this.charactersModeSwitch.setMode(mode);
    }
    this.tabController.showTab(tab, { silent: true });
    writeUrlHash(tab, this.getModeForTab(tab));
  }

  // Opens the Tier List view with the given mode selected (used by the
  // Home page cards). Same path as choosing the tab, then the mode.
  openTierList(mode){
    this.tierListModeSwitch.setMode(mode, { silent: true });
    this.applyTierListMode(mode);
    this.tabController.showTab('tier-list-section');
    window.scrollTo(0, 0);
    // The card that had focus is now hidden; move focus to the new view.
    document.getElementById('tierListTitle').focus({ preventScroll: true });
  }

  setTierListMode(mode){
    this.applyTierListMode(mode);
    writeUrlHash(this.tabController.activeTabId, this.getModeForTab(this.tabController.activeTabId));
  }

  applyTierListMode(mode){
    const config = MODE_CONFIG[mode];
    document.getElementById('tierListModeExplainer').textContent = t(config.explainerKey);
    this.tierDefinitionsView.setMode(mode);
    this.tierDefinitionsView.render();
    this.tierBoardView.setMode(mode);
    this.tierBoardView.render();
    this.cardTooltipController.setMode(mode);
  }

  setCharactersMode(mode){
    this.applyCharactersMode(mode);
    writeUrlHash(this.tabController.activeTabId, this.getModeForTab(this.tabController.activeTabId));
  }

  applyCharactersMode(mode){
    const config = MODE_CONFIG[mode];
    document.getElementById('charactersModeExplainer').textContent = t(config.explainerKey);
    this.charactersDefinitionsView.setMode(mode);
    this.charactersDefinitionsView.render();
    this.characterToolbarController.setMode(mode);
    this.characterTableView.setMode(mode);
    this.characterTableView.render();
  }
}

new GachaTierListApp().init();
