// ============================================================
// LastUpdatedView — the small "Last updated: 4 December 2026" line
// under a page's description. The date comes only from
// UPDATE_METADATA in config.js (one per list), never from the
// visitor's clock; with no date set for a list, the line is hidden.
// ============================================================
class LastUpdatedView {
  constructor(element){
    this.element = element;
    this.mode = 'a0';
  }

  setMode(mode){
    this.mode = mode;
  }

  // "2026-12-04" → a Date at midnight UTC, or null if it isn't a real date.
  static parseDate(value){
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
    if (!match) return null;
    const date = new Date(Date.UTC(+match[1], +match[2] - 1, +match[3]));
    return date.getUTCDate() === +match[3] ? date : null;
  }

  render(){
    const isoDate = UPDATE_METADATA[this.mode];
    const date = LastUpdatedView.parseDate(isoDate);
    if (!date){
      this.element.hidden = true;
      this.element.textContent = '';
      return;
    }
    // The date was written for a calendar day, so it's formatted in UTC
    // (no shift to the day before or after in any time zone).
    const formatted = new Intl.DateTimeFormat(currentLanguage === 'zh' ? 'zh-CN' : 'en-GB', {
      day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
    }).format(date);
    this.element.innerHTML = formatText(escapeHtml(t('updated.label')), {
      date: `<time datetime="${escapeHtml(isoDate)}">${escapeHtml(formatted)}</time>`
    });
    this.element.hidden = false;
  }
}
