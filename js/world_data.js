// World data catalog inspired by House of Legacy (Wu Jin You Shi Jia)
// Adapted for an all-male ancient Chinese aristocratic clan legacy RPG.
// Includes 4 casual + 5 official/marshal/princely-robe heterochromatic beauty protagonists, 11 heterochromatic child growth portraits,
// 9 non-heterochromatic NPC-descendant child portraits, 841 distinct multi-age / multi-hairstyle /
// multi-temperament adult NPC portraits, 41 painterly scene CG banners (incl. mansion, officialdom, farm, banquet, tomb, canal, academy, hunt, teahouse, fief, Jingbao press, opera playhouse, steamer wharf, exam hall, apothecary, lantern festival, wedding banquet, sworn oath, full-moon feast, captive chamber, secret pavilion, night raid & NP silk chamber),
// and 16 interactive occupations.

const ATTRIBUTE_TIERS = {
  lit: ["胸無點墨", "才學平平", "博學之士", "當世大儒"],
  mar: ["刀劍不通", "武藝不顯", "武藝超群", "萬夫莫敵"],
  com: ["不善經商", "略通商道", "精於貨殖", "鴻商之才"],
  art: ["五音不全", "略曉琴技", "精於絲竹", "當世樂聖"],
  sch: ["計絀方匱", "智謀平平", "足智多謀", "神機妙算"],
  cha: ["容貌不佳", "貌不驚人", "天生麗質", "風華絕代"],
  luc: ["時運不濟", "運勢平平", "時亨運泰", "吉星高照"],
  rep: ["聲名狼藉", "嶄露頭角", "名聲卓著", "名滿天下"]
};

// 4 Peerless Male Beauty Protagonists (all heterochromatic + delicate eyeshadow)
const FOUNDER_PORTRAITS = [
  { id: "founder_1", name: "傾城玉簪·金藍異瞳美人", subtitle: "琥珀金×藍寶異瞳 · 緋紅眼尾眼影 · 素白雲錦", src: "assets/portrait_founder_1.jpg" },
  { id: "founder_2", name: "幽蘭墨韻·紫翠異瞳美人", subtitle: "紫羅蘭×碧玉異瞳 · 桃絳眼影淚痣 · 墨青華服", src: "assets/portrait_founder_2.jpg" },
  { id: "founder_3", name: "霜雪絕色·銀金異瞳美人", subtitle: "冰銀藍×赤金異瞳 · 淺朱眼影 · 素雪銀絲長髮", src: "assets/portrait_founder_3.jpg" },
  { id: "founder_4", name: "穠麗桃華·赤紫異瞳美人", subtitle: "赤琥珀×薰紫異瞳 · 胭脂眼影 · 絳紅織金錦袍", src: "assets/portrait_founder_4.jpg" }
];

// 5 Heterochromatic Male Beauty Protagonist Portraits in Official, Marshal & Princely Robes
const PROTAGONIST_OFFICIAL_PORTRAITS = [
  { id: "off_county", minRank: 1, name: "青綠縣令 · 金藍異瞳官服", subtitle: "正九品至正七品 · 青綠雲紋官袍 · 銀玉髮簪", src: "assets/portrait_founder_official_county.jpg" },
  { id: "off_prefect", minRank: 4, name: "緋金郡守 · 紫翠異瞳官袍", subtitle: "正六品至正五品 · 緋紅織金官服 · 白玉玲瓏冠", src: "assets/portrait_founder_official_prefect.jpg" },
  { id: "off_chancellor", minRank: 7, name: "紫金宰相 · 銀金異瞳朝服", subtitle: "從四品至正一品 · 紫金仙鶴朝服 · 金玉冠冕", src: "assets/portrait_founder_official_chancellor.jpg" },
  { id: "off_general", minMartialExam: 4, minMilitaryMerit: 250, minNobility: 2, name: "驃騎元帥 · 藍金異瞳戎裝", subtitle: "武進士／開國子以上／軍功滿二百五 · 銀龍玄甲 · 緋紅戰袍", src: "assets/portrait_founder_general.jpg" },
  { id: "off_prince", minRank: 11, minNobility: 4, allowRoyalKin: true, name: "王公蟒袍 · 金紫異瞳華服", subtitle: "忠武侯以上／皇親／從一品 · 緋金蟒袍玉冠 · 執白玉如意", src: "assets/portrait_founder_prince.jpg" }
];

// 11 Heterochromatic Child Portraits across Toddler (0-5), Child (6-11), and Teen (12+) stages
const CHILD_PORTRAITS = {
  toddler: [
    { id: "child_1", label: "幼兒 · 金藍異瞳幼童", src: "assets/child_1.jpg" },
    { id: "child_2", label: "幼兒 · 紫金異瞳雙髻童", src: "assets/child_2.jpg" },
    { id: "child_7", label: "幼兒 · 金翠異瞳長命鎖童", src: "assets/child_7.jpg" }
  ],
  young: [
    { id: "child_3", label: "小童 · 翠金異瞳書童", src: "assets/child_3.jpg" },
    { id: "child_4", label: "小童 · 銀赤異瞳少主", src: "assets/child_4.jpg" },
    { id: "child_8", label: "小童 · 琥珀藍寶青衫郎", src: "assets/child_8.jpg" }
  ],
  teen: [
    { id: "child_5", label: "少年 · 藍金異瞳美少年", src: "assets/child_5.jpg" },
    { id: "child_6", label: "少年 · 銀金異瞳高馬尾少年", src: "assets/child_6.jpg" },
    { id: "child_9", label: "少年 · 紫藍異瞳霜梅公子", src: "assets/child_9.jpg" },
    { id: "child_10", label: "少年 · 翠金異瞳緋金英少", src: "assets/child_10.jpg" },
    { id: "child_11", label: "少年 · 金紫異瞳執卷書生", src: "assets/child_11.jpg" }
  ]
};

// 9 Non-Heterochromatic NPC-Descendant & Town Child Portraits across Toddler, Young, and Teen stages
const NPC_CHILD_PORTRAITS = {
  toddler: [
    { id: "npc_child_1", label: "名門幼童 · 雙髻紅繩長命鎖", src: "assets/npc_child_1.jpg" },
    { id: "npc_child_2", label: "醫門稚童 · 藥囊麻衫小童", src: "assets/npc_child_2.jpg" },
    { id: "npc_child_8", label: "商門幼童 · 金繩雙髻算盤童", src: "assets/npc_child_8.jpg" }
  ],
  young: [
    { id: "npc_child_3", label: "將門小郎 · 紅繩馬尾木劍童", src: "assets/npc_child_3.jpg" },
    { id: "npc_child_4", label: "書香小童 · 玉環竹葉青衫郎", src: "assets/npc_child_4.jpg" },
    { id: "npc_child_9", label: "杏林小童 · 青巾採藥竹籃郎", src: "assets/npc_child_9.jpg" }
  ],
  teen: [
    { id: "npc_child_5", label: "閥閱少年 · 銀冠素袍清冷子", src: "assets/npc_child_5.jpg" },
    { id: "npc_child_6", label: "鏢局少年 · 側辮青衫開朗郎", src: "assets/npc_child_6.jpg" },
    { id: "npc_child_7", label: "坊市少年 · 雀斑竹笛說書徒", src: "assets/npc_child_7.jpg" }
  ]
};

// 15 Temperament definitions grouped into 4 classic temperament families
const TEMPERAMENT_GROUPS = [
  {
    group: "溫潤與書卷氣",
    items: [
      { id: "溫文爾雅、儒雅大方", desc: "態度溫和、有涵養，重在內在分寸。" },
      { id: "風度翩翩、從容不迫", desc: "舉止優雅、不慌不忙，偏重外在儀態。" },
      { id: "芝蘭玉樹、面如冠玉", desc: "面容白皙俊秀、帶書卷氣，適合年輕公子或文人。" },
      { id: "相貌堂堂、一表人才", desc: "端正大方、整體條件出眾，日常與正式場合皆宜。" }
    ]
  },
  {
    group: "剛毅與威武感",
    items: [
      { id: "器宇軒昂、雄姿英發", desc: "儀表雄偉、氣勢十足，自帶英武之氣。" },
      { id: "劍眉星眸、虎背熊腰", desc: "五官銳利有神、體格魁梧強壯。" },
      { id: "川渟岳峙、沉穩內斂", desc: "深沉穩重、定力極強，予人安全感或壓迫感。" },
      { id: "不怒自威、殺伐果斷", desc: "平時不發火亦自有威嚴，擅掌大局與軍武。" }
    ]
  },
  {
    group: "清冷與出塵系",
    items: [
      { id: "仙風道骨、超凡脫俗", desc: "具修道、隱士或高人氣場，不染塵俗。" },
      { id: "玉樹臨風、長身玉立", desc: "身形挺拔、姿態瀟灑清俊。" },
      { id: "冷若冰霜、孤高自許", desc: "疏離冷淡、氣場強硬，令人難以輕易親近。" }
    ]
  },
  {
    group: "邪魅、陰柔與複雜氣質",
    items: [
      { id: "風流倜儻、玩世不恭", desc: "灑脫不羈、帶點輕佻散漫，正邪難測。" },
      { id: "斯文敗類、衣冠禽獸", desc: "表面溫文有禮、內裡陰險薄情，城府極深。" },
      { id: "陰柔俊美、妖冶邪魅", desc: "五官偏陰柔絕色、眼神帶算計與危險魅力。" },
      { id: "城府深沉、笑裡藏刀", desc: "表面客氣和煦、內心算計重重，深不可測。" }
    ]
  }
];

// 841 Distinct NPC Portrait entries spanning all 13 hairstyles, diverse ages (18-52), bone structures & all 15 temperaments
const NPC_PORTRAIT_CATALOG = [
  { id: "npc_01", src: "assets/npc_01.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "金茶帝冠皇紫龍袍天子" },
  { id: "npc_02", src: "assets/npc_02.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "灰青長髮翠冠書記" },
  { id: "npc_03", src: "assets/npc_03.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "灰銀雙鬢酒紅袍檢察卿" },
  { id: "npc_04", src: "assets/npc_04.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "琥珀金眸玄袍宗主" },
  { id: "npc_05", src: "assets/npc_05.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "金玉帝冠琥珀眸少帝" },
  { id: "npc_06", src: "assets/npc_06.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "栗髮紅衣琥珀眸少主" },
  { id: "npc_07", src: "assets/npc_07.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雪髮藍眸世子" },
  { id: "npc_08", src: "assets/npc_08.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "深棕玉冠湖藍眸御史" },
  { id: "npc_09", src: "assets/npc_09.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀髮金鏡金眸翠袍醫" },
  { id: "npc_10", src: "assets/npc_10.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "黑髮淚痣紅紫眸副官" },
  { id: "npc_11", src: "assets/npc_11.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "金髮緋眸營造才子" },
  { id: "npc_12", src: "assets/npc_12.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "藍髮碧眸行商" },
  { id: "npc_13", src: "assets/npc_13.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "純白長髮碧藍眸仙尊" },

  { id: "npc_14", src: "assets/npc_14.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀髮藍眸星月校尉" },
  { id: "npc_15", src: "assets/npc_15.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨髮金冠鎏金眸宸王" },
  { id: "npc_16", src: "assets/npc_16.jpg", hairstyle: "短髮長辮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "金紅赤紋戰將" },
  { id: "npc_17", src: "assets/npc_17.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "玄狼黑毛領鐵公爵" },
  { id: "npc_18", src: "assets/npc_18.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "深藍銀鏡紫眸寶藍按劍王" },
  { id: "npc_19", src: "assets/npc_19.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "墨髮玄金冠紫眸權臣" },
  { id: "npc_20", src: "assets/npc_20.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀髮緋眸玄鴉梟雄" },
  { id: "npc_21", src: "assets/npc_21.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "深褐挑白緋眸狩獵少" },
  { id: "npc_22", src: "assets/npc_22.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "銀藍玉簪青灰梅袍劍士" },
  { id: "npc_23", src: "assets/npc_23.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "熾紅刺髮琥珀眸玄緋赤王" },
  { id: "npc_24", src: "assets/npc_24.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "褐髮金鏡煙紫眸儒商" },
  { id: "npc_25", src: "assets/npc_25.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "栗髮紫琥珀眸少帥" },

  { id: "npc_26", src: "assets/npc_26.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "墨髮藍眸青綠山靈使" },
  { id: "npc_27", src: "assets/npc_27.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "粉髮狐耳藥士" },
  { id: "npc_28", src: "assets/npc_28.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白羽玉環貴公子" },
  { id: "npc_29", src: "assets/npc_29.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "靛藍長髮金眸公子" },
  { id: "npc_30", src: "assets/npc_30.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "青眸墨髮書劍士" },
  { id: "npc_31", src: "assets/npc_31.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "赤髮金冠紅金異瞳帝少" },
  { id: "npc_32", src: "assets/npc_32.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "墨藍長髮異瞳陰陽" },
  { id: "npc_33", src: "assets/npc_33.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨髮金鏡翠眸名醫" },
  { id: "npc_34", src: "assets/npc_34.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "雪髮藍尾審判權臣" },
  { id: "npc_35", src: "assets/npc_35.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "冰藍長髮雪袍道劍" },
  { id: "npc_36", src: "assets/npc_36.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀髮月冠銀眸星玄士" },
  { id: "npc_37", src: "assets/npc_37.jpg", hairstyle: "辮束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨青雙辮翠眸樂師" },

  { id: "npc_38", src: "assets/npc_38.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "藍紫長髮紫眸牡丹少" },
  { id: "npc_39", src: "assets/npc_39.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "橘紅長髮藍眸武癡" },
  { id: "npc_40", src: "assets/npc_40.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "黑髮白玉冠粉眸公子" },
  { id: "npc_41", src: "assets/npc_41.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "金髮側辮方鏡藍袍權官" },
  { id: "npc_42", src: "assets/npc_42.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "深紫金冠鳳眸絕世尊" },
  { id: "npc_43", src: "assets/npc_43.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "紫髮珊眸滄海畫師" },
  { id: "npc_44", src: "assets/npc_44.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "白髮金眸大將軍" },
  { id: "npc_45", src: "assets/npc_45.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "淺藍長髮素錦家主" },
  { id: "npc_46", src: "assets/npc_46.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "墨褐長髮淚痣青袍師" },
  { id: "npc_47", src: "assets/npc_47.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮重瞳貴莊家" },
  { id: "npc_48", src: "assets/npc_48.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深棕玉冠墨藍牡丹公" },
  { id: "npc_49", src: "assets/npc_49.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "波浪赤髮金眸絳袍梟魅" },
  { id: "npc_50", src: "assets/npc_50.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "雪髮挑紅楓袍浪客" },
  { id: "npc_51", src: "assets/npc_51.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "青綠玉簪朱白梅袍才子" },
  { id: "npc_52", src: "assets/npc_52.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "青綠高尾金眸青龍將" },
  { id: "npc_53", src: "assets/npc_53.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "翠髮金瞳靈蛇藥仙" },
  { id: "npc_54", src: "assets/npc_54.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "黑髮玉簪素青蘭松士" },
  { id: "npc_55", src: "assets/npc_55.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨髮青玉簪沉穩世子" },
  { id: "npc_56", src: "assets/npc_56.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白髮銀蝶藍眸御香士" },
  { id: "npc_57", src: "assets/npc_57.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "藍紅長髮粉眸海俠" },
  { id: "npc_58", src: "assets/npc_58.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨藍高尾玄鐵甲游俠" },
  { id: "npc_59", src: "assets/npc_59.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "青角龍尊王孫" },
  { id: "npc_60", src: "assets/npc_60.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "銀灰青簪素青銀竹宰輔" },
  { id: "npc_61", src: "assets/npc_61.jpg", hairstyle: "辮束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨捲長辮金眸草原豪" },
  { id: "npc_62", src: "assets/npc_62.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "灰藍長髮淺藍眸少主" },
  { id: "npc_63", src: "assets/npc_63.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "深藍高尾金眸海國帥" },
  { id: "npc_64", src: "assets/npc_64.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "栗褐長髮金眸禪修士" },
  { id: "npc_65", src: "assets/npc_65.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "墨瀑素白金面明黃尚書" },
  { id: "npc_66", src: "assets/npc_66.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "藍紫星冠紫眸奇術師" },
  { id: "npc_67", src: "assets/npc_67.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "赤紅高尾金眸狼甲將" },
  { id: "npc_68", src: "assets/npc_68.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "玄白雙髮金眸玲琅師" },
  { id: "npc_69", src: "assets/npc_69.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨髮低尾茶褐紅梅儒宗" },
  { id: "npc_70", src: "assets/npc_70.jpg", hairstyle: "披髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "赭褐長髮念珠醫僧" },
  { id: "npc_71", src: "assets/npc_71.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀藍雀冠孔雀袍佩笛才" },
  { id: "npc_72", src: "assets/npc_72.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨髮水波藍白水行俠" },
  { id: "npc_73", src: "assets/npc_73.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑尾刀疤靛褐豪俠副官" },
  { id: "npc_74", src: "assets/npc_74.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "胡茬葫蘆酒俠" },
  { id: "npc_75", src: "assets/npc_75.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "靛髮銀冠寶藍菖蒲將軍" },
  { id: "npc_76", src: "assets/npc_76.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "霜鬢圓鏡大儒相" },
  { id: "npc_77", src: "assets/npc_77.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "白髮赤角豪邁鬼王" },
  { id: "npc_78", src: "assets/npc_78.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "霜鬢長鬚劍聖老將" },
  { id: "npc_79", src: "assets/npc_79.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑髮挑紅醒獅鏢郎" },
  { id: "npc_80", src: "assets/npc_80.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐綠帶翠眸墨氅神射兄" },
  { id: "npc_81", src: "assets/npc_81.jpg", hairstyle: "辮束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "褐膚黑辮綠巾鐵血帥" },
  { id: "npc_82", src: "assets/npc_82.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "淺金長髮淚痣幻師" },
  { id: "npc_83", src: "assets/npc_83.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮赤眸薔薇皇子" },
  { id: "npc_84", src: "assets/npc_84.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑紅長髮夜刃客" },
  { id: "npc_85", src: "assets/npc_85.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺金長髮海藍清倌" },
  { id: "npc_86", src: "assets/npc_86.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "黑髮布帶素青江湖俠" },
  { id: "npc_87", src: "assets/npc_87.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深褐高尾青藍行商帥" },
  { id: "npc_88", src: "assets/npc_88.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀髮藍眸水紅銀杏王" },
  { id: "npc_89", src: "assets/npc_89.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀灰銀鏡灰藍眸少卿" },
  { id: "npc_90", src: "assets/npc_90.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "雪髮紫金冠黑鶴首輔" },
  { id: "npc_91", src: "assets/npc_91.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑髮白瞳墨竹盲劍客" },
  { id: "npc_92", src: "assets/npc_92.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀白高尾藍紫眸官俠" },
  { id: "npc_93", src: "assets/npc_93.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白長髮藍眸黑白棋聖" },
  { id: "npc_94", src: "assets/npc_94.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "玄紫鴉羽暗影將" },
  { id: "npc_95", src: "assets/npc_95.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "金髮青玉杏林聖" },
  { id: "npc_96", src: "assets/npc_96.jpg", hairstyle: "披髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "緋髮薔薇貴冑士" },
  { id: "npc_97", src: "assets/npc_97.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "金髮狼甲北疆大帥" },
  { id: "npc_98", src: "assets/npc_98.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺金長髮青眸岩彩師" },
  { id: "npc_99", src: "assets/npc_99.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "銀灰編辮赤印密宗客" },
  { id: "npc_100", src: "assets/npc_100.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "銀紫高尾紫眸暗襲者" },
  { id: "npc_101", src: "assets/npc_101.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "蒼銀長髮玄金鶴袍主" },
  { id: "npc_102", src: "assets/npc_102.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨青長髮金眸夜叉" },
  { id: "npc_103", src: "assets/npc_103.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "青髮眼罩清流史" },
  { id: "npc_104", src: "assets/npc_104.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "熾紅高尾青眸酒王帥" },
  { id: "npc_105", src: "assets/npc_105.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "櫻粉遮目翠眸風神使" },
  { id: "npc_106", src: "assets/npc_106.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雪白高尾紅繩瑞獅少" },
  { id: "npc_107", src: "assets/npc_107.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深藍長髮銀鏡短髭拳宗" },
  { id: "npc_108", src: "assets/npc_108.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "淺棕高尾琥珀眸奇探" },
  { id: "npc_109", src: "assets/npc_109.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "墨髮翡翠冠黑眸玄翠主" },
  { id: "npc_110", src: "assets/npc_110.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "銀白高尾金眸霧袍客" },
  { id: "npc_111", src: "assets/npc_111.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金馬尾少年劍將" },
  { id: "npc_112", src: "assets/npc_112.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "銀甲貂領北疆將" },
  { id: "npc_113", src: "assets/npc_113.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "金桂紫髮大儒臣" },
  { id: "npc_114", src: "assets/npc_114.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑白長髮銀甲俠" },
  { id: "npc_115", src: "assets/npc_115.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "玄白雙月狼紋探" },
  { id: "npc_116", src: "assets/npc_116.jpg", hairstyle: "平髻", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀鬚星晷鐘漏師" },
  { id: "npc_117", src: "assets/npc_117.jpg", hairstyle: "短髮長辮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "異瞳銀髮海舶主" },
  { id: "npc_118", src: "assets/npc_118.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "褐髮圓鏡淚痣大儒" },
  { id: "npc_119", src: "assets/npc_119.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "金髮碧眸白金名士" },
  { id: "npc_120", src: "assets/npc_120.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀髮冰眸衡平監察" },
  { id: "npc_121", src: "assets/npc_121.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "金髮龍冠玄黑真王" },
  { id: "npc_122", src: "assets/npc_122.jpg", hairstyle: "短髮長辮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "金髮赤瞳幻鏡公子" },
  { id: "npc_123", src: "assets/npc_123.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "白髮金角月光仙君" },
  { id: "npc_124", src: "assets/npc_124.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "墨髮尖耳粉眸玄氅" },
  { id: "npc_125", src: "assets/npc_125.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "黑白長髮覆目無極" },
  { id: "npc_126", src: "assets/npc_126.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "深藍獨眼白裘騎督" },
  { id: "npc_127", src: "assets/npc_127.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "銀白高尾碧眸俠少" },
  { id: "npc_128", src: "assets/npc_128.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銀灰狂髮赤眸狼少" },
  { id: "npc_129", src: "assets/npc_129.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "金髮緋甲溫雅總管" },
  { id: "npc_130", src: "assets/npc_130.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "橘棕犬耳青藍少將" },
  { id: "npc_131", src: "assets/npc_131.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "酒紅長髮淚痣神探" },
  { id: "npc_132", src: "assets/npc_132.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深褐長髮翠眸漠使" },
  { id: "npc_133", src: "assets/npc_133.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "靛藍蝠耳異瞳靈士" },
  { id: "npc_134", src: "assets/npc_134.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺金長髮青眸丹士" },
  { id: "npc_135", src: "assets/npc_135.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨綠狐耳本草名醫" },
  { id: "npc_136", src: "assets/npc_136.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "冷若冰霜、孤高自許", beauty: "靛藍長髮丹眼孤客" },
  { id: "npc_137", src: "assets/npc_137.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "墨翠高尾龍甲獵俠" },
  { id: "npc_138", src: "assets/npc_138.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "銀髮青眸羽部落醫" },
  { id: "npc_139", src: "assets/npc_139.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "粉捲長髮紫眸禮官" },
  { id: "npc_140", src: "assets/npc_140.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "赤紅長髮黑裘莊主" },
  { id: "npc_141", src: "assets/npc_141.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "霜藍長髮金眸守燈" },
  { id: "npc_142", src: "assets/npc_142.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "薰紫長髮黑角龍子" },
  { id: "npc_143", src: "assets/npc_143.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "灰白長髮淚痣衛長" },
  { id: "npc_144", src: "assets/npc_144.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "薄荷長髮紅瞳副尉" },
  { id: "npc_145", src: "assets/npc_145.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "雪白長髮紫眸儒生" },
  { id: "npc_146", src: "assets/npc_146.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "森綠長髮金眸獵官" },
  { id: "npc_147", src: "assets/npc_147.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "玄髮紫眸暗甲護衛" },
  { id: "npc_148", src: "assets/npc_148.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "緋髮尖耳雪裘大公" },
  { id: "npc_149", src: "assets/npc_149.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "玄藍高尾雲甲侍衛" },
  { id: "npc_150", src: "assets/npc_150.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅高尾熾眸劍少" },
  { id: "npc_151", src: "assets/npc_151.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "橘紅抹額熱血鍛匠" },
  { id: "npc_152", src: "assets/npc_152.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "鎏金長髮天藍貴少" },
  { id: "npc_153", src: "assets/npc_153.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "翠髮玉簪圓鏡史官" },
  { id: "npc_154", src: "assets/npc_154.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "墨翠長髮風流都督" },
  { id: "npc_155", src: "assets/npc_155.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淡紫長髮撫笛禪子" },
  { id: "npc_156", src: "assets/npc_156.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "金髮銀面玄紫梟主" },
  { id: "npc_157", src: "assets/npc_157.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "亞麻長髮冰眸叛少" },
  { id: "npc_158", src: "assets/npc_158.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨髮雨色清寂舞師" },
  { id: "npc_159", src: "assets/npc_159.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "墨髮素袍端正武衛" },
  { id: "npc_160", src: "assets/npc_160.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "紅褐高尾念珠俠少" },
  { id: "npc_161", src: "assets/npc_161.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "暖褐長髮清貴朝臣" },
  { id: "npc_162", src: "assets/npc_162.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "銀藍長髮雲水詞客" },
  { id: "npc_163", src: "assets/npc_163.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "酒紅長髮獅紋悍將" },
  { id: "npc_164", src: "assets/npc_164.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "香檳金髮玉冠儲君" },
  { id: "npc_165", src: "assets/npc_165.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "灰紫長髮異瞳玄師" },
  { id: "npc_166", src: "assets/npc_166.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "暗紫金冠琥珀親王" },
  { id: "npc_167", src: "assets/npc_167.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "靛藍長尾沉毅武將" },
  { id: "npc_168", src: "assets/npc_168.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "緋紅高尾銀甲少帥" },
  { id: "npc_169", src: "assets/npc_169.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "赤褐細辮羽墜海主" },
  { id: "npc_170", src: "assets/npc_170.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨翠長髮圓鏡弓士" },
  { id: "npc_171", src: "assets/npc_171.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "松綠長髮笑眸謀士" },
  { id: "npc_172", src: "assets/npc_172.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "淡紫低束青葉笛公" },
  { id: "npc_173", src: "assets/npc_173.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "銀金長髮翠眸劍師" },
  { id: "npc_174", src: "assets/npc_174.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀白長髮霜眸雙劍" },
  { id: "npc_175", src: "assets/npc_175.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "不怒自威、殺伐果斷", beauty: "烏髮金冠黑裘北侯" },
  { id: "npc_176", src: "assets/npc_176.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "暖金長髮天藍護侍" },
  { id: "npc_177", src: "assets/npc_177.jpg", hairstyle: "辮束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "古銅墨辮玄金異王" },
  { id: "npc_178", src: "assets/npc_178.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤橘高尾爽朗海俠" },
  { id: "npc_179", src: "assets/npc_179.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀紫長髮緋瞳玄少" },
  { id: "npc_180", src: "assets/npc_180.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐高尾抹額義少" },
  { id: "npc_181", src: "assets/npc_181.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀灰長髮獨眼軍師" },
  { id: "npc_182", src: "assets/npc_182.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "褐膚雪髮碧眸靈醫" },
  { id: "npc_183", src: "assets/npc_183.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨藍高尾玄甲大將" },
  { id: "npc_184", src: "assets/npc_184.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "玄髮紺眸清冷劍客" },
  { id: "npc_185", src: "assets/npc_185.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "栗髮圓鏡紫袍家老" },
  { id: "npc_186", src: "assets/npc_186.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "金髮青眸紺袍番使" },
  { id: "npc_187", src: "assets/npc_187.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "雪髮赤眸白袍權相" },
  { id: "npc_188", src: "assets/npc_188.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "玄髮赤帶禁軍統領" },
  { id: "npc_189", src: "assets/npc_189.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "香檳捲髮紫眸秘主" },
  { id: "npc_190", src: "assets/npc_190.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "褐灰長髮溫雅參軍" },
  { id: "npc_191", src: "assets/npc_191.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "淺金低束翠眸執事" },
  { id: "npc_192", src: "assets/npc_192.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "赤褐狂髮金眸猛客" },
  { id: "npc_193", src: "assets/npc_193.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "雪白長髮玉簪星卜" },
  { id: "npc_194", src: "assets/npc_194.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "墨髮褐袍雅痞文豪" },
  { id: "npc_195", src: "assets/npc_195.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀灰高尾青眸劍才" },
  { id: "npc_196", src: "assets/npc_196.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "烏髮花簪傾城舞伶" },
  { id: "npc_197", src: "assets/npc_197.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗褐長髮翠眸退魔" },
  { id: "npc_198", src: "assets/npc_198.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "玄裘金眸黑髮家主" },
  { id: "npc_199", src: "assets/npc_199.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "灰藍側辮紫眸暗探" },
  { id: "npc_200", src: "assets/npc_200.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "墨綠挑染胡茬掌杓" },
  { id: "npc_201", src: "assets/npc_201.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑紅白挑染高尾帥" },
  { id: "npc_202", src: "assets/npc_202.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐半束精明斥候" },
  { id: "npc_203", src: "assets/npc_203.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "青髮赤眸淚痣策士" },
  { id: "npc_204", src: "assets/npc_204.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤橘狂尾豪爽匠首" },
  { id: "npc_205", src: "assets/npc_205.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑白挑染藍眸劍徒" },
  { id: "npc_206", src: "assets/npc_206.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "墨赤金冠武道宗師" },
  { id: "npc_207", src: "assets/npc_207.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀髮雪裘北疆盟主" },
  { id: "npc_208", src: "assets/npc_208.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "雪白藍帶赤眸鐵帥" },
  { id: "npc_209", src: "assets/npc_209.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "古金長髮曜陽尊卿" },
  { id: "npc_210", src: "assets/npc_210.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "靛藍玉簪秉燭少使" },
  { id: "npc_211", src: "assets/npc_211.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "銀髯白髮赤甲老將" },
  { id: "npc_212", src: "assets/npc_212.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "紅白挑染淚痣梟紳" },
  { id: "npc_213", src: "assets/npc_213.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "暗紅獨眼滄桑傭帥" },
  { id: "npc_214", src: "assets/npc_214.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑髮赤眸忠厚鐵匠" },
  { id: "npc_215", src: "assets/npc_215.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "暖金碧眸陽光海商" },
  { id: "npc_216", src: "assets/npc_216.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "紺藍狂髮金眸孤劍" },
  { id: "npc_217", src: "assets/npc_217.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨髮苔巾紫眸匠兄" },
  { id: "npc_218", src: "assets/npc_218.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "墨髮金眸玄甲護衛" },
  { id: "npc_219", src: "assets/npc_219.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "緋髮單鏡翠眸琴聖" },
  { id: "npc_220", src: "assets/npc_220.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "暮紫長髮幽靜戲客" },
  { id: "npc_221", src: "assets/npc_221.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐高尾端正少東" },
  { id: "npc_222", src: "assets/npc_222.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "森綠金冠赤眸廷使" },
  { id: "npc_223", src: "assets/npc_223.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "蜜褐藍帶溫煦燈匠" },
  { id: "npc_224", src: "assets/npc_224.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "雪髮金眸冷峻裁縫" },
  { id: "npc_225", src: "assets/npc_225.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "赤髮紅瞳奇詭煉師" },
  { id: "npc_226", src: "assets/npc_226.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "墨髮緋帶灑脫遊俠" },
  { id: "npc_227", src: "assets/npc_227.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淺米長髮青眸公證" },
  { id: "npc_228", src: "assets/npc_228.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "杏粉長髮額印冰眸" },
  { id: "npc_229", src: "assets/npc_229.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨髮金繩紫眸伯爵" },
  { id: "npc_230", src: "assets/npc_230.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "灰銀長髮淚痣咒聖" },
  { id: "npc_231", src: "assets/npc_231.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "黑白挑染金眸營造" },
  { id: "npc_232", src: "assets/npc_232.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "金髮紅寶鑑珍貴士" },
  { id: "npc_233", src: "assets/npc_233.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑髮金眸素黑丹儒" },
  { id: "npc_234", src: "assets/npc_234.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "海藍挑染橙眸藥士" },
  { id: "npc_235", src: "assets/npc_235.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "蒼藍長髮短鬚醫爵" },
  { id: "npc_236", src: "assets/npc_236.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "霧灰長髮玉簪永醫" },
  { id: "npc_237", src: "assets/npc_237.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "亞麻灰髮薔薇伶王" },
  { id: "npc_238", src: "assets/npc_238.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "黑紅挑染銀鏡權謀" },
  { id: "npc_239", src: "assets/npc_239.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "灰白長髮藍褐異瞳" },
  { id: "npc_240", src: "assets/npc_240.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "銀髮金眸青金珍督" },
  { id: "npc_241", src: "assets/npc_241.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑髮橘帶朗笑機匠" },
  { id: "npc_242", src: "assets/npc_242.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "古銅星冠紺氅領航" },
  { id: "npc_243", src: "assets/npc_243.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀白長髮紫眸溫使" },
  { id: "npc_244", src: "assets/npc_244.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "紺紅長辮藍眸奇俠" },
  { id: "npc_245", src: "assets/npc_245.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨藍長髮金眸劍少" },
  { id: "npc_246", src: "assets/npc_246.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅狂尾碧眸重劍" },
  { id: "npc_247", src: "assets/npc_247.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "金髮藍眸玄金軍使" },
  { id: "npc_248", src: "assets/npc_248.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀灰長髮玄氅劍聖" },
  { id: "npc_249", src: "assets/npc_249.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "碧青長髮狡黠書記" },
  { id: "npc_250", src: "assets/npc_250.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "緋紅低尾翠眸奇謀" },
  { id: "npc_251", src: "assets/npc_251.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖褐藍帶赤誠捕頭" },
  { id: "npc_252", src: "assets/npc_252.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅高尾豪爽獵俠" },
  { id: "npc_253", src: "assets/npc_253.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨綠背髮銀鏡嚴察" },
  { id: "npc_254", src: "assets/npc_254.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗褐高尾朗笑義兄" },
  { id: "npc_255", src: "assets/npc_255.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "深藍白帶風之劍聖" },
  { id: "npc_256", src: "assets/npc_256.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "金銀背髮金鏡鉅主" },
  { id: "npc_257", src: "assets/npc_257.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "褐髮狂尾赤甲猛首" },
  { id: "npc_258", src: "assets/npc_258.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "青碧長髮金眸聖典" },
  { id: "npc_259", src: "assets/npc_259.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨髮紫眸八葉劍師" },
  { id: "npc_260", src: "assets/npc_260.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨綠方鏡翠眸監察" },
  { id: "npc_261", src: "assets/npc_261.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "金髮翠冠白袍公爵" },
  { id: "npc_262", src: "assets/npc_262.jpg", hairstyle: "辮束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "褐膚藍眸高原風俠" },
  { id: "npc_263", src: "assets/npc_263.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "銀白抹額紅眸浪客" },
  { id: "npc_264", src: "assets/npc_264.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "金髮綠甲剛擊軍督" },
  { id: "npc_265", src: "assets/npc_265.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "灰金高尾紫眸叛少" },
  { id: "npc_266", src: "assets/npc_266.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "藍灰長髮粉眸雙劍" },
  { id: "npc_267", src: "assets/npc_267.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "不怒自威、殺伐果斷", beauty: "金髮赤龍冠皇太子" },
  { id: "npc_268", src: "assets/npc_268.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "金髮翡翠袍大總督" },
  { id: "npc_269", src: "assets/npc_269.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深褐高尾紫甲衛將" },
  { id: "npc_270", src: "assets/npc_270.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑藍挑染藍眸解客" },
  { id: "npc_271", src: "assets/npc_271.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "翠綠長髮藍眸聖使" },
  { id: "npc_272", src: "assets/npc_272.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "墨髮玉簪笑面長老" },
  { id: "npc_273", src: "assets/npc_273.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "墨藍圓鏡白面儒謀" },
  { id: "npc_274", src: "assets/npc_274.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "不怒自威、殺伐果斷", beauty: "青紫狂髮茶鏡劫炎" },
  { id: "npc_275", src: "assets/npc_275.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "銀紫長髮白面怪盜" },
  { id: "npc_276", src: "assets/npc_276.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "銀髮獨眼赤眸執事" },
  { id: "npc_277", src: "assets/npc_277.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨藍黃帶金眸箭客" },
  { id: "npc_278", src: "assets/npc_278.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮藍紅異瞳怪盜" },
  { id: "npc_279", src: "assets/npc_279.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雪白高尾金眸紅俠" },
  { id: "npc_280", src: "assets/npc_280.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "深褐挑紅熱血豪俠" },
  { id: "npc_281", src: "assets/npc_281.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深棕茶鏡紅巾拳聖" },
  { id: "npc_282", src: "assets/npc_282.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "栗髮刀疤金鏈掌櫃" },
  { id: "npc_283", src: "assets/npc_283.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "銀白長髮紫眸捕少" },
  { id: "npc_284", src: "assets/npc_284.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑白霜髮明黃廚道" },
  { id: "npc_285", src: "assets/npc_285.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑紅長髮目疤猛少" },
  { id: "npc_286", src: "assets/npc_286.jpg", hairstyle: "辮束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白側辮金眸大督察" },
  { id: "npc_287", src: "assets/npc_287.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺褐銀梢藍眸華胥才" },
  { id: "npc_288", src: "assets/npc_288.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "金青長髮緋眸杏林醫" },
  { id: "npc_289", src: "assets/npc_289.jpg", hairstyle: "辮束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "熾紅側辮方鏡赤眸儒" },
  { id: "npc_290", src: "assets/npc_290.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀白長披淺藍冷眸帥" },
  { id: "npc_291", src: "assets/npc_291.jpg", hairstyle: "辮束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑挑白髮金碧異瞳客" },
  { id: "npc_292", src: "assets/npc_292.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "冷銀高尾冰眸玄甲獵" },
  { id: "npc_293", src: "assets/npc_293.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "雪白紅繩赤眸守護少" },
  { id: "npc_294", src: "assets/npc_294.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "墨髮高尾青金海貿公" },
  { id: "npc_295", src: "assets/npc_295.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "燦金王冠白藍雷武神" },
  { id: "npc_296", src: "assets/npc_296.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨黑赤繩熾眸戰神帥" },
  { id: "npc_297", src: "assets/npc_297.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺金蓮簪素白聖王公" },
  { id: "npc_298", src: "assets/npc_298.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "銀紫玄冠金眸邪魅尊" },
  { id: "npc_299", src: "assets/npc_299.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "深藍高尾淚痣赤眸劍" },
  { id: "npc_300", src: "assets/npc_300.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "栗褐狂尾灰眸山林王" },
  { id: "npc_301", src: "assets/npc_301.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白星冠金眸司星尊" },
  { id: "npc_302", src: "assets/npc_302.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "雪白狂尾金眸薔薇將" },
  { id: "npc_303", src: "assets/npc_303.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "淺金紅繩金眸笑面少" },
  { id: "npc_304", src: "assets/npc_304.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "銀髮短髭金眸盾帥" },
  { id: "npc_305", src: "assets/npc_305.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨綠高尾微疤禁軍尉" },
  { id: "npc_306", src: "assets/npc_306.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "青綠呆毛紫眸武陵少" },
  { id: "npc_307", src: "assets/npc_307.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨黑挑銀赤眸舊疤俠" },
  { id: "npc_308", src: "assets/npc_308.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "湛藍呆毛鼻疤護衛郎" },
  { id: "npc_309", src: "assets/npc_309.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑髮縱疤翠眸河畔客" },
  { id: "npc_310", src: "assets/npc_310.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨髮紫眸紫藤蝶袍學者" },
  { id: "npc_311", src: "assets/npc_311.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "金髮藍眸日星華服公子" },
  { id: "npc_312", src: "assets/npc_312.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "灰棕高尾琥珀眸銀杏將" },
  { id: "npc_313", src: "assets/npc_313.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "藍紫高尾碎金眸雷紋少" },
  { id: "npc_314", src: "assets/npc_314.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑髮緋眸銀冠薔薇少" },
  { id: "npc_315", src: "assets/npc_315.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺金呆毛翠眸星官" },
  { id: "npc_316", src: "assets/npc_316.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮碧眸緋金親王" },
  { id: "npc_317", src: "assets/npc_317.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍紫髮銀鏡藍眸權臣" },
  { id: "npc_318", src: "assets/npc_318.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀髮紫眸龍鬚梅鶴師" },
  { id: "npc_319", src: "assets/npc_319.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀髮淡金眸竹錦宗師" },
  { id: "npc_320", src: "assets/npc_320.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "銀灰中分紫眸華貴醫" },
  { id: "npc_321", src: "assets/npc_321.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "橘棕高尾碧眸梨園少" },
  { id: "npc_322", src: "assets/npc_322.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深褐金鏡緋眸商閥主" },
  { id: "npc_323", src: "assets/npc_323.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑髮高尾蒼綠眸俠客" },
  { id: "npc_324", src: "assets/npc_324.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金髮高尾藍眸雲甲將" },
  { id: "npc_325", src: "assets/npc_325.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "雪髮冰眸新月先知" },
  { id: "npc_326", src: "assets/npc_326.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深藍星冠湛藍眸官" },
  { id: "npc_327", src: "assets/npc_327.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "灰藍亂捲幽綠眸暗探" },
  { id: "npc_328", src: "assets/npc_328.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "黑髮朱蝶銀紫眸名伶" },
  { id: "npc_329", src: "assets/npc_329.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "沙金捲尾熾橘眸奇才" },
  { id: "npc_330", src: "assets/npc_330.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "銀灰翠冠冷眸豪閥主" },
  { id: "npc_331", src: "assets/npc_331.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "灰藍銀髮灰眸白鴿貴" },
  { id: "npc_332", src: "assets/npc_332.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "深紫長髮猩紅眸暗主" },
  { id: "npc_333", src: "assets/npc_333.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白長髮暗眸潛伏使" },
  { id: "npc_334", src: "assets/npc_334.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "銀髮紫眸紙鶴貴公子" },
  { id: "npc_335", src: "assets/npc_335.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺棕長髮天藍眸布商" },
  { id: "npc_336", src: "assets/npc_336.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "湛藍長髮金藍冠族長" },
  { id: "npc_337", src: "assets/npc_337.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "褐髮挑金赤黑袍少將" },
  { id: "npc_338", src: "assets/npc_338.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "金髮高尾藍眸虎雲將" },
  { id: "npc_339", src: "assets/npc_339.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "藍髮高尾碧眸少年將" },
  { id: "npc_340", src: "assets/npc_340.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "淺金銀釵藏青貴公子" },
  { id: "npc_341", src: "assets/npc_341.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "藍紫長髮玄紫袍策士" },
  { id: "npc_342", src: "assets/npc_342.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗髮低束青袍溫校尉" },
  { id: "npc_343", src: "assets/npc_343.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "褐髮綠巾朗笑奇運客" },
  { id: "npc_344", src: "assets/npc_344.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "翠綠長髮青白風劍俠" },
  { id: "npc_345", src: "assets/npc_345.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀白雄髮赤金大將軍" },
  { id: "npc_346", src: "assets/npc_346.jpg", hairstyle: "半披髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "鎏金長髮玄赤黑馬公" },
  { id: "npc_347", src: "assets/npc_347.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "靛紫長髮冷眸密使官" },
  { id: "npc_348", src: "assets/npc_348.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "栗髮蓄髭松綠總教頭" },
  { id: "npc_349", src: "assets/npc_349.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "耀金長髮冰藍眸劍客" },
  { id: "npc_350", src: "assets/npc_350.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑白髮金冠朱氅卜師" },
  { id: "npc_351", src: "assets/npc_351.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨髮紅帶赤眸血氅客" },
  { id: "npc_352", src: "assets/npc_352.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "沙金低尾貂領蒼袍舵" },
  { id: "npc_353", src: "assets/npc_353.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨髮高尾頰疤藍眸豪" },
  { id: "npc_354", src: "assets/npc_354.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白長披碧眸玄衣神" },
  { id: "npc_355", src: "assets/npc_355.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "赤髮偏尾紅菱紋暗探" },
  { id: "npc_356", src: "assets/npc_356.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "灰金長髮金環酒紅商" },
  { id: "npc_357", src: "assets/npc_357.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "金髮眉疤蓄鬚緋袍將" },
  { id: "npc_358", src: "assets/npc_358.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "褐髮藍寶冠翠袍皇子" },
  { id: "npc_359", src: "assets/npc_359.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀髮晴眸素白暖金卿" },
  { id: "npc_360", src: "assets/npc_360.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗髮高尾蔚藍眸獵俠" },
  { id: "npc_361", src: "assets/npc_361.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "耀金長髮蔚藍眸雙劍少" },
  { id: "npc_362", src: "assets/npc_362.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗髮高尾銀冠墜紅袍俠" },
  { id: "npc_363", src: "assets/npc_363.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀髮碧眸暮藍黎明劍士" },
  { id: "npc_364", src: "assets/npc_364.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深藍遮目銀月袍少年" },
  { id: "npc_365", src: "assets/npc_365.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨髮張揚寶藍金秤辯士" },
  { id: "npc_366", src: "assets/npc_366.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗髮低尾橘袍朗笑畫師" },
  { id: "npc_367", src: "assets/npc_367.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "雙簇高尾朱紅正氣辯才" },
  { id: "npc_368", src: "assets/npc_368.jpg", hairstyle: "辮束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮粗辮紫袍銀鏈樂卿" },
  { id: "npc_369", src: "assets/npc_369.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨髮紺帶深靛青領辯士" },
  { id: "npc_370", src: "assets/npc_370.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨髮紅巾金牡丹劍學士" },
  { id: "npc_371", src: "assets/npc_371.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金捲長髮赭綠奇案神探" },
  { id: "npc_372", src: "assets/npc_372.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀紫長髮玄紫死神卿" },
  { id: "npc_373", src: "assets/npc_373.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "藍髮白面仁德素袍君" },
  { id: "npc_374", src: "assets/npc_374.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "灰髮碧眸朱氅侍大將" },
  { id: "npc_375", src: "assets/npc_375.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "雪髮赤眸金龍玄袍王" },
  { id: "npc_376", src: "assets/npc_376.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗髮高尾藍眸綠貂將" },
  { id: "npc_377", src: "assets/npc_377.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "金捲長髮緋眸青袍詩" },
  { id: "npc_378", src: "assets/npc_378.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍髮銀簪金眸寶藍琴" },
  { id: "npc_379", src: "assets/npc_379.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨綠高尾金眸玄袍俊" },
  { id: "npc_380", src: "assets/npc_380.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺金霧帶晴眸睡意少" },
  { id: "npc_381", src: "assets/npc_381.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "明翠高尾燦眸朗笑客" },
  { id: "npc_382", src: "assets/npc_382.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深紫梅釵琥珀眸貴公" },
  { id: "npc_383", src: "assets/npc_383.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "暗栗薄茬慵眸歌仙師" },
  { id: "npc_384", src: "assets/npc_384.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "赭紅長髮青竹儒雅兄" },
  { id: "npc_385", src: "assets/npc_385.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "蜜金高尾碧眸深情公" },
  { id: "npc_386", src: "assets/npc_386.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀紫銀冠灰藍眸總領" },
  { id: "npc_387", src: "assets/npc_387.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅高尾緋眸玄紅少" },
  { id: "npc_388", src: "assets/npc_388.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "蔚藍高尾金眸紺袍少" },
  { id: "npc_389", src: "assets/npc_389.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨藍銀冠琥珀眸首席" },
  { id: "npc_390", src: "assets/npc_390.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "栗髮翠帶碧眸溫柔副" },
  { id: "npc_391", src: "assets/npc_391.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺金紺帶藍眸端正少" },
  { id: "npc_392", src: "assets/npc_392.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "青綠長髮晴眸溫厚主" },
  { id: "npc_393", src: "assets/npc_393.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "赤橘眉疤金眸硬漢將" },
  { id: "npc_394", src: "assets/npc_394.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "熾橘高尾湛藍眸熱少" },
  { id: "npc_395", src: "assets/npc_395.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "暖褐金冠熾眸金龍世" },
  { id: "npc_396", src: "assets/npc_396.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "淺紫側尾水眸牡丹公" },
  { id: "npc_397", src: "assets/npc_397.jpg", hairstyle: "半披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "酒紅狂髮紫眸銀龍帝" },
  { id: "npc_398", src: "assets/npc_398.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "香檳金髮紫眸孤寂仙" },
  { id: "npc_399", src: "assets/npc_399.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "嫩綠低尾暖眸溫順少" },
  { id: "npc_400", src: "assets/npc_400.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "灰藍抹額墨妝孤傲少" },
  { id: "npc_401", src: "assets/npc_401.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深紺銅環高尾魁梧兄" },
  { id: "npc_402", src: "assets/npc_402.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨髮白帶端雅大管家" },
  { id: "npc_403", src: "assets/npc_403.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤髮高尾紫眸玄龍將" },
  { id: "npc_404", src: "assets/npc_404.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀白靛帶金翠眸孤鶴" },
  { id: "npc_405", src: "assets/npc_405.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "紫髮高尾青綠眸疾風" },
  { id: "npc_406", src: "assets/npc_406.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "墨綠金鏡玉簪金竹師" },
  { id: "npc_407", src: "assets/npc_407.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "淡紫低尾翠眸柳青少" },
  { id: "npc_408", src: "assets/npc_408.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "煙灰狂髮赤眸玄袍客" },
  { id: "npc_409", src: "assets/npc_409.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "銀絲墨罩赤眸夜行貴" },
  { id: "npc_410", src: "assets/npc_410.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烏黑紅帶緋眸玄緋少" },
  { id: "npc_411", src: "assets/npc_411.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白紺冠藍眸清貴兄" },
  { id: "npc_412", src: "assets/npc_412.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雪銀編尾晴眸麥膚少" },
  { id: "npc_413", src: "assets/npc_413.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺栗垂尾琥珀眸書兄" },
  { id: "npc_414", src: "assets/npc_414.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖褐綠帶琥珀眸朗少" },
  { id: "npc_415", src: "assets/npc_415.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏髮銀鏡白紺鶴袍儒" },
  { id: "npc_416", src: "assets/npc_416.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "極長墨尾灰眸玄白俠" },
  { id: "npc_417", src: "assets/npc_417.jpg", hairstyle: "半披髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "灰銀掩眸玄白金雲卿" },
  { id: "npc_418", src: "assets/npc_418.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "墨髮冰帶藍眸清絕少" },
  { id: "npc_419", src: "assets/npc_419.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "金褐長髮碧眸羽崎王" },
  { id: "npc_420", src: "assets/npc_420.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺綠圓鏡金眸百草儒" },
  { id: "npc_421", src: "assets/npc_421.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "淺栗長捲紫眸畫聖公" },
  { id: "npc_422", src: "assets/npc_422.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "深藍高尾熾眸熱血將" },
  { id: "npc_423", src: "assets/npc_423.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "深紫金帶琥珀眸浪子" },
  { id: "npc_424", src: "assets/npc_424.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖栗青帶藍眸朗笑少" },
  { id: "npc_425", src: "assets/npc_425.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深紫銀冠冰眸嚴師卿" },
  { id: "npc_426", src: "assets/npc_426.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深褐金冠絳金鉅富主" },
  { id: "npc_427", src: "assets/npc_427.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "晴藍白帶湛眸遊學郎" },
  { id: "npc_428", src: "assets/npc_428.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "亮金高尾棕眸玄袍少" },
  { id: "npc_429", src: "assets/npc_429.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "銀絲海帶棕眸海軒公" },
  { id: "npc_430", src: "assets/npc_430.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深藍高尾玄銀沉默將" },
  { id: "npc_431", src: "assets/npc_431.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "青碧銀鏡翠眸清正官" },
  { id: "npc_432", src: "assets/npc_432.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金栗高尾熾眸黑緋俠" },
  { id: "npc_433", src: "assets/npc_433.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "燦金雙辮藍眸牡丹公" },
  { id: "npc_434", src: "assets/npc_434.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "紅褐粉帶灰眸狡黠少" },
  { id: "npc_435", src: "assets/npc_435.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺綠素氅碧眸丹道師" },
  { id: "npc_436", src: "assets/npc_436.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "煙灰綠帶銀眸花圃兄" },
  { id: "npc_437", src: "assets/npc_437.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深栗紅帶棕眸學宮卿" },
  { id: "npc_438", src: "assets/npc_438.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "雪白紅帶棕眸牡丹少" },
  { id: "npc_439", src: "assets/npc_439.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "烏黑灰帶墨眸竹袍生" },
  { id: "npc_440", src: "assets/npc_440.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "深栗玄帶暖眸水紋公" },
  { id: "npc_441", src: "assets/npc_441.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深褐銀鏡墨褐銀鶴師" },
  { id: "npc_442", src: "assets/npc_442.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "耀金紺尾銀眸金波公" },
  { id: "npc_443", src: "assets/npc_443.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨灰高尾銀眸玄白衛" },
  { id: "npc_444", src: "assets/npc_444.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺金霜帶清眸素雪公" },
  { id: "npc_445", src: "assets/npc_445.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀灰墨帶鋼眸玄銀少" },
  { id: "npc_446", src: "assets/npc_446.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "狂墨高尾灰眸雙龍俠" },
  { id: "npc_447", src: "assets/npc_447.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "茶褐金鏡側尾書房兄" },
  { id: "npc_448", src: "assets/npc_448.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "煙灰綠尾清眸松青少" },
  { id: "npc_449", src: "assets/npc_449.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深褐紺尾墨眸劍館兄" },
  { id: "npc_450", src: "assets/npc_450.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨髮銀鏡青白水波官" },
  { id: "npc_451", src: "assets/npc_451.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金褐念珠琥珀眸符師" },
  { id: "npc_452", src: "assets/npc_452.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "墨髮勾玉赤眸八咫主" },
  { id: "npc_453", src: "assets/npc_453.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "茶褐緋帶琥珀眸甜少" },
  { id: "npc_454", src: "assets/npc_454.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "赤褐青尾晴眸強運少" },
  { id: "npc_455", src: "assets/npc_455.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "金褐紫帶紫眸書院主" },
  { id: "npc_456", src: "assets/npc_456.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "暖棕緋尾紫眸國王將" },
  { id: "npc_457", src: "assets/npc_457.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "櫻粉珠冠翠眸女王公" },
  { id: "npc_458", src: "assets/npc_458.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "寶藍銀鏡玄袍鬼畜卿" },
  { id: "npc_459", src: "assets/npc_459.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "銀灰淚痣紫眸密報師" },
  { id: "npc_460", src: "assets/npc_460.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "燦金玄尾翠眸貴公子" },
  { id: "npc_461", src: "assets/npc_461.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏黑絳帶紫眸弓術兄" },
  { id: "npc_462", src: "assets/npc_462.jpg", hairstyle: "腦後扁束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺棕低尾金眸山水畫" },
  { id: "npc_463", src: "assets/npc_463.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "赤栗綠尾翠眸飛驛少" },
  { id: "npc_464", src: "assets/npc_464.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "橘褐圓鏡翠眸素袍醫" },
  { id: "npc_465", src: "assets/npc_465.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "栗髮白薔琥珀眸樂卿" },
  { id: "npc_466", src: "assets/npc_466.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨髮金尾琥珀眸樂少" },
  { id: "npc_467", src: "assets/npc_467.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "蜜金銀鏡青袍鬼畜卿" },
  { id: "npc_468", src: "assets/npc_468.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淡紫金冠赭錦冷重臣" },
  { id: "npc_469", src: "assets/npc_469.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "灰綠低尾榛眸溫儒卿" },
  { id: "npc_470", src: "assets/npc_470.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗茶高馬尾藍緋武雅郎" },
  { id: "npc_471", src: "assets/npc_471.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "亮橙綠帶琥珀眸樂肆少" },
  { id: "npc_472", src: "assets/npc_472.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "淺紫銀髮玄紫蘭袍絕色" },
  { id: "npc_473", src: "assets/npc_473.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "捲金黛帶琥珀眸聖院儒" },
  { id: "npc_474", src: "assets/npc_474.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "捲金絳尾琥珀眸雙生子" },
  { id: "npc_475", src: "assets/npc_475.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "柔栗青帶翠眸清雅樂郎" },
  { id: "npc_476", src: "assets/npc_476.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "熾紅玄尾蔚藍眸桀驁俠" },
  { id: "npc_477", src: "assets/npc_477.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "流瀑銀髮冰藍眸鶴袍卿" },
  { id: "npc_478", src: "assets/npc_478.jpg", hairstyle: "腦後扁束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深褐低尾玄黑銀紋儒師" },
  { id: "npc_479", src: "assets/npc_479.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨黑藍眸星卦陰陽術師" },
  { id: "npc_480", src: "assets/npc_480.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "墨髮金冠暮紫菊袍盟主" },
  { id: "npc_481", src: "assets/npc_481.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "蜜金櫻帶粉眸溫潤貴卿" },
  { id: "npc_482", src: "assets/npc_482.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星目、虎背熊腰", beauty: "烏褐高尾墨鐵回紋孤俠" },
  { id: "npc_483", src: "assets/npc_483.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐高尾赤藍星雲公子" },
  { id: "npc_484", src: "assets/npc_484.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "薔薇粉髮玄赤金薔總管" },
  { id: "npc_485", src: "assets/npc_485.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雙紫低尾粉眸幽紫勁侍" },
  { id: "npc_486", src: "assets/npc_486.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗橘雙色溫眸松白儒郎" },
  { id: "npc_487", src: "assets/npc_487.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淺藍銀冠御藍鎏金副將" },
  { id: "npc_488", src: "assets/npc_488.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "翠綠玉釵素雪翠金祭酒" },
  { id: "npc_489", src: "assets/npc_489.jpg", hairstyle: "腦後扁束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "褐金低束松褐古銅山俠" },
  { id: "npc_490", src: "assets/npc_490.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "丁香紫髮金紫眸牡丹卿" },
  { id: "npc_491", src: "assets/npc_491.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "棕黑高尾天藍眸赤藍少" },
  { id: "npc_492", src: "assets/npc_492.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀黑雙髮冰紫眸白玉郎" },
  { id: "npc_493", src: "assets/npc_493.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "熾紅金冠碧褐眸旭日王" },
  { id: "npc_494", src: "assets/npc_494.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀墨高尾淺綠眸青竹士" },
  { id: "npc_495", src: "assets/npc_495.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "銀白玉簪琥珀眸青褐少" },
  { id: "npc_496", src: "assets/npc_496.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "燦金烈冠紫眸朱金武郎" },
  { id: "npc_497", src: "assets/npc_497.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "靛藍珠辮金眸海浪壯士" },
  { id: "npc_498", src: "assets/npc_498.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "栗棕短鬚冰藍眸松褐將" },
  { id: "npc_499", src: "assets/npc_499.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "薑橘右鏡橙眸絳玄儒生" },
  { id: "npc_500", src: "assets/npc_500.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "櫻粉側辮紫眸霜藍術師" },
  { id: "npc_501", src: "assets/npc_501.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "火紅牡丹簪紫眸玄紅卿" },
  { id: "npc_502", src: "assets/npc_502.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺藍銀冠蔚眸水波逸士" },
  { id: "npc_503", src: "assets/npc_503.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星目、虎背熊腰", beauty: "炭黑青繩碧眸藥囊遊俠" },
  { id: "npc_504", src: "assets/npc_504.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深藍左鏡玉帶商會貴主" },
  { id: "npc_505", src: "assets/npc_505.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "褐金挑染琥珀眸西域舞" },
  { id: "npc_506", src: "assets/npc_506.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨髮銀簪赤眸玄緋冷少" },
  { id: "npc_507", src: "assets/npc_507.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星目、虎背熊腰", beauty: "亮金高尾淺鬚琥珀俠客" },
  { id: "npc_508", src: "assets/npc_508.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀灰烏簪細眸炭絳宗師" },
  { id: "npc_509", src: "assets/npc_509.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "深栗高髻棕眸佩劍武臣" },
  { id: "npc_510", src: "assets/npc_510.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "燦金獅冠碧眼朱錦巨主" },
  { id: "npc_511", src: "assets/npc_511.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑髮紅鏡白套淚痣刑卿" },
  { id: "npc_512", src: "assets/npc_512.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "鴉髮金龍冠純白金眸主" },
  { id: "npc_513", src: "assets/npc_513.jpg", hairstyle: "腦後扁束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深栗低馬尾褐眸浪子詩" },
  { id: "npc_514", src: "assets/npc_514.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "翠綠高束金玉冠牡丹公" },
  { id: "npc_515", src: "assets/npc_515.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "墨髮銀簪絳墨狡黠掌局" },
  { id: "npc_516", src: "assets/npc_516.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "藍黑玉冠藏青仙鶴儒卿" },
  { id: "npc_517", src: "assets/npc_517.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風度翩翩、從容不迫", beauty: "酒栗赤金冠金眸鳳錦王" },
  { id: "npc_518", src: "assets/npc_518.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "暖栗高尾紫藍竹袍歌郎" },
  { id: "npc_519", src: "assets/npc_519.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深褐金鏡竹青蘭袍杏醫" },
  { id: "npc_520", src: "assets/npc_520.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "烏黑冷銀冠玄墨佩劍客" },
  { id: "npc_521", src: "assets/npc_521.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "亮棕高尾松青摺扇名嘴" },
  { id: "npc_522", src: "assets/npc_522.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨髮朱帶柿紅如意喜郎" },
  { id: "npc_523", src: "assets/npc_523.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星目、虎背熊腰", beauty: "墨褐高尾靛赤革腕武俠" },
  { id: "npc_524", src: "assets/npc_524.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "暖褐玉簪月白晴青少東" },
  { id: "npc_525", src: "assets/npc_525.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深褐翡翠冠綠眸銀薔卿" },
  { id: "npc_526", src: "assets/npc_526.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "湛藍金冠晴袍佩笛樂郎" },
  { id: "npc_527", src: "assets/npc_527.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "微亂栗尾赤藍比甲詞少" },
  { id: "npc_528", src: "assets/npc_528.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "捲栗木簪陶紅橄綠義俠" },
  { id: "npc_529", src: "assets/npc_529.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "茶褐圓鏡青瓷執卷書生" },
  { id: "npc_530", src: "assets/npc_530.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "藍黑紫冠紫藤華袍樂卿" },
  { id: "npc_531", src: "assets/npc_531.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "紅棕高尾玄緋金雲戲王" },
  { id: "npc_532", src: "assets/npc_532.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "暖栗玉簪暖駝松青學兄" },
  { id: "npc_533", src: "assets/npc_533.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "冰藍玉冠碧瞳霧藍仙樂" },
  { id: "npc_534", src: "assets/npc_534.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "酒紅方鏡卡其比甲執事" },
  { id: "npc_535", src: "assets/npc_535.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "烏黑銀紫冠玄紫薔薇主" },
  { id: "npc_536", src: "assets/npc_536.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨尾藍帶青白雲袍遊俠" },
  { id: "npc_537", src: "assets/npc_537.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "栗尾赤帶朱褐虎紋少俠" },
  { id: "npc_538", src: "assets/npc_538.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "褐尾赤冠朱金古玉掌櫃" },
  { id: "npc_539", src: "assets/npc_539.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "墨髮白蓮冠雪藍道儒卿" },
  { id: "npc_540", src: "assets/npc_540.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "暖栗金冠明黃八卦方士" },
  { id: "npc_541", src: "assets/npc_541.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀瀑紫簪淡紫廣袖雅醫" },
  { id: "npc_542", src: "assets/npc_542.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "玄青鐵冠幽眸雷紋劍士" },
  { id: "npc_543", src: "assets/npc_543.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑尾青帶松綠山林少俠" },
  { id: "npc_544", src: "assets/npc_544.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨髮玉冠雪藍流雲劍卿" },
  { id: "npc_545", src: "assets/npc_545.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "褐尾赤帶赭紅金焰少俠" },
  { id: "npc_546", src: "assets/npc_546.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "靛紫銀冠紫眸雲龍王孫" },
  { id: "npc_547", src: "assets/npc_547.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "深栗玉簪湖青蘭雲公子" },
  { id: "npc_548", src: "assets/npc_548.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "紫墨銀冠月白絳紋武俠" },
  { id: "npc_549", src: "assets/npc_549.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "烏尾左眼罩玄藍銀雲俠" },
  { id: "npc_550", src: "assets/npc_550.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨尾金冠緋紅祥雲少主" },
  { id: "npc_551", src: "assets/npc_551.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀瀑金簪金眸蜜金雅士" },
  { id: "npc_552", src: "assets/npc_552.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺栗木簪天青明黃巧匠" },
  { id: "npc_553", src: "assets/npc_553.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "墨髮金藍冠額紋雪袍卿" },
  { id: "npc_554", src: "assets/npc_554.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨髮銀辮翠綠銀蝶醫師" },
  { id: "npc_555", src: "assets/npc_555.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀尾面罩藏青松綠軍師" },
  { id: "npc_556", src: "assets/npc_556.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "燦金高尾赤橙漩紋少帥" },
  { id: "npc_557", src: "assets/npc_557.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "墨尾銀簪松墨銀鹿謀士" },
  { id: "npc_558", src: "assets/npc_558.jpg", hairstyle: "半披髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "長直抹額月白八卦嫡秀" },
  { id: "npc_559", src: "assets/npc_559.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "齊瀏海尾翠綠綁腕武俠" },
  { id: "npc_560", src: "assets/npc_560.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "烏藍高尾素雪紫繩劍子" },
  { id: "npc_561", src: "assets/npc_561.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗尾朱頰玄灰銀紅游俠" },
  { id: "npc_562", src: "assets/npc_562.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "赤褐蝶簪朱白金蝶豪俠" },
  { id: "npc_563", src: "assets/npc_563.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨髮短鬚松綠火帶宿將" },
  { id: "npc_564", src: "assets/npc_564.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨髮玉簪水墨雲竹畫師" },
  { id: "npc_565", src: "assets/npc_565.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "絳紅金冠碧眸流沙少主" },
  { id: "npc_566", src: "assets/npc_566.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "低尾淚溝玄墨赤雲劍卿" },
  { id: "npc_567", src: "assets/npc_567.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "淺金玉簪碧綠柳袍才俊" },
  { id: "npc_568", src: "assets/npc_568.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺金玉簪赭金黛青侍郎" },
  { id: "npc_569", src: "assets/npc_569.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "栗褐菊簪茶褐金菊宗主" },
  { id: "npc_570", src: "assets/npc_570.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "墨綠玉尾素雪明月狀元" },
  { id: "npc_571", src: "assets/npc_571.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "墨尾刀疤靛紫雙魚少俠" },
  { id: "npc_572", src: "assets/npc_572.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白玉花冠素雪佩扇公子" },
  { id: "npc_573", src: "assets/npc_573.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑尾赤帶玄紅南疆劍俠" },
  { id: "npc_574", src: "assets/npc_574.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "栗髮青簪青綠鵝黃書生" },
  { id: "npc_575", src: "assets/npc_575.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨髮銀辮暖朱靈鳥少主" },
  { id: "npc_576", src: "assets/npc_576.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "褐髮木簪布衣酒葫浪客" },
  { id: "npc_577", src: "assets/npc_577.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀月巫冠幽藍星雲巫咸" },
  { id: "npc_578", src: "assets/npc_578.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "白玉金冠素白淡紫琴客" },
  { id: "npc_579", src: "assets/npc_579.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "青銀道冠天墉素雪劍兄" },
  { id: "npc_580", src: "assets/npc_580.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗尾側辮明黃偃甲少爺" },
  { id: "npc_581", src: "assets/npc_581.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白玉藍冠太華素雪王孫" },
  { id: "npc_582", src: "assets/npc_582.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "紫金月冠冷紫眸大祭司" },
  { id: "npc_583", src: "assets/npc_583.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑尾金眸玄金赤羽劍主" },
  { id: "npc_584", src: "assets/npc_584.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀髮赤冠金眸素雪英王" },
  { id: "npc_585", src: "assets/npc_585.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "墨瀑古冠幽碧眸大巫司" },
  { id: "npc_586", src: "assets/npc_586.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "湛藍玉簪素雪藍袍書劍" },
  { id: "npc_587", src: "assets/npc_587.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "黑尾赤帶炭褐革肩刀客" },
  { id: "npc_588", src: "assets/npc_588.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "黑瀑金玉冠青瓷錦公子" },
  { id: "npc_589", src: "assets/npc_589.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "熾紅高尾金眸朱白遊俠" },
  { id: "npc_590", src: "assets/npc_590.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍黑銀簪霧藍藏青謀士" },
  { id: "npc_591", src: "assets/npc_591.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "木簪睡眸執扇青白道士" },
  { id: "npc_592", src: "assets/npc_592.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗尾藍帶寶藍革肩巧匠" },
  { id: "npc_593", src: "assets/npc_593.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深栗玉簪暮紫織錦東主" },
  { id: "npc_594", src: "assets/npc_594.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "黑尾黃巾赭金革肩壯兄" },
  { id: "npc_595", src: "assets/npc_595.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "黑髮銀冠冷灰眸玄靛射" },
  { id: "npc_596", src: "assets/npc_596.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "紫墨銀冠紫眸皇紫琴王" },
  { id: "npc_597", src: "assets/npc_597.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "燦金高尾朱白金葫紅俠" },
  { id: "npc_598", src: "assets/npc_598.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "霜銀高尾玄鐵暗絳宿衛" },
  { id: "npc_599", src: "assets/npc_599.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑尾銅冠靛青革肩少將" },
  { id: "npc_600", src: "assets/npc_600.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑瀑銀簪靛紫雲袍劍客" },
  { id: "npc_601", src: "assets/npc_601.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "雪白玉簪青竹雪袍雅士" },
  { id: "npc_602", src: "assets/npc_602.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅高尾金冠朱甲名將" },
  { id: "npc_603", src: "assets/npc_603.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "燦金藍寶冠玄緋狂王儲" },
  { id: "npc_604", src: "assets/npc_604.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑尾灰眸玄墨革腕暗客" },
  { id: "npc_605", src: "assets/npc_605.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "淺金高尾黑白焰袍武聖" },
  { id: "npc_606", src: "assets/npc_606.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖栗高尾素藍朱羽劍士" },
  { id: "npc_607", src: "assets/npc_607.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍紫銀簪墨瞳玄銀獵人" },
  { id: "npc_608", src: "assets/npc_608.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "燦金藍帶晴藍素袍少帥" },
  { id: "npc_609", src: "assets/npc_609.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "棕金狂尾布帶銅甲首領" },
  { id: "npc_610", src: "assets/npc_610.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "橘紅高尾玄朱焰袍少客" },
  { id: "npc_611", src: "assets/npc_611.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "黑瀑銅簪深青玉牌法相" },
  { id: "npc_612", src: "assets/npc_612.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "玉樹臨風、長身玉立", beauty: "霜藍高尾素靛銀紋御史" },
  { id: "npc_613", src: "assets/npc_613.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "酒紅金冠碧眸鳳錦智相" },
  { id: "npc_614", src: "assets/npc_614.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "雪白赤帶緋眸朱墨武相" },
  { id: "npc_615", src: "assets/npc_615.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "墨瀑日冠金眸紺金領主" },
  { id: "npc_616", src: "assets/npc_616.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "煙紫月簪紫紅眸玄銀客" },
  { id: "npc_617", src: "assets/npc_617.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "燦金王冠藍眸素金世卿" },
  { id: "npc_618", src: "assets/npc_618.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "漆黑銀簪紫眸玄靛幽士" },
  { id: "npc_619", src: "assets/npc_619.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖栗高尾晴藍眸青白俠" },
  { id: "npc_620", src: "assets/npc_620.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "銀青珠簪海眸雪蓮雅客" },
  { id: "npc_621", src: "assets/npc_621.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "火紅高尾冰藍眸緋金將" },
  { id: "npc_622", src: "assets/npc_622.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "蜜金葉簪紫眸春翠清少" },
  { id: "npc_623", src: "assets/npc_623.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銀白高尾紅眸鋼灰巧匠" },
  { id: "npc_624", src: "assets/npc_624.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "金捲珠冠藍眸玫金牡丹" },
  { id: "npc_625", src: "assets/npc_625.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "藍綠銅簪灰眸松青大儒" },
  { id: "npc_626", src: "assets/npc_626.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "褐膚金尾碧眸耀日貴使" },
  { id: "npc_627", src: "assets/npc_627.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風度翩翩、從容不迫", beauty: "淡金紫冠冰眸暮紫公子" },
  { id: "npc_628", src: "assets/npc_628.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "橘紅高尾冰眸孔雀青俠" },
  { id: "npc_629", src: "assets/npc_629.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "黑瀑青金冠碧眸湖青王" },
  { id: "npc_630", src: "assets/npc_630.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "翠綠高尾金環緋翠巨賈" },
  { id: "npc_631", src: "assets/npc_631.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "紫瀑蘭冠藍眸翠紫畫師" },
  { id: "npc_632", src: "assets/npc_632.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "冰藍銀鏡藍眸霜灰司學" },
  { id: "npc_633", src: "assets/npc_633.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "褐膚紅髮月簪星藍占師" },
  { id: "npc_634", src: "assets/npc_634.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "紫栗銅冠青眸赭褐宿帥" },
  { id: "npc_635", src: "assets/npc_635.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白金碧異瞳玄青劍客" },
  { id: "npc_636", src: "assets/npc_636.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "赤紅青縷翠眸緋墨奇少" },
  { id: "npc_637", src: "assets/npc_637.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "黑瀑金單鏡藍帶玄紳士" },
  { id: "npc_638", src: "assets/npc_638.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "蜜金高尾金眸赭褐壯兄" },
  { id: "npc_639", src: "assets/npc_639.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "純雪銀冠藍眸紫紺騎士" },
  { id: "npc_640", src: "assets/npc_640.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淡金青冠藍眸雪白祭司" },
  { id: "npc_641", src: "assets/npc_641.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺栗木簪藍眸暖駝名士" },
  { id: "npc_642", src: "assets/npc_642.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "漆黑紅帶藍眸玄朱世子" },
  { id: "npc_643", src: "assets/npc_643.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "青黑玉簪翠眸玄青貴冑" },
  { id: "npc_644", src: "assets/npc_644.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銀瀑藍帶湛眸雪青公子" },
  { id: "npc_645", src: "assets/npc_645.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金栗金簪琥珀眸暖雅少" },
  { id: "npc_646", src: "assets/npc_646.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淡金銀簪紫眸素紫王孫" },
  { id: "npc_647", src: "assets/npc_647.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "銅褐古銅簪褐眸赭雅兄" },
  { id: "npc_648", src: "assets/npc_648.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淡金玄銀冠紅眸玄蓮卿" },
  { id: "npc_649", src: "assets/npc_649.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "緋紅高尾紅眸牡丹少俠" },
  { id: "npc_650", src: "assets/npc_650.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "青綠白玉簪青眸竹影少" },
  { id: "npc_651", src: "assets/npc_651.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "白銀玄冠藍眸玄青劍少" },
  { id: "npc_652", src: "assets/npc_652.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "栗褐玉簪紫眸淡紫病儒" },
  { id: "npc_653", src: "assets/npc_653.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "深紫銀鏡楓簪暮紫雅士" },
  { id: "npc_654", src: "assets/npc_654.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "鋼藍銀冠藍眸白袍名醫" },
  { id: "npc_655", src: "assets/npc_655.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金木簪琥珀眸青衫畫士" },
  { id: "npc_656", src: "assets/npc_656.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "玉樹臨風、長身玉立", beauty: "栗褐玄冠褐眸松青少主" },
  { id: "npc_657", src: "assets/npc_657.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "灰銀高尾藍眸鶴雲少年" },
  { id: "npc_658", src: "assets/npc_658.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "漆黑銀簪墨眸玄袍雅士" },
  { id: "npc_659", src: "assets/npc_659.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "玉樹臨風、長身玉立", beauty: "蒼青高尾青眸天青少俠" },
  { id: "npc_660", src: "assets/npc_660.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "漆黑金鏡金眸絳墨名士" },
  { id: "npc_661", src: "assets/npc_661.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深藍玉簪笑眸素灰總管" },
  { id: "npc_662", src: "assets/npc_662.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "玉樹臨風、長身玉立", beauty: "鈷藍高尾藍眸碧空少俠" },
  { id: "npc_663", src: "assets/npc_663.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "櫻粉紅帶粉眸紫藤美少" },
  { id: "npc_664", src: "assets/npc_664.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "漆黑銀鏡冰眸玄靛夫子" },
  { id: "npc_665", src: "assets/npc_665.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗褐木簪藍眸象牙名醫" },
  { id: "npc_666", src: "assets/npc_666.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金瀑翠冠翠眸雪白貴少" },
  { id: "npc_667", src: "assets/npc_667.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "純白紫花紫眸嫩青少年" },
  { id: "npc_668", src: "assets/npc_668.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "燦金青帶藍眸月白公子" },
  { id: "npc_669", src: "assets/npc_669.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "銅橘銀鏡珀眸玄灰刑官" },
  { id: "npc_670", src: "assets/npc_670.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "狂金冷灰眸玄朱俠少" },
  { id: "npc_671", src: "assets/npc_671.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "鈷藍碎瀏褐眸象牙少年" },
  { id: "npc_672", src: "assets/npc_672.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "煙灰中分褐眸松青少東" },
  { id: "npc_673", src: "assets/npc_673.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "銅赤玉簪緋眸白袍名醫" },
  { id: "npc_674", src: "assets/npc_674.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "川渟岳峙、沉穩內斂", beauty: "錫銀眼鏡褐眸青灰大儒" },
  { id: "npc_675", src: "assets/npc_675.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖栗青帶榛眸橄欖公子" },
  { id: "npc_676", src: "assets/npc_676.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "燦金日冠藍眸雪朱親王" },
  { id: "npc_677", src: "assets/npc_677.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "皇紫月冠金眸玄靛貴冑" },
  { id: "npc_678", src: "assets/npc_678.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "漆黑高尾珀眸怒濤猛將" },
  { id: "npc_679", src: "assets/npc_679.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "翠綠齊瀏藍眸春葉醫少" },
  { id: "npc_680", src: "assets/npc_680.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "玉樹臨風、長身玉立", beauty: "銅橘斜瀏碧眸素氅英才" },
  { id: "npc_681", src: "assets/npc_681.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "蜜麥穗簪褐眸豐年公子" },
  { id: "npc_682", src: "assets/npc_682.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "暖栗高尾珀眸靛金神射" },
  { id: "npc_683", src: "assets/npc_683.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深緋玄帶紅眸炭紅浪客" },
  { id: "npc_684", src: "assets/npc_684.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "漆黑狂髮紅眸火雲悍俠" },
  { id: "npc_685", src: "assets/npc_685.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "孔雀銀鏡碧眸玄灰軍師" },
  { id: "npc_686", src: "assets/npc_686.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金玉簪金眸竹雲夫子" },
  { id: "npc_687", src: "assets/npc_687.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "可可青帶翠眸桂葉少匠" },
  { id: "npc_688", src: "assets/npc_688.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "亮橘高尾綠眸雪朱少俠" },
  { id: "npc_689", src: "assets/npc_689.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "褐膚金尾褐眸古銅猛將" },
  { id: "npc_690", src: "assets/npc_690.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "皇紫長尾粉眸蘭雲絕色" },
  { id: "npc_691", src: "assets/npc_691.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "煙灰披髮灰眸玄紫琴客" },
  { id: "npc_692", src: "assets/npc_692.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "烏黑銀鏡藍眸銀鶴世子" },
  { id: "npc_693", src: "assets/npc_693.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "淡金藍帶藍眸天青少爺" },
  { id: "npc_694", src: "assets/npc_694.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "漆黑銀簪墨眸玄松劍主" },
  { id: "npc_695", src: "assets/npc_695.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "暖栗斜瀏翠眸絳金歌才" },
  { id: "npc_696", src: "assets/npc_696.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "炭灰碎瀏鋼眸玄橘孤客" },
  { id: "npc_697", src: "assets/npc_697.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑瀑齊瀏紅眸玄銀劍魔" },
  { id: "npc_698", src: "assets/npc_698.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖褐青帶褐眸素袍少年" },
  { id: "npc_699", src: "assets/npc_699.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "霜鬢胡茬褐眸灰袍旅商" },
  { id: "npc_700", src: "assets/npc_700.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "鉑金白面碧眸緋金巨擘" },
  { id: "npc_701", src: "assets/npc_701.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "黑尾額疤褐眸毛領悍將" },
  { id: "npc_702", src: "assets/npc_702.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "狂金冰藍眸緋墨狂徒" },
  { id: "npc_703", src: "assets/npc_703.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "沙褐青帶珀眸靛袍歌少" },
  { id: "npc_704", src: "assets/npc_704.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀瀑玄眼帶冰眸孤劍客" },
  { id: "npc_705", src: "assets/npc_705.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "黑長墨帶灰眸水波病少" },
  { id: "npc_706", src: "assets/npc_706.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "褐膚蜜金尾珀眸玄靛將" },
  { id: "npc_707", src: "assets/npc_707.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖栗高尾褐眸竹葉少年" },
  { id: "npc_708", src: "assets/npc_708.jpg", hairstyle: "披髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "狂金白眼帶翠眸森綠少" },
  { id: "npc_709", src: "assets/npc_709.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深褐銀鏡褐眸煙褐丹師" },
  { id: "npc_710", src: "assets/npc_710.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "晴藍長髮翠眸素金少東" },
  { id: "npc_711", src: "assets/npc_711.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "墨靛緋尾紅眸鶴牡丹俠" },
  { id: "npc_712", src: "assets/npc_712.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "橘金黑帶翠眸方勝鬼才" },
  { id: "npc_713", src: "assets/npc_713.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "褐膚編辮抹額金眸部首" },
  { id: "npc_714", src: "assets/npc_714.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "純雪冰帶粉眸雨雲歌客" },
  { id: "npc_715", src: "assets/npc_715.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "川渟岳峙、沉穩內斂", beauty: "深靛銀帶珀眸玄雲雅士" },
  { id: "npc_716", src: "assets/npc_716.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "金髮青帶珀眸天青軍師" },
  { id: "npc_717", src: "assets/npc_717.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "鐵灰尾短茬玄銅老將" },
  { id: "npc_718", src: "assets/npc_718.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "純雪藍簪碧眸靛蓮策士" },
  { id: "npc_719", src: "assets/npc_719.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "煙銀緋帶紅眸焰雲梟雄" },
  { id: "npc_720", src: "assets/npc_720.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "月銀紫帶晶眸幽蘭王孫" },
  { id: "npc_721", src: "assets/npc_721.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "耀金赤冠珀眸鳳牡丹王" },
  { id: "npc_722", src: "assets/npc_722.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "純雪霜帶紫眸仙鶴雅士" },
  { id: "npc_723", src: "assets/npc_723.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "鋼灰銀冠冰眸龍雲權相" },
  { id: "npc_724", src: "assets/npc_724.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏髮春帶栗眸竹雲醫侍" },
  { id: "npc_725", src: "assets/npc_725.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "暗紫長髮紫眸玄墨影衛" },
  { id: "npc_726", src: "assets/npc_726.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "香檳玉簪粉眸仙鶴高師" },
  { id: "npc_727", src: "assets/npc_727.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀灰武髻灰眸玄劍少將" },
  { id: "npc_728", src: "assets/npc_728.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "金髮藍寶冠碧眸玄金少" },
  { id: "npc_729", src: "assets/npc_729.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "煙灰高尾鋼眸炭絳俠將" },
  { id: "npc_730", src: "assets/npc_730.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "後梳金髮銅冠珀眸假將" },
  { id: "npc_731", src: "assets/npc_731.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "純銀冰帶粉眸執卷司書" },
  { id: "npc_732", src: "assets/npc_732.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "後梳煙灰冠褐眸酒金主" },
  { id: "npc_733", src: "assets/npc_733.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "暖金素帶金眸天青小主" },
  { id: "npc_734", src: "assets/npc_734.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "波浪金捲薔薇粉眸王孫" },
  { id: "npc_735", src: "assets/npc_735.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "純白高尾藍眸玉葫御醫" },
  { id: "npc_736", src: "assets/npc_736.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "栗髮黑抹額紅眸玄銀盜" },
  { id: "npc_737", src: "assets/npc_737.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "褐膚金辮松冠金眸王儲" },
  { id: "npc_738", src: "assets/npc_738.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "暖栗藍尾藍眸銅浪義俠" },
  { id: "npc_739", src: "assets/npc_739.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "煙灰花簪灰眸梅紫清倌" },
  { id: "npc_740", src: "assets/npc_740.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "暖栗翠尾橘眸素翠蹴郎" },
  { id: "npc_741", src: "assets/npc_741.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "橘銅紺帶珀眸抱籍書生" },
  { id: "npc_742", src: "assets/npc_742.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金尾玄帶金眸古錢幫少" },
  { id: "npc_743", src: "assets/npc_743.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "柔綠黑鏡翠眸墨金軍師" },
  { id: "npc_744", src: "assets/npc_744.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "後梳紅尾粉眸酒金霸主" },
  { id: "npc_745", src: "assets/npc_745.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "暗紫低束紫眸彼岸死士" },
  { id: "npc_746", src: "assets/npc_746.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銀藍翹尾灰眸鋼浪少將" },
  { id: "npc_747", src: "assets/npc_747.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "墨髮銀冠藍眸銀竹名臣" },
  { id: "npc_748", src: "assets/npc_748.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "煙粉銀鏡紅眸炭雲幕僚" },
  { id: "npc_749", src: "assets/npc_749.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "酒紅金簪灰眸煙絳豪商" },
  { id: "npc_750", src: "assets/npc_750.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "後梳墨冠碧眸玄金總督" },
  { id: "npc_751", src: "assets/npc_751.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "暖栗高尾紅眸玄銅侍衛" },
  { id: "npc_752", src: "assets/npc_752.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "煙紫紅帶黃綠眸村雨少" },
  { id: "npc_753", src: "assets/npc_753.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "濃紺銀簪銀藍眸牡丹衛" },
  { id: "npc_754", src: "assets/npc_754.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨青尾紫眸頰牡丹都統" },
  { id: "npc_755", src: "assets/npc_755.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "淺茶高尾珀眸赭靛大兄" },
  { id: "npc_756", src: "assets/npc_756.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "灰茶赤帶金茶眸白緋劍" },
  { id: "npc_757", src: "assets/npc_757.jpg", hairstyle: "束髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "洋紅銀鏡藍眸駝灰醫少" },
  { id: "npc_758", src: "assets/npc_758.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "藍黑抹額灰綠眸深青匠" },
  { id: "npc_759", src: "assets/npc_759.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "金尾天藍帶藍眸雲白少" },
  { id: "npc_760", src: "assets/npc_760.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "白金紫玉冠淡紫眸白鶴" },
  { id: "npc_761", src: "assets/npc_761.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "深金紅帶琥珀狐眸朱金" },
  { id: "npc_762", src: "assets/npc_762.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "水藍齊瀏雪藍袍抱書少" },
  { id: "npc_763", src: "assets/npc_763.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "暗紅高尾二股眉金虎將" },
  { id: "npc_764", src: "assets/npc_764.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "耀金藍帶金眸珠墜公子" },
  { id: "npc_765", src: "assets/npc_765.jpg", hairstyle: "束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "松翠黑鏡玉冠翡翠名儒" },
  { id: "npc_766", src: "assets/npc_766.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "褐膚紺藍尾玄銀豹武者" },
  { id: "npc_767", src: "assets/npc_767.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "淡紫低束慵眸藤銀巨冑" },
  { id: "npc_768", src: "assets/npc_768.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "黑瀑遮眸淚痣素銀折扇" },
  { id: "npc_769", src: "assets/npc_769.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗褐高尾童顏棕眸虎衛" },
  { id: "npc_770", src: "assets/npc_770.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "漆黑藍寶冠碧眸披帛王" },
  { id: "npc_771", src: "assets/npc_771.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "白金墨帶綠金眸深梅公" },
  { id: "npc_772", src: "assets/npc_772.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亮金藍帶晴眸象牙書卷" },
  { id: "npc_773", src: "assets/npc_773.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "茶刺橙帶珀眸雪墨大空" },
  { id: "npc_774", src: "assets/npc_774.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銀灰緋尾翠眸玄紅嵐俠" },
  { id: "npc_775", src: "assets/npc_775.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑刺藍尾棕眸蒼燕劍客" },
  { id: "npc_776", src: "assets/npc_776.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "捲黑翠尾碧眸雷雲貴少" },
  { id: "npc_777", src: "assets/npc_777.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "銀白高尾灰眸晴金拳聖" },
  { id: "npc_778", src: "assets/npc_778.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑直紫帶灰眸玄墨孤雲" },
  { id: "npc_779", src: "assets/npc_779.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "深靛鳳束紅藍異瞳幻師" },
  { id: "npc_780", src: "assets/npc_780.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑刺紅尾紅眸銀龍大將" },
  { id: "npc_781", src: "assets/npc_781.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "燦金藍帶蒼眸雪絨術士" },
  { id: "npc_782", src: "assets/npc_782.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "月銀圓鏡褐眸新月書生" },
  { id: "npc_783", src: "assets/npc_783.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "栗褐高尾珀眸翠金道少" },
  { id: "npc_784", src: "assets/npc_784.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "川渟岳峙、沉穩內斂", beauty: "焦褐緋帶褐眸桃枝長兄" },
  { id: "npc_785", src: "assets/npc_785.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "深紺方鏡星月折扇術士" },
  { id: "npc_786", src: "assets/npc_786.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑刺紫帶紫眸雪墨天龍" },
  { id: "npc_787", src: "assets/npc_787.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "濃栗朱尾珀眸玄紅星僧" },
  { id: "npc_788", src: "assets/npc_788.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深褐銀鏡灰眸蒼風文士" },
  { id: "npc_789", src: "assets/npc_789.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "黑直雪帶翠眸皇門當主" },
  { id: "npc_790", src: "assets/npc_790.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "暖栗低束紅眸玄緋地龍" },
  { id: "npc_791", src: "assets/npc_791.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "蜜金碧帶珀眸碧浪水術" },
  { id: "npc_792", src: "assets/npc_792.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "劍眉星眸、虎背熊腰", beauty: "黑尾灰眸林綠山岳巨漢" },
  { id: "npc_793", src: "assets/npc_793.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "斯文敗類、衣冠禽獸", beauty: "黑髮櫻簪眼鏡玄墨夜櫻" },
  { id: "npc_794", src: "assets/npc_794.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淡金紫帶金眸夢見仙客" },
  { id: "npc_795", src: "assets/npc_795.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銅棕藍尾珀眸蒼濤水俠" },
  { id: "npc_796", src: "assets/npc_796.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "淺紫銀髮玉抹額藍眸導師" },
  { id: "npc_797", src: "assets/npc_797.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "翠綠碎瀏頰痕珀眸遊俠" },
  { id: "npc_798", src: "assets/npc_798.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑髮冰藍大氅蔚眸魔劍士" },
  { id: "npc_799", src: "assets/npc_799.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑髮紫冠紫眸玄紫大神官" },
  { id: "npc_800", src: "assets/npc_800.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗髮青帶翠眸執扇公子" },
  { id: "npc_801", src: "assets/npc_801.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "淺金高尾藍眸鋼藍統領" },
  { id: "npc_802", src: "assets/npc_802.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀白緋帶金眸月白總帥" },
  { id: "npc_803", src: "assets/npc_803.jpg", hairstyle: "束髮", group: "邪魅、陰柔與複雜氣質", temperament: "城府深沉、笑裡藏刀", beauty: "金茶玉冠碧眸絳金帝王" },
  { id: "npc_804", src: "assets/npc_804.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑碎瀏藍帶鈷眸雷獸將" },
  { id: "npc_805", src: "assets/npc_805.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "杏金玉簪晴眸抱卷醫少" },
  { id: "npc_806", src: "assets/npc_806.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "雪白冰帶天藍眸仙鶴公" },
  { id: "npc_807", src: "assets/npc_807.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "湛藍雪裘朱紋金眸靜客" },
  { id: "npc_808", src: "assets/npc_808.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "濃翠高尾紫眸深梅執扇" },
  { id: "npc_809", src: "assets/npc_809.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "白金紫帶紫藍眸玄紫統領" },
  { id: "npc_810", src: "assets/npc_810.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "風度翩翩、從容不迫", beauty: "黑髮緋帶藍眸玄金王世子" },
  { id: "npc_811", src: "assets/npc_811.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "黑高尾緋帶藍眸星樂公子" },
  { id: "npc_812", src: "assets/npc_812.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深栗露額紫帶紫眸執卷才" },
  { id: "npc_813", src: "assets/npc_813.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白低尾翠帶翠眸雪袍公" },
  { id: "npc_814", src: "assets/npc_814.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "純白金帶琥珀眸聖地祭司" },
  { id: "npc_815", src: "assets/npc_815.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金捲瀏松綠帶翠眸儒兄" },
  { id: "npc_816", src: "assets/npc_816.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕高尾青帶珀眸疾風俠" },
  { id: "npc_817", src: "assets/npc_817.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "芝蘭玉樹、面如冠玉", beauty: "亮金玉簪藍帶褐眸天青公" },
  { id: "npc_818", src: "assets/npc_818.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深褐低尾圓鏡褐眸抱書生" },
  { id: "npc_819", src: "assets/npc_819.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗棕緋帶棕眸藍金俠少" },
  { id: "npc_820", src: "assets/npc_820.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "橘紅玉簪紫眸雪紫王使" },
  { id: "npc_821", src: "assets/npc_821.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍綠高尾藍眸玄青劍客" },
  { id: "npc_822", src: "assets/npc_822.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "金瀏黑瀑翠眸黑白玉棋士" },
  { id: "npc_823", src: "assets/npc_823.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "仙風道骨、超凡脫俗", beauty: "紫墨瀑髮紫眸素雪執扇聖" },
  { id: "npc_824", src: "assets/npc_824.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "松綠齊瀏翠眸銀竹棋公子" },
  { id: "npc_825", src: "assets/npc_825.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "赤紅高尾珀眸玄緋執扇客" },
  { id: "npc_826", src: "assets/npc_826.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "紅褐玄帶冷眸玄銅俠少" },
  { id: "npc_827", src: "assets/npc_827.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗棕長尾綠金帶珀眸熱友" },
  { id: "npc_828", src: "assets/npc_828.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏髮青簪墨灰眸天青執卷" },
  { id: "npc_829", src: "assets/npc_829.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑高尾眼疤笑顏赤金豪俠" },
  { id: "npc_830", src: "assets/npc_830.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "苔綠高尾目疤金墜三劍豪" },
  { id: "npc_831", src: "assets/npc_831.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金長髮捲眉玄藍執扇紳士" },
  { id: "npc_832", src: "assets/npc_832.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑綠尖刺高尾金眸翠橘俠" },
  { id: "npc_833", src: "assets/npc_833.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白刺髮藍帶湛眸暗衛少" },
  { id: "npc_834", src: "assets/npc_834.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金藍帶紅墜灰眸朱藍公" },
  { id: "npc_835", src: "assets/npc_835.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑刺高尾藍圓鏡玉葫醫兄" },
  { id: "npc_836", src: "assets/npc_836.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "豔紅長髮星淚紋金眸魔客" },
  { id: "npc_837", src: "assets/npc_837.jpg", hairstyle: "束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "深褐高髻碧眸墨綠自由俠" },
  { id: "npc_838", src: "assets/npc_838.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亮金綠帶海藍眸金翼軍師" },
  { id: "npc_839", src: "assets/npc_839.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "灰褐高尾金翼駝綠銳將" },
  { id: "npc_840", src: "assets/npc_840.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "金髮濃眉冰眸墨綠大統帥" },
  { id: "npc_841", src: "assets/npc_841.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑直分瀏鋼灰眸墨氅兵長" },
  { id: "npc_842", src: "assets/npc_842.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金辮呆毛金眸緋氅鍊金少" },
  { id: "npc_843", src: "assets/npc_843.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金銀帶金眸月白溫雅公" },
  { id: "npc_844", src: "assets/npc_844.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑長碎瀏墨眸藏青執扇貴" },
  { id: "npc_845", src: "assets/npc_845.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "靛紫長髮灰銀眸暮靛執卷少" },
  { id: "npc_846", src: "assets/npc_846.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "銀髮藍帶紅眸執扇萬事客" },
  { id: "npc_847", src: "assets/npc_847.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "黑長藍帶玄鏡天青執卷少" },
  { id: "npc_848", src: "assets/npc_848.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "深褐高尾短鬚玄金按劍將" },
  { id: "npc_849", src: "assets/npc_849.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑長V瀏藍灰眸玄金副長" },
  { id: "npc_850", src: "assets/npc_850.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "茶棕紅帶赤眸玄緋腹黑劍" },
  { id: "npc_851", src: "assets/npc_851.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "深栗低束玄回紋執卷密探" },
  { id: "npc_852", src: "assets/npc_852.jpg", hairstyle: "披髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "黑瀑直髮棕眸天青執扇貴" },
  { id: "npc_853", src: "assets/npc_853.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "暗紫紗目碧眸金蝶煙管雄" },
  { id: "npc_854", src: "assets/npc_854.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨青碎髮墨鏡負三弦琴客" },
  { id: "npc_855", src: "assets/npc_855.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "朱紅長辮呆毛藍眸紫傘將" },
  { id: "npc_856", src: "assets/npc_856.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "緋髮白帶十字疤紫眸劍聖" },
  { id: "npc_857", src: "assets/npc_857.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑刺高尾靛藍白雲按劍少" },
  { id: "npc_858", src: "assets/npc_858.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "棕刺白抹額白袍酒葫豪客" },
  { id: "npc_859", src: "assets/npc_859.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑長冰藍眸玄銀雙短劍首" },
  { id: "npc_860", src: "assets/npc_860.jpg", hairstyle: "披髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑狂長髮白大氅持盞宗師" },
  { id: "npc_861", src: "assets/npc_861.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "黑狂高尾白繃赤眸紫焰雄" },
  { id: "npc_862", src: "assets/npc_862.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "深藍半束澄藍眸天青笑劍" },
  { id: "npc_863", src: "assets/npc_863.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "黑長遮右目白靛朱紋義將" },
  { id: "npc_864", src: "assets/npc_864.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "赤褐長髮酒紅眸雪緋執扇貴" },
  { id: "npc_865", src: "assets/npc_865.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀白刺髮淡紫眸玄銀按劍客" },
  { id: "npc_866", src: "assets/npc_866.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亞麻金長髮翠眸月白執卷公" },
  { id: "npc_867", src: "assets/npc_867.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "亮金冰帶湛眸雪藍執扇貴" },
  { id: "npc_868", src: "assets/npc_868.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "橘棕碎髮琥珀眸象白執扇公" },
  { id: "npc_869", src: "assets/npc_869.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "紅棕直瀏淡藍眸煙紫美少年" },
  { id: "npc_870", src: "assets/npc_870.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "雪白紅帶暖金眸朱傘銀王" },
  { id: "npc_871", src: "assets/npc_871.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑長高尾湛藍眸玄銀忠劍" },
  { id: "npc_872", src: "assets/npc_872.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "暖金茶鏡玄緋執扇酒樓主" },
  { id: "npc_873", src: "assets/npc_873.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺棕紅帶暖眸杏白執笛公" },
  { id: "npc_874", src: "assets/npc_874.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑藍碎髮玄框鏡深藍鬼才" },
  { id: "npc_875", src: "assets/npc_875.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "橘銅遮右目銀眸月白執扇公" },
  { id: "npc_876", src: "assets/npc_876.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑碎低尾琥珀眸寶藍劍客" },
  { id: "npc_877", src: "assets/npc_877.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "深紫長髮銀鏡玫眸執卷貴" },
  { id: "npc_878", src: "assets/npc_878.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑後掠低尾灰眸玄灰勇將" },
  { id: "npc_879", src: "assets/npc_879.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕白帶暖眸青灰執圖公" },
  { id: "npc_880", src: "assets/npc_880.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "淺金玄帶翠眸黑金王牌將" },
  { id: "npc_881", src: "assets/npc_881.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕紫眸白藍金雲仁厚公" },
  { id: "npc_882", src: "assets/npc_882.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "靛藍長髮翠眸暗緋執劍將" },
  { id: "npc_883", src: "assets/npc_883.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨藍高尾緋眸玄紅少年將" },
  { id: "npc_884", src: "assets/npc_884.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "暖金後掠琥珀眸白藍豪將" },
  { id: "npc_885", src: "assets/npc_885.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕玄框鏡暖眸執卷文官" },
  { id: "npc_886", src: "assets/npc_886.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "青碧碎髮金眸玄赤桀驁少" },
  { id: "npc_887", src: "assets/npc_887.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "銀青分髮翠眸深青沉穩將" },
  { id: "npc_888", src: "assets/npc_888.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "金髮銀紫半面具深紫權謀" },
  { id: "npc_889", src: "assets/npc_889.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "白金直髮淡紫眸月白清公" },
  { id: "npc_890", src: "assets/npc_890.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "落日橘碎髮碧眸橘玄豪將" },
  { id: "npc_891", src: "assets/npc_891.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深栗波浪青眸酒紅執扇輔" },
  { id: "npc_892", src: "assets/npc_892.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀藍高尾冰碧眸白藍將帥" },
  { id: "npc_893", src: "assets/npc_893.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "麥金低尾碧眸玄綠瀟灑將" },
  { id: "npc_894", src: "assets/npc_894.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨綠長髮翠眸月白執譜公" },
  { id: "npc_895", src: "assets/npc_895.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深栗茶鏡藏青執冊總管公" },
  { id: "npc_896", src: "assets/npc_896.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金褐碎髮琥珀眸玄白武少" },
  { id: "npc_897", src: "assets/npc_897.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀藍長髮水眸月白執笛公" },
  { id: "npc_898", src: "assets/npc_898.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亮金紫眸雪白霧藍執花殿" },
  { id: "npc_899", src: "assets/npc_899.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑長銀鏡玄白抱冊軍師公" },
  { id: "npc_900", src: "assets/npc_900.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "橘褐右斜瀏海金眸朱金兄" },
  { id: "npc_901", src: "assets/npc_901.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "橘褐左斜瀏海金眸青碧弟" },
  { id: "npc_902", src: "assets/npc_902.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金甜顏茶眸桃白玉兔少" },
  { id: "npc_903", src: "assets/npc_903.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "漆黑碎尾墨眸玄白按劍將" },
  { id: "npc_904", src: "assets/npc_904.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "栗紅高尾翠眸墨白按劍射" },
  { id: "npc_905", src: "assets/npc_905.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑長紅帶墨眸玄緋按劍衛" },
  { id: "npc_906", src: "assets/npc_906.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "薄荷綠髮紫眸雪金執扇貴" },
  { id: "npc_907", src: "assets/npc_907.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "酒紅高尾紫眸白紫豪爽將" },
  { id: "npc_908", src: "assets/npc_908.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "茶棕藍帶暖眸月白執卷生" },
  { id: "npc_909", src: "assets/npc_909.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深栗低尾蔚藍眸墨藍按劍少" },
  { id: "npc_910", src: "assets/npc_910.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "栗棕長辮紫藍眸玄緋笑遊俠" },
  { id: "npc_911", src: "assets/npc_911.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "淺栗遮左目綠眸青白執笛客" },
  { id: "npc_912", src: "assets/npc_912.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺金水眸米白蔚藍執卷少主" },
  { id: "npc_913", src: "assets/npc_913.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "漆黑高尾墨眸紅綠按劍武者" },
  { id: "npc_914", src: "assets/npc_914.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "白金長髮冰眸雪藍緋金王儲" },
  { id: "npc_915", src: "assets/npc_915.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "白金銀面具緋白回紋統帥公" },
  { id: "npc_916", src: "assets/npc_916.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "褐棕垂縷藍眸雪藍執薔薇帥" },
  { id: "npc_917", src: "assets/npc_917.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨綠高尾翠眸白藍金月俠" },
  { id: "npc_918", src: "assets/npc_918.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "亮金高尾碧眸朱白傭兵劍" },
  { id: "npc_919", src: "assets/npc_919.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "風流倜儻、玩世不恭", beauty: "淺金綠帶碧眸月白執扇客" },
  { id: "npc_920", src: "assets/npc_920.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "藍黑長髮冷藍眸酒紅執扇兄" },
  { id: "npc_921", src: "assets/npc_921.jpg", hairstyle: "馬尾束髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "煙紫高尾茶眸深青佩劍弟" },
  { id: "npc_922", src: "assets/npc_922.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白金圓瀏海藍眸雪衣執卷主" },
  { id: "npc_923", src: "assets/npc_923.jpg", hairstyle: "半束垂髮", group: "邪魅、陰柔與複雜氣質", temperament: "陰柔俊美、妖冶邪魅", beauty: "漆黑紫眸玄緋紫金執扇皇" },
  { id: "npc_924", src: "assets/npc_924.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕白帶翠眸雪緋白騎士" },
  { id: "npc_925", src: "assets/npc_925.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "白金紫眸雪紫金扇宰輔王" },
  { id: "npc_926", src: "assets/npc_926.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖金捲髮藍眸青緋執畫王" },
  { id: "npc_927", src: "assets/npc_927.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "亮金高尾水眸白藍騎士公" },
  { id: "npc_928", src: "assets/npc_928.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "不怒自威、殺伐果斷", beauty: "黑長玉帶褐眸雪墨神虎將" },
  { id: "npc_929", src: "assets/npc_929.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "暖棕玫紫眸月白撫玉少年" },
  { id: "npc_930", src: "assets/npc_930.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨褐素帶藍眸靛白執譜少" },
  { id: "npc_931", src: "assets/npc_931.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀灰緋眸月白玄靛執笛仙" },
  { id: "npc_932", src: "assets/npc_932.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "黑長藍帶灰眸雪藍按劍將" },
  { id: "npc_933", src: "assets/npc_933.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "灰褐左痕灰眸玄紫執扇師" },
  { id: "npc_934", src: "assets/npc_934.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深褐松帶茶眸米白捧卷少" },
  { id: "npc_935", src: "assets/npc_935.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺茶青帶暖眸月白執扇公" },
  { id: "npc_936", src: "assets/npc_936.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕高尾茶眸雪陶紅將領" },
  { id: "npc_937", src: "assets/npc_937.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亞麻齊瀏海褐眸月白捧卷" },
  { id: "npc_938", src: "assets/npc_938.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕藍帶暖眸雪藍執卷少" },
  { id: "npc_939", src: "assets/npc_939.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烏黑高尾亮眸雪紅武少主" },
  { id: "npc_940", src: "assets/npc_940.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑長藍眸藏藍雪衣執冊官" },
  { id: "npc_941", src: "assets/npc_941.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "薄荷綠髮碧眸玄緋黑騎士" },
  { id: "npc_942", src: "assets/npc_942.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金菱印緋眸雪紫小皇子" },
  { id: "npc_943", src: "assets/npc_943.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕高尾橙藍執劍少將" },
  { id: "npc_944", src: "assets/npc_944.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金藍眸冰青執笛公子" },
  { id: "npc_945", src: "assets/npc_945.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "紅棕圓瀏海緋青捧卷士" },
  { id: "npc_946", src: "assets/npc_946.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "靛黑圓鏡灰袍執卷醫士" },
  { id: "npc_947", src: "assets/npc_947.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "暖金羽簪天藍眸雪青扇" },
  { id: "npc_948", src: "assets/npc_948.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕上揚刺髮藍緋少俠" },
  { id: "npc_949", src: "assets/npc_949.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏黑齊瀏海赭藍竹紋劍" },
  { id: "npc_950", src: "assets/npc_950.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "靛藍長髮碧眸深綠執扇" },
  { id: "npc_951", src: "assets/npc_951.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺栗碎髮紅褐眸朱袍卷" },
  { id: "npc_952", src: "assets/npc_952.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "墨藍中分灰眸青白執扇" },
  { id: "npc_953", src: "assets/npc_953.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "燦金抹額藍眸雪藍劍客" },
  { id: "npc_954", src: "assets/npc_954.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淺藍紫刺髮鋼眸玄青劍" },
  { id: "npc_955", src: "assets/npc_955.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "深紫笑眯眼紫雪執杖司" },
  { id: "npc_956", src: "assets/npc_956.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "紫墨銀月簪紫眸牡丹袍" },
  { id: "npc_957", src: "assets/npc_957.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "烏黑束冠蒼青朝袍官員" },
  { id: "npc_958", src: "assets/npc_958.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "亞麻低尾冰眸墨青將領" },
  { id: "npc_959", src: "assets/npc_959.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烏黑高尾琥眸軍青副將" },
  { id: "npc_960", src: "assets/npc_960.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕左瀏海茶眸黛藍少" },
  { id: "npc_961", src: "assets/npc_961.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "酒紫捲髮絳袍執扇少主" },
  { id: "npc_962", src: "assets/npc_962.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "栗棕金鏡綠眸墨綠鶴袍" },
  { id: "npc_963", src: "assets/npc_963.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "淺銀紫髮紫眸玄緋執扇" },
  { id: "npc_964", src: "assets/npc_964.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "櫻粉長髮粉紫眸玄銀將" },
  { id: "npc_965", src: "assets/npc_965.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑灰挑染高尾灰眸軍青" },
  { id: "npc_966", src: "assets/npc_966.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀灰金眸玄緋玫瑰執面" },
  { id: "npc_967", src: "assets/npc_967.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "上白下黑藍眸海浪執卷" },
  { id: "npc_968", src: "assets/npc_968.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "翠綠金針碧眸玄綠裁縫" },
  { id: "npc_969", src: "assets/npc_969.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亞麻捲髮藍眸墨緋帝王" },
  { id: "npc_970", src: "assets/npc_970.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "青藍挑染碧眸玄銀執扇" },
  { id: "npc_971", src: "assets/npc_971.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀白金眸墨藍新月劍士" },
  { id: "npc_972", src: "assets/npc_972.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "茶棕藍紅帶雪青星雲劍" },
  { id: "npc_973", src: "assets/npc_973.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金綠眸雪青碧邊執扇" },
  { id: "npc_974", src: "assets/npc_974.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深紫黑白帶紫眸雙龍劍" },
  { id: "npc_975", src: "assets/npc_975.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "銀霜髮冠冰眸雪花軍師" },
  { id: "npc_976", src: "assets/npc_976.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烏黑紫帶赤紫眸黑雷劍" },
  { id: "npc_977", src: "assets/npc_977.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金冠緋帶金綠眸龍袍帝" },
  { id: "npc_978", src: "assets/npc_978.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金花簪碧眸雪青王子" },
  { id: "npc_979", src: "assets/npc_979.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗棕高尾藍眸寶藍騎士" },
  { id: "npc_980", src: "assets/npc_980.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "雪白珍珠簪紅眸粉玫瑰" },
  { id: "npc_981", src: "assets/npc_981.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "深藍銀簪冷眸玄紫公爵" },
  { id: "npc_982", src: "assets/npc_982.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "烏黑茶眸墨青竹紋執卷" },
  { id: "npc_983", src: "assets/npc_983.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗棕金鏡藍眸玄緋密使" },
  { id: "npc_984", src: "assets/npc_984.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金額環琥珀眸藍金皇子" },
  { id: "npc_985", src: "assets/npc_985.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "蜜栗眸赤金錦袍四皇子" },
  { id: "npc_986", src: "assets/npc_986.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗髮青帶銅眸鎮邊藩王" },
  { id: "npc_987", src: "assets/npc_987.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "玄髮高尾黑曜玉佩神射" },
  { id: "npc_988", src: "assets/npc_988.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "淡金銀簪冰眸玄紫祭司" },
  { id: "npc_989", src: "assets/npc_989.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "小麥肌異色瞳金鷹名將" },
  { id: "npc_990", src: "assets/npc_990.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "鴉黑赤眸玄紅烈焰黑貓" },
  { id: "npc_991", src: "assets/npc_991.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金中分藍眸雪青玉兔" },
  { id: "npc_992", src: "assets/npc_992.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "深藍高尾星印湛眸遊俠" },
  { id: "npc_993", src: "assets/npc_993.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨黑中分紫眸玄紫公子" },
  { id: "npc_994", src: "assets/npc_994.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "蜜金綠眸若竹青翠熊珮" },
  { id: "npc_995", src: "assets/npc_995.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "香檳金直髮灰眸銀櫻官" },
  { id: "npc_996", src: "assets/npc_996.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "灰褐碎髮冰灰眸銀鈴扇" },
  { id: "npc_997", src: "assets/npc_997.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金淚痣綠眸牡丹絕色" },
  { id: "npc_998", src: "assets/npc_998.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "墨黑齊瀏海深綠眸本草" },
  { id: "npc_999", src: "assets/npc_999.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "暖灰笑眼金鐲古銅史官" },
  { id: "npc_1000", src: "assets/npc_1000.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "玄黑十字印冰眸素面具" },
  { id: "npc_1001", src: "assets/npc_1001.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "熾紅高尾紅紫眸鳳袍笛" },
  { id: "npc_1002", src: "assets/npc_1002.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀灰直髮紫灰眸雪藍儒" },
  { id: "npc_1003", src: "assets/npc_1003.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "亮橘高尾橘眸紅白念珠" },
  { id: "npc_1004", src: "assets/npc_1004.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "玄灰中分煙眸青竹文士" },
  { id: "npc_1005", src: "assets/npc_1005.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "亮金波浪蜜眸秋楓玉兔" },
  { id: "npc_1006", src: "assets/npc_1006.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑髮遮左目紫眸夜藍醫" },
  { id: "npc_1007", src: "assets/npc_1007.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑白雙色髮銀釘玄白袍" },
  { id: "npc_1008", src: "assets/npc_1008.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀白翠冠金眸華彩錦袍" },
  { id: "npc_1009", src: "assets/npc_1009.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "桃栗齊瀏海粉花簪柔粉" },
  { id: "npc_1010", src: "assets/npc_1010.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "深栗葉瀏海高束象牙褐" },
  { id: "npc_1011", src: "assets/npc_1011.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "赤栗溫眸酒紅鎏金近侍" },
  { id: "npc_1012", src: "assets/npc_1012.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亮紅碎髮紅眸白藍畫卷" },
  { id: "npc_1013", src: "assets/npc_1013.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "冰藍銀鏡深眸霜白指揮" },
  { id: "npc_1014", src: "assets/npc_1014.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "淺灰金眸捧卷白貓玉珮" },
  { id: "npc_1015", src: "assets/npc_1015.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "墨黑碎髮黛青松紋檀扇" },
  { id: "npc_1016", src: "assets/npc_1016.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "亮金方鏡酒紫鎏金名伶" },
  { id: "npc_1017", src: "assets/npc_1017.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "黑長髮符咒眼罩玄緋主" },
  { id: "npc_1018", src: "assets/npc_1018.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "灰棕金眸雪袍新月玉珮" },
  { id: "npc_1019", src: "assets/npc_1019.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "鴉黑銀眸玄銀守護貴族" },
  { id: "npc_1020", src: "assets/npc_1020.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀白偏分金眸霧藍執卷" },
  { id: "npc_1021", src: "assets/npc_1021.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "亮金高尾綠眸緋金焰蓮" },
  { id: "npc_1022", src: "assets/npc_1022.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕直髮金眸水碧神目" },
  { id: "npc_1023", src: "assets/npc_1023.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烏黑高束金綠眸玄翠竹" },
  { id: "npc_1024", src: "assets/npc_1024.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "淺褐銀鏡金眸紫藤畫卷" },
  { id: "npc_1025", src: "assets/npc_1025.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "鉑金偏分金眸普藍貴胄" },
  { id: "npc_1026", src: "assets/npc_1026.jpg", hairstyle: "束冠長髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "栗紅金冠金眸宗主鳳袍" },
  { id: "npc_1027", src: "assets/npc_1027.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "錦帽冠紫褐眸暮青橘袍" },
  { id: "npc_1028", src: "assets/npc_1028.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "低束眼鏡微茬藥葫蘆醫" },
  { id: "npc_1029", src: "assets/npc_1029.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "黑髮銀簪墨眸玄藍總管" },
  { id: "npc_1030", src: "assets/npc_1030.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "夜黑冰眸霜白玄黑冬主" },
  { id: "npc_1031", src: "assets/npc_1031.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "鴉黑高尾紫晶眸劍王袍" },
  { id: "npc_1032", src: "assets/npc_1032.jpg", hairstyle: "半束垂髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "血紅波浪髮血眸玄緋爵" },
  { id: "npc_1033", src: "assets/npc_1033.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "雪白星痕銀眸黑白驅魔" },
  { id: "npc_1034", src: "assets/npc_1034.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "藍黑高尾冷眸銀蓮劍客" },
  { id: "npc_1035", src: "assets/npc_1035.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "橘紅額帶眼罩綠眸書翁" },
  { id: "npc_1036", src: "assets/npc_1036.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "玄黑後束高尾銀腕海將" },
  { id: "npc_1037", src: "assets/npc_1037.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "炭黑高尾鋼眸玄銀孤狼" },
  { id: "npc_1038", src: "assets/npc_1038.jpg", hairstyle: "馬尾束髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "墨黑長尾方鏡銀眸官袍" },
  { id: "npc_1039", src: "assets/npc_1039.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "橘紅青夾高尾褐眸輕俠" },
  { id: "npc_1040", src: "assets/npc_1040.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "純白波浪金眸捧書哲人" },
  { id: "npc_1041", src: "assets/npc_1041.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "暗灰褐捲髮靜眸霧白袍" },
  { id: "npc_1042", src: "assets/npc_1042.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗棕金眸雪青星紋執卷" },
  { id: "npc_1043", src: "assets/npc_1043.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "烏黑褐眸墨橄銀鷹軍官" },
  { id: "npc_1044", src: "assets/npc_1044.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨黑高尾冰藍眸夜藍將" },
  { id: "npc_1045", src: "assets/npc_1045.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑高尾短鬍銀釘赤銅俠" },
  { id: "npc_1046", src: "assets/npc_1046.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "金波冠髮冰藍眸白金王" },
  { id: "npc_1047", src: "assets/npc_1047.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "赤紅長髮藍眸緋白忠將" },
  { id: "npc_1048", src: "assets/npc_1048.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "霜鬢黑髮銀翠眸玄袍相" },
  { id: "npc_1049", src: "assets/npc_1049.jpg", hairstyle: "束冠長髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "墨褐長髮金銀妖瞳玄帥" },
  { id: "npc_1050", src: "assets/npc_1050.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "金髮高尾灰藍眸疾風帥" },
  { id: "npc_1051", src: "assets/npc_1051.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "烈橘高尾金眸黑甲虎將" },
  { id: "npc_1052", src: "assets/npc_1052.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "栗髮銀鬢褐眸玄金憲監" },
  { id: "npc_1053", src: "assets/npc_1053.jpg", hairstyle: "束冠長髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "銀白長髮玉冠藍袍老帥" },
  { id: "npc_1054", src: "assets/npc_1054.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "蒼白玄髮冷眸持卷幕僚" },
  { id: "npc_1055", src: "assets/npc_1055.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亂黑垂髮褐眸執茗儒將" },
  { id: "npc_1056", src: "assets/npc_1056.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亞麻高尾暖褐眸藍衣郎" },
  { id: "npc_1057", src: "assets/npc_1057.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "鋼藍捲尾藍眸執扇輕將" },
  { id: "npc_1058", src: "assets/npc_1058.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "冷若冰霜、孤高自許", beauty: "冷金長髮紫眸雪白台輔" },
  { id: "npc_1059", src: "assets/npc_1059.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "黑高尾墨眸玄龍延王袍" },
  { id: "npc_1060", src: "assets/npc_1060.jpg", hairstyle: "馬尾束髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "亮金高尾紫眸雪緋延麒" },
  { id: "npc_1061", src: "assets/npc_1061.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "黑玉冠髮清眸竹青司寇" },
  { id: "npc_1062", src: "assets/npc_1062.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "青黑長髮灰眸玄霧仙郎" },
  { id: "npc_1063", src: "assets/npc_1063.jpg", hairstyle: "束冠長髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "青銀長髮赤眸褐膚泰王" },
  { id: "npc_1064", src: "assets/npc_1064.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "古銅金髮暖眸玉蘭供麒" },
  { id: "npc_1065", src: "assets/npc_1065.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "灰褐素髮暖眸捧書學子" },
  { id: "npc_1066", src: "assets/npc_1066.jpg", hairstyle: "馬尾束髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "玄黑高尾褐眸古銅禁將" },
  { id: "npc_1067", src: "assets/npc_1067.jpg", hairstyle: "半束垂髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "鋼黑長髮墨眸雪白黑麒" },
  { id: "npc_1068", src: "assets/npc_1068.jpg", hairstyle: "半束垂髮", group: "溫潤與書卷氣", temperament: "相貌堂堂、一表人才", beauty: "雙黑碎髮玄緋金雲少王" },
  { id: "npc_1069", src: "assets/npc_1069.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "栗褐束冠暖眸玄金劍帥" },
  { id: "npc_1070", src: "assets/npc_1070.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "金波冠尾翠眸翡翠貴公" },
  { id: "npc_1071", src: "assets/npc_1071.jpg", hairstyle: "束冠長髮", group: "剛毅與威武感", temperament: "器宇軒昂、雄姿英發", beauty: "濃灰冠髮皺眉藍眸玄公" },
  { id: "npc_1072", src: "assets/npc_1072.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "銀紫長髮堇眸紫梅太傅" },
  { id: "npc_1073", src: "assets/npc_1073.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "雙黑圓鏡星袍執扇賢者" },
  { id: "npc_1074", src: "assets/npc_1074.jpg", hairstyle: "束冠長髮", group: "溫潤與書卷氣", temperament: "溫文爾雅、儒雅大方", beauty: "雙黑玉冠垂眸水紋長兄" },
  { id: "npc_1075", src: "assets/npc_1075.jpg", hairstyle: "束冠長髮", group: "清冷與出塵系", temperament: "玉樹臨風、長身玉立", beauty: "白金珠冠金眸紫金少君" }
];

const NPC_PORTRAIT_MAP = Object.fromEntries(NPC_PORTRAIT_CATALOG.map(p => [p.id, p.src]));

// Visually verified occupation-to-portrait pools preventing attire/role mismatches
// (e.g., beggar rags npc_50/npc_74/npc_128 strictly exclusive to occ_beggar; official hats exclusive to occ_official;
// full battle armor exclusive to occ_general; monk robes exclusive to occ_healer/occ_diviner; one-eyed bandit/street punk exclusive to occ_bandit/occ_thug)
const OCCUPATION_PORTRAIT_POOLS = {
  occ_noble: [
    "npc_01", "npc_03", "npc_04", "npc_05", "npc_06", "npc_07", "npc_10", "npc_11",
    "npc_18", "npc_20", "npc_28", "npc_29", "npc_30", "npc_31", "npc_34", "npc_37",
    "npc_38", "npc_40", "npc_42", "npc_44", "npc_45", "npc_48", "npc_56", "npc_57",
    "npc_59", "npc_62", "npc_75", "npc_83", "npc_87", "npc_88", "npc_92", "npc_93",
    "npc_96", "npc_100", "npc_103", "npc_111", "npc_113", "npc_117", "npc_119", "npc_121",
    "npc_122", "npc_123", "npc_124", "npc_126", "npc_129", "npc_134", "npc_136", "npc_140",
    "npc_141", "npc_142", "npc_144", "npc_145", "npc_148", "npc_152", "npc_153", "npc_161",
    "npc_162", "npc_164", "npc_166", "npc_171", "npc_172", "npc_175", "npc_176", "npc_185",
    "npc_186", "npc_187", "npc_189", "npc_190", "npc_198", "npc_199", "npc_207", "npc_209",
    "npc_210", "npc_212", "npc_215", "npc_219", "npc_220", "npc_222", "npc_228", "npc_229",
    "npc_230", "npc_231", "npc_232", "npc_237", "npc_238", "npc_240", "npc_243", "npc_247",
    "npc_248", "npc_256", "npc_258", "npc_261", "npc_266", "npc_267", "npc_268", "npc_272",
    "npc_275", "npc_276", "npc_277", "npc_278", "npc_283", "npc_286", "npc_287", "npc_288",
    "npc_289", "npc_293", "npc_294", "npc_295", "npc_297", "npc_298", "npc_299", "npc_301",
    "npc_303", "npc_305", "npc_310", "npc_311", "npc_312", "npc_313", "npc_314", "npc_315",
    "npc_316", "npc_317", "npc_318", "npc_319", "npc_320", "npc_321", "npc_322", "npc_323",
    "npc_324", "npc_325", "npc_326", "npc_328", "npc_330", "npc_331", "npc_332", "npc_333",
    "npc_334", "npc_335", "npc_336", "npc_340", "npc_341", "npc_346", "npc_347", "npc_350",
    "npc_354", "npc_356", "npc_358", "npc_359", "npc_361", "npc_362", "npc_363", "npc_364",
    "npc_365", "npc_368", "npc_369", "npc_370", "npc_371", "npc_372", "npc_373", "npc_374",
    "npc_375", "npc_377", "npc_378", "npc_380", "npc_382", "npc_384", "npc_385", "npc_386",
    "npc_387", "npc_388", "npc_389", "npc_390", "npc_391", "npc_395", "npc_396", "npc_397",
    "npc_398", "npc_402", "npc_404", "npc_406", "npc_410", "npc_411", "npc_416", "npc_417",
    "npc_418", "npc_419", "npc_421", "npc_426", "npc_429", "npc_433", "npc_434", "npc_437",
    "npc_438", "npc_440", "npc_442", "npc_444", "npc_450", "npc_451", "npc_452", "npc_453",
    "npc_455", "npc_457", "npc_459", "npc_460", "npc_465", "npc_467", "npc_468", "npc_470", "npc_472", "npc_473", "npc_474", "npc_475", "npc_477", "npc_480", "npc_481", "npc_483", "npc_484", "npc_487", "npc_490", "npc_492", "npc_493", "npc_496", "npc_500", "npc_501", "npc_504", "npc_510", "npc_511", "npc_512", "npc_514", "npc_516", "npc_517", "npc_518", "npc_524", "npc_525", "npc_530", "npc_531", "npc_532", "npc_535", "npc_536", "npc_541", "npc_544", "npc_546", "npc_547", "npc_550", "npc_551", "npc_553", "npc_555", "npc_556", "npc_558", "npc_560", "npc_564", "npc_565", "npc_566", "npc_22", "npc_49", "npc_51", "npc_60", "npc_65", "npc_69", "npc_71", "npc_567", "npc_569", "npc_570", "npc_572", "npc_573", "npc_574", "npc_575", "npc_578", "npc_579", "npc_580", "npc_581", "npc_582", "npc_583", "npc_584", "npc_585", "npc_586", "npc_588", "npc_590", "npc_593", "npc_596", "npc_597", "npc_599", "npc_600", "npc_601", "npc_602", "npc_603", "npc_606", "npc_608", "npc_612", "npc_613", "npc_614", "npc_615", "npc_617", "npc_618", "npc_620", "npc_621", "npc_624", "npc_626", "npc_627", "npc_629", "npc_631", "npc_637", "npc_639", "npc_640", "npc_642", "npc_643", "npc_644", "npc_645", "npc_646", "npc_647", "npc_648", "npc_649", "npc_652", "npc_653", "npc_655", "npc_656", "npc_657", "npc_658", "npc_660", "npc_661", "npc_662", "npc_663", "npc_664", "npc_666", "npc_667", "npc_668", "npc_671", "npc_675", "npc_676", "npc_677", "npc_679", "npc_681", "npc_685", "npc_686", "npc_687", "npc_690", "npc_691", "npc_692", "npc_693", "npc_694", "npc_695", "npc_697", "npc_698", "npc_700", "npc_703", "npc_704", "npc_705", "npc_706", "npc_707", "npc_708", "npc_710", "npc_711", "npc_712", "npc_714", "npc_715", "npc_716", "npc_718", "npc_720", "npc_721", "npc_722", "npc_723", "npc_726", "npc_727", "npc_728", "npc_731", "npc_732", "npc_733", "npc_734", "npc_735", "npc_737", "npc_739", "npc_741", "npc_742", "npc_743", "npc_744", "npc_745", "npc_747", "npc_748", "npc_749", "npc_750", "npc_752", "npc_753", "npc_756", "npc_757", "npc_759", "npc_760", "npc_761", "npc_762", "npc_764", "npc_765", "npc_767", "npc_768", "npc_109", "npc_770", "npc_771", "npc_772", "npc_773", "npc_776", "npc_778", "npc_779", "npc_781", "npc_782", "npc_783", "npc_784", "npc_785", "npc_786", "npc_788", "npc_789", "npc_790", "npc_791", "npc_793", "npc_794", "npc_796", "npc_797", "npc_798", "npc_799", "npc_800", "npc_801", "npc_802", "npc_803", "npc_804", "npc_805", "npc_806", "npc_807", "npc_808", "npc_809", "npc_810", "npc_811", "npc_812", "npc_813", "npc_814", "npc_815", "npc_816", "npc_817", "npc_818", "npc_819", "npc_820", "npc_821", "npc_822", "npc_823", "npc_824", "npc_825", "npc_826", "npc_827", "npc_828", "npc_829", "npc_830", "npc_831", "npc_832", "npc_833", "npc_834", "npc_835", "npc_836", "npc_837", "npc_838", "npc_839", "npc_840", "npc_841", "npc_842", "npc_843", "npc_844", "npc_845", "npc_846", "npc_847", "npc_848", "npc_849", "npc_850", "npc_851", "npc_852", "npc_853", "npc_854", "npc_855", "npc_856", "npc_857", "npc_858", "npc_859", "npc_860", "npc_861", "npc_862", "npc_863", "npc_864", "npc_865", "npc_866", "npc_867", "npc_868", "npc_869", "npc_23", "npc_870", "npc_871", "npc_872", "npc_873", "npc_874", "npc_80", "npc_875", "npc_876", "npc_877", "npc_878", "npc_879", "npc_880", "npc_881", "npc_882", "npc_883", "npc_884", "npc_885", "npc_886", "npc_887", "npc_888", "npc_889", "npc_890", "npc_891", "npc_892", "npc_893", "npc_894", "npc_895", "npc_896", "npc_897", "npc_898", "npc_899", "npc_900", "npc_901", "npc_902", "npc_903", "npc_904", "npc_905", "npc_906", "npc_907", "npc_908", "npc_909", "npc_910", "npc_911", "npc_912", "npc_913", "npc_914", "npc_915", "npc_916", "npc_917", "npc_918", "npc_919", "npc_920", "npc_921", "npc_922", "npc_923", "npc_924", "npc_925", "npc_926", "npc_927", "npc_928", "npc_929", "npc_930", "npc_931", "npc_932", "npc_933", "npc_934", "npc_935", "npc_936", "npc_937", "npc_938", "npc_939", "npc_940", "npc_941", "npc_942", "npc_943", "npc_944", "npc_945", "npc_946", "npc_947", "npc_948", "npc_949", "npc_950", "npc_951", "npc_952", "npc_953", "npc_954", "npc_955", "npc_956", "npc_957", "npc_958", "npc_959", "npc_960", "npc_961", "npc_962", "npc_963", "npc_964", "npc_965", "npc_966", "npc_967", "npc_968", "npc_969", "npc_970", "npc_971", "npc_972", "npc_973", "npc_974", "npc_975", "npc_976", "npc_977", "npc_978", "npc_979", "npc_980", "npc_981", "npc_982", "npc_983", "npc_984", "npc_985", "npc_986", "npc_987", "npc_988", "npc_989", "npc_990", "npc_991", "npc_992", "npc_993", "npc_994", "npc_995", "npc_996", "npc_997", "npc_998", "npc_999", "npc_1000", "npc_1001", "npc_1002", "npc_1003", "npc_1004", "npc_1005", "npc_1006", "npc_1007", "npc_1008", "npc_1009", "npc_1010", "npc_1011", "npc_1012", "npc_1013", "npc_1014", "npc_1015", "npc_1016", "npc_1017", "npc_1018", "npc_1019", "npc_1020", "npc_1021", "npc_1022", "npc_1023", "npc_1024", "npc_1025", "npc_1026", "npc_1027", "npc_1028", "npc_1029", "npc_1030", "npc_1031", "npc_1032", "npc_1033", "npc_1034", "npc_1035", "npc_1036", "npc_1037", "npc_1038", "npc_1039", "npc_1040", "npc_1041", "npc_1042", "npc_1043", "npc_1044", "npc_1045", "npc_1046", "npc_1047", "npc_1048", "npc_1049", "npc_1050", "npc_1051", "npc_1052", "npc_1053", "npc_1054", "npc_1055", "npc_1056", "npc_1057", "npc_1058", "npc_1059", "npc_1060", "npc_1061", "npc_1062", "npc_1063", "npc_1064", "npc_1065", "npc_1066", "npc_1067", "npc_1068", "npc_1069", "npc_1070", "npc_1071", "npc_1072", "npc_1073", "npc_1074", "npc_1075"
  ],
  occ_official: [
    "npc_01", "npc_02", "npc_03", "npc_04", "npc_07", "npc_08", "npc_18", "npc_19",
    "npc_31", "npc_34", "npc_40", "npc_41", "npc_44", "npc_45", "npc_51", "npc_54",
    "npc_69", "npc_72", "npc_76", "npc_78", "npc_86", "npc_87", "npc_88", "npc_89",
    "npc_90", "npc_92", "npc_103", "npc_107", "npc_113", "npc_115", "npc_118", "npc_120",
    "npc_121", "npc_126", "npc_131", "npc_135", "npc_141", "npc_143", "npc_145", "npc_148",
    "npc_153", "npc_161", "npc_166", "npc_170", "npc_171", "npc_175", "npc_181", "npc_185",
    "npc_186", "npc_187", "npc_190", "npc_198", "npc_199", "npc_207", "npc_209", "npc_210",
    "npc_222", "npc_227", "npc_230", "npc_233", "npc_235", "npc_238", "npc_243", "npc_247",
    "npc_251", "npc_253", "npc_256", "npc_260", "npc_268", "npc_271", "npc_273", "npc_276",
    "npc_277", "npc_283", "npc_286", "npc_287", "npc_288", "npc_289", "npc_295", "npc_297",
    "npc_298", "npc_299", "npc_301", "npc_304", "npc_305", "npc_306", "npc_308", "npc_310",
    "npc_312", "npc_315", "npc_316", "npc_317", "npc_318", "npc_319", "npc_320", "npc_322",
    "npc_324", "npc_326", "npc_330", "npc_331", "npc_333", "npc_334", "npc_336", "npc_340",
    "npc_341", "npc_345", "npc_346", "npc_347", "npc_348", "npc_354", "npc_357", "npc_358",
    "npc_359", "npc_363", "npc_364", "npc_365", "npc_367", "npc_368", "npc_369", "npc_370",
    "npc_371", "npc_372", "npc_373", "npc_374", "npc_375", "npc_378", "npc_384", "npc_386",
    "npc_389", "npc_391", "npc_392", "npc_397", "npc_401", "npc_402", "npc_406", "npc_411",
    "npc_415", "npc_417", "npc_425", "npc_426", "npc_431", "npc_437", "npc_441", "npc_442",
    "npc_450", "npc_455", "npc_458", "npc_459", "npc_467", "npc_468", "npc_469", "npc_470", "npc_473", "npc_477", "npc_478", "npc_479", "npc_486", "npc_487", "npc_488", "npc_493", "npc_494", "npc_499", "npc_504", "npc_508", "npc_509", "npc_511", "npc_512", "npc_516", "npc_519", "npc_529", "npc_532", "npc_534", "npc_539", "npc_544", "npc_546", "npc_547", "npc_553", "npc_555", "npc_557", "npc_558", "npc_560", "npc_563", "npc_564", "npc_565", "npc_566", "npc_60", "npc_65", "npc_75", "npc_567", "npc_568", "npc_570", "npc_572", "npc_574", "npc_577", "npc_579", "npc_581", "npc_582", "npc_584", "npc_586", "npc_588", "npc_590", "npc_595", "npc_596", "npc_601", "npc_602", "npc_603", "npc_611", "npc_612", "npc_613", "npc_614", "npc_615", "npc_617", "npc_618", "npc_625", "npc_626", "npc_629", "npc_632", "npc_637", "npc_639", "npc_640", "npc_643", "npc_646", "npc_648", "npc_652", "npc_656", "npc_660", "npc_661", "npc_664", "npc_666", "npc_668", "npc_669", "npc_674", "npc_676", "npc_677", "npc_680", "npc_685", "npc_686", "npc_692", "npc_694", "npc_697", "npc_706", "npc_709", "npc_715", "npc_716", "npc_718", "npc_720", "npc_721", "npc_723", "npc_726", "npc_727", "npc_728", "npc_730", "npc_731", "npc_732", "npc_735", "npc_737", "npc_741", "npc_743", "npc_745", "npc_747", "npc_748", "npc_749", "npc_750", "npc_753", "npc_754", "npc_757", "npc_760", "npc_761", "npc_762", "npc_765", "npc_768", "npc_109", "npc_770", "npc_772", "npc_773", "npc_778", "npc_779", "npc_781", "npc_782", "npc_784", "npc_785", "npc_788", "npc_789", "npc_791", "npc_793", "npc_796", "npc_798", "npc_799", "npc_801", "npc_802", "npc_803", "npc_804", "npc_806", "npc_809", "npc_810", "npc_812", "npc_817", "npc_818", "npc_820", "npc_822", "npc_824", "npc_828", "npc_834", "npc_835", "npc_838", "npc_839", "npc_840", "npc_841", "npc_842", "npc_843", "npc_844", "npc_845", "npc_848", "npc_849", "npc_850", "npc_851", "npc_852", "npc_856", "npc_859", "npc_860", "npc_863", "npc_864", "npc_866", "npc_867", "npc_868", "npc_870", "npc_871", "npc_872", "npc_874", "npc_875", "npc_877", "npc_879", "npc_880", "npc_881", "npc_882", "npc_885", "npc_888", "npc_889", "npc_891", "npc_892", "npc_894", "npc_895", "npc_898", "npc_899", "npc_901", "npc_903", "npc_905", "npc_906", "npc_908", "npc_912", "npc_913", "npc_914", "npc_915", "npc_916", "npc_920", "npc_921", "npc_922", "npc_923", "npc_924", "npc_925", "npc_926", "npc_928", "npc_931", "npc_932", "npc_933", "npc_935", "npc_936", "npc_938", "npc_940", "npc_941", "npc_945", "npc_946", "npc_949", "npc_950", "npc_952", "npc_954", "npc_955", "npc_956", "npc_957", "npc_958", "npc_959", "npc_962", "npc_969", "npc_970", "npc_971", "npc_973", "npc_975", "npc_977", "npc_978", "npc_981", "npc_982", "npc_983", "npc_984", "npc_985", "npc_986", "npc_988", "npc_989", "npc_990", "npc_991", "npc_993", "npc_995", "npc_996", "npc_997", "npc_998", "npc_999", "npc_1000", "npc_1002", "npc_1004", "npc_1005", "npc_1006", "npc_1010", "npc_1011", "npc_1013", "npc_1015", "npc_1017", "npc_1019", "npc_1020", "npc_1022", "npc_1023", "npc_1024", "npc_1025", "npc_1026", "npc_1029", "npc_1030", "npc_1031", "npc_1034", "npc_1036", "npc_1037", "npc_1038", "npc_1042", "npc_1043", "npc_1044", "npc_1046", "npc_1047", "npc_1048", "npc_1049", "npc_1050", "npc_1052", "npc_1053", "npc_1054", "npc_1055", "npc_1056", "npc_1058", "npc_1059", "npc_1060", "npc_1061", "npc_1063", "npc_1064", "npc_1065", "npc_1066", "npc_1067", "npc_1068", "npc_1069", "npc_1071", "npc_1072", "npc_1073", "npc_1074", "npc_1075"
  ],
  occ_general: [
    "npc_14", "npc_15", "npc_16", "npc_17", "npc_21", "npc_22", "npc_25", "npc_35",
    "npc_52", "npc_58", "npc_63", "npc_72", "npc_78", "npc_81", "npc_89", "npc_91",
    "npc_92", "npc_94", "npc_101", "npc_102", "npc_104", "npc_106", "npc_107", "npc_111",
    "npc_112", "npc_114", "npc_126", "npc_130", "npc_137", "npc_143", "npc_144", "npc_147",
    "npc_149", "npc_150", "npc_154", "npc_159", "npc_163", "npc_167", "npc_168", "npc_174",
    "npc_177", "npc_180", "npc_183", "npc_184", "npc_188", "npc_195", "npc_201", "npc_205",
    "npc_206", "npc_207", "npc_208", "npc_211", "npc_213", "npc_216", "npc_218", "npc_242",
    "npc_245", "npc_246", "npc_247", "npc_248", "npc_252", "npc_254", "npc_255", "npc_259",
    "npc_262", "npc_263", "npc_264", "npc_266", "npc_269", "npc_276", "npc_277", "npc_279",
    "npc_280", "npc_281", "npc_282", "npc_283", "npc_285", "npc_286", "npc_290", "npc_291",
    "npc_292", "npc_293", "npc_295", "npc_296", "npc_299", "npc_300", "npc_302", "npc_304",
    "npc_305", "npc_306", "npc_307", "npc_308", "npc_312", "npc_313", "npc_323", "npc_324",
    "npc_336", "npc_337", "npc_338", "npc_339", "npc_340", "npc_342", "npc_344", "npc_345",
    "npc_346", "npc_348", "npc_349", "npc_352", "npc_353", "npc_354", "npc_357", "npc_360",
    "npc_361", "npc_362", "npc_363", "npc_364", "npc_370", "npc_372", "npc_373", "npc_374",
    "npc_375", "npc_376", "npc_379", "npc_387", "npc_388", "npc_393", "npc_397", "npc_401",
    "npc_403", "npc_405", "npc_410", "npc_412", "npc_414", "npc_416", "npc_422", "npc_428",
    "npc_430", "npc_432", "npc_443", "npc_445", "npc_446", "npc_448", "npc_449", "npc_456",
    "npc_460", "npc_461", "npc_470", "npc_476", "npc_482", "npc_485", "npc_487", "npc_489", "npc_491", "npc_493", "npc_496", "npc_497", "npc_498", "npc_503", "npc_505", "npc_506", "npc_507", "npc_509", "npc_520", "npc_523", "npc_528", "npc_531", "npc_536", "npc_537", "npc_542", "npc_543", "npc_544", "npc_545", "npc_548", "npc_549", "npc_550", "npc_553", "npc_555", "npc_556", "npc_558", "npc_559", "npc_560", "npc_561", "npc_562", "npc_563", "npc_565", "npc_566", "npc_73", "npc_75", "npc_571", "npc_572", "npc_573", "npc_576", "npc_579", "npc_580", "npc_581", "npc_583", "npc_584", "npc_587", "npc_589", "npc_592", "npc_594", "npc_595", "npc_597", "npc_598", "npc_599", "npc_600", "npc_602", "npc_603", "npc_604", "npc_605", "npc_606", "npc_607", "npc_608", "npc_609", "npc_610", "npc_612", "npc_614", "npc_615", "npc_619", "npc_621", "npc_623", "npc_626", "npc_628", "npc_634", "npc_635", "npc_636", "npc_638", "npc_639", "npc_642", "npc_644", "npc_649", "npc_651", "npc_656", "npc_659", "npc_662", "npc_670", "npc_672", "npc_678", "npc_680", "npc_682", "npc_683", "npc_684", "npc_688", "npc_689", "npc_691", "npc_694", "npc_696", "npc_697", "npc_701", "npc_702", "npc_704", "npc_706", "npc_711", "npc_713", "npc_717", "npc_719", "npc_721", "npc_725", "npc_727", "npc_729", "npc_730", "npc_736", "npc_737", "npc_738", "npc_740", "npc_744", "npc_745", "npc_746", "npc_750", "npc_751", "npc_752", "npc_753", "npc_754", "npc_755", "npc_756", "npc_758", "npc_763", "npc_764", "npc_766", "npc_767", "npc_769", "npc_770", "npc_774", "npc_775", "npc_777", "npc_778", "npc_780", "npc_783", "npc_784", "npc_786", "npc_787", "npc_790", "npc_792", "npc_795", "npc_797", "npc_798", "npc_801", "npc_802", "npc_804", "npc_806", "npc_807", "npc_808", "npc_809", "npc_810", "npc_811", "npc_816", "npc_817", "npc_819", "npc_821", "npc_825", "npc_829", "npc_830", "npc_831", "npc_832", "npc_833", "npc_837", "npc_839", "npc_840", "npc_841", "npc_842", "npc_843", "npc_844", "npc_846", "npc_848", "npc_849", "npc_850", "npc_852", "npc_853", "npc_854", "npc_855", "npc_856", "npc_857", "npc_858", "npc_859", "npc_860", "npc_861", "npc_862", "npc_863", "npc_864", "npc_865", "npc_868", "npc_18", "npc_23", "npc_871", "npc_874", "npc_80", "npc_875", "npc_876", "npc_878", "npc_880", "npc_881", "npc_882", "npc_883", "npc_884", "npc_887", "npc_888", "npc_889", "npc_890", "npc_892", "npc_893", "npc_896", "npc_902", "npc_903", "npc_904", "npc_905", "npc_907", "npc_909", "npc_910", "npc_911", "npc_913", "npc_914", "npc_915", "npc_916", "npc_917", "npc_918", "npc_919", "npc_921", "npc_924", "npc_927", "npc_928", "npc_932", "npc_933", "npc_934", "npc_936", "npc_939", "npc_940", "npc_941", "npc_942", "npc_943", "npc_944", "npc_948", "npc_949", "npc_952", "npc_953", "npc_954", "npc_957", "npc_958", "npc_959", "npc_964", "npc_965", "npc_966", "npc_969", "npc_970", "npc_971", "npc_972", "npc_974", "npc_976", "npc_977", "npc_979", "npc_983", "npc_984", "npc_986", "npc_987", "npc_989", "npc_990", "npc_992", "npc_1003", "npc_1007", "npc_1017", "npc_1019", "npc_1021", "npc_1023", "npc_1031", "npc_1032", "npc_1033", "npc_1034", "npc_1035", "npc_1036", "npc_1037", "npc_1038", "npc_1039", "npc_1043", "npc_1044", "npc_1045", "npc_1046", "npc_1047", "npc_1049", "npc_1050", "npc_1051", "npc_1052", "npc_1053", "npc_1055", "npc_1057", "npc_1059", "npc_1063", "npc_1066", "npc_1068", "npc_1069", "npc_1070", "npc_1071"
  ],
  occ_peddler: [
    "npc_09", "npc_12", "npc_22", "npc_24", "npc_39", "npc_58", "npc_61", "npc_73",
    "npc_79", "npc_82", "npc_97", "npc_98", "npc_106", "npc_108", "npc_127", "npc_138",
    "npc_146", "npc_151", "npc_160", "npc_178", "npc_191", "npc_202", "npc_214", "npc_217",
    "npc_221", "npc_223", "npc_224", "npc_241", "npc_249", "npc_250", "npc_265", "npc_270",
    "npc_279", "npc_280", "npc_300", "npc_306", "npc_309", "npc_329", "npc_335", "npc_491", "npc_521", "npc_522", "npc_528", "npc_537", "npc_538", "npc_543", "npc_552", "npc_554", "npc_559", "npc_561", "npc_562", "npc_575", "npc_576", "npc_589", "npc_592", "npc_609", "npc_610", "npc_619", "npc_628", "npc_638", "npc_671", "npc_675", "npc_681", "npc_688", "npc_698", "npc_707", "npc_724", "npc_740", "npc_755", "npc_758", "npc_805", "npc_815", "npc_827", "npc_832", "npc_917", "npc_948", "npc_965"
  ],
  occ_pawnbroker: [
    "npc_04", "npc_07", "npc_10", "npc_13", "npc_18", "npc_20", "npc_24", "npc_31",
    "npc_40", "npc_44", "npc_47", "npc_55", "npc_60", "npc_65", "npc_73", "npc_80",
    "npc_90", "npc_99", "npc_109", "npc_116", "npc_140", "npc_175", "npc_185", "npc_186",
    "npc_189", "npc_191", "npc_198", "npc_207", "npc_212", "npc_215", "npc_221", "npc_224",
    "npc_232", "npc_240", "npc_249", "npc_256", "npc_268", "npc_272", "npc_275", "npc_278",
    "npc_282", "npc_289", "npc_294", "npc_316", "npc_322", "npc_329", "npc_330", "npc_334",
    "npc_426", "npc_468", "npc_480", "npc_484", "npc_504", "npc_508", "npc_510", "npc_512", "npc_515", "npc_535", "npc_538", "npc_568", "npc_588", "npc_593", "npc_607", "npc_613", "npc_630", "npc_637", "npc_660", "npc_669", "npc_674", "npc_685", "npc_692", "npc_699", "npc_700", "npc_709", "npc_710", "npc_718", "npc_723", "npc_728", "npc_732", "npc_736", "npc_742", "npc_743", "npc_744", "npc_748", "npc_749", "npc_757", "npc_761", "npc_765", "npc_768", "npc_772", "npc_779", "npc_785", "npc_791", "npc_793", "npc_895", "npc_899", "npc_961", "npc_968"
  ],
  occ_broker: [
    "npc_04", "npc_07", "npc_10", "npc_12", "npc_18", "npc_20", "npc_24", "npc_40",
    "npc_44", "npc_47", "npc_48", "npc_55", "npc_57", "npc_61", "npc_65", "npc_73",
    "npc_80", "npc_82", "npc_90", "npc_97", "npc_99", "npc_109", "npc_110", "npc_116",
    "npc_117", "npc_129", "npc_185", "npc_186", "npc_189", "npc_191", "npc_194", "npc_200",
    "npc_202", "npc_207", "npc_212", "npc_215", "npc_221", "npc_224", "npc_232", "npc_240",
    "npc_244", "npc_249", "npc_250", "npc_256", "npc_270", "npc_272", "npc_276", "npc_280",
    "npc_282", "npc_284", "npc_294", "npc_308", "npc_309", "npc_335", "npc_342", "npc_343",
    "npc_350", "npc_356", "npc_383", "npc_390", "npc_392", "npc_402", "npc_423", "npc_438",
    "npc_459", "npc_463", "npc_467", "npc_476", "npc_480", "npc_483", "npc_484", "npc_485", "npc_504", "npc_507", "npc_508", "npc_510", "npc_511", "npc_515", "npc_524", "npc_534", "npc_538", "npc_547", "npc_549", "npc_552", "npc_557", "npc_568", "npc_569", "npc_571", "npc_580", "npc_588", "npc_589", "npc_593", "npc_600", "npc_607", "npc_608", "npc_609", "npc_613", "npc_626", "npc_630", "npc_636", "npc_637", "npc_641", "npc_643", "npc_645", "npc_647", "npc_649", "npc_660", "npc_661", "npc_664", "npc_666", "npc_669", "npc_670", "npc_672", "npc_680", "npc_685", "npc_691", "npc_692", "npc_695", "npc_696", "npc_699", "npc_700", "npc_704", "npc_708", "npc_711", "npc_712", "npc_718", "npc_721", "npc_723", "npc_728", "npc_732", "npc_736", "npc_737", "npc_742", "npc_743", "npc_744", "npc_749", "npc_750", "npc_755", "npc_760", "npc_761", "npc_764", "npc_766", "npc_768", "npc_771", "npc_772", "npc_774", "npc_776", "npc_779", "npc_784", "npc_785", "npc_790", "npc_791", "npc_793", "npc_799", "npc_802", "npc_803", "npc_808", "npc_809", "npc_825", "npc_826", "npc_831", "npc_834", "npc_835", "npc_836", "npc_844", "npc_846", "npc_847", "npc_851", "npc_853", "npc_858", "npc_860", "npc_861", "npc_872", "npc_884", "npc_888", "npc_891", "npc_895", "npc_899", "npc_904", "npc_905", "npc_910", "npc_912", "npc_918", "npc_920", "npc_925", "npc_940", "npc_945", "npc_957", "npc_961", "npc_962", "npc_963", "npc_968", "npc_970", "npc_973", "npc_981", "npc_983", "npc_986", "npc_988", "npc_989", "npc_990", "npc_993", "npc_995", "npc_1000", "npc_1001", "npc_1004", "npc_1008", "npc_1010", "npc_1011", "npc_1012", "npc_1013", "npc_1016", "npc_1017", "npc_1025", "npc_1026", "npc_1027", "npc_1029", "npc_1032", "npc_1035", "npc_1037", "npc_1040", "npc_1044", "npc_1045", "npc_1048", "npc_1049", "npc_1054", "npc_1057", "npc_1059", "npc_1060", "npc_1061", "npc_1073", "npc_1074", "npc_1075"
  ],
  occ_graincloth: [
    "npc_01", "npc_04", "npc_07", "npc_10", "npc_12", "npc_20", "npc_24", "npc_38",
    "npc_45", "npc_47", "npc_48", "npc_55", "npc_61", "npc_65", "npc_73", "npc_82",
    "npc_83", "npc_90", "npc_97", "npc_98", "npc_99", "npc_109", "npc_117", "npc_129",
    "npc_140", "npc_175", "npc_186", "npc_189", "npc_191", "npc_207", "npc_212", "npc_215",
    "npc_221", "npc_232", "npc_240", "npc_256", "npc_261", "npc_268", "npc_272", "npc_282",
    "npc_284", "npc_294", "npc_316", "npc_319", "npc_322", "npc_330", "npc_335", "npc_352",
    "npc_356", "npc_382", "npc_392", "npc_395", "npc_429", "npc_436", "npc_457", "npc_463",
    "npc_466", "npc_469", "npc_471", "npc_481", "npc_486", "npc_497", "npc_522", "npc_524", "npc_528", "npc_538", "npc_552", "npc_562", "npc_569", "npc_580", "npc_588", "npc_592", "npc_593", "npc_622", "npc_623", "npc_630", "npc_638", "npc_647", "npc_655", "npc_661", "npc_672", "npc_675", "npc_681", "npc_687", "npc_689", "npc_698", "npc_699", "npc_707", "npc_716", "npc_724", "npc_733", "npc_740", "npc_755", "npc_758", "npc_769", "npc_772", "npc_782", "npc_784", "npc_788", "npc_792", "npc_797", "npc_800", "npc_805", "npc_815", "npc_818", "npc_819", "npc_827", "npc_828", "npc_831", "npc_832", "npc_835", "npc_908", "npc_962", "npc_963", "npc_968", "npc_1008", "npc_1009"
  ],
  occ_storyteller: [
    "npc_01", "npc_03", "npc_05", "npc_06", "npc_09", "npc_11", "npc_12", "npc_22",
    "npc_29", "npc_32", "npc_37", "npc_39", "npc_57", "npc_66", "npc_68", "npc_70",
    "npc_71", "npc_73", "npc_83", "npc_87", "npc_93", "npc_98", "npc_103", "npc_106",
    "npc_107", "npc_110", "npc_127", "npc_131", "npc_132", "npc_139", "npc_145", "npc_158",
    "npc_162", "npc_172", "npc_194", "npc_196", "npc_200", "npc_202", "npc_203", "npc_219",
    "npc_220", "npc_231", "npc_237", "npc_239", "npc_244", "npc_249", "npc_250", "npc_258",
    "npc_270", "npc_275", "npc_277", "npc_279", "npc_284", "npc_291", "npc_293", "npc_309",
    "npc_311", "npc_314", "npc_321", "npc_328", "npc_343", "npc_350", "npc_355", "npc_362",
    "npc_366", "npc_371", "npc_377", "npc_381", "npc_383", "npc_385", "npc_388", "npc_390",
    "npc_394", "npc_413", "npc_423", "npc_424", "npc_427", "npc_432", "npc_447", "npc_448",
    "npc_451", "npc_454", "npc_463", "npc_466", "npc_471", "npc_474", "npc_483", "npc_485", "npc_491", "npc_495", "npc_505", "npc_508", "npc_513", "npc_518", "npc_521", "npc_522", "npc_526", "npc_527", "npc_529", "npc_536", "npc_540", "npc_545", "npc_549", "npc_554", "npc_556", "npc_564", "npc_69", "npc_571", "npc_574", "npc_576", "npc_586", "npc_587", "npc_589", "npc_591", "npc_597", "npc_601", "npc_605", "npc_608", "npc_609", "npc_610", "npc_624", "npc_628", "npc_633", "npc_636", "npc_641", "npc_644", "npc_645", "npc_650", "npc_655", "npc_659", "npc_660", "npc_662", "npc_666", "npc_667", "npc_668", "npc_671", "npc_679", "npc_686", "npc_688", "npc_693", "npc_695", "npc_698", "npc_699", "npc_703", "npc_705", "npc_707", "npc_710", "npc_714", "npc_716", "npc_718", "npc_724", "npc_726", "npc_731", "npc_733", "npc_734", "npc_739", "npc_740", "npc_742", "npc_743", "npc_747", "npc_749", "npc_752", "npc_755", "npc_759", "npc_761", "npc_762", "npc_763", "npc_764", "npc_768", "npc_769", "npc_770", "npc_771", "npc_772", "npc_773", "npc_775", "npc_776", "npc_779", "npc_781", "npc_782", "npc_784", "npc_785", "npc_787", "npc_788", "npc_791", "npc_794", "npc_796", "npc_797", "npc_800", "npc_802", "npc_803", "npc_805", "npc_808", "npc_810", "npc_811", "npc_812", "npc_813", "npc_814", "npc_815", "npc_816", "npc_817", "npc_818", "npc_819", "npc_820", "npc_822", "npc_823", "npc_824", "npc_826", "npc_827", "npc_828", "npc_829", "npc_831", "npc_832", "npc_835", "npc_838", "npc_842", "npc_843", "npc_845", "npc_846", "npc_847", "npc_851", "npc_852", "npc_854", "npc_856", "npc_862", "npc_863", "npc_866", "npc_867", "npc_868", "npc_869", "npc_870", "npc_872", "npc_873", "npc_875", "npc_877", "npc_879", "npc_881", "npc_885", "npc_890", "npc_894", "npc_895", "npc_897", "npc_898", "npc_900", "npc_901", "npc_902", "npc_907", "npc_908", "npc_910", "npc_911", "npc_912", "npc_919", "npc_922", "npc_926", "npc_927", "npc_930", "npc_931", "npc_934", "npc_936", "npc_937", "npc_938", "npc_939", "npc_943", "npc_944", "npc_948", "npc_951", "npc_953", "npc_959", "npc_960", "npc_965", "npc_967", "npc_972", "npc_973", "npc_978", "npc_979", "npc_982", "npc_985", "npc_987", "npc_991", "npc_992", "npc_994", "npc_995", "npc_997", "npc_998", "npc_999", "npc_1001", "npc_1002", "npc_1003", "npc_1004", "npc_1005", "npc_1009", "npc_1010", "npc_1012", "npc_1014", "npc_1015", "npc_1016", "npc_1020", "npc_1021", "npc_1023", "npc_1024", "npc_1027", "npc_1028", "npc_1033", "npc_1035", "npc_1038", "npc_1039", "npc_1040", "npc_1041", "npc_1042", "npc_1047", "npc_1054", "npc_1055", "npc_1056", "npc_1057", "npc_1060", "npc_1061", "npc_1065", "npc_1068", "npc_1072", "npc_1073"
  ],
  occ_matchmaker: [
    "npc_01", "npc_06", "npc_12", "npc_28", "npc_38", "npc_42", "npc_43", "npc_46",
    "npc_47", "npc_48", "npc_57", "npc_68", "npc_80", "npc_82", "npc_83", "npc_96",
    "npc_100", "npc_110", "npc_139", "npc_154", "npc_169", "npc_189", "npc_196", "npc_201",
    "npc_203", "npc_212", "npc_215", "npc_232", "npc_237", "npc_244", "npc_250", "npc_258",
    "npc_263", "npc_272", "npc_275", "npc_278", "npc_303", "npc_311", "npc_328", "npc_385",
    "npc_390", "npc_396", "npc_423", "npc_433", "npc_438", "npc_460", "npc_461", "npc_521", "npc_898", "npc_919", "npc_956", "npc_997", "npc_1008", "npc_1027"
  ],
  occ_beggar: [
    "npc_50", "npc_74", "npc_128"
  ],
  occ_healer: [
    "npc_03", "npc_05", "npc_06", "npc_09", "npc_11", "npc_26", "npc_27", "npc_29",
    "npc_30", "npc_32", "npc_33", "npc_36", "npc_53", "npc_59", "npc_60", "npc_64",
    "npc_67", "npc_70", "npc_88", "npc_93", "npc_95", "npc_100", "npc_105", "npc_107",
    "npc_118", "npc_119", "npc_123", "npc_133", "npc_134", "npc_135", "npc_138", "npc_155",
    "npc_165", "npc_182", "npc_193", "npc_197", "npc_211", "npc_220", "npc_230", "npc_233",
    "npc_234", "npc_235", "npc_236", "npc_243", "npc_271", "npc_273", "npc_277", "npc_284",
    "npc_287", "npc_288", "npc_310", "npc_315", "npc_318", "npc_320", "npc_325", "npc_331",
    "npc_404", "npc_406", "npc_407", "npc_413", "npc_415", "npc_420", "npc_435", "npc_436",
    "npc_444", "npc_447", "npc_451", "npc_464", "npc_475", "npc_478", "npc_479", "npc_486", "npc_488", "npc_492", "npc_494", "npc_495", "npc_500", "npc_502", "npc_503", "npc_519", "npc_529", "npc_539", "npc_541", "npc_554", "npc_570", "npc_575", "npc_577", "npc_578", "npc_591", "npc_593", "npc_601", "npc_620", "npc_622", "npc_625", "npc_632", "npc_640", "npc_644", "npc_646", "npc_652", "npc_653", "npc_654", "npc_657", "npc_658", "npc_661", "npc_665", "npc_673", "npc_674", "npc_679", "npc_681", "npc_686", "npc_687", "npc_698", "npc_703", "npc_705", "npc_709", "npc_714", "npc_715", "npc_720", "npc_722", "npc_724", "npc_726", "npc_731", "npc_733", "npc_735", "npc_741", "npc_747", "npc_748", "npc_753", "npc_757", "npc_759", "npc_760", "npc_762", "npc_765", "npc_772", "npc_781", "npc_782", "npc_783", "npc_785", "npc_788", "npc_789", "npc_793", "npc_794", "npc_796", "npc_800", "npc_805", "npc_807", "npc_810", "npc_813", "npc_814", "npc_815", "npc_818", "npc_819", "npc_823", "npc_828", "npc_835", "npc_838", "npc_843", "npc_847", "npc_852", "npc_866", "npc_885", "npc_891", "npc_894", "npc_897", "npc_901", "npc_908", "npc_912", "npc_922", "npc_929", "npc_930", "npc_934", "npc_935", "npc_937", "npc_938", "npc_946", "npc_947", "npc_949", "npc_951", "npc_952", "npc_955", "npc_960", "npc_967", "npc_972", "npc_980", "npc_982", "npc_994", "npc_998", "npc_999", "npc_1006", "npc_1011", "npc_1014", "npc_1015", "npc_1018", "npc_1022", "npc_1028", "npc_1041", "npc_1056", "npc_1062", "npc_1064", "npc_1065", "npc_1067"
  ],
  occ_diviner: [
    "npc_03", "npc_04", "npc_13", "npc_26", "npc_27", "npc_30", "npc_32", "npc_33",
    "npc_34", "npc_36", "npc_37", "npc_53", "npc_60", "npc_64", "npc_66", "npc_67",
    "npc_70", "npc_71", "npc_93", "npc_95", "npc_103", "npc_105", "npc_116", "npc_122",
    "npc_123", "npc_125", "npc_132", "npc_133", "npc_134", "npc_136", "npc_141", "npc_155",
    "npc_165", "npc_173", "npc_179", "npc_181", "npc_193", "npc_197", "npc_220", "npc_225",
    "npc_228", "npc_230", "npc_233", "npc_236", "npc_238", "npc_240", "npc_242", "npc_258",
    "npc_271", "npc_273", "npc_275", "npc_284", "npc_287", "npc_288", "npc_289", "npc_291",
    "npc_297", "npc_298", "npc_301", "npc_310", "npc_315", "npc_317", "npc_318", "npc_321",
    "npc_325", "npc_326", "npc_331", "npc_350", "npc_359", "npc_364", "npc_371", "npc_372",
    "npc_375", "npc_386", "npc_398", "npc_404", "npc_406", "npc_415", "npc_417", "npc_418",
    "npc_441", "npc_444", "npc_451", "npc_452", "npc_478", "npc_479", "npc_481", "npc_488", "npc_490", "npc_494", "npc_499", "npc_500", "npc_533", "npc_539", "npc_540", "npc_541", "npc_551", "npc_557", "npc_566", "npc_577", "npc_578", "npc_582", "npc_585", "npc_590", "npc_591", "npc_595", "npc_596", "npc_601", "npc_611", "npc_613", "npc_615", "npc_616", "npc_618", "npc_625", "npc_627", "npc_632", "npc_633", "npc_640", "npc_643", "npc_646", "npc_653", "npc_654", "npc_657", "npc_658", "npc_659", "npc_664", "npc_667", "npc_676", "npc_677", "npc_679", "npc_680", "npc_685", "npc_690", "npc_703", "npc_709", "npc_715", "npc_716", "npc_718", "npc_722", "npc_723", "npc_726", "npc_731", "npc_735", "npc_741", "npc_748", "npc_750", "npc_756", "npc_757", "npc_759", "npc_760", "npc_761", "npc_762", "npc_765", "npc_768", "npc_771", "npc_772", "npc_773", "npc_778", "npc_779", "npc_781", "npc_782", "npc_783", "npc_785", "npc_786", "npc_787", "npc_788", "npc_789", "npc_790", "npc_793", "npc_794", "npc_796", "npc_798", "npc_799", "npc_800", "npc_806", "npc_807", "npc_812", "npc_813", "npc_814", "npc_817", "npc_818", "npc_820", "npc_822", "npc_823", "npc_824", "npc_828", "npc_834", "npc_838", "npc_842", "npc_843", "npc_844", "npc_845", "npc_852", "npc_853", "npc_854", "npc_856", "npc_860", "npc_863", "npc_864", "npc_866", "npc_869", "npc_870", "npc_873", "npc_877", "npc_879", "npc_881", "npc_885", "npc_888", "npc_889", "npc_891", "npc_894", "npc_895", "npc_897", "npc_899", "npc_901", "npc_906", "npc_911", "npc_914", "npc_916", "npc_920", "npc_922", "npc_923", "npc_925", "npc_929", "npc_930", "npc_931", "npc_933", "npc_935", "npc_941", "npc_942", "npc_945", "npc_946", "npc_947", "npc_950", "npc_954", "npc_955", "npc_962", "npc_966", "npc_967", "npc_969", "npc_970", "npc_974", "npc_975", "npc_977", "npc_980", "npc_981", "npc_984", "npc_988", "npc_996", "npc_999", "npc_1000", "npc_1006", "npc_1013", "npc_1014", "npc_1015", "npc_1016", "npc_1017", "npc_1018", "npc_1019", "npc_1020", "npc_1022", "npc_1024", "npc_1025", "npc_1026", "npc_1028", "npc_1029", "npc_1030", "npc_1033", "npc_1034", "npc_1035", "npc_1040", "npc_1041", "npc_1042", "npc_1048", "npc_1055", "npc_1058", "npc_1060", "npc_1062", "npc_1064", "npc_1067", "npc_1073"
  ],
  occ_gambler: [
    "npc_10", "npc_20", "npc_25", "npc_31", "npc_38", "npc_39", "npc_40", "npc_47",
    "npc_49", "npc_54", "npc_55", "npc_57", "npc_67", "npc_80", "npc_82", "npc_110",
    "npc_154", "npc_156", "npc_169", "npc_189", "npc_192", "npc_194", "npc_200", "npc_203",
    "npc_212", "npc_216", "npc_225", "npc_226", "npc_244", "npc_249", "npc_250", "npc_252",
    "npc_258", "npc_263", "npc_265", "npc_270", "npc_272", "npc_274", "npc_275", "npc_278",
    "npc_279", "npc_281", "npc_285", "npc_292", "npc_294", "npc_298", "npc_303", "npc_307",
    "npc_309", "npc_313", "npc_316", "npc_323", "npc_327", "npc_329", "npc_332", "npc_334",
    "npc_337", "npc_343", "npc_350", "npc_355", "npc_356", "npc_365", "npc_371", "npc_507", "npc_510", "npc_512", "npc_514", "npc_515", "npc_540", "npc_571", "npc_576", "npc_587", "npc_589", "npc_597", "npc_605", "npc_609", "npc_610", "npc_616", "npc_621", "npc_623", "npc_630", "npc_636", "npc_670", "npc_684", "npc_691", "npc_695", "npc_696", "npc_700", "npc_702", "npc_708", "npc_712", "npc_719", "npc_721", "npc_729", "npc_732", "npc_736", "npc_738", "npc_742", "npc_744", "npc_746", "npc_764", "npc_766", "npc_774", "npc_776", "npc_779", "npc_791", "npc_793", "npc_795", "npc_808", "npc_811", "npc_822", "npc_825", "npc_826", "npc_827", "npc_836", "npc_846", "npc_850", "npc_853", "npc_855", "npc_858", "npc_860", "npc_861", "npc_23", "npc_872", "npc_884", "npc_886", "npc_888", "npc_890", "npc_893", "npc_896", "npc_899", "npc_900", "npc_904", "npc_907", "npc_910", "npc_915", "npc_917", "npc_918", "npc_919", "npc_923", "npc_927", "npc_955", "npc_961", "npc_963", "npc_979", "npc_983", "npc_989", "npc_992", "npc_993", "npc_1001", "npc_1003", "npc_1004", "npc_1007", "npc_1021", "npc_1027", "npc_1031", "npc_1032", "npc_1033", "npc_1039", "npc_1045", "npc_1051", "npc_1057", "npc_1059"
  ],
  occ_courtesan: [
    "npc_05", "npc_11", "npc_28", "npc_37", "npc_42", "npc_43", "npc_46", "npc_56",
    "npc_59", "npc_62", "npc_66", "npc_68", "npc_83", "npc_85", "npc_96", "npc_100",
    "npc_122", "npc_124", "npc_125", "npc_136", "npc_139", "npc_142", "npc_155", "npc_158",
    "npc_162", "npc_164", "npc_169", "npc_172", "npc_196", "npc_219", "npc_220", "npc_228",
    "npc_229", "npc_230", "npc_232", "npc_237", "npc_245", "npc_258", "npc_261", "npc_266",
    "npc_267", "npc_275", "npc_278", "npc_293", "npc_297", "npc_303", "npc_311", "npc_314",
    "npc_321", "npc_328", "npc_368", "npc_377", "npc_380", "npc_382", "npc_385", "npc_396",
    "npc_398", "npc_399", "npc_407", "npc_418", "npc_419", "npc_421", "npc_433", "npc_434",
    "npc_439", "npc_444", "npc_445", "npc_453", "npc_457", "npc_462", "npc_465", "npc_471", "npc_472", "npc_475", "npc_490", "npc_492", "npc_501", "npc_502", "npc_505", "npc_513", "npc_517", "npc_518", "npc_525", "npc_526", "npc_527", "npc_530", "npc_533", "npc_546", "npc_551", "npc_564", "npc_71", "npc_567", "npc_572", "npc_578", "npc_596", "npc_597", "npc_600", "npc_601", "npc_613", "npc_614", "npc_615", "npc_616", "npc_620", "npc_624", "npc_627", "npc_631", "npc_640", "npc_643", "npc_645", "npc_646", "npc_649", "npc_650", "npc_652", "npc_653", "npc_657", "npc_660", "npc_663", "npc_666", "npc_667", "npc_668", "npc_677", "npc_681", "npc_690", "npc_693", "npc_695", "npc_700", "npc_703", "npc_705", "npc_710", "npc_711", "npc_714", "npc_720", "npc_721", "npc_722", "npc_726", "npc_731", "npc_733", "npc_734", "npc_739", "npc_752", "npc_756", "npc_760", "npc_761", "npc_764", "npc_768", "npc_770", "npc_771", "npc_773", "npc_776", "npc_779", "npc_781", "npc_782", "npc_785", "npc_786", "npc_789", "npc_791", "npc_794", "npc_796", "npc_802", "npc_803", "npc_806", "npc_808", "npc_809", "npc_811", "npc_812", "npc_813", "npc_814", "npc_817", "npc_820", "npc_821", "npc_823", "npc_824", "npc_831", "npc_833", "npc_834", "npc_836", "npc_844", "npc_845", "npc_852", "npc_853", "npc_854", "npc_856", "npc_862", "npc_864", "npc_866", "npc_867", "npc_868", "npc_869", "npc_870", "npc_873", "npc_875", "npc_877", "npc_881", "npc_882", "npc_886", "npc_889", "npc_894", "npc_897", "npc_898", "npc_900", "npc_901", "npc_902", "npc_906", "npc_911", "npc_912", "npc_916", "npc_919", "npc_922", "npc_923", "npc_926", "npc_929", "npc_930", "npc_931", "npc_935", "npc_937", "npc_942", "npc_944", "npc_947", "npc_950", "npc_951", "npc_955", "npc_956", "npc_961", "npc_963", "npc_966", "npc_968", "npc_974", "npc_975", "npc_978", "npc_980", "npc_985", "npc_988", "npc_991", "npc_993", "npc_994", "npc_997", "npc_1000", "npc_1001", "npc_1002", "npc_1005", "npc_1007", "npc_1008", "npc_1009", "npc_1012", "npc_1016", "npc_1018", "npc_1030", "npc_1040", "npc_1046", "npc_1049", "npc_1058", "npc_1062", "npc_1067", "npc_1070", "npc_1072", "npc_1075"
  ],
  occ_thug: [
    "npc_16", "npc_21", "npc_23", "npc_25", "npc_35", "npc_39", "npc_49", "npc_57",
    "npc_58", "npc_63", "npc_77", "npc_84", "npc_101", "npc_102", "npc_114", "npc_128",
    "npc_137", "npc_146", "npc_147", "npc_157", "npc_160", "npc_163", "npc_178", "npc_192",
    "npc_203", "npc_204", "npc_213", "npc_214", "npc_216", "npc_218", "npc_226", "npc_246",
    "npc_252", "npc_257", "npc_263", "npc_265", "npc_270", "npc_274", "npc_279", "npc_280",
    "npc_281", "npc_285", "npc_290", "npc_291", "npc_292", "npc_296", "npc_300", "npc_302",
    "npc_307", "npc_309", "npc_313", "npc_323", "npc_327", "npc_329", "npc_332", "npc_333",
    "npc_337", "npc_344", "npc_349", "npc_351", "npc_355", "npc_360", "npc_361", "npc_387",
    "npc_393", "npc_400", "npc_408", "npc_409", "npc_428", "npc_432", "npc_446", "npc_452", "npc_476", "npc_482", "npc_489", "npc_498", "npc_503", "npc_506", "npc_507", "npc_509", "npc_520", "npc_523", "npc_542", "npc_548", "npc_561", "npc_583", "npc_585", "npc_587", "npc_594", "npc_598", "npc_604", "npc_605", "npc_607", "npc_609", "npc_610", "npc_611", "npc_616", "npc_623", "npc_635", "npc_642", "npc_651", "npc_659", "npc_670", "npc_678", "npc_683", "npc_684", "npc_689", "npc_691", "npc_696", "npc_697", "npc_701", "npc_702", "npc_704", "npc_706", "npc_708", "npc_712", "npc_713", "npc_717", "npc_719", "npc_725", "npc_729", "npc_732", "npc_736", "npc_738", "npc_742", "npc_744", "npc_745", "npc_746", "npc_751", "npc_754", "npc_755", "npc_758", "npc_763", "npc_766", "npc_767", "npc_769", "npc_774", "npc_775", "npc_777", "npc_778", "npc_780", "npc_787", "npc_790", "npc_792", "npc_795", "npc_797", "npc_798", "npc_801", "npc_804", "npc_807", "npc_809", "npc_816", "npc_821", "npc_825", "npc_826", "npc_829", "npc_830", "npc_833", "npc_836", "npc_837", "npc_839", "npc_841", "npc_848", "npc_849", "npc_850", "npc_853", "npc_854", "npc_855", "npc_857", "npc_858", "npc_859", "npc_861", "npc_862", "npc_865", "npc_883", "npc_886", "npc_887", "npc_892", "npc_893", "npc_896", "npc_900", "npc_904", "npc_909", "npc_910", "npc_917", "npc_918", "npc_921", "npc_929", "npc_939", "npc_964", "npc_966", "npc_976"
  ],
  occ_bandit: [
    "npc_16", "npc_21", "npc_23", "npc_25", "npc_39", "npc_49", "npc_63", "npc_77",
    "npc_81", "npc_84", "npc_101", "npc_102", "npc_104", "npc_156", "npc_157", "npc_163",
    "npc_178", "npc_192", "npc_204", "npc_213", "npc_216", "npc_218", "npc_225", "npc_246",
    "npc_252", "npc_257", "npc_263", "npc_265", "npc_274", "npc_281", "npc_285", "npc_290",
    "npc_292", "npc_296", "npc_300", "npc_302", "npc_307", "npc_327", "npc_332", "npc_333",
    "npc_351", "npc_355", "npc_408", "npc_409", "npc_446", "npc_482", "npc_506", "npc_697", "npc_701", "npc_702", "npc_704", "npc_708", "npc_713", "npc_717", "npc_719", "npc_725", "npc_729", "npc_736", "npc_738", "npc_744", "npc_745", "npc_746", "npc_774", "npc_778", "npc_779", "npc_780", "npc_790", "npc_793", "npc_795", "npc_799", "npc_804", "npc_816", "npc_821", "npc_829", "npc_830", "npc_833", "npc_836", "npc_837", "npc_853", "npc_854", "npc_855", "npc_858", "npc_861", "npc_886", "npc_887", "npc_888", "npc_920", "npc_921", "npc_964", "npc_976"
  ]
};

// 16 Occupations covering Nobility/Officials + all 4 newly requested ancient livelihood categories
const OCCUPATION_CATALOG = {
  // Noble & Official Core
  occ_noble: { id: "occ_noble", name: "世家公子", category: "世家朝堂", desc: "門閥望族子弟，可結交聯姻、共赴雅宴與互助門庭。" },
  occ_official: { id: "occ_official", name: "朝廷官員", category: "世家朝堂", desc: "身居朝堂或郡縣衙門，掌政令舉薦與朝堂彈劾。" },
  occ_general: { id: "occ_general", name: "軍中武將", category: "世家朝堂", desc: "領兵駐守邊關與郡縣，擅長平叛剿匪與武藝切磋。" },
  // 1. Trade & Supplies
  occ_peddler: { id: "occ_peddler", name: "貨郎／雜貨鋪老闆", category: "交易與物資", desc: "販售平價日常消耗品、低階禮品與基礎藥材，前期提升好感與心情極佳。" },
  occ_pawnbroker: { id: "occ_pawnbroker", name: "當鋪掌櫃", category: "交易與物資", desc: "可典當家產換現救急，亦能低價淘購落魄世家流出的珍稀古玩或秘籍。" },
  occ_broker: { id: "occ_broker", name: "牙人／牙行掌櫃", category: "交易與物資", desc: "負責買賣僕役、男侍、護院與田產商鋪仲介，直接擴充家族人手與產業。" },
  occ_graincloth: { id: "occ_graincloth", name: "米糧行／布莊掌櫃", category: "交易與物資", desc: "受天災戰亂影響物價劇烈波動，可打聽內幕並低買高賣囤積居奇。" },
  // 2. Intelligence & Social
  occ_storyteller: { id: "occ_storyteller", name: "酒樓小二／茶館說書人", category: "情報與社交", desc: "市井八卦集散地，花少銀即可打探朝廷動向、他族秘辛或血仇奇遇線索。" },
  occ_matchmaker: { id: "occ_matchmaker", name: "媒官／男媒人", category: "情報與社交", desc: "專職牽線搭橋，提供各門第適婚名流名單，並大幅減免提親門檻與聘禮。" },
  occ_beggar: { id: "occ_beggar", name: "乞丐／流浪漢", category: "情報與社交", desc: "施捨碎銀或糧草後常得意外情報、藏寶圖碎片，甚至觸發隱世高人傳功奇遇。" },
  // 3. Medical & Divination
  occ_healer: { id: "occ_healer", name: "坐堂郎中／遊方道士", category: "醫療與命理", desc: "醫治疑難傷病、延年益壽，並販售提升受孕機率與安胎補氣之秘方丹藥。" },
  occ_diviner: { id: "occ_diviner", name: "算命先生／風水師", category: "醫療與命理", desc: "為新生兒批命開竅、測算家族運勢，或勘察祖墳宅邸風水永久增加氣運。" },
  // 4. Entertainment & Risk
  occ_gambler: { id: "occ_gambler", name: "賭坊莊家", category: "娛樂與風險", desc: "提供押大小博弈以小博大，但須警惕心志不堅染上賭癮、耗損清譽與家財。" },
  occ_courtesan: { id: "occ_courtesan", name: "青樓花魁／樂師", category: "娛樂與風險", desc: "松竹館絕色清倌與樂師，可聽曲宴飲結交權貴，好感達標更可為其贖身迎入府中。" },
  occ_thug: { id: "occ_thug", name: "地痞無賴／山賊眼線", category: "娛樂與風險", desc: "常於街頭挑釁勒索，考驗武藝、智謀與處事手腕，亦可收買反查黑風寨線索。" },
  occ_bandit: { id: "occ_bandit", name: "山賊／黑風悍匪", category: "娛樂與風險", desc: "盤踞險關山林的亂匪頭目與軍師，與徐氏滅門血案牽扯極深。" }
};

// Specialized abilities rolled randomly for both protagonist and all NPCs (24 distinct talents)
const TALENT_SKILLS = {
  "文章錦繡": { desc: "文才修習 +22%，科舉應試勝算 +6%（初始文才 +5）", stats: { lit: 5 } },
  "劍術通玄": { desc: "武藝修習 +22%，平叛與決鬥戰力 +7（初始武藝 +5）", stats: { mar: 5 } },
  "算無遺策": { desc: "商才修習 +22%，商鋪與農莊收益 +15%（初始商才 +5）", stats: { com: 5 } },
  "杏林妙手": { desc: "擅長醫理，每月自然恢復健康 +3，安胎與月子調養效果倍增", stats: { lit: 3, sch: 3 } },
  "絲竹雅音": { desc: "藝才修習 +22%，雅宴與結交談心好感 +20%（初始藝才 +5）", stats: { art: 5 } },
  "縱橫捭闔": { desc: "計謀修習 +22%，朝堂策論與世家外交說項優勢顯著（初始計謀 +5）", stats: { sch: 5 } },
  "丹青妙筆": { desc: "筆下山水傳神，魅力 +4，外出結交極易獲名流賞識", stats: { art: 4, cha: 4 } },
  "御馬善射": { desc: "跨郡行旅耗時減半，領兵作戰、秋獮圍獵與私兵齊射更強", stats: { mar: 4, luc: 3 } },
  "察言觀色": { desc: "外交走訪、暗探查案與公署理政效率提升，交際好感增幅 +15%", stats: { sch: 4, cha: 4 } },
  "治田能手": { desc: "擅理農桑水利，農莊招佃加速、佃租與糧產 +22%", stats: { com: 5 } },
  "權謀機變": { desc: "辦理衙門差事冒險勝算 +8%，公署理政與政績進境 +15%", stats: { sch: 5, lit: 3 } },
  "溫香調理": { desc: "精於薰香與暖閣調情，歡好默契 +20%，後宅和睦度更穩", stats: { cha: 4, art: 3 } },
  "兵法韜略": { desc: "熟諳孫吳兵法，每月私兵士氣 +2，平叛、圍剿與秋獮戰力額外提升", stats: { mar: 4, sch: 4 } },
  "堪輿營造": { desc: "精於風水土木，修繕府邸與興建封邑銀耗 -12%，每月聲望 +1", stats: { com: 3, sch: 4 } },
  "律法刑名": { desc: "精通大律判詞，科舉與公堂審案勝算 +10%，每月自然消減忌憚 -1", stats: { lit: 4, sch: 4 } },
  "釀酒茶道": { desc: "精研茶經釀藝，商鋪酒坊盈收 +8%，佳節雅約與後宅款客心情更佳", stats: { art: 4, com: 3 } },
  "丹青鑑寶": { desc: "慧眼識古今真贋，跨郡商隊與雅會尋獲藏寶殘片機率 +12%", stats: { art: 4, luc: 3 } },
  "岐黃安胎": { desc: "專精胎息與產後溫補，孕期安胎加倍、滑胎難產風險 -8%，坐月康復加速", stats: { lit: 3, sch: 3 } },
  "暗影追蹤": { desc: "熟習江湖暗記蹤跡，查案線索與暗探勝算 +12%，降低外出遭伏引擄風險", stats: { mar: 3, sch: 5 } },
  "書法金石": { desc: "筆走龍蛇名重士林，文才修習 +18%，每月自然增加清譽 +1", stats: { lit: 5, art: 3 } },
  "百戲伶藝": { desc: "兼通戲曲聲律，藝才修習 +18%，家族戲班與瓦肆酬演收益與聲望 +15%", stats: { art: 5, cha: 3 } },
  "御下持家": { desc: "精於理順中饋奴僕，每月府邸維持費節省 12%，並穩固後宅和睦 +2", stats: { com: 4, sch: 3 } },
  "漕運商脈": { desc: "熟諳九州水陸關津，跨郡商隊安全度 +10%、商鋪與漕運盈收 +10%", stats: { com: 5, luc: 2 } },
  "馴馬飼鷹": { desc: "精於相馬養鷹，圍場狩獵收穫 +15%，跨郡行旅加速且遇匪突圍 +8%", stats: { mar: 4, cha: 2 } }
};

// Innate destinies & rare constitutions (26 distinct gifts)
const INNATE_GIFTS = {
  "文魁轉世": { desc: "天生文星入命，文才進境 +25%，科舉勝算 +8%", effect: { litGrow: 0.25, examBonus: 8 } },
  "武聖轉世": { desc: "筋骨奇佳，武藝進境 +25%，沙場與圍獵戰力顯著提升", effect: { marGrow: 0.25, combatBonus: 12 } },
  "商聖轉世": { desc: "生具貨殖奇才，商鋪與行市獲利 +15%", effect: { comGrow: 0.25, profitBonus: 0.15 } },
  "琴仙轉世": { desc: "風雅絕塵，藝才進境 +25%，宴席與雅集好感 +20%", effect: { artGrow: 0.25, socialBonus: 0.2 } },
  "神機妙算": { desc: "智計過人，暗探查案、商道籌算與策論交鋒優勢顯著", effect: { schGrow: 0.25, clueBonus: 0.2 } },
  "奇骨貫頂": { desc: "天生官相，仕途晉升與政績進境加快 20%", effect: { meritBonus: 0.2 } },
  "貴人之相": { desc: "氣度華貴，每月家族聲望自然增長 +3", effect: { repBonus: 3 } },
  "體有異香": { desc: "肌膚自帶清幽暗香，魅力 +3，極易引動他人愛慕；然幽香遠播難掩，外出與亂世中極易招惹悍匪權貴垂涎窺伺（被擄風險顯著提高，宜備護院暗衛）", effect: { chaBonus: 3, romanceBonus: 0.2, abductRiskMult: 2.4 } },
  "聲如鶯啼": { desc: "語聲清越婉轉，歡好與談心時好感倍增", effect: { romanceBonus: 0.25 } },
  "巧舌如簧": { desc: "擅辭令辯駁，朝堂策論與世家說項勝算 +10%", effect: { debateBonus: 10 } },
  "多子福澤": { desc: "體質溫潤易孕，作為被內射方時懷孕率額外 +5% 且安胎更穩", effect: { pregBonus: 0.05 } },
  "龜年鶴壽": { desc: "氣血綿長，壽元上限額外增加 15 年", effect: { lifespanBonus: 15 } },
  "吉星高照": { desc: "逢凶化吉，幸運 +4，事件、科舉、商隊與尋寶機率檢定額外 +5%", effect: { lucBonus: 4, luckRollBonus: 5 } },
  "玉樹臨風": { desc: "丰神俊朗，魅力 +4，結交世家名士事半功倍", effect: { chaBonus: 4 } },
  "天縱英才": { desc: "悟性通透過人，文才、武藝、商才、藝才四門進境全面 +14%", effect: { allGrow: 0.14 } },
  "冰肌玉骨": { desc: "肌膚勝雪、清姿絕世，魅力 +4、初始艷名 +5，親密與雅約情意增幅顯著", effect: { chaBonus: 4, allureBonus: 5, romanceBonus: 0.15 } },
  "天生媚骨": { desc: "眼波流轉暗含春意，暖閣歡好情動與淫蕩契合增速提升，令伴侶沉醉難拔", effect: { romanceBonus: 0.22, lewdBonus: 1 } },
  "龍章鳳姿": { desc: "儀表堂堂具王佐氣度，每月聲望 +2、清譽 +2，高門提親更易首肯", effect: { repBonus: 2, cleanRepMonthly: 2 } },
  "過目不忘": { desc: "博聞強記過目成誦，文才進境 +22%，科舉與書院考較勝算 +8%", effect: { litGrow: 0.22, examBonus: 8 } },
  "天生神力": { desc: "筋骨神武異於常人，武藝進境 +20%，戰力 +10，每月體力恢復額外 +5", effect: { marGrow: 0.20, combatBonus: 10, staminaRegen: 5 } },
  "百毒不侵": { desc: "氣脈清韌不畏瘴癘，每月健康恢復 +2，外傷與劫傷復原更快", effect: { healthRegen: 2, injuryResist: true } },
  "心如止水": { desc: "臨危不亂心境澄明，初始定力 +5，每月心情平穩且極難染上賭癮", effect: { composureBonus: 5, moodStable: true } },
  "福澤綿長": { desc: "祥瑞護家，幸運 +3，商鋪農莊收益 +8%，孕期滑胎與難產風險 -8%", effect: { lucBonus: 3, profitBonus: 0.08, pregProtect: 8 } },
  "鴻鵠之志": { desc: "志存高遠不甘凡庸，仕途政績與沙場軍功收穫額外提升", effect: { meritBonus: 0.18, militaryBonus: 0.15 } },
  "絕世情種": { desc: "用情至深體貼溫存，每月後宅和睦 +2，歡好與定情好感默契倍增", effect: { romanceBonus: 0.25, harmonyBonus: 2 } },
  "靈心慧眼": { desc: "洞悉幽微善察世情，計謀與理政進境 +20%，暗探查案與反間勝算倍增", effect: { schGrow: 0.20, clueBonus: 0.20 } }
};

// Flaws, frailties & dramatic vices (24 distinct flaws; controllable ones can be reformed in the Ancestral Hall)
const INNATE_FLAWS = {
  "體弱多病": { desc: "幼年受寒體質偏弱，初始健康較低，每月健康恢復 -2，然清瘦惹人憐愛", healthPenalty: 14 },
  "匪傷舊疾": { desc: "戰禍逃難留下刀箭舊傷，開局帶有傷病且每月體力恢復略減", injuryStart: 18 },
  "不善言辭": { desc: "性情木訥寡言，初識登門拜訪好感略減，熟識後誠摯動人", socialPenalty: 2 },
  "揮金如土": { desc: "仍留昔日世家奢靡習慣，每月府邸用度增加 15%，社交魅力略升", upkeepMult: 0.15 },
  "生性多疑": { desc: "歷經變故難以輕信他人，初始計謀 +5，但初識階段好感增長稍慢", schBonus: 5, socialPenalty: 1 },
  "命犯桃花": { desc: "極易捲入紅塵糾葛與後宅醋海風波，主動來信與私會邀約大增", dramaMult: 0.35 },
  "天生反骨": { desc: "桀驁不馴，易遭朝堂清流忌憚，然戰力與膽識額外提升", combatBonus: 8, wantedStart: 10 },
  "愛財如命": { desc: "對黃白之物分毫必較，清譽微降，然商道獲利額外 +10%", profitBonus: 0.10 },
  "痴心偏執": { desc: "獨佔欲偏強，易因多情引動醋意，對深愛之人情意更為熾烈", dramaMult: 0.25 },
  "畏寒心悸": { desc: "冬日氣血易滯，寒冬月份健康與心情微降，亟需暖閣湯池調養", winterPenalty: 4 },
  "氣血偏寒": { desc: "脈象偏涼，作為受孕方時孕期胎象偏弱，需勤服安胎藥靜養防滑胎難產", fetalFragile: true },
  "剛烈易怒": { desc: "性如烈火易與同僚起爭執，武藝進境 +10%，戰敗或受挫時心情波動較大", marGrow: 0.10 },
  "貪戀美色": { desc: "流連風月場所心情與情動大增，也易生爭風吃醋之事", moodBonus: 4 },
  "嗜酒貪杯": { desc: "嗜好醇醪佳釀，每月小耗酒資 12 兩並易生醉夜風流，然小酌微醺心情舒暢", wineCost: 12 },
  "清高傲物": { desc: "自負清流不媚權貴，每月清譽 +1，然初識世家外交好感略降並微招忌憚", cleanRepMonthly: 1, socialPenalty: 1 },
  "優柔寡斷": { desc: "臨事思慮過甚難下決斷，朝堂策論與戰陣稍遜 -5%，然待人寬厚和睦 +1", decisionPenalty: 5 },
  "好勇鬥狠": { desc: "血氣方剛喜與人爭鋒，武藝進境 +12%、決鬥勢猛，然每月微損清譽 -1、忌憚 +1", marGrow: 0.12, combatBonus: 5 },
  "嗜賭成性": { desc: "難抗骰局誘惑，定力不足時每月賭癮微升 +2，須常至宗祠靜心克制", gambleDrift: 2 },
  "多愁善感": { desc: "心思纖細易傷春悲秋，寒冬與逆境心情更易低落，然詞章藝才進境 +12%", artGrow: 0.12 },
  "薄情寡恩": { desc: "心扉冷峭難生深情，愛戀增速 -12%，然臨危初始定力 +5、計謀 +3", composureBonus: 5, schBonus: 3, romancePenalty: 0.12 },
  "招蜂引蝶": { desc: "眉目天生瀲灩引人窺伺，艷名易升且外出遭輕薄與被擄風險提高（宜備護院）", allureMonthly: 1, abductRiskBonus: 8 },
  "舊疾畏勞": { desc: "昔年勞頓傷及根本，每月體力恢復 -5，臨盆難產風險微增，宜多歇息溫補", staminaPenalty: 5 },
  "易孕難掩": { desc: "體質溫軟極易受精成胎（受孕率額外 +12%），歡好或遇險時須慎避意外懷胎", pregBonus: 0.12 },
  "心直口快": { desc: "性子爽利難藏話術，朝堂說項與權謀交鋒 -5%，然市井百姓與故交甚喜其赤誠", debatePenalty: 5 }
};

// Mutually exclusive trait pairs prevented from co-existing on any generated character
const TRAIT_CONFLICT_PAIRS = [
  ["巧舌如簧", "不善言辭"],
  ["龜年鶴壽", "體弱多病"],
  ["多子福澤", "氣血偏寒"],
  ["易孕難掩", "氣血偏寒"],
  ["心如止水", "剛烈易怒"],
  ["心如止水", "多愁善感"],
  ["心如止水", "嗜賭成性"],
  ["絕世情種", "薄情寡恩"],
  ["天生神力", "體弱多病"],
  ["天生神力", "舊疾畏勞"],
  ["百毒不侵", "體弱多病"],
  ["神機妙算", "優柔寡斷"],
  ["好勇鬥狠", "優柔寡斷"],
  ["權謀機變", "心直口快"],
  ["靈心慧眼", "心直口快"],
  ["算無遺策", "揮金如土"],
  ["商聖轉世", "揮金如土"],
  ["御下持家", "揮金如土"],
  ["龍章鳳姿", "天生反骨"],
  ["清高傲物", "貪戀美色"],
  ["清高傲物", "愛財如命"]
];

const TRAIT_CATALOG = Object.assign({}, TALENT_SKILLS, INNATE_GIFTS, INNATE_FLAWS, {
  "忍辱負重": { desc: "歷經滅門之痛而心志堅毅，逆境中查案與修習更專注" },
  "春風得意": { desc: "近期喜事臨門，心情持續回升", temp: true },
  "痛心入骨": { desc: "痛失摯愛或親族，心境沉重", temp: true }
});

const CG_BANNERS = {
  mansion: "assets/cg_ruined_mansion.jpg",
  mansion_courtyard: "assets/cg_mansion_courtyard.jpg",
  mansion_fortress: "assets/cg_mansion_fortress.jpg",
  mansion_palace: "assets/cg_mansion_palace.jpg",
  court: "assets/cg_imperial_court.jpg",
  chamber: "assets/cg_warm_chamber.jpg",
  war: "assets/cg_war_bandit.jpg",
  market: "assets/cg_market_night.jpg",
  spring: "assets/cg_hot_spring.jpg",
  ancestral: "assets/cg_ancestral_hall.jpg",
  study: "assets/cg_study_library.jpg",
  chaos: "assets/cg_chaotic_road.jpg",
  official_county: "assets/cg_official_county.jpg",
  official_prefect: "assets/cg_official_prefect.jpg",
  official_chancellor: "assets/cg_official_chancellor.jpg",
  other_official: "assets/cg_other_official_study.jpg",
  corrupt_banquet: "assets/cg_corrupt_official_banquet.jpg",
  clan_summit: "assets/cg_clan_summit.jpg",
  tax_street: "assets/cg_chaotic_tax_street.jpg",
  edict_gate: "assets/cg_imperial_edict_gate.jpg",
  farm_harvest: "assets/cg_farm_harvest.jpg",
  garden_banquet: "assets/cg_garden_banquet.jpg",
  ancestral_tomb: "assets/cg_ancestral_tomb.jpg",
  canal_caravan: "assets/cg_canal_caravan.jpg",
  academy_courtyard: "assets/cg_academy_courtyard.jpg",
  hunting_ground: "assets/cg_hunting_ground.jpg",
  teahouse_salon: "assets/cg_teahouse_salon.jpg",
  fief_stronghold: "assets/cg_fief_stronghold.jpg",
  jingbao_press: "assets/cg_jingbao_press.jpg",
  opera_playhouse: "assets/cg_opera_playhouse.jpg",
  steamer_wharf: "assets/cg_steamer_wharf.jpg",
  exam_hall: "assets/cg_exam_hall.jpg",
  apothecary_hall: "assets/cg_apothecary_hall.jpg",
  festival_lantern: "assets/cg_festival_lantern.jpg",
  wedding_banquet: "assets/cg_wedding_banquet.jpg",
  sworn_oath: "assets/cg_sworn_oath.jpg",
  fullmoon_feast: "assets/cg_fullmoon_feast.jpg",
  captive_chamber: "assets/cg_captive_chamber.jpg",
  secret_pavilion: "assets/cg_secret_pavilion.jpg",
  night_raid: "assets/cg_night_raid.jpg",
  np_chamber: "assets/cg_np_silk_chamber.jpg"
};

// Chaotic-era clan household stances switchable once per month
const CLAN_STANCES = [
  { id: "stance_open", name: "門庭若市 · 廣結風流", desc: "廣交九州名流與商賈，拜訪、雅約與歡好情意增幅 +10%，紅塵交遊暢行無阻。" },
  { id: "stance_martial", name: "塢堡戒嚴 · 枕戈待旦", desc: "亂世閉堡巡防，流寇夜劫機率減半，戰陣與遇劫突圍勝算 +8%、月增私兵士氣 +4（心情微降 -2）。" },
  { id: "stance_strict", name: "嚴明家法 · 清流守禮", desc: "整肅門風家規，每月額外增清譽 +3、後宅和睦 +4，科舉勝算 +6%，減輕族中風波損耗。" }
];

const PREFECTURES = [
  {
    id: "pref_capital", name: "洛京", subtitle: "五季殘都 · 中原更迭",
    counties: ["洛陽左廂", "洛陽右廂", "朱雀坊", "西市", "國子監"],
    x: 455, y: 185, status: "朝廷治下", rebelPower: 0, banditLevel: 1,
    specialty: "玉器", landmark: "太學文廟", agri: 74, comm: 94, sec: 84,
    neighbors: ["pref_sanchuan", "pref_taiyuan", "pref_chenliu"],
    desc: "五季亂世中原殘都，數十年數易其主，六部衙門與各方節度使駐京探馬雲集，權謀殺機四伏。"
  },
  {
    id: "pref_nanjun", name: "南郡", subtitle: "荊南要衝 · 諸藩必爭",
    counties: ["江陵", "襄樊", "宜城", "臨沮", "夷陵", "華容"],
    x: 450, y: 315, status: "匪患肆虐", rebelPower: 42, banditLevel: 4,
    specialty: "茶葉", landmark: "武侯遺祠", agri: 74, comm: 68, sec: 40,
    neighbors: ["pref_sanchuan", "pref_shu", "pref_changsha", "pref_danyang"],
    desc: "夾在南北強藩之間的荊襄咽喉，亂軍過境、流民成群，黑風寨流寇與潰兵頻頻劫掠商道。"
  },
  {
    id: "pref_sanchuan", name: "三川郡", subtitle: "汴洛腹地 · 梁晉古戰場",
    counties: ["汴州", "滎陽", "原武", "陽武", "新鄭", "宜陽"],
    x: 445, y: 245, status: "朝廷治下", rebelPower: 22, banditLevel: 2,
    specialty: "精鐵", landmark: "老君山", agri: 78, comm: 76, sec: 66,
    neighbors: ["pref_capital", "pref_chenliu", "pref_nanjun", "pref_taiyuan"],
    desc: "汴洛爭鋒的兵家必爭之地，節度使藩鎮林立、大軍常年對峙，乃武將以軍功封侯拜將之所。"
  },
  {
    id: "pref_chenliu", name: "陳留郡", subtitle: "衣冠舊族 · 塢堡名邦",
    counties: ["長垣", "濟陽", "成武", "襄邑", "寧陵", "封丘"],
    x: 545, y: 240, status: "朝廷治下", rebelPower: 18, banditLevel: 2,
    specialty: "古籍", landmark: "陳留書院", agri: 82, comm: 80, sec: 74,
    neighbors: ["pref_capital", "pref_sanchuan", "pref_guangling", "pref_danyang"],
    desc: "自永嘉亂世延續至今的百年清流門閥聚居地，各家皆築塢堡私兵以護典籍文脈。"
  },
  {
    id: "pref_danyang", name: "丹陽郡", subtitle: "衣冠南渡 · 江南文藩",
    counties: ["秣陵", "建康", "江寧", "江乘", "溧陽", "永世"],
    x: 635, y: 310, status: "朝廷治下", rebelPower: 10, banditLevel: 1,
    specialty: "絲綢", landmark: "秦淮畫舫", agri: 84, comm: 92, sec: 84,
    neighbors: ["pref_chenliu", "pref_guangling", "pref_kuaiji", "pref_nanjun", "pref_changsha"],
    desc: "衣冠南渡後的偏安金粉都會，北地士族避禍匯聚於此，秦淮畫舫與松竹館夜夜笙歌。"
  },
  {
    id: "pref_guangling", name: "廣陵郡", subtitle: "淮南鹽藩 · 漕運鉅富",
    counties: ["江都", "平安", "射陽", "海陵"],
    x: 690, y: 255, status: "朝廷治下", rebelPower: 14, banditLevel: 2,
    specialty: "官鹽", landmark: "瘦西湖", agri: 76, comm: 95, sec: 78,
    neighbors: ["pref_chenliu", "pref_danyang", "pref_kuaiji"],
    desc: "淮南強藩控制下的南北漕運樞紐，鹽鐵錢莊遍布長街，南北商隊與細作絡繹不絕。"
  },
  {
    id: "pref_kuaiji", name: "會稽郡", subtitle: "吳越清嘉 · 醫文避世",
    counties: ["山陰", "曲阿", "松江", "餘暨"],
    x: 720, y: 355, status: "朝廷治下", rebelPower: 14, banditLevel: 2,
    specialty: "名酒", landmark: "西湖雷峰塔", agri: 80, comm: 86, sec: 82,
    neighbors: ["pref_danyang", "pref_guangling", "pref_changsha", "pref_nanhai"],
    desc: "吳越偏安之地，蘭亭曲水、保境安民，眾多避禍南渡的名醫與隱士高人隱居於此。"
  },
  {
    id: "pref_changsha", name: "長沙郡", subtitle: "瀟湘楚藩 · 匪巢隱伏",
    counties: ["湘縣", "零陵", "益陽", "衡山", "廬陵", "桂陽"],
    x: 540, y: 380, status: "叛軍割據", rebelPower: 68, banditLevel: 5,
    specialty: "藥材", landmark: "岳麓書院", agri: 72, comm: 66, sec: 34,
    neighbors: ["pref_nanjun", "pref_danyang", "pref_kuaiji", "pref_nanhai", "pref_yizhou"],
    desc: "湘楚割據之地，藩鎮濫鑄鉛鐵劣錢民不聊生，深山更藏匿當年血洗世家車隊的黑風匪首。"
  },
  {
    id: "pref_taiyuan", name: "太原郡", subtitle: "河東晉鎮 · 胡漢鐵騎",
    counties: ["晉陽", "大陵", "九原", "石城", "陽曲", "盂縣"],
    x: 425, y: 115, status: "匪患肆虐", rebelPower: 55, banditLevel: 4,
    specialty: "精鐵", landmark: "蒙山大佛", agri: 62, comm: 64, sec: 55,
    neighbors: ["pref_capital", "pref_sanchuan"],
    desc: "五代河東雄藩與北疆胡漢雜居重鎮，沙陀鐵騎與玄甲精兵橫行朔漠，崇尚武力與軍功。"
  },
  {
    id: "pref_shu", name: "蜀郡", subtitle: "天府蜀藩 · 群山割據",
    counties: ["成都", "邛崍", "郫縣", "什邡", "綿竹", "新都"],
    x: 270, y: 315, status: "朝廷治下", rebelPower: 22, banditLevel: 2,
    specialty: "絲綢", landmark: "錦官武侯祠", agri: 90, comm: 82, sec: 76,
    neighbors: ["pref_nanjun", "pref_yizhou", "pref_yunnan"],
    desc: "四塞險固的天府之國，中原板蕩而蜀中獨安，錦繡織造與茶馬互市冠絕西南。"
  },
  {
    id: "pref_yizhou", name: "益州郡", subtitle: "西南強部 · 奇藥瘴林",
    counties: ["滇池", "連然", "谷昌", "南安", "勝休"],
    x: 295, y: 415, status: "叛軍割據", rebelPower: 62, banditLevel: 4,
    specialty: "藥材", landmark: "五華樓", agri: 66, comm: 60, sec: 38,
    neighbors: ["pref_shu", "pref_yunnan", "pref_changsha", "pref_nanhai"],
    desc: "十六國以降西南豪酋與流亡漢民雜居之地，奇藥秘毒與割據武裝暗中角力。"
  },
  {
    id: "pref_nanhai", name: "南海郡", subtitle: "嶺南漢藩 · 海舶珠玉",
    counties: ["番禺", "四會", "陽山", "龍川", "揭嶺", "羅陽"],
    x: 590, y: 460, status: "朝廷治下", rebelPower: 20, banditLevel: 2,
    specialty: "玉器", landmark: "南海天后宮", agri: 74, comm: 90, sec: 74,
    neighbors: ["pref_changsha", "pref_kuaiji", "pref_yizhou"],
    desc: "嶺南割據海藩，番舶胡商雲集、明珠異香堆積如山，偏隅海貿利厚無雙。"
  },
  {
    id: "pref_yunnan", name: "雲南郡", subtitle: "蒼山南詔 · 邊陲異邦",
    counties: ["葉榆", "永寧", "遂久", "雲平", "弄棟"],
    x: 175, y: 445, status: "叛軍割據", rebelPower: 75, banditLevel: 5,
    specialty: "玉器", landmark: "洱海風月閣", agri: 60, comm: 55, sec: 32,
    neighbors: ["pref_shu", "pref_yizhou"],
    desc: "山高皇帝遠的西南邊陲異邦勢力，流寇與割據部族盤踞，唯有強軍方能平定。"
  }
];

const RIVAL_CLANS = [
  { id: "clan_sur_001", name: "草摩家族", surname: "草摩", tier: "顯赫望族", prefId: "pref_capital", relation: 0, power: 96, specialty: "朝堂清流" },
  { id: "clan_sur_002", name: "李氏家族", surname: "李", tier: "顯赫望族", prefId: "pref_guangling", relation: 0, power: 96, specialty: "朝堂清流" },
  { id: "clan_sur_003", name: "夏氏家族", surname: "夏", tier: "顯赫望族", prefId: "pref_sanchuan", relation: 0, power: 96, specialty: "門閥世襲" },
  { id: "clan_sur_004", name: "藤原家族", surname: "藤原", tier: "顯赫望族", prefId: "pref_chenliu", relation: 0, power: 96, specialty: "朝堂清流" },
  { id: "clan_sur_005", name: "源氏家族", surname: "源", tier: "百年門閥", prefId: "pref_capital", relation: 0, power: 89, specialty: "邊鎮武勳" },
  { id: "clan_sur_006", name: "楊氏家族", surname: "楊", tier: "百年門閥", prefId: "pref_capital", relation: 0, power: 96, specialty: "朝堂清流" },
  { id: "clan_sur_007", name: "祇王家族", surname: "祇王", tier: "百年門閥", prefId: "pref_capital", relation: 0, power: 96, specialty: "岐黃醫道" },
  { id: "clan_sur_008", name: "黎氏家族", surname: "黎", tier: "百年門閥", prefId: "pref_kuaiji", relation: 0, power: 94, specialty: "岐黃醫道" },
  { id: "clan_sur_009", name: "宣氏家族", surname: "宣", tier: "百年門閥", prefId: "pref_capital", relation: 0, power: 92, specialty: "朝堂清流" },
  { id: "clan_sur_010", name: "沈氏家族", surname: "沈", tier: "百年門閥", prefId: "pref_nanjun", relation: 0, power: 91, specialty: "邊鎮武勳" },
  { id: "clan_sur_011", name: "馬氏家族", surname: "馬", tier: "百年門閥", prefId: "pref_taiyuan", relation: 0, power: 91, specialty: "邊鎮武勳" },
  { id: "clan_sur_012", name: "溫氏家族", surname: "溫", tier: "百年門閥", prefId: "pref_guangling", relation: 0, power: 89, specialty: "牙行商路" },
  { id: "clan_sur_013", name: "洛威爾家族", surname: "洛威爾", tier: "百年門閥", prefId: "pref_nanjun", relation: 0, power: 88, specialty: "朝堂清流" },
  { id: "clan_sur_014", name: "王氏家族", surname: "王", tier: "百年門閥", prefId: "pref_kuaiji", relation: 0, power: 88, specialty: "邊鎮武勳" },
  { id: "clan_sur_015", name: "橘氏家族", surname: "橘", tier: "百年門閥", prefId: "pref_guangling", relation: 0, power: 86, specialty: "邊鎮武勳" },
  { id: "clan_sur_016", name: "左氏家族", surname: "左", tier: "百年門閥", prefId: "pref_capital", relation: 0, power: 82, specialty: "朝堂清流" },
  { id: "clan_sur_017", name: "平氏家族", surname: "平", tier: "百年門閥", prefId: "pref_taiyuan", relation: 0, power: 80, specialty: "邊鎮武勳" },
  { id: "clan_sur_018", name: "不列顛尼亞家族", surname: "不列顛尼亞", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 90, specialty: "朝堂清流" },
  { id: "clan_sur_019", name: "克洛斯桀利亞家族", surname: "克洛斯桀利亞", tier: "世家望族", prefId: "pref_guangling", relation: 0, power: 90, specialty: "邊鎮武勳" },
  { id: "clan_sur_020", name: "澀谷家族", surname: "澀谷", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 90, specialty: "門閥世襲" },
  { id: "clan_sur_021", name: "紫氏家族", surname: "紫", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 90, specialty: "門閥世襲" },
  { id: "clan_sur_022", name: "小松家族", surname: "小松", tier: "世家望族", prefId: "pref_guangling", relation: 0, power: 89, specialty: "朝堂清流" },
  { id: "clan_sur_023", name: "日向家族", surname: "日向", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 89, specialty: "邊鎮武勳" },
  { id: "clan_sur_024", name: "蘭佩洛基家族", surname: "蘭佩洛基", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 89, specialty: "朝堂清流" },
  { id: "clan_sur_025", name: "佛羅斯特家族", surname: "佛羅斯特", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 87, specialty: "朝堂清流" },
  { id: "clan_sur_026", name: "劉氏家族", surname: "劉", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 87, specialty: "門閥世襲" },
  { id: "clan_sur_027", name: "宇智波家族", surname: "宇智波", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 87, specialty: "門閥世襲" },
  { id: "clan_sur_028", name: "張氏家族", surname: "張", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 87, specialty: "邊鎮武勳" },
  { id: "clan_sur_029", name: "艾力克家族", surname: "艾力克", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 87, specialty: "玄學堪輿" },
  { id: "clan_sur_030", name: "近藤家族", surname: "近藤", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 87, specialty: "邊鎮武勳" },
  { id: "clan_sur_031", name: "一之瀨家族", surname: "一之瀨", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 86, specialty: "門閥世襲" },
  { id: "clan_sur_032", name: "相樂家族", surname: "相樂", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 86, specialty: "江湖暗線" },
  { id: "clan_sur_033", name: "艾爾巴雷亞家族", surname: "艾爾巴雷亞", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 86, specialty: "門閥世襲" },
  { id: "clan_sur_034", name: "西園寺家族", surname: "西園寺", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 86, specialty: "朝堂清流" },
  { id: "clan_sur_035", name: "辰石家族", surname: "辰石", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 86, specialty: "門閥世襲" },
  { id: "clan_sur_036", name: "里見家族", surname: "里見", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 86, specialty: "朝堂清流" },
  { id: "clan_sur_037", name: "方氏家族", surname: "方", tier: "世家望族", prefId: "pref_kuaiji", relation: 0, power: 85, specialty: "門閥世襲" },
  { id: "clan_sur_038", name: "燕氏家族", surname: "燕", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 85, specialty: "邊鎮武勳" },
  { id: "clan_sur_039", name: "丹羽家族", surname: "丹羽", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_040", name: "冰室家族", surname: "冰室", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_041", name: "布萊特家族", surname: "布萊特", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_042", name: "常陸院家族", surname: "常陸院", tier: "世家望族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_043", name: "草薙家族", surname: "草薙", tier: "世家望族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "牙行商路" },
  { id: "clan_sur_044", name: "蘭氏家族", surname: "蘭", tier: "世家望族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_045", name: "安藤家族", surname: "安藤", tier: "世家望族", prefId: "pref_shu", relation: 0, power: 83, specialty: "邊鎮武勳" },
  { id: "clan_sur_046", name: "布蘭修坦家族", surname: "布蘭修坦", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 83, specialty: "門閥世襲" },
  { id: "clan_sur_047", name: "桐原家族", surname: "桐原", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 83, specialty: "門閥世襲" },
  { id: "clan_sur_048", name: "藍氏家族", surname: "藍", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 83, specialty: "門閥世襲" },
  { id: "clan_sur_049", name: "凌氏家族", surname: "凌", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 82, specialty: "江湖暗線" },
  { id: "clan_sur_050", name: "蘇氏家族", surname: "蘇", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 82, specialty: "千門博弈" },
  { id: "clan_sur_051", name: "陸氏家族", surname: "陸", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 82, specialty: "門閥世襲" },
  { id: "clan_sur_052", name: "加加良家族", surname: "加加良", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_053", name: "慕容家族", surname: "慕容", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_054", name: "杜氏家族", surname: "杜", tier: "世家望族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_055", name: "白氏家族", surname: "白", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_056", name: "花氏家族", surname: "花", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "姻緣媒妁" },
  { id: "clan_sur_057", name: "貝洛內家族", surname: "貝洛內", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_058", name: "犬塚家族", surname: "犬塚", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 80, specialty: "邊鎮武勳" },
  { id: "clan_sur_059", name: "范德爾家族", surname: "范德爾", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 80, specialty: "邊鎮武勳" },
  { id: "clan_sur_060", name: "葛城家族", surname: "葛城", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 80, specialty: "邊鎮武勳" },
  { id: "clan_sur_061", name: "韓氏家族", surname: "韓", tier: "世家望族", prefId: "pref_yizhou", relation: 0, power: 80, specialty: "岐黃醫道" },
  { id: "clan_sur_062", name: "佐伯家族", surname: "佐伯", tier: "世家望族", prefId: "pref_nanhai", relation: 0, power: 78, specialty: "漕運貨殖" },
  { id: "clan_sur_063", name: "天宮家族", surname: "天宮", tier: "世家望族", prefId: "pref_yizhou", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_064", name: "姜氏家族", surname: "姜", tier: "世家望族", prefId: "pref_changsha", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_065", name: "景氏家族", surname: "景", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 78, specialty: "典當錢莊" },
  { id: "clan_sur_066", name: "牙琉家族", surname: "牙琉", tier: "世家望族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_067", name: "秦氏家族", surname: "秦", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 78, specialty: "典當錢莊" },
  { id: "clan_sur_068", name: "茶氏家族", surname: "茶", tier: "世家望族", prefId: "pref_changsha", relation: 0, power: 78, specialty: "山澤豪強" },
  { id: "clan_sur_069", name: "壬生家族", surname: "壬生", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 77, specialty: "門閥世襲" },
  { id: "clan_sur_070", name: "如月家族", surname: "如月", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 77, specialty: "門閥世襲" },
  { id: "clan_sur_071", name: "明月家族", surname: "明月", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 77, specialty: "邊鎮武勳" },
  { id: "clan_sur_072", name: "有川家族", surname: "有川", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 77, specialty: "邊鎮武勳" },
  { id: "clan_sur_073", name: "葉氏家族", surname: "葉", tier: "世家望族", prefId: "pref_changsha", relation: 0, power: 77, specialty: "坊市貨通" },
  { id: "clan_sur_074", name: "七海家族", surname: "七海", tier: "世家望族", prefId: "pref_kuaiji", relation: 0, power: 76, specialty: "絲竹清韻" },
  { id: "clan_sur_075", name: "天野家族", surname: "天野", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 75, specialty: "玄學堪輿" },
  { id: "clan_sur_076", name: "成步堂家族", surname: "成步堂", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_077", name: "班寧斯家族", surname: "班寧斯", tier: "世家望族", prefId: "pref_nanjun", relation: 0, power: 74, specialty: "朝堂清流" },
  { id: "clan_sur_078", name: "雲氏家族", surname: "雲", tier: "世家望族", prefId: "pref_sanchuan", relation: 0, power: 74, specialty: "邊鎮武勳" },
  { id: "clan_sur_079", name: "安倍家族", surname: "安倍", tier: "世家望族", prefId: "pref_shu", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_080", name: "雷維家族", surname: "雷維", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_081", name: "高氏家族", surname: "高", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_082", name: "季氏家族", surname: "季", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_083", name: "水嶋家族", surname: "水嶋", tier: "世家望族", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_084", name: "文氏家族", surname: "文", tier: "世家望族", prefId: "pref_danyang", relation: 0, power: 66, specialty: "朝堂清流" },
  { id: "clan_sur_085", name: "久堂家族", surname: "久堂", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_086", name: "乍氏家族", surname: "乍", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_087", name: "伊佐那家族", surname: "伊佐那", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_088", name: "克休里那達家族", surname: "克休里那達", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_089", name: "克萊斯特家族", surname: "克萊斯特", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_090", name: "匹斯克拉福特家族", surname: "匹斯克拉福特", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_091", name: "史密斯家族", surname: "史密斯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_092", name: "吉爾菲艾斯家族", surname: "吉爾菲艾斯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_093", name: "周防家族", surname: "周防", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "千門博弈" },
  { id: "clan_sur_094", name: "地場家族", surname: "地場", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_095", name: "大和家族", surname: "大和", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_096", name: "奧貝斯坦家族", surname: "奧貝斯坦", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_097", name: "姆魯西利家族", surname: "姆魯西利", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_098", name: "威拉家族", surname: "威拉", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_099", name: "宗像家族", surname: "宗像", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_100", name: "察拉家族", surname: "察拉", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_101", name: "志志雄家族", surname: "志志雄", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "千門博弈" },
  { id: "clan_sur_102", name: "拉吉奈家族", surname: "拉吉奈", tier: "名門世族", prefId: "pref_nanhai", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_103", name: "拉美西斯家族", surname: "拉美西斯", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_104", name: "拉齊薩爾家族", surname: "拉齊薩爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_105", name: "日渡家族", surname: "日渡", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_106", name: "村田家族", surname: "村田", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_107", name: "杜蘭達爾家族", surname: "杜蘭達爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_108", name: "槙島家族", surname: "槙島", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "文壇雅藝" },
  { id: "clan_sur_109", name: "樞木家族", surname: "樞木", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_110", name: "櫻野家族", surname: "櫻野", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_111", name: "比古家族", surname: "比古", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_112", name: "比雷費爾特家族", surname: "比雷費爾特", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_113", name: "沃克家族", surname: "沃克", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_114", name: "沃爾特爾家族", surname: "沃爾特爾", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_115", name: "渚氏家族", surname: "渚", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_116", name: "溫拿家族", surname: "溫拿", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_117", name: "狡嚙家族", surname: "狡嚙", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_118", name: "玖蘭家族", surname: "玖蘭", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_119", name: "的場家族", surname: "的場", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_120", name: "皆城家族", surname: "皆城", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_121", name: "真壁家族", surname: "真壁", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_122", name: "神田家族", surname: "神田", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_123", name: "米達麥亞家族", surname: "米達麥亞", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_124", name: "緋村家族", surname: "緋村", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_125", name: "羅嚴克拉姆家族", surname: "羅嚴克拉姆", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_126", name: "羅嚴塔爾家族", surname: "羅嚴塔爾", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_127", name: "耶卡家族", surname: "耶卡", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_128", name: "芹生家族", surname: "芹生", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_129", name: "若宮家族", surname: "若宮", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_130", name: "華氏家族", surname: "華", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_131", name: "蒙氏家族", surname: "蒙", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_132", name: "蒙其家族", surname: "蒙其", tier: "名門世族", prefId: "pref_nanhai", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_133", name: "阿路馬克家族", surname: "阿路馬克", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_134", name: "須王家族", surname: "須王", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "門閥世襲" },
  { id: "clan_sur_135", name: "馬吉斯家族", surname: "馬吉斯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "邊鎮武勳" },
  { id: "clan_sur_136", name: "馬斯坦古家族", surname: "馬斯坦古", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 84, specialty: "朝堂清流" },
  { id: "clan_sur_137", name: "高杉家族", surname: "高杉", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 84, specialty: "千門博弈" },
  { id: "clan_sur_138", name: "高里家族", surname: "高里", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 84, specialty: "玄學堪輿" },
  { id: "clan_sur_139", name: "一乘寺家族", surname: "一乘寺", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_140", name: "一條家族", surname: "一條", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_141", name: "乃木家族", surname: "乃木", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_142", name: "亞典波羅家族", surname: "亞典波羅", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_143", name: "亞爾諾家族", surname: "亞爾諾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_144", name: "亞諾爾家族", surname: "亞諾爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_145", name: "伊伯拉希姆家族", surname: "伊伯拉希姆", tier: "名門世族", prefId: "pref_nanhai", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_146", name: "伊格納多夫家族", surname: "伊格納多夫", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_147", name: "佛羅萊特家族", surname: "佛羅萊特", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_148", name: "修葛奈達家族", surname: "修葛奈達", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_149", name: "八神家族", surname: "八神", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_150", name: "六道家族", surname: "六道", tier: "名門世族", prefId: "pref_changsha", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_151", name: "凱斯勒家族", surname: "凱斯勒", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_152", name: "加納家族", surname: "加納", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_153", name: "卡布列夫家族", surname: "卡布列夫", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_154", name: "卡文迪許家族", surname: "卡文迪許", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "牙行商路" },
  { id: "clan_sur_155", name: "厄德家族", surname: "厄德", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_156", name: "叢雨家族", surname: "叢雨", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_157", name: "史氏家族", surname: "史", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_158", name: "史特拉托斯家族", surname: "史特拉托斯", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_159", name: "司狼家族", surname: "司狼", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_160", name: "名取家族", surname: "名取", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_161", name: "吳羽家族", surname: "吳羽", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_162", name: "哈圖希里斯家族", surname: "哈圖希里斯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_163", name: "唯氏家族", surname: "唯", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_164", name: "四乃森家族", surname: "四乃森", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_165", name: "土方家族", surname: "土方", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_166", name: "埴之塚家族", surname: "埴之塚", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_167", name: "塔矢家族", surname: "塔矢", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_168", name: "塞耶家族", surname: "塞耶", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_169", name: "夏目家族", surname: "夏目", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_170", name: "夜刀神家族", surname: "夜刀神", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_171", name: "天之橋家族", surname: "天之橋", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "典當錢莊" },
  { id: "clan_sur_172", name: "威斯坦弗斯家族", surname: "威斯坦弗斯", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_173", name: "孫氏家族", surname: "孫", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_174", name: "宜野座家族", surname: "宜野座", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_175", name: "巴里路家族", surname: "巴里路", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_176", name: "布拉加家族", surname: "布拉加", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_177", name: "希瓦艾什家族", surname: "希瓦艾什", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "漕運貨殖" },
  { id: "clan_sur_178", name: "慎導家族", surname: "慎導", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_179", name: "拜因貝爾格家族", surname: "拜因貝爾格", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_180", name: "敏茲家族", surname: "敏茲", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "文壇雅藝" },
  { id: "clan_sur_181", name: "朗海姆家族", surname: "朗海姆", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_182", name: "朱氏家族", surname: "朱", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_183", name: "柊澤家族", surname: "柊澤", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_184", name: "桂氏家族", surname: "桂", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_185", name: "桃生家族", surname: "桃生", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_186", name: "櫻塚家族", surname: "櫻塚", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "岐黃醫道" },
  { id: "clan_sur_187", name: "殿內家族", surname: "殿內", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_188", name: "比喬家族", surname: "比喬", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_189", name: "毛利家族", surname: "毛利", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "牙行商路" },
  { id: "clan_sur_190", name: "沃爾坎家族", surname: "沃爾坎", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_191", name: "沙亞特家族", surname: "沙亞特", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_192", name: "沙魯瑪家族", surname: "沙魯瑪", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_193", name: "海德維希家族", surname: "海德維希", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_194", name: "澤田家族", surname: "澤田", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_195", name: "焦耳家族", surname: "焦耳", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_196", name: "狄蘭迪家族", surname: "狄蘭迪", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_197", name: "畢典菲爾特家族", surname: "畢典菲爾特", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_198", name: "白洲家族", surname: "白洲", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_199", name: "皇氏家族", surname: "皇", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_200", name: "皮亞修秀里家族", surname: "皮亞修秀里", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_201", name: "石田家族", surname: "石田", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_202", name: "碓冰家族", surname: "碓冰", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_203", name: "神命家族", surname: "神命", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_204", name: "秋月家族", surname: "秋月", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_205", name: "羅亞諾克家族", surname: "羅亞諾克", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_206", name: "羅波斯家族", surname: "羅波斯", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_207", name: "羅羅亞家族", surname: "羅羅亞", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_208", name: "莫羅家族", surname: "莫羅", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "千門博弈" },
  { id: "clan_sur_209", name: "葉卡家族", surname: "葉卡", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_210", name: "蓬萊家族", surname: "蓬萊", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_211", name: "蓮城家族", surname: "蓮城", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_212", name: "諾提拉斯家族", surname: "諾提拉斯", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_213", name: "野田家族", surname: "野田", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_214", name: "銛之塚家族", surname: "銛之塚", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_215", name: "錐生家族", surname: "錐生", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_216", name: "阿卡曼家族", surname: "阿卡曼", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_217", name: "降織家族", surname: "降織", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 81, specialty: "文壇雅藝" },
  { id: "clan_sur_218", name: "雲雀家族", surname: "雲雀", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_219", name: "青辛家族", surname: "青辛", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_220", name: "須鄉家族", surname: "須鄉", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 81, specialty: "邊鎮武勳" },
  { id: "clan_sur_221", name: "馬爾梅拉德家族", surname: "馬爾梅拉德", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "門閥世襲" },
  { id: "clan_sur_222", name: "駁氏家族", surname: "駁", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_223", name: "鳳氏家族", surname: "鳳", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "牙行商路" },
  { id: "clan_sur_224", name: "鳴海家族", surname: "鳴海", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 81, specialty: "絲竹清韻" },
  { id: "clan_sur_225", name: "鶴木家族", surname: "鶴木", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "牙行商路" },
  { id: "clan_sur_226", name: "鹿矛圍家族", surname: "鹿矛圍", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 81, specialty: "玄學堪輿" },
  { id: "clan_sur_227", name: "黑川家族", surname: "黑川", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 81, specialty: "朝堂清流" },
  { id: "clan_sur_228", name: "五道家族", surname: "五道", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_229", name: "亞魯雷特家族", surname: "亞魯雷特", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_230", name: "伊角家族", surname: "伊角", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_231", name: "伏見家族", surname: "伏見", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_232", name: "佐沃特家族", surname: "佐沃特", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_233", name: "傑克特家族", surname: "傑克特", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_234", name: "入江家族", surname: "入江", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_235", name: "八重垣家族", surname: "八重垣", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_236", name: "其扇家族", surname: "其扇", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_237", name: "冥加家族", surname: "冥加", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_238", name: "出雲家族", surname: "出雲", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_239", name: "吉羅家族", surname: "吉羅", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_240", name: "吉良國家族", surname: "吉良國", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_241", name: "哈普提茲姆家族", surname: "哈普提茲姆", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_242", name: "園生家族", surname: "園生", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "文壇雅藝" },
  { id: "clan_sur_243", name: "城戶家族", surname: "城戶", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "岐黃醫道" },
  { id: "clan_sur_244", name: "大氣家族", surname: "大氣", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_245", name: "天草家族", surname: "天草", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_246", name: "奧爾托拉尼家族", surname: "奧爾托拉尼", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "典當錢莊" },
  { id: "clan_sur_247", name: "安特萊希家族", surname: "安特萊希", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_248", name: "尾崎家族", surname: "尾崎", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_249", name: "岬氏家族", surname: "岬", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "岐黃醫道" },
  { id: "clan_sur_250", name: "巫氏家族", surname: "巫", tier: "名門世族", prefId: "pref_changsha", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_251", name: "巴舒克娃家族", surname: "巴舒克娃", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_252", name: "布爾本·德爾·蒙特家族", surname: "布爾本·德爾·蒙特", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "千門博弈" },
  { id: "clan_sur_253", name: "庫羅伊斯家族", surname: "庫羅伊斯", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "典當錢莊" },
  { id: "clan_sur_254", name: "御堂家族", surname: "御堂", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_255", name: "揍敵客家族", surname: "揍敵客", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_256", name: "旗木家族", surname: "旗木", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_257", name: "星野家族", surname: "星野", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "絲竹清韻" },
  { id: "clan_sur_258", name: "春日井家族", surname: "春日井", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_259", name: "本城家族", surname: "本城", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_260", name: "本宮家族", surname: "本宮", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_261", name: "東鄉家族", surname: "東鄉", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "牙行商路" },
  { id: "clan_sur_262", name: "架院家族", surname: "架院", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_263", name: "柳葉家族", surname: "柳葉", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_264", name: "格雷戈雷蒂家族", surname: "格雷戈雷蒂", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "牙行商路" },
  { id: "clan_sur_265", name: "格雷瓦茲家族", surname: "格雷瓦茲", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_266", name: "樓氏家族", surname: "樓", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_267", name: "歌拉沙禾家族", surname: "歌拉沙禾", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_268", name: "歐文家族", surname: "歐文", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_269", name: "歐陽家族", surname: "歐陽", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "岐黃醫道" },
  { id: "clan_sur_270", name: "沖田家族", surname: "沖田", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_271", name: "河上家族", surname: "河上", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "絲竹清韻" },
  { id: "clan_sur_272", name: "泉氏家族", surname: "泉", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_273", name: "漢氏家族", surname: "漢", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_274", name: "瀨田家族", surname: "瀨田", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_275", name: "火田家族", surname: "火田", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_276", name: "犬坂家族", surname: "犬坂", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "絲竹清韻" },
  { id: "clan_sur_277", name: "犬飼家族", surname: "犬飼", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_278", name: "玖月家族", surname: "玖月", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_279", name: "班吉克斯家族", surname: "班吉克斯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_280", name: "田沼家族", surname: "田沼", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "岐黃醫道" },
  { id: "clan_sur_281", name: "石月家族", surname: "石月", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_282", name: "神城家族", surname: "神城", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_283", name: "索利多爾家族", surname: "索利多爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_284", name: "紫原家族", surname: "紫原", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_285", name: "縢氏家族", surname: "縢", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_286", name: "羅斯切爾德家族", surname: "羅斯切爾德", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_287", name: "羅森伯格家族", surname: "羅森伯格", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_288", name: "羅森塔爾家族", surname: "羅森塔爾", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_289", name: "羽山家族", surname: "羽山", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_290", name: "聖氏家族", surname: "聖", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_291", name: "肖氏家族", surname: "肖", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_292", name: "臨光家族", surname: "臨光", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_293", name: "艾斯曼家族", surname: "艾斯曼", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_294", name: "艾翁家族", surname: "艾翁", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_295", name: "藍堂家族", surname: "藍堂", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_296", name: "西爾瓦納家族", surname: "西爾瓦納", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_297", name: "貝里尼家族", surname: "貝里尼", tier: "名門世族", prefId: "pref_nanhai", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_298", name: "賓什莫克家族", surname: "賓什莫克", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "絲竹清韻" },
  { id: "clan_sur_299", name: "赤司家族", surname: "赤司", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_300", name: "赤紅家族", surname: "赤紅", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_301", name: "赫佐格家族", surname: "赫佐格", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "典當錢莊" },
  { id: "clan_sur_302", name: "進藤家族", surname: "進藤", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_303", name: "遠藤家族", surname: "遠藤", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_304", name: "邦多內家族", surname: "邦多內", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 78, specialty: "江湖暗線" },
  { id: "clan_sur_305", name: "鄭氏家族", surname: "鄭", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 78, specialty: "玄學堪輿" },
  { id: "clan_sur_306", name: "霍克家族", surname: "霍克", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "朝堂清流" },
  { id: "clan_sur_307", name: "霧谷家族", surname: "霧谷", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_308", name: "青峰家族", surname: "青峰", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_309", name: "飛鳥家族", surname: "飛鳥", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_310", name: "馬林費爾德家族", surname: "馬林費爾德", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_311", name: "高石家族", surname: "高石", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_312", name: "麒飼家族", surname: "麒飼", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 78, specialty: "牙行商路" },
  { id: "clan_sur_313", name: "麥斯威爾家族", surname: "麥斯威爾", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 78, specialty: "邊鎮武勳" },
  { id: "clan_sur_314", name: "龍氏家族", surname: "龍", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 78, specialty: "門閥世襲" },
  { id: "clan_sur_315", name: "上屋家族", surname: "上屋", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_316", name: "中島家族", surname: "中島", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_317", name: "伊織家族", surname: "伊織", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "玄學堪輿" },
  { id: "clan_sur_318", name: "加村家族", surname: "加村", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "絲竹清韻" },
  { id: "clan_sur_319", name: "加賀家族", surname: "加賀", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "千門博弈" },
  { id: "clan_sur_320", name: "北村家族", surname: "北村", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_321", name: "十束家族", surname: "十束", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_322", name: "古賀家族", surname: "古賀", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_323", name: "司氏家族", surname: "司", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_324", name: "嚴氏家族", surname: "嚴", tier: "名門世族", prefId: "pref_shu", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_325", name: "坂田家族", surname: "坂田", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "牙行商路" },
  { id: "clan_sur_326", name: "城沼家族", surname: "城沼", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_327", name: "基爾休坦家族", surname: "基爾休坦", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_328", name: "夏侯家族", surname: "夏侯", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_329", name: "夜氏家族", surname: "夜", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_330", name: "夜天家族", surname: "夜天", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "絲竹清韻" },
  { id: "clan_sur_331", name: "大蛇家族", surname: "大蛇", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_332", name: "奈特哈爾家族", surname: "奈特哈爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_333", name: "奈良家族", surname: "奈良", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_334", name: "奧古利家族", surname: "奧古利", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_335", name: "威貝納家族", surname: "威貝納", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_336", name: "孟氏家族", surname: "孟", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_337", name: "宇賀神家族", surname: "宇賀神", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_338", name: "富力士家族", surname: "富力士", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_339", name: "將陵家族", surname: "將陵", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_340", name: "山本家族", surname: "山本", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_341", name: "巴頓家族", surname: "巴頓", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_342", name: "徐氏家族", surname: "徐", tier: "名門世族", prefId: "pref_shu", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_343", name: "御劍家族", surname: "御劍", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_344", name: "御子柴家族", surname: "御子柴", tier: "名門世族", prefId: "pref_changsha", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_345", name: "志勇家族", surname: "志勇", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_346", name: "懷斯曼家族", surname: "懷斯曼", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "玄學堪輿" },
  { id: "clan_sur_347", name: "我妻家族", surname: "我妻", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_348", name: "支葵家族", surname: "支葵", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "絲竹清韻" },
  { id: "clan_sur_349", name: "明神家族", surname: "明神", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_350", name: "普利斯肯家族", surname: "普利斯肯", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_351", name: "有洙川家族", surname: "有洙川", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_352", name: "有馬家族", surname: "有馬", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_353", name: "木之本家族", surname: "木之本", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_354", name: "東金家族", surname: "東金", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_355", name: "東雲家族", surname: "東雲", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 75, specialty: "牙行商路" },
  { id: "clan_sur_356", name: "松田家族", surname: "松田", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_357", name: "柏葉家族", surname: "柏葉", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_358", name: "柚木家族", surname: "柚木", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_359", name: "查氏家族", surname: "查", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_360", name: "水都家族", surname: "水都", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_361", name: "洛氏家族", surname: "洛", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_362", name: "海勒家族", surname: "海勒", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_363", name: "淺黃家族", surname: "淺黃", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 75, specialty: "江湖暗線" },
  { id: "clan_sur_364", name: "溫茨爾家族", surname: "溫茨爾", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "牙行商路" },
  { id: "clan_sur_365", name: "漩渦家族", surname: "漩渦", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_366", name: "火神家族", surname: "火神", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_367", name: "犬山家族", surname: "犬山", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_368", name: "犬川家族", surname: "犬川", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_369", name: "猿飛家族", surname: "猿飛", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_370", name: "獄寺家族", surname: "獄寺", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_371", name: "百里家族", surname: "百里", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_372", name: "相馬家族", surname: "相馬", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_373", name: "神里家族", surname: "神里", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_374", name: "立花家族", surname: "立花", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_375", name: "笹川家族", surname: "笹川", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_376", name: "紀氏家族", surname: "紀", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "絲竹清韻" },
  { id: "clan_sur_377", name: "紅氏家族", surname: "紅", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_378", name: "綠間家族", surname: "綠間", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "玄學堪輿" },
  { id: "clan_sur_379", name: "羅伊家族", surname: "羅伊", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "絲竹清韻" },
  { id: "clan_sur_380", name: "翁長家族", surname: "翁長", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 75, specialty: "江湖暗線" },
  { id: "clan_sur_381", name: "耶格家族", surname: "耶格", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_382", name: "艾佛列德家族", surname: "艾佛列德", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_383", name: "艾德懷斯家族", surname: "艾德懷斯", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_384", name: "若月家族", surname: "若月", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_385", name: "若王子家族", surname: "若王子", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "岐黃醫道" },
  { id: "clan_sur_386", name: "華原家族", surname: "華原", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_387", name: "華萊士家族", surname: "華萊士", tier: "名門世族", prefId: "pref_yunnan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_388", name: "菲奧雷家族", surname: "菲奧雷", tier: "名門世族", prefId: "pref_taiyuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_389", name: "菲爾家族", surname: "菲爾", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_390", name: "萊艮芬德家族", surname: "萊艮芬德", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "漕運貨殖" },
  { id: "clan_sur_391", name: "葉月家族", surname: "葉月", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_392", name: "蒼軌家族", surname: "蒼軌", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_393", name: "蓼丸家族", surname: "蓼丸", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_394", name: "袁氏家族", surname: "袁", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_395", name: "西尾家族", surname: "西尾", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_396", name: "阿加爾家族", surname: "阿加爾", tier: "名門世族", prefId: "pref_chenliu", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_397", name: "阿瑪菲家族", surname: "阿瑪菲", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "文壇雅藝" },
  { id: "clan_sur_398", name: "風氏家族", surname: "風", tier: "名門世族", prefId: "pref_yizhou", relation: 0, power: 75, specialty: "玄學堪輿" },
  { id: "clan_sur_399", name: "風摩家族", surname: "風摩", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_400", name: "香坂家族", surname: "香坂", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 75, specialty: "朝堂清流" },
  { id: "clan_sur_401", name: "馬克萊因家族", surname: "馬克萊因", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 75, specialty: "邊鎮武勳" },
  { id: "clan_sur_402", name: "黃氏家族", surname: "黃", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "典當錢莊" },
  { id: "clan_sur_403", name: "黃瀨家族", surname: "黃瀨", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 75, specialty: "門閥世襲" },
  { id: "clan_sur_404", name: "七條家族", surname: "七條", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_405", name: "上大崎家族", surname: "上大崎", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_406", name: "中家家族", surname: "中家", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "江湖暗線" },
  { id: "clan_sur_407", name: "亞雙義家族", surname: "亞雙義", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_408", name: "仇氏家族", surname: "仇", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_409", name: "傑利家族", surname: "傑利", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_410", name: "克洛斯羅德家族", surname: "克洛斯羅德", tier: "雅藝清門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_411", name: "克雷加文家族", surname: "克雷加文", tier: "雅藝清門", prefId: "pref_capital", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_412", name: "凡爾賽提斯家族", surname: "凡爾賽提斯", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_413", name: "利光家族", surname: "利光", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_414", name: "南部家族", surname: "南部", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_415", name: "史特萊夫家族", surname: "史特萊夫", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_416", name: "吉亞洛家族", surname: "吉亞洛", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_417", name: "和谷家族", surname: "和谷", tier: "雅藝清門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_418", name: "唐氏家族", surname: "唐", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_419", name: "土岐家族", surname: "土岐", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_420", name: "埃斯特海姆家族", surname: "埃斯特海姆", tier: "簪纓官門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_421", name: "城氏家族", surname: "城", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_422", name: "堂本家族", surname: "堂本", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_423", name: "夕見家族", surname: "夕見", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_424", name: "姬氏家族", surname: "姬", tier: "簪纓官門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_425", name: "威克斯家族", surname: "威克斯", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "絲竹清韻" },
  { id: "clan_sur_426", name: "威瑟菲爾德家族", surname: "威瑟菲爾德", tier: "名門世族", prefId: "pref_nanhai", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_427", name: "宇崎家族", surname: "宇崎", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_428", name: "安曇家族", surname: "安曇", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_429", name: "山中家族", surname: "山中", tier: "簪纓官門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_430", name: "山崎家族", surname: "山崎", tier: "簪纓官門", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_431", name: "布南薩家族", surname: "布南薩", tier: "貨殖商門", prefId: "pref_nanhai", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_432", name: "布雷克家族", surname: "布雷克", tier: "將門武閥", prefId: "pref_nanhai", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_433", name: "帕拉丁奈特家族", surname: "帕拉丁奈特", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_434", name: "式部家族", surname: "式部", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_435", name: "弗拉德家族", surname: "弗拉德", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_436", name: "成瀨家族", surname: "成瀨", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_437", name: "拉帝奧家族", surname: "拉帝奧", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_438", name: "提爾哈洛德家族", surname: "提爾哈洛德", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "江湖暗線" },
  { id: "clan_sur_439", name: "時田家族", surname: "時田", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_440", name: "暮夏家族", surname: "暮夏", tier: "簪纓官門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_441", name: "月城家族", surname: "月城", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_442", name: "月森家族", surname: "月森", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_443", name: "朗道家族", surname: "朗道", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_444", name: "格拉漢姆家族", surname: "格拉漢姆", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_445", name: "格洛弗家族", surname: "格洛弗", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_446", name: "梅斯達家族", surname: "梅斯達", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_447", name: "梶原家族", surname: "梶原", tier: "簪纓官門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_448", name: "楚氏家族", surname: "楚", tier: "貨殖商門", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_449", name: "樂氏家族", surname: "樂", tier: "名門世族", prefId: "pref_capital", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_450", name: "櫻川家族", surname: "櫻川", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_451", name: "歐氏家族", surname: "歐", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_452", name: "步氏家族", surname: "步", tier: "簪纓官門", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_453", name: "江氏家族", surname: "江", tier: "將門武閥", prefId: "pref_shu", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_454", name: "海爾藍特家族", surname: "海爾藍特", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_455", name: "海野家族", surname: "海野", tier: "雅藝清門", prefId: "pref_shu", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_456", name: "瀨良垣家族", surname: "瀨良垣", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "典當錢莊" },
  { id: "clan_sur_457", name: "犬村家族", surname: "犬村", tier: "貨殖商門", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_458", name: "犬江家族", surname: "犬江", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_459", name: "犬田家族", surname: "犬田", tier: "雅藝清門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_460", name: "狐邑家族", surname: "狐邑", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_461", name: "理查德家族", surname: "理查德", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_462", name: "瓦倫汀家族", surname: "瓦倫汀", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "江湖暗線" },
  { id: "clan_sur_463", name: "田中家族", surname: "田中", tier: "貨殖商門", prefId: "pref_shu", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_464", name: "申屠家族", surname: "申屠", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_465", name: "相里家族", surname: "相里", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_466", name: "碇氏家族", surname: "碇", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_467", name: "童氏家族", surname: "童", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_468", name: "篠宮家族", surname: "篠宮", tier: "將門武閥", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_469", name: "紫堂家族", surname: "紫堂", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_470", name: "羽柴家族", surname: "羽柴", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_471", name: "舒華澤家族", surname: "舒華澤", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_472", name: "芳賀家族", surname: "芳賀", tier: "將門武閥", prefId: "pref_danyang", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_473", name: "茈氏家族", surname: "茈", tier: "將門武閥", prefId: "pref_capital", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_474", name: "華爾家族", surname: "華爾", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 72, specialty: "江湖暗線" },
  { id: "clan_sur_475", name: "萊卡恩家族", surname: "萊卡恩", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_476", name: "藤堂家族", surname: "藤堂", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "文壇雅藝" },
  { id: "clan_sur_477", name: "藤守家族", surname: "藤守", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 72, specialty: "門閥世襲" },
  { id: "clan_sur_478", name: "許氏家族", surname: "許", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_479", name: "赫斯家族", surname: "赫斯", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "岐黃醫道" },
  { id: "clan_sur_480", name: "越氏家族", surname: "越", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "牙行商路" },
  { id: "clan_sur_481", name: "長嶺家族", surname: "長嶺", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_482", name: "陶氏家族", surname: "陶", tier: "簪纓官門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_483", name: "霧生家族", surname: "霧生", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 72, specialty: "邊鎮武勳" },
  { id: "clan_sur_484", name: "韋尼克家族", surname: "韋尼克", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_485", name: "高澤家族", surname: "高澤", tier: "貨殖商門", prefId: "pref_kuaiji", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_486", name: "麥金托什家族", surname: "麥金托什", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "玄學堪輿" },
  { id: "clan_sur_487", name: "黑子家族", surname: "黑子", tier: "簪纓官門", prefId: "pref_danyang", relation: 0, power: 72, specialty: "朝堂清流" },
  { id: "clan_sur_488", name: "齊氏家族", surname: "齊", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 72, specialty: "漕運貨殖" },
  { id: "clan_sur_489", name: "三原家族", surname: "三原", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "絲竹清韻" },
  { id: "clan_sur_490", name: "三田家族", surname: "三田", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_491", name: "三谷家族", surname: "三谷", tier: "江湖豪門", prefId: "pref_guangling", relation: 0, power: 69, specialty: "千門博弈" },
  { id: "clan_sur_492", name: "亞爾伯里奇家族", surname: "亞爾伯里奇", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_493", name: "亞蘭德爾家族", surname: "亞蘭德爾", tier: "江湖豪門", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "千門博弈" },
  { id: "clan_sur_494", name: "佐倉家族", surname: "佐倉", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_495", name: "傑尼索夫家族", surname: "傑尼索夫", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_496", name: "冰上家族", surname: "冰上", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_497", name: "加地家族", surname: "加地", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_498", name: "天現寺橋家族", surname: "天現寺橋", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "玄學堪輿" },
  { id: "clan_sur_499", name: "姚氏家族", surname: "姚", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_500", name: "崎山家族", surname: "崎山", tier: "名門世族", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_501", name: "志村家族", surname: "志村", tier: "雅藝清門", prefId: "pref_capital", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_502", name: "志波家族", surname: "志波", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_503", name: "新川家族", surname: "新川", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_504", name: "木村家族", surname: "木村", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_505", name: "木野村家族", surname: "木野村", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_506", name: "本多家族", surname: "本多", tier: "將門武閥", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_507", name: "林氏家族", surname: "林", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_508", name: "榊氏家族", surname: "榊", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_509", name: "沃澤爾家族", surname: "沃澤爾", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_510", name: "浪氏家族", surname: "浪", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_511", name: "海溫特家族", surname: "海溫特", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_512", name: "深水家族", surname: "深水", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_513", name: "火積家族", surname: "火積", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_514", name: "片瀨家族", surname: "片瀨", tier: "江湖豪門", prefId: "pref_sanchuan", relation: 0, power: 69, specialty: "江湖暗線" },
  { id: "clan_sur_515", name: "片霧家族", surname: "片霧", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_516", name: "玉氏家族", surname: "玉", tier: "雅藝清門", prefId: "pref_changsha", relation: 0, power: 69, specialty: "絲竹清韻" },
  { id: "clan_sur_517", name: "王崎家族", surname: "王崎", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_518", name: "目黑家族", surname: "目黑", tier: "將門武閥", prefId: "pref_capital", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_519", name: "真嶋家族", surname: "真嶋", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "牙行商路" },
  { id: "clan_sur_520", name: "碧氏家族", surname: "碧", tier: "簪纓官門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_521", name: "福爾摩斯家族", surname: "福爾摩斯", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 69, specialty: "玄學堪輿" },
  { id: "clan_sur_522", name: "秋氏家族", surname: "秋", tier: "將門武閥", prefId: "pref_shu", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_523", name: "秋道家族", surname: "秋道", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 69, specialty: "漕運貨殖" },
  { id: "clan_sur_524", name: "結城家族", surname: "結城", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "玄學堪輿" },
  { id: "clan_sur_525", name: "莫氏家族", surname: "莫", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "岐黃醫道" },
  { id: "clan_sur_526", name: "蕭氏家族", surname: "蕭", tier: "江湖豪門", prefId: "pref_sanchuan", relation: 0, power: 69, specialty: "江湖暗線" },
  { id: "clan_sur_527", name: "設樂家族", surname: "設樂", tier: "將門武閥", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_528", name: "賀茂家族", surname: "賀茂", tier: "雅藝清門", prefId: "pref_chenliu", relation: 0, power: 69, specialty: "岐黃醫道" },
  { id: "clan_sur_529", name: "赤城家族", surname: "赤城", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_530", name: "達德利家族", surname: "達德利", tier: "簪纓官門", prefId: "pref_nanjun", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_531", name: "重森家族", surname: "重森", tier: "名門世族", prefId: "pref_nanjun", relation: 0, power: 69, specialty: "門閥世襲" },
  { id: "clan_sur_532", name: "金氏家族", surname: "金", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "牙行商路" },
  { id: "clan_sur_533", name: "關氏家族", surname: "關", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_534", name: "陌氏家族", surname: "陌", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 69, specialty: "朝堂清流" },
  { id: "clan_sur_535", name: "雨野家族", surname: "雨野", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 69, specialty: "岐黃醫道" },
  { id: "clan_sur_536", name: "雷氏家族", surname: "雷", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_537", name: "雷溫家族", surname: "雷溫", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 69, specialty: "文壇雅藝" },
  { id: "clan_sur_538", name: "鬼崎家族", surname: "鬼崎", tier: "將門武閥", prefId: "pref_taiyuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_539", name: "鴉取家族", surname: "鴉取", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 69, specialty: "邊鎮武勳" },
  { id: "clan_sur_540", name: "亞克萊德家族", surname: "亞克萊德", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 66, specialty: "牙行商路" },
  { id: "clan_sur_541", name: "伊萬諾夫家族", surname: "伊萬諾夫", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_542", name: "伊達家族", surname: "伊達", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_543", name: "佐佐木家族", surname: "佐佐木", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_544", name: "克萊斯家族", surname: "克萊斯", tier: "將門武閥", prefId: "pref_shu", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_545", name: "八木澤家族", surname: "八木澤", tier: "貨殖商門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_546", name: "南宮家族", surname: "南宮", tier: "雅藝清門", prefId: "pref_shu", relation: 0, power: 66, specialty: "玄學堪輿" },
  { id: "clan_sur_547", name: "古幡家族", surname: "古幡", tier: "貨殖商門", prefId: "pref_danyang", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_548", name: "周氏家族", surname: "周", tier: "名門世族", prefId: "pref_guangling", relation: 0, power: 66, specialty: "門閥世襲" },
  { id: "clan_sur_549", name: "土浦家族", surname: "土浦", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_550", name: "天地家族", surname: "天地", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 66, specialty: "門閥世襲" },
  { id: "clan_sur_551", name: "天童家族", surname: "天童", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "江湖暗線" },
  { id: "clan_sur_552", name: "姬條家族", surname: "姬條", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 66, specialty: "文壇雅藝" },
  { id: "clan_sur_553", name: "安布斯特家族", surname: "安布斯特", tier: "江湖豪門", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "千門博弈" },
  { id: "clan_sur_554", name: "尹氏家族", surname: "尹", tier: "雅藝清門", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "文壇雅藝" },
  { id: "clan_sur_555", name: "居氏家族", surname: "居", tier: "貨殖商門", prefId: "pref_shu", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_556", name: "岩井家族", surname: "岩井", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "絲竹清韻" },
  { id: "clan_sur_557", name: "布蘭特家族", surname: "布蘭特", tier: "江湖豪門", prefId: "pref_nanhai", relation: 0, power: 66, specialty: "千門博弈" },
  { id: "clan_sur_558", name: "手塚家族", surname: "手塚", tier: "雅藝清門", prefId: "pref_shu", relation: 0, power: 66, specialty: "文壇雅藝" },
  { id: "clan_sur_559", name: "拉克菲爾德家族", surname: "拉克菲爾德", tier: "將門武閥", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_560", name: "桐生家族", surname: "桐生", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_561", name: "桑氏家族", surname: "桑", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 66, specialty: "岐黃醫道" },
  { id: "clan_sur_562", name: "比格家族", surname: "比格", tier: "貨殖商門", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "典當錢莊" },
  { id: "clan_sur_563", name: "淺羽家族", surname: "淺羽", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 66, specialty: "朝堂清流" },
  { id: "clan_sur_564", name: "潘氏家族", surname: "潘", tier: "貨殖商門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_565", name: "瀧氏家族", surname: "瀧", tier: "貨殖商門", prefId: "pref_nanhai", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_566", name: "片桐家族", surname: "片桐", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 66, specialty: "朝堂清流" },
  { id: "clan_sur_567", name: "狗谷家族", surname: "狗谷", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "江湖暗線" },
  { id: "clan_sur_568", name: "盧皮諾家族", surname: "盧皮諾", tier: "江湖豪門", prefId: "pref_taiyuan", relation: 0, power: 66, specialty: "江湖暗線" },
  { id: "clan_sur_569", name: "真咲家族", surname: "真咲", tier: "貨殖商門", prefId: "pref_shu", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_570", name: "科洛斯納家族", surname: "科洛斯納", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_571", name: "芹澤家族", surname: "芹澤", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 66, specialty: "牙行商路" },
  { id: "clan_sur_572", name: "菲林斯家族", surname: "菲林斯", tier: "雅藝清門", prefId: "pref_taiyuan", relation: 0, power: 66, specialty: "玄學堪輿" },
  { id: "clan_sur_573", name: "薩托家族", surname: "薩托", tier: "貨殖商門", prefId: "pref_nanhai", relation: 0, power: 66, specialty: "牙行商路" },
  { id: "clan_sur_574", name: "薩拉斯家族", surname: "薩拉斯", tier: "貨殖商門", prefId: "pref_nanhai", relation: 0, power: 66, specialty: "漕運貨殖" },
  { id: "clan_sur_575", name: "衛氏家族", surname: "衛", tier: "簪纓官門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "朝堂清流" },
  { id: "clan_sur_576", name: "衛藤家族", surname: "衛藤", tier: "名門世族", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "門閥世襲" },
  { id: "clan_sur_577", name: "赫密士菲亞家族", surname: "赫密士菲亞", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 66, specialty: "絲竹清韻" },
  { id: "clan_sur_578", name: "路氏家族", surname: "路", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "玄學堪輿" },
  { id: "clan_sur_579", name: "車爾尼家族", surname: "車爾尼", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 66, specialty: "絲竹清韻" },
  { id: "clan_sur_580", name: "遠野家族", surname: "遠野", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "江湖暗線" },
  { id: "clan_sur_581", name: "針谷家族", surname: "針谷", tier: "雅藝清門", prefId: "pref_changsha", relation: 0, power: 66, specialty: "文壇雅藝" },
  { id: "clan_sur_582", name: "鈴鹿家族", surname: "鈴鹿", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_583", name: "雷格尼茲家族", surname: "雷格尼茲", tier: "簪纓官門", prefId: "pref_chenliu", relation: 0, power: 66, specialty: "朝堂清流" },
  { id: "clan_sur_584", name: "須原家族", surname: "須原", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 66, specialty: "絲竹清韻" },
  { id: "clan_sur_585", name: "高千穗家族", surname: "高千穗", tier: "將門武閥", prefId: "pref_nanjun", relation: 0, power: 66, specialty: "邊鎮武勳" },
  { id: "clan_sur_586", name: "五十嵐家族", surname: "五十嵐", tier: "雅藝清門", prefId: "pref_chenliu", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_587", name: "伊藤家族", surname: "伊藤", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_588", name: "佩德斯家族", surname: "佩德斯", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "牙行商路" },
  { id: "clan_sur_589", name: "冰渡家族", surname: "冰渡", tier: "江湖豪門", prefId: "pref_changsha", relation: 0, power: 63, specialty: "江湖暗線" },
  { id: "clan_sur_590", name: "卡契爾家族", surname: "卡契爾", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 63, specialty: "邊鎮武勳" },
  { id: "clan_sur_591", name: "卡瓦納家族", surname: "卡瓦納", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 63, specialty: "絲竹清韻" },
  { id: "clan_sur_592", name: "奧蘭多家族", surname: "奧蘭多", tier: "江湖豪門", prefId: "pref_sanchuan", relation: 0, power: 63, specialty: "江湖暗線" },
  { id: "clan_sur_593", name: "守村家族", surname: "守村", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 63, specialty: "岐黃醫道" },
  { id: "clan_sur_594", name: "安氏家族", surname: "安", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 63, specialty: "門閥世襲" },
  { id: "clan_sur_595", name: "封氏家族", surname: "封", tier: "雅藝清門", prefId: "pref_nanhai", relation: 0, power: 63, specialty: "岐黃醫道" },
  { id: "clan_sur_596", name: "帕斯托雷家族", surname: "帕斯托雷", tier: "簪纓官門", prefId: "pref_capital", relation: 0, power: 63, specialty: "朝堂清流" },
  { id: "clan_sur_597", name: "彭氏家族", surname: "彭", tier: "雅藝清門", prefId: "pref_changsha", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_598", name: "新野家族", surname: "新野", tier: "將門武閥", prefId: "pref_nanjun", relation: 0, power: 63, specialty: "邊鎮武勳" },
  { id: "clan_sur_599", name: "本條家族", surname: "本條", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 63, specialty: "江湖暗線" },
  { id: "clan_sur_600", name: "柏木家族", surname: "柏木", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 63, specialty: "絲竹清韻" },
  { id: "clan_sur_601", name: "森村家族", surname: "森村", tier: "將門武閥", prefId: "pref_sanchuan", relation: 0, power: 63, specialty: "邊鎮武勳" },
  { id: "clan_sur_602", name: "犬戒家族", surname: "犬戒", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 63, specialty: "岐黃醫道" },
  { id: "clan_sur_603", name: "狛野家族", surname: "狛野", tier: "江湖豪門", prefId: "pref_changsha", relation: 0, power: 63, specialty: "江湖暗線" },
  { id: "clan_sur_604", name: "王泥喜家族", surname: "王泥喜", tier: "簪纓官門", prefId: "pref_nanjun", relation: 0, power: 63, specialty: "朝堂清流" },
  { id: "clan_sur_605", name: "真宮寺家族", surname: "真宮寺", tier: "江湖豪門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "千門博弈" },
  { id: "clan_sur_606", name: "祁氏家族", surname: "祁", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "絲竹清韻" },
  { id: "clan_sur_607", name: "笹森家族", surname: "笹森", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_608", name: "萊格沃克家族", surname: "萊格沃克", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "典當錢莊" },
  { id: "clan_sur_609", name: "萩尾家族", surname: "萩尾", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 63, specialty: "玄學堪輿" },
  { id: "clan_sur_610", name: "蒼樹家族", surname: "蒼樹", tier: "雅藝清門", prefId: "pref_nanhai", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_611", name: "豐塔納羅薩家族", surname: "豐塔納羅薩", tier: "雅藝清門", prefId: "pref_nanhai", relation: 0, power: 63, specialty: "岐黃醫道" },
  { id: "clan_sur_612", name: "里谷家族", surname: "里谷", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_613", name: "金澤家族", surname: "金澤", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 63, specialty: "文壇雅藝" },
  { id: "clan_sur_614", name: "陳氏家族", surname: "陳", tier: "貨殖商門", prefId: "pref_shu", relation: 0, power: 63, specialty: "漕運貨殖" },
  { id: "clan_sur_615", name: "鹿野院家族", surname: "鹿野院", tier: "簪纓官門", prefId: "pref_kuaiji", relation: 0, power: 63, specialty: "朝堂清流" },
  { id: "clan_sur_616", name: "伯格曼家族", surname: "伯格曼", tier: "將門武閥", prefId: "pref_nanjun", relation: 0, power: 60, specialty: "邊鎮武勳" },
  { id: "clan_sur_617", name: "傅氏家族", surname: "傅", tier: "貨殖商門", prefId: "pref_nanjun", relation: 0, power: 60, specialty: "漕運貨殖" },
  { id: "clan_sur_618", name: "卡拜德家族", surname: "卡拜德", tier: "江湖豪門", prefId: "pref_sanchuan", relation: 0, power: 60, specialty: "江湖暗線" },
  { id: "clan_sur_619", name: "古森家族", surname: "古森", tier: "雅藝清門", prefId: "pref_yizhou", relation: 0, power: 60, specialty: "絲竹清韻" },
  { id: "clan_sur_620", name: "奇德家族", surname: "奇德", tier: "雅藝清門", prefId: "pref_sanchuan", relation: 0, power: 60, specialty: "文壇雅藝" },
  { id: "clan_sur_621", name: "志水家族", surname: "志水", tier: "雅藝清門", prefId: "pref_kuaiji", relation: 0, power: 60, specialty: "絲竹清韻" },
  { id: "clan_sur_622", name: "日比谷家族", surname: "日比谷", tier: "雅藝清門", prefId: "pref_danyang", relation: 0, power: 60, specialty: "文壇雅藝" },
  { id: "clan_sur_623", name: "流山家族", surname: "流山", tier: "名門世族", prefId: "pref_danyang", relation: 0, power: 60, specialty: "門閥世襲" },
  { id: "clan_sur_624", name: "火原家族", surname: "火原", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 60, specialty: "文壇雅藝" },
  { id: "clan_sur_625", name: "瓦雷斯家族", surname: "瓦雷斯", tier: "江湖豪門", prefId: "pref_changsha", relation: 0, power: 60, specialty: "江湖暗線" },
  { id: "clan_sur_626", name: "蒂姆茲家族", surname: "蒂姆茲", tier: "貨殖商門", prefId: "pref_nanjun", relation: 0, power: 60, specialty: "牙行商路" },
  { id: "clan_sur_627", name: "何氏家族", surname: "何", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 57, specialty: "文壇雅藝" },
  { id: "clan_sur_628", name: "荒瀧家族", surname: "荒瀧", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 57, specialty: "江湖暗線" },
  { id: "clan_sur_629", name: "談氏家族", surname: "談", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 57, specialty: "姻緣媒妁" },
  { id: "clan_sur_630", name: "斯坦因家族", surname: "斯坦因", tier: "貨殖商門", prefId: "pref_guangling", relation: 0, power: 54, specialty: "坊市貨通" },
  { id: "clan_sur_631", name: "楓原家族", surname: "楓原", tier: "江湖豪門", prefId: "pref_kuaiji", relation: 0, power: 54, specialty: "江湖情報" },
  { id: "clan_sur_632", name: "矢張家族", surname: "矢張", tier: "雅藝清門", prefId: "pref_guangling", relation: 0, power: 54, specialty: "文壇雅藝" },
  { id: "clan_sur_633", name: "科斯基家族", surname: "科斯基", tier: "貨殖商門", prefId: "pref_nanjun", relation: 0, power: 51, specialty: "坊市貨通" },
  { id: "clan_sur_634", name: "尼達家族", surname: "尼達", tier: "江湖豪門", prefId: "pref_nanjun", relation: 0, power: 48, specialty: "江湖暗線" },
  { id: "clan_sur_635", name: "相模家族", surname: "相模", tier: "貨殖商門", prefId: "pref_capital", relation: 0, power: 48, specialty: "牙行商路" },
  { id: "clan_nosurname", name: "無姓氏人士", surname: null, isNoSurname: true, tier: "散修群英", prefId: "pref_danyang", relation: 0, power: 75, specialty: "四海散士" }
];

const NPC_ORIGINS = [
  { id: "npc_ori_1", name: "劫後遺孤 · 祖祠密匣遺印", tier: "亂世遺孤", desc: "家族遭匪截殺那夜懷揣半枚家主玄玉印逃出生天，矢志重興門庭。" },
  { id: "npc_ori_2", name: "劫後遺孤 · 忠僕捨命護孤", tier: "亂世遺孤", desc: "亂匪圍剿車隊時得府中老僕血戰護送突圍，隨身留有殘缺田契。" },
  { id: "npc_ori_3", name: "劫後遺孤 · 染血密信殘頁", tier: "亂世遺孤", desc: "自滅門廢墟中拾得半封染血密信，暗中追查朝堂勾結山匪之真兇。" },
  { id: "npc_ori_4", name: "劫後遺孤 · 邊軍故人搭救", tier: "亂世遺孤", desc: "逃難重傷倒臥官道之際被路過邊軍救起，從此亦文亦武。" },
  { id: "npc_ori_5", name: "劫後遺孤 · 書院山長暗庇", tier: "亂世遺孤", desc: "家難後藏身名門書院抄書度日，練就一手驚艷郡城的文章字畫。" },
  { id: "npc_ori_6", name: "劫後遺孤 · 傾城孤雪公子", tier: "亂世遺孤", desc: "家道中落卻生得眉目如畫、氣韻脫俗，令各地望族爭相結交。" },
  { id: "npc_ori_7", name: "劫後遺孤 · 枯井藏身餘生", tier: "亂世遺孤", desc: "火光沖天之夜蜷縮荒村枯井倖存，養成極深城府與隱忍心志。" },
  { id: "npc_ori_8", name: "劫後遺孤 · 典玉籌銀度日", tier: "亂世遺孤", desc: "典當先父遺留羊脂玉珮籌銀經商，立誓他日十倍贖回祖產。" },
  { id: "npc_ori_9", name: "劫後遺孤 · 杏林醫館養傷", tier: "亂世遺孤", desc: "逃亡身中匪箭被游方名醫救回，養傷數月習得安胎與岐黃之術。" },
  { id: "npc_ori_10", name: "劫後遺孤 · 流亡商隊記帳", tier: "亂世遺孤", desc: "化名隨南北商隊記帳熬過兩年寒冬，遍識九州行市與三教九流。" },
  { id: "npc_ori_11", name: "劫後遺孤 · 寒山古寺暫棲", tier: "亂世遺孤", desc: "戰禍後於古寺抄經練劍避禍，養出清冷出塵之氣度。" },
  { id: "npc_ori_12", name: "劫後遺孤 · 松竹館中聽風", tier: "亂世遺孤", desc: "流離失所時憑絕妙琴藝在松竹館謀生，暗中聽盡權貴秘聞。" },
  { id: "npc_ori_13", name: "劫後遺孤 · 殘劍埋骨立誓", tier: "亂世遺孤", desc: "親手掩埋雙親遺骸並佩染血殘劍行走亂世，見匪必誅。" },
  { id: "npc_ori_14", name: "劫後遺孤 · 赤手空拳起家", tier: "亂世遺孤", desc: "行囊被亂匪洗劫一空，全憑自身機變於亂世中掙出一片天地。" },
  { id: "npc_ori_15", name: "劫後遺孤 · 祖宅典押欠契", tier: "亂世遺孤", desc: "遭惡霸偽造借據霸占祖田，為贖回祖產日夜籌謀。" },
  { id: "npc_ori_16", name: "劫後遺孤 · 匪刀遺傷未癒", tier: "亂世遺孤", desc: "背負替親人擋刀留下的長疤，外冷內軟，格外渴望真誠歸宿。" },
  { id: "npc_ori_17", name: "劫後遺孤 · 黑風餘孽盯梢", tier: "亂世遺孤", desc: "因知曉匪幫秘辛屢遭細作窺探，長年如履薄冰。" },
  { id: "npc_ori_18", name: "劫後遺孤 · 通敵誣名蒙塵", tier: "亂世遺孤", desc: "遭政敵反咬通敵滅門，一心考取功名或握兵權洗刷家族污名。" },
  { id: "npc_ori_19", name: "劫後遺孤 · 荒年寒冬孤影", tier: "亂世遺孤", desc: "大雪荒年獨自撐起破落小院，深諳世態炎涼。" },
  { id: "npc_ori_20", name: "劫後遺孤 · 權貴暗中掣肘", tier: "亂世遺孤", desc: "身處京城權貴視線之下步步為營，暗中等待翻盤良機。" },
  { id: "npc_ori_21", name: "百年門閥 · 嫡系宗子", tier: "名門貴冑", desc: "生於鐘鳴鼎食之家，自幼受名師教誨，舉止雍容。" },
  { id: "npc_ori_22", name: "天潢貴冑 · 宗室王孫", tier: "皇族宗親", desc: "流淌皇室血脈，自小熟悉朝堂禮制與宮廷權衡。" },
  { id: "npc_ori_23", name: "將門虎子 · 沙場少帥", tier: "軍功將門", desc: "世代鎮守邊關，少年披甲上陣，威名遠播軍中。" },
  { id: "npc_ori_24", name: "江南鉅富 · 商閥少東", tier: "鉅富商賈", desc: "掌管鹽茶漕運與錢莊票號，出手闊綽、精明通達。" },
  { id: "npc_ori_25", name: "市井百業 · 掌櫃奇人", tier: "市井百業", desc: "長於長街瓦肆茶樓當鋪間，洞悉世情冷暖與天下行市。" },
  { id: "npc_ori_26", name: "江湖暗影 · 綠林梟雄", tier: "江湖勢力", desc: "游走官匪與暗市之間，不拘禮法、快意恩仇。" }
];

const CLAN_TIERS = [
  { rank: 1, title: "沒落孤脈", repReq: 0, maxShops: 2, maxFarms: 1, maxRetainers: 2, perk: "祖宅殘垣初立，百廢待興" },
  { rank: 2, title: "寒門立戶", repReq: 60, maxShops: 4, maxFarms: 2, maxRetainers: 4, perk: "商鋪利潤 +5%，鄉試保舉無礙" },
  { rank: 3, title: "縣中大戶", repReq: 170, maxShops: 6, maxFarms: 3, maxRetainers: 6, perk: "可辦季度宴席，佃農投奔加速" },
  { rank: 4, title: "一郡望族", repReq: 380, maxShops: 9, maxFarms: 4, maxRetainers: 9, perk: "商鋪利潤 +10%，可組建家族私兵" },
  { rank: 5, title: "江南名門", repReq: 750, maxShops: 12, maxFarms: 6, maxRetainers: 12, perk: "聯姻門檻降低，朝堂聲望倍增" },
  { rank: 6, title: "朝堂清流", repReq: 1400, maxShops: 16, maxFarms: 8, maxRetainers: 16, perk: "官員舉薦與彈劾勝算 +12%" },
  { rank: 7, title: "柱國閥閱", repReq: 2400, maxShops: 20, maxFarms: 10, maxRetainers: 20, perk: "可獲封地爵位，歲入大幅增長" },
  { rank: 8, title: "四世封王", repReq: 4000, maxShops: 25, maxFarms: 12, maxRetainers: 25, perk: "門閥勢傾朝野，可議立儲君" },
  { rank: 9, title: "萬世帝族", repReq: 6500, maxShops: 30, maxFarms: 15, maxRetainers: 30, perk: "問鼎九五，開創千秋門閥盛世" }
];

// Four realistic ancient Chinese social strata governing NPC encounters, teahouse access, diplomacy, and status-gated events
const SOCIAL_STRATA = [
  {
    tier: 0, title: "布衣遺孤", badge: "市井平民",
    reqDesc: "開局白身，身無功名與田產商號",
    accessDesc: "僅能結交市井百業（貨郎、掌櫃、牙人、說書人、郎中、樂師、乞丐等），高門世家與朝廷命官皆閉門拒帖。"
  },
  {
    tier: 1, title: "寒門士商", badge: "初立門戶",
    reqDesc: "文武秀才以上、入仕授官、或達「寒門立戶」(60聲望)並修宅／置產",
    accessDesc: "解鎖茶肆雅閣、結交基層微官武弁與同為遺孤之寒微世家子弟，並可與一般地方世家修好。"
  },
  {
    tier: 2, title: "郡中望戶", badge: "縣望名士",
    reqDesc: "文武舉人以上、官居七品縣令以上、受封爵位、或達「縣中大戶」(170聲望)",
    accessDesc: "解鎖天字花廳、平等往來各郡世家公子、中階朝官與武將，並可締結商盟與歃血會盟。"
  },
  {
    tier: 3, title: "閥閱公卿", badge: "朝堂名門",
    reqDesc: "文武進士、正五品郡守以上、開國子以上、達「一郡望族」(380聲望)或皇親",
    accessDesc: "門第通天，可拜會一品公卿重臣並與「洛京殘淵宗室」平起平坐共議朝政。"
  }
];

const EXAM_RANKS = [
  { level: 0, title: "白身", litReq: 0, examMonths: [], minGapMonths: 0, scheduleLabel: "無", seasonTag: "白身", bonus: "未取功名" },
  { level: 1, title: "秀才", litReq: 32, examMonths: [2, 3], minGapMonths: 0, scheduleLabel: "每年 2–3 月（春季童試）", seasonTag: "春季童試", bonus: "免除丁稅，可赴秋闈鄉試" },
  { level: 2, title: "舉人", litReq: 52, examMonths: [8], minGapMonths: 5, scheduleLabel: "每年 8 月（仲秋秋闈 · 距前試滿 5 月）", seasonTag: "八月秋闈", bonus: "具入仕資格，第一名稱「解元」" },
  { level: 3, title: "貢士", litReq: 70, examMonths: [2], minGapMonths: 5, scheduleLabel: "每年 2 月（京師春闈 · 距中舉滿 5 月）", seasonTag: "二月春闈", bonus: "入京殿試資格，第一名稱「會元」" },
  { level: 4, title: "進士", litReq: 84, examMonths: [4], minGapMonths: 2, scheduleLabel: "每年 4 月（孟夏殿試 · 距會試滿 2 月）", seasonTag: "四月殿試", bonus: "金榜題名，直授朝官，前三甲為狀元、榜眼、探花" }
];

// Parallel Martial Imperial Exam ladder inspired by House of Legacy Wu Ke exams (staggered lunar exam calendar)
const MARTIAL_EXAM_RANKS = [
  { level: 0, title: "白身", marReq: 0, examMonths: [], minGapMonths: 0, scheduleLabel: "無", seasonTag: "白身", bonus: "未取武科功名" },
  { level: 1, title: "武秀才", marReq: 34, examMonths: [3, 4], minGapMonths: 0, scheduleLabel: "每年 3–4 月（春末武童試）", seasonTag: "春末武童", bonus: "校場揚名，沙場戰力 +2，可赴十月武鄉試" },
  { level: 2, title: "武舉人", marReq: 54, examMonths: [10], minGapMonths: 5, scheduleLabel: "每年 10 月（孟冬武鄉試 · 距前試滿 5 月）", seasonTag: "十月武鄉", bonus: "獲授武職入仕資格、軍功 +4，沙場戰力 +4" },
  { level: 3, title: "武貢士", marReq: 72, examMonths: [3], minGapMonths: 5, scheduleLabel: "每年 3 月（兵部武會試 · 距武舉滿 5 月）", seasonTag: "三月武會", bonus: "入京校場武殿試資格、軍功 +4，沙場戰力 +6" },
  { level: 4, title: "武進士", marReq: 86, examMonths: [5], minGapMonths: 2, scheduleLabel: "每年 5 月（孟夏武殿試 · 距武會滿 2 月）", seasonTag: "五月武殿", bonus: "金榜武魁直授郡尉／郡丞、軍功 +5，沙場戰力永久 +7" }
];

const OFFICIAL_RANKS = [
  { rank: 0, title: "布衣白身", pin: "無品", salary: 0, meritReq: 0, desc: "未入官場，專心興家或準備科舉從軍。" },
  { rank: 1, title: "縣尉", pin: "正九品", salary: 35, meritReq: 0, desc: "掌一縣捕盜巡查，初入仕途。" },
  { rank: 2, title: "縣丞", pin: "正八品", salary: 60, meritReq: 20, desc: "佐理縣政錢糧，初具地方影響。" },
  { rank: 3, title: "縣令", pin: "正七品", salary: 100, meritReq: 50, desc: "一縣父母官，商鋪稅賦減免 10%。" },
  { rank: 4, title: "郡尉", pin: "正六品", salary: 160, meritReq: 95, desc: "掌一郡兵防與剿匪調遣。" },
  { rank: 5, title: "郡丞", pin: "從五品", salary: 240, meritReq: 155, desc: "總理郡中賦稅倉儲與學政。" },
  { rank: 6, title: "郡守", pin: "正五品", salary: 360, meritReq: 240, desc: "主政一郡，可頒行郡政令並修繕郡城。" },
  { rank: 7, title: "監察御史", pin: "從四品", salary: 500, meritReq: 350, desc: "入京任職，可彈劾權貴、平反冤案。" },
  { rank: 8, title: "六部郎中", pin: "正四品", salary: 680, meritReq: 500, desc: "掌管中央部司實務，權傾一時。" },
  { rank: 9, title: "六部侍郎", pin: "正三品", salary: 920, meritReq: 700, desc: "朝廷重臣，可保舉族人與門客出仕。" },
  { rank: 10, title: "六部尚書", pin: "正二品", salary: 1300, meritReq: 980, desc: "部院之首，左右朝堂財政與軍政。" },
  { rank: 11, title: "內閣大學士", pin: "從一品", salary: 1850, meritReq: 1350, desc: "參贊機務，位極人臣。" },
  { rank: 12, title: "當朝宰相", pin: "正一品", salary: 2600, meritReq: 1880, desc: "一人之下萬人之上，執掌天下大政。" }
];

const NOBILITY_TITLES = [
  { rank: 0, title: "無爵", fiefIncome: 0, troopsCap: 0, meritReq: 0 },
  { rank: 1, title: "開國男", fiefIncome: 120, troopsCap: 150, meritReq: 38 },
  { rank: 2, title: "開國子", fiefIncome: 240, troopsCap: 300, meritReq: 100 },
  { rank: 3, title: "鎮軍伯", fiefIncome: 450, troopsCap: 600, meritReq: 210 },
  { rank: 4, title: "忠武侯", fiefIncome: 820, troopsCap: 1200, meritReq: 400 },
  { rank: 5, title: "護國公", fiefIncome: 1450, troopsCap: 2500, meritReq: 720 },
  { rank: 6, title: "攝政郡王", fiefIncome: 2500, troopsCap: 5000, meritReq: 1250 }
];

const DESTINY_MODES = [
  {
    id: "standard", name: "標準世家", subtitle: "均衡體驗 · 門閥興衰",
    desc: "標準收支、朝堂考評與亂匪威脅，親密關係被內射方基礎懷孕率 15%，後代子嗣亦有機率天生純愛專情（不受限於純愛模式），細水流長經營百年門閥。"
  },
  {
    id: "shura", name: "亂世修羅", subtitle: "高危亂局 · 厚賞軍功",
    desc: "叛軍劫掠與朝堂彈劾難度 +25%，開局糧銀更緊俏，平叛軍功、查案回報與科舉聲望額外 +40%；族中後代亦有機率天生純愛專情。"
  },
  {
    id: "pure_love", name: "一生一世一雙人", subtitle: "純愛專情 · 並肩白頭",
    desc: "僅限立一位正室、關閉納側與外室，與道侶雙人歡好、好感增幅與助陣加成大幅提升 60%，情深不負。"
  },
  {
    id: "harem", name: "風流門閥", subtitle: "紅塵萬花 · 醋海生波",
    desc: "廣納正室、側君與知己，好感提升 +20%，宴席私會與修羅場爭風吃醋事件頻率加倍；族中後代仍有機率天生純愛專情，枝繁葉茂。"
  }
];

const MANSION_BUILDINGS = [
  { id: "main_hall", name: "正房主宅", ruinedName: "破敗正房（斷樑漏雨）", maxLv: 10, baseCost: 180, startLv: 0, effect: "提升每月健康心情恢復，並決定可僱男僕上限（3 + 等級×2）", category: "居住" },
  { id: "ancestral_hall", name: "世家宗祠", ruinedName: "傾頹宗祠（牌位蒙塵）", maxLv: 10, baseCost: 220, startLv: 0, effect: "供奉先祖牌位，每月自然增加家族聲望與氣運，亦可跪香戒除賭癮", category: "宗族" },
  { id: "gate_wall", name: "塢堡圍牆", ruinedName: "殘垣破門（無險可守）", maxLv: 10, baseCost: 150, startLv: 0, effect: "亂世世家立身之本，抵禦潰兵流寇劫掠，並決定護院上限（3 + 等級×2）", category: "防禦" },
  { id: "garden", name: "園林庭院", ruinedName: "荒草破院（枯木水潭）", maxLv: 10, baseCost: 160, startLv: 0, effect: "栽植桂花、梧桐與石榴樹（多子多福），提升環境值與全族心情", category: "環境" },
  { id: "library", name: "藏書閣", ruinedName: "焚毀書樓（尚待重建）", maxLv: 10, baseCost: 260, startLv: 0, effect: "每日提升文才與計謀修習進境，族人自動借閱典籍", category: "學藝" },
  { id: "school", name: "家族私塾", ruinedName: "空置偏院（未設私塾）", maxLv: 10, baseCost: 240, startLv: 0, effect: "延請名師教導子嗣，子弟成長屬性大幅提高", category: "學藝" },
  { id: "martial_yard", name: "演武場", ruinedName: "荒廢校場（未修葺）", maxLv: 10, baseCost: 220, startLv: 0, effect: "每日提升武藝修習速度與私兵戰力", category: "軍武" },
  { id: "warm_spring", name: "暖閣湯池", ruinedName: "寒井舊舍（未闢湯池）", maxLv: 10, baseCost: 300, startLv: 0, effect: "紅燭溫湯之所，大幅提升歡好默契、孕夫安胎與後宅和睦度", category: "情韻" },
  { id: "stage_hall", name: "戲台花廳", ruinedName: "傾圮戲台（未重建）", maxLv: 10, baseCost: 280, startLv: 0, effect: "可邀各郡世家賞燈、賞菊、聽戲品茗，加速擴展人脈", category: "社交" },
  { id: "wen_temple", name: "文廟書祠", ruinedName: "未立文廟", maxLv: 5, baseCost: 420, startLv: 0, effect: "全族成員文才修習與科舉勝算永久加成", category: "加成" },
  { id: "wu_temple", name: "武聖祠堂", ruinedName: "未立武廟", maxLv: 5, baseCost: 420, startLv: 0, effect: "全族成員武藝與戰場生還率永久加成", category: "加成" },
  { id: "wealth_temple", name: "財神商祠", ruinedName: "未立財神廟", maxLv: 5, baseCost: 420, startLv: 0, effect: "全族商才、商鋪利潤與農莊佃租永久加成", category: "加成" }
];

const SHOP_TYPES = [
  { id: "shop_grocery", name: "雜貨鋪", cost: 240, baseProfit: 34, stat: "com", desc: "經營油鹽百貨，本小利穩且每月順帶補貼府邸糧食（每階 +4 擔），最宜白手起家。" },
  { id: "shop_grain", name: "糧肉鋪", cost: 320, baseProfit: 46, stat: "com", desc: "經營米糧肉食，亂世剛需且可自供府邸糧草。" },
  { id: "shop_cloth", name: "錦繡布行", cost: 420, baseProfit: 62, stat: "com", desc: "經營蘇杭錦緞布匹，遇江南旺季獲利豐厚。" },
  { id: "shop_tea", name: "清風茶肆", cost: 480, baseProfit: 72, stat: "art", desc: "世家公子品茗議事之所，每月順帶打探一條血仇或政局消息。" },
  { id: "shop_book", name: "翰墨書肆", cost: 520, baseProfit: 76, stat: "lit", desc: "刻印話本典籍，提升本郡學風與家族聲望。" },
  { id: "shop_perfume", name: "玉露香粉店", cost: 580, baseProfit: 88, stat: "cha", desc: "專售名貴熏香與脂粉香油，世家名流趨之若鶩。" },
  { id: "shop_smith", name: "玄鐵鐵匠鋪", cost: 650, baseProfit: 96, stat: "mar", desc: "鍛造兵甲器械，戰時利潤暴漲並支援私兵裝備。" },
  { id: "shop_jewelry", name: "琳瑯珠寶行", cost: 880, baseProfit: 132, stat: "cha", desc: "專營名玉金簪，高門聘禮必備，利潤極高且每月額外增聲望與情意。" },
  { id: "shop_bamboo", name: "松竹館", cost: 960, baseProfit: 152, stat: "art", desc: "風雅瓦肆聽曲飲宴之所，財源滾滾且人脈廣博，偶有風月際遇。" },
  { id: "shop_bank", name: "通匯錢莊", cost: 1350, baseProfit: 220, stat: "sch", desc: "執掌匯兌借貸，需聲望達「縣中大戶」方能開設，月入千金。" }
];

// Cross-shop merchant guild synergy bonuses inspired by ancient Jiangnan & Shanxi merchant clans
const SHOP_SYNERGIES = [
  { id: "syn_silk_tea", name: "絲茶聯運商幫", reqText: "錦繡布行 ＋ 清風茶肆", reqAll: ["shop_cloth", "shop_tea"], profitBonus: 0.08, repBonus: 3, grainBonus: 0, affBonus: 0, troopDiscount: 0, desc: "全商鋪月利 +8% · 每月額外聲望 +3" },
  { id: "syn_grain_bank", name: "糧匯互保錢號", reqText: "糧肉鋪 ＋ 通匯錢莊", reqAll: ["shop_grain", "shop_bank"], profitBonus: 0.10, repBonus: 0, grainBonus: 10, affBonus: 0, troopDiscount: 0, desc: "全商鋪月利 +10% · 每月額外存糧 +10 擔" },
  { id: "syn_book_perfume", name: "雅韻風月文市", reqText: "翰墨書肆 ＋ 玉露香粉店／松竹館", reqAll: ["shop_book"], reqAny: ["shop_perfume", "shop_bamboo"], profitBonus: 0.08, repBonus: 0, grainBonus: 0, affBonus: 4, troopDiscount: 0, desc: "全商鋪月利 +8% · 每月額外情意 +4" },
  { id: "syn_smith_grain", name: "軍需鐵糧補給", reqText: "玄鐵鐵匠鋪 ＋ 糧肉鋪", reqAll: ["shop_smith", "shop_grain"], profitBonus: 0.08, repBonus: 0, grainBonus: 0, affBonus: 0, troopDiscount: 0.15, desc: "全商鋪月利 +8% · 私兵護院月餉 -15%" },
  { id: "syn_jade_silk", name: "錦玉華服商號", reqText: "錦繡布行 ＋ 琳瑯珠寶行", reqAll: ["shop_cloth", "shop_jewelry"], profitBonus: 0.08, repBonus: 4, grainBonus: 0, affBonus: 3, troopDiscount: 0, desc: "全商鋪月利 +8% · 每月額外聲望 +4 · 情意 +3" }
];

// Ceremonial generational epithets inscribed in the Clan Hall of Ancestors (once per head)
const HEAD_EPITHETS = [
  { id: "ep_revive", name: "中興之主", desc: "歷劫重振門庭，百廢俱興再造世家基業" },
  { id: "ep_scholar", name: "文曲柱國", desc: "耕讀傳家、青衿折桂，以清流文章立朝" },
  { id: "ep_merchant", name: "陶朱商聖", desc: "聯營商幫、富甲九州，積厚萬代義莊家底" },
  { id: "ep_martial", name: "鐵血平藩", desc: "練兵築塢、平叛雪仇，威震亂世諸鎮" }
];

const TRADE_GOODS = [
  { id: "good_tea", name: "雲霧名茶", specialtyKey: "茶葉", basePrice: 42, volatility: 0.35, unit: "箱" },
  { id: "good_silk", name: "蜀錦蘇繡", specialtyKey: "絲綢", basePrice: 78, volatility: 0.38, unit: "匹" },
  { id: "good_iron", name: "太原精鐵", specialtyKey: "精鐵", basePrice: 64, volatility: 0.42, unit: "錠" },
  { id: "good_book", name: "宋刻古籍", specialtyKey: "古籍", basePrice: 95, volatility: 0.30, unit: "函" },
  { id: "good_herb", name: "滇南靈藥", specialtyKey: "藥材", basePrice: 56, volatility: 0.40, unit: "包" },
  { id: "good_wine", name: "會稽陳釀", specialtyKey: "名酒", basePrice: 48, volatility: 0.32, unit: "罈" },
  { id: "good_jade", name: "南海明玉", specialtyKey: "玉器", basePrice: 135, volatility: 0.45, unit: "方" },
  { id: "good_salt", name: "廣陵官鹽", specialtyKey: "官鹽", basePrice: 88, volatility: 0.36, unit: "引" }
];

const PREFECTURE_DECREES = [
  { id: "dec_kencao", name: "墾草令", desc: "鼓勵開墾荒田，農莊糧食與佃租收益 +25%，商稅微降。" },
  { id: "dec_qingmiao", name: "青苗法", desc: "春貸秋還賑濟農戶，民心大增，每月政績 +5。" },
  { id: "dec_shiyi", name: "市易法", desc: "官府調劑百貨有無，城中商鋪利潤 +20%，行市波動更利套利。" },
  { id: "dec_moyi", name: "募役法", desc: "以銀代役減輕民怨，本郡安全與治安大幅上升。" },
  { id: "dec_taiyang", name: "胎養令", desc: "凡本郡男子懷胎孕育者，官府賜胎養穀並免丁稅，全族孕夫安胎穩固、懷孕率 +3%。" }
];

const CLAN_DOCTRINES = [
  { id: "doc_scholar", name: "詩書傳家", desc: "全族文才修習 +20%，科舉入仕勝算額外 +8%。" },
  { id: "doc_martial", name: "忠武立門", desc: "全族武藝修習 +20%，平叛剿匪戰力 +8%。" },
  { id: "doc_commerce", name: "貨殖興邦", desc: "商鋪利潤與農莊佃租永久 +18%，行市手續費全免。" },
  { id: "doc_romance", name: "深情不負", desc: "所有人物好感增幅 +20%，後宅和睦度極易維持。" },
  { id: "doc_bloodline", name: "枝繁葉茂", desc: "子嗣天資下限提高，族人壽元 +8 年，孕期更為平順。" },
  { id: "doc_vengeance", name: "枕戈待旦", desc: "查訪血仇線索效率 +30%，計謀修習與朝堂論辯勝算 +10%。" }
];

// Classical Chinese Clan Endowment (Yizhuang) monthly charter policies funded by clanTreasury (>= 300 silver)
const CLAN_STIPEND_POLICIES = [
  { id: "stipend_frugal", name: "節儉積蓄 · 閉門生息", reqTreasury: 0, keepInterest: 1.0, desc: "族庫義莊月息 100% 留存滾存，穩積萬世銀底。" },
  { id: "stipend_scholars", name: "義莊資學 · 科舉膏火", reqTreasury: 300, keepInterest: 0.65, desc: "需族庫≥300兩 · 撥三成半月息資助族學膏火：在世子嗣每月文才+1/計謀+1，全族科舉勝算 +5%。" },
  { id: "stipend_relief", name: "宗族義賑 · 仁德廣布", reqTreasury: 300, keepInterest: 0.60, desc: "需族庫≥300兩 · 撥四成月息施糧濟貧：每月聲望+3/清譽+3/和睦+4，亂匪夜劫風險再降 25%。" },
  { id: "stipend_war", name: "塢堡練軍 · 義勇賞格", reqTreasury: 300, keepInterest: 0.60, desc: "需族庫≥300兩 · 撥四成月息犒賞義勇：每月私兵士氣+5/軍功+5，沙場戰力永久 +8。" }
];

// Multi-generation Clan Ancestral Classics authored by accomplished heads (stat >= 80)
const CLAN_CLASSICS = [
  { id: "cls_lit", name: "《世家經義註》", stat: "lit", statLabel: "文才", cost: 150, desc: "世代傳承之經史註解，全族科舉勝算永久 +5%，新生兒文才底蘊 +5。" },
  { id: "cls_mar", name: "《塢堡兵略譜》", stat: "mar", statLabel: "武藝", cost: 150, desc: "亂世守堡與騎射兵書，沙場戰力永久 +8，新生兒武藝底蘊 +5。" },
  { id: "cls_com", name: "《九州貨殖志》", stat: "com", statLabel: "商才", cost: 150, desc: "詳錄十三郡商路秘訣，商鋪與農莊收益永久 +6%，新生兒商才底蘊 +5。" },
  { id: "cls_art", name: "《異瞳雅樂譜》", stat: "art", statLabel: "藝才", cost: 150, desc: "流傳九州之琴譜風雅，人物好感增幅永久 +8%，新生兒藝才底蘊 +5。" },
  { id: "cls_sch", name: "《門閥權衡策》", stat: "sch", statLabel: "計謀", cost: 150, desc: "朝堂制衡與合縱秘策，策論交鋒戰力永久 +8，新生兒計謀底蘊 +5。" }
];

const ITEM_CATALOG = [
  { id: "book_analects", name: "《四書集註》", type: "book", price: 90, stat: "lit", value: 3, desc: "科舉必讀經義典籍，研讀可增文才 +3。" },
  { id: "book_artofwar", name: "《孫吳兵略》", type: "book", price: 110, stat: "mar", value: 3, desc: "古代行軍布陣兵書，研讀可增武藝 +3。" },
  { id: "book_merchant", name: "《陶朱貨殖錄》", type: "book", price: 110, stat: "com", value: 3, desc: "商聖遺篇，記盡囤積居奇之法，研讀增商才 +3。" },
  { id: "book_music", name: "《廣陵琴譜》", type: "book", price: 100, stat: "art", value: 3, desc: "名家手抄古譜，研讀可增藝才 +3。" },
  { id: "book_intrigue", name: "《縱橫策論》", type: "book", price: 130, stat: "sch", value: 4, desc: "朝堂權謀與游說秘本，研讀可增計謀 +4。" },
  { id: "book_opera", name: "《牡丹亭秘本》", type: "book", price: 85, stat: "cha", value: 5, desc: "風雅戲曲話本，研讀增魅力 +5，亦極受世家公子喜愛。" },
  { id: "med_heal", name: "金瘡玉露膏", type: "medicine", price: 75, health: 5, desc: "名醫配製傷藥，立即恢復健康 +5、消除傷病。" },
  { id: "med_fetus", name: "紫蘇安胎飲", type: "medicine", price: 120, fetalCare: 5, desc: "太醫院安胎溫補良方，孕期服用令胎象大穩、降滑胎難產風險（健康 +4、心情 +4）；產後落月子虧虛時服用亦可溫補胞宮化解虧虛。" },
  { id: "med_fertility", name: "麒麟送子湯", type: "medicine", price: 240, fertilityBoost: 0.25, desc: "溫陽固本奇藥，歡好前服用可令當次被內射方受孕率額外 +25%（疊加至 40%）。" },
  { id: "med_contraceptive", name: "玉露避子湯", type: "medicine", price: 85, contraceptive: true, desc: "名醫秘配清涼草藥湯，歡好時服用可令當次受孕機率降至 0%，最宜防範婚前或外室意外受孕。" },
  { id: "med_aphrodisiac", name: "合歡醉春散", type: "medicine", price: 180, aphrodisiac: true, desc: "西域傳入的催情異香，歡好時觸發熾烈忘情劇情，好感與情動大幅激增。" },
  { id: "med_longevity", name: "龜齡延壽丹", type: "medicine", price: 680, lifespan: 4, desc: "珍稀養生大藥，服用後壽元上限 +4 年、健康全滿。" },
  { id: "med_mood", name: "醉仙桃花釀", type: "medicine", price: 65, mood: 5, stamina: 5, desc: "會稽佳釀，獨飲或對酌皆宜，心情 +5、體力 +5。" },
  { id: "gift_sachet", name: "艾草香囊", type: "gift", price: 42, affinity: 3, desc: "貨郎攤上常見的精巧香囊，物美價廉，前期贈人增友誼 +3。" },
  { id: "gift_silk", name: "蘇繡絲帕", type: "gift", price: 85, affinity: 4, desc: "江南名工蘇繡冰絲方帕，暗繡蘭草雲紋，贈予心儀之人增友誼 +4 與愛戀。" },
  { id: "gift_fan", name: "湘妃竹折扇", type: "gift", price: 110, affinity: 4, desc: "名家題詩折扇，贈予文人雅士極易博得歡心（友誼 +4）。" },
  { id: "gift_jade", name: "羊脂白玉珮", type: "gift", price: 220, affinity: 5, desc: "溫潤無瑕的古玉，贈予心儀之人好感大增（友誼 +5）。" },
  { id: "gift_sword", name: "青釭佩劍", type: "gift", price: 280, affinity: 5, combat: 5, desc: "寒光凜冽的寶劍，既可自佩增戰力，也可贈予武將結交（友誼 +5）。" },
  { id: "gift_horse", name: "照夜玉獅子", type: "horse", price: 460, affinity: 5, combat: 5, desc: "日行千里的西域駿馬，大幅縮短跨郡行旅耗時並提升戰力（贈予友誼 +5）。" },
  // Intimate Relics (12 collectible romance artifacts)
  { id: "relic_oil", name: "沉水香玉露油", type: "relic", price: 220, charmBonus: 8, desc: "以南海沉香與茶油秘製，溫熱潤滑，令歡好纏綿倍添旖旎。" },
  { id: "relic_ribbon", name: "鮫綃紅綾帶", type: "relic", price: 260, charmBonus: 7, desc: "柔滑勝雪的紅綃絲帶，輕纏腕間便令帳中情趣橫生。" },
  { id: "relic_incense", name: "暖玉合歡爐", type: "relic", price: 320, charmBonus: 7, desc: "點燃時滿室暖香氤氳，驅散冬寒，令雙方情動難抑。" },
  { id: "relic_bell", name: "鎏金玉踝鈴", type: "relic", price: 280, charmBonus: 7, desc: "步履與輾轉間發出細碎清鳴，撩撥心弦。" },
  { id: "relic_jade_rod", name: "羊脂暖玉勢", type: "relic", price: 360, charmBonus: 8, desc: "溫水浸潤後觸手生溫的雕花暖玉器，為帳中添無盡感官刺激。" },
  { id: "relic_brush", name: "狼毫點絳筆", type: "relic", price: 240, charmBonus: 9, desc: "蘸取花露於肌膚鎖骨描畫詩句，風流雅致又惹人戰慄。" },
  { id: "relic_winecup", name: "雙鸞合巹杯", type: "relic", price: 300, charmBonus: 7, desc: "交杯共飲佳釀，最宜花燭之夜或定情之時。" },
  { id: "relic_mirror", name: "菱花鎏金鏡", type: "relic", price: 340, charmBonus: 7, desc: "映照帳中相擁剪影，令羞赧與沉溺交織難分。" },
  { id: "relic_feather", name: "孔雀翠羽拂", type: "relic", price: 250, charmBonus: 9, desc: "輕掃耳際腰窩，激起陣陣細密酥麻與輕喘。" },
  { id: "relic_chain", name: "銀絲鏤空鐲", type: "relic", price: 380, charmBonus: 8, desc: "細緻銀鏈相連的腕鐲，觸膚微涼，專為偏執深情之人預備。" },
  { id: "relic_beads", name: "暖玉連心珠", type: "relic", price: 420, charmBonus: 8, desc: "串以金絲的溫潤玉珠，考驗定力與情慾極限。" },
  { id: "relic_brocade", name: "雲錦鴛鴦被", type: "relic", price: 480, charmBonus: 8, desc: "蜀錦織就的雙人錦被，令每一次溫存皆如新婚燕爾。" }
];

const REVENGE_ACTS = [
  {
    act: 1, title: "第一卷 · 廢墟殘牌", clueReq: 1, tierHint: "市井外圍線索（1–4條）：打工、說書、茶肆、市井奇遇偶有所獲（至少隔 3 月）",
    summary: "在殘破祖宅的瓦礫與茶肆流言中，你發現當年截殺車隊的「黑風寨」匪徒身佩軍中制式短弩，絕非尋常流寇。",
    rewardRep: 4, rewardSilver: 90
  },
  {
    act: 2, title: "第二卷 · 鬼童蹤跡", clueReq: 3, tierHint: "市井外圍線索（1–4條）：拼湊市井目擊與匪幫運贓風聲，查明當夜領隊匪首",
    summary: "順著暗市線索查出當夜帶隊劫殺的頭目正是盤踞山林的「鬼童丸」，他手裡竟握有你族當年的地契與半塊兵符。",
    rewardRep: 4, rewardSilver: 140
  },
  {
    act: 3, title: "第三卷 · 湘楚軍師", clueReq: 6, tierHint: "暗網深查線索（5–9條）：市井流言已難觸及核心，須憑暗探密諜、私獄審訊、別房密網、鬼市或買通匪線追查（至少隔 2 月）",
    summary: "逼問匪眾後得知真正調度截殺路線的幕後軍師乃長沙黑風寨的「茶朔洵」，此人與京中權貴密信往來長達五年。",
    rewardRep: 5, rewardSilver: 200
  },
  {
    act: 4, title: "第四卷 · 朝堂密卷", clueReq: 10, tierHint: "朝堂高階鐵證（10–14條）：須藉刑部覆審、御史巡按、朝堂密案事件，或家族達四階且暗探計謀≥75／塢堡圍牆Lv.3+私獄深審取得",
    summary: "結合大理寺舊檔與暗市帳冊，真相昭然若揭：當年你族掌握了朝中貪墨軍餉與勾結叛軍的鐵證，才遭借匪之手滅門封口。",
    rewardRep: 5, rewardSilver: 260
  },
  {
    act: 5, title: "終卷 · 血債血償", clueReq: 15, tierHint: "終戰昭雪（15條）：集滿 10 條鐵證後親率義師擊破長沙黑風總寨方可昭雪滿門",
    summary: "平定黑風匪巢、於金殿呈上血證昭雪滿門！先祖牌位重入太廟配享，家族沉冤得雪，世家威名響徹九州。",
    rewardRep: 5, rewardSilver: 320
  }
];

const ACHIEVEMENTS = [
  { id: "ach_repair1", name: "遮風蔽雨", desc: "首次修復祖宅正房與宗祠" },
  { id: "ach_first_work", name: "白手營生", desc: "身無分文起步，於亂世市井靠雙手掙得第一桶工錢" },
  { id: "ach_fortress", name: "亂世塢堡", desc: "將塢堡圍牆修築至 Lv.3 以上並招滿三名護院，固若金湯" },
  { id: "ach_first_shop", name: "初涉貨殖", desc: "購置家族第一間城中商鋪" },
  { id: "ach_shop_guild", name: "商幫聯號", desc: "湊成任一組跨業商號聯營商幫，縱橫九州商道" },
  { id: "ach_first_farm", name: "良田千頃", desc: "購置農莊並招滿 20 名佃農設立莊頭" },
  { id: "ach_farm_waterworks", name: "興修水利", desc: "為家族郊外莊園興修水利渠堰，旱澇保收澤被鄉里" },
  { id: "ach_xiucai", name: "青衿折桂", desc: "通過童試取得秀才功名" },
  { id: "ach_jinshi", name: "金榜題名", desc: "殿試高中進士或奪得狀元" },
  { id: "ach_governor", name: "主政一方", desc: "官至郡守並頒布郡政令" },
  { id: "ach_chancellor", name: "一人之下", desc: "官拜當朝宰相，權傾朝野" },
  { id: "ach_duke", name: "裂土封侯", desc: "憑軍功獲封爵位並統率私兵" },
  { id: "ach_first_love", name: "傾心相許", desc: "與心儀之人結為正室或定情" },
  { id: "ach_first_night", name: "初試雲雨", desc: "締結珍貴初夜，破開處子之身或初泄元陽" },
  { id: "ach_first_preg", name: "喜脈初現", desc: "觸發首次男子受孕事件" },
  { id: "ach_first_child", name: "香火重續", desc: "誕下家族新一代血脈子嗣" },
  { id: "ach_zhuazhou", name: "抓周承志", desc: "為族中幼子舉辦周歲抓周大禮" },
  { id: "ach_clan_trial", name: "家學大比", desc: "舉辦年度宗族文武大比，拔擢族中俊彥並凝聚家風" },
  { id: "ach_grand_sacrifice", name: "宗祠大祭", desc: "舉辦三牲花雕宗祠大祭告慰先靈，凝聚全族氣運" },
  { id: "ach_clan_classic", name: "著書傳世", desc: "由宗族名賢撰寫並珍藏第一部世代傳承的鎮族家學典籍" },
  { id: "ach_love_token", name: "定情信物", desc: "與心儀之人互換定情信物，兩情相悅永結同心" },
  { id: "ach_soulmate", name: "靈魂知己", desc: "與心儀之人好感達 85 且默契達 50 以上，結成生死相許之知己" },
  { id: "ach_golden_marriage", name: "琴瑟和鳴", desc: "與正室或側君相守滿一載以上，且好感達 85、後宅和睦達 75 以上" },
  { id: "ach_rain_dew", name: "雨露均霑", desc: "成婚後克盡家主月房之儀，於暖閣溫存正室、側君或正側全行護持後宅和睦" },
  { id: "ach_clan_endowment", name: "義莊千秋", desc: "於宗族義莊族庫積銀達 500 兩以上並啟用資學、義賑或練軍章程，惠澤萬代" },
  { id: "ach_imperial_merit", name: "京察卓異", desc: "任官期間於三年朝廷京察大計獲評「上上考 · 卓異嘉獎」，清望震動朝野" },
  { id: "ach_clan_heirloom", name: "鎮族傳家寶", desc: "於世家宗祠鍛造或收錄首件世代傳承之鎮族傳家寶，基業永固" },
  { id: "ach_silk_caravan", name: "駝鈴九州", desc: "於亂世派遣家族商隊完成跨郡商道押運滿三次，貨殖富通南北" },
  { id: "ach_court_faction", name: "朝堂縱橫", desc: "於五季亂世朝堂擇定清流、軍勳或商閥派系並推動首次派系運作" },
  { id: "ach_clan_disciples", name: "桃李滿門", desc: "開辦宗族書院招收門生並培育首名門生出師立業，門生故吏遍天下" },
  { id: "ach_imperial_pillar", name: "擎天柱國", desc: "於五季亂世捐糧賑畿、輸餉助邊或撥兵勤王滿二次，功在社稷名垂青史" },
  { id: "ach_clan_branches", name: "遍佈九州", desc: "於九州已平定外郡設立至少二座世家別院據點，商脈與聲威輻射四方" },
  { id: "ach_sworn_brothers", name: "義結金蘭", desc: "於亂世香案焚香歃酒，與肝膽相照之九州名士結為金蘭異姓兄弟" },
  { id: "ach_antique_patron", name: "博物名門", desc: "於九州古玩雅集收藏至少三件前朝傳世書畫古玩，清流雅望冠絕一時" },
  { id: "ach_clan_assembly", name: "宗族大議", desc: "於祖宅正房親自主持年度宗族大議，統籌全族文教、帳目、內宅與軍備" },
  { id: "ach_longevity_tonic", name: "杏林延年", desc: "於宗族秘藥養生館煉製延壽或養生秘方滿二次，守護家主與摯愛長生安康" },
  { id: "ach_fief_estate", name: "封邑千秋", desc: "受封爵位後興建封地義倉、榷場、武備庫或官學累計達四級，造就萬世封疆基業" },
  { id: "ach_grand_tournament", name: "冠絕九州", desc: "親赴九州清流詩畫大典或演武論劍盛會力壓群雄奪得魁首，威名遠播" },
  { id: "ach_clan_brand", name: "百年老字號", desc: "於世家秘坊研製獨門傳世名品特銷或進貢滿三批，創下九州百年金字招牌" },
  { id: "ach_child_grand_tour", name: "萬里游學", desc: "遣送族中年滿十二歲子嗣出外游學歷練滿二次，磨礪一代世家英才" },
  { id: "ach_imperial_plaques", name: "御匾高懸", desc: "獲朝廷勅賜並高懸至少二塊金字御匾於世家門楣，名留青史光耀百代" },
  { id: "ach_sworn_marriage", name: "金蘭連理", desc: "與昔日焚香結拜之金蘭義兄弟日久生情、正式提親成婚，八拜之交終成白首連理" },
  { id: "ach_virgin_wedding", name: "完璧良緣", desc: "受方恪守冰清處子之身明媒完婚，於大婚花燭夜交付清白，為九州門閥傳為美談" },
  { id: "ach_legitimate_heir", name: "嫡脈正統", desc: "誕下正室所出異瞳嫡子，或於世家宗祠為庶出／外室子行記嫡歸宗大禮，光大正統宗譜" },
  { id: "ach_six_rites_wedding", name: "三書六禮", desc: "依足「納采問名、納吉納徵、請期親迎」世家六禮儀制完成十里紅妝盛大婚禮" },
  { id: "ach_ancestral_tomb", name: "松柏承蔭", desc: "於世家祖陵墓園修築至少二處永恆碑林、松柏或牌位閣，慎終追遠庇蔭百代子孫" },
  { id: "ach_clan_mines", name: "山澤之利", desc: "於九州勘察並領取至少二處山場鹽鐵銅玉礦脈，穩固亂世世家萬世財源與軍需" },
  { id: "ach_martial_jinshi", name: "武舉登科", desc: "於亂世武科校場連克強敵，高中武進士或奪得武狀元名揚軍鎮" },
  { id: "ach_rebel_intrigue", name: "縱橫捭闔", desc: "於五季烽火中施展離間、勸降或驅虎吞狼等叛軍陰謀外交滿二次（或成功不戰勸降一郡叛軍）" },
  { id: "ach_child_general", name: "將門虎子", desc: "培育族中異瞳子嗣高中武進士，或派遣成年子弟從軍征戰建功滿二次" },
  { id: "ach_clan_discipline", name: "治家有方", desc: "於世家宗祠循序教誨管束子嗣（累計二次或成功革除性格缺陷）且維繫後宅和睦 ≥ 70" },
  { id: "ach_clan_ministers", name: "滿門公卿", desc: "同時有至少二名族人／門客入仕在官，或任一族官於朝堂考評升至從四品監察御史以上" },
  { id: "ach_branch_lords", name: "分房鎮州", desc: "委派族中成年子弟出任外郡別房房主坐鎮九州，構建跨郡門閥支脈" },
  { id: "ach_six_ministries", name: "部院權衡", desc: "官入六部（正四品六部郎中以上）並親自主持六部實權政務批示滿二次，執掌天下銓選財賦兵刑" },
  { id: "ach_royal_kin", name: "天潢皇親", desc: "與「洛京殘淵宗室」聯姻結親或歃血會盟並獲冊封「皇親家族」，或參與御前立儲議政／奏請御旨賜婚滿二次" },
  { id: "ach_trade_contract", name: "九州契主", desc: "與友好世家簽訂並履約滿期至少一份跨年特產供貨合約，或同時執掌二份跨郡供貨長約" },
  { id: "ach_kingmaker", name: "從龍定策", desc: "於五季易鼎或藩鎮逼宮風雲中，憑儲君押注建下從龍定策之功，或保駕護君／從龍改朝成功" },
  { id: "ach_provincial_network", name: "藩屏九州", desc: "委派別房房主坐鎮外郡並頒行別房軍政密令滿二次，或於單次整頓中一鍵集體擴建至少二處產業" },
  { id: "ach_family_correspondence", name: "鴻雁家書", desc: "批覆來自外郡別房房主或在官族嗣之飛鴿家書滿二封，尺素傳情維繫跨郡血脈" },
  { id: "ach_steward_master", name: "大總管治家", desc: "運籌全族高效治家：使用一鍵集體督課、一鍵補派商鋪掌櫃或一鍵統修府邸建築累計滿二次" },
  { id: "ach_self_match", name: "良緣自薦", desc: "於飛鴿家書中核准成年子嗣自薦之世家良緣成全美事，或累計批覆族嗣家書滿三封" },
  { id: "ach_generation_poem", name: "玉牒排輩", desc: "於世家宗譜訂立世代傳承之宗族字輩詩並刻入玉牒，昭明長幼輩分與門庭法度" },
  { id: "ach_disaster_relief", name: "救災活民", desc: "於五季亂世親自主持撥銀或開倉放糧平息九州郡邑天災滿二次，澤被蒼生清望永流" },
  { id: "ach_ancestral_tablets", name: "牌位入祠", desc: "於世家宗祠親手製作並供奉先人靈位，慎終追遠永受陰德與聲望庇蔭" },
  { id: "ach_spy_network", name: "耳目遍九州", desc: "委任暗探密諜門客並親批調遣暗探密令累計滿三次，坐鎮深宅而洞悉天下風雲" },
  { id: "ach_famous_academy", name: "名山求學", desc: "率本人或族嗣親赴白鹿、岳麓、浣花等九州名山書院拜師進修滿二次，博采天下學脈" },
  { id: "ach_opera_troupe", name: "梨園清韻", desc: "於戲台花廳組建世家私家梨園戲班並排演傳世話本開戲滿二次，絲竹清歌傳譽九州" },
  { id: "ach_retired_statesman", name: "功成身退", desc: "官居要職上表告老致仕榮歸，留得門生故吏與太上老家主遺澤庇蔭後世子孫" },
  { id: "ach_guild_chairman", name: "九州商魁", desc: "派駐非在官族人或門客承接九州商會任務並登頂九州商會會長，執掌特產關稅與行市定價權" },
  { id: "ach_clan_library", name: "萬卷藏書", desc: "修築府邸藏書閣並入閣珍藏至少三部傳世典籍，啟用族嗣自動借閱以文脈傳家" },
  { id: "ach_retainer_advisor", name: "運籌幕府", desc: "舉薦高計謀家族門客出任九州望族或皇室幕僚，以智囊外交合縱連橫" },
  { id: "ach_pawn_master", name: "典當周轉", desc: "於城中當鋪實物典當珍品換現並於限期內贖回，或成功操作典當周轉累計滿二次" },
  { id: "ach_cadet_branch", name: "分房立戶", desc: "為成年非世子族嗣撥銀析產自立同姓別房門戶，開枝散葉形成聯宗世交外援" },
  { id: "ach_escort_master", name: "威震鏢局", desc: "透過鏢局保價或委派高武藝族嗣、門客隨行押運跨郡商隊並圓滿凱旋累計滿二次" },
  { id: "ach_imperial_decree_match", name: "御賜良緣", desc: "以皇親或高官勳爵之尊上表奏請天子下旨為族中成年子嗣賜婚九州望族，天潢作媒光耀門庭" },
  { id: "ach_grand_hunt", name: "秋獮射鵰", desc: "率領族中子弟、配偶或門客赴圍場狩獵騎射累計滿二次，弓馬傳家並滿載山珍入庫" },
  { id: "ach_censor_inspector", name: "巡按清風", desc: "以重臣身份或藉族官脈絡奉旨巡按九州郡縣、清查財政與吏治累計滿二次，威震官場" },
  { id: "ach_bumper_harvest", name: "五穀豐登", desc: "為家族郊外農莊細調三業配比並施用季節一鍵肥田累計滿二次，倉廩豐實惠澤鄉里" },
  { id: "ach_court_fellowship", name: "朝堂同寅", desc: "每月設席宴請朝中官員同僚、滿足席間所需並厚結官場同寅累計滿二次，滿朝皆故舊" },
  { id: "ach_home_banquet_affair", name: "醉臥花廳", desc: "於府中花廳設家宴款待朝堂同僚，酒酣耳熱間觸發並經歷一段刻骨銘心的醉夜秘情" },
  { id: "ach_mansion_garden", name: "園林勝境", desc: "於世家府邸修築至少三處園林雅景（影壁、牌坊、涼亭、銀杏、松柏或荷池），清雅環境澤被闔府" },
  { id: "ach_match_contest", name: "擂台招親", desc: "為家主本人或成年子弟舉辦世家比文／比武招親大會，以才武擇良緣並震動九州門閥" },
  { id: "ach_master_brewer", name: "蘭陵美酒", desc: "於世家私家釀酒坊釀造陳年黃酒、紅曲酒或菊花酒並與西域酒商議價或留窖犒賞累計滿二次" },
  { id: "ach_imperial_memorial", name: "鐵面奏疏", desc: "於朝堂上呈御前奏摺請兵收復失郡或彈劾敵對世家累計滿二次，威震洛京朝野" },
  { id: "ach_teahouse_salon", name: "清茶結客", desc: "於城中茶肆雅座品茗交遊、廣結市井商賈與世家名士累計滿三次，坐擁九州人脈" },
  { id: "ach_famous_steeds", name: "駿馬千金", desc: "於九州騾馬市為家主、子嗣或門客伴侶購置至少二匹名駒入廄馴養，威震獵場與軍陣" },
  { id: "ach_fief_reclaim", name: "開疆闢土", desc: "於爵位封邑徵調民夫夷山闢田、開湖植林或收編流民入營累計滿二次，經營鐵桶基業" },
  { id: "ach_imperial_selection", name: "椒房承恩", desc: "舉薦族中絕色俊彥子嗣赴洛京參與皇家君侍選秀並獲封宮廷位分，從此與天家深結殊榮" },
  { id: "ach_temple_blessing", name: "香火鼎盛", desc: "於府邸或郡城文廟、武廟及財神廟虔誠上香禮拜求籤累計滿三次，神明庇佑文武財運亨通" },
  { id: "ach_governor_builder", name: "良牧興城", desc: "主政本郡期間營建民生民房、招標商鋪或修繕城防公署累計滿二次，百廢俱興、本郡商鋪繁榮日盛" },
  { id: "ach_private_prison", name: "鐵牢問獄", desc: "於府中私獄地牢緝拿敵族細作、山匪眼線或勒索地痞並審訊、索贖或移交法辦累計滿二次，威懾宵小" },
  { id: "ach_school_master", name: "杏壇名師", desc: "於家族私塾延聘大儒名師或高才族親任主講先生並主持族學講席累計滿二次，書香武風代代相傳" },
  { id: "ach_iron_army", name: "甲堅兵利", desc: "強化私兵軍械甲冑累計達三階並佈署九州私兵駐防大營，精兵強將拱衛門庭與封邑" },
  { id: "ach_just_magistrate", name: "青天明鏡", desc: "奉命親審州郡官場吏治大案並完成裁斷結案累計滿二次，明斷是非威震官場" },
  { id: "ach_trade_network", name: "貨通九州", desc: "透過外郡別院遠程聯鎖調撥跨郡特產貨殖累計滿三次，足不出戶盡攬九州商利" },
  { id: "ach_war_patron", name: "勤王護國", desc: "於亂世籌措軍糧、捐輸軍餉或遣私兵協防叛亂州郡累計滿二次，忠義威望震動洛京" },
  { id: "ach_clan_apothecary", name: "岐黃丹房", desc: "於世家藥廬開爐自煉常備傷藥、安胎飲或秘方丹藥累計滿二次，自給自足惠澤全族" },
  { id: "ach_grand_rites", name: "冠禮壽典", desc: "於宗祠為成年子嗣舉辦加冠定字大禮或為家主設整壽賀壽大典累計滿二次，禮樂傳家名動九州" },
  { id: "ach_personal_guard", name: "貼身親衛", desc: "委任武藝超群（≥65）之忠心門客、伴侶或成年子嗣出任家主貼身親衛並備妥府中護衛，亂世護駕無虞" },
  { id: "ach_ancestral_funeral", name: "慎終追遠", desc: "為故去先祖或辭世族人操辦宗族治喪歸葬與神道墓誌碑刻大典，仁孝傳家威望遠播" },
  { id: "ach_ally_coalition", name: "合縱聯軍", desc: "憑九州商盟或歃血盟約持虎符向友好世家借兵協戰或聯軍平叛累計滿二次，合縱連橫威震藩鎮" },
  { id: "ach_hereditary_patron", name: "恩蔭門生", desc: "憑高官爵位奏請聖上為成年子嗣「恩蔭補官」免試入仕，或調動出師門生故吏奧援朝商軍務累計滿二次" },
  { id: "ach_seasonal_banquets", name: "四季雅集", desc: "於府邸宴會閣舉辦賞花宴、賞荷詩會、重陽賞菊雅集或闔府團圓家宴累計滿三次，風雅名震九州" },
  { id: "ach_farm_procurement", name: "農政巨擘", desc: "憑名下郊外農莊承辦朝廷軍糧與江南織造等直供採辦大單累計滿二次，倉廩雄厚聞名朝野" },
  { id: "ach_shadow_intel", name: "耳目通天", desc: "依託暗探情報總司掌握九州動向並執行季節暗樁反制密令累計滿二次，運籌帷幄決勝千里" },
  { id: "ach_canal_tycoon", name: "漕運巨擘", desc: "於九州大運河籌組官鹽、綢緞或軍糧包船水運船隊並順利回航累計滿二次，水陸貨殖冠絕天下" },
  { id: "ach_cultural_patron", name: "風雅宗師", desc: "主持世家古玩書畫雅鑒、珍玩拍賣或名山清茗論道會累計滿二次，雅望清名傳誦九州士林" },
  { id: "ach_child_jinshi", name: "一門進士", desc: "族中子嗣考取進士金榜題名，成就世家一門簪纓盛景" },
  { id: "ach_branch_out", name: "開枝散葉", desc: "為族中成年子嗣操辦外娶聯姻，廣開世家支脈" },
  { id: "ach_branch_adopt", name: "過繼承祧", desc: "於宗祠過繼旁系支脈俊彥子弟承續世家香火" },
  { id: "ach_study_companion", name: "世家伴讀", desc: "邀約九州他族或市井非異瞳幼裔入府伴讀切磋，廣結世家下代香火情誼" },
  { id: "ach_secret_tryst", name: "暗香密約", desc: "避開世俗耳目與心動之人赴紅塵密約，留下刻骨銘心的私密情緣" },
  { id: "ach_allure_shield", name: "玄影護駕", desc: "訓練貼身玄影暗衛隨行護駕，於亂世中守護家主免遭強擄與宵小輕薄" },
  { id: "ach_grand_estate", name: "鐘鳴鼎食", desc: "將破敗祖宅自斷壁殘垣逐步擴建至「柱國華府」之氣象，光耀百年門庭" },
  { id: "ach_treasury", name: "義莊厚積", desc: "宗族族庫義莊存銀突破一千兩，亂世基業穩固" },
  { id: "ach_many_officials", name: "一門簪纓", desc: "保舉族中成年子嗣或門客出仕為官，成就一門多官盛景" },
  { id: "ach_clan_ally", name: "合縱連橫", desc: "透過門閥外交與九州名門締結商盟互市" },
  { id: "ach_blood_pact", name: "歃血會盟", desc: "於亂世與九州名門締結「歃血守望盟約」，休戚與共抵禦諸藩烽煙" },
  { id: "ach_retainer_team", name: "門客滿堂", desc: "延攬並委任三名以上家族門客各司其職" },
  { id: "ach_gen2", name: "薪火相傳", desc: "完成世代交替，由第二代家主接掌宗族" },
  { id: "ach_gen3", name: "三世簪纓", desc: "家族延續至第三代以上" },
  { id: "ach_gen5", name: "五世其昌", desc: "家族薪火綿延傳承至第五代以上，枝繁葉茂屹立亂世" },
  { id: "ach_gen10", name: "十代巨族", desc: "家族歷經十代以上家主承續不絕，成就名副其實的百年門閥" },
  { id: "ach_gen15", name: "十五世望族", desc: "家族跨越多朝綿延十五代以上仍巍然長存，鑄就萬世世家史詩" },
  { id: "ach_revenge", name: "血債血償", desc: "查明滅門真相並昭雪血仇" },
  { id: "ach_wealth10k", name: "富甲一郡", desc: "家族現銀突破一萬兩" },
  { id: "ach_relics6", name: "風月琳瑯", desc: "收藏六件以上紅塵秘器" },
  { id: "ach_banquet", name: "高朋滿座", desc: "在府邸戲台花廳舉辦世家雅宴" },
  { id: "ach_friendship_bond", name: "知交滿天下", desc: "與任一位性格名流完成「生死託付（友誼 90）」專屬友誼階段事件，肝膽相照" },
  { id: "ach_emperor", name: "問鼎九州", desc: "家族晉升為「萬世帝族」" }
];

const ENDINGS = [
  { id: "end_dynasty", name: "萬世帝族 · 乾坤獨斷", cond: "家族晉升萬世帝族並昭雪滅門血仇" },
  { id: "end_chancellor", name: "一門三宰相 · 柱國名門", cond: "官至正一品宰相且子嗣滿堂" },
  { id: "end_prince", name: "四世兩封王 · 鐵血世家", cond: "封郡王爵位、手握重兵平定亂世" },
  { id: "end_pure_love", name: "一生一雙人 · 歲月靜好", cond: "僅守一人白頭偕老，兒孫承歡膝下" },
  { id: "end_harem", name: "紅塵醉夢 · 滿園春色", cond: "正側室及知己五人以上且後宅和睦" },
  { id: "end_merchant", name: "陶朱再現 · 富可敵國", cond: "資產商鋪遍布九州，富甲天下" },
  { id: "end_revenge_lone", name: "孤刃雪恨 · 隱逸江湖", cond: "手刃血仇後功成身退，浪跡山河" },
  { id: "end_ten_generations", name: "十代長青 · 百年門閥", cond: "家族薪火連綿傳承滿十代以上且血脈猶存，歷經數朝易鼎巍然不倒" },
  { id: "end_extinct", name: "香火斷絕 · 世家凋零", cond: "家主身故時宗族無成年繼承人" }
];

// Annual realm trends affecting grain yields, market prices, imperial exams, and military merit
const WORLD_TRENDS = [
  { id: "trend_harvest", name: "風調雨順 · 豐年", desc: "九州五穀豐登，農莊糧產與佃租 +25%，米糧行價趨穩。", farmMult: 1.25, shopMult: 1.05, examBonus: 0, meritMult: 1.0, priceBias: { good_tea: 0.92, good_wine: 0.92 } },
  { id: "trend_drought", name: "大旱糧荒 · 物價騰貴", desc: "北地乾旱導致糧食與藥材奇缺，農莊收成 -20%，然屯糧與醫藥行市大漲！", farmMult: 0.80, shopMult: 0.95, examBonus: 0, meritMult: 1.0, priceBias: { good_herb: 1.32, good_salt: 1.25 } },
  { id: "trend_exam", name: "天子開恩科 · 文風鼎盛", desc: "朝廷特開恩科廣納賢才，本年科舉錄取勝算 +10%，古籍與書肆利潤大增。", farmMult: 1.0, shopMult: 1.12, examBonus: 10, meritMult: 1.0, priceBias: { good_book: 1.30, good_tea: 1.15 } },
  { id: "trend_war", name: "邊關告警 · 軍功重賞", desc: "朔漠與亂匪紛起，平叛軍功與戰陣繳獲 +25%，太原精鐵價格飆升。", farmMult: 0.95, shopMult: 1.0, examBonus: 0, meritMult: 1.25, priceBias: { good_iron: 1.38, good_herb: 1.18 } },
  { id: "trend_trade", name: "海舶通商 · 百業興旺", desc: "漕運與南海商路暢通無阻，城中商鋪月利 +20%，絲綢明玉銷路極旺。", farmMult: 1.05, shopMult: 1.20, examBonus: 0, meritMult: 1.0, priceBias: { good_silk: 1.26, good_jade: 1.28 } },
  { id: "trend_snow", name: "瑞雪兆豐 · 宗族祥瑞", desc: "寒冬瑞雪壓疫，全族每月聲望與和睦度額外提升，酒肆與香粉行市走高。", farmMult: 1.10, shopMult: 1.08, examBonus: 4, meritMult: 1.05, priceBias: { good_wine: 1.24, good_silk: 1.14 } }
];

// Seasonal traditional Chinese clan festivals (auto-triggered on festival day, also available manually)
const SEASONAL_FESTIVALS = {
  1: { id: "fest_lantern", day: 15, name: "上元燈會", cost: 80, desc: "火樹銀花夜，攜心儀之人或族人賞花燈猜燈謎，增進情緣與聲望。", rep: 3, mood: 4, aff: 4 },
  3: { id: "fest_qingming", day: 18, name: "清明祭祖", cost: 60, desc: "修葺祖墳、焚香告慰先考先父英靈，穩固家族風水與後宅和睦。", rep: 3, mood: 4, aff: 4 },
  5: { id: "fest_dragonboat", day: 5, name: "端午賽舟", cost: 75, desc: "江岸競渡、懸艾草佩香囊，驅除瘴癘傷病並提振族中武風。", rep: 3, mood: 4, aff: 3 },
  8: { id: "fest_midautumn", day: 15, name: "中秋團圓宴", cost: 110, desc: "明月當空共品桂花釀，犒賞正室側君、門客與子嗣，合族融融。", rep: 3, mood: 5, aff: 4 },
  12: { id: "fest_newyear", day: 28, name: "除夕守歲派歲銀", cost: 130, desc: "歲末給全府僕役、門客與子嗣發放壓歲紅封，祈願來年門庭更盛。", rep: 3, mood: 4, aff: 4 }
};

// First-birthday ceremony (Zhuazhou) items for young clan children (age 1-5)
const ZHUAZHOU_ITEMS = [
  { id: "zz_brush", name: "紫毫玉筆", stat: "lit", bonus: 8, desc: "抓中玉筆，預示來日文思泉湧、科舉登科（文才 +4）。" },
  { id: "zz_sword", name: "桃木長劍", stat: "mar", bonus: 8, desc: "抓中木劍，預示來日武略超群、封侯拜將（武藝 +4）。" },
  { id: "zz_abacus", name: "翡翠算盤", stat: "com", bonus: 8, desc: "抓中算盤，預示來日善理貨殖、富甲一方（商才 +4）。" },
  { id: "zz_flute", name: "白玉長簫", stat: "art", bonus: 8, desc: "抓中長簫，預示來日風雅絕塵、藝貫九州（藝才 +4）。" },
  { id: "zz_tally", name: "玄鐵兵符", stat: "sch", bonus: 8, desc: "抓中兵符，預示來日神機妙算、運籌帷幄（計謀 +4）。" },
  { id: "zz_sachet", name: "紅燭香囊", stat: "cha", bonus: 6, lucBonus: 5, desc: "抓中香囊，預示來日風華絕代、貴人桃花不絕（魅力 +3、幸運 +5）。" }
];

// Clan school directed education tracks for children (age 5-17)
const CHILD_EDUCATE_TRACKS = [
  { id: "trk_lit", name: "科舉文脈", stat: "lit", secStat: "sch", cost: 60, desc: "延請大儒講授經史策論，主升文才與計謀。" },
  { id: "trk_mar", name: "將門武脈", stat: "mar", secStat: "luc", cost: 60, desc: "於演武場習劍騎射，主升武藝與氣運膽識。" },
  { id: "trk_com", name: "商賈財脈", stat: "com", secStat: "sch", cost: 60, desc: "隨商號掌櫃核查行市帳冊，主升商才與計謀。" },
  { id: "trk_art", name: "琴棋雅韻", stat: "art", secStat: "cha", cost: 60, desc: "修習古琴丹青與禮儀風度，主升藝才與魅力。" },
  { id: "trk_sch", name: "權謀暗脈", stat: "sch", secStat: "lit", cost: 60, desc: "研習縱橫官場與世家制衡之術，主升計謀與文才。" }
];

// Functional retainer duties so recruited retainers deliver real strategic value
const RETAINER_DUTIES = {
  none: { id: "none", name: "閒居候命", desc: "暫未分派實職，僅日常隨侍。" },
  steward_shop: { id: "steward_shop", name: "商號總管", desc: "督理家族商鋪與農莊帳目，每月提升全體產業利潤（依商才加成）。" },
  tutor: { id: "tutor", name: "族學西席", desc: "坐鎮家族私塾授課，每月助益全體幼童少年成長並加速家主讀書。" },
  spy: { id: "spy", name: "暗探密諜", desc: "遊走茶肆暗市，每月有高機率自動探得血仇線索或商道情報。" },
  guard_captain: { id: "guard_captain", name: "護院教頭", desc: "操練府邸護院與私兵，沙場對決戰力永久大幅加成並抵禦匪探。" }
};

// Five Dynasties & Sixteen Kingdoms rotating political regimes with tangible everyday clan & market impact
const DYNASTY_ERAS = [
  { id: "era_liang", name: "後梁紛爭", subtitle: "五季初亂 · 十六藩鎮割據", desc: "大淵崩解，中原藩鎮稱帝、四方諸侯林立，胡漢交鋒十室九空。", salaryMult: 1.0, shopMult: 1.0, examBonus: 0, meritMult: 1.05, raidMult: 1.05, upkeepMult: 1.0, grainPriceMult: 1.08, effectText: "米糧微漲 +8% · 政績 +5% · 盜匪略增" },
  { id: "era_jin", name: "河東晉興", subtitle: "沙陀鐵騎南下 · 汴洛易主", desc: "太原鐵騎越過太行，中原兵戈四起，北方士族紛紛攜族南渡。", salaryMult: 0.95, shopMult: 0.94, examBonus: 0, meritMult: 1.18, raidMult: 1.18, upkeepMult: 1.06, grainPriceMult: 1.16, effectText: "戰時米糧 +16% · 商鋪 -6% · 官俸 -5% · 軍政 +18%" },
  { id: "era_han", name: "漢周更迭", subtitle: "兵強馬壯者為天子", desc: "天子如走馬燈般更替，唯有築牢塢堡、廣積糧草與私兵之世家方能長存。", salaryMult: 0.90, shopMult: 1.02, examBonus: 0, meritMult: 1.22, raidMult: 1.12, upkeepMult: 1.08, grainPriceMult: 1.12, effectText: "易代官俸 -10% · 宅防費 +8% · 軍政升遷 +22%" },
  { id: "era_nantang", name: "衣冠南渡", subtitle: "南北對峙 · 江南偏安", desc: "北地烽火未歇而江南文風鼎盛，丹陽、廣陵與蜀郡商路繁華。", salaryMult: 1.05, shopMult: 1.12, examBonus: 6, meritMult: 0.96, raidMult: 0.85, upkeepMult: 0.96, grainPriceMult: 0.94, effectText: "江南商鋪 +12% · 科舉 +6% · 官俸 +5% · 米糧趨穩" },
  { id: "era_wuhu", name: "胡漢爭雄", subtitle: "朔漠南侵 · 十六國烽煙", desc: "邊關軍情十萬火急，節度使重賞軍功，草莽英雄與舊族並起。", salaryMult: 0.92, shopMult: 0.92, examBonus: -2, meritMult: 1.25, raidMult: 1.25, upkeepMult: 1.10, grainPriceMult: 1.22, effectText: "烽煙米糧 +22% · 商鋪 -8% · 軍政 +25% · 匪警大增" }
];

// 4 Romantic Outing Spots for slow-burn emotional cultivation (once per month per NPC)
const ROMANTIC_DATE_SPOTS = [
  { id: "date_boat", name: "秦淮畫舫 · 泛舟夜話", cost: 35, stamina: 4, aff: 5, syn: 4, mood: 4, stat: "art", statGain: 1, desc: "明月照江波，於畫舫絲竹間並肩小酌訴心曲（友誼/愛戀漸增、默契+4、藝才+1）。" },
  { id: "date_flower", name: "曲院賞梅 · 執手對弈", cost: 20, stamina: 4, aff: 4, syn: 3, mood: 4, harmony: 3, stat: "lit", statGain: 1, desc: "疏影暗香下棋枰相對，溫雅閒適最增內宅和睦（友誼/愛戀漸增、文才+1、和睦+3）。" },
  { id: "date_lantern", name: "長街燈市 · 並肩看花燈", cost: 25, stamina: 4, aff: 4, syn: 3, mood: 4, affPts: 4, stat: "cha", statGain: 1, desc: "繁燈如晝人潮熙攘，暗中十指相扣添情意（友誼/愛戀漸增、情意+4、魅力+1）。" },
  { id: "date_spring", name: "山莊暖泉 · 雲霧談心", cost: 50, stamina: 4, aff: 4, syn: 4, mood: 4, desire: 4, health: 3, harmony: 4, desc: "碧水氤氳洗盡塵勞，貼耳細語情意翻湧（友誼/愛戀深增、情動+4、默契+4、健康+3）。" }
];

// Personalized love keepsakes matched to NPC temperament families
const LOVE_TOKENS_BY_GROUP = {
  "溫潤與書卷氣": "羊脂並蒂玉珮",
  "剛毅與威武感": "青釭雙穗劍繐",
  "清冷與出塵系": "霜雪玉簪同心結",
  "邪魅、陰柔與複雜氣質": "沉水紅綃並蒂囊"
};

// 4 Post-Marriage Daily/Monthly Rituals exclusive to living Spouses & Side Consorts
const MARRIED_LIFE_ACTIONS = [
  { id: "mact_pillow_talk", name: "枕畔夜話 · 紅燭交心", cost: 0, stamina: 4, aff: 4, syn: 4, harmony: 4, mood: 4, stat: "sch", statGain: 1, desc: "倚枕細訴朝堂政事與心底牽掛，心意相通（友誼/愛戀漸增、默契+4、和睦+4、心情+4、計謀+1）。" },
  { id: "mact_co_manage", name: "共理中饋 · 墨韻添香", cost: 0, stamina: 4, aff: 4, syn: 3, harmony: 4, mood: 3, silverGain: 35, stat: "com", statGain: 1, desc: "與枕邊人同核府邸帳冊並理順產業，省費得銀+35兩（伴侶商才≥75額外+35兩，友誼/愛戀漸增、和睦+4）。" },
  { id: "mact_brow_paint", name: "描眉束髮 · 暖閣溫情", cost: 0, stamina: 4, aff: 5, syn: 4, harmony: 4, desire: 4, affPts: 4, mood: 4, stat: "art", statGain: 1, desc: "晨起親手為伴侶束冠簪髮、理袖添香，溫存滿室（友誼/愛戀漸增、情動+4、和睦+4、情意+4、藝才+1）。" },
  { id: "mact_family_meal", name: "合家小膳 · 闔府團圓", cost: 30, stamina: 4, aff: 4, syn: 3, harmony: 4, mood: 4, health: 5, familyKids: true, desc: "備家常溫馨小菜與伴侶及府中異瞳子嗣同敘天倫（友誼/愛戀漸增、和睦+4、健康+5，在府子嗣好感+3、文藝+1）。" }
];

// 8 Zero-Silver Workplaces calibrated to realistic ancient chaotic-era livelihood wages with interactive workplace events
const WORK_GIGS = [
  {
    id: "gig_scribe", name: "書肆抄經代書", place: "翰墨書肆",
    stat: "lit", secStat: "art", stamina: 5, basePay: 5, grainReward: 0,
    risk: 0, heavyForPregnant: false, occMatch: ["occ_storyteller", "occ_pawnbroker", "occ_healer", "occ_noble"],
    clueChance: 0.03, allureGain: 0, cleanRepDelta: 1,
    desc: "替書肆抄錄經史、代街坊寫家書訴狀。亂世潤筆微薄但清淨穩當，依文才結薪並增文才 +1（易遇墨漬賠書或雅客賞字事件）。"
  },
  {
    id: "gig_dock", name: "碼頭糧行扛包", place: "漕運碼頭",
    stat: "mar", secStat: "com", stamina: 5, basePay: 4, grainReward: 3,
    risk: 0, heavyForPregnant: true, occMatch: ["occ_graincloth", "occ_peddler"],
    clueChance: 0.02, allureGain: 0, cleanRepDelta: 1,
    desc: "於漕運碼頭卸船扛糧包，掙的是血汗腳錢但管飯並發粗糧 3 擔，可解燃眉斷糧之急並練武藝 +1（孕期忌行，偶遇把頭剋扣或驟雨搶糧）。"
  },
  {
    id: "gig_tavern", name: "酒樓茶肆跑堂說書", place: "清風茶肆",
    stat: "art", secStat: "cha", stamina: 5, basePay: 5, grainReward: 1,
    risk: 0, heavyForPregnant: false, occMatch: ["occ_storyteller", "occ_beggar"],
    clueChance: 0.06, allureGain: 1, cleanRepDelta: 0,
    desc: "端茶遞水兼說段前朝逸聞，工錢雖薄但包餐餘糧 1 擔，並偶可於茶客隻言片語間聽聞市井外圍風聲（偶遇醉漢挑釁或隔牆密語）。"
  },
  {
    id: "gig_apothecary", name: "藥鋪碾藥學徒", place: "濟世藥堂",
    stat: "lit", secStat: "sch", stamina: 5, basePay: 5, grainReward: 0,
    risk: 0, heavyForPregnant: false, occMatch: ["occ_healer", "occ_diviner"],
    clueChance: 0.02, allureGain: 0, cleanRepDelta: 1,
    desc: "替坐堂郎中炮製草藥、謄寫藥方。學徒月錢微薄但能順帶調理氣血（健康 +3），偶獲掌櫃贈藥或遇錯藥驚魂。"
  },
  {
    id: "gig_pawn_clerk", name: "牙行當鋪鑑寶幫工", place: "長街當鋪",
    stat: "com", secStat: "sch", stamina: 5, basePay: 7, grainReward: 0,
    risk: 0, heavyForPregnant: false, occMatch: ["occ_pawnbroker", "occ_broker"],
    clueChance: 0.04, allureGain: 0, cleanRepDelta: 0,
    desc: "替當鋪與牙行估價典當器物、核對房田契紙。薪資略勝苦力、商才 +1，偶遇贗玉典當爭執或撿漏藏寶圖殘片。"
  },
  {
    id: "gig_escort", name: "亂世鏢局護商押運", place: "龍門鏢局",
    stat: "mar", secStat: "sch", stamina: 5, basePay: 14, grainReward: 2,
    risk: 0.30, heavyForPregnant: true, occMatch: ["occ_general", "occ_thug", "occ_bandit"],
    clueChance: 0.06, allureGain: 0, cleanRepDelta: 1,
    desc: "五代官道多匪，走鏢拿命換錢故酬銀最高！勝算依武藝與計謀檢定，安抵得酬＋武藝 +2＋聲望 +4；遇伏敗退將受傷並僅得微薄撫卹（孕期忌行）。"
  },
  {
    id: "gig_music_hall", name: "松竹館清音伴奏獻藝", place: "松竹風月閣",
    stat: "art", secStat: "cha", stamina: 5, basePay: 11, grainReward: 0,
    risk: 0, heavyForPregnant: false, occMatch: ["occ_courtesan", "occ_gambler", "occ_storyteller", "occ_noble"],
    clueChance: 0.04, allureGain: 3, cleanRepDelta: -2,
    desc: "憑異瞳姿色與琴藝戴紗伴奏清唱（賣藝守身、堅守元陽處子）。纏頭賞銀較尋常工坊優渥且艷名漸起，唯易引權貴滋擾並微損清譽 -2。"
  },
  {
    id: "gig_yamen_clerk", name: "藩鎮幕府刀筆書吏", place: "郡守衙門",
    stat: "lit", secStat: "sch", stamina: 5, basePay: 10, grainReward: 0,
    risk: 0, heavyForPregnant: false, reqLit: 40, occMatch: ["occ_broker", "occ_storyteller", "occ_official", "occ_general"],
    clueChance: 0.05, allureGain: 0, cleanRepDelta: 2,
    desc: "須文才達 40 或具秀才功名方可應聘。替節度使與郡衙起草公文軍報，工薪體面兼得政績 +4、清譽 +2，偶遇胥吏徇私誘惑。"
  }
];

// 4 Permanent Multi-Generation Clan Heirlooms housed in the Ancestral Hall (Lv.2+)
const CLAN_HEIRLOOMS = [
  {
    id: "hl_jade_seal",
    name: "傳世玄玉家主印",
    cost: 450,
    reqText: "家族聲望達 500 以上",
    desc: "墨玉精雕盤龍族印，永鎮宗祠：每月固定聲望 +5、清譽 +2，且與九州各世家外交修好與會盟成效 +20%。"
  },
  {
    id: "hl_inkstone",
    name: "端溪龍尾傳家硯",
    cost: 420,
    reqText: "家主文才 ≥ 70 或藏書閣 Lv.2+",
    desc: "前朝名匠端溪古硯，書香傳家：全族科舉高中勝算永久 +5%、家主攻讀經史進度 +15%，每逢新年全體在世子嗣文才 +1。"
  },
  {
    id: "hl_abacus",
    name: "紫檀黃金如意算盤",
    cost: 420,
    reqText: "家主商才 ≥ 70 或名下商鋪 ≥ 2 間",
    desc: "百年老紫檀嵌金珠算盤，貨殖興家：全體商鋪與農莊月利永久 +8%，九州貨殖行市進貨單價永久 -5%。"
  },
  {
    id: "hl_blade",
    name: "鎮宅玄鐵龍淵劍",
    cost: 480,
    reqText: "家主武藝 ≥ 70 或私兵達 100 人",
    desc: "百煉玄鐵龍紋重劍，鎮宅辟匪：沙場與切磋戰力永久 +7、私兵士氣每月 +3，並令未設防祖宅遭亂匪夜劫機率 -25%。"
  }
];

// 4 Chaotic-Era Cross-Prefecture Clan Caravan Trade Routes (monthly dispatch)
const CARAVAN_ROUTES = [
  {
    id: "route_canal", name: "江南漕運絲茶線", path: "丹陽 ⇄ 廣陵",
    capital: 120, minReturn: 175, maxReturn: 225, baseSafe: 76,
    repGain: 3, comGain: 1, meritGain: 0, grainBonus: 0, treasureChance: 0,
    desc: "沿江南運河往來丹陽與廣陵，水路安穩、本小利穩，最宜初興世家穩定生財。"
  },
  {
    id: "route_shu", name: "蜀道錦藥古棧線", path: "蜀郡 ⇄ 南郡",
    capital: 220, minReturn: 335, maxReturn: 420, baseSafe: 66,
    repGain: 4, comGain: 2, meritGain: 0, grainBonus: 12, treasureChance: 0.12,
    desc: "翻越巴蜀棧道販運蜀錦與滇南靈藥，獲利豐厚並順帶購回粗糧 +12 擔。"
  },
  {
    id: "route_north", name: "河東精鐵軍需線", path: "太原 ⇄ 三川",
    capital: 320, minReturn: 510, maxReturn: 640, baseSafe: 56,
    repGain: 5, comGain: 2, meritGain: 3, grainBonus: 6, treasureChance: 0.18,
    desc: "深入河東藩鎮押運精鐵軍械與草料，風險頗高然厚利兼得軍功 +3（宜備護院暗衛）。"
  },
  {
    id: "route_sea", name: "南海海舶明玉線", path: "南海 ⇄ 會稽",
    capital: 420, minReturn: 690, maxReturn: 880, baseSafe: 50,
    repGain: 5, comGain: 2, meritGain: 0, grainBonus: 0, treasureChance: 0.35,
    desc: "結伴海舶南下番禺販運明珠翡翠與異香，暴利驚人，更有高機率淘回藏寶殘片或稀世秘器！"
  }
];

// Imperial Court Factions for chaotic Five Dynasties political maneuvering
const COURT_FACTIONS = [
  {
    id: "fac_none", name: "孤臣中立 · 不黨不偏",
    perk: "維持清譽 ≥ 50 時每月朝廷忌憚額外多降 -1（共 -3/月），免受黨爭牽連。",
    actionName: null, actionDesc: ""
  },
  {
    id: "fac_qingliu", name: "清流文官派 · 翰林御史集團",
    perk: "每月清譽 +3、全族科舉勝算 +4%、朝堂策論戰力 +8。",
    actionName: "聯名清議舉薦 (40兩 · 4體力)",
    actionDesc: "聯絡翰林與言官同僚互相舉譽：政績 +4、聲望 +3、清譽 +4、朝廷忌憚 -5。"
  },
  {
    id: "fac_junzhen", name: "藩鎮軍勳派 · 節度將門集團",
    perk: "每月私兵士氣 +4、沙場戰力 +7、平叛軍功 +15%。",
    actionName: "軍鎮互保演兵 (40兩 · 4體力)",
    actionDesc: "與邊關節度將門合營協防：軍功 +4、私兵士氣 +4、軍糧 +15 擔。"
  },
  {
    id: "fac_shangfa", name: "漕運商閥派 · 戶部鹽鐵集團",
    perk: "全體商鋪與農莊月利 +8%、行市出貨市稅減半（若未全免）。",
    actionName: "批領鹽引官票 (40兩 · 4體力)",
    actionDesc: "藉戶部鹽鐵人脈批領官鹽專引套現：實賺白銀 +95～140 兩、商才 +2（忌憚微增 +2）。"
  }
];

// Annual Imperial Court Contributions (chaotic-era grain relief, war chest, or troop deployment)
const IMPERIAL_TRIBUTES = [
  {
    id: "trib_grain", name: "開倉輸糧 · 賑濟京畿",
    costLabel: "存糧 60 擔 · 8 體力",
    desc: "於亂世荒年捐出六十擔存糧解京畿民困：聲望 +4、清譽 +4、政績 +4、朝廷忌憚 -4。"
  },
  {
    id: "trib_silver", name: "捐輸軍餉 · 勤王助邊",
    costLabel: "白銀 380 兩 · 8 體力",
    desc: "慷慨捐銀三百八十兩充作朔邊軍餉：軍功 +4、聲望 +4、權勢 +4、朝廷忌憚 -4。"
  },
  {
    id: "trib_troops", name: "撥遣義勇 · 戍邊勤王",
    costLabel: "撥出私兵 40 名（需現有≥60） · 8 體力",
    desc: "抽調四十名精銳私兵北上勤王協防：軍功 +4、聲望 +4、權勢 +4、朝廷忌憚 -4。"
  }
];

// 6 Multi-Generation Clan Antiques & Masterpieces collected at monthly auctions
const CLAN_ANTIQUES = [
  {
    id: "ant_lanting", name: "《蘭亭序唐摹本》", cost: 280, category: "法帖",
    desc: "貞觀御府雙鉤廓填墨寶，懸於書齋：家主攻讀經史進度 +10%、每月聲望 +2。"
  },
  {
    id: "ant_bronze", name: "《商周青銅四羊方尊》", cost: 320, category: "禮器",
    desc: "古樸厚重之三代禮器，陳設宗祠正廳：每月聲望 +2、清譽 +1。"
  },
  {
    id: "ant_qin", name: "《焦尾古琴 · 冰絃》", cost: 260, category: "名琴",
    desc: "桐木焚餘名琴，音韻清越絕塵：家主琴棋書畫進度 +12%、每月情意 +3。"
  },
  {
    id: "ant_scroll", name: "《江山千里青綠圖》", cost: 340, category: "名畫",
    desc: "石青石綠設色長卷，觀之忘憂：每月心情 +2、後宅和睦 +2、聲望 +2。"
  },
  {
    id: "ant_sword", name: "《前朝錯金越王古劍》", cost: 360, category: "古兵",
    desc: "千年不鏽之錯金銘文青銅古劍：沙場戰力永久 +6、每月私兵士氣 +2。"
  },
  {
    id: "ant_jade", name: "《漢代雙龍白玉璧》", cost: 380, category: "古玉",
    desc: "和田羊脂玉雕穀紋雙龍璧，鎮宅生財：全體商鋪與農莊月利 +4%、每月聲望 +2。"
  }
];

// 4 Annual Clan Assembly Agendas presided over by the Family Head (once per year)
const CLAN_ASSEMBLY_AGENDAS = [
  {
    id: "asm_scholars", name: "興學考課 · 督課子嗣與門生",
    desc: "全體在世子嗣文才 +3、計謀 +2，在學門生修業進度 +3，家主文才 +2、聲望 +4。"
  },
  {
    id: "asm_audit", name: "清查帳目 · 整頓商鋪與農莊",
    desc: "嚴核外帳追回漏銀（120 兩＋每間商鋪 35 兩＋每座農莊 30 兩）、商才 +2、清譽 +4、政績 +3。"
  },
  {
    id: "asm_harmony", name: "家法聯歡 · 慰勞內宅與門客",
    desc: "正側室、門客與金蘭義兄弟好感 +4、後宅和睦 +4、心情 +4、情意 +4。"
  },
  {
    id: "asm_defense", name: "整軍備荒 · 固守塢堡與私兵",
    desc: "合族籌備亂世戰備粗糧 +28 擔、私兵士氣 +4、軍功 +4、武藝 +2、聲望 +4。"
  }
];

// 4 Aristocratic Clan Apothecary Tonics (monthly brew; requires warm_spring Lv.1, shop_perfume, or main_hall Lv.2)
const CLAN_TONICS = [
  {
    id: "tonic_longevity", name: "千年參茸延壽膏", cost: 280, grainCost: 8, stamina: 4, supportsTarget: true,
    desc: "擇定家主本人、在世正側室或金蘭義兄弟進補：壽元上限永久 +5 歲（每人至多服 2 次，上限 +10 歲），並大補氣血與情誼。"
  },
  {
    id: "tonic_fetal", name: "玉露保脈安胎散", cost: 120, grainCost: 5, stamina: 4, supportsTarget: false,
    desc: "煉製兩瓶紫蘇安胎飲入庫，並即時為全府所有有孕之人（含家主與伴侶）穩固胎象 +8%、後宅和睦 +3。"
  },
  {
    id: "tonic_beauty", name: "九花駐春玉露丸", cost: 160, grainCost: 4, stamina: 4, supportsTarget: false,
    desc: "以九味靈花配蜜煉丸：家主健康 +4、盡祛傷病、心情 +4、魅力 +2、艷名 +4。"
  },
  {
    id: "tonic_marrow", name: "易筋洗髓固元湯", cost: 180, grainCost: 6, stamina: 4, supportsTarget: false,
    desc: "以虎骨靈芝熬煮藥湯浴身：家主體力直復 100、健康 +4、傷病歸零、武藝 +2、定力 +3。"
  }
];

// 4 Permanent Multi-Generation Fief Domain Estates (Lv.0-3 each; requires nobilityRank >= 1)
const FIEF_BUILDINGS = [
  {
    id: "fief_granary", name: "封邑常平義倉", baseCost: 220, maxLv: 3,
    desc: "每級每月穩產粗糧 +14 擔、家族聲望 +2，荒年旱災守住萬世糧本。"
  },
  {
    id: "fief_market", name: "封邑官督榷場", baseCost: 260, maxLv: 3,
    desc: "每級封地月入固定 +75 兩（受封地稅率加乘），跨郡商隊護商勝算每級 +3%。"
  },
  {
    id: "fief_armory", name: "封邑講武武備庫", baseCost: 280, maxLv: 3,
    desc: "每級私兵上限 +80 人、沙場決戰戰力 +4、每月私兵士氣 +2。"
  },
  {
    id: "fief_academy", name: "封邑文昌官學", baseCost: 240, maxLv: 3,
    desc: "每級每月政績 +3、聲望 +3、清譽 +1，全族科舉高中勝算每級 +1%。"
  }
];

// 2 Annual Nine-Provinces Grand Tournaments (Literary Salon & Martial Assembly; once per year)
const GRAND_TOURNAMENTS = [
  {
    id: "tour_literary", name: "九州清流詩畫大典", cost: 60, stamina: 4,
    desc: "會聚九州文壇泰斗與翰林名士，較量文才、藝才與魅力（藏書典籍、傳家硯、蘭亭序與古琴皆有加分）；奪魁賞銀 180 兩、聲望 +4、清譽 +4 並結交名流！"
  },
  {
    id: "tour_martial", name: "九州演武論劍盛會", cost: 60, stamina: 4,
    desc: "邀集十三郡藩鎮將門與豪傑比武論兵，較量武藝、計謀與神兵寶馬（兵法典籍、龍淵劍與越王古劍皆有加分）；奪魁賞銀 180 兩、聲望 +4、軍功 +4 並結交將門！"
  }
];

// 4 Clan Signature Craftsmanship Goods (monthly production; sell for premium silver or tribute to Imperial Court)
const CLAN_CRAFTS = [
  {
    id: "craft_tea", name: "雀舌御貢明前茶", cost: 80, grainCost: 6, stamina: 4,
    reqShop: "shop_tea", reqText: "需名下清風茶肆或郊外農莊", stat: "com",
    desc: "採擷江南頭春嫩芽炭火細焙，名門品茗首選（商才與清風茶肆等級決定特銷厚利）。"
  },
  {
    id: "craft_silk", name: "流光織金雲霞錦", cost: 110, grainCost: 4, stamina: 4,
    reqShop: "shop_cloth", reqText: "需名下錦繡布行或琳瑯珠寶行", stat: "art",
    desc: "以寸錦寸金古法織就流光雲紋錦緞，京華貴冑爭相重金求購（藝才與錦繡布行等級加乘）。"
  },
  {
    id: "craft_ink", name: "端溪松煙貢御墨", cost: 90, grainCost: 4, stamina: 4,
    reqShop: "shop_book", reqText: "需名下翰墨書肆或府邸藏書閣 Lv.1", stat: "lit",
    desc: "採千年老松煙配龍腦冰片搗製，墨色如漆入紙生香（文才與翰墨書肆等級加乘）。"
  },
  {
    id: "craft_wine", name: "百花玉露宮廷釀", cost: 100, grainCost: 10, stamina: 4,
    reqShop: "shop_perfume", reqText: "需名下玉露香粉店、松竹館或郊外農莊", stat: "cha",
    desc: "以精穀百花封壇窖藏，開壇十里飄香，無論豪宴特銷或呈貢御前皆極得聖心（魅力與香粉店等級加乘）。"
  }
];

// 4 Annual Clan Child Grand Tour / Apprenticeship Tracks (age >= 12, including grown heirs; once per year per child)
const CHILD_GRAND_TOURS = [
  {
    id: "ctour_academy", name: "名院游學", cost: 70, stamina: 4,
    desc: "赴嶽麓與白鹿洞名儒講院聽講切磋：子嗣文才 +3、藝才 +2、家族聲望 +3。"
  },
  {
    id: "ctour_border", name: "邊鎮歷練", cost: 70, stamina: 4,
    desc: "赴朔邊節度大營觀陣習武：子嗣武藝 +3、計謀 +2、家族軍功 +3。"
  },
  {
    id: "ctour_guild", name: "漕運商歷", cost: 70, stamina: 4,
    desc: "隨江南大商幫歷練貨殖採辦：子嗣商才 +3、計謀 +2，並替家族帶回紅利 +110 兩（淨賺 +40 兩）。"
  },
  {
    id: "ctour_court", name: "京華雅集", cost: 70, stamina: 4,
    desc: "赴洛京與金陵名門雅集廣結善緣：子嗣魅力 +2、藝才 +2、幸運 +2，隨機友族關係 +4、家族聲望 +4。"
  }
];

// 6 Permanent Multi-Generation Imperial Commemorative Plaques hung over the Clan Gate
const IMPERIAL_PLAQUES = [
  {
    id: "plaque_virtue", name: "「仁德傳家」御匾", cost: 180,
    reqText: "家主清譽 ≥ 75 且完成至少 1 次朝廷捐輸",
    desc: "天子嘉許仁善門風：每月永久聲望 +4、清譽 +2、朝廷忌憚額外 -1。"
  },
  {
    id: "plaque_scholar", name: "「書香簪纓」御匾", cost: 220,
    reqText: "家主官階達從五品 (Lv.5+) 或族中子嗣考中會試以上",
    desc: "翰林清望冠蓋海內：全族科舉高中勝算永久 +3%、每月政績 +5。"
  },
  {
    id: "plaque_martial", name: "「忠勇柱國」御匾", cost: 240,
    reqText: "家主封爵達開國縣子 (Lv.2+) 或已昭雪滅門血仇",
    desc: "御筆褒揚忠勇武德：沙場決戰戰力永久 +8、每月私兵士氣 +3、軍功 +5。"
  },
  {
    id: "plaque_commerce", name: "「陶朱遺風」御匾", cost: 220,
    reqText: "名下商鋪 ≥ 4 間或跨郡商隊凱旋 ≥ 2 次",
    desc: "金字勅匾譽滿商途：全體商鋪與農莊月利永久 +5%、每月聲望 +3。"
  },
  {
    id: "plaque_harmony", name: "「芝蘭玉樹」御匾", cost: 180,
    reqText: "在世子嗣 ≥ 3 人且後宅和睦 ≥ 80",
    desc: "天子賜匾讚頌家風清睦：每月後宅和睦 +4、心情 +3、情意 +4。"
  },
  {
    id: "plaque_legacy", name: "「萬世門閥」御匾", cost: 300,
    reqText: "家族位階達 6 階（名門望族）或已傳承至第 2 代以上",
    desc: "金龍御匾鎮守門庭百代：每月聲望 +3、權勢 +2，光耀天下九州！"
  }
];

// 3 Sequential Aristocratic Betrothal Rites (Three Letters & Six Etiquettes before formal wedding)
const BETROTHAL_RITES = [
  {
    id: "rite_nacai", step: 1, name: "納采問名 · 備雁合庚", cost: 60, stamina: 4, reqAff: 45, reqRite: null,
    affDiscount: 4, silverCredit: 0,
    desc: "遣媒攜雁禮交換雙方生辰八字庚帖：友誼 +3、愛戀 +4、對方宗族關係 +4、清譽 +4，並降此人提親門檻 -4。"
  },
  {
    id: "rite_naji", step: 2, name: "納吉納徵 · 下定玉璧", cost: 120, stamina: 4, reqAff: 45, reqRite: "rite_nacai",
    affDiscount: 6, silverCredit: 80,
    desc: "卜得吉兆並送去羊脂玉璧與蜀錦作大定：友誼 +4、愛戀 +4、默契 +4、聲望 +3、宗族關係 +4，累計降提親門檻 -10 並折抵大婚聘禮 80 兩！"
  },
  {
    id: "rite_qingqi", step: 3, name: "請期親迎 · 擇吉頒帖", cost: 90, stamina: 4, reqAff: 45, reqRite: "rite_naji",
    affDiscount: 0, silverCredit: 0,
    desc: "擇定黃道吉日並發放合巹大婚請柬：友誼 +3、愛戀 +4、和睦 +4、聲望 +3，且成親當日觸發「十里紅妝盛典」（額外聲望 +4、清譽 +4、親家關係 +4）！"
  }
];

// Sequential 3-step Side Consort induction ceremony (distinct from main spouse Six Rites)
const SIDE_CONSORT_RITES = [
  {
    id: "side_rite_post", step: 1, name: "遞送側帖 · 備禮問安", cost: 40, stamina: 3, reqAff: 30, reqRite: null,
    affDiscount: 4, silverCredit: 0,
    desc: "遣管事攜錦緞雙雁遞送納側婚帖，並向正室與雙方門戶稟明禮數：友誼 +5、愛戀 +3、清譽 +3、宗族關係 +3，降納側門檻 -4。"
  },
  {
    id: "side_rite_gifts", step: 2, name: "彩緞納徵 · 賜玉定名", cost: 70, stamina: 3, reqAff: 30, reqRite: "side_rite_post",
    affDiscount: 5, silverCredit: 50,
    desc: "送去雲錦彩緞、白玉佩環與名分文牒正式下定側席：友誼 +3、愛戀 +4、默契 +3、聲望 +4、宗族關係 +4，累計降納側門檻 -9 並折抵納側聘禮 50 兩！"
  },
  {
    id: "side_rite_tea", step: 3, name: "青廬敬茶 · 擇吉過門", cost: 55, stamina: 3, reqAff: 30, reqRite: "side_rite_gifts",
    affDiscount: 0, silverCredit: 0,
    desc: "擇吉日佈置偏院紅燭並備妥過門敬茶見禮儀仗：友誼 +5、愛戀 +4、後宅和睦 +4、聲望 +5，且納側當日觸發「青廬納側 · 敬茶過門盛儀」（額外聲望 +3、清譽 +3、和睦 +4、親家關係 +3，若有正室更增正室好感 +5）！"
  }
];

// 4 Permanent Multi-Generation Ancestral Cemetery & Memorial Monuments (inspired by House of Legacy cemetery & tablets)
const ANCESTRAL_TOMBS = [
  {
    id: "tomb_stele", name: "先祖神道碑林", cost: 160, stamina: 4,
    desc: "刻石銘記罹難先祖與歷代族人功業：每月永久聲望 +3、清譽 +2，且每多一座宗祠故去牌位額外月增聲望 +1（上限 +3）！"
  },
  {
    id: "tomb_cypress", name: "千歲松柏祖陵", cost: 220, stamina: 4,
    desc: "於龍脈吉地植松護陵、納氣聚福：每月永久後宅和睦 +3、心情 +3，且全族孕期每日胎象額外穩固 +0.15！"
  },
  {
    id: "tomb_tablet_hall", name: "紫檀功德牌位閣", cost: 280, stamina: 4,
    desc: "另闢紫檀飛簷專閣供奉歷代宗親牌位：全族科舉高中勝算永久 +3%、每月政績 +5！"
  },
  {
    id: "tomb_guardian", name: "守陵宗親義廬", cost: 240, stamina: 4,
    desc: "撥置守陵田廬派忠僕世守先塋：沙場戰力永久 +5、每月私兵士氣 +3，並令祖宅遭亂匪夜劫機率 -15%！"
  }
];

// 4 Permanent Multi-Generation Clan Mountain Mines & Salt Pans (inspired by House of Legacy mine exploration)
const CLAN_MINES = [
  {
    id: "mine_salt", name: "河東解池鹽場", cost: 420, stamina: 4, baseProfit: 85, repMonthly: 4,
    meritMonthly: 0, combatBonus: 0, affMonthly: 0,
    desc: "亂世硬通貨官鹽重地：每月穩產淨銀 +85 兩（受商才與財神廟加成）、聲望 +4！"
  },
  {
    id: "mine_iron", name: "太原赤鐵礦山", cost: 460, stamina: 4, baseProfit: 75, repMonthly: 2,
    meritMonthly: 12, combatBonus: 6, affMonthly: 0,
    desc: "鑄甲造兵之根本：每月穩產淨銀 +75 兩、軍功 +5、聲望 +2，沙場決戰戰力永久 +6！"
  },
  {
    id: "mine_copper", name: "丹陽青銅鑄錢礦", cost: 520, stamina: 4, baseProfit: 105, repMonthly: 3,
    meritMonthly: 0, combatBonus: 0, affMonthly: 0,
    desc: "江南鑄錢銅料富脈：每月穩產淨銀 +105 兩（受商才與財神廟加成）、聲望 +3！"
  },
  {
    id: "mine_jade", name: "藍田暖玉深脈", cost: 640, stamina: 4, baseProfit: 115, repMonthly: 7,
    meritMonthly: 0, combatBonus: 0, affMonthly: 5,
    desc: "貢御羊脂美玉名礦：每月穩產淨銀 +115 兩、聲望 +4、情意 +5，高門爭相求購！"
  }
];

// Moneyhouse (Qianzhuang) loan credit limits scaled by clan tier (inspired by House of Legacy bank loans)
const BANK_LOAN_CAPS = [0, 300, 500, 800, 1200, 1600, 2200, 2800, 3400, 4200];

// Controllable personality flaws eligible for reform via ancestral hall counseling or strict discipline
const REFORMABLE_FLAWS = ["揮金如土", "生性多疑", "愛財如命", "痴心偏執", "剛烈易怒", "貪戀美色", "不善言辭", "嗜酒貪杯", "清高傲物", "優柔寡斷", "好勇鬥狠", "嗜賭成性", "多愁善感", "薄情寡恩", "心直口快"];

// 6 Realm-wide Imperial Edicts rotated every 2 years (inspired by House of Legacy court edicts)
const IMPERIAL_EDICTS = [
  {
    id: "edict_grace_exam", name: "天子開恩科詔", shortEffect: "文武科舉勝算 +8% · 政績 +15%",
    examBonus: 8, martialExamBonus: 8, meritMult: 1.15, fiefMult: 1.0, farmMult: 1.0, shopMult: 1.0, upkeepMult: 1.0, troopCostMult: 1.0, hereditaryFief: false,
    desc: "陛下下詔特開恩科廣求賢才：全族文試與武試勝算額外 +8%，朝堂與衙門差事政績 +15%！"
  },
  {
    id: "edict_hereditary_fief", name: "恩准藩地世襲詔", shortEffect: "傳位爵位免降階 · 封地月入 +20%",
    examBonus: 0, martialExamBonus: 0, meritMult: 1.0, fiefMult: 1.20, farmMult: 1.0, shopMult: 1.0, upkeepMult: 1.0, troopCostMult: 1.0, hereditaryFief: true,
    desc: "天子念功臣世守疆土之勞，頒詔恩准爵位可由子嗣全額世襲不降階，且封地月入 +20%！"
  },
  {
    id: "edict_tax_remission", name: "仁政免農賦詔", shortEffect: "農莊佃租糧產 +25% · 府邸維護 -15%",
    examBonus: 0, martialExamBonus: 0, meritMult: 1.0, fiefMult: 1.0, farmMult: 1.25, shopMult: 1.0, upkeepMult: 0.85, troopCostMult: 1.0, hereditaryFief: false,
    desc: "朝廷輕徭薄賦與民休息：全郡農莊佃租與糧產 +25%，府邸日常維護開銷 -15%！"
  },
  {
    id: "edict_martial_levy", name: "崇武尚功詔", shortEffect: "武科勝算 +10% · 軍功 +25% · 兵餉 -20%",
    examBonus: 0, martialExamBonus: 10, meritMult: 1.0, milMeritMult: 1.25, fiefMult: 1.0, farmMult: 1.0, shopMult: 1.0, upkeepMult: 1.0, troopCostMult: 0.80, hereditaryFief: false,
    desc: "邊鎮烽煙未息，聖上重賞武勇：全族武科勝算 +10%、平叛與從軍軍功 +25%、私兵月餉 -20%！"
  },
  {
    id: "edict_trade_charter", name: "通商弛禁詔", shortEffect: "商鋪與礦脈月利 +18% · 商隊淨利 +20%",
    examBonus: 0, martialExamBonus: 0, meritMult: 1.0, fiefMult: 1.0, farmMult: 1.0, shopMult: 1.18, caravanMult: 1.20, upkeepMult: 1.0, troopCostMult: 1.0, hereditaryFief: false,
    desc: "朝廷重開九州關津通商互市：商鋪與山場礦脈月利 +18%，跨郡商隊押運淨利 +20%！"
  },
  {
    id: "edict_strict_censor", name: "御史肅貪詔", shortEffect: "清譽≥65月聲望+5/忌憚-2 · 商利微緊-8%",
    examBonus: 2, martialExamBonus: 0, meritMult: 1.10, fiefMult: 1.0, farmMult: 1.0, shopMult: 0.92, upkeepMult: 1.0, troopCostMult: 1.0, hereditaryFief: false, censorBonus: true,
    desc: "都察院奉旨嚴整吏治：清譽達 65 以上之清流門閥每月額外增聲望 +5、消忌 -2、政績 +10%，然市井查稅稍緊（商利 -8%）！"
  }
];

// 4 Six-Ministries Annual Real-Power Directives (unlocked at officialRank >= 8; +25% Minister bonus at officialRank >= 10)
const MINISTRY_DIRECTIVES = [
  {
    id: "min_personnel", ministry: "吏部 · 銓選任免",
    desc: "掌天下文官考課與空缺補授，可擇「唯才是舉」拔擢清流並助族官晉升，或「廣植門生」結黨收禮擴張權勢。",
    optA: { id: "merit", label: "唯才是舉 · 拔擢清流", summary: "清譽+4 · 政績+4 · 聲望+4 · 隨機在官族親晉升一階" },
    optB: { id: "patronage", label: "廣植門生 · 結黨布子", summary: "謝禮+160兩 · 權勢+4 · 友族關係+4（清譽-4 · 忌憚+3）" }
  },
  {
    id: "min_revenue", ministry: "戶部 · 九州核賦",
    desc: "總領各郡錢糧稅賦攤派，可擇「奏免苛賦」與民休息博取萬世清望，或「嚴徵攤派」截留羨餘充盈銀糧。",
    optA: { id: "remit", label: "奏免苛賦 · 休養生息", summary: "聲望+4 · 清譽+4 · 政績+3 · 忌憚-4 · 和睦+5" },
    optB: { id: "levy", label: "嚴徵攤派 · 充盈府庫", summary: "白銀+170兩 · 粗糧+22擔 · 權勢+3（清譽-3 · 忌憚+3）" }
  },
  {
    id: "min_war", ministry: "兵部 · 調兵征討",
    desc: "節制天下禁軍與邊鎮兵馬，可擇「調遣禁軍」直接重創九州最強叛鎮，或「移撥軍械」強化自家封邑軍備。",
    optA: { id: "campaign", label: "調遣禁軍 · 討伐叛鎮", summary: "最強叛郡叛力-18 · 軍功+4 · 聲望+4 · 士氣+4" },
    optB: { id: "garrison", label: "移撥軍械 · 固守封疆", summary: "粗糧+28擔 · 私兵士氣+4 · 軍功+3（忌憚+4）" }
  },
  {
    id: "min_justice", ministry: "刑部 · 覆審大案",
    desc: "掌天下刑名覆審與朝堂彈章，可擇「明鏡平反」清流昭雪並追查血仇，或「抄沒政敵」重創敵對世家。",
    optA: { id: "impartial", label: "明鏡高懸 · 鐵面平反", summary: "清譽+4 · 政績+4 · 聲望+4 · 忌憚-4 · 血仇線索+1" },
    optB: { id: "suppress", label: "嚴辦政敵 · 抄沒權豪", summary: "敵族威勢-4 · 充公+130兩 · 權勢+4（清譽-4 · 忌憚+5）" }
  }
];

// Royal Succession candidates backed via Royal Court Diplomacy (inspired by House of Legacy royal politics)
const ROYAL_HEIR_CANDIDATES = [
  { id: "heir_eldest", name: "仁德嫡長皇子", desc: "清流擁戴、守禮重文：政績 +4、清譽 +4、洛京宗室關係 +4、忌憚 -4、聲望 +4。" },
  { id: "heir_martial", name: "英武藩鎮皇子", desc: "禁軍推重、銳意平藩：軍功 +4、私兵士氣 +4、權勢 +4、洛京宗室關係 +4、聲望 +4。" }
];

// Cross-year Specialty Trade Supply Contract rules with friendly Nine-Provinces clans
const TRADE_CONTRACT_CONFIG = {
  deposit: 140,
  durationMonths: 12,
  maxActive: 2,
  minRelation: 25,
  maturityBonus: 120,
  maturityRep: 9,
  maturityRel: 8
};

// 3 Annual Strategic Orders executed across all staffed Outer-Prefecture Branch Estates
const BRANCH_LORD_ORDERS = [
  {
    id: "order_trade", name: "外郡商路拓銷",
    desc: "令所有坐鎮外郡之別房房主聯手批售名產：每處房主別院賺回紅利 +75 兩（上限 240）、聲望 +3（上限 9），家主商才 +1、各房主商才 +2！"
  },
  {
    id: "order_charity", name: "別房施粥廣善",
    desc: "令外郡別房於當地開倉施粥修橋：每處房主別院增聲望 +3、清譽 +3、和睦 +3、消忌 -3（各項上限 9），各房主文才與魅力各 +2！"
  },
  {
    id: "order_intel", name: "外郡密網查案",
    desc: "令各郡別房暗中串聯商隊與官府探聽情報：每處房主別院增政績 +4、軍功 +4（各項上限 9），血仇未雪再得線索 +1，各房主計謀 +2！"
  }
];

// 4 Classical Clan Generation Poem Presets (16 unique chars each to support 16+ consecutive generations; preserves ALLOWED_CHARACTER_NAMES)
const CLAN_GENERATION_POEMS = [
  { id: "poem_scholar", name: "清貴書香字輩", chars: "承景宣明德澤昭遠崇禮興仁萬世昌榮", desc: "十六代書香門第雅頌字輩，世代以承先啟後、崇禮興仁、萬世昌榮為念。" },
  { id: "poem_martial", name: "將門勳貴字輩", chars: "定安靖遠威武興邦鎮國雄圖百代昭彰", desc: "十六代開國勳戚將門字輩，世代以定安亂世、鎮國雄圖、百代昭彰為志。" },
  { id: "poem_grace", name: "詩禮簪纓字輩", chars: "清和雅正瑞慶綿長文華煥彩書香永傳", desc: "十六代高門清流簪纓字輩，世代以清和雅正、文華煥彩、書香永傳為訓。" },
  { id: "poem_sovereign", name: "萬世門閥字輩", chars: "玄啟鴻圖嘉世永昌乾坤拱衛千秋隆泰", desc: "十六代百年巨族王佐字輩，世代以玄啟鴻圖、乾坤拱衛、千秋隆泰為願。" }
];

// 4 Prefecture Calamity Types inspired by House of Legacy governance disaster relief
const PREFECTURE_DISASTERS = [
  { id: "dis_drought", name: "赤地大旱", shortTag: "旱災", silverCost: 110, grainCost: 30, desc: "連月無雨禾苗焦枯，米價騰貴；須速撥銀鑿井或開倉放糧安民，否則別院月入減四成、祖宅農產減收。" },
  { id: "dis_flood", name: "江河潰堤", shortTag: "洪災", silverCost: 110, grainCost: 30, desc: "秋汛暴漲沖毀堤堰與渡口商道；撥銀搶修堤防或開倉賑民即可平息災情並大獲清望與政績。" },
  { id: "dis_locust", name: "飛蝗蔽日", shortTag: "蝗災", silverCost: 110, grainCost: 30, desc: "蝗群過境啃噬田疇，佃農惶恐；及時賑濟捕蝗可保住封地與別院生計，更獲朝廷嘉許消忌。" },
  { id: "dis_plague", name: "時疫肆虐", shortTag: "瘟疫", silverCost: 110, grainCost: 30, desc: "亂世流民夾帶時疫入城，街市蕭條；撥銀延醫施藥或施糧濟民可迅速平疫，贏得萬世仁聲。" }
];

// 6 Famous Nine-Provinces Academies for annual master apprenticeship (House of Legacy famous academies)
const FAMOUS_ACADEMIES = [
  { id: "acad_bailu", name: "白鹿書院", prefId: "pref_danyang", prefName: "丹陽郡", mainStat: "lit", secStat: "sch", mainGain: 2, secGain: 1, cost: 75, rep: 4, desc: "江南名儒講學聖地，專精經史策論（文才 +2、計謀 +1、聲望 +4）。" },
  { id: "acad_yuelu", name: "岳麓書院", prefId: "pref_changsha", prefName: "長沙郡", mainStat: "sch", secStat: "mar", mainGain: 2, secGain: 1, cost: 75, rep: 4, desc: "湖湘實學兼修兵略，歷練權變韜略（計謀 +2、武藝 +1、聲望 +4）。" },
  { id: "acad_huanhua", name: "浣花書院", prefId: "pref_shu", prefName: "蜀郡", mainStat: "art", secStat: "cha", mainGain: 2, secGain: 1, cost: 75, rep: 4, desc: "巴蜀詩畫絲竹雅壇，陶冶絕代風華（藝才 +2、魅力 +1、聲望 +4）。" },
  { id: "acad_tianyi", name: "天一書院", prefId: "pref_kuaiji", prefName: "會稽郡", mainStat: "com", secStat: "lit", mainGain: 2, secGain: 1, cost: 75, rep: 4, desc: "浙東藏書與計然貨殖學派，深研商道算學（商才 +2、文才 +1、聲望 +4）。" },
  { id: "acad_qinglian", name: "青蓮書院", prefId: "pref_capital", prefName: "洛京", mainStat: "lit", secStat: "cha", mainGain: 2, secGain: 2, cost: 85, rep: 3, cleanRep: 4, desc: "京華清流禮樂學宮，兼增清譽與雅望（文才 +2、魅力 +2、清譽 +4、聲望 +3）。" },
  { id: "acad_yunlin", name: "雲林武院", prefId: "pref_taiyuan", prefName: "太原郡", mainStat: "mar", secStat: "com", mainGain: 2, secGain: 1, cost: 85, rep: 3, merit: 3, desc: "河東將門騎射軍略學堂，磨礪戰陣英氣（武藝 +2、商才 +1、軍功 +3、聲望 +3）。" }
];

// 4 Classical Play Scripts staged by the Clan's Private Opera Troupe (House of Legacy Stage Hall & Troupe)
const CLAN_OPERA_SCRIPTS = [
  { id: "script_hero", name: "《平亂忠義傳》", cost: 45, desc: "鐵馬金戈軍鎮熱血戲本：軍功 +3、私兵士氣 +4、聲望 +4、豪俠賞銀 +90 兩。" },
  { id: "script_romance", name: "《畫舫紅梅記》", cost: 45, desc: "風雅情緣絲竹戲本：全體正側室與關注知己好感 +3、情意 +4、後宅和睦 +4、聲望 +4。" },
  { id: "script_scholar", name: "《寒門狀元錄》", cost: 45, desc: "清流科舉勵志戲本：政績 +4、清譽 +3、全體在世子嗣文才各 +1、聲望 +4。" },
  { id: "script_merchant", name: "《絲路萬金行》", cost: 45, desc: "市井貨殖名商戲本：戲票與名門打賞實收 +155 兩、商才 +2、友好世家關係 +4、聲望 +3。" }
];

// 3 Imperial Court Retirement Honor Tiers & Elder Statesman Multi-Generation Legacy (House of Legacy Resign/Retire)
const RETIREMENT_HONORS = [
  { minRank: 3, maxRank: 5, title: "致仕榮歸 · 鄉賢名宿", examBonus: 3, promoBonus: 4, desc: "月領致仕半俸、即清朝廷忌憚並免受三年京察下考，永久為後世子嗣增文科勝算 +3%、升官機率 +4%。" },
  { minRank: 6, maxRank: 8, title: "致仕太傅 · 門生遍州", examBonus: 5, promoBonus: 7, desc: "月領致仕半俸、即清朝廷忌憚並免受御史彈劾，永久為後世子嗣增文科勝算 +5%、升官機率 +7%。" },
  { minRank: 9, maxRank: 12, title: "一品致仕 · 柱國元老", examBonus: 8, promoBonus: 10, desc: "月領致仕半俸、門生故吏滿天下，永久為後世子嗣增文科勝算 +8%、升官機率 +10%，萬世門庭蒙蔭。" }
];

// 4 Nine-Provinces Merchant Guild Ranks (House of Legacy Chamber of Commerce Representative & Chairman System)
const MERCHANT_GUILD_RANKS = [
  { id: "guild_guest", minContrib: 0, title: "商會客席", shopBonus: 0, buyDiscount: 0, feeWaiver: false, canPriceOrder: false, desc: "已派駐族中代表入席商會，可承接季度商會任務累積貢獻。" },
  { id: "guild_director", minContrib: 24, title: "商會理事", shopBonus: 0.04, buyDiscount: 0, feeWaiver: false, canPriceOrder: false, desc: "名下所有商鋪月利永久 +4%。" },
  { id: "guild_vice", minContrib: 56, title: "商會副會長", shopBonus: 0.08, buyDiscount: 0.03, feeWaiver: false, canPriceOrder: false, desc: "名下商鋪月利 +8%、九州行市進貨享額外 -3% 折扣。" },
  { id: "guild_chairman", minContrib: 96, title: "九州商會會長", shopBonus: 0.12, buyDiscount: 0.06, feeWaiver: true, canPriceOrder: true, desc: "商鋪月利 +12%、行市進貨 -6%、全境出貨免 5% 市稅，並解鎖每季「特產漲價令」行市定價權！" }
];

// 4 Seasonal Nine-Provinces Merchant Guild Commissions (requires non-official stationed representative)
const MERCHANT_GUILD_TASKS = [
  { id: "guild_silk_supply", name: "籌辦九州綢緞官採", costSilver: 110, costGrain: 0, stamina: 4, contrib: 4, desc: "墊銀 110 兩統籌官採綢緞交付：完工實收回籠 +165 兩、商會貢獻 +4~9（依代表商才加成）、聲望 +3。" },
  { id: "guild_grain_escort", name: "平抑鄰郡災市糧價", costSilver: 0, costGrain: 25, stamina: 4, contrib: 4, desc: "撥糧 25 擔平價輸運穩市：獲商會補貼 +125 兩、商會貢獻 +4~9、清譽 +3、聲望 +4。" },
  { id: "guild_tea_auction", name: "主辦名茶珍寶鑑賣會", costSilver: 40, costGrain: 0, stamina: 4, reqShop: true, contrib: 4, desc: "憑自家商鋪承辦商會鑑賣雅會（耗銀 40 兩）：抽佣實收 +145 兩、商會貢獻 +4~9、商才 +2、聲望 +3。" },
  { id: "guild_route_pact", name: "聯名疏通水陸關津", costSilver: 90, costGrain: 0, stamina: 4, contrib: 4, desc: "耗銀 90 兩聯名各家疏通水陸關隘：獲商會貢獻 +4~9、友好世家關係 +4、聲望 +4、清譽 +4。" }
];

// Pawnshop item pawning & redemption parameters (House of Legacy Pawnshop system)
const PAWNSHOP_CONFIG = {
  loanRatio: 0.72,
  redeemRatio: 0.85,
  termMonths: 6,
  maxActive: 5,
  minItemPrice: 60
};

// Same-surname Cadet Branch House endowment & mutual aid configuration (Clan Estate Division)
const CADET_HOUSE_CONFIG = {
  endowmentSilver: 320,
  stamina: 4,
  minAge: 18,
  maxHouses: 6,
  monthlyRepPerHouse: 3
};

// Caravan Escort Agency & Armed Escort parameters (House of Legacy Escort Agency)
const ESCORT_AGENCY_CONFIG = {
  fee: 55,
  safeBonus: 15,
  insuredRecoverRate: 0.95
};

// Seasonal Clan Hunting Grounds (House of Legacy Clan Hunting & Game Harvest)
const CLAN_HUNT_GROUNDS = [
  {
    id: "hunt_suburb",
    name: "近郊松林獵場",
    reqText: "免費入場 · 推薦武藝 40+",
    costSilver: 0,
    stamina: 4,
    difficulty: 45,
    minSilver: 75,
    maxSilver: 120,
    minGrain: 14,
    maxGrain: 24,
    marGain: 2,
    meritGain: 3,
    repGain: 3,
    moraleGain: 4,
    rareChance: 0.12,
    desc: "於本郡松林丘陵縱馬校射，獵獲野鹿山雉以補家用糧肉，最宜帶領族嗣門客初習弓馬。"
  },
  {
    id: "hunt_mountain",
    name: "深山圍場大獵",
    reqText: "需護院≥2 或受封爵位 · 籌備 45 兩",
    costSilver: 45,
    stamina: 5,
    difficulty: 68,
    minSilver: 165,
    maxSilver: 245,
    minGrain: 24,
    maxGrain: 38,
    marGain: 2,
    meritGain: 4,
    repGain: 4,
    moraleGain: 5,
    rareChance: 0.28,
    desc: "深入崇山圍場合圍猛虎紫貂，獵皮藥材售銀豐厚，且有機會拾得藏寶圖殘片或靈藥。"
  },
  {
    id: "hunt_royal",
    name: "皇家南苑秋獮",
    reqText: "需五品以上(含致仕)／封爵／皇親 · 備禮 90 兩",
    costSilver: 90,
    stamina: 5,
    difficulty: 82,
    minSilver: 260,
    maxSilver: 360,
    minGrain: 28,
    maxGrain: 44,
    marGain: 2,
    meritGain: 5,
    repGain: 5,
    moraleGain: 5,
    rareChance: 0.45,
    desc: "隨洛京天子與宗室王孫於皇家南苑較射奪彩，拔得頭籌即獲御賜厚賞與宗室盛讚。"
  }
];

// Farm Three-Track Allocation Modes (House of Legacy Planting / Livestock / Handicrafts)
const FARM_FOCUS_MODES = [
  { id: "grain", name: "水田種植", rentMult: 0.90, grainMult: 1.35, desc: "偏重稻麥耕作，粗糧 +35% · 佃租 -10%" },
  { id: "livestock", name: "桑漁養殖", rentMult: 1.10, grainMult: 1.05, desc: "魚塘桑蠶並舉，佃租 +10% · 粗糧 +5%" },
  { id: "craft", name: "茶果手工", rentMult: 1.40, grainMult: 0.72, desc: "精製名茶手工，佃租 +40% · 粗糧 -28%" }
];

// Monthly Court Colleague Banquet Tiers (House of Legacy Official Colleague Hospitality)
const COLLEAGUE_BANQUET_STYLES = [
  { id: "tea_poetry", name: "清茶論政 · 詩賦酬唱", costSilver: 0, stamina: 4, affGain: 4, meritGain: 5, repGain: 6, cleanRepGain: 4, influenceGain: 0, wantedRelief: 2, clanRelGain: 4, desc: "免費 · 清雅論政增友誼 +4、政績 +5、聲望 +3、清譽 +4、文才 +1" },
  { id: "fine_wine", name: "錦席佳釀 · 備禮解需", costSilver: 65, stamina: 4, affGain: 4, meritGain: 3, repGain: 6, cleanRepGain: 2, influenceGain: 3, wantedRelief: 5, clanRelGain: 4, desc: "65兩 · 滿足同僚所需：友誼 +4、政績 +3、聲望 +3、忌憚 -5" },
  { id: "secret_pact", name: "密室厚結 · 官場奧援", costSilver: 120, stamina: 4, affGain: 4, meritGain: 4, repGain: 6, cleanRepGain: 0, influenceGain: 8, wantedRelief: 4, clanRelGain: 4, desc: "120兩 · 厚結朝堂奧援：友誼 +4、政績 +4、聲望 +3、權勢 +4、忌憚 -4" }
];

// Mansion Decorative Gardens & Environment Score Items (House of Legacy Environment System)
const MANSION_GARDENS = [
  { id: "gdn_screen_wall", name: "琉璃影壁照牆", cost: 140, envScore: 2, repMonthly: 2, cleanMonthly: 0, moodMonthly: 2, healthMonthly: 0, harmonyMonthly: 1, affMonthly: 0, lifespanBonus: 0, desc: "環境值 +2 · 藏風聚氣遮蔽內宅，每月聲望 +2、心情 +2、和睦 +1" },
  { id: "gdn_archway", name: "貞孝世家牌坊", cost: 220, envScore: 2, repMonthly: 4, cleanMonthly: 1, moodMonthly: 0, healthMonthly: 0, harmonyMonthly: 1, affMonthly: 0, lifespanBonus: 0, desc: "環境值 +2 · 巍峨石坊彰顯門第，每月聲望 +4、清譽 +1、和睦 +1" },
  { id: "gdn_pavilion", name: "曲水四角涼亭", cost: 200, envScore: 2, repMonthly: 2, cleanMonthly: 0, moodMonthly: 6, healthMonthly: 1, harmonyMonthly: 3, affMonthly: 1, lifespanBonus: 0, desc: "環境值 +2 · 曲水環亭賞月品茗，每月心情 +3、和睦 +3、情意 +1、聲望 +2" },
  { id: "gdn_ginkgo", name: "百年古銀杏林", cost: 260, envScore: 3, repMonthly: 2, cleanMonthly: 0, moodMonthly: 3, healthMonthly: 3, harmonyMonthly: 2, affMonthly: 0, lifespanBonus: 3, desc: "環境值 +3 · 金葉滿庭寓意長壽，家主與在世族人壽元 +3、每月健康 +3、聲望 +2" },
  { id: "gdn_pine_cypress", name: "青松翠柏傲雪苑", cost: 240, envScore: 3, repMonthly: 2, cleanMonthly: 1, moodMonthly: 2, healthMonthly: 2, harmonyMonthly: 2, affMonthly: 0, lifespanBonus: 2, desc: "環境值 +3 · 歲寒松柏氣節長青，家主壽元 +2、每月清譽 +1、健康 +2、聲望 +2" },
  { id: "gdn_lotus_pond", name: "白玉荷花雅池", cost: 300, envScore: 4, repMonthly: 3, cleanMonthly: 0, moodMonthly: 5, healthMonthly: 3, harmonyMonthly: 4, affMonthly: 4, lifespanBonus: 0, desc: "環境值 +4 · 碧荷映月怡神養情，每月情意 +4、和睦 +4、健康 +3、聲望 +3" }
];

// Clan Private Brewery Vintages & Western Merchant Haggle Trade (House of Legacy Brewery & Haggle)
const CLAN_BREWS = [
  { id: "brew_yellow", name: "會稽陳年黃酒", grainCost: 12, silverCost: 30, baseValue: 115, stamina: 4, desc: "以糯稻曲水慢釀，外銷議價可衝 155–180 兩，或留窖備佳釀令下回同僚宴請好感+2、政績+2並回體力 +5！" },
  { id: "brew_red", name: "丹陽琥珀紅曲酒", grainCost: 18, silverCost: 55, baseValue: 185, stamina: 4, desc: "紅曲入釀色如琥珀，外銷議價可衝 250–285 兩，或留窖溫補健康 +4、體力 +5、正側室好感 +3！" },
  { id: "brew_chrysanthemum", name: "重陽延壽菊花酒", grainCost: 24, silverCost: 85, baseValue: 265, stamina: 4, desc: "秋菊配陳糟古法精釀，外銷議價可衝 355–410 兩，或留窖自飲增聲望 +4、清譽 +3、家主壽元 +1（每代限 3 次）！" }
];

// City Teahouse Salon Seating Tiers (House of Legacy Teahouse Social Networking — gated by protagonist social stratum)
const TEAHOUSE_SEATS = [
  {
    id: "seat_street", name: "市井散座 · 販夫走卒茶棚", minSocialTier: 0, cost: 15, teaShopFree: true, stamina: 4, affGain: 4, moodGain: 7, repGain: 4,
    occPool: ["occ_peddler", "occ_pawnbroker", "occ_broker", "occ_graincloth", "occ_storyteller", "occ_beggar", "occ_matchmaker"],
    desc: "布衣平民即可入座（名下有清風茶肆則免費）：結交市井行當奇人友誼 +4、心情 +4、聲望 +4，並有機會探獲血仇線索或商情！"
  },
  {
    id: "seat_scholar", name: "雅閣清茶 · 寒門舉子清流座", minSocialTier: 1, cost: 45, teaShopFree: true, stamina: 4, affGain: 4, moodGain: 8, repGain: 8,
    occPool: ["occ_healer", "occ_diviner", "occ_courtesan", "occ_official", "occ_storyteller"],
    desc: "須達第 1 階「寒門士商」（秀才／入仕／寒門立戶置產）：結交清流雅士友誼 +4、文才 +1、清譽 +4、聲望 +4，並有機會遇英才願免費拜入府中為門客！"
  },
  {
    id: "seat_noble", name: "天字花廳 · 世家公子名流席", minSocialTier: 2, cost: 90, teaShopFree: false, stamina: 4, affGain: 4, moodGain: 8, repGain: 6,
    occPool: ["occ_noble", "occ_official", "occ_general"],
    desc: "須達第 2 階「郡中望戶」（舉人／七品官／封爵／縣中大戶）：結交世家公子與朝堂命官友誼 +4、聲望 +3、所屬世家關係 +4、心情 +4！"
  }
];

// Residential Rental Policies for Clan-Owned City Houses (House of Legacy House Leasing)
const HOUSE_RENT_POLICIES = [
  { id: "rent_low", name: "惠民薄租", silverPerHouse: 18, cleanMonthly: 2, desc: "每處民居月收租 18 兩，寬待寒士租戶令每月清譽額外 +2。" },
  { id: "rent_std", name: "市價平租", silverPerHouse: 26, cleanMonthly: 0, desc: "每處民居按市道月收租 26 兩，收支穩健不損門風。" },
  { id: "rent_high", name: "豪宅高租", silverPerHouse: 38, cleanMonthly: -1, desc: "每處民居精裝高價出租月收 38 兩，但每月清譽微降 -1。" }
];

// Clan Stables & Nine-Provinces Horse Market Thoroughbreds (House of Legacy Stables & Horse Gifting)
const CLAN_HORSES = [
  { id: "horse_chitu", name: "胭脂汗血寶駒", cost: 140, marGain: 3, chaGain: 2, lucGain: 0, schGain: 0, repGain: 6, desc: "西域赤鬃汗血馬，贈予家主、子嗣或門客伴侶永久增武藝 +3、魅力 +2、聲望 +3，並加持圍獵、從軍與押鏢勝算！" },
  { id: "horse_wuzhui", name: "烏騅鐵騎戰馬", cost: 180, marGain: 5, chaGain: 0, lucGain: 0, schGain: 2, repGain: 8, desc: "通體墨黑鐵蹄如雷的沙場駿騎，永久增武藝 +5、計謀 +2、聲望 +4，武試、從軍與沙場決戰如虎添翼！" },
  { id: "horse_dilu", name: "的盧青驄駿馬", cost: 220, marGain: 4, chaGain: 0, lucGain: 4, schGain: 0, repGain: 6, desc: "躍檀溪絕世名馬，永久增武藝 +4、氣運 +4、聲望 +3，遠遊、押鏢與亂世行旅化險為夷！" },
  { id: "horse_jueying", name: "絕影千里龍駒", cost: 320, marGain: 6, chaGain: 3, lucGain: 3, schGain: 0, repGain: 6, desc: "踏雪無痕之傳世龍駒，永久增武藝 +3、魅力 +3、氣運 +3、全族聲望 +3，冠絕九州馬廄！" }
];

// Annual Fief Corvee Land Reclamation & Refugee Army Conscription Projects (House of Legacy Fief Governance)
const FIEF_PROJECTS = [
  { id: "fproj_level_land", name: "徵調民夫夷山闢田", cost: 75, stamina: 4, desc: "於封邑徵調民夫平山墾荒：永久提升封邑月入 +35 兩、名下所有農莊各添佃戶 +3 戶、聲望 +3！" },
  { id: "fproj_dig_lake", name: "開鑿翠湖植林養地", cost: 85, stamina: 4, desc: "於封邑挖湖引水並栽種松竹林場：永久提升環境值 +2、清譽 +3、心情 +4、入倉粗糧 +22 擔、聲望 +3！" },
  { id: "fproj_recruit_refugees", name: "搜尋流民收編入營", cost: 45, stamina: 4, desc: "安撫封地流民並收編精壯 25–45 人免費補充私兵軍營（滿編則轉為士氣 +4、軍功 +4）、清譽 +3、聲望 +3！" }
];

// All-Male Imperial Palace Consort Selection Ranks (House of Legacy Royal Selection)
const IMPERIAL_SELECTION_RANKS = [
  { id: "sel_tier1", minScore: 92, title: "一甲 · 玉階貴君", monthlySilver: 95, monthlyRep: 3, wantedRelief: 2, crownRel: 5, initRep: 9, influence: 4, desc: "姿容絕世、藝才冠絕京華，直入椒房宮苑榮封玉階貴君，每月恩賞 95 兩、聲望 +3 並立享皇親資格！" },
  { id: "sel_tier2", minScore: 76, title: "二甲 · 蘭臺承恩郎", monthlySilver: 60, monthlyRep: 5, wantedRelief: 1, crownRel: 4, initRep: 7, influence: 3, desc: "風華秀逸、詩畫皆精，蒙聖上親點為蘭臺承恩郎，每月恩賞 60 兩、聲望 +5 並消忌 -1！" },
  { id: "sel_tier3", minScore: 60, title: "三甲 · 御前清譽侍讀", monthlySilver: 35, monthlyRep: 4, wantedRelief: 1, crownRel: 3, initRep: 6, influence: 4, desc: "氣度清雅入選御前伴讀侍君，每月恩賞 35 兩、聲望 +4 並穩固與洛京宗室情誼！" }
];

// Seasonal Clan Mansion & City Temple Worship Shrines (House of Legacy Wen / Wu / Wealth Shrines)
const TEMPLE_SHRINES = [
  { id: "shrine_wen", name: "文昌夫子廟上香", reqBld: "wen_temple", ownCost: 25, cityCost: 55, stamina: 4, desc: "祭拜孔聖文昌（府中建文廟僅 25 兩）：家主與在學子嗣文才 +2、清譽 +5，並獲本年文科「文曲吉籤」高中勝算 +5%！" },
  { id: "shrine_wu", name: "關帝武聖廟上香", reqBld: "wu_temple", ownCost: 25, cityCost: 55, stamina: 4, desc: "祭拜武聖關帝（府中建武廟僅 25 兩）：家主與在府少年以上子嗣武藝 +2、私兵士氣 +4、軍功 +3、健康 +4，並獲本年武科「忠勇吉籤」高中勝算 +5%！" },
  { id: "shrine_wealth", name: "趙公明財神廟上香", reqBld: null, ownCost: 45, cityCost: 45, stamina: 4, desc: "備三牲金箔焚香求財籤（45 兩）：商才 +2、幸運 +2、化解凶運流年，並即刻應驗財運吉籤收穫商利 +75–135 兩！" }
];

// Governor Prefecture Civic Construction & Shop Zoning Projects (House of Legacy Governor Mechanics)
const PREFECTURE_CIVIC_PROJECTS = [
  { id: "civic_housing", name: "官府營建民生民房", cost: 85, stamina: 4, desc: "以郡守之名於城郊營建磚瓦民宅安頓流民（85 兩）：本郡繁榮度 +1（永久加成本郡商鋪收益 +4%）、政績 +4、清譽 +4、聲望 +4，且名下農莊佃戶各 +3！" },
  { id: "civic_zoning", name: "規劃商鋪招標拍賣", cost: 65, stamina: 4, desc: "於郡城通衢劃定新市坊公開招標旺鋪（65 兩）：收回競標契稅 +185–265 兩、政績 +4、聲望 +3、隨機世家友好 +4，並推升本郡繁榮度 +1！" },
  { id: "civic_repair", name: "一鍵修繕城防公署", cost: 75, stamina: 4, desc: "督工修葺郡署城垣、義倉與溝渠（75 兩）：即時平息本郡天災流禍（若有）、軍功 +4、政績 +4、清譽 +4、朝廷忌憚 -4，並推升本郡繁榮度 +1！" }
];

// Hired Clan School Headmasters for Private Clan Academy (House of Legacy Private School Tutors)
const CLAN_SCHOOL_MASTERS = [
  { id: "master_confucian", name: "國子監致仕大儒", focus: "lit", cost: 90, examBonus: 5, desc: "精研經史策論（聘銀 90 兩）：在學子嗣每月自動文才 +2、督課額外 +2，並令全族子嗣文試勝算 +5%！" },
  { id: "master_strategist", name: "兵法韜略老教頭", focus: "mar", cost: 90, examBonus: 5, desc: "精通弓馬兵陣（聘銀 90 兩）：在學子嗣每月自動武藝 +2、督課額外 +2，並令全族子嗣武試勝算 +5%！" },
  { id: "master_polymath", name: "江南博學通儒", focus: "all", cost: 115, examBonus: 4, desc: "文武商藝兼通（聘銀 115 兩）：在學子嗣每月自動文武商藝各 +1、督課額外 +2，文武雙試勝算各 +4%！" }
];

// Private Army Armament & Equipment Upgrades (House of Legacy Private Army Strengthening)
const TROOP_ARMAMENTS = [
  { id: "arm_weapons", name: "精鋼陌刀長槍", baseCost: 160, maxLv: 3, powerPerLv: 6, desc: "鍛造百煉精鋼長兵（每階 +6 沙場實戰戰力，強化私兵正陣攻堅破敵之力）。" },
  { id: "arm_armor", name: "明光鐵甲盾陣", baseCost: 180, maxLv: 3, powerPerLv: 4, dmgReducePerLv: 0.12, desc: "配備明光重甲與拒馬大盾（每階 +4 戰力並減免 12% 沙場敗退傷損，極善守城防禦）。" },
  { id: "arm_bows", name: "神臂強弩羽箭", baseCost: 170, maxLv: 3, powerPerLv: 5, desc: "列裝連發神臂強弩（每階 +5 沙場戰力，並令演武操兵與平叛壓制威勢大增）。" },
  { id: "arm_mounts", name: "玄甲重騎戰馬", baseCost: 210, maxLv: 3, powerPerLv: 5, meritBonusPerLv: 0.10, desc: "編組重裝玄甲具裝騎兵（每階 +5 戰力並令沙場凱旋軍功額外 +10%，追亡逐北所向披靡）。" }
];

// Quarterly Official Governance Adjudication Cases (House of Legacy Governance Cases)
const GOVERNANCE_CASES = [
  { id: "case_public_field", title: "公田清丈強奪案", accused: "郡署田曹佐吏", desc: "推行公田清丈之際勾結地方豪強強奪寒門良田，數十農戶聯名赴衙鳴冤求作主！" },
  { id: "case_exam_fund", title: "寒門賓興挪用案", accused: "縣學司庫書吏", desc: "私自挪用朝廷撥付資助寒門舉子赴京應試之賓興銀兩，致使十數貧士無力上路！" },
  { id: "case_dyke_flood", title: "毀堤淹田購地案", accused: "河防巡堤小吏", desc: "暗通囤田商賈私鑿支流堤壩釀成水患，再乘農戶流離低價強買良田牟取暴利！" },
  { id: "case_post_road", title: "官道修繕截留案", accused: "驛傳承辦佐官", desc: "擅自截留修繕官道驛站之公款中飽私囊，致使往來商旅與軍報快馬寸步難行！" },
  { id: "case_salt_clash", title: "關津私鹽火併案", accused: "渡口巡檢校尉", desc: "暗中收賄庇護私鹽販幫爭奪碼頭航道，引發兩幫器械火併並波及無辜渡客！" },
  { id: "case_granary_fraud", title: "常平義倉虛報案", accused: "倉曹掌簿典史", desc: "串通糧行豪商虛報義倉存糧帳冊、暗換陳米牟利，一旦歲饑勢必釀成大禍！" }
];

// Clan Apothecary Self-Crafted Practical Medicine Recipes (House of Legacy Medicine & Herbalism)
const APOTHECARY_RECIPES = [
  { id: "rx_heal", name: "自煉金瘡玉露膏", itemId: "med_heal", qty: 2, silverCost: 40, grainCost: 5, stamina: 4, desc: "採摘藥圃活血奇草熬製（40兩 · 5擔糧）：穩定入庫「金瘡玉露膏」×2、健康 +3、聲望 +3（具杏林妙手者額外多得 ×1）！" },
  { id: "rx_fetus", name: "自煎紫蘇安胎飲", itemId: "med_fetus", qty: 2, silverCost: 45, grainCost: 6, stamina: 4, desc: "配製太醫院安胎古方（45兩 · 6擔糧）：穩定入庫「紫蘇安胎飲」×2、後宅和睦 +5、聲望 +3（杏林妙手額外多得 ×1）！" },
  { id: "rx_fertility", name: "秘配麒麟送子湯", itemId: "med_fertility", qty: 1, silverCost: 65, grainCost: 6, stamina: 4, desc: "以鹿茸溫陽秘藥慢火煎煮（65兩 · 6擔糧）：入庫「麒麟送子湯」×1、情意 +4、聲望 +3（杏林妙手額外多得 ×1）！" },
  { id: "rx_aphrodisiac", name: "暗製合歡醉春散", itemId: "med_aphrodisiac", qty: 2, silverCost: 55, grainCost: 4, stamina: 4, desc: "以西域異花秘製紅燭薰香（55兩 · 4擔糧）：入庫「合歡醉春散」×2、情意 +4、春心 +3（杏林妙手額外多得 ×1）！" }
];

// Classical two-character courtesy names bestowed during Clan Capping Ceremonies (age >= 16)
const COURTESY_NAMES = ["子淵", "明遠", "景行", "清晏", "玄度", "懷瑾", "長卿", "仲舒", "承業", "安世", "伯玉", "知微"];

// Three Clan Funeral & Epitaph Burial Tiers for deceased non-expelled ancestors (House of Legacy Tomb Burial & Rites)
const FUNERAL_TIERS = [
  { id: "fun_humble", name: "素車薄葬 · 廉儉歸塋", cost: 40, stamina: 4, rep: 3, cleanRep: 4, harmony: 4, condolenceMin: 30, condolenceMax: 55, wantedRelief: 0, relBonus: 0, desc: "恪守薄葬清風，宗親扶柩歸塋並刻簡明墓誌：收親朋賻儀 30–55 兩、聲望 +3、清譽 +4、和睦 +4，且永享月聲望 +1！" },
  { id: "fun_grand", name: "高門禮葬 · 設壇受弔", cost: 110, stamina: 4, rep: 4, cleanRep: 4, harmony: 4, condolenceMin: 120, condolenceMax: 190, wantedRelief: 0, relBonus: 8, desc: "依公卿禮制搭設素棚受九州世家弔唁並請名士撰寫墓誌銘：實收賻銀 120–190 兩（每多一家友好世家 +10 兩）、聲望 +4、清譽 +4、和睦 +4、友好世家關係 +4！" },
  { id: "fun_imperial", name: "國士哀榮 · 神道刻碑", cost: 220, stamina: 4, rep: 4, cleanRep: 4, harmony: 4, condolenceMin: 240, condolenceMax: 340, wantedRelief: 4, relBonus: 7, reqRankOrTier: true, desc: "須族階達縣中大戶(3階)、官居五品(含致仕)、封爵或皇親：立石翁仲神道碑受百官名流齊弔，實收賻儀 240–340 兩+、聲望 +4、清譽 +4、和睦 +4、忌憚 -4、友好世家關係 +4！" }
];

// Four Seasonal Mansion Parties & Clan Family Feasts (House of Legacy Banquet Pavilion)
const SEASONAL_PARTIES = [
  { id: "party_blossom", name: "春園賞花宴", season: "春", cost: 75, stamina: 4, rep: 3, desc: "曲水流觴賞海棠桃花：藝才 +1、情意 +4、心情 +4、和睦 +4、聲望 +3，並結交兩位名士（春季應景額外聲望 +5、好感 +4）！" },
  { id: "party_lotus", name: "夏夜賞荷詩會", season: "夏", cost: 75, stamina: 4, rep: 4, desc: "碧水荷風吟詩論道：文才 +1、清譽 +4、心情 +4、聲望 +4，全體在府子嗣文才 +1（夏季應景額外聲望 +5、清譽 +4）！" },
  { id: "party_chrysanthemum", name: "重陽賞菊雅集", season: "秋", cost: 85, stamina: 4, rep: 4, desc: "登高飲菊花酒聯宗會友：健康 +4、和睦 +4、聲望 +4、隨機友好世家關係 +4（秋季應景額外聲望 +5、世家關係 +3）！" },
  { id: "party_family_feast", name: "闔府團圓家宴", season: "冬", cost: 90, stamina: 4, rep: 4, desc: "暖鍋紅爐犒賞闔府：全體正側室、金蘭義兄弟、門客與在府子嗣好感親情 +4、和睦 +4、心情 +4、聲望 +4（冬季應景額外健康 +4、聲望 +5）！" }
];

// Four Seasonal Imperial & Guild Farm Procurement Contracts (House of Legacy Estate Supply & Army Grain Procurement)
const FARM_PROCUREMENT_ORDERS = [
  { id: "proc_army_grain", name: "邊鎮軍糧急單", matchFocus: "grain", grainCost: 20, silverCost: 0, stamina: 4, baseSilver: 135, rep: 3, cleanRep: 3, milMerit: 4, offMerit: 0, desc: "交付 20 擔精糧直運邊關軍倉：實收軍餉折銀 +135 兩（名下有「水田種植」農莊溢價 +25% 達 169 兩）、軍功 +4、聲望 +3、清譽 +3！" },
  { id: "proc_silk_mulberry", name: "江南織造桑麻單", matchFocus: "livestock", grainCost: 12, silverCost: 25, stamina: 4, baseSilver: 160, rep: 3, cleanRep: 2, milMerit: 0, offMerit: 5, desc: "交付 12 擔糧草與 25 兩採辦鮮繭桑麻直供織造局：實收貨銀 +160 兩（有「桑漁養殖」農莊 +25% 達 200 兩）、商才 +2、聲望 +3、商會貢獻 +4！" },
  { id: "proc_imperial_tea", name: "京華貢茶鮮果單", matchFocus: "craft", grainCost: 10, silverCost: 30, stamina: 4, baseSilver: 190, rep: 3, cleanRep: 4, milMerit: 0, offMerit: 7, desc: "交付 10 擔糧與 30 兩包辦名茶鮮果直呈洛京：實收御賜折銀 +190 兩（有「茶果手工」農莊 +25% 達 238 兩）、政績 +4、藝才 +1、聲望 +3！" },
  { id: "proc_famine_seed", name: "州郡義倉良種單", matchFocus: "grain", grainCost: 15, silverCost: 0, stamina: 4, baseSilver: 110, rep: 4, cleanRep: 4, milMerit: 0, offMerit: 7, wantedRelief: 5, desc: "交付 15 擔上等稻麥良種賑濟州郡春耕：實收官府補貼 +110 兩（有「水田種植」農莊 +25% 達 138 兩）、清譽 +4、政績 +4、忌憚 -5、聲望 +4！" }
];

// Three Seasonal Clan Spy Counter-Operations unlocked by the Intelligence Forecast Board
const SPY_COUNTER_OPS = [
  { id: "sop_intercept_trade", name: "截胡敵族商機", cost: 40, stamina: 4, desc: "依暗樁情報搶先截獲鄰郡特產大單（40兩 · 4體力）：實收回銀 +150–195 兩、商才 +2、計謀 +1、聲望 +3！" },
  { id: "sop_guard_estates", name: "暗護族產預警", cost: 45, stamina: 4, desc: "提前佈防阻斷宵小與政敵羅織暗算（45兩 · 4體力）：朝廷忌憚 -4、家主定力 +4、清譽 +3、私兵士氣 +3、聲望 +3！" },
  { id: "sop_counter_rival", name: "反制強閥謀算", cost: 55, stamina: 4, desc: "針對預警榜首非同盟強閥拆招反擊（55兩 · 4體力）：削弱其威勢 -4（若九州盡盟則改清剿黑市獲銀 +120）、政績 +4、計謀 +2、聲望 +3！" }
];

// Three Seasonal Grand Canal Barge Fleet Charters (House of Legacy Waterway Salt/Silk/Grain Logistics)
const CANAL_FLEET_ROUTES = [
  { id: "canal_salt", name: "淮揚官鹽漕運船隊", costSilver: 140, costGrain: 0, stamina: 4, minReturn: 235, maxReturn: 295, rep: 3, comGain: 2, bonusDesc: "持有「淮揚官鹽池」礦脈時水運利潤再 +20%", desc: "籌銀 140 兩包船直運淮揚官鹽北上：安抵實收 235–295 兩（淨利 95–155 兩+）、商才 +2、聲望 +3！" },
  { id: "canal_silk", name: "江南綢緞北上貢船", costSilver: 180, costGrain: 0, stamina: 4, minReturn: 300, maxReturn: 365, rep: 3, offMerit: 7, bonusDesc: "商會達理事以上或擁有綢緞錦繡莊時利潤再 +20%", desc: "籌銀 180 兩滿載蘇杭錦緞沿大運河北上進京：實收 300–365 兩（淨利 120–185 兩+）、政績 +4、聲望 +3！" },
  { id: "canal_grain", name: "荊襄軍糧水運總幫", costSilver: 40, costGrain: 25, stamina: 4, minReturn: 195, maxReturn: 245, rep: 4, milMerit: 4, cleanRep: 4, bonusDesc: "坐擁至少 1 處外郡別院接應時利潤再 +20%", desc: "撥糧 25 擔並備船費 40 兩沿江直運軍鎮大倉：實收回銀 195–245 兩+、軍功 +4、清譽 +4、聲望 +4！" }
];

// Three Seasonal Aristocratic Antique Appraisal & Literary Tea Salons
const APPRAISAL_SALONS = [
  { id: "app_calligraphy", name: "蘭亭古畫鑑藏雅集", costSilver: 55, stamina: 4, desc: "設案品評歷代法帖名畫（55兩 · 4體力）：文才 +2、藝才 +2、清譽 +4、聲望 +3（每多 1 件藏品再 +2）、隨機望族友好 +4！" },
  { id: "app_auction", name: "九州珍玩名流鑑賣會", costSilver: 75, stamina: 4, desc: "邀九州藏家赴府鑑寶拍賣抽佣（75兩 · 4體力）：實收潤銀 +170–225 兩（每多 1 件藏品再 +18 兩）、商才 +2、聲望 +3，並結識兩位名流好感 +4！" },
  { id: "app_tea_debate", name: "名山清茗論道茶會", costSilver: 50, stamina: 4, desc: "煮雪烹茶與清流大儒論道（50兩 · 4體力）：計謀 +2、心情 +4、忌憚 -4、政績 +4、聲望 +3，且全體在府學齡子嗣文才與藝才各 +1！" }
];

// ==================== JINGBAO COMPREHENSIVE NEWSPAPER CORPORA ====================

// Monthly cap on Jingbao intelligence clue events triggered or actively tracked
const JINGBAO_LEAD_MONTHLY_CAP = 1;

// Front-page lead editorials covering politics, diplomacy, and social reform
const JINGBAO_EDITORIALS = [
  {
    id: "ed_telegraph_reform",
    topic: "時政革新",
    title: "論速設州郡電報驛線以通軍政商情",
    body: "近歲九州戰雲未歇，邊報每因山川阻隔延誤旬日，致使糧價劇震而救災遲緩。本館以為，宜仿沿江商埠舊例，官民合股架設州郡電報快線，上可達天聽以安軍心，下可明市價以抑奸商囤積，實乃亂世自強之要圖。",
    minTier: 2,
    statAny: [{ key: "lit", min: 74 }, { key: "sch", min: 74 }],
    leadHook: "報館與士林正就「官民合辦電報驛線」徵集望族策論，須具郡中望戶以上門第且文策造詣深厚者方有資格投書或赴席。"
  },
  {
    id: "ed_salt_commerce",
    topic: "商政時評",
    title: "論放寬鹽鐵商幫轉運以蘇民困",
    body: "國庫空虛固當籌餉，然重關疊稅徒使小商歇業、米鹽騰貴。觀廣陵會稽諸郡，凡許世家商會與官倉互保聯運者，市面皆穩而賦入反增。與其竭澤而漁，莫若輕關疏流，令百貨暢行而四民安業。",
    minTier: 2,
    statAny: [{ key: "com", min: 68 }, { key: "sch", min: 68 }],
    requireAssetOrSilver: 260,
    leadHook: "沿江商會正據此社論聯名擬議鹽鐵互保章程，須具郡中望戶門第、深諳商略且有商鋪或相當資力者方可入席建言。"
  },
  {
    id: "ed_diplomacy_envoy",
    topic: "邦交策論",
    title: "論諸藩會盟通使與域外互市利弊",
    body: "五季分崩，列鎮擁兵自重，外邦商舶亦頻叩江海關津。若一味閉關自守，則孤立無援；若漫無章法割利求和，則喪權失體。唯有修明內政、整飭水陸商道，於平等互市之中廣結善鄰，方能進退裕如。",
    minTier: 2,
    statAny: [{ key: "lit", min: 74 }, { key: "sch", min: 74 }],
    leadHook: "郡城清議壇正辯諸藩通使與外港互市之得失，須具郡望門第與老辣見識者方能登壇論辯或撰策投報。"
  },
  {
    id: "ed_exam_merit",
    topic: "社會革新",
    title: "論科舉兼重實學算術以拔寒門英才",
    body: "昔日取士偏重章句詞賦，及至臨民治水、籌算倉儲，往往束手無策。近聞朝野清議皆倡於童試鄉試增策問水利、鹽政與律法實務，使寒門真才憑真本事立身，破除膏粱壟斷之弊。",
    minTier: 1,
    allowExamScholar: true,
    statAny: [{ key: "lit", min: 64 }],
    leadHook: "報館特闢「實學徵論」專欄，須已立門戶（或具秀才以上功名）且文才紮實者方可投書清議或赴書院共議。"
  },
  {
    id: "ed_steamer_canal",
    topic: "交通興利",
    title: "論沿江輪船與大運河漕幫並興之策",
    body: "大江南北商貨日繁，舊式木帆每受風汛阻滯，而新式官督商辦輪船晝夜兼程，三日可抵千里。若能劃分幹線與支河航路，令輪船運急貨、漕船載重糧，既免船工失業之虞，又開九州富庶之局。",
    minTier: 1,
    statAny: [{ key: "com", min: 66 }],
    requireAssetOrSilver: 220,
    leadHook: "漕幫與商輪局將於碼頭茶樓協商分線章程，須初立門戶、精曉貨殖且備商鋪或資本者方可參與議論。"
  },
  {
    id: "ed_relief_granary",
    topic: "民生社論",
    title: "論整頓常平義倉並倡紳商義賑之風",
    body: "歲有豐歉，亂世尤甚。近日數郡傳聞旱蝗，市井米價一日三漲。本館呼籲各州郡官署公開倉儲帳冊，更望城中大戶與商號踴躍設棚施粥、平價糶糧，凡義舉者本報必登名表揚，以勵清風。",
    minTier: 1,
    statAny: [{ key: "lit", min: 62 }, { key: "com", min: 62 }],
    requireGrainOrSilver: 160,
    leadHook: "坊間義倉籌備會正邀已立門戶、懂帳理且確有糧銀儲備之士紳共議平糶章程，絕非空談可預。"
  }
];

// Grounded street-level society & municipal news stories (all-male world) with realistic clue hooks
const JINGBAO_SOCIETY_NEWS = [
  { id: "soc_tea_poem", tag: "巷議民生", title: "城南茶肆書生辨詩折服豪商", body: "昨日城南水畔茶樓聚眾鬥詩，一名布衣書生以三首詠亂世流民之七律令滿座動容，連原本傲慢的富商東家亦起立敬茶，當場解囊贈銀助其赴試，傳為街頭佳話。", statAny: [{ key: "lit", min: 60 }], leadHook: "茶肆東家興致未減，數日內續設詩擂，須具紮實詩文底子方敢登台應試。" },
  { id: "soc_pawn_inkstone", tag: "坊市奇聞", title: "當鋪老掌櫃慧眼識破贗品古硯", body: "西市老字號當鋪日前來了一名自稱前朝遺老之客，兜售所謂御賜端溪名硯，卻被老掌櫃一眼點出落款刀工破綻。本報特此提醒諸位藏家，亂世流當珍玩宜細辨真偽。", statAny: [{ key: "com", min: 58 }, { key: "sch", min: 58 }], leadHook: "西市當鋪近來常有亂世流當舊物待鑑，須眼力老道、深諳行情者方能受邀掌眼。" },
  { id: "soc_herb_charity", tag: "醫道善行", title: "濟世藥堂連夜施藥平息秋燥時疾", body: "入季以來碼頭搬運腳夫多染風熱咳嗽，城西老郎中聯同兩名年輕學徒連夜熬製清肺草湯免費施予三百餘碗，街坊聯名送去「仁心妙手」木匾一面。", statAny: [{ key: "lit", min: 56 }, { key: "sch", min: 56 }], skillBypass: "杏林妙手", leadHook: "藥堂施藥人手吃緊，正尋通曉文理藥性（或具杏林妙手）之人搭手理方記帳。" },
  { id: "soc_opera_star", tag: "戲園趣聞", title: "丹桂戲樓頭牌清衣一曲《長安雪》滿堂彩", body: "昨晚丹桂戲樓夜場座無虛席，頭牌男旦水袖翻飛、唱腔清越，樓上雅座諸位名流爭擲香囊與賞銀，散場後長街燈火直到二更方歇。", statAny: [{ key: "art", min: 58 }], leadHook: "丹桂戲樓尚有加演場次，唯音律詞牌造詣深厚者方能於戲迷論曲間說得上話。" },
  { id: "soc_night_steamer", tag: "商埠雜記", title: "碼頭輪船新開夜航引來滿岸看客", body: "廣陵渡口近來試開掛燈夜航商輪，汽笛聲響徹江面，兩岸茶棚小販與書生紛至沓來觀奇，連帶渡口宵夜餛飩攤一夜多賣出二百碗。", statAny: [{ key: "com", min: 58 }, { key: "sch", min: 58 }], leadHook: "碼頭夜航初試牽動短途急貨帳務，須久歷商市、精於籌算者方能看出門道。" },
  { id: "soc_fake_bill", tag: "治安警訊", title: "巡防營破獲偽造銀票案提醒坊市核印", body: "郡城巡防兵丁昨夜於城北客棧查獲一夥私刻錢莊印信之徒。各商號掌櫃與百姓收兌大額銀票時，務必對光查驗暗紋防偽，切莫貪快吃虧。", statAny: [{ key: "sch", min: 60 }, { key: "com", min: 58 }], leadHook: "坊間仍有零星假票暗流未清，唯思慮縝密、識得錢莊暗記之人方敢代商鋪核票查印。" },
  { id: "soc_academy_debate", tag: "文壇軼事", title: "書院學子於酒樓辯論鹽鐵策論至夜半", body: "數名準備赴考之寒門舉子昨夜在青雲酒樓圍爐夜話，就均田與商稅爭得面紅耳赤，掌櫃聽得入神竟免去整桌溫酒之資，笑言「預祝諸君早登金榜」。", statAny: [{ key: "lit", min: 60 }], leadHook: "舉子們相約旬內再聚青雲酒樓續論時務，須經史策論功底紮實者方能入席切磋。" },
  { id: "soc_beggar_ledger", tag: "市井暖聞", title: "寒夜老乞丐歸還遺落帳冊獲布莊留用", body: "布莊夥計日前趕路不慎遺落年終總帳，幸得街角老乞丐原封拾還並守候兩個時辰。布莊東家感激其義，不僅贈以棉袍十兩，更破例收其入庫房照看門戶。", statAny: [{ key: "com", min: 56 }, { key: "sch", min: 56 }], leadHook: "布莊東家正招募精熟算盤帳目之人協助清點換季存布，非粗通字墨者所能勝任。" }
];

// Steamer / river-shipping timetable definitions
const JINGBAO_STEAMER_ROUTES = [
  { id: "stm_guangling", vessel: "「江晏號」商辦輪船", route: "廣陵 ⇄ 丹陽 ⇄ 會稽", departDays: "每月初三、十三、廿三辰時啟碇", fare: "客票 12 兩 · 貨艙每百斤 4 兩", duration: "順水 2 日 / 逆水 3 日", cargoHint: "宜運江南綢緞、名茶與官鹽" },
  { id: "stm_luojing", vessel: "「通濟號」官督快輪", route: "洛京津渡 ⇄ 廣陵 ⇄ 開封", departDays: "每月初五、十五、廿五巳時啟碇", fare: "客票 18 兩 · 官商急件當日發電報關", duration: "直航 3 日", cargoHint: "直達京華行市，書畫珍玩最俏" },
  { id: "stm_changsha", vessel: "「湘雲號」長江貨輪", route: "長沙 ⇄ 南郡 ⇄ 蜀郡峽口", departDays: "每月初八、十八、廿八卯時啟碇", fare: "客票 15 兩 · 糧袋特惠 3 兩", duration: "平水 4 日", cargoHint: "巴蜀蜀錦與湖湘稻米大宗往來" },
  { id: "stm_taiyuan", vessel: "「靖北號」漕河聯運船", route: "陳留 ⇄ 太原渡口 ⇄ 北疆商埠", departDays: "每月初六、廿一午時啟碇", fare: "客票 16 兩 · 鐵器藥材專艙", duration: "水陸聯運 4 日", cargoHint: "河東精鐵、邊馬皮毛與軍糧急運" }
];

// City playhouse opera & drama schedule listings
const JINGBAO_THEATER_PLAYS = [
  { venue: "天樂茶園", showTime: "午場申時 · 夜場戌時", play: "《平亂忠義傳》全本武戲", lead: "京城名武生領銜 · 鑼鼓刀馬絕技", ticket: "池座 2 兩 · 樓上官座 12 兩" },
  { venue: "丹桂戲樓", showTime: "夜場酉時三刻開鑼", play: "《畫舫紅梅記》新編崑腔", lead: "江南頭牌清衣名伶 · 絲竹壓軸", ticket: "散座 3 兩 · 珠簾雅廂 18 兩" },
  { venue: "松竹水榭", showTime: "晚場戌時初點燈", play: "《寒門狀元錄》連臺文戲", lead: "清流名角串演 · 科舉折桂佳話", ticket: "水榭茶座 4 兩 · 包廂 20 兩" },
  { venue: "廣和戲園", showTime: "午場未時 · 連演三日", play: "《絲路萬金行》市井喜劇", lead: "名丑名生對戲 · 商幫奇譚妙趣橫生", ticket: "正廳 2 兩 · 頭等茶桌 10 兩" },
  { venue: "慶昇平戲院", showTime: "夜場戌時開演", play: "《朔風鐵騎歌》邊關大戲", lead: "河東老班底獻藝 · 氣吞萬里如虎", ticket: "散座 2 兩 · 二樓包廂 15 兩" }
];

// Commercial classified advertisements in Jingbao
const JINGBAO_CLASSIFIED_ADS = [
  { shop: "同春堂百年老藥鋪", category: "醫藥養生", copy: "精製金瘡玉露膏、紫蘇安胎飲與四時避瘴香丸，童叟無欺，持本報剪角購藥贈煎藥瓷罐一隻！" },
  { shop: "錦雲蘇杭綢緞總莊", category: "布匹成衣", copy: "新到湖絲暗花素緞、雲紋官袍料子與秋冬季玄狐皮領，批發零售一律平價，承接各大世家定製。" },
  { shop: "通匯銀號九州總櫃", category: "匯兌錢莊", copy: "專辦九州異地銀票通兌、商幫短期周轉借貸與典當寄押，手續簡明、信譽昭著，憑官印或房契即日放款。" },
  { shop: "翰林墨莊古籍刻坊", category: "書畫文房", copy: "精刻歷科狀元策論選編、經史善本與徽墨端硯，寒門舉子憑童生文憑購書一概八折，助君金榜題名！" },
  { shop: "醉仙釀酒總坊", category: "名酒茗茶", copy: "窖藏十年狀元紅、西域葡萄美酒與雨前龍井新茶到店，設宴款待同僚親朋皆宜，滿十壇免費送貨上門。" },
  { shop: "聚寶齋古玩鑑藏行", category: "珠寶古玩", copy: "高價收購前朝法帖、羊脂白玉珮與青銅古鼎，兼請名師代客掌眼鑑定真偽，絕不洩漏藏家姓氏。" }
];

// Literary supplement pieces (poetry, essays, anecdotes)
const JINGBAO_LITERARY_PIECES = [
  {
    id: "lit_rain_lantern",
    genre: "七言律詩",
    title: "《江樓夜雨聽鐘》",
    authorTag: "江南布衣詞客 寄稿",
    content: "孤燈斜照舊青衫，十里江聲咽暮帆。亂世功名如夢過，寒窗筆墨向誰緘。梅花未肯隨塵老，竹影偏宜帶雪銜。莫道浮生無定處，一壺春酒共長談。",
    commentary: "主筆評：起句清峭，尾聯於亂世蒼涼中別具溫柔襟懷，讀之令人胸臆一暢。",
    stat: "lit"
  },
  {
    id: "lit_teahouse_notes",
    genre: "市井筆記",
    title: "《茶煙錄 · 記老茶師烹雪》",
    authorTag: "會稽聽雨生 撰",
    content: "予嘗於大雪之晨過水畔茶寮，見白髮茶師取梅梢新雪入陶壺，以橄欖炭微火慢炙。茶湯初沸如蟹眼，清香竟壓過滿街炭煙。師笑謂予曰：「世道愈急，煮茶愈不可急。心火不躁，方能品出苦盡回甘。」予深以為然，歸而誌之。",
    commentary: "主筆評：借烹茶喻處世定力，寥寥百字而禪意盎然，最宜奔忙之人細品。",
    stat: "art"
  },
  {
    id: "lit_frontier_song",
    genre: "樂府古風",
    title: "《河東行 · 贈戍邊諸君》",
    authorTag: "太原舊客 賦",
    content: "朔風捲沙吹鐵甲，殘月低懸古塞樓。千里電報飛羽急，一樽濁酒解離愁。男兒立志扶傾廈，豈為封侯浪白頭。願得長河清晏日，歸來策馬看春秋。",
    commentary: "主筆評：蒼勁豪邁，兼得邊塞氣象與世家家國情懷，與近日戰事專電互為映照。",
    stat: "lit"
  },
  {
    id: "lit_plum_ink",
    genre: "風雅小品",
    title: "《寒梅點墨記》",
    authorTag: "洛京散人 錄",
    content: "冬夜試新墨，忽有一枝紅梅映窗，花影恰落宣紙正中。遂不復落字，順其影勢淡墨勾勒數筆，點以硃砂。翌晨懸於素壁，客來皆問此畫師出何門，予指窗外殘雪笑而不答。蓋人間至美，往往生於不期而遇。",
    commentary: "主筆評：筆致空靈雋永，深得文人畫「無意成佳」之妙趣。",
    stat: "art"
  },
  {
    id: "lit_lantern_ci",
    genre: "詞作 · 臨江仙",
    title: "《元夕長街偶見》",
    authorTag: "廣陵客 題",
    content: "火樹銀花連碧水，輕車暗度長橋。玉壺光轉夜迢迢。衣香人影裡，一笑破寒宵。莫問明朝風浪起，且將心事輕描。雙星微映畫欄高。紅塵千丈遠，此夜最難消。",
    commentary: "主筆評：清麗流轉而不流於俗豔，恰合江南燈市良夜光景。",
    stat: "art"
  }
];

// ==================== DUAL AFFINITY: FRIENDSHIP & ROMANCE STAGES ====================

// 5 Friendship bond stages governing camaraderie milestones and personality-specific events
const FRIENDSHIP_STAGES = [
  { stage: 0, id: "frd_s0", minAffinity: 0, title: "點頭之交", pillClass: "", desc: "初識寒暄，彼此尚止於禮節往來，未曾交心。" },
  { stage: 1, id: "frd_s1", minAffinity: 20, title: "杯酒相知", pillClass: "pill-cyan", desc: "志趣漸合，已能於茶煙酒肆間暢談時局與平生志向。" },
  { stage: 2, id: "frd_s2", minAffinity: 45, title: "患難相扶", pillClass: "pill-jade", desc: "亂世見真章，危急關頭願為彼此出頭解圍、互為奧援。" },
  { stage: 3, id: "frd_s3", minAffinity: 70, title: "莫逆知交", pillClass: "pill-gold", desc: "傾蓋如故、相知甚深，足以託付隱秘底牌與朝商重事。" },
  { stage: 4, id: "frd_s4", minAffinity: 90, title: "生死託付", pillClass: "pill-plum", desc: "肝膽相照、義重如山，願在五季亂世裡兩族互保、生死與共。" }
];

// 5 Romance devotion stages governing romantic milestones and personality-specific events
const ROMANCE_STAGES = [
  { stage: 0, id: "rom_s0", minRomance: 0, title: "未萌情愫", pillClass: "", desc: "彼此尚止於點頭之交或純粹友誼，情絲未動。" },
  { stage: 1, id: "rom_s1", minRomance: 20, title: "情竇初動", pillClass: "pill-cyan", desc: "目光漸為你停留，言談舉止間已藏著試探與不自覺的偏愛。" },
  { stage: 2, id: "rom_s2", minRomance: 45, title: "兩情繾綣", pillClass: "pill-gold", desc: "情意漸深難以掩飾，醋意、掛念與心照不宣的親近呼之欲出。" },
  { stage: 3, id: "rom_s3", minRomance: 70, title: "刻骨纏綿", pillClass: "pill-plum", desc: "矜持與防線盡數為你崩解，甘願深陷紅塵情網、靈肉交融。" },
  { stage: 4, id: "rom_s4", minRomance: 90, title: "傾心白首", pillClass: "pill-crimson", desc: "生死相許、此志不渝，願將餘生與所有軟肋盡數託付予你。" }
];

// 4 Core Personality Archetypes driving distinct friendship and romance milestone events
const PERSONALITY_ARCHETYPES = {
  gentle: {
    id: "gentle",
    name: "溫潤書卷型",
    pillClass: "pill-jade",
    desc: "含蓄體貼、細節深情，於筆墨茶煙與無聲守候中一步步淪陷。",
    friendDesc: "重諾守信、潤物無聲，與之相交如沐春風，危難時能以筆鋒清譽為你力挽狂瀾。"
  },
  bold: {
    id: "bold",
    name: "剛毅威武型",
    pillClass: "pill-gold",
    desc: "直率熾熱、護短霸道，愛憎分明且願以血肉之軀為你擋盡風雨。",
    friendDesc: "豪爽仗義、快意恩仇，一碗烈酒便能交心，沙場荒道皆敢與你背靠背殺出血路。"
  },
  aloof: {
    id: "aloof",
    name: "清冷出塵型",
    pillClass: "pill-cyan",
    desc: "外冷內熱、克制自持，一旦破冰動心便反差極強、甘為你跌落紅塵。",
    friendDesc: "君子之交淡如水，平日疏離寡言，然一旦認定為知音便千金一諾、暗中護持不求回報。"
  },
  sly: {
    id: "sly",
    name: "邪魅腹黑型",
    pillClass: "pill-plum",
    desc: "步步試探、挑逗攻心、獨佔欲深，算盡天下卻唯獨向你交出底牌。",
    friendDesc: "棋逢對手、亦師亦友，最愛與你合謀拆局反坑權貴，表面損友嘴毒實則最靠得住。"
  }
};

// 5 Progressive Lewdness Tiers (0-100) governing sexual responsiveness, vocalizations, dirty talk & daring theme unlocks
const LEWDNESS_TIERS = [
  { tier: 0, min: 0, title: "清貞初涉", pillClass: "pill-cyan", desc: "尚守世家端方矜持，情事經驗尚淺，輕觸即耳根發紅，聲音克制羞赧。" },
  { tier: 1, min: 20, title: "初解風情", pillClass: "pill-jade", desc: "漸諳雙男魚水之妙，外雖端雅自持，私下經撩撥撫慰便很快軟腰動情。" },
  { tier: 2, min: 40, title: "諳熟魚水", pillClass: "pill-gold", desc: "身軀已牢記情慾律動，敏感處極易點燃，主動索吻迎合且低吟漸放。" },
  { tier: 3, min: 60, title: "春潮難抑", pillClass: "pill-plum", desc: "動情極快、濕熱難收，偏愛深重刺激、秘器情趣與變換花樣，叫床直白纏綿。" },
  { tier: 4, min: 80, title: "沉淪極樂", pillClass: "pill-crimson", desc: "骨血為情慾所馴，對各種體位、多人同衾與秘戲食髓知味，易達連綿絕頂與潮吹。" }
];

// Curated ancient-adapted consensual 1v1 intimacy play themes (excludes bestiality, incest, modern sci-fi/electronics, and 1v1 gang humiliation)
// Works symmetrically whether protagonist acts as Top or Bottom; special modes unlock by lewdness or physiological state (pregnancy/lactation)
const INTIMACY_PLAY_THEMES = [
  { id: "theme_classic", name: "靈肉相融 · 經典溫存", cat: "tender", minLewd: 0, lewdGain: 2, desc: "順應場景自然鋪陳，細膩前戲與深情交合。" },
  { id: "theme_oral", name: "唇舌侍奉 · 口交吮含", cat: "oral", minLewd: 0, lewdGain: 2, desc: "以溫軟唇舌細細含吞挑逗，濕熱吮吸直衝天靈。" },
  { id: "theme_69", name: "六九互吮 · 雙向銷魂", cat: "oral", minLewd: 10, lewdGain: 3, desc: "頭腳相對同時以唇舌彼此取悅，雙重快感交疊。" },
  { id: "theme_frottage", name: "雙玉相磨 · 互撫共慰", cat: "tender", minLewd: 0, lewdGain: 2, desc: "面對面緊貼以熱刃互磨並交手撫慰，黏膩水光四溢後再深埋。" },
  { id: "theme_massage", name: "沉香推拿 · 情色按摩", cat: "tender", minLewd: 0, lewdGain: 2, desc: "溫熱沉香油抹遍肩背腰臀細細推拿，令身軀軟如春水後緩緩沒入。" },
  { id: "theme_nipple", name: "乳首開發 · 酥麻失神", cat: "sensory", minLewd: 15, lewdGain: 3, desc: "反覆揉捏拉扯與舌尖舔弄胸前紅櫻，激出令人顫抖的頂尖敏感。" },
  { id: "theme_rimming", name: "秘處吻舐 · 毒龍撩撥", cat: "oral", minLewd: 25, lewdGain: 3, desc: "以溫濕靈舌細細愛撫舔弄後穴褶皺與深處，逼出滿口羞恥泣吟。" },
  { id: "theme_edging", name: "寸止控韻 · 欲仙欲死", cat: "control", minLewd: 25, lewdGain: 3, desc: "屢次將對方推至高潮邊緣卻驟然停手，直逼得淚眼央求方准釋放。" },
  { id: "theme_milking", name: "極致榨精 · 連綿承歡", cat: "control", minLewd: 35, lewdGain: 3, desc: "受方主動絞緊腰臀吞吐索求，接連榨出數股滾燙濃精方肯罷休。" },
  { id: "theme_dirtytalk", name: "枕畔淫語 · 耳語撩撥", cat: "sensory", minLewd: 20, lewdGain: 3, desc: "貼耳呢喃露骨情話與羞恥挑逗，令理智在字字灼心間徹底潰散。" },
  { id: "theme_wild", name: "竹林假山 · 庭院野戰", cat: "scene", minLewd: 30, lewdGain: 3, noPregnant: true, desc: "於夜色假山竹林間屏息交合，隨時恐被僕役撞破的禁忌張力。" },
  { id: "theme_carriage", name: "雕花馬車 · 行途暗歡", cat: "scene", minLewd: 25, lewdGain: 3, noPregnant: true, desc: "寬大軟轎與雕花馬車行進微晃，隨車輪顛簸暗中深頂承歡。" },
  { id: "theme_icefire", name: "冰玉溫酒 · 冰火刺激", cat: "sensory", minLewd: 30, lewdGain: 3, noPregnant: true, desc: "以冰涼寒玉與溫熱花雕交替含吻劃過敏感處，冰火激盪魂飛天外。" },
  { id: "theme_crossdress", name: "霓裳雲袖 · 華服反串", cat: "roleplay", minLewd: 20, lewdGain: 3, desc: "換上輕薄緋紅雲裳與珠釵描黛，絕美男兒身姿更添致命誘惑。" },
  { id: "theme_lingerie", name: "薄紗肚兜 · 透膚羅衫", cat: "roleplay", minLewd: 15, lewdGain: 3, desc: "半透蘇繡冰絲羅衫與紅紗繫帶若隱若現，不卸半衣直接破入。" },
  { id: "theme_beads_toy", name: "暖玉拉珠 · 秘器連環", cat: "toy", minLewd: 35, lewdGain: 3, noPregnant: true, desc: "先以溫熱連心拉珠與暖玉勢層層開拓抽拉，將幽道撩至汁水淋漓。" },
  { id: "theme_bondage", name: "紅綾縛腕 · 束縛懸吊", cat: "bdsm", minLewd: 40, lewdGain: 3, noPregnant: true, desc: "以鮫綃紅綾反縛四肢或高懸腕間，在無力閃躲中承受步步逼近的深愛。" },
  { id: "theme_bdsm", name: "主奴調教 · 戒尺輕拍", cat: "bdsm", minLewd: 45, lewdGain: 4, noPregnant: true, desc: "合意主奴情趣，玉尺輕拍臀肉與低聲喝令交錯，痛感化作滾燙快意。" },
  { id: "theme_petplay", name: "絲帶頸環 · 跪伏犬侍", cat: "bdsm", minLewd: 50, lewdGain: 4, noPregnant: true, desc: "繫上錦繡鈴鐺頸帶，合意跪伏承歡侍主，羞恥感令春潮翻湧不止。" },
  { id: "theme_mirror_shame", name: "菱鏡觀歡 · 羞恥潮吹", cat: "sensory", minLewd: 45, lewdGain: 4, noPregnant: true, desc: "正對銅鏡被迫直視交合浪態，羞恥疊加直逼失控潮吹與微顫失禁。" },
  { id: "theme_wrestle", name: "榻上角力 · 摔跤壓制", cat: "rough", minLewd: 25, lewdGain: 3, noPregnant: true, desc: "雙雄榻上較力拉扯、翻身搶壓，汗水交融間將對方牢牢釘入錦褥。" },
  { id: "theme_choke_rough", name: "掐頸深頂 · 粗暴掠奪", cat: "rough", minLewd: 50, lewdGain: 4, noPregnant: true, desc: "合意粗暴深撞並輕掐咽喉帶來微醺缺氧快感，每一次貫穿皆直抵極限。" },
  { id: "theme_squirting", name: "深處貫頂 · 無限絕頂", cat: "sensory", minLewd: 60, lewdGain: 4, noPregnant: true, desc: "專攻體內最深紅心連番猛頂不休，逼得受方連綿潮吹、眼尾翻白失神。" },
  { id: "theme_swap_role", name: "倒掛易位 · 同場互換", cat: "versatile", minLewd: 30, lewdGain: 4, versatileOnly: true, desc: "互攻雙方於同一場纏綿中前後反轉互換攻受，各自嘗盡貫穿與被填滿的極樂。" },
  { id: "theme_pregnant_care", name: "妊娠溫存 · 孕期秘歡", cat: "physiology", minLewd: 0, lewdGain: 2, pregnantOnly: true, desc: "孕中第五至十月限定：小心托護微隆孕腹，側臥淺抽細碾，體驗孕期獨有的脹滿與敏銳。" },
  { id: "theme_lactation", name: "泌乳調教 · 吮乳採漿", cat: "physiology", minLewd: 0, lewdGain: 3, lactationOnly: true, desc: "孕晚期（第9–10月）或產後18月泌乳期限定：脹奶滲乳、揉捏擠乳、唇舌飲漿、玉盅採乳與撞擊高潮噴奶。" }
];

// Songzhu Pavilion (ancient brothel) expanded patronage modes supporting Top, Bottom & Versatile protagonists
const BROTHEL_PLAY_MODES = [
  { id: "brothel_classic", name: "紅帳點牌 · 獨處春宵", baseCost: 150, qingCost: 260, stamina: 4, lewdGain: 3, multiCourtesan: false, desc: "點定花魁臨水精舍獨處，絲竹暖香相伴共度完整一夜。" },
  { id: "brothel_nyotaimori", name: "玉體花宴 · 人體盛品酒", baseCost: 200, qingCost: 300, stamina: 4, lewdGain: 3, multiCourtesan: false, desc: "於赤裸溫潤的玉體鎖骨與腰腹擺置花瓣蜜果與暖酒，邊品珍饈邊親唇舔拭再入紅帳。" },
  { id: "brothel_gloryhole", name: "花屏暗洞 · 秘壁尋歡", baseCost: 190, qingCost: 280, stamina: 4, lewdGain: 4, multiCourtesan: false, desc: "松竹館密室雕花屏風開有圓孔，隔屏盲探口含或穿屏深頂，不見全貌反倍添禁忌刺激。" },
  { id: "brothel_chair", name: "合歡春宮椅 · 絲竹助興", baseCost: 200, qingCost: 290, stamina: 4, lewdGain: 3, multiCourtesan: false, desc: "借巧匠特製的鏤空搖晃合歡椅省力深頂，配合節奏晃蕩直搗最深處。" },
  { id: "brothel_horse", name: "木馬紅綾 · 秘閣調教", baseCost: 230, qingCost: 320, stamina: 5, lewdGain: 4, noPregnant: true, multiCourtesan: false, desc: "於松竹館暗閣啟用雕花三角木馬與紅綾束縛，輪番挑弄秘處至顫抖求饒後深埋。" },
  { id: "brothel_double_dildo", name: "雙頭暖玉 · 雙牌共器", baseCost: 280, qingCost: 360, stamina: 5, lewdGain: 4, noPregnant: true, multiCourtesan: true, desc: "加邀館中另一名花魁同席，以雙頭羊脂暖玉勢連繫雙受並排承歡，或由家主一御雙美。" },
  { id: "brothel_wine_party", name: "醉玉酒會 · 雙牌同侍", baseCost: 320, qingCost: 400, stamina: 5, lewdGain: 4, noPregnant: true, multiCourtesan: true, desc: "豪擲千金包場辦起醉玉酒會，同時點兩位名花魁陪酒交歡（可家主一攻御二、二攻寵家主或互攻三人同歡）。" }
];

// Multi-partner (NP: 3P/4P) consensual play themes
const NP_PLAY_THEMES = [
  { id: "np_classic", name: "錦帳同歡 · 默契交融", minLewd: 0, lewdGain: 4, desc: "多伴侶溫存交替寵愛，情感與感官細膩層層堆疊。" },
  { id: "np_creampie_chain", name: "連續內射 · 輪番灌滿", minLewd: 25, lewdGain: 4, desc: "多攻接力無縫進出，將熱精層層灌滿體內至合不攏口。" },
  { id: "np_breed_focus", name: "讓他懷孕 · 接力播種", minLewd: 30, lewdGain: 4, desc: "鎖定受方深處子宮口輪番深頂內射，全力求結世家異瞳珠胎。" },
  { id: "np_wine_party", name: "花廳酒宴 · 醉夜群歡", minLewd: 20, lewdGain: 4, desc: "推杯換盞微醺失控，酒液淋身於錦榻間展開荒唐銷魂群歡。" },
  { id: "np_spouse_swap", name: "共寵換侶 · 雙雙交歡", minLewd: 40, lewdGain: 5, desc: "兩對伴侶緊挨並排同歡並中途互換伴侶，醋意與刺激齊飛。" },
  { id: "np_ntr_roleplay", name: "橫刀奪愛 · 當面爭寵", minLewd: 45, lewdGain: 5, desc: "合意扮演當面奪愛戲碼，在枕邊人注視下被另一人強硬深頂索歡。" },
  { id: "np_all_night_aph", name: "合歡迷香 · 徹夜狂歡", minLewd: 50, lewdGain: 5, noPregnant: true, desc: "滿室暖玉爐燃盡合歡香，眾人忘情纏綿晝夜不歇、無數次絕頂。" },
  { id: "np_bondage_group", name: "紅綾束縛 · 群擁調教", minLewd: 45, lewdGain: 5, noPregnant: true, desc: "以鮫綃紅綾輕縛手腕，在眾人唇掌齊攻與低語哄慰下徹底融化。" },
  { id: "np_lactation_group", name: "泌乳共飲 · 帳底吮漿", minLewd: 0, lewdGain: 4, lactationOnly: true, desc: "當帳內有處於孕晚期或產後18月泌乳期之人時開放：一人吮乳飲漿、一人深頂衝撞至高潮噴奶。" }
];

// Full 125 Duo Positions & Techniques Catalog (authentic ancient Chinese labels, role-agnostic {top}/{bot} dynamic templates)
const DUO_POSITIONS_POOL = [
  { id: "pos_001", name: "傳教士體位", cat: "gentle", pregSafe: true, cue: "{top}俯身嚴絲合縫覆壓在仰躺的{bot}身上，胸膛相貼十指緊扣，正面穩穩深埋研磨" },
  { id: "pos_002", name: "雙腿纏腰傳教士體位", cat: "gentle", pregSafe: true, cue: "{bot}主動抬起修長雙腿緊緊盤住{top}勁腰，將每一記深頂都鎖進最裡頭" },
  { id: "pos_003", name: "抬臀傳教士體位", cat: "deep", pregSafe: false, cue: "{top}在{bot}腰下墊高軟枕令臀線高抬，順著上翹的角度長驅直入刮過最深紅心" },
  { id: "pos_004", name: "跪立傳教士體位", cat: "deep", pregSafe: false, cue: "{top}雙膝跪立於{bot}腿間，居高臨下托起其臀瓣大開大合地重重撞擊" },
  { id: "pos_005", name: "墊臀式", cat: "gentle", pregSafe: true, cue: "厚實錦枕墊穩在{bot}腰臀之下，令幽口完全綻露迎接{top}既深且準的每一次沒入" },
  { id: "pos_006", name: "雙腿上舉式", cat: "deep", pregSafe: false, cue: "{top}將{bot}修長白皙的雙腿高高舉向胸口摺疊，幾乎垂直的角度直搗小腹最深處" },
  { id: "pos_007", name: "雙腿架肩式", cat: "deep", pregSafe: false, cue: "{bot}兩條修長玉腿穩穩架在{top}寬闊雙肩之上，每一次沉腰都帶來令人失神的貫穿感" },
  { id: "pos_008", name: "大字式", cat: "gentle", pregSafe: true, cue: "{bot}四肢舒展成大字仰臥錦被，毫無防備地承受{top}居高臨下的深情佔有" },
  { id: "pos_009", name: "大開式", cat: "deep", pregSafe: false, cue: "{bot}雙膝極致分開展露最羞恥的秘處，令{top}一覽無遺地看著交合處水光四溢" },
  { id: "pos_010", name: "十字交叉式", cat: "gentle", pregSafe: true, cue: "兩人身軀呈優雅十字交叉側疊，{top}斜向切入不斷摩擦內壁最脆弱的一側軟肉" },
  { id: "pos_011", name: "勺舀式", cat: "gentle", pregSafe: true, cue: "{top}如捧珍寶般托起{bot}臀腿微微兜高，以溫柔兜轉的力道反覆勾磨體內紅心" },
  { id: "pos_012", name: "湯匙式", cat: "gentle", pregSafe: true, cue: "兩人如湯匙般嚴密側臥相貼，{top}自背後環抱護住{bot}胸腹，緩慢深磨耳鬢廝磨" },
  { id: "pos_013", name: "反向湯匙式", cat: "gentle", pregSafe: true, cue: "{bot}側臥背身微微旋腰迎合，讓{top}在極度放鬆的貼合裡將每寸熱度磨進骨髓" },
  { id: "pos_014", name: "側位性交", cat: "gentle", pregSafe: true, cue: "兩人面對面側臥相擁，視線與唇舌時刻不離，雙腿交纏間緩緩深入交融" },
  { id: "pos_015", name: "側臥後入式", cat: "gentle", pregSafe: true, cue: "{bot}側躺微曲一膝，{top}緊貼其汗濕背脊自後方穩穩沒入，掌心同步愛撫前胸" },
  { id: "pos_016", name: "側臥嵌合式", cat: "gentle", pregSafe: true, cue: "兩人修長四肢如榫卯般緊密嵌合側臥，每一次微幅抽送都緊貼得密不透風" },
  { id: "pos_017", name: "後入式", cat: "deep", pregSafe: false, cue: "{bot}雙手撐枕塌腰跪伏，{top}雙掌死死掐緊那截勁瘦細腰，自後方大開大合狠撞" },
  { id: "pos_018", name: "俯臥後入式", cat: "deep", pregSafe: false, cue: "{bot}整個人趴伏在鬆軟錦褥上，{top}自上方覆壓貼緊，緊窄夾角令每寸進出都更顯窒息緊緻" },
  { id: "pos_019", name: "抬腿後入式", cat: "deep", pregSafe: false, cue: "{top}自後方托高{bot}一條修長玉腿，單側徹底打開的角度令深頂直逼極限" },
  { id: "pos_020", name: "蛙蹲後入式", cat: "deep", pregSafe: false, cue: "{bot}如伏蛙般雙膝微張低伏榻上，臀線高翹迎向{top}沉穩狠辣的連環貫穿" },
  { id: "pos_021", name: "鬥牛犬式", cat: "rough", pregSafe: false, cue: "{bot}伏低上身雙肘撐榻，{top}扣緊其腰窩如猛獸般發狠衝撞，拍擊聲震響羅帳" },
  { id: "pos_022", name: "公羊衝刺式", cat: "rough", pregSafe: false, cue: "{top}雙腿蹬穩借力，扶著{bot}高抬的臀胯如公羊衝陣般疾速深頂" },
  { id: "pos_023", name: "騎乘位", cat: "versatile", pregSafe: true, cue: "{bot}主動跨坐於仰躺的{top}勁腰之上，雙手撐著對方結實胸膛自主起落吞吐" },
  { id: "pos_024", name: "反向騎乘位", cat: "versatile", pregSafe: false, cue: "{bot}背對{top}跨坐吞入深處，展露光潔汗濕的蝶骨脊線隨起伏上下搖曳" },
  { id: "pos_025", name: "前傾騎乘位", cat: "gentle", pregSafe: true, cue: "{bot}跨坐俯身緊貼{top}胸口交換深吻，腰臀小幅扭動研磨將深處填得滿滿當當" },
  { id: "pos_026", name: "後仰騎乘位", cat: "deep", pregSafe: false, cue: "{bot}跨坐時雙手向後撐住{top}膝側仰起白皙脖頸，令頂端斜斜頂向最要命的前壁敏感點" },
  { id: "pos_027", name: "側坐騎乘位", cat: "gentle", pregSafe: true, cue: "{bot}側身斜跨在{top}腰間緩緩轉腰吞吐，奇異的偏角摩擦惹得兩人齊齊倒抽冷氣" },
  { id: "pos_028", name: "蹲姿騎乘位", cat: "deep", pregSafe: false, cue: "{bot}腳掌踩穩榻面採蹲姿跨在{top}上方自主深坐，整根吞盡至根部不留半分" },
  { id: "pos_029", name: "反向蹲姿騎乘位", cat: "deep", pregSafe: false, cue: "{bot}背對{top}蹲跨起落，每一次下坐都清晰展現紅潤幽口緊緊咬吞熱刃的艷色" },
  { id: "pos_030", name: "俯臥騎乘位", cat: "gentle", pregSafe: true, cue: "{bot}伏貼於仰臥的{top}身上雙腿交纏，以細密綿長的腰胯揉磨換取極致貼合" },
  { id: "pos_031", name: "騎師式", cat: "deep", pregSafe: false, cue: "{bot}如策駿馬般跨坐挺腰疾速起伏，{top}反手托緊臀肉由下往上猛力迎頂" },
  { id: "pos_032", name: "野馬式", cat: "rough", pregSafe: false, cue: "{bot}跨坐於上失控般縱情搖晃，{top}緊扣細腰發狠頂撞，兩人如駿馬奔騰般汗如雨下" },
  { id: "pos_033", name: "駿馬式", cat: "deep", pregSafe: false, cue: "{top}穩坐撐托，令{bot}雙腿盤緊腰身縱情起伏，每下顛簸皆直撞深心" },
  { id: "pos_034", name: "蓮花式", cat: "gentle", pregSafe: true, cue: "{top}盤膝而坐，{bot}面對面跨坐懷中雙臂環頸相擁，呼吸相融如並蒂紅蓮緊鎖" },
  { id: "pos_035", name: "仰臥蓮花式", cat: "gentle", pregSafe: true, cue: "{bot}仰臥屈腿呈蓮瓣舒展之態，{top}伏身相貼深吻慢磨，溫柔與深邃兼得" },
  { id: "pos_036", name: "面對面坐式", cat: "furniture", pregSafe: true, cue: "{top}穩坐雕花紅木椅上，{bot}跨坐其大腿面對面相擁，借重力緩緩吞盡深處" },
  { id: "pos_037", name: "坐姿後入式", cat: "furniture", pregSafe: true, cue: "{bot}背對坐於{top}結實大腿上被從下頂入，雙手緊抓對方臂膀承受連番托頂" },
  { id: "pos_038", name: "太師椅坐擁式", cat: "furniture", pregSafe: true, cue: "{top}慵懶倚在寬大黃花梨太師椅中，令{bot}跨坐其上承受自下而上的精準深頂" },
  { id: "pos_039", name: "羅漢榻支撐式", cat: "furniture", pregSafe: true, cue: "{bot}倚靠在鋪錦羅漢榻扶手邊微微抬腰，{top}單膝跪入深處沉穩進出" },
  { id: "pos_040", name: "躺椅式", cat: "furniture", pregSafe: true, cue: "兩人依偎在寬大春宮軟榻斜坡上，{top}托高{bot}膝彎從容深入研磨" },
  { id: "pos_041", name: "床邊式", cat: "furniture", pregSafe: false, cue: "{bot}仰躺床沿將臀線懸出少許，站立的{top}雙手扣腰發力，大開大合深頂不停" },
  { id: "pos_042", name: "床邊抽送式", cat: "furniture", pregSafe: false, cue: "{top}立於雕花拔步床沿前，架起{bot}雙腿以站姿優勢展開疾風驟雨般的連番深抽" },
  { id: "pos_043", name: "蝴蝶式", cat: "furniture", pregSafe: false, cue: "{bot}背靠床沿抬起雙腿搭上{top}肩頭如蝶翼舒展，每一次進入都深得令人眼尾飆淚" },
  { id: "pos_044", name: "桌邊式", cat: "furniture", pregSafe: false, cue: "{bot}被抱上微涼紅木長案，雙腿分開勾住站立的{top}腰身，震得案頭茶具輕響" },
  { id: "pos_045", name: "俯身家具式", cat: "furniture", pregSafe: false, cue: "{bot}雙手撐住紫檀長案或窗台俯身翹臀，{top}緊貼身後大步沉腰狠狠釘入" },
  { id: "pos_046", name: "站立後入式（靠牆）", cat: "standing", pregSafe: false, cue: "{bot}汗濕的胸膛被壓在微涼牆壁或屏風上，{top}自後方扣緊腰肢強硬貫穿" },
  { id: "pos_047", name: "站立後入式（彎腰）", cat: "standing", pregSafe: false, cue: "{bot}站立彎腰扶住榻沿，{top}自後分開修長雙腿重重頂進最幽深處" },
  { id: "pos_048", name: "站立前彎式", cat: "standing", pregSafe: false, cue: "{bot}立定前彎露出緊實圓潤的臀線，{top}穩穩扶腰一舉破關長驅直入" },
  { id: "pos_049", name: "面對面站立式", cat: "standing", pregSafe: false, cue: "兩人相擁站立，{top}托起{bot}一條長腿架於腰側，正面深吻著連連頂撞" },
  { id: "pos_050", name: "倚靠站立式", cat: "standing", pregSafe: false, cue: "{bot}後背抵住朱漆廊柱借力站穩，{top}正面壓近托臀深埋，汗水順著柱身滑落" },
  { id: "pos_051", name: "抵牆釘入式", cat: "standing", pregSafe: false, cue: "{top}將{bot}雙腿離地高舉抵在牆壁之上，憑著驚人臂力懸空如釘木般重重深貫" },
  { id: "pos_052", name: "火車便當", cat: "standing", pregSafe: false, cue: "{top}雙臂牢牢兜住{bot}臀腿將人整個凌空抱起面對面深頂，失重感令內壁咬得更死" },
  { id: "pos_053", name: "反向火車便當", cat: "standing", pregSafe: false, cue: "{top}自背後凌空托抱起背對自己的{bot}，每一下顛簸下墜都讓熱刃吃進最盡頭" },
  { id: "pos_054", name: "芭蕾舞者式", cat: "standing", pregSafe: false, cue: "{bot}單足踮立，另一條修長玉腿被{top}高高托起如舞者舒展，搖晃間深頂不止" },
  { id: "pos_055", name: "樹式", cat: "standing", pregSafe: false, cue: "{bot}如藤蔓攀樹般緊緊掛在站立的{top}懷中，雙臂環頸承受穩健有力的托頂" },
  { id: "pos_056", name: "亞馬遜式", cat: "versatile", pregSafe: false, cue: "{top}仰臥屈膝打開雙腿，{bot}反客為主俯身壓上主導上下套弄吞吐，掌控感十足" },
  { id: "pos_057", name: "反向亞馬遜式", cat: "versatile", pregSafe: false, cue: "{bot}背對反壓於屈腿仰臥的{top}身前，自主把控深淺與節奏直榨至對方失神" },
  { id: "pos_058", name: "木樁式", cat: "deep", pregSafe: false, cue: "{bot}肩背撐榻將腰臀高高倒立舉起，{top}居高臨下如打樁般垂直沉重貫穿" },
  { id: "pos_059", name: "反向打樁式", cat: "rough", pregSafe: false, cue: "{top}將倒立高抬臀部的{bot}雙踝扣緊，以極致垂直重力展開狂風驟雨般的深搗" },
  { id: "pos_060", name: "釘釘子式", cat: "rough", pregSafe: false, cue: "{bot}側身屈膝高抬上腿，{top}站跪居高如鐵錘釘釘般又準又重地直鑿深處" },
  { id: "pos_061", name: "鑽頭式", cat: "deep", pregSafe: false, cue: "{top}每回深入皆刻意旋轉腰胯研磨，如鑽頭般將體內每一寸敏感褶皺盡數刮遍" },
  { id: "pos_062", name: "螺旋式", cat: "deep", pregSafe: false, cue: "兩人腰臀以細膩螺旋軌跡錯動，頂端一圈圈掃過內壁紅心激出止不住的哭喘" },
  { id: "pos_063", name: "攪奶油式", cat: "deep", pregSafe: false, cue: "{top}整根深埋不拔，僅在最裡頭高速畫圓攪動研磨，把濕熱內壁碾成一片泥濘春水" },
  { id: "pos_064", name: "種付式", cat: "rough", pregSafe: false, cue: "{top}將{bot}雙腿極致壓折至肩側，整個人重重覆壓死鎖腰臀，深抵最盡頭誓要灌滿播種" },
  { id: "pos_065", name: "壓迫式", cat: "rough", pregSafe: false, cue: "{top}以全身重量將{bot}牢牢壓實於錦褥之間，窒息般的緊貼感令每一記頂弄直擊靈魂" },
  { id: "pos_066", name: "半壓式", cat: "gentle", pregSafe: true, cue: "{top}單肘撐床半覆於{bot}身側，既予安心壓迫又留出接吻與愛撫胸口的空間" },
  { id: "pos_067", name: "全尼爾森式", cat: "rough", pregSafe: false, cue: "{top}雙臂穿過{bot}膝彎緊扣其後頸將人徹底折鎖懷中，毫無閃躲餘地地連續深頂" },
  { id: "pos_068", name: "鐵砧式", cat: "deep", pregSafe: false, cue: "{bot}雙腳併攏架在{top}胸肩上被徹底折緊，如鐵砧般承受雷霆萬鈞的垂直深鑿" },
  { id: "pos_069", name: "維也納牡蠣式", cat: "deep", pregSafe: false, cue: "{bot}柔韌地將雙腳高越耳側打開，{top}俯身深埋將整具身軀折疊成最誘人的姿態" },
  { id: "pos_070", name: "椒鹽捲餅式", cat: "deep", pregSafe: false, cue: "{bot}側躺將上腿高繞過{top}腰際，兩人以精巧交錯的角度直抵最敏感側壁" },
  { id: "pos_071", name: "扭轉式", cat: "deep", pregSafe: false, cue: "{bot}下半身側翻、上身仍正面仰望{top}，扭轉的腰線讓內壁收得格外緊窄" },
  { id: "pos_072", name: "拱橋式", cat: "deep", pregSafe: false, cue: "{bot}雙肩與雙足撐榻將修長腰腹高高拱起如玉橋，迎向{top}由下托舉的深沉頂弄" },
  { id: "pos_073", name: "彩虹拱橋式", cat: "deep", pregSafe: false, cue: "{top}托著{bot}拱成優美長虹的纖腰緩緩進出，每一記深頂都激得橋身劇烈戰慄" },
  { id: "pos_074", name: "天堂之門式", cat: "deep", pregSafe: false, cue: "{bot}高抬雙膝外展如開門戶，{top}低頭親吻其腳踝並順勢直抵靈魂深處" },
  { id: "pos_075", name: "哈欠式", cat: "deep", pregSafe: false, cue: "{bot}雙腿大幅伸展斜架於{top}肩臂，極度敞開的姿態令每一下抽送清脆響亮" },
  { id: "pos_076", name: "青蛙式", cat: "deep", pregSafe: false, cue: "{bot}仰臥屈膝雙足相抵如青蛙外展，令幽口完全敞開迎納{top}毫不費力的深埋" },
  { id: "pos_077", name: "跳蛙式", cat: "deep", pregSafe: false, cue: "{bot}屈膝微蹲前傾，{top}從後方雙手兜腰托頂，彈跳般的節奏帶來連綿衝擊" },
  { id: "pos_078", name: "烏龜式", cat: "gentle", pregSafe: false, cue: "{bot}俯身縮膝似伏龜般將腰線塌成弧度，{top}覆上背脊貼緊每一寸肌膚深磨" },
  { id: "pos_079", name: "象式體位", cat: "gentle", pregSafe: false, cue: "{bot}俯臥伸直雙腿並微墊軟枕，{top}自上方覆壓密合，沉穩深厚的進出格外醉人" },
  { id: "pos_080", name: "虎步", cat: "rough", pregSafe: false, cue: "{top}如猛虎踏步般單膝前屈跨進，穩健而極具壓迫感地連續破入{bot}濕熱深處" },
  { id: "pos_081", name: "猿搏", cat: "deep", pregSafe: false, cue: "{top}雙手牢牢扣住{bot}雙肩與腿彎高舉交錯，剛健奔放地連環頂弄不歇" },
  { id: "pos_082", name: "魚接鱗", cat: "gentle", pregSafe: true, cue: "古春宮雅式「魚接鱗」：兩人如游魚貼鱗般側臥交疊，輕緩深入卻緊密無縫" },
  { id: "pos_083", name: "鳳翔", cat: "deep", pregSafe: false, cue: "古春宮雅式「鳳翔」：{bot}修長雙腿如鳳翼展開高舉，{top}展臂攬腰縱情深翔" },
  { id: "pos_084", name: "龜騰", cat: "gentle", pregSafe: true, cue: "古春宮雅式「龜騰」：{top}以穩沉厚重的節奏緩進急磨，直將溫熱送入腹心" },
  { id: "pos_085", name: "龍翻", cat: "deep", pregSafe: false, cue: "古春宮雅式「龍翻」：{top}托起{bot}雙腿盤繞過肩如遊龍翻雲，極深極重" },
  { id: "pos_086", name: "蟬附", cat: "gentle", pregSafe: true, cue: "古春宮雅式「蟬附」：{top}如秋蟬緊附柳枝般從後嚴密貼住{bot}背脊，細細深頂" },
  { id: "pos_087", name: "鶴交頸", cat: "gentle", pregSafe: true, cue: "古春宮雅式「鶴交頸」：兩人坐擁交頸纏吻，額首相抵間腰胯緊密共振" },
  { id: "pos_088", name: "推車式", cat: "rough", pregSafe: false, cue: "{bot}雙手撐於錦褥支撐上身，{top}站立托起其雙腿如推車般凌空自後狠頂" },
  { id: "pos_089", name: "跪姿推車式", cat: "deep", pregSafe: false, cue: "{top}跪撐托高{bot}雙腿自後進出，節奏更穩且每一記都精準撞上敏感紅心" },
  { id: "pos_090", name: "跪姿後抱式", cat: "gentle", pregSafe: true, cue: "兩人相擁同跪錦褥，{top}自背後緊緊環抱{bot}胸膛，一邊輕咬耳廓一邊穩穩深頂" },
  { id: "pos_091", name: "跪姿擁抱式", cat: "gentle", pregSafe: true, cue: "兩人面對面跪坐緊緊相擁，胸口緊貼著以極近距離交換熱吻與深埋" },
  { id: "pos_092", name: "蜘蛛式", cat: "versatile", pregSafe: false, cue: "兩人對坐各自雙手撐後、雙腿交錯環抱如蟹蛛相嵌，彼此迎合抽插視野一覽無遺" },
  { id: "pos_093", name: "蟹抱式", cat: "gentle", pregSafe: true, cue: "兩人坐臥相抱四肢層層鎖緊，微幅而綿密的研磨讓每一秒都充滿親密窒息感" },
  { id: "pos_094", name: "雪天使式", cat: "deep", pregSafe: false, cue: "{bot}仰臥將雙腿高繞過背向的{top}雙肩，新奇反向角度令深處快意驟增" },
  { id: "pos_095", name: "犁式", cat: "deep", pregSafe: false, cue: "{bot}肩背貼榻雙腿架在跪立的{top}肩臂上，宛如深耕般一寸寸鑿開濕軟秘徑" },
  { id: "pos_096", name: "搖搖木馬式", cat: "gentle", pregSafe: true, cue: "兩人面對面坐擁如木馬般前後輕晃搖曳，深處始終緊密相連不斷打轉研磨" },
  { id: "pos_097", name: "腹對腹式", cat: "gentle", pregSafe: true, cue: "兩人平坦緊實的小腹嚴絲合縫相貼摩擦，{top}每一下推進皆伴隨熾熱肌膚貼壓" },
  { id: "pos_098", name: "性交對齊技巧", cat: "gentle", pregSafe: true, cue: "{top}刻意上移身位緊貼壓磨，以骨盆細密節奏持續摩擦前端與深處敏感點" },
  { id: "pos_099", name: "原地抽送式", cat: "deep", pregSafe: false, cue: "兩人保持緊貼不動，唯獨腰胯如疾風般原地小幅高頻抽送，逼出連綿泣吟" },
  { id: "pos_100", name: "蹲姿抽送式", cat: "deep", pregSafe: false, cue: "{top}雙足蹲穩發力，自下而上將高挑的力道盡數送進{bot}發軟的濕熱深處" },
  { id: "pos_101", name: "梯子式", cat: "deep", pregSafe: false, cue: "{bot}雙腿逐級高架於{top}臂彎與肩頭，由淺入深層層遞進地徹底佔滿" },
  { id: "pos_102", name: "階梯式", cat: "furniture", pregSafe: false, cue: "借著拔步床腳踏與榻沿的高低落差，{top}居高順勢將{bot}壓於階沿深頂" },
  { id: "pos_103", name: "誘惑者式", cat: "gentle", pregSafe: true, cue: "{bot}單腿高勾住{top}腰際並仰頸索吻，{top}半跪貼合極盡溫柔挑逗" },
  { id: "pos_104", name: "疊膝縱頂式", cat: "deep", pregSafe: false, cue: "{bot}仰臥屈膝緊夾並微偏臀角，{top}跪扣雙膝發力縱頂，收窄的通道爽得兩人直顫" },
  { id: "pos_105", name: "劈竹式", cat: "deep", pregSafe: false, cue: "{top}將{bot}一條修長玉腿高高豎直壓向胸口、另一腿貼平榻面，如劈竹般直透深心" },
  { id: "pos_106", name: "鉸鏈式", cat: "deep", pregSafe: false, cue: "{bot}仰臥高舉雙腿併攏，{top}俯伏其上雙腿分開如鉸鏈開合般深沉抽送" },
  { id: "pos_107", name: "醉舟式", cat: "gentle", pregSafe: true, cue: "{bot}雙腿交疊輕晃如隨波醉舟，{top}順著搖曳弧度時緩時急地深埋研磨" },
  { id: "pos_108", name: "鴕鳥尾式", cat: "deep", pregSafe: false, cue: "{bot}俯身抬臀並高翹一足，{top}自後穩穩接住並順勢深插到底" },
  { id: "pos_109", name: "螳螂式", cat: "deep", pregSafe: false, cue: "{bot}仰臥將膝蓋緊收至胸前，{top}雙掌扶膝居高臨下以精巧力道反覆搗弄" },
  { id: "pos_110", name: "環腿式", cat: "gentle", pregSafe: true, cue: "{bot}修長雙腿緊密纏繞鎖死在{top}腰胯之間，令兩人每一下呼吸皆毫無縫隙" },
  { id: "pos_111", name: "錨式", cat: "deep", pregSafe: false, cue: "{top}以雙腿穩穩鎖住{bot}下肢如定船之錨，令懷中人無處躲閃地承接深撞" },
  { id: "pos_112", name: "瀑布式", cat: "deep", pregSafe: false, cue: "{bot}肩頸微垂榻沿、腰臀高留榻上如飛瀑傾瀉，充血微暈的快感令高潮加倍猛烈" },
  { id: "pos_113", name: "鞦韆式", cat: "standing", pregSafe: false, cue: "{bot}雙腿高掛於{top}彎曲的臂肘間隨節奏前後輕盪，在懸空搖曳裡被一頂到底" },
  { id: "pos_114", name: "響尾蛇式", cat: "deep", pregSafe: false, cue: "{top}將{bot}緊密併攏的雙腿高架肩頭，細密快速的抖動衝刺激得後穴死命絞吸" },
  { id: "pos_115", name: "纏繞式", cat: "gentle", pregSafe: true, cue: "兩人四肢如青藤交纏臥於錦被，貼耳輕吻間以極致緩慢的節奏彼此吞嚥" },
  { id: "pos_116", name: "魔法山式", cat: "gentle", pregSafe: true, cue: "將厚軟錦枕疊成小丘墊於{bot}腹胯之下，{top}從後方溫柔覆壓深磨，既省力又直擊紅心" },
  { id: "pos_117", name: "丁字式", cat: "gentle", pregSafe: true, cue: "兩人身體呈丁字直角平躺相接，{top}輕抬{bot}修長大腿搭在自己腰腹間優雅深頂" },
  { id: "pos_118", name: "交錯剪刀式", cat: "gentle", pregSafe: true, cue: "兩人雙腿如玉剪般交錯相嵌斜臥，彼此正面相望感受濕熱交融的細膩摩擦" },
  { id: "pos_119", name: "六八式", cat: "oral", pregSafe: true, cue: "{bot}仰躺將雙腿跨過{top}肩頭，專心享受{top}滾燙靈舌對後穴與前陰的極致侍奉後再深埋" },
  { id: "pos_120", name: "跪姿幹嘴", cat: "oral", pregSafe: true, cue: "{bot}跪伏榻前仰起微紅眼尾，張開濕軟紅唇吞吐承接{top}滾燙硬挺的口腔抽插，再轉身納入後穴" },
  { id: "pos_121", name: "站立六九式", cat: "oral", pregSafe: false, cue: "{top}憑驚人臂力將{bot}倒抱懸空成站立六九互吮，失重暈眩中雙雙吞吐至情潮沸騰再落榻貫穿" },
  { id: "pos_122", name: "側臥六九式", cat: "oral", pregSafe: true, cue: "兩人舒適側臥成六九對位，不疾不徐地以唇舌彼此吮含愛撫至水光淋漓後翻身合為一體" },
  { id: "pos_123", name: "包皮套合", cat: "gentle", pregSafe: true, cue: "兩人面對面緊貼將兩根滾燙昂揚的前端相抵套合研磨，滑膩清液交融激起強烈酥麻後再入深處" },
  { id: "pos_124", name: "臀交熱狗式", cat: "gentle", pregSafe: true, cue: "{top}先將滾燙硬挺夾入{bot}抹滿香油的緊實滑膩臀縫間反覆抽磨，直磨得穴口發燙難耐才破關直入" },
  { id: "pos_125", name: "雙膝併攏後壓式", cat: "deep", pregSafe: false, cue: "{bot}俯臥將修長雙膝緊緊併攏，{top}覆壓其上以極窄夾角緩緩鑿入，每一寸都緊窒得令人窒息" }
];

// Full 37 Multi-Partner (NP) Formations Catalog (explicitly male anatomy & adaptable to protagonist as Bottom, Top, or Versatile)
const NP_POSITIONS_POOL = [
  // Group A: Double / Triple Anal Penetration (13 items — high stretch/tear risk, max 1 per session)
  { id: "np_dp_01", name: "雙龍同入", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "兩名攻方同時將滾燙硬挺並排擠入受方同一處後穴，極致撐開的窒息緊窄與雙重脈動令雙方瞬間失神" },
  { id: "np_dp_02", name: "三龍極限同入", cat: "double_pen", minTops: 3, highRisk: true, extraFatigue: 3, cue: "三名攻方極限壓近，三根灼熱男根同時塞擠進受方同一處極致綻開的後穴，驚人的膨脹與撕裂邊緣感逼出震天哭吟" },
  { id: "np_dp_03", name: "雙重肛門插入", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "受方跨騎於仰臥攻方身上並微微前傾，另一名攻方跪於後方順勢並排擠入同一後穴，上下交替深搗" },
  { id: "np_dp_04", name: "三男雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "三人呈緊密堆疊陣型，受方後仰靠在仰臥攻方胸膛，第三人自上方與前方切入，雙龍齊進同一處後穴" },
  { id: "np_dp_05", name: "反向雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "受方正面展開斜靠於下方仰臥攻方身上遭由下頂入後穴，第二名攻方跪於身前順勢擠進同一幽口" },
  { id: "np_dp_06", name: "坐姿雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "一名攻方穩坐承托，受方背對其緩坐大腿遭由下貫入後穴，另一名攻方跪立身前並排插入同一後穴" },
  { id: "np_dp_07", name: "摺疊雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "受方後仰躺靠於仰臥攻方身上、雙膝屈起極致張開，前方攻方跪入與下方攻方雙龍同入同一後穴" },
  { id: "np_dp_08", name: "交叉雙重插入", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "兩名攻方呈精妙交叉夾角，一人仰臥在下貫入後穴，另一人偏斜跪入同一幽口，交叉錯磨刮遍內壁" },
  { id: "np_dp_09", name: "俯臥雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "受方面朝下趴伏於一名仰臥攻方身上，第三人壓於上方自後方切入，兩根灼熱男根皆自後方同入後穴" },
  { id: "np_dp_10", name: "湯匙式雙插", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 2, cue: "受方側臥夾在後方湯匙緊貼之攻方與前方正面之攻方之間，採騎乘疊合令雙龍並排擠入同一後穴" },
  { id: "np_dp_11", name: "站立三明治式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 3, cue: "前方攻方面對面凌空抱舉支撐受方雙腳離地，後方攻方貼緊切入，兩人前後夾緊懸空雙龍同入後穴" },
  { id: "np_dp_12", name: "懸空雙插式", cat: "double_pen", minTops: 2, highRisk: true, extraFatigue: 3, cue: "受方全身離地被兩名站立攻方合力托抱於中間，一人托腿一人撐背，兩根熱刃懸空並排同入後穴" },
  { id: "np_dp_13", name: "全封式", cat: "double_pen", minTops: 3, highRisk: true, extraFatigue: 3, cue: "三名攻方同時出擊，兩人雙龍同入後穴、第三人同時深插口腔，前後上下全數封死令受方徹底失聲戰慄" },
  // Group B: Spitroast (Oral + Anal Simultaneous Penetration, 10 items)
  { id: "np_sp_01", name: "串燒式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方居中四肢著地跪伏，後方遭一名攻方後入深頂後穴，同時張開紅唇含吞前方攻方灼熱男根" },
  { id: "np_sp_02", name: "雙柱拱橋式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方居中跪伏前後同時承受口交與後入，兩名站立或跪立攻方抬臂於受方背上十指相扣成高拱之姿" },
  { id: "np_sp_03", name: "坐姿前後夾攻式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方背對坐於後方攻方大腿遭由下頂入後穴，同時俯身前傾為站在前方的第二名攻方口交含吞" },
  { id: "np_sp_04", name: "站立前後夾攻式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 2, cue: "受方站立自腰部向前俯身，後方遭攻方站立後入深頂，同時前方含納另一名站立攻方的灼熱抽插" },
  { id: "np_sp_05", name: "躺臥前後夾擊式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方居中慵懶側臥，後方遭跪姿攻方穩穩深埋後穴，同時側首為跪在頭側的第二名攻方口交吮吸" },
  { id: "np_sp_06", name: "跪姿前後夾攻式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 1, cue: "三人皆採跪姿，受方於兩名攻方之間挺直雪白上身，後方承接深頂、前方同時張口含納另一根熱刃" },
  { id: "np_sp_07", name: "打樁式雙重插入", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 3, cue: "受方以肩背著地倒立高抬臀線，一名攻方蹲踞上方垂直貫穿後穴，另一名攻方自側面深插口腔" },
  { id: "np_sp_08", name: "拱橋式雙重插入", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 3, cue: "受方於仰臥攻方上方撐起高拱玉橋承接由下深頂後穴，第三人跪於頭端將熱刃送入受方口中" },
  { id: "np_sp_09", name: "推車式雙重插入", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 3, cue: "受方雙手撐榻、雙腿由後方站立攻方高舉後入肛交，第三人自前方身下仰身貫穿口腔" },
  { id: "np_sp_10", name: "後入式疊六九式", cat: "spitroast", minTops: 2, highRisk: false, extraFatigue: 2, cue: "一人仰臥在下，受方以六九對位蹲伏其上方互相口交，第三名攻方跪於後方貫穿受方高抬之後穴" },
  // Group C: Chain, Rotation & Surround Formations (8 items)
  { id: "np_ch_01", name: "開火車", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 2, cue: "眾人首尾相接排成一列，居中互攻之人前方深埋進前伴後穴、後方同時被身後攻方狠狠貫穿內射" },
  { id: "np_ch_02", name: "疊羅漢", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 2, cue: "三人上下交疊緊貼，居於中間或下方之人承受上方攻方層層疊加體重的深重頂弄與內射" },
  { id: "np_ch_03", name: "交替伴侶式", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方置身於兩名攻方之間，兩人快速無縫交替抽出與頂入，讓濕熱後穴一刻不得空虛並輪番內射" },
  { id: "np_ch_04", name: "群交排隊式", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 2, cue: "受方四肢著地塌腰跪伏，數名攻方依序於身後輪替接力後入衝刺，將滾燙濃精一股接一股灌滿腹腔" },
  { id: "np_ch_05", name: "集體顏射圍圈式", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方跪於圍繞成圈的攻方中央輪番口含侍奉並承受集體白濁顏射，隨後被壓倒輪替後入內射" },
  { id: "np_ch_06", name: "反向群交", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方仰臥居中，一人坐跨臉側強迫口交或毒龍、另一攻方抬腿深埋後穴內射，其餘在旁揉捏胸腰" },
  { id: "np_ch_07", name: "騎乘坐臉式", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方仰臥承接一名攻方跨坐臉部口交挑逗，另一人跨騎髖部磨蹭撩撥，旋即抬腿後入深頂內射" },
  { id: "np_ch_08", name: "坐腿跪姿式", cat: "chain_group", minTops: 2, highRisk: false, extraFatigue: 1, cue: "受方跨坐於坐姿攻方大腿上下吞吐起伏，另一攻方跪於身側唇手並用揉吮乳首、前陰或輪替插入" },
  // Group D: Dual-Bottom Side-by-Side Formations (6 items — great for Protagonist as Top loving 2+ bottoms, OR Protagonist + fellow bottom!)
  { id: "np_db_01", name: "並排後入式", cat: "dual_bottom", minTops: 1, highRisk: false, extraFatigue: 1, cue: "兩名受方並排四肢著地趴跪於錦榻，攻方跪於後方在兩具紅潤濕熱的後穴之間交替深抽並輪流內射" },
  { id: "np_db_02", name: "站立一字排列式", cat: "dual_bottom", minTops: 1, highRisk: false, extraFatigue: 1, cue: "兩名受方並排站立倚榻向前彎腰，攻方立於身後一左一右輪流進出兩具溫軟身軀直搗深處" },
  { id: "np_db_03", name: "雙人坐腿騎乘式", cat: "dual_bottom", minTops: 2, highRisk: false, extraFatigue: 1, cue: "兩名坐姿攻方並肩倚於寬大羅漢榻上，兩名受方各自跨坐其大腿並排上下騎乘吞吐，互望浪態羞恥銷魂" },
  { id: "np_db_04", name: "雙人並排式", cat: "dual_bottom", minTops: 2, highRisk: false, extraFatigue: 1, cue: "兩對伴侶緊挨於同一張寬闊拔步大床並排採用相同雙人體位，肩臂相觸、喘息交織成一幅香艷春宮" },
  { id: "np_db_05", name: "四六九式", cat: "dual_bottom", minTops: 2, highRisk: false, extraFatigue: 2, cue: "兩名受方上下疊合採六九互吮，一名攻方跪於上方受方高翹臀後深插，另一攻方於下方受方雙膝間切入" },
  { id: "np_db_06", name: "雙組前後夾擊式", cat: "dual_bottom", minTops: 2, highRisk: false, extraFatigue: 2, cue: "兩名受方並排四肢著地於同一榻面，各自承受前方口交與後方後入的鏡像雙組夾擊，泣吟此起彼落" }
];

// Non-consensual violation scenario overlays strictly confined to abduction/prison/hostile ambush
// Strictly enforces 1v1 exclusion of bystander gang-rape & ragdoll ruin; reserves extreme gang themes for multi-aggressor abductions only
const CAPTIVE_VIOLATION_THEMES = {
  single: [
    { id: "cap_dry_force", name: "強迫乾插 · 掙扎受創", extraInjury: 2, desc: "不予潤滑強硬破入、壓制掙扎與耳光威嚇" },
    { id: "cap_drugged_cage", name: "軟筋合歡散 · 監禁調教", extraInjury: 1, desc: "灌服軟筋催情藥湯，在神志迷離與羞憤交織下被迫失控高潮" },
    { id: "cap_suspension_whip", name: "鐵鏈懸吊 · 鞭打窒息", extraInjury: 3, desc: "精鋼鎖鏈高懸雙腕、皮革抽打與掐頸窒息式粗暴深撞" },
    { id: "cap_wooden_horse", name: "三角木馬 · 人體傢俱折辱", extraInjury: 2, desc: "被迫跨坐暗閣刑具木馬並充作人體酒几折辱後強硬貫穿" },
    { id: "cap_forced_breed", name: "強制播種 · 深頂灌腹", extraInjury: 1, desc: "惡徒折高雙腿以種付壓迫姿態死命深頂子宮口，揚言必令其懷上仇種" }
  ],
  multi: [
    { id: "cap_m_gang_dry", name: "群惡輪姦 · 不潤滑突襲受創", extraInjury: 3, desc: "多名惡徒合力按壓毆打掙扎，不經潤滑輪番強硬破入撕裂" },
    { id: "cap_m_relay", name: "暗室車輪戰 · 徹夜接力內射", extraInjury: 3, desc: "數名匪徒排隊輪替接力貫穿數個時辰，精液反覆灌滿外溢" },
    { id: "cap_m_double_seal", name: "雙龍同入與全封夾擊", extraInjury: 4, desc: "兩名以上惡徒強行雙龍並入後穴兼封口腔，帶來極高撕裂創傷與窒息絕望" },
    { id: "cap_m_drug_ragdoll", name: "灌藥徹夜 · 抹布輪辱與精液覆身", extraInjury: 3, desc: "強灌烈性合歡春藥淪為群惡發洩工具，輪番徹底玩壞、渾身塗滿濃精" },
    { id: "cap_m_breed_gang", name: "輪番深灌 · 強迫受孕折辱", extraInjury: 2, desc: "群惡輪流壓折雙腿以種付式深頂內射，競相要把仇種灌進腹中" },
    { id: "cap_m_bystander", name: "暗寨圍觀 · 嘍囉輪番凌辱", extraInjury: 3, desc: "被拖至暗寨堂口當眾受辱，領頭與手下匪眾圍成一圈顏射並接力後入" }
  ]
};
