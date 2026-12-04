// ============================================================
// CharacterQuery — the Characters page's search text and filters,
// and the rules that apply them. apply() only ever returns a new,
// shorter list: the entries (and the roster behind them) are never
// changed. The filter options are read from the entries themselves,
// so a new role, tier or awaken level in data.js shows up here with
// no code change.
// ============================================================
class CharacterQuery {
  constructor(){
    this.search = '';
    this.role = '';    // an English role name, e.g. "Support"
    this.tier = '';    // S / A / B / C / D
    this.awaken = '';  // awaken level as text, e.g. "2" (High Awaken only)
  }

  // "DPS Carry/Support" → ["DPS Carry", "Support"]: a character with
  // two roles can be found under either one.
  static splitRoles(roleText){
    return String(roleText || '').split('/').map(part => part.trim()).filter(Boolean);
  }

  // One option per role found in the entries. The value is the English
  // role, so a chosen filter survives a language switch; the label is
  // the role in the current language (the Chinese text is split the
  // same way, part for part).
  static getRoleOptions(entries){
    const labels = new Map();
    for (const entry of entries){
      const roles = CharacterQuery.splitRoles(entry.data.role);
      const shownRoles = CharacterQuery.splitRoles(getLocalizedField(entry.data, 'role'));
      roles.forEach((role, index) => {
        if (!labels.has(role)){
          labels.set(role, shownRoles.length === roles.length ? shownRoles[index] : role);
        }
      });
    }
    return [...labels]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label, currentLanguage));
  }

  // Tiers present in the entries, best first (the existing S–D scale).
  static getTierOptions(entries){
    const present = new Set(entries.map(entry => entry.tier));
    return GRADE_LETTERS.filter(grade => present.has(grade));
  }

  // Awaken levels present in the entries, lowest first.
  static getAwakenOptions(entries){
    return [...new Set(entries.map(entry => entry.awakenLevel))].sort((a, b) => a - b);
  }

  hasSearch(){
    return this.search.trim() !== '';
  }

  // Whether any filter that applies to this mode is set. The awaken
  // filter only exists on the High Awaken list.
  hasFilters(mode){
    return Boolean(this.role || this.tier || (mode === 'highAwaken' && this.awaken));
  }

  // Case-insensitive, part of a name is enough; matches the English and
  // the Chinese name whichever language is shown.
  matchesSearch(entry){
    const query = this.search.trim().toLowerCase();
    if (!query) return true;
    const { name, nameZh } = entry.character;
    return name.toLowerCase().includes(query)
      || Boolean(nameZh && nameZh.toLowerCase().includes(query));
  }

  matchesFilters(entry, mode){
    if (this.role && !CharacterQuery.splitRoles(entry.data.role).includes(this.role)) return false;
    if (this.tier && entry.tier !== this.tier) return false;
    // Each High Awaken entry is one evaluation at one level, so "A2"
    // keeps a character's A2 row and leaves its other levels out.
    if (mode === 'highAwaken' && this.awaken && String(entry.awakenLevel) !== this.awaken) return false;
    return true;
  }

  apply(entries, mode){
    return entries.filter(entry => this.matchesSearch(entry) && this.matchesFilters(entry, mode));
  }

  // Clears the search and the filters this mode shows. (The awaken
  // filter is High Awaken's own, so resetting the A0 list leaves it.)
  reset(mode){
    this.search = '';
    this.role = '';
    this.tier = '';
    if (mode === 'highAwaken') this.awaken = '';
  }
}
