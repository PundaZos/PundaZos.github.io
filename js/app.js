// ============================================================
// GachaTierListApp — top-level wiring.
//
// Where each piece of state lives (one owner each):
//   current page           the URL hash, shown by TabController
//   each page's list       its ModeSwitchController (A0 / High Awaken)
//   language               LanguageController → currentLanguage (i18n.js)
//   theme                  ThemeController
//   Settings switches      a SettingToggleController each →
//     collab, provisional  CharacterRepository
//     current banners      BannerSchedule
//   search and filters     CharacterQuery (edited by the toolbar)
//   sort and open reviews  CharacterTableView
// The app reacts to changes and tells the views what to draw.
// ============================================================
class GachaTierListApp {
  constructor(){
    this.characterRepository = new CharacterRepository(CHARACTER_ROSTER);
    this.imageResolver = new CharacterImageResolver(CHARACTER_IMAGE_CONFIG);
    // Theme, language and the Settings switches are kept across visits; the Characters
    // search and filters only while the tab is open.
    this.persistentPreferences = new PreferenceStore(() => window.localStorage, 'gachaTierList.');
    this.sessionPreferences = new PreferenceStore(() => window.sessionStorage, 'gachaTierList.');
  }

  init(){
    const tierBoardElement = document.getElementById('tierBoard');

    // Scrolling that allows for the sticky top bar (shared by the views
    // and the back-to-top button).
    this.pageScroller = new PageScroller(document.querySelector('.topbar'));

    // A character picture that can't load shows its initial instead.
    this.imageFallbackController = new ImageFallbackController(document);

    // ---------- Language (apply before anything else renders) ----------
    this.languageController = new LanguageController(
      document.getElementById('langSelect'), this.persistentPreferences,
      language => this.setLanguage(language)
    );
    currentLanguage = this.languageController.language;
    applyStaticTranslations();

    // ---------- Settings switches ----------
    this.bannersToggleController = this.createSettingToggle('bannersToggle', 'showBanners',
      isEnabled => BannerSchedule.setVisible(isEnabled));
    this.collabToggleController = this.createSettingToggle('collabToggle', 'showCollab',
      isEnabled => this.characterRepository.setCollabVisible(isEnabled));
    this.provisionalToggleController = this.createSettingToggle('provisionalToggle', 'showProvisional',
      isEnabled => this.characterRepository.setProvisionalVisible(isEnabled));

    // ---------- Views ----------
    this.tierListLegendView = new LegendView(document.getElementById('tierListLegend'));
    this.charactersLegendView = new LegendView(document.getElementById('charactersLegend'));
    this.tierListUpdatedView = new LastUpdatedView(document.getElementById('tierListUpdated'));
    this.charactersUpdatedView = new LastUpdatedView(document.getElementById('charactersUpdated'));
    this.tierDefinitionsView = new ModeDefinitionsView(document.getElementById('tierFactorDefinitions'));
    this.charactersDefinitionsView = new ModeDefinitionsView(document.getElementById('charactersFactorDefinitions'));
    // The Characters page's search and filters live in one query object,
    // shared by the toolbar (which edits it) and the table (which reads it).
    this.characterQuery = new CharacterQuery();
    this.characterTableView = new CharacterTableView(
      {
        table: document.getElementById('charactersTable'),
        caption: document.getElementById('charactersTableCaption'),
        thead: document.getElementById('charactersTableHead'),
        tbody: document.getElementById('rosterBody'),
        count: document.getElementById('charactersCount')
      },
      this.characterRepository, this.imageResolver, this.characterQuery,
      new CharacterReviewView(this.characterRepository, this.imageResolver),
      this.pageScroller,
      () => this.characterToolbarController.reset()
    );
    // A review panel's "View A0 Evaluation" / High Awaken links switch
    // the Characters page to that list, the same way the selector does.
    this.characterTableView.onModeChangeRequested = mode => {
      this.charactersModeSwitch.setMode(mode, { silent: true });
      this.setCharactersMode(mode);
    };
    // A review's "View on Tier List" shows that evaluation's card.
    this.characterTableView.onTierListRequested = (mode, entryId) => this.showOnTierList(mode, entryId);
    this.tierBoardView = new TierBoardView(tierBoardElement, this.characterRepository, this.imageResolver, this.pageScroller);
    // The characters on a banner now; pressing one opens its review.
    this.bannerStripView = new BannerStripView(
      document.getElementById('bannerStrip'), this.characterRepository, this.imageResolver,
      (mode, entryId) => this.openReview(mode, entryId)
    );
    this.cardTooltipController = new CardTooltipController(
      document.getElementById('chipTooltip'), tierBoardElement, this.characterRepository, this.imageResolver
    );
    // Opening a tier card shows its review on the Characters page.
    this.tierCardActivationController = new TierCardActivationController(
      tierBoardElement, this.cardTooltipController,
      entryId => this.openReview(this.tierListModeSwitch.mode, entryId)
    );

    this.tierListLegendView.render();
    this.charactersLegendView.render();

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

    // ---------- Settings menu (holds the switches and language) ----------
    this.settingsMenuController = new SettingsMenuController(
      document.getElementById('settingsButton'), document.getElementById('settingsPanel')
    );

    // ---------- Back to top (floating button) ----------
    this.backToTopController = new BackToTopController(
      document.getElementById('backToTop'), this.pageScroller, () => this.prepareReturnToTop()
    );

    // ---------- Theme ----------
    this.themeController = new ThemeController(
      document.getElementById('themeToggle'), document.getElementById('themeIcon'),
      document.getElementById('themeColor'), this.persistentPreferences
    );
    this.themeController.apply();

    // ---------- Pages ----------
    // The brand, the navigation links and the Home cards are plain
    // links to a page's URL: the browser follows them, and the app
    // shows what the new URL names (applyUrlHash).
    this.tabController = new TabController(Array.from(document.querySelectorAll('.topbar-tab')));

    // ---------- Restore state from the URL, then render ----------
    // A link to one list opens both pages on that list.
    const initial = parseUrlHash();
    this.tierListModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.charactersModeSwitch.setMode(initial.mode || 'a0', { silent: true });
    this.applyTierListMode(this.tierListModeSwitch.mode);
    this.applyCharactersMode(this.charactersModeSwitch.mode);
    this.tabController.showTab(initial.tab);
    this.syncUrl({ push: false });

    // A followed link, Back / Forward, or a hash typed into the address bar.
    window.addEventListener('hashchange', () => this.applyUrlHash());
  }

  // A Settings switch: apply() runs now with the remembered choice, and
  // again, followed by a redraw, whenever the visitor changes it.
  createSettingToggle(elementId, preferenceKey, apply){
    const toggle = new SettingToggleController(
      document.getElementById(elementId), this.persistentPreferences, preferenceKey,
      isEnabled => {
        apply(isEnabled);
        this.rerenderVisibleData();
      }
    );
    apply(toggle.isEnabled);
    return toggle;
  }

  setLanguage(language){
    currentLanguage = language;
    applyStaticTranslations();
    this.themeController.apply();
    this.tierListLegendView.render();
    this.charactersLegendView.render();
    this.applyTierListMode(this.tierListModeSwitch.mode);
    this.applyCharactersMode(this.charactersModeSwitch.mode);
    this.updateDocumentTitle();
  }

  // Re-renders what depends on the Settings switches: which evaluations
  // are on the lists, and whether current banners are marked.
  rerenderVisibleData(){
    // An open tooltip would describe a card that is about to be replaced.
    this.cardTooltipController.hide();
    this.bannerStripView.render();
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
  // browser tab's title. push adds a history entry (a visitor switched
  // lists); otherwise the current entry is corrected in place.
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
    const mode = this.getModeForTab(tabId);
    let key = 'pageTitle.home';
    if (tabId === 'tier-list-section') key = MODE_CONFIG[mode].pageTitleKeys.tierList;
    if (tabId === 'characters-section') key = MODE_CONFIG[mode].pageTitleKeys.characters;
    document.title = t(key);
  }

  // Shows a page. A different page starts at the top, the way a new
  // page would. If keyboard focus was on the page being hidden (e.g. a
  // Home card), it moves to the new page's heading instead of being lost.
  showPage(tabId){
    this.cardTooltipController.hide();
    const previousPanel = this.tabController.getActivePanel();
    const focusWasOnPreviousPage = Boolean(previousPanel && previousPanel.contains(document.activeElement));
    if (!this.tabController.showTab(tabId)) return;
    window.scrollTo(0, 0);
    if (focusWasOnPreviousPage){
      const heading = this.tabController.getActivePanel().querySelector('h1');
      if (heading) heading.focus({ preventScroll: true });
    }
  }

  // The URL changed (a followed link, Back / Forward, or an edited
  // hash): show what it names. Unknown pages fall back to Home and
  // unknown lists to the one already shown; the URL is then corrected.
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

  // A tier card was opened: the Characters page, on the same list, with
  // that evaluation's review open. Back returns to the tier list.
  openReview(mode, entryId){
    if (mode !== this.charactersModeSwitch.mode){
      this.charactersModeSwitch.setMode(mode, { silent: true });
      this.applyCharactersMode(mode);
    }
    this.showPage('characters-section');
    this.syncUrl({ push: true });
    this.characterTableView.showEvaluation(entryId);
  }

  // A review's "View on Tier List": the tier list on that list, with the
  // evaluation's card brought into view. Back returns to the review.
  showOnTierList(mode, entryId){
    if (mode !== this.tierListModeSwitch.mode){
      this.tierListModeSwitch.setMode(mode, { silent: true });
      this.applyTierListMode(mode);
    }
    this.showPage('tier-list-section');
    this.syncUrl({ push: true });
    this.tierBoardView.revealCard(entryId);
  }

  // Before the back-to-top button scrolls up: any open character reviews
  // close, and keyboard focus moves to the page heading.
  prepareReturnToTop(){
    this.cardTooltipController.hide();
    this.characterTableView.collapseAll();
    const panel = this.tabController.getActivePanel();
    const heading = panel && panel.querySelector('h1');
    if (heading) heading.focus({ preventScroll: true });
  }

  // ---------- The two lists ----------

  // The A0 / High Awaken selector on the Tier List page.
  setTierListMode(mode){
    this.applyTierListMode(mode);
    this.syncUrl({ push: true });
  }

  // The A0 / High Awaken selector on the Characters page (and a review's
  // link to the other list).
  setCharactersMode(mode){
    this.applyCharactersMode(mode);
    this.syncUrl({ push: true });
  }

  // The small page code above a list's heading ("02 / Advanced
  // Investment"). The page's data-mode picks its decorative accent:
  // gold for A0, blue for High Awaken.
  renderSectionCode(elementId, key, mode){
    const element = document.getElementById(elementId);
    element.closest('.tab-panel').dataset.mode = mode;
    element.querySelector('.section-code-text').textContent = t(key);
  }

  // Replays a short fade on the content that changed with the list, so
  // a switch reads as a change of view (opacity only; nothing moves).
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
    this.tierListUpdatedView.render(mode);
    this.tierDefinitionsView.render(mode);
    this.bannerStripView.setMode(mode);
    this.bannerStripView.render();
    this.tierBoardView.setMode(mode);
    this.tierBoardView.render();
    this.cardTooltipController.setMode(mode);
  }

  applyCharactersMode(mode){
    const config = MODE_CONFIG[mode];
    if (this.renderedCharactersMode && this.renderedCharactersMode !== mode) this.playFade(document.getElementById('charactersTableWrap'));
    this.renderedCharactersMode = mode;
    document.getElementById('charactersModeExplainer').textContent = t(config.explainerKey);
    this.renderSectionCode('charactersSectionCode', config.charactersCodeKey, mode);
    this.charactersUpdatedView.render(mode);
    this.charactersDefinitionsView.render(mode);
    this.characterToolbarController.setMode(mode);
    this.characterTableView.setMode(mode);
    this.characterTableView.render();
  }
}

new GachaTierListApp().init();
