// ============================================================
// ModeSwitchController — the [A0] [High Awaken] segmented control.
// One instance per page that needs it (Tier List, Characters). The
// selected option is marked with aria-pressed as well as its look.
// ============================================================
class ModeSwitchController {
  constructor(containerElement, onChange){
    this.containerElement = containerElement;
    this.onChange = onChange || function(){};
    this.mode = 'a0';

    this.containerElement.addEventListener('click', event => {
      const buttonElement = event.target.closest('.mode-switch-btn');
      if (!buttonElement) return;
      this.setMode(buttonElement.dataset.mode);
    });
  }

  setMode(mode, options){
    const silent = options && options.silent;
    this.mode = mode;
    this.containerElement.querySelectorAll('.mode-switch-btn').forEach(buttonElement => {
      const isActive = buttonElement.dataset.mode === mode;
      buttonElement.classList.toggle('active', isActive);
      buttonElement.setAttribute('aria-pressed', String(isActive));
    });
    if (!silent) this.onChange(mode);
  }
}
