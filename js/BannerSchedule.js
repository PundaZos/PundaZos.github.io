// ============================================================
// BannerSchedule — answers questions about CURRENT_BANNERS
// (banners.js): which characters are up, and on which kind of banner.
// Static methods only: there is no state.
// ============================================================
class BannerSchedule {
  // The banner groups, in display order.
  static get types(){
    return ['collab', 'event', 'regular'];
  }

  // 'collab', 'event', 'regular', or null when the character isn't up.
  static getType(character){
    const banner = CURRENT_BANNERS.find(item => item.character === character.name);
    return banner ? banner.type : null;
  }

  static getCharacterNames(type){
    return CURRENT_BANNERS.filter(item => item.type === type).map(item => item.character);
  }
}
