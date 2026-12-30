# Resonance Solstice Gacha Tier List

A fan-made character investment guide for *Resonance Solstice*: an A0 tier
list (is a character worth their first copy?) and a High Awaken tier list (is
a given awaken level worth more copies?), with a searchable character table
and a written review for every evaluation.

It is a static site: plain HTML, CSS and JavaScript, no framework, no build
step and no server code. GitHub Pages serves the repository as it is.

---

## Running it locally

The pages load their scripts and pictures by relative path, so serve the
folder over HTTP rather than opening `index.html` as a file:

```sh
cd PundaZos.github.io
python3 -m http.server 8000
# then open http://localhost:8000/
```

Any static file server works the same way.

## Deployment

Pushing to the branch GitHub Pages publishes from (normally `main`) is the
whole deployment. There is nothing to build. Every path is relative, so the
site also works from a sub-folder (`https://user.github.io/repo/`).

Pages and lists live in the URL hash (`#home`, `#tier-list/a0`,
`#tier-list/high-awaken`, `#characters/a0`, `#characters/high-awaken`). The
hash never reaches the server, so every link can be shared and reloaded
without a 404. Links written as `…/highAwaken` still work.

---

## Project layout

```
index.html                  the single page: navigation, the three pages, footer
css/                        styles, loaded in this order (later files refine earlier ones)
  tokens.css                fonts, colour and size tokens, Night (default) and Day themes
  base.css                  reset, page, navigation bar, focus, icons, shared page header
  home.css                  Home page
  characters.css            Characters page: toolbar, table, rating badges, review panel
  tier-list.css             Tier List page: board, character cards, tooltip
  components.css            the A0 / High Awaken switch, "Last updated", awaken and card badges
  identity.css              railway-inspired decoration, footer, small-screen spacing
js/                         one class per file, plus a few plain data/helper files
  i18n.js                   all interface text (English and Simplified Chinese) and t()
  config.js                 grading scale and MODE_CONFIG (everything that differs per list)
  data.js                   the roster: every character and every evaluation
  banners.js                who is on a banner in the game right now
  utils.js                  escapeHtml, splitRoles, icon markup
  …                         classes, described below
db/
  characters/HalfBodyArt/   tier board artwork, one PNG per character (by imageKey)
  characters/ClosedUpIcon/  table, review and tooltip icons, one PNG per character
  icons/                    interface icons (SVG; brick.png for the "Bricked" rating)
  fonts/                    self-hosted fonts (WOFF2) and their licences
  logo.svg                  the site logo (header) and browser-tab icon
  logo-32.png               tab icon for browsers without SVG icons
  apple-touch-icon.png      home-screen icon (180px, on the Night background)
  link-preview.jpg          picture on the card Discord shows for a shared link
                            (when it changes, raise the ?v= number on og:image in index.html)
```

The PNG icons are drawn from `logo.svg`: if the logo changes, redraw them
too.

The art folders also hold pictures of characters that are not on the lists
yet. They are kept on purpose: adding such a character only needs data.

---

## Architecture

```mermaid
flowchart LR
  subgraph Data["Data and configuration"]
    data["data.js<br/>CHARACTER_ROSTER"]
    config["config.js<br/>MODE_CONFIG, grades"]
    banners["banners.js, BannerSchedule<br/>who is on a banner now"]
    i18n["i18n.js<br/>TRANSLATIONS, t()"]
  end
  subgraph Model
    repo["CharacterRepository<br/>which characters are listed"]
    entry["RatingEntry<br/>one evaluation"]
    query["CharacterQuery<br/>search and filters"]
  end
  subgraph Views
    board["TierBoardView<br/>BannerStripView"]
    tooltip["CardTooltipController"]
    table["CharacterTableView"]
    review["CharacterReviewView"]
    small["LegendView, ModeDefinitionsView,<br/>LastUpdatedView"]
    markup["EvaluationMarkup<br/>CharacterImageResolver<br/>PageScroller, MotionPreference"]
  end
  subgraph Controllers
    app["GachaTierListApp (app.js)"]
    ctrl["Tab, ModeSwitch, Language, Theme,<br/>SettingToggle, Settings, Toolbar,<br/>TableLayout, ImageFallback,<br/>TierCardActivation, BackToTop"]
  end
  url["URL hash<br/>(urlState.js)"]

  data --> repo --> entry
  config --> repo
  ctrl -- "user changes" --> app
  url -- hashchange --> app
  app -- "mode, re-render" --> Views
  app -- "writes" --> url
  repo --> board & tooltip & table
  query --> table
  table --> review
  board & tooltip & table & review --> markup
  i18n -.-> Views
```

**Data** (`data.js`) is never changed by the site. `CharacterRepository` turns
it into `RatingEntry` objects for a list. On A0 that is one per character; on
High Awaken it is one per evaluated awaken level. The repository also decides
which evaluations are listed (collab characters and provisional ratings can
be hidden in Settings). Views only see entries, never raw data.

**Configuration** (`config.js`, `MODE_CONFIG`) holds everything that differs
between the two lists:
- each list's name
- its tier label and table heading
- whether it is rated per awaken level
- its supporting rating fields
- its texts and page titles

Views read it instead of testing `mode === 'a0'`.

**Views** build markup from entries:
- `EvaluationMarkup` draws the pieces every view shares: rating letters, the
  overall tier badge, a provisional tier, awaken badges, roles and the collab
  mark. A missing rating therefore looks and reads the same everywhere.
- `CharacterImageResolver` writes every character picture with its
  initial-letter fallback.
- `ImageFallbackController` swaps that fallback in whenever a picture fails to
  load.

**Controllers** handle input. `GachaTierListApp` wires everything together and
reacts to changes.

### Where each piece of state lives

| State | Owner | Kept |
|---|---|---|
| Current page | URL hash, shown by `TabController` | in the URL |
| Each page's list (A0 / High Awaken) | its `ModeSwitchController` | in the URL |
| Language | `LanguageController` → `currentLanguage` | `localStorage` |
| Theme | `ThemeController` | `localStorage` |
| Collab characters, provisional ratings shown | a `SettingToggleController` each → `CharacterRepository` | `localStorage` |
| Current banners shown | `SettingToggleController` → `BannerSchedule` | `localStorage` |
| Search and filters | `CharacterQuery` (edited by `CharacterToolbarController`) | `sessionStorage` |
| Table sort and open reviews | `CharacterTableView` | not kept |

Settings are stored under keys prefixed with `gachaTierList.`. If storage is
unavailable (private mode, a sandboxed preview), the site still works and
simply doesn't remember settings.

### Navigation

The brand, the three navigation links and the Home cards are ordinary links
to a hash. The browser follows them, so they can also be opened in a new tab.
The app listens for `hashchange` and shows the page the URL names:
- Back and Forward work.
- An unknown hash falls back to Home.
- A new page starts at the top.
- If keyboard focus was on the page being hidden, it moves to the new page's
  heading.

Switching lists with the A0 / High Awaken buttons adds a history entry.

Opening a card on the tier board (a click, Enter, or on a touch screen a
second tap, since the first shows its tooltip) opens that evaluation's review
on the Characters page, on the same list. If the search or filters there hide
it, they are cleared. Back returns to the tier list.

Each review ends with **View on Tier List**, which opens the tier list on the
same list and brings that evaluation's card into view, ringed in its tier
colour for a moment. Back returns to the review.

Once a page is scrolled down, a back-to-top button appears in the bottom-right
corner (`BackToTopController`). It closes any open character reviews and
returns to the top of the page. The footer leaves room for it, so it never
covers footer text.

---

## Maintenance guide

### Add or edit a character

1. Put the pictures in both art folders, with the same file name:
   `db/characters/HalfBodyArt/<imageKey>.png` and
   `db/characters/ClosedUpIcon/<imageKey>.png`. File names are
   case-sensitive on GitHub Pages. If a picture is missing, its initial is
   shown instead.
2. Add an object to `CHARACTER_ROSTER` in `js/data.js`. The list is sorted by
   name when displayed, so the position in the file doesn't matter.

```js
{
  name: 'Example',            // English name; also the character's id
  nameZh: '示例',              // optional Chinese name
  imageKey: 'Example',        // picture file name, without .png
  isCollab: true,             // optional: a collaboration character
  a0: {
    visible: true,            // false keeps the character off the A0 list
    tier: 'B',                // the A0 tier (S/A/B/C/D)
    tierIsManual: true,       // false: tier not final yet, shown as provisional
    priority: 'B',            // stands in for the tier while it is provisional
    role: 'Support', roleZh: '辅助',          // two roles: 'DPS Carry/Support'
    content: 'A', versatility: 'B', longevity: 'B',
    contentNote: '', versatilityNote: '', longevityNote: '',   // optional, + …Zh
    review: '…', reviewZh: '…'
  },
  highAwaken: [               // optional: one object per evaluated awaken level
    { awakenLevel: 2, tier: 'A', role: 'Support', roleZh: '辅助',
      tierIsManual: false,    // optional: marks this tier as provisional
      damage: 'A', highDifficulty: 'B', costRecovery: 'S', cardCycling: 'A',
      review: '…', reviewZh: '…' }
  ]
}
```

Ratings are shown exactly as written:
- A missing or empty rating is shown as "–" / *Not rated*, never as a letter.
- A missing review is shown as "A detailed written review is not currently
  available."
- Nothing is calculated from other ratings. The one exception is an A0 tier
  with `tierIsManual: false`: it shows the `priority` grade, marked as
  provisional, until the final tier is set.
- A High Awaken evaluation with `tierIsManual: false` shows its own `tier`,
  marked as provisional. Remove the line once the tier is confirmed.

### Change the current banners

Edit `CURRENT_BANNERS` in `js/banners.js`: one line per character, with the
group (`'collab'`, `'event'` or `'regular'`) and the character's `name` from `data.js`.
The "Current Banners" strip above the tier board and every UP badge (cards,
table, reviews, tooltip) follow that list. There are no dates: take a
character out when the banner ends. An empty list hides it all. Visitors can
also hide it all for themselves in Settings.

### Add an awaken level to a character

Add one more object to that character's `highAwaken` array. It gets its own
card on the High Awaken board, its own row in the table and its own review,
and it appears among the "other awaken levels" in the character's reviews.
Awaken badge colours are defined for levels 1–5 (`[data-awaken="…"]` in
`css/components.css`). A level above 5 needs a colour added there.

### Add a supporting rating to a list

Add a field to `A0_RATING_FIELDS` or `HIGH_AWAKEN_RATING_FIELDS` in
`js/config.js`, with its four translation keys (`labelKey`, `columnLabelKey`,
`descKey`, and for A0 an optional `noteKey`). Then add those keys to both
languages in `js/i18n.js`. The table column, sorting, tooltip, review panel
and definitions all follow from the configuration.

### Translations

All interface text lives in `js/i18n.js`, under `TRANSLATIONS.en` and
`TRANSLATIONS.zh`. Every key must exist in both languages; a missing Chinese
key falls back to English. Text reaches the page in two ways:
- **In `index.html`:** an attribute names the key, and
  `applyStaticTranslations()` fills it in:
  - `data-i18n` for text
  - `data-i18n-html` for text containing `<strong>`
  - `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-aria-label`
- **In JavaScript:** `t('key')`, with `formatText()` for `{placeholders}`.

Character content (names, roles, reviews) is not in `i18n.js`. It sits next to
the English text in `data.js` as `nameZh`, `roleZh`, `reviewZh` and so on;
without one, the English text is shown.

To add a language, add its dictionary to `TRANSLATIONS` and an `<option>` to
the language menu in `index.html`. Code that formats for a language (the
`zh` checks in `i18n.js`, `LastUpdatedView` and `CharacterTableView`) may also
need its locale.

### Themes

Night (default) and Day are sets of CSS custom properties in
`css/tokens.css`: `:root` for Night, `[data-theme="light"]` for Day. Change a
colour there and every component follows. With no saved choice, the site
follows the system setting. Tier colours are `--s` … `--d` (text) and
`--s-vivid` … `--d-vivid` (fills).

### "Last updated" dates

Set `UPDATE_METADATA` in `js/config.js` to the date each list was revised, as
`'YYYY-MM-DD'`. While a value is `null`, its line is hidden.

### Checks before publishing

There is no automated test suite in the repository. After a change, open each
page in both themes and both languages:
- Home
- Tier List: A0 and High Awaken
- Characters: A0 and High Awaken

Watch the browser console for errors, and check the pages at a phone width
too.
