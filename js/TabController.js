// ============================================================
// TabController — the three main navigation links (Home, Tier List,
// Characters) and the single top-level panel each one shows.
// Each link is a real link to its page's URL (see urlState.js), so it
// can be opened in a new tab or copied. A plain click is handled in
// place: onNavigate(panelId) lets the app switch pages without a
// reload. The current page's link carries aria-current="page".
// ============================================================
class TabController {
  constructor(tabLinkElements, onNavigate){
    this.tabLinkElements = tabLinkElements;
    this.onNavigate = onNavigate || function(){};
    this.panelElements = tabLinkElements
      .map(tabLink => document.getElementById(tabLink.dataset.target))
      .filter(Boolean);
    this.activeTabId = null;

    this.tabLinkElements.forEach(tabLink => {
      tabLink.addEventListener('click', event => {
        // Let the browser handle "open in new tab/window" gestures.
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        this.onNavigate(tabLink.dataset.target);
      });
    });
  }

  // Shows one panel. Returns whether the page actually changed.
  showTab(targetPanelId){
    const changed = this.activeTabId !== targetPanelId;
    this.activeTabId = targetPanelId;
    this.tabLinkElements.forEach(tabLink => {
      const isActive = tabLink.dataset.target === targetPanelId;
      tabLink.classList.toggle('active', isActive);
      if (isActive) tabLink.setAttribute('aria-current', 'page');
      else tabLink.removeAttribute('aria-current');
    });
    this.panelElements.forEach(panelElement =>
      panelElement.classList.toggle('active', panelElement.id === targetPanelId)
    );
    return changed;
  }

  // Keeps each link pointing at its page as currently set up, e.g.
  // Tier List → #tier-list/high-awaken while that list is selected.
  setHref(panelId, href){
    const tabLink = this.tabLinkElements.find(candidate => candidate.dataset.target === panelId);
    if (tabLink) tabLink.setAttribute('href', href);
  }
}
