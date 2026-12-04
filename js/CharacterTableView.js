// ============================================================
// CharacterTableView — renders the Characters table. Columns,
// sorting fields, and expanded-detail content all depend on which
// rating system (mode) is currently active.
// Each row is a RatingEntry: one per character in A0 mode, one per
// rated breakpoint in High Awaken mode (its id, e.g. "Ikara|A2",
// keeps every evaluation separate).
//
// Every render runs the same steps, none of which changes the data:
//   entries for the mode → search and filters (CharacterQuery)
//   → column sort → rows → result count.
// ============================================================
class CharacterTableView {
  constructor(elements, characterRepository, imageResolver, query, onResetRequested){
    this.tableElement = elements.table;
    this.captionElement = elements.caption;
    this.theadElement = elements.thead;
    this.tbodyElement = elements.tbody;
    this.countElement = elements.count;
    this.characterRepository = characterRepository;
    this.imageResolver = imageResolver;
    this.query = query;
    this.onResetRequested = onResetRequested || function(){};
    this.onRendered = function(){};
    this.mode = 'a0';
    this.expandedEntryIds = new Set();
    // direction is null while the table is in its default order
    // (name, then awaken level).
    this.sortState = { key: null, direction: null };

    this.theadElement.addEventListener('click', event => this.handleHeaderClick(event));
    this.tbodyElement.addEventListener('click', event => this.handleBodyClick(event));
    this.tbodyElement.addEventListener('keydown', event => this.handleRowKeydown(event));
  }

  setMode(mode){
    if (this.mode === mode) return;
    this.mode = mode;
    this.sortState = { key: null, direction: null };
    this.expandedEntryIds.clear();
  }

  // kind sets a column's width, alignment and badge style:
  //   identity — chevron, icon and name
  //   awaken   — the evaluated awaken level (High Awaken only)
  //   role     — role text
  //   primary  — the list's overall verdict (A0 Tier / High Awaken Tier)
  //   rating   — one evaluation factor
  // firstSort is the order a first click gives: A→Z for names, low→high
  // for awaken levels, best→worst (S first) for ratings.
  getColumns(){
    const name = { key: 'name', kind: 'identity', labelKey: 'col.character', sortType: 'text', firstSort: 'asc' };
    const role = { key: 'role', kind: 'role', labelKey: 'col.role' };
    const rating = (key, labelKey) => ({ key, kind: 'rating', labelKey, sortType: 'grade', firstSort: 'desc' });
    if (this.mode === 'a0'){
      return [
        name,
        role,
        { key: 'tier', kind: 'primary', labelKey: 'col.a0Tier', sortType: 'grade', firstSort: 'desc' },
        rating('content', 'col.content'),
        rating('versatility', 'col.versatility'),
        rating('longevity', 'col.longevity')
      ];
    }
    return [
      name,
      { key: 'awakenLevel', kind: 'awaken', labelKey: 'col.awaken', sortType: 'number', firstSort: 'asc' },
      role,
      { key: 'tier', kind: 'primary', labelKey: 'col.tier', sortType: 'grade', firstSort: 'desc' },
      rating('damage', 'col.damage'),
      rating('highDifficulty', 'col.highDifficulty'),
      rating('costRecovery', 'col.costRecovery'),
      rating('cardCycling', 'col.cardCycling')
    ];
  }

  // ---------- Header and sorting ----------

  renderHeader(){
    this.captionElement.textContent =
      `${t('characters.title')} — ${t(this.mode === 'a0' ? 'shared.modeA0Full' : 'shared.modeHighAwakenFull')}`;
    const columns = this.getColumns();
    this.theadElement.innerHTML = `<tr>${columns.map(column => {
      const label = escapeHtml(t(column.labelKey));
      if (!column.sortType){
        return `<th scope="col" class="col-${column.kind}">${label}</th>`;
      }
      const isActive = this.sortState.key === column.key && this.sortState.direction !== null;
      const direction = isActive ? this.sortState.direction : null;
      // aria-sort goes on the sorted column only.
      const ariaSort = isActive ? ` aria-sort="${direction === 'asc' ? 'ascending' : 'descending'}"` : '';
      const iconName = direction === 'asc' ? 'sort-up' : direction === 'desc' ? 'sort-down' : 'sort';
      return `<th scope="col" class="col-${column.kind}${isActive ? ' sort-active' : ''}"${ariaSort}>
        <button type="button" class="sort-button" data-sort-key="${column.key}">
          <span class="sort-label">${label}</span><span class="icon icon-${iconName} sort-icon" aria-hidden="true"></span>
        </button></th>`;
    }).join('')}</tr>`;
  }

  // Each click moves a column through: its first order → the reverse
  // → back to the default order.
  handleHeaderClick(event){
    const buttonElement = event.target.closest('.sort-button');
    if (!buttonElement) return;
    const key = buttonElement.dataset.sortKey;
    const column = this.getColumns().find(candidate => candidate.key === key);
    const reverse = column.firstSort === 'asc' ? 'desc' : 'asc';
    if (this.sortState.key !== key || this.sortState.direction === null){
      this.sortState = { key, direction: column.firstSort };
    } else if (this.sortState.direction === column.firstSort){
      this.sortState = { key, direction: reverse };
    } else {
      this.sortState = { key: null, direction: null };
    }
    this.render();
    // The header was redrawn; keep keyboard focus on the same button.
    const sameButton = this.theadElement.querySelector(`.sort-button[data-sort-key="${key}"]`);
    if (sameButton) sameButton.focus();
  }

  // Grades become numbers on the existing S–D scale (GRADE_SORT_RANK),
  // with S highest. A missing or unknown grade gives null.
  getSortValue(entry, column){
    if (column.sortType === 'text') return getDisplayName(entry.character);
    if (column.sortType === 'number') return entry.awakenLevel;
    const grade = column.key === 'tier' ? entry.tier : entry.data[column.key];
    const rank = GRADE_SORT_RANK[grade];
    return rank === undefined ? null : GRADE_LETTERS.length - 1 - rank;
  }

  // Default order and tie-breaker: English name, then awaken level, so
  // a character's evaluations always stay in A1 → A5 order.
  compareDefault(a, b){
    return a.character.name.toLowerCase().localeCompare(b.character.name.toLowerCase())
      || a.awakenLevel - b.awakenLevel;
  }

  sortEntries(entries){
    const { key, direction } = this.sortState;
    if (key === null || direction === null) return entries;
    const column = this.getColumns().find(candidate => candidate.key === key);
    if (!column) return entries;
    const factor = direction === 'asc' ? 1 : -1;
    return [...entries].sort((a, b) => {
      const valueA = this.getSortValue(a, column);
      const valueB = this.getSortValue(b, column);
      // Unrated values go last in either direction.
      if (valueA === null || valueB === null){
        if (valueA === valueB) return this.compareDefault(a, b);
        return valueA === null ? 1 : -1;
      }
      const comparison = typeof valueA === 'string'
        ? valueA.localeCompare(valueB, currentLanguage === 'zh' ? 'zh-CN' : 'en')
        : valueA - valueB;
      return comparison !== 0 ? comparison * factor : this.compareDefault(a, b);
    });
  }

  // ---------- Rows ----------

  toggleEntry(entryId){
    if (this.expandedEntryIds.has(entryId)){
      this.expandedEntryIds.delete(entryId);
    } else {
      this.expandedEntryIds.add(entryId);
    }
    this.render();
    // Keep keyboard focus on the row that was toggled.
    const rowElement = [...this.tbodyElement.querySelectorAll('.char-row')]
      .find(row => row.dataset.entry === entryId);
    if (rowElement && document.activeElement === document.body) rowElement.focus({ preventScroll: true });
  }

  handleBodyClick(event){
    if (event.target.closest('[data-action="reset"]')){
      this.onResetRequested();
      return;
    }
    const rowElement = event.target.closest('.char-row');
    if (!rowElement) return;
    this.toggleEntry(rowElement.dataset.entry);
  }

  handleRowKeydown(event){
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const rowElement = event.target.closest('.char-row');
    if (!rowElement || event.target !== rowElement) return;
    event.preventDefault();
    this.toggleEntry(rowElement.dataset.entry);
  }

  renderGradeBadge(grade, className){
    if (!GRADE_LETTERS.includes(grade)){
      // Kept apart from D: a missing rating is not a bad one.
      const label = escapeHtml(t('shared.notRated'));
      return `<span class="${className} is-unrated" title="${label}" aria-label="${label}">–</span>`;
    }
    return `<span class="${className}" data-grade="${grade}">${grade}</span>`;
  }

  renderCell(entry, column){
    const character = entry.character;
    const data = entry.data;
    const cellClass = `col-${column.kind}`;

    if (column.kind === 'identity'){
      const avatarSrc = this.imageResolver.getClosedUpIconSrc(character);
      const initial = this.imageResolver.getInitial(character);
      const collabIcon = character.isCollab
        ? `<span class="char-name-collab" title="${escapeHtml(t('shared.collabBadge'))}">${COLLAB_ICON}</span>`
        : '';
      return `<td class="${cellClass}"><div class="char-name">
        <span class="char-chevron">${CHEVRON_ICON}</span>
        <img class="char-avatar" src="${escapeHtml(avatarSrc)}" alt="" data-initial="${escapeHtml(initial)}">
        <span class="char-name-text">${escapeHtml(getDisplayName(character))}${collabIcon}</span>
      </div></td>`;
    }
    if (column.kind === 'role'){
      // The role exactly as written; spaces around "/" only so a long
      // pair can wrap onto two lines.
      const roles = CharacterQuery.splitRoles(getLocalizedField(data, 'role'));
      return `<td class="${cellClass}"><span class="role-text">${roles.map(role => `<span class="role-part">${escapeHtml(role)}</span>`).join(' / ')}</span></td>`;
    }
    if (column.kind === 'awaken'){
      return `<td class="${cellClass}"><span class="awaken-badge" data-awaken="${entry.awakenLevel}">${escapeHtml(entry.awakenLabel)}</span></td>`;
    }
    if (column.kind === 'primary'){
      const tier = entry.tier;
      if (entry.isProvisional && GRADE_LETTERS.includes(tier)){
        return `<td class="${cellClass}"><div class="overall-badge is-provisional" data-grade="${tier}" title="${escapeHtml(t('shared.provisionalTitle'))}">${tier}</div><div class="level-note">${escapeHtml(t('shared.provisionalShort'))}</div></td>`;
      }
      return `<td class="${cellClass}">${this.renderGradeBadge(tier, 'overall-badge')}</td>`;
    }
    return `<td class="${cellClass}">${this.renderGradeBadge(data[column.key], 'grade-badge')}</td>`;
  }

  renderDetailRow(entry){
    const data = entry.data;
    const fields = MODE_CONFIG[this.mode].fields;
    const reviewText = getLocalizedField(data, 'review');
    // A field only gets its own block when it has its own note that
    // says something different from the review — otherwise it would
    // just repeat the brief summary under a different heading.
    const fieldBlocks = fields
      .filter(field => {
        const note = field.noteKey && getLocalizedField(data, field.noteKey);
        return note && note !== reviewText;
      })
      .map(field => `
      <div class="char-detail-block">
        <h4>${escapeHtml(t(field.labelKey))}</h4>
        <p>${escapeHtml(getLocalizedField(data, field.noteKey))}</p>
      </div>`).join('');
    const reviewBlock = `
      <div class="char-detail-block">
        <h4>${escapeHtml(t('shared.review'))}</h4>
        <p>${escapeHtml(reviewText)}</p>
      </div>`;
    const columnCount = this.getColumns().length;
    return `
    <tr class="char-detail-row" data-entry="${escapeHtml(entry.id)}">
      <td colspan="${columnCount}">
        <div class="char-detail">${fieldBlocks}${reviewBlock}</div>
      </td>
    </tr>`;
  }

  // isAlt gives every other character row the faint stripe; an open
  // review stays attached to its row and doesn't shift the pattern.
  renderRow(entry, isAlt){
    const isExpanded = this.expandedEntryIds.has(entry.id);
    const cells = this.getColumns().map(column => this.renderCell(entry, column)).join('');
    const classes = ['char-row', isAlt ? 'is-alt' : '', isExpanded ? 'expanded' : ''].filter(Boolean).join(' ');
    const mainRow = `
    <tr class="${classes}" data-entry="${escapeHtml(entry.id)}" tabindex="0" aria-expanded="${isExpanded}">
      ${cells}
    </tr>`;
    return isExpanded ? mainRow + this.renderDetailRow(entry) : mainRow;
  }

  // ---------- Count and empty states ----------

  countCharacters(entries){
    return new Set(entries.map(entry => entry.character.name)).size;
  }

  // A0: "47 characters" / "Showing 12 of 47 characters".
  // High Awaken, where a character can have several evaluations:
  // "22 evaluations · 13 characters" / "Showing 5 of 22 evaluations · 4 characters".
  renderCount(allEntries, visibleEntries){
    const isFiltered = visibleEntries.length !== allEntries.length;
    const plural = (count, oneKey, manyKey) => formatText(t(count === 1 ? oneKey : manyKey), { count });
    let text;
    if (this.mode === 'a0'){
      text = isFiltered
        ? formatText(t('count.showingCharacters'), { shown: visibleEntries.length, total: allEntries.length })
        : plural(allEntries.length, 'count.character', 'count.characters');
    } else {
      const characters = plural(this.countCharacters(visibleEntries), 'count.character', 'count.characters');
      text = isFiltered
        ? formatText(t('count.showingEvaluations'), { shown: visibleEntries.length, total: allEntries.length, characters })
        : `${plural(allEntries.length, 'count.evaluation', 'count.evaluations')} · ${characters}`;
    }
    this.countElement.textContent = text;
  }

  // Three different empty lists, each with its own message: nothing on
  // the list at all, nothing matching the search, nothing matching the
  // filters (or both together). The last three offer a reset.
  renderEmptyState(isDatasetEmpty){
    const columnCount = this.getColumns().length;
    let title;
    let hint;
    if (isDatasetEmpty){
      title = escapeHtml(t('shared.noCharactersYet'));
      hint = '';
    } else {
      const hasSearch = this.query.hasSearch();
      const hasFilters = this.query.hasFilters(this.mode);
      const searchText = escapeHtml(this.query.search.trim());
      const hintKey = hasSearch && hasFilters ? 'empty.bothHint' : hasSearch ? 'empty.searchHint' : 'empty.filterHint';
      title = escapeHtml(t('empty.title'));
      hint = `<p class="table-empty-hint">${formatText(escapeHtml(t(hintKey)), { query: searchText })}</p>
        <button type="button" class="table-empty-reset" data-action="reset">${escapeHtml(t('empty.reset'))}</button>`;
    }
    this.tbodyElement.innerHTML = `
    <tr class="table-empty-row">
      <td colspan="${columnCount}"><div class="table-empty">
        <p class="table-empty-title">${title}</p>${hint}
      </div></td>
    </tr>`;
  }

  attachAvatarFallbacks(){
    this.tbodyElement.querySelectorAll('img.char-avatar').forEach(imageElement => {
      imageElement.addEventListener('error', () => {
        const fallback = document.createElement('span');
        fallback.className = 'char-avatar char-avatar-fallback';
        fallback.textContent = imageElement.dataset.initial;
        imageElement.replaceWith(fallback);
      }, { once: true });
    });
  }

  render(){
    this.tableElement.dataset.mode = this.mode;
    this.renderHeader();

    const allEntries = this.characterRepository.getEntriesForMode(this.mode);
    const visibleEntries = this.sortEntries(this.query.apply(allEntries, this.mode));
    this.renderCount(allEntries, visibleEntries);

    if (visibleEntries.length === 0){
      this.renderEmptyState(allEntries.length === 0);
    } else {
      this.tbodyElement.innerHTML = visibleEntries
        .map((entry, index) => this.renderRow(entry, index % 2 === 1)).join('');
      this.attachAvatarFallbacks();
    }
    this.onRendered();
  }
}
