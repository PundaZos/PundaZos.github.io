// ============================================================
// CharacterRepository — read-only access to the roster, and the one
// place that decides which evaluations are on the lists. Hands out
// RatingEntry objects for a mode, sorted by name, then breakpoint:
//   - collab characters unless the visitor hides them (settings)
//   - provisional ratings unless the visitor hides them (settings)
//   - characters marked isFutureCharacter never (there is no toggle
//     for them; the flag is kept for future use)
// The entries of each list are built once and reused until the
// one of those settings changes. The lists are frozen: views sort and filter
// copies, never the shared list.
// ============================================================
class CharacterRepository {
  constructor(characters){
    this.characters = [...characters].sort((a, b) => a.name.localeCompare(b.name));
    this.showCollab = true;
    this.showProvisional = true;
    // mode → { entries, byId }
    this.cache = new Map();
  }

  setCollabVisible(isVisible){
    if (this.showCollab === Boolean(isVisible)) return;
    this.showCollab = Boolean(isVisible);
    this.cache.clear();
  }

  setProvisionalVisible(isVisible){
    if (this.showProvisional === Boolean(isVisible)) return;
    this.showProvisional = Boolean(isVisible);
    this.cache.clear();
  }

  isShown(character){
    if (character.isFutureCharacter) return false;
    if (character.isCollab && !this.showCollab) return false;
    return true;
  }

  // A list's data sits on the character under the mode's own key
  // (character.a0, character.highAwaken). A list with awaken levels
  // holds one evaluation per level, lowest first; A0 holds one, shown
  // only while it is marked visible.
  buildEntries(character, mode){
    const data = character[mode];
    if (!data) return [];
    if (MODE_CONFIG[mode].hasAwakenLevels){
      return [...data]
        .sort((a, b) => a.awakenLevel - b.awakenLevel)
        .map(levelData => new RatingEntry(character, mode, levelData));
    }
    return data.visible ? [new RatingEntry(character, mode, data)] : [];
  }

  getList(mode){
    if (!this.cache.has(mode)){
      const entries = Object.freeze(this.characters
        .filter(character => this.isShown(character))
        .flatMap(character => this.buildEntries(character, mode))
        .filter(entry => this.showProvisional || !entry.isProvisional));
      this.cache.set(mode, { entries, byId: new Map(entries.map(entry => [entry.id, entry])) });
    }
    return this.cache.get(mode);
  }

  getEntriesForMode(mode){
    return this.getList(mode).entries;
  }

  // A character by name, or null if there is none or it is hidden.
  findCharacter(name){
    return this.characters.find(character => character.name === name && this.isShown(character)) || null;
  }

  findEntry(mode, id){
    return this.getList(mode).byId.get(id) || null;
  }
}
