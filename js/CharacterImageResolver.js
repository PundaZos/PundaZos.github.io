// ============================================================
// CharacterImageResolver — a character's pictures: where they live
// (CHARACTER_IMAGE_CONFIG in data.js) and the <img> markup every view
// uses for them. Each picture is decorative (the name is always shown
// next to it) and carries its initial-letter fallback, which
// ImageFallbackController swaps in if the file can't load.
// ============================================================
class CharacterImageResolver {
  constructor({ halfBodyArtDir, closedUpIconDir, extension }){
    this.halfBodyArtDir = halfBodyArtDir;
    this.closedUpIconDir = closedUpIconDir;
    this.extension = extension;
  }

  getHalfBodyArtSrc(character){
    return `${this.halfBodyArtDir}${encodeURIComponent(character.imageKey)}${this.extension}`;
  }

  getClosedUpIconSrc(character){
    return `${this.closedUpIconDir}${encodeURIComponent(character.imageKey)}${this.extension}`;
  }

  getInitial(character){
    return character.name.trim().charAt(0).toUpperCase();
  }

  // options: className, fallbackClass (the replacement's classes),
  // size (width and height attributes) and eager (no lazy loading, for
  // a picture that is shown the moment it is drawn).
  renderImage(src, character, { className, fallbackClass, size, eager }){
    const sizeAttributes = size ? ` width="${size}" height="${size}"` : '';
    const loading = eager ? '' : ' loading="lazy"';
    return `<img class="${className}" src="${escapeHtml(src)}" alt=""${sizeAttributes}${loading} decoding="async" data-initial="${escapeHtml(this.getInitial(character))}" data-fallback-class="${fallbackClass}">`;
  }

  // The close-up icon (table rows, review header, tooltip).
  renderIcon(character, options){
    return this.renderImage(this.getClosedUpIconSrc(character), character, options);
  }

  // The half-body art (tier board cards).
  renderHalfBodyArt(character, options){
    return this.renderImage(this.getHalfBodyArtSrc(character), character, options);
  }
}
