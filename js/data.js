// Where character art lives. Both folders hold a same-named file per
// character (matched by `imageKey`, which equals `name` exactly).
const CHARACTER_IMAGE_CONFIG = {
  halfBodyArtDir: 'db/characters/HalfBodyArt/',
  closedUpIconDir: 'db/characters/ClosedUpIcon/',
  extension: '.png'
};

// ============================================================
// ROSTER DATA — this is the "backend". Add, edit, or remove
// characters here directly.
//
//   imageKey : filename (no extension) shared by both art folders.
//              Usually the same as `name`, but must match the image
//              file's spelling exactly (case-sensitive on the live site).
//
//   a0 : the A0 rating (one per character).
//     visible : whether this character appears on the A0 list.
//     tier    : the final S/A/B/C/D verdict (follows the A0 Priority
//               column of the spreadsheet).
//     (the other fields are documented next to A0_RATING_FIELDS)
//
//   highAwaken : optional list of rated Awaken breakpoints. Each entry
//     is shown as its own card/row, so a character can appear more
//     than once (e.g. Masaki at A2, A4 and A5). Characters without
//     this list don't appear on the High Awaken list.
//     awakenLevel : the breakpoint (2 = A2).
//     tier        : the High Awaken Priority column of the spreadsheet.
//     tierIsManual: optional; false marks this tier as provisional
//                   (not yet a confirmed verdict). Left out = final.
//     role / roleZh, review / reviewZh : per breakpoint.
//     (the rating fields are documented next to
//     HIGH_AWAKEN_RATING_FIELDS)
// ============================================================
const CHARACTER_ROSTER = [
  {
    name: 'Anfiya',
    nameZh: '安菲娅',
    imageKey: 'Anfiya',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'B',
      longevity: 'B',
      priority: 'C',
      contentNote: 'Anfiya\'s mechanics are very powerful. When she\'s the leader, you can use Perma Coffin (Infinite-Crowd Control) to clear Calculation Recording. However, in later levels like the more difficult BCRL Battle Plan or the more challenging Depth Calculus, enemies may be immune to any type of crowd control / negative effect. In these situations, Anfiya is not the best character you want to have.',
      contentNoteZh: '机制论外，爬塔特化，逃课优选',
      versatilityNote: 'Anfiya\'s mechanics are very powerful. When she\'s the leader, you can use Perma Coffin (Infinite-Crowd Control) to clear Calculation Recording. However, in later levels like the more difficult BCRL Battle Plan or the more challenging Depth Calculus, enemies may be immune to any type of crowd control / negative effect. In these situations, Anfiya is not the best character you want to have.',
      versatilityNoteZh: '机制论外，爬塔特化，逃课优选',
      longevityNote: 'Anfiya\'s mechanics are very powerful. When she\'s the leader, you can use Perma Coffin (Infinite-Crowd Control) to clear Calculation Recording. However, in later levels like the more difficult BCRL Battle Plan or the more challenging Depth Calculus, enemies may be immune to any type of crowd control / negative effect. In these situations, Anfiya is not the best character you want to have.',
      longevityNoteZh: '机制论外，爬塔特化，逃课优选',
      review: 'Anfiya\'s mechanics are very powerful. When she\'s the leader, you can use Perma Coffin (Infinite-Crowd Control) to clear Calculation Recording. However, in later levels like the more difficult BCRL Battle Plan or the more challenging Depth Calculus, enemies may be immune to any type of crowd control / negative effect. In these situations, Anfiya is not the best character you want to have.',
      reviewZh: '机制论外，爬塔特化，逃课优选'
    }
  },
  {
    name: 'Arina',
    nameZh: '亚莉奈',
    imageKey: 'Arina',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Arina was introduced as a support character in the early stages of the game, designed to relieve stress, but has gradually faded from meta — no meta team can effectively utilize her.',
      contentNoteZh: '谁？查无此人。。。能回血',
      versatilityNote: 'Arina was introduced as a support character in the early stages of the game, designed to relieve stress, but has gradually faded from meta — no meta team can effectively utilize her.',
      versatilityNoteZh: '谁？查无此人。。。能回血',
      longevityNote: 'Arina was introduced as a support character in the early stages of the game, designed to relieve stress, but has gradually faded from meta — no meta team can effectively utilize her.',
      longevityNoteZh: '谁？查无此人。。。能回血',
      review: 'Arina was introduced as a support character in the early stages of the game, designed to relieve stress, but has gradually faded from meta — no meta team can effectively utilize her.',
      reviewZh: '谁？查无此人。。。能回血'
    }
  },
  {
    name: 'Caroline',
    nameZh: '卡洛琳',
    imageKey: 'Caroline',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'C',
      longevity: 'B',
      priority: 'C',
      contentNote: 'A0 Caroline is in a somewhat awkward position, as her kit is almost entirely limited to Electric teams. She can provide the whole team to inflict additional [Electrify] and can inflict a solid amount of [Electrify] herself. With R5, she restores 0.1 Cost for every [Electrify] inflicted, making her one of the best options for Electric teams built around constantly generating [Electrify]. The main downside of A0 Caroline is her lack of versatility. Outside of [Electrify]-focused Electric teams, she offers very little value to other team compositions.',
      contentNoteZh: '0觉还是太弱了，共振五每次引雷给0.1费，电队的优秀回费增伤辅助',
      versatilityNote: 'A0 Caroline is in a somewhat awkward position, as her kit is almost entirely limited to Electric teams. She can provide the whole team to inflict additional [Electrify] and can inflict a solid amount of [Electrify] herself. With R5, she restores 0.1 Cost for every [Electrify] inflicted, making her one of the best options for Electric teams built around constantly generating [Electrify]. The main downside of A0 Caroline is her lack of versatility. Outside of [Electrify]-focused Electric teams, she offers very little value to other team compositions.',
      versatilityNoteZh: '0觉还是太弱了，共振五每次引雷给0.1费，电队的优秀回费增伤辅助',
      longevityNote: 'A0 Caroline is in a somewhat awkward position, as her kit is almost entirely limited to Electric teams. She can provide the whole team to inflict additional [Electrify] and can inflict a solid amount of [Electrify] herself. With R5, she restores 0.1 Cost for every [Electrify] inflicted, making her one of the best options for Electric teams built around constantly generating [Electrify]. The main downside of A0 Caroline is her lack of versatility. Outside of [Electrify]-focused Electric teams, she offers very little value to other team compositions.',
      longevityNoteZh: '0觉还是太弱了，共振五每次引雷给0.1费，电队的优秀回费增伤辅助',
      review: 'A0 Caroline is in a somewhat awkward position, as her kit is almost entirely limited to Electric teams. She can provide the whole team to inflict additional [Electrify] and can inflict a solid amount of [Electrify] herself. With R5, she restores 0.1 Cost for every [Electrify] inflicted, making her one of the best options for Electric teams built around constantly generating [Electrify]. The main downside of A0 Caroline is her lack of versatility. Outside of [Electrify]-focused Electric teams, she offers very little value to other team compositions.',
      reviewZh: '0觉还是太弱了，共振五每次引雷给0.1费，电队的优秀回费增伤辅助'
    }
  },
  {
    name: 'Charlotte',
    nameZh: '夏洛蒂',
    imageKey: 'Charlotte',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Charlotte in A0 is absolutely terrible. Low damage, no damage buffs, lacking everything. The only reason you\'d use Chaos Stones or pulls for her is probably because you really like her. But hey! Pull for her future SP version, that\'ll be much better! Right?',
      contentNoteZh: '？！弱弱！？ 不如等着抽SP我说（',
      versatilityNote: 'Charlotte in A0 is absolutely terrible. Low damage, no damage buffs, lacking everything. The only reason you\'d use Chaos Stones or pulls for her is probably because you really like her. But hey! Pull for her future SP version, that\'ll be much better! Right?',
      versatilityNoteZh: '？！弱弱！？ 不如等着抽SP我说（',
      longevityNote: 'Charlotte in A0 is absolutely terrible. Low damage, no damage buffs, lacking everything. The only reason you\'d use Chaos Stones or pulls for her is probably because you really like her. But hey! Pull for her future SP version, that\'ll be much better! Right?',
      longevityNoteZh: '？！弱弱！？ 不如等着抽SP我说（',
      review: 'Charlotte in A0 is absolutely terrible. Low damage, no damage buffs, lacking everything. The only reason you\'d use Chaos Stones or pulls for her is probably because you really like her. But hey! Pull for her future SP version, that\'ll be much better! Right?',
      reviewZh: '？！弱弱！？ 不如等着抽SP我说（'
    }
  },
  {
    name: 'Chloe',
    nameZh: '克洛伊',
    imageKey: 'Chloe',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'A',
      versatility: 'C',
      longevity: 'B',
      priority: 'B',
      contentNote: 'A0 Chloe is already a solid character. Since new players are guaranteed to get Fenia and Yejue, pulling A0 Chloe can make the early game significantly easier. However, at A0, Chloe lacks versatility and is fairly limited in where she can be used. The upside is that her strong base stats and overall performance help make up for this weakness. Giving her B-Tier in Priority is telling you to get A2 Chloe, as A2 significantly improves her versatility and allows her to fit into a much wider variety of teams.',
      contentNoteZh: '给B是为了告诉你给克洛伊抽2觉，只抽0觉克洛伊不如不抽',
      versatilityNote: 'A0 Chloe is already a solid character. Since new players are guaranteed to get Fenia and Yejue, pulling A0 Chloe can make the early game significantly easier. However, at A0, Chloe lacks versatility and is fairly limited in where she can be used. The upside is that her strong base stats and overall performance help make up for this weakness. Giving her B-Tier in Priority is telling you to get A2 Chloe, as A2 significantly improves her versatility and allows her to fit into a much wider variety of teams.',
      versatilityNoteZh: '给B是为了告诉你给克洛伊抽2觉，只抽0觉克洛伊不如不抽',
      longevityNote: 'A0 Chloe is already a solid character. Since new players are guaranteed to get Fenia and Yejue, pulling A0 Chloe can make the early game significantly easier. However, at A0, Chloe lacks versatility and is fairly limited in where she can be used. The upside is that her strong base stats and overall performance help make up for this weakness. Giving her B-Tier in Priority is telling you to get A2 Chloe, as A2 significantly improves her versatility and allows her to fit into a much wider variety of teams.',
      longevityNoteZh: '给B是为了告诉你给克洛伊抽2觉，只抽0觉克洛伊不如不抽',
      review: 'A0 Chloe is already a solid character. Since new players are guaranteed to get Fenia and Yejue, pulling A0 Chloe can make the early game significantly easier. However, at A0, Chloe lacks versatility and is fairly limited in where she can be used. The upside is that her strong base stats and overall performance help make up for this weakness. Giving her B-Tier in Priority is telling you to get A2 Chloe, as A2 significantly improves her versatility and allows her to fit into a much wider variety of teams.',
      reviewZh: '给B是为了告诉你给克洛伊抽2觉，只抽0觉克洛伊不如不抽'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'S',
        cardCycling: 'A',
        review: 'A2 Chloe offers an excellent combination of Cost Regen, deck cycling, and off-field damage, allowing her to deal damage even when you\'re playing other characters\' Skill Cards. Her ability to contribute to the team\'s damage output without interrupting its rotation makes her an exceptionally valuable character. Overall, A2 offers excellent investment value and is recommended.',
        reviewZh: '兼顾回费和过牌循环，高贵的轴外输出角色，性价比相当高'
      }
    ]
  },
  {
    name: 'Connor',
    nameZh: '柯娜',
    imageKey: 'Connor',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Connor really needs Tennie to work properly. By herself, she is honestly a pain to use. Her blue cards are highly efficient, but the overall stats and values in her kit simply haven’t kept up with the current meta. Spending Chaos Stones or pulls specifically to get her is generally a waste. However, losing a 50/50 to her isn’t too bad if you already have Tennie, as the two can form a very tanky team. Even then, the team may struggle to stay truly tanky in high difficulty content like Depth Calculus or BCRL Battle Plan.',
      contentNoteZh: '说是输出，其实没伤害，真别抽，歪出来和苔妮组一起你就玩吧，一玩一个不吱声',
      versatilityNote: 'A0 Connor really needs Tennie to work properly. By herself, she is honestly a pain to use. Her blue cards are highly efficient, but the overall stats and values in her kit simply haven’t kept up with the current meta. Spending Chaos Stones or pulls specifically to get her is generally a waste. However, losing a 50/50 to her isn’t too bad if you already have Tennie, as the two can form a very tanky team. Even then, the team may struggle to stay truly tanky in high difficulty content like Depth Calculus or BCRL Battle Plan.',
      versatilityNoteZh: '说是输出，其实没伤害，真别抽，歪出来和苔妮组一起你就玩吧，一玩一个不吱声',
      longevityNote: 'A0 Connor really needs Tennie to work properly. By herself, she is honestly a pain to use. Her blue cards are highly efficient, but the overall stats and values in her kit simply haven’t kept up with the current meta. Spending Chaos Stones or pulls specifically to get her is generally a waste. However, losing a 50/50 to her isn’t too bad if you already have Tennie, as the two can form a very tanky team. Even then, the team may struggle to stay truly tanky in high difficulty content like Depth Calculus or BCRL Battle Plan.',
      longevityNoteZh: '说是输出，其实没伤害，真别抽，歪出来和苔妮组一起你就玩吧，一玩一个不吱声',
      review: 'A0 Connor really needs Tennie to work properly. By herself, she is honestly a pain to use. Her blue cards are highly efficient, but the overall stats and values in her kit simply haven’t kept up with the current meta. Spending Chaos Stones or pulls specifically to get her is generally a waste. However, losing a 50/50 to her isn’t too bad if you already have Tennie, as the two can form a very tanky team. Even then, the team may struggle to stay truly tanky in high difficulty content like Depth Calculus or BCRL Battle Plan.',
      reviewZh: '说是输出，其实没伤害，真别抽，歪出来和苔妮组一起你就玩吧，一玩一个不吱声'
    }
  },
  {
    name: 'Dorothy',
    nameZh: '多萝西',
    imageKey: 'Dorothy',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'B',
      versatility: 'A',
      longevity: 'D',
      priority: 'C',
      contentNote: 'A0 Dorothy is playable even with some SR and R characters, but her damage is relatively low compared to newer-generation DPS carries. She can work with a wide variety of supports, and stronger supports can definitely improve her damage, but the amount of investment required is simply too high for the return you get. Her current ceiling is probably around 15B total damage in 3 minutes with a full A5 team. That might sound high at first, but considering the entire team is A5, the actual performance is not particularly impressive.',
      contentNoteZh: '炸批是区。。。抽一个和几个SR，R组队就能玩但是伤害感人，高觉队伍和其他C比起来也是区',
      versatilityNote: 'A0 Dorothy is playable even with some SR and R characters, but her damage is relatively low compared to newer-generation DPS carries. She can work with a wide variety of supports, and stronger supports can definitely improve her damage, but the amount of investment required is simply too high for the return you get. Her current ceiling is probably around 15B total damage in 3 minutes with a full A5 team. That might sound high at first, but considering the entire team is A5, the actual performance is not particularly impressive.',
      versatilityNoteZh: '炸批是区。。。抽一个和几个SR，R组队就能玩但是伤害感人，高觉队伍和其他C比起来也是区',
      longevityNote: 'A0 Dorothy is playable even with some SR and R characters, but her damage is relatively low compared to newer-generation DPS carries. She can work with a wide variety of supports, and stronger supports can definitely improve her damage, but the amount of investment required is simply too high for the return you get. Her current ceiling is probably around 15B total damage in 3 minutes with a full A5 team. That might sound high at first, but considering the entire team is A5, the actual performance is not particularly impressive.',
      longevityNoteZh: '炸批是区。。。抽一个和几个SR，R组队就能玩但是伤害感人，高觉队伍和其他C比起来也是区',
      review: 'A0 Dorothy is playable even with some SR and R characters, but her damage is relatively low compared to newer-generation DPS carries. She can work with a wide variety of supports, and stronger supports can definitely improve her damage, but the amount of investment required is simply too high for the return you get. Her current ceiling is probably around 15B total damage in 3 minutes with a full A5 team. That might sound high at first, but considering the entire team is A5, the actual performance is not particularly impressive.',
      reviewZh: '炸批是区。。。抽一个和几个SR，R组队就能玩但是伤害感人，高觉队伍和其他C比起来也是区'
    }
  },
  {
    name: 'Dustin',
    nameZh: '达斯廷',
    imageKey: 'Dustin',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'B',
      longevity: 'A',
      priority: 'C',
      contentNote: 'A0 Dustin can support Ikara without any problems, as his kit provides exactly what Ikara wants. However, in an Ikara team, you generally don\'t want to use Dustin\'s Ultimate unless you have A1 Dustin. He can also be used as a support in Dorothy teams, or he can form his own Discard-Explosive Team with Nayuta if you have the weapon [Retraction Bomb MK3].',
      contentNoteZh: '0觉可以和龙娘一队，但是最好1觉，进其他队的话有些疲软',
      versatilityNote: 'A0 Dustin can support Ikara without any problems, as his kit provides exactly what Ikara wants. However, in an Ikara team, you generally don\'t want to use Dustin\'s Ultimate unless you have A1 Dustin. He can also be used as a support in Dorothy teams, or he can form his own Discard-Explosive Team with Nayuta if you have the weapon [Retraction Bomb MK3].',
      versatilityNoteZh: '0觉可以和龙娘一队，但是最好1觉，进其他队的话有些疲软',
      longevityNote: 'A0 Dustin can support Ikara without any problems, as his kit provides exactly what Ikara wants. However, in an Ikara team, you generally don\'t want to use Dustin\'s Ultimate unless you have A1 Dustin. He can also be used as a support in Dorothy teams, or he can form his own Discard-Explosive Team with Nayuta if you have the weapon [Retraction Bomb MK3].',
      longevityNoteZh: '0觉可以和龙娘一队，但是最好1觉，进其他队的话有些疲软',
      review: 'A0 Dustin can support Ikara without any problems, as his kit provides exactly what Ikara wants. However, in an Ikara team, you generally don\'t want to use Dustin\'s Ultimate unless you have A1 Dustin. He can also be used as a support in Dorothy teams, or he can form his own Discard-Explosive Team with Nayuta if you have the weapon [Retraction Bomb MK3].',
      reviewZh: '0觉可以和龙娘一队，但是最好1觉，进其他队的话有些疲软'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'B',
        costRecovery: 'C',
        cardCycling: 'B',
        review: 'A2 Dustin can be paired with Hecate, Ikara, Chen Shuxian, and Chloe to form arguably the strongest team in the current meta. When compared to other teams at equivalent Awakening levels, this lineup consistently outperforms the competition by a comfortable margin.',
        reviewZh: '可以组最强一队 红炎陨'
      }
    ]
  },
  {
    name: 'Eliade',
    nameZh: '伊利亚德',
    imageKey: 'Eliade',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'S',
      versatility: 'A',
      longevity: 'A',
      priority: 'A',
      contentNote: 'A0 Eliade can pretty much do everything. He reduces Final DMG Taken, and his damage can carry over between waves, which significantly reduces the time needed for daily battles. He also makes surviving high-difficulty content like Depth Calculus and BCRL Battle Plan much easier. Since he can inflict [Erode], you can equip [Crimson Prophecy] to further improve the team\'s survivability. And if the enemy can be affected by [Chill], high-difficulty content basically stops feeling like high difficulty.',
      contentNoteZh: '有冻结减伤 日常能跨波 攻坚能抗压 蚀灭能深红 高难本先打开面板看看吃不吃冻结，吃冻结就不是高难',
      versatilityNote: 'A0 Eliade can pretty much do everything. He reduces Final DMG Taken, and his damage can carry over between waves, which significantly reduces the time needed for daily battles. He also makes surviving high-difficulty content like Depth Calculus and BCRL Battle Plan much easier. Since he can inflict [Erode], you can equip [Crimson Prophecy] to further improve the team\'s survivability. And if the enemy can be affected by [Chill], high-difficulty content basically stops feeling like high difficulty.',
      versatilityNoteZh: '有冻结减伤 日常能跨波 攻坚能抗压 蚀灭能深红 高难本先打开面板看看吃不吃冻结，吃冻结就不是高难',
      longevityNote: 'A0 Eliade can pretty much do everything. He reduces Final DMG Taken, and his damage can carry over between waves, which significantly reduces the time needed for daily battles. He also makes surviving high-difficulty content like Depth Calculus and BCRL Battle Plan much easier. Since he can inflict [Erode], you can equip [Crimson Prophecy] to further improve the team\'s survivability. And if the enemy can be affected by [Chill], high-difficulty content basically stops feeling like high difficulty.',
      longevityNoteZh: '有冻结减伤 日常能跨波 攻坚能抗压 蚀灭能深红 高难本先打开面板看看吃不吃冻结，吃冻结就不是高难',
      review: 'A0 Eliade can pretty much do everything. He reduces Final DMG Taken, and his damage can carry over between waves, which significantly reduces the time needed for daily battles. He also makes surviving high-difficulty content like Depth Calculus and BCRL Battle Plan much easier. Since he can inflict [Erode], you can equip [Crimson Prophecy] to further improve the team\'s survivability. And if the enemy can be affected by [Chill], high-difficulty content basically stops feeling like high difficulty.',
      reviewZh: '有冻结减伤 日常能跨波 攻坚能抗压 蚀灭能深红 高难本先打开面板看看吃不吃冻结，吃冻结就不是高难'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'B',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'C',
        costRecovery: 'B',
        cardCycling: 'D',
        review: 'A2 Eliade follows the typical DPS Carry awakening progression, with A1 providing ATK Boost and A2 offering additional damage amplification (not normal dmg amp, just do more dmg). While these awakenings are generally not worth chasing, A2 Eliade is still a solid option for tackling high-difficulty content.',
        reviewZh: '正常主C 1觉的练功 以及2觉的增伤 一般不推荐抽取 拿来攻坚不错'
      },
      {
        awakenLevel: 4,
        tier: 'D',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'A',
        costRecovery: 'B',
        cardCycling: 'D',
        review: 'A4 Eliade significantly improves his survivability, making him more reliable in high-difficulty content. However, if you\'re willing to invest in an A4 character specifically to tackle challenging content, you\'re much better off getting A4 Slokai instead.',
        reviewZh: '不是很推荐抽4觉 抽4觉拿来攻坚不如抽4觉教皇'
      }
    ]
  },
  {
    name: 'Helena',
    nameZh: '海伦娜',
    imageKey: 'Helena',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'A',
      longevity: 'B',
      priority: 'A',
      contentNote: 'A0 Helena is mainly used for healing and deck cycling, and she performs both roles fairly well. One important thing to do after getting Helena is to max out her [Gem Box] skill node, as it provides much-needed Cost Regen to compensate for her relatively expensive kit, even with her Resonance nodes upgraded. Overall, she\'s a decent and reliable support who offers both card shuffling and team sustain, making her a solid option for teams that need a bit of both.',
      contentNoteZh: '0觉主要用来奶和过牌，需要点小共振回费才算完整',
      versatilityNote: 'A0 Helena is mainly used for healing and deck cycling, and she performs both roles fairly well. One important thing to do after getting Helena is to max out her [Gem Box] skill node, as it provides much-needed Cost Regen to compensate for her relatively expensive kit, even with her Resonance nodes upgraded. Overall, she\'s a decent and reliable support who offers both card shuffling and team sustain, making her a solid option for teams that need a bit of both.',
      versatilityNoteZh: '0觉主要用来奶和过牌，需要点小共振回费才算完整',
      longevityNote: 'A0 Helena is mainly used for healing and deck cycling, and she performs both roles fairly well. One important thing to do after getting Helena is to max out her [Gem Box] skill node, as it provides much-needed Cost Regen to compensate for her relatively expensive kit, even with her Resonance nodes upgraded. Overall, she\'s a decent and reliable support who offers both card shuffling and team sustain, making her a solid option for teams that need a bit of both.',
      longevityNoteZh: '0觉主要用来奶和过牌，需要点小共振回费才算完整',
      review: 'A0 Helena is mainly used for healing and deck cycling, and she performs both roles fairly well. One important thing to do after getting Helena is to max out her [Gem Box] skill node, as it provides much-needed Cost Regen to compensate for her relatively expensive kit, even with her Resonance nodes upgraded. Overall, she\'s a decent and reliable support who offers both card shuffling and team sustain, making her a solid option for teams that need a bit of both.',
      reviewZh: '0觉主要用来奶和过牌，需要点小共振回费才算完整'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'B',
        highDifficulty: 'B',
        costRecovery: 'C',
        cardCycling: 'A',
        review: 'A2 Helena improves her deck cycling capabilities while providing a 50% Derivative Card DMG Boost. This offers a noticeable damage increase for characters such as D-Ramis, whose Leader Skills deal multiple instances of damage through Derivative Cards.',
        reviewZh: '2觉提升了过牌能力，并且为衍生卡提供了50%的增伤，对朵拉等大招多段伤害的角色有不错提升'
      },
      {
        awakenLevel: 5,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'B',
        costRecovery: 'C',
        cardCycling: 'A',
        review: 'A5 Helena is primarily designed for HP-based teams, providing a permanent 60% Final DMG Boost once fully stacked. However, due to her numerical limitations and the randomness of her skills, she requires another teammate capable of increasing Max HP to reach the maximum stacks. This makes A5 a relatively niche and low-priority investment.',
        reviewZh: '5觉主要服务于生命队，叠满后可以提供常驻60终伤加成，但是由于自身数值限制和技能随机性，刚需另一名队友才能叠满生命上限'
      }
    ]
  },
  {
    name: 'Wensheng',
    nameZh: '闻笙',
    imageKey: 'Wensheng',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'D',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Why is he in the game?',
      contentNoteZh: '路边',
      versatilityNote: 'Why is he in the game?',
      versatilityNoteZh: '路边',
      longevityNote: 'Why is he in the game?',
      longevityNoteZh: '路边',
      review: 'Why is he in the game?',
      reviewZh: '路边'
    }
  },
  {
    name: 'Slokai',
    nameZh: '斯洛卡伊',
    imageKey: 'Slokai',
    isCollab: true,
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'S',
      versatility: 'A',
      longevity: 'A',
      priority: 'A',
      contentNote: 'A0 Slokai has solid survivability thanks to her built-in \'Lifesteal\', making her a great option for clearing early-game content. She\'s somewhat similar to Ushana, but with the advantage of being much less dependent on teammates to function properly. If you\'re a beginner who desperately needs a DPS carry, Slokai is definitely worth considering pulling for.',
      contentNoteZh: '生存可以，自带吸血，开荒好用， 类似于不依赖队友的乌刹那，缺C可以抽',
      versatilityNote: 'A0 Slokai has solid survivability thanks to her built-in \'Lifesteal\', making her a great option for clearing early-game content. She\'s somewhat similar to Ushana, but with the advantage of being much less dependent on teammates to function properly. If you\'re a beginner who desperately needs a DPS carry, Slokai is definitely worth considering pulling for.',
      versatilityNoteZh: '生存可以，自带吸血，开荒好用， 类似于不依赖队友的乌刹那，缺C可以抽',
      longevityNote: 'A0 Slokai has solid survivability thanks to her built-in \'Lifesteal\', making her a great option for clearing early-game content. She\'s somewhat similar to Ushana, but with the advantage of being much less dependent on teammates to function properly. If you\'re a beginner who desperately needs a DPS carry, Slokai is definitely worth considering pulling for.',
      longevityNoteZh: '生存可以，自带吸血，开荒好用， 类似于不依赖队友的乌刹那，缺C可以抽',
      review: 'A0 Slokai has solid survivability thanks to her built-in \'Lifesteal\', making her a great option for clearing early-game content. She\'s somewhat similar to Ushana, but with the advantage of being much less dependent on teammates to function properly. If you\'re a beginner who desperately needs a DPS carry, Slokai is definitely worth considering pulling for.',
      reviewZh: '生存可以，自带吸血，开荒好用， 类似于不依赖队友的乌刹那，缺C可以抽'
    },
    highAwaken: [
      {
        awakenLevel: 1,
        tier: 'A',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'B',
        highDifficulty: 'A',
        costRecovery: 'C',
        cardCycling: 'C',
        review: 'A1 Slokai provides essential ATK stacking for her role as a DPS Carry, significantly improving her damage potential over the course of a battle. A1 is a highly recommended investment if you intend to use her as your Main Carry.',
        reviewZh: '1觉属输出位必备练功'
      },
      {
        awakenLevel: 4,
        tier: 'B',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'B',
        highDifficulty: 'S',
        costRecovery: 'C',
        cardCycling: 'C',
        review: 'A4 Slokai significantly improves her survivability in high-pressure, high-difficulty content, making her a much more reliable DPS Carry. However, A5 is purely a damage-oriented awakening that offers relatively poor investment value and is therefore not worth discussing further.',
        reviewZh: '4觉极大提高高难抗压能力 5觉纯增伤觉醒性价比低，不额外赘述'
      }
    ]
  },
  {
    name: 'Hayabusa',
    nameZh: '隼',
    imageKey: 'Hayabusa',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'C',
      longevity: 'C',
      priority: 'D',
      contentNote: 'Compared to other A0 supports, Hayabusa simply isn\'t that valuable to pull. He can work as a DPS carry in the early game, but if you\'re spending around 70 pulls to get him, you might as well pull for a stronger and more dedicated DPS carry instead. If you really want to play Hayabusa, A4 is the main target because it gives him and the team 40% Final DMG Boost. Outside of going for A4, there isn\'t much reason to specifically pull for him.',
      contentNoteZh: '4觉吓哭了，0觉路边',
      versatilityNote: 'Compared to other A0 supports, Hayabusa simply isn\'t that valuable to pull. He can work as a DPS carry in the early game, but if you\'re spending around 70 pulls to get him, you might as well pull for a stronger and more dedicated DPS carry instead. If you really want to play Hayabusa, A4 is the main target because it gives him and the team 40% Final DMG Boost. Outside of going for A4, there isn\'t much reason to specifically pull for him.',
      versatilityNoteZh: '4觉吓哭了，0觉路边',
      longevityNote: 'Compared to other A0 supports, Hayabusa simply isn\'t that valuable to pull. He can work as a DPS carry in the early game, but if you\'re spending around 70 pulls to get him, you might as well pull for a stronger and more dedicated DPS carry instead. If you really want to play Hayabusa, A4 is the main target because it gives him and the team 40% Final DMG Boost. Outside of going for A4, there isn\'t much reason to specifically pull for him.',
      longevityNoteZh: '4觉吓哭了，0觉路边',
      review: 'Compared to other A0 supports, Hayabusa simply isn\'t that valuable to pull. He can work as a DPS carry in the early game, but if you\'re spending around 70 pulls to get him, you might as well pull for a stronger and more dedicated DPS carry instead. If you really want to play Hayabusa, A4 is the main target because it gives him and the team 40% Final DMG Boost. Outside of going for A4, there isn\'t much reason to specifically pull for him.',
      reviewZh: '4觉吓哭了，0觉路边'
    },
    highAwaken: [
      {
        awakenLevel: 4,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'S',
        highDifficulty: 'D',
        costRecovery: 'A',
        cardCycling: 'D',
        review: 'A4 Hayabusa is an older character who is generally not recommended for use below A4. He provides some of the highest Final DMG Boost and DMG Taken Increase multipliers in the game, while having the advantage of not needing to play his own Skill Cards. Although A4 is a Key Awaken, his overall investment priority is relatively low due to his age and limited versatility.',
        reviewZh: '老角色，没四觉不推荐上场 最高终伤易伤乘区，而且可以不打自身技能牌 胖虎皮套'
      }
    ]
  },
  {
    name: 'Ikara',
    nameZh: '伊卡拉',
    imageKey: 'Ikara',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'A',
      longevity: 'A',
      priority: 'A',
      contentNote: 'A0 Ikara is a pure deck-cycling support, and she is absolutely busted at what she does.',
      contentNoteZh: '0觉纯循环拐，但是循环很超模',
      versatilityNote: 'A0 Ikara is a pure deck-cycling support, and she is absolutely busted at what she does.',
      versatilityNoteZh: '0觉纯循环拐，但是循环很超模',
      longevityNote: 'A0 Ikara is a pure deck-cycling support, and she is absolutely busted at what she does.',
      longevityNoteZh: '0觉纯循环拐，但是循环很超模',
      review: 'A0 Ikara is a pure deck-cycling support, and she is absolutely busted at what she does.',
      reviewZh: '0觉纯循环拐，但是循环很超模'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        role: 'Support',
        roleZh: '辅助',
        damage: 'B',
        highDifficulty: 'A',
        costRecovery: 'A',
        cardCycling: 'A',
        review: 'A2 Ikara significantly improves the team\'s survivability at the start of battle while providing additional Cost Regen and various DMG Boost effects. She can even serve as the Main Carry if you don\'t have a proper DPS character available. Overall, A2 is a highly recommended Key Awaken thanks to her versatility and excellent investment value.',
        reviewZh: '2觉可开局抗压，并且多一些杂七杂八的回费和增伤，实在没主C可以当主C用'
      },
      {
        awakenLevel: 4,
        tier: 'S',
        role: 'Support',
        roleZh: '辅助',
        damage: 'B',
        highDifficulty: 'A',
        costRecovery: 'S',
        cardCycling: 'S',
        review: 'A4 Ikara becomes an absolute monster in both Cost Regen and deck cycling, while also gaining a noticeable increase in her personal damage output. Although A2 is already sufficient for most players, A4 further strengthens her capabilities as an exceptionally powerful support.',
        reviewZh: '4觉强化为回费过牌三体人 自身伤害也有增加'
      },
      {
        awakenLevel: 5,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'A',
        costRecovery: 'S',
        cardCycling: 'S',
        review: 'A5 Ikara used to be an absolute joke, providing nothing but Red Card Final DMG Boost. However, after receiving her buffs, A5 finally feels like a proper fifth awakening. Her personal damage output is now strong enough for her to serve as a legitimate Main Carry while retaining her exceptional Cost Regen, deck cycling, and survivability.',
        reviewZh: '之前5觉特别的幽默 只有红卡终伤 现在增强以后是个合格的5觉了 能当主C'
      }
    ]
  },
  {
    name: 'Ikoma',
    nameZh: '生驹',
    imageKey: 'Ikoma',
    isCollab: true,
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Ikoma is from the first collaboration with Koutetsujou no Kabaneri, and unfortunately, A0 Ikoma\'s stats are absolutely terrible by current standards. On top of that, there is currently no way to obtain him again, so even if you wanted to invest in him, you can\'t. Yeah, he\'s basically just trash at this point.',
      contentNoteZh: '第一次联动，dddd',
      versatilityNote: 'Ikoma is from the first collaboration with Koutetsujou no Kabaneri, and unfortunately, A0 Ikoma\'s stats are absolutely terrible by current standards. On top of that, there is currently no way to obtain him again, so even if you wanted to invest in him, you can\'t. Yeah, he\'s basically just trash at this point.',
      versatilityNoteZh: '第一次联动，dddd',
      longevityNote: 'Ikoma is from the first collaboration with Koutetsujou no Kabaneri, and unfortunately, A0 Ikoma\'s stats are absolutely terrible by current standards. On top of that, there is currently no way to obtain him again, so even if you wanted to invest in him, you can\'t. Yeah, he\'s basically just trash at this point.',
      longevityNoteZh: '第一次联动，dddd',
      review: 'Ikoma is from the first collaboration with Koutetsujou no Kabaneri, and unfortunately, A0 Ikoma\'s stats are absolutely terrible by current standards. On top of that, there is currently no way to obtain him again, so even if you wanted to invest in him, you can\'t. Yeah, he\'s basically just trash at this point.',
      reviewZh: '第一次联动，dddd'
    }
  },
  {
    name: 'Ilona',
    nameZh: '伊洛娜',
    imageKey: 'Ilona',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'B',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Ilona is like most of the early off-meta characters in the standard pool. She simply isn\'t worth spending pulls specifically to get. If you get her from the Beginner Banner or lose a 50/50 to her, she is still playable since she can synergize with many characters. However, she suffers from the same problem as many older characters, which is that her stats are simply too low compared to newer options.',
      contentNoteZh: '时代的眼泪，能玩但是为啥要玩',
      versatilityNote: 'A0 Ilona is like most of the early off-meta characters in the standard pool. She simply isn\'t worth spending pulls specifically to get. If you get her from the Beginner Banner or lose a 50/50 to her, she is still playable since she can synergize with many characters. However, she suffers from the same problem as many older characters, which is that her stats are simply too low compared to newer options.',
      versatilityNoteZh: '时代的眼泪，能玩但是为啥要玩',
      longevityNote: 'A0 Ilona is like most of the early off-meta characters in the standard pool. She simply isn\'t worth spending pulls specifically to get. If you get her from the Beginner Banner or lose a 50/50 to her, she is still playable since she can synergize with many characters. However, she suffers from the same problem as many older characters, which is that her stats are simply too low compared to newer options.',
      longevityNoteZh: '时代的眼泪，能玩但是为啥要玩',
      review: 'A0 Ilona is like most of the early off-meta characters in the standard pool. She simply isn\'t worth spending pulls specifically to get. If you get her from the Beginner Banner or lose a 50/50 to her, she is still playable since she can synergize with many characters. However, she suffers from the same problem as many older characters, which is that her stats are simply too low compared to newer options.',
      reviewZh: '时代的眼泪，能玩但是为啥要玩'
    }
  },
  {
    name: 'Ithos',
    nameZh: '伊索斯',
    imageKey: 'Ithos',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'A',
      longevity: 'C',
      priority: 'C',
      contentNote: 'A0 Ithos is a pure healer, and he works perfectly fine at A0. However, in the current meta, a dedicated healer is rarely necessary since many DPS carries and damage-boosting supports already provide enough healing or survivability for the team. He can definitely be useful for new players who need extra healing to survive, but his value drops significantly once you reach late-game content and have access to stronger teams with built-in sustain.',
      contentNoteZh: '纯回血，现在队伍自己都带点生存手段也用不上他，新手抽一个前期用用可以，但是有点太奢侈了',
      versatilityNote: 'A0 Ithos is a pure healer, and he works perfectly fine at A0. However, in the current meta, a dedicated healer is rarely necessary since many DPS carries and damage-boosting supports already provide enough healing or survivability for the team. He can definitely be useful for new players who need extra healing to survive, but his value drops significantly once you reach late-game content and have access to stronger teams with built-in sustain.',
      versatilityNoteZh: '纯回血，现在队伍自己都带点生存手段也用不上他，新手抽一个前期用用可以，但是有点太奢侈了',
      longevityNote: 'A0 Ithos is a pure healer, and he works perfectly fine at A0. However, in the current meta, a dedicated healer is rarely necessary since many DPS carries and damage-boosting supports already provide enough healing or survivability for the team. He can definitely be useful for new players who need extra healing to survive, but his value drops significantly once you reach late-game content and have access to stronger teams with built-in sustain.',
      longevityNoteZh: '纯回血，现在队伍自己都带点生存手段也用不上他，新手抽一个前期用用可以，但是有点太奢侈了',
      review: 'A0 Ithos is a pure healer, and he works perfectly fine at A0. However, in the current meta, a dedicated healer is rarely necessary since many DPS carries and damage-boosting supports already provide enough healing or survivability for the team. He can definitely be useful for new players who need extra healing to survive, but his value drops significantly once you reach late-game content and have access to stronger teams with built-in sustain.',
      reviewZh: '纯回血，现在队伍自己都带点生存手段也用不上他，新手抽一个前期用用可以，但是有点太奢侈了'
    }
  },
  {
    name: 'Jalhay',
    nameZh: '雅莱',
    imageKey: 'Jalhay',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'B',
      longevity: 'C',
      priority: 'B',
      contentNote: 'A0 Jalhay has a very solid kit, doing a decent job at reducing enemy ATK and shrinking the card pool to improve deck cycling, which makes her fairly versatile across different teams. On the other hand, she lacks meaningful DMG Boost utility, which limits her value compared to newer supports. Even though her kit has been changed to focus more on Psychic DMG, future Psychic DPS carries won\'t really need her, so this change doesn\'t do much to improve her long-term value.',
      contentNoteZh: '国际服这个版本的话还是挺有料的 缺点就是没什么拐力',
      versatilityNote: 'A0 Jalhay has a very solid kit, doing a decent job at reducing enemy ATK and shrinking the card pool to improve deck cycling, which makes her fairly versatile across different teams. On the other hand, she lacks meaningful DMG Boost utility, which limits her value compared to newer supports. Even though her kit has been changed to focus more on Psychic DMG, future Psychic DPS carries won\'t really need her, so this change doesn\'t do much to improve her long-term value.',
      versatilityNoteZh: '国际服这个版本的话还是挺有料的 缺点就是没什么拐力',
      longevityNote: 'A0 Jalhay has a very solid kit, doing a decent job at reducing enemy ATK and shrinking the card pool to improve deck cycling, which makes her fairly versatile across different teams. On the other hand, she lacks meaningful DMG Boost utility, which limits her value compared to newer supports. Even though her kit has been changed to focus more on Psychic DMG, future Psychic DPS carries won\'t really need her, so this change doesn\'t do much to improve her long-term value.',
      longevityNoteZh: '国际服这个版本的话还是挺有料的 缺点就是没什么拐力',
      review: 'A0 Jalhay has a very solid kit, doing a decent job at reducing enemy ATK and shrinking the card pool to improve deck cycling, which makes her fairly versatile across different teams. On the other hand, she lacks meaningful DMG Boost utility, which limits her value compared to newer supports. Even though her kit has been changed to focus more on Psychic DMG, future Psychic DPS carries won\'t really need her, so this change doesn\'t do much to improve her long-term value.',
      reviewZh: '国际服这个版本的话还是挺有料的 缺点就是没什么拐力'
    }
  },
  {
    name: 'Joshua',
    nameZh: '约书亚',
    imageKey: 'Joshua',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'A',
      versatility: 'C',
      longevity: 'B',
      priority: 'C',
      contentNote: 'A0 Joshua is a solid character, especially since Joshua\'s base kit is already complete and the awakenings don\'t add any major new mechanics. Joshua can be used as a decent Cost Regen option for teams that frequently use [Reverengy] cards. With some future characters, Joshua can also be used as the Leader and deal a large amount of damage. The main downside is that [Shadowcraft] and Demon-God mechanics may be too outdated compared to newer systems.',
      contentNoteZh: '还行，就是暗艺有点疲软',
      versatilityNote: 'A0 Joshua is a solid character, especially since Joshua\'s base kit is already complete and the awakenings don\'t add any major new mechanics. Joshua can be used as a decent Cost Regen option for teams that frequently use [Reverengy] cards. With some future characters, Joshua can also be used as the Leader and deal a large amount of damage. The main downside is that [Shadowcraft] and Demon-God mechanics may be too outdated compared to newer systems.',
      versatilityNoteZh: '还行，就是暗艺有点疲软',
      longevityNote: 'A0 Joshua is a solid character, especially since Joshua\'s base kit is already complete and the awakenings don\'t add any major new mechanics. Joshua can be used as a decent Cost Regen option for teams that frequently use [Reverengy] cards. With some future characters, Joshua can also be used as the Leader and deal a large amount of damage. The main downside is that [Shadowcraft] and Demon-God mechanics may be too outdated compared to newer systems.',
      longevityNoteZh: '还行，就是暗艺有点疲软',
      review: 'A0 Joshua is a solid character, especially since Joshua\'s base kit is already complete and the awakenings don\'t add any major new mechanics. Joshua can be used as a decent Cost Regen option for teams that frequently use [Reverengy] cards. With some future characters, Joshua can also be used as the Leader and deal a large amount of damage. The main downside is that [Shadowcraft] and Demon-God mechanics may be too outdated compared to newer systems.',
      reviewZh: '还行，就是暗艺有点疲软'
    }
  },
  {
    name: 'Katas',
    nameZh: '卡塔斯',
    imageKey: 'Katas',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Katas is one of the standard DPS characters released at the start of the game. Her stats aren\'t anything insane by today\'s standards, but like many other early DPS carries, her base kit is still solid. Her yellow card also provides decent Cost Regen, which can be useful for new players who lack better Cost Regen options. Sure, newer supports can give Katas a lot of buffs and make her perform much better, but why spend pulls specifically to get her when you can just lose a 50/50 to her instead? If you really like Katas, you may be better off waiting for SP Katas, who will be released in the future.',
      contentNoteZh: '别抽，抽SP呗，算了SP也别抽',
      versatilityNote: 'A0 Katas is one of the standard DPS characters released at the start of the game. Her stats aren\'t anything insane by today\'s standards, but like many other early DPS carries, her base kit is still solid. Her yellow card also provides decent Cost Regen, which can be useful for new players who lack better Cost Regen options. Sure, newer supports can give Katas a lot of buffs and make her perform much better, but why spend pulls specifically to get her when you can just lose a 50/50 to her instead? If you really like Katas, you may be better off waiting for SP Katas, who will be released in the future.',
      versatilityNoteZh: '别抽，抽SP呗，算了SP也别抽',
      longevityNote: 'A0 Katas is one of the standard DPS characters released at the start of the game. Her stats aren\'t anything insane by today\'s standards, but like many other early DPS carries, her base kit is still solid. Her yellow card also provides decent Cost Regen, which can be useful for new players who lack better Cost Regen options. Sure, newer supports can give Katas a lot of buffs and make her perform much better, but why spend pulls specifically to get her when you can just lose a 50/50 to her instead? If you really like Katas, you may be better off waiting for SP Katas, who will be released in the future.',
      longevityNoteZh: '别抽，抽SP呗，算了SP也别抽',
      review: 'A0 Katas is one of the standard DPS characters released at the start of the game. Her stats aren\'t anything insane by today\'s standards, but like many other early DPS carries, her base kit is still solid. Her yellow card also provides decent Cost Regen, which can be useful for new players who lack better Cost Regen options. Sure, newer supports can give Katas a lot of buffs and make her perform much better, but why spend pulls specifically to get her when you can just lose a 50/50 to her instead? If you really like Katas, you may be better off waiting for SP Katas, who will be released in the future.',
      reviewZh: '别抽，抽SP呗，算了SP也别抽'
    }
  },
  {
    name: 'Komugi',
    nameZh: '小麦',
    imageKey: 'Komugi',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Like Hayabusa, Komugi starts becoming useful at A2 and gets significantly better at A4. At A0, she simply isn\'t worth spending resources to get, as the main reason to pull Komugi is to buff Dorothy in a Discard-[Explosive] Team. Even at A4, Komugi isn\'t as versatile as Hayabusa and remains limited to Discard-[Explosive] teams. To be fair, other characters such as Lycagia can provide stronger buffs to Dorothy than Komugi.',
      contentNoteZh: '炸批专辅，0觉没啥用',
      versatilityNote: 'Like Hayabusa, Komugi starts becoming useful at A2 and gets significantly better at A4. At A0, she simply isn\'t worth spending resources to get, as the main reason to pull Komugi is to buff Dorothy in a Discard-[Explosive] Team. Even at A4, Komugi isn\'t as versatile as Hayabusa and remains limited to Discard-[Explosive] teams. To be fair, other characters such as Lycagia can provide stronger buffs to Dorothy than Komugi.',
      versatilityNoteZh: '炸批专辅，0觉没啥用',
      longevityNote: 'Like Hayabusa, Komugi starts becoming useful at A2 and gets significantly better at A4. At A0, she simply isn\'t worth spending resources to get, as the main reason to pull Komugi is to buff Dorothy in a Discard-[Explosive] Team. Even at A4, Komugi isn\'t as versatile as Hayabusa and remains limited to Discard-[Explosive] teams. To be fair, other characters such as Lycagia can provide stronger buffs to Dorothy than Komugi.',
      longevityNoteZh: '炸批专辅，0觉没啥用',
      review: 'Like Hayabusa, Komugi starts becoming useful at A2 and gets significantly better at A4. At A0, she simply isn\'t worth spending resources to get, as the main reason to pull Komugi is to buff Dorothy in a Discard-[Explosive] Team. Even at A4, Komugi isn\'t as versatile as Hayabusa and remains limited to Discard-[Explosive] teams. To be fair, other characters such as Lycagia can provide stronger buffs to Dorothy than Komugi.',
      reviewZh: '炸批专辅，0觉没啥用'
    }
  },
  {
    name: 'Lissandra',
    nameZh: '丽桑德拉',
    imageKey: 'Lissandra',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'A',
      versatility: 'C',
      longevity: 'B',
      priority: 'C',
      contentNote: 'A0 Lissandra is a solid character who can help you clear early-game content easily thanks to her self-healing and decent overall performance. The downside is that she doesn\'t really fit well with most other SSR characters you may get later, as her kit was primarily designed around [Shadowcraft] teams. However, pulling one A0 Lissandra can still be worthwhile for her Life Skill [Ram Techniques], which reduces Fatigue consumption by 1 after Ram Disengage.',
      contentNoteZh: '还可以，前期挺好用，后期没啥用',
      versatilityNote: 'A0 Lissandra is a solid character who can help you clear early-game content easily thanks to her self-healing and decent overall performance. The downside is that she doesn\'t really fit well with most other SSR characters you may get later, as her kit was primarily designed around [Shadowcraft] teams. However, pulling one A0 Lissandra can still be worthwhile for her Life Skill [Ram Techniques], which reduces Fatigue consumption by 1 after Ram Disengage.',
      versatilityNoteZh: '还可以，前期挺好用，后期没啥用',
      longevityNote: 'A0 Lissandra is a solid character who can help you clear early-game content easily thanks to her self-healing and decent overall performance. The downside is that she doesn\'t really fit well with most other SSR characters you may get later, as her kit was primarily designed around [Shadowcraft] teams. However, pulling one A0 Lissandra can still be worthwhile for her Life Skill [Ram Techniques], which reduces Fatigue consumption by 1 after Ram Disengage.',
      longevityNoteZh: '还可以，前期挺好用，后期没啥用',
      review: 'A0 Lissandra is a solid character who can help you clear early-game content easily thanks to her self-healing and decent overall performance. The downside is that she doesn\'t really fit well with most other SSR characters you may get later, as her kit was primarily designed around [Shadowcraft] teams. However, pulling one A0 Lissandra can still be worthwhile for her Life Skill [Ram Techniques], which reduces Fatigue consumption by 1 after Ram Disengage.',
      reviewZh: '还可以，前期挺好用，后期没啥用'
    }
  },
  {
    name: 'Lycagia',
    nameZh: '莱卡吉亚',
    imageKey: 'Lycagia',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'D',
      versatility: 'D',
      longevity: 'B',
      priority: 'D',
      contentNote: 'Holy moly, Lycagia is an awakening monster for Discard-[Explosive] Teams. Lycagia is specifically designed to support Discard-[Explosive] teams and has basically zero versatility outside of them. At A0, Lycagia is basically just a dog, like a Samoyed. At A2, Lycagia gains Cost Regen and finally starts getting into the game, evolving into a Gray Wolf. Once Lycagia reaches A4, Lycagia becomes an Eurasian Wolf, the dangerous one, with significantly stronger support for Discard-[Explosive] teams.',
      contentNoteZh: '依旧炸批专辅，依旧0觉没啥用',
      versatilityNote: 'Holy moly, Lycagia is an awakening monster for Discard-[Explosive] Teams. Lycagia is specifically designed to support Discard-[Explosive] teams and has basically zero versatility outside of them. At A0, Lycagia is basically just a dog, like a Samoyed. At A2, Lycagia gains Cost Regen and finally starts getting into the game, evolving into a Gray Wolf. Once Lycagia reaches A4, Lycagia becomes an Eurasian Wolf, the dangerous one, with significantly stronger support for Discard-[Explosive] teams.',
      versatilityNoteZh: '依旧炸批专辅，依旧0觉没啥用',
      longevityNote: 'Holy moly, Lycagia is an awakening monster for Discard-[Explosive] Teams. Lycagia is specifically designed to support Discard-[Explosive] teams and has basically zero versatility outside of them. At A0, Lycagia is basically just a dog, like a Samoyed. At A2, Lycagia gains Cost Regen and finally starts getting into the game, evolving into a Gray Wolf. Once Lycagia reaches A4, Lycagia becomes an Eurasian Wolf, the dangerous one, with significantly stronger support for Discard-[Explosive] teams.',
      longevityNoteZh: '依旧炸批专辅，依旧0觉没啥用',
      review: 'Holy moly, Lycagia is an awakening monster for Discard-[Explosive] Teams. Lycagia is specifically designed to support Discard-[Explosive] teams and has basically zero versatility outside of them. At A0, Lycagia is basically just a dog, like a Samoyed. At A2, Lycagia gains Cost Regen and finally starts getting into the game, evolving into a Gray Wolf. Once Lycagia reaches A4, Lycagia becomes an Eurasian Wolf, the dangerous one, with significantly stronger support for Discard-[Explosive] teams.',
      reviewZh: '依旧炸批专辅，依旧0觉没啥用'
    }
  },
  {
    name: 'Margiela',
    nameZh: '马吉拉',
    imageKey: 'Margiela',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Tears of the old era. Margiela has excellent healing and debuff capabilities, allowing her to inflict various status effects and disrupt enemy actions. The problem is that you can\'t make much use of these strengths if you don\'t have enough Cost to spend, as her cards are extremely expensive. Instead of spending pulls on the original Margiela, just get Margiela the Stargazer, who is simply the better version in almost every way.',
      contentNoteZh: '哎呦我 老马啊 老马 牢到姥姥家了',
      versatilityNote: 'Tears of the old era. Margiela has excellent healing and debuff capabilities, allowing her to inflict various status effects and disrupt enemy actions. The problem is that you can\'t make much use of these strengths if you don\'t have enough Cost to spend, as her cards are extremely expensive. Instead of spending pulls on the original Margiela, just get Margiela the Stargazer, who is simply the better version in almost every way.',
      versatilityNoteZh: '哎呦我 老马啊 老马 牢到姥姥家了',
      longevityNote: 'Tears of the old era. Margiela has excellent healing and debuff capabilities, allowing her to inflict various status effects and disrupt enemy actions. The problem is that you can\'t make much use of these strengths if you don\'t have enough Cost to spend, as her cards are extremely expensive. Instead of spending pulls on the original Margiela, just get Margiela the Stargazer, who is simply the better version in almost every way.',
      longevityNoteZh: '哎呦我 老马啊 老马 牢到姥姥家了',
      review: 'Tears of the old era. Margiela has excellent healing and debuff capabilities, allowing her to inflict various status effects and disrupt enemy actions. The problem is that you can\'t make much use of these strengths if you don\'t have enough Cost to spend, as her cards are extremely expensive. Instead of spending pulls on the original Margiela, just get Margiela the Stargazer, who is simply the better version in almost every way.',
      reviewZh: '哎呦我 老马啊 老马 牢到姥姥家了'
    }
  },
  {
    name: 'Margiela The Stargazer',
    nameZh: '马吉拉·星仪',
    imageKey: 'Margiela The Stargazer',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'S',
      versatility: 'A',
      longevity: 'B',
      priority: 'B',
      contentNote: 'Margiela the Stargazer is a [Reverengy] - [Nova] System character who can function as either a support or DPS carry. Most of her damage comes from the [Nova] series derivative cards she generates, rather than from Margiela herself. When paired with Raziel the Reminisce, the two form a complete system that works extremely well together, allowing them to be slotted into almost any team as a powerful duo.',
      contentNoteZh: '黑星拐，半轴半C 主要靠新星输出，本体没什么伤害 可以和人罗组合黑星小轴四处串门',
      versatilityNote: 'Margiela the Stargazer is a [Reverengy] - [Nova] System character who can function as either a support or DPS carry. Most of her damage comes from the [Nova] series derivative cards she generates, rather than from Margiela herself. When paired with Raziel the Reminisce, the two form a complete system that works extremely well together, allowing them to be slotted into almost any team as a powerful duo.',
      versatilityNoteZh: '黑星拐，半轴半C 主要靠新星输出，本体没什么伤害 可以和人罗组合黑星小轴四处串门',
      longevityNote: 'Margiela the Stargazer is a [Reverengy] - [Nova] System character who can function as either a support or DPS carry. Most of her damage comes from the [Nova] series derivative cards she generates, rather than from Margiela herself. When paired with Raziel the Reminisce, the two form a complete system that works extremely well together, allowing them to be slotted into almost any team as a powerful duo.',
      longevityNoteZh: '黑星拐，半轴半C 主要靠新星输出，本体没什么伤害 可以和人罗组合黑星小轴四处串门',
      review: 'Margiela the Stargazer is a [Reverengy] - [Nova] System character who can function as either a support or DPS carry. Most of her damage comes from the [Nova] series derivative cards she generates, rather than from Margiela herself. When paired with Raziel the Reminisce, the two form a complete system that works extremely well together, allowing them to be slotted into almost any team as a powerful duo.',
      reviewZh: '黑星拐，半轴半C 主要靠新星输出，本体没什么伤害 可以和人罗组合黑星小轴四处串门'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'B',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'B',
        costRecovery: 'D',
        cardCycling: 'D',
        review: 'A2 is a Key Awaken for Margiela the Stargazer, providing a significant increase in her damage output and overall performance. If you\'re planning to invest in the [Reverengy]-[Nova] System, then A2 is highly recommended. Otherwise, there isn\'t much reason to spend additional pulls on her.',
        reviewZh: '2觉属于星马质变觉醒，出伤能力大幅增加，想要继续玩黑星体系的可以选择抽取，不玩就别补了'
      },
      {
        awakenLevel: 4,
        tier: 'B',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'B',
        costRecovery: 'A',
        cardCycling: 'D',
        review: 'A4 Margiela the Stargazer reduces the Cost of her Derivative Cards, significantly alleviating the team\'s Cost pressure. With a properly optimized build, she can even function without Raziel the Reminisce. However, considering that both the character and the [Reverengy]-[Nova] System are relatively outdated, investing too heavily in her is not recommended. A2 is sufficient for most players.',
        reviewZh: '4觉衍生卡降费极大缓解了费用压力，构筑合理甚至可以脱离定格罗洁尔 老角色老体系不建议过多投入，二觉够用了'
      }
    ]
  },
  {
    name: 'Masaki',
    nameZh: '真咲',
    imageKey: 'Masaki',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'S',
      longevity: 'S',
      priority: 'A',
      contentNote: 'A0 Masaki is mainly paired with Olivien, but she is also one of the few supports that can provide a meaningful DMG Boost at A0. The downside is that her kit generates quite a few Derivative Cards, which can slow down deck cycling, making the team lack \'tempo\'. Despite this, Masaki has very high longevity thanks to the utility she already provides at A0.',
      contentNoteZh: '主要和女仆绑定比较多，属于不多的0觉增伤 衍生卡较多，有点拖节奏 目前看来比较保值',
      versatilityNote: 'A0 Masaki is mainly paired with Olivien, but she is also one of the few supports that can provide a meaningful DMG Boost at A0. The downside is that her kit generates quite a few Derivative Cards, which can slow down deck cycling, making the team lack \'tempo\'. Despite this, Masaki has very high longevity thanks to the utility she already provides at A0.',
      versatilityNoteZh: '主要和女仆绑定比较多，属于不多的0觉增伤 衍生卡较多，有点拖节奏 目前看来比较保值',
      longevityNote: 'A0 Masaki is mainly paired with Olivien, but she is also one of the few supports that can provide a meaningful DMG Boost at A0. The downside is that her kit generates quite a few Derivative Cards, which can slow down deck cycling, making the team lack \'tempo\'. Despite this, Masaki has very high longevity thanks to the utility she already provides at A0.',
      longevityNoteZh: '主要和女仆绑定比较多，属于不多的0觉增伤 衍生卡较多，有点拖节奏 目前看来比较保值',
      review: 'A0 Masaki is mainly paired with Olivien, but she is also one of the few supports that can provide a meaningful DMG Boost at A0. The downside is that her kit generates quite a few Derivative Cards, which can slow down deck cycling, making the team lack \'tempo\'. Despite this, Masaki has very high longevity thanks to the utility she already provides at A0.',
      reviewZh: '主要和女仆绑定比较多，属于不多的0觉增伤 衍生卡较多，有点拖节奏 目前看来比较保值'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'C',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'A2 Masaki is a Key Awaken that allows her to summon an additional [Familiar], [Erebus], significantly expanding the range of negative effects that [The Devil] can respond to. This effectively increases her damage trigger frequency, personal damage output, and overall versatility, while also allowing her to generate [Comeuppance] and [Boundless Abyss] more frequently. However, her long-term value remains somewhat uncertain, as future team systems may not consistently apply the negative effects required to fully utilize her mechanics.',
        reviewZh: '2觉拓宽机制响应面，变相增加触发率及泛用度，属于质变觉醒，但后续新体系是否还存在对应触发物是个问题'
      },
      {
        awakenLevel: 4,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'S',
        highDifficulty: 'C',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'Pure DMG Boost Awaken',
        reviewZh: '纯增伤觉醒'
      },
      {
        awakenLevel: 5,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'S',
        highDifficulty: 'C',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'Pure DMG Boost Awaken',
        reviewZh: '纯增伤觉醒'
      }
    ]
  },
  {
    name: 'Mumei',
    nameZh: '无名',
    imageKey: 'Mumei',
    isCollab: true,
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'A',
      versatility: 'B',
      longevity: 'D',
      priority: 'C',
      contentNote: 'A0 Mumei is fine for a collab character, but the downside is that she was the first collab character introduced into the game, so her stats have fallen behind newer A0 carries. Her support role only really unlocks at A2. I’m mentioning it here because I won’t be making a higher-awakening evaluation for Mumei, as she is very unlikely to ever get a rerun. Tears...',
      contentNoteZh: '第一次联动，2觉能用 但不多 5觉组运钞车卡塔斯是不是太奢侈了',
      versatilityNote: 'A0 Mumei is fine for a collab character, but the downside is that she was the first collab character introduced into the game, so her stats have fallen behind newer A0 carries. Her support role only really unlocks at A2. I’m mentioning it here because I won’t be making a higher-awakening evaluation for Mumei, as she is very unlikely to ever get a rerun. Tears...',
      versatilityNoteZh: '第一次联动，2觉能用 但不多 5觉组运钞车卡塔斯是不是太奢侈了',
      longevityNote: 'A0 Mumei is fine for a collab character, but the downside is that she was the first collab character introduced into the game, so her stats have fallen behind newer A0 carries. Her support role only really unlocks at A2. I’m mentioning it here because I won’t be making a higher-awakening evaluation for Mumei, as she is very unlikely to ever get a rerun. Tears...',
      longevityNoteZh: '第一次联动，2觉能用 但不多 5觉组运钞车卡塔斯是不是太奢侈了',
      review: 'A0 Mumei is fine for a collab character, but the downside is that she was the first collab character introduced into the game, so her stats have fallen behind newer A0 carries. Her support role only really unlocks at A2. I’m mentioning it here because I won’t be making a higher-awakening evaluation for Mumei, as she is very unlikely to ever get a rerun. Tears...',
      reviewZh: '第一次联动，2觉能用 但不多 5觉组运钞车卡塔斯是不是太奢侈了'
    }
  },
  {
    name: 'Nayuta',
    nameZh: '那由他',
    imageKey: 'Nayuta',
    a0: {
      visible: true,
      tier: 'S',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'S',
      versatility: 'S',
      longevity: 'S',
      priority: 'S',
      contentNote: 'A0 Nayuta is one of the most versatile supports in the game, offering exceptional deck cycling, increased Max Hand Size, and additional survivability. His [Mystic] and [Shuffle] combination allows him to draw up to 6 cards while triggering various Discard-related effects. Simply holding [Shuffle] also increases your Max Hand Size by 3. He fits into almost any team and remains useful from the early game all the way to the endgame. Get him from the Day 3 SSR Selector. Seriously, you can probably use this guy until EOS, no joke.',
      contentNoteZh: '开局自选换，不用补觉醒 我说那由他用到关服你二多龙吗？',
      versatilityNote: 'A0 Nayuta is one of the most versatile supports in the game, offering exceptional deck cycling, increased Max Hand Size, and additional survivability. His [Mystic] and [Shuffle] combination allows him to draw up to 6 cards while triggering various Discard-related effects. Simply holding [Shuffle] also increases your Max Hand Size by 3. He fits into almost any team and remains useful from the early game all the way to the endgame. Get him from the Day 3 SSR Selector. Seriously, you can probably use this guy until EOS, no joke.',
      versatilityNoteZh: '开局自选换，不用补觉醒 我说那由他用到关服你二多龙吗？',
      longevityNote: 'A0 Nayuta is one of the most versatile supports in the game, offering exceptional deck cycling, increased Max Hand Size, and additional survivability. His [Mystic] and [Shuffle] combination allows him to draw up to 6 cards while triggering various Discard-related effects. Simply holding [Shuffle] also increases your Max Hand Size by 3. He fits into almost any team and remains useful from the early game all the way to the endgame. Get him from the Day 3 SSR Selector. Seriously, you can probably use this guy until EOS, no joke.',
      longevityNoteZh: '开局自选换，不用补觉醒 我说那由他用到关服你二多龙吗？',
      review: 'A0 Nayuta is one of the most versatile supports in the game, offering exceptional deck cycling, increased Max Hand Size, and additional survivability. His [Mystic] and [Shuffle] combination allows him to draw up to 6 cards while triggering various Discard-related effects. Simply holding [Shuffle] also increases your Max Hand Size by 3. He fits into almost any team and remains useful from the early game all the way to the endgame. Get him from the Day 3 SSR Selector. Seriously, you can probably use this guy until EOS, no joke.',
      reviewZh: '开局自选换，不用补觉醒 我说那由他用到关服你二多龙吗？'
    }
  },
  {
    name: 'Nicola',
    nameZh: '妮蔻拉',
    imageKey: 'Nicola',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'B',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Who? oh its Nicola, haha she is basically useless at A0. like even you get her you want to get more support to make her useful, then why not get some other versatile support and strong dps carry that are much better in A0? ye, ignore what i just said above if you truly likes her, she will get a good teammate in the future thats for sure, but can you wait?',
      contentNoteZh: '哎哟我 这不是雷队大C吗 怎么只剩下大了',
      versatilityNote: 'Who? oh its Nicola, haha she is basically useless at A0. like even you get her you want to get more support to make her useful, then why not get some other versatile support and strong dps carry that are much better in A0? ye, ignore what i just said above if you truly likes her, she will get a good teammate in the future thats for sure, but can you wait?',
      versatilityNoteZh: '哎哟我 这不是雷队大C吗 怎么只剩下大了',
      longevityNote: 'Who? oh its Nicola, haha she is basically useless at A0. like even you get her you want to get more support to make her useful, then why not get some other versatile support and strong dps carry that are much better in A0? ye, ignore what i just said above if you truly likes her, she will get a good teammate in the future thats for sure, but can you wait?',
      longevityNoteZh: '哎哟我 这不是雷队大C吗 怎么只剩下大了',
      review: 'Who? oh its Nicola, haha she is basically useless at A0. like even you get her you want to get more support to make her useful, then why not get some other versatile support and strong dps carry that are much better in A0? ye, ignore what i just said above if you truly likes her, she will get a good teammate in the future thats for sure, but can you wait?',
      reviewZh: '哎哟我 这不是雷队大C吗 怎么只剩下大了'
    }
  },
  {
    name: 'Olivien',
    nameZh: '奥莉薇恩',
    imageKey: 'Olivien',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'A',
      longevity: 'A',
      priority: 'A',
      contentNote: 'A0 Olivien is a solid support who provides enough Cost Regen to comfortably cover the cost of her own cards. Her Ultimate provides an independent DMG Multiplier outside of the normal damage calculation, allowing her to significantly increase the damage of DPS carries. She can also be paired with Masaki to form a small [Familiar] system that can be slotted into a variety of teams.',
      contentNoteZh: '大招独立乘区，费用自洽 和真咲组使魔小轴有较好配合',
      versatilityNote: 'A0 Olivien is a solid support who provides enough Cost Regen to comfortably cover the cost of her own cards. Her Ultimate provides an independent DMG Multiplier outside of the normal damage calculation, allowing her to significantly increase the damage of DPS carries. She can also be paired with Masaki to form a small [Familiar] system that can be slotted into a variety of teams.',
      versatilityNoteZh: '大招独立乘区，费用自洽 和真咲组使魔小轴有较好配合',
      longevityNote: 'A0 Olivien is a solid support who provides enough Cost Regen to comfortably cover the cost of her own cards. Her Ultimate provides an independent DMG Multiplier outside of the normal damage calculation, allowing her to significantly increase the damage of DPS carries. She can also be paired with Masaki to form a small [Familiar] system that can be slotted into a variety of teams.',
      longevityNoteZh: '大招独立乘区，费用自洽 和真咲组使魔小轴有较好配合',
      review: 'A0 Olivien is a solid support who provides enough Cost Regen to comfortably cover the cost of her own cards. Her Ultimate provides an independent DMG Multiplier outside of the normal damage calculation, allowing her to significantly increase the damage of DPS carries. She can also be paired with Masaki to form a small [Familiar] system that can be slotted into a variety of teams.',
      reviewZh: '大招独立乘区，费用自洽 和真咲组使魔小轴有较好配合'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'B',
        highDifficulty: 'D',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'A2 Olivien does not offer a significant improvement over A0, providing only an additional 20% Final DMG Boost and a very minor increase in the team\'s ATK stacking speed. A2 is therefore not a Key Awaken, and A0 is sufficient for most players.',
        reviewZh: '2觉未和0觉拉开决定性差距，仅20终伤以及极少量练功速度提升'
      },
      {
        awakenLevel: 4,
        tier: 'A',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'A4 Olivien increases the cap of her independent DMG Boost multiplier to 50%. Combined with the additional benefits from A2 and her Resonance effects, she becomes one of the most versatile damage amplifiers in the game, capable of fitting into a wide variety of team compositions. Unlike A2, A4 is a Key Awaken and offers much better investment value.',
        reviewZh: '4觉独立增伤上限上升至50%，配合2觉以及角色共振成为泛用性极广、适配阵容最多的拐'
      },
      {
        awakenLevel: 5,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'S',
        highDifficulty: 'D',
        costRecovery: 'B',
        cardCycling: 'C',
        review: 'A5 Olivien is more of a luxury upgrade than a Key Awaken, further enhancing her already excellent damage amplification capabilities. However, for players looking to maximize the damage potential of Fire and Frost teams, A5 Olivien becomes an essential support. Other than that, A4 is already sufficient.',
        reviewZh: '5觉锦上添花，成为冰火队伍追求上限的刚需辅助'
      }
    ]
  },
  {
    name: 'Paladi',
    nameZh: '帕拉笛',
    imageKey: 'Paladi',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'D',
      longevity: 'C',
      priority: 'C',
      contentNote: 'The only real reason to get A0 Paladi is probably for her Life Skill, which is useful for the Reforming Center. Outside of that, I honestly don\'t see any reason to spend your resources specifically pulling for her.',
      contentNoteZh: '其实查无此人 主流队伍也不带她 进冰男队吧 如果抽一个是不是有点太奢侈了',
      versatilityNote: 'The only real reason to get A0 Paladi is probably for her Life Skill, which is useful for the Reforming Center. Outside of that, I honestly don\'t see any reason to spend your resources specifically pulling for her.',
      versatilityNoteZh: '其实查无此人 主流队伍也不带她 进冰男队吧 如果抽一个是不是有点太奢侈了',
      longevityNote: 'The only real reason to get A0 Paladi is probably for her Life Skill, which is useful for the Reforming Center. Outside of that, I honestly don\'t see any reason to spend your resources specifically pulling for her.',
      longevityNoteZh: '其实查无此人 主流队伍也不带她 进冰男队吧 如果抽一个是不是有点太奢侈了',
      review: 'The only real reason to get A0 Paladi is probably for her Life Skill, which is useful for the Reforming Center. Outside of that, I honestly don\'t see any reason to spend your resources specifically pulling for her.',
      reviewZh: '其实查无此人 主流队伍也不带她 进冰男队吧 如果抽一个是不是有点太奢侈了'
    },
    highAwaken: [
      {
        awakenLevel: 5,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'S',
        highDifficulty: 'B',
        costRecovery: 'D',
        cardCycling: 'D',
        review: 'A5 Paladi is an older character who is generally not recommended for use below A5. She provides stacking Resistance Reduction, [Mech] DMG Boost, and increased DMG taken through [Wildfire]. Her role is similar to Hayabusa, but she requires teammates who can trigger [Wildfire] and only outperforms Hayabusa in [Mech] teams. Considering her limited versatility and high investment requirement, A5 is generally not worth pursuing. However, if you\'re interested in the Reforming Center, pulling her at A0 for her Life Skill is still a reasonable option.',
        reviewZh: '老角色，没五觉不推荐上场 叠加削抗+机械增伤+蓝火易伤 和隼定位类似，但需要绑定燎原角色 只在机械队优于隼 玩监狱可以抽0开生活技能'
      }
    ]
  },
  {
    name: 'Pelota',
    nameZh: '佩罗塔',
    imageKey: 'Pelota',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Pelota is basically useless outside of Electric teams, and the bigger problem is that Nicola is currently the only DPS carry who can properly take full advantage of her kit. So you\'re basically pulling an A0 support with almost zero versatility just for Nicola. Damn, you must really like Nicola... or maybe you just like Pelota. Either way, it\'s up to you. On the positive side, Pelota gives Nicola a huge survivability boost, and right now they function as a properly paired DPS carry and support since Nicola can fully trigger Pelota\'s kit.',
      contentNoteZh: '妮寇拉专辅好吧 其他情况也只能进雷队',
      versatilityNote: 'A0 Pelota is basically useless outside of Electric teams, and the bigger problem is that Nicola is currently the only DPS carry who can properly take full advantage of her kit. So you\'re basically pulling an A0 support with almost zero versatility just for Nicola. Damn, you must really like Nicola... or maybe you just like Pelota. Either way, it\'s up to you. On the positive side, Pelota gives Nicola a huge survivability boost, and right now they function as a properly paired DPS carry and support since Nicola can fully trigger Pelota\'s kit.',
      versatilityNoteZh: '妮寇拉专辅好吧 其他情况也只能进雷队',
      longevityNote: 'A0 Pelota is basically useless outside of Electric teams, and the bigger problem is that Nicola is currently the only DPS carry who can properly take full advantage of her kit. So you\'re basically pulling an A0 support with almost zero versatility just for Nicola. Damn, you must really like Nicola... or maybe you just like Pelota. Either way, it\'s up to you. On the positive side, Pelota gives Nicola a huge survivability boost, and right now they function as a properly paired DPS carry and support since Nicola can fully trigger Pelota\'s kit.',
      longevityNoteZh: '妮寇拉专辅好吧 其他情况也只能进雷队',
      review: 'A0 Pelota is basically useless outside of Electric teams, and the bigger problem is that Nicola is currently the only DPS carry who can properly take full advantage of her kit. So you\'re basically pulling an A0 support with almost zero versatility just for Nicola. Damn, you must really like Nicola... or maybe you just like Pelota. Either way, it\'s up to you. On the positive side, Pelota gives Nicola a huge survivability boost, and right now they function as a properly paired DPS carry and support since Nicola can fully trigger Pelota\'s kit.',
      reviewZh: '妮寇拉专辅好吧 其他情况也只能进雷队'
    }
  },
  {
    name: 'Raziel',
    nameZh: '罗洁尔',
    imageKey: 'Raziel',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'A',
      versatility: 'C',
      longevity: 'C',
      priority: 'B',
      contentNote: 'A0 Raziel has a similar role to A0 Ushana, but her main advantage is that she puts less pressure on card-draw supports and offers more flexibility in team building. This allows her to function as either a Main Carry or Sub Carry. In Margiela the Stargazer or Sommer-type teams, she can also be slotted in as a Follow-Up ATK unit, but she is usually more of a Plan B, only coming in when you’re running out of better options.',
      contentNoteZh: '还行吧 中规中矩的C',
      versatilityNote: 'A0 Raziel has a similar role to A0 Ushana, but her main advantage is that she puts less pressure on card-draw supports and offers more flexibility in team building. This allows her to function as either a Main Carry or Sub Carry. In Margiela the Stargazer or Sommer-type teams, she can also be slotted in as a Follow-Up ATK unit, but she is usually more of a Plan B, only coming in when you’re running out of better options.',
      versatilityNoteZh: '还行吧 中规中矩的C',
      longevityNote: 'A0 Raziel has a similar role to A0 Ushana, but her main advantage is that she puts less pressure on card-draw supports and offers more flexibility in team building. This allows her to function as either a Main Carry or Sub Carry. In Margiela the Stargazer or Sommer-type teams, she can also be slotted in as a Follow-Up ATK unit, but she is usually more of a Plan B, only coming in when you’re running out of better options.',
      longevityNoteZh: '还行吧 中规中矩的C',
      review: 'A0 Raziel has a similar role to A0 Ushana, but her main advantage is that she puts less pressure on card-draw supports and offers more flexibility in team building. This allows her to function as either a Main Carry or Sub Carry. In Margiela the Stargazer or Sommer-type teams, she can also be slotted in as a Follow-Up ATK unit, but she is usually more of a Plan B, only coming in when you’re running out of better options.',
      reviewZh: '还行吧 中规中矩的C'
    }
  },
  {
    name: 'Raziel The Reminisce',
    nameZh: '罗洁尔·定格',
    imageKey: 'Raziel The Reminisce',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'B',
      longevity: 'C',
      priority: 'B',
      contentNote: 'Raziel the Reminisce is basically the core of the [Reverengy]-[Nova] System, with her main role being to support characters like Margiela the Stargazer and Ushana. However, the [Reverengy]-[Nova] System is starting to fall off from this point onward, which lowers her overall pull value. She is still recommended if you already have Margiela the Stargazer, Ushana, or even Anfiya, but otherwise, Raziel the Reminisce should be a lower priority.',
      contentNoteZh: '黑星体系运转核心，主要为星马和乌刹娜服务，但已经半年没新黑星角色了 有乌刹娜/星马/安菲娅可抽，否则优先级较低',
      versatilityNote: 'Raziel the Reminisce is basically the core of the [Reverengy]-[Nova] System, with her main role being to support characters like Margiela the Stargazer and Ushana. However, the [Reverengy]-[Nova] System is starting to fall off from this point onward, which lowers her overall pull value. She is still recommended if you already have Margiela the Stargazer, Ushana, or even Anfiya, but otherwise, Raziel the Reminisce should be a lower priority.',
      versatilityNoteZh: '黑星体系运转核心，主要为星马和乌刹娜服务，但已经半年没新黑星角色了 有乌刹娜/星马/安菲娅可抽，否则优先级较低',
      longevityNote: 'Raziel the Reminisce is basically the core of the [Reverengy]-[Nova] System, with her main role being to support characters like Margiela the Stargazer and Ushana. However, the [Reverengy]-[Nova] System is starting to fall off from this point onward, which lowers her overall pull value. She is still recommended if you already have Margiela the Stargazer, Ushana, or even Anfiya, but otherwise, Raziel the Reminisce should be a lower priority.',
      longevityNoteZh: '黑星体系运转核心，主要为星马和乌刹娜服务，但已经半年没新黑星角色了 有乌刹娜/星马/安菲娅可抽，否则优先级较低',
      review: 'Raziel the Reminisce is basically the core of the [Reverengy]-[Nova] System, with her main role being to support characters like Margiela the Stargazer and Ushana. However, the [Reverengy]-[Nova] System is starting to fall off from this point onward, which lowers her overall pull value. She is still recommended if you already have Margiela the Stargazer, Ushana, or even Anfiya, but otherwise, Raziel the Reminisce should be a lower priority.',
      reviewZh: '黑星体系运转核心，主要为星马和乌刹娜服务，但已经半年没新黑星角色了 有乌刹娜/星马/安菲娅可抽，否则优先级较低'
    },
    highAwaken: [
      {
        awakenLevel: 1,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'S',
        cardCycling: 'D',
        review: 'Raziel the Reminisce is a very important character in the [Reverengy]-[Nova] System, but since the system is relatively outdated, F2P players and light spenders are better off waiting to get her from a lost 50/50. Investing beyond A1 is generally not recommended, as the additional awakenings offer very poor value for the resources required.',
        reviewZh: '在体系内属于相当重要的角色，但因体系较老仍建议低氪玩家等歪 再往上就没必要补了，性价比非常低'
      }
    ]
  },
  {
    name: 'Reeva',
    nameZh: '瑞瓦',
    imageKey: 'Reeva',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'I honestly don\'t even know what to say about A0 Reeva. She\'s simply not a good pick. Her stats are underwhelming, and the only thing she really has going for her is a unique kit that offers some interesting ways to play around with cards. That\'s pretty much it. You can experiment with her mechanics and have some fun, but outside of that, she doesn\'t bring much value compared to other characters.',
      contentNoteZh: '感觉抽她不如把抽数给我 能用是能用 好不好用那我不好说',
      versatilityNote: 'I honestly don\'t even know what to say about A0 Reeva. She\'s simply not a good pick. Her stats are underwhelming, and the only thing she really has going for her is a unique kit that offers some interesting ways to play around with cards. That\'s pretty much it. You can experiment with her mechanics and have some fun, but outside of that, she doesn\'t bring much value compared to other characters.',
      versatilityNoteZh: '感觉抽她不如把抽数给我 能用是能用 好不好用那我不好说',
      longevityNote: 'I honestly don\'t even know what to say about A0 Reeva. She\'s simply not a good pick. Her stats are underwhelming, and the only thing she really has going for her is a unique kit that offers some interesting ways to play around with cards. That\'s pretty much it. You can experiment with her mechanics and have some fun, but outside of that, she doesn\'t bring much value compared to other characters.',
      longevityNoteZh: '感觉抽她不如把抽数给我 能用是能用 好不好用那我不好说',
      review: 'I honestly don\'t even know what to say about A0 Reeva. She\'s simply not a good pick. Her stats are underwhelming, and the only thing she really has going for her is a unique kit that offers some interesting ways to play around with cards. That\'s pretty much it. You can experiment with her mechanics and have some fun, but outside of that, she doesn\'t bring much value compared to other characters.',
      reviewZh: '感觉抽她不如把抽数给我 能用是能用 好不好用那我不好说'
    }
  },
  {
    name: 'Ren',
    nameZh: '莲',
    imageKey: 'Ren',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'C',
      versatility: 'C',
      longevity: 'D',
      priority: 'D',
      contentNote: 'Wow, she\'s basically one of the worst A0 DPS carries you can get in the game. She\'s a terrible choice for beginners, as her kit requires heavy investment before she becomes smooth and comfortable to play. On top of that, her entire kit is designed around Boss Maxxing, specifically single-wave, single-boss fights, and her full potential is locked behind A5. This makes her an extremely poor investment at A0, especially for new players. Or pull for -1 fatigue per ram hit.',
      contentNoteZh: '-1 疲劳，不然你抽她干嘛',
      versatilityNote: 'Wow, she\'s basically one of the worst A0 DPS carries you can get in the game. She\'s a terrible choice for beginners, as her kit requires heavy investment before she becomes smooth and comfortable to play. On top of that, her entire kit is designed around Boss Maxxing, specifically single-wave, single-boss fights, and her full potential is locked behind A5. This makes her an extremely poor investment at A0, especially for new players. Or pull for -1 fatigue per ram hit.',
      versatilityNoteZh: '-1 疲劳，不然你抽她干嘛',
      longevityNote: 'Wow, she\'s basically one of the worst A0 DPS carries you can get in the game. She\'s a terrible choice for beginners, as her kit requires heavy investment before she becomes smooth and comfortable to play. On top of that, her entire kit is designed around Boss Maxxing, specifically single-wave, single-boss fights, and her full potential is locked behind A5. This makes her an extremely poor investment at A0, especially for new players. Or pull for -1 fatigue per ram hit.',
      longevityNoteZh: '-1 疲劳，不然你抽她干嘛',
      review: 'Wow, she\'s basically one of the worst A0 DPS carries you can get in the game. She\'s a terrible choice for beginners, as her kit requires heavy investment before she becomes smooth and comfortable to play. On top of that, her entire kit is designed around Boss Maxxing, specifically single-wave, single-boss fights, and her full potential is locked behind A5. This makes her an extremely poor investment at A0, especially for new players. Or pull for -1 fatigue per ram hit.',
      reviewZh: '-1 疲劳，不然你抽她干嘛'
    }
  },
  {
    name: 'Shire',
    nameZh: '夏尔',
    imageKey: 'Shire',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'B',
      versatility: 'A',
      longevity: 'D',
      priority: 'C',
      contentNote: 'A0 Shire is a decent DPS carry with a wide variety of team-building options, allowing her to work with many different supports and team compositions. However, her stats are starting to show their age compared to newer DPS carries. She\'s still a solid backup DPS option if you desperately need a carry and there aren\'t any better DPS banners available at the moment.',
      contentNoteZh: '还可以，但是依旧后期乏力 能用的队友挺多的',
      versatilityNote: 'A0 Shire is a decent DPS carry with a wide variety of team-building options, allowing her to work with many different supports and team compositions. However, her stats are starting to show their age compared to newer DPS carries. She\'s still a solid backup DPS option if you desperately need a carry and there aren\'t any better DPS banners available at the moment.',
      versatilityNoteZh: '还可以，但是依旧后期乏力 能用的队友挺多的',
      longevityNote: 'A0 Shire is a decent DPS carry with a wide variety of team-building options, allowing her to work with many different supports and team compositions. However, her stats are starting to show their age compared to newer DPS carries. She\'s still a solid backup DPS option if you desperately need a carry and there aren\'t any better DPS banners available at the moment.',
      longevityNoteZh: '还可以，但是依旧后期乏力 能用的队友挺多的',
      review: 'A0 Shire is a decent DPS carry with a wide variety of team-building options, allowing her to work with many different supports and team compositions. However, her stats are starting to show their age compared to newer DPS carries. She\'s still a solid backup DPS option if you desperately need a carry and there aren\'t any better DPS banners available at the moment.',
      reviewZh: '还可以，但是依旧后期乏力 能用的队友挺多的'
    }
  },
  {
    name: 'Shizuru the Summer Chaser',
    nameZh: '静流·逐夏',
    imageKey: 'Shizuru The Summer Chaser',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'B',
      longevity: 'C',
      priority: 'B',
      contentNote: 'Shizuru the Summer Chaser is a pure deck-cycling support who also provides Auto-Attack Boost, making her useful for characters like Shire, Ren, and other Auto-Attack-focused carries. She has plenty of yellow cards, allowing her to contribute to team cycling and maintain a smooth card flow. However, Shizuru is gradually falling out of the meta because she lacks meaningful DMG Boost utility, making her less competitive compared to newer supports.',
      contentNoteZh: '过牌工具人，多黄卡，普攻拐 因为拐力缺乏在逐渐退出历史舞台了。',
      versatilityNote: 'Shizuru the Summer Chaser is a pure deck-cycling support who also provides Auto-Attack Boost, making her useful for characters like Shire, Ren, and other Auto-Attack-focused carries. She has plenty of yellow cards, allowing her to contribute to team cycling and maintain a smooth card flow. However, Shizuru is gradually falling out of the meta because she lacks meaningful DMG Boost utility, making her less competitive compared to newer supports.',
      versatilityNoteZh: '过牌工具人，多黄卡，普攻拐 因为拐力缺乏在逐渐退出历史舞台了。',
      longevityNote: 'Shizuru the Summer Chaser is a pure deck-cycling support who also provides Auto-Attack Boost, making her useful for characters like Shire, Ren, and other Auto-Attack-focused carries. She has plenty of yellow cards, allowing her to contribute to team cycling and maintain a smooth card flow. However, Shizuru is gradually falling out of the meta because she lacks meaningful DMG Boost utility, making her less competitive compared to newer supports.',
      longevityNoteZh: '过牌工具人，多黄卡，普攻拐 因为拐力缺乏在逐渐退出历史舞台了。',
      review: 'Shizuru the Summer Chaser is a pure deck-cycling support who also provides Auto-Attack Boost, making her useful for characters like Shire, Ren, and other Auto-Attack-focused carries. She has plenty of yellow cards, allowing her to contribute to team cycling and maintain a smooth card flow. However, Shizuru is gradually falling out of the meta because she lacks meaningful DMG Boost utility, making her less competitive compared to newer supports.',
      reviewZh: '过牌工具人，多黄卡，普攻拐 因为拐力缺乏在逐渐退出历史舞台了。'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'D',
        highDifficulty: 'C',
        costRecovery: 'D',
        cardCycling: 'A',
        review: 'A2 Shizuru the Summer Chaser is a somewhat outdated deck-cycling support. She still provides excellent deck cycling and a bit of healing, but without any direct DMG Boost, ATK stacking alone simply isn\'t enough in the current meta. She\'s worth considering if you lack deck-cycling supports, and her A2 provides team-wide [Berserk], which is a decent addition. But honestly, if you\'re willing to spend enough pulls to get her to A2, you might as well just get A2 Chloe instead.',
        reviewZh: '过时的过牌角色 有点回血 没有增伤 现在只有练功还是太弱了 没有过牌了能抽 2觉全体狂暴也大差不差的 但是抽这个2觉我说实话不如抽2觉克洛伊'
      }
    ]
  },
  {
    name: 'Sommer',
    nameZh: '索玛',
    imageKey: 'Sommer',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'A',
      versatility: 'A',
      longevity: 'C',
      priority: 'C',
      contentNote: 'A0 Sommer has a solid kit that makes her a great DPS carry for beginners, as she is relatively easy to use and performs well in early-game content. However, if you\'re no longer a beginner, Sommer probably isn\'t the DPS carry you\'re looking for, as her stats have started to fall behind the current meta. Like many other off-meta DPS carries, she\'s only really worth pulling if you\'re a new player who needs a reliable carry or if you\'re desperately looking for a DPS option when no better banners are available.',
      contentNoteZh: '新手帮手，前期无压力，中期还可以，后期换C吧',
      versatilityNote: 'A0 Sommer has a solid kit that makes her a great DPS carry for beginners, as she is relatively easy to use and performs well in early-game content. However, if you\'re no longer a beginner, Sommer probably isn\'t the DPS carry you\'re looking for, as her stats have started to fall behind the current meta. Like many other off-meta DPS carries, she\'s only really worth pulling if you\'re a new player who needs a reliable carry or if you\'re desperately looking for a DPS option when no better banners are available.',
      versatilityNoteZh: '新手帮手，前期无压力，中期还可以，后期换C吧',
      longevityNote: 'A0 Sommer has a solid kit that makes her a great DPS carry for beginners, as she is relatively easy to use and performs well in early-game content. However, if you\'re no longer a beginner, Sommer probably isn\'t the DPS carry you\'re looking for, as her stats have started to fall behind the current meta. Like many other off-meta DPS carries, she\'s only really worth pulling if you\'re a new player who needs a reliable carry or if you\'re desperately looking for a DPS option when no better banners are available.',
      longevityNoteZh: '新手帮手，前期无压力，中期还可以，后期换C吧',
      review: 'A0 Sommer has a solid kit that makes her a great DPS carry for beginners, as she is relatively easy to use and performs well in early-game content. However, if you\'re no longer a beginner, Sommer probably isn\'t the DPS carry you\'re looking for, as her stats have started to fall behind the current meta. Like many other off-meta DPS carries, she\'s only really worth pulling if you\'re a new player who needs a reliable carry or if you\'re desperately looking for a DPS option when no better banners are available.',
      reviewZh: '新手帮手，前期无压力，中期还可以，后期换C吧'
    }
  },
  {
    name: 'Stella',
    nameZh: '星花',
    imageKey: 'Stella',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'S',
      versatility: 'B',
      longevity: 'B',
      priority: 'B',
      contentNote: 'A0 Stella is a very versatile support who can fit into a wide variety of teams, but is she really worth spending resources to pull? I\'d say just wait until you lose a 50/50 to her. While she performs well in the early game, her value starts to fall off as you progress into the mid and late game. Her kit simply doesn\'t fit the playstyle and demands of modern endgame teams, making her a much less appealing investment compared to newer supports.',
      contentNoteZh: '等歪就行，开荒好用，越到后期越乏力',
      versatilityNote: 'A0 Stella is a very versatile support who can fit into a wide variety of teams, but is she really worth spending resources to pull? I\'d say just wait until you lose a 50/50 to her. While she performs well in the early game, her value starts to fall off as you progress into the mid and late game. Her kit simply doesn\'t fit the playstyle and demands of modern endgame teams, making her a much less appealing investment compared to newer supports.',
      versatilityNoteZh: '等歪就行，开荒好用，越到后期越乏力',
      longevityNote: 'A0 Stella is a very versatile support who can fit into a wide variety of teams, but is she really worth spending resources to pull? I\'d say just wait until you lose a 50/50 to her. While she performs well in the early game, her value starts to fall off as you progress into the mid and late game. Her kit simply doesn\'t fit the playstyle and demands of modern endgame teams, making her a much less appealing investment compared to newer supports.',
      longevityNoteZh: '等歪就行，开荒好用，越到后期越乏力',
      review: 'A0 Stella is a very versatile support who can fit into a wide variety of teams, but is she really worth spending resources to pull? I\'d say just wait until you lose a 50/50 to her. While she performs well in the early game, her value starts to fall off as you progress into the mid and late game. Her kit simply doesn\'t fit the playstyle and demands of modern endgame teams, making her a much less appealing investment compared to newer supports.',
      reviewZh: '等歪就行，开荒好用，越到后期越乏力'
    }
  },
  {
    name: 'Suen',
    nameZh: '苏恩',
    imageKey: 'Suen',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'B',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Suen is basically a healer who can generate [Shadowcraft], and yeah, that\'s pretty much it. For beginners, Suen can be a little tricky to use because her kit sacrifices her own HP in exchange for self-healing through Auto-Attacks. This can sometimes cause her to die before the rest of the team, especially if you don\'t manage her HP properly. If your Suen keeps dying, well, maybe it\'s time to actually read her kit, huh?',
      contentNoteZh: '能生成暗艺的奶妈 还是太out了',
      versatilityNote: 'A0 Suen is basically a healer who can generate [Shadowcraft], and yeah, that\'s pretty much it. For beginners, Suen can be a little tricky to use because her kit sacrifices her own HP in exchange for self-healing through Auto-Attacks. This can sometimes cause her to die before the rest of the team, especially if you don\'t manage her HP properly. If your Suen keeps dying, well, maybe it\'s time to actually read her kit, huh?',
      versatilityNoteZh: '能生成暗艺的奶妈 还是太out了',
      longevityNote: 'A0 Suen is basically a healer who can generate [Shadowcraft], and yeah, that\'s pretty much it. For beginners, Suen can be a little tricky to use because her kit sacrifices her own HP in exchange for self-healing through Auto-Attacks. This can sometimes cause her to die before the rest of the team, especially if you don\'t manage her HP properly. If your Suen keeps dying, well, maybe it\'s time to actually read her kit, huh?',
      longevityNoteZh: '能生成暗艺的奶妈 还是太out了',
      review: 'A0 Suen is basically a healer who can generate [Shadowcraft], and yeah, that\'s pretty much it. For beginners, Suen can be a little tricky to use because her kit sacrifices her own HP in exchange for self-healing through Auto-Attacks. This can sometimes cause her to die before the rest of the team, especially if you don\'t manage her HP properly. If your Suen keeps dying, well, maybe it\'s time to actually read her kit, huh?',
      reviewZh: '能生成暗艺的奶妈 还是太out了'
    }
  },
  {
    name: 'Tennie',
    nameZh: '苔妮',
    imageKey: 'Tennie',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'A',
      longevity: 'B',
      priority: 'B',
      contentNote: 'A0 Tennie can do a bit of everything and performs particularly well in Eliade + D-Ramis teams, providing additional Cost Regen and Shield generation to improve the team\'s rotation and survivability. She can also be paired with Hecate to form a decent beginner-friendly team, making her a useful option for early-game progression. However, is she really worth spending resources to pull? I\'d say no. Neither Eliade nor Hecate strictly requires Tennie to function, and there are better support options available as your roster develops.',
      contentNoteZh: '什么都会一点，在伊利亚德+朵拉弥丝队里表现尤其不错，能补回费和护盾，改善队伍循环和生存。也可以和赫卡蒂组队，适合新手开荒。但值得花资源抽吗？不值得。伊利亚德和赫卡蒂都不是非她不可，后期角色多了有更好的辅助可选。',
      versatilityNote: 'A0 Tennie can do a bit of everything and performs particularly well in Eliade + D-Ramis teams, providing additional Cost Regen and Shield generation to improve the team\'s rotation and survivability. She can also be paired with Hecate to form a decent beginner-friendly team, making her a useful option for early-game progression. However, is she really worth spending resources to pull? I\'d say no. Neither Eliade nor Hecate strictly requires Tennie to function, and there are better support options available as your roster develops.',
      versatilityNoteZh: '什么都会一点，在伊利亚德+朵拉弥丝队里表现尤其不错，能补回费和护盾，改善队伍循环和生存。也可以和赫卡蒂组队，适合新手开荒。但值得花资源抽吗？不值得。伊利亚德和赫卡蒂都不是非她不可，后期角色多了有更好的辅助可选。',
      longevityNote: 'A0 Tennie can do a bit of everything and performs particularly well in Eliade + D-Ramis teams, providing additional Cost Regen and Shield generation to improve the team\'s rotation and survivability. She can also be paired with Hecate to form a decent beginner-friendly team, making her a useful option for early-game progression. However, is she really worth spending resources to pull? I\'d say no. Neither Eliade nor Hecate strictly requires Tennie to function, and there are better support options available as your roster develops.',
      longevityNoteZh: '什么都会一点，在伊利亚德+朵拉弥丝队里表现尤其不错，能补回费和护盾，改善队伍循环和生存。也可以和赫卡蒂组队，适合新手开荒。但值得花资源抽吗？不值得。伊利亚德和赫卡蒂都不是非她不可，后期角色多了有更好的辅助可选。',
      review: 'A0 Tennie can do a bit of everything and performs particularly well in Eliade + D-Ramis teams, providing additional Cost Regen and Shield generation to improve the team\'s rotation and survivability. She can also be paired with Hecate to form a decent beginner-friendly team, making her a useful option for early-game progression. However, is she really worth spending resources to pull? I\'d say no. Neither Eliade nor Hecate strictly requires Tennie to function, and there are better support options available as your roster develops.',
      reviewZh: '什么都会一点，在伊利亚德+朵拉弥丝队里表现尤其不错，能补回费和护盾，改善队伍循环和生存。也可以和赫卡蒂组队，适合新手开荒。但值得花资源抽吗？不值得。伊利亚德和赫卡蒂都不是非她不可，后期角色多了有更好的辅助可选。'
    }
  },
  {
    name: 'Ushana',
    nameZh: '乌刹娜',
    imageKey: 'Ushana',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'A',
      versatility: 'B',
      longevity: 'B',
      priority: 'A',
      contentNote: 'A0 Ushana is definitely usable from the early game all the way to the late game, but if you\'re expecting to clear high-difficulty BCRL Battle Plan with A0 Ushana, haha, that\'s a pretty good joke. She deals a decent amount of damage and provides some Anti-Heal utility to weaken enemy healing. She will become stronger once Chelsea released, but by that point, you\'ll probably want A2 Ushana to properly take advantage of the synergy.',
      contentNoteZh: '开荒尚可，伤害达标而且有变相减疗 现在有切茜娅这个补强但是0觉吃不完buff',
      versatilityNote: 'A0 Ushana is definitely usable from the early game all the way to the late game, but if you\'re expecting to clear high-difficulty BCRL Battle Plan with A0 Ushana, haha, that\'s a pretty good joke. She deals a decent amount of damage and provides some Anti-Heal utility to weaken enemy healing. She will become stronger once Chelsea released, but by that point, you\'ll probably want A2 Ushana to properly take advantage of the synergy.',
      versatilityNoteZh: '开荒尚可，伤害达标而且有变相减疗 现在有切茜娅这个补强但是0觉吃不完buff',
      longevityNote: 'A0 Ushana is definitely usable from the early game all the way to the late game, but if you\'re expecting to clear high-difficulty BCRL Battle Plan with A0 Ushana, haha, that\'s a pretty good joke. She deals a decent amount of damage and provides some Anti-Heal utility to weaken enemy healing. She will become stronger once Chelsea released, but by that point, you\'ll probably want A2 Ushana to properly take advantage of the synergy.',
      longevityNoteZh: '开荒尚可，伤害达标而且有变相减疗 现在有切茜娅这个补强但是0觉吃不完buff',
      review: 'A0 Ushana is definitely usable from the early game all the way to the late game, but if you\'re expecting to clear high-difficulty BCRL Battle Plan with A0 Ushana, haha, that\'s a pretty good joke. She deals a decent amount of damage and provides some Anti-Heal utility to weaken enemy healing. She will become stronger once Chelsea released, but by that point, you\'ll probably want A2 Ushana to properly take advantage of the synergy.',
      reviewZh: '开荒尚可，伤害达标而且有变相减疗 现在有切茜娅这个补强但是0觉吃不完buff'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'S',
        highDifficulty: 'A',
        costRecovery: 'D',
        cardCycling: 'D',
        review: 'A2 Ushana is a Key Awaken, significantly improving both her damage output and survivability (especially when paired with [Crimson Prophecy]). With the introduction of Chelsea as her dedicated support, Ushana\'s team has quickly become one of the current meta teams. A2 offers exceptional investment value, but investing beyond A2 provides very little return and is generally not recommended.',
        reviewZh: '质变觉醒，输出和抗压（配合深红甲）能力都有较大提升 现在有了切茜娅这个专辅 可以说是一跃成为主流队伍 再往上就完全没性价比了'
      }
    ]
  },
  {
    name: 'Verlaine',
    nameZh: '薇尔岚',
    imageKey: 'Verlaine',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'The only real reason I can think of to pull Verlaine is her performance against Eternal in Calculation Recording, where she can help form a Perma-Sleep team that keeps enemies permanently asleep. It\'s definitely a fun team to play, but let\'s just ignore the damage output, haha. Outside of this niche strategy, I honestly don\'t see much reason to spend resources pulling for her.',
      contentNoteZh: '重量级角色，不知道她除了能一直睡还能干嘛',
      versatilityNote: 'The only real reason I can think of to pull Verlaine is her performance against Eternal in Calculation Recording, where she can help form a Perma-Sleep team that keeps enemies permanently asleep. It\'s definitely a fun team to play, but let\'s just ignore the damage output, haha. Outside of this niche strategy, I honestly don\'t see much reason to spend resources pulling for her.',
      versatilityNoteZh: '重量级角色，不知道她除了能一直睡还能干嘛',
      longevityNote: 'The only real reason I can think of to pull Verlaine is her performance against Eternal in Calculation Recording, where she can help form a Perma-Sleep team that keeps enemies permanently asleep. It\'s definitely a fun team to play, but let\'s just ignore the damage output, haha. Outside of this niche strategy, I honestly don\'t see much reason to spend resources pulling for her.',
      longevityNoteZh: '重量级角色，不知道她除了能一直睡还能干嘛',
      review: 'The only real reason I can think of to pull Verlaine is her performance against Eternal in Calculation Recording, where she can help form a Perma-Sleep team that keeps enemies permanently asleep. It\'s definitely a fun team to play, but let\'s just ignore the damage output, haha. Outside of this niche strategy, I honestly don\'t see much reason to spend resources pulling for her.',
      reviewZh: '重量级角色，不知道她除了能一直睡还能干嘛'
    }
  },
  {
    name: 'Chelsea',
    nameZh: '切茜娅',
    imageKey: 'Chelsea',
    a0: {
      visible: true,
      tier: 'C',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'D',
      versatility: 'C',
      longevity: 'C',
      priority: 'C',
      contentNote: 'Chelsea can generate a large amount of [Reverengy], making Chelsea an excellent teammate for A2 Ushana, who can take full advantage of those cards. However, for A0 Ushana, Chelsea mainly provides a 50% [Erode] DMG Boost, while the only additional benefit A0 Ushana can gain comes from the UR Weapon [Critical Unpredicted Prototype].',
      contentNoteZh: '黑星辅助可以说是乌刹娜专辅',
      versatilityNote: 'Chelsea can generate a large amount of [Reverengy], making Chelsea an excellent teammate for A2 Ushana, who can take full advantage of those cards. However, for A0 Ushana, Chelsea mainly provides a 50% [Erode] DMG Boost, while the only additional benefit A0 Ushana can gain comes from the UR Weapon [Critical Unpredicted Prototype].',
      versatilityNoteZh: '黑星辅助可以说是乌刹娜专辅',
      longevityNote: 'Chelsea can generate a large amount of [Reverengy], making Chelsea an excellent teammate for A2 Ushana, who can take full advantage of those cards. However, for A0 Ushana, Chelsea mainly provides a 50% [Erode] DMG Boost, while the only additional benefit A0 Ushana can gain comes from the UR Weapon [Critical Unpredicted Prototype].',
      longevityNoteZh: '黑星辅助可以说是乌刹娜专辅',
      review: 'Chelsea can generate a large amount of [Reverengy], making Chelsea an excellent teammate for A2 Ushana, who can take full advantage of those cards. However, for A0 Ushana, Chelsea mainly provides a 50% [Erode] DMG Boost, while the only additional benefit A0 Ushana can gain comes from the UR Weapon [Critical Unpredicted Prototype].',
      reviewZh: '黑星辅助可以说是乌刹娜专辅'
    }
  },
  {
    name: 'Anethum',
    nameZh: '时萝',
    imageKey: 'Anethum',
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'D',
      versatility: 'D',
      longevity: 'C',
      priority: 'D',
      contentNote: 'Anethum is a pure [Drone] support, and supporting [Drones] is pretty much all she does. Duh. She has practically zero versatility, and currently, the only team she really fits into is Nicola\'s team. If you actually spent your resources pulling for her, I don\'t know, man. You must really like her, you perv.',
      contentNoteZh: '没啥好说的，无人机专辅，现在只能给妮蔻拉用',
      versatilityNote: 'Anethum is a pure [Drone] support, and supporting [Drones] is pretty much all she does. Duh. She has practically zero versatility, and currently, the only team she really fits into is Nicola\'s team. If you actually spent your resources pulling for her, I don\'t know, man. You must really like her, you perv.',
      versatilityNoteZh: '没啥好说的，无人机专辅，现在只能给妮蔻拉用',
      longevityNote: 'Anethum is a pure [Drone] support, and supporting [Drones] is pretty much all she does. Duh. She has practically zero versatility, and currently, the only team she really fits into is Nicola\'s team. If you actually spent your resources pulling for her, I don\'t know, man. You must really like her, you perv.',
      longevityNoteZh: '没啥好说的，无人机专辅，现在只能给妮蔻拉用',
      review: 'Anethum is a pure [Drone] support, and supporting [Drones] is pretty much all she does. Duh. She has practically zero versatility, and currently, the only team she really fits into is Nicola\'s team. If you actually spent your resources pulling for her, I don\'t know, man. You must really like her, you perv.',
      reviewZh: '没啥好说的，无人机专辅，现在只能给妮蔻拉用'
    }
  },
  {
    name: 'D-Ramis',
    nameZh: '朵拉弥丝',
    imageKey: 'D-Ramis',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'A',
      versatility: 'B',
      longevity: 'B',
      priority: 'B',
      contentNote: 'A0 D-Ramis provides enough Cost Regen to sustain her own kit and can help compress the deck, improving overall deck cycling. She can also be slotted into Eliade teams as an additional support. She\'s not a bad character to have, and she can even be used to form an infinite-loop team. If you want to know more about that, go ask in Discord. I\'m not giving away the details here, lol. This is a tier list website, not a team-building website.',
      contentNoteZh: '费用自洽，可压缩牌库。可进伊利亚德队当插件',
      versatilityNote: 'A0 D-Ramis provides enough Cost Regen to sustain her own kit and can help compress the deck, improving overall deck cycling. She can also be slotted into Eliade teams as an additional support. She\'s not a bad character to have, and she can even be used to form an infinite-loop team. If you want to know more about that, go ask in Discord. I\'m not giving away the details here, lol. This is a tier list website, not a team-building website.',
      versatilityNoteZh: '费用自洽，可压缩牌库。可进伊利亚德队当插件',
      longevityNote: 'A0 D-Ramis provides enough Cost Regen to sustain her own kit and can help compress the deck, improving overall deck cycling. She can also be slotted into Eliade teams as an additional support. She\'s not a bad character to have, and she can even be used to form an infinite-loop team. If you want to know more about that, go ask in Discord. I\'m not giving away the details here, lol. This is a tier list website, not a team-building website.',
      longevityNoteZh: '费用自洽，可压缩牌库。可进伊利亚德队当插件',
      review: 'A0 D-Ramis provides enough Cost Regen to sustain her own kit and can help compress the deck, improving overall deck cycling. She can also be slotted into Eliade teams as an additional support. She\'s not a bad character to have, and she can even be used to form an infinite-loop team. If you want to know more about that, go ask in Discord. I\'m not giving away the details here, lol. This is a tier list website, not a team-building website.',
      reviewZh: '费用自洽，可压缩牌库。可进伊利亚德队当插件'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'C',
        role: 'Support',
        roleZh: '辅助',
        damage: 'C',
        highDifficulty: 'C',
        costRecovery: 'A',
        cardCycling: 'B',
        review: 'A2 D-Ramis provides only minor improvements to the Main Carry\'s damage output and her overall damage amplification capabilities. Its main benefit is significantly improving the team\'s opening rotation, allowing for a smoother start to battle. Overall, A2 offers relatively poor investment value, and A0 is sufficient for most players.',
        reviewZh: '2觉对于主C及增伤能力提升都较小，仅开局启动优化较大'
      },
      {
        awakenLevel: 5,
        tier: 'D',
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'A',
        costRecovery: 'B',
        cardCycling: 'B',
        review: 'A5 D-Ramis offers relatively poor investment value. A4 forces the generation of a 3-Cost Green Card, which is generally a net negative outside of its minor survivability benefits and synergy with HP-based teams. A5 can consistently provide a 40% Final DMG Boost to a linked teammate or a 60% Final DMG Boost to herself, depending on the [Symbiosis] setup. However, compared to other supports requiring a similar level of investment, A5 D-Ramis offers significantly less value and is not recommended.',
        reviewZh: '4觉强制生成3C绿卡除了少量生存收益以及生命体系的配合外纯负收益，5觉能提供稳定的40终伤或60自拐，于同价位辅助比性价比较低'
      }
    ]
  },
  {
    name: 'Chen Shuxian',
    nameZh: '陈书闲',
    imageKey: 'Chenshuxian',
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'Support',
      roleZh: '辅助',
      content: 'B',
      versatility: 'B',
      longevity: 'S',
      priority: 'A',
      contentNote: 'A0 Chen Shuxian is a rather peculiar pure damage amplifier with exceptionally high DMG Boost values. However, without suitable teammates, she is purely detrimental to the team\'s rotation efficiency. She requires a team with substantial Cost Regen capabilities to compensate for this drawback and fully utilize her damage amplification potential.',
      contentNoteZh: '神秘纯增伤拐 超绝数值 0觉没队友那就是纯纯负循环 需要队伍里有大量回费手段',
      versatilityNote: 'A0 Chen Shuxian is a rather peculiar pure damage amplifier with exceptionally high DMG Boost values. However, without suitable teammates, she is purely detrimental to the team\'s rotation efficiency. She requires a team with substantial Cost Regen capabilities to compensate for this drawback and fully utilize her damage amplification potential.',
      versatilityNoteZh: '神秘纯增伤拐 超绝数值 0觉没队友那就是纯纯负循环 需要队伍里有大量回费手段',
      longevityNote: 'A0 Chen Shuxian is a rather peculiar pure damage amplifier with exceptionally high DMG Boost values. However, without suitable teammates, she is purely detrimental to the team\'s rotation efficiency. She requires a team with substantial Cost Regen capabilities to compensate for this drawback and fully utilize her damage amplification potential.',
      longevityNoteZh: '神秘纯增伤拐 超绝数值 0觉没队友那就是纯纯负循环 需要队伍里有大量回费手段',
      review: 'A0 Chen Shuxian is a rather peculiar pure damage amplifier with exceptionally high DMG Boost values. However, without suitable teammates, she is purely detrimental to the team\'s rotation efficiency. She requires a team with substantial Cost Regen capabilities to compensate for this drawback and fully utilize her damage amplification potential.',
      reviewZh: '神秘纯增伤拐 超绝数值 0觉没队友那就是纯纯负循环 需要队伍里有大量回费手段'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'S',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'D',
        cardCycling: 'C',
        review: 'A2 provides the Leader with additional Fire DMG multipliers and [Ignite], with higher attack frequencies resulting in greater benefits. Judging purely by Chen Shuxian\'s own mechanics, she certainly wouldn\'t qualify as an S-tier must-pull. However, her damage amplification capabilities in future team compositions are simply unmatched, leaving other supports far behind. She essentially becomes a universal damage amplifier that fits into almost any team.',
        reviewZh: '2觉可以为队长提供额外的火伤倍率与点燃效果，队长的攻击频率越高，收益也就越大。单从陈书闲自身的机制来看，她并不足以成为S级的必抽角色。但架不住她在未来各大体系中的增伤表现几乎都是断档领先，泛用性极强，堪称万金油辅助。'
      },
      {
        awakenLevel: 4,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'C',
        cardCycling: 'C',
        review: 'A4 provides some additional Cost Regen, but this amount is relatively insignificant to the team\'s overall rotation and is nowhere near enough to solve Chen Shuxian\'s own Cost issues. You\'ll still need either a dedicated Cost Regen support to feed her or multiple teammates capable of generating sufficient Cost to maintain a smooth rotation.',
        reviewZh: '4觉补充了一定的回费能力，但对于队伍整体循环而言，这部分回费略显可有可无，并不足以解决陈书闲自身的费用压力。队伍仍然需要配置专门的回费角色，或依靠其他队友共同承担回费压力，才能保证循环的流畅性。'
      },
      {
        awakenLevel: 5,
        tier: 'B',
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'D',
        costRecovery: 'C',
        cardCycling: 'B',
        review: 'A5 further improves the team\'s overall rotation speed and damage amplification uptime. When paired with characters capable of dealing multiple instances of damage, her damage amplification potential theoretically has no upper limit. Her overall mechanics are essentially Hydroelectric Power Station PLUS, while her impact on future character design is similar to A5 Anfiya. She effectively sets a ceiling for the design of future multi-hit DPS characters. The only problem is that this ceiling is so ridiculously high that I genuinely can\'t take it seriously, lmao.',
        reviewZh: '5觉进一步提高了队伍的整体转速与增伤覆盖率。在多段伤害联动下，其增伤收益理论上几乎没有上限，整体性质类似于水电站PLUS，对未来角色设计的影响则类似于安菲娅的5觉。本质上相当于给未来多段伤害角色的设计提前设定了一个天花板，只不过这个天花板实在是高得有点离谱，没绷住。'
      }
    ]
  },
  {
    name: 'Hecate',
    nameZh: '赫卡蒂',
    imageKey: 'Hecate',
    isCollab: true,
    a0: {
      visible: true,
      tier: 'A',
      tierIsManual: true,
      role: 'DPS Carry',
      roleZh: '输出',
      content: 'B',
      versatility: 'C',
      longevity: 'A',
      priority: 'B',
      contentNote: 'A0 Hecate is a top-tier DPS Carry who relies on raw damage output. However, she requires strong supports to perform well, making her teams relatively expensive to build. With the right supports, she can easily dominate the meta until the next generation of top-tier DPS carries arrives.',
      contentNoteZh: '天王级纯数值输出角色 想要用起来得有好辅助 造价挺高 有对的辅助可以直接横扫到下一个天王登场',
      versatilityNote: 'A0 Hecate is a top-tier DPS Carry who relies on raw damage output. However, she requires strong supports to perform well, making her teams relatively expensive to build. With the right supports, she can easily dominate the meta until the next generation of top-tier DPS carries arrives.',
      versatilityNoteZh: '天王级纯数值输出角色 想要用起来得有好辅助 造价挺高 有对的辅助可以直接横扫到下一个天王登场',
      longevityNote: 'A0 Hecate is a top-tier DPS Carry who relies on raw damage output. However, she requires strong supports to perform well, making her teams relatively expensive to build. With the right supports, she can easily dominate the meta until the next generation of top-tier DPS carries arrives.',
      longevityNoteZh: '天王级纯数值输出角色 想要用起来得有好辅助 造价挺高 有对的辅助可以直接横扫到下一个天王登场',
      review: 'A0 Hecate is a top-tier DPS Carry who relies on raw damage output. However, she requires strong supports to perform well, making her teams relatively expensive to build. With the right supports, she can easily dominate the meta until the next generation of top-tier DPS carries arrives.',
      reviewZh: '天王级纯数值输出角色 想要用起来得有好辅助 造价挺高 有对的辅助可以直接横扫到下一个天王登场'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'A',
        highDifficulty: 'C',
        costRecovery: 'C',
        cardCycling: 'B',
        review: 'A2 Hecate becomes an absolute damage monster when paired with A2 Chen Shuxian, arguably making her the strongest DPS Carry in terms of raw damage output. With the right supports, Hecate will remain at the top of the DPS meta for a very long time, at least until the mysterious J&S and SP Fenia finally arrive to challenge her throne.',
        reviewZh: '配合2觉陈书闲为最强数值怪，未来很长一段时间赫卡蒂就是天王 直到神秘J&S以及大帽子的到来'
      },
      {
        awakenLevel: 4,
        tier: 'C',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'S',
        highDifficulty: 'C',
        costRecovery: 'C',
        cardCycling: 'B',
        review: 'A4 Hecate is purely a numerical damage upgrade without introducing any new mechanics or changing her playstyle. While it further increases her already ridiculous damage ceiling, there isn\'t much else to say about this awakening. Unless you\'re chasing maximum damage, A2 is already sufficient for most players.',
        reviewZh: '4觉为纯数值提升 没必要说太多'
      },
      {
        awakenLevel: 5,
        tier: 'D',
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'S',
        highDifficulty: 'C',
        costRecovery: 'C',
        cardCycling: 'B',
        review: 'A5 Hecate can essentially be considered a purely numerical upgrade, but its mechanics are a little questionable. Cards drawn through [Divine Oracle] cost 1 less for the remainder of the battle. While Hecate\'s meteor count is calculated based on the original Cost of each card and is unaffected by Cost Reduction, her Leader Skill requires a total of 15 Cost to be spent before activation. This means that in longer battles (typically 3 minutes), you\'ll need to play more cards to refresh her Leader Skill. Imagine spending more pulls just to potentially use your Leader Skill less frequently, lmao. For this reason, A5 is not recommended. Of course, if you\'re not using Hecate as your Leader, this downside doesn\'t apply.',
        reviewZh: '5觉赫卡蒂可以视为纯数值提升，但其机制略显抽象。通过【神谕】抽取的卡牌在本场战斗中所需费用-1。虽然赫卡蒂的陨石数量是根据卡牌的原始费用计算的，不受减费效果影响，但如果赫卡蒂担任队长，其队长技需要累计消耗15点费用才能发动。这意味着在长线战斗中（通常为3分钟），减费反而会导致你需要打出更多的卡牌才能刷新队长技。花更多的抽数来降低自己的队长技释放频率，也是挺抽象的，因此不推荐抽取。当然，如果不使用赫卡蒂作为队长，则无需考虑这一缺点。'
      }
    ]
  },
  {
    name: 'Vostok',
    nameZh: '沃斯托克',
    imageKey: 'Vostok',
    a0: {
      visible: true,
      tier: 'B',
      tierIsManual: false,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'B',
      versatility: 'B',
      longevity: 'D',
      priority: 'B',
      contentNote: 'A0 Vostok is actually a pretty decent character for beginners. She provides team-wide lethal damage protection, 3 seconds of Invincibility, ATK, DEF and Max HP Boost, alongside decent deck cycling and considerable burst damage. She can also function as a Sub-DPS, accumulating [Skill 2] throughout the battle before dropping one massive rocket on the enemy. However, her expensive Skill Cards and 5-second damage delay make her somewhat awkward to use, especially on Auto. A decent character to have, but I wouldn\'t consider her in high priority.',
      contentNoteZh: '兼顾全队免死、攻防血提升、过牌及高额单次爆发，开荒及高压环境下表现不错。缺点是自身卡牌费用较高，出伤延迟且需要一定手操，有一定泛用性但非必抽。',
      versatilityNote: 'A0 Vostok is actually a pretty decent character for beginners. She provides team-wide lethal damage protection, 3 seconds of Invincibility, ATK, DEF and Max HP Boost, alongside decent deck cycling and considerable burst damage. She can also function as a Sub-DPS, accumulating [Skill 2] throughout the battle before dropping one massive rocket on the enemy. However, her expensive Skill Cards and 5-second damage delay make her somewhat awkward to use, especially on Auto. A decent character to have, but I wouldn\'t consider her in high priority.',
      versatilityNoteZh: '兼顾全队免死、攻防血提升、过牌及高额单次爆发，开荒及高压环境下表现不错。缺点是自身卡牌费用较高，出伤延迟且需要一定手操，有一定泛用性但非必抽。',
      longevityNote: 'A0 Vostok is actually a pretty decent character for beginners. She provides team-wide lethal damage protection, 3 seconds of Invincibility, ATK, DEF and Max HP Boost, alongside decent deck cycling and considerable burst damage. She can also function as a Sub-DPS, accumulating [Skill 2] throughout the battle before dropping one massive rocket on the enemy. However, her expensive Skill Cards and 5-second damage delay make her somewhat awkward to use, especially on Auto. A decent character to have, but I wouldn\'t consider her in high priority.',
      longevityNoteZh: '兼顾全队免死、攻防血提升、过牌及高额单次爆发，开荒及高压环境下表现不错。缺点是自身卡牌费用较高，出伤延迟且需要一定手操，有一定泛用性但非必抽。',
      review: 'A0 Vostok is actually a pretty decent character for beginners. She provides team-wide lethal damage protection, 3 seconds of Invincibility, ATK, DEF and Max HP Boost, alongside decent deck cycling and considerable burst damage. She can also function as a Sub-DPS, accumulating [Skill 2] throughout the battle before dropping one massive rocket on the enemy. However, her expensive Skill Cards and 5-second damage delay make her somewhat awkward to use, especially on Auto. A decent character to have, but I wouldn\'t consider her in high priority.',
      reviewZh: '兼顾全队免死、攻防血提升、过牌及高额单次爆发，开荒及高压环境下表现不错。缺点是自身卡牌费用较高，出伤延迟且需要一定手操，有一定泛用性但非必抽。'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'C',
        tierIsManual: false,
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'B',
        highDifficulty: 'B',
        costRecovery: 'D',
        cardCycling: 'B',
        review: 'A2 Vostok increases the enemy\'s [Explosive] DMG Taken by 10% for every card played during her rocket\'s descent. With sufficient deck cycling, this can provide a considerable damage increase for both Vostok herself and other [Explosive] characters. However, the extremely short activation window limits her effectiveness as a dedicated damage amplifier.',
        reviewZh: '火箭下落期间每使用一张牌叠加10%爆炸物易伤，转速越快收益越高，但受限于5秒的生效窗口，作为增伤辅助的泛用性有限'
      },
      {
        awakenLevel: 4,
        tier: 'C',
        tierIsManual: false,
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'A',
        highDifficulty: 'B',
        costRecovery: 'D',
        cardCycling: 'B',
        review: 'A4 Vostok doubles the effectiveness of each [Skill 2] stack, significantly increasing her rocket\'s damage potential. This is a Key Awaken for players who intend to use Vostok as their Main DPS Carry, particularly in teams capable of generating large amounts of [Skill 2] through summons. However, it does absolutely nothing to resolve her expensive rotation or delayed damage.',
        reviewZh: '燃料收益翻倍，大幅提高单次爆发上限，属于主C玩法的关键觉醒，但依旧无法解决费用高及出伤延迟的问题'
      },
      {
        awakenLevel: 5,
        tier: 'B',
        tierIsManual: false,
        role: 'DPS Carry',
        roleZh: '输出',
        damage: 'S',
        highDifficulty: 'B',
        costRecovery: 'D',
        cardCycling: 'B',
        review: 'A5 Vostok turns her already ridiculous rocket into three separate warheads, increasing the total number of damage instances from 4 to 10. This is a massive improvement to her burst damage and makes her particularly suitable for Boss Maxxing. If your entire goal is to spend half the battle preparing a rocket just to send the boss into another dimension, congratulations, this is the awakening you\'re looking for.',
        reviewZh: '火箭分裂为三枚弹头，伤害段数由4段提升至10段，单次爆发能力大幅提升。如果你喜欢憋半天就为了打个大数字，那这觉醒就没毛'
      }
    ]
  },
  {
    name: 'Carr',
    nameZh: '嘉尔',
    imageKey: 'Carr',
    isCollab: true,
    a0: {
      visible: true,
      tier: 'D',
      tierIsManual: false,
      role: 'Support',
      roleZh: '辅助',
      content: 'C',
      versatility: 'D',
      longevity: 'D',
      priority: 'D',
      contentNote: 'A0 Carr provides decent deck cycling, healing, cleansing, lethal damage protection and Max HP stacking. However, her kit is primarily designed around HP-scaling teams, and her damage amplification capabilities are rather underwhelming at A0. Outside of HP teams, Rina Von > Carr. Yes, an SR character. How does that make you feel? Since she\'s a collaboration character, you can always pull one copy for collection purposes.',
      contentNoteZh: '具备一定的过牌、治疗、净化、免死及生命上限提升能力，但主要服务于生命体系，0觉增伤能力有限。生命队以外 冯里奈 > 嘉尔，有感觉吗？联动角色可以抽个开图鉴',
      versatilityNote: 'A0 Carr provides decent deck cycling, healing, cleansing, lethal damage protection and Max HP stacking. However, her kit is primarily designed around HP-scaling teams, and her damage amplification capabilities are rather underwhelming at A0. Outside of HP teams, Rina Von > Carr. Yes, an SR character. How does that make you feel? Since she\'s a collaboration character, you can always pull one copy for collection purposes.',
      versatilityNoteZh: '具备一定的过牌、治疗、净化、免死及生命上限提升能力，但主要服务于生命体系，0觉增伤能力有限。生命队以外 冯里奈 > 嘉尔，有感觉吗？联动角色可以抽个开图鉴',
      longevityNote: 'A0 Carr provides decent deck cycling, healing, cleansing, lethal damage protection and Max HP stacking. However, her kit is primarily designed around HP-scaling teams, and her damage amplification capabilities are rather underwhelming at A0. Outside of HP teams, Rina Von > Carr. Yes, an SR character. How does that make you feel? Since she\'s a collaboration character, you can always pull one copy for collection purposes.',
      longevityNoteZh: '具备一定的过牌、治疗、净化、免死及生命上限提升能力，但主要服务于生命体系，0觉增伤能力有限。生命队以外 冯里奈 > 嘉尔，有感觉吗？联动角色可以抽个开图鉴',
      review: 'A0 Carr provides decent deck cycling, healing, cleansing, lethal damage protection and Max HP stacking. However, her kit is primarily designed around HP-scaling teams, and her damage amplification capabilities are rather underwhelming at A0. Outside of HP teams, Rina Von > Carr. Yes, an SR character. How does that make you feel? Since she\'s a collaboration character, you can always pull one copy for collection purposes.',
      reviewZh: '具备一定的过牌、治疗、净化、免死及生命上限提升能力，但主要服务于生命体系，0觉增伤能力有限。生命队以外 冯里奈 > 嘉尔，有感觉吗？联动角色可以抽个开图鉴'
    },
    highAwaken: [
      {
        awakenLevel: 5,
        tier: 'C',
        tierIsManual: false,
        role: 'Support',
        roleZh: '辅助',
        damage: 'A',
        highDifficulty: 'S',
        costRecovery: 'B',
        cardCycling: 'B',
        review: 'A5 Carr is her only Key Awaken. A2 provides additional card draw and [Feather] attacks whenever the deck is exhausted and reshuffled, while A4 provides Cost Regen based on the number of active [Feathers]. A5 finally unlocks her full damage amplification potential, providing 10% Final DMG Boost per [Feather], up to 100% for the corresponding target. She works particularly well with A5 Helena in HP-scaling teams. However, considering the amount of investment required and her limited versatility, I\'d only recommend chasing A5 if you\'re seriously committed to building an HP team.',
        reviewZh: '2觉洗牌时额外过牌并触发羽栖追击，4觉根据场上羽栖数量回费。5觉为核心觉醒，每枚羽栖提供10%终伤，最高100%。配合5觉海伦娜在生命体系中表现优秀，但造价较高，非生命队玩家不建议追抽'
      }
    ]
  },
  {
    name: 'Tistar',
    nameZh: '蒂丝塔尔',
    imageKey: 'Tistar',
    a0: {
      visible: true,
      tier: 'S',
      tierIsManual: false,
      role: 'DPS Carry/Support',
      roleZh: '输出/辅助',
      content: 'A',
      versatility: 'C',
      longevity: 'S',
      priority: 'S',
      contentNote: 'A0 Tistar can cycle cards, deal significant damage, and amplify her teammates\' damage. She even provides that mysterious 100% DMG Boost to the next Leader Skill and cards in your hand, on top of her own damage amplification. What more could you possibly ask for? Just pull her already. If A0 isn\'t enough for you, you might as well go straight for A4. lol',
      contentNoteZh: '有过牌 能输出 有拐力 抽就完了 0觉不够直接抽4觉（',
      versatilityNote: 'A0 Tistar can cycle cards, deal significant damage, and amplify her teammates\' damage. She even provides that mysterious 100% DMG Boost to the next Leader Skill and cards in your hand, on top of her own damage amplification. What more could you possibly ask for? Just pull her already. If A0 isn\'t enough for you, you might as well go straight for A4. lol',
      versatilityNoteZh: '有过牌 能输出 有拐力 抽就完了 0觉不够直接抽4觉（',
      longevityNote: 'A0 Tistar can cycle cards, deal significant damage, and amplify her teammates\' damage. She even provides that mysterious 100% DMG Boost to the next Leader Skill and cards in your hand, on top of her own damage amplification. What more could you possibly ask for? Just pull her already. If A0 isn\'t enough for you, you might as well go straight for A4. lol',
      longevityNoteZh: '有过牌 能输出 有拐力 抽就完了 0觉不够直接抽4觉（',
      review: 'A0 Tistar can cycle cards, deal significant damage, and amplify her teammates\' damage. She even provides that mysterious 100% DMG Boost to the next Leader Skill and cards in your hand, on top of her own damage amplification. What more could you possibly ask for? Just pull her already. If A0 isn\'t enough for you, you might as well go straight for A4. lol',
      reviewZh: '有过牌 能输出 有拐力 抽就完了 0觉不够直接抽4觉（'
    },
    highAwaken: [
      {
        awakenLevel: 2,
        tier: 'A',
        tierIsManual: false,
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'B',
        highDifficulty: 'C',
        costRecovery: 'A',
        cardCycling: 'A',
        review: 'A2 Tistar unlocks her Cost Regen capabilities, allowing her to contribute significantly more to the team\'s rotation. While A2 is already a solid improvement, you\'ll need A4 to fully maximize her Cost Regen potential.',
        reviewZh: '2觉解锁回费，但要配合4觉才有最大发挥'
      },
      {
        awakenLevel: 4,
        tier: 'S',
        tierIsManual: false,
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'B',
        highDifficulty: 'C',
        costRecovery: 'S',
        cardCycling: 'A',
        review: 'A4 Tistar is her true Key Awaken. Any damaging special effect, including DoT, can contribute towards triggering her A4 effect. Combined with A2, this turns Tistar into an absolute Cost Regen monster while retaining her damage output and deck cycling capabilities.',
        reviewZh: '蒂丝真正的核心觉醒，任何伤害类型包含dot均可触发进度效果，回费效果极佳'
      },
      {
        awakenLevel: 5,
        tier: 'B',
        tierIsManual: false,
        role: 'DPS Carry/Support',
        roleZh: '输出/辅助',
        damage: 'A',
        highDifficulty: 'C',
        costRecovery: 'S',
        cardCycling: 'A',
        review: 'A5 Tistar provides up to 60% team-wide Physical and [Voidlight] DMG Boost. Currently, Tistar herself is the only character capable of dealing Lux DMG, which limits the full potential of this awakening. However, A5 has excellent future potential as more Lux characters are introduced (But theres not much Lux character in the future for a long time lol)',
        reviewZh: '5觉加物理和虚光伤害，目前虚光只有蒂丝自己，未来可期'
      }
    ]
  }
];
