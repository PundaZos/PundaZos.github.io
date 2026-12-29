// ============================================================
// BannerSchedule — answers questions about CURRENT_BANNERS
// (banners.js): which characters are up, and on which kind of banner.
// Static only: there is one schedule. While the visitor hides current
// banners (settings), it answers as if nobody were up, so the strip and
// every UP badge disappear together.
// ============================================================
class BannerSchedule {
  static isVisible = true;

  static setVisible(isVisible){
    BannerSchedule.isVisible = Boolean(isVisible);
  }

  static get banners(){
    return BannerSchedule.isVisible ? CURRENT_BANNERS : [];
  }

  // The banner groups, in display order.
  static get types(){
    return ['collab', 'event', 'regular'];
  }

  // 'collab', 'event', 'regular', or null when the character isn't up.
  static getType(character){
    const banner = BannerSchedule.banners.find(item => item.character === character.name);
    return banner ? banner.type : null;
  }

  static getCharacterNames(type){
    return BannerSchedule.banners.filter(item => item.type === type).map(item => item.character);
  }
}
