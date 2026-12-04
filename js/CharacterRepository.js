// ============================================================
// CharacterRepository — read-only access to the roster. Hands out
// RatingEntry objects for a mode, already filtered by the visitor's
// collab/future settings and sorted by name, then breakpoint.
// ============================================================
class CharacterRepository {
  constructor(characters){
    this.characters = [...characters].sort((a, b) => a.name.localeCompare(b.name));
  }

  isShown(character){
    if (character.isFutureCharacter && !showFutureCharacters) return false;
    if (character.isCollab && !showCollabCharacters) return false;
    return true;
  }

  buildEntries(character, mode){
    if (mode === 'a0'){
      return character.a0 && character.a0.visible ? [new RatingEntry(character, mode, character.a0)] : [];
    }
    return (character.highAwaken || [])
      .slice()
      .sort((a, b) => a.awakenLevel - b.awakenLevel)
      .map(data => new RatingEntry(character, mode, data));
  }

  getEntriesForMode(mode){
    return this.characters
      .filter(character => this.isShown(character))
      .flatMap(character => this.buildEntries(character, mode));
  }

  findEntry(mode, id){
    return this.getEntriesForMode(mode).find(entry => entry.id === id) || null;
  }

  searchForMode(mode, query){
    const trimmedQuery = query.trim();
    const normalizedQuery = trimmedQuery.toLowerCase();
    const entries = this.getEntriesForMode(mode);
    if (!normalizedQuery) return entries;
    return entries.filter(({ character }) =>
      character.name.toLowerCase().includes(normalizedQuery) ||
      (character.nameZh && character.nameZh.includes(trimmedQuery))
    );
  }
}
