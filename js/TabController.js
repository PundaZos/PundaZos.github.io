// ============================================================
// TabController — the three main navigation links (Home, Tier List,
// Characters) and the single top-level panel each one shows.
// Each link is a plain link to its page's URL (see urlState.js): the
// browser follows it (so it can also be opened in a new tab or
// copied), and the app shows the page the new URL names. The current
// page's link carries aria-current="page".
// ============================================================
class TabController {
  constructor(tabLinkElements){
    this.tabLinkElements = tabLinkElements;
    this.panelElements = tabLinkElements
      .map(tabLink => document.getElementById(tabLink.dataset.target))
      .filter(Boolean);
    this.activeTabId = null;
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

  getActivePanel(){
    return this.panelElements.find(panelElement => panelElement.id === this.activeTabId) || null;
  }

  // Keeps each link pointing at its page as currently set up, e.g.
  // Tier List → #tier-list/high-awaken while that list is selected.
  setHref(panelId, href){
    const tabLink = this.tabLinkElements.find(candidate => candidate.dataset.target === panelId);
    if (tabLink) tabLink.setAttribute('href', href);
  }
}
