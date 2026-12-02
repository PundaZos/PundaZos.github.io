// ============================================================
// ThemeController — day/night mode toggle. A choice the visitor
// made is remembered across reloads; otherwise follows the system.
// ============================================================
class ThemeController {
  constructor(toggleButtonElement, labelElement){
    this.toggleButtonElement = toggleButtonElement;
    this.labelElement = labelElement;
    this.htmlElement = document.documentElement;

    const savedTheme = loadPreference('theme');
    if (savedTheme === 'light' || savedTheme === 'dark'){
      this.currentTheme = savedTheme;
    } else {
      const systemPrefersLight = window.matchMedia &&
        window.matchMedia('(prefers-color-scheme: light)').matches;
      this.currentTheme = systemPrefersLight ? 'light' : 'dark';
    }

    this.toggleButtonElement.addEventListener('click', () => this.toggle());
  }

  apply(){
    if (this.currentTheme === 'light'){
      this.htmlElement.setAttribute('data-theme', 'light');
      this.labelElement.textContent = t('shared.day');
    } else {
      this.htmlElement.removeAttribute('data-theme');
      this.labelElement.textContent = t('shared.night');
    }
  }

  toggle(){
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    savePreference('theme', this.currentTheme);
    this.apply();
  }
}
