// ============================================================
// ThemeController — the sun / moon button in the navigation bar.
// The icon shows the theme the button switches to (a sun in the night
// theme, a moon in the day theme) and its label says so ("Switch to
// light theme"). A choice the visitor made is remembered across
// reloads; until they make one, the page follows the system setting,
// including when that setting changes.
// ============================================================
class ThemeController {
  constructor(toggleButtonElement, iconElement, themeColorElement, preferenceStore){
    this.toggleButtonElement = toggleButtonElement;
    this.iconElement = iconElement;
    this.themeColorElement = themeColorElement;
    this.preferenceStore = preferenceStore;
    this.htmlElement = document.documentElement;
    this.systemQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

    const savedTheme = preferenceStore.get('theme');
    this.hasSavedChoice = savedTheme === 'light' || savedTheme === 'dark';
    this.currentTheme = this.hasSavedChoice ? savedTheme : this.getSystemTheme();

    this.toggleButtonElement.addEventListener('click', () => this.toggle());
    if (this.systemQuery && this.systemQuery.addEventListener){
      this.systemQuery.addEventListener('change', () => {
        if (this.hasSavedChoice) return;
        this.currentTheme = this.getSystemTheme();
        this.apply();
      });
    }
  }

  getSystemTheme(){
    return this.systemQuery && this.systemQuery.matches ? 'light' : 'dark';
  }

  apply(){
    const isLight = this.currentTheme === 'light';
    // Every colour changes in the same frame: the per-element colour
    // fades (css/base.css) would otherwise run at different speeds,
    // while gradients and icons switch at once.
    this.htmlElement.classList.add('is-theme-switching');
    if (isLight) this.htmlElement.setAttribute('data-theme', 'light');
    else this.htmlElement.removeAttribute('data-theme');
    void this.htmlElement.offsetHeight; // apply the new colours now, with fades off
    requestAnimationFrame(() => this.htmlElement.classList.remove('is-theme-switching'));
    // Phone browsers colour their address bar to match the navigation bar.
    this.themeColorElement.content = getComputedStyle(this.htmlElement).getPropertyValue('--panel').trim();
    this.iconElement.classList.toggle('icon-sun', !isLight);
    this.iconElement.classList.toggle('icon-moon', isLight);
    const label = t(isLight ? 'theme.toDark' : 'theme.toLight');
    this.toggleButtonElement.setAttribute('aria-label', label);
    this.toggleButtonElement.setAttribute('title', label);
  }

  toggle(){
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    this.hasSavedChoice = true;
    this.preferenceStore.set('theme', this.currentTheme);
    // One short cross-fade of the whole page where the browser can do
    // it (and the visitor hasn't asked for less motion); elsewhere the
    // theme simply switches.
    if (document.startViewTransition && !MotionPreference.isReduced()){
      document.startViewTransition(() => this.apply());
    } else {
      this.apply();
    }
  }
}
