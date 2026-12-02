// ============================================================
// PreferenceStore — remembers small visitor choices in a browser
// storage area. One instance per lifetime: the app keeps a
// persistent store (localStorage: kept across visits) and a session
// store (sessionStorage: kept only while the tab is open).
//
// Storage can be unavailable or throw (private browsing, blocked
// site data, sandboxed previews). Every access is guarded, so a
// failure just means the choice isn't remembered — never an error.
// ============================================================
class PreferenceStore {
  // getStorage is a function (not the storage object itself) because
  // merely reading window.localStorage can throw in some browsers.
  constructor(getStorage, keyPrefix){
    this.getStorage = getStorage;
    this.keyPrefix = keyPrefix;
  }

  get(name){
    try {
      return this.getStorage().getItem(this.keyPrefix + name);
    } catch (error) {
      return null;
    }
  }

  set(name, value){
    try {
      this.getStorage().setItem(this.keyPrefix + name, String(value));
    } catch (error) {
      // no-op: the choice just won't be remembered here
    }
  }
}
