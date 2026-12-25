// ============================================================
// MotionPreference — whether the visitor asked their system for less
// motion. Then scrolling jumps instead of gliding and the theme
// switches without a fade.
// ============================================================
class MotionPreference {
  static isReduced(){
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
}
