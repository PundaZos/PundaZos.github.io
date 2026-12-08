// ============================================================
// RatingEntry — one thing shown on the tier board or as a row in
// the Characters table: a character plus the rating being shown.
//   A0 mode         : one entry per character (character.a0).
//   High Awaken mode: one entry per rated breakpoint, so the same
//                     character can appear several times (A2, A4...).
// Views work with entries, never with raw character data, so they
// don't need to know how each mode stores its ratings.
// ============================================================
class RatingEntry {
  constructor(character, mode, data){
    this.character = character;
    this.mode = mode;
    this.data = data;
  }

  // Stable id for DOM lookups and expand state, e.g. "Masaki" or "Masaki|A2".
  get id(){
    return MODE_CONFIG[this.mode].hasAwakenLevels
      ? `${this.character.name}|A${this.data.awakenLevel}`
      : this.character.name;
  }

  get awakenLevel(){
    return MODE_CONFIG[this.mode].hasAwakenLevels ? this.data.awakenLevel : 0;
  }

  get awakenLabel(){
    return `A${this.awakenLevel}`;
  }

  get tier(){
    return this.mode === 'a0' ? getA0Tier(this.character) : this.data.tier;
  }

  get isProvisional(){
    return this.mode === 'a0'
      ? isA0TierProvisional(this.character)
      : isHighAwakenTierProvisional(this.data);
  }
}
