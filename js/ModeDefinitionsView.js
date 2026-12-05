// ============================================================
// ModeDefinitionsView — renders "what does this rating mean" for a
// list (A0 or High Awaken): one definition per supporting rating in
// MODE_CONFIG. Holds no state: the app passes the list to show.
// ============================================================
class ModeDefinitionsView {
  constructor(containerElement){
    this.containerElement = containerElement;
  }

  render(mode){
    this.containerElement.innerHTML = MODE_CONFIG[mode].fields.map(field => `
      <div class="factor-definition">
        <dt>${escapeHtml(t(field.labelKey))}</dt>
        <dd>${escapeHtml(t(field.descKey))}</dd>
      </div>
    `).join('');
  }
}
