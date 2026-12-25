// ============================================================
// I18N — translation dictionary and lookup helper. `t(key)` reads
// from the current language, falling back to English if a key is
// ever missing in a translation (so nothing renders blank).
// Character-authored content (names, roles, notes, reviews) is
// NOT translated here — this only covers the site's own UI text.
// ============================================================
const TRANSLATIONS = {
  en: {
    'nav.brand': 'Gacha Tier List',
    'nav.brandGame': 'Resonance Solstice',
    'section.home': '01 / Overview',
    'section.tierListA0': '02 / First-Copy Investment',
    'section.tierListHighAwaken': '02 / Advanced Investment',
    'section.charactersA0': '03 / Character Database / A0',
    'section.charactersHighAwaken': '03 / Character Database / High Awaken',
    'footer.fanMade': 'Fan-made community reference',
    'footer.purpose': 'Character investment and gacha recommendations',
    'nav.brandHome': 'Resonance Solstice Gacha Tier List — Home',
    'nav.mainLabel': 'Main',
    'theme.toLight': 'Switch to light theme',
    'theme.toDark': 'Switch to dark theme',
    'updated.label': 'Last updated: {date}',
    'pageTitle.home': 'Resonance Solstice Gacha Tier List',
    'pageTitle.tierListA0': 'A0 Tier List | Resonance Solstice',
    'pageTitle.tierListHighAwaken': 'High Awaken Tier List | Resonance Solstice',
    'pageTitle.charactersA0': 'A0 Characters | Resonance Solstice',
    'pageTitle.charactersHighAwaken': 'High Awaken Characters | Resonance Solstice',
    'nav.home': 'Home',
    'nav.tierList': 'Tier List',
    'nav.characters': 'Characters',

    'home.heroEyebrow': 'Community Character Investment Guide',
    'home.heroGame': 'Resonance Solstice',
    'home.heroTagline': 'Pull smarter. Invest efficiently. Build better teams.',
    'home.heroLead': 'A community-made character investment guide designed to help players decide which characters and Awakening levels are worth their resources.',
    'home.entriesLabel': 'Choose a tier list',
    'home.a0Eyebrow': 'First-copy value',
    'home.a0Cta': 'Explore A0 Rankings',
    'home.highAwakenEyebrow': 'Advanced investment',
    'home.highAwakenCta': 'Explore High Awaken Rankings',
    'home.aboutTitle': 'About the Tier List',
    'home.evaluateTitle': 'How We Evaluate Characters',
    'home.intro1': 'In Resonance Solstice, character synergy plays a crucial role in determining overall performance, making it difficult to evaluate a character\'s strength in isolation. A character\'s effectiveness often depends heavily on their teammates, which makes creating a completely objective individual strength ranking challenging.',
    'home.intro2': 'For this reason, this website features two independent tier lists that answer two different questions: "Should I pull this character?" and "Is it worth investing in higher awakenings?" Each tier list uses different evaluation criteria to reflect these distinct investment decisions.',
    'home.intro3': 'As the game has evolved, character design, power creep, and overall stat scaling have changed significantly. Because of this, the tier lists no longer strictly follow the evaluation system or scope used in earlier versions.',
    'home.intro4': 'Since the primary focus of this website is pull recommendations rather than raw character strength, older characters who have fallen behind the current meta or no longer fit into mainstream team compositions may not receive detailed evaluations. Simply put, if a character isn\'t listed, they are generally not recommended as a pull under the current evaluation criteria.',
    'home.a0Desc': 'Is this character worth pulling for at A0? Evaluate first-copy value, overall performance, versatility, and longevity. Recommended primarily for F2P and light-spending players.',
    'home.highAwakenDesc': 'Is it worth investing in additional copies? Evaluate characters at important Awaken breakpoints and determine whether the improvements justify the additional investment.',
    'home.rulesTitle': 'Recommended Rules',
    'home.rule1': '<strong>Prioritize new characters over rerun characters.</strong> Newer characters generally offer better long-term value due to power creep and evolving team compositions.',
    'home.rule2': '<strong>Prioritize supports over DPS carries.</strong> Versatile supports tend to remain useful across multiple teams, while DPS carries are more likely to be replaced by stronger alternatives over time.',
    'home.rule3': '<strong>Don\'t feel pressured to pull for future potential.</strong> If a character is expected to become stronger with future releases, it\'s perfectly fine to wait and pull for them when that happens.',
    'home.rule4': '<strong>These are recommendations, not rules.</strong> At the end of the day, if you genuinely like a character, pull for them regardless of their tier ranking. Enjoying the game matters more than following the meta.',
    'home.lastWordsTitle': 'Last Words',
    'home.lastWords': 'To be fair, these tier lists are still somewhat subjective. While I\'ve consulted several top players and considered their feedback, there may still be gaps, inaccuracies, or things I\'ve overlooked. I appreciate your understanding, and feel free to point out any mistakes or share your suggestions. Feedback is always welcome!',

    'tierList.title': 'Gacha Recommendation Tier List',
    'tierList.emptyTier': 'No characters currently assigned to this tier.',

    'characters.title': 'Characters',
    'characters.searchPlaceholder': 'Search characters…',
    'characters.scrollHint': 'Swipe sideways to see all columns →',

    'shared.modeA0Full': 'A0 Tier List',
    'shared.modeHighAwakenFull': 'High Awaken Tier List',
    'shared.modeA0Short': 'A0',
    'shared.modeHighAwakenShort': 'High Awaken',
    'shared.whatDoTheseMean': 'What do these ratings mean?',
    'shared.tierLabelA0': 'A0 Tier',
    'shared.tierLabelHighAwaken': 'High Awaken Tier',
    'shared.noCharactersYet': 'No characters in this list yet.',
    'shared.tier': 'TIER',
    'shared.provisionalShort': 'PROV.',
    'shared.provisionalTitle': 'Provisional — inferred from the supporting ratings, not yet a confirmed editorial verdict.',
    'shared.provisionalSuffix': ' (provisional)',
    'shared.provisionalTitleHighAwaken': 'Provisional — not yet a confirmed editorial verdict.',
    'shared.collabBadge': 'Collaboration character',
    'banner.title': 'Current Banners',
    'banner.collab': 'Collab',
    'banner.event': 'Event',
    'banner.regular': 'Regular',
    'banner.up': 'UP',
    'banner.collabNow': 'On a collab banner now',
    'banner.eventNow': 'On an event banner now',
    'banner.regularNow': 'On a regular banner now',

    'settings.title': 'Settings',
    'settings.collab': 'Show collab characters',
    'settings.language': 'Language',
    'settings.on': 'On',
    'settings.off': 'Off',

    'grade.excellent': 'Must Have',
    'grade.strong': 'Strong',
    'grade.solid': 'Solid',
    'grade.situational': 'Situational',
    'grade.notRecommended': 'Not Recommended',

    'rating.superStrong': 'Super Strong',
    'rating.strong': 'Strong',
    'rating.average': 'Average',
    'rating.weak': 'Weak',
    'rating.bricked': 'Bricked',

    'field.content': 'Overall Evaluation',
    'field.versatility': 'Versatility',
    'field.longevity': 'Longevity',
    'field.damage': 'Damage / Buffs',
    'field.highDifficulty': 'Survivability',
    'field.costRecovery': 'Cost Regen',
    'field.cardCycling': 'Shuffle',

    'fieldDesc.content': 'Evaluates a character\'s practical usefulness throughout game progression and everyday content, including Early Game Content, Calculation Recording, Daily Activities, and Depth Calculus.',
    'fieldDesc.versatility': 'Evaluates how flexibly a character fits into different team compositions and game content, including their ability to perform effectively across multiple roles and strategies.',
    'fieldDesc.longevity': 'Evaluates a character\'s long-term value and ability to remain relevant as the meta evolves, including how likely they are to stay useful in future team compositions rather than being replaced by newer characters.',
    'fieldDesc.damage': 'Personal output and/or ability to raise team damage.',
    'fieldDesc.highDifficulty': 'How well the character holds up under pressure in high-difficulty endgame content.',
    'fieldDesc.costRecovery': 'Ability to recover, generate, or improve resource/action-cost flow.',
    'fieldDesc.cardCycling': 'Ability to draw, cycle, or accelerate access to useful cards.',

    'explainer.a0': 'How valuable is this character when you obtain their first copy? Use this list if you are mainly deciding whether to pull A0.',
    'explainer.highAwaken': 'How valuable does this character become at an important Awaken breakpoint? Use this list if you are considering multiple copies or long-term investment.',

    'col.character': 'Character',
    'col.role': 'Role',
    'col.a0Tier': 'A0 Tier',
    'col.content': 'Overall Evaluation',
    'col.versatility': 'Versatility',
    'col.longevity': 'Longevity',
    'col.awaken': 'Awaken',
    'col.tier': 'High Awaken Tier',
    'col.damage': 'Damage / Buffs',
    'col.highDifficulty': 'Survivability',
    'col.costRecovery': 'Cost Regen',
    'col.cardCycling': 'Shuffle',

    // Characters toolbar, result count and empty results
    'filter.toolbarLabel': 'Search and filter characters',
    'filter.role': 'Role',
    'filter.allRoles': 'All roles',
    'filter.allTiers': 'All tiers',
    'filter.awaken': 'Awaken level',
    'filter.allAwaken': 'All awaken levels',
    'filter.reset': 'Reset',
    'search.clear': 'Clear search',
    'count.character': '{count} character',
    'count.characters': '{count} characters',
    'count.evaluation': '{count} evaluation',
    'count.evaluations': '{count} evaluations',
    'count.showingCharacters': 'Showing {shown} of {total} characters',
    'count.showingEvaluations': 'Showing {shown} of {total} evaluations · {characters}',
    'empty.title': 'No matching characters found.',
    'empty.searchHint': 'Nothing matches “{query}”. Try a different name.',
    'empty.filterHint': 'No characters match the selected filters. Try changing or clearing them.',
    'empty.bothHint': 'Nothing matches “{query}” with the selected filters. Try adjusting your search or filters.',
    'empty.reset': 'Reset search and filters',
    'shared.notRated': 'Not rated',
    'shared.backToTop': 'Back to top',
    'tooltip.performanceTitle': 'Performance Evaluation',
    'tooltip.openReviewClick': 'Click to read the full review',
    'tooltip.openReviewTap': 'Tap again to read the full review',
    'tooltip.openReviewKey': 'Press Enter to read the full review',

    // Expanded review panel (CharacterReviewView)
    'review.ratingsTitle': 'Supporting Ratings',
    'review.textA0': 'Character Review',
    'review.textHighAwaken': 'Investment Review',
    'review.missing': 'A detailed written review is not currently available.',
    'review.otherAwakens': 'Evaluated Awakens',
    'review.viewHighAwaken': 'High Awaken Evaluations',
    'review.viewA0': 'View A0 Evaluation',
    'review.viewOnTierList': 'View on Tier List',
    'review.current': 'Viewing',
    'review.chipLabel': '{awaken}, {tierLabel} {grade}',
    'review.chipFiltered': 'hidden by the current search or filters',
    'review.filteredOut': '{name} on the {list} is hidden by your current search or filters.',
    'review.resetAndOpen': 'Reset search and filters, then show it'
  },
  zh: {
    'nav.brand': '抽卡梯队榜',
    'nav.brandGame': 'Resonance Solstice',
    'section.home': '01 / 概览',
    'section.tierListA0': '02 / 首张投资',
    'section.tierListHighAwaken': '02 / 进阶投资',
    'section.charactersA0': '03 / 角色数据库 / 0觉',
    'section.charactersHighAwaken': '03 / 角色数据库 / 高追',
    'footer.fanMade': '同人社区参考',
    'footer.purpose': '角色投资与抽卡推荐',
    'nav.brandHome': 'Resonance Solstice 抽卡梯队榜 — 首页',
    'nav.mainLabel': '主导航',
    'theme.toLight': '切换到浅色主题',
    'theme.toDark': '切换到深色主题',
    'updated.label': '最后更新：{date}',
    'pageTitle.home': 'Resonance Solstice 抽卡梯队榜',
    'pageTitle.tierListA0': '0觉榜 | Resonance Solstice',
    'pageTitle.tierListHighAwaken': '高追榜 | Resonance Solstice',
    'pageTitle.charactersA0': '0觉角色 | Resonance Solstice',
    'pageTitle.charactersHighAwaken': '高追角色 | Resonance Solstice',
    'nav.home': '首页',
    'nav.tierList': '梯队榜',
    'nav.characters': '角色',

    'home.heroEyebrow': '社区角色投资指南',
    'home.heroGame': 'Resonance Solstice',
    'home.heroTagline': '抽得更明智，投入更高效，组建更强的队伍。',
    'home.heroLead': '一份由社区制作的角色投资指南，帮助玩家判断哪些角色与觉醒等级值得投入资源。',
    'home.entriesLabel': '选择榜单',
    'home.a0Eyebrow': '首张价值',
    'home.a0Cta': '查看 0 觉榜',
    'home.highAwakenEyebrow': '进阶投入',
    'home.highAwakenCta': '查看高追榜',
    'home.aboutTitle': '关于本榜单',
    'home.evaluateTitle': '评价方式与范围',
    'home.intro1': '在 Resonance Solstice 中，角色之间的联动与配合对整体表现影响极大，因此很难单独评判某个角色的强度。角色的实际效果往往高度依赖队友，这也让制作一份完全客观的个人强度排行变得十分困难。',
    'home.intro2': '基于这个原因，本网站提供两份相互独立的榜单，分别回答两个不同的问题：“这个角色值得抽吗？”和“值得投入更高觉醒吗？”两份榜单采用不同的评价标准，以对应这两种不同的投入决策。',
    'home.intro3': '随着游戏的发展，角色设计、数值膨胀以及整体属性成长都发生了很大变化，因此本榜单不再严格沿用早期版本的评价体系和范围。',
    'home.intro4': '由于本网站的重点是抽卡推荐而非单纯的角色强度，已经落后于当前环境、或不再适配主流队伍的老角色可能不会得到详细评价。简单来说：如果某个角色没有被收录，在当前评价标准下通常不推荐抽取。',
    'home.a0Desc': '这个角色值得在 0 觉时抽取吗？从首张价值、整体表现、泛用性与保值度进行评估。主要面向零氪与轻氪玩家。',
    'home.highAwakenDesc': '值得继续投入更多张数吗？在关键觉醒节点评估角色，判断提升是否值得额外的投入。',
    'home.rulesTitle': '抽卡建议',
    'home.rule1': '<strong>优先抽新角色，而非复刻角色。</strong>由于数值膨胀和队伍环境的变化，新角色通常具有更长期的价值。',
    'home.rule2': '<strong>优先抽辅助，而非输出。</strong>泛用性强的辅助能在多支队伍中长期发挥作用，而输出角色更容易随时间被更强的替代者取代。',
    'home.rule3': '<strong>不必为未来的潜力而焦虑。</strong>如果某个角色预计会在后续版本中变强，等到那时再抽也完全没问题。',
    'home.rule4': '<strong>以上只是建议，并非硬性规则。</strong>归根结底，如果你真心喜欢某个角色，不论其评级如何都可以抽取。享受游戏比追随环境更重要。',
    'home.lastWordsTitle': '写在最后',
    'home.lastWords': '说实话，这些榜单仍带有一定的主观性。虽然我咨询了多位高玩并参考了他们的意见，但仍可能存在疏漏或不准确之处。感谢你的理解，也欢迎指出错误或提出建议，非常欢迎反馈！',

    'tierList.title': '抽卡推荐梯队榜',
    'tierList.emptyTier': '该梯队目前没有角色。',

    'characters.title': '角色列表',
    'characters.searchPlaceholder': '搜索角色…',
    'characters.scrollHint': '左右滑动查看全部列 →',

    'shared.modeA0Full': '0觉榜',
    'shared.modeHighAwakenFull': '高追榜',
    'shared.modeA0Short': '0觉',
    'shared.modeHighAwakenShort': '高追',
    'shared.whatDoTheseMean': '这些评级代表什么？',
    'shared.tierLabelA0': '0觉评级',
    'shared.tierLabelHighAwaken': '高追评级',
    'shared.noCharactersYet': '该榜单暂无角色。',
    'shared.tier': '级',
    'shared.provisionalShort': '暂定',
    'shared.provisionalTitle': '暂定评级——由辅助评分自动推算，尚未经过人工最终确认。',
    'shared.provisionalSuffix': '（暂定）',
    'shared.provisionalTitleHighAwaken': '暂定评级——尚未经过人工最终确认。',
    'shared.collabBadge': '联动角色',
    'banner.title': '当前卡池',
    'banner.collab': '联动',
    'banner.event': '活动',
    'banner.regular': '常规',
    'banner.up': 'UP',
    'banner.collabNow': '联动卡池UP中',
    'banner.eventNow': '活动卡池UP中',
    'banner.regularNow': '常规卡池UP中',

    'settings.title': '设置',
    'settings.collab': '显示联动角色',
    'settings.language': '语言',
    'settings.on': '开',
    'settings.off': '关',

    'grade.excellent': '必抽',
    'grade.strong': '强力',
    'grade.solid': '可用',
    'grade.situational': '看情况',
    'grade.notRecommended': '不推荐',

    'rating.superStrong': '超强',
    'rating.strong': '强',
    'rating.average': '一般',
    'rating.weak': '弱',
    'rating.bricked': '超弱',

    'field.content': '整体评价',
    'field.versatility': '泛用',
    'field.longevity': '保值',
    'field.damage': '出伤/增伤能力',
    'field.highDifficulty': '高难抗压',
    'field.costRecovery': '回费能力',
    'field.cardCycling': '过牌能力',

    'fieldDesc.content': '在开荒、爬塔、日常及深渊等常见内容中的实际使用价值。',
    'fieldDesc.versatility': '角色能融入多少种阵容与内容。',
    'fieldDesc.longevity': '角色的价值能否长期保持不过时，而不是逐渐退出版本。',
    'fieldDesc.damage': '角色自身输出，及/或提升队伍整体伤害的能力。',
    'fieldDesc.highDifficulty': '在高难度终局内容中的抗压与生存能力。',
    'fieldDesc.costRecovery': '回复、产生或改善资源/费用循环的能力。',
    'fieldDesc.cardCycling': '抽牌、过牌或加速获取有用卡牌的能力。',

    'explainer.a0': '这个角色在首次获得（0觉）时的价值如何？如果你主要在纠结要不要0觉抽取，请参考本榜单。',
    'explainer.highAwaken': '这个角色在关键觉醒节点的价值如何？如果你在考虑多抽或长线养成，请参考本榜单。',

    'col.character': '角色',
    'col.role': '定位',
    'col.a0Tier': '0觉评级',
    'col.content': '整体评价',
    'col.versatility': '泛用',
    'col.longevity': '保值',
    'col.awaken': '觉醒',
    'col.tier': '高追评级',
    'col.damage': '出伤/增伤',
    'col.highDifficulty': '高难抗压',
    'col.costRecovery': '回费',
    'col.cardCycling': '过牌',

    'filter.toolbarLabel': '搜索和筛选角色',
    'filter.role': '定位',
    'filter.allRoles': '全部定位',
    'filter.allTiers': '全部评级',
    'filter.awaken': '觉醒等级',
    'filter.allAwaken': '全部觉醒',
    'filter.reset': '重置',
    'search.clear': '清除搜索',
    'count.character': '{count} 名角色',
    'count.characters': '{count} 名角色',
    'count.evaluation': '{count} 条评价',
    'count.evaluations': '{count} 条评价',
    'count.showingCharacters': '显示 {shown} / {total} 名角色',
    'count.showingEvaluations': '显示 {shown} / {total} 条评价 · {characters}',
    'empty.title': '没有找到符合条件的角色。',
    'empty.searchHint': '没有与“{query}”匹配的角色，请换个名字试试。',
    'empty.filterHint': '没有角色符合所选筛选条件，请调整或清除筛选。',
    'empty.bothHint': '在所选筛选条件下没有与“{query}”匹配的角色，请调整搜索或筛选。',
    'empty.reset': '重置搜索和筛选',
    'shared.notRated': '未评级',
    'shared.backToTop': '返回顶部',
    'tooltip.performanceTitle': '表现评价',
    'tooltip.openReviewClick': '点击查看完整评价',
    'tooltip.openReviewTap': '再次点击查看完整评价',
    'tooltip.openReviewKey': '按 Enter 查看完整评价',

    'review.ratingsTitle': '辅助评分',
    'review.textA0': '角色评价',
    'review.textHighAwaken': '培养评价',
    'review.missing': '暂无详细的文字评价。',
    'review.otherAwakens': '已评觉醒',
    'review.viewHighAwaken': '高追评价',
    'review.viewA0': '查看0觉评价',
    'review.viewOnTierList': '在梯队榜中查看',
    'review.current': '当前',
    'review.chipLabel': '{awaken}，{tierLabel} {grade}',
    'review.chipFiltered': '已被当前的搜索或筛选隐藏',
    'review.filteredOut': '{list}中的{name}已被当前的搜索或筛选隐藏。',
    'review.resetAndOpen': '重置搜索和筛选并显示'
  }
};

let currentLanguage = 'en';

function t(key){
  return (TRANSLATIONS[currentLanguage] && TRANSLATIONS[currentLanguage][key])
    || TRANSLATIONS.en[key]
    || key;
}

// Fills {name} placeholders in a translated string, e.g.
// formatText('Showing {shown} of {total}', { shown: 5, total: 47 }).
function formatText(template, values){
  return template.replace(/\{(\w+)\}/g, (match, name) => (name in values ? String(values[name]) : match));
}

// A character's own `name` stays the stable identifier used for
// data-character attributes, lookups, and sort/expand state — it
// never changes with language. This only affects what's shown to
// the reader: the Chinese name when available and selected,
// otherwise the English one.
function getDisplayName(character){
  return (currentLanguage === 'zh' && character.nameZh) ? character.nameZh : character.name;
}

// Same idea as getDisplayName, generalized to any text field on a
// mode's data object (role, review, per-field notes). Looks for a
// `<key>Zh` sibling field; falls back to the English one when the
// Chinese version doesn't exist yet.
function getLocalizedField(data, key){
  const zhKey = key + 'Zh';
  return (currentLanguage === 'zh' && data[zhKey]) ? data[zhKey] : data[key];
}

// Walks every element carrying a data-i18n* attribute and fills it
// in from the current language. Separate attributes for plain text,
// HTML (paragraphs that contain a <strong>), input placeholders,
// tooltips and accessible names, since each needs a different DOM
// property set.
// The page title is set by the app for the current view (pageTitle.*).
function applyStaticTranslations(){
  // Lets screen readers, hyphenation and fonts use the right language.
  document.documentElement.lang = currentLanguage === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const text = t(element.dataset.i18n);
    element.textContent = text;
    // data-text keeps a copy for CSS (e.g. reserving a label's bold width).
    if (element.hasAttribute('data-text')) element.setAttribute('data-text', text);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(element => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.setAttribute('placeholder', t(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll('[data-i18n-title]').forEach(element => {
    element.setAttribute('title', t(element.dataset.i18nTitle));
  });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
    element.setAttribute('aria-label', t(element.dataset.i18nAriaLabel));
  });
}
