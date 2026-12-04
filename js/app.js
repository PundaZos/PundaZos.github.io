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
    this.tierListUpdatedView = new LastUpdatedView(document.getElementById('tierListUpdated'));
    this.charactersUpdatedView = new LastUpdatedView(document.getElementById('charactersUpdated'));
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
      document.getElementById('chipTooltip'), tierBoardElement, this.characterRepository, this.imageResolver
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

    // ---------- Settings menu (holds collab and language) ----------
    this.settingsMenuController = new SettingsMenuController(
      document.getElementById('settingsButton'), document.getElementById('settingsPanel')
    );

    // ---------- Theme ----------
    this.themeController = new ThemeController(
      document.getElementById('themeToggle'), document.getElementById('themeIcon'),
      this.persistentPreferences
    );
    this.themeController.apply();

    // ---------- Tabs ----------
    this.tabController = new TabController(
      Array.from(document.querySelectorAll('.topbar-tab')),
      tabId => this.navigateTo(tabId)
    );
    // The brand returns Home (a real link to #home, like the Home tab).
    document.getElementById('brandLink').addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      this.navigateTo('home-section');
    });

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
    // A link to one list opens both pages on that list.
    const initial = parseUrlHash();
    this.tierListModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.charactersModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.applyTierListMode(this.tierListModeSwitch.mode);
    this.applyCharactersMode(this.charactersModeSwitch.mode);
    this.tabController.showTab(initial.tab);
    this.syncUrl({ push: false });

    // Back / Forward, and a hash typed or pasted into the address bar.
    window.addEventListener('popstate', () => this.applyUrlHash());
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
    this.updateDocumentTitle();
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

  // ---------- Navigation and the URL ----------

  // Writes the current view into the URL and brings everything that
  // describes it up to date: the navigation links' targets and the
  // browser tab's title. push adds a history entry (a visitor moved);
  // otherwise the current entry is corrected in place.
  syncUrl(options){
    const activeTabId = this.tabController.activeTabId;
    writeUrlHash(activeTabId, this.getModeForTab(activeTabId), options);
    this.tabController.setHref('home-section', buildUrlHash('home-section', null));
    this.tabController.setHref('tier-list-section', buildUrlHash('tier-list-section', this.tierListModeSwitch.mode));
    this.tabController.setHref('characters-section', buildUrlHash('characters-section', this.charactersModeSwitch.mode));
    this.updateDocumentTitle();
  }

  updateDocumentTitle(){
    const tabId = this.tabController.activeTabId;
    const isHighAwaken = this.getModeForTab(tabId) === 'highAwaken';
    let key = 'pageTitle.home';
    if (tabId === 'tier-list-section') key = isHighAwaken ? 'pageTitle.tierListHighAwaken' : 'pageTitle.tierListA0';
    if (tabId === 'characters-section') key = isHighAwaken ? 'pageTitle.charactersHighAwaken' : 'pageTitle.charactersA0';
    document.title = t(key);
  }

  // Shows a page. A different page starts at the top, the way a new
  // page would.
  showPage(tabId){
    this.cardTooltipController.hide();
    if (this.tabController.showTab(tabId)) window.scrollTo(0, 0);
  }

  // A click on the brand or a navigation link: a new history entry.
  navigateTo(tabId){
    this.showPage(tabId);
    this.syncUrl({ push: true });
  }

  // The URL changed under the app (Back / Forward, or an edited hash):
  // show what it names. Unknown pages fall back to Home and unknown
  // lists to the one already shown; the URL is then corrected.
  applyUrlHash(){
    const { tab, mode } = parseUrlHash();
    if (mode){
      if (tab === 'tier-list-section' && mode !== this.tierListModeSwitch.mode){
        this.tierListModeSwitch.setMode(mode, { silent: true });
        this.applyTierListMode(mode);
      }
      if (tab === 'characters-section' && mode !== this.charactersModeSwitch.mode){
        this.charactersModeSwitch.setMode(mode, { silent: true });
        this.applyCharactersMode(mode);
      }
    }
    this.showPage(tab);
    this.syncUrl({ push: false });
  }

  // Opens the Tier List view with the given mode selected (used by the
  // Home page cards).
  openTierList(mode){
    if (mode !== this.tierListModeSwitch.mode){
      this.tierListModeSwitch.setMode(mode, { silent: true });
      this.applyTierListMode(mode);
    }
    this.navigateTo('tier-list-section');
    window.scrollTo(0, 0);
    // The card that had focus is now hidden; move focus to the new view.
    document.getElementById('tierListTitle').focus({ preventScroll: true });
  }

  // The A0 / High Awaken selector on the Tier List page.
  setTierListMode(mode){
    this.applyTierListMode(mode);
    this.syncUrl({ push: true });
  }

  // Replays a short fade on the content that changed with the list, so
  // a switch reads as a change of view (opacity only; nothing moves).
  // The small page code above a list's heading ("02 / Advanced
  // Investment"). The page's data-mode picks its decorative accent:
  // gold for A0, blue for High Awaken.
  renderSectionCode(elementId, key, mode){
    const element = document.getElementById(elementId);
    element.closest('.tab-panel').dataset.mode = mode;
    element.querySelector('.section-code-text').textContent = t(key);
  }

  playFade(element){
    element.classList.remove('is-view-entering');
    void element.offsetWidth;
    element.classList.add('is-view-entering');
  }

  applyTierListMode(mode){
    const config = MODE_CONFIG[mode];
    if (this.renderedTierListMode && this.renderedTierListMode !== mode) this.playFade(document.getElementById('tierBoard'));
    this.renderedTierListMode = mode;
    document.getElementById('tierListModeExplainer').textContent = t(config.explainerKey);
    this.renderSectionCode('tierListSectionCode', config.tierListCodeKey, mode);
    this.tierListUpdatedView.setMode(mode);
    this.tierListUpdatedView.render();
    this.tierDefinitionsView.setMode(mode);
    this.tierDefinitionsView.render();
    this.tierBoardView.setMode(mode);
    this.tierBoardView.render();
    this.cardTooltipController.setMode(mode);
  }

  // The A0 / High Awaken selector on the Characters page (and a review's
  // link to the other list).
  setCharactersMode(mode){
    this.applyCharactersMode(mode);
    this.syncUrl({ push: true });
  }

  applyCharactersMode(mode){
    const config = MODE_CONFIG[mode];
    if (this.renderedCharactersMode && this.renderedCharactersMode !== mode) this.playFade(document.getElementById('charactersTableWrap'));
    this.renderedCharactersMode = mode;
    document.getElementById('charactersModeExplainer').textContent = t(config.explainerKey);
    this.renderSectionCode('charactersSectionCode', config.charactersCodeKey, mode);
    this.charactersUpdatedView.setMode(mode);
    this.charactersUpdatedView.render();
    this.charactersDefinitionsView.setMode(mode);
    this.charactersDefinitionsView.render();
    this.characterToolbarController.setMode(mode);
    this.characterTableView.setMode(mode);
    this.characterTableView.render();
  }
}

new GachaTierListApp().init();
