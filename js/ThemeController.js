// ============================================================
// ThemeController — the sun / moon button in the navigation bar.
// The icon shows the theme the button switches to (a sun in the night
// theme, a moon in the day theme) and its label says so ("Switch to
// light theme"). A choice the visitor made is remembered across
// reloads; until they make one, the page follows the system setting,
// including when that setting changes.
// ============================================================
class ThemeController {
  constructor(toggleButtonElement, iconElement, preferenceStore){
    this.toggleButtonElement = toggleButtonElement;
    this.iconElement = iconElement;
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
    if (isLight) this.htmlElement.setAttribute('data-theme', 'light');
    else this.htmlElement.removeAttribute('data-theme');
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
    this.apply();
  }
}
