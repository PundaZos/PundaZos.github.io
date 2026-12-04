// ============================================================
// TableLayoutController — decides how the Characters table handles
// a narrow screen, by measuring instead of guessing a breakpoint
// (the two tables have different widths, and names change length
// with the language).
//   Table fits its panel → the frame stays open, so the column
//                          headers can stick under the navigation
//                          bar while the page scrolls.
//   Table is too wide    → the frame scrolls sideways, the
//                          character column stays pinned on the left
//                          and the "swipe sideways" hint shows.
// It also publishes two sizes for the stylesheet: the navigation
// bar's height (where sticky headers stop) and the frame's visible
// width (so an open review fits the screen while the table scrolls).
// ============================================================
class TableLayoutController {
  constructor(wrapElement, tableElement, topbarElement, hintElement){
    this.wrapElement = wrapElement;
    this.tableElement = tableElement;
    this.topbarElement = topbarElement;
    this.hintElement = hintElement;

    if (typeof ResizeObserver === 'function'){
      this.resizeObserver = new ResizeObserver(() => this.update());
      this.resizeObserver.observe(wrapElement);
      this.resizeObserver.observe(tableElement);
      this.resizeObserver.observe(topbarElement);
    } else {
      window.addEventListener('resize', () => this.update());
    }
    // A shadow on the pinned column only once something has scrolled under it.
    wrapElement.addEventListener('scroll', () => {
      wrapElement.classList.toggle('is-scrolled', wrapElement.scrollLeft > 0);
    }, { passive: true });
  }

  update(){
    const visibleWidth = this.wrapElement.clientWidth;
    // Hidden tab: nothing to measure yet; the observer runs again when it shows.
    if (visibleWidth === 0) return;
    const fits = this.tableElement.offsetWidth <= visibleWidth + 1;
    this.wrapElement.classList.toggle('fits', fits);
    this.wrapElement.classList.toggle('is-scrolled', !fits && this.wrapElement.scrollLeft > 0);
    this.hintElement.hidden = fits;
    this.wrapElement.style.setProperty('--table-visible-width', `${visibleWidth}px`);
    document.documentElement.style.setProperty('--topbar-height', `${this.topbarElement.offsetHeight}px`);
  }
}
