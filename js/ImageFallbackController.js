// ============================================================
// ImageFallbackController — when a character picture can't load, it is
// replaced by the character's initial in the same box, everywhere on
// the page. One capturing listener covers every image the views draw
// (error events don't bubble, but they can be caught on the way down).
// An image opts in with data-initial (the letter) and
// data-fallback-class (the classes of the replacement), which
// CharacterImageResolver writes for every character picture.
// ============================================================
class ImageFallbackController {
  constructor(rootElement){
    rootElement.addEventListener('error', event => this.handleError(event), true);
  }

  handleError(event){
    const imageElement = event.target;
    if (!(imageElement instanceof HTMLImageElement) || !imageElement.dataset.fallbackClass) return;
    const fallback = document.createElement('span');
    fallback.className = imageElement.dataset.fallbackClass;
    // Decorative, like the image it stands in for: the name is next to it.
    fallback.setAttribute('aria-hidden', 'true');
    fallback.textContent = imageElement.dataset.initial || '';
    imageElement.replaceWith(fallback);
  }
}
