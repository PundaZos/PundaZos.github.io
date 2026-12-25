// ============================================================
// PageScroller — scrolls the page, allowing for the sticky top bar.
// Shared by everything that moves the page: a review opened from the
// tier list, a card shown from its review, and the back-to-top button.
// Scrolling glides, or jumps when the visitor asked for less motion.
// ============================================================
class PageScroller {
  constructor(topbarElement){
    this.topbarElement = topbarElement;
  }

  // Where the top bar ends on screen: content above this is hidden.
  getBarBottom(){
    return this.topbarElement ? Math.max(0, this.topbarElement.getBoundingClientRect().bottom) : 0;
  }

  scrollTo(top){
    window.scrollTo({ top: Math.max(0, top), behavior: MotionPreference.isReduced() ? 'auto' : 'smooth' });
  }

  scrollToTop(){
    this.scrollTo(0);
  }

  // Brings an element just under the bar (gap px below it, plus
  // extraOffset for another sticky header), or with center, centred in
  // the space under the bar.
  bringBelowBar(element, options = {}){
    const { gap = 0, extraOffset = 0, center = false } = options;
    const barBottom = this.getBarBottom() + extraOffset;
    const rect = element.getBoundingClientRect();
    const spare = center ? Math.max(0, window.innerHeight - barBottom - rect.height) / 2 : gap;
    this.scrollTo(rect.top + window.scrollY - barBottom - spare);
  }
}
