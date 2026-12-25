// ============================================================
// BackToTopController — the floating button in the bottom-right
// corner. It appears once the page has been scrolled down a little;
// pressing it runs onActivate (the app closes any open character
// reviews and moves keyboard focus to the page heading), then returns
// to the top of the page.
// ============================================================
class BackToTopController {
  constructor(buttonElement, pageScroller, onActivate){
    this.buttonElement = buttonElement;
    this.pageScroller = pageScroller;
    this.onActivate = onActivate || function(){};
    // Shown once the page is scrolled this far (px).
    this.showAfter = 400;
    this.isShown = false;
    this.updateQueued = false;

    window.addEventListener('scroll', () => this.queueUpdate(), { passive: true });
    window.addEventListener('resize', () => this.queueUpdate());
    buttonElement.addEventListener('click', () => this.activate());
    this.update();
  }

  // At most one check per frame while scrolling.
  queueUpdate(){
    if (this.updateQueued) return;
    this.updateQueued = true;
    requestAnimationFrame(() => {
      this.updateQueued = false;
      this.update();
    });
  }

  update(){
    const shouldShow = window.scrollY > this.showAfter;
    if (shouldShow === this.isShown) return;
    this.isShown = shouldShow;
    this.buttonElement.classList.toggle('is-visible', shouldShow);
  }

  activate(){
    this.onActivate();
    this.pageScroller.scrollToTop();
  }
}
