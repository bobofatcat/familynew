// Dynamic Traditional Chinese narrative corpus engine.
// Generates layered prose blending environment, inner monologue, personality-specific dialogue,
// emotional progression, intimate encounters (with 15% internal-ejaculation conception lore),
// ancestor dreams, letters, and family chronicles.

const NarrativeEngine = (() => {
  // Helper to pick deterministic or random element
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Track last-used index per narrative bucket so consecutive encounters avoid repeating identical prose
  const _recentVariantHistory = new Map();
  function pickFreshVariant(bucketKey, arr) {
    if (!Array.isArray(arr) || !arr.length) return "";
    if (arr.length === 1) return arr[0];
    const prev = _recentVariantHistory.get(bucketKey);
    let idx = Math.floor(Math.random() * arr.length);
    if (idx === prev) {
      idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
    }
    _recentVariantHistory.set(bucketKey, idx);
    return arr[idx];
  }

  // Check whether the current Clan Head is bound by a lifelong Pure-Love vow (modeId or inherited isPureLove)
  function isPureHead(st) {
    return !!(st && (st.modeId === "pure_love" || (st.player && st.player.isPureLove)));
  }

  // Seasonal environmental mood templates
  const SEASON_ENV = {
    "春": [
      "暮春的微雨細細敲打著窗欞，庭中海棠被夜風吹落幾瓣，濕潤的泥土混著淡雅青梅香漫入廊下。",
      "春夜溫柔，簷角燈籠在風裡輕輕晃動，院裡新栽的垂柳拖著細碎月影，靜謐得連更漏聲都格外清晰。",
      "東風拂過雕花軒窗，爐裡燃著新製的梨花香，暖意與微涼夜氣交織在紗帳四周。"
    ],
    "夏": [
      "仲夏之夜蟬鳴漸歇，荷塘吹來的晚風帶著水汽與清荷冷香，驅散白日的暑熱。",
      "窗外流螢點點掠過竹影，室內冰鑑散出淡淡寒氣，燭火將屏風上的山水映得如夢似幻。",
      "夏夜暴雨初停，瓦簷滴滴答答淌著雨水，空氣裡浮動著濕熱的草木與沉香氣息。"
    ],
    "秋": [
      "深秋夜涼如水，庭中丹桂開得正盛，幽甜花香隨西風鑽入暖閣，階前落葉沙沙作響。",
      "一輪冷月懸在飛簷之上，秋蟲在牆角斷續吟唱，屋內紅泥小爐煨著溫酒，映亮半室暖光。",
      "秋風捲起窗紗，案頭孤燈搖曳不定，遠處隱約傳來打更人的梆子聲，更襯得屋內溫存難得。"
    ],
    "冬": [
      "大雪紛飛的冬夜寂靜無聲，窗外梅枝壓著厚雪，屋裡銀霜炭燒得正旺，暖意融融烘透錦帳。",
      "朔風拍打著厚重木窗，屋內卻點滿紅燭、燻著溫熱沉水香，與門外酷寒彷彿隔成兩重天地。",
      "冬夜漫長，湯池氤氳著白茫茫的水霧，窗縫透入幾絲清冷月光，落在微潮的青磚之上。"
    ]
  };

  // Personality voice lines for everyday visits, emotional bonding, and intimate encounters
  const PERSONALITY_DIALOGUES = {
    "溫潤腹黑": {
      visit: [
        "「外頭風波未平，你倒是還顧著替祖宅添磚加瓦。過來坐吧，這盞新茶溫得正好。」",
        "「世家傾軋從來只看輸贏，不過有我在旁替你擋著暗箭，你只管放心往前走。」"
      ],
      tender: [
        "「旁人見我總說城府太深，唯獨在你面前，我連半分遮掩都省了。」",
        "「把手給我，指尖這樣涼，難道方才又獨自在祠堂裡站了許久？」"
      ],
      topSpeak: [
        "「別咬唇忍著……叫出來給我聽，這屋裡只有你我二人。」",
        "「平日裡端著家主的架子撐得太累了，今晚便安心交給我，好不好？」"
      ],
      bottomSpeak: [
        "「慢些……你明知我平日最講規矩，偏偏就愛這樣欺負人……」",
        "「唔……別只盯著我看，手拿開些……不，再抱緊一點。」"
      ]
    },
    "沉穩儒雅": {
      visit: [
        "「古人云，百足之蟲死而不僵，更何況你心志沉穩。這幾冊古籍留給你，閒暇時可細讀。」",
        "「今日見你氣色比前月好了許多，宗族之事切忌操之過急，身子才是根本。」"
      ],
      tender: [
        "「與你並肩聽雨品茗，竟比執掌半朝典章還要令我心安。」",
        "「你不必獨自背負亡族之痛，既已結緣，往後風雨便由你我共擔。」"
      ],
      topSpeak: [
        "「放鬆些，別怕疼。我會順著你的呼吸慢慢來，絕不傷你半分。」",
        "「喚我的名字……今夜往後，你便再也不是孤身一人了。」"
      ],
      bottomSpeak: [
        "「嗯……你這般急切，倒叫我有些招架不住了……輕一點。」",
        "「別停……靠過來些，讓我聽見你的心跳。」"
      ]
    },
    "清冷克制": {
      visit: [
        "「你來了。案上備了安神茶，若是有難處，直言便是。」",
        "「朝局詭譎，黑風寨餘孽仍在暗處窺伺，你近日出行務必多帶護衛。」"
      ],
      tender: [
        "「我向來拙於言辭，可若有人敢動你分毫，我必令其付出血的代價。」",
        "「別看別處……方才心口發悶，只因許久未見你安然坐在面前。」"
      ],
      topSpeak: [
        "「腰別躲……明明是你自己靠過來的，如今又想往哪裡退？」",
        "「呼吸亂了。抓緊我的肩膀，別壓著聲音。」"
      ],
      bottomSpeak: [
        "「唔……太深了……你、你且停一停，讓我緩口氣……」",
        "「別總親那裡……衣襟都濕透了，真是胡鬧……」"
      ]
    },
    "霸道梟雄": {
      visit: [
        "「瞧你這副逞強模樣，缺銀子還是缺人手？開口便是我一句話的事。」",
        "「這郡城潭水深得很，想報滅門血仇，單靠讀書考功名可太慢了，不如跟緊我。」"
      ],
      tender: [
        "「天下人皆畏我三分，偏你敢直視我的眼睛討價還價。真叫人想把你鎖在身邊。」",
        "「記住了，你的命、你的族，今後都歸我護著，誰也搶不走。」"
      ],
      topSpeak: [
        "「逃什麼？落進我手裡，今晚便別想輕易下榻——叫大聲點！」",
        "「眼神發軟成這樣，嘴上卻還硬氣……看你能撐到什麼時候。」"
      ],
      bottomSpeak: [
        "「哼……本事倒是見長，敢這樣壓著我。用力些，別跟蚊子叮似的！」",
        "「嘶……輕點咬……你這傢伙，當真仗著我縱容你便無法無天了。」"
      ]
    },
    "外冷內熱": {
      visit: [
        "「脈象仍有些氣虛，夜裡別再熬著看帳本了。這幾包安神調理的藥記得按時煎服。」",
        "「我順路經過，見你院裡的燈還亮著，便進來瞧一眼。」"
      ],
      tender: [
        "「旁人的生死我見慣了，唯獨見你受委屈或染病，連握針的手都會發緊。」",
        "「以後不論是傷痛還是懷胎艱辛，都有我在側，你不必一人硬撐。」"
      ],
      topSpeak: [
        "「別繃著身子，我掌心已經捂熱了。疼的話就抓緊我，不許悶著不說。」",
        "「你臉都紅透了……這般敏感，叫我如何能輕易放過你？」"
      ],
      bottomSpeak: [
        "「唔嗯……你手往哪裡摸呢……燈還亮著，先熄了燭火……」",
        "「別再逗我了……快、快些進來吧……」"
      ]
    },
    "溫柔忠犬": {
      visit: [
        "「少主！聽說你近日忙著修繕宗祠，我特意帶了些新採的梅子酒和點心過來。」",
        "「只要少主一句吩咐，不管是巡查農莊還是上山剿匪，我隨時隨地都在。」"
      ],
      tender: [
        "「自從結識少主以來，看你孤身撐起家業一日日好起來，我心裡比誰都歡喜。」",
        "「你別總說連累我……只要能一直留在你身邊，刀山火海我都甘之如飴。」"
      ],
      topSpeak: [
        "「少主……你身上好軟、好香，我是不是太重了？會不會弄疼你？」",
        "「別怕，我會很小心……可我實在太喜歡你了，忍不住想離你更近一點。」"
      ],
      bottomSpeak: [
        "「啊……少主、慢一點……那裡太癢了，渾身都使不上勁了……」",
        "「只要是你想要的，我全都給你……求你再多抱抱我……」"
      ]
    },
    "驕矜風流": {
      visit: [
        "「稀客呀，我還當你整日埋首故紙堆裡，早把我都忘到九霄雲外去了呢。」",
        "「這幅新繪的秋山圖本打算賣給丹陽豪族，既是你來了，便索性送你掛在正房吧。」"
      ],
      tender: [
        "「少拿那套客套話敷衍我！我只要你親口說一句，心裡究竟有沒有我？」",
        "「哼，嘴笨得很，還好長得合我眼緣……過來，讓我靠一會兒。」"
      ],
      topSpeak: [
        "「方才還那麼正經，這會兒眼尾卻紅得像染了胭脂……真好看，再哭幾聲給我聽。」",
        "「別遮臉呀，你這副沉溺模樣，我可要一筆一劃記進心裡。」"
      ],
      bottomSpeak: [
        "「討厭……你怎麼老往那處頂撞……嗯啊……腿都軟了，壞死了你！」",
        "「別鬆手……哼，既然招惹了我，今夜便得好好哄我到天亮才行……」"
      ]
    },
    "偏執深情": {
      visit: [
        "「這幾日你去了城南茶肆？那邊魚龍混雜，下回再出門，必須先遞信讓我陪你。」",
        "「我看過這世間太多背叛與離散，好不容易才再尋見你，絕不許你再從眼皮底下消失。」"
      ],
      tender: [
        "「別人對你好，是圖你們世家將來的聲望；我對你好，是因為沒有你，我連活著都覺得空洞。」",
        "「答應我，不管將來飛黃騰達還是身陷險境，第一個喊的名字永遠是我。」"
      ],
      topSpeak: [
        "「看著我，眼裡只許映出我一個人……身體記住我的溫度了嗎？」",
        "「別想推開。我要把屬於我的印記深深留進你骨血裡，叫你永遠忘不掉。」"
      ],
      bottomSpeak: [
        "「再深一點……讓我確信你真的就在這裡，沒有離開過……」",
        "「嗯……用力抱緊我，就算弄疼我也沒關係，只要你是我的……」"
      ]
    },
    "風流算計": {
      visit: [
        "「算起來，今日這一局我可是把所有籌碼都押在你身上了。家主可別讓我輸太慘啊。」",
        "「商場如戰場，情場亦然。不過對你嘛，我倒很樂意做一回虧本買賣。」"
      ],
      tender: [
        "「笑什麼？我這輩子算得準銀錢利弊，唯獨算不準自己何時對你動了真心。」",
        "「既已入局，便別想全身而退——把你的餘生，也一併押給我吧。」"
      ],
      topSpeak: [
        "「抖成這樣，還說自己定力十足？這場博弈，今晚看來是我贏了。」",
        "「乖，張開點，讓我看看一向冷靜自持的家主大人能失控成什麼模樣。」"
      ],
      bottomSpeak: [
        "「哈啊……算你狠……專挑最磨人的地方折騰，這次我認輸還不行嗎……」",
        "「唔……別笑，再敢戲弄我，明兒便斷了你的商號銀根……啊、慢些！」"
      ]
    },
    "清雅病弱": {
      visit: [
        "「咳……外頭風露重，快進屋暖暖手。你能抽空來看我，我心裡便踏實多了。」",
        "「我這身子骨不爭氣，幫不上朝堂征伐的大忙，唯有替你抄幾卷經書祈福。」"
      ],
      tender: [
        "「從前覺得孤身老死在這深院裡也不足惜，直到遇見你，才貪戀起人間煙火。」",
        "「若能替你誕下麒麟子嗣、延續世家血脈，便是折損幾年壽元我也心甘情願。」"
      ],
      topSpeak: [
        "「別顧慮我身子弱……此時此刻，我只想好好疼惜你，讓你忘了所有苦楚。」",
        "「你的體溫真暖……靠在我懷裡，別亂動。」"
      ],
      bottomSpeak: [
        "「唔……太、太滿了……身子發熱得厲害，求你輕些疼我……」",
        "「嗯啊……別走，抱緊我……今夜只聽你的……」"
      ]
    },
    "桀驁剛烈": {
      visit: [
        "「這點匪患算什麼？等你湊足人馬，我提槍替你踏平黑風寨！」",
        "「少擺那些酸儒客套，陪我喝三大碗烈酒，有什麼心事痛快說出來！」"
      ],
      tender: [
        "「老子這輩子沒服過幾個人，你明明瘦削文弱，骨子裡那股韌勁卻比沙場老兵還狠。」",
        "「誰敢欺負你，先問過我手裡的長槍答不答應！」"
      ],
      topSpeak: [
        "「腰抬起來點，抓穩床柱——今晚定叫你明早連下地的力氣都沒有！」",
        "「聲音這麼好聽，捂著嘴做什麼？放開了喊給我聽！」"
      ],
      bottomSpeak: [
        "「嘶……你這家夥力氣倒不小！來呀，別婆婆媽媽的，痛快點！」",
        "「唔……別捏那裡……可惡，怎麼偏偏在你身下就硬氣不起來了……」"
      ]
    },
    "朗潤赤誠": {
      visit: [
        "「聽說城東書肆進了孤本，我一早便排隊買下來送給你！快瞧瞧合不合心意？」",
        "「無論如今門庭多艱難，我都信總有一天，你的名字會寫進史冊最耀眼的那一頁。」"
      ],
      tender: [
        "「和你在一起的時候，連寒冬的風都覺得暖和。我會一直站在你身後。」",
        "「別總把眼淚憋回心底，難過的時候靠著我肩膀歇會兒吧。」"
      ],
      topSpeak: [
        "「你眼裡亮晶晶的，真好看……我動作會盡量溫柔，要是不舒服就拍我。」",
        "「好暖……我從沒想過，和心愛之人水乳交融竟是這般令人心悸。」"
      ],
      bottomSpeak: [
        "「啊……好燙……我快忍不住了，再抱緊我一點好不好……」",
        "「嗯……叫我的名字吧，聽你喊我，心裡就滿滿當當的……」"
      ]
    },
    "務實忠誠": {
      visit: [
        "「這月的炭火與米糧帳目我替你核過了，省出三十兩銀子，正好拿去修補祖宅屋瓦。」",
        "「別老亂花銀錢請外人吃酒，先把咱們自己的鋪子盤穩了最要緊。」"
      ],
      tender: [
        "「我這人不懂風花雪月，可只要是你交託的家業與心願，我豁出命也會替你守住。」",
        "「算盤能算盡天下利弊，唯獨你這筆帳，我甘願一輩子算不清。」"
      ],
      topSpeak: [
        "「燈燭都點上了，別再想那些煩心帳目……今晚只許想我。」",
        "「抓著我的手臂。別憋氣，順著我來。」"
      ],
      bottomSpeak: [
        "「唔……你、你別鬧了……明日一早還要巡查商鋪呢……啊、慢些……」",
        "「真是敗給你了……輕點揉腰，都酸透了……」"
      ]
    },
    "冷峻權貴": {
      visit: [
        "「我難得撥冗微服前來，你這盞粗茶倒比貴府貢茶更合心意。」",
        "「朝堂之上人人都想踩落水之犬，偏我倒要看看，你究竟能爬到多高的位置。」"
      ],
      tender: [
        "「高處不勝寒，唯有在你這方小院裡，我才不必時時防備枕邊人藏刀。」",
        "「過來，坐到我膝上。這滿城權柄我可以分你一半，只要你心裡裝著我。」"
      ],
      topSpeak: [
        "「身子抖得這麼厲害，還在強裝鎮定？記住今晚是誰讓你如此失態。」",
        "「仰起頭承受著。你是屬於我的，每一寸肌膚皆然。」"
      ],
      bottomSpeak: [
        "「放肆……竟敢這樣按著我……唔……手別移開，繼續……」",
        "「嗯……你若敢把今夜之事說出去半句……嘶、慢些頂撞……」"
      ]
    },
    "端方克制": {
      visit: [
        "「貴族舊案的卷宗我已暗中調閱三卷，線索尚缺關鍵物證，還須你我謹慎行事。」",
        "「君子立身以正，縱使家道中落，切莫因一時忿恨行險誤入歧途。」"
      ],
      tender: [
        "「平生嚴守禮法規矩，唯獨遇見你之後，方知情難自禁四字的分量。」",
        "「若這世道容不下清正之人，我便與你攜手，親手重訂這朝堂規矩。」"
      ],
      topSpeak: [
        "「失禮了……可你靠得這般近，我實在無法再維持平日的克制。」",
        "「告訴我這樣可好？若覺得太重，我便放緩些力道。」"
      ],
      bottomSpeak: [
        "「唔……有違禮數……快把帷帳放下……啊、那裡不行……」",
        "「別咬鎖骨……明日上朝衣領遮不住的……嗯啊……」"
      ]
    }
  };

  function getVoice(personality) {
    return PERSONALITY_DIALOGUES[personality] || PERSONALITY_DIALOGUES["沉穩儒雅"];
  }

  // Opening prologue tailored to Five Dynasties & Sixteen Kingdoms chaos, penniless 0-silver start, and lone survivor backstory
  function buildPrologue(state) {
    const p = state.player;
    const pref = PREFECTURES.find(x => x.id === state.homePrefId) || PREFECTURES[1];
    const era = DYNASTY_ERAS[state.dynastyIndex || 0] || DYNASTY_ERAS[0];
    const skillsText = (p.skills || []).join("、") || "尚待磨礪";
    const giftsText = (p.gifts || []).join("、") || "平實穩重";
    const flawsText = (p.flaws || []).join("、") || "無顯著缺陷";
    return {
      title: `${era.name} · ${state.clanName}身無分文孤子歸來`,
      cg: CG_BANNERS.mansion,
      paragraphs: [
        `天崩五季，十六藩鎮割據稱雄。自大淵王朝土崩瓦解以來，中原如五代更迭般烽火連年，北疆胡漢鐵騎南下、江南衣冠南渡，兵強馬壯者便自立為王，天下十室九空。半年前叛鎮大軍南侵，曾煊赫一方的「${state.clanName}」被迫棄城舉族走難，誰料車隊行至山谷荒道時，竟遭數百名號稱「黑風寨」的悍匪精準截殺。火光衝天，兩位先父與族中長輩拼死斷後，滿門老小盡數葬身血泊，行囊細軟亦遭洗劫一空，唯有年僅 ${p.age} 歲、生就雙色異瞳絕世容顏的${p.name}九死一生逃出重圍。`,
        `輾轉流亡數月後，囊空如洗、身無分文的${p.name}孤身踏回隨機落腳的「${pref.name}（${pref.subtitle}）」殘破祖宅舊址。昔日朱門塢堡如今只剩斷壁殘垣，正房漏雨、宗祠牌位蒙塵，翻遍全身竟連一文碎銀也無，僅餘牆角殘存的粗糧 ${state.resources.grain} 擔與一罐舊傷藥。放眼此郡舉目無親，此刻你尚不識天下任何人，唯有守著一身冰清元陽處子之身，憑著與生俱來的才能「${skillsText}」、天賦「${giftsText}」，背負自身缺陷「${flawsText}」，先往市井打工掙下第一文血汗銀，白手於亂世中求生！`,
        `這方天地皆為男子之世，門閥聯姻、紅塵情緣、孕育嗣續皆由男兒承擔。${p.name}身為「${p.role}」，在殘破宗祠前扶正先祖牌位，點燃半截殘香立下重誓：一要往書肆、碼頭、茶肆、藥堂或松竹館打工營生，掙下銀糧修築塢堡圍牆、收容流民、重振${state.clanName}香火；二要在五季群雄並起之亂世中結交各路才俊、科舉入幕或從軍建功，延續異瞳血脈；三要追查黑風寨與幕後藩鎮權貴，讓滅門血債十倍奉還！`
      ]
    };
  }

  // Resolve lewdness score (0-100) and tier index (0-4) for either protagonist or NPC
  function getCharLewdScore(obj) {
    if (!obj) return 0;
    if (obj.gauges && typeof obj.gauges.lewdness === "number") return obj.gauges.lewdness;
    if (typeof obj.lewdness === "number") return obj.lewdness;
    return Math.min(80, (obj.intimacyCount || 0) * 6);
  }

  function getLewdTierIdx(score) {
    if (score >= 80) return 4;
    if (score >= 60) return 3;
    if (score >= 40) return 2;
    if (score >= 20) return 1;
    return 0;
  }

  // Generate concise Haitang romantic reaction prose driven by lewdness progression (works symmetrically for Top & Bottom)
  function buildLewdReactionProse(topObj, botObj, topName, botName, isForced = false) {
    const botScore = getCharLewdScore(botObj);
    const topScore = getCharLewdScore(topObj);
    const bTier = getLewdTierIdx(botScore);
    const tTier = getLewdTierIdx(topScore);
    if (isForced) {
      if (bTier >= 3) {
        return `更令${botName}眼眶發紅的，是這具慣嘗春潮的玉骨早記深情慾（淫蕩 ${Math.round(botScore)}）——心底明明恨入骨髓，可花穴被反覆重碾竟背叛理智般湧出蜜液緊咬不放，連斥罵都碎成甜軟泣音，身心割裂更添淒艷羞惱。`;
      }
      if (bTier >= 1) {
        return `縱曾初嘗情事（淫蕩 ${Math.round(botScore)}），此刻毫無溫存的偏執掠奪仍叫${botName}又恨又顫，敏感處在連綿深頂裡被迫泛起一絲不受控的酸麻水意，令他咬破薄唇倍覺羞憤。`;
      }
      return `素來冰清玉潔的${botName}（淫蕩 ${Math.round(botScore)}）何曾受過這般強奪折辱，瘦白身軀本能繃緊抗拒，每一下生硬摩擦皆如冷鋒劃過，唯憑一口清傲死死撐住最後尊嚴。`;
    }
    const botReactions = [
      `${botName}平素清雅矜持（淫蕩 ${Math.round(botScore)}），此刻耳尖透粉、指尖微顫，連壓在喉底的氣音都帶著幾分生澀純粹的動人春色。`,
      `初解魚水之妙的${botName}（淫蕩 ${Math.round(botScore)}）嘴上尚留三分端方，軟腰卻先一步迎合貼近，幽深濕軟處泛起細膩春澤。`,
      `深諳枕席纏綿的${botName}（淫蕩 ${Math.round(botScore)}）眸底水霧瀲灩，主動仰起雪頸勾住愛侶肩頭迎吻，柔嫩內壁隨呼吸細密絞吸。`,
      `春心敏銳的${botName}（淫蕩 ${Math.round(botScore)}）才遭指尖輕撩便眼尾泛紅、蜜水橫流，修長雙腿自發大張迎納深頂，低泣著喚人進得再深些。`,
      `沉淪極樂的${botName}（淫蕩 ${Math.round(botScore)}）舉手投足皆是勾魂媚骨，主動搖曳細腰將滾燙硬挺吞至最深，甜軟浪吟與顫抖潮熱連綿不斷。`
    ];
    const topFlavor = tTier >= 3
      ? `老練癡纏的${topName}（淫蕩 ${Math.round(topScore)}）極懂懷中人每寸軟肋，緩磨驟頂間惹得情潮迭起。`
      : (tTier >= 1
        ? `愈發從容的${topName}（淫蕩 ${Math.round(topScore)}）緩急有度，溫熱掌心與腰胯默契將愛侶送上銷魂雲端。`
        : `赤誠灼熱的${topName}（淫蕩 ${Math.round(topScore)}）雖偶有急切，卻時刻珍重望著懷中人眉眼，傾盡滿腔深情。`);
    return `${botReactions[bTier]}${topFlavor}`;
  }

  // Generate concise Haitang pregnancy & lactation sensory prose for consensual or captive encounters
  function buildPhysiologyProse(topName, botName, receiverObj, isForced = false, topObj = null) {
    const parts = [];
    if (receiverObj) {
      const pregDays = receiverObj.pregnancy ? (receiverObj.pregnancy.days || 1) : 0;
      const pregMonth = pregDays > 0 ? Math.min(10, Math.floor(pregDays / 28) + 1) : 0;
      const isMidLatePreg = pregMonth >= 5;
      const isLactating = pregMonth >= 9 || (receiverObj.lactationMonths || 0) > 0;
      if (isMidLatePreg) {
        if (isForced) {
          parts.push(`此刻${botName}已懷孕第 ${pregMonth} 月，微隆孕腹在幽燭下脆弱刺目。${topName}指腹偏執摩挲著緊繃孕肚逼迫抬腿承歡，嚇得${botName}死死護住腹中骨血，在驚懼與護胎本能裡泣不成聲。`);
        } else {
          parts.push(`此刻${botName}腹中血脈已滿第 ${pregMonth} 月，小腹泛著溫軟弧度。${topName}大掌始終輕托護著隆起孕腹，低頭細吻溫熱肚皮，以緩慢深沉的節奏淺抽輕碾，惹得懷中人酥麻軟吟、滿心依戀。`);
        }
      }
      if (isLactating) {
        if (isForced) {
          parts.push(`偏逢${pregMonth >= 9 ? "孕晚期脹乳" : `產後泌乳期（餘 ${receiverObj.lactationMonths} 月）`}，${botName}雪白胸前殷紅乳尖早已脹滿乳珠。${topName}強行揉捏含吮，逼得清甜乳白漿液順著鎖骨滑落，高潮痙攣間更隨熱精一同灑落胸膛，羞恥戰慄直透骨髓。`);
        } else {
          parts.push(`適逢${pregMonth >= 9 ? "孕晚期微脹滲乳" : `產後泌乳期（餘 ${receiverObj.lactationMonths} 月）`}，${botName}雪胸泛紅、殷紅乳首溢著晶瑩甜珠。${topName}溫柔揉按胸肉並俯首含吮甘潤白漿，清甜乳香融進沉水暖煙，絕頂那一瞬更隨下身震顫灑出細白乳霧，旖旎銷魂至極。`);
        }
      }
    }
    if (!isForced && topObj && topObj !== receiverObj) {
      const tPregDays = topObj.pregnancy ? (topObj.pregnancy.days || 1) : 0;
      const tPregMonth = tPregDays > 0 ? Math.min(10, Math.floor(tPregDays / 28) + 1) : 0;
      if (tPregMonth >= 9 || (topObj.lactationMonths || 0) > 0) {
        parts.push(`主導進出的${topName}亦正值泌乳期，胸前紅櫻隨俯衝滲出甜珠，身下${botName}仰頸含吮飲乳，甘香與熱吻交織得愈發沉醉。`);
      }
    }
    return parts.join("");
  }

  // Generate concise Haitang romantic play-theme prose for 1v1 & brothel sessions
  function buildPlayThemeProse(playThemeId, brothelModeId, topName, botName, topObj, botObj, extraPartnerName = null) {
    if (brothelModeId && brothelModeId !== "brothel_classic") {
      const bMap = {
        brothel_nyotaimori: `【玉體花宴】冰絲錦榻上撒落鮮紅海棠與青梅蜜果，${topName}捨去玉箸，直接以溫熱唇舌沿著${botName}鎖骨與平坦小腹細細銜食花露，舔得懷中人渾身發軟後才分開沾滿酒香的修長雙腿一舉深埋。`,
        brothel_gloryhole: `【花屏暗洞】九曲牡丹紫檀屏心留有一方軟絨暗洞，兩人隔屏看不真切彼此眉眼，唯有濕熱吐息與低吟格外清晰；待屏後含吮至水光瀲灩，${botName}旋即背貼花屏承接隔洞而來的盲探深頂，禁忌戰慄直衝心尖。`,
        brothel_chair: `【合歡春宮椅】紫檀鏤空春宮椅嵌著柔軟絲帶，${botName}跨坐懸空借著絲繩回彈緩緩起落，每一下下墜都讓灼熱硬挺精準鑿向敏感紅心，惹得他在樓外琵琶幽韻裡雙足懸空、失神攀緊對方肩頸。`,
        brothel_horse: `【木馬紅綾】鮫綃紅綾輕繫皓腕，${botName}跨上抹滿沉香油的圓潤雕花木脊緩緩磨蹭，直磨得腿心泛起水光、眼尾含淚低聲央求，${topName}方才含笑將人擁起壓在木沿狠狠破關深頂。`,
        brothel_double_dildo: `【雙頭暖玉】溫潤「雙頭羊脂暖玉勢」蘸滿香油，兩端分別送入${botName}與名花魁「${extraPartnerName || "紅倌佳人"}」濕軟花穴，兩人緊貼搖腰互頂泣喘；待水澤氾濫，${topName}便親自上陣輪流深頂內射。`,
        brothel_wine_party: `【醉玉酒會】臨水高閣燭影搖紅，${botName}與同席佳人「${extraPartnerName || "紅倌佳人"}」衣帶微鬆、共飲醇釀，酒液順著雪白鎖骨滑落再被唇舌搶飲；羅帳垂落後，${topName}在兩道絕色身影間交替深愛，醉夜銷魂。`
      };
      if (bMap[brothelModeId]) return bMap[brothelModeId];
    }
    const tMap = {
      theme_oral: `【唇舌侍奉】合體之前，${botName}含著瀲灩眼波跪伏榻畔，纖指輕托炙熱根部、嫣紅唇瓣緩緩含吞吸吮，靈舌沿青筋細舔至唇角牽出晶瑩水絲，惹得${topName}喉結劇動、將人一把攬進紅帳深埋。`,
      theme_69: `【六九互吮】兩人頭腳相對交疊於雲錦之上，濕熱唇舌同時含吞彼此炙熱敏感處，水聲與輕喘在帳底交錯迴盪，直把彼此撩至眼尾泛紅、渾身發燙才翻身相合。`,
      theme_rimming: `【秘處吻舐】${topName}輕分雪白臀瓣，溫熱唇舌竟徑直覆上羞怯嫣紅的幽口細細舔舐探鑽，逼得${botName}十指揪緊錦被、淚光閃動地軟吟：「唔……別舔那裡……太羞了……啊嗯……」直至秘口濕軟發燙才挺入。`,
      theme_frottage: `【雙玉相磨】兩具赤裸玉體嚴絲合縫貼在一處，以沾滿香油的掌心合握兩根滲著清液的炙熱玉勢反覆研磨套弄，黏膩水聲與熾熱火花直燒得眼底起霧，方順勢深埋結合。`,
      theme_massage: `【沉香推拿】溫熱沉水玉露油滑過肩胛蝶骨、纖細腰窩與大腿內側，${topName}看似溫柔推拿卻指指暗藏挑逗，直揉得${botName}玉骨發軟、主動微抬臀線無聲邀歡。`,
      theme_nipple: `【乳首開發】${topName}流連於雪白胸膛，指腹捻弄挺立紅櫻、滾燙唇舌交替吮吻留下濕紅梅印，每當下方深頂便同步輕扯乳尖，雙點共振激得${botName}眼角飆淚、纖腰亂顫。`,
      theme_edging: `【寸止控韻】每回將懷中人送至絕頂懸崖，${topName}便存心停住輕敲穴口，三度寸止折磨直逼得${botName}眼尾淚盈、主動攀住肩頸哭求：「求你……快進來讓我去了吧……」這才迎來鋪天蓋地的深頂。`,
      theme_milking: `【極致榨精】今夜改由${botName}跨坐主導，柔韌細腰反覆深坐研磨、體內緊軟花穴一圈圈極富章法地絞吸吞吐，直把${topName}逼得額際沁汗、粗喘難抑，恨不得將滿腔滾燙全數交付。`,
      theme_dirtytalk: `【枕畔情語】帳底相貼間，${topName}抵著滾燙耳廓壓低啞嗓，一字一句細數裡頭有多濕軟緊緻、叫聲有多勾人魂魄，字字化作情火燒得${botName}渾身透粉，含淚回以同樣軟糯赤裸的囈語。`,
      theme_wild: `【竹林假山】月影斑駁的後園假山深處，偶爾掠過遠處巡夜微響，${botName}被抵在微涼青苔石壁上緊捂雙唇生怕洩出嬌吟，隨時可能被撞破的禁忌戰慄令深處絞得格外滾燙緊緻。`,
      theme_carriage: `【雕花馬車】雲錦車簾嚴實垂落，四輪碾過青石官道微微顛簸，${botName}跨坐腿間衣衫半敞，每逢車廂輕晃便將體內熱刃吃得更深一寸，唯有緊咬肩頭將甜軟泣吟鎖在暗香盈袖的車廂裡。`,
      theme_icefire: `【冰玉溫酒】寒玉碎冰與溫熱桂花釀交替渡過鎖骨、紅櫻與大腿內側，一冷一熱在最脆弱的幽口處驟然炸開，激得${botName}弓起雪腰驚喘，在冰火暈眩裡徹底失守。`,
      theme_crossdress: `【霓裳雲袖】輕盈緋紅流雲霓裳與白玉步搖襯著清瘦男兒肩背，眼尾一點胭脂竟艷得顛倒眾生；${topName}捨不得卸去華服，只撩起層層緋紗便長驅直入，任珠釵隨猛烈撞擊叮噹亂顫。`,
      theme_lingerie: `【薄紗羅衫】半透冰絲緋紗僅以纖細紅帶鬆鬆繫在腰間，雪膚紅櫻若隱若現；${topName}隔著滑膩薄紗愛撫至羅衫被汗水浸貼皮肉，撥開下襬直入深處，絲綢摩擦更添銷魂。`,
      theme_beads_toy: `【暖玉拉珠】溫水浸熱的「金絲暖玉拉珠」塗滿香油，五顆玉珠逐一沒入深處再驟然連續抽出，清脆「啵、啵」水聲激得幽口紅潤汁溢，隨即被灼熱硬挺填滿所有空虛。`,
      theme_bondage: `【紅綾縛腕】柔滑鮫綃紅綾將雪白雙腕輕牽於雕花床柱，毫無防備的絕色身軀與對愛侶的全然信賴交織，只待掌心覆上腰側便已渾身打顫，甘願承接這場溫柔而熾烈的佔有。`,
      theme_bdsm: `【主奴調教】紫檀小戒尺沿白皙臀瓣落下幾記精準輕拍，微痛頃刻化作直竄尾椎的滾燙酥麻並烙出嫣紅印記，旋即被滾燙唇舌溫柔吻撫，痛癢交錯間直把懷中人哄得雙目迷離。`,
      theme_petplay: `【絲帶金鈴】頸間繫著綴有迷你金鈴的緋紅絲帶，${botName}含春跪伏錦榻輕喚愛侶，每一下深埋撞擊都激得頸畔金鈴叮噹清鳴，將反差極強的羞恥與依戀推向雲端。`,
      theme_mirror_shame: `【菱鏡觀歡】鎏金菱花鏡將帳內相貼吞吐的靡麗春色纖毫畢現地映入眼底，${topName}托起下巴逼他望著鏡中自己腿張眼紅的媚態，羞恥與深頂齊發，終逼出前端失控噴灑的清亮潮吹水光。`,
      theme_wrestle: `【榻上角力】兩人笑鬧著在寬榻上角力糾纏，衣帶散盡、薄汗交融，終由${topName}俐落反壓手腕鎖進錦枕，帶著滾燙野性破開雙腿深埋，將較勁化作徹底的沉溺佔有。`,
      theme_choke_rough: `【掐頸深頂】出於十足信任，${topName}單掌扣住白皙纖頸拿捏分寸微微收力，微醺眩暈將感官成倍放大，伴著驟雨般的深沉撞擊逼得${botName}雙目失神、喉間逸出破碎迷離的喘鳴。`,
      theme_squirting: `【深處貫頂】${topName}精準鎖定腹內微凸紅心展開連環重搗，一波絕頂尚在痙攣噴灑清亮愛液，更深更重的貫穿已接踵而至，逼得${botName}在連綿不斷的極樂潮汐裡徹底失神。`,
      theme_swap_role: `【同場互換】同具互攻之姿的兩人豈甘單向索求——上半場被頂至軟腰泣喘的${botName}忽然眼波一轉、翻身將粗喘未平的${topName}反壓錦枕，挺身沒入對方溫熱緊窄的深處研磨，同宵雙享佔有與填滿之極樂。`
    };
    return tMap[playThemeId] || "";
  }

  // Build concise Haitang posture prose for 125 positions
  function buildDuoPositionProse(posObj, topName, botName) {
    if (!posObj || !posObj.cue) return "";
    const rendered = posObj.cue.replace(/\{top\}/g, topName).replace(/\{bot\}/g, botName);
    return `【交歡一式 · ${posObj.name}】情潮翻湧間，兩人流暢易姿——${rendered}。精妙角度讓灼熱男根沿全新弧線反覆擦過最脆弱敏感點，濕滑水聲與酸麻脹意交疊，呼吸與心跳天衣無縫。`;
  }

  // Build concise Haitang 37-formation NP choreography & theme prose across all 4 NP formations
  function buildNpThemeAndPositionProse(npPosObj, npThemeId, p, partners, formation, topNpcs, bottomNpcs, sharedConsorts, otherTops) {
    const bits = [];
    const pJoin = partners.map(x => x.name).join("、");
    if (npPosObj && npPosObj.cue) {
      const roleMapDesc = formation === "all_top"
        ? `家主「${p.name}」居中主攻，連御「${pJoin}」`
        : (formation === "all_bottom"
          ? `「${pJoin}」齊聚圍寵家主「${p.name}」`
          : (formation === "share_consort" && sharedConsorts.length
            ? `家主「${p.name}」與「${otherTops.map(x => x.name).join("、")}」共寵「${sharedConsorts.map(x => x.name).join("、")}」`
            : `家主「${p.name}」互攻居中，與「${pJoin}」前後無縫相融`));
      const riskNote = npPosObj.highRisk
        ? `此式乃極致刺激的雙龍齊入深陣，入口被撐展至極限，眾人皆借著滿盈香油與溫吻細細安撫方才徹底融化適應。`
        : `每一寸角度皆嚴絲合縫，令前後左右盡被滾燙體溫與綿密撞擊填滿。`;
      bits.push(`【群歡陣型 · ${npPosObj.name}】${roleMapDesc}，於紅帳寬榻展開「${npPosObj.name}」——${npPosObj.cue}。${riskNote}`);
    }
    const npThemeMap = {
      np_creampie_chain: `【接力內射】攻方依序無縫接替進出，前一人剛傾瀉滿腔滾燙白濁退出，下一位便踏著濕滑濃精挺入深頂，每一下抽送皆擠出黏稠水聲與白沫。`,
      np_breed_focus: `【接力播種】眾人折高受方修長玉腿以深壓之姿輪番頂住深處灌注濃精，每回釋放皆久久不退，低笑誓要今宵種下雙色異瞳麟兒。`,
      np_wine_party: `【醉夜群歡】溫熱桂花釀潑灑在起伏胸腹與腿心，唇舌相爭舔去肌膚上的醇香殘酒，醉意與慾火令滿帳春色愈發荒唐旖旎。`,
      np_spouse_swap: `【共寵換侶】兩對身影並排律動於錦榻之間，轉眸便見彼此眼尾含春的媚態，中途更默契交換懷中人深頂，微醋與新鮮感推升無邊快意。`,
      np_ntr_roleplay: `【當面爭寵】一人在旁緊擁深吻低哄，另一人卻強勢分開修長雙腿當面深頂索歡，刻意在枕邊人注視下逼出又羞又甜的求饒浪吟。`,
      np_all_night_aph: `【合歡迷香】暖玉爐整夜續添西域合歡散，甜膩異香伴著眾人從更初纏綿至五更，連綿絕頂幾乎淹沒整張紅錦軟榻。`,
      np_bondage_group: `【紅綾群擁】柔滑鮫綃紅綾輕牽腕踝於床柱，雪白玉體任由多雙滾燙唇掌上下齊攻、揉捏紅櫻並輪番深頂，在溫柔包圍裡徹底失神。`,
      np_lactation_group: `【泌乳共飲】正值泌乳期脹滿微熱的雪白胸膛成了眾人流連的溫柔鄉，下方深頂與上方含吮甘甜乳汁齊發，細白奶霧與熱精交灑滿身。`
    };
    if (npThemeId && npThemeMap[npThemeId]) bits.push(npThemeMap[npThemeId]);
    return bits.join("");
  }

  // Generate concise dark-Haitang non-consensual captive violation overlay (strictly for abduction/prison events)
  function buildCaptiveThemeProse(capThemeObj, isMulti, aggressors, botName, npPosObj = null) {
    if (!capThemeObj) return "";
    const n1 = aggressors[0]?.name || "掠奪者";
    const n2 = aggressors[1]?.name || "同黨";
    const n3 = aggressors[2]?.name || null;
    const map = {
      cap_dry_force: `【冷硬強破】「${n1}」眼底偏執發紅，不施半點油膏便強行分開掙扎玉腿生硬貫入，乾澀撕裂般的銳痛伴著屈辱熱淚在暗夜炸開。`,
      cap_drugged_cage: `【合歡軟筋】「${n1}」捏開薄唇強渡溫熱合歡藥湯，頃刻間四肢酥軟無力而小腹燃起燥火，教${botName}在神志清明卻玉體發軟的極致羞辱裡被迫承歡。`,
      cap_suspension_whip: `【鎖鏈懸縛】玄鐵細鏈將${botName}雪腕高懸於雕花橫樑，紅痕落在白皙腰背如雪地寒梅，「${n1}」扣住纖頸懸空深頂，缺氧眩暈與痛楚交織欲絕。`,
      cap_wooden_horse: `【木馬折辱】「${n1}」將赤裸如玉的${botName}架上冷硬紫檀木馬，任硬脊頂紅股縫、逼出委屈淚光，隨後便按在木沿強硬破關內射。`,
      cap_forced_breed: `【強制種付】「${n1}」將修長雙腿高折過肩死死壓住，每一記重撞皆直抵腹內最深處，低啞宣告誓要以濃精灌滿小腹、令清貴玉骨懷上自己的血脈。`,
      cap_m_gang_dry: `【群魅強破】「${n1}」「${n2}」${n3 ? `與「${n3}」` : ""}如影隨形圍攏軟榻，毫不憐惜地壓制每一次反抗，連半滴香油也不肯施捨便輪番硬闖，將緊窒幽口折磨得紅腫滲血。`,
      cap_m_relay: `【徹夜車輪】這場暗夜夢魘延綿數個時辰，幾人依次接力進出，前人射滿抽離、後人旋即踩著滑膩濃精深頂，直把${botName}折騰得嗓音哭啞、玉體震顫不止。`,
      cap_m_double_seal: `【${npPosObj ? npPosObj.name : "雙龍並入"}】「${n1}」與「${n2}」竟同時擠入早被撐紅的同一處幽口${n3 ? `，「${n3}」更於前方撬齒深吻封喉` : ""}，幾欲撕裂的劇烈撐脹伴著淡紅血絲混入濃精滲出，痛得眼前一片雪白。`,
      cap_m_drug_ragdoll: `【迷藥沉淪】烈性合歡散徹底抽空力氣，眾人將渾身滾燙微顫的${botName}困在紅帳裡輪番強擁內射，連蒼白雙頰、鎖骨與大腿都沾滿大片黏膩白濁。`,
      cap_m_breed_gang: `【輪番深灌】幾人輪流折高玉腿以種付之姿死頂最深處傾瀉熱精，帶著偏執與瘋狂競賭究竟誰的血脈會先一步在這具名門玉體裡生根。`,
      cap_m_bystander: `【紅燭圍觀】${botName}被剝去羅衫置於暗閣正中，在「${n1}」「${n2}」${n3 ? `、「${n3}」` : ""}灼熱而肆無忌憚的目光圍困下被迫跪伏承受輪番後入與內射，尊嚴寸寸碎落。`
    };
    return map[capThemeObj.id] || "";
  }

  // Haitang romantic 2P intimate encounter narrative (~1,500 chars) with multi-variant freshness per occasion
  // Supports Top/Bottom/Switch perspectives, Yuanyang & Chuzi first nights, 125 positions, play themes, lewdness, pregnancy & lactation
  function buildIntimacyStory({ state, npc, playerActsAs, sceneKey, relic, usedAphrodisiac, usedFertility, usedContraceptive, pregChance, conceived, receiverIsPlayer, receiverPregnant, receiverOverAge, firstTimeInfo, enemyTension, roleOverride, lustSurge, festivalName = null, isFriendDrunk = false, playThemeId = "theme_classic", brothelModeId = null, positionObj = null, extraPartnerName = null }) {
    const p = state.player;
    const season = state.date.season;
    const envDesc = pick(SEASON_ENV[season] || SEASON_ENV["秋"]);
    const voice = getVoice(npc.personality);

    const topName = playerActsAs === "攻" ? p.name : npc.name;
    const bottomName = playerActsAs === "攻" ? npc.name : p.name;
    const topIsPlayer = playerActsAs === "攻";
    const ft = firstTimeInfo || {};
    const anyFirstNight = !!(ft.topLosesYuanyang || ft.bottomLosesChuzi);
    const isSoulmate = npc.affinity >= 85 && (npc.synergy || 0) >= 50;
    const isRoughMode = !receiverPregnant && (sceneKey === "aphrodisiac" || sceneKey === "drunk");

    const sceneMap = {
      chamber: {
        title: anyFirstNight ? "紅燭初夜 · 元陽處子初合" : "紅燭暖閣 · 帳底溫存",
        opens: [
          `暖閣裡龍鳳紅燭搖曳生輝，銅鶴香爐吐出嫋嫋沉水冷煙，層層緋色鮫綃紗帳自雕花拔步床垂落，將亂世霜雪盡數隔絕在外。${envDesc}燭淚凝作溫潤珊瑚，靜謐內室裡唯餘衣帶微響與彼此重疊的心跳，空氣被橘紅燭影烘得又軟又燙。`,
          `深院暖閣掩上雕花木扉，幾盞宮紗蓮燈透過重重緋帳灑落細碎流光，銀炭火盆散出融融暖意，與枕畔合歡香囊的清甜交融。${envDesc}錦褥鋪陳如雲，兩人並坐床沿時衣袂輕擦，光影在眉睫間搖晃出令人心尖發顫的旖旎氛圍。`,
          `更漏細響於幽靜內室，拔步床四角懸掛的赤玉流蘇隨微風輕蕩，博山爐內龍涎暗香漸濃，把一室清寂燻成化不開的溫柔夜色。${envDesc}紅燭映亮彼此近在咫尺的俊美輪廓，未及多言，眼底流轉的眷戀早已比燭火更灼人。`
        ],
        stageMoves: [
          `重重紅帳隨榻身晃動泛起緋色漣漪，${topName}單膝跪入${bottomName}腿間，掌心托起修長打顫的大腿架上勁瘦腰側，俯身密不透風覆壓下來，汗珠順著鎖骨凹陷滑入錦褥，將流蘇撞得叮咚微響。`,
          `${topName}俯身扣住${bottomName}汗濕膝彎將雙腿大幅折向胸口，藉著居高臨下的深吻壓住每一次細碎輕顫，沉腰一下深過一下地撞入溫熱腹心，床帳金鉤在韻律裡搖出細碎清鳴。`,
          `${topName}一把攬起綿軟無力的${bottomName}跨坐於自己勁腰之上，雙掌托住滑膩圓臀托抬著緩慢下沉再狠狠仰腰頂入，重力與炙熱交纏逼得懷中人十指緊扣肩頸、眼尾染紅。`
        ]
      },
      spring: {
        title: anyFirstNight ? "霧鎖湯池 · 碧水破身初夜" : "霧鎖湯池 · 水月纏綿",
        opens: [
          `後院白玉湯池蒸騰著雪霧氤氳，溫熱泉水漫過肩頸，幾瓣紅梅浮沉於淡淡藥香之間。${envDesc}紗燈映出朦朧暈黃，水珠沿著白皙緊實的鎖骨滾落，衣衫早已散在池畔玉階，冷夜與熱泉交界處激起陣陣令人心悸的戰慄。`,
          `月影斜照碧玉暖池，細密水霧將池畔修竹與紗燈揉作一幅水墨春景，溫潤溫泉裹著草藥清芬浸透肌骨。${envDesc}兩道修長身影並肩倚在漢白玉池沿，水波輕晃間赤裸肩臂若即若離地相觸，燙得比泉眼更教人失神。`,
          `湯閣四壁垂著半透明素紗，溫泉水脈自白玉龍口潺潺注入，濺起細碎銀花與撲面暖霧。${envDesc}外袍與中衣早已疊落溫石之上，浸在碧水裡的身軀泛著玉脂潤澤，霧氣朦朧裡每一道落在肩頸的目光皆滾燙纏綿。`
        ],
        stageMoves: [
          `${topName}大掌穩穩托住滑膩渾圓的臀瓣，將${bottomName}輕抵在溫涼白玉池壁上，每一下破水深頂皆蕩開清脆水浪拍打小腹，${bottomName}雙腿緊勾勁腰，腳尖在水面晃出碎銀水光。`,
          `${topName}坐上浸於水下的玉階，將${bottomName}抱坐懷中背靠自己起伏胸膛，雙掌箍緊軟腰上下提按深埋，溫熱泉水隨抽送拍打兩人相貼腿根，水霧漫過緋紅耳尖更添失控酥麻。`,
          `${topName}自背後攬住扶著池沿微喘的${bottomName}，掌心順著汗濕脊溝滑落緊扣胯骨，貼著微涼玉石連番沉腰重撞，每一記深頂都激起漫池波瀾，水聲與低吟在霧氣間交融迴盪。`
        ]
      },
      drunk: {
        title: festivalName
          ? (anyFirstNight ? `${festivalName}醉夜初合 · 酒暖破元陽` : `${festivalName}醉夜亂情 · 帳底沉淪`)
          : (anyFirstNight ? "醉酒初夜 · 亂情破元陽" : "醉酒微醺 · 情難自禁"),
        opens: [
          `幾壺陳年花雕與${festivalName ? `${festivalName}佳釀` : "桃花新釀"}下肚，暖閣裡酒香醺然，兩人眼尾皆染上抹不去的瀲灩桃花醉色。${envDesc}傾倒的玉壺滾出幾滴琥珀瓊漿，白日裡端著的世家禮數被烈酒焚盡，目光甫一相撞便燃起燎原春火。`,
          `紅泥小爐上溫著最後半盞${festivalName ? `${festivalName}陳釀` : "竹葉青酒"}，白瓷酒盞傾倒在織金桌布上暈開醇甜暗香。${envDesc}七分醉意燻得耳廓滾燙，平日克己復禮的兩人半扶半擁跌進暖帳，唇畔酒氣才一交融便徹底亂了方寸。`,
          `夜宴殘燭搖曳，${festivalName ? `${festivalName}佳節` : "良宵"}的醇厚梨花白早已在血脈裡化作滾燙暗湧，兩具相依的身軀連呼吸都帶著清冽酒香。${envDesc}衣領微鬆間露出微紅鎖骨，微醺眼神交纏一瞬，積壓心底的思慕便借著酒膽決堤而出。`
        ],
        stageMoves: [
          `酒勁徹底燒斷最後克制，${topName}眸色暗沉如墨，單掌將${bottomName}纖細雙腕壓過頭頂按入錦枕，另一手緊扣一握便軟的細腰大開大合地深撞，帶著酒香的吻一路在雪白鎖骨綻出緋紅梅痕。`,
          `醉火直竄四肢百骸，${topName}將${bottomName}壓翻成跪伏錦褥的姿態，一手穿過散落青絲輕抬起微紅下頷迫他回眸對視，腰胯貼緊滾燙臀浪狂野深頂，酒香伴著急促低喘潑灑一帳。`,
          `醇酒催發了平素藏得最深的執念，${topName}托高${bottomName}發軟雙腿牢牢掛上自己肩頭，將溫香玉軀半懸空般壓在錦枕裡疾驟深鑿，每一下失控重撞都逼得眼尾泛起瀲灩水霧。`
        ]
      },
      aphrodisiac: {
        title: anyFirstNight ? "春風醉香 · 蝕骨初夜" : "春風醉香 · 蝕骨銷魂",
        opens: [
          `暖玉香爐裡的合歡醉春散化作甜膩迷離的綺羅異香，悄然滲入四肢百骸。血脈裡燃起壓不熄的暗火，連最輕微的衣袖擦碰皆令人眼尾含霧、喉間焦渴。${envDesc}此刻門第矜持全數融作滾燙春潮，唯有緊擁彼此方能止住骨縫裡鑽出的空虛。`,
          `一縷帶著薔薇與龍涎甜韻的秘香在帳中無聲散開，宛如細密溫熱的蛛絲纏遍全身經脈，呼出的每一口氣息都滾燙灼人。${envDesc}兩人指尖相觸便如觸星火，眼底映出彼此泛著潮紅的清艷眉眼，理智在漫室芬芳裡寸寸融化。`,
          `銅爐輕煙嫋嫋，名貴催情秘香將幽靜暖閣烘得如春深花海般甜暖迷人，四肢泛起令人心慌的酥軟與焦灼。${envDesc}素日清冷克制全在藥韻下化為烏有，衣襟早被薄汗浸潤微敞，只盼此刻密不透風地將彼此揉進血肉深處。`
        ],
        stageMoves: [
          `秘香在血脈裡轟然綻放，${topName}幾乎失控般折開${bottomName}修長雙腿壓向胸口，臂上青筋微浮地鎖死滾燙玉軀，狂風驟雨般沉腰猛頂，每一下都重碾過最脆弱敏感軟肉，逼得指尖酥麻蜷起。`,
          `合歡藥韻將感官放大百倍，${topName}扣緊${bottomName}汗濕細腰迫他俯趴錦枕，俯身覆壓整片震顫雪背，貼著微燙耳廓低喘著連環深撞，每一記迅疾衝擊皆引得內壁瘋狂絞縮泌汁。`,
          `藥火燒得眸底泛起深濃暗紅，${topName}抱起渾身滾燙微顫的${bottomName}緊抵在雕花床柱之間，雙掌箍緊白皙腿根托著他急驟上下吞吐，失重與滿腹填實交疊逼得神魂幾近飛散。`
        ]
      },
      wedding: {
        title: anyFirstNight ? "花燭洞房 · 落紅初夜定終身" : "花燭洞房 · 永結同心",
        opens: [
          `喜堂喧囂漸遠，洞房裡一對龍鳳喜燭輕輕爆開明艷燈花。大紅鴛鴦雲錦鋪滿喜床，合巹杯中猶留醇甜桂花餘韻，並蒂香囊隨夜風輕搖。${envDesc}卸去繁複喜冠，眼前人是自此攜手共度風霜、同守百年門庭的結髮道侶。`,
          `朱紅百子喜帳垂落流金穗子，案頭青銅喜爐燃著百年好合香，合巹酒的甜潤猶在唇齒間徘徊不散。${envDesc}替彼此摘下金冠玉簪，如瀑青絲傾瀉在赤紅嫁袍之上，滿室紅燭將相視而笑的眉眼映得比星河更溫柔。`,
          `門外賀客散盡，喜閣裡唯餘龍鳳長燭靜靜燃燒，將貼滿金囍的雕花軒窗照得溫暖如春。${envDesc}紅錦被上撒著桂圓蓮子，兩人十指緊扣並肩落座榻沿，從今往後山河歲月、白首霜雪皆有彼此並肩相托。`
        ],
        stageMoves: [
          `紅燭光影在喜被間流轉，${topName}拉過大紅雲錦半遮交疊身影，將${bottomName}嚴實圈進滾燙懷抱。每一下起落都深沉珍重，額頭相抵交換綿長深吻，讓彼此姓名在濕熱唇齒間反覆低喚。`,
          `大紅鴛鴦錦被隨律動起伏如浪，${topName}與${bottomName}十指緊扣按在龍鳳喜枕之上，每一記深埋皆貼緊心口聽著彼此如雷鼓動，滾燙吻痕落滿泛紅眉尾，彷彿要將百年盟誓刻進靈魂。`,
          `${topName}細心托起${bottomName}白皙雙腿環過腰際，喜燭流光映著交融無間的修長輪廓，深沉而綿密的緩頂細磨惹得懷中道侶滿眼霧氣、一遍遍喚著彼此字號，直把洞房花燭燒作一生難忘春宵。`
        ]
      },
      study_desk: {
        title: anyFirstNight ? "書齋初夜 · 墨香破身" : "書齋暗香 · 硯台壓腰",
        opens: [
          `斜陽透過茜紗花窗落滿書齋，端硯新磨的松煙墨散發微涼清苦氣息，案頭猶攤著未批完的詩箋與帳冊。${envDesc}門栓輕輕一落，衣袂翻飛壓響案角，平日藏在端雅衣冠下的隱秘眷戀在滿室墨香裡再難按捺。`,
          `雕花多寶格陳列著古籍善本，燭燈在青瓷筆架畔投下修長暗影，墨錠與宣紙清芬彌漫於幽靜書閣。${envDesc}窗外偶有竹葉沙沙掠過，屋內對坐論策的兩人卻早擱下狼毫，隔著書案相觸的指尖滾燙得幾乎灼傷衣袖。`,
          `深宵書齋未熄孤燈，案上猶留剛題就的墨跡與半盞涼茶，四壁翰墨書香原是最端肅之地。${envDesc}隨著木扉悄然反鎖，素日斯文克制的眼神驀地暗湧春潮，緊貼過來的滾燙胸膛把滿室清雅全數攪亂。`
        ],
        stageMoves: [
          `${topName}拂開書卷，雙手托起${bottomName}纖腰抱上微涼黃花梨書案，站在案前分開修長玉腿居高臨下沉腰深頂，每一次重重沒入都震得青瓷筆洗與玉鎮紙輕輕碰響，滿室斯文盡化靡麗春色。`,
          `${topName}將${bottomName}輕按在鋪滿宣紙的書案邊緣，自背後貼緊微涼雪背、俯身含住泛紅耳垂連番深撞，案角狼毫滾落硯台濺出幾滴烏墨，與白皙腕間的微紅指印織就極致禁忌畫卷。`,
          `${topName}坐入寬大紫檀官帽椅，將衣衫半褪的${bottomName}抱坐懷中面對面相擁沉入，每一下自下而上的重頂皆撞得椅背吱呀輕響，書卷香與滾燙喘息在咫尺呼吸間徹底交融。`
        ]
      },
      pavilion_rain: {
        title: anyFirstNight ? "聽雨初夜 · 軒窗落紅" : "聽雨軒窗 · 倚欄纏綿",
        opens: [
          `夜雨忽至，細密雨珠噼啪叩打芭蕉與雕花軒窗，帶著草木清氣的微涼晚風穿過竹簾，吹得案畔孤燈明滅搖曳。${envDesc}窗外煙雨迷濛，窗內兩人倚欄相貼的衣襟卻早被滾燙體溫烘得散亂，雨聲成了遮掩細碎低喘最溫柔的帷幕。`,
          `臨水軒閣外雨幕垂絲，青瓦飛簷淌下串串水簾，微涼濕霧漫入半開菱花窗櫺，惹得炭盆火光愈發暖紅。${envDesc}兩人避雨獨處一隅，錦簾垂落隔開世外風聲，相靠取暖的肩背越貼越緊，心跳漸漸壓過了窗外雨滴。`,
          `暮雨染青遠山，聽雨軒內竹簾輕捲，池面荷葉承滿晶瑩水珠叮咚傾瀉，空氣裡浮著濕潤苔蘚與沉水暖香。${envDesc}案上溫酒才飲兩盞，眉眼含情的兩人已倚上美人靠緊緊相擁，把滿庭煙雨全化作帳底纏綿的絕佳掩護。`
        ],
        stageMoves: [
          `${topName}自背後將${bottomName}輕壓向微涼雕花窗櫺，微濕夜霧拂過汗濕雪背激起細密戰慄，體內深處卻被灼熱硬挺反覆填滿研磨，冰火交織逼得他咬緊下唇將破碎泣吟藏進窗外雨聲。`,
          `${topName}攬著${bottomName}半躺於臨窗雕花美人靠上，雨風撩動薄紗拂過赤裸小腿，他托高懷中人一條修長玉腿貼緊溫熱胸膛疾緩深頂，每一次撞擊都與簷外淅瀝雨點合拍共鳴。`,
          `${topName}將${bottomName}緊緊圈進寬大錦氅擁靠在半闔木窗側，任微涼雨氣吹拂微紅臉頰，衣袍掩映之下卻大開大合地深埋碾磨，近在咫尺的煙雨與帳內沸騰春潮形成驚心動魄的對比。`
        ]
      },
      brothel: {
        title: anyFirstNight ? "松竹館梳攏 · 紅帳初破春宵" : "松竹館留宿 · 琵琶帳暖銷魂",
        opens: [
          `松竹館臨水後樓華燈初上，朱漆雕欄外飄著江南琵琶軟調，珠簾一闔便隔絕前堂喧囂。精舍內燃著龍涎薔薇暖香，緋紅綾帳灑滿玫瑰花瓣與溫熱酒氣。${envDesc}衣帶才鬆半分，旖旎脂香與急促吐息已纏滿一室。`,
          `秦淮畫舫燈火倒映波心，松竹館深處雅閣垂著十里紅綾，琉璃宮燈映亮滿榻薔薇錦緞與冰裂紋酒壺。${envDesc}樓下絲竹管弦婉轉悠揚，珠簾之內卻早是一片溫軟春色，兩人隔著暗香並肩入座，目光一觸便燃起焚心甜火。`,
          `幽雅水閣掩上雕金木門，沉香與玫瑰花露的甜軟氣息浮動在層層緋色羅帳間，遠處琵琶清音若有似無。${envDesc}松竹精舍本是紅塵銷金溫柔鄉，可此刻眼裡唯有彼此真情流露，衣襟微敞間已教滿室春光黯然失色。`
        ],
        stageMoves: [
          `緋紅羅帳應聲垂落，${topName}擁著${bottomName}深陷繡滿纏枝蓮紋的鬆軟錦榻，樓外悠揚笛音徹底蓋不住帳底濕熱吮吻與急促碰撞，每一下深磨都惹得懷中人低喚顫喘，紗影隨韻律翻湧。`,
          `錦榻遍灑嫣紅花瓣，${topName}扣住${bottomName}白皙雙膝壓向絨褥，俯身輕啄泛起胭脂色的耳垂並沉腰反覆深撞，細碎珠簾隨榻身微晃發出清脆碰鳴，與帳內綿密浪吟織成極致春宵曲。`,
          `${topName}攬著${bottomName}靠向床畔雕花暖鏡，修長手臂自背後環過細腰邊親吻雪頸邊狠狠挺入，鏡中映出兩人衣衫盡褪、眼尾緋紅的絕色交歡之景，羞恥與銷魂直叫懷中人哭喘顫抖。`
        ]
      }
    };

    const sc = sceneMap[sceneKey] || sceneMap.chamber;
    const chosenOpen = pickFreshVariant(`2p_open_${sceneKey}`, sc.opens);
    const chosenStageMove = pickFreshVariant(`2p_move_${sceneKey}`, sc.stageMoves);
    const paragraphs = [];

    // Paragraph 1: Haitang atmosphere + condensed emotional longing
    const tokenBit = npc.loveToken ? `解衣之際，貼身定情信物「${npc.loveToken}」微涼碰響，喚起滿心眷戀。` : "";
    const lustBit = lustSurge ? `多日積蓄的春心早已飽脹欲燃，僅被指尖無意擦過腕骨便覺小腹泛潮發顫。` : "";
    let mindBit = "";
    if (enemyTension) {
      mindBit = pickFreshVariant("2p_mind_enemy", [
        `血海舊怨猶懸心頭，${p.name}明知眼前人危險如鋒，可當${npc.name}灼熱指腹拂過異瞳眼尾，愛恨撕扯竟化作近乎報復的滾燙沉淪，唇齒相碰間先亂了彼此呼吸。`,
        `明知與${npc.name}隔著難消夙怨，理智百般警示該抽身遠離，然而四目相對時那股燒灼骨血的致命吸引卻偏要將兩人拖入深淵，恨意與迷戀在貼近的體溫裡徹底糾纏。`,
        `刀鋒般的防備在呼吸交錯的一刻寸寸崩裂，${p.name}凝視著${npc.name}暗湧瘋狂的眉眼，心底既惱這份荒唐沉迷，卻仍在對方扣緊腰際時主動迎上滾燙唇畔。`
      ]);
    } else if (isFriendDrunk) {
      mindBit = pickFreshVariant("2p_mind_friend", [
        `素日君子之交原守清白分寸，可今夜${festivalName || "佳節"}美酒醉人，望著${npc.name}泛起水光的眉眼與貼耳低喚，那股藏在長久知交底下的隱秘悸動終於在夜色裡決堤。`,
        `往昔把酒論道從未敢越雷池半步，今宵借著${festivalName || "良辰"}醇酒微醺，${npc.name}指尖輕擦過掌心便燙得心跳失序，多年暗藏的傾慕終在這一刻卸下君子克制。`,
        `原以為此生只作並肩摯友，誰料酒意氤氳裡望見${npc.name}眼尾嫣紅、柔聲喚名，埋在心湖深處的愛火竟一發不可收拾，兩人幾乎同時傾身拉近了最後半寸距離。`
      ]);
    } else if (npc.isSwornBrother) {
      mindBit = pickFreshVariant("2p_mind_sworn", [
        `${tokenBit}昔日焚香歃酒的八拜金蘭此刻燒作滾燙愛火，${npc.name}抵額低語：${pick(voice.tender)}漫長並肩早讓情意刻進骨血，兩顆心再無半分遮掩。`,
        `${tokenBit}從同生死共患難的義兄弟走到今宵帳底相依，${npc.name}輕撫過眼尾溫聲低喚：${pick(voice.tender)}金蘭舊誓之外，更添了一分至死不渝的滾燙深情。`,
        `${tokenBit}紅燭映亮曾經執手盟誓的雙掌，如今十指交扣竟燙得讓人心顫，${npc.name}貼近耳際呢喃：${pick(voice.tender)}這場由肝膽相照釀成的愛戀早已無藥可解。`
      ]);
    } else if (isSoulmate || npc.affinity >= 85) {
      const spPrefix = npc.isSpouse ? "既是結髮正室，" : (npc.isSideConsort ? "既是心愛側君，" : "");
      mindBit = pickFreshVariant("2p_mind_soul", [
        `${tokenBit}走過亂世霜雪與孤夜寒燈，唯有眼前人看穿自己所有脆弱。${spPrefix}${npc.name}貼耳柔聲低喃：${pick(voice.tender)}一句溫言便燙得眼尾泛濕，只願將彼此揉進骨血。`,
        `${tokenBit}歷經世道險惡方知知己難求，此刻${spPrefix}${npc.name}溫熱掌心輕覆臉頰、眉眼盛滿珍重：${pick(voice.tender)}滿懷愛意化作春水漫過心尖，教人甘願沉溺一生。`,
        `${tokenBit}紅塵百轉千迴，唯有懷中這方懷抱最能安放靈魂。${spPrefix}${npc.name}額頭相抵低聲傾訴：${pick(voice.tender)}滾燙吐息纏繞鼻尖，思念早在相擁瞬間化成洶湧春潮。`
      ]);
    } else {
      mindBit = pickFreshVariant("2p_mind_gen", [
        `${tokenBit}門第試探與亂世孤寂在四目相交的一瞬悄然消融，${p.name}在對方滾燙掌心覆上腰際時卸下心防——既逢良宵，何妨醉這一場真實滾燙的紅塵春夢。`,
        `${tokenBit}白日裡世家周旋的倦意盡數退去，當${npc.name}修長手指輕撥開額前碎髮，心口那抹壓抑多時的溫熱悸動終於破繭而出，只願此刻放縱沉醉一回。`,
        `${tokenBit}燈下相望的一息彷彿拉得極長，${npc.name}眼底毫不遮掩的傾慕燙得耳尖生熱，${p.name}微抿薄唇卻未退讓，任憑這場暗生已久的情愫在夜色裡肆意蔓延。`
      ]);
    }
    paragraphs.push(`${chosenOpen}${mindBit}${lustBit}`);

    // Paragraph 2: Disrobing, velvety kisses, relic/oil & finger opening (with Chuzi care)
    const situNote = (receiverPregnant ? `念及${bottomName}腹中正孕育新脈，${topName}特意墊高蜀錦軟枕輕吻眼尾哄道：「莫怕，我定輕些，絕不傷著你與孩兒。」` : "")
      + (roleOverride ? `今夜為愛破例反轉本位，${bottomName}耳尖透紅，終在綿密熱吻裡軟了手指任由對方覆壓上來。` : "");
    const kissBit = isRoughMode
      ? pickFreshVariant("2p_kiss_rough", [
          `玉帶落地、羅衫褪盡，兩具赤裸玉軀緊密相貼。${topName}扣住後腦重重覆上微顫薄唇，滾燙靈舌強勢撬開齒關吮吸勾纏，吻得唇角牽出晶瑩銀絲，再沿凸起喉結、鎖骨與挺立紅櫻一路啃咬出深紅梅印。`,
          `衣襟被急切拉開滑落腰際，肌膚相貼處驟然蒸騰出滾燙熱浪。${topName}捏住下頷近乎掠奪般封唇深吻，濕熱舌尖追逐挑逗得人呼吸凌亂，隨後順著泛紅耳根與鎖骨一路吮咬揉撚，直把胸前茱萸吻得艷紅微腫。`,
          `素錦中衣零落散在榻畔，${topName}眸光灼烈如焰，將${bottomName}重重壓入軟枕之間狂熱啃吻，唇舌纏綿吞下每一聲輕喘，微涼掌心沿起伏腰線遊走捏揉，在白皙胸膛與鎖骨凹陷烙下一連串刺目緋痕。`
        ])
      : pickFreshVariant("2p_kiss_gentle", [
          `玉帶輕解、中衣滑落肩頭，羊脂般的雪膚在紅燭下泛著溫潤微光。${topName}先珍重啄吻微濕眼睫，隨即溫柔含住柔軟唇瓣深吮交纏，唇舌沿白皙頸線一路游走至鎖骨與紅櫻輕咬揉撚，激得${bottomName}纖腰微弓、薄汗滲滿鬢角。`,
          `修長指尖慢條斯理挑開盤扣，絲滑錦袍褪落露出清瘦緊實的肩背。${topName}俯身由眉心吻至鼻尖，再輾轉含吮那抹微涼薄唇，細密溫熱的吻一路流連至跳動喉結與敏感乳尖輕舔微咬，惹得懷中人低吟輕顫、指尖發軟。`,
          `羅衫半解間香霧繚繞，${topName}掌心貼著雪白腰窩緩緩摩挲喚醒暖意，薄唇帶著沉香清氣細細描摹微紅唇線與耳垂，隨後順著精緻鎖骨向下吮出朵朵淡紅櫻印，酥麻癢意令${bottomName}呼吸愈發急促凌亂。`
        ]);
    let relicBit = "";
    if (relic) {
      const rMap = {
        relic_oil: `溫熱「沉水香玉露油」抹遍大腿內側與隱秘褶皺，冷香混著體溫滑膩生光。`,
        relic_ribbon: `柔滑「鮫綃紅綾帶」將雪白雙腕輕牽於床柱，緋絲映皓腕更添受制於人的羞怯戰慄。`,
        relic_incense: `床頭「暖玉合歡爐」嫋嫋散開溫甜異香，每一次呼吸皆滾燙得直鑽心尖。`,
        relic_bell: `一對「鎏金玉踝鈴」輕繫白皙腳踝，雙腿稍一顫動便叮噹作響，羞得耳尖滴血。`,
        relic_jade_rod: `溫水浸暖的「羊脂暖玉勢」蘸滿香油旋入開拓，圓潤微硬的觸感精準刮過敏感壁壘。`,
        relic_brush: `「狼毫點絳筆」蘸著花露在鎖骨與小腹題字，酥麻癢意逼得笑罵全化作軟吟。`,
        relic_winecup: `「雙鸞合巹杯」渡入溫甜花釀，滑落鎖骨的酒珠被滾燙舌尖一點點舔拭殆盡。`,
        relic_mirror: `床畔「菱花鎏金鏡」將帳內眼紅衣散的春色映得一清二楚，羞赧令深處愈發濕熱。`,
        relic_feather: `「孔雀翠羽拂」若有似無拂過耳垂與腿根軟肉，癢到骨頭裡的刺激惹得雙腿發軟。`,
        relic_chain: `微涼「銀絲鏤空鐲」輕扣腕間，細碎銀鳴在灼熱肌膚間透出幾分偏執沉溺。`,
        relic_beads: `溫潤「暖玉連心珠」逐顆沒入濕軟深處再緩緩抽拉，內壁緊咬戰慄、汁水淋漓。`,
        relic_brocade: `「雲錦鴛鴦被」光滑暗紋摩挲赤裸雪背，將滿身春溫牢牢鎖在紅帳方寸之間。`
      };
      relicBit = rMap[relic.id] || `紅塵秘器「${relic.name}」沿著鎖骨、腰窩與腿根細細撩撥，冰溫交替激得玉軀輕顫。`;
    } else {
      relicBit = pickFreshVariant("2p_oil_base", [
        `${topName}指腹蘸滿溫熱沉香玉露油，揉熱緊實雪臀後輕緩覆上那道幽暗羞怯的嫣紅入口。`,
        `${topName}掌心搓暖玉蘭潤肌脂，順著光滑腿根揉開緊繃軟肉，緩緩抵上那處粉嫩微縮的秘口。`,
        `${topName}自枕畔取來溫潤桂花香膏抹勻修長指節，細心推揉著微顫股縫，溫熱膏脂漸漸融開羞澀褶皺。`
      ]);
    }
    const openBit = ft.bottomLosesChuzi
      ? pickFreshVariant("2p_open_chuzi", [
          `${bottomName}猶守清白處子之身，窄口乍遇微涼指尖登時繃緊發抖、眼尾透粉。${topName}心疼極了，一邊柔吻唇角低聲哄慰，一邊極盡耐心地自一指緩緩撐開至兩指、三指細揉，直待緊澀秘徑軟化泛潮、微微吞吐指節。`,
          `未曾承歡的處子秘口怯生生緊閉著，才觸到指腹便惹得${bottomName}併腿輕顫、指尖揪緊錦單。${topName}貼額柔聲安撫，蘸膏一指慢探、待內壁逐漸舒展再添至三指輕緩打轉，直揉得幽處泛出晶瑩水澤才肯停手。`,
          `初涉雲雨的${bottomName}被指尖按開緊窄褶皺時耳根紅透、呼吸急亂。${topName}憐惜地吻去他鬢邊薄汗，耐心以溫熱指節由淺入深逐步擴張至三指，指腹輕撫過腹內軟點，逼出幾聲又羞又軟的細碎嗚咽。`
        ])
      : pickFreshVariant("2p_open_exp", [
          `沾滿暖油的修長手指從容滑入，自一指添作三指在濕暖甬道間溫柔撐開打轉，指腹刻意曲起輕刮腹內那塊微凸紅心，激得${bottomName}腳背繃直漏出一聲甜軟低哼，清亮愛液頓時將指節濡得又滑又燙。`,
          `三根浸潤香膏的修長手指嫻熟擠入柔軟秘境反覆抽送撐開，精準按壓著腹內最脆弱敏感的軟肉凸起，激得${bottomName}眼尾浸出水霧、小腹輕顫收縮，幽口早已被湧出的清澤泡得濕滑軟爛。`,
          `溫熱指節順著漸趨濕潤的嫩壁一路探深，或慢揉或輕摳那點教人腰軟的紅心，黏膩水聲在寂靜帳底清晰可聞，弄得${bottomName}雙腿無力大張、喘息發抖地主動往對方掌心蹭去。`
        ]);
    paragraphs.push(`${situNote}${kissBit}${relicBit}${openBit}`);

    // Paragraph 3: Core Penetration — Vivid Top Inserting + Bottom Being Inserted Sensations
    const entryBit = ft.bottomLosesChuzi
      ? pickFreshVariant("2p_entry_chuzi", [
          `待未經人事的窄口終於濕軟微張，${topName}抽回水光淋漓的手指，扶著滾燙昂揚吻去額際薄汗後沉腰破關。那抹細微撕裂般的酸脹刺痛惹得${bottomName}仰起雪頸低呼、清淚墜落眼尾，素白錦帕間悄然綻開幾點淡粉落紅。`,
          `見青澀處子幽口終泛水光，${topName}緩緩抽出三指，將灼熱如鐵的男根抵住柔嫩褶皺吻著唇瓣一寸寸穩健沒入。初破關隘時的尖銳脹痛令${bottomName}緊攥愛侶衣袖輕哭出聲，微張穴口悄然滲出數絲嬌艷淡粉落紅。`,
          `指尖試探確認窄徑已軟化濕潤，${topName}托高微顫玉腿，俯身額頭相抵柔聲低哄，隨即沉腰緩緩破開最後一層清白阻隔。細碎刺痛伴著滿腹撐脹逼出眼底晶瑩淚花，素白床單旋即點染開動人初夜落紅。`
        ])
      : pickFreshVariant("2p_entry_exp", [
          `見幽口濕潤翕動，${topName}抽回沾滿清液的手指，扶著滾燙男根在柔軟褶皺間輕輕磨蹭兩下，隨即伴著兩人同時響起的低啞長喘，沉腰破開緊緻壁壘毫無保留地深埋到底。`,
          `指節退出時帶出一絲銀亮水光，${topName}雙掌托起修長腿根，將青筋隱現的滾燙硬挺抵住微張秘口緩緩壓入，柔嫩壁壘層層讓開又迅速回抱，直教兩人齊聲逸出壓抑已久的低沉長吟。`,
          `趁著深處正溫軟發潮，${topName}撤出濕滑手指、扶著早已脹痛難耐的昂揚貼住嫣紅穴口，一個深沉而堅定的沉腰便衝破緊緻嫩肉長驅直入，將彼此最後半寸縫隙嚴絲合縫地徹底填滿。`
        ]);
    const topFeelBit = ft.topLosesYuanyang
      ? pickFreshVariant("2p_topfeel_yy", [
          `守持元陽多年的${topName}初入愛侶溫熱深處，灼人柔肉如絲絨般密密包裹絞緊並隨輕顫主動吸附搏動，銷魂電流直衝脊髓，逼得他額角青筋微跳、定在深處數息方敢動身。`,
          `平生頭一遭破開摯愛秘境的${topName}渾身如墜暖玉春泉，炙熱緊窒的層層軟肉死死咬住硬挺不斷蠕動吞吸，滅頂酸爽沿尾椎直竄天靈，教他呼吸驟沉、緊掐細腰定在最深處險些失控。`,
          `初嘗雲雨之歡的${topName}從未料到愛侶體內竟如此銷魂滾燙，濕軟內壁宛如活物般一圈圈箍緊脈動、緊密裹纏每一寸炙熱，極致快感撞得他眼尾泛紅，只能俯身深吻壓下湧至喉間的啞哼。`
        ])
      : pickFreshVariant("2p_topfeel_exp", [
          `對緩緩深埋的${topName}而言，幽徑緊緻溫熱得驚人，層層柔滑內壁箍緊炙熱硬挺並急切吸附絞纏，連對方細微抽氣都透過溫熱脈動清晰傳來，酸爽直竄腰眼，惹得他滾出低沉饜足的啞哼。`,
          `深埋到底的${topName}清晰感受著那道滾燙密徑如何如濕暖絲絨般層層包裹吞咬，每一記細微收縮都緊緊磨過最敏感的頂端，銷魂酥麻沿脊骨炸開，逼得他眸色愈暗、喉間逸出饜足低喘。`,
          `被濕熱柔肉自四面八方密不透風箍緊吸附的剎那，${topName}只覺下腹血脈徹底沸騰，溫潤嫩壁隨著懷中人顫抖一陣陣急促收縮纏繞，令人上癮的緊窒觸感直爽得他十指深陷入對方微紅腰肉。`
        ]);
    const botFeelBit = ft.bottomLosesChuzi
      ? pickFreshVariant("2p_botfeel_cz", [
          `初承雨露的${bottomName}渾身過電般戰慄，起初緊澀脹痛很快融作沉實酸軟，待滾燙頂端精準擦過腹內那點柔嫩紅心，滅頂電流驟然炸向指尖，十指無助地死死攀緊愛侶肩頭。`,
          `初次被心愛之人徹底貫穿佔有的${bottomName}呼吸微滯，陌生的粗熱充盈感將小腹撐得滿滿當當，酸澀痛意轉眼被深入骨髓的酥麻潮熱覆蓋，每遭頂端輕抵紅心便渾身軟顫、眼睫浸濕。`,
          `對初破處子之身的${bottomName}而言，那道灼熱碩大的存在彷彿直接烙進了腹腔深處，緊繃酸脹慢慢化成令骨縫發軟的沉墜快慰，頂端一擦過敏感軟點便惹得膝彎發虛、腳背失控繃直。`
        ])
      : pickFreshVariant("2p_botfeel_exp", [
          `身下承歡的${bottomName}更清晰體會著灼熱碩大的存在如何將入口撐至極致，充盈沉墜的脹意直抵小腹最深，每當頂端擦過敏感凸起便激得頭皮發麻、雙腿發軟，潔白腳趾在錦被間緊緊蜷起。`,
          `被滾燙硬挺毫無保留填滿的${bottomName}腰眼驟然一軟，幽口撐開到極限的微酸與腹內被徹底佔據的沉實感交織翻湧，粗大頂端精準碾上體內紅心時，白熾快感直衝腦際令他幾乎失聲。`,
          `${bottomName}仰起雪白脖頸輕喘，清晰感知著愛侶炙熱粗實的輪廓撐開層層褶皺直抵最深處，每一次細微脈動都緊貼著體內最脆弱的柔嫩軟點反覆研磨，爽得眼底泛起朦朧水霧、雙腿越盤越緊。`
        ]);
    paragraphs.push(`${entryBit}${topFeelBit}${botFeelBit}`);

    // Paragraph 4: Dialogue, Moans, Scene Choreography + Optional Position/Theme/Physiology/Lewdness Overlays
    const npcDialog = topIsPlayer ? pick(voice.bottomSpeak) : pick(voice.topSpeak);
    const playerReply = topIsPlayer
      ? pickFreshVariant("2p_reply_ptop", [
          `「別咬著唇忍……叫給我聽。${npc.name}，裡頭咬得這般緊，教我怎捨得慢……」`,
          `「眼尾都紅透了還強撐什麼……${npc.name}，抱緊我的脖子，今夜哪兒都別想躲……」`,
          `「乖，再放鬆些……${npc.name}，每回一碰你這裡便濕熱成這樣，真教人魂都丟了……」`
        ])
      : pickFreshVariant("2p_reply_pbot", [
          `「唔……${npc.name}……別只磨那處……太脹了……慢些……啊嗯……」`,
          `「啊……${npc.name}……頂到最裡頭了……腰、腰要斷了……輕點……唔嗯……」`,
          `「唔啊……${npc.name}別咬鎖骨了……下頭太燙太滿……受不住……啊……」`
        ]);
    const topObjRef = topIsPlayer ? p : npc;
    const botObjRef = topIsPlayer ? npc : p;
    const themeProse = buildPlayThemeProse(playThemeId, brothelModeId, topName, bottomName, topObjRef, botObjRef, extraPartnerName);
    const posProse = positionObj ? buildDuoPositionProse(positionObj, topName, bottomName) : "";
    const lewdProse = buildLewdReactionProse(topObjRef, botObjRef, topName, bottomName, false);
    const physProse = buildPhysiologyProse(topName, bottomName, botObjRef, false, topObjRef);
    const moveBit = receiverPregnant
      ? pickFreshVariant("2p_move_preg", [
          `掛心腹中骨血，${topName}輕將人轉為側臥依偎，一掌穩托孕腹，改以綿長溫柔的緩抽細碾反覆磨過軟點。`,
          `顧念懷中孕脈珍貴，${topName}細心托起愛侶一條長腿並擁於側畔，改作極盡輕緩而深沉的細磨慢頂，溫存卻勾魂。`
        ])
      : chosenStageMove;
    const leadStroke = pickFreshVariant("2p_stroke_lead", [
      `緊密相連間，${topName}緩抽重頂帶出微翻嫩壁與黏膩水聲。`,
      `待兩人呼吸漸合，${topName}抽出大半復又深沉沒入，帶起一片羞恥黏滑的「噗嗤」水音。`,
      `腰胯漸起節奏，${topName}每一下進出皆擦過滾燙褶皺，將清亮春汁搗成滿腿濕亮水光。`
    ]);
    paragraphs.push(
      `${leadStroke}${npc.name}眼尾水光晃動，細語破碎：${npcDialog}${p.name}心口一燙低回：${playerReply}${moveBit}${posProse}${themeProse}${physProse}${lewdProse}`
    );

    // Paragraph 5: Escalation, Sweat, Explicit Vocalizations & Climax Buildup
    const intenseMoan = isRoughMode
      ? pickFreshVariant("2p_moan_rough", [
          `「啊嗯……太快了……受不了了……唔啊……頂得太深……慢些……啊啊——」`,
          `「唔啊……別撞那裡……要壞掉了……好脹好燙……慢、慢些……嗯啊啊——」`,
          `「啊……太重了……腰軟得撐不住……唔嗯……不要只磨那點……啊啊——」`
        ])
      : pickFreshVariant("2p_moan_gentle", [
          `「嗯啊……那裡……別總頂那裡……好脹……唔嗯……再深一點……啊……」`,
          `「唔……好燙……裡頭都要化了……抱緊我……啊嗯……再快些……嗯啊……」`,
          `「啊嗯……別停……磨到心尖上了……眼淚要出來了……唔啊……好喜歡……」`
        ]);
    const buildupPara = pickFreshVariant("2p_buildup", [
      `律動愈發緊密，帳內唯餘喘息、肌膚拍擊與壓不住的嬌軟浪吟。${intenseMoan}甜啞叫床伴哭腔灑落枕畔，${bottomName}眼底迷離，汗濕指尖在${topName}背脊劃出淡紅抓痕，薄汗滾落鎖骨與相連腿心。情潮陡攀絕頂——柔嫩內壁化作滾燙絲絨急促痙攣緊絞，${topName}粗喘難抑；懷中${bottomName}眼前白光閃爍、前端溢滿清液，雪頸無力後仰。`,
      `滿室紅燭彷彿都隨這場狂潮搖曳不止，清脆肉體撞擊混著泥濘水聲叩響夜色。${intenseMoan}帶著微顫泣音的叫床徹底點燃慾火，${bottomName}雙頰泛起瀲灩潮紅，修長雙腿失控死死盤住愛侶勁腰，晶瑩汗珠沿胸膛滾進交合深處。極樂懸崖就在眼前——幽徑滾燙收縮成一圈圈緊箍絞吸，逼得${topName}額角青筋直跳，身下人更是呼吸斷續、前端艷紅溢露。`,
      `沉香早被濃郁麝氣與熱汗蒸騰蓋過，疾驟而精準的深處碾磨直教人神魂飄搖。${intenseMoan}柔膩高亢的呻吟碎在枕邊，${bottomName}十指無助抓皺猩紅蜀錦，細膩腰腹隨著每一記重頂泛起戰慄雪浪。臨界絕頂驟然逼近——腹內嫩肉瘋狂抽搐吞咬不放，${topName}眼尾赤紅喘息如雷；懷裡${bottomName}雙眸泛起朦朧水光，整具玉軀繃成隨時將斷的月牙。`
    ]);
    paragraphs.push(buildupPara);

    // Paragraph 6: Mutual Climax & Deep Internal Ejaculation
    const climaxYuanyang = ft.topLosesYuanyang
      ? pickFreshVariant("2p_climax_yy", [
          `致命絞吸令${topName}積蘊半生的純粹元陽如熔金決堤迸發，他低哼著鎖緊愛侶頂入最深，將滾燙初泄元陽一波波全數澆灌進痙攣腹腔。`,
          `那股抽魂奪魄的瘋狂絞緊徹底引爆${topName}守持多年的清純元陽，他沙啞低喘著死扣細腰狠埋到底，把生平頭一遭滾沸濃精盡數灌入溫熱深處。`
        ])
      : pickFreshVariant("2p_climax_exp", [
          `緊密絞吸沖垮了${topName}最後自持，他沙啞低哼著扣緊細腰深埋到底，滾燙濃精隨猛烈脈動一股股傾瀉進溫熱深處，燙得${bottomName}發出幾近昏厥的銷魂吟哦。`,
          `滾燙內壁連番痙攣吸吮終教${topName}再難忍耐，他仰頭滾出一聲壓抑暗啞的低吼，鐵臂鎖緊懷中玉軀頂至盡頭，將積蓄已久的灼熱白濁一波接一波全數射入最深腹心。`,
          `致命快意衝上天靈，${topName}伏身咬住愛侶汗濕肩頭沉腰抵死最深，伴著劇烈抖動將濃稠滾燙的愛液毫無保留地傾瀉灌滿整條幽徑，燙得懷中人小腹一陣陣軟顫失神。`
        ]);
    const climaxLead = pickFreshVariant("2p_climax_lead", [
      `「啊——！不行了……要去了……好燙……嗯啊啊——！」${bottomName}玉軀劇烈弓起、腳趾緊繃，在一聲甜膩泣吟裡率先登頂！前端抖動噴出數股清白熱液濺滿彼此胸腹，體內深處隨高潮瘋狂絞咬。`,
      `「唔啊啊——！太深了……受不了了……要、要出來了……啊——！」${bottomName}仰起雪白脖頸漏出長長一聲帶哭腔的絕頂浪吟，雙腿發軟抽搐著攀上雲端，前端顫抖噴灑出股股熾白愛液染亮小腹，幽穴緊跟著一陣陣猛烈吸吮。`,
      `「嗯啊——！別再磨那裡……去了……好燙好滿……啊啊——！」${bottomName}眼底漫開耀眼白光，十指緊緊扣住愛侶汗濕肩背渾身弓顫登頂，前端連連吐出清白濃稠濁液濺落彼此鎖骨與腹肌，內壁痙攣絞得密不透風。`
    ]);
    paragraphs.push(
      `${climaxLead}${climaxYuanyang}兩具汗濕軀體在餘韻裡緊擁輕顫，唇瓣久久相依。`
    );

    // Paragraph 7: Semen Outflow Visuals + Haitang Romantic Aftercare & Conception Epilogue
    const redVisual = ft.bottomLosesChuzi
      ? pickFreshVariant("2p_out_cz", [
          `伴著輕軟「啵」響，紅腫難合的幽口湧出混著淡粉落紅的乳白濃精，沿白皙大腿內側蜿蜒滑落錦被。`,
          `隨著一聲濕軟輕響，被初破疼愛得紅腫微張的處子穴口兜不住滿腹白濁，乳白濃精裹著數絲艷麗淡粉落紅緩緩淌落白皙腿根。`
        ])
      : pickFreshVariant("2p_out_exp", [
          `伴著清晰水聲，紅腫微張的穴口兜不住過滿熱液，乳白濃精一縷縷滑落泛紅腿根，與胸腹白濁梅印織就香艷春景。`,
          `伴著濕滑微響，充血柔嫩的幽口微張輕顫、再盛不住灌得過滿的炙熱濃精，乳白濁液沿雪白腿縫緩緩淌下，沾亮凌亂錦褥與斑駁吻痕。`,
          `退離瞬間帶出一聲曖昧「啵」響，濃稠乳白精液自紅腫難合的穴口一縷縷湧落腿心，與散佈鎖骨胸腹的熾白愛液、暗紅梅印交織得香艷無邊。`
        ]);
    const pctText = Math.round(pregChance * 100);
    const firstNightTag = anyFirstNight
      ? `【初夜締結 · ${ft.topLosesYuanyang && ft.bottomLosesChuzi ? "元陽處子雙交" : (ft.bottomLosesChuzi ? `${bottomName}初破處子` : `${topName}初泄元陽`)}】`
      : "";
    const lustTag = lustSurge ? "【春心銷魂倍增】" : "";
    let epiEnd = "";
    if (conceived) {
      const targetWho = receiverIsPlayer ? `${p.name}（你自己）` : npc.name;
      epiEnd = `這場深情內射之中（機率 ${pctText}%${usedFertility ? "，麒麟送子湯加持" : ""}${anyFirstNight ? "，先天胎象 +4" : ""}），異瞳新脈已悄然在${targetWho}腹中落地生根！`;
    } else if (receiverPregnant) {
      epiEnd = `溫掌輕覆微隆孕腹哄眠至安穩入夢。（${sceneKey === "drunk" ? "孕期微醺，胎象 -4" : "輕憐護脈，胎象 +2"}。）`;
    } else if (receiverOverAge) {
      epiEnd = `歲月醇情勝卻年少，兩人十指相扣安然入眠。（${bottomName}已過適孕之齡。）`;
    } else if (usedContraceptive) {
      epiEnd = `又親手吹涼一碗玉露避子湯細餵入唇，相擁安眠。（已避子，受孕機率 0%。）`;
    } else {
      epiEnd = `兩人貼著微燙臉頰枕畔私語，在沉香餘韻裡相擁入夢。（被內射方${bottomName}，受孕判定 ${pctText}%，暫未受孕。）`;
    }
    const aftercareBit = pickFreshVariant("2p_aftercare", [
      `許久之後喘息才漸漸平復，${topName}俯身溫柔吻去${bottomName}額際汗濕碎髮與眼尾殘淚，戀戀不捨地緩緩退開身軀。${redVisual}${firstNightTag}${lustTag}事後他赤足取來溫水軟帕，極盡輕柔地替昏昏欲睡的愛侶拭淨腿間滑落的殘精與滿身香汗，再將人嚴實裹進鬆暖雲錦被中細哄。`,
      `狂亂心跳在紅燭餘光裡慢慢歸於安寧，${topName}細細親吻過愛侶泛紅眼尾與汗濕肩頭，方才緩緩撤出溫熱深處。${redVisual}${firstNightTag}${lustTag}隨後他披衣下榻端來溫水與素淨絲帕，小心翼翼清理過柔嫩腿心與滿身春痕，又換上乾燥軟褥將人緊擁入懷。`,
      `漫室沉香與麝息久久不散，${topName}低頭吻乾${bottomName}微紅頰畔的淚水，戀戀不捨地自仍輕輕收縮的秘境裡退身。${redVisual}${firstNightTag}${lustTag}他親手絞熱溫水錦帕替軟癱床間的心上人拭去遍體白濁與薄汗，拉過繡錦暖被將兩具溫熱身軀嚴實相擁。`
    ]);
    paragraphs.push(`${aftercareBit}${epiEnd}`);

    return {
      title: `${receiverPregnant && !anyFirstNight ? "孕期溫存 · 輕憐蜜愛" : sc.title} · ${p.name} × ${npc.name}`,
      cg: sceneKey === "wedding" ? CG_BANNERS.wedding_banquet : (sceneKey === "spring" ? CG_BANNERS.spring : (sceneKey === "study_desk" ? CG_BANNERS.study : (sceneKey === "pavilion_rain" || sceneKey === "brothel" ? CG_BANNERS.secret_pavilion : CG_BANNERS.chamber))),
      paragraphs
    };
  }

  // Haitang romantic multi-partner (3P / 4P) intimacy narrative (~2,000 chars) with multi-variant freshness per formation
  // Supports all 4 formations: all_bottom, all_top, versatile, share_consort
  function buildNpIntimacyStory({
    state, partners, formation, topNpcs, bottomNpcs, sceneKey, relic,
    usedAphrodisiac, usedFertility, usedContraceptive,
    conceivedRecords, anyReceiverPregnant, anyFirstNight, firstTimeSummary,
    lustSurge, allSpouses, sharedConsorts = [], otherTops = [], playerAlsoTops = false, playerAlsoBottoms = false,
    npPlayThemeId = "np_classic", npPositionObj = null
  }) {
    const p = state.player;
    const season = state.date.season;
    const envDesc = pick(SEASON_ENV[season] || SEASON_ENV["秋"]);
    const pNames = partners.map(n => n.name);
    const totalCount = partners.length + 1;
    const groupLabel = totalCount >= 4 ? "四人同衾" : "三人同衾";
    const partnerJoin = pNames.join("、");
    const pA = partners[0];
    const pB = partners[1];
    const pC = partners[2] || null;
    const vA = getVoice(pA.personality);
    const vB = getVoice(pB.personality);
    const vC = pC ? getVoice(pC.personality) : null;
    const isRough = !anyReceiverPregnant && (sceneKey === "aphrodisiac" || sceneKey === "drunk");
    const isShareConsort = formation === "share_consort" && sharedConsorts.length > 0 && otherTops.length > 0;
    const scLead = isShareConsort ? sharedConsorts[0] : null;
    const scSecond = isShareConsort && sharedConsorts[1] ? sharedConsorts[1] : null;
    const otLead = isShareConsort ? otherTops[0] : null;
    const otSecond = isShareConsort && otherTops[1] ? otherTops[1] : null;
    const scTitle = scLead ? (scLead.isSpouse ? "正室" : "側君") : "伴侶";

    const topLead = (topNpcs && topNpcs[0]) || pA;
    const topSecond = (topNpcs && topNpcs[1]) || (formation === "all_bottom" ? pB : null);
    const topThird = (topNpcs && topNpcs[2]) || null;
    const botLead = (bottomNpcs && bottomNpcs[0]) || pA;
    const botSecond = (bottomNpcs && bottomNpcs[1]) || (formation === "all_top" ? pB : null);
    const botThird = (bottomNpcs && bottomNpcs[2]) || null;

    const sceneCfg = {
      chamber: {
        title: allSpouses ? `紅帳共歡 · ${groupLabel}` : `錦帳承歡 · ${groupLabel}`,
        cg: CG_BANNERS.np_chamber,
        opens: [
          `紫檀拔步大床垂落重重緋色鮫綃紗帳，銅鶴香爐細吐溫軟沉香，紅燭流光將寬榻映得旖旎如夢。${envDesc}今宵${p.name}與${partnerJoin}共${totalCount}道修長俊逸的身影同入一帳，衣香與微燙體息在寂靜裡漸漸升溫，低眉對視間春火暗燃。`,
          `深院暖閣門扉輕掩，四盞宮紗蓮燈透過緋帳染暖大紅雲錦，案畔銀炭將寒意驅散殆盡。${envDesc}${p.name}與${partnerJoin}共${totalCount}人並肩落座雕花寬榻，衣袖交錯間茶香與體溫悄悄升騰，幾雙暗湧春潮的眸光在燭影裡難分難捨。`,
          `重重紅綾帳幔隨夜風泛起柔和波紋，博山爐內龍涎合歡煙氣緩緩漫開，將偌大寢殿烘成一隅銷魂方寸。${envDesc}${p.name}置身於${partnerJoin}之間，${totalCount}道起伏心跳在靜夜中愈貼愈近，笑語漸歇而呼吸漸沉。`
        ]
      },
      spring: {
        title: `湯池共浴 · ${groupLabel}`,
        cg: CG_BANNERS.spring,
        opens: [
          `白玉暖閣大湯池蒸騰雪白水霧，紅梅花瓣在溫熱泉波間輕浮。${envDesc}宮燈透過霧氣映出朦朧金暈，${p.name}被${partnerJoin}簇擁在碧水中央，水珠順著緊實鎖骨與窄腰滾落，冷夜熱泉交織出無限纏綿。`,
          `漢白玉暖泉氤氳著草木藥香，水霧將四周素紗垂簾浸得濕軟迷離。${envDesc}${p.name}與${partnerJoin}卸去外袍同浴一池，水波晃動間赤裸肩臂與長腿屢屢相擦，燙得連微涼夜風都吹不散滿池翻湧的春火。`
        ]
      },
      drunk: {
        title: `醉夜同衾 · ${groupLabel}`,
        cg: CG_BANNERS.np_chamber,
        opens: [
          `幾壇陳釀會稽花雕把滿閣燻得酒香四溢，${p.name}與${partnerJoin}眼尾皆染上抹不去的桃花醉色。${envDesc}平日裡的清貴克制早被烈酒燒盡，幾人半擁半扶跌進鋪著猩紅蜀錦的寬大軟榻，滾燙酒氣交纏難分。`,
          `夜宴殘酒猶溫，白玉杯盞在紫檀案上斜傾出一片琥珀流光，醇厚梨花釀令滿室醺暖。${envDesc}${p.name}與${partnerJoin}借著七分酒意笑擁入帳，彼此呼吸裡盡是清甜酒香，眼底藏不住的傾慕頓時化作燎原烈焰。`
        ]
      },
      study_desk: {
        title: `書齋秘歡 · ${groupLabel}`,
        cg: CG_BANNERS.study,
        opens: [
          `書齋四壁書卷生香，松墨微涼與暖燭暗影浮動案畔。${envDesc}夜漏深沉、木閂悄落，${p.name}與${partnerJoin}擠在黃花梨書案與羅漢榻之間，幾雙灼熱眸光在微敞衣襟間流連，斯文墨香反化作最勾魂的禁忌催情。`,
          `藏書軒內孤燈搖曳，端硯裡新磨松煙散著淡淡清苦，幾幅詩箋猶鋪在寬大書案之上。${envDesc}隨著門扉落鎖，${p.name}與${partnerJoin}將端肅禮數拋諸腦後，在滿室翰墨書香裡貼耳低笑、衣衫漸鬆。`
        ]
      },
      pavilion_rain: {
        title: `聽雨共枕 · ${groupLabel}`,
        cg: CG_BANNERS.secret_pavilion,
        opens: [
          `簷外細雨叩打芭蕉青瓦，臨水軒閣內織金錦簾重垂、炭盆烘暖如春。${envDesc}${p.name}與${partnerJoin}相擁偎在一處避寒，雨聲溫柔遮掩了衣帶滑落與細碎低喘，很快便將涼夜燒作春潮翻湧的溫柔鄉。`,
          `夜雨連綿成簾，水閣竹窗外煙波浩渺，窗內卻暖燭高燃、酒香浮動。${envDesc}${p.name}被${partnerJoin}圍擁於寬大雕花美人靠間，窗外雨珠越急，帳內緊貼的肌膚便越燙，將整個寒夜烘得溫柔靡麗。`
        ]
      },
      wedding: {
        title: `錦帳合歡 · ${groupLabel}`,
        cg: CG_BANNERS.wedding_banquet,
        opens: [
          `龍鳳喜燭高燃、大紅百子錦被鋪滿寬榻，滿室蘇合香與合巹酒甜潤動人。${envDesc}${p.name}與${partnerJoin}同為一家至親良緣，今宵不必分院獨守，十指相扣於流金燭影下，願將滿門同心的濃情盡數交付。`,
          `大紅鴛鴦喜帳垂滿流金穗子，案頭合巹金杯映出幾道相視含笑的俊逸身影。${envDesc}今宵佳期難得，${p.name}與${partnerJoin}卸去繁縟禮冠並坐喜床，同心相守的深情在紅燭溫光裡悄然升溫成最炙熱的依戀。`
        ]
      },
      aphrodisiac: {
        title: `醉春迷香 · ${groupLabel}`,
        cg: CG_BANNERS.np_chamber,
        opens: [
          `博山爐裡合歡醉春散嫋嫋生煙，甜暖異香鑽入肺腑，把四肢百骸燒得又軟又燙。${envDesc}${p.name}與${partnerJoin}雙頰皆泛起極艷春紅、眸底水光瀲灩，秘香催動下卸盡心防，只願將彼此徹底揉進骨血。`,
          `一縷甜膩迷離的綺羅春煙繞帳不散，血脈裡彷彿點燃了無數細碎星火，連輕輕吐氣都帶著灼人熱浪。${envDesc}${p.name}與${partnerJoin}眼尾盡染桃花潮紅，再按捺不住藥韻催發的空虛渴求，轉瞬擁作滾燙一團。`
        ]
      }
    };
    const sc = sceneCfg[sceneKey] || sceneCfg.chamber;
    const chosenOpen = pickFreshVariant(`np_open_${sceneKey}`, sc.opens);
    const paragraphs = [];

    // Paragraph 1: Haitang multi-partner setting + layered emotional monologue (~260 chars)
    const formationMind = isShareConsort
      ? pickFreshVariant("np_mind_share", [
          `${p.name}輕撫懷中${scTitle}「${scLead.name}」發燙的臉頰，眼底既有縱容又燃暗火——看著心愛之人於自己首肯與低哄下，被同樣信賴深愛的「${otLead.name}${otSecond ? `、${otSecond.name}` : ""}」灼熱鎖定、耳尖紅透卻乖順點頭的嬌艷神態，佔有與隱秘戰慄頓時沸騰；懷裡${scLead.name}既覺羞恥指顫，又在夫主不離身的溫吻裡湧起安心與潮熱。`,
          `${p.name}擁緊耳根滴血的${scTitle}「${scLead.name}」低聲哄慰，胸口翻湧著說不出的炙熱與自豪——親眼見證摯愛伴侶與信賴的「${otLead.name}${otSecond ? `、${otSecond.name}` : ""}」在自己臂彎裡卸下拘謹、漸漸交融，那份縱容與暗妒交織的快感直竄心尖；而${scLead.name}感受到身後夫主穩實心跳，滿腔羞赧很快化作了甘願沉淪的春水。`
        ])
      : (formation === "all_bottom"
        ? pickFreshVariant("np_mind_allbot", [
            `${p.name}倚在錦枕間望著步步逼近的${partnerJoin}，心頭泛起令人暈眩的悸動——平日各自孤傲的男兒今宵竟為自己收起鋒芒、同入一帳，被多雙灼熱目光同時包裹的羞赧與被偏愛佔有的隱秘雀躍交織，小腹深處悄然泛起酸軟熱意；${pA.name}與${pB.name}${pC ? `、${pC.name}` : ""}眼神暗較勁卻默契十足，誓要將懷中異瞳奇葩寵得離不開半分。`,
            `被${partnerJoin}左右環擁於猩紅錦枕中央，${p.name}長睫微顫、連耳尖都燙得發紅——這些在九州呼風喚雨的俊彥此刻眼裡唯餘自己一人，既怕招架不住幾重滾燙情潮，又為這份無可取代的偏寵而骨縫發軟；${pA.name}與${pB.name}${pC ? `、${pC.name}` : ""}交換一記默契眼神，皆決意今夜輪番將心上人伺候得魂飛天外。`
          ])
        : (formation === "all_top"
          ? pickFreshVariant("np_mind_alltop", [
              `${p.name}垂眸望著錦褥間並肩依偎、眼波流轉的${partnerJoin}，胸臆間湧上溫柔憐惜與熾烈佔有——幾位絕色男兒願在彼此眼前卸下傲骨展露柔軟，將一身風華與真心全數交付，他暗誓今夜定要雨露均霑、細心照顧每個人呼吸與顫慄；懷中幾人既為同場袒露情慾而耳根透紅，又暗藏幾分可愛爭寵，只盼討得家主滿腔歡心。`,
              `紅燭流光之下，${partnerJoin}衣衫微鬆地依偎身畔，眸底滿是壓不住的期盼與深情依戀。${p.name}心口一熱，指腹輪流輕撫過幾張絕色俊顏與微燙耳垂——這份並肩相守、毫無芥蒂的真情在亂世裡何其難得，教他血脈奔湧只想把每個人都深深疼進骨血；懷中幾人彼此相視耳紅，卻又爭先貼近家主滾燙掌心索要第一枚熱吻。`
            ])
          : pickFreshVariant("np_mind_vers", [
              `${p.name}置身於${partnerJoin}之間，前後左右盡是熟悉滾燙的體溫與急促交錯的呼吸——既眷戀身後${topLead.name}寬闊胸膛牢牢擁緊填滿帶來的戰慄安全感，又抗拒不了懷前${botLead.name}眼尾含春、雙頰飛紅的溫軟索吻，既想做掌控春潮的執燈人、又甘願化作懷中銷魂的承歡者，僅存的清淺羞意在唇齒相觸的剎那盡化漫天星火。`,
              `紅帳方寸裡前後俱是滾燙胸膛與交織急喘，${p.name}被夾在${topLead.name}與${botLead.name}${pC ? `、${pC.name}` : ""}之間只覺魂魄輕飄、連指尖都微微發麻——既按捺不住想俯身徹底佔有懷中柔暖佳人的炙熱衝動，又難抑對身後強勢擁抱與深埋貫穿的隱秘渴慕，雙重情潮在耳畔呢喃與溫熱吐息裡同時點燃，教人徹底沉溺其中。`
            ])));
    paragraphs.push(`${chosenOpen}${formationMind}`);

    // Paragraph 2: Disrobing, multi-hand caresses, relic & finger opening (~265 chars)
    const thirdTouch = pC ? `一旁的${pC.name}亦貼近身側，溫熱唇掌沿腰窩與大腿內側游走愛撫，` : "";
    const relicBit = relic
      ? `案頭秘器「${relic.name}」更被取入帳中，冰溫交替沿敏感處打轉挑弄，激出陣陣甜軟輕喘。`
      : pickFreshVariant("np_oil", [
          `溫熱玉蘭潤肌脂抹上修長指節，借著漸濃春澤展開細緻開拓。`,
          `清冽沉水香露油在掌心搓暖，滑膩脂香隨指尖揉進緊實股縫。`
        ]);
    let prepDetail = "";
    if (isShareConsort) {
      prepDetail = pickFreshVariant("np_prep_share", [
        `${p.name}將${scLead.name}擁靠胸膛輕吻鬢角，溫柔托開微微打顫的玉腿；${otLead.name}跪俯身前先虔誠吻過大腿內側，再以沾滿香膏的手指從一指加至三指輕柔抽插撐開，指腹精準擦過腹內紅心，激得${scLead.name}在夫主懷裡軟腰嗚咽、清液微溢。`,
        `${p.name}自背後緊抱發抖的${scLead.name}吻撫發紅耳垂並柔聲引導，${otLead.name}單膝跪入腿間，指節蘸滿暖油由一指添作三指在濕熱秘徑間打轉開拓，故意曲指輕刮敏感軟肉，弄得${scLead.name}腳尖蜷縮、在夫主掌心淌出晶瑩春汁。`
      ]);
    } else if (formation === "all_bottom") {
      prepDetail = pickFreshVariant("np_prep_allbot", [
        `${topLead.name}分開${p.name}修長雙腿，指腹沾膏自一指添作三指溫柔撐開按揉紅心；${topSecond ? `${topSecond.name}俯身深吻唇舌並握住前端同步套弄，` : ""}${pC && topThird ? `${topThird.name}則在身側輕撚胸前紅櫻，` : ""}多處並進直弄得${p.name}小腹微縮、濕軟幽口水光瀲灩。`,
        `${topLead.name}托起${p.name}打顫膝彎，三根蘸油修指深入緊緻幽處來回勾刮敏感紅心，水聲清脆可聞；${topSecond ? `${topSecond.name}貼在耳側低哄並細細舔咬鎖骨紅櫻，` : ""}${pC && topThird ? `${topThird.name}同時輕撫平坦小腹與腿根，` : ""}直教${p.name}腰眼酥麻、渾身泛潮。`
      ]);
    } else if (formation === "all_top") {
      prepDetail = pickFreshVariant("np_prep_alltop", [
        `${p.name}跪於${partnerJoin}之間雙手齊出，左右指節蘸滿香膏同時探進${botLead.name}與${botSecond.name}濕軟秘處細細開拓按壓，指腹刻意曲起精準擦過腹內敏感紅心${botThird ? `，再攬過雙頰潮紅的${botThird.name}一併愛撫` : ""}；幾人隔著家主滾燙胸膛十指相扣、彼此聽著對方的細碎水聲與輕吟，羞赧共鳴讓花穴皆變得滑熱難耐。`,
        `${p.name}含笑擁著左右佳人，兩手蘸足溫熱香露同步沒入${botLead.name}與${botSecond.name}幽濕褶皺間旋揉刮弄紅心，直弄得兩人纖腰微弓、腳背繃直${botThird ? `，又俯唇吻撫依偎在側的${botThird.name}` : ""}；彼此清脆的水聲與壓抑輕喘在耳邊響成一片，羞得幾人雙腿愈張愈開、主動蹭向家主掌心。`
      ]);
    } else {
      prepDetail = pickFreshVariant("np_prep_vers", [
        `${topLead.name}從背後緊擁${p.name}，修長三指沾膏在後方秘徑耐心撐開刮蹭紅心，直逗得${p.name}腰眼發麻低喘跌進${botLead.name}懷中；${p.name}強忍身後湧上的酥麻熱浪，亦俯首吻著${botLead.name}耳根探指開拓並反覆按揉深處軟點${pC ? `，身側${pC.name}則交替吻撫鎖骨與紅櫻` : ""}，前後雙向挑逗將滿室春潮推至沸點。`,
        `${topLead.name}貼緊${p.name}汗濕雪背用沾滿香膏的手指在後處反覆撐壓抽送，細膩刮擦逼得${p.name}吐息發燙、眼尾浸霧，急切俯身回吻${botLead.name}並探進三指細揉開其濕軟幽口${pC ? `，${pC.name}更在身側流連撫過兩人起伏腰腹` : ""}，連環挑弄令滿帳沉香與春澤幾乎沸騰。`
      ]);
    }
    const disrobeLead = pickFreshVariant("np_disrobe", [
      `衣帶接連墜落，玄錦外袍與素白中衣散落榻畔，幾具泛著溫潤羊脂玉光的男兒身軀在紅燭流光下赤誠相貼。${pA.name}率先俯身覆上微涼薄唇深吮勾纏，靈舌追逐間牽出晶瑩銀絲；${pB.name}已自另一側貼緊，溫濕唇瓣沿敏感耳垂、凸起喉結與精巧鎖骨細細啃咬流連，在雪膚上綻出一連串深紅梅痕，${thirdTouch}多雙帶著微涼薄繭的滾燙大掌同時在起伏胸膛、纖韌腰窩與渾圓雪臀間揉捏愛撫，前胸後背盡是令人無處遁逃的炙熱溫存，喘息聲此起彼落、指尖早染上濕滑薄汗。`,
      `玉扣輕響解開，層層羅衫錦袍褪落雕花踏腳，紅燭流光映亮幾道修長俊逸、泛著細密薄汗的赤裸輪廓。${pA.name}扣住下頷強勢渡入綿長熱吻，濕軟舌尖反覆舔吮直吻得呼吸失序；${pB.name}則順著修長頸線一路吻向鎖骨與挺立紅櫻輕咬揉撚，留下一朵朵瀲灩緋紅梅印，${thirdTouch}幾隻滾燙掌心交錯游走於胸腹、脊溝與雪白腿根，四面八方湧來的愛撫將每一寸肌膚都點燃得微顫發紅，滿帳急喘交織難分。`
    ]);
    paragraphs.push(`${disrobeLead}${relicBit}${prepDetail}`);

    // Paragraph 3: Core Multi-Partner Penetration — Concrete Top Inserting + Bottom Being Inserted Sensations (~340 chars)
    const firstBit = anyFirstNight
      ? `今夜更有珍貴初夜落紅締結，破開青澀關隘時的細銳酸脹與素白錦褥間綻開的點點淡紅，令這場群歡添了刻骨銘心的鄭重與迷狂。`
      : "";
    if (isShareConsort) {
      paragraphs.push(pickFreshVariant("np_pen_share", [
        `得${p.name}溫柔點頭首肯，${otLead.name}深吸一口氣，雙掌托起${scLead.name}白皙修長的雙腿大開架上勁瘦腰側，扶著青筋隱現、滾燙如鐵的昂揚沉腰破開濕軟褶皺一寸寸深埋到底！${firstBit}剛一沒入，層層炙熱柔嫩的內壁便如活物般密不透風絞纏吸吮，那份夾雜著禁忌背德與無邊溫潤的銷魂觸感沿腰眼直衝天靈，逼得${otLead.name}額角滲汗滾出低啞悶哼；靠在夫主胸膛裡的${scLead.name}渾身劇震、雙臂無助反勾住${p.name}脖頸，清晰體會著陌生炙熱的粗實存在如何將秘境撐至極限，頂端重碾敏感紅心時眼尾頓時飆出清淚。${playerAlsoTops ? `待${otLead.name}刻意退開露出亮澤微張的嫣紅幽口，血脈僨張的${p.name}旋即接手挺入那條剛被暖熱撐開的濕滑深處，微醋與極致佔有快意交織翻湧，雙重熾熱頂弄惹得${scLead.name}${scSecond ? `與${scSecond.name}` : ""}雙腿軟顫、淚光瀲灩。` : `一旁${p.name}憐愛地吻去愛侶眼角細淚，親手托穩他隨撞擊搖晃的細腰${playerAlsoBottoms ? `，隨即也被${otSecond ? otSecond.name : otLead.name}壓入錦枕深埋佔有` : ""}，旖旎春景盡收眼底。`}`,
        `在${p.name}耳畔輕哄與縱容目光裡，${otLead.name}眸色暗紅如焰，雙手扣緊${scLead.name}汗濕膝彎將修長玉腿大幅分開，抵住泛潮幽口沉腰破開緊緻軟肉毫無保留地直入最深！${firstBit}炙熱絲絨般的嫩壁頓時從四面八方死死箍緊吸附，每一次抽送都帶出驚人彈性與滾燙水聲，爽得${otLead.name}指尖深陷入微紅腿肉；背靠家主溫熱懷抱的${scLead.name}咬緊下唇卻壓不住顫慄，清晰感受著另一位男子粗燙硬挺將腹腔撐滿頂實的沉墜酥麻，頂端每刮過敏感紅心便淚濕眼睫。${playerAlsoTops ? `見愛侶柔穴被暖得濕軟微張，按捺不住的${p.name}很快接過懷中人挺身埋入那處濕滑深淵，親身體會被暖熱過卻仍緊咬不放的極致快慰，直弄得${scLead.name}${scSecond ? `與${scSecond.name}` : ""}媚喘連連。` : `${p.name}則吻著愛侶泛紅耳廓並輕撫其微抖前胸${playerAlsoBottoms ? `，旋即亦被${otSecond ? otSecond.name : otLead.name}擁倒在旁深埋承歡` : ""}，滿帳春意靡麗無雙。`}`
      ]));
    } else if (formation === "all_bottom") {
      paragraphs.push(pickFreshVariant("np_pen_allbot", [
        `待幽口被開拓得濕軟滾燙、難耐地輕輕翕動，${topLead.name}率先托起${p.name}修長玉腿架上勁瘦腰側，扶著青筋隱現、滾燙如鐵的硬挺沉腰一寸寸沒入最深處！${firstBit}柔滑熾熱的層層嫩肉瞬間從四面八方密不透風箍緊吸附，每推進一分皆伴著驚人彈性與滾燙脈動，爽得${topLead.name}喉結劇動滾出暗啞低哼；而身下承歡的${p.name}更清晰體會著灼熱碩大將自己撐滿填實的沉墜酸脹，頂端精準擦過腹內敏感紅心時一道白熾電流驟然竄遍四肢。待${topLead.name}刻意緩緩抽離帶出紅潤濕澤，眼底燃火的${topSecond.name}立刻俯身接手長驅直入——鑽進剛被暖熱開拓卻仍緊緊絞吸的滑嫩秘境，微妒與征服快意令他脊骨發麻；連續承受截然不同溫度與力道的${p.name}眼尾浸淚、腳趾緊蜷，前頭還遭${topLead.name}${topThird ? `與${topThird.name}` : ""}交替吻撫胸口與紅櫻，徹底融化在滾燙春潮裡。`,
        `見家主雙頰飛紅、濕軟幽口正微微張合索求，${topLead.name}率先扣住細腰將${p.name}抱上錦枕，扶著脹痛炙熱的硬挺貼著柔嫩褶皺磨蹭兩下，隨即沉腰一挺到底！${firstBit}滾燙緊緻的軟肉立刻活物般層層絞咬吸吮，酸爽沿尾椎直衝腦際，逼得${topLead.name}仰頸低喘、汗珠滑落鎖骨；${p.name}渾身如過電流般軟顫，清晰感覺到粗長灼熱的輪廓撐開每一寸壁壘直撞腹內紅心，神魂驟然飄散。待${topLead.name}稍退露出亮澤艷紅的秘口，早已眼紅的${topSecond.name}旋即俯身頂替深埋——感受著被前人暖濕開拓卻依然緊緊箍吸的銷魂幽徑，他啞聲加力狠磨敏感軟點；${p.name}連番承受不同節奏的深處填滿，上身又被${topLead.name}${topThird ? `與${topThird.name}` : ""}密密實實吻抱愛撫，十指揪緊錦單直覺整個人都快化成春水。`
      ]));
    } else if (formation === "all_top") {
      paragraphs.push(pickFreshVariant("np_pen_alltop", [
        `見懷中幾位佳人俱已雙頰飛紅、濕軟難耐，${p.name}眸光幽深灼亮，先攬過喘息最急的${botLead.name}抬起一條白皙修長的玉腿，沉腰將脹痛炙熱的硬挺穩穩破開層層褶皺埋入緊緻深處！${firstBit}柔嫩內壁隨對方細微戰慄一圈圈死死箍緊吸附，黏膩水聲與直透脊髓的酸爽惹得${p.name}低喘不止，而${botLead.name}只覺小腹被貫穿撐滿、手指無助揪緊身側${botSecond.name}的臂彎。隨後${p.name}含笑緩緩抽身，趁滾燙餘熱未散轉身壓上仰頸相迎的${botSecond.name}一寸寸深深沒入——由嬌軟緊窒轉入溫潤柔韌的雙重包覆與吸吮輪番沖刷感官，令${p.name}血脈僨張，而終盼得家主填滿的${botSecond.name}亦仰起雪頸發出銷魂長吟${botThird ? `；緊接著${p.name}再攬過眼波含春的${botThird.name}一併破關深埋，滿帳春畫艷極一時` : ""}。`,
        `紅燭照亮身畔幾雙含春祈求的眸子，${p.name}溫柔低笑，先將細腰發顫的${botLead.name}抵入錦枕、分開修長雪腿沉腰一寸寸頂進溫熱腹心！${firstBit}密不透風的絲絨內壁瞬間緊密絞纏搏動，爽得${p.name}額角沁出薄汗，身下的${botLead.name}清晰感受著家主粗熱存在把深處填得酸脹發麻，眼尾泛霧地抓緊了身旁${botSecond.name}的手掌。片刻後${p.name}帶出滿腿亮澤春液轉身覆上早等得焦渴的${botSecond.name}，毫不留情長驅直入其濕滑幽處——截然不同卻同樣銷魂的緊緻吞咬輪番包裹炙熱硬挺，令${p.name}低哼連連，而終於被填實的${botSecond.name}亦軟腰哭喘、淚光閃動${botThird ? `；旋即${p.name}又將雙頰酡紅的${botThird.name}抱坐懷中深埋雨露，幾人交疊承歡美艷無雙` : ""}。`
      ]));
    } else {
      paragraphs.push(pickFreshVariant("np_pen_vers", [
        `情火燃至極處，眾人默契無間地擺開最令血脈僨張的相擁姿態——${botLead.name}雙膝跪伏錦枕間微塌細腰，${p.name}俯身覆上其光潔雪背，扶著自己滾燙昂揚緩緩破開濕軟幽口深埋到底；與此同時，${topLead.name}自後方貼緊${p.name}汗濕腰線，將同樣粗熱的硬挺齊根沒入他水光瀲灩的後穴！${firstBit}前後同時貫穿相連的滅頂衝擊如驚雷炸開——居中的${p.name}前方被${botLead.name}濕緊嫩壁密密絞吸，後方又遭${topLead.name}沉重深頂隔著腸壁一波波撞擊最要命的敏感紅心，每一下後方推進更推著自己腰胯不由自主撞入${botLead.name}更深處；身後${topLead.name}感受著懷中人因前後夾擊瘋狂收縮的滾燙內壁爽得額角青筋微跳，而前方${botLead.name}則承受疊加雙重力道的狂猛深埋，直覺白熾電流沖腦，三道心跳徹底合拍共振${pC ? `，身側${pC.name}亦在輪換間吻撫切入，四具汗濕玉體交融無間` : ""}。`,
        `滿室春火焚盡最後矜持，幾人緊緊相貼合為一體——${botLead.name}仰臥猩紅錦褥大張玉腿迎上，${p.name}覆身壓落、扶著炙熱男根破開濕滑褶皺毫無保留地深埋入懷中人腹心；幾乎同一瞬，身後的${topLead.name}托起${p.name}繃緊的雪臀，將滾燙如鐵的硬挺沿著早已軟化泛潮的幽口齊根貫入！${firstBit}前後雙重連通的極致衝擊令三人齊聲失神低吟——${p.name}前端被${botLead.name}溫熱緊緻的柔肉死死咬吸，後處卻被${topLead.name}每記深頂重重壓碾紅心並連帶著撞進懷裡更深；${topLead.name}因懷中人前後受激劇烈絞緊的密道爽得喘息如雷，而懷中${botLead.name}承受加倍沉重貫穿直覺眼前發白、哭喘難抑${pC ? `，一旁${pC.name}亦流連親吻交接其中，四人纏綿渾然一體` : ""}。`
      ]));
    }

    // Paragraph 4: Multi-voice Dialogue, Explicit Moans + NP Formation/Theme/Physiology/Lewdness (~290 chars)
    const lineA = (isShareConsort ? (otherTops.some(x => x.id === pA.id) ? pick(vA.topSpeak) : pick(vA.bottomSpeak)) : ((formation === "all_bottom" || (formation === "versatile" && topLead.id === pA.id)) ? pick(vA.topSpeak) : pick(vA.bottomSpeak)));
    const lineB = (isShareConsort ? (otherTops.some(x => x.id === pB.id) ? pick(vB.topSpeak) : pick(vB.bottomSpeak)) : ((formation === "all_bottom" || (formation === "versatile" && topLead.id === pB.id)) ? pick(vB.topSpeak) : pick(vB.bottomSpeak)));
    const lineC = vC ? (isShareConsort ? (otherTops.some(x => x.id === pC.id) ? pick(vC.topSpeak) : pick(vC.bottomSpeak)) : ((formation === "all_bottom" || (formation === "versatile" && topNpcs.some(x => x.id === pC.id))) ? pick(vC.topSpeak) : pick(vC.bottomSpeak))) : "";
    const moanExchange = isShareConsort
      ? pickFreshVariant("np_moan_share", [
          `「唔啊……家主……${otLead.name}頂得太深了……好脹好燙……啊嗯——」${scLead.name}面染胭脂、攀緊${p.name}肩頭溢出甜軟泣吟。${p.name}吻去淚珠低哄：「莫怕，乖乖受著。」${otLead.name}眼尾赤紅低語：${otherTops[0].id === pA.id ? lineA : lineB}${scLead.name}迷離輕喚：${scLead.id === pA.id ? lineA : lineB}${lineC ? `一旁${pC.name}亦啞聲附和：${lineC}` : ""}`,
          `「啊嗯……別、別那樣看著我……${otLead.name}慢些……家主抱緊我……唔啊——」${scLead.name}眼睫浸淚，在夫主視線與深處碾磨雙重羞恥裡軟腰顫喘。${p.name}含笑吻住泛紅耳垂：「乖，裡頭這樣會吸人。」${otLead.name}沙啞接道：${otherTops[0].id === pA.id ? lineA : lineB}${scLead.name}破碎回道：${scLead.id === pA.id ? lineA : lineB}${lineC ? `${pC.name}輕笑低語：${lineC}` : ""}`
        ])
      : (formation === "all_bottom"
        ? pickFreshVariant("np_moan_allbot", [
            `「唔啊……${topLead.name}慢些……${topSecond.name}別咬那裡……兩個都好燙……啊嗯——」${p.name}眼尾墜淚，軟糯叫床聲灑落枕畔。${pA.name}啞聲低笑：${lineA}${pB.name}輕咬耳垂呢喃：${lineB}${lineC ? `${pC.name}溫熱喘息接道：${lineC}` : ""}`,
            `「嗯啊……別一起欺負人……太滿了……腰、腰撐不住了……唔啊啊——」${p.name}汗濕青絲黏在緋紅頰畔，嬌啞浪吟一聲高過一聲。${pA.name}俯耳低語：${lineA}${pB.name}吻過鎖骨沙啞低哄：${lineB}${lineC ? `${pC.name}亦柔聲附和：${lineC}` : ""}`
          ])
        : (formation === "all_top"
          ? pickFreshVariant("np_moan_alltop", [
              `「啊嗯……家主……別只顧著他……我這兒也好空……輕、輕些……啊——」${botLead.name}與${botSecond.name}浪吟此起彼落。${pA.name}攀緊汗濕肩背哭喘：${lineA}${pB.name}眼波迷離迎腰呢喃：${lineB}${lineC ? `${pC.name}眼尾泛紅輕哼：${lineC}` : ""}`,
              `「唔……家主偏心……再深一點……啊嗯……裡頭好燙好酸……別停——」${botLead.name}與${botSecond.name}爭寵般的甜啞呻吟在帳底交錯迴盪。${pA.name}眼底浸霧低語：${lineA}${pB.name}拉住家主衣腕軟喚：${lineB}${lineC ? `${pC.name}泛紅眼角輕語：${lineC}` : ""}`
            ])
          : pickFreshVariant("np_moan_vers", [
              `「啊嗯……前頭好緊、後頭也頂得太深了……唔啊啊……慢些……要瘋了——」${p.name}仰起雪頸漏出破碎媚喘。身後${pA.name}貼耳低語：${lineA}懷裡${pB.name}顫抖泣回：${lineB}${lineC ? `${pC.name}亦溫柔附和：${lineC}` : ""}`,
              `「唔啊……別、別同時夾著磨……前頭要化了、後頭也受不住……嗯啊啊——」${p.name}淚光迷離地夾在兩股熾熱之間失聲浪吟。身畔${pA.name}啞聲低笑：${lineA}${pB.name}攀緊肩頭喘息回應：${lineB}${lineC ? `${pC.name}低吻耳側呢喃：${lineC}` : ""}`
            ])));
    const npPrimaryBot = isShareConsort ? scLead : (formation === "all_bottom" ? p : (formation === "all_top" ? botLead : p));
    const npPrimaryTop = isShareConsort ? otLead : (formation === "all_top" ? p : topLead);
    const npFormBlock = buildNpThemeAndPositionProse(npPositionObj, npPlayThemeId, p, partners, formation, topNpcs || [], bottomNpcs || [], sharedConsorts, otherTops);
    const npLewdBlock = buildLewdReactionProse(npPrimaryTop, npPrimaryBot, npPrimaryTop?.name || p.name, npPrimaryBot?.name || p.name, false);
    const npPhysBlock = buildPhysiologyProse(npPrimaryTop?.name || p.name, npPrimaryBot?.name || p.name, npPrimaryBot, false, npPrimaryTop);
    const rhythmLead = anyReceiverPregnant
      ? `因顧念帳中有孕玉軀，眾人默契改採安穩側臥依偎，一手穩托孕腹、以深沉溫存的緩抽細碾反覆磨過敏感紅心。`
      : (isRough
        ? `${usedAphrodisiac ? "合歡迷香" : "陳釀酒勁"}燒盡克制，眾人交替易姿、大開大合地疾驟深頂，水聲與肌膚拍擊響徹紅帳。`
        : pickFreshVariant("np_rhythm", [
            `眾人默契漸深，修長玉軀在猩紅蜀錦間流暢易姿，沉香與薄汗蒸騰滿室。`,
            `隨著喘息漸趨同步，幾具汗濕玉體流轉易位、輪番深磨，紅帳金鉤叮噹震響不停。`
          ]));
    paragraphs.push(`${moanExchange}${rhythmLead}${npFormBlock}${npPhysBlock}${npLewdBlock}`);

    // Paragraph 5: Coiling Multi-Partner Climax Tension (~250 chars)
    paragraphs.push(pickFreshVariant("np_buildup", [
      `連綿不絕的深處碾磨終於將滿帳熾熱情潮推上臨界巔峰！每一次進出皆彷彿擦過點燃的火摺子，濕熱幽穴變得滾燙無比，柔嫩內壁不再規律舒張，而是化作無數道絲絨熱環一陣陣急促痙攣絞咬，死死箍住深埋其中的炙熱男根不放。眾人額角俱已滲滿細密熱汗、太陽穴突突直跳，下腹積蓄已久的滾燙精元翻江倒海般湧動欲裂；承歡之處更早攀至極限，前端溢滿晶瑩愛液在緊貼摩擦的小腹間拖曳出一片濕亮水光，雪白脖頸無力後仰成脆弱動人的弧度，每一口呼吸皆碎成止不住的甜啞哭吟，滿室紅燭彷彿都隨這場群歡的滾燙浪潮輕輕震顫。`,
      `此起彼伏的肌膚拍擊與泥濘水聲越演越烈，整方拔步大床彷彿化作沸騰春海！幽深花徑早已炙熱如火、隨著疾驟深頂劇烈抽搐絞吸，將深埋其中的每寸硬挺密密實實吸附住不肯放行。幾道修長俊逸的身軀汗光粼粼，粗重喘息混著甜膩帶泣音的叫床在紅帳間撞出驚心動魄的回音；承歡者眼尾通紅失焦、潔白腳背繃直發顫，前端溢出的清亮愛液擦亮彼此起伏胸腹，而強勢衝刺的攻方亦早被這股銷魂入骨的緊熱絞得理智崩塌，滅頂極樂一觸即發！`,
      `香煙與濃郁麝息在緋色羅帳間濃得化不開，無間歇的輪番深頂與多手愛撫徹底沖垮了所有克制防線！濕軟秘處滾燙收縮成無數道緊密熱渦瘋狂吞吐，每一次重碾敏感紅心都炸開漫天白熾星火。眾人汗濕青絲糾纏於枕畔，喉間滾出的低啞喘哼與高亢破碎的甜軟泣吟交織成最靡麗的春宵樂章；小腹深處翻湧的精元脹痛欲裂，身下玉軀則繃成隨時崩斷的雪弓、十指深抓錦褥，整座暖閣都在沸騰情潮裡劇烈搖曳。`
    ]));

    // Paragraph 6: Synchronized Multi-Partner Climaxes & Deep Internal Creampie (~300 chars)
    let climaxPara = "";
    if (isShareConsort) {
      climaxPara = pickFreshVariant("np_climax_share", [
        `「啊啊——！家主……他、他射進來了……好燙……滿了……唔啊啊——！」在${otLead.name}如疾風驟雨般的最後數十下深頂碾磨裡，${scLead.name}渾身劇烈弓成顫抖雪弧，雙腿緊勾窄腰、前端抽動噴出數股清白熱液濺滿自己平坦小腹與${p.name}相貼胸口！體內隨即展開排山倒海的瘋狂絞吸，徹底榨乾${otLead.name}最後自持——他仰頭滾出極致沙啞的低吼，死按汗濕細腰狠頂至最深最軟之處，滾燙濃稠的精液一股接一股毫無保留地全數灌進家主心愛${scTitle}腹腔深處！${otSecond ? `早已按捺不住的${otSecond.name}旋即俯身接替頂入，將第二輪灼熱白濁層層傾瀉進去！` : ""}${playerAlsoTops ? `親眼目睹這幕香艷絕倫的內射景象，${p.name}亦熱血沸騰至極點，隨即壓上深埋，伴著低沉饜足的喘息將滾燙濃精一併注入${scSecond ? `${scSecond.name}與${scLead.name}` : scLead.name}深處！` : `目睹心愛之人在自己懷抱裡被他人徹底灌滿顫抖失神，${p.name}亦在滅頂感官裡低吟釋放，滾燙濁液灑落彼此緊貼的小腹之間！`}`,
        `「唔啊啊——！不要看……裡頭太滿了……家主……要去了……啊——！」${scLead.name}攀緊夫主肩頸爆出帶著極致羞恥與銷魂的絕頂高吟，修長玉軀劇烈抽搐、前端連噴數股熾白愛液染亮彼此汗濕胸腹！痙攣瘋狂絞緊的嫩壁瞬間引爆${otLead.name}積蓄已久的熔岩，他眼尾發紅低哼著扣死圓臀深埋盡頭，將滾沸濃精一波波傾瀉進最深處澆得愛侶軟暈失神！${otSecond ? `緊守一旁的${otSecond.name}隨即無縫銜接深頂，把又一輪灼熱濃濁灌滿腹心！` : ""}${playerAlsoTops ? `血脈沸騰的${p.name}立刻擁住癱軟愛侶壓上深埋，在溫熱滑膩的雙重絞吸裡低喘釋放，將自己的濃精一併澆灌進${scSecond ? `${scSecond.name}與${scLead.name}` : scLead.name}體內！` : `看著懷中摯愛被徹底填滿的絕艷模樣，${p.name}亦失控低喘泄出灼熱白濁濺滿兩人緊貼腰腹！`}`
      ]);
    } else if (formation === "all_bottom") {
      climaxPara = pickFreshVariant("np_climax_allbot", [
        `「啊——！不行了……太深了……要、要去了……好燙……唔啊啊——！」${p.name}渾身劇烈弓起、潔白腳趾緊緊繃直，在前後左右齊齊湧來的滅頂快感中率先發出一聲拔高綿長、甜膩帶哭腔的絕頂浪吟！前端劇烈抖動著噴灑出數股熾白滾燙濁液，稀稀落落濺滿起伏不定的平坦小腹與猩紅錦被；體內深處更隨高潮瘋狂絞緊吸吮，徹底擊潰了身旁摯愛的最後防線！${topLead.name}喉間滾出低沉壓抑的長哼，死死掐緊汗濕細腰狠頂進最深處，滾燙濃精隨劇烈脈動一股接一股盡數傾瀉灌入炙熱腹腔；未待餘韻平息，早已瀕臨爆發的${topSecond.name}${topThird ? `與${topThird.name}` : ""}立刻接力深埋，伴著粗啞喘息將積蓄已久的灼熱白濁層層疊疊盡數灌滿，直把小腹深處澆得發漲發燙、逼得他渾身抽搐幾欲暈厥雲端！`,
        `「唔啊啊——！受不了了……要被頂壞了……好燙好滿……啊——！」${p.name}仰起汗濕雪頸爆出直透心脾的絕頂哭吟，雙眼浸滿水霧泛開白光，前端劇烈抽動吐出股股熾白愛液濺亮自己鎖骨與小腹！那陣近乎吞魂噬骨的瘋狂絞咬徹底炸開${topLead.name}最後防線，他咬住愛侶肩頭啞聲低吼著狠埋到底，把滾燙濃稠的愛液毫無保留全數灌進腹腔深處！尚不等那陣滾沸熱浪平歇，雙目灼紅的${topSecond.name}${topThird ? `與${topThird.name}` : ""}旋即輪番擠入濕滑泥濘的秘境最深，低喘著將灼熱濃精一波接一波澆滿整條幽徑，把懷中異瞳家主徹底推上失神抽搐的極樂巔峰！`
      ]);
    } else if (formation === "all_top") {
      climaxPara = pickFreshVariant("np_climax_alltop", [
        `「啊嗯——！家主……好燙……不行了……要去了……嗯啊啊——！」在${p.name}精準綿密的深處重頂下，${botLead.name}與${botSecond.name}${botThird ? `、${botThird.name}` : ""}相繼到達崩潰極限，雙眸迷離泛白、接連爆出此起彼落的絕頂高吟！幾人前端齊齊劇烈抖動噴灑出熾白愛液，稀稀落落濺滿彼此緊貼起伏的胸腹與腿根，濕熱花穴更瘋狂收縮絞咬！那股近乎榨乾魂魄的致命吸吮瞬間引爆${p.name}下腹熔岩，他發出一聲低沉暗啞、滿含饜足的長吟，雙掌緊扣汗濕細腰猛力深埋，隨即分批將積蓄充盈的灼熱濃精一波波盡數傾瀉灌進${partnerJoin}痙攣不止的腹腔最深處，惹得懷中幾人同時弓腰泣顫、癱軟於滿帳春潮！`,
        `「唔啊啊——！家主射進來……好脹……受不住了……啊——！」連番雨露深頂終於同時擊潰了${botLead.name}與${botSecond.name}${botThird ? `、${botThird.name}` : ""}的防線，甜啞綿長的浪吟在紅帳間此起彼落炸響！幾道修長雪軀接連弓起震顫，前端抽搐噴出熾白濁液交錯染亮彼此胸膛與錦褥，緊窒秘徑隨之展開令人瘋狂的痙攣絞吸！${p.name}只覺脊骨酥麻直衝天靈，低啞長哼著雙手並用扣牢懷中細腰狠狠頂至盡頭，將滿腔滾沸濃精輪番分注進${partnerJoin}溫熱深處，直燙得幾位絕色佳人雙眼失焦、攀緊家主懷抱泣喘顫抖不止！`
      ]);
    } else {
      climaxPara = pickFreshVariant("np_climax_vers", [
        `「啊啊——！前頭、後頭一起……好燙……受不了了……要去了……唔啊啊——！」前後夾擊的滅頂刺激終於沖垮了所有人的理智防線！懷前${botLead.name}率先渾身弓起、在一聲甜軟哭吟裡泄出股股白濁，緊縮痙攣的濕熱嫩壁如鐵鉗般死死絞住${p.name}；與此同時，身後${topLead.name}受懷中${p.name}後穴瘋狂收縮絞吸所逼，仰頭粗喘著鐵臂鎖腰頂至最深盡頭，將滾燙濃稠的精液一股接一股全數灌進${p.name}最深腹腔！灼熱白濁狠狠澆上腸壁敏感處的剎那，${p.name}眼前炸開漫天耀眼白光，銷魂長吟著猛力挺腰，將自己同樣滾燙充盈的濃精全數射進前方${botLead.name}顫抖收縮的體內！${pC ? `一旁的${pC.name}亦在擁吻戰慄間迎來高潮釋放，白濁灑落幾人汗濕胸腹！` : ""}前後同泄、交融無間的極樂浪潮令眾人久久擁顫，心跳如雷緊貼共鳴。`,
        `「唔啊啊——！夾得太緊了……前後都要融化了……來了……啊——！」連通一體的狂猛律動把帳中幾人同時推上崩潰懸崖！前方的${botLead.name}先一步淚眼迷離地弓腰高吟，前端噴灑出熾白熱液同時內壁瘋狂收縮吞咬住${p.name}；後處承受著雙重震盪與致命絞吸的${topLead.name}隨即失控低吼，鐵掌箍緊${p.name}汗濕胯骨頂至最深腹心，將滾燙白濁一波波盡數射滿其幽穴！灼熱濃精激得${p.name}渾身過電般劇烈抽搐，一聲拔高浪吟裡狠狠深頂入懷前${botLead.name}最軟處，把積蓄已久的熾熱濃精毫無保留澆灌進去！${pC ? `身側${pC.name}亦於緊擁深吻中同時登頂釋放，濃濁染亮幾具交疊玉體！` : ""}三四具灼熱身軀在極致共鳴裡久久輕顫相依。`
      ]);
    }
    paragraphs.push(climaxPara);

    // Paragraph 7: Post-Climax Overflowing Semen Visuals & Haitang Tableau (~230 chars)
    const outflowTarget = isShareConsort
      ? `${sharedConsorts.map(x => x.name).join("、")}${playerAlsoBottoms ? `與${p.name}` : ""}`
      : (formation === "all_bottom" ? p.name : (formation === "all_top" ? partnerJoin : `${p.name}與${botLead.name}`));
    paragraphs.push(pickFreshVariant("np_outflow", [
      `許久之後，狂風驟雨般的急促喘息才緩緩平息。眾人戀戀不捨退開緊密相連的玉體，伴著幾聲清晰濕滑的「啵」響，那道早已充血紅腫、一時難以合攏的柔嫩幽口頓時再也兜不住灌得過滿的濃稠熱液——乳白滾燙的白濁頓時一縷接一縷緩緩湧流出來${anyFirstNight ? "，其間還夾雜著幾絲動人淡粉的初夜落紅" : ""}，順著${outflowTarget}白皙微顫的腿根與大腿內側蜿蜒滑落，滴落在凌亂猩紅蜀錦上洇開大片濕亮水漬。流金燭影下，幾具修長俊美的身軀處處烙著深淺紅梅吻痕、香汗與晶瑩白濁，濃郁麝香混著沉煙瀰漫滿閣，美得驚心動魄。`,
      `漫長餘韻在紅帳裡緩緩漾開，幾人互相吻乾額角薄汗後才不捨抽離深埋之處。清脆曖昧的水聲接連響起，紅腫微張、猶自輕輕抽動的幽穴根本兜不住多輪澆灌的滾燙濃精——大片乳白黏稠濁液頓時「汩汩」湧溢而出${anyFirstNight ? "，更裹著幾點嬌艷動人的淡粉落紅" : ""}，順著${outflowTarget}泛紅微顫的腿縫淌下浸濕大紅錦褥。橘紅燭光描摹著滿榻交疊的修長玉體，鎖骨紅痕、胸腹白濁與汗濕青絲織成一幅穠艷無雙的春宵圖卷。`,
      `狂亂心跳良久才漸漸平復，眾人依依不捨鬆開緊貼交融的軀體。伴著濕軟「啵」響，被輪番疼愛得嬌紅微腫的秘口再也盛不住滿腹炙熱白濁，濃稠乳白精液一縷接一縷蜿蜒流出${anyFirstNight ? "，夾雜著數絲極艷的初夜淡紅" : ""}，沿著${outflowTarget}潔白修長的大腿內側緩緩滑落，將凌亂錦被染得水光淋漓。暖燭搖曳之下，幾具俊美身軀俱遍佈斑駁梅印、細汗與晶瑩白濁，麝息混著沉水冷香縈繞不絕，香艷得令整室春光生輝。`
    ]));

    // Paragraph 8: Tender Group Aftercare & Exact Pregnancy Epilogue (~190 chars)
    const firstTag = anyFirstNight && firstTimeSummary ? `【初夜落紅 · ${firstTimeSummary}】` : "";
    const lustTag = lustSurge ? "【春心銷魂倍增】" : "";
    let epilogueTail = "";
    if (conceivedRecords && conceivedRecords.length > 0) {
      const cDesc = conceivedRecords.map(r => `${r.carrierName}（生父：${r.fatherName}）`).join("、");
      epilogueTail = `就在這場熱烈交融的深處內射裡${usedFertility ? "（得麒麟送子湯加持）" : ""}，喜結珠胎：${cDesc}成功受孕，十月後必將為${state.clanName}再添異瞳麟兒！`;
    } else if (anyReceiverPregnant) {
      epilogueTail = `（因帳內已有孕身，今宵格外輕柔護胎，胎象平穩無虞。）`;
    } else if (usedContraceptive) {
      epilogueTail = `（事後已細心服下玉露避子湯，本次受孕機率 0%，盡興溫存而無後顧。）`;
    } else {
      epilogueTail = `（今夜濃情蜜意雖暫未結成珠胎，唯餘滿室餘溫與更勝往昔的深情羈絆。）`;
    }
    const npAfter = pickFreshVariant("np_aftercare", [
      `【帳底溫存 · 暖帕善後】餘韻漸歇，最先緩過氣來的人赤足下榻端來溫水與柔軟錦帕，幾人彼此幫著細細擦淨腿間猶自滑落的殘精與滿身香汗，換去微濕錦單，重新擠進乾燥鬆暖的雲錦大被裡頭靠頭依偎相擁。流金紅燭漸短，${p.name}被${partnerJoin}溫暖結實的臂彎左右環抱，聽著身畔此起彼落的輕軟笑語與安穩呼吸，只覺亂世風雨再大，也抵不過此刻滿室溫香軟玉、同心相守的愜意。`,
      `【帳底溫存 · 並枕同眠】更深露重，暖閣內卻溫馨如春。先緩過神來的人披衣取來熱水與素淨絲巾，大家笑語輕聲地替彼此拭去腿心滑落的殘精與胸腹汗漬，重新鋪好乾淨軟褥後擠進寬大錦被緊緊依偎。${p.name}被${partnerJoin}溫熱懷抱團團圍攏，額頭與指尖不時傳來溫存輕吻，紅燭映著幾張饜足含笑的俊顏，歲月靜好莫過於此。`
    ]);
    paragraphs.push(`${firstTag}${lustTag}${npAfter}${epilogueTail}`);

    return {
      title: `${isShareConsort ? `共寵內室 · ${groupLabel}` : sc.title} · ${p.name} × ${partnerJoin}`,
      cg: sc.cg,
      paragraphs
    };
  }

  // Haitang romantic 2P narrative for secret internal clan affairs (~1,500 chars) with multi-variant freshness
  function buildInternalAffairIntimacyStory({
    state, actorA, actorB, labelA, labelB, pairKind, topObj, bottomObj,
    topLosesYuanyang, bottomLosesChuzi, conceived, pregChance, receiverPregnant, receiverOverAge
  }) {
    const season = state.date.season;
    const envDesc = pick(SEASON_ENV[season] || SEASON_ENV["秋"]);
    const vTop = getVoice(topObj.personality || "溫潤腹黑");
    const vBot = getVoice(bottomObj.personality || "沉穩儒雅");
    const topName = topObj.name;
    const botName = bottomObj.name;
    const anyFirstNight = !!(topLosesYuanyang || bottomLosesChuzi);
    const paragraphs = [];

    const venueMap = {
      retainer_consort: {
        title: `深院暗情 · ${topName} × ${botName}`,
        cg: CG_BANNERS.secret_pavilion,
        opens: [
          `三更梆子掠過${state.clanName}青磚高牆，臨池偏閣僅亮一盞紅紗角燈，窗外修竹將影跡投上緋色鮫綃。${envDesc}誰料門閂反鎖的錦榻上，${labelA}「${actorA.name}」竟與${labelB}「${actorB.name}」悄然私會，殘茶猶溫、沉香嫋嫋，壓抑多時的暗火在寂靜深院轟然燃起。`,
          `夜露打濕後宅荷塘曲橋，西側偏院暖閣只餘半截紅燭搖曳暗影，垂落珠簾將院外更聲盡數擋住。${envDesc}本該避嫌自守的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」此刻卻緊靠床帳相擁，急促吐息早已攪亂一室沉香。`
        ]
      },
      retainer_retainer: {
        title: `西廂私約 · ${topName} × ${botName}`,
        cg: CG_BANNERS.study,
        opens: [
          `夜深人靜，${state.clanName}西廂門客書齋透出一線暖橘燈影。${envDesc}同在幕府效命的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」反鎖木門、擁上羅漢榻，松煙墨香與窗外偶掠的燈籠光影，將這場高牆下的幽會烘得屏息戰慄。`,
          `深宵帳房對罷冊籍，西廂院裡萬籟俱寂，唯有窗紙映出兩道貼得極近的修長側影。${envDesc}平日並肩出謀的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」早撇開公文，在微涼書案與暖帳間卸下偽裝，暗燃的眷戀一發不可收拾。`
        ]
      },
      child_retainer: {
        title: `書齋秘戀 · ${topName} × ${botName}`,
        cg: CG_BANNERS.study,
        opens: [
          `暮色罩住藏書閣後靜思小軒，紅燭搖曳在未收的兵策詩卷畔。${envDesc}原是切磋問學的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」早擱下筆墨，倚在暖帳邊四目相對，白日長幼主從的分寸在滾燙呼吸間寸寸瓦解。`,
          `三更書閣孤燈如豆，案上攤著批註未完的經史詩卷，墨跡微濕猶散清香。${envDesc}平日端肅講學的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」屏退小廝反鎖軒門，屏風後貼耳相擁的身影早把師友禮法焚作滾燙暗火。`
        ]
      },
      child_consort: {
        title: `月下秘帳 · ${topName} × ${botName}`,
        cg: CG_BANNERS.secret_pavilion,
        opens: [
          `月色如霜灑落荷塘曲廊，偏院木門悄然掩合最後一線微光。${envDesc}本該恪守分寸的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」因連日詩酒投契暗生情愫，終在今夜越過深宅最隱秘的界線，每聽微風響動便抱得更緊。`,
          `梨花偏院幽深寂靜，月影透過雕花格子在青磚上落下一片斑駁銀霜。${envDesc}共處一門的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」早已在往來點滴間暗結心意，今夜紅紗帳落，禁忌與癡戀在咫尺心跳中猛烈翻湧。`
        ]
      },
      inlaw_retainer: {
        title: `偏閣幽會 · ${topName} × ${botName}`,
        cg: CG_BANNERS.secret_pavilion,
        opens: [
          `子時剛過，梨花偏閣裡燈影昏黃、銅爐細吐沉香。${envDesc}平日往來辦差的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」早於長夜暗通款曲，簾幕重垂之下，被禮法壓抑已久的思念終成決堤春潮。`,
          `深宅迴廊燈火漸稀，無人留意的東南暖閣裡卻早已熄去外燈、只留帳側一豆暖燭。${envDesc}素日以禮相待的${labelA}「${actorA.name}」與${labelB}「${actorB.name}」借著夜色悄然相赴密約，眉眼間壓了許久的暗火登時燎原。`
        ]
      }
    };
    const vc = venueMap[pairKind] || venueMap.retainer_consort;
    const chosenOpen = pickFreshVariant(`ia_open_${pairKind}`, vc.opens);

    // Paragraph 1: Atmospheric setting + condensed guilt/longing monologue
    const mindBit = pickFreshVariant("ia_mind", [
      `${botName}垂著微顫長睫，心底明知${state.clanName}高牆之內稍有風吹草動便會毀盡體面與前程，可深宅孤清裡積攢的柔情與此刻${topName}貼耳發燙的呼吸卻如絲線般將他牢牢捆住，平日壓在胸口的隱忍思念在昏黃燭影裡轟然翻湧，指尖終究無力抗拒地攥緊對方錦袖衣襟；俯身擁住他的${topName}亦深知此舉越矩逾禮、一旦敗露萬劫不復，眸底卻燃著壓抑多時的癡迷與心疼，只願今宵不顧一切把懷中這抹清絕溫香徹底揉進骨血。`,
      `一牆之外便是森嚴族規與人言可畏，${botName}心口既懸著隨時會被巡夜家丁撞破的極致戰慄，又在${topName}微涼指腹輕柔拂過唇瓣時徹底軟了防線，回想起長夜漫漫裡唯有眼前人曾細心寬慰孤清，終究微不可察地點頭迎上熱吻；把人嚴實圈進懷裡的${topName}暗嘆這段孽緣無從見光，卻偏偏割捨不下懷中這份真實滾燙的體溫與心跳，甘願冒天下之大不韙也要在今夜共沉春潮。`,
      `窗外稍有風吹竹影便令心跳漏拍，${botName}耳尖燒得滾燙卻逃不開這雙盛滿隱忍眷戀的深邃眼眸，深院高牆裡積壓多月的思慕與背德悸動在嫋嫋沉香間瘋狂滋長，連呼吸都變得又輕又燙；${topName}緊扣他微微發抖的指節貼向自己如雷心口，縱知深宅秘情如履薄冰、隨時可能招來家法斥責，今宵也只想在無人知曉的緋色暖帳裡徹底佔有眼前這位教他魂牽夢縈的人。`
    ]);
    paragraphs.push(`${chosenOpen}${mindBit}`);

    // Paragraph 2: Hushed disrobing, kisses, oil & finger opening
    const prepPara = pickFreshVariant("ia_prep", [
      `玉帶扣輕響落地，錦袍與素白中衣滑落肩頭，赤裸玉軀在昏黃紅燭下緊密相貼。${topName}扣住後腦重重覆上微涼薄唇，靈舌撬齒深吮至唇角拉出晶瑩銀絲，再沿泛紅耳垂、喉結、鎖骨與挺立紅櫻一路吻咬烙出點點梅痕。唯恐弄傷佳人，他摸出枕畔玉蘭潤肌脂蘸滿指節，輕分微微打顫的玉腿揉開羞澀入口，由一指溫柔添作三指在濕滑內壁間撐開抽送；當指腹刻意曲起擦過腹內微凸軟肉，${botName}如觸電流般弓起雪背、急忙捂唇忍住呼喊，眼尾早沁滿水光，幽道不住收縮泌出清亮愛液。`,
      `羅衫在急促推擁間滑落榻沿，雪白肩頸映著紅紗微光泛出細膩潤澤。${topName}怕驚動外院，俯身以滾燙深吻吞沒每一聲細喘，唇齒輾轉吮紅薄唇後一路吻至鎖骨與發挺茱萸細細啃咬，激得${botName}腰肢發軟、薄汗滲滿額際。隨即他蘸取溫熱桂花香膏抹上修長指尖，分開微顫腿根耐著性子自一指擴至三指深探按壓，指節故意刮過腹內柔嫩紅心，弄得懷中人急咬袖角壓抑嗚咽，狹窄秘徑很快湧出晶瑩春澤將手指濡得濕滑滾燙。`,
      `兩人屏息褪去累贅外袍，赤誠相擁時彼此肌膚燙得驚人。${topName}先輕柔吻乾對方微紅眼角，隨後強勢撬開唇齒攪纏深吮，滾燙掌心順著纖韌脊溝游走揉捏渾圓雪臀，再沿喉結與胸前紅櫻流連吮出緋紅印記。他摸過床頭玉露油潤滑修長指節，溫柔破開緊閉褶皺由淺入深撐開至三指反覆抽送，精準勾弄著體內那點酸軟凸起，逼得${botName}渾身輕顫、眼底漫上迷離水霧，緊窒幽口竟主動泛潮吞吐起溫熱指腹。`
    ]);
    paragraphs.push(prepPara);

    // Paragraph 3: Penetration — Concrete Top Inserting + Bottom Being Inserted Sensations
    const firstBit = anyFirstNight
      ? `今宵更是初夜落紅——破開青澀關隘的細銳酸脹與素白錦褥間綻開的淡粉殷紅，將這段深院秘情徹底烙入骨髓。`
      : "";
    const penPara = pickFreshVariant("ia_pen", [
      `見懷中人已軟成一灘春水，${topName}托起修長雙腿架上勁瘦腰側，扶著滾燙硬挺抵住濕滑褶皺，吻去眼角清淚後沉腰一寸寸穩健沒入到底！${firstBit}對挺入深處的${topName}而言，甫一破開緊窄門戶，絲絨般的滾燙軟肉便密不透風包裹絞緊，隨著身下人壓抑輕顫一圈圈主動吸附吞咬，背德戰慄與無邊溫潤直竄天靈，逼得他滾出低沉啞哼；而承受一切的${botName}十指死揪錦被，清晰體會著粗熱碩大將狹窄秘徑撐至極限的充實酸脹，每當滾燙頂端精準碾過體內敏感紅心，眼前便白光閃爍、理智在黏膩水聲裡徹底崩塌。`,
      `幽口早已濕軟微張、難耐翕動，${topName}撤回沾滿春液的手指，雙掌扣穩微顫臀瓣，將青筋隱現的炙熱昂揚對準嫣紅入口吻著耳尖緩緩挺身深埋！${firstBit}剛一進入，滾燙緊窒的層層嫩壁便如活物般緊緊絞纏吸吮，那份夾雜深宅偷歡刺痛感與極致溫軟的快意直衝脊髓，爽得${topName}額角滲汗、喉結滾動；身下承歡的${botName}仰起雪頸低抽涼氣，清晰感知著灼熱粗長如何撐開每寸軟肉直抵腹心，頂端一撞上敏感凸起便激得頭皮發麻、雙腿軟顫得連併攏的力氣都沒了。`,
      `見對方眼波瀲灩幾近融化，${topName}扶著滾燙如鐵的男根在濕熱褶皺間輕磨兩下，伴著兩人壓低喉音的同時長喘，沉腰破開緊緻軟肉毫無保留地全根埋入！${firstBit}${topName}只覺那處密徑炙熱得驚人，柔滑嫩肉死死箍住硬挺並隨呼吸劇烈脈動吸附，每一分推進都伴著銷魂入骨的緊繃阻力，惹得他眼尾發紅低喘不止；而被徹底填滿的${botName}雙臂無助反勾住對方肩背，充盈沉墜的脹感混著直透尾椎的酥麻電流一齊炸開，潔白腳趾在緋色被褥間緊緊蜷成一團。`
    ]);
    paragraphs.push(penPara);

    // Paragraph 4: Hushed Dialogue, Explicit Moans & Escalation
    const rhythmBit = receiverPregnant
      ? `縱使情潮滾沸，${topName}掌心觸及微隆孕腹仍立刻收力，細心墊高錦枕改為側臥輕擁，以綿長溫柔的緩抽細碾反覆磨過敏感紅心，反把酥麻拉得極盡銷魂。`
      : pickFreshVariant("ia_rhythm", [
          `慾火終焚盡最後克制，兩人在紅帳間變換仰躺與背後深抱，清脆拍擊混著泥濘水聲連綿迴盪，熱汗順著${topName}下頷砸落雪白胸腹，每一記重頂都撞得佳人浪吟連連。`,
          `深宅偷情的危險感將春火燒至極致，${topName}把人翻壓向雕花床柱自背後緊扣細腰急驟深撞，每一次進退皆帶起濕亮水光與壓抑喘息，汗濕背脊隨韻律起伏如雪浪。`,
          `怕聲響傳到廊外反教感官敏感十倍，${topName}折高修長玉腿覆身密貼深頂，鼻尖相抵聽著彼此失序心跳，在無聲重碾裡把懷中人逼得眼眶通紅、渾身發顫。`
        ]);
    const hushedMoan = pickFreshVariant("ia_moan", [
      `門外院落越靜，帳內低吟便越撩人心魄。「唔、唔啊……輕些……外頭似有人影……啊嗯……別頂那裡……太深了……要忍不住叫出來了……」${botName}眼尾嫣紅欲滴，一手抵著對方汗濕胸膛卻誠實地抬腰迎合，甜碎叫床全被吞進交纏濕吻裡。`,
      `越怕驚動更夫巡夜，隱秘刺激便越燒得人神魂顛倒。「啊嗯……慢些……隔牆有耳……唔……那處太酸了……別這樣磨……要、要哭出來了……」${botName}咬著微紅指節想壓低嗓音，卻仍在重頂下漏出一串甜糯帶哭腔的浪吟。`,
      `寂靜夜色放大了帳底每一道曖昧水聲與急促吐息。「唔啊……別、別撞那麼重……床榻在響……啊嗯……好滿好燙……受不了了……」${botName}泛著淚光的雙眸迷離望著眼前人，口裡軟聲求饒，腿心卻緊緊絞咬不肯放行。`
    ]);
    paragraphs.push(
      `${hushedMoan}${topName}緊扣滑膩細腰貼耳低哄：${pick(vTop.topSpeak)}${botName}勾緊勁腰泣喘回道：${pick(vBot.bottomSpeak)}${rhythmBit}`
    );

    // Paragraph 5: Coiling Climax & Dual Ejaculation
    const climaxPara = pickFreshVariant("ia_climax", [
      `積蓄到極限的情潮轟然決堤！濕熱腸壁變得滾燙似火、瘋狂痙攣絞咬，${botName}前端早已艷紅泌液，在相貼小腹間擦出濕亮水光。「啊嗯——！不行了……要去了……別射在裡頭……唔啊啊——好燙——！」在最後數十下又深又準的衝撞下，${botName}仰起雪頸壓低喉音爆出綿長絕頂泣吟，前端抽搐著噴出股股熾白濁液濺滿彼此胸腹！瘋狂絞緊的嫩壁瞬間榨乾${topName}克制，他鎖緊細腰狠狠埋至最深，啞聲低吼著將滾燙濃稠的精液一股接一股盡數傾瀉灌進腹腔深處，燙得懷中人雙眸失神、軟暈在滾燙懷抱裡。`,
      `連綿不絕的深處重碾終將兩人逼至極樂懸崖！幽穴燙得如沸水般一陣陣痙攣緊吸，${botName}滿臉飛紅、呼吸徹底亂作破碎哭喘：「唔啊啊——！頂到了……太深了……要去了……啊——！」雪白腰肢猛然弓起繃直，在滅頂白光裡率先登頂，前端抖動噴灑出數股清白熱液染濕彼此胸口與錦褥！體內驟然收緊的致命吞咬徹底擊潰${topName}防線，他俯身啃住肩頭悶哼一聲、將硬挺抵死最深腹心，積蓄已久的滾沸濃精一波波毫無保留全數澆灌進去，直把懷中人燙得抽搐失聲。`,
      `暗夜偷歡的張力在最後關頭炸成漫天星火！柔嫩內壁化作千萬道滾燙絲環瘋狂箍緊絞吸，${botName}前端溢滿晶瑩愛液、嗓音甜啞泣喚：「啊——！不行……快捂住我嘴……要出來了……好燙……唔嗯——！」${topName}覆唇接住那聲拔高浪吟，懷中人隨即渾身劇震噴出股股熾白濁液濺亮平坦小腹；緊隨而來的排山倒海絞吸瞬間榨空${topName}理智，他鐵箍般扣緊汗濕細腰狠頂盡頭，低啞喘息著將滾燙白濁全數傾瀉進痙攣腹腔，兩具灼熱玉體在暗影裡緊緊相擁顫抖。`
    ]);
    paragraphs.push(climaxPara);

    // Paragraph 6: Withdrawal Semen Outflow Visuals
    const outflowPara = pickFreshVariant("ia_outflow", [
      `許久後如雷心跳才漸漸平緩。${topName}溫柔吻去${botName}額際汗濕碎髮與眼尾細淚，戀戀不捨自緊咬不放的溫熱秘境裡緩緩退出。伴著清晰濕軟的「啵」聲，被疼愛得紅腫微張的柔嫩穴口頓時兜不住滿溢濃精——乳白滾燙的濁液一縷接一縷緩緩流淌而出${anyFirstNight ? "，還夾雜著幾絲鮮艷淡粉落紅" : ""}，順著白皙微顫的臀縫與修長大腿內側蜿蜒滑落，在猩紅蜀錦上暈開大片濕亮水痕。幽暗紅燭之下，兩人修長汗濕的玉體遍佈深淺紅梅吻痕、指印與晶瑩白濁，麝香混著殘煙旖旎得教人移不開目光。`,
      `狂潮退去後唯餘交錯輕喘在帳內起伏。${topName}細細親吻過愛侶發燙耳垂與微紅唇瓣，方才緩慢撤離那處猶自輕顫的濕熱秘穴。伴著曖昧「噗嗤」水音，充血紅腫、一時合不攏的幽口瞬間湧出過滿的炙熱濃精——乳白稠液蜿蜒淌下${anyFirstNight ? "，裹著幾點嬌艷淡粉落紅" : ""}，順著泛紅腿根滑過細膩腿肉滴落凌亂錦單。微弱燭影映照著滿身紅梅吻印、香汗與散落胸腹腿間的點點白濁，這場見不得光的深院春景偏偏香艷得驚心動魄。`,
      `良久之後急促呼吸漸漸回落，${topName}指腹戀戀不捨摩挲著懷中人泛紅頰畔，緩緩退開緊密交疊的身軀。清脆濕軟的「啵」聲響起，紅腫微張的柔嫩穴口再兜不住灌滿腹腔的灼熱精液，一縷接一縷乳白濃稠濁液緩緩溢流而出${anyFirstNight ? "，間雜著數絲動人初夜淡紅" : ""}，沿白皙打顫的大腿內側一路滑下浸濕素錦。紅紗帳底麝香濃郁，雪膚上斑駁指痕、吻印與晶瑩白濁交錯生輝，每一寸皆留著抵死纏綿過的滾燙證據。`
    ]);
    paragraphs.push(outflowPara);

    // Paragraph 7: Hurried Tender Aftercare & Conception Epilogue
    let epilogue = "";
    if (conceived) {
      epilogue = `誰也未料這場深院暗夜的滾燙內射竟暗結珠胎——${botName}已悄然懷上${topName}骨肉，日後必為${state.clanName}深宅添上最難言的波瀾。`;
    } else if (receiverPregnant) {
      epilogue = `（因懷中人本已有孕，今宵收斂力道未傷胎氣，胎象依舊平穩。）`;
    } else if (receiverOverAge) {
      epilogue = `（今夜雖抵死纏綿，因已逾適孕之齡並未成胎，唯將秘情深埋心底。）`;
    } else {
      epilogue = `（今夜深處內射暫未成胎，判定 ${Math.round((pregChance || 0) * 100)}%，然兩人早已在高牆下結下難捨情絲。）`;
    }
    const afterBit = pickFreshVariant("ia_after", [
      `【深院善後 · 悄然掩跡】更鼓近四更，兩人強撐發軟身子取溫水錦帕小心擦淨腿間猶自滲出的殘精與滿身香汗，細細換去沾濕的素錦床單、重整微亂衣袍與髮冠，唯恐在偏閣留下半分春色痕跡。臨別門扉前，${topName}仍難捨地反手將${botName}按在雕花門後交換一記綿長深吻，低約來日暗中相照，方躡足隱入夜色竹影。`,
      `【深院善後 · 掩袖歸去】窗外天色將曉未曉，${topName}親手絞暖濕帕細細替軟在錦枕間的${botName}拭淨腿心殘精與遍體香汗，又萬分妥帖地替他整理好中衣盤扣與領襟遮住鎖骨梅痕，把凌亂軟褥撫平如初。兩人額頭相抵低聲私語片刻，約定尋隙再赴秘約，隨後各整儀容趁曉霧未散悄然推門離閣。`,
      `【深院善後 · 暗藏春痕】遠處傳來五更雞鳴，兩人依依不捨起身共取溫水帕子細心擦去身畔白濁與濕痕，將滿榻凌亂錦褥與枕席一一收拾整齊，熄去暖燭掩去滿室麝香。推門前${topName}替${botName}攏緊微敞衣襟、指腹戀戀不捨輕觸其微腫薄唇，眼底情深難抑，終在清冷晨風裡悄然分途。`
    ]);
    paragraphs.push(`${afterBit}${epilogue}`);

    return {
      title: vc.title,
      cg: vc.cg,
      paragraphs
    };
  }

  // Interactive event when a married adult clan descendant falls for an eligible NPC and seeks to take a Side Consort
  function buildChildAutoSideConsortEvent(state, child, candNpc) {
    const clanNameOfCand = (state.clans.find(cl => cl.id === candNpc.clanId)?.name) || "州郡名門";
    const occName = (OCCUPATION_CATALOG[candNpc.occId]?.name || "名士").split("／")[0];
    const sideCount = (child.sideConsorts || []).length;
    return {
      id: "evt_child_side_consort",
      category: "romance",
      tone: "blessing",
      targetChildId: child.id,
      targetNpcId: candNpc.id,
      title: `族嗣納側 · ${child.name}欲納「${candNpc.name}」為側君`,
      cg: CG_BANNERS.wedding_banquet,
      desc: `第 ${child.generation} 代成年子弟「${child.name}」（現年 ${child.age} 歲，正室為「${child.spouseName}」）近日在外奔走歷練與詩酒雅集之際，與出身「${clanNameOfCand}」的${occName}「${candNpc.name}」（${candNpc.age} 歲 · ${candNpc.role}）一見傾心、情意相投。今晨「${child.name}」特赴正堂向家主叩請，言已與正室商妥，盼依世家舊禮納「${candNpc.name}」入府為側君（目前側君 ${sideCount}/2 位），替宗族開枝散葉。`,
      childSideContext: {
        childId: child.id,
        npcId: candNpc.id
      },
      choices: [
        {
          title: `【家主首肯 · 公中備銀 100 兩依禮操辦納側之儀】明媒下帖納「${candNpc.name}」入府，盡顯世家氣度`,
          meta: "耗銀 100 兩 · 100% · 子嗣親情 +4、聲望 +3、和睦 +5、對方宗族關係 +3（後代可再添庶脈孫輩）",
          prob: 100,
          costSilver: 100,
          action: "evt_csc_approve"
        },
        {
          title: `【允其自主簡儀納側 · 由${child.name}自籌私房備禮迎進側院】不費公中銀兩，成全後輩心意`,
          meta: "免費 · 100% · 完成納側 · 子嗣親情 +3、聲望 +4、對方宗族關係 +4",
          prob: 100,
          action: "evt_csc_autonom"
        },
        {
          title: `【恪守清簡家風 · 溫言勸勉專情正室、婉拒納側】令其收斂情思、以功業為重`,
          meta: "免費 · 100% · 清譽 +5、後宅和睦 +4、子嗣文才/計謀各 +1（子嗣親情微降 -3）",
          prob: 100,
          action: "evt_csc_reject"
        }
      ]
    };
  }

  // Interactive event when an adult clan descendant develops romantic interest in a kinsman from the protagonist's spouse/side-consort natal clan
  function buildChildInLawInterestEvent(state, child, anchorConsort, kinNpc, isForSide) {
    const anchorTitle = anchorConsort.isSpouse ? "正室" : "側君";
    const kinClanName = (state.clans.find(cl => cl.id === anchorConsort.clanId)?.name) || "姻親望族";
    const occName = (OCCUPATION_CATALOG[kinNpc.occId]?.name || "名門俊彥").split("／")[0];
    const matchLabel = isForSide ? "納為側君" : "迎娶為正室";
    const costSil = isForSide ? 100 : 150;
    return {
      id: "evt_child_inlaw_interest",
      category: "romance",
      tone: "blessing",
      targetChildId: child.id,
      targetNpcId: kinNpc.id,
      title: `親上加親 · ${child.name}傾心${anchorTitle}本家俊彥「${kinNpc.name}」`,
      cg: CG_BANNERS.garden_banquet,
      desc: `近日歲時往來賀節，第 ${child.generation} 代族中子弟「${child.name}」（${child.age} 歲 · ${child.role}）隨府中赴${anchorTitle}「${anchorConsort.name}」之本家宗族「${kinClanName}」拜會敘親，席間竟與${anchorConsort.name}的本家旁支俊彥「${kinNpc.name}」（${kinNpc.age} 歲 · ${occName} · ${kinNpc.role}）投契無間、彼此暗生傾慕！回府後「${child.name}」面帶緋紅向你傾訴心意，而「${anchorConsort.name}」聞訊亦含笑稱讚族弟品貌俱佳，若能親上加親${matchLabel}，實乃兩族美談。`,
      inLawContext: {
        childId: child.id,
        anchorNpcId: anchorConsort.id,
        kinNpcId: kinNpc.id,
        isForSide: !!isForSide
      },
      choices: [
        {
          title: `【親上加親 · 玉成良緣】備禮 ${costSil} 兩替「${child.name}」向「${kinClanName}」下聘${matchLabel}「${kinNpc.name}」`,
          meta: `耗銀 ${costSil} 兩 · 100% · 正式締結婚姻 · 「${kinClanName}」關係 +4、${anchorConsort.name}友誼 +3、聲望 +3、和睦 +3`,
          prob: 100,
          costSilver: costSil,
          action: "evt_cili_match"
        },
        {
          title: `【暫許往來 · 觀其品性】許二人書信雅聚往來，靜觀情誼日深再議婚期`,
          meta: `免費 · 100% · 記下傾心對象 · 「${kinClanName}」關係 +5、${anchorConsort.name}友誼 +4、子嗣魅力 +2、親情 +5`,
          prob: 100,
          action: "evt_cili_court"
        },
        {
          title: `【顧忌外戚勢重 · 溫言勸阻另擇名門】恐姻親勢力過於集中，勉勵子嗣另覓良配`,
          meta: "免費 · 100% · 清譽 +4、子嗣計謀 +1、朝廷忌憚 -3（該子與正側室微有失落）",
          prob: 100,
          action: "evt_cili_decline"
        }
      ]
    };
  }

  // Interactive event when two internal clan household members are discovered in a secret romantic entanglement
  function buildClanInternalAffairEvent(state, affair) {
    const p = state.player;
    const { actorA, actorB, labelA, labelB, pairKind, canJoinNp } = affair;
    const introMap = {
      retainer_consort: `夜深巡視後宅荷塘時，你遠遠見西側偏院暖閣燈影搖晃，推門縫一瞥，竟驚見府中${labelA}「${actorA.name}」與本該安歇內院的${labelB}「${actorB.name}」正在緋色帳前抵額低語、十指緊扣！兩人衣衫微敞、眼尾含春，顯然早已在深宅日久生情、暗通款曲，此刻正欲熄燈共赴錦床……`,
      retainer_retainer: `深夜查核帳房途經西廂門客院落，卻聞東側書齋裡傳出壓抑急促的喘息與低柔喚名。透過半掩雕花窗格望去，府中${labelA}「${actorA.name}」與${labelB}「${actorB.name}」竟早已反鎖門閂、在羅漢塌上擁作一團，衣帶半解、情火正熾……`,
      child_retainer: `三更時分你本欲赴藏書閣靜思小軒探望挑燈夜讀的成年子弟「${actorA.name}」，卻在廊角驀然撞見他與府中${labelB}「${actorB.name}」躲在紅燭屏風後緊緊相擁熱吻！兩人平日師友相稱，此刻卻早已跨過主從分寸，眉眼間滿是壓抑不住的禁忌迷戀……`,
      child_consort: `月色沉沉，你夜行過梨花偏閣時忽聽內室傳來低語與輕顫喘息，駐足細辨竟是成年子弟「${actorA.name}」與府中${labelB}「${actorB.name}」在無人處私會相擁！兩人並無血緣孕育之親卻終究共處一門，此刻衣襟散亂、眼波流轉，眼看便要沉淪於這場驚世駭俗的深院暗情……`,
      inlaw_retainer: `子時剛過，你行經後院曲廊時忽見兩道身影閃入無人的梨花偏閣。靠近窗畔細聽，竟是${labelA}「${actorA.name}」與府中${labelB}「${actorB.name}」正相擁傾訴衷腸，衣衫已解開大半，顯然在偌大府邸裡悄然暗結私情已非一日……`
    };
    const choices = [
      {
        title: `【屏息窺探 · 暗自默許此段深院秘情】不驚動兩人，任其在暖閣裡抵死纏綿並暗記於心`,
        meta: "免費 · 100% · 展開約 1500 字海棠浪漫風完整內部私情親密過程（含元陽處子與受孕判定） · 權勢 +4、雙方好感加深（和睦 -4）",
        prob: 100,
        action: "evt_cia_tolerate"
      }
    ];
    if (canJoinNp && !isPureHead(state)) {
      choices.push({
        title: `【推門而入 · 笑攬二人順勢共赴三人同衾（3P NP）】既然情火難抑，不如由家主同入紅帳共掌春宵`,
        meta: `免費 · 100% · 直接展開主角「${p.name}」× ${actorA.name} × ${actorB.name} 約 2000 字海棠浪漫風三人同衾（含容許共寵內射與受孕判定） · 三人愛戀/友誼大增、心情 +4`,
        prob: 100,
        action: "evt_cia_join_np"
      });
    }
    choices.push(
      {
        title: `【推門喝止 · 嚴明世家禮法訓誡分開】趁未釀大錯當場斥責拆散，守住門庭體面`,
        meta: "免費 · 100% · 零親密 · 清譽 +3、聲望 +5、後宅和睦 +4（兩人心懷愧懼、好感微降）",
        prob: 100,
        action: "evt_cia_scold"
      },
      {
        title: `【動用家法 · 嚴懲示警並隔絕往來】立威震懾內外院，杜絕後宅流言蜚語`,
        meta: "免費 · 100% · 零親密 · 清譽 +4、權勢 +5、聲望 +4（涉事者好感/親情 -4、和睦 -3）",
        prob: 100,
        action: "evt_cia_punish"
      }
    );
    return {
      id: "evt_clan_internal_affair",
      category: "romance",
      tone: "tradeoff",
      targetNpcId: actorA.isChildActor ? (actorB.isChildActor ? null : actorB.id) : actorA.id,
      targetNpcId2: (!actorA.isChildActor && !actorB.isChildActor) ? actorB.id : null,
      targetChildId: actorA.isChildActor ? actorA.id : (actorB.isChildActor ? actorB.id : null),
      title: `深宅暗情 · 撞破「${actorA.name}」與「${actorB.name}」私會`,
      cg: pairKind === "retainer_retainer" || pairKind === "child_retainer" ? CG_BANNERS.study : CG_BANNERS.secret_pavilion,
      desc: introMap[pairKind] || introMap.retainer_consort,
      affairContext: {
        pairKind,
        actorAType: actorA.isChildActor ? "child" : "npc",
        actorAId: actorA.id,
        labelA,
        actorBType: actorB.isChildActor ? "child" : "npc",
        actorBId: actorB.id,
        labelB,
        canJoinNp: !!canJoinNp
      },
      choices
    };
  }

  // NPC-to-NPC vivid atmospheric Haitang romance/intimacy world chronicle vignettes
  function buildNpcIntimacyLog(topNpc, bottomNpc, conceived) {
    const scenes = [
      `暖閣紅燭搖曳，${topNpc.name}在桃花陳釀的醉意微醺間將${bottomNpc.name}抵入緋色錦帳，指尖挑開玉帶一路吻落鎖骨，兩人低喘與破碎呻吟交織至夜深，終在情難自禁的深處內射裡徹底水乳交融。`,
      `細雨敲打青瓦，${topNpc.name}於後院白玉湯池的白霧氤氳中從身後緊擁${bottomNpc.name}溫存纏綿，滾燙肌膚在水波裡緊貼起落，拍水聲與細碎叫床聲相和，直待雙雙攀上熾熱高潮方擁眠歇息。`,
      `秋夜桂香穿窗入懷，${topNpc.name}與${bottomNpc.name}秉燭對酌敘舊後春心難抑，書案前寬衣擁吻至錦床深處，紅帳裡喘息汗濕、抵死纏綿，一番濃情內射後直鬧到三更方歇。`,
      `秦淮畫舫泊於煙柳深處，水波搖晃間${topNpc.name}攬過微醺的${bottomNpc.name}跌進繡錦軟榻，唇舌在琵琶遠音裡纏綿交融，紅帳起落直待情潮攀頂、濃精傾瀉方才十指相扣聽水入眠。`,
      `深冬梅雪覆簷，炭火烘暖的精舍裡${topNpc.name}將寒衣剛褪的${bottomNpc.name}牢牢圈進懷裡暖身，唇瓣一路沿耳垂吻落雪背，溫存漸化熾熱春潮，於滿室沉香間盡興承歡、水乳交融。`,
      `暮春花陰濃密，${topNpc.name}與${bottomNpc.name}於臨水聽雨軒避雨對弈，一盞青梅酒下肚便眼尾含春，屏風之後衣帶半解、細碎甜喘藏於雨聲之間，直到雙雙登頂留滿一室旖旎餘韻。`,
      `月明風清之夜，${topNpc.name}與${bottomNpc.name}於山間溫泉別院重逢敘闊，積蓄多日的思念化作滾燙深吻，衣袍散落玉階、水霧間低吟連綿，於熱泉激盪裡幾番深埋內射方肯罷休。`,
      `書齋墨香猶存，${topNpc.name}借著夜色扣住並肩論策的${bottomNpc.name}細腰吻上微涼唇角，清雅案頭頓化溫柔鄉，兩人從宣紙硯畔纏綿至雕花暖榻，徹夜低喚纏綿直至五更天明。`
    ];
    let text = pickFreshVariant("npc_offscreen_log", scenes);
    if (conceived) {
      text += `數日後醫官過府診出喜脈，${bottomNpc.name}竟已暗結珠胎，待十月懷胎將誕下非異瞳新丁，令兩家大喜過望！`;
    }
    return text;
  }

  // Build interactive 3-choice event when hosting a Court Colleague Banquet at home triggers drunken passion
  function buildColleagueHomeDrunkEvent(state, colleagueNpc, targetInfo) {
    const p = state.player;
    const tName = targetInfo.name;
    const tLabel = targetInfo.label;
    const isPlayerTarget = targetInfo.type === "player";
    const witProb = Math.min(95, Math.max(40, Math.round(42 + (p.stats.lit + p.stats.sch) * 0.36)));
    const desc = isPlayerTarget
      ? `府中花廳紅燭漸短，幾壺陳年會稽花雕下肚後，受邀赴宴的朝堂同僚「${colleagueNpc.name}」早已雙頰飛紅、眼底浮起深濃醉意。僕役退下換茶之際，他忽然起身拉住你的衣袖，借著七分酒膽將你輕擁至雕花屏風後側，滾燙吐息伴著清冽酒香拂過耳廓，低啞傾訴仰慕你絕色風華與滿腹經綸已久，指尖竟順著腰間玉帶摩挲起來……`
      : `府中花廳夜宴至三更，賓客微醺散席之際，你暫離偏廳核對茶點，卻見醉意燻然的朝堂同僚「${colleagueNpc.name}」在曲廊暖閣外與前來奉醒酒茶的${tLabel}「${tName}」撞個滿懷！琥珀酒香混著夜風瀰漫，${colleagueNpc.name}眼尾泛紅、酒後失態地攥住${tName}微涼手腕將人半擁入偏閣竹簾之內，而${tName}亦似被酒氣與對方顯赫風儀擾亂心神，耳根泛紅卻一時未能掙開……`;

    const mainSpDrk = isPureHead(state) ? state.npcs.find(n => n.alive && n.isSpouse) : null;
    const playerInterceptShieldOnly = !!(p.pregnancy || (mainSpDrk && mainSpDrk.id !== colleagueNpc.id));
    const choices = isPlayerTarget
      ? [
          {
            title: `【順水推舟 · 留宿暖閣與${colleagueNpc.name}醉夜纏綿】放任酒意燃情，共度銷魂春宵並深結朝堂密契`,
            meta: "100% 免費 · 展開約 1500 字海棠浪漫風完整醉酒親密過程（15%受孕判定） · 友誼 +5、愛戀 +4、政績 +4、權勢 +3（未婚清譽 -4）",
            prob: 100,
            action: "evt_hbd_yield"
          },
          {
            title: `【巧言調笑周旋 · 趁醉套取朝堂秘辛而不失分寸】借機試探同僚底牌，既保清白又賺實利`,
            meta: `勝算 ${witProb}% · 免費 · 零緋聞 · 成功獲政績 +4、朝廷忌憚 -3、清譽 +4；小挫僅定力 +5`,
            prob: witProb,
            action: "evt_hbd_intercept"
          },
          {
            title: `【端上醒酒清茶 · 恪守禮法遣護院禮送回府】從容化解醉態，守住清白門風`,
            meta: "100% 免費 · 零親密 · 清譽 +3、後宅和睦 +4、定力 +3",
            prob: 100,
            action: "evt_hbd_sober"
          }
        ]
      : [
          {
            title: `【默許偏閣春色 · 暗中屏退僕役成全這場醉夜秘情】任由${colleagueNpc.name}與${tLabel}「${tName}」沉淪酒意，以此換取莫大朝堂奧援`,
            meta: "100% 免費 · 展開約 1500 字海棠浪漫風完整 NPC 醉酒親密過程（含元陽處子與 15% 受孕判定） · 政績 +4、權勢 +4、同僚友誼 +4（和睦 -4、清譽 -3）",
            prob: 100,
            action: "evt_hbd_yield"
          },
          playerInterceptShieldOnly
            ? {
                title: `【家主挺身解圍 · 護回${tName}並親遣護院禮送${colleagueNpc.name}歸邸】${p.pregnancy ? "身懷六甲亦從容斡旋護親，守禮送客兼保朝堂情面" : "恪守純愛專情誓約，從容護親並體面送客兼顧朝堂情面"}`,
                meta: "100% 免費 · 零親密守節 · 家人親情／好感 +4、後宅和睦 +4、清譽 +4、政績 +4",
                prob: 100,
                action: "evt_hbd_intercept"
              }
            : {
                title: `【家主挺身接管 · 護回${tName}並由自己陪${colleagueNpc.name}留宿暖閣】護住家人名節，親自承接同僚醉後熾熱索求`,
                meta: "100% 免費 · 護住家人清白並觸發主角 × 同僚約 1500 字海棠浪漫風醉酒纏綿 · 家人親情／好感 +4、後宅和睦 +4、同僚友誼 +5、愛戀 +4、政績 +4",
                prob: 100,
                action: "evt_hbd_intercept"
              },
          {
            title: `【即刻現身奉上醒酒茶 · 禮送${colleagueNpc.name}登車歸府】凜然護住${tLabel}名節，絕不容許府中失儀`,
            meta: "100% 免費 · 零親密 · 清譽 +4、後宅和睦 +4、家人親情／好感 +4、定力 +3",
            prob: 100,
            action: "evt_hbd_sober"
          }
        ];

    return {
      id: "evt_colleague_home_drunk",
      category: "romance",
      tone: "tradeoff",
      targetNpcId: colleagueNpc.id,
      targetNpcId2: ["spouse", "side", "retainer"].includes(targetInfo.type) ? targetInfo.id : null,
      targetChildId: targetInfo.type === "child" ? targetInfo.id : null,
      title: `花廳醉夜 · ${colleagueNpc.name}酒後情動（${isPlayerTarget ? "家主本人" : `${tLabel}·${tName}`}）`,
      cg: CG_BANNERS.chamber,
      desc,
      choices,
      drunkContext: {
        colleagueId: colleagueNpc.id,
        targetType: targetInfo.type,
        targetId: targetInfo.id,
        targetName: tName,
        targetLabel: tLabel
      }
    };
  }

  // Haitang romantic 2P narrative for drunken home-banquet NPC-to-NPC intimacy (~1,500 chars) with multi-variant freshness
  function buildDrunkBanquetNpcStory({ state, colleagueNpc, targetObj, targetType, targetLabel, topObj, bottomObj, topLosesYuanyang, bottomLosesChuzi, conceived, pregChance, receiverPregnant, receiverOverAge }) {
    const season = state.date.season;
    const envDesc = pick(SEASON_ENV[season] || SEASON_ENV["秋"]);
    const voice = getVoice(colleagueNpc.personality);
    const topName = topObj.name;
    const bottomName = bottomObj.name;
    const cName = colleagueNpc.name;
    const tName = targetObj.name;
    const isTopColleague = topObj.id === colleagueNpc.id;
    const anyFirstNight = !!(topLosesYuanyang || bottomLosesChuzi);
    const paragraphs = [];

    // Paragraph 1: Atmospheric Home Banquet Setting + Condensed Inner Conflict
    const innerMap = {
      spouse: [
        `身為正室的${tName}本欲奉醒酒茶即退，可當微醺的${cName}握住自己微涼腕骨、目光炙熱如火，連日操持家業積攢的孤清與隱秘悸動驟然翻湧，推拒掌心竟先軟了三分；七分醉意的${cName}早拋卻官場克制，眸底唯餘這具清貴溫潤的身軀。`,
        `素日端莊持家的正室${tName}原只替醉客遞上一盞醒酒湯，誰料${cName}借醉擁住腰際時滾燙酒氣撞亂心湖，深宅寂寞與禁忌戰慄交錯翻湧，竟在紅燭搖影裡半推半就；微醺的${cName}凝視著懷中清麗正君，積蓄已久的仰慕頓成烈焰。`
      ],
      side: [
        `素來進退合宜的側君${tName}原欲避嫌退去，卻遭醉酒貴客${cName}扣住細腰低聲讚嘆，權勢暗湧與醇厚酒香在胸口反覆拉扯，指尖終究微顫攥緊對方官袍錦袖；醉眼迷離的${cName}更覺今宵千金難換，誓將懷中溫香嚐個徹底。`,
        `平日藏鋒內院的側君${tName}被微醺的${cName}攔在猩紅竹簾後，耳畔盡是醉意朦朧的癡迷低語，那股被世家權臣炙熱注視的隱秘悸動教他耳尖泛紅、忘了抽身；七分醉膽的${cName}更不願錯放良宵，俯身便將這抹瀲灩春色牢牢擁進臂彎。`
      ],
      child: [
        `年已及冠的世家才俊${tName}猶帶淺淺酒暈，此刻遭朝堂前輩${cName}借醉逼至錦榻邊，初醒的少年血氣與羞恥悸動瞬間竄遍全身，咬緊下唇卻移不開半步；微醺的${cName}望著眼前沾著松墨與酒香的修長少年，暗火再難遏制。`,
        `剛陪席敬酒的清俊子弟${tName}本欲扶醉客歇息，卻反被${cName}扣腕帶入暖帳，少年素來仰慕對方朝堂風儀，此刻在濃烈花雕酒韻裡心慌意亂、雙頰燒透；眼尾泛醉的${cName}輕撫過這張青澀絕艷的眉眼，終究放任慾火焚盡理智。`
      ],
      retainer: [
        `奉命照看醉客的門客${tName}剛替${cName}卸下玉帶便冷不防被反手壓入軟榻，濃烈酒香混著炙熱目光撞散了平日克制——亂世浮沉裡，這場無人知曉的醉夜沉淪竟成了兩人卸下重擔的隱秘出口。`,
        `平日奔波幕府的門客${tName}原只照料微醺賓客更衣歇息，怎料${cName}醉眸一沉便攬緊纖腰俯身貼近，兩顆同樣在朝野風波裡獨行的心借著酒香驟然相撞，所有分寸都在溫熱吐息間寸寸瓦解。`
      ]
    };
    const banquetOpen = pickFreshVariant("drunk_npc_open", [
      `三更鼓遠，${state.clanName}花廳外的朱漆燈籠在微涼夜風裡輕輕搖晃，投下一片醺暖迷離的暈黃光影。席間殘酒猶溫，白玉壺裡還剩半壺醇香濃烈的會稽花雕與桂花陳釀，琥珀酒液在紅燭映照下泛出誘人流光。${envDesc}偏閣猩紅絨簾悄然垂落，門外僕役早被遠遠支開，沉香與醇酒氣息交織蒸騰，把森嚴的世家門禁與禮法烘得悄然融解。`,
      `夜宴已散，${state.clanName}花廳東側暖閣猶留幾盞紅紗宮燈，雕花紫檀桌上青瓷酒壺傾倒半側，流出幾道泛著琥珀微光的梨花陳釀。${envDesc}廊外竹影婆娑而人聲寂寂，偏閣厚重錦簾垂落隔開外院風聲，醇酒暖意與博山爐裡的沉香交纏發酵，將整個良夜燻得迷離滾燙。`,
      `月斜花廳簷角，席間歡談早已歸於寂靜，唯餘偏閣裡一對龍鳳紅燭輕吐暈紅暖光，溫在銀壺裡的二十年花雕依舊散著勾魂甜香。${envDesc}雕花木門悄然掩合，無人敢近前驚擾的方寸天地裡，酒韻與體溫越釀越濃，把白日裡端肅的冠蓋儀範徹底化作繞指柔情。`
    ]);
    const innerPick = pickFreshVariant(`drunk_npc_inner_${targetType}`, innerMap[targetType] || innerMap.retainer);
    paragraphs.push(`${banquetOpen}${innerPick}`);

    // Paragraph 2: Drunken Kisses, Disrobing & Slick Finger Opening
    const prepDesc = bottomLosesChuzi
      ? pickFreshVariant("drunk_npc_prep_cz", [
          `指尖探向從未遭人涉足的羞澀秘境，${bottomName}登時併腿發抖、耳尖紅透。${topName}蘸滿溫熱玉蘭香膏與清酒輕揉褶皺，溫柔擠入一指再添至兩指、三指細細撐開，指腹精準擦過腹內那處微凸紅心時，緊繃玉軀驟然軟化、清亮愛液悄然漫出。`,
          `觸及冰清未破的處子窄口時，${bottomName}驚顫著想合攏雙膝卻早失了力氣。${topName}借著醉意柔聲哄吻，指節蘸足暖油耐心自一指慢慢開拓至三指旋揉，輕輕按壓著深處柔嫩軟點，直弄得清亮春汁把幽處濡得滑潤泛光。`
        ])
      : pickFreshVariant("drunk_npc_prep_exp", [
          `修長手指蘸著案畔玉蘭潤肌脂滑入早已微潮的秘處，兩指、三指順暢撐開按壓深處紅心，激得${bottomName}腰眼發軟、前端沁出晶瑩水光，修長玉腿在迷離醉意裡不知不覺越張越開。`,
          `沾滿香膏與幾滴溫酒的三根修長指節長驅直入濕軟甬道，曲起指腹反覆勾刮那塊教人發顫的敏感凸起，清脆水聲頓時在酒香裡響起，弄得${bottomName}纖腰輕扭、滿眼春霧。`
        ]);
    const kissLead = pickFreshVariant("drunk_npc_kiss", [
      `「別走……今夜酒太烈，屋裡又靜，陪我再坐片刻……」${topName}啞聲將人抵入猩紅蜀錦與厚軟狐裘之間，修長手指抬起微顫下頷重重吻落。甘醇花雕在唇齒間渡開，滾燙靈舌長驅直入反覆勾纏吮吸，直吻得${bottomName}肺腑生燙、眼尾泛霧漏出細碎嗚咽。玉帶清脆落地、錦袍順肩褪至臂彎，雪白鎖骨、平坦小腹與胸前挺立紅櫻在紅燭下泛著溫潤玉光，被灼熱薄唇一路啃咬出點點緋紅梅印。`,
      `「這盞殘酒未免太涼，不如借你唇間暖意……」${topName}醉笑著扣緊細腰將人壓上暖榻，沾著酒香的薄唇不容抗拒地封住那張泛紅軟唇，撬開齒關反覆吮吻勾纏至拉出晶瑩銀絲。衣帶隨即鬆脫滑落，錦袍與中衣散在榻沿，白皙緊實的胸膛與凸起喉結曝露於橘紅燭光下，遭滾燙唇舌流連啃吮出一串鮮艷紅梅。`,
      `「別怕，外頭已無人來……」${topName}眼尾燒著深濃酒紅，單臂攬住懷中人跌進鬆軟錦枕，帶著桂花陳釀甜香的濕吻如驟雨般落滿眼睫、鼻尖與唇瓣，吻得${bottomName}呼吸凌亂、雙頰醉紅欲滴。轉眼衣衫半褪香肩盡露，微涼指尖撚起胸前挺立紅櫻輕揉慢搓，薄唇更順著纖細頸側烙下斑駁吻痕。`
    ]);
    paragraphs.push(`${kissLead}${prepDesc}`);

    // Paragraph 3: Core Penetration — Vivid Top Inserting + Bottom Being Inserted Sensations
    const entryBit = bottomLosesChuzi
      ? pickFreshVariant("drunk_npc_entry_cz", [
          `待處子窄口濕軟微張，${topName}托起微顫玉腿架上勁腰，吻去眼角清淚後沉腰破開生澀關隘緩緩深埋——細銳撕痛逼出兩滴晶瑩淚珠，素白蜀錦單上悄然綻開點點淡粉落紅。`,
          `見青澀處子幽口已漸軟化泛潮，${topName}抽出濕潤手指，扶著青筋隱現的滾燙昂揚抵住入口，吻住微顫薄唇沉腰一寸寸破關到底——細微撕裂痛感令${bottomName}揪緊錦褥，腿心悄然滲出動人淡粉落紅。`
        ])
      : pickFreshVariant("drunk_npc_entry_exp", [
          `見幽口濕潤翕動，${topName}抽出水光淋漓的手指，扶著滾燙硬挺抵住柔軟褶皺輕磨兩下，伴著兩人同時響起的一聲壓抑長吟，沉腰破開緊緻軟肉毫無保留地深埋到底。`,
          `指尖撤出時拉出亮澤春液，${topName}抬高懷中人修長雙腿架上腰側，將炙熱硬挺抵住微微翕張的嫣紅入口，一個深沉而堅定的挺腰便順著濕滑嫩壁長驅直入、徹底沒入最深。`
        ]);
    const topFeel = topLosesYuanyang
      ? pickFreshVariant("drunk_npc_tfeel_yy", [
          `守持元陽多年的${topName}初嘗此般銷魂秘境，近乎灼人的層層柔肉立刻密不透風包裹絞緊、隨輕顫主動吸附搏動，滅頂酥麻直衝天靈，逼得他按緊細腰定在深處數息才敢動身。`,
          `初泄生平清守的${topName}被愛侶滾燙緊窒的內壁一裹，只覺電流從交合處直衝脊骨，軟肉層層咬吸脈動的絕妙觸感教他呼吸驟沉、額角沁汗，定在深處緊擁數息方敢開始動腰。`
        ])
      : pickFreshVariant("drunk_npc_tfeel_exp", [
          `對深埋其中的${topName}而言，那條濕熱窄道緊緻得超乎想像，柔嫩褶皺層層箍緊炙熱硬挺並急切吸附絞纏，每推進一寸皆酸爽入骨，喉間滾出暗啞饜足的低哼。`,
          `深陷溫柔鄉的${topName}清晰感受著絲絨般滑熱的層層軟肉將自己密密箍緊、隨著對方細碎喘息不住吸附蠕動，醇酒加倍放大了那股銷魂酸爽，惹得他眸色更暗、啞聲低喘。`
        ]);
    const botFeel = bottomLosesChuzi
      ? pickFreshVariant("drunk_npc_bfeel_cz", [
          `初承男歡的${bottomName}渾身如墜暖爐，緊澀脹痛迅速融作沉甸甸的酸軟填滿，當滾燙頂端精準擦過腹內敏感凸起，滅頂電流驟然炸散四肢，十指無助地死死揪緊對方肩背錦衣。`,
          `初遭貫穿的${bottomName}雙眸泛起朦朧淚霧，生澀撐脹轉瞬在滿室酒暖裡化為蝕骨酸麻，滾燙頂端每次輕頂體內紅心皆令小腹發顫、腳背失控繃直，只能攀緊對方肩頭輕泣。`
        ])
      : pickFreshVariant("drunk_npc_bfeel_exp", [
          `身下承受的${bottomName}更清晰體會著粗熱存在將入口撐至極限的充實沉墜，每當頂端擦過柔嫩紅心，頭皮發麻的電流便逼得雙腿合不攏，熱汗順著緋紅雙頰滑進頸窩。`,
          `被灼熱碩大徹底撐開填實的${bottomName}渾身過電般微抖，滿腹沉墜脹意混著難以言喻的酥麻潮熱翻湧而上，頂端反覆擦過敏感軟點逼得理智瓦解，雪白長腿主動勾纏上對方勁腰。`
        ]);
    paragraphs.push(`${entryBit}${topFeel}${botFeel}`);

    // Paragraph 4: Personality Dialogue, Explicit Moans & Escalation
    const colVoiceLine = isTopColleague ? pick(voice.topSpeak) : pick(voice.bottomSpeak);
    const targetReplyMap = {
      spouse: [
        `「唔啊……${cName}……外頭還有人……啊嗯……慢些……太深了……」`,
        `「嗯啊……別、別頂那處……酒還沒醒……唔嗯……輕些……腰要軟了……」`
      ],
      side: [
        `「嗯啊……大人醉得厲害……別總頂那裡……唔嗯……輕些……啊……」`,
        `「唔啊……好燙……大人這般急切……啊嗯……別叫外院聽見……唔……」`
      ],
      child: [
        `「唔……前輩……太脹了……受不了了……啊嗯……別再磨那處了……」`,
        `「啊嗯……前輩慢些……頭好暈……裡頭太滿了……唔啊……輕點……」`
      ],
      retainer: [
        `「啊嗯……大人……這般荒唐若叫人瞧見……唔啊……腰要軟了……啊……」`,
        `「唔……大人醉瘋了……別、別撞那麼深……啊嗯……要忍不住了……」`
      ]
    };
    const tReply = pickFreshVariant(`drunk_npc_reply_${targetType}`, targetReplyMap[targetType] || targetReplyMap.retainer);
    const moveBit = receiverPregnant
      ? `縱使酒意洶湧，掌心觸及微隆小腹時${topName}仍倏地清醒，細心將人轉作側臥輕擁護胎，改以深沉綿長的緩抽細碾將每一次酥麻拉得無比漫長。`
      : pickFreshVariant("drunk_npc_move", [
          `花雕酒勁徹底燒斷最後理智，${topName}單手扣壓纖腕於錦枕、緊掐細腰大開大合地猛烈深撞，清脆拍擊混著滑膩水聲在紅帳炸開，汗珠砸落雪白胸腹激起一片春潮。`,
          `烈酒催動著毫不掩飾的佔有慾，${topName}將人翻壓成半跪錦褥的姿態，一手摟住纖細肩頭迫他微仰雪頸，自後方貼緊圓臀連環狠頂，每一記衝擊皆惹來滿床錦浪與急喘。`,
          `醉意裡更添幾分蠻橫纏綿，${topName}將${bottomName}兩條修長玉腿高架上自己雙肩，居高臨下沉腰疾驟深鑿，交合處搗出的清亮春澤拉成銀絲，滿閣酒氣全化作了沸騰慾火。`
        ]);
    paragraphs.push(
      `${topName}開始緩抽重頂，每一下進出皆帶出泛紅微翻的柔嫩內壁與黏膩水聲。${cName}眼尾浸著酒色水光啞聲低語：${colVoiceLine}${tName}耳根紅得滴血，身體卻誠實絞緊不放，斷續溢出一串甜顫呻吟：${tReply}${moveBit}`
    );

    // Paragraph 5: Intense Vocalizations & Dual Climax + Deep Internal Ejaculation
    const yuanyangBurst = topLosesYuanyang
      ? `那陣近乎抽空魂魄的絞吸終令${topName}守持半生的純粹元陽如熔金決堤般轟然迸發！他啞聲長哼著鐵箍般鎖緊愛侶頂至盡頭，將滾燙濃稠的初泄元陽一波波全數澆灌進痙攣深處。`
      : pickFreshVariant("drunk_npc_burst", [
          `那陣直擊靈魂的瘋狂絞吸沖垮了${topName}最後自持——他沙啞低悶一哼，掐緊汗濕細腰沉身頂至最深，滾燙濃精一股接一股盡數傾瀉灌注進溫熱幽深腹腔，燙得懷中人幾欲昏厥。`,
          `瘋狂痙攣的灼熱內壁徹底榨乾了${topName}所有理智——他眼底酒火沸騰、低吼著死扣軟腰狠頂到底，將滾沸濃稠的白濁毫無保留地一波波澆灌進最深腹心，逼得懷中人仰頸失神哭喘。`
        ]);
    const drunkClimaxLead = pickFreshVariant("drunk_npc_clead", [
      `「啊——！不行了……要去了……好燙……唔啊啊——！」清脆軟糯又帶哭腔的叫床聲灑落錦帳，${bottomName}眼底迷離失焦，在${topName}肩背劃出幾道淡紅抓痕；終於在連綿碾磨裡渾身劇烈弓起、腳趾緊繃泛白，在一聲拔高甜泣中率先登頂！前端抖動噴灑出數股熾白濁液濺滿彼此胸腹，體內深處瘋狂收縮絞咬。`,
      `「唔啊啊——！太深了……頂到了……受不了……要出來了……啊——！」帶著濃重酒韻的嬌軟浪吟迴盪偏閣，${bottomName}十指無力揪皺紅錦，在最後數十下又疾又準的深頂裡驟然弓腰繃直，伴著甜啞哭腔攀上極樂頂端！前端連連抽搐吐出股股熾白愛液濺亮小腹，幽道深處隨之瘋狂收縮絞緊。`
    ]);
    paragraphs.push(
      `${drunkClimaxLead}${yuanyangBurst}兩具染滿酒香與熱汗的玉軀在餘韻裡緊擁輕顫，久久唇瓣相依。`
    );

    // Paragraph 6: Withdrawal Semen Outflow Visuals
    const outflowVisual = bottomLosesChuzi
      ? `伴著一聲輕軟「啵」響，充血紅腫、一時合不攏的處子穴口兜不住滿溢濃精，乳白滾燙的濁液混著數絲淡粉落紅緩緩湧出，沿白皙微顫的大腿內側蜿蜒滑落，在猩紅蜀錦上暈開大片濕痕。`
      : pickFreshVariant("drunk_npc_out", [
          `伴著清晰濕軟水聲，紅腫微張的柔嫩穴口再兜不住過滿熱液，濃稠乳白精液一縷接一縷緩緩流出，順著泛紅腿根滑落將細膩腿肉染得濕亮發光。`,
          `隨著輕軟「啵」響，被疼愛得紅腫難合的幽口輕輕抽縮，過滿的炙熱濃精頓時一縷縷淌落白皙腿心，沿著汗濕腿肉蜿蜒滴落浸濕大紅錦褥。`
        ]);
    const tableauTail = pickFreshVariant("drunk_npc_tab", [
      `燭影之下，雪白身軀遍佈深淺紅梅吻痕與細密薄汗，小腹、微張腿間與蜀錦皆沾滿晶瑩白濁，麝香混著花雕酒韻瀰漫滿閣，香艷得教人心頭發燙。`,
      `昏黃燭火勾勒出滿身斑駁緋紅吻印與亮澤薄汗，胸腹及微開腿根處處染著熾白濃濁，濃郁麝息夾著醇酒甜香浮動帳間，旖旎得教人久久回神不得。`
    ]);
    paragraphs.push(
      `許久後狂亂喘息漸平，${topName}吻去${bottomName}額際汗濕碎髮緩緩退開。${outflowVisual}${tableauTail}`
    );

    // Paragraph 7: Morning Aftercare & Conception Epilogue
    const pctText = Math.round((pregChance || 0.15) * 100);
    const firstTag = anyFirstNight
      ? `【初夜落紅 · ${topLosesYuanyang && bottomLosesChuzi ? "元陽處子雙交" : (bottomLosesChuzi ? `${bottomName}初破處子` : `${topName}初泄元陽`)}】`
      : "";
    let pregOutcomeText = "";
    if (conceived) {
      pregOutcomeText = `就在這場酒酣失控的深處內射裡（受孕判定 ${pctText}%），一縷熾熱新脈竟悄然在${bottomName}腹中落地生根，日後必為${state.clanName}內宅與朝堂牽出一段百年秘辛！`;
    } else if (receiverPregnant) {
      pregOutcomeText = `（因${bottomName}本已有孕，此番收斂護胎，胎象安穩無虞。）`;
    } else if (receiverOverAge) {
      pregOutcomeText = `（${bottomName}已過適孕之齡，今宵僅留這段銷魂醉夢。）`;
    } else {
      pregOutcomeText = `（本次被內射方為${bottomName}，受孕判定 ${pctText}%，暫未受孕。）`;
    }
    const dawnAfter = pickFreshVariant("drunk_npc_after", [
      `【醉夜秘情 · 溫帕善後】窗外漸透微白，晨霧輕籠庭院。${topName}赤足下榻取來溫水與素帕，極盡溫柔地替昏昏欲睡的${bottomName}細細擦淨腿間猶自滲出的殘精與滿身香汗，親手替對方攏好衣襟遮去鎖骨紅梅吻痕，又俯身耳畔低語許下日後於朝堂全力照拂${state.clanName}之密約，方才趁著晨色未明悄然整冠出閣。這段藏在花廳酒香裡的醉夜春宵無人外傳，卻早已在兩人心底烙下難以抹去的滾燙印記。`,
      `【醉夜秘情 · 曉霧掩蹤】五更漏盡，天邊泛起魚肚微光。${topName}酒醒大半，望著枕畔滿身春痕卻睡態恬靜的${bottomName}神色漸柔，親手端來溫水絲帕小心拭去腿心殘精與胸腹白濁，細緻為他理好衣衫掩去紅痕，臨別前在額際落下一記珍重輕吻並立諾必厚報${state.clanName}，隨即整肅官袍趁曉霧未散離府。這場花廳酒後荒唐卻真摯的春夢深埋暗夜，成了兩人心中最燙人的秘密。`
    ]);
    paragraphs.push(`${firstTag}${dawnAfter}${pregOutcomeText}`);

    return {
      title: `花廳醉夜秘情 · ${topName} × ${bottomName}（${targetLabel}）`,
      cg: CG_BANNERS.chamber,
      paragraphs
    };
  }

  // Dark-romantic Haitang possessive-abduction narrative for non-consensual abduction / prison / forced bridal scenes
  // Multi-variant freshness per venue & beat; Single aggressor (2P): ~1,500 chars; Multi aggressor (3P / 4P): ~2,000 chars
  function buildForcedViolationStory({ state, aggressorNpc, aggressorNpcs = null, biologicalFatherNpc = null, victimType = "player", victimObj, victimIsPlayer, sceneKey, contextLabel, topLosesYuanyang, bottomLosesChuzi, conceived, pregChance, receiverPregnant, receiverOverAge, captiveThemeObj = null, npPosObj = null }) {
    const rawAggs = (Array.isArray(aggressorNpcs) && aggressorNpcs.length) ? aggressorNpcs.filter(Boolean) : (aggressorNpc ? [aggressorNpc] : []);
    const agg1 = rawAggs[0] || aggressorNpc || { name: "掠奪者", rank: 0, occId: "occ_bandit" };
    const agg2 = rawAggs[1] || null;
    const agg3 = rawAggs[2] || null;
    const isMulti = rawAggs.length >= 2;
    const allAggNames = rawAggs.length ? rawAggs.map(a => a.name).join("、") : (agg1.name || "掠奪者");
    const topName = agg1.name || "掠奪者";
    const bioFatherName = biologicalFatherNpc?.name || topName;
    const botName = victimObj?.name || (state?.player?.name || "徐寶寶");
    const victimIsTop = victimObj?.role === "攻";
    const topTitle = agg1?.rank > 0 ? (OFFICIAL_RANKS[agg1.rank]?.title || "權貴") : (OCCUPATION_CATALOG[agg1?.occId]?.name || "梟雄");

    const sceneMap = {
      abduction_lair: {
        titleTag: isMulti ? "暗寨遭擄 · 群魅強奪" : "暗寨遭擄 · 強取豪奪",
        cg: CG_BANNERS.captive_chamber,
        places: ["黑松暗寨深處的石砌秘閣", "群山霧鎖的玄石寨主暗室"],
        airs: ["冷雨松煙、幽暗沉香與烈酒微醺的氣息", "潮濕岩霧、野梅冷香與陳年燒刀子烈氣"],
        beds: ["鋪著玄色狐裘與暗紅錦褥的寬大木榻", "覆滿黑貂皮與猩紅絲褥的雕花囚床"],
        restraints: ["雪白雙腕被赤紅絲綃反縛在雕花床柱之間，細腕已磨出一圈刺目紅痕", "白皙手腕遭赤紅綢帶反剪繫死於玄木床柱，絲綃勒出幾道驚心紅印"],
        lights: ["牆角孤燈在冷風裡搖晃，將糾纏身影投在冰涼青石壁上，淒艷得令人窒息", "數盞暗紅燈籠投下陰翳流光，將無處躲藏的顫抖輪廓映得格外脆弱動人"]
      },
      prison_cell: {
        titleTag: isMulti ? "幽獄暗夜 · 群掠折梅" : "幽獄暗夜 · 折梅強奪",
        cg: CG_BANNERS.court,
        places: ["幽深寂靜的州府內獄暗間", "重鐵封鎖的深庭秘牢石室"],
        airs: ["夜露寒鐵與名貴龍涎冷香交織的壓迫氣息", "冰冷石塵、鐵鏈寒氣與灼人沉香交纏的窒息韻味"],
        beds: ["鋪著素色薄氈卻冰冷堅硬的青石囚榻", "僅鋪一床暗綢軟褥的幽冷玄石暗榻"],
        restraints: ["纖細腕間玄鐵細鏈輕輕作響，冷鏈鎖死去路，教人無處遁逃", "冰冷雕花細鐵鏈扣住纖白雙腕與腳踝，稍一掙扎便發出一陣絕望清鳴"],
        lights: ["鐵窗外漏入一縷霜白冷月，與廊下搖晃紅燈相映，將暗夜映得詭麗迷離", "幽微火盆跳動橘紅殘焰，將清高玉顏映照得蒼白卻愈發瀲灩勾魂"]
      },
      forced_bridal: {
        titleTag: isMulti ? "紅燭別院 · 群魅強歡" : "紅燭別院 · 強娶折腰",
        cg: CG_BANNERS.captive_chamber,
        places: ["重門反鎖的朱漆別院喜閣", "荒僻深林裡紅燈高懸的囚愛喜殿"],
        airs: ["濃郁催情的合歡冷香、傾翻花酒與冷雨穿窗的寒霧", "甜膩合歡散煙、醇烈喜酒與雨夜濕寒混成的靡麗氣息"],
        beds: ["垂著重重暗紅鮫綃卻形同金絲囚籠的拔步喜床", "鋪滿大紅百子錦被卻暗藏鐵環的雕花喜榻"],
        restraints: ["軟筋香藥抽空四肢氣力，雙腕更遭赤紅喜帶緊繫床頭", "合歡軟筋湯融盡周身力道，大紅鴛鴦綾帶更將細腕牢牢縛於床頭雕柱"],
        lights: ["一對龍鳳喜燭劈啪滴落珊瑚燭淚，映照得滿室既穠艷又荒誕冷冽", "雙喜紅紗燈火映照猩紅羅帳，把一場強娶折辱烘得如同淒艷鬼夢"]
      },
      ambush_manor: {
        titleTag: isMulti ? "冷雨荒閣 · 群掠春宵" : "冷雨荒閣 · 孤梅折辱",
        cg: CG_BANNERS.night_raid,
        places: ["城郊冷雨封門的荒廢山莊偏閣", "古道竹林深處門閂反鎖的孤寂別館"],
        airs: ["雨後青苔、微涼夜霧與滾燙酒氣", "冷雨芭蕉、殘燭焦蠟與灼熱龍涎暗香"],
        beds: ["覆著素綢的雕花梨木羅漢榻", "鋪著厚重玄錦的黃花梨長榻"],
        restraints: ["雙臂被點穴封力並以白綾反縛，孤傲肩背被壓在冰冷榻沿動彈不得", "周身要穴遭封、雙腕被素白腰帶死死反綁，只能眼睜睜看著陰影覆壓下來"],
        lights: ["半截殘燭幽幽跳動，照亮漫室飄塵與男人眼底燃燒的偏執暗火", "昏黃孤燈被夜風吹得明滅不定，映出榻上冷艷絕倫卻無力脫身的修長身影"]
      },
      plaything_cage: {
        titleTag: isMulti ? "禁臠紅閣 · 群寵難逃" : "禁臠紅閣 · 偏執鎖歡",
        cg: CG_BANNERS.captive_chamber,
        places: ["鎏金鎖鏈封門的私密禁臠紅閣", "暗門重重、奢華靡麗的深宅鎖春密殿"],
        airs: ["揮之不去的合歡暖煙、醇酒與靡麗旖旎的暗香", "濃郁薔薇脂粉、沉水秘香與微醺酒氣織就的甜膩暖霧"],
        beds: ["鋪著猩紅雲錦卻四角嵌著玄鐵銀環的寬大軟榻", "垂著十里緋紗、雕柱繫滿銀鈴鎖環的紫檀錦床"],
        restraints: ["白皙腕踝皆繫著微涼雕花銀鏈，活動不過紅帳方寸，徹底困於掌中", "鎏金細鏈纏繞纖細手腕與足踝，每掙動半分便伴隨清脆鈴響昭示無處可逃"],
        lights: ["數盞猩紅紗燈徹夜不熄，把無處可逃的顫抖與絕色容顏映得纖毫畢現", "層層紅燭與鎏金銅鏡交相輝映，將禁錮方寸裡每一寸春光折射得無所遁形"]
      }
    };
    const scRaw = sceneMap[sceneKey] || sceneMap.abduction_lair;
    const sc = {
      titleTag: scRaw.titleTag,
      cg: scRaw.cg,
      place: pickFreshVariant(`fv_pl_${sceneKey}`, scRaw.places),
      air: pickFreshVariant(`fv_air_${sceneKey}`, scRaw.airs),
      bed: pickFreshVariant(`fv_bed_${sceneKey}`, scRaw.beds),
      restraint: pickFreshVariant(`fv_res_${sceneKey}`, scRaw.restraints),
      light: pickFreshVariant(`fv_lgt_${sceneKey}`, scRaw.lights)
    };
    const clanLabel = state?.clanName || "徐氏";
    const anyFirstNight = !!(topLosesYuanyang || bottomLosesChuzi);
    const victimRoleNote = victimIsPlayer
      ? `身為${clanLabel}清貴家主，${botName}一雙流轉異彩的眸子向來傲視九州，何曾落入這等樊籠`
      : (victimType === "child"
        ? `身為${clanLabel}第 ${victimObj?.generation || 2} 代悉心培育的清俊子弟，「${botName}」平日如寒梅孤潔，何曾料到竟遭暗算深陷魔掌`
        : (victimObj?.isSpouse || victimObj?.isSideConsort
          ? `身為${clanLabel}備受珍寵的${victimObj.isSpouse ? "正室" : "側君"}，「${botName}」何曾料到竟遭截擄入此暗閣`
          : `素來清高自持的「${botName}」何曾料到會落入「${allAggNames}」編織的羅網`));
    const topVictimBit = victimIsTop
      ? `更教他目眥欲裂的，是自己向來居於上風掌控他人，如今卻遭藥力與紅綾鎖死，淪落到被迫分開雙腿、任人在身下強行貫穿內射的絕境！`
      : "";
    const paragraphs = [];

    if (!isMulti) {
      // Single-aggressor (2P) dark-romantic Haitang possessive-abduction narrative (~1,500 chars)
      paragraphs.push(pickFreshVariant("fv_s_p1", [
        `冷雨敲簷，夜色濃如墨玉。${sc.place}門閂落鎖，空氣裡浮動著${sc.air}。${sc.light}。${botName}跌落${sc.bed}上，${sc.restraint}。${topTitle}「${topName}」披著玄氅逼近，偏執深眸描摹過雪白頸線與微顫胸口。${victimRoleNote}！${topVictimBit}蝕骨恨意翻湧，${botName}咬破薄唇暗誓：今宵縱令玉骨蒙塵，他日只要活著踏出此門，定教${topName}血債血償！`,
        `寒風嗚咽穿廊，夜深如墨。${sc.place}鐵鎖輕響徹底斷絕外援，滿室彌漫${sc.air}。${sc.light}。無力掙脫的${botName}被擲上${sc.bed}，${sc.restraint}。${topTitle}「${topName}」緩步逼近榻沿，陰翳灼熱的視線宛如毒蛇般纏繞過這張冷艷無雙的俊容。${victimRoleNote}！${topVictimBit}屈辱與殺意直衝眉心，${botName}咬緊牙關吞下腥甜血氣，心底立下死誓：來日脫籠之時，必叫${topName}萬倍奉還今日奇恥！`,
        `暴雨隔絕塵世，暗夜寂靜無聲。${sc.place}重門緊閉，空氣間瀰散著${sc.air}。${sc.light}。${botName}斜跌於${sc.bed}深處，${sc.restraint}。${topTitle}「${topName}」解去玄色大氅俯壓榻邊，眼底翻湧著近乎病態的癡迷與掠奪欲。${victimRoleNote}！${topVictimBit}冰冷恨意在血脈裡結成利刃，${botName}冷眼直視對方暗誓：縱使今夜清白遭折，只要留得一息尚存，必教${topName}付出血的代價！`
      ]));

      const topTaunt = victimIsTop
        ? pickFreshVariant("fv_s_taunt_top", [
            `「平日裡慣常俯視他人的清傲攻君，被紅綾縛在榻上時腰線竟如此勾魂……今夜便教你也嘗嘗被人壓在身下、後處填滿濃精的滋味。」`,
            `「高高在上的清冷攻君落入掌中，折斷傲骨被迫在身下綻放的模樣，可比尋常美人教人熱血沸騰十倍。」`
          ])
        : pickFreshVariant("fv_s_taunt_bot", [
            `「平日高不可攀的清貴美人，如今困在我這紅帳方寸裡，這雙含恨微濕的眸子倒比寒梅還動人心魄。」`,
            `「越是這般如冰如雪、目露殺意，越教人想親手扯碎你的衣冠，瞧你哭著在懷裡染滿我的氣息。」`
          ]);
      paragraphs.push(pickFreshVariant("fv_s_p2", [
        `${topTaunt}${topName}單膝壓上榻沿，修長指節強勢抬起${botName}蒼白孤傲的下頷，眸光炙燙得近乎癡狂。${botName}偏頭冷叱，聲線似冰刃淬血：「${topName}，你以卑劣暗算折辱於我，縱鎖得住這具玉軀又如何？只要我尚留一息，他日必取你性命雪恥！」那聲凌厲斥罵反將掠奪者眼底的偏執燒至沸點——嘶啦一聲裂帛清響，華貴錦袍與素白中衣盡數褪落肩頭，羊脂般的清瘦玉軀毫無遮掩曝露於幽紅燭影之下。滾燙薄唇強勢封住微顫沾血的薄唇撬齒深吮，再沿雪白鎖骨、凸起喉結與因寒意微立的紅櫻一路啃咬，烙下一朵朵觸目驚心的緋紅梅印。`,
        `${topTaunt}${topName}俯身覆壓下來，冰涼指腹緩緩摩挲過${botName}精緻卻滲著薄汗的鎖骨，語氣暗啞痴狂。${botName}冷笑抬眸，字字如霜刃刮骨：「${topName}，趁早殺了我，否則今宵加諸於身的屈辱，來日我必十倍百倍討回！」凌厲骨氣反激起男人最殘酷的佔有慾——伴著刺耳裂帛聲，錦衣素衫被硬生生扯落榻畔，白玉雕琢般的緊實身軀徹底暴露在幽紅燭光下。${topName}捏開下頷狂亂吻住沾血薄唇吮吸咬噬，滾燙唇舌繼而順著喉結與胸前紅櫻肆虐啃咬，留下大片刺目青紫與緋痕。`
      ]));

      const breakBit = bottomLosesChuzi
        ? `那道守身多年、${victimIsTop ? "身為攻方更從未承歡過的" : ""}冰清處子秘境乍遭強破，尖銳如割的撕痛頃刻席捲四肢，一縷艷紅落紅隨即沿緊繃幽口緩緩滲落素錦！`
        : `那處極度抗拒緊縮的秘徑遭蠻力硬生生撞開擠滿，每一寸脆弱軟肉都被灼熱粗硬無情撐開貼緊！`;
      paragraphs.push(pickFreshVariant("fv_s_p3", [
        `冰涼殘酒與冷香脂膏潑落緊閉股縫激起一陣冷顫，${topName}指節蠻橫撬開窄口草草抽插撐開，指腹惡意刮過深處軟肉逼得${botName}咬牙痛哼：「唔……放開……別碰我……」不等後方徹底適應，${topName}已將踢踹不止的修長玉腿高折壓向胸口，扶著滾燙昂揚沉腰一挺直入到底！${breakBit}對${topName}而言，甫一破關便被灼熱緊窒到幾欲窒息的嫩肉死死箍緊吸吮，折斷高嶺之花的扭曲快意直衝天靈；而被強行貫穿的${botName}只覺下腹如遭烙鐵鑿穿，撐裂劇痛與冰冷屈辱同時炸開，眼尾終墜晶瑩清淚。`,
        `寒涼香露傾瀉在發顫股間，${topName}毫無憐惜地擠入兩指在緊窄入口粗暴擴張抽送，激得${botName}掙扎悶哼：「滾開……骯髒……別碰……」未等緊繃內壁軟化半分，${topName}已大掌死扣掙動的修長腿根往兩側扯開，抵住發顫幽口使盡蠻力沉腰一插到底！${breakBit}剛一闖入，極致緊窒灼熱的柔嫩軟肉便死死絞纏吞咬住炙熱硬挺，征服冰山美人的瘋狂爽感讓${topName}喉間滾出低沉啞笑；而下身遭硬生生破開填實的${botName}只覺五臟六腑都被巨力鑿穿，劇痛混著絕望羞恥衝散呼吸，清淚終究滑出微紅眼尾。`
      ]));

      paragraphs.push(pickFreshVariant("fv_s_p4", [
        `「呃啊……痛……滾出去……放開我！」${botName}仰起修長脆弱的雪頸痛呼，熱淚順著微紅眼尾滑入散落青絲。${topName}卻俯身貪婪吻去那抹咸澀淚珠，貼著發燙耳垂低啞呢喃：「越是掙扎，裡頭反而咬得越緊……叫吧，今夜這幽暗深閣唯有我聽得見你的聲音。」隨即抽出大半截，挾著偏執狂瀾狠狠撞回最深處！密集肉體拍擊混著滑膩水聲迴盪暗閣，幾十下精準重碾敏感紅心後，銳痛竟被迫泛起一陣不受控的酸麻潮熱，斥罵漸碎作發顫泣喘：「唔……別撞那裡……太深了……會壞掉的……停下……啊啊……」`,
        `「唔啊……滾開……你這禽獸……放手！」${botName}死死咬唇卻仍從喉間漏出破碎痛喊，淚珠滾過蒼白面頰滴落錦枕。${topName}眼尾灼紅、舌尖捲去他眼角濕意低笑道：「嘴上罵得越狠，身下倒夾得越捨不得放……好好記住是誰把你徹底拆吃入腹。」語畢便鐵掌箍緊細腰大開大合地疾驟狠頂！脆響拍擊與泥濘水聲在寂靜暗閣裡無比刺耳，連番重撞精準碾過體內敏感凸起，屈辱劇痛竟被逼出一絲背叛意志的酸軟電流，冷斥終究化作哭腔細喘：「啊嗯……不要磨那處……太脹了……停下……唔啊……」`
      ]));

      const capOverlaySingle = buildCaptiveThemeProse(captiveThemeObj, false, rawAggs, botName, null);
      const capPhysSingle = buildPhysiologyProse(topName, botName, victimObj, true);
      const capLewdSingle = buildLewdReactionProse(agg1, victimObj, topName, botName, true);
      const singleShiftLead = pickFreshVariant("fv_s_p5", [
        `望見孤清美人終在掌下眼波迷離、青絲汗貼蒼白面頰，${topName}翻壓其跪伏榻沿，扣住後頸提緊細腰自後方疾驟深頂，每記重撞皆令玉腿發軟輕顫。`,
        `見懷中清冷玉人雙頰染紅、汗濕碎髮黏貼額角，${topName}將他折疊腿根死壓胸口居高臨下瘋狂鑿入，每一下深抵都把那雙孤傲眸子撞得盈淚失神。`
      ]);
      paragraphs.push(`${singleShiftLead}${capOverlaySingle}${capPhysSingle}${capLewdSingle}`);

      paragraphs.push(pickFreshVariant("fv_s_p6", [
        `掠奪逼近滅頂懸崖！${topName}感著濕熱深處瘋狂痙攣絞咬，一手繞前惡意套弄被迫泛紅泌液的前端，後方更專挑敏感紅心連環狠撞！前後夾擊徹底擊潰防線，${botName}盈淚失神爆出一聲淒艷高吟：「呃啊啊——！不要……唔啊——！」玉軀弓起抽搐，前端噴灑股股熾白濁液濺落小腹！${topName}低吼著鎖死癱軟腰臀頂至最盡頭，滾燙濃稠精液一股接一股全數灌進最深腹腔！`,
        `暗夜掠奪終於推至崩潰臨界！灼熱嫩壁失控一陣陣緊縮吞咬，${topName}惡意捉住被迫泛紅發亮的前端快意揉弄，同時沉腰朝腹內紅心發動疾風驟雨般的最後重頂！身不由己的羞辱感徹底淹沒理智，${botName}仰頸哭喊出淒厲甜啞的高吟：「啊——！別射在裡頭……不行了……唔啊啊——！」修長玉軀劇烈弓顫噴出股股熾白濁液；${topName}眼底燃火、死扣軟腰狠頂到底，伴著暗啞低吼將滾沸濃精盡數灌入痙攣深處！`
      ]));

      const outBit = bottomLosesChuzi
        ? `炙熱男根緩緩抽離，紅腫難合的幽口「汩汩」湧出混著淡紅落紅的乳白濃精，沿白皙微顫大腿內側滑落浸濕錦褥。`
        : `男根緩緩退開，紅腫微張的後穴猶自輕顫，濃稠乳白精液「汩汩」滑落汗濕腿根，與胸腹白濁、青紫紅梅印痕交織成淒艷囚愛圖景。`;
      const pctText = Math.round((pregChance || 0.2) * 100);
      const firstTag = anyFirstNight
        ? `【劫難破身 · ${topLosesYuanyang && bottomLosesChuzi ? "元陽處子雙破" : (bottomLosesChuzi ? `${botName}處子遭強破` : `${topName}元陽初泄`)}】`
        : "";
      const pregText = conceived
        ? `更令心寒的是，這場強迫內射裡（機率 ${pctText}%${victimIsTop ? " · 攻方亦難免受孕" : ""}），「${bioFatherName}」血脈竟悄然落根化作劫餘秘胎！`
        : (receiverPregnant ? `（所幸原有胎脈未致墜落。）` : (receiverOverAge ? `（已逾適孕之齡，未添孽脈。）` : `（本次強迫內射受孕判定 ${pctText}%，所幸未孕。）`));
      paragraphs.push(pickFreshVariant("fv_s_p7", [
        `喘息漸寂，${topName}吻過肩頭齒痕緩緩起身。${outBit}${firstTag}${topName}整冠落鎖離去，${botName}強撐發軟雙臂攏回殘衣，指尖攥血卻不再落淚，將「${topName}」刻入骨髓誓報血仇！${pregText}`,
        `暗閣重歸死寂，${topName}撫過對方汗濕鬢角冷笑抽身。${outBit}${firstTag}待鐵鎖再度合上，${botName}忍著下身鈍痛拾回碎裂中衣護住滿身青紫，雙眸冷冽如霜，發誓終有一日要將「${topName}」斬於刃下！${pregText}`
      ]));
    } else {
      // Multi-aggressor (3P / 4P) dark-romantic Haitang possessive-abduction narrative (~2,000 chars)
      const n1 = agg1.name;
      const n2 = agg2.name;
      const n3 = agg3 ? agg3.name : null;
      const gangPhrase = n3 ? `「${n1}」「${n2}」與「${n3}」三人` : `「${n1}」與「${n2}」二人`;

      // Paragraph 1: Dark gothic setting + multi-captor entrance & tragic resolve (~280 chars)
      paragraphs.push(pickFreshVariant("fv_m_p1", [
        `寒雨敲窗，夜色沉如濃墨。${sc.place}重門落鎖，空氣裡浮動著${sc.air}。${sc.light}。${botName}無力跌落${sc.bed}上，${sc.restraint}。未及喘息，門軸輕響反鎖，「${n1}」竟與「${n2}」${n3 ? `、「${n3}」` : ""}並肩跨入暗閣，數道修長陰沉的高大身影瞬間將榻上孤潔絕色的美人圍困在幽紅暗影中央。${victimRoleNote}！${topVictimBit}面對${gangPhrase}這群偏執貪婪的掠奪者，${botName}銀牙咬出一縷猩紅血絲，心底卻淬出刀鋒般冰冷的求生執念——只要今夜咬牙熬過這場人間煉獄活著踏出暗閣，來日定要將${allAggNames}一個接一個連根拔除、血債血償！`,
        `朔風捲雨打濕重簷，夜色森寒無邊。${sc.place}鐵閂落定隔絕人煙，滿室充斥${sc.air}。${sc.light}。${botName}倒伏於${sc.bed}之上，${sc.restraint}。轉瞬暗門復啟，「${n1}」領著「${n2}」${n3 ? `與「${n3}」` : ""}緩步圍攏榻畔，幾道虎視眈眈的陰冷身影將這抹孤傲清影徹底鎖在紅帳囚籠之中。${victimRoleNote}！${topVictimBit}望著${gangPhrase}毫不掩飾的炙熱貪慾，${botName}強嚥下喉間腥甜，眼底凝結不化霜刃——今宵受盡群魔折辱又何妨，只要不死，他日定教${allAggNames}全數伏誅謝罪！`
      ]));

      // Paragraph 2: Dark obsessive dialogue, tearing silk robes, multi-hand kissing & restraints (~270 chars)
      paragraphs.push(pickFreshVariant("fv_m_p2", [
        `「這般如寒梅映雪的絕色玉骨，獨賞豈不可惜？」${n2}執起一縷散落青絲輕嗅，眸光暗紅迷狂，「${victimIsTop ? "聽聞平日向來高傲居上，今夜倒要親眼瞧瞧在我們幾人掌下如何折腰綻淚、滿腹承歡。" : "這雙含恨微濕的異彩明眸，可比滿城春色更令人心醉神迷、難以自拔。"}」${botName}冷眸如霜，字字淬血：「${allAggNames}，你們這群卑劣無恥之徒，只要我尚留一息，來日必教爾等灰飛煙滅！」${n1}低笑著抬起他蒼白下頷：「既這般烈性，今宵便由我先折這枝孤梅，其後再逐一共享！」裂帛聲接連炸響，華貴錦袍與中衣頃刻碎落榻畔，${n2}與${n3 || n1}強勢分開掙扎玉腿並扣緊雪肩，數雙炙熱唇掌同時覆上雪白脖頸、鎖骨與微立紅櫻吮咬啃噬，在冰肌玉骨上烙滿紅紫痕跡。`,
        `「九州難尋的清貴絕色如今盡在掌中，自當幾人一同仔細品嚐。」${n2}冰涼指節掠過微顫耳垂低笑，「${victimIsTop ? "平日傲視群雄的攻君落入此間，不知同時受我們幾人折腰貫穿時，還能強撐幾分體面？" : "越是冷傲不屈的眸光，在我們幾人掌下染滿淚霧時便越發銷魂蝕骨。"}」${botName}偏頭冷斥：「${allAggNames}，爾等鼠輩行此禽獸之舉，來日我必親手將你們碎屍萬段！」${n1}不怒反笑，抬指拭去他唇角血絲：「好一張淬毒的冷唇，今夜便由我開頭，再讓諸位兄弟輪番享用！」刺耳裂帛聲連響，華服錦袍瞬間零落床畔，${n2}與${n3 || n1}牢牢鉗制住掙動肩腕與修長雙腿，多張滾燙薄唇齊落胸膛鎖骨與乳尖肆虐啃咬，白玉身軀很快綻滿刺目紅紫印記。`
      ]));

      // Paragraph 3: Captor 1 forced opening & first penetration (Top & Bottom vivid sensations) (~285 chars)
      const multiBreak = bottomLosesChuzi
        ? `守身多年的冰清處子防線竟在群影圍困下被粗暴撕裂，銳痛貫腹，一縷刺目落紅頓時沿緊繃幽口緩緩滲出！`
        : `緊縮抗拒的幽深秘徑遭硬生生撞開擠滿，每一寸脆弱軟肉都被灼熱粗硬無情撐裂貼緊！`;
      paragraphs.push(pickFreshVariant("fv_m_p3", [
        `殘酒與冷香脂膏潑落緊閉股縫激起一陣冷顫，${n1}兩指蠻橫撬開窄口草草抽插撐開，逼得${botName}額角滲汗痛呼：「呃啊……滾開……拿出去……」未待後方軟化，${n1}已雙眼發紅地將粗熱昂揚抵住顫抖幽口，沉腰使盡全力一挺到底！${multiBreak}對率先破關的${n1}而言，剛一沒入便被滾燙緊窒到極點的柔嫩內壁死死箍緊吸附，折辱高嶺之花的扭曲快意直竄脊髓，爽得他低哼著扣緊細腰一路頂進最深；而被強行貫穿的${botName}只覺下腹如遭燒紅鐵刃鑿穿，劇痛與窒息屈辱同時炸開，發出一聲淒厲破碎的痛喊：「啊——！痛……滾出去……要裂開了……！」`,
        `冰冷酒液與香膏淋過緊縮股間惹得玉軀直顫，${n1}毫不容情地硬塞兩指在窄口胡亂抽撐，激得${botName}咬牙痛罵：「滾出去……別碰我……」尚不等緊窒秘道軟化，${n1}已按耐不住將脹硬灼熱的男根抵上紅嫩入口，發狠沉腰一舉貫入最深處！${multiBreak}搶佔頭籌的${n1}頓被灼熱如火、緊窒欲窒的嫩肉層層箍咬絞吸，那份凌虐絕色名士的病態快感直衝天靈，惹得他粗喘低吼；而在群目環伺下遭硬生生破開填實的${botName}只覺下腹被燒紅長釘生鑿到底，撕裂劇痛與無盡恥辱轟然爆裂，仰頸發出一聲泣血痛呼：「呃啊——！好痛……放開……滾出去……！」`
      ]));

      // Paragraph 4: Captor 1 relentless assault, Captor 2 teasing & first deep internal creampie (~260 chars)
      paragraphs.push(pickFreshVariant("fv_m_p4", [
        `密集沉重的肉體拍擊聲很快迴盪暗閣，${n1}雙掌鉗緊纖韌腰窩大開大合地在緊熱甬道間狂暴抽插，每一次重撞皆逼得${botName}仰起雪頸、清淚滑落鬢邊。一旁的${n2}則俯身榻畔，修長手指摩挲著他被咬紅的唇瓣與淚眼，語聲低啞而殘酷：「瞧他含恨哭喘的模樣多麼勾人魂魄，快些讓位與我也好好嘗嘗。」在${n1}數十下疾驟深頂後，被緊熱嫩壁絞得神魂俱醉的${n1}終於滾出一聲粗啞低吼，死按顫抖腰臀頂至盡頭，滾燙濃稠的精液一股接一股毫無保留地全數噴射進${botName}體內最深處，燙得他小腹劇縮哀喘：「呃啊……別射在裡頭……好燙……！」`,
        `沉悶刺耳的肉體撞擊混著滑膩水聲炸滿暗室，${n1}扣緊汗濕腰肢如狂風驟雨般大開大合深鑿，撞得${botName}全身發顫、眼尾清淚不斷滑入青絲。守候榻側的${n2}惡意捏住他微紅下頷迫其看向自己，嗓音陰沉痴狂：「這般含淚強忍的絕色風情，可別叫你一人佔盡，快些退開換我來開拓！」連番數十記猛烈深撞後，被濕緊軟肉瘋狂絞吸的${n1}終於低吼失控，鎖死微抖細腰狠頂入最深，將滾沸濃精一波接一波全數傾瀉進腹腔最底，燙得${botName}驚喘顫抖：「唔啊……滾出去……別射進來……太燙了……！」`
      ]));

      // Paragraph 5: Captor 2 seamless relay penetration (+ optional Captor 3) + Captive Theme / Phys / Lewd Overlay (~330 chars)
      const thirdWave = n3
        ? `待${n2}啞吼著將第二肚子滾燙熱精全數灌進深處退開，守候在側的「${n3}」旋即將淚眼迷離的${botName}翻壓成跪伏姿態，壓著汗濕雪背自後方展開第三輪毫無憐惜的強行貫穿，直至也將滾沸濃精盡數射進痙攣深處！`
        : `在${n2}瘋狂深撞與${n1}從旁肆意揉弄胸前紅櫻及前端的雙重夾擊下，${botName}被一步步逼向生理與神志的雙重崩潰！`;
      const capOverlayMulti = buildCaptiveThemeProse(captiveThemeObj, true, rawAggs, botName, npPosObj);
      const capPhysMulti = buildPhysiologyProse(n1, botName, victimObj, true);
      const capLewdMulti = buildLewdReactionProse(agg1, victimObj, n1, botName, true);
      const multiRelayLead = pickFreshVariant("fv_m_p5", [
        `未待他緩過半口氣，${n1}甫退開、紅腫幽口正「汩汩」湧出第一股滾燙白濁之際，早已按捺不住的${n2}便一把抬高他發軟玉腿架上肩頭，扶著滾燙昂揚沿著滿溢熱精的濕滑秘口長驅直入到底！濃稠精水隨著疾驟抽送發出羞恥清晰的「噗嗤」水聲——前人留下的滿腔熱精宛如最靡麗的潤滑，緊熱發顫的軟肉死死吸附著${n2}，爽得他眼眶發紅加倍狠頂；而連續承受毫無間歇貫穿與深處紅心重碾的${botName}神志徹底崩潰，強撐的斥罵全碎成哭腔顫吟：「唔啊啊……已經滿了……別再進來了……求……停下……」`,
        `不給半分喘息之機，${n1}剛撤出而充血紅腫的秘穴猶在湧溢白濁，眼底燃火的${n2}已鐵掌扣住雪臀將人拖回身前，扶著粗熱硬挺踩著前人留下的滑膩濃精毫無阻滯地狠插到底！每一記兇猛進退皆搗出大片濃稠精水與羞恥「噗嗤」水響——裹著滾燙白濁卻依然緊咬收縮的柔嫩內壁把${n2}夾得神魂欲醉、狠命重鑿敏感紅心；接連遭兩人無情撐滿貫穿的${botName}防線土崩瓦解，嘶啞斥罵徹底碎作絕望淚吟：「啊嗯……裡頭兜不住了……不要再頂了……求求……停下……」`
      ]);
      paragraphs.push(`${multiRelayLead}${capOverlayMulti}${capPhysMulti}${capLewdMulti}`);

      // Paragraph 6: Overwhelming multi-captor climax & final internal creampie (~240 chars)
      paragraphs.push(pickFreshVariant("fv_m_p6", [
        `${thirdWave}前後左右無處可逃的滅頂感官風暴終於擊潰身體最後一道堤防，${botName}無力仰起滿是紅痕的雪頸，爆出一聲沙啞淒艷的高亢哭吟：「呃啊啊——！！不行了……要……唔啊——！」修長玉軀如離水之魚般劇烈弓起抽搐，在無法自控的極致羞辱高潮裡，前端顫抖噴灑出數股熾白濁液濺落平坦小腹！最後深埋其中的${n3 || n2}被瘋狂絞緊的嫩壁榨乾最後自持，死按癱軟腰肢狠狠頂至最盡頭，低吼著將最後一大股滾燙濃精盡數澆灌進腹腔深處！`,
        `${thirdWave}四面八方湧來的凌虐與強制刺激終究徹底瓦解軀體自控，${botName}淚眼失焦、無助仰起斑駁紅痕的脖頸，發出一聲撕裂夜色的淒艷高吟：「唔啊啊——！！不要……別再灌進來了……啊——！」清瘦玉軀劇烈反弓抽搐，在屈辱與崩潰交織的強制高潮中，前端失控吐出數股熾白愛液濺亮小腹；深埋其內的${n3 || n2}被痙攣嫩肉絞得脊骨發麻，鐵臂死按顫抖腰臀狠頂到底，伴著粗重悶吼把最後一大股灼熱白濁盡數傾瀉灌滿腹心！`
      ]));

      // Paragraph 7: Mixed semen outflow visuals & tragic Haitang beauty tableau (~210 chars)
      paragraphs.push(pickFreshVariant("fv_m_p7", [
        `漫長得令人窒息的暗夜折磨終於暫歇。${gangPhrase}意猶未盡地抽身整衣，被${rawAggs.length}人輪番強行貫穿內射的柔嫩後穴早已紅腫微張得合不攏口，混雜著多名掠奪者滾燙濃稠的乳白精液${bottomLosesChuzi ? "與幾絲刺目落紅" : ""}頓時像潰堤般「汩汩」湧流而出，順著汗濕打顫的大腿內側一路淌落浸濕暗紅錦褥。幽紅燭影之下，${botName}無力側蜷榻間，從鎖骨、雪胸到纖腰處處綻滿青紫指印與交錯齒痕，小腹與腿間盡數沾滿黏膩白濁，淒艷得令人心碎。`,
        `無邊暗夜的群掠折辱總算畫下休止。${gangPhrase}滿目饜足地先後抽身退開，被${rawAggs.length}人輪番蠻橫灌滿的嬌嫩秘口早腫得微敞難合，交雜著數人灼熱濃稠的乳白精液${bottomLosesChuzi ? "與數縷艷麗落紅" : ""}隨即一縷接一縷「汩汩」淌落，沿著汗濕雪白的大腿內側蔓延浸透猩紅錦單。殘燭映亮榻上無力微顫的清絕身影，玉軀上下盡是青紫指痕、紅梅齒印與大片白濁，破敗卻淒美得驚心動魄。`
      ]));

      // Paragraph 8: Bitter dark aftermath, blood oath & pregnancy outcome (~195 chars)
      const pctText = Math.round((pregChance || 0.2) * 100);
      const firstTag = anyFirstNight
        ? `【劫難破身 · ${topLosesYuanyang && bottomLosesChuzi ? "元陽處子雙破" : (bottomLosesChuzi ? `${botName}處子之身慘遭強破` : `${topName}元陽初泄`)}】`
        : "";
      const pregText = conceived
        ? `更令人心底發寒的是，就在這場多人輪番強迫內射裡（受孕判定 ${pctText}%${victimIsTop ? " · 縱為攻方亦難免受孕" : ""}），「${bioFatherName}」的一粒命運孽種竟悄然在${botName}腹中落地生根，成為血淚劫餘秘胎！`
        : (receiverPregnant ? `（所幸原有胎脈竭力護持未致墜落。）` : (receiverOverAge ? `（已逾適孕之齡，未添孽緣血脈。）` : `（本次遭 ${rawAggs.length} 人輪番強迫內射受孕判定 ${pctText}%，所幸未受孕。）`));
      paragraphs.push(pickFreshVariant("fv_m_p8", [
        `${firstTag}【暗夜奇恥 · 銘心血仇】${allAggNames}冷笑著丟下威脅後重新落鎖離去。暗閣重歸寂靜，${botName}強撐發顫玉臂將碎裂中衣攏回滿是紅痕與污濁的身軀，指尖攥血卻不再流一滴軟淚。窗外冷雨依舊，今宵血恥與「${allAggNames}」之名已如烙鐵般深印骨髓——此仇不報，誓不為人！${pregText}`,
        `${firstTag}【暗夜奇恥 · 刻骨死仇】${allAggNames}戲謔留下幾句囚愛狂言，隨後反鎖重門揚長而去。死寂暗室內，${botName}強忍劇痛扯過殘破衣衫遮住滿身青紫與殘濁，淚痕已乾而眼底冷焰焚天。雨聲敲窗不絕，他默念著「${allAggNames}」之名立誓：來日破籠之際，必叫爾等血償今夜每一分折辱！${pregText}`
      ]));
    }

    return {
      title: `${sc.titleTag} · ${contextLabel || `${botName}遭${allAggNames}${isMulti ? "輪番強掠折辱" : "強取豪奪折辱"}`}`,
      cg: sc.cg,
      paragraphs
    };
  }

  // Ancestor spirit dream events (direct playful homage to House of Legacy's cemetery dreams!)
  const ANCESTOR_DREAMS = [
    "夢中見先祖坐在宗祠供桌前皺眉嘆氣：「今年燒的紙衣裳針腳太粗，雲紋滾邊才時興，莫叫別家先祖笑話咱家寒酸！」",
    "夢見兩位先父溫和含笑：「祠堂香火又旺了幾分，見你沒被血仇壓垮、一步步重立門庭，我們在九泉之下也安心了。」",
    "先祖在夢中輕叩案几：「祭祀用的陳釀太淡啦，下回記得備上會稽二十年的花雕，再多添些桂花糕！」",
    "夢裡先父拍了拍你的肩：「榮華富貴終歸過眼雲煙，子孫平安喜樂、血脈不斷，才是世家百年不倒的根基。」",
    "夢中先祖提醒：「黑風寨匪眾背後牽扯朝中大員，行事切記留三分後手，不可逞一時之勇。」"
  ];

  // Dynamic incoming private letter templates
  function generateLetter(state, npc) {
    const p = state.player;
    const isBioKinLtr = !!(typeof GameEngine !== "undefined" && GameEngine.isPlayerBioKin && GameEngine.isPlayerBioKin(npc, state));
    const isTaboo = !!(npc.marriedToChildId || npc.isPriorGenElder || npc.relation === "先代長輩" || isBioKinLtr);
    const mainSpLtr = state.npcs.find(x => x.alive && x.isSpouse) || null;
    const pureLocked = isPureHead(state) && !!mainSpLtr && mainSpLtr.id !== npc.id;
    const isTakenByOther = !!(npc.spouseNpcId || npc.fianceNpcId);
    const isFriendOnly = !!(npc.bondIntent === "friendship" && !npc.isSpouse && !npc.isSideConsort) || isTakenByOther;
    const nonRomLtr = pureLocked || isFriendOnly;
    const ltrHasComm = (state.shops?.length || 0) > 0 || (state.farms?.length || 0) > 0 || (state.tradeContracts?.length || 0) > 0;
    const ltrHasOff = Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 1;
    const ltrBusyDesc = (ltrHasOff && ltrHasComm) ? "朝堂與商務" : (ltrHasOff ? "朝堂政務" : (ltrHasComm ? "家業與商務" : "生計奔波與重振門庭"));
    let templates;
    if (isTaboo) {
      templates = [
        {
          subject: npc.marriedToChildId ? "親家問安 · 兩府近況家書" : ((npc.isPriorGenElder || npc.relation === "先代長輩") ? "長輩叮嚀 · 族務安康家書" : "骨肉家書 · 宗親問安平安箋"),
          body: `${p.name}見字安好：近日氣候轉涼，聞你料理${state.clanName}內外事務辛勞，特遣家僕送來一箋問候並附潤筆薄銀，盼你保重玉體、穩固門庭，切莫熬夜傷神。`,
          choices: [
            { label: "恭謹回箋請安並致謝厚意", effectText: "友誼 +4 · 銀兩 +55 · 心情 +4", type: "warm" },
            { label: "順便垂詢近來郡中政商風聲", effectText: state.revenge?.resolved ? "耗銀 30 · 友誼 +4 · 計謀 +2 · 商情盤纏" : "耗銀 30 · 友誼 +4 · 計謀 +2 · 查案線索進展", type: "investigate" },
            { label: "簡短回帖致謝，專心處置族務", effectText: "友誼 +3 · 體力 +4", type: "polite" }
          ]
        }
      ];
    } else if ((npc.isSpouse || npc.isSideConsort) && !pureLocked) {
      templates = [
        {
          subject: "枕畔花箋 · 暖閣溫湯盼君早歸",
          body: `${p.name}吾愛親啟：今日午後閒來無事，親手在暖閣換上了你最愛的沉水燻香，又溫了一壺桂花陳釀。你近日忙於${ltrBusyDesc}累瘦了許多，今夜可能早些回房，讓我在燈下替你鬆鬆肩？`,
          choices: [
            { label: "滿懷溫情覆箋，今夜早歸暖閣相擁", effectText: "友誼 +3 · 愛戀 +5 · 情動 +4 · 後宅和睦 +3", type: "intimate_invite" },
            { label: "帶上點心同往花廳聽曲小酌放鬆", effectText: "耗銀 40 · 友誼 +4 · 愛戀 +4 · 藝才 +2 · 心情 +4", type: "date" },
            { label: "回以情箋致歉並送上私房零用", effectText: "友誼 +4 · 愛戀 +5 · 銀兩 +55（伴侶回贈私蓄）· 心情 +4", type: "warm" }
          ]
        },
        {
          subject: "梅下思君 · 內宅瑣事細稟",
          body: `${p.name}見字如晤：府中近日井井有條，我趁晴日替你整理了書齋手稿，又挑了一柄溫潤玉扇備著天熱時用。唯念及你獨自奔波在外，心中總是牽掛，特修小箋報平安。`,
          choices: [
            { label: "親筆寫下柔情長信回慰枕邊人", effectText: "友誼 +4 · 愛戀 +5 · 銀兩 +55 · 心情 +4", type: "warm" },
            { label: "反約今宵紅燭帳底細訴相思", effectText: "友誼 +3 · 愛戀 +5 · 情動 +4（暖閣纏綿更溫存）", type: "intimate_invite" },
            { label: "託人代答平安，忙完即歸", effectText: "友誼 +3 · 體力 +4", type: "polite" }
          ]
        }
      ];
    } else if (npc.isSwornBrother) {
      templates = [
        {
          subject: "金蘭手札 · 亂世互報平安與政商密聞",
          body: `${p.name}賢弟／兄台如晤：亂世風雲變幻，近來各藩動向與坊市行價頗多異動，我替你截下幾條要緊風聲並順手附來一筆盤纏潤銀。他日若逢強敵或朝堂構陷，但憑一紙飛鴿，我必提劍相助！`,
          choices: [
            { label: "豪爽回信致謝並收下義兄弟贈銀", effectText: "友誼 +4 · 銀兩 +55 · 心情 +4", type: "warm" },
            { label: state.revenge?.resolved ? "附禮詳詢朝堂暗流與諸藩商情" : "附禮詳詢朝堂暗流與血仇動向", effectText: state.revenge?.resolved ? "耗銀 30 · 友誼 +4 · 計謀 +2 · 商情盤纏" : "耗銀 30 · 友誼 +4 · 計謀 +2 · 查案線索進展", type: "investigate" },
            { label: "簡覆平安保重，相約來日共飲", effectText: "友誼 +3 · 體力 +4", type: "polite" }
          ]
        }
      ];
      if (!nonRomLtr && ((npc.romance || 0) >= 35 || npc.loveToken || (npc.intimacyCount || 0) > 0)) {
        templates.push({
          subject: "金蘭暗情 · 兄友難抑心緒",
          body: `${p.name}親啟：提筆時原本只想照舊報一聲平安，墨跡落下卻滿紙皆是上次與你對飲時你眼尾微紅的模樣。你我雖曾焚香結拜為義兄弟，可近來每每念及你，胸口那股滾燙牽掛早已越過兄友之誼……今夜月色甚好，不知可願私下小聚一敘心事？`,
          choices: [
            { label: "欣然赴約，與義兄月下聽曲傾訴衷腸", effectText: "耗銀 40 · 友誼 +4 · 愛戀 +4 · 藝才 +2 · 心情 +4", type: "date" },
            { label: "反邀對方夜訪暖閣私會對酌", effectText: "友誼 +3 · 愛戀 +5 · 情動 +4（可順勢纏綿定情）", type: "intimate_invite" },
            { label: "溫言回信珍重情誼並收下贈銀", effectText: "友誼 +4 · 銀兩 +55 · 心情 +4", type: "warm" }
          ]
        });
      }
    } else {
      const canFlirtLetter = !nonRomLtr && (npc.romance || 0) >= 20;
      const hasLetterClan = !!(state.clans && state.clans.some(c => c.id === npc.clanId && c.id !== "clan_bandit"));
      const helpClanText = hasLetterClan ? " · 該世家關係 +4" : "";
      templates = [
        {
          subject: "茶肆偶得消息 · 順道致意",
          body: `${p.name}見字如晤：前幾日在城中茶肆品茗時，偶聞幾樁關於商路行市與${state.revenge?.resolved ? "州郡政務" : "黑風寨動向"}的風聲，又念及你近來${(state.mansion?.main_hall || 0) >= 2 ? "執掌族務操勞" : "修繕祖宅操勞"}，特修書一封並備薄禮相贈，盼你切莫累壞了身子。`,
          choices: [
            { label: "親筆回箋致謝並邀其過府品茗", effectText: nonRomLtr ? "友誼 +4 · 銀兩 +55 · 心情 +4" : "友誼 +4 · 愛戀 +5 · 銀兩 +55 · 心情 +4", type: "warm" },
            { label: "回信詳詢消息細節並附贈見面禮", effectText: state.revenge?.resolved ? "耗銀 30 · 友誼 +4 · 計謀 +2 · 商情盤纏" : "耗銀 30 · 友誼 +4 · 計謀 +2 · 查案線索進展", type: "investigate" },
            { label: "簡短回帖婉謝，專心料理族務", effectText: "友誼 +3 · 體力 +4", type: "polite" }
          ]
        },
        {
          subject: (!nonRomLtr && (npc.romance || 0) >= 40) ? "暗香情箋 · 月下獨思君顏" : "花朝雅集 · 誠邀同遊聽曲",
          body: (!nonRomLtr && (npc.romance || 0) >= 40)
            ? `${p.name}親啟：自上次一別，腦海中竟揮之不去你那雙流光溢彩的異瞳眉眼。今夜月色正好、花影扶疏，不知可願撇開繁雜族務，與我泛舟小酌，單獨說幾句體己話？`
            : `${p.name}親啟：近日城中戲台新排了一齣新戲，茶樓曲社裡也來了幾位擅長絲竹的名家。你整日埋首家事與書卷也太悶了些，不知可願賞臉與我同去聽曲品茗？`,
          choices: [
            pureLocked
              ? { label: "回箋雅賀並託人轉送茶禮", effectText: "友誼 +4 · 銀兩 +55 · 心情 +4", type: "warm" }
              : (isFriendOnly
                ? { label: "欣然赴約，把茶聽曲論道敘交", effectText: "耗銀 40 · 友誼 +4 · 藝才 +2 · 心情 +4", type: "date" }
                : { label: "欣然赴約，把酒聽曲共敘心事", effectText: "耗銀 40 · 友誼 +4 · 愛戀 +4 · 藝才 +2 · 心情 +4", type: "date" }),
            canFlirtLetter
              ? { label: "反邀對方夜訪暖閣私會小酌", effectText: "友誼 +3 · 愛戀 +5 · 情動 +4（可順勢纏綿）", type: "intimate_invite" }
              : { label: "順便相邀茶肆交換坊間商情", effectText: state.revenge?.resolved ? "耗銀 30 · 友誼 +4 · 計謀 +2 · 商情盤纏" : "耗銀 30 · 友誼 +4 · 計謀 +2 · 商情／線索進展", type: "investigate" },
            { label: "託詞事務繁忙，改日再聚", effectText: "友誼 -2 · 體力 +4", type: "decline" }
          ]
        },
        {
          subject: "郡城風波 · 懇請援手一二",
          body: `${p.name}足下：近日府中周轉略有滯礙，加之政敵在旁散播流言，處境頗為掣肘。思前想後，唯有你信義素著，不知貴府可願伸手相助？來日必厚報。`,
          choices: [
            { label: "慷慨解囊，以銀錢與名望力挺", effectText: nonRomLtr ? `耗銀 120 · 友誼 +4 · 聲望 +3${helpClanText}` : `耗銀 120 · 友誼 +4 · 愛戀 +4 · 聲望 +3${helpClanText}`, type: "help_money" },
            { label: "親寫辯詞策論，替其化解流言", effectText: nonRomLtr ? "依文才/計謀檢定 · 成功友誼 +4 · 聲望 +5" : "依文才/計謀檢定 · 成功友誼 +4 · 愛戀 +4 · 聲望 +5", type: "help_wit" },
            { label: "量力而行，回信寬慰但婉拒資助", effectText: "友誼 -2 · 體力 +4", type: "decline" }
          ]
        }
      ];
    }
    const tpl = pick(templates);
    return {
      id: "ltr_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      npcId: npc.id,
      npcName: npc.name,
      dateStr: `第${state.date.year}年${state.date.month}月${state.date.day}日`,
      subject: tpl.subject,
      body: tpl.body,
      choices: tpl.choices,
      read: false,
      replied: false
    };
  }

  // Generate interactive provincial/official or self-matchmaking correspondence letters from clan children
  function generateChildLetter(state, child, info = {}) {
    if (!child || !child.alive || child.abductedByNpcId) return null;
    const p = state.player;
    const genDiff = (child.generation || ((state.generation || 1) + 1)) - (state.generation || 1);
    const elderSalute = genDiff <= 0 ? "家主兄長尊鑒" : (genDiff === 1 ? "父親大人膝下敬稟" : (genDiff === 2 ? "祖父大人膝下敬稟" : "尊長大人膝下敬稟"));
    const elderSaluteShort = genDiff <= 0 ? "家主兄長尊鑒" : (genDiff === 1 ? "父親大人尊鑒" : (genDiff === 2 ? "祖父大人尊鑒" : "尊長大人尊鑒"));
    const selfRef = genDiff <= 0 ? "族弟" : (genDiff === 1 ? "兒" : (genDiff === 2 ? "孫" : "曾孫"));
    const isBranchLord = !!info.prefName;
    const offTitle = info.officialTitle || ((child.officialRank || 0) >= 1 ? (OFFICIAL_RANKS[child.officialRank]?.title || "") : "");
    const mustSelfMatch = !isBranchLord && !offTitle;
    const eligibleForSelfMatch = child.age >= 16 && !child.pregnancy && !child.abductedByNpcId && (!child.spouseName || (child.spouseWidowed && !child.isPureLove));
    const canSelfMatch = eligibleForSelfMatch && !!(info.forceMatchProposal || mustSelfMatch || Math.random() < 0.42);
    if (!eligibleForSelfMatch && mustSelfMatch) return null;
    if (canSelfMatch) {
      const chSocTier = (typeof GameEngine !== "undefined" && GameEngine.getSocialStatus) ? GameEngine.getSocialStatus(state).tier : 0;
      const matchClans = (state.clans || []).filter(cl => cl.id !== "clan_bandit" && (cl.relation || 0) >= -15 && (cl.id !== "clan_crown" || chSocTier >= 3 || !!state.isRoyalKin));
      const targetClan = (info.proposedClanId ? matchClans.find(cl => cl.id === info.proposedClanId) : null) || (matchClans.length ? pick(matchClans) : null);
      if (targetClan) {
        const placeLabel = isBranchLord ? `坐鎮「${info.prefName}別院」` : (offTitle ? `任職「${offTitle}」` : "外出遊歷雅集");
        return {
          id: "ltr_ch_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
          isChildLetter: true,
          isMatchProposal: true,
          childId: child.id,
          proposedClanId: targetClan.id,
          proposedClanName: targetClan.name,
          npcId: child.id,
          npcName: child.name,
          senderTag: isBranchLord ? `${info.prefName}別房主 · 自請議親` : "成年族嗣 · 自請議親",
          dateStr: `第${state.date.year}年${state.date.month}月${state.date.day}日`,
          subject: `族嗣自請議親 · 傾慕「${targetClan.name}」良緣`,
          body: `${elderSalute}：${selfRef}「${child.name}」近日${placeLabel}之際，於詩會茶席結識了「${targetClan.name}（${targetClan.tier}）」一位氣度溫雅、才貌出眾的同齡俊彥，彼此傾蓋如故、頗有相知之意。${selfRef}不敢私專終身大事，特修飛鴿家書稟呈尊親，懇請家主裁奪並代為遣媒提親！`,
          choices: [
            { label: `核准良緣 · 備聘 150 兩與「${targetClan.name}」締親`, effectText: "耗銀 150 · 正式與該望族完婚並收高門奩儀回禮 · 親情 +4 · 和睦 +3", type: "child_match_approve" },
            { label: "先遣媒官查訪家風並與對族通好", effectText: "免費 · 對族關係 +4 · 該子魅力 +2 · 親情 +4 · 聲望 +4", type: "child_match_visit" },
            { label: "勉其先立功業，婚事待日後再議", effectText: "免費 · 該子文才/計謀各 +2 · 親情 +4 · 體力 +4", type: "child_match_delay" }
          ],
          read: false,
          replied: false
        };
      }
      if (mustSelfMatch) return null;
    }
    const tpl = isBranchLord
      ? {
        subject: `外郡別房家書 · ${info.prefName}商情與平安稟報`,
        body: `${elderSalute}：${selfRef}「${child.name}」自奉命坐鎮「${info.prefName}別院」以來，每日巡視庫房商棧、打點地方紳商，不敢有絲毫懈怠。近來本郡市井買賣漸旺，${selfRef}已將盈餘細細入帳，並探得幾處低價糧源，特遣信鴿飛書請示家主裁斷，並問祖宅尊親安好！`,
        choices: [
          { label: "批紅嘉勉並收下別房回寄盈餘銀", effectText: "親情 +4 · 該子商才 +2 · 白銀 +95 兩 · 後宅和睦 +3", type: "child_praise" },
          { label: "撥銀 60 兩令其就地擴倉囤糧拓市", effectText: "耗銀 60 · 該子計謀 +3/商才 +2 · 聲望 +3 · 粗糧 +20 擔", type: "child_expand" },
          { label: "溫言回書叮囑保重身體莫忘歸省", effectText: "親情 +4 · 心情 +4 · 體力 +4", type: "child_comfort" }
        ]
      }
      : {
        subject: `外放族嗣官書 · ${offTitle || "在官"}任上密稟`,
        body: `${elderSaluteShort}：${selfRef}「${child.name}」忝居「${offTitle || "朝官"}」之職，承蒙${state.clanName}家學訓誨，任上審理詞訟、籌辦糧賦皆力求清正。近日朝中諸部頗多風聲，${selfRef}特修密箋稟明官場動向，盼得家主指點迷津！`,
        choices: [
          { label: "親筆回書面授清廉為官與權衡之道", effectText: "該子文才 +2/計謀 +2 · 家主政績 +3 · 清譽 +3 · 忌憚 -5", type: "child_court" },
          { label: "附銀 60 兩助其於任上施粥修渠博望", effectText: "耗銀 60 · 親情 +4 · 聲望 +3 · 政績 +4 · 清譽 +4", type: "child_expand" },
          { label: "簡覆平安保重，叮囑切莫操勞過度", effectText: "親情 +4 · 心情 +4 · 體力 +4", type: "child_comfort" }
        ]
      };
    return {
      id: "ltr_ch_" + Date.now() + "_" + Math.floor(Math.random() * 9999),
      isChildLetter: true,
      childId: child.id,
      npcId: child.id,
      npcName: child.name,
      senderTag: isBranchLord ? `${info.prefName}別房主` : `在官族嗣 · ${offTitle}`,
      dateStr: `第${state.date.year}年${state.date.month}月${state.date.day}日`,
      subject: tpl.subject,
      body: tpl.body,
      choices: tpl.choices,
      read: false,
      replied: false
    };
  }

  // 188 rich balanced interactive events: 28 chaotic-era & political-life + 14 street-life + 86 House-of-Legacy & inter-clan diplomacy + 60 romance, clan-passion & wartime events
  // Orchestrated by an equilibrium director (fortuneMeter + max-2 streak guard) so fortune never stays permanently lucky or unlucky.
  function generateRandomEvent(state, categoryFilter = null) {
    const p = state.player;
    const pref = PREFECTURES.find(x => x.id === state.currentPrefId) || PREFECTURES[1];
    const pactBoost = Math.min(18, state.clans.filter(c => c.bloodPact && c.id !== "clan_bandit").length * 6);
    const isBloodFeud = n => !!(n && (n.relation === "血仇宿敵" || (n.affinity || 0) <= -80));
    const isFreeLive = n => !!(n && n.alive && !n.abductedByNpcId && !(n.imprisonedMonths > 0));
    const activeBg = (typeof GameEngine !== "undefined" && GameEngine.resolveActiveBodyguard)
      ? GameEngine.resolveActiveBodyguard()
      : (state.bodyguard || null);
    const bodyguardBoost = activeBg ? 10 : 0;
    const guardBoost = (state.guards || 0) * 4 + (state.escortLevel || 0) * 6 + bodyguardBoost + (state.clanStance === "stance_martial" ? 8 : 0) + pactBoost + state.npcs.filter(n => n.isRetainer && isFreeLive(n) && !isBloodFeud(n) && n.retainerDuty === "guard_captain").length * 8;
    const luckyBoost = (p.gifts || []).includes("吉星高照") ? 6 : 0;
    const combatProb = Math.min(95, Math.max(35, Math.round(38 + p.stats.mar * 0.52 + (state.mansion.gate_wall || 0) * 4 + guardBoost + luckyBoost)));
    const marProb = combatProb;
    const witProb = Math.min(95, Math.max(38, Math.round(40 + (p.stats.lit + p.stats.sch) * 0.36 + luckyBoost)));
    const litProb = Math.min(95, Math.max(38, Math.round(40 + p.stats.lit * 0.52 + (p.stats.sch || 40) * 0.14 + luckyBoost)));
    const medProb = Math.min(95, witProb + ((p.skills || []).includes("杏林妙手") ? 15 : 0));
    const comProb = Math.min(95, Math.max(38, Math.round(40 + (p.stats.com + p.stats.sch) * 0.36 + luckyBoost)));
    const chaProb = Math.min(95, Math.max(42, Math.round(42 + (p.stats.cha + p.stats.art) * 0.34 + luckyBoost)));
    const lawProb = Math.min(95, Math.max(38, Math.round(38 + (p.stats.lit + p.stats.sch) * 0.34 + Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) * 3 + Math.floor((p.gauges.influence || 0) / 10) + Math.floor(pactBoost * 0.5) + luckyBoost)));
    const duelProb = Math.max(combatProb, witProb);
    const taxAmt = Math.min(180, Math.max(45, Math.round(state.resources.silver * 0.14)));
    const curSeason = state.date?.season || "春";
    const curMonth = state.date?.month || 1;
    const hasRebelPref = (state.prefectures || []).some(pr => !pr.pacified);
    const rawSpousePool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && (n.isSpouse || n.isSideConsort));
    const mainSpouseObj = rawSpousePool.find(n => n.isSpouse) || null;
    const pureLockedGlobal = isPureHead(state) && state.npcs.some(n => n.alive && n.isSpouse);
    const spousePool = pureLockedGlobal ? (mainSpouseObj ? [mainSpouseObj] : []) : rawSpousePool;
    const mainPartner = mainSpouseObj || spousePool[0] || null;
    const secondPartner = spousePool.find(n => mainPartner && n.id !== mainPartner.id) || null;
    const lowestPartner = spousePool.length ? spousePool.slice().sort((a, b) => (a.affinity || 0) - (b.affinity || 0))[0] : null;
    const curHarmony = p.gauges.harmony || 0;
    const curComposure = p.gauges.composure || 0;
    const curCleanRep = p.gauges.cleanRep || 0;
    const minSpouseAff = lowestPartner ? (lowestPartner.affinity || 0) : 100;
    const isHomeKid = c => !!(c && c.alive && !c.expelled && !c.splitOut && !c.inPalace && !c.abductedByNpcId);
    const isClanKid = c => !!(c && c.alive && !c.expelled);
    const isBioKin = (a, b) => (typeof GameEngine !== "undefined" && GameEngine.isBiologicalKinPair) ? GameEngine.isBiologicalKinPair(a, b) : false;
    const isRomEligible = n => isFreeLive(n) && n.met && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.marriedToChildId && !n.isPriorGenElder && n.relation !== "先代長輩" && !isBioKin(p, n) && !n.spouseNpcId && !n.fianceNpcId && !(n.bondIntent === "friendship" && !n.isSpouse && !n.isSideConsort) && !(n.isSwornBrother && !n.isSpouse && !n.isSideConsort && n.bondIntent !== "romance" && !n.loveToken && (n.romance || 0) < 35) && (!pureLockedGlobal || n.isSpouse) && (n.isSpouse || n.isSideConsort || (n.romance || 0) >= 20);
    const romPool = state.npcs.filter(isRomEligible).sort((a, b) => (b.romance || 0) - (a.romance || 0) || (b.affinity || 0) - (a.affinity || 0));
    const topRom = romPool[0] || null;
    const secondRom = romPool[1] || null;
    const desireTarget = pureLockedGlobal ? mainSpouseObj : (mainPartner || topRom);
    const secondDesire = pureLockedGlobal ? null : (secondPartner || romPool.find(n => desireTarget && n.id !== desireTarget.id) || secondRom);
    const outsideRom = pureLockedGlobal ? null : (romPool.find(n => !n.isSpouse && !n.isSideConsort && (n.romance || 0) >= 25) || null);
    const unmarriedRom = pureLockedGlobal ? null : (romPool.find(n => !n.isSpouse && !n.isSideConsort && (n.romance || 0) >= 35) || null);
    const unmarriedClanRom = pureLockedGlobal ? null : (romPool.find(n => !n.isSpouse && !n.isSideConsort && (n.romance || 0) >= 45) || null);
    const swornRom = (pureLockedGlobal || p.pregnancy) ? null : (state.npcs.filter(n => isFreeLive(n) && n.met && !isBloodFeud(n) && !n.pregnancy && n.isSwornBrother && !n.isSpouse && !n.isSideConsort && !n.spouseNpcId && !n.fianceNpcId && n.bondIntent !== "friendship" && !n.marriedToChildId && !n.isPriorGenElder && n.relation !== "先代長輩" && !isBioKin(p, n) && (n.romance || 0) >= 25).sort((a, b) => (b.romance || 0) - (a.romance || 0))[0] || null);
    const premaritalVirginTarget = (pureLockedGlobal || p.pregnancy) ? null : (romPool.find(n => {
      if (n.isSpouse || n.isSideConsort || n.pregnancy || (n.romance || 0) < 35) return false;
      const recIsP = (p.role === "受" && n.role !== "受") || (n.role === "攻" && p.role === "互攻");
      const recIsN = (n.role === "受" && p.role !== "受") || (p.role === "攻" && n.role === "互攻");
      if (recIsP) return !!p.virginity?.chuzi;
      if (recIsN) return !!n.virginity?.chuzi;
      return !!(p.virginity?.chuzi || n.virginity?.chuzi);
    }) || null);
    const aliveKid = state.children.find(isHomeKid) || null;
    const adultChild = state.children.find(c => isHomeKid(c) && c.age >= 16) || null;
    const unmarriedAdultChild = state.children.find(c => isHomeKid(c) && c.age >= 16 && (!c.spouseName || (c.spouseWidowed && !c.isPureLove))) || null;
    const mainPartnerClan = (mainPartner && mainPartner.clanId && mainPartner.occId !== "occ_bandit")
      ? (state.clans.find(c => c.id === mainPartner.clanId) || null)
      : null;
    const hasActivePalaceConsort = (state.palaceConsorts || []).some(pc => pc.alive !== false);
    const hasPremaritalChastityBreach = (!p.virginity?.chuzi && spousePool.length === 0)
      || spousePool.some(n => n.marriedWithPureBottom === false)
      || (!p.virginity?.chuzi && !!p.virginity?.firstBottomWith && !spousePool.some(n => n.name === p.virginity.firstBottomWith));
    const hasWeddingPurityMerit = (spousePool.length === 0 && !!p.virginity?.chuzi)
      || spousePool.some(n => n.marriedWithPureBottom === true)
      || (spousePool.length >= 1 && !!p.virginity?.chuzi && spousePool.every(n => n.marriedWithPureBottom !== false));
    const campaignChild = state.children.find(c => isHomeKid(c) && c.age >= 15 && !c.pregnancy) || null;
    const annivTarget = mainPartner || romPool.find(n => n.loveToken) || topRom || null;
    const bsPastLover = state.npcs.find(n => isFreeLive(n) && !isBloodFeud(n) && n.intimacyCount > 0 && n.role !== "攻" && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && n.relation !== "先代長輩" && !isBioKin(p, n))
      || state.npcs.find(n => !n.alive && !isBloodFeud(n) && n.intimacyCount > 0 && n.role !== "攻" && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && n.relation !== "先代長輩" && !isBioKin(p, n))
      || null;
    const bsIsPlayerOwn = !pureLockedGlobal && p.role !== "受" && !p.virginity?.yuanyang && !!bsPastLover;
    const bsAdultSon = !bsIsPlayerOwn
      ? (state.children.find(c => isHomeKid(c) && !c.isPureLove && c.age >= 16 && c.role !== "受" && c.generation > state.generation)
        || state.children.find(c => isHomeKid(c) && !c.isPureLove && c.age >= 16 && c.role !== "受" && c.generation === state.generation)
        || null)
      : null;
    const anyRetainer = state.npcs.find(n => isFreeLive(n) && n.isRetainer && !isBloodFeud(n)) || null;
    const accessibleClans = (typeof GameEngine !== "undefined" && GameEngine.getAccessiblePeerClans)
      ? GameEngine.getAccessiblePeerClans(state)
      : state.clans.filter(c => c.id !== "clan_bandit" && c.id !== "clan_crown");
    const nonBanditClans = (typeof GameEngine !== "undefined" && GameEngine.getAccessiblePeerClans)
      ? GameEngine.getAccessiblePeerClans(state, true)
      : state.clans.filter(c => c.id !== "clan_bandit" && c.id !== "clan_crown");
    const rivalClan = nonBanditClans.length ? pick(nonBanditClans) : (accessibleClans[0] || state.clans.find(c => c.id !== "clan_bandit" && c.id !== "clan_crown") || null);
    const alliedClan = nonBanditClans.find(c => c.allied || c.bloodPact) || rivalClan;
    const hasAlliedClan = nonBanditClans.some(c => c.allied || c.bloodPact);
    const socialTier = (typeof GameEngine !== "undefined" && GameEngine.getSocialStatus) ? GameEngine.getSocialStatus(state).tier : 0;
    const clanRank = (typeof GameEngine !== "undefined" && GameEngine.getClanTier) ? GameEngine.getClanTier(state.resources.reputation).rank : 1;
    const effOff = Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0);
    const hasHome = (state.mansion.main_hall || 0) >= 1;
    const hasWall = (state.mansion.gate_wall || 0) >= 1;
    const hasHall = (state.mansion.ancestral_hall || 0) >= 1;
    const hasAsset = state.shops.length > 0 || state.farms.length > 0;
    const hasCommerce = hasAsset || (state.tradeContracts || []).length > 0;
    const hasServants = (state.servants || 0) > 0;
    const hasHousehold = spousePool.length > 0 || !!aliveKid || hasServants;

    const chaosEvents = [
      {
        id: "evt_bandit_scout", category: "chaos", tone: "crisis",
        reqCond: () => !state.revenge.resolved,
        title: "夜霧匪蹤 · 黑風寨探子窺宅",
        cg: CG_BANNERS.war,
        desc: `三更鼓響，夜霧中殘垣外忽有黑影晃動——竟是當年劫殺${state.clanName}的「黑風寨」探子摸到${pref.name}祖宅附近打探虛實！若能趁機生擒審問，必能挖出滅門慘案的關鍵線索。`,
        choices: [
          { title: "【提劍夜擒】親自領人設伏生擒探子逼供", meta: `勝算 ${combatProb}% · 成功獲血仇線索 +1、聲望 +3、繳獲銀兩 +140；失敗健康 -4`, prob: combatProb, action: "evt_bandit_fight" },
          { title: "【將計就計】暗中放走並尾隨追蹤其暗線", meta: `勝算 ${witProb}% · 成功獲血仇線索 +1、計謀 +3、零受傷風險`, prob: witProb, action: "evt_bandit_track" },
          { title: "【重金報官】花 90 兩打點衙門捕快連夜清剿", meta: "耗銀 90 · 100% 穩妥平安 · 聲望 +4", prob: 100, costSilver: 90, action: "evt_bandit_bribe" }
        ]
      },
      {
        id: "evt_ruins_cache", category: "chaos", tone: "blessing",
        reqCond: () => (state.mansion.main_hall || 0) <= 3,
        title: "祖宅殘垣 · 廢墟暗格重見天日",
        cg: CG_BANNERS.mansion,
        desc: `清理祖宅後院坍塌的舊書齋時，在青磚暗格下敲出一隻封蠟紫檀木匣。匣上刻著${state.clanName}族徽，裡頭隱約藏有先祖留下的碎銀、孤本典籍或染血密函，卻也沾著陳年防盜毒粉。`,
        choices: [
          { title: "【細查機關】憑眼力與學識小心拆解暗扣開匣", meta: `勝算 ${witProb}% · 成功獲銀兩 +240、古籍 1 冊${state.revenge?.resolved ? "" : "、暗網線索 +1"}`, prob: witProb, action: "evt_ruins_open" },
          { title: "【請巧匠啟封】花 60 兩延請城中鎖匠穩妥打開", meta: "耗銀 60 · 100% 穩妥獲得銀兩 +190 與聲望 +5", prob: 100, costSilver: 60, action: "evt_ruins_safe" },
          { title: "【敬稟先祖】先於宗祠供奉暗匣，靜候來日", meta: "100% 免費 · 家族聲望 +3 · 心情 +4", prob: 100, action: "evt_ruins_shrine" }
        ]
      },
      {
        id: "evt_noble_banquet", category: "chaos", tone: "tradeoff",
        reqCond: () => socialTier >= 2,
        title: "衣冠畫舫 · 南渡名士詩酒夜宴",
        cg: CG_BANNERS.court,
        desc: `${pref.name}幾家衣冠望族在畫舫擺下夜宴，藩鎮幕僚與數位名公子皆在座。席間有人故意提及${state.clanName}當年遇匪傾覆之舊事，語帶試探，滿座賓客目光齊齊望向你。`,
        choices: [
          { title: "【從容賦詩論政】以文才與氣度折服滿座名流", meta: `勝算 ${witProb}% · 成功聲望 +4、文才 +3`, prob: witProb, action: "evt_banquet_wit" },
          { title: "【豪爽敬酒結交】出資 80 兩廣撒帖箋結識才俊", meta: "耗銀 80 · 100% 結識 2 位不同名士（好感 +4）· 魅力 +2", prob: 100, costSilver: 80, action: "evt_banquet_social" },
          { title: "【冷眼靜觀其變】不動聲色記下各派權貴往來", meta: "100% 免費 · 計謀 +2 · 心情 +5", prob: 100, action: "evt_banquet_watch" }
        ]
      },
      {
        id: "evt_refugee_tide", category: "chaos", tone: "tradeoff",
        reqCond: () => hasWall || hasHome || state.farms.length >= 1,
        title: "五季流民潮 · 飢民叩門求入塢堡",
        cg: CG_BANNERS.chaos,
        desc: `北地藩鎮交兵，數十名衣衫襤褸的流民扶老攜幼逃至${pref.name}，聚在祖宅外叩門哀求一口熱粥與容身之處。十六國以降，大族皆靠收容流民壯大塢堡部曲，然眼前府中糧草亦須精打細算。`,
        choices: [
          { title: "【開倉施粥納丁】撥出 15 擔糧草收留青壯流民", meta: "需糧草≥15 · 免費收得忠誠男僕 +1（未滿上限時）、農莊添佃、聲望 +3、清譽 +3", prob: 100, action: "evt_refugee_accept" },
          { title: "【教其尋活謀生】分給指路乾糧並薦往城中做工", meta: `100% 免費 · 聲望 +5 · 商才 +2${state.revenge?.resolved ? " · 增進坊市商路見聞" : " · 偶得流民口中黑風寨情報"}`, prob: 100, action: "evt_refugee_guide" },
          { title: "【緊閉塢堡自保】亂世自顧不暇，婉言謝絕", meta: "100% 免費 · 糧草無損 · 定力 +4（清譽 -2）", prob: 100, action: "evt_refugee_close" }
        ]
      },
      {
        id: "evt_deserter_raid", category: "chaos", tone: "crisis",
        reqCond: () => hasRebelPref && (hasHome || hasWall || (state.guards || 0) >= 1 || state.date.year >= 2),
        title: "藩鎮潰兵過境 · 持刃強索軍糧",
        cg: CG_BANNERS.chaos,
        desc: `鄰郡節度使火併落敗，一隊滿身血污的散兵游勇流竄至${pref.name}城郊，竟拿著斷槍堵住街口與${hasHome ? "祖宅門前" : "破院巷口"}，狂妄喝令交出「過路軍糧與犒賞銀」，否則便要縱火搶掠！`,
        choices: [
          { title: (state.guards || 0) >= 1 ? "【持兵迎戰驅寇】率護院與鄰里強硬擊退潰兵" : "【持兵迎戰驅寇】聯手街坊青壯強硬擊退潰兵", meta: `勝算 ${combatProb}% · 成功獲軍功 +4、繳獲銀兩 +130、聲望 +3；失敗健康 -4`, prob: combatProb, action: "evt_deserter_fight" },
          { title: "【虛張聲勢智退】假託本地強藩旗號與官府巡營嚇退", meta: `勝算 ${witProb}% · 成功無損退敵、計謀 +3、聲望 +3；失敗被奪少許糧銀`, prob: witProb, action: "evt_deserter_bluff" },
          { title: "【破財消災打發】塞 60 兩碎銀或少許粗糧息事寧人", meta: "耗銀 60（銀不足則扣糧 10 擔）· 100% 平安無事", prob: 100, action: "evt_deserter_pay" }
        ]
      },
      {
        id: "evt_warlord_draft", category: "chaos", tone: "crisis",
        reqCond: () => effOff === 0 && (p.nobilityRank || 0) === 0,
        title: "節度使強徵丁壯 · 軍府招攬書記",
        cg: CG_BANNERS.edict_gate,
        desc: `駐守此方的節度使為備戰沙陀與南藩，下令各戶徵發丁壯與軍餉。軍府都虞候見你儀表不凡、字跡工整，倒提出可讓你入幕暫充十日「節度掌書記」以代兵役。`,
        choices: [
          { title: "【入幕充任掌書記】親赴軍府整理糧冊軍報折抵兵役", meta: `勝算 ${witProb}% · 免費 · 成功得犒銀 +120、軍功 +4、政績 +3並結識一名武將`, prob: witProb, action: "evt_draft_scribe" },
          { title: "【自薦校場比試】以武藝折服都虞候免去族中攤派", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +3、軍功 +4、聲望 +3`, prob: combatProb, action: "evt_draft_martial" },
          { title: "【出資免役銀】繳納 80 兩免役銀安穩留守祖宅", meta: "耗銀 80 · 100% 平安免役 · 心情 +4", prob: 100, costSilver: 80, action: "evt_draft_pay" }
        ]
      },
      {
        id: "evt_beauty_harass", category: "chaos", tone: "crisis",
        reqCond: () => effOff < 5 && (p.nobilityRank || 0) === 0,
        title: "長街起風波 · 豪奴垂涎異瞳絕色",
        cg: CG_BANNERS.chamber,
        desc: `你獨自穿過長街坊市時，幾名藩鎮權貴家的囂張豪奴瞧見你那雙流光溢彩的異瞳與傾城容貌，竟淫笑著圍上前伸手欲扯衣袖，叫囂著要把你「請回府中做清倌侍酒」！`,
        choices: [
          { title: "【冷眼抽手迎擊】當街教訓囂張惡奴立威", meta: `勝算 ${combatProb}% · 成功聲望 +3、武藝 +2、清譽 +5；失敗擦傷健康 -4`, prob: combatProb, action: "evt_beauty_fight" },
          { title: "【高聲借勢周旋】巧借名流俠客出手解圍", meta: `勝算 ${chaProb}% · 免費 · 觸發名士英雄救美！立即結識一位未遇才俊（好感 +4）並贈壓驚銀 50 兩`, prob: chaProb, action: "evt_beauty_rescue" },
          { title: "【急智脫身避禍】借人群雜巷甩開惡奴歸宅", meta: "100% 免費 · 平安脫身 · 計謀 +2 · 艷名 +2", prob: 100, action: "evt_beauty_escape" }
        ]
      },
      {
        id: "evt_northern_caravan", category: "chaos", tone: "tradeoff",
        reqCond: () => socialTier >= 1 || state.resources.silver >= 60,
        title: "朔漠胡漢商隊 · 異域奇貨低價急售",
        cg: CG_BANNERS.mansion,
        desc: `一支穿越十六國烽煙南下的朔漠胡漢駱駝商隊途經${pref.name}，因戰亂急欲脫手西域香料、良藥與奇珍。胡商首領見你通曉書算，既願廉價出貨，也願重金請你代核一批漢文關單。`,
        choices: [
          { title: "【代核胡漢關單】憑商才與文才替商隊核帳賺取重佣", meta: `勝算 ${comProb}% · 免費 · 成功得佣銀 +145、商才 +3、獲贈靈藥`, prob: comProb, action: "evt_caravan_clerk" },
          { title: "【趁低收購奇珍】出銀 120 兩買下西域壓箱寶物", meta: "耗銀 120 · 100% 隨機獲得珍貴紅塵秘器或延壽／助孕秘藥 1 件", prob: 100, costSilver: 120, action: "evt_caravan_buy" },
          { title: "【打聽北疆風聞】請商隊喝茶換取中原與邊境情報", meta: state.revenge?.resolved ? "100% 免費 · 商才 +2，並獲悉北疆商道與諸藩情報" : "100% 免費 · 獲血仇線索 +1 或商才 +2", prob: 100, action: "evt_caravan_intel" }
        ]
      },
      {
        id: "evt_fallen_aristocrat", category: "chaos", tone: "blessing",
        title: "衣冠南渡老儒 · 臨終託付孤本殘契",
        cg: CG_BANNERS.court,
        desc: `破廟廊下遇見一位衣冠南渡的垂暮老儒，其家族同樣毀於五季兵災。老儒臨終前見你氣度清貴、猶守禮數，顫抖著將一卷前朝孤本與舊宅暗藏銀契交託於你，只求清明時替他燒柱清香。`,
        choices: [
          { title: "【鄭重立誓應承】替老儒安葬並供奉牌位、接下遺物", meta: "100% 免費 · 獲隨機典籍 1 冊、遺銀 +95、聲望 +3、清譽 +3", prob: 100, action: "evt_oldscholar_accept" },
          { title: "【細查孤本夾頁】研讀老儒書卷中夾藏的前朝秘聞", meta: `勝算 ${witProb}% · 免費 · 文才 +3、計謀 +2${state.revenge?.resolved ? "，並深悟前朝興衰掌故" : "，並有高機率挖出黑風寨幕後線索"}`, prob: witProb, action: "evt_oldscholar_study" },
          { title: "【變賣殘契賑濟】將舊契交予牙行折現並分贈同廟難民", meta: "100% 免費 · 得銀 +60、聲望 +3、幸運 +2", prob: 100, action: "evt_oldscholar_charity" }
        ]
      },
      {
        id: "evt_dynasty_coup", category: "chaos", tone: "tradeoff",
        reqCond: () => state.date.year >= 2,
        title: "洛京宮變 · 五代中原天子易主！",
        cg: CG_BANNERS.edict_gate,
        desc: `八百里加急京報專電震動九州！洛京爆發禁軍兵變，手握重兵的強藩節度使黃袍加身、改元易鼎！天下諸藩人心浮動，坊市糧鐵瞬間異動，正是「兵強馬壯者為天子」的五代驚變！`,
        choices: [
          { title: state.revenge?.resolved ? "【趁亂上書建言】趁新朝清查舊弊之機遞狀條陳安民方略" : "【趁亂上書申冤】趁新朝清查舊黨之機遞狀追查滅門黑手", meta: `勝算 ${witProb}% · 免費 · 中原改元！成功獲${state.revenge?.resolved ? "聲望 +4" : "朝堂鐵證線索 +1"}、政績 +4`, prob: witProb, action: "evt_coup_petition" },
          { title: "【暗中低買高賣】緊盯新朝易主造成的物價劇震套利", meta: `勝算 ${comProb}% · 免費 · 中原改元！成功賺取暴利 +180 兩、商才 +3`, prob: comProb, action: "evt_coup_profit" },
          { title: "【緊守塢堡觀變】不站隊不招禍，專心整頓族中防務", meta: "100% 免費 · 中原改元！定力 +4、聲望 +3、平安度過動盪", prob: 100, action: "evt_coup_wait" }
        ]
      },
      {
        id: "evt_bad_coin", category: "chaos", tone: "crisis",
        title: "藩鎮濫鑄鉛鐵劣錢 · 坊市擠兌風波",
        cg: CG_BANNERS.tax_street,
        desc: `割據藩鎮為籌軍費竟濫鑄摻鉛鐵錢，強令市井流通！一時間${pref.name}錢莊與米糧行大亂，百姓爭相拋售劣錢搶購米糧絲綢，物價一日三變。`,
        choices: [
          { title: "【慧眼辨偽套利】憑商才挑出足色官銅錢反手平抑獲利", meta: `勝算 ${comProb}% · 免費 · 成功賺銀 +160、商才 +3；失敗損失少量現銀`, prob: comProb, action: "evt_coin_arb" },
          { title: "【以工換糧保值】趁機替糧行核帳換取實物糧草", meta: "100% 免費 · 獲得糧草 +28 擔、商才 +1", prob: 100, action: "evt_coin_grain" },
          { title: "【倡議同業拒劣】聯名正派商賈穩住坊市秩序", meta: "100% 免費 · 聲望 +3、清譽 +5、魅力 +1", prob: 100, action: "evt_coin_civic" }
        ]
      },
      {
        id: "evt_plague_famine", category: "chaos", tone: "crisis",
        title: "荒年時疫蔓延 · 郡城缺醫少藥",
        cg: CG_BANNERS.mansion,
        desc: `連月烽火伴隨大旱，${pref.name}城外爆發時疫，醫館藥價飛漲十倍。街頭哀鴻遍野，${hasHome ? "府中門戶" : "棲身小院"}與周邊鄰里亦岌岌可危。`,
        choices: [
          { title: `【熬藥煮艾抗疫】親自動手採艾煎湯分發鄰里並護住${hasHome ? "家宅" : "居處"}`, meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4，並結識當地一位坐堂郎中或道士`, prob: witProb, action: "evt_plague_aid" },
          { title: "【出資捐藥賑災】花 70 兩採辦草藥交予善堂救治災民", meta: "耗銀 70 · 100% 聲望 +4、清譽 +4、幸運 +2", prob: 100, costSilver: 70, action: "evt_plague_donate" },
          { title: "【焚香閉門防疫】深居簡出以艾草燻宅，嚴防病氣入內", meta: `100% 免費 · 健康 +3、${hasHousehold ? "全家平安無恙" : "自身平安無恙"}`, prob: 100, action: "evt_plague_seal" }
        ]
      },
      {
        id: "evt_temple_omen", category: "chaos", tone: "blessing",
        title: "亂世古剎祈福 · 異瞳奇緣問靈籤",
        cg: CG_BANNERS.court,
        desc: `城郊山腰古剎香火幽寂，亂世中仍有不少士子與隱士前來求籤問卜。廊下梅樹影裡，一位氣韻不凡的陌生男子正凝望著你那雙罕見的異瞳若有所思。`,
        choices: [
          { title: "【上前攀談結緣】與廊下陌生名士煮雪品茶論世道", meta: "100% · 免費 · 立即結識一位清冷或出塵名士（好感 +4）、藝才 +2", prob: 100, action: "evt_temple_meet" },
          { title: "【搖筒誠求靈籤】向古佛與先祖祈求亂世平安與福運", meta: "100% 免費 · 幸運 +3、心情 +4、聲望 +4", prob: 100, action: "evt_temple_pray" },
          { title: "【添香油錢祈子】捐 50 兩香火為家族祈求子嗣與風水", meta: "耗銀 50 · 100% 獲贈「紫蘇安胎飲」1 份、幸運 +2、和睦 +4", prob: 100, costSilver: 50, action: "evt_temple_bless" }
        ]
      },
      {
        id: "evt_secret_auction", category: "chaos", tone: "tradeoff",
        reqCond: () => socialTier >= 1 || state.resources.silver >= 120,
        title: "三更鬼市夜拍 · 落魄王孫流當重寶",
        cg: CG_BANNERS.chamber,
        desc: `五季王朝更迭頻仍，無數前朝王孫淪落街頭。子時暗市點起青燈，有人正秘密拍賣一箱從宮中帶出的玉器秘寶與半本染血名冊。`,
        choices: [
          { title: "【火眼撿漏拍寶】出價 110 兩拍下宮廷秘匣", meta: `耗銀 110 · 100% 獲未收集紅塵秘器 1 件（或轉手淨賺 220 兩）${state.revenge?.resolved ? "" : "，機率得暗網線索 +1"}`, prob: 100, costSilver: 110, action: "evt_auction_buy" },
          { title: "【暗中偷聽叫價】混跡鬼市記下買走秘冊的買家身份", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +3${state.revenge?.resolved ? "、聲望 +3" : "，機率得暗網線索 +1（或聲望 +3）"}`, prob: witProb, action: "evt_auction_spy" },
          { title: "【代人掌眼賺佣】替生客鑑別前朝玉器真偽賺取茶水費", meta: `勝算 ${comProb}% · 免費 · 成功賺銀 +110、商才 +2`, prob: comProb, action: "evt_auction_appraise" }
        ]
      },
      {
        id: "evt_rival_sabotage", category: "chaos", tone: "crisis",
        reqCond: () => socialTier >= 1 || hasAsset || clanRank >= 2,
        title: "門閥傾軋 · 對頭買通流言中傷",
        cg: CG_BANNERS.court,
        desc: `見${state.clanName}漸有起色，郡中嫉妒的豪強竟花錢僱傭長舌潑皮在茶館散播謠言，污衊你家「勾結山匪、出身不正」，意圖敗壞你家${hasCommerce ? "清譽與商路" : "門庭清譽"}！`,
        choices: [
          { title: "【撰文登報反殺】揮毫寫就犀利檄文當眾揭穿對手醜聞", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、文才 +3、清譽 +4；失敗清譽 -5`, prob: witProb, action: "evt_sabotage_essay" },
          { title: "【暗查幕後主使】順藤摸瓜揪出收錢造謠的潑皮反制", meta: `勝算 ${combatProb}% · 免費 · 成功奪回賠償銀 +120、計謀 +2、聲望 +3`, prob: combatProb, action: "evt_sabotage_strike" },
          { title: "【冷靜專注內修】清者自清，閉門精進不與宵小糾纏", meta: "100% 免費 · 定力 +3、心情 +4（聲望微降 -5）", prob: 100, action: "evt_sabotage_ignore" }
        ]
      },
      {
        id: "evt_courtesan_rescue", category: "chaos", tone: "tradeoff",
        reqCond: () => !p.pregnancy,
        title: "松竹館夜亂 · 醉漢權貴強逼清倌",
        cg: CG_BANNERS.chamber,
        desc: `途經松竹館後巷，忽聞琴弦崩斷與急促呼救——一名醉酒的藩鎮軍官竟欲強闖雅閣玷污一位尚守清白處子之身的絕色清倌！館中龜奴噤若寒蟬，無人敢出頭。`,
        choices: [
          { title: "【挺身拔刀解圍】出手護下清倌並喝退醉酒軍官", meta: `勝算 ${combatProb}% · 免費 · 成功結識松竹館花魁（好感 +4）＋謝銀 90 兩＋聲望 +3`, prob: combatProb, action: "evt_courtesan_save" },
          { title: "【巧計引開醉漢】假報巡城御史將至智解雅閣之危", meta: `勝算 ${witProb}% · 免費 · 成功結識花魁（好感 +4）＋計謀 +2`, prob: witProb, action: "evt_courtesan_wit" },
          { title: "【暗記軍官徽號】先避鋒芒，記下其所屬藩鎮以備日後利用", meta: "100% 免費 · 獲血仇或朝堂線索 +1、計謀 +2", prob: 100, action: "evt_courtesan_note" }
        ]
      },
      {
        id: "evt_imperial_envoy", category: "chaos", tone: "blessing",
        reqCond: () => socialTier >= 2 || effOff >= 1,
        title: "微服密使過境 · 考察地方遺族",
        cg: CG_BANNERS.court,
        desc: `一名身著素袍卻氣度威嚴的朝廷微服巡察使在茶肆與你比鄰而坐，閒聊間問起「亂世之中，世家究應保境安民，抑或逐鹿中原」，言辭直指人心。`,
        choices: [
          { title: "【慷慨陳策安民】暢談屯田塢堡、賑濟流民與平匪良策", meta: `勝算 ${witProb}% · 免費 · 大獲賞識！政績 +4、聲望 +4、結識一名朝廷官員`, prob: witProb, action: "evt_envoy_policy" },
          { title: state.revenge?.resolved ? "【密呈地方整肅條陳】趁機將州郡積弊與清查建議面呈密使" : "【呈遞滅門冤狀】趁機將黑風寨勾結貪官之線索面呈密使", meta: `100% 免費 · ${state.revenge?.resolved ? "聲望 +4" : "朝堂鐵證線索 +1（冷卻中改增聲望 +4）"}、清譽 +3`, prob: 100, action: "evt_envoy_appeal" },
          { title: "【韜光養晦應對】不露鋒芒僅談風月詩書，免捲政爭", meta: "100% 免費 · 藝才 +2、定力 +5、賞銀 +60", prob: 100, action: "evt_envoy_humble" }
        ]
      },
      {
        id: "evt_child_prodigy", category: "chaos", tone: "blessing",
        reqCond: () => hasHall,
        title: "宗祠古樑奇遇 · 前朝兵書文脈殘卷",
        cg: CG_BANNERS.mansion,
        desc: `修補宗祠屋樑時，一隻藏於斗拱暗槽百年的油布竹筒墜落在地，裡頭竟是前朝大儒手註的《治族兵略與經義要旨》，墨跡如新！`,
        choices: [
          { title: "【傳授族中子嗣】以殘卷為族學教材悉心講授（無子嗣則自悟）", meta: "100% 免費 · 全體子嗣六維各 +2（若暫無子嗣則主角文才 +3、計謀 +3）", prob: 100, action: "evt_prodigy_teach" },
          { title: "【親身研讀兵略】由家主獨自徹夜精研行軍守堡之法", meta: "100% 免費 · 武藝 +3、計謀 +3、私兵士氣大振", prob: 100, action: "evt_prodigy_self" },
          { title: "【抄錄獻予書院】留副本自存、將抄本贈與郡城書院揚名", meta: "100% 免費 · 聲望 +4、文才 +2、清譽 +3", prob: 100, action: "evt_prodigy_share" }
        ]
      },
      // 10 Balanced Chaotic-Era Politics Affecting Everyday Family Life Events (4 crisis + 3 tradeoff + 3 blessing)
      {
        id: "evt_pol_tax_surcharge", category: "chaos", tone: "crisis",
        reqCond: () => hasHome || hasAsset || socialTier >= 1,
        title: "新藩開徵茶鹽過門稅 · 坊市米柴一日三漲",
        cg: CG_BANNERS.tax_street,
        desc: `鄰藩易帥後軍費驟急，稅吏竟在${pref.name}各處街口架起木棚強收「過門柴米捐」與「灶戶頭稅」，一日之間柴炭米價暴漲三成，連${hasHome ? "祖宅廚房" : "日常柴米"}采買都捉襟見肘！`,
        choices: [
          { title: "【以糧易物繞開苛捐稅卡】憑商才串聯城郊莊戶暗中以貨易貨省下重稅", meta: `勝算 ${comProb}% · 免費 · 成功省賺銀 +130、糧草 +12 擔、商才 +2；遭稅吏盤查罰銀 -65`, prob: comProb, action: "evt_pol_tax_barter" },
          { title: "【聯名坊鄰上書衙門減苛捐】援引舊例替滿街商民陳情抗議苛稅", meta: `勝算 ${lawProb}% · 免費 · 成功減免苛捐！聲望 +4、清譽 +4、政績 +4；碰壁繳捐 -60 兩`, prob: lawProb, action: "evt_pol_tax_petition" },
          { title: `【乖乖納稅 70 兩並縮衣節食】先繳清${hasHome ? "本宅灶戶捐" : "街口灶戶攤捐"}保平安，暫忍時艱`, meta: "耗銀 70 · 100% 平安無事 · 定力 +3、免遭稅差上門滋擾", prob: 100, costSilver: 70, action: "evt_pol_tax_pay" }
        ]
      },
      {
        id: "evt_pol_corvee_levy", category: "chaos", tone: "crisis",
        reqCond: () => (hasServants || state.farms.length >= 1 || (hasHome && hasHousehold)) && (effOff >= 1 || (p.examRank || 0) >= 1 || (p.martialExamRank || 0) >= 1 || socialTier >= 1),
        title: "藩鎮急徵築城夫役 · 街巷壯丁與僕役遭抓丁",
        cg: CG_BANNERS.edict_gate,
        desc: `北疆戰報十萬火急，節度使連夜張貼黃榜強徵全城壯丁修築外郭城牆與壕溝！軍卒沿街拍門點卯，連${state.clanName}外院僕役與附近佃農都被列上夫役花名冊！`,
        choices: [
          { title: "【亮出功名官身依法免役】憑世家門第與官階文牒前往軍府力保闔府男丁", meta: `勝算 ${lawProb}% · 免費 · 成功全府免役並護鄰里！聲望 +4、和睦 +4、政績 +3；遭刁難耗銀 -65`, prob: lawProb, action: "evt_pol_crv_exempt" },
          { title: "【出銀 80 兩繳納代役雇夫銀】花錢免去府中僕役與族人冒寒服苦役之苦", meta: "耗銀 80 · 100% 闔府感念 · 後宅和睦 +4、心情 +4、聲望 +3", prob: 100, costSilver: 80, action: "evt_pol_crv_buy" },
          { title: "【依令派外院人手輪值應卯】不與軍府硬碰，備妥乾糧暖衣遣人應役數日", meta: "100% 免費 · 零銀耗 · 軍功 +3、定力 +5，然耗糧 -10 擔、心情 -4", prob: 100, action: "evt_pol_crv_send" }
        ]
      },
      {
        id: "evt_pol_gate_blockade", category: "chaos", tone: "crisis",
        reqCond: () => hasHome && (effOff >= 1 || socialTier >= 1),
        title: "中樞政變封鎖城門 · 進城菜米柴炭驟斷",
        cg: CG_BANNERS.edict_gate,
        desc: `洛京又傳禁軍兵變，${pref.name}城守驚恐之下立即下令緊閉四門三日、架設拒馬嚴查出入！城外運菜送炭車隊全被堵在護城河外，城內米鋪頃刻搶購一空！`,
        choices: [
          { title: (effOff >= 1 || socialTier >= 2) ? "【憑官脈私印開門通商運糧】疏通城門校尉憑手令帶回新鮮菜米並平價分鄰" : "【聯名坊紳保結開門平價運糧】聯同街坊耆老具結說動校尉放行菜米並平價分鄰", meta: `勝算 ${lawProb}% · 免費 · 成功進糧 +22 擔、聲望 +4、清譽 +4、政績 +3；被拒折體力 -4`, prob: lawProb, action: "evt_pol_gat_pass" },
          { title: "【夜走水門暗渡緊俏物資】冒險藉夜色從水關小船運入柴炭油鹽賺取差價", meta: `勝算 ${witProb}% · 免費 · 成功賺銀 +145、糧草 +10 擔、計謀 +2；遭巡卒截查罰銀 -75`, prob: witProb, action: "evt_pol_gat_smuggle" },
          { title: hasHousehold ? "【緊閉宅門清點地窖存糧度日】全府改吃粗粥靜待城門解禁" : "【緊閉宅門清點地窖存糧度日】居家改吃粗粥靜待城門解禁", meta: "100% 免費 · 零銀耗 · 定力 +3，然耗存糧 -12 擔、心情 -3", prob: 100, action: "evt_pol_gat_ration" }
        ]
      },
      {
        id: "evt_pol_faction_purge", category: "chaos", tone: "crisis",
        reqCond: () => effOff >= 1 || p.examRank >= 2 || socialTier >= 2,
        title: "新朝清查前朝舊黨 · 坊間茶肆禁談朝政",
        cg: CG_BANNERS.other_official,
        desc: `朝堂換主後密探遍佈長街茶樓，凡昔日與前朝舊臣有過詩箋往來者皆遭嚴查抄家！有風聞稱捕頭正拿著舊年書院名冊挨戶比對，府中書房尚存不少舊時往來尺牘！`,
        choices: [
          { title: "【連夜細篩銷毀敏感舊箋 · 巧置清白帳冊】不動聲色抹去風險痕跡反保無虞", meta: `勝算 ${witProb}% · 免費 · 成功化險為夷！計謀 +3、忌憚 -4、聲望 +3；疏漏遭盤問忌憚 +3、心情 -4`, prob: witProb, action: "evt_pol_prg_burn" },
          { title: "【遣使 85 兩拜會新朝清流大老作保】及早尋得朝堂靠山為闔族出具保結", meta: "耗銀 85 · 100% 徹底安穩 · 朝廷忌憚 -4、政績 +3、結識朝官好感 +4", prob: 100, costSilver: 85, action: "evt_pol_prg_patron" },
          { title: "【下令闔府禁足七日噤聲避禍】全族杜門謝客靜待風頭過去", meta: "100% 免費 · 平安躲過清查 · 定力 +3，然商路停滯微損聲望 -3、心情 -4", prob: 100, action: "evt_pol_prg_hush" }
        ]
      },
      {
        id: "evt_pol_salt_ration", category: "chaos", tone: "tradeoff",
        title: "軍管配給官鹽布票 · 柴米油鹽皆須憑帖領取",
        cg: CG_BANNERS.tax_street,
        desc: `為防商賈囤積資敵，軍府宣布本郡實行「官鹽綿布憑帖配給」，無論豪門寒戶皆須至街口木棚排隊核對戶籍方能領取平價官鹽與棉布，暗市黑票價格已翻了三倍！`,
        choices: [
          { title: "【親持族籍按規領取並幫鄰里核冊】守法排隊之餘替不識字坊鄰代填配給冊", meta: "100% 免費 · 領得物資折銀 +55、糧草 +10 擔、清譽 +4、聲望 +3", prob: 100, action: "evt_pol_slt_queue" },
          { title: "【趁亂收購轉售多餘鹽布配額】憑精明商才暗中調劑餘缺大賺差價", meta: `勝算 ${comProb}% · 免費 · 成功賺銀 +165、商才 +2（清譽 -4）；遭稽查罰銀 -60、清譽 -3`, prob: comProb, action: "evt_pol_slt_black" },
          { title: "【將自家多餘布票轉贈孤寡貧戶】亂世留餘德，雪中送炭贏盡滿城口碑", meta: "100% 免費 · 聲望 +4、清譽 +4、幸運 +2、和睦 +4", prob: 100, action: "evt_pol_slt_share" }
        ]
      },
      {
        id: "evt_pol_war_refugees", category: "chaos", tone: "tradeoff",
        reqCond: () => hasRebelPref && (hasHome || (state.houses || 0) >= 1 || hasAsset || socialTier >= 1),
        title: "鄰州易幟衣冠南逃 · 坊間房租米價劇烈震盪",
        cg: CG_BANNERS.chaos,
        desc: `鄰州昨夜被北軍攻破，大批攜細軟南逃的士紳與手藝匠戶湧入${pref.name}！一時城中客棧民居一房難求，米價飆升卻也帶來不少急尋落腳處的能工巧匠。`,
        choices: [
          { title: "【騰出偏院民居平價賃予南逃士紳】既賺穩妥房租又順勢廣交落難名門", meta: "100% 免費 · 收租銀 +125、聲望 +3、結識一位落難名士（好感 +4）", prob: 100, action: "evt_pol_ref_rent" },
          { title: `【出銀 65 兩趁機羅致南來巧匠書記】替${hasAsset ? "自家商號莊園" : "日後家業門庭"}收編一流好手`, meta: "耗銀 65 · 100% 商才 +3、文才 +2、聲望 +3、幸運 +1", prob: 100, costSilver: 65, action: "evt_pol_ref_hire" },
          { title: "【緊盯糧市趁高拋售少許餘糧】亂世順勢理財，落袋為安充實族庫", meta: "需存糧≥10（扣存糧至多 12 擔）· 100% 實收銀 +115 兩、商才 +2（清譽微降 -2）", prob: 100, action: "evt_pol_ref_watch" }
        ]
      },
      {
        id: "evt_pol_curfew_patrol", category: "chaos", tone: "tradeoff",
        reqCond: () => hasHome && (hasHousehold || effOff >= 1 || socialTier >= 1),
        title: "新政宵禁嚴查夜行 · 夜市戲樓半數歇業",
        cg: CG_BANNERS.market,
        desc: `新任兵馬使下令每晚戌時敲鼓即行嚴格宵禁，長街夜市與松竹館戲樓皆被迫提前熄燈收攤，巡夜火把徹夜不絕，連夜間拜訪親友與酒樓聚會都處處受限！`,
        choices: [
          { title: (effOff >= 1 || socialTier >= 2) ? "【憑官身或世家名望申領「夜行腰牌」】正大光明取得巡防營特批通行權" : "【聯同坊正商保申領「夜行腰牌」】憑清譽與坊鄰具保申請巡防營夜間通行權", meta: `勝算 ${lawProb}% · 免費 · 成功獲夜行特權！聲望 +3、權勢 +4、心情 +4；未批仍得定力 +4`, prob: lawProb, action: "evt_pol_crf_pass" },
          { title: (spousePool.length > 0 || !!aliveKid) ? "【順勢早歸暖閣與家人秉燭夜話】少了長街應酬，反倒多了闔府溫馨相聚時光" : "【順勢早歸宅中秉燭夜讀養神】少了長街應酬，反倒多了清靜調養與治家時光", meta: spousePool.length > 0 ? "100% 免費 · 後宅和睦 +4、健康 +4、體力 +5、正側室好感 +4" : "100% 免費 · 後宅和睦 +4、健康 +4、體力 +5", prob: 100, action: "evt_pol_crf_home" },
          { title: "【耗銀 60 兩打點巡夜什長開後門】花錢買個方便，暗夜商旅與私會暢通無阻", meta: "耗銀 60 · 100% 商才 +2、計謀 +2、春心 +4（清譽 -3）", prob: 100, costSilver: 60, action: "evt_pol_crf_bribe" }
        ]
      },
      {
        id: "evt_pol_tax_amnesty", category: "chaos", tone: "blessing",
        reqCond: () => hasAsset || (hasHome && socialTier >= 1),
        title: "新帝登基大赦減租 · 坊市停徵半年商稅",
        cg: CG_BANNERS.edict_gate,
        desc: `城門皇榜前鼓樂齊鳴！新登基的中原天子為收攬天下民心，降下大赦恩詔：減免九州今年三成秋稅，並停徵坊市商鋪苛捐半年！長街商販奔走相告，百業驟然回春！`,
        choices: [
          { title: state.shops.length > 0 ? "【趁免稅良機加開貨運擴充營利】順勢盤活家族商號大賺一筆免稅紅利" : "【趁免稅良機籌貨轉運賺取差價】把握半年商稅全免窗口靈活倒貨獲利", meta: "100% 免費 · 銀兩 +175、商才 +2、聲望 +3", prob: 100, action: "evt_pol_amn_expand" },
          { title: state.farms.length > 0 ? "【減免自家佃戶租息與民同慶】將朝廷恩澤轉惠莊園農戶，美名傳遍一郡" : "【趁免稅置米分贈坊鄰與民同慶】以平價米糧結善緣，仁厚美名傳遍一郡", meta: "100% 免費 · 聲望 +4、清譽 +4、後宅和睦 +4、政績 +4", prob: 100, action: "evt_pol_amn_feast" },
          { title: "【趁物價回穩大舉囤備米糧藥材】未雨綢繆儲足亂世過冬口糧與傷藥", meta: "100% 免費 · 糧草 +32 擔、獲「金瘡玉露膏」×1、心情 +4", prob: 100, action: "evt_pol_amn_stock" }
        ]
      },
      {
        id: "evt_pol_truce_fair", category: "chaos", tone: "blessing",
        reqCond: () => hasRebelPref && (hasHome || hasAsset || socialTier >= 1),
        title: "南北藩鎮暫議停戰 · 城門重開互市大集",
        cg: CG_BANNERS.tax_street,
        desc: `連年血戰的南北兩強藩終於遣使議和停兵一載！封鎖數月的官道與城門轟然重開，茶絲馬匹、胡商南賈雲集長街舉辦「太平互市大集」，久違的煙火氣息瞬間點亮全城！`,
        choices: [
          { title: hasAsset ? "【把自家商貨投入太平互市搶頭彩】搶占南北重新通商的第一波厚利" : "【趁互市大集倒騰南北緊俏山貨】把握休戰重開商路的第一波差價厚利", meta: "100% 免費 · 銀兩 +185、商才 +3、心情 +4", prob: 100, action: "evt_pol_trc_trade" },
          { title: "【攜親友伴侶暢遊大集賞燈結緣】難得亂世偷閒，遍逛百戲茶攤廣結名士", meta: "100% 免費 · 結識未遇名士（好感 +4）、情意 +4、後宅和睦 +4、心情 +5", prob: 100, action: "evt_pol_trc_social" },
          { title: (hasWall || (state.fief.troops || 0) >= 1) ? "【趁工料平價全面修補塢堡農渠】趁休戰空窗夯實家宅根基與軍備" : "【趁工料平價修葺家宅添置器具】趁休戰空窗夯實門庭根基與體魄", meta: "100% 免費 · 聲望 +4、私兵士氣 +4、健康 +4、定力 +4", prob: 100, action: "evt_pol_trc_repair" }
        ]
      },
      {
        id: "evt_pol_relief_kitchen", category: "chaos", tone: "blessing",
        reqCond: () => hasHome && (hasServants || hasHousehold || socialTier >= 1 || effOff >= 1),
        title: "清官新任開倉賑糶 · 平價官米惠及全城",
        cg: CG_BANNERS.official_county,
        desc: `新調任${pref.name}的清廉郡守剛一上任便雷厲風行整治貪吏，更開官倉向全城百姓平價糶米並修整街巷治安，米價頃刻回落，連帶家家戶戶的生活頓時寬裕安穩了許多！`,
        choices: [
          { title: "【平價買足官倉新米充盈家庫】趁官米價廉省下大筆家庭米糧開支", meta: "100% 免費 · 糧草 +36 擔、省銀 +70、心情 +4", prob: 100, action: "evt_pol_rlf_buy" },
          { title: hasServants ? "【遣僕助官府維護施粥治安結交清官】鼎力襄助新任清官贏得官場青眼" : "【親赴官倉協助維護施粥治安結交清官】鼎力襄助新任清官贏得官場青眼", meta: "100% 免費 · 政績 +4、聲望 +4、清譽 +4、結識清流官員（好感 +4）", prob: 100, action: "evt_pol_rlf_assist" },
          { title: hasHousehold ? "【賦詩立碑頌揚德政凝聚鄉誼】以清流筆墨廣傳仁政美名並安撫闔府" : "【賦詩立碑頌揚德政凝聚鄉誼】以清流筆墨廣傳仁政美名、廣結鄉里", meta: "100% 免費 · 文才 +2、藝才 +2、聲望 +4、後宅和睦 +4", prob: 100, action: "evt_pol_rlf_praise" }
        ]
      }
    ];

    // 14 vivid ancient marketplace & street-life random events
    const marketEvents = [
      {
        id: "evt_street_food", category: "market", tone: "tradeoff",
        title: "瓦肆早市 · 炊餅羊湯攤鬧風波",
        cg: CG_BANNERS.mansion,
        desc: `晨霧未散，${pref.name}東街早市熱氣騰騰，剛出籠的胡麻炊餅與濃白羊湯香氣撲鼻。忽有兩名潑皮故意往湯碗裡扔死蟲想賴帳吃霸王餐，年邁攤主老漢急得直搓手。`,
        choices: [
          { title: "【當眾拆穿賴帳】細察湯面冷熱戳穿潑皮伎倆替老漢解圍", meta: `勝算 ${witProb}% · 免費 · 獲謝禮粗糧 +12 擔、聲望 +3、清譽 +5、免費飽餐體力 +4`, prob: witProb, action: "evt_food_help" },
          { title: "【買碗熱湯暖胃】花 15 兩與攤主老漢坐談早市風聞", meta: "耗銀 15 · 100% 體力 +5、心情 +4、健康 +3並打聽一則坊市商機", prob: 100, costSilver: 15, action: "evt_food_eat" },
          { title: "【幫算早市流水】順手教老漢分記炊餅與柴米帳目", meta: "100% 免費 · 得謝銀 +35、商才 +2、粗糧 +5 擔", prob: 100, action: "evt_food_ledger" }
        ]
      },
      {
        id: "evt_story_teahouse", category: "market", tone: "tradeoff",
        reqCond: () => !state.revenge.resolved,
        title: "十字茶肆 · 醒木一拍論前朝秘辛",
        cg: CG_BANNERS.court,
        desc: `午後茶館高朋滿座，說書先生醒木一拍，正講到五季某豪門當年運糧道被黑風寨劫掠的奇案，台下茶客議論紛紛，更有一位搖扇公子悄悄朝你投來探究目光。`,
        choices: [
          { title: "【即席對句題詞】替茶肆補寫一段精妙評書讚詞贏滿堂彩", meta: `勝算 ${witProb}% · 免費 · 文才 +2、藝才 +2、聲望 +3，並獲茶客打賞 +65 兩`, prob: witProb, action: "evt_tea_poem" },
          { title: "【靜坐記下暗話】免費蹭茶細聽台下商旅與說書人的暗語", meta: "100% 免費 · 血仇線索 +1（若已雪恨則計謀 +3、心情 +4）", prob: 100, action: "evt_tea_listen" },
          { title: "【打賞交好說書人】賞 25 兩茶錢請先生散場後單獨敘談", meta: "耗銀 25 · 100% 結識一名茶館說書人（好感 +4）並獲計謀 +2", prob: 100, costSilver: 25, action: "evt_tea_tip" }
        ]
      },
      {
        id: "evt_pawn_dispute", category: "market", tone: "tradeoff",
        title: "長街當鋪 · 寒門士子忍痛活當祖玉",
        cg: CG_BANNERS.mansion,
        desc: `當鋪高櫃前，一名衣衫洗得發白的年輕書生正為老父籌藥錢，含淚想活當一枚成色極佳的雙魚羊脂玉珮，狡猾夥計卻惡意壓價只肯給二十兩。`,
        choices: [
          { title: "【公道代估玉價】以世家眼力報出實價迫使當鋪按規矩作價", meta: `勝算 ${comProb}% · 免費 · 聲望 +3、清譽 +3、商才 +2，並結識一位落魄名士`, prob: comProb, action: "evt_pawn_fair" },
          { title: "【出資 60 兩相助】不收利息借錢替書生解燃眉之急", meta: "耗銀 60 · 100% 獲書生感恩贈古籍 1 冊、聲望 +4、清譽 +4", prob: 100, costSilver: 60, action: "evt_pawn_aid" },
          { title: state.revenge?.resolved ? "【暗查典當帳簿】趁隙留神流當區有無稀世古物或名門押契" : "【暗查典當帳簿】趁隙留神流當區有無自家當年被劫之物", meta: state.revenge?.resolved ? "100% 免費 · 計謀 +2，洞察城中錢貨流向" : "100% 免費 · 偶得血仇線索 +1 或計謀 +2", prob: 100, action: "evt_pawn_peek" }
        ]
      },
      {
        id: "evt_cloth_bargain", category: "market", tone: "blessing",
        title: "南市布莊 · 江南秋錦卸船搶購",
        cg: CG_BANNERS.chamber,
        desc: `一艘江南漕船甫抵${pref.name}碼頭，布莊剛擺出幾匹色澤如煙的雲紗與月白素錦，眾商販爭相出價，掌櫃忙得連算盤都撥不過來。`,
        choices: [
          { title: "【入櫃幫忙核算】捲起袖口替布莊掌櫃驗布核單半日", meta: `勝算 ${comProb}% · 免費 · 賺工銀 +85 兩、商才 +2，並結識布莊掌櫃`, prob: comProb, action: "evt_cloth_work" },
          { title: "【自製月白長衫】花 45 兩買段零頭雲錦回宅裁衣赴宴", meta: "耗銀 45 · 100% 魅力 +2、藝才 +2、艷名 +4、心情 +4", prob: 100, costSilver: 45, action: "evt_cloth_sew" },
          { title: "【品評布料紋樣】指點掌櫃江南權貴時興配色換取布莊厚禮", meta: `勝算 ${chaProb}% · 免費 · 獲贈「蘇繡絲帕」1 件＋聲望 +5`, prob: chaProb, action: "evt_cloth_style" }
        ]
      },
      {
        id: "evt_street_chess", category: "market", tone: "tradeoff",
        title: "柳蔭棋攤 · 百年「七星聚會」殘局",
        cg: CG_BANNERS.court,
        desc: `護城河畔老柳樹下圍滿市井閒人，一名白鬚棋客擺出玄妙象棋殘局，叫陣十文起押、破局者可得全桌彩頭。圍觀者無不皺眉搖頭。`,
        choices: [
          { title: "【凝神落子破局】憑計謀與棋理連棄雙車絕殺殘局", meta: `勝算 ${witProb}% · 免費 · 贏得彩頭銀 +105 兩、計謀 +3、聲望 +3`, prob: witProb, action: "evt_chess_solve" },
          { title: "【觀棋暗悟兵法】站在人圈外靜觀數局，默推攻守奇正", meta: "100% 免費 · 計謀 +2、文才 +1、定力 +5", prob: 100, action: "evt_chess_watch" },
          { title: "【以茶邀奕結交】請老棋客與同好茶攤切磋三盤", meta: "耗銀 20 · 100% 藝才 +3、心情 +4，並結識一名文雅才俊", prob: 100, costSilver: 20, action: "evt_chess_social" }
        ]
      },
      {
        id: "evt_night_market", category: "market", tone: "blessing",
        title: "宵禁暫開 · 夜市花燈挑擔長街",
        cg: CG_BANNERS.chamber,
        desc: `今夜郡城難得開宵禁，長街掛滿走馬燈與紙燈籠，糖葫蘆、香料袋、泥人與雕花玉梳攤沿河排開，熱鬧非凡。忽見一名走失的商賈幼童在燈影下抽泣。`,
        choices: [
          { title: "【護送幼童尋親】牽起孩童沿街高喚助其與焦急生父團聚", meta: "100% 免費 · 獲重謝銀 +80 兩、聲望 +3、清譽 +3、幸運 +1", prob: 100, action: "evt_night_child" },
          { title: "【燈下挑揀小物】花 30 兩在貨郎擔上淘揀精緻香囊與零嘴", meta: "耗銀 30 · 100% 獲「艾草香囊」1 枚、心情 +4、體力 +4", prob: 100, costSilver: 30, action: "evt_night_shop" },
          { title: "【提燈漫步賞夜】身披夜風欣賞人間煙火，暫忘亂世憂勞", meta: `勝算 ${chaProb}% · 免費 · 心情 +4、魅力 +1，極易在橋頭偶遇陌生佳公子`, prob: chaProb, action: "evt_night_stroll" }
        ]
      },
      {
        id: "evt_butcher_brawl", category: "market", tone: "crisis",
        title: "西市肉肆 · 惡霸家丁強賒霸市",
        cg: CG_BANNERS.war,
        desc: `西市肉案前，幾名橫行霸道的豪門家丁強提了兩扇豬肉便欲揚長而去，還一腳踹翻老實屠夫的肉案，引得整條街商販敢怒不敢言。`,
        choices: [
          { title: "【出手制住惡奴】當街扭住領頭家丁逼其照價賠銀道歉", meta: `勝算 ${combatProb}% · 免費 · 武藝 +2、聲望 +3、屠夫硬塞謝禮粗糧 +15 擔；失敗健康 -4`, prob: combatProb, action: "evt_butcher_fight" },
          { title: "【號召行會評理】高聲引律法聚起街鄰壓力迫使其乖乖付帳", meta: `勝算 ${witProb}% · 免費 · 清譽 +4、聲望 +3、文才 +1`, prob: witProb, action: "evt_butcher_law" },
          { title: "【暗跟惡奴歸處】悄然尾隨查清哪家惡霸縱容家丁橫行", meta: "100% 免費 · 計謀 +2，並查得一筆商路或血仇暗線", prob: 100, action: "evt_butcher_tail" }
        ]
      },
      {
        id: "evt_bathhouse_gossip", category: "market", tone: "tradeoff",
        title: "南城湯池 · 白霧氤氳聞官商私語",
        cg: CG_BANNERS.chamber,
        desc: `暮色微涼，南城引山泉而建的溫湯澡堂熱氣蒸騰。隔著竹簾水霧，幾名州衙書吏與外郡鹽商正泡在湯池裡壓低聲音聊著下月官鹽與軍糧走向。`,
        choices: [
          { title: "【閉目靜聽秘聞】不動聲色將官鹽行市與暗道情報盡收耳底", meta: `勝算 ${witProb}% · 免費 · 計謀 +2、商才 +2${state.revenge?.resolved ? "，並有機會收穫商道套利消息" : "，並有高機率收穫血仇線索或套利消息"}`, prob: witProb, action: "evt_bath_listen" },
          { title: "【舒身解乏養神】花 20 兩換一間暖泉靜室好好浸浴解疲", meta: "耗銀 20 · 100% 體力 +5、健康 +4、傷病 -4、心情 +4", prob: 100, costSilver: 20, action: "evt_bath_soak" },
          { title: "【隔簾搭話結緣】與隔壁嗓音清朗的陌生公子閒談風雅", meta: "100% · 免費 · 結識一名城中才俊（好感 +4）、艷名 +2", prob: 100, action: "evt_bath_meet" }
        ]
      },
      {
        id: "evt_herb_collector", category: "market", tone: "blessing",
        title: "城門藥市 · 山農背簍獻野生紫芝",
        cg: CG_BANNERS.mansion,
        desc: `清晨城門藥材早市上，一名滿腳泥濘的採藥山農正小心翼翼打開油紙，露出一株品相奇異的深山紫芝，卻被兩個藥販子哄騙說成不值錢的枯木菇。`,
        choices: [
          { title: "【識藥戳破騙局】當場點破紫芝真價助山農免受奸商坑騙", meta: `勝算 ${witProb}% · 免費 · 山農感激相贈「金瘡玉露膏」1 份＋聲望 +3＋清譽 +3`, prob: witProb, action: "evt_herb_truth" },
          { title: "【實價 50 兩收購】按公道市價收下紫芝並請老郎中入藥", meta: "耗銀 50 · 100% 獲「紫蘇安胎飲」與「金瘡玉露膏」各 1 份，健康 +4", prob: 100, costSilver: 50, action: "evt_herb_buy" },
          { title: "【幫農辨草曬藥】順手幫山農分揀藥草賺些辛苦茶錢", meta: "100% 免費 · 賺銀 +45 兩、健康 +5、文才 +1", prob: 100, action: "evt_herb_sort" }
        ]
      },
      {
        id: "evt_lantern_riddle", category: "market", tone: "blessing",
        title: "文昌書肆 · 懸燈百謎文會奪彩",
        cg: CG_BANNERS.court,
        desc: `文昌書肆門前掛出三十盞彩繪紗燈，每燈各題一聯經史典故謎題，掌櫃笑稱凡能連破三燈者，免單贈書外再奉筆墨彩銀！書生與仕宦子弟已圍得水洩不通。`,
        choices: [
          { title: "【連破三燈奪魁】從容提筆解開壓軸孤本典故謎底", meta: `勝算 ${witProb}% · 免費 · 獲彩銀 +90 兩、隨機典籍 1 冊、文才 +2、聲望 +3`, prob: witProb, action: "evt_riddle_win" },
          { title: "【以畫代謎雅戲】揮墨在白燈籠上繪就墨竹引滿街喝彩", meta: "100% · 免費 · 藝才 +3、魅力 +2，並結識一位溫潤書生名士", prob: 100, action: "evt_riddle_art" },
          { title: `【記謎歸家自習】將奇僻典故抄回${hasHome ? "祖宅" : "居處"}研讀精進科舉學識`, meta: "100% 免費 · 文才 +2、心情 +3", prob: 100, action: "evt_riddle_copy" }
        ]
      },
      {
        id: "evt_matchmaker_tea", category: "market", tone: "blessing",
        reqCond: () => !(isPureHead(state) && spousePool.length >= 1),
        title: "東市茶寮 · 官媒品茗細問異瞳佳婿",
        cg: CG_BANNERS.chamber,
        desc: `你在東市茶寮歇腳時，兩位嗓門爽朗的官媒恰在鄰桌翻看各郡門第婚書，乍見你雙色異瞳、風儀絕塵，登時眼睛一亮湊上前來殷勤問起你的家世與擇偶條件。`,
        choices: [
          { title: "【從容遞帖攀談】借官媒之口打探城中德才兼備之未婚名士", meta: "100% 免費 · 立即結識一位未遇佳公子（好感 +4），並開通媒官紅線七折優惠！", prob: 100, action: "evt_match_chat" },
          { title: "【贈茶言明門風】略表「重情守禮」之意樹立清貴世家形象", meta: "100% 免費 · 聲望 +3、清譽 +5、魅力 +2", prob: 100, action: "evt_match_dignity" },
          { title: "【委婉謝絕離去】眼下專注興復家業，暫不談兒女私情", meta: "100% 免費 · 定力 +3、商才 +1", prob: 100, action: "evt_match_decline" }
        ]
      },
      {
        id: "evt_courier_lost", category: "market", tone: "tradeoff",
        title: "十里長亭 · 驛馬腳夫遺落火漆商函",
        cg: CG_BANNERS.mansion,
        desc: `城西十里驛道酒旗外，一名滿頭大汗的商隊腳夫匆匆換馬時，不慎從革囊跌出一封蓋著赤色火漆的加急商信，信角還夾著半張轉運憑證。`,
        choices: [
          { title: "【疾步追還原主】原封不動交還腳夫並替其繫牢革囊", meta: "100% 免費 · 獲東家厚謝銀 +85 兩、聲望 +3、清譽 +3", prob: 100, action: "evt_courier_return" },
          { title: "【幫補受潮貨單】替急得冒汗的腳夫重謄被雨淋花之清單", meta: `勝算 ${comProb}% · 免費 · 獲潤筆銀 +75 兩、商才 +2、文才 +1`, prob: comProb, action: "evt_courier_help" },
          { title: "【細辨火漆印紋】先記下憑證商號名諱再交予驛站代轉", meta: `100% 免費 · 計謀 +2${state.revenge?.resolved ? "，熟記九州大商號暗紋" : "，偶得黑風寨銷贓商號線索 +1"}`, prob: 100, action: "evt_courier_trace" }
        ]
      },
      {
        id: "evt_wine_tasting", category: "market", tone: "blessing",
        title: "杏花酒肆 · 新釀竹葉青開壇品評",
        cg: CG_BANNERS.chamber,
        desc: `街角老字號杏花酒肆新啟一壇陳年竹葉青，酒香飄出半條長街！掌櫃擺出青瓷小盞廣邀過路賓客免費試飲，若能為新酒題一雅名並寫招牌，願奉重禮。`,
        choices: [
          { title: "【提筆題匾命名】為新酒題字「碧雪春」並親書招牌", meta: `勝算 ${witProb}% · 免費 · 獲潤筆銀 +95 兩、藝才 +2、聲望 +3`, prob: witProb, action: "evt_wine_name" },
          { title: "【細品清酒解憂】淺酌兩盞佳釀與鄰桌酒客暢談江湖趣聞", meta: "100% 免費 · 心情 +5、體力 +4，偶遇結識一位豪爽名士", prob: 100, action: "evt_wine_drink" },
          { title: "【建言酒肆行銷】替掌櫃出點子分裝小壇外賣賺取策劃佣銀", meta: `勝算 ${comProb}% · 免費 · 獲策劃銀 +85 兩、商才 +3`, prob: comProb, action: "evt_wine_plan" }
        ]
      },
      {
        id: "evt_alley_orphan", category: "market", tone: "blessing",
        title: "青石暗巷 · 機靈報童拾玉追還",
        cg: CG_BANNERS.mansion,
        desc: `穿過青石窄巷時，一個衣衫補丁卻眼神機靈的街頭小報童氣喘吁吁追上來，雙手高高舉起你方才不慎從腰帶滑落的族紋木牌，連呼「這位絕色公子留步」。`,
        choices: [
          { title: "【贈餅納作耳目】分他些許粗糧或誇讚厚勉，囑其日後常來報信", meta: "100% 免費 · 獲血仇或坊市線索 +1（若已雪恨則藏寶殘片 +1 或銀 +60）、清譽 +5", prob: 100, action: "evt_orphan_eyes" },
          { title: "【賞銀 20 兩啟蒙】賞些銅錢並教他認寫十個常用大字", meta: "耗銀 20 · 100% 聲望 +3、清譽 +4、幸運 +2、心情 +4", prob: 100, costSilver: 20, action: "evt_orphan_teach" },
          { title: hasHome ? "【記其勤懇招用】若祖宅男僕尚有空缺則引進府中做小廝管飽" : "【記其勤懇招用】若名下男僕尚有空缺便收留作幫手管飽", meta: "100% 免費 · 名下男僕 +1（若已滿則獲銀 +50、聲望 +3）", prob: 100, action: "evt_orphan_hire" }
        ]
      }
    ];

    // 14 authentic House of Legacy (Wu Jin You Shi Jia) balanced clan events:
    // 5 genuine crises + 5 hard tradeoffs + 4 comeback blessings
    const holEvents = [
      {
        id: "evt_hol_shop_fire", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1,
        title: "商肆走水 · 城中鋪面突發祝融災",
        cg: CG_BANNERS.war,
        desc: `深夜梆子剛過，${pref.name}商街忽起濃煙火光——自家或相鄰貨棧不慎打翻油燈走水！火勢借風蔓延，若不急時處置，庫房貨品與周邊商譽必遭重創。`,
        choices: [
          { title: "【率眾搶救貨倉】冒煙火領僕衛與街鄰潑水救貨", meta: `勝算 ${combatProb}% · 免費 · 成功保住家財並獲聲望 +3、武藝 +1；失敗嗆傷健康 -4、折損銀兩或糧草`, prob: combatProb, action: "evt_hol_fire_fight" },
          { title: "【急撥救火修繕銀】花 95 兩僱水龍隊撲救並撫卹夥計", meta: "耗銀 95 · 100% 保住產業與口碑 · 聲望 +5 · 清譽 +4", prob: 100, costSilver: 95, action: "evt_hol_fire_pay" },
          { title: "【棄貨保人撤離】果斷斷尾求生，先保全員性命無傷", meta: "100% 免費 · 無人員受傷，然折損現銀 12%（至多 140 兩）與心情 -4", prob: 100, action: "evt_hol_fire_cut" }
        ]
      },
      {
        id: "evt_hol_steward_embezzle", category: "hol", tone: "crisis",
        reqCond: () => (state.farms.length > 0 || (state.servants || 0) > 0) && (curHarmony < 76 || (p.stats.com || 0) < 68 || curComposure < 66),
        title: "農莊查帳 · 莊頭夥計疑私藏收成",
        cg: CG_BANNERS.mansion,
        desc: `核對季度糧冊時，你察覺管事莊頭報上的田租與實際收成頗有出入，坊間更隱約傳出其暗中私藏新糧倒賣的風聲。然無憑無據貿然撤換，亦恐引動佃戶人心浮動。`,
        choices: [
          { title: "【密查田契實帳】憑商才與計謀暗核倉廩抓現行", meta: `勝算 ${comProb}% · 免費 · 成功追回贓銀 +135 兩、糧 +18 擔、商才 +2；失敗冤枉良才聲望 -3、心情 -4`, prob: comProb, action: "evt_hol_steward_audit" },
          { title: "【敲山震虎責退】不動聲色令其補交差額並降職察看", meta: "100% 免費 · 追回些許糧草 +10 擔、計謀 +1，然難絕後患（心情 -4）", prob: 100, action: "evt_hol_steward_warn" },
          { title: "【重整族規嚴懲】耗銀 50 兩另聘清廉帳房徹底清查", meta: "耗銀 50 · 100% 追回糧 +22 擔、清譽 +3、聲望 +5", prob: 100, costSilver: 50, action: "evt_hol_steward_clean" }
        ]
      },
      {
        id: "evt_hol_court_impeach", category: "hol", tone: "crisis",
        reqCond: () => (p.officialRank || 0) >= 1,
        title: "風聞彈劾 · 朝堂政敵聯章發難",
        cg: CG_BANNERS.court,
        desc: `木秀於林，風必摧之！嫉妒${state.clanName}崛起的政敵暗中勾結御史，竟以「結交豪強、擴張過速」為由聯章彈劾於你，朝堂上下流言四起，稍有不慎便會折損聲望與政績！`,
        choices: [
          { title: "【據理上疏反駁】憑文才、計謀與朝堂權勢逐條辯駁", meta: `勝算 ${lawProb}% · 免費 · 成功反噬對手政績 +4、聲望 +3；失敗政績 -4、聲望 -4、忌憚 +3`, prob: lawProb, action: "evt_hol_impeach_defend" },
          { title: "【重金疏通清流】花 120 兩託人遞帖請朝中名士作保撤案", meta: "耗銀 120 · 100% 化險為夷 · 忌憚 -4 · 平安落幕", prob: 100, costSilver: 120, action: "evt_hol_impeach_lobby" },
          { title: "【主動自請罰俸】低調上書引咎自謙，以退為進避過鋒芒", meta: "100% 免費 · 聲望 -4、政績 -3，然清譽 +4、忌憚歸穩", prob: 100, action: "evt_hol_impeach_bow" }
        ]
      },
      {
        id: "evt_hol_warlord_tax", category: "hol", tone: "crisis",
        reqCond: () => hasAsset || clanRank >= 2 || state.resources.silver >= 180,
        title: "藩鎮苛捐 · 荒唐「夜明稅」臨門",
        cg: CG_BANNERS.war,
        desc: `五季藩鎮軍費告急，駐軍竟巧立名目向${pref.name}大戶強徵「夜明稅」與「山林氣息錢」，稅吏手持虎符與軍棍登門催繳，滿街商賈苦不堪言！`,
        choices: [
          { title: "【援例據理力爭】以律法功名與藩府書吏周旋豁免", meta: `勝算 ${lawProb}% · 免費 · 成功全額免稅、聲望 +3、清譽 +3；失敗遭報復扣銀且忌憚 +3`, prob: lawProb, action: "evt_hol_tax_argue" },
          { title: "【照章納稅消災】忍痛繳納苛捐（按現銀計，銀少則納糧 12 擔）", meta: `需銀 ${taxAmt} 兩（不足扣糧 12 擔）· 100% 平安打發稅吏，心情 -3`, prob: 100, action: "evt_hol_tax_pay" },
          { title: "【暗聯商會拖延】聯合商賈陽奉陰違拖過徵稅期限", meta: `勝算 ${comProb}% · 免費 · 成功保住家財、商才 +2；失敗被罰銀 55 兩與聲望 -3`, prob: comProb, action: "evt_hol_tax_stall" }
        ]
      },
      {
        id: "evt_hol_lawsuit_crisis", category: "hol", tone: "crisis",
        reqCond: () => hasHome || state.farms.length >= 1,
        title: "公堂爭訟 · 豪強惡人先告狀",
        cg: CG_BANNERS.court,
        desc: `郡中一名橫行鄉里的豪強覬覦你家祖宅旁的一塊肥沃舊地界，竟偽造前朝斷契搶先將${state.clanName}告上縣衙公堂，妄圖趁你勢單力薄強佔祖產！`,
        choices: [
          { title: "【親登公堂對簿】細查偽契破綻當堂揭穿豪強誣告", meta: `勝算 ${lawProb}% · 免費 · 勝訴獲賠銀 +115 兩、聲望 +3、清譽 +4；敗訴賠銀 65 兩、聲望 -3`, prob: lawProb, action: "evt_hol_law_argue" },
          { title: "【花錢和解息訟】出銀 85 兩請地方鄉紳出面調停撤訴", meta: "耗銀 85 · 100% 保住祖地界 · 省心免訟累", prob: 100, costSilver: 85, action: "evt_hol_law_settle" },
          { title: "【忍痛退讓地角】割捨邊角荒地免捲官司消耗精力", meta: "100% 免費 · 平安撤案，然聲望 -4、心情 -4、定力 +5", prob: 100, action: "evt_hol_law_yield" }
        ]
      },
      {
        id: "evt_hol_imperial_levy", category: "hol", tone: "tradeoff",
        reqCond: () => hasRebelPref && (clanRank >= 3 || effOff >= 2 || (p.nobilityRank || 0) >= 1 || state.farms.length >= 1),
        title: "聖旨急徵 · 朝廷討叛籌措軍餉",
        cg: CG_BANNERS.court,
        desc: `天使捧詔而至！朝廷大軍正與割據叛鎮血戰，前線軍糧告急，特下旨令各郡世家大族量力捐輸糧草或軍餉，事成後按功行賞，抗旨推諉者則恐惹天顏不悅。`,
        choices: [
          { title: "【慷慨輸糧助軍】捐出 25 擔存糧支持平叛義師", meta: "需糧草≥25 · 100% 軍功 +4、聲望 +4、清譽 +4、權勢 +3", prob: 100, action: "evt_hol_levy_grain" },
          { title: "【捐銀 120 兩代糧】出資助餉並順道結交押糧軍官", meta: "耗銀 120 · 100% 軍功 +4、政績 +4、聲望 +4", prob: 100, costSilver: 120, action: "evt_hol_levy_silver" },
          { title: "【哭窮呈報災情】上表詳陳遭匪滅門尚未復原懇請寬免", meta: "100% 免費 · 保住全數銀糧，然聲望 -3、朝堂忌憚 +4", prob: 100, action: "evt_hol_levy_plead" }
        ]
      },
      {
        id: "evt_hol_dike_relief", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 || effOff >= 1,
        title: "江堤決口 · 賑災銀糧處置公事",
        cg: CG_BANNERS.mansion,
        desc: `連日暴雨衝垮下游江堤，數百畝良田化為澤國。郡衙撥下一批賑災銀糧委託地方清流世家協同發放，然官場慣例多有中飽私囊者，如何抉擇盡在一念之間。`,
        choices: [
          { title: "【親身清廉賑災】親赴堤壩施粥築堤絕不貪墨分文", meta: "耗體力 20 · 100% 清譽 +4、聲望 +4、政績 +4（需自貼粗糧 10 擔，不足則折損體力）", prob: 100, action: "evt_hol_dike_honest" },
          { title: "【暗中截留油水】趁帳目混亂暗扣二成賑款充實私囊", meta: "100% 免費 · 暴得銀兩 +220 兩，然清譽 -4、忌憚 +4、聲望 -3", prob: 100, action: "evt_hol_dike_skim" },
          { title: "【以工代賑統籌】憑商才組織災民修堤換糧兼顧公私", meta: `勝算 ${comProb}% · 免費 · 成功得酬銀 +75 兩、聲望 +3、商才 +2；失敗僅保無過`, prob: comProb, action: "evt_hol_dike_plan" }
        ]
      },
      {
        id: "evt_hol_ally_sos", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 && (hasAlliedClan || clanRank >= 3),
        title: "友族急信 · 鄰郡世家遭匪圍困求援",
        cg: CG_BANNERS.war,
        desc: `一隻染血信鴿落入庭院——鄰郡望族突遭叛軍流寇合圍，族中子弟正浴血死守塢堡卻糧盡彈絕，飛書懇請${state.clanName}雪中送炭接濟糧草或出謀解圍！`,
        choices: [
          { title: "【調糧援救友族】急送 20 擔存糧馳援突圍", meta: "需糧草≥20 · 100% 該世家關係 +4、聲望 +4、獲謝銀 +110 兩與清譽 +3", prob: 100, action: "evt_hol_sos_grain" },
          { title: "【飛書獻計解圍】連夜擬定圍魏救趙奇策助其反殺", meta: `勝算 ${witProb}% · 免費 · 成功該世家關係 +4、計謀 +3、聲望 +3；失敗未能奏效`, prob: witProb, action: "evt_hol_sos_wit" },
          { title: "【亂世自顧不暇】回信婉拒，堅守自家塢堡不冒險", meta: "100% 免費 · 銀糧無損，然該世家關係 -4、聲望 -3", prob: 100, action: "evt_hol_sos_refuse" }
        ]
      },
      {
        id: "evt_hol_usurper_letter", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 5 || (p.nobilityRank || 0) >= 1 || (state.fief.troops || 0) >= 100 || clanRank >= 5,
        title: "藩王密信 · 欲圖九五拉攏結盟",
        cg: CG_BANNERS.court,
        desc: `深夜心腹密使潛入書房，呈上一封無印火漆密函：擁兵自重的強藩直言「當今天子軟弱難掌社稷，欲取而代之」，重金許諾若${state.clanName}暗中配合，他日裂土封侯！`,
        choices: [
          { title: "【密奏告發謀逆】連夜呈送朝廷御史台揭發藩王野心", meta: "100% 免費 · 政績 +4、聲望 +4、清譽 +4，然與武藩交惡（關係 -4）", prob: 100, action: "evt_hol_usurp_report" },
          { title: "【暗收金銀觀望】不動聲色收下藩王重禮卻暫不立字據", meta: "100% 免費 · 獲密銀 +180 兩、計謀 +2，然忌憚 +4、清譽 -4", prob: 100, action: "evt_hol_usurp_bribe" },
          { title: "【當場焚函明志】燒毀密信稱從未見過，絕不捲入皇位血爭", meta: "100% 免費 · 定力 +4、心情 +3、平安避禍", prob: 100, action: "evt_hol_usurp_burn" }
        ]
      },
      {
        id: "evt_hol_joint_impeach", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 1,
        title: "聯名彈劾 · 清流邀約扳倒貪墨權臣",
        cg: CG_BANNERS.court,
        desc: `數名剛直御史掌握了某貪墨權臣剋扣軍餉的鐵證，登門邀約${state.clanName}共同署名聯章彈劾。此役成則名揚天下、大快人心，敗則必遭權臣殘酷反撲！`,
        choices: [
          { title: "【提筆聯署彈劾】挺身與清流合力於金殿揭發貪官", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、清譽 +4；失敗遭反噬聲望 -4、忌憚 +4`, prob: lawProb, action: "evt_hol_joint_join" },
          { title: "【暗通消息賣情】私下派人向權臣通風報信換取封口重金", meta: "100% 免費 · 獲封口銀 +180 兩，然清譽 -4、聲望 -4", prob: 100, action: "evt_hol_joint_leak" },
          { title: "【婉謝保持中立】稱族小力微不便涉險，靜觀朝堂風雲", meta: "100% 免費 · 平安無事 · 定力 +5", prob: 100, action: "evt_hol_joint_stay" }
        ]
      },
      {
        id: "evt_hol_illegitimate_son", category: "hol", tone: "tradeoff",
        reqCond: () => bsIsPlayerOwn || !!bsAdultSon,
        targetNpcId: (bsIsPlayerOwn && bsPastLover && bsPastLover.alive) ? bsPastLover.id : null,
        targetChildId: (!bsIsPlayerOwn && bsAdultSon) ? bsAdultSon.id : null,
        title: "紅塵舊債 · 外室私生子歸宗",
        cg: CG_BANNERS.chamber,
        desc: (() => {
          if (bsIsPlayerOwn && bsPastLover) {
            const statusText = bsPastLover.alive ? "如今孕父外院難養" : "如今故人已逝、外院難養";
            return `暮雨霏霏，一名衣著素淨的舊僕抱著一個粉雕玉琢、生就與你如出一轍雙色異瞳的稚童跪在祖宅門前，哽咽呈上信物——竟是你早年與「${bsPastLover.name}」露水情緣後暗中誕下的私生麟兒！${statusText}，特送來叩問家主是否願認祖歸宗。`;
          }
          const isSibling = bsAdultSon && bsAdultSon.generation === state.generation;
          return `暮色微雨中，族中${isSibling ? "同輩兄弟" : "已成年的"}「${bsAdultSon ? bsAdultSon.name : "子嗣"}」紅著眼眶領回一名生就雙色異瞳的粉雕玉琢稚童跪在宗祠外請罪——原是他先前在外游歷時與心上人暗結珠胎誕下的${isSibling ? "私生幼姪" : "私生幼孫"}，如今外室染病無力撫養，懇請家主網開一面准其認祖歸宗！`;
        })(),
        choices: [
          { title: "【明媒認宗 · 寫入正譜】堂堂正正迎入宗祠寫入族譜培育", meta: "100% 免費 · 立即新增一名異瞳私生子入族（可抓周、讀書、傳位）＋聲望 +3＋心情 +4，然清譽 -4（有正側室時和睦 -3）", prob: 100, action: "evt_hol_bastard_open" },
          { title: "【暫養外院 · 予銀撫育】撥 60 兩妥善安置後再徐圖入譜", meta: "耗銀 60 · 100% 迎入子嗣並免除流言與後宅失和，孕父／子嗣好感提升", prob: 100, costSilver: 60, action: "evt_hol_bastard_quiet" },
          { title: "【恪守門風 · 贈銀斷緣】為護清譽與後宅安寧，婉拒認親", meta: "100% 免費 · 清譽 +5、後宅和睦 +3，不收私生子（孕父／子嗣好感下降）", prob: 100, action: "evt_hol_bastard_refuse" }
        ]
      },
      {
        id: "evt_hol_locust_plague", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && curSeason !== "冬",
        title: "遮天蝗災 · 農莊田禾告急",
        cg: CG_BANNERS.war,
        desc: `烈日當空，北風忽捲來漫天黑雲——成群飛蝗撲向${pref.name}城郊稻田！佃農們敲鑼驅趕卻杯水車薪，若不立即發動人手挖溝焚蝗，本季收成恐將顆粒無收！`,
        choices: [
          { title: "【親率佃農滅蝗】捲起衣袖下田指揮挖溝點火撲殺蝗群", meta: `勝算 ${combatProb}% · 免費 · 成功護住良田獲糧 +20 擔、聲望 +3、清譽 +3；失敗勞累健康 -4、折糧 18 擔`, prob: combatProb, action: "evt_hol_locust_lead" },
          { title: "【重金雇夫捕蝗】花 85 兩僱請城中流民連夜捕蝗炒食", meta: "耗銀 85 · 100% 化解蝗患保住糧倉 · 聲望 +3 · 清譽 +5", prob: 100, costSilver: 85, action: "evt_hol_locust_hire" },
          { title: "【搶收未熟青禾】能保幾成算幾成，免得傷及族人身子", meta: "100% 免費 · 全員平安，然存糧損失 16 擔、心情 -4", prob: 100, action: "evt_hol_locust_cut" }
        ]
      },
      {
        id: "evt_hol_tomb_robber", category: "hol", tone: "crisis",
        reqCond: () => (state.mansion.ancestral_hall || 0) >= 1 || (state.fengshui || 0) >= 1,
        title: "祖墳盜掘風波 · 先靈受驚報官",
        cg: CG_BANNERS.ancestral_tomb,
        desc: `守墓老僕連滾帶爬奔回祖宅稟報：昨夜月黑風高，一夥持洛陽鏟的摸金校尉竟摸上${state.clanName}山麓祖墳欲盜掘陪葬玉器，墓碑外土已被翻動！`,
        choices: [
          { title: "【提兵上山擒賊】親率護院火速包圍山坳生擒盜墓賊", meta: `勝算 ${combatProb}% · 免費 · 成功繳獲贓銀 +125 兩、聲望 +3、武藝 +2；失敗受驚受傷健康 -4、聲望 -3`, prob: combatProb, action: "evt_hol_tomb_fight" },
          { title: "【花銀修墳設哨】出資 80 兩請官府通緝並加固石碑墓室", meta: "耗銀 80 · 100% 安撫先靈 · 聲望 +3 · 清譽 +5", prob: 100, costSilver: 80, action: "evt_hol_tomb_pay" },
          { title: "【低調掩土祭奠】息事寧人悄悄修平墓土免傳壞名聲", meta: "100% 免費 · 避免流血，然心情 -4、聲望 -3", prob: 100, action: "evt_hol_tomb_quiet" }
        ]
      },
      {
        id: "evt_hol_exam_scandal", category: "hol", tone: "tradeoff",
        reqCond: () => (curSeason === "秋" || curMonth === 10) && (p.examRank >= 1 || p.officialRank >= 1),
        title: "科場舞弊案 · 主考徇私風波",
        cg: CG_BANNERS.exam_hall,
        desc: `本屆秋闈放榜後爆出驚天醜聞：某副主考竟收受權貴賄賂，暗中將一名落榜紈絝改為中舉！你恰巧握有當時謄錄試卷的關鍵旁證，正反兩派皆連夜派人登門遊說。`,
        choices: [
          { title: "【鐵面作證雪冤】呈上鐵證揭發科場徇私護住寒門學子", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、清譽 +4；失敗遭考官同黨報復忌憚 +4、聲望 -3`, prob: lawProb, action: "evt_hol_exam_truth" },
          { title: "【收受封口重金】閉口不談此事換取權貴暗中奉上的謝銀", meta: "100% 免費 · 獲封口銀 +210 兩，然清譽 -4、朝堂忌憚 +4、聲望 -4", prob: 100, action: "evt_hol_exam_bribe" },
          { title: "【託病稱不知情】遠離科場是非渦流，專心經營自家門庭", meta: "100% 免費 · 平安抽身 · 定力 +3", prob: 100, action: "evt_hol_exam_silent" }
        ]
      },
      {
        id: "evt_hol_inner_poison", category: "hol", tone: "crisis",
        reqCond: () => spousePool.length >= 2 && (curHarmony < 62 || minSpouseAff < 62),
        title: "後宅暗算 · 晚膳下藥爭寵風波",
        cg: CG_BANNERS.chamber,
        desc: `府中後院忽傳爭執！一名側君暗中買通小廝在另一位寵侍的晚膳裡摻入安神迷藥，意圖使其昏睡失儀、惹家主厭惡，誰知被老僕撞破，正側室頓時鬧得不可開交！`,
        choices: [
          { title: "【明察秋毫整家法】憑計謀查清始末公正訓誡，令眾人心服", meta: `勝算 ${witProb}% · 免費 · 成功後宅和睦 +4、定力 +3、聲望 +5；失敗處斷不公和睦 -4`, prob: witProb, action: "evt_hol_inner_judge" },
          { title: "【備禮各安其心】花 55 兩請郎中調養並各贈錦緞撫慰平息", meta: "耗銀 55 · 100% 化解醋海危機 · 後宅和睦 +4 · 正側室好感 +4", prob: 100, costSilver: 55, action: "evt_hol_inner_soothe" },
          { title: "【煩悶甩袖離去】懶理後宅爭風吃醋，暫宿書房清靜幾日", meta: "100% 免費 · 省心一時，然和睦 -4、心情 -4、正側室好感 -4", prob: 100, action: "evt_hol_inner_ignore" }
        ]
      },
      {
        id: "evt_hol_academy_tour", category: "hol", tone: "blessing",
        reqCond: () => p.stats.lit >= 45 || p.examRank >= 1 || (state.mansion.school || 0) >= 1,
        title: "名儒書院游學 · 鴻儒講經契機",
        cg: CG_BANNERS.academy_courtyard,
        desc: `鄰郡百年名門書院特邀當世大儒開壇講學三日，廣發英雄帖邀約天下士子與世家子弟前來游學切磋，正是打破學業瓶頸、結交當世名流的大好良機！`,
        choices: [
          { title: "【親赴書院問道】攜筆墨親赴講壇研習經史並結識賢才", meta: "100% 免費 · 文才 +3、計謀 +2，並結識一位溫潤書生名士（好感 +4）", prob: 100, action: "evt_hol_acad_self" },
          { title: "【遣子嗣入院旁聽】帶族中幼童少年赴書院開闊眼界（無子則自修）", meta: "100% 免費 · 全體子嗣文才與藝才各 +3（若尚無子嗣則主角文才 +3、藝才 +3）", prob: 100, action: "evt_hol_acad_kids" },
          { title: "【以詩會友奪彩】在書院文會吟詩作賦贏取山長筆墨賞銀", meta: "100% 免費 · 聲望 +3、銀兩 +75 兩、藝才 +2", prob: 100, action: "evt_hol_acad_poem" }
        ]
      },
      {
        id: "evt_hol_horse_foal", category: "hol", tone: "blessing",
        reqCond: () => (state.clanHorsesOwned || 0) >= 1 || !!p.equippedHorse || !!p.horseId,
        title: "良駒踏月歸廄 · 喜添千里小馬駒",
        cg: CG_BANNERS.mansion,
        desc: `府中馬廄竟出了一樁奇聞！前幾日你家或鄰坊兩匹駿馬夜半私奔入山，三日後竟踏著月色雙雙歸來，身後還活蹦亂跳跟著一匹毛色如雪、神駿異常的小千里駒！`,
        choices: [
          { title: "【納入馬廄馴養】若尚未擁有良駒則留作坐騎，已有則售予豪族", meta: "100% 免費 · 獲「照夜玉獅子」良駒 1 匹（若已有良駒則高價售出淨賺 +210 兩！）", prob: 100, action: "evt_hol_foal_keep" },
          { title: "【贈馬結交望族】將雪白寶駒作為厚禮贈予友邦世家換取情誼", meta: "100% 免費 · 隨機友族關係 +4、聲望 +4、清譽 +3", prob: 100, action: "evt_hol_foal_gift" },
          { title: "【編入私兵騎隊】交予演武場教頭馴作軍馬提振私兵氣勢", meta: "100% 免費 · 私兵士氣 +4、武藝 +2、軍功 +3", prob: 100, action: "evt_hol_foal_army" }
        ]
      },
      {
        id: "evt_hol_free_retainer", category: "hol", tone: "blessing",
        reqCond: () => hasHome && socialTier >= 1,
        title: "茶樓知音 · 寒門奇士分文不取拜門",
        cg: CG_BANNERS.court,
        desc: `你在茶樓論及亂世興家之道時，鄰桌一名布衣奇士聽得拍案叫絕，起身長揖道：「久聞家主歷劫不折、仁義素著，在下願拜入貴府充當門客，分文安家銀不取，不知可願收留？」`,
        choices: [
          { title: "【倒履相迎收門客】立即禮聘入府為門客（免 150 兩安家銀！）", meta: "100% 免費 · 立即免費獲忠誠門客 1 名（席滿則自動加開客舍 +1 或贈 120 兩＋典籍）", prob: 100, action: "evt_hol_ret_accept" },
          { title: "【結為布衣至交】不以主僕相稱，引為平輩知己長久往來", meta: "100% 免費 · 結識高才名士（好感 +4）、聲望 +3、文才 +2", prob: 100, action: "evt_hol_ret_friend" },
          { title: "【請教經商兵略】促膝長談一夜盡得對方平生絕學心得", meta: "100% 免費 · 文才 +2、商才 +2、計謀 +2、心情 +4", prob: 100, action: "evt_hol_ret_learn" }
        ]
      },
      {
        id: "evt_hol_ally_rescue", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 1 || state.npcs.some(n => n.alive && n.met && n.affinity >= 35),
        title: "俠義結金蘭 · 貴人馳車贈糧解困",
        cg: CG_BANNERS.sworn_oath,
        desc: `聽聞${state.clanName}近來歷經風波，一名素來敬重你氣節的豪爽公子竟親自押送兩車新米與雪花紋銀登門相贈，朗聲笑道：「亂世相扶本是男兒本分，這點薄禮權作結交之資！」`,
        choices: [
          { title: "【慨然收禮結金蘭】接下厚意並與對方焚香結拜互為臂助", meta: "100% 免費 · 銀兩 +160、糧草 +30 擔、結識並好感 +4", prob: 100, action: "evt_hol_res_accept" },
          { title: "【僅受半數顯風骨】只收米糧與半數銀錢以示世家清高氣節", meta: "100% 免費 · 銀兩 +85、糧草 +20 擔、聲望 +4、清譽 +4", prob: 100, action: "evt_hol_res_half" },
          { title: "【設席對飲訴衷腸】留宿暖閣把酒言歡深化彼此情誼", meta: "100% 免費 · 結識佳客好感 +4、情意 +4、心情 +5、藝才 +2", prob: 100, action: "evt_hol_res_wine" }
        ]
      },
      {
        id: "evt_hol_bandit_siege", category: "hol", tone: "crisis",
        reqCond: () => hasRebelPref && (hasWall || hasHome),
        title: hasWall ? "流民圍城 · 潰兵夜撲祖宅塢堡" : "流民潰兵夜襲 · 強叩宅門索糧",
        cg: CG_BANNERS.war,
        desc: `鄰縣戰敗潰兵裹挾數百流民湧入${pref.name}城外，竟趁著夜色舉火撲向${state.clanName}${hasWall ? "祖宅塢堡" : "祖宅大門"}，高喊開門獻出糧銀，門外火把映紅半邊天！`,
        choices: [
          { title: (hasWall || (state.guards || 0) >= 1 || (state.fief.troops || 0) >= 1) ? "【登牆死守擊潰匪軍】親率護院與私兵憑高放箭殺退來敵" : "【持械固守門戶拒敵】率坊鄰青壯死守院門殺退散亂潰兵", meta: `勝算 ${combatProb}% · 免費 · 成功繳獲贓銀 +125 兩、軍功 +4、聲望 +4；失敗負傷健康 -4、失銀 85 兩與糧 15 擔`, prob: combatProb, action: "evt_hol_siege_fight" },
          { title: hasWall ? "【擲銀遣退免動干戈】城頭擲出 95 兩買路銀驅離流民潰兵" : "【付銀遣退免動干戈】備出 95 兩買路銀勸離流民潰兵", meta: "耗銀 95 · 100% 保住宅院與全員安康 · 定力 +5 · 心情 -3", prob: 100, costSilver: 95, action: "evt_hol_siege_ransom" },
          { title: "【退入暗窖保全性命】掩護族眾暫避密室，任由外院倉糧受損", meta: "100% 免費 · 零傷亡，然存糧折損 22 擔、聲望 -4、心情 -4", prob: 100, action: "evt_hol_siege_evac" }
        ]
      },
      {
        id: "evt_hol_plague_outbreak", category: "hol", tone: "crisis",
        reqCond: () => hasHome || socialTier >= 1,
        title: "時疫肆虐 · 施藥濟世風波",
        cg: CG_BANNERS.apothecary_hall,
        desc: `亂世大災之後必有大疫！${pref.name}城中忽起寒熱時疫，藥鋪湯劑一帖難求，街坊人心惶惶。若坐視疫氣蔓延，不僅百姓遭殃，${hasServants ? "府中下人" : "自家居處"}亦恐受牽連！`,
        choices: [
          { title: "【辨證配藥設棚濟世】憑學識醫理煎煮辟瘟湯分發鄉鄰", meta: `勝算 ${medProb}%（杏林妙手 +15%）· 免費 · 成功聲望 +4、清譽 +4、文才 +2；失敗染疫健康 -4、心情 -4`, prob: medProb, action: "evt_hol_plague_herb" },
          { title: "【重金購藥分發坊鄰】撥銀 90 兩採辦艾草靈藥救治染疫者", meta: `耗銀 90 · 100% 遏止疫病波及${hasHome ? "府邸" : "自家"} · 聲望 +3 · 清譽 +4 · 健康 +3`, prob: 100, costSilver: 90, action: "evt_hol_plague_buy" },
          { title: hasHome ? "【封門薰艾嚴防疫氣】緊閉府門十日謝絕往來保自家平安" : "【閉戶薰艾嚴防疫氣】深居簡出十日謝絕往來保自身平安", meta: "100% 免費 · 健康無損，然心情 -4、聲望 -3、清譽 -5", prob: 100, action: "evt_hol_plague_seal" }
        ]
      },
      {
        id: "evt_hol_imperial_conscript", category: "hol", tone: "crisis",
        reqCond: () => hasRebelPref && ((state.fief.troops || 0) >= 20 || (p.nobilityRank || 0) >= 1),
        title: "聖旨點兵 · 朝廷急徵族兵赴陣",
        cg: CG_BANNERS.court,
        desc: `兵部急檄馳抵${pref.name}！朝廷討伐叛鎮傷亡慘重、亟待補充兵馬，特下旨命各家名門大族點派精壯族兵或出資募勇赴前線效力！`,
        choices: [
          { title: "【點兵赴陣立戰功】親率護院私兵響應王師奔赴前線殺敵", meta: `勝算 ${combatProb}% · 免費 · 成功軍功 +4、聲望 +4、賞銀 +110 兩、忌憚 -3；失敗受傷健康 -4、折兵損望`, prob: combatProb, action: "evt_hol_conscript_send" },
          { title: "【出銀募勇代族應徵】撥銀 110 兩招募精壯壯丁充作官軍", meta: "耗銀 110 · 100% 獲軍功 +4、政績 +4、聲望 +3、忌憚 -4", prob: 100, costSilver: 110, action: "evt_hol_conscript_hire" },
          { title: "【援例上表乞免丁役】稱家族劫後初復人丁單薄懇請豁免", meta: `勝算 ${lawProb}% · 免費 · 成功免役兼得聲望 +4、計謀 +2；失敗遭參抗旨忌憚 +4、聲望 -4、罰銀 60`, prob: lawProb, action: "evt_hol_conscript_exempt" }
        ]
      },
      {
        id: "evt_hol_rival_slander", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 || clanRank >= 3,
        title: "敵族挑撥離間 · 暗箭難防風波",
        cg: CG_BANNERS.court,
        desc: `城中忽起惡毒流言，稱${state.clanName}竟暗中假扮盜匪洗劫鄰郡世家商隊！查證之下原是忌妒你家崛起的敵對勢力在背後偽造書信、挑撥你與友族交惡！`,
        choices: [
          { title: "【查筆跡當堂拆穿】蒐羅證據在各族家主面前揭破離間詭計", meta: `勝算 ${witProb}% · 免費 · 成功友族關係 +4、聲望 +4、計謀 +3；失敗未能自清關係 -4、聲望 -3`, prob: witProb, action: "evt_hol_slander_expose" },
          { title: "【備禮設席把酒釋疑】花 85 兩親攜名茶厚禮登門向友族開誠布公", meta: "耗銀 85 · 100% 化解嫌隙 · 友族關係 +4 · 聲望 +3 · 清譽 +3", prob: 100, costSilver: 85, action: "evt_hol_slander_gift" },
          { title: "【將計就計反手挑唆】暗施反間令敵族內訌並迫其賠罪讓利", meta: `勝算 ${witProb}% · 免費 · 成功獲賠銀 +140 兩、計謀 +3、聲望 +3（清譽 -3）；失敗反噬忌憚 +4、聲望 -3`, prob: witProb, action: "evt_hol_slander_counter" }
        ]
      },
      {
        id: "evt_hol_martial_match", category: "hol", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal && !p.pregnancy && (socialTier >= 1 || (p.stats.mar || 0) >= 45),
        title: "擂台比武招親 · 豪門擇婿盛會",
        cg: CG_BANNERS.court,
        desc: `${pref.name}名門在長街搭起十丈紅綢擂台舉辦「比武招親」，各郡豪俊公子紛紛登台角藝，彩頭竟有紋銀百兩與美男才俊青眼，台下人聲鼎沸！`,
        choices: [
          { title: "【登台亮劍奪魁】親身躍上紅綢擂台以武會友力壓群雄", meta: `勝算 ${combatProb}% · 免費 · 成功結識絕色俊彥（好感 +4）＋彩銀 +110 兩＋聲望 +3＋武藝 +2；失敗擦傷健康 -4、武藝 +1`, prob: combatProb, action: "evt_hol_match_fight" },
          { title: "【台下品茗觀戰】從容觀摩各派身手並結交看台名門子弟", meta: "100% 免費 · 零風險結識世家名流（好感 +4）· 藝才 +1 · 心情 +3", prob: 100, action: "evt_hol_match_watch" },
          { title: "【暗盤眼光押彩】細察各家拳腳破綻順勢下注勝負贏取彩金", meta: `勝算 ${witProb}% · 免費 · 成功淨賺彩銀 +135 兩、計謀 +2；失敗輸銀 50 兩、清譽 -4`, prob: witProb, action: "evt_hol_match_bet" }
        ]
      },
      {
        id: "evt_hol_rebel_spy", category: "hol", tone: "crisis",
        reqCond: () => (p.nobilityRank || 0) >= 1 || (state.fief.troops || 0) >= 20,
        title: "神秘暗探查兵 · 朝廷密察封地私兵",
        cg: CG_BANNERS.court,
        desc: `護院急報：近幾日有數名口音陌生的神秘客商在${state.clanName}塢堡與封地校場外徘徊窺探，疑似朝廷或敵對藩鎮派來密查我族私兵虛實的細作！`,
        choices: [
          { title: "【開門設宴呈清冊】坦蕩邀入大堂驗看合法民團名冊以消猜忌", meta: `勝算 ${witProb}% · 免費 · 成功忌憚 -4、政績 +4、聲望 +3；失敗遭挑刺忌憚 +4、聲望 -4`, prob: witProb, action: "evt_hol_spy_entertain" },
          { title: "【暗贈茶敬封口】派心腹密塞 100 兩紋銀請探子美言回報", meta: "耗銀 100 · 100% 平安平息猜忌（忌憚 -3），然清譽 -3", prob: 100, costSilver: 100, action: "evt_hol_spy_bribe" },
          { title: "【擒拿細作繳腰牌】暗中扣押探子逼問幕後主使並驅出境", meta: `勝算 ${combatProb}% · 免費 · 成功計謀 +3、獲線索或贓銀 +100 兩（忌憚微增 +4）；失敗走脫招怨忌憚 +4、健康 -4`, prob: combatProb, action: "evt_hol_spy_expel" }
        ]
      },
      {
        id: "evt_hol_clan_poetry", category: "hol", tone: "blessing",
        reqCond: () => curSeason === "春" && (socialTier >= 2 || p.examRank >= 2),
        title: "名門曲水流觴 · 江南文會雅集",
        cg: CG_BANNERS.court,
        desc: `春風和煦，數家清流望族聯名發來燙金請柬，邀你赴城郊蘭亭參加「曲水流觴」文會詩社，不僅匯聚當世才俊名士，亦容各家攜子弟隨席切磋！`,
        choices: [
          { title: "【七步成詩驚四座】執毫賦詩力壓滿席贏盡清流美譽", meta: "100% 免費 · 聲望 +4、文才 +3、藝才 +2，並結識書卷名士（好感 +4）", prob: 100, action: "evt_hol_poetry_shine" },
          { title: "【攜族中子嗣赴宴】帶領後輩見識名士風采開拓眼界", meta: "100% 免費 · 全體在世子嗣文才 +3、藝才 +3、魅力 +3（無子則主角魅力 +3、心情 +4）", prob: 100, action: "evt_hol_poetry_kids" },
          { title: "【藉詩會暗聯商盟】與同席家主把盞暢談順勢拓展世家交情", meta: "100% 免費 · 隨機友族關係 +4、獲潤筆禮銀 +85 兩、情意 +4", prob: 100, action: "evt_hol_poetry_network" }
        ]
      },
      {
        id: "evt_hol_gamble_rescue", category: "hol", tone: "blessing",
        reqCond: () => state.resources.silver >= 60 || socialTier >= 1,
        title: "義釋賭債名士 · 落魄公子感恩報效",
        cg: CG_BANNERS.mansion,
        desc: `行經長街賭坊外，見一名氣度不凡的俊雅公子被數名打手團團圍住逼債，神情狼狽卻仍傲骨錚錚——原是遭莊家設局欠下賭債無法脫身，見你經過不禁投來求助目光。`,
        choices: [
          { title: "【仗義代償解困】出銀 75 兩替其贖回借據並以禮相待", meta: "耗銀 75 · 100% 結識高才名士（好感 +4）、聲望 +4、清譽 +4、其所屬世家關係 +4", prob: 100, costSilver: 75, action: "evt_hol_grescue_pay" },
          { title: "【當場拆穿老千局】憑眼力與智計戳破賭坊灌鉛骰子震懾眾人", meta: `勝算 ${witProb}% · 免費 · 成功免費救人（好感 +4）＋罰賠銀 +70 兩＋聲望 +4＋計謀 +3；失敗略起衝突健康 -3，仍結緣 +7`, prob: witProb, action: "evt_hol_grescue_wit" },
          { title: "【贈言勸誡歸正途】出面說和寬限還期並勸其戒賭發奮", meta: "100% 免費 · 清譽 +4、聲望 +3、心情 +4、幸運 +2", prob: 100, action: "evt_hol_grescue_advice" }
        ]
      },
      {
        id: "evt_hol_shop_bidding", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (socialTier >= 1 && state.resources.silver >= 180),
        title: "黃金旺鋪競標 · 群族角逐鬧市",
        cg: CG_BANNERS.mansion,
        desc: `${pref.name}最繁華的十字街口騰出一間臨街旺鋪，衙門公開張榜競標，城中數家世家商號皆遣掌櫃前來叫價角逐，籌碼節節攀升！`,
        choices: [
          { title: "【砸銀奪標搶商機】出銀 130 兩力壓群族搶下旺鋪經營權", meta: "耗銀 130 · 100% 既有商鋪免費升一級（若尚無商鋪則轉租淨收 +190 兩）· 聲望 +4 · 商才 +2", prob: 100, costSilver: 130, action: "evt_hol_bid_win" },
          { title: "【佯攻抬價坑敵族】故作勢在必得誘使敵對商閥高位接盤", meta: `勝算 ${comProb}% · 免費 · 成功賺取退讓費 +125 兩、計謀 +3、聲望 +3；失敗弄巧成拙聲望 -3、心情 -4`, prob: comProb, action: "evt_hol_bid_bluff" },
          { title: "【順水做情讓友族】主動退出競標把旺鋪讓予友邦世家承租", meta: "100% 免費 · 友族關係 +4、聲望 +3、獲謝禮 +55 兩", prob: 100, action: "evt_hol_bid_ally" }
        ]
      },
      {
        id: "evt_hol_expose_villain", category: "hol", tone: "tradeoff",
        title: "長街惡少橫行 · 揭發作奸犯科案",
        cg: CG_BANNERS.court,
        desc: `漫步${pref.name}市集時，你親眼撞見某豪族紈絝少爺縱僕毆打菜農、強搶商販貨物，更有知情茶客悄悄塞來此人平日魚肉鄉里的罪證字條！`,
        choices: [
          { title: "【具狀揭發為民除害】親赴郡衙實名舉報惡少作奸犯科罪行", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +4、清譽 +4、政績 +4、賞銀 +85 兩；失敗遭豪門反撲聲望 -4、忌憚 +3`, prob: lawProb, action: "evt_hol_villain_report" },
          { title: "【密遞罪證索封口銀】暗中派人持證找其族長私下了結", meta: `勝算 ${witProb}% · 免費 · 成功獲封口銀 +190 兩、計謀 +2（清譽 -4）；失敗招怨清譽 -4、忌憚 +4、聲望 -4`, prob: witProb, action: "evt_hol_villain_blackmail" },
          { title: "【多一事不如少一事】不動聲色悄然離去免惹豪門禍端", meta: "100% 免費 · 平安無事 · 定力 +5，然清譽微降 -3", prob: 100, action: "evt_hol_villain_skip" }
        ]
      },
      {
        id: "evt_hol_clan_purge", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 2 || socialTier >= 2,
        title: "權門抄家變故 · 故舊託孤求庇",
        cg: CG_BANNERS.court,
        desc: `京城急報傳來：某位曾與你家有數面之緣的世家重臣遭聖上震怒下旨滿門抄斬！其倖存家僕趁夜叩開後門，哀求暫借偏院藏身並懇請家主替其申冤求赦！`,
        choices: [
          { title: "【冒險庇護上疏求赦】暗中收留並聯絡清流具表替其無辜旁支請赦", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +4、清譽 +4、謝銀 +135 兩並結識忠義名士（好感 +4）；失敗遭牽連忌憚 +4、聲望 -3、罰銀 70`, prob: lawProb, action: "evt_hol_purge_shelter" },
          { title: "【匿名贈銀助其南渡】塞予 95 兩盤纏助其換裝連夜出城遠遁", meta: "耗銀 95 · 100% 無牽連之憂 · 聲望 +3 · 清譽 +4 · 幸運 +2", prob: 100, costSilver: 95, action: "evt_hol_purge_fund" },
          { title: "【焚信劃界明哲保身】即刻燒毀舊日往來書札謝絕入門以免滅門之禍", meta: "100% 免費 · 朝堂忌憚 -4、定力 +3，然清譽 -4、心情 -4", prob: 100, action: "evt_hol_purge_cut" }
        ]
      },
      {
        id: "evt_hol_royal_decree_match", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 3 || !!state.isRoyalKin,
        title: "御前賜婚懿旨 · 皇親攀結風雲",
        cg: CG_BANNERS.court,
        desc: `宮中內侍宣讀口諭：洛京宗室有意與近年聲名鵲起的${state.clanName}結為秦晉世交，欲賜下宗室旁支儀仗聯誼。應承則須耗銀備厚禮，推辭則恐拂逆天顏！`,
        choices: [
          { title: "【備禮接旨結宗室】奉上 100 兩厚禮與洛京宗室深締盟好", meta: "耗銀 100 · 100% 洛京宗室關係 +4、聲望 +4、政績 +4、忌憚 -4", prob: 100, costSilver: 100, action: "evt_hol_rmatch_accept" },
          { title: "【婉詞辭謝保自主】以「先靈未安、專志興家」為由巧妙回絕", meta: `勝算 ${chaProb}% · 免費 · 成功得體周全聲望 +3、清譽 +4、魅力 +2；失敗惹宗室不悅關係 -4、忌憚 +4、聲望 -3`, prob: chaProb, action: "evt_hol_rmatch_tact" },
          { title: "【以詩畫玉匣轉結文交】改贈名家書畫化賜婚為清雅世交", meta: "100% 免費 · 洛京宗室關係 +4、聲望 +5、藝才 +2、心情 +3", prob: 100, action: "evt_hol_rmatch_gift" }
        ]
      },
      {
        id: "evt_hol_treasury_audit", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 1 || state.shops.length >= 1 || (state.clanTreasury || 0) >= 200,
        title: "欽差巡按查帳 · 府庫稅冊核驗",
        cg: CG_BANNERS.court,
        desc: `朝廷欽差御史突襲巡按${pref.name}，手持金牌查核各大世家與官員的稅賦帳冊！若被查出帳目紕漏或隱匿田產，輕則重罰補稅，重則參劾貪墨！`,
        choices: [
          { title: "【敞開實帳任憑核查】自信帳目清白，請欽差逐頁核對田契商冊", meta: `勝算 ${comProb}% · 免費 · 成功清廉獲讚聲望 +4、清譽 +4、政績 +4、忌憚 -4；失敗核出疏漏罰銀 80 兩、忌憚 +4、聲望 -4`, prob: comProb, action: "evt_hol_audit_open" },
          { title: "【連夜延帳房平冊款待】花 90 兩請老帳房核平細節並禮敬隨員", meta: "耗銀 90 · 100% 順利過關 · 聲望 +5 · 忌憚 -5", prob: 100, costSilver: 90, action: "evt_hol_audit_feast" },
          { title: "【託病拖延暗毀舊冊】試圖趁夜偷換有瑕疵的舊年商稅流水帳", meta: `勝算 ${witProb}% · 免費 · 成功瞞天過海計謀 +2（清譽 -4）；失敗當場敗露罰銀 100 兩、忌憚 +4、清譽 -4`, prob: witProb, action: "evt_hol_audit_delay" }
        ]
      },
      {
        id: "evt_hol_caravan_ambush", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || (state.caravansCompleted || 0) >= 1,
        title: "官道商隊遇伏 · 族中貨車告急",
        cg: CG_BANNERS.war,
        desc: `氣喘吁吁的夥計騎著快馬奔回報信：咱家行經山谷官道的商隊突遭蒙面匪徒截道劫貨，對方竟扯下了咱家的商隊隊旗，夥計與貨車眼看就要落入賊手！`,
        choices: [
          { title: "【急調護院馳援反殺】親自領人抄小路奇襲山谷奪回商貨", meta: `勝算 ${combatProb}% · 免費 · 成功奪貨兼繳贓銀 +135 兩、聲望 +3、武藝 +2（並追出線索）；失敗負傷健康 -4、失銀 80 兩`, prob: combatProb, action: "evt_hol_caravan_charge" },
          { title: "【急籌買路銀贖貨】派人攜 85 兩過山銀火速贖回人車貨箱", meta: "耗銀 85 · 100% 人貨雙全保住商譽 · 聲望 +4 · 商才 +1", prob: 100, costSilver: 85, action: "evt_hol_caravan_ransom" },
          { title: "【傳令棄車保人撤退】留得青山在，先令夥計棄貨逃生回城", meta: "100% 免費 · 全員平安無傷，然貨損折銀 75 兩與糧 12 擔、心情 -4", prob: 100, action: "evt_hol_caravan_abandon" }
        ]
      },
      {
        id: "evt_hol_west_caravan", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 1 && (state.shops.length >= 1 || state.resources.silver >= 160),
        title: "西域胡商求協 · 奇貨通商奇遇",
        cg: CG_BANNERS.mansion,
        desc: `一支滿載香料明玉的西域大商隊停駐${pref.name}客棧，胡商首領因不諳中原商律久久談不妥買賣，久聞${state.clanName}家主才智過人，特備禮登門求助說合！`,
        choices: [
          { title: "【居間說合促成巨單】憑商才與口才替胡商議定兩全合約", meta: `勝算 ${comProb}% · 免費 · 成功獲豐厚佣銀 +160 兩、商才 +3、聲望 +3；未盡全功仍得茶敬 +45 兩、商才 +1`, prob: comProb, action: "evt_hol_west_broker" },
          { title: "【七十兩淘購西域奇珍】趁胡商急於脫手，花 70 兩低價買下壓箱秘寶", meta: "耗銀 70 · 100% 隨機獲未收藏紅塵秘器 1 件（已滿則獲麒麟送子湯＋金瘡玉露膏）· 聲望 +3", prob: 100, costSilver: 70, action: "evt_hol_west_buy" },
          { title: "【贈輿圖結異域善緣】免費繪贈官道水陸圖助其一路平安", meta: "100% 免費 · 聲望 +3、清譽 +4、幸運 +2、情意 +4", prob: 100, action: "evt_hol_west_guide" }
        ]
      },
      {
        id: "evt_hol_people_revolt", category: "hol", tone: "blessing",
        reqCond: () => hasRebelPref && (socialTier >= 1 || hasHome || (state.guards || 0) >= 1 || (state.fief.troops || 0) >= 1),
        title: "義民起義逐寇 · 郡城光復獻捷",
        cg: CG_BANNERS.war,
        desc: `鄰近州縣百姓久苦叛軍橫徵暴斂，昨夜竟萬眾齊心揭竿而起，裡應外合將盤踞城頭的流寇殺得大敗而逃！捷報傳遍街巷，各方義士與豪傑紛紛歡慶！`,
        choices: [
          { title: ((state.guards || 0) >= 1 || (state.fief.troops || 0) >= 1) ? "【領兵助剿清殘匪】率護院協助義民追擊潰寇擴大戰果" : "【偕鄉勇助剿清殘匪】聯同熱血坊鄰協助義民追擊潰寇擴大戰果", meta: "100% 免費 · 軍功 +4、聲望 +4、賞銀 +95 兩、私兵士氣 +4", prob: 100, action: "evt_hol_revolt_join" },
          { title: "【設棚安民復市集】協助鄉民修葺街市並分發茶水安定人心", meta: "100% 免費 · 聲望 +4、清譽 +4、政績 +3、心情 +4", prob: 100, action: "evt_hol_revolt_comfort" },
          { title: "【結納義軍奇才俊彥】設席款待參與光復城池的豪俠與書生", meta: "100% 免費 · 結識未識豪傑名士（好感 +4）、聲望 +3、魅力 +2", prob: 100, action: "evt_hol_revolt_recruit" }
        ]
      },
      {
        id: "evt_hol_banned_books", category: "hol", tone: "crisis",
        reqCond: () => (state.mansion.library || 0) >= 1 || (state.mansion.school || 0) >= 1,
        title: "書齋曝書驚變 · 夾藏禁書風波",
        cg: CG_BANNERS.court,
        desc: `秋高氣爽，府中僕役在院內晾曬舊書齋藏書時，竟從先朝舊箱底抖落數冊朝廷明令查禁的兵讖奇書！偏巧牆外有鄰坊探頭張望，若傳入御史耳中恐成大禍！`,
        choices: [
          { title: "【連夜密焚嚴封口】趁夜悄悄焚毀禁書並敲打知情僕役", meta: `勝算 ${witProb}% · 免費 · 成功化險為夷計謀 +3、定力 +5；失敗煙味走風遭議忌憚 +4、清譽 -3`, prob: witProb, action: "evt_hol_books_burn" },
          { title: "【坦蕩上繳郡衙表忠】主動將舊箱禁書封送官府以示清白", meta: "100% 免費 · 朝堂忌憚 -4、清譽 +4、聲望 +3，唯心痛藏書心情 -3", prob: 100, action: "evt_hol_books_turnin" },
          { title: "【暗藏密室研讀奇策】冒險留存抄錄其兵略奇謀再毀原冊", meta: `勝算 ${witProb}% · 免費 · 成功文才 +3、計謀 +3（忌憚微增 +5）；失敗官差搜查罰銀 90 兩、忌憚 +4、聲望 -3`, prob: witProb, action: "evt_hol_books_hide" }
        ]
      },
      {
        id: "evt_hol_drought_well", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && (curSeason === "夏" || curSeason === "秋"),
        title: "千里赤地旱災 · 鑿井引水抗旱",
        cg: CG_BANNERS.war,
        desc: `入夏兩月滴雨未降，${pref.name}城郊稻田龜裂成紋、溪澗見底！佃農望天長嘆，若不立即鑿井引水或籌資抗旱，秋收恐將大幅減產！`,
        choices: [
          { title: "【親率佃農連夜鑿井】捲袖下田領眾深掘水井引泉灌禾", meta: `勝算 ${combatProb}% · 免費 · 成功搶救新糧 +20 擔、聲望 +3、清譽 +4；失敗中暑健康 -4、折糧 18 擔`, prob: combatProb, action: "evt_hol_drought_dig" },
          { title: "【撥銀購水車賑旱戶】出資 95 兩購置翻車水具並賑濟佃農", meta: "耗銀 95 · 100% 保住農莊收成 · 聲望 +3 · 清譽 +4 · 政績 +5", prob: 100, costSilver: 95, action: "evt_hol_drought_fund" },
          { title: "【縮衣節食緊守倉糧】省減府邸開銷靜待天降甘霖", meta: "100% 免費 · 身體無恙，然存糧折損 15 擔、心情 -4、聲望 -3", prob: 100, action: "evt_hol_drought_ration" }
        ]
      },
      {
        id: "evt_hol_bank_run", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || (state.clanTreasury || 0) >= 250 || !!state.bankLoan,
        title: "錢莊擠兌風潮 · 借貸催債危機",
        cg: CG_BANNERS.mansion,
        desc: `市井突傳某大錢莊捲款潛逃，整條長街瞬間爆發擠兌恐慌！各家商號往來票據一時難兌，連你家合作的商夥與債主也慌忙湧上門來催討現銀！`,
        choices: [
          { title: "【亮銀現兌穩定商信】當街搬出雪花現銀從容兌付並低收恐慌票據", meta: `勝算 ${comProb}% · 免費 · 成功商譽大振聲望 +4、套利淨賺 +115 兩、商才 +3；失敗周轉吃虧折銀 95 兩、聲望 -3`, prob: comProb, action: "evt_hol_bank_stabilize" },
          { title: "【出銀百兩聯商平市】撥銀 100 兩與各大世家商會聯手墊資止慌", meta: "耗銀 100 · 100% 平息風潮 · 聲望 +3 · 清譽 +4 · 友族關係 +4", prob: 100, costSilver: 100, action: "evt_hol_bank_inject" },
          { title: "【緊閉帳房靜觀其變】暫停票據往來免受波及，認賠小額呆帳", meta: "100% 免費 · 避過大劫，然認賠壞帳 50 兩、聲望 -4", prob: 100, action: "evt_hol_bank_freeze" }
        ]
      },
      {
        id: "evt_hol_guqin_ghost", category: "hol", tone: "tradeoff",
        reqCond: () => hasHome && ((state.clanAntiques || []).length >= 1 || (state.servants || 0) >= 1),
        title: "藏寶閣古琴夜鳴 · 府中異響驚魂",
        cg: CG_BANNERS.chamber,
        desc: `近日連著三夜三更時分，府中偏室珍藏的一口前朝古琴竟無風自鳴，發出幽幽清響！僕役們嚇得面如土色，紛紛私語說是屋宅鬧鬼，人心浮動！`,
        choices: [
          { title: "【秉燭夜探查明真相】親自帶劍夜守藏寶室細查琴箱玄機", meta: `勝算 ${witProb}% · 免費 · 成功於琴腹暗格尋獲前朝藏銀 +120 兩、藝才 +3、聲望 +3；失敗受涼受驚健康 -4、心情 -4`, prob: witProb, action: "evt_hol_guqin_inspect" },
          { title: "【請道士安宅兼修琴】花 65 兩延請遊方道士誦經定心並重整琴弦", meta: "耗銀 65 · 100% 闔府心安 · 後宅和睦 +4 · 聲望 +3 · 幸運 +2", prob: 100, costSilver: 65, action: "evt_hol_guqin_daoist" },
          { title: "【轉售古玩商省麻煩】乾脆將古琴脫手賣予好奇的西域骨董商", meta: "100% 免費 · 立即套現 +95 兩、心情 +4，然清流嘆惋聲望 -3", prob: 100, action: "evt_hol_guqin_sell" }
        ]
      },
      {
        id: "evt_hol_salt_cartel", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (state.clanMines || []).length >= 1 || socialTier >= 2,
        title: "私鹽黑市火併 · 鹽梟拉攏入夥",
        cg: CG_BANNERS.war,
        desc: `城郊碼頭昨夜兩幫私鹽梟火併死傷狼藉，勝出的一方竟派心腹密訪${state.clanName}，願以極低暗盤價分出一成私鹽渠道，換取你家商號與車馬庇護！`,
        choices: [
          { title: "【密報鹽運使立大功】將鹽梟貨棧暗址呈報官府清剿私鹽", meta: `勝算 ${lawProb}% · 免費 · 成功獲賞銀 +110 兩、政績 +4、聲望 +4、清譽 +4；失敗遭鹽梟報復健康 -4、聲望 -3`, prob: lawProb, action: "evt_hol_salt_report" },
          { title: "【暗股分利走私暴賺】趁亂暗中吃下一批無本私鹽轉賣鄰郡", meta: `勝算 ${comProb}% · 免費 · 成功暴賺 +230 兩、商才 +2（清譽 -4、忌憚 +4）；失敗遭巡檢人贓俱獲罰銀 90 兩、忌憚 +4、清譽 -4`, prob: comProb, action: "evt_hol_salt_deal" },
          { title: "【嚴詞拒見恪守商規】當場逐客絕不沾染殺頭私鹽勾當", meta: "100% 免費 · 清譽 +3、定力 +3、聲望 +4", prob: 100, action: "evt_hol_salt_refuse" }
        ]
      },
      {
        id: "evt_hol_broken_betrothal", category: "hol", tone: "tradeoff",
        reqCond: () => p.age <= 28 && (state.generation || 1) === 1 && clanRank <= 2 && spousePool.length === 0,
        title: "勢利舊門退婚 · 莫欺少年窮風波",
        cg: CG_BANNERS.mansion,
        desc: `一名勢利眼的前朝舊親突攜管家登門，趾高氣揚地掏出昔年父輩戲言的口頭庚帖，當著街坊面高聲宣稱「貴族既已家道中落，這門娃娃親就此作罷」，言語極盡輕慢！`,
        choices: [
          { title: "【冷笑接書立志雪恥】接過退婚書朗聲立誓「三十年河東、莫欺少年窮」", meta: "100% 免費 · 定力 +4、聲望 +3、文才 +2、武藝 +2、清譽 +3（怒意心情 -4）", prob: 100, action: "evt_hol_betroth_vow" },
          { title: "【援引禮律索賠顏面】當場據理力爭逼其奉上毀約賠禮銀兩", meta: `勝算 ${lawProb}% · 免費 · 成功逼出賠銀 +145 兩、聲望 +3、計謀 +2；失敗反遭譏諷聲望 -4、心情 -4`, prob: lawProb, action: "evt_hol_betroth_sue" },
          { title: "【從容大度退還信物】含笑拱手祝其前程似錦，氣度折服滿街看客", meta: `勝算 ${chaProb}% · 免費 · 成功聲望 +4、清譽 +4，並引來仰慕你的世家俊彥結交（好感 +4）；未果仍得聲望 +5`, prob: chaProb, action: "evt_hol_betroth_grace" }
        ]
      },
      {
        id: "evt_hol_exiled_minister", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 1 || p.examRank >= 1,
        title: "貶謫名臣過境 · 驛站雪中送炭",
        cg: CG_BANNERS.court,
        desc: `昔日剛直敢言的一代清流名臣因觸怒權奸被判流放二千里，囚車恰巧途經${pref.name}城外長亭，昔日門生故吏皆避之唯恐不及，唯見其立於寒風中傲骨凜然。`,
        choices: [
          { title: "【贈銀棉衣雪中送炭】備銀 65 兩與厚裘赴驛站送行結為忘年交", meta: "耗銀 65 · 100% 結識清流重臣（好感 +4）、聲望 +4、清譽 +4、政績 +4", prob: 100, costSilver: 65, action: "evt_hol_exile_gift" },
          { title: "【長亭對酌請教治策】提一壺熱酒促膝長談盡得朝堂興衰心法", meta: "100% 免費 · 文才 +3、計謀 +3、聲望 +3、心情 +4", prob: 100, action: "evt_hol_exile_talk" },
          { title: "【暗託車行護送沿途】請相熟商隊暗中照拂免其一路受衙役折辱", meta: "100% 免費 · 聲望 +3、清譽 +4、幸運 +2、情意 +4", prob: 100, action: "evt_hol_exile_guide" }
        ]
      },
      {
        id: "evt_hol_hermit_plaque", category: "hol", tone: "blessing",
        reqCond: () => hasHome && (socialTier >= 1 || p.stats.lit >= 50),
        title: "隱世鴻儒贈匾 · 耕讀傳家奇緣",
        cg: CG_BANNERS.court,
        desc: `一位白髮仙姿的隱世大儒路過${state.clanName}門庭，見你眉目不凡、歷劫猶存世家風骨，撫鬚讚道：「此子氣度乃名門之後，理應耕讀傳家金榜題名，或從軍報國功蔭子孫！」`,
        choices: [
          { title: "【恭請留居指點舉業】延入書齋請教三日文章經義與策論秘訣", meta: "100% 免費 · 文才 +3、藝才 +2、聲望 +3、心情 +4", prob: 100, action: "evt_hol_hermit_study" },
          { title: "【虛心討教兵略陣圖】請大儒講授前朝平叛陣法與守堡之道", meta: "100% 免費 · 武藝 +3、軍功 +4、聲望 +3、私兵士氣 +4", prob: 100, action: "evt_hol_hermit_martial" },
          { title: hasHall ? "【敬領耕讀傳家墨寶】將大儒親題匾額高懸宗祠庇蔭族中後輩" : "【敬領耕讀傳家墨寶】將大儒親題墨寶高懸正堂庇蔭門風", meta: "100% 免費 · 聲望 +4、清譽 +4，全體子嗣文才 +3、計謀 +3（無子則幸運 +2、情意 +4）", prob: 100, action: "evt_hol_hermit_blessing" }
        ]
      },
      {
        id: "evt_hol_bumper_edict", category: "hol", tone: "blessing",
        reqCond: () => hasHome && clanRank >= 2,
        title: "瑞兆減賦 · 官府嘉獎興復遺族",
        cg: CG_BANNERS.court,
        desc: `${pref.name}官府巡查地方戶籍，嘉許${state.clanName}於五季烽火中修繕殘宅、安撫鄉里之功，特頒下「減免歲賦並賜官倉新米」的嘉獎榜文，街頭百姓交口稱讚！`,
        choices: [
          { title: "【領受免賦賞銀】實打實收下官府免稅銀兩與獎勵新米", meta: "100% 免費 · 銀兩 +150、糧草 +25 擔、聲望 +3", prob: 100, action: "evt_hol_edict_take" },
          { title: "【請賜宗祠匾額】將賞銀折為官府親題「義門遺風」金匾", meta: "100% 免費 · 聲望 +4、清譽 +4、心情 +4", prob: 100, action: "evt_hol_edict_plaque" },
          { title: "【轉贈鄉鄰孤寡】把所賜官米分發給城中貧苦百姓積福", meta: "100% 免費 · 聲望 +4、清譽 +4、幸運 +3", prob: 100, action: "evt_hol_edict_share" }
        ]
      },
      {
        id: "evt_hol_branch_dispute", category: "hol", tone: "crisis",
        reqCond: () => (hasHome && hasHall && clanRank >= 2) && (curHarmony < 74 || curComposure < 65 || curCleanRep < 55),
        title: "旁支分家風波 · 遠親登門爭祖產",
        cg: CG_BANNERS.mansion,
        desc: `聞知${state.clanName}如今門庭漸興，幾名當年避禍未曾露面的遠房旁支族親忽攜舊族譜登門，聲稱祖宅舊田亦有他們一份，吵嚷著要在宗祠分家產，引來坊鄰圍觀！`,
        choices: [
          { title: "【憑宗法族譜當堂折服】出示重立門庭契據與先祖遺訓嚴詞駁斥", meta: `勝算 ${lawProb}% · 免費 · 成功立威震懾聲望 +4、定力 +4、清譽 +4；失敗遭糾纏聲望 -4、心情 -4`, prob: lawProb, action: "evt_hol_br_law" },
          { title: "【酌給安家銀劃清界線】撥銀 90 兩立下永不干預宗產的族約送走遠親", meta: "耗銀 90 · 100% 永絕後患 · 聲望 +3、清譽 +3、和睦 +4", prob: 100, costSilver: 90, action: "evt_hol_br_settle" },
          { title: "【暫讓外院息事寧人】怕家醜外揚只得默許旁支暫居外院領月例", meta: "100% 免費 · 暫平爭端，然聲望 -3、銀兩 -55、心情 -4", prob: 100, action: "evt_hol_br_yield" }
        ]
      },
      {
        id: "evt_hol_guild_blockade", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1,
        title: "商幫聯手封殺 · 進貨渠路驟斷",
        cg: CG_BANNERS.court,
        desc: `本地幾家舊商幫眼紅${state.clanName}商路坐大，竟暗中串聯行會卡斷貨源並壓低收購價，揚言若不交出三成商利便讓你的商號斷貨歇業！`,
        choices: [
          { title: "【另闢跨郡直採破壟斷】憑商才智謀繞過本地行會直連產地商隊", meta: `勝算 ${comProb}% · 免費 · 成功大破封殺！銀兩 +145、商才 +3、聲望 +4；失敗貨損折銀 -75、心情 -4`, prob: comProb, action: "evt_hol_gld_break" },
          { title: "【重金宴請行會大老和解】耗銀 95 兩設席分潤，換取商幫解禁並入會", meta: "耗銀 95 · 100% 重開貨源 · 商才 +2、聲望 +3、友族關係 +4", prob: 100, costSilver: 95, action: "evt_hol_gld_bribe" },
          { title: "【暫縮門面靜候風頭過】先減半出貨保住本錢，待來月再圖反擊", meta: "100% 免費 · 折損周轉銀 -60、聲望 -3，定力 +5", prob: 100, action: "evt_hol_gld_cut" }
        ]
      },
      {
        id: "evt_hol_servant_betray", category: "hol", tone: "crisis",
        reqCond: () => ((state.servants || 0) >= 1 || state.shops.length >= 1) && (curHarmony < 74 || (p.stats.sch || 0) < 60),
        title: "內鬼盜賣秘帳 · 敵族暗探滲宅",
        cg: CG_BANNERS.mansion,
        desc: `深夜清查書房時，發現一名貼身管事僕役竟將府中商路密帳抄錄下來，企圖高價賣予敵對世家，若不即時處置，家族機密將盡落敵手！`,
        choices: [
          { title: "【將計就計換假帳反釣大魚】暗換假帳誘使敵族上鉤反蝕一把", meta: `勝算 ${witProb}% · 免費 · 成功反賺賠損 +135 兩、計謀 +3、聲望 +3；識破反遭洩密失銀 -80、聲望 -3`, prob: witProb, action: "evt_hol_srv_trap" },
          { title: "【嚴刑送官整肅家法】撥銀 65 兩打點捕快收押內鬼並重查全府底細", meta: "耗銀 65 · 100% 杜絕內患 · 聲望 +3、定力 +4、和睦 +3", prob: 100, costSilver: 65, action: "evt_hol_srv_purge" },
          { title: "【暗中逐出不張揚家醜】悄悄奪回帳冊將其驅離郡城免惹笑柄", meta: "100% 免費 · 零銀耗，然餘黨難清聲望 -3、清譽 -5、心情 -4", prob: 100, action: "evt_hol_srv_hush" }
        ]
      },
      {
        id: "evt_hol_canal_toll", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (state.caravansCompleted || 0) >= 1 || (state.canalFleetsDone || 0) >= 1,
        title: "漕運關津遇阻 · 稅吏刁難貨船",
        cg: CG_BANNERS.court,
        desc: `一艘載著${state.clanName}貨物與糧草的漕船行至運河關津，貪婪的關卡稅吏故意稱文牒字跡模糊，扣船索要雙倍過關陋規銀兩！`,
        choices: [
          { title: "【援引官脈律條據理直斥】亮出世家門第與朝廷法度迫稅吏放行", meta: `勝算 ${lawProb}% · 免費 · 成功免稅通行反獲賠銀 +95 兩、政績 +4、聲望 +3；失敗遭刁難拖期失銀 -60`, prob: lawProb, action: "evt_hol_cnl_petition" },
          { title: "【破財消災速通關津】塞給稅吏 75 兩茶水銀，搶在市價下跌前趕抵碼頭", meta: "耗銀 75 · 100% 準時搶市獲利轉手 +110 兩（淨賺 +35 兩）、商才 +1（清譽 -3）", prob: 100, costSilver: 75, action: "evt_hol_cnl_pay" },
          { title: "【棄水走陸改行官道繞行】不向貪吏低頭，改雇車隊繞道運貨", meta: "100% 免費 · 守住清譽 +3、武藝 +1，然沿途損耗糧草 -10 擔", prob: 100, action: "evt_hol_cnl_reroute" }
        ]
      },
      {
        id: "evt_hol_mentor_alumni", category: "hol", tone: "tradeoff",
        reqCond: () => p.examRank >= 2 || effOff >= 1,
        title: "座師門生結黨 · 同年密邀入派",
        cg: CG_BANNERS.other_official,
        desc: `幾位朝中頗具權勢的科舉同年與座師暗遣心腹邀你加入清流黨社，許諾入派後官途互為奧援，但日後亦須聽命參與朝堂黨爭攻訐。`,
        choices: [
          { title: "【欣然入盟借勢青雲】與座師同年結成仕途同盟共謀朝堂大權", meta: `勝算 ${witProb}% · 免費 · 成功政績 +4、權勢 +4、結識朝臣（好感 +4），忌憚微增 +6；風聲走漏清譽 -4`, prob: witProb, action: "evt_hol_mnt_join" },
          { title: "【婉謝結黨只維雅交】笑言君子群而不黨，以詩書茶席維繫情誼", meta: "100% 免費 · 清譽 +4、聲望 +3、定力 +3、文才 +2", prob: 100, action: "evt_hol_mnt_neutral" },
          { title: "【密奏天子揭其朋黨】趁機暗呈密疏表忠心，險中求取帝王簡在", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、忌憚 -4；失敗遭同黨圍攻聲望 -3、忌憚 +4`, prob: lawProb, action: "evt_hol_mnt_expose" }
        ]
      },
      {
        id: "evt_hol_charity_granary", category: "hol", tone: "tradeoff",
        reqCond: () => (state.date.season === "秋" || state.date.season === "冬") && (socialTier >= 2 || (clanRank >= 2 && state.resources.grain >= 40)),
        title: "冬荒義莊施粥 · 鄰郡豪族較量",
        cg: CG_BANNERS.mansion,
        desc: `寒冬物價飛漲，城外流民飢寒交迫。鄰郡豪族已高調在城門設棚施粥沽名釣譽，全城百姓都在看${state.clanName}這位望族新秀如何應對。`,
        choices: [
          { title: "【開倉撥糧設義莊粥棚】慨捐 20 擔存糧施粥三日，實打實救濟災民", meta: "需糧草≥20 · 100% 聲望 +4、清譽 +4、政績 +4、幸運 +2", prob: 100, action: "evt_hol_chr_grain" },
          { title: "【捐銀採購棉衣炭火】出銀 80 兩採買冬衣分發，與豪族一較善名", meta: "耗銀 80 · 100% 聲望 +4、清譽 +4、心情 +4、結識清流名士", prob: 100, costSilver: 80, action: "evt_hol_chr_silver" },
          { title: "【量力低調賑濟坊鄰】僅在自家街巷悄悄發放熱湯，不與豪族攀比", meta: "100% 免費 · 糧銀無損 · 聲望 +5、清譽 +3、定力 +4", prob: 100, action: "evt_hol_chr_modest" }
        ]
      },
      {
        id: "evt_hol_artisan_guild", category: "hol", tone: "blessing",
        reqCond: () => hasHome && (socialTier >= 1 || hasAsset),
        title: "江南巧匠投奔 · 祖傳秘藝入族",
        cg: CG_BANNERS.mansion,
        desc: `一隊逃避戰亂南下的江南世襲工匠慕名投奔${state.clanName}，他們身懷失傳的織錦、營造與金石鑲嵌絕活，願以技藝換取族中庇護！`,
        choices: [
          { title: "【撥入商號改良秘貨】令巧匠助陣家族商鋪工藝，賺取高額溢價", meta: "100% 免費 · 銀兩 +165、商才 +3、藝才 +2、聲望 +3", prob: 100, action: "evt_hol_art_shop" },
          { title: "【免費修葺祖宅增風水】請工匠修補祖宅雕樑畫棟並改良宅院氣象", meta: "100% 免費 · 聲望 +4、心情 +4、後宅和睦 +4（若風水未滿則風水 +1）", prob: 100, action: "evt_hol_art_mansion" },
          { title: "【授藝族中後輩與門客】設百工小院令族人研習器物雅藝", meta: "100% 免費 · 藝才 +3、計謀 +2、情意 +4，全體在世子嗣藝才與商才各 +4", prob: 100, action: "evt_hol_art_recruit" }
        ]
      },
      {
        id: "evt_hol_imperial_praise", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 2 && curCleanRep >= 50,
        title: "御史巡方採風 · 義門善政上達天聽",
        cg: CG_BANNERS.court,
        desc: `欽差監察御史微服巡查${pref.name}，將${state.clanName}歷劫復興、耕讀傳家、安撫鄉里之事詳錄成疏上呈金殿，天子覽奏大悅，特降恩旨嘉獎！`,
        choices: [
          { title: "【謝恩領受政績軍功嘉勉】將御史美言化作朝堂實權與晉升資歷", meta: "100% 免費 · 政績 +4、軍功 +4、聲望 +4、權勢 +4、忌憚 -4", prob: 100, action: "evt_hol_prs_merit" },
          { title: "【拜領御賜絹帛庫銀】實惠收下朝廷賞賜的白銀與官糧", meta: "100% 免費 · 銀兩 +180、糧草 +25 擔、聲望 +3、清譽 +4", prob: 100, action: "evt_hol_prs_silver" },
          { title: "【懇請恩蔭族學子嗣】請天子賜書宗族私塾，嘉惠族中所有年輕後輩", meta: "100% 免費 · 聲望 +4、清譽 +4，全體在世子嗣文才 +3、幸運 +3（無子則文才 +3、幸運 +3）", prob: 100, action: "evt_hol_prs_school" }
        ]
      },
      {
        id: "evt_hol_heir_kidnap", category: "hol", tone: "crisis",
        reqCond: () => !!aliveKid,
        targetChildId: aliveKid ? aliveKid.id : null,
        title: "幼子遇險 · 匪徒意圖擄走世家血脈",
        cg: CG_BANNERS.war,
        desc: `傍晚時分，異瞳孩兒「${aliveKid ? aliveKid.name : "族中幼子"}」隨僕人出門買糖人，竟在暗巷遭幾名持刃蒙面匪徒攔路意圖擄走勒索！千鈞一髮之際，府中急報傳回正堂！`,
        choices: [
          { title: "【親率護院星夜追截】點齊護院疾馳攔截匪徒搶回血脈", meta: `勝算 ${combatProb}% · 免費 · 成功軍功 +4、聲望 +4、武藝 +2、孩兒好感 +4${state.revenge?.resolved ? "" : "（機率逼出血仇線索）"}；失敗負傷健康 -4、失銀 -85`, prob: combatProb, action: "evt_hol_kid_rescue" },
          { title: "【破財救人先保血脈】備妥 110 兩贖金穩妥換回孩兒平安", meta: "耗銀 110 · 100% 孩兒毫髮無傷 · 好感 +4、後宅和睦 +3（心情 -3）", prob: 100, costSilver: 110, action: "evt_hol_kid_ransom" },
          { title: "【設餌報官前後夾擊】暗備假銀箱密會衙役張網擒賊", meta: `勝算 ${witProb}% · 免費 · 成功奪贓銀 +90、聲望 +3、計謀 +3、政績 +3；失敗折銀 -75、聲望 -3`, prob: witProb, action: "evt_hol_kid_ambush" }
        ]
      },
      {
        id: "evt_hol_flood_granary", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1,
        title: "連旬霪雨 · 莊園糧倉險遭水浸",
        cg: CG_BANNERS.mansion,
        desc: `入夏以來連旬暴雨不止，${pref.name}河渠水位暴漲，倒灌的水流已逼近${state.clanName}囤糧地窖與莊園田埂！若不及早疏導防潮，辛苦積攢的存糧恐將霉爛大半。`,
        choices: [
          { title: "【親督族人開渠排澇】冒雨領人挖溝築堤保住糧倉與鄰田", meta: `勝算 ${combatProb}% · 免費 · 成功獲鄰里謝糧 +15 擔、聲望 +3、武藝 +2、清譽 +3；失敗糧草 -24 擔、健康 -4`, prob: combatProb, action: "evt_hol_fld_drain" },
          { title: "【重金雇工連夜搶搬】撥銀 70 兩雇集腳夫墊高糧垛防潮", meta: "耗銀 70 · 100% 存糧安然無恙兼晾曬收稻 +8 擔、聲望 +3、商才 +1", prob: 100, costSilver: 70, action: "evt_hol_fld_hire" },
          { title: "【先保正宅忍痛棄外倉】無力兼顧低窪外倉，專保祖宅安穩", meta: "100% 免費 · 零銀耗 · 定力 +5，然折損存糧 -28 擔、心情 -3", prob: 100, action: "evt_hol_fld_abandon" }
        ]
      },
      {
        id: "evt_hol_counterfeit_seal", category: "hol", tone: "crisis",
        reqCond: () => clanRank >= 3 || state.shops.length >= 2 || effOff >= 2,
        title: "偽印冒名 · 宵小假借族號行騙",
        cg: CG_BANNERS.court,
        desc: `城中布莊與茶行掌櫃氣沖沖找上門來，亮出一張蓋著偽造「${state.clanName}」大印的賒帳契紙——竟有地痞刻製假印，假借你家世家招牌在外賒走大批綢緞茶葉後捲款潛逃！`,
        choices: [
          { title: "【公堂驗印緝拿真兇】亮出族印真跡訴諸官府嚴懲冒名騙徒", meta: `勝算 ${lawProb}% · 免費 · 成功追回罰銀 +100、聲望 +4、清譽 +4、政績 +4；失敗賠銀 -70、聲望 -4`, prob: lawProb, action: "evt_hol_seal_sue" },
          { title: "【先行墊賠立信商界】慨然出銀 85 兩補償商戶再緩圖後查", meta: "耗銀 85 · 100% 贏得商界盛讚 · 聲望 +3、清譽 +4、商才 +2", prob: 100, costSilver: 85, action: "evt_hol_seal_repay" },
          { title: "【張貼告示撇清不賠】只貼出辨偽聲明拒認假契免失現銀", meta: "100% 免費 · 銀兩無損 · 定力 +5，然商譽受挫聲望 -4、清譽 -4", prob: 100, action: "evt_hol_seal_ignore" }
        ]
      },
      {
        id: "evt_hol_antique_scroll", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 || (state.clanAntiques || []).length >= 1,
        title: "前朝孤本名畫 · 秘市真偽鑑寶局",
        cg: CG_BANNERS.mansion,
        desc: `郡城古玩秘市暗中流出據稱是前朝畫聖真跡的《山陰雪霽圖》長卷，索價不菲卻真偽莫辨。幾家名門掌眼先生皆拿捏不定，紛紛將目光投向你這位新晉世家之主。`,
        choices: [
          { title: "【親辨筆墨題跋真偽】憑眼力與學識當眾斷定畫卷真偽賺重酬", meta: `勝算 ${witProb}% · 免費 · 成功獲鑑寶銀 +145、藝才 +3、文才 +2、聲望 +3；看走眼聲望 -3`, prob: witProb, action: "evt_hol_ant_judge" },
          { title: "【擲銀 100 兩買下藏入書閣】不論盈虧皆收入府中細細賞鑑裝裱", meta: "耗銀 100 · 100% 聲望 +4、藝才 +3、文才 +2、心情 +4（畫軸夾層另藏秘器或金葉驚喜）", prob: 100, costSilver: 100, action: "evt_hol_ant_buy" },
          { title: "【袖手旁觀只品茶論畫】不冒險賭真偽，從容賞畫結緣雅客", meta: "100% 免費 · 藝才 +2、定力 +5、心情 +5", prob: 100, action: "evt_hol_ant_pass" }
        ]
      },
      {
        id: "evt_hol_militia_alliance", category: "hol", tone: "tradeoff",
        reqCond: () => hasWall && (socialTier >= 2 || (state.fief.troops || 0) >= 20),
        title: "鄰郡世家聯防 · 塢堡互保盟約",
        cg: CG_BANNERS.clan_summit,
        desc: `眼見五季流寇與潰兵四起，鄰郡幾家衣冠望族秘密遣使前來，提議各家共築塢堡烽燧、合組「鄉勇聯防盟約」，有警則彼此發兵馳援，以保亂世基業無虞。`,
        choices: [
          { title: "【慨然出任聯防盟主】親訂攻守規約統率諸族塢堡鄉勇", meta: `勝算 ${combatProb}% · 免費 · 成功聲望 +4、軍功 +4、權勢 +4、友族關係 +4；失利折銀 -75、聲望 -3`, prob: combatProb, action: "evt_hol_mil_lead" },
          { title: "【出銀 80 兩認捐軍械入盟】以財力支援聯防換取鄰族互保承諾", meta: "耗銀 80 · 100% 聲望 +3、軍功 +3、士氣 +4、友族關係 +4", prob: 100, costSilver: 80, action: "evt_hol_mil_fund" },
          { title: "【婉謝聯盟獨守自家塢堡】亂世人心難測，寧專心修固自家門牆", meta: "100% 免費 · 定力 +3、計謀 +2、聲望 +5", prob: 100, action: "evt_hol_mil_solo" }
        ]
      },
      {
        id: "evt_hol_scholar_debate", category: "hol", tone: "tradeoff",
        reqCond: () => p.examRank >= 1 || effOff >= 1 || (state.mansion.school || 0) >= 1 || socialTier >= 2,
        title: "白鹿書院論戰 · 新舊學派爭鋒",
        cg: CG_BANNERS.court,
        desc: `${pref.name}白鹿書院舉辦經史大辯，主張「守禮復古」的舊派老儒與提倡「經世致用」的新銳士子爭得面紅耳赤。書院山長久仰${state.clanName}家學，特邀你登壇作結。`,
        choices: [
          { title: "【登壇折中立說震驚四座】援經據典融匯新舊兩派之長", meta: `勝算 ${witProb}% · 免費 · 成功文才 +3、聲望 +4、政績 +4、清譽 +4、結識名士；受詰聲望 -3`, prob: witProb, action: "evt_hol_deb_speak" },
          { title: "【捐銀 70 兩刊刻書院論集】資助書院雕版印行佳文廣結士林善緣", meta: "耗銀 70 · 100% 聲望 +4、文才 +2、清譽 +4、情意 +4", prob: 100, costSilver: 70, action: "evt_hol_deb_sponsor" },
          { title: "【端坐台下博採眾長記筆記】不捲門戶之見，虛心吸納各家所長", meta: "100% 免費 · 文才 +2、計謀 +2、定力 +5", prob: 100, action: "evt_hol_deb_listen" }
        ]
      },
      {
        id: "evt_hol_mineral_vein", category: "hol", tone: "blessing",
        reqCond: () => state.farms.length >= 1 || (state.clanMines || []).length >= 1,
        title: "莊園奇遇 · 山谷掘出青瓷高嶺土",
        cg: CG_BANNERS.mansion,
        desc: `佃農在${state.clanName}名下山坳開鑿水井時，意外掘出一脈質地細膩如雪的上等青瓷高嶺瓷土！官窯與商賈聽聞風聲，紛紛上門求購開採權。`,
        choices: [
          { title: "【自建秘色瓷窯燒製珍品】獨佔頭批秘色青瓷銷往江南權貴", meta: "100% 免費 · 銀兩 +175、商才 +3、藝才 +2、聲望 +3", prob: 100, action: "evt_hol_min_kiln" },
          { title: "【租予官窯收取長遠礦租】與工部官窯聯手開採共分利祿", meta: "100% 免費 · 銀兩 +135、政績 +4、聲望 +3、清譽 +3", prob: 100, action: "evt_hol_min_lease" },
          { title: "【燒製青瓷名盞分贈友族名流】以頭窯珍品廣結九州門閥雅誼", meta: "100% 免費 · 聲望 +4、魅力 +2、情意 +4、友族關係 +4", prob: 100, action: "evt_hol_min_gift" }
        ]
      },
      {
        id: "evt_hol_ancestor_omen", category: "hol", tone: "blessing",
        reqCond: () => hasHall,
        title: "宗祠枯柏抽新芽 · 九州祥瑞傳頌",
        cg: CG_BANNERS.ancestral,
        desc: `昔年戰火焚毀的宗祠庭院裡，那株枯焦數載的古柏昨夜春雷過後竟奇蹟般抽出滿枝翠綠新芽！街坊鄰里與郡中士紳皆嘆這是${state.clanName}先靈顯佑、中興大吉之兆！`,
        choices: [
          { title: "【廣開祠堂設素齋與民同樂】將祥瑞化作仁德美名普惠鄉里", meta: "100% 免費 · 聲望 +4、清譽 +4、後宅和睦 +4、心情 +4", prob: 100, action: "evt_hol_omn_feast" },
          { title: "【焚香告祖祈佑全族血脈】帶領闔族叩謝先靈護佑後代興旺", meta: "100% 免費 · 幸運 +3、健康 +4、和睦 +4，全體在世子嗣氣運 +2、文才 +2（無子則家主文才 +2、定力 +4）", prob: 100, action: "evt_hol_omn_blessing" },
          { title: "【刻石記瑞戒驕戒躁訓族】將枯木逢春刻成家誡警惕子孫守成", meta: "100% 免費 · 聲望 +4、定力 +4、計謀 +2、朝廷忌憚 -4", prob: 100, action: "evt_hol_omn_humble" }
        ]
      },
      {
        id: "evt_hol_locust_swarm", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && (curSeason === "夏" || curSeason === "秋"),
        title: "蔽日蝗災 · 莊園田畝告急",
        cg: CG_BANNERS.war,
        desc: `暑熱乾旱引來鋪天蓋地的飛蝗，${pref.name}城郊稻田轉眼已被啃噬數頃！佃戶紛紛奔來急報，若不及早設溝舉火撲滅，${state.clanName}秋收與存糧皆恐蒙受重創！`,
        choices: [
          { title: "【親率佃戶點火挖溝撲殺】領眾連夜焚艾掘渠阻斷蝗群（已修水利另增防效）", meta: `勝算 ${combatProb}% · 免費 · 成功獲鄰村謝糧 +14 擔、聲望 +4、武藝 +2、清譽 +3；失敗折糧 -26 擔、健康 -4`, prob: combatProb, action: "evt_hol_loc_burn" },
          { title: "【出銀 75 兩雇工兼搶購平價糧】重金雇人滅蝗並搶在漲價前補糧", meta: "耗銀 75 · 100% 保住莊稼並補糧 +12 擔、聲望 +3、商才 +2", prob: 100, costSilver: 75, action: "evt_hol_loc_buy" },
          { title: "【閉門焚香祈禳聽天由命】節省人力銀錢，待蝗群自然過境", meta: "100% 免費 · 零銀耗 · 定力 +3，然折損存糧 -30 擔、心情 -3", prob: 100, action: "evt_hol_loc_pray" }
        ]
      },
      {
        id: "evt_hol_tax_audit", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || state.farms.length >= 1,
        title: "戶部清丈查稅 · 商號田冊臨檢",
        cg: CG_BANNERS.court,
        desc: `朝廷為籌措軍餉特遣戶部清丈使突擊核查${pref.name}各家世族田冊與商號流水，已有兩家豪門因帳目含糊被重罰充公，眼下官差已來到${state.clanName}府門前！`,
        choices: [
          { title: "【堂堂正正亮冊迎檢】將族中歷年清白帳目與田契盡數呈核", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +4、清譽 +4、政績 +4、忌憚 -4；遭書吏挑刺補稅 -95 兩`, prob: lawProb, action: "evt_hol_aud_open" },
          { title: "【備酒席茶禮 80 兩周旋打點】私下款待清丈書吏令其高抬貴手", meta: "耗銀 80 · 100% 平安過關 · 聲望 +4、計謀 +1（清譽 -5）", prob: 100, costSilver: 80, action: "evt_hol_aud_bribe" },
          { title: "【稱病推託拖延呈冊】借故帳房外派拖延數日以避風頭", meta: "100% 免費 · 避開細查卻遭課滯納銀 -60 兩、聲望 -3、朝廷忌憚 +3", prob: 100, action: "evt_hol_aud_delay" }
        ]
      },
      {
        id: "evt_hol_impostor_kin", category: "hol", tone: "crisis",
        reqCond: () => clanRank >= 2 && hasHome,
        title: "遠房假宗親登門 · 攀附索財惹紛爭",
        cg: CG_BANNERS.mansion,
        desc: `見${state.clanName}漸復望族氣象，忽有幾名自稱「失散多年的遠房堂叔」之人攜偽造族譜堵在朱門外大哭攀親，張口便要索取置產安家銀兩，引來滿街百姓圍觀！`,
        choices: [
          { title: "【當眾考問諱字祖墳拆穿騙局】以家譜實據當街揭穿其冒名行騙", meta: `勝算 ${witProb}% · 免費 · 成功追繳詐銀 +80、聲望 +4、計謀 +3、清譽 +4；遭撒潑破財 -70、聲望 -3`, prob: witProb, action: "evt_hol_imp_test" },
          { title: "【賜銀 65 兩盤纏好言勸離】不與落魄之人計較，以厚道息事寧人", meta: "耗銀 65 · 100% 贏得街坊仁厚讚譽 · 聲望 +3、清譽 +3、和睦 +5", prob: 100, costSilver: 65, action: "evt_hol_imp_settle" },
          { title: "【喝令護院強行驅逐出門】分文不給直接轟走免開惡例", meta: "100% 免費 · 銀兩無損 · 定力 +3，然遭流言譏諷薄情聲望 -3、清譽 -3", prob: 100, action: "evt_hol_imp_expel" }
        ]
      },
      {
        id: "evt_hol_salt_monopoly", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (state.clanMines || []).length >= 1 || socialTier >= 2,
        title: "官鹽引票配額 · 淮南鹽商密約",
        cg: CG_BANNERS.court,
        desc: `朝廷今年新放出一批利潤極厚的淮南官鹽引票，城中鹽商巨賈暗中遞帖，問${state.clanName}是否願憑世家門路一同競標分銷，利益豐厚卻也伴隨商戰波折。`,
        choices: [
          { title: "【獨力競標奪取官鹽引票】憑商才與官脈直爭整批運銷配額", meta: `勝算 ${comProb}% · 免費 · 成功淨賺 +175 兩、商才 +3、聲望 +3；競標失利折損押銀 -80`, prob: comProb, action: "evt_hol_slt_bid" },
          { title: "【出資 90 兩與友族合股分銷】共擔風險穩賺淮鹽差價並結好鄰族", meta: "耗銀 90 · 100% 穩收分紅 +145 兩（淨賺 +55 兩）、商才 +2、聲望 +3、友族關係 +4", prob: 100, costSilver: 90, action: "evt_hol_slt_partner" },
          { title: "【婉謝鹽利明哲保身】深知官鹽牽涉派系甚深，守本分遠離漩渦", meta: "100% 免費 · 清譽 +3、定力 +3、計謀 +1", prob: 100, action: "evt_hol_slt_decline" }
        ]
      },
      {
        id: "evt_hol_academy_endow", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 1 && (hasHome || state.resources.silver >= 140),
        title: "義學書院募捐 · 寒門舉子求學",
        cg: CG_BANNERS.academy_courtyard,
        desc: `${pref.name}城東一座專收亂世寒門孤兒的義學因經費斷絕瀕臨停辦，老先生手捧勸捐簿登門求助，盼${state.clanName}能伸援手延續一城文脈。`,
        choices: [
          { title: "【慨捐 85 兩重振義學書院】獨力補足筆墨炭火與先生束脩", meta: "耗銀 85 · 100% 聲望 +4、清譽 +4、政績 +3，並結識敬佩你的清流名士（好感 +4）", prob: 100, costSilver: 85, action: "evt_hol_acd_fund" },
          { title: "【親赴義學義務登壇授課】不費銀錢，親身講授經史策論育人", meta: `勝算 ${witProb}% · 免費 · 成功文才 +3、聲望 +4、清譽 +4、心情 +4；力拙仍得文才 +1`, prob: witProb, action: "evt_hol_acd_teach" },
          { title: "【量力贈送舊藏書卷數冊】婉言財力有限，僅捐書冊聊表心意", meta: "100% 免費 · 零銀耗 · 文才 +1、定力 +5", prob: 100, action: "evt_hol_acd_pass" }
        ]
      },
      {
        id: "evt_hol_bridge_project", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 1 && (hasHome || hasAsset),
        title: "郡城修橋補路 · 士紳分攤義捐",
        cg: CG_BANNERS.mansion,
        desc: `連年兵馬往來震裂了${pref.name}官道上的青石長橋，商隊車馬通行維艱。郡守召集境內各家士紳商議集資重修，並許諾領銜捐資者可立功德碑永傳後世。`,
        choices: [
          { title: "【領銜捐銀 95 兩立碑修橋】以世家名義獨挑大樑重修長橋惠民", meta: "耗銀 95 · 100% 聲望 +4、清譽 +4、政績 +4、幸運 +2", prob: 100, costSilver: 95, action: "evt_hol_brg_lead" },
          { title: "【主張建商橋設茶棚收輕稅】以商養橋兼收過往商隊茶水紅利", meta: `勝算 ${comProb}% · 免費 · 成功入銀 +135、商才 +2、聲望 +3（清譽 -3）；招怨聲望 -3`, prob: comProb, action: "evt_hol_brg_toll" },
          { title: "【遣僕隨眾出力低調襄助】不出風頭亦不落人後，平穩盡一份鄉誼", meta: "100% 免費 · 聲望 +3、清譽 +5", prob: 100, action: "evt_hol_brg_modest" }
        ]
      },
      {
        id: "evt_hol_famous_physician", category: "hol", tone: "blessing",
        reqCond: () => hasHome && socialTier >= 1,
        title: "杏林國手駐足 · 贈方調理闔府",
        cg: CG_BANNERS.chamber,
        desc: `一位名動江南的杏林國手雲遊行醫路經${pref.name}，聞聽${state.clanName}亂世興家、濟世守禮之名，特登門拜訪願免費替府中把脈贈方！`,
        choices: [
          { title: "【請國手替闔府施針固本】全面調理家主氣血與府中有孕胎象", meta: "100% 免費 · 健康全滿、傷病歸零、壽元 +2 年、心情 +4，府中全體胎象升滿至 100", prob: 100, action: "evt_hol_phy_tonic" },
          { title: "【拜領名醫秘製丸藥入庫】收下稀世傷藥與安胎秘方留待不時之需", meta: "100% 免費 · 獲「九花玉露丸」×2、「紫蘇安胎飲」×1、聲望 +3", prob: 100, action: "evt_hol_phy_elixir" },
          { title: "【留客煮茶虛心請益醫道】與名醫對談本草養生結下深厚交情", meta: "100% 免費 · 文才 +2、計謀 +2、健康 +4，並結識一位名醫／道士（好感 +4）", prob: 100, action: "evt_hol_phy_teach" }
        ]
      },
      {
        id: "evt_hol_silk_tribute", category: "hol", tone: "blessing",
        reqCond: () => state.shops.length >= 1 && socialTier >= 1,
        title: "江南貢緞欽選 · 家族商號揚名京師",
        cg: CG_BANNERS.court,
        desc: `朝廷內務府派員南下採辦${curSeason}祭貢緞，無意間相中了${state.clanName}商路承辦的雲錦貢品，誇讚其織工細密華貴，當場下旨欽選入宮並允你自擇賞格！`,
        choices: [
          { title: "【實收皇商採辦重金貨款】趁皇商招牌熱銷四方大賺一筆現銀", meta: "100% 免費 · 銀兩 +185、商才 +3、聲望 +3", prob: 100, action: "evt_hol_slk_profit" },
          { title: "【謙辭重利懇求御賜金匾】將此功化作皇商金字招牌與朝堂實權", meta: "100% 免費 · 聲望 +4、政績 +4、清譽 +4、權勢 +4", prob: 100, action: "evt_hol_slk_honor" },
          { title: "【邀鄰郡友族聯名承辦貢單】有福同享廣結九州門閥世交情誼", meta: "100% 免費 · 銀兩 +110、聲望 +4、藝才 +2、友族關係 +4", prob: 100, action: "evt_hol_slk_ally" }
        ]
      },
      {
        id: "evt_hol_silk_fire", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1,
        title: "坊市夜火 · 商鋪貨棧險遭祝融",
        cg: CG_BANNERS.war,
        desc: `三更風燥，${pref.name}西市忽然火光沖天！鄰巷油坊失火迅速蔓延，火舌已逼近${state.clanName}商號囤積錦緞茶貨的後院貨棧！`,
        choices: [
          { title: "【親率夥計護院撲火搶救】頂著熱浪拆屋建防火巷力保貨棧與鄰鋪", meta: `勝算 ${combatProb}% · 免費 · 成功獲鄰鋪酬謝 +85 兩、聲望 +4、武藝 +2、清譽 +4；失敗損貨 -95 兩、健康 -4`, prob: combatProb, action: "evt_hol_fir_fight" },
          { title: "【急雇水龍會重金撲救】立刻掏銀 75 兩請全城民間水會馳援", meta: "耗銀 75 · 100% 貨棧安然無恙 · 聲望 +3、商才 +2", prob: 100, costSilver: 75, action: "evt_hol_fir_insure" },
          { title: "【棄貨保人急撤夥計】寧可折損部分貨物亦絕不令族人夥計犯險", meta: "100% 免費 · 無人員傷亡 · 定力 +3，然折損貨銀 -85 兩", prob: 100, action: "evt_hol_fir_save" }
        ]
      },
      {
        id: "evt_hol_border_levy", category: "hol", tone: "crisis",
        reqCond: () => clanRank >= 2 || state.farms.length >= 1 || state.shops.length >= 1,
        title: "邊關急徵軍馬糧餉 · 藩鎮攤派重稅",
        cg: CG_BANNERS.court,
        desc: `北邊戰事吃緊，駐地藩鎮幕府突然貼出軍令，按門第向境內所有富戶世家緊急攤派軍馬銀兩，限三日內繳齊，違者以抗命論處！`,
        choices: [
          { title: "【攜歷年納稅冊據理折衝】親赴軍府陳情求免重複苛派", meta: `勝算 ${lawProb}% · 免費 · 成功免稅反獲聲望 +4、政績 +4、計謀 +3、清譽 +4；失敗強徵 -100 兩`, prob: lawProb, action: "evt_hol_lvy_negotiate" },
          { title: "【慨納 95 兩軍馬銀示忠】爽快繳足攤派銀兩換取藩鎮軍功嘉勉", meta: "耗銀 95 · 100% 平安無事 · 軍功 +4、聲望 +3、忌憚 -3", prob: 100, costSilver: 95, action: "evt_hol_lvy_pay" },
          { title: "【撥出 18 擔存糧折抵銀稅】以實物軍糧代銀免傷現銀周轉", meta: "需糧草≥18 · 100% 零銀耗 · 軍功 +4、聲望 +3（扣糧 18 擔）", prob: 100, action: "evt_hol_lvy_troops" }
        ]
      },
      {
        id: "evt_hol_poison_tea", category: "hol", tone: "crisis",
        reqCond: () => socialTier >= 2 || effOff >= 2,
        title: "宴席暗毒 · 政敵收買廚役下藥",
        cg: CG_BANNERS.corrupt_banquet,
        desc: `一場名門夜宴正酣，你端起新沏的碧螺春時忽嗅到一縷極淡的苦杏仁異味——竟有嫉恨${state.clanName}崛起的敵對豪門暗中買通外廚欲在茶中下慢性毒藥！`,
        choices: [
          { title: "【銀針驗毒當場揪出主使】不動聲色反鎖宴廳當眾揭破陰謀", meta: `勝算 ${witProb}% · 免費 · 成功獲賠銀 +100、聲望 +4、計謀 +3、權勢 +4；失手誤沾餘毒健康 -4、聲望 -3`, prob: witProb, action: "evt_hol_poi_expose" },
          { title: "【密請名醫清毒肅清灶房】撥銀 70 兩暗中換茶解毒不驚動賓客", meta: "耗銀 70 · 100% 平安化解危機 · 聲望 +3、定力 +4", prob: 100, costSilver: 70, action: "evt_hol_poi_antidote" },
          { title: "【佯作微恙退席暗記敵蹤】先保大局退回暖閣調養並記下嫌疑人", meta: "100% 免費 · 計謀 +2、定力 +3，然微損氣血健康 -4", prob: 100, action: "evt_hol_poi_endure" }
        ]
      },
      {
        id: "evt_hol_maritime_ship", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 || (state.shops.length >= 1 && state.resources.silver >= 220),
        title: "南海海舶招股 · 遠洋香料瓷器航線",
        cg: CG_BANNERS.mansion,
        desc: `一艘巨型南海福船即將滿載江南青瓷啟航番邦換取龍腦香料與珍珠，海商大東家聽聞${state.clanName}信譽卓著，特邀你入股合營或派護院隨船押貨。`,
        choices: [
          { title: "【出資 100 兩入股遠洋海舶】高風險博取番邦香料暴利分紅", meta: `耗銀 100 · 勝算 ${comProb}% · 成功實收 +210 兩（淨賺 +110）、商才 +3、聲望 +3；遇風僅回殘銀 35 兩`, prob: comProb, costSilver: 100, action: "evt_hol_shp_invest" },
          { title: "【遣護院隨船押貨賺鏢金】不投本金，憑武勇替海商護航退海盜", meta: `勝算 ${combatProb}% · 免費 · 成功得酬銀 +135、軍功 +4、武藝 +2；受阻健康 -4、聲望 -3`, prob: combatProb, action: "evt_hol_shp_escort" },
          { title: "【婉謝入股靜察海市行情】先記下番貨市價脈動以待日後良機", meta: "100% 免費 · 商才 +2、定力 +5", prob: 100, action: "evt_hol_shp_watch" }
        ]
      },
      {
        id: "evt_hol_imperial_tutor", category: "hol", tone: "tradeoff",
        reqCond: () => (!!aliveKid && socialTier >= 2) || effOff >= 4,
        title: "前朝太傅歸隱 · 擇門收徒授帝王學",
        cg: CG_BANNERS.court,
        desc: `曾執掌經筵的前朝名儒太傅避亂歸隱於${pref.name}深山草廬，傳聞他願擇一家家風清正的望族講授經世治國之學，各郡世家皆爭相登門求見。`,
        choices: [
          { title: "【親赴草廬對答經史策論】憑真才實學打動太傅傾囊授學", meta: `勝算 ${witProb}% · 免費 · 成功文才 +3、計謀 +2、聲望 +4（全體在世子嗣文才 +3、計謀 +3）；未果仍得文才 +1`, prob: witProb, action: "evt_hol_tut_test" },
          { title: "【奉銀 90 兩重修草廬備束脩】以誠意重禮敦請太傅按月過府講學", meta: "耗銀 90 · 100% 聲望 +4、文才 +2、清譽 +4，全體在世子嗣文才 +3", prob: 100, costSilver: 90, action: "evt_hol_tut_gift" },
          { title: "【僅奉清茶請益不強求拜師】淡泊致敬大儒求贈一幅家訓墨寶", meta: "100% 免費 · 文才 +2、清譽 +3", prob: 100, action: "evt_hol_tut_humble" }
        ]
      },
      {
        id: "evt_hol_clan_graveyard", category: "hol", tone: "tradeoff",
        reqCond: () => hasHall && socialTier >= 2,
        title: "風水寶地之爭 · 鄰族爭搶龍脈山坡",
        cg: CG_BANNERS.mansion,
        desc: `祖墳毗鄰的一處背山面水佳穴近日被堪輿師讚為「玉帶環腰」旺族寶地，鄰郡豪族竟率先立碑圈地，與${state.clanName}舊契界線產生爭議！`,
        choices: [
          { title: "【呈出舊契公堂據理力爭】訴諸官府丈量山界奪回龍脈寶地", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +4、政績 +3、風水氣運免費 +1；敗訴耗費 -70 兩、聲望 -3`, prob: lawProb, action: "evt_hol_grv_law" },
          { title: "【出銀 100 兩和平買斷地契】花錢消爭既得龍脈又不傷兩族和氣", meta: "耗銀 100 · 100% 聲望 +3、風水氣運 +1、友族關係 +4", prob: 100, costSilver: 100, action: "evt_hol_grv_buy" },
          { title: "【謙讓山坡化解世家干戈】主動禮讓鄰族贏取士林清譽口碑", meta: "100% 免費 · 清譽 +4、定力 +3、友族關係 +4", prob: 100, action: "evt_hol_grv_yield" }
        ]
      },
      {
        id: "evt_hol_tea_harvest", category: "hol", tone: "blessing",
        reqCond: () => state.farms.length >= 1 && (state.date.season === "春" || state.date.month === 3 || state.date.month === 4),
        title: "明前雨露茶王 · 貢茶頭採名動江南",
        cg: CG_BANNERS.mansion,
        desc: `清明將至，${state.clanName}茶山嶺上百年古茶樹今春霧氣氤氳，竟然長出一批色澤翠玉、清香繞樑三日的極品頭採明前茶王！`,
        choices: [
          { title: "【高價售予京師名門豪商】趁頭採奇貨可居換取豐厚現銀", meta: "100% 免費 · 銀兩 +170、商才 +3、聲望 +3", prob: 100, action: "evt_hol_tea_sell" },
          { title: "【精美裝罐分贈知己與名流】以極品新茶潤澤人脈與親近情誼", meta: "100% 免費 · 聲望 +4、情意 +4、藝才 +2，最多 5 位正側室及關注人物好感 +4", prob: 100, action: "evt_hol_tea_gift" },
          { title: "【留藏祖宅供闔府品茗養神】與親近之人對坐烹茶論詩度春光", meta: "100% 免費 · 健康 +4、心情 +4、後宅和睦 +4、文才 +2", prob: 100, action: "evt_hol_tea_store" }
        ]
      },
      {
        id: "evt_hol_royal_banquet", category: "hol", tone: "blessing",
        reqCond: () => (state.date.season === "秋" || state.date.month === 8) && (effOff >= 4 || (p.nobilityRank || 0) >= 1 || clanRank >= 5 || !!state.isRoyalKin),
        title: "中秋宮廷夜宴 · 天子賜座問家風",
        cg: CG_BANNERS.official_chancellor,
        desc: `中秋佳節，天子於紫宸殿大宴九州望族名臣，特點名賜${state.clanName}家主上座，溫顏垂詢亂世興家之道與治家家風！`,
        choices: [
          { title: "【即席賦詩頌太平驚艷滿殿】展露世家絕頂文采與風雅氣度", meta: "100% 免費 · 文才 +3、藝才 +3、聲望 +4、清譽 +4", prob: 100, action: "evt_hol_ryb_poem" },
          { title: "【條陳安民興農良策表丹心】趁御前奏對爭取朝堂政績與權勢", meta: "100% 免費 · 政績 +4、軍功 +4、聲望 +4、權勢 +4", prob: 100, action: "evt_hol_ryb_merit" },
          { title: "【謙奏先祖遺訓與闔府和睦】不卑不亢贏得帝王信重並消解猜忌", meta: "100% 免費 · 銀兩 +160、後宅和睦 +4、朝廷忌憚 -4、聲望 +4", prob: 100, action: "evt_hol_ryb_blessing" }
        ]
      },
      // 10 Balanced Chaotic-Era Inter-Clan Diplomacy & Court Officialdom Events (4 crisis + 3 tradeoff + 3 blessing)
      {
        id: "evt_dip_border_clash", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && socialTier >= 1,
        targetClanId: rivalClan ? rivalClan.id : null,
        title: "亂世塢堡界碑衝突 · 鄰族私兵搶佔莊田水源",
        cg: CG_BANNERS.clan_summit,
        desc: `五季法度鬆弛，鄰郡豪門「${rivalClan ? rivalClan.name : "強族"}」趁秋旱之際竟私遣部曲推倒界碑、強掘水渠截走${state.clanName}莊田上游活水，田間莊頭與兩家護院已拔刀對峙！`,
        choices: [
          { title: "【親率私兵護院奪回水閘】亂世弱肉強食，亮劍捍衛宗族水源與地界", meta: `勝算 ${combatProb}% · 免費 · 成功聲望 +4、軍功 +4、武藝 +2、削敵威勢；失利負傷健康 -4、折糧 -15`, prob: combatProb, action: "evt_dip_brd_fight" },
          { title: "【攜舊契赴衙署邀兩族勘界】以法度與官脈壓陣，促成書面分水盟約", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +3、政績 +3、文才 +2、鄰族關係 +4；遭拖延聲望 -3`, prob: lawProb, action: "evt_dip_brd_talk" },
          { title: "【仿古六尺巷主動退讓三丈】不與鄰族流血火併，換取亂世和平與士林讚譽", meta: "100% 免費 · 清譽 +4、定力 +3、鄰族關係 +4（略損秋糧 -12 擔）", prob: 100, action: "evt_dip_brd_yield" }
        ]
      },
      {
        id: "evt_dip_ally_betrayal", category: "hol", tone: "crisis",
        reqCond: () => hasAlliedClan && socialTier >= 2,
        targetClanId: alliedClan ? alliedClan.id : null,
        title: "世交盟友臨陣反水 · 密結敵藩截斷漕運",
        cg: CG_BANNERS.corrupt_banquet,
        desc: `暗探星夜回報：素與我族往來密切的「${alliedClan ? alliedClan.name : "盟族"}」見鄰鎮強藩許以鹽引重利，竟於權臣酒席上暗通款曲，打算三日後趁夜聯手截扣${state.clanName}運往江南的整批商貨！`,
        choices: [
          { title: "【將計就計改走暗渠反抄其貨】不動聲色換掉船貨並倒打一耙令其自食惡果", meta: `勝算 ${witProb}% · 免費 · 成功反賺 +155 兩、計謀 +3、聲望 +4、大削對方威勢；敗露折銀 -85、聲望 -3`, prob: witProb, action: "evt_dip_bet_counter" },
          { title: "【連夜備銀 95 兩重訂分潤穩住舊盟】以更高商利拉回搖擺盟族避免火併", meta: "耗銀 95 · 100% 保全商路 · 商才 +2、聲望 +3、對方關係 +4", prob: 100, costSilver: 95, action: "evt_dip_bet_bribe" },
          { title: "【當眾焚盟割席宣布絕交】寧折些許貨銀也絕不與反覆小人為伍", meta: "100% 免費 · 清譽 +4、定力 +3（解除盟約並折損貨銀 -55）", prob: 100, action: "evt_dip_bet_sever" }
        ]
      },
      {
        id: "evt_dip_censor_impeach", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 2 || socialTier >= 3,
        title: "朝堂清流聯名彈劾 · 敵族御史藉舊案發難",
        cg: CG_BANNERS.other_official,
        desc: `幾名與敵對望族姻親連枝的御史台官員深夜密聚私邸，連夜草就一份措辭凌厲的聯名彈章，藉口「結黨營私、蓄養私兵」在早朝發難，欲一舉將${state.clanName}逐出仕途！`,
        choices: [
          { title: "【紫宸殿前引律舌戰群儒】直面御史台逐條痛駁構陷，反揭其門戶私見", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、清譽 +4、忌憚 -4；受挫聲望 -4、忌憚 +4`, prob: lawProb, action: "evt_dip_imp_debate" },
          { title: "【夜備茶禮 90 兩奔走同僚說項】暗訪朝中中立派大老出面轉圜壓下彈章", meta: "耗銀 90 · 100% 平安化險 · 政績 +4、忌憚 -3、聲望 +3", prob: 100, costSilver: 90, action: "evt_dip_imp_lobby" },
          { title: "【主動呈疏自陳微疵以退為進】不與清流硬槓，自降鋒芒換取帝王安心", meta: "100% 免費 · 朝廷忌憚 -4、定力 +4（聲望微降 -6）", prob: 100, action: "evt_dip_imp_bow" }
        ]
      },
      {
        id: "evt_dip_hostage_demand", category: "hol", tone: "crisis",
        reqCond: () => !!aliveKid && socialTier >= 2 && clanRank >= 3,
        targetClanId: rivalClan ? rivalClan.id : null,
        title: "諸侯會盟逼質 · 強族以保境為名索要族嗣為質",
        cg: CG_BANNERS.official_prefect,
        desc: `北疆烽火逼近，手握重兵的強藩望族「${rivalClan ? rivalClan.name : "強族"}」召集鄰近世家登台會盟，名為「共保州郡」，實則倨傲索要各家遣派一名嫡親族人赴其府中為質，以示效忠！`,
        choices: [
          { title: "【按劍拍案斷然拒質】寧率塢堡死戰也不交親族作魚肉，震懾會盟諸家", meta: `勝算 ${combatProb}% · 免費 · 成功聲望 +4、軍功 +4、和睦 +4；衝突耗銀 -75、健康 -4`, prob: combatProb, action: "evt_dip_hst_refuse" },
          { title: "【巧辭改議「互派學子遊學」】以世家禮數將屈辱逼質轉化為平等文教往來", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +3、聲望 +4、權勢 +4、關係 +4；僵持耗體力 -5、心情 -4`, prob: witProb, action: "evt_dip_hst_envoy" },
          { title: "【慨捐軍需糧銀 100 兩折抵質子】以實惠軍費保住全族骨肉完聚不受掣肘", meta: "耗銀 100 · 100% 保全親族 · 聲望 +3、和睦 +4、關係 +4", prob: 100, costSilver: 100, action: "evt_dip_hst_pay" }
        ]
      },
      {
        id: "evt_dip_salt_cartel", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 && (state.shops.length >= 1 || (state.clanMines || []).length >= 1 || effOff >= 3),
        targetClanId: rivalClan ? rivalClan.id : null,
        title: "豪門鹽鐵私宴 · 三大望族密邀瓜分淮南鹽路",
        cg: CG_BANNERS.corrupt_banquet,
        desc: `京中一名實權高官於湖心畫舫設下隱秘夜宴，邀集「${rivalClan ? rivalClan.name : "鹽閥望族"}」等三家豪門密議聯手囤積官鹽、抬高市價，並向${state.clanName}拋出橄欖枝邀你入局分一杯羹。`,
        choices: [
          { title: "【入席擊掌共分淮鹽暴利】亂世財雄勢大為先，趁機攫取巨額鹽利並結豪門", meta: `勝算 ${comProb}% · 免費 · 成功大賺 +185 兩、商才 +3、望族關係 +4（清譽 -5）；走漏忌憚 +4、清譽 -4`, prob: comProb, action: "evt_dip_slt_join" },
          { title: "【婉言力主平價聯營兩全】勸服眾家按官定平價聯運，既保商誼亦不傷民心", meta: "100% 免費 · 商才 +2、聲望 +3、清譽 +3、望族關係 +4", prob: 100, action: "evt_dip_slt_mediate" },
          { title: "【離席後密摺參奏奸商囤鹽】借此機會表忠天子、大賺政績與清流聲望", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、清譽 +4、聲望 +4、忌憚 -4（豪門交惡 -18）；外洩聲望 -3`, prob: lawProb, action: "evt_dip_slt_report" }
        ]
      },
      {
        id: "evt_dip_marriage_pact", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 && clanRank >= 3,
        title: "兩大望族聯姻請帖 · 亂世站隊左右為難",
        cg: CG_BANNERS.clan_summit,
        desc: `巧合的是，互為朝堂死對頭的兩家九州名門竟選在同一吉日舉辦世子大婚，且同時向${state.clanName}遞來燙金喜帖！滿朝文武都在盯著你究竟會親自登哪一家的門檻。`,
        choices: [
          { title: "【備 80 兩厚禮親赴強勢望族道賀】明確擇木而棲，趁喜宴直結世家商盟", meta: "耗銀 80 · 100% 該族關係 +4 並結商盟、聲望 +3、商才 +2（另一族微慍 -7）", prob: 100, costSilver: 80, action: "evt_dip_mrg_rich" },
          { title: "【親題雙詩分遣心腹同時赴宴】長袖善舞展現世家手腕，令兩家皆覺備受尊崇", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、計謀 +2、魅力 +2、雙族關係 +4；疏漏聲望 -3`, prob: witProb, action: "evt_dip_mrg_balance" },
          { title: "【託病閉門兩邊皆送清雅薄禮】遠離朝堂門閥紛爭，守正自重不站隊", meta: "100% 免費 · 清譽 +4、定力 +3", prob: 100, action: "evt_dip_mrg_skip" }
        ]
      },
      {
        id: "evt_dip_grain_rescue", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2 && (state.farms.length >= 1 || state.resources.grain >= 45),
        targetClanId: rivalClan ? rivalClan.id : null,
        title: "世交鄰族斷糧求援 · 連夜叩堡借糧度荒",
        cg: CG_BANNERS.official_county,
        desc: `鄰郡戰火焚毀了「${rivalClan ? rivalClan.name : "世交名門"}」三座莊園，該族族長竟親自冒夜雨駕馬車叩響${state.clanName}府門，神色焦灼地懇請借糧二十五擔以救族中老小性命！`,
        choices: [
          { title: "【慨然開倉無息出借救命糧】亂世雪中送炭勝過錦上添花，締結生死之交", meta: "需存糧≥15（扣存糧至多 25 擔）· 100% 該族關係 +4 並結商盟、聲望 +4、清譽 +4", prob: 100, action: "evt_dip_grn_lend" },
          { title: "【按公道平價讓售二十擔存糧】既救急難又不致虧空自家，公私分明", meta: "需存糧≥10（扣存糧至多 20 擔）· 100% 收銀 +115～155 兩、商才 +2、該族關係 +4", prob: 100, action: "evt_dip_grn_sell" },
          { title: "【婉言自家亦須備戰留糧自保】亂世難測，優先顧全本族口糧安危", meta: "100% 免費無損 · 定力 +3（該族略顯失落關係 -4）", prob: 100, action: "evt_dip_grn_decline" }
        ]
      },
      {
        id: "evt_dip_joint_escort", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 2 && (hasAlliedClan || state.shops.length >= 1),
        targetClanId: alliedClan ? alliedClan.id : null,
        title: "三族聯鑣護商大捷 · 亂世商道共分紅利",
        cg: CG_BANNERS.clan_summit,
        desc: `我族與「${alliedClan ? alliedClan.name : "友族"}」等三家世家合組的武裝商隊成功殺穿流寇盤踞的峽谷官道，滿載絲茶明玉平安抵埠！諸家東家齊聚會盟高台設宴慶功，笑邀你率先挑走頭一份賞格！`,
        choices: [
          { title: "【實收頭份商路巨額紅利】將聯運首功化為真金白銀充實族庫", meta: "100% 免費 · 銀兩 +180、商才 +2、聲望 +3、盟族關係 +4", prob: 100, action: "evt_dip_esc_silver" },
          { title: "【讓利同袍廣結各家俊彥】把現銀分與各族護商子弟，收買滿堂人心", meta: "100% 免費 · 結識名士（好感 +4）、聲望 +4、和睦 +4、盟族關係 +4", prob: 100, action: "evt_dip_esc_bond" },
          { title: "【將斬匪首功上報軍府請賞】與友族共享剿匪軍威，大振私兵士氣", meta: "100% 免費 · 軍功 +4、私兵士氣 +4、聲望 +4、武藝 +2", prob: 100, action: "evt_dip_esc_fame" }
        ]
      },
      {
        id: "evt_dip_censor_patron", category: "hol", tone: "blessing",
        reqCond: () => curSeason === "冬" && (effOff >= 2 || p.examRank >= 2 || socialTier >= 3),
        title: "清流重臣雪夜過訪 · 朝堂大老親自舉薦提攜",
        cg: CG_BANNERS.other_official,
        desc: `大雪封門之夜，一位在朝中德高望重、素以剛正不阿著稱的清流重臣竟輕車簡從微服造訪！對方屏退左右，在燭光下對${state.clanName}亂世守禮、賑鄉護民之舉讚不絕口，願在朝堂親手提攜！`,
        choices: [
          { title: "【謝領大老親筆保薦奏摺】借清流重臣一言九鼎之力直上青雲", meta: "100% 免費 · 政績 +4、權勢 +4、聲望 +4、清譽 +4", prob: 100, action: "evt_dip_pat_merit" },
          { title: "【雪夜煮茶論政結忘年深交】不急求官祿，與清流大老暢論治世良策", meta: "100% 免費 · 結識朝臣（好感 +4）、文才 +2、計謀 +2、聲望 +3", prob: 100, action: "evt_dip_pat_ally" },
          { title: state.revenge?.resolved ? "【懇請移交朝堂秘檔穩固中樞】借御史台舊卷洞悉朝局風向" : "【懇請移交舊案密卷追查真兇】借御史台秘檔直擊黑風寨幕後靠山", meta: state.revenge?.resolved ? "100% 免費 · 政績 +4、計謀 +3、忌憚 -4、聲望 +3" : "100% 免費 · 計謀 +3、忌憚 -4、聲望 +3，血仇線索 +1（已雪恨改獲政績 +4）", prob: 100, action: "evt_dip_pat_clue" }
        ]
      },
      {
        id: "evt_dip_imperial_banquet", category: "hol", tone: "blessing",
        reqCond: () => (state.date.month === 1 || state.date.month === 12) && (effOff >= 4 || (p.nobilityRank || 0) >= 1 || clanRank >= 5 || !!state.isRoyalKin),
        title: "紫宸殿元日大朝會 · 九州世家公推領銜賀表",
        cg: CG_BANNERS.official_chancellor,
        desc: `歲首元日，九州名門與各地刺史節度使雲集紫宸殿朝賀！因${state.clanName}亂世興家、文武兼修且與諸族素有信義，滿殿世家竟公推你代天下衣冠領銜呈上元日賀表！`,
        choices: [
          { title: "【金殿朗聲領銜呈表】氣吞山河誦讀賀表，盡顯當世第一名門氣派", meta: "100% 免費 · 聲望 +4、政績 +4、權勢 +4、心情 +4", prob: 100, action: "evt_dip_ban_lead" },
          { title: "【趁朝會空隙串聯三族簽商約】以朝堂盛名順勢簽訂開春跨郡貨殖大單", meta: "100% 免費 · 銀兩 +170、聲望 +4、三家九州望族關係 +4", prob: 100, action: "evt_dip_ban_trade" },
          { title: "【謙辭獨功盛讚同僚諸族】滴水不漏贏盡帝王信重與清流美名", meta: "100% 免費 · 清譽 +4、忌憚 -4、後宅和睦 +4、聲望 +4", prob: 100, action: "evt_dip_ban_grace" }
        ]
      },
      {
        id: "evt_hol_heir_dispute", category: "hol", tone: "tradeoff",
        reqCond: () => {
          const aliveKids = state.children.filter(isHomeKid);
          const hasNonLegit = aliveKids.some(c => c.birthStatus && c.birthStatus !== "嫡子");
          const heirObj = aliveKids.find(c => c.id === state.heirId);
          const heirUnsettled = !heirObj || (heirObj.birthStatus && heirObj.birthStatus !== "嫡子" && aliveKids.some(c => !c.birthStatus || c.birthStatus === "嫡子"));
          return hasHall && aliveKids.length >= 2 && hasNonLegit && (curHarmony < 72 || heirUnsettled);
        },
        title: "嫡庶立嗣 · 宗祠長老議儲風波",
        cg: CG_BANNERS.ancestral,
        desc: `${curSeason}祭畢後，幾名講究古禮的旁支族老在宗祠偏廳低聲議論起${state.clanName}下一代世子人選——有人力主恪守「立嫡以長」古法，亦有人讚許府中庶出／外室俊彥才略出眾，內宅與宗族一時眾說紛紜！`,
        choices: [
          { title: "【明言「立賢不立嫡」 · 擇才德最盛者承祧】力排古板陳見，召全族公考文武才略以服眾", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、世子全才 +2、權勢 +4；族老不服和睦 -4`, prob: witProb, action: "evt_hol_hd_virtue" },
          { title: "【恪守宗法立嫡古禮 · 同時厚賞諸子安撫人心】耗銀 80 兩分賜各房珍玩書畫，立序而不偏心", meta: "耗銀 80 · 100% 息爭安宅 · 清譽 +4、後宅和睦 +4、聲望 +3", prob: 100, costSilver: 80, action: "evt_hol_hd_ritual" },
          { title: "【召諸子於先祖牌位前結契共誓兄友弟恭】命兄弟同心分掌文武商政，不許門內傾軋", meta: "100% 免費 · 全體在世子嗣文才 +2、計謀 +1，後宅和睦 +4、定力 +3", prob: 100, action: "evt_hol_hd_brother" }
        ]
      },
      {
        id: "evt_hol_steward_audit", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && (state.farms.length + state.shops.length) >= 2 && (curHarmony < 72 || (p.stats.com || 0) < 62 || curComposure < 62),
        title: `莊頭帳目詭異 · 疑似私藏${curSeason === "秋" ? "秋收官租" : "季末田租"}`,
        cg: CG_BANNERS.mansion_courtyard,
        desc: `季末對帳時，你翻出郊外莊頭與鋪面管事呈上的紅藍帳冊，赫然發現田租收成與商號進銷竟對不上三成零頭！管事眼神閃躲、支吾推託年景欠收，顯有趁亂私吞家族公產之嫌！`,
        choices: [
          { title: "【親自帶護院突襲查倉核帳 · 嚴辦貪墨】當場封存糧倉銀櫃清點實數，殺雞儆猴整頓家風", meta: `勝算 ${witProb}% · 免費 · 成功追回贓銀 +150、粗糧 +18、商才 +2、聲望 +3；遭老奴轉移僅損和睦 -3`, prob: witProb, action: "evt_hol_sa_audit" },
          { title: "【密室敲打令其三日內補繳虧空銀】不事張揚免丟名門顏面，逼貪吏悄悄吐出家財", meta: "100% 免費 · 穩追回銀 +105、清譽 +3、計謀 +2", prob: 100, action: "evt_hol_sa_settle" },
          { title: "【念其亂世跟隨多年 · 斥責罰俸留用觀後效】寬仁示恩收買人心，改由親信門客複核月帳", meta: "100% 免費 · 後宅和睦 +4、定力 +3，然略損公銀 -40", prob: 100, action: "evt_hol_sa_forgive" }
        ]
      },
      {
        id: "evt_hol_mine_vein", category: "hol", tone: "blessing",
        reqCond: () => (state.clanMines || []).length >= 1 || state.farms.length >= 1,
        title: "山場富礦新脈 · 礦工鑿石驚現佳料",
        cg: CG_BANNERS.mansion_fortress,
        desc: `好消息快馬傳回府中！你名下山場礦井與邊坡近日鑿開一道極為肥沃的新礦脈，不僅鹽鐵銅玉成色上佳、遠勝往年，連帶周邊商幫也聞風攜定金前來求購！`,
        choices: [
          { title: "【加派匠人趁勢開採出貨 · 搶佔亂世高價】將首批上等礦料直運各郡換取真金白銀", meta: "100% 免費 · 淨賺白銀 +185 兩、商才 +2、聲望 +3", prob: 100, action: "evt_hol_mv_extract" },
          { title: "【挑選頭等珍礦進呈朝廷軍器監與內府】借獻礦表忠換取天子嘉獎與官場青眼", meta: "100% 免費 · 政績 +4、軍功 +4、聲望 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_mv_tribute" },
          { title: "【厚賞礦工酒肉並加固坑道安全】以仁厚名聲聚攏一流巧匠長駐山場", meta: "100% 免費 · 銀兩 +85、粗糧 +16、清譽 +4、私兵士氣 +4、聲望 +3", prob: 100, action: "evt_hol_mv_reward" }
        ]
      },
      {
        id: "evt_hol_brother_unity", category: "hol", tone: "blessing",
        reqCond: () => state.children.filter(isHomeKid).length >= 2 && curHarmony >= 55,
        title: "兄友弟恭 · 諸子燈下共議興家策",
        cg: CG_BANNERS.study,
        desc: `${curSeason}夜微雨，你經過書齋軒窗時無意聽見府中數名異瞳子弟竟未睡去，正圍坐燭下攤開九州輿圖與家學卷宗，你一言我一語地替${state.clanName}商議${hasCommerce ? "來季商路與科舉切磋" : "科舉經史與興家方略"}，兄弟和睦友愛令你心頭一暖！`,
        choices: [
          { title: "【推門入座親自點評策論 · 鼓勵同窗共勉】傳授家主歷年治家心得，激勵諸子齊頭並進", meta: "100% 免費 · 全體在世子嗣文才 +3、計謀 +2，聲望 +3、後宅和睦 +4", prob: 100, action: "evt_hol_bu_study" },
          { title: hasCommerce ? "【命諸子試理一筆小額商單 · 學以致用】放手讓後輩協理商隊帳目歷練實務" : "【命諸子赴坊市試作小本貨殖 · 學以致用】放手讓後輩實戰操練理財營生", meta: "100% 免費 · 全體在世子嗣商才 +3、銀兩 +125、後宅和睦 +4", prob: 100, action: "evt_hol_bu_trade" },
          { title: "【遣廚下送上熱羹點心 · 闔家笑語至夜深】珍惜亂世天倫之樂，犒賞辛勤上進的孩兒", meta: "100% 免費 · 全體在世子嗣魅力 +2、藝才 +2，家主心情 +5、和睦 +4、體力 +5", prob: 100, action: "evt_hol_bu_feast" }
        ]
      },
      {
        id: "evt_hol_clan_solidarity", category: "hol", tone: "blessing",
        reqCond: () => hasHousehold && curHarmony >= 72 && curComposure >= 55,
        title: "家風清穆 · 闔府上下齊心興業",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `因你治家公允寬嚴並濟，${state.clanName}上下和睦融融、全無豪門內耗傾軋！今日盤點家務時，${hasServants ? "管事、僕役、門客與親族竟自發將本季節省下來的公用銀糧" : "家中親眷與同心幫手竟將本季省下的家用銀糧"}${hasCommerce ? "與商路良策" : "與興家良策"}一併呈上，郡中鄰里皆讚為五季亂世罕見的「義門清風」！`,
        choices: [
          { title: "【設闔府家宴犒賞上下 · 凝聚萬世向心力】與親族、門客及忠僕同席共慶和睦門風", meta: "100% 免費 · 聲望 +4、後宅和睦 +4、清譽 +4、心情 +4、私兵士氣 +4", prob: 100, action: "evt_hol_cs_feast" },
          { title: "【將賢行錄入宗族家訓實錄 · 傳揚九州】樹立清流典範，吸引各方賢才與聯姻世家", meta: "100% 免費 · 聲望 +4、清譽 +4、政績 +4、定力 +3", prob: 100, action: "evt_hol_cs_record" },
          { title: "【順勢采納眾人良策擴充商莊盈餘】將上下齊心轉化為真金白銀與豐收存糧", meta: "100% 免費 · 淨增白銀 +165 兩、粗糧 +22 擔、商才 +2、和睦 +4", prob: 100, action: "evt_hol_cs_expand" }
        ]
      },
      {
        id: "evt_hol_martial_arena", category: "hol", tone: "tradeoff",
        reqCond: () => !p.pregnancy && curSeason === "秋" && ((p.stats.mar || 0) >= 42 || (p.martialExamRank || 0) >= 1 || (state.mansion.martial_yard || 0) >= 1),
        title: "九州武舉演武 · 校場試箭爭鋒",
        cg: CG_BANNERS.war,
        desc: `朝廷與藩鎮為選拔亂世將才，特於${pref.name}城外大校場舉行「秋試武舉演武預賽」，百步穿楊、拉硬弓、馬戰槍棒好手雲集！主考武官見你氣宇軒昂，特遣軍校遞帖邀你登台露一手。`,
        choices: [
          { title: "【挽雕弓連發三箭奪靶心】憑精湛武藝與沉穩心志震懾滿場武生", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +3、軍功 +4、聲望 +4、私兵士氣 +4；失準微損顏面聲望 -3`, prob: combatProb, action: "evt_hol_ma_shoot" },
          { title: "【披甲下場與武生切磋兵法槍術】以武會友結交寒門猛將與武科同袍", meta: `勝算 ${duelProb}% · 免費 · 成功武藝 +2、計謀 +2、軍功 +4、結識武將名士（好感 +4）；略受擦傷健康 -4`, prob: duelProb, action: "evt_hol_ma_duel" },
          { title: "【捐銀 70 兩設演武彩頭犒賞寒門武士】以世家氣度收攬軍中人心與名望", meta: "耗銀 70 · 100% 聲望 +4、軍功 +4、清譽 +3、私兵士氣 +4", prob: 100, costSilver: 70, action: "evt_hol_ma_sponsor" }
        ]
      },
      {
        id: "evt_hol_rebel_emissary", category: "hol", tone: "tradeoff",
        reqCond: () => (effOff >= 3 || (p.nobilityRank || 0) >= 1 || (state.fief.troops || 0) >= 40) && state.prefectures.some(pr => !pr.pacified && (pr.rebelPower || 0) > 0),
        title: "叛營密使夜至 · 亂軍頭目試探招安",
        cg: CG_BANNERS.chaos,
        desc: `三更微雨，一名蒙面密使悄然自後門遞上密信——原是盤踞未平郡縣的一支亂軍二頭目因缺糧內訌，仰慕${state.clanName}威望，私下試探可否藉你居中斡旋招安，或暗通有無！`,
        choices: [
          { title: "【派辯士入營離間勸降 · 瓦解叛軍勢力】憑計謀與信義分化匪眾，大幅削弱該郡叛力", meta: `勝算 ${witProb}% · 免費 · 成功該郡叛軍勢力 -8、軍功 +4、政績 +4、計謀 +2；談崩招怨聲望 -3`, prob: witProb, action: "evt_hol_re_persuade" },
          { title: "【將計就計設伏夜襲斬首立軍功】趁密使回營之際率精兵夜襲匪營立威", meta: `勝算 ${combatProb}% · 免費 · 成功叛軍勢力 -9、軍功 +4、繳獲銀 +145 兩；中伏受創健康 -4`, prob: combatProb, action: "evt_hol_re_ambush" },
          { title: "【將密信原封密呈郡守朝廷以表孤忠】不涉亂軍私交，穩守清譽與朝廷信重", meta: "100% 免費 · 清譽 +4、政績 +4、朝廷忌憚 -4、聲望 +3", prob: 100, action: "evt_hol_re_report" }
        ]
      },
      {
        id: "evt_hol_child_campaign", category: "hol", tone: "tradeoff",
        reqCond: () => !!campaignChild,
        targetChildId: campaignChild ? campaignChild.id : null,
        title: "子弟請纓從軍 · 邊鎮捷報傳歸",
        cg: CG_BANNERS.war,
        desc: `北疆邊警傳至郡城，府中已成年之異瞳子弟「${campaignChild ? campaignChild.name : "族中俊彥"}」聽聞軍鎮招募世家義勇隨軍平叛，竟連夜擦拭佩劍跪於正堂請纓從軍歷練，欲為${state.clanName}博取軍功爵位！`,
        choices: [
          { title: "【親賜寶甲准其赴邊歷練 · 建功立業】以亂世虎子之姿赴前線助剿流寇", meta: `勝算 ${combatProb}% · 免費 · 成功該子武藝 +3、計謀 +2、軍功 +4、聲望 +4、賞銀 +125 兩；小挫微傷和睦 -4`, prob: combatProb, action: "evt_hol_cc_send" },
          { title: "【留守塢堡統領家將護鄉里】命其駐守自家莊園巡防練兵，穩紮穩打", meta: "100% 免費 · 該子武藝 +2、私兵士氣 +4、後宅和睦 +4、聲望 +3", prob: 100, action: "evt_hol_cc_guard" },
          { title: "【勸其先以文武科舉與策論奠定基業】細說亂世兵凶戰危，先修韜略再圖大業", meta: "100% 免費 · 該子文才 +3、計謀 +3、清譽 +3、定力 +3", prob: 100, action: "evt_hol_cc_study" }
        ]
      },
      {
        id: "evt_hol_inlaw_dowry", category: "hol", tone: "blessing",
        reqCond: () => state.children.some(c => isClanKid(c) && c.spouseName && !c.spouseWidowed) || spousePool.length >= 1,
        title: "姻親盛禮回門 · 親家贈產共興商道",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `吉日晴和，與${state.clanName}結為秦晉之好的姻親望族遣車隊載著滿箱蜀錦、名茶與地契回門致意！親家主事盛讚我族家風清正、待姻親厚道，願藉兩姓之誼共拓九州新商路！`,
        choices: [
          { title: "【合資開拓兩姓聯運商單 · 互利生財】順勢與親家聯手分銷貨物共享厚利", meta: "100% 免費 · 淨賺白銀 +175 兩、商才 +2、聲望 +3、親家世家關係 +4", prob: 100, action: "evt_hol_id_trade" },
          { title: "【收下奩儀回禮並奉還家藏雅玩結深交】禮尚往來鞏固百年門閥世交", meta: "100% 免費 · 實收禮銀 +115 兩、粗糧 +20 擔、清譽 +4、親家關係 +4", prob: 100, action: "evt_hol_id_gift" },
          { title: "【花廳設兩姓同慶雅席 · 闔府共樂】邀親家與正側室子嗣同席暢飲增進情誼", meta: "100% 免費 · 聲望 +4、後宅和睦 +4、心情 +4、情意 +4", prob: 100, action: "evt_hol_id_feast" }
        ]
      },
      {
        id: "evt_hol_clan_counsel", category: "hol", tone: "blessing",
        reqCond: () => hasHall && state.children.some(c => isHomeKid(c) && c.age >= 8) && curHarmony >= 55,
        title: "宗祠夜訓 · 嚴慈並濟改過自新",
        cg: CG_BANNERS.ancestral,
        desc: `夜色沉靜，宗祠香爐青煙嫋嫋。你攜族中年輕子弟於先祖牌位前圍坐長談，溫言細數昔年戰禍流離與白手興家之不易，諸子聽得雙眸發亮、神情肅然，紛紛立志戒除浮躁、潛心成才！`,
        choices: [
          { title: "【秉燭細述創業艱辛 · 啟迪文心明志】教導後輩讀書明理、以德服人", meta: "100% 免費 · 全體在世子嗣文才 +3、計謀 +2，清譽 +4、後宅和睦 +4", prob: 100, action: "evt_hol_cn_virtue" },
          { title: "【帶諸子夜巡塢堡校場 · 磨礪亂世膽略】親授守堡布防與處變不驚之道", meta: "100% 免費 · 全體在世子嗣武藝 +3、商才 +2，私兵士氣 +4、定力 +4", prob: 100, action: "evt_hol_cn_drill" },
          { title: "【分賜宗祠平安玉佩 · 勉其兄友弟恭】令諸子永記同氣連枝、絕不門內相殘", meta: "100% 免費 · 全體在世子嗣好感 +4、魅力 +2，後宅和睦 +4、心情 +4", prob: 100, action: "evt_hol_cn_reward" }
        ]
      },
      {
        id: "evt_hol_edict_opportunity", category: "hol", tone: "tradeoff",
        reqCond: () => socialTier >= 2,
        title: "天子新詔下達 · 九州門閥搶佔先機",
        cg: CG_BANNERS.edict_gate,
        desc: `驛馬飛馳入${pref.name}城門，朝廷頒布之現行天子詔書已張貼於州衙照壁！各方門閥正暗自揣摩聖意、調整產業與仕途布局，此刻搶先順勢而動，最易奪得頭籌！`,
        choices: [
          { title: "【上表附議聖詔 · 爭取朝堂清望與政績】援引經義撰疏盛讚新政，直達天聽", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、忌憚 -3；措辭平平仍得文才 +1`, prob: lawProb, action: "evt_hol_eo_petition" },
          { title: "【撥銀 80 兩搶先押注新政受惠行市】順應詔令風向低價囤貨或廣結官商", meta: "耗銀 80 · 100% 搶佔先機回籠白銀 +185 兩（淨賺 +105 兩）、商才 +2、聲望 +3", prob: 100, costSilver: 80, action: "evt_hol_eo_invest" },
          { title: "【謹遵詔令整飭自家莊園與家學】不爭風頭，紮實打磨內功靜待時機", meta: "100% 免費 · 清譽 +4、定力 +3、後宅和睦 +4", prob: 100, action: "evt_hol_eo_comply" }
        ]
      },
      {
        id: "evt_hol_official_kin", category: "hol", tone: "blessing",
        reqCond: () => state.children.some(c => isHomeKid(c) && !c.abductedByNpcId && c.recommendedOffice) || state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && (n.isRetainer || n.isSpouse || n.isSideConsort) && n.recommendedOffice),
        title: "族親外放歸京述職 · 攜朝堂密報登門",
        cg: CG_BANNERS.other_official,
        desc: `${curSeason}風清朗，${state.clanName}蒙舉薦或登科出仕在外的族官趁入京述職之機，特攜各部司密報與地方土儀歸府省親！一門簪纓相聚書齋，令闔府上下倍感榮光！`,
        choices: [
          { title: "【書齋密議朝局動向 · 聯手消解猜忌】交換六部人脈情報，鞏固門閥朝堂聲勢", meta: "100% 免費 · 政績 +4、朝廷忌憚 -4、權勢 +4、聲望 +3", prob: 100, action: "evt_hol_ok_court" },
          { title: "【收下同僚餽贈土儀與商路批文】笑納合乎禮制的俸餘厚禮充實公中家底", meta: "100% 免費 · 白銀 +165 兩、粗糧 +18 擔、商才 +2", prob: 100, action: "evt_hol_ok_gift" },
          { title: "【宗祠設接風家宴 · 勉勵族中晚輩】令全族年輕子弟向在官親長請益問學", meta: "100% 免費 · 後宅和睦 +4、清譽 +4、聲望 +4，全體在世子嗣文才計謀各 +2", prob: 100, action: "evt_hol_ok_banquet" }
        ]
      },
      {
        id: "evt_hol_branch_tribute", category: "hol", tone: "blessing",
        reqCond: () => (state.clanBranches || []).length >= 1,
        title: "外郡別房車馬回京 · 歲貢糧銀滿載入宅",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `十餘輛懸掛${state.clanName}族旗的青帷大車浩浩蕩蕩駛入正門——外郡別院與別房主事如期押送本季盈餘銀糧、地方名產與商情冊籍回府報帳，門庭赫赫生輝！`,
        choices: [
          { title: "【將別房歲貢全數收入義莊族庫生息】厚積百年宗族底蘊，穩固萬世銀底", meta: "100% 免費 · 族庫義莊 +210 兩、聲望 +3、商才 +2", prob: 100, action: "evt_hol_bt_treasury" },
          { title: "【留銀濟用並分撥義糧賑恤鄉鄰】以跨郡財力廣布仁德，贏盡九州清望", meta: "100% 免費 · 現銀 +130 兩、粗糧 +25 擔、清譽 +4、聲望 +4", prob: 100, action: "evt_hol_bt_distribute" },
          { title: "【厚賞押運主事與外郡族親】犒勞遠赴外郡開基立業的親族，凝聚總支向心力", meta: "100% 免費 · 現銀 +95 兩、後宅和睦 +4、私兵士氣 +4、心情 +4", prob: 100, action: "evt_hol_bt_reward" }
        ]
      },
      {
        id: "evt_hol_ministry_impeach", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 4,
        title: "六部案牘風雲 · 同僚密函請託覆案",
        cg: CG_BANNERS.other_official,
        desc: `夜色如墨，六部與都察院同僚連夜遣心腹遞來一封加急密卷：一樁牽涉數郡藩鎮軍餉與門閥稅契的大案正待定奪，清流言官與權豪門閥雙方皆在緊盯${state.clanName}的立場！`,
        choices: [
          { title: "【秉公鐵面核查 · 上書清查涉案弊端】堅守法度不徇私情，搏得滿朝清流敬重", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -4（血仇未雪再得線索 +1）", prob: 100, action: "evt_hol_mi_just" },
          { title: "【居間折衝息事 · 促成各部與世家私下補銀了結】圓滑周旋兩面討好，坐收厚謝", meta: "100% 免費 · 謝銀 +140 兩、政績 +3、隨機友族關係 +4（清譽微降 -3）", prob: 100, action: "evt_hol_mi_mediate" },
          { title: "【借案反彈政敵 · 聯名參劾敵對門閥】趁亂打壓仇敵世家並收歸抄沒銀兩", meta: "100% 免費 · 敵族威勢 -4、權勢 +4、白銀 +100 兩（清譽 -5、朝廷忌憚 +3）", prob: 100, action: "evt_hol_mi_strike" }
        ]
      },
      {
        id: "evt_hol_royal_heir_debate", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 4 || (p.nobilityRank || 0) >= 1 || !!state.isRoyalKin,
        title: "洛京御前密議 · 皇儲人選暗潮洶湧",
        cg: CG_BANNERS.edict_gate,
        desc: `五季風雲詭譎，洛京深宮傳出聖上近來龍體微恙、有意早定儲君的消息。溫雅敦厚的嫡長皇子與掌管禁軍的英武皇子兩派皆遣人夜訪${state.clanName}探問口風，一步之差皆關乎百年門閥氣運！`,
        choices: [
          { title: "【力諫立嫡定國本 · 上表支持仁德嫡長皇子】順應宗法大義，贏得皇室與清流雙重倚重", meta: "100% 免費 · 政績 +4、清譽 +4、聲望 +4、洛京宗室關係 +4、忌憚 -3", prob: 100, action: "evt_hol_rh_eldest" },
          { title: "【密挺英武皇子掌軍 · 押注強藩鐵血新君】暗通軍鎮人脈並獲軍資厚賞", meta: "100% 免費 · 軍功 +4、私兵士氣 +4、權勢 +4、密賞白銀 +120 兩（忌憚 +5）", prob: 100, action: "evt_hol_rh_martial" },
          { title: "【稽首稱臣不涉儲爭 · 恪守臣節明哲保身】婉拒兩派拉攏，專心持家以避黨禍", meta: "100% 免費 · 朝廷忌憚 -4、定力 +3、聲望 +3、心情 +4", prob: 100, action: "evt_hol_rh_neutral" }
        ]
      },
      {
        id: "evt_hol_contract_dispute", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (state.tradeContracts || []).length >= 1 || state.resources.silver >= 120,
        title: "九州商路契紛 · 跨郡商隊爭執請斷",
        cg: CG_BANNERS.market,
        desc: `一支滿載蜀錦、茶葉與精鐵的跨郡商隊行抵城中，因亂世道阻延誤交期，與本地買家在牙行前劍拔弩張！雙方久聞${state.clanName}商譽公允，聯名懇請你出面裁斷契紛並擔保押貨。`,
        choices: [
          { title: "【墊銀 60 兩擔保履約 · 秉公調停兩全其美】先代墊倉費平息爭端，事成雙倍奉還並廣結商緣", meta: "耗銀 60 · 100% 收回酬謝銀 +150 兩（淨賺 +90）、商才 +2、清譽 +4、聲望 +3、友族關係 +4", prob: 100, costSilver: 60, action: "evt_hol_cd_arbitrate" },
          { title: "【出資 110 兩整批吃下滯留特產】趁亂低價收購全車名產入庫，擇機跨郡高賣套利", meta: "耗銀 110 · 100% 獲隨機高價特產 3 單位入庫、商才 +2、聲望 +5", prob: 100, costSilver: 110, action: "evt_hol_cd_buyout" },
          { title: "【婉謝介入 · 閉門檢點自家帳冊】亂世多一事不如少一事，穩守家業為先", meta: "100% 免費 · 定力 +5、體力 +4、心情 +5", prob: 100, action: "evt_hol_cd_decline" }
        ]
      },
      {
        id: "evt_hol_rebel_prince_coup", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 3 || (p.nobilityRank || 0) >= 1 || clanRank >= 4,
        title: "藩王起兵逼宮 · 洛京烽煙驟起",
        cg: CG_BANNERS.war,
        desc: `急報自汴洛飛馳而至！鎮守北疆的強藩擁兵數萬直逼洛京宮城，朝廷連夜頒布勤王密詔，藩王使者亦暗攜金帛敲響${state.clanName}側門。這場五季鼎革風雲，一步之差便是萬代榮華或傾覆危機！`,
        choices: [
          { title: "【調兵援護皇室保駕 · 恪守臣節平亂】舉旗馳援洛京天子，立下護國首功", meta: `勝算 ${marProb}% · 免費 · 成功軍功 +4、聲望 +4、清譽 +4、洛京宗室關係 +4、忌憚 -4（計入從龍定策）；小挫仍獲清譽 +3`, prob: marProb, action: "evt_hol_rpc_defend" },
          { title: "【暗通強藩從龍改朝 · 押注新朝權柄】借機助新主登基改元，博取滔天富貴與軍權", meta: `勝算 ${witProb}% · 免費 · 成功立即改朝換代、賞銀 +190 兩、軍功 +4、權勢 +4（計入從龍定策）；敗露忌憚 +4、清譽 -4`, prob: witProb, action: "evt_hol_rpc_back" },
          { title: "【緊閉塢堡中立保境 · 靜觀皇城易主】不涉刀兵黨禍，加固城防囤糧護全族安泰", meta: "100% 免費 · 定力 +4、私兵士氣 +4、備荒粗糧 +15 擔", prob: 100, action: "evt_hol_rpc_fortify" }
        ]
      },
      {
        id: "evt_hol_child_heroism", category: "hol", tone: "blessing",
        reqCond: () => state.children.some(c => isHomeKid(c) && c.age >= 12),
        title: "族嗣外出行俠 · 仗義救困傳美名",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `捷報傳回祖宅：族中少年英才外出遊歷或駐守別房途中，巧遇流寇當街欺壓孤苦商旅與寒門書生，竟毫不畏懼挺身揮劍喝退惡徒，救下滿車貨銀與書卷，一時傳遍郡城街巷！`,
        choices: [
          { title: "【宗祠公開嘉勉並厚賞行資 · 弘揚俠義家風】大讚子嗣英氣，令闔族倍增榮光", meta: "100% 免費 · 該子武藝 +3、魅力 +2、親情 +4，全族聲望 +4、清譽 +4", prob: 100, action: "evt_hol_ch_praise" },
          { title: "【順勢邀獲救商旅與才俊入府敘恩】將義舉化作人脈商緣，雙喜臨門", meta: "100% 免費 · 獲謝銀 +135 兩、結識名士好感 +4、該子商才 +3", prob: 100, action: "evt_hol_ch_recruit" },
          { title: "【溫言勉勵並賜配護衛叮囑戒急用忍】愛護子嗣安危，教其智勇兼備方行長遠", meta: "100% 免費 · 該子計謀 +3、文才 +2、家主定力 +3、後宅和睦 +4", prob: 100, action: "evt_hol_ch_caution" }
        ]
      },
      {
        id: "evt_hol_guild_boom", category: "hol", tone: "blessing",
        reqCond: () => state.shops.length >= 1 || state.farms.length >= 1,
        title: "百業旺市契機 · 商鋪農莊旺季大豐",
        cg: CG_BANNERS.market,
        desc: `九州漕運開閘暢通、風調雨順，${state.clanName}名下城中商肆客似雲來、郊外農莊稻浪翻金！各地掌櫃與莊頭齊齊抬著紅封帳冊趕回祖宅報捷，正是擴大基業的大好時機！`,
        choices: [
          { title: "【即時結算旺市紅利充實公庫】按現有商鋪農莊規模立刻提領大筆現銀", meta: "100% 免費 · 獲現銀 110 + 每鋪 35 + 每莊 30 兩、商才 +2", prob: 100, action: "evt_hol_gb_dividend" },
          { title: "【趁旺市免銀擴建一處商鋪或農莊規模】將旺季盈餘原地轉為永久產業升級", meta: "100% 免費 · 隨機令 1 間未滿級商鋪 +1 級或 1 座未滿級農莊 +1 頃（並添佃 4 戶）、聲望 +3", prob: 100, action: "evt_hol_gb_reinvest" },
          { title: "【開倉設席犒賞全體夥計佃農與門客】與下屬共享豐收，凝聚向心並添存糧", meta: "100% 免費 · 粗糧 +25 擔、後宅和睦 +4、清譽 +4、所有在世門客好感 +4", prob: 100, action: "evt_hol_gb_feast" }
        ]
      },
      {
        id: "evt_hol_steward_yearend", category: "hol", tone: "tradeoff",
        reqCond: () => (curSeason === "冬" || curMonth >= 11) && state.shops.length >= 1 && (state.shops.length >= 2 || state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && n.isRetainer)),
        title: "歲末總管清查 · 商號掌櫃獻策革新",
        cg: CG_BANNERS.market,
        desc: `歲末核帳之際，府中總管與名下商肆掌櫃聯名呈上一本朱筆革新策：提議統一各鋪採辦渠道並推行分紅賞罰，以杜絕浮報耗損並大幅拉升客源！`,
        choices: [
          { title: "【斥資 75 兩推行聯號採辦分紅新制】先行墊資革新帳務，讓掌櫃與門客共享紅利", meta: "耗銀 75 · 100% 回流白銀 +165 兩（淨賺 +90）、商才 +2、聲望 +3、在世門客好感 +4", prob: 100, costSilver: 75, action: "evt_hol_sa_reform" },
          { title: "【鐵腕稽核追回歷年浮報耗損銀】逐筆嚴查舊帳追繳漏銀，嚴肅商號紀律", meta: "100% 免費 · 追回白銀 +120 兩、計謀 +2、清譽 +3（心情微降 -4）", prob: 100, action: "evt_hol_sa_strict" },
          { title: "【穩字當頭嘉勉掌櫃維持舊制】亂世以穩為貴，小額分紅安撫人心", meta: "100% 免費 · 結餘白銀 +55 兩、定力 +3、後宅和睦 +4", prob: 100, action: "evt_hol_sa_steady" }
        ]
      },
      {
        id: "evt_hol_academy_showcase", category: "hol", tone: "blessing",
        reqCond: () => state.children.some(c => isHomeKid(c) && c.age >= 5) || (state.mansion.school || 0) >= 1,
        title: "私塾歲試匯演 · 郡中名儒登門觀學",
        cg: CG_BANNERS.study,
        desc: `晨霧初散，郡中書院山長與兩位清流大儒聽聞${state.clanName}私塾書聲清朗、族中子弟與門生才思敏捷，特遞帖前來觀課考校，滿城文士皆翹首以盼！`,
        choices: [
          { title: "【大開書院請名儒公開考校指點】令全族子嗣與門生登台論經賦詩，名震文壇", meta: "100% 免費 · 全體在世子嗣文才 +3/藝才 +2、在學門生進度 +2、聲望 +4、清譽 +4", prob: 100, action: "evt_hol_as_host" },
          { title: "【備銀 50 兩設蘭亭雅席廣結清流】藉觀學盛事宴請名儒與翰林才俊", meta: "耗銀 50 · 100% 聲望 +4、政績 +4、文才 +2、結識清流名士好感 +4", prob: 100, costSilver: 50, action: "evt_hol_as_banquet" },
          { title: "【謙辭喧囂僅奉清茶請益家學心得】低調虛心向大儒請教治學之道", meta: "100% 免費 · 文才 +2、計謀 +2、後宅和睦 +4、心情 +4", prob: 100, action: "evt_hol_as_humble" }
        ]
      },
      {
        id: "evt_hol_branch_feast", category: "hol", tone: "blessing",
        reqCond: () => (state.clanBranches || []).length >= 1,
        title: "外郡別房報喜 · 跨郡商旅同慶立碑",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `${state.clanName}設於外郡的別院多年來平抑糧價、義助往來客商，善名遠播他鄉！今日該郡商會聯名遣使送來「德澤他鄉」青石賀匾與豐厚土儀，令門庭生光！`,
        choices: [
          { title: "【欣然受匾並令別房續辦義市】收下商會厚禮並嘉勉駐外親族", meta: "100% 免費 · 白銀 +150 兩、聲望 +4、清譽 +4、所有別房房主魅力商才各 +2", prob: 100, action: "evt_hol_bf_accept" },
          { title: "【將商會賀禮悉數折購軍糧運回祖宅】化虛名為實糧，厚積亂世防荒之本", meta: "100% 免費 · 粗糧 +32 擔、清譽 +4、聲望 +4、朝廷忌憚 -3", prob: 100, action: "evt_hol_bf_charity" },
          { title: "【借慶典遍邀該郡望族聯誼修好】趁勢深化跨郡世家交情", meta: "100% 免費 · 隨機 2 家非匪世家關係 +4、聲望 +4、情意 +4", prob: 100, action: "evt_hol_bf_ally" }
        ]
      },
      {
        id: "evt_hol_fief_harvest", category: "hol", tone: "blessing",
        reqCond: () => (p.nobilityRank || 0) >= 1 && curSeason === "秋",
        title: "封邑秋收報捷 · 義倉榷場盈餘進京",
        cg: CG_BANNERS.fief_stronghold,
        desc: `百輛懸掛爵府徽旗的大車魚貫駛入大門——受封食邑的長史押送本季封地秋稅與榷場羨餘回府報帳，並呈上封邑百姓聯名敬獻的清德萬民傘！`,
        choices: [
          { title: "【將封邑羨餘全數納入義莊族庫生息】厚積萬世門閥銀底，穩固百年傳承", meta: "100% 免費 · 族庫義莊 +220 兩、聲望 +4、商才 +2", prob: 100, action: "evt_hol_fh_treasury" },
          { title: "【折購軍糧入倉並犒軍操演私兵】趁秋收充實戰備糧草與軍威", meta: "100% 免費 · 粗糧 +35 擔、私兵士氣 +4、軍功 +4", prob: 100, action: "evt_hol_fh_granary" },
          { title: "【宣諭封邑減免來季三成雜稅與民同慶】以仁德廣收封地民心與清望", meta: "100% 免費 · 清譽 +4、聲望 +4、朝廷忌憚 -4、後宅和睦 +4", prob: 100, action: "evt_hol_fh_remit" }
        ]
      },
      {
        id: "evt_hol_child_courtship", category: "hol", tone: "tradeoff",
        reqCond: () => state.children.some(c => isHomeKid(c) && c.age >= 16 && (!c.spouseName || c.spouseWidowed)),
        title: "望族媒官登門 · 替族中成年子嗣求親",
        cg: CG_BANNERS.clan_summit,
        desc: `晨間喜鵲登枝，郡中一戶底蘊深厚的名門望族特遣媒官攜紅箋厚禮上門，稱自家適齡俊彥傾慕${state.clanName}成年異瞳子嗣的風儀才學已久，願免去我方聘銀、反奉厚禮懇請締結婚好！`,
        choices: [
          { title: "【爽快應允良緣 · 免聘成婚並收望族賀儀】既省聘銀又結高門強援，喜事臨門", meta: "100% 免費 · 免費替成年子嗣成婚並額外倒賺賀銀 +110 兩、聲望 +4、友族關係 +4！", prob: 100, action: "evt_hol_cc_accept" },
          { title: "【設文武考題當堂考校來親才俊】先驗對方門風與真才實學再定去留", meta: `勝算 ${witProb}% · 免費 · 成功收敬師賀銀 +140 兩、清譽 +4、該子才學 +3；平手聲望 +5`, prob: witProb, action: "evt_hol_cc_test" },
          { title: "【婉稱子嗣尚須專心功業 · 禮謝辭退】寧缺毋濫，留待日後精挑更合心意之選", meta: "100% 免費 · 清譽 +3、該子文才計謀各 +2、家主定力 +5", prob: 100, action: "evt_hol_cc_polite" }
        ]
      },
      {
        id: "evt_hol_garrison_inspection", category: "hol", tone: "tradeoff",
        reqCond: () => (state.fief.troops || 0) >= 40 || (socialTier >= 2 && hasWall && (state.guards || 0) >= 3),
        title: "御前校閱私兵 · 兵部侍郎臨陣巡營",
        cg: CG_BANNERS.war,
        desc: `旌旗獵獵，兵部巡邊大員突至本郡校閱各家塢堡部曲與封地私兵！軍陣整齊可博御前嘉獎與重賞軍功，若露怯或逾制則恐招兵部猜忌！`,
        choices: [
          { title: "【甲冑鮮明堂堂演陣受閱 · 展露世家雄風】親登點將台指揮合陣，震撼全場", meta: `勝算 ${combatProb}% · 免費 · 成功軍功 +4、聲望 +4、賞銀 +160 兩、士氣 +4；小失仍得軍功 +3`, prob: combatProb, action: "evt_hol_gi_parade" },
          { title: "【備酒饌 70 兩宴請巡營大員圓滑過關】花銀打點軍府上下，化險為夷", meta: "耗銀 70 · 100% 朝廷忌憚 -4、政績 +4、聲望 +3", prob: 100, costSilver: 70, action: "evt_hol_gi_banquet" },
          { title: "【斂芒示弱 · 僅呈守堡義勇名冊免遭猜忌】以低調恭謹自保，打消朝廷疑慮", meta: "100% 免費 · 朝廷忌憚 -4、清譽 +4、定力 +3", prob: 100, action: "evt_hol_gi_humble" }
        ]
      },
      {
        id: "evt_hol_tablet_engrave", category: "hol", tone: "blessing",
        reqCond: () => (state.mansion.ancestral_hall || 0) >= 1,
        title: "宗祠重修玉牒 · 遠房族老獻舊譜",
        cg: CG_BANNERS.ancestral,
        desc: `一名鬚髮皆白的遠房老宗親千里迢迢捧著一卷戰前藏於佛寺夾壁的舊世家譜牒登門拜見！譜中詳載先祖字輩淵源與舊時世交名錄，令宗祠香火更添厚重底蘊！`,
        choices: [
          { title: "【焚香迎譜入祠 · 刻石昭明世代字輩】將舊譜補入宗祠玉牒，凝聚全族歸屬", meta: "100% 免費 · 聲望 +4、清譽 +4、後宅和睦 +4、心情 +4", prob: 100, action: "evt_hol_te_engrave" },
          { title: "【設雅席 60 兩盛情款待老宗親並聯誼舊世交】趁機重拾戰前名門商脈與交情", meta: "耗銀 60 · 100% 聲望 +4、商才 +2、情意 +4、隨機友好世家關係 +4", prob: 100, costSilver: 60, action: "evt_hol_te_feast" },
          { title: "【親筆謄錄舊譜史料珍藏於藏書閣】細考先人處世方略與官場筆記，以史為鑑", meta: "100% 免費 · 文才 +3、計謀 +2、清譽 +4、聲望 +3", prob: 100, action: "evt_hol_te_archive" }
        ]
      },
      {
        id: "evt_hol_disaster_refugee", category: "hol", tone: "tradeoff",
        reqCond: () => hasHome || clanRank >= 2,
        title: "鄰郡災民湧城 · 設粥棚抑或閉門自保",
        cg: CG_BANNERS.chaos,
        desc: `鄰近州郡連遭旱蝗流離失所，數百衣衫襤褸的災民湧至${pref.name}城門外乞食！開倉施粥賑濟可贏得全城清望與朝廷政績，招納壯丁可充實農莊，然倉糧有限亦須量力而行！`,
        choices: [
          { title: "【開倉取糧 20 擔於門前搭棚施粥賑災】以世家仁厚之心救濟流離蒼生", meta: "需糧草≥20 · 100% 零銀耗 · 聲望 +4、清譽 +4、政績 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_dr_porridge" },
          { title: "【出銀 65 兩以工代賑雇流民壯丁整修莊園】既活饑民又添田莊勞力，一舉兩得", meta: "耗銀 65 · 100% 農莊添佃 +3 人（無莊則購回粗糧 +18 擔）、商才 +2、聲望 +3", prob: 100, costSilver: 65, action: "evt_hol_dr_hire" },
          { title: "【緊閉宅門增派護院巡邏自保】亂世當以本族安危為先，不貿然動用存糧", meta: "100% 免費 · 糧銀無損、家主定力 +3（清譽微降 -3）", prob: 100, action: "evt_hol_dr_guard" }
        ]
      },
      {
        id: "evt_hol_family_reward_feast", category: "hol", tone: "blessing",
        reqCond: () => (curSeason === "冬" || curMonth >= 11) && (state.children.some(c => isHomeKid(c) && !c.abductedByNpcId) || state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && n.isRetainer)),
        title: "歲末家主頒賞 · 滿府上下翹首以盼",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `臘梅初綻，府中帳房結清一季收支，家僕早已將成匹錦緞、端溪筆墨與賀歲紅封擺滿正廳長案。族中子嗣、門客與正側室齊聚花廳，等候家主主持歲末頒賞大禮！`,
        choices: [
          { title: "【擲銀 90 兩遍賞滿府子嗣、門客與正側室】恩威並施厚賞功臣，全族上下同心", meta: "耗銀 90 · 100% 全體子嗣親情 +4、正側室與門客好感 +4、後宅和睦 +4、聲望 +4", prob: 100, costSilver: 90, action: "evt_hol_fr_generous" },
          { title: "【依文武課業實績獎掖族中英才】以書畫兵法勉勵上進，激發子弟向學之心", meta: "100% 免費 · 全體在世子嗣文武各 +2、門客好感 +4、聲望 +3、政績 +3", prob: 100, action: "evt_hol_fr_merit" },
          { title: "【手書勉語贈予眾人並宣導勤儉家風】以清廉克己垂範後輩，盈餘歸入公庫", meta: "100% 免費 · 節省公銀 +50 兩、清譽 +4、定力 +3、和睦 +3", prob: 100, action: "evt_hol_fr_frugal" }
        ]
      },
      {
        id: "evt_hol_tablet_vision", category: "hol", tone: "blessing",
        reqCond: () => (state.mansion.ancestral_hall || 0) >= 1,
        title: "宗祠香火顯靈 · 牌位金光示兆",
        cg: CG_BANNERS.ancestral,
        desc: `朔日晨霧未散，你獨步走進世家宗祠添香時，只見供桌長明燈無風自盛，縷縷青煙筆直盤旋於先祖牌位之間久久不散！守祠老僕驚喜跪稟，稱此乃先靈垂佑門庭大興之吉兆！`,
        choices: [
          { title: "【鳴鐘率闔府族人虔誠叩拜祈福】共沐先靈餘澤，凝聚一門同心之氣", meta: "100% 免費 · 聲望 +4、幸運 +2、清譽 +4、後宅和睦 +4", prob: 100, action: "evt_hol_tv_bow" },
          { title: "【撥銀 50 兩請良匠重描先祖牌位金漆】修繕供龕香案以彰慎終追遠之德", meta: "耗銀 50 · 100% 聲望 +4、清譽 +4、全體在世子嗣文才各 +2", prob: 100, costSilver: 50, action: "evt_hol_tv_inscribe" },
          { title: "【靜坐宗祠細誦先祖遺訓手札】於靜謐香火間悟得治家處世深意", meta: "100% 免費 · 文才 +2、計謀 +2、家主定力 +4、聲望 +3", prob: 100, action: "evt_hol_tv_study" }
        ]
      },
      {
        id: "evt_hol_spy_intercept", category: "hol", tone: "tradeoff",
        reqCond: () => state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && !n.pregnancy && n.isRetainer && n.retainerDuty === "spy"),
        title: "暗夜鴿哨密報 · 截獲藩鎮軍商密函",
        cg: CG_BANNERS.market,
        desc: `三更時分，府中暗線於城西驛道截獲一封臘封密函，內裡既詳載鄰鎮叛軍糧道破綻，又暗藏明春江南絲米調撥的內部差價！這封燙手密函該呈朝廷、藉以套利，還是趁早焚毀明哲保身？`,
        choices: [
          { title: "【連夜密呈兵部與朝廷立大功】以軍情報國換取實打實的朝堂資本", meta: "100% 免費 · 政績 +4、軍功 +4、朝廷忌憚 -4、聲望 +4", prob: 100, action: "evt_hol_si_court" },
          { title: "【搶先按密函抄底緊俏商貨套利】暗中吃下差價充實家族私庫", meta: "100% 免費 · 淨賺白銀 +185 兩、商才 +3（清譽微降 -4）", prob: 100, action: "evt_hol_si_trade" },
          { title: "【投入火盆焚毀絕口不提免捲黨爭】深知亂世鋒芒太露易招禍，清靜自守", meta: "100% 免費 · 朝廷忌憚 -4、定力 +4、清譽 +3、心情 +3", prob: 100, action: "evt_hol_si_burn" }
        ]
      },
      {
        id: "evt_hol_yearend_audit", category: "hol", tone: "tradeoff",
        reqCond: () => (curSeason === "冬" || curMonth >= 11) && (state.shops.length >= 1 || state.farms.length >= 1),
        title: "歲末大帳盤點 · 掌櫃呈報盈虧紅冊",
        cg: CG_BANNERS.study,
        desc: `歲律將終，各處商鋪掌櫃與莊頭齊聚大廳，將厚厚一疊朱筆總帳呈至案前。今年時局起伏，幾家老號頗有羨餘，卻也查出兩筆經手夥計報帳含糊之處，全憑家主一念裁決！`,
        choices: [
          { title: "【撥銀 75 兩遍發歲末雙薪賞勵忠良】重賞實幹掌櫃夥計，令眾人心悅誠服", meta: "耗銀 75 · 100% 聲望 +4、商才 +3、後宅和睦 +4、心情 +4", prob: 100, costSilver: 75, action: "evt_hol_ya_bonus" },
          { title: "【秉燭親核細帳追回浮報餘銀】一絲不苟理清公中帳目，杜絕侵吞弊病", meta: `勝算 ${comProb}% · 免費 · 成功追回白銀 +150 兩、商才 +2、計謀 +2；略耗心神心情 -3 仍追回 +45 兩`, prob: comProb, action: "evt_hol_ya_inspect" },
          { title: "【將盈餘紅利折購米糧捐入縣中義倉】化商財為清望與糧儲，澤被鄉里", meta: "100% 免費 · 粗糧 +22 擔、清譽 +4、聲望 +4、朝廷忌憚 -3", prob: 100, action: "evt_hol_ya_charity" }
        ]
      },
      {
        id: "evt_hol_academy_lecture", category: "hol", tone: "blessing",
        reqCond: () => p.stats.lit >= 50 || (state.mansion.school || 0) >= 1,
        title: "名山書院大儒過境 · 登門講學論道",
        cg: CG_BANNERS.academy_courtyard,
        desc: `白鹿與岳麓書院一位德高望重的白髮山長遊歷途經${pref.name}，耳聞${state.clanName}書香傳家、禮賢下士，特遞上名刺願於府中客座論學半日，滿城讀書人聞風爭相求見！`,
        choices: [
          { title: "【撥銀 55 兩設講壇延請大儒開講經義】廣邀族中子嗣與城中士子共聽聖賢微言", meta: "耗銀 55 · 100% 聲望 +4、文才 +2、清譽 +4、全體在世子嗣文才各 +2", prob: 100, costSilver: 55, action: "evt_hol_al_host" },
          { title: "【親自與大儒坐而論道切磋策論】憑自身學識縱談五季治亂得失，名動文壇", meta: `勝算 ${litProb}% · 免費 · 成功文才 +3、聲望 +4、政績 +4；切磋平手亦得文才 +1、聲望 +5`, prob: litProb, action: "evt_hol_al_debate" },
          { title: "【奉上明前新茶與先朝抄本結清雅善緣】不尚虛名，以誠意換取文林推重", meta: "100% 免費 · 清譽 +4、聲望 +3、結識文壇名士好感 +4", prob: 100, action: "evt_hol_al_gift" }
        ]
      },
      {
        id: "evt_hol_opera_patron", category: "hol", tone: "tradeoff",
        reqCond: () => !!(state.clanTroupe && state.clanTroupe.formed),
        title: "藩鎮權貴點戲祝壽 · 借調府中梨園名角",
        cg: CG_BANNERS.teahouse_salon,
        desc: `鄰郡一位位高權重的節度使幕僚親攜重禮登門，盛讚${state.clanName}戲台花廳絲竹雅韻冠絕一時，懇請借調府中樂師戲班赴大壽雅集演戲三齣，出手闊綽卻也暗藏結交試探！`,
        choices: [
          { title: "【欣然應允赴壽宴獻藝 · 廣結權貴商脈】盛裝排演拿手好戲，滿堂喝彩賞金如雨", meta: "100% 免費 · 獲厚賞白銀 +165 兩、友好世家關係 +4、聲望 +3、藝才 +2", prob: 100, action: "evt_hol_op_accept" },
          { title: "【連夜新編忠義清流話本獻演勸善】借戲文針砭時弊頌揚仁義，驚艷全場清流", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、藝才 +2", prob: 100, action: "evt_hol_op_compose" },
          { title: "【婉詞謝絕稱府樂僅供家宴清賞不外借】守住門庭格調，留於府中與家人共聽雅曲", meta: "100% 免費 · 定力 +3、後宅和睦 +4、清譽 +3、心情 +4", prob: 100, action: "evt_hol_op_decline" }
        ]
      },
      {
        id: "evt_hol_clan_heir_feast", category: "hol", tone: "blessing",
        reqCond: () => state.children.some(c => isHomeKid(c) && c.age >= 12),
        title: "宗族冠禮家宴 · 族中少年初顯崢嶸",
        cg: CG_BANNERS.ancestral,
        desc: `府中年長異瞳子嗣初長成、氣度日漸卓然。宗老與親故商議趁良辰吉日於祖宅為少年子弟舉辦古風冠禮雅宴，既告慰先祖，亦向九州望族昭示${state.clanName}後繼有人！`,
        choices: [
          { title: "【耗銀 70 兩依古禮設冠禮盛筵廣邀賓朋】玉冠束髮、笙磬同音，令少主名揚郡城", meta: "耗銀 70 · 100% 聲望 +4、清譽 +4、後宅和睦 +4、少年子嗣文武商計各 +2", prob: 100, costSilver: 70, action: "evt_hol_hf_ceremony" },
          { title: "【親賜家藏古劍與兵法孤本勉其建功立業】以實學真功夫砥礪後輩成器", meta: "100% 免費 · 少年子嗣武藝計謀各 +3、親情 +4、聲望 +3", prob: 100, action: "evt_hol_hf_sword" },
          { title: "【於宗祠行簡樸清雅冠禮戒奢崇儉】省下筵席公費並垂範勤儉家風", meta: "100% 免費 · 省銀 +40 兩、清譽 +4、少年子嗣文才 +2、定力 +3", prob: 100, action: "evt_hol_hf_humble" }
        ]
      },
      {
        id: "evt_hol_guild_auction", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1,
        title: "九州商會暗標 · 官引茶鹽競價",
        cg: CG_BANNERS.market,
        desc: `九州商會突釋一批跨郡官引茶鹽配額，城中幾家豪商暗地串聯抬價意欲壟斷商路。總會掌事特遣人遞帖，邀${state.clanName}入席表態！`,
        choices: [
          { title: "【豪擲 90 兩定金獨力搶標官引】以雄厚銀力壓服豪商，奪下今季頭彩配額", meta: "耗銀 90 · 100% 轉手獲利實收 +185 兩（淨賺 +95）、商會貢獻 +5、商才 +2、聲望 +3", prob: 100, costSilver: 90, action: "evt_hol_ga_bid" },
          { title: "【聯合九州友族合股均利共贏】廣邀友好門閥聯手承標，穩固商盟交情", meta: "100% 免費 · 商會貢獻 +4、友好世家關係 +4、聲望 +3、白銀 +65 兩", prob: 100, action: "evt_hol_ga_ally" },
          { title: "【當眾揭發豪商囤積抬價私弊】秉公直諫整肅商風，博取清流與官府盛讚", meta: "100% 免費 · 清譽 +4、聲望 +3、朝廷忌憚 -5、商會貢獻 +4", prob: 100, action: "evt_hol_ga_expose" }
        ]
      },
      {
        id: "evt_hol_elder_mentorship", category: "hol", tone: "blessing",
        reqCond: () => (p.officialRank || 0) >= 2 || !!p.retiredOfficial || (state.elderStatesmanLegacy?.count || 0) >= 1,
        title: "門生故吏登門 · 執禮拜謁問策",
        cg: CG_BANNERS.other_official,
        desc: `昔年曾受${state.clanName}提攜或同榜相交的多位朝堂門生與郡縣故吏趁休沐攜帖登門，既感念門庭清望恩澤，亦願於朝野內外為宗族鼎力相助！`,
        choices: [
          { title: "【設青茶雅席傾囊授策提攜後進】點撥時政利弊並喚族中子嗣旁聽受教", meta: "100% 免費 · 政績 +4、聲望 +4、清譽 +3、全體在世子嗣文才與計謀各 +1", prob: 100, action: "evt_hol_em_counsel" },
          { title: "【託請門生於朝堂暗護家業並理商稅】借故吏人脈消弭猜忌兼收節儀厚禮", meta: "100% 免費 · 朝廷忌憚 -4、禮銀 +115 兩、權勢 +3、聲望 +3", prob: 100, action: "evt_hol_em_network" },
          { title: "【婉謝重禮只留清茶勉以守正廉明】以儒雅長者風範傳譽士林", meta: "100% 免費 · 清譽 +4、後宅和睦 +4、心情 +4、定力 +3", prob: 100, action: "evt_hol_em_humble" }
        ]
      },
      {
        id: "evt_hol_guild_smuggle_crisis", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || (state.clanBranches || []).length >= 1,
        title: "關津私鹽風波 · 商隊連坐受查",
        cg: CG_BANNERS.canal_caravan,
        desc: `一艘夾帶私鹽的商船在渡口遭巡檢司查扣，船主慌亂間竟攀咬曾與${state.clanName}商號合船搭貨！若不速作處置，商會信譽與朝堂清名皆恐受累！`,
        choices: [
          { title: "【出銀 75 兩配合官府覆帳自清】主動公開歷月貨單並捐銀補稅以示磊落", meta: "耗銀 75 · 100% 徹底洗清嫌疑 · 商會貢獻 +4、清譽 +4、忌憚 -3、聲望 +3", prob: 100, costSilver: 75, action: "evt_hol_gs_clean" },
          { title: "【親赴渡口憑商計辨偽反將一軍】當場指破偽造貨單破綻，力保商路無損", meta: `勝算 ${comProb}% · 免費 · 成功獲賠禮銀 +95 兩、商會貢獻 +5、商才 +2；失敗遭暫罰 -65 兩、清譽 -4`, prob: comProb, action: "evt_hol_gs_negotiate" },
          { title: "【壯士斷腕暫停該線貨運避開風頭】寧棄眼前微利亦不捲入官司旋渦", meta: "100% 免費 · 暫損周轉銀 -45 兩，保住清譽 +4、不增朝廷忌憚、定力 +5", prob: 100, action: "evt_hol_gs_cut" }
        ]
      },
      {
        id: "evt_hol_library_rare_scroll", category: "hol", tone: "blessing",
        reqCond: () => (state.mansion.library || 0) >= 1 || (state.mansion.school || 0) >= 1,
        title: "孤本秘籍現世 · 藏書閣奇緣",
        cg: CG_BANNERS.study,
        desc: `一名流落江南的舊朝翰林書商抱著一匣前朝秘閣精刻孤本叩響${state.clanName}府門，聽聞貴府重建書樓重文尚學，願以平價相讓，不令善本流落市井！`,
        choices: [
          { title: "【出銀 80 兩購藏孤本入閣永存】充實世家文脈並供後世子嗣借閱研讀", meta: "耗銀 80 · 100% 聲望 +4、清譽 +4、文才計謀各 +2（藏書閣有空位再自動入庫一冊傳世典籍）", prob: 100, costSilver: 80, action: "evt_hol_lr_buy" },
          { title: "【延請書生連夜抄校留存副卷】免費備茶禮請書商容許門下抄錄傳學", meta: "100% 免費 · 全體在世子嗣文才 +2、計謀 +1，家族聲望 +3、文才 +1", prob: 100, action: "evt_hol_lr_copy" },
          { title: "【居中引薦轉售京華藏書望族】成人之美同時賺取居間紅封與門閥交情", meta: "100% 免費 · 賺佣銀 +145 兩、商才 +2、友好世家關係 +4", prob: 100, action: "evt_hol_lr_broker" }
        ]
      },
      {
        id: "evt_hol_advisor_summons", category: "hol", tone: "tradeoff",
        reqCond: () => state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && n.isRetainer),
        title: "藩鎮高官密聘幕僚 · 智囊外交博弈",
        cg: CG_BANNERS.other_official,
        desc: `鄰郡望族高官聞聽${state.clanName}府中門客人才濟濟、智計過人，特遣心腹持重金名帖登門，欲商借一位高才門客客座幕府三月參贊軍政要務！`,
        choices: [
          { title: "【慨允借賢客座幕府結下厚誼】遣門客暫赴客席獻策，以智囊聯通權貴", meta: "100% 免費 · 獲厚謝銀 +155 兩、聲望 +3、權勢 +3、友好世家關係 +4", prob: 100, action: "evt_hol_as_lend" },
          { title: "【暗授錦囊反探朝局軍政機密】借機派心腹細查各方虛實以握先機", meta: `勝算 ${witProb}% · 免費 · 成功政績 +4、軍功 +4、朝廷忌憚 -4；敗露忌憚 +4、清譽 -4`, prob: witProb, action: "evt_hol_as_counter" },
          { title: "【耗銀 50 兩厚賞留賢婉拒外借】明確宣示門客乃自家股肱，不假外人", meta: "耗銀 50 · 100% 全體門客好感 +4、後宅和睦 +4、定力 +3、聲望 +3", prob: 100, costSilver: 50, action: "evt_hol_as_keep" }
        ]
      },
      {
        id: "evt_hol_book_worm_fire", category: "hol", tone: "crisis",
        reqCond: () => (state.date.season === "春" || state.date.season === "夏") && ((state.mansion.library || 0) >= 1 || hasHall),
        title: "梅雨返潮書蠹生 · 書樓玉牒告急",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `連旬霪雨潮氣滲入書樓與宗祠書架，管家急報數函珍貴典籍與族譜抄本已有返潮生蠹跡象！若不即刻處置，百年文脈恐毀於一旦！`,
        choices: [
          { title: "【耗銀 60 兩急購芸草樟木連夜烘曬】延請裝裱名匠逐卷去潮防蠹，保善本完好", meta: "耗銀 60 · 100% 典籍完好無損 · 清譽 +4、聲望 +3、全體在世子嗣文才 +1", prob: 100, costSilver: 60, action: "evt_hol_bf_dry" },
          { title: "【親率子嗣門客連夜挑燈晾曬搶救】闔府上下齊心護書，考驗調度謀劃之能", meta: `勝算 ${witProb}% · 免費 · 成功完好無損且和睦 +4、子嗣親情 +4、聲望 +3；小損修補銀 -45 兩`, prob: witProb, action: "evt_hol_bf_mobilize" },
          { title: "【優先搶救宗族玉牒棄置尋常雜卷】斷然取捨保全根本，省去額外花銷", meta: "100% 免費 · 玉牒無恙、定力 +5，略損聲望 -3、心情 -3", prob: 100, action: "evt_hol_bf_seal" }
        ]
      },
      {
        id: "evt_hol_pawn_heirloom_find", category: "hol", tone: "blessing",
        reqCond: () => state.resources.silver >= 80 || socialTier >= 1,
        title: "當鋪流當秘寶現蹤 · 慧眼撿漏奇遇",
        cg: CG_BANNERS.market,
        desc: `途經城中老字號典當行時，掌櫃正清理一批逾期末贖的流當古物。你目光一掃，竟在塵封漆匣裡認出半塊極品名玉與前朝名工佩器，顯係某落魄舊族急用典出之寶！`,
        choices: [
          { title: "【耗銀 110 兩趁低收購流當珍玩】低價收入囊中，市價遠超本金", meta: "耗銀 110 · 100% 必得羊脂白玉珮或青釭佩劍（市價 220–280 兩）、商才 +2、聲望 +3", prob: 100, costSilver: 110, action: "evt_hol_ph_buy" },
          { title: "【訪尋舊族原主牽線歸璧結世交】仗義相助落魄望族保全家傳舊物", meta: "100% 免費 · 清譽 +4、聲望 +4、友好世家關係 +4", prob: 100, action: "evt_hol_ph_return" },
          { title: "【受邀坐櫃替當鋪掌櫃鑑寶賺潤金】憑名門眼界點評古物成色收取厚酬", meta: "100% 免費 · 實收潤銀 +95 兩、藝才 +2、商才 +1", prob: 100, action: "evt_hol_ph_appraise" }
        ]
      },
      {
        id: "evt_hol_cadet_house_banquet", category: "hol", tone: "blessing",
        reqCond: () => hasHall && (state.cadetHouses || []).length >= 1,
        title: "同姓聯宗祭祖 · 諸房合聚議大計",
        cg: CG_BANNERS.ancestral,
        desc: `歲逢良辰，本支與各地同姓別房宗親齊聚${state.clanName}祖宅宗祠祭告先靈。各房執事推舉你為主盟大宗長，商議來年祭祖、商路互助與合修大宗譜事宜！`,
        choices: [
          { title: "【耗銀 65 兩大開聯宗祭祖盛筵】厚待諸房宗親，凝聚百年望族向心力", meta: "耗銀 65 · 100% 聲望 +4、後宅和睦 +4、清譽 +4、所有已立別房實力 +5", prob: 100, costSilver: 65, action: "evt_hol_chb_host" },
          { title: "【趁聚族議定聯宗採買供貨互助】整合本支與各房商脈共拓九州行市", meta: "100% 免費 · 分紅白銀 +135 兩、商才 +2、商會貢獻 +4", prob: 100, action: "evt_hol_chb_trade" },
          { title: "【合修同姓大宗譜詳錄世代源流】以文脈禮制確立大宗正統威望", meta: "100% 免費 · 清譽 +4、文才 +2、聲望 +3、定力 +5", prob: 100, action: "evt_hol_chb_book" }
        ]
      },
      {
        id: "evt_hol_estate_division_dispute", category: "hol", tone: "tradeoff",
        reqCond: () => state.children.filter(c => isHomeKid(c) && c.age >= 15).length >= 2 || (state.cadetHouses || []).length >= 1,
        title: "諸房析產清議 · 門庭財權權衡",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `隨著族中成年子弟增多、家業日隆，幾位親族管事私下議起日後分房析產與公庫份額之歸屬。處理得當則兄友弟恭、分房成援；處置失當則恐生怨懟隙痕！`,
        choices: [
          { title: "【耗銀 70 兩親立公允析產規約】明訂嫡庶奉養與分家立戶定額，眾心悅服", meta: "耗銀 70 · 100% 後宅和睦 +4、清譽 +4、全體在世子嗣親情 +4、聲望 +3", prob: 100, costSilver: 70, action: "evt_hol_ed_fair" },
          { title: "【宣示以文武功名與商功論賞分紅】以能者多得激勵全族子弟奮進爭先", meta: `勝算 ${lawProb}% · 免費 · 成功在世子嗣文武商各 +2、聲望 +4；未服仍增定力 +5（和睦 -5）`, prob: lawProb, action: "evt_hol_ed_merit" },
          { title: "【申明大宗祖訓統收財權止息私議】雷厲定調以保族產不致分散", meta: "100% 免費 · 定力 +4、清譽 +3，略損後宅和睦 -3", prob: 100, action: "evt_hol_ed_strict" }
        ]
      },
      {
        id: "evt_hol_escort_ambush", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || (state.caravansCompleted || 0) >= 1,
        title: "官道劫鏢風雲 · 綠林悍匪截貨",
        cg: CG_BANNERS.canal_caravan,
        desc: `快馬急報自官道馳歸！一隊滿載綢緞茶葉的${state.clanName}商隊行至險隘時遭綠林悍匪攔路劫鏢，鏢師正結陣苦撐，亟待家主當機立斷拍板應對！`,
        choices: [
          { title: "【聯手鏢局總鏢頭親自領兵突圍剿匪】鐵血震懾綠林，立保商道威名", meta: `勝算 ${marProb}% · 免費 · 成功護貨獲賞銀 +170 兩、軍功 +4、聲望 +3；小挫損銀 -60、軍功 +5`, prob: marProb, action: "evt_hol_ea_fight" },
          { title: "【耗銀 65 兩依江湖鏢規遞帖買路平安】以熟路鏢旗化干戈為玉帛，趕在市高搶賣", meta: "耗銀 65 · 100% 貨車安抵實收 +110 兩（淨賺 +45）、商才 +2", prob: 100, costSilver: 65, action: "evt_hol_ea_pay" },
          { title: "【棄重就輕改走水路秘道保全銀契】捨棄尋常雜貨保住核心商單與人馬平安", meta: "100% 免費 · 雜貨損耗 -45 兩，家主定力 +3、計謀 +2", prob: 100, action: "evt_hol_ea_reroute" }
        ]
      },
      {
        id: "evt_hol_imperial_match_gift", category: "hol", tone: "blessing",
        reqCond: () => !!state.isRoyalKin || Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 5 || (p.nobilityRank || 0) >= 1,
        title: "宮廷賜婚賞賚 · 天潢恩波降門庭",
        cg: CG_BANNERS.edict_gate,
        desc: `洛京宮使手捧黃綾聖旨與御賜錦緞酒禮蒞臨${state.clanName}，傳天子口諭嘉勉門庭忠孝清雅、姻親和睦，特賜宮中珍品以示殊榮！`,
        choices: [
          { title: "【設香案謝恩領賞並廣宴賓朋同慶】盡享天潢恩寵，威震九州門閥", meta: "100% 免費 · 獲御賜賞銀 +180 兩、聲望 +4、洛京宗室關係 +4、後宅和睦 +4", prob: 100, action: "evt_hol_img_accept" },
          { title: "【將半數御賜銀帛轉捐鄉里義倉施善】以君恩澤被百姓，博取萬世清望", meta: "100% 免費 · 聲望 +4、清譽 +4、朝廷忌憚 -4、政績 +4", prob: 100, action: "evt_hol_img_donate" },
          { title: "【將御賜蜀錦美酒分賞正側室與子嗣】闔府上下共沐皇恩，溫情滿院", meta: "100% 免費 · 全體在世子嗣親情 +4、正側室好感 +4、後宅和睦 +4", prob: 100, action: "evt_hol_img_reward" }
        ]
      },
      {
        id: "evt_hol_chronicle_historian", category: "hol", tone: "blessing",
        reqCond: () => clanRank >= 4 || (state.clanMilestones || []).length >= 4,
        title: "太史採風立傳 · 百年世家名垂青史",
        cg: CG_BANNERS.study,
        desc: `一位奉旨編纂《五季世家列傳》的博學史官慕名造訪${state.clanName}，驚嘆於貴族自戰禍殘垣崛起至今的傳奇歷程，懇請查閱宗譜與大事記以著書傳世！`,
        choices: [
          { title: "【耗銀 60 兩盛情款待並助修《世家列傳》】讓家族百年盛名刊行天下流芳百世", meta: "耗銀 60 · 100% 聲望 +4、清譽 +4、政績 +4、文才 +2", prob: 100, costSilver: 60, action: "evt_hol_ch_host" },
          { title: "【敞開宗祠藏書與歲末總帳坦誠相示】以清白實跡贏得史林一致敬重", meta: "100% 免費 · 清譽 +4、聲望 +4、後宅和睦 +4", prob: 100, action: "evt_hol_ch_open" },
          { title: "【自謙德薄婉謝立傳僅備清茶雅談】韜光養晦深藏鋒芒以消朝廷疑忌", meta: "100% 免費 · 朝廷忌憚 -4、定力 +4、清譽 +3", prob: 100, action: "evt_hol_ch_modest" }
        ]
      },
      {
        id: "evt_hol_autumn_hunt_stag", category: "hol", tone: "blessing",
        reqCond: () => !p.pregnancy && curSeason === "秋" && ((state.huntsCompleted || 0) >= 1 || (p.nobilityRank || 0) >= 1 || (state.fief.troops || 0) >= 40),
        title: "圍場偶遇白鹿 · 祥瑞吉兆驚動全軍",
        cg: CG_BANNERS.hunting_ground,
        desc: `秋霜初降，${state.clanName}獵隊策馬穿林時忽見一頭通體雪白、角生金紋的靈鹿踏霧而出！隨行護院與族親屏息凝神，紛紛請示家主如何處置這罕見祥瑞。`,
        choices: [
          { title: "【收弓放生白鹿並立碑祈福獻瑞】仁德格天博取海內盛譽，感召清流與宗室", meta: "100% 免費 · 聲望 +4、清譽 +4、幸運 +2、洛京宗室關係 +4", prob: 100, action: "evt_hol_ahs_spare" },
          { title: "【率隊合圍生擒白鹿獻闕博封賞】以絕世弓馬獻祥瑞於朝堂，賞銀軍功雙收", meta: `勝算 ${marProb}% · 免費 · 成功獲御賜賞銀 +240 兩、軍功 +4、聲望 +4；逸走則武藝 +2、心情 -4`, prob: marProb, action: "evt_hol_ahs_capture" },
          { title: "【收隊席地炙烤山珍與族親共慶】與隨行子嗣、配偶把酒言歡，盡享天倫之樂", meta: "100% 免費 · 在世子嗣親情 +4、正側室好感 +4、後宅和睦 +4、粗糧 +15 擔", prob: 100, action: "evt_hol_ahs_feast" }
        ]
      },
      {
        id: "evt_hol_imperial_tour_welcome", category: "hol", tone: "tradeoff",
        reqCond: () => Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 4 || (p.nobilityRank || 0) >= 1 || !!state.isRoyalKin,
        title: "聖上巡幸本郡 · 舉族迎駕大典",
        cg: CG_BANNERS.edict_gate,
        desc: `鑾駕儀仗綿延十里，洛京天子微服巡幸至此體察民情與郡縣治績！城中各大家族爭相備禮接駕，${state.clanName}如何於御前應對，將直接左右聖心觀感！`,
        choices: [
          { title: "【耗銀 120 兩設百官禮樂盛儀舉族恭迎聖駕】展門閥氣象贏得龍顏大悅", meta: "耗銀 120 · 100% 洛京宗室關係 +4、聲望 +4、政績 +4、朝廷忌憚 -4", prob: 100, costSilver: 120, action: "evt_hol_itw_grand" },
          { title: "【御前進呈民情策疏力陳休養生息】以直臣風骨面陳利弊，成則名動朝野", meta: `勝算 ${litProb}% · 免費 · 成功清譽 +4、政績 +4、聲望 +4；直諫微忤則清譽 +4、忌憚 +3`, prob: litProb, action: "evt_hol_itw_petition" },
          { title: "【素服恭迎並獻自家新糧 18 擔犒護駕禁軍】簡樸忠勤兼顧軍心，深契亂世聖心", meta: "需糧草≥18 · 100% 零銀耗 · 軍功 +4、洛京宗室關係 +4、清譽 +4、私兵士氣 +4", prob: 100, action: "evt_hol_itw_humble" }
        ]
      },
      {
        id: "evt_hol_censor_bribe_case", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 5,
        title: "巡按大案風波 · 貪官夜送金銀求撤案",
        cg: CG_BANNERS.other_official,
        desc: `你核查地方財政與吏治大案正值緊要關頭，涉案豪強與貪官心腹竟趁夜抬來沉甸甸的金銀禮匣，懇請你網開一面更改判詞、撤銷彈章！`,
        choices: [
          { title: "【拍案拒賄當堂釘死鐵案維持原判】秉公執法震懾宵小，立下清正御史威名", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_cbc_reject" },
          { title: "【暗收重金改判從輕發落】銀庫驟豐並拉攏官場暗線，然有損清流名聲", meta: "100% 免費 · 實入銀 +180 兩、權勢 +4，然清譽 -4、朝廷忌憚 +4", prob: 100, action: "evt_hol_cbc_accept" },
          { title: "【詳審卷宗追繳贓銀歸公並依律量刑】以法理平衡各方得失，公私兩全", meta: `勝算 ${lawProb}% · 免費 · 成功獲公賞 +110 兩、政績 +4、清譽 +3、聲望 +3；失察則政績 +5、心情 -5`, prob: lawProb, action: "evt_hol_cbc_mediate" }
        ]
      },
      {
        id: "evt_hol_farm_bumper_tea", category: "hol", tone: "blessing",
        reqCond: () => curSeason === "春" && state.farms.length >= 1,
        title: "莊園新茶豐登 · 江南茶商競價求購",
        cg: CG_BANNERS.farm_harvest,
        desc: `春雨潤澤，${state.clanName}郊外農莊今歲所產雨前新茶與果脯品質冠絕本郡，數名江南大茶商聞訊攜銀登門競價求購！`,
        choices: [
          { title: "【趁春市高價全數售予大茶商】落袋為安厚實家業現銀並磨礪商略", meta: "100% 免費 · 實收銀 +185 兩、商才 +2、聲望 +3", prob: 100, action: "evt_hol_fbt_sell" },
          { title: (socialTier >= 3 || !!state.isRoyalKin || effOff >= 1) ? "【精選頭批貢茶分贈朝中同僚與洛京宗室】以雅禮廣結上層人脈" : "【精選頭批春茶分贈郡城名流與鄉紳世家】以雅禮廣結地方善緣", meta: (socialTier >= 3 || !!state.isRoyalKin || effOff >= 1) ? "100% 免費 · 政績 +4、聲望 +4、洛京宗室關係 +4、清譽 +4" : "100% 免費 · 聲望 +4、友族關係 +4、清譽 +4", prob: 100, action: "evt_hol_fbt_tribute" },
          { title: "【留充府庫並重賞莊頭與辛勤農戶】厚恤佃農令莊園上下歸心", meta: "100% 免費 · 粗糧 +28 擔、後宅和睦 +4、清譽 +4、心情 +4", prob: 100, action: "evt_hol_fbt_store" }
        ]
      },
      {
        id: "evt_hol_colleague_wish", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 1,
        title: "同僚密函求助 · 席間所託亟待解圍",
        cg: CG_BANNERS.other_official,
        desc: `一位曾在雅宴把酒言歡的朝中同僚遣心腹遞來密函，言及近期衙署核帳周轉吃緊且遭政敵刁難，懇請${state.clanName}念在同寅之誼伸出援手！`,
        choices: [
          { title: "【耗銀 85 兩雪中送炭助同僚度過難關】急公好義結下牢不可破的官場情誼", meta: "耗銀 85 · 100% 政績 +4、聲望 +4、朝廷忌憚 -4、官場同僚好感 +4", prob: 100, costSilver: 85, action: "evt_hol_cw_fund" },
          { title: "【親撰長信替其擬定破局條陳策論】以智謀文筆替同寅化險為夷", meta: `勝算 ${witProb}% · 免費 · 成功政績 +4、文才 +2、清譽 +4、同僚好感 +4；未果則文才 +1、定力 +4`, prob: witProb, action: "evt_hol_cw_counsel" },
          { title: "【婉言謝絕並明哲保身免受政爭牽連】謹守門戶底線不涉險局", meta: "100% 免費 · 定力 +4、清譽 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_cw_decline" }
        ]
      },
      {
        id: "evt_hol_farm_locust_scare", category: "hol", tone: "crisis",
        reqCond: () => state.farms.length >= 1 && curSeason !== "冬",
        title: "郊外田莊蝗影 · 莊頭飛報急請對策",
        cg: CG_BANNERS.farm_harvest,
        desc: `莊頭滿頭大汗策馬急報：鄰郡荒野飛來成片蝗蟲，正逼近${state.clanName}郊外良田！若不趁天黑前果斷處置，今季收成恐遭重創！`,
        choices: [
          { title: "【耗銀 55 兩火速僱工掘溝薰煙滅蝗】雷厲治災保住全莊良田並惠及鄰里", meta: "耗銀 55 · 100% 聲望 +4、清譽 +4、政績 +4、保糧 +15 擔", prob: 100, costSilver: 55, action: "evt_hol_fls_mobilize" },
          { title: "【親率護院與壯丁晝夜撲打蝗群】以家主身先士卒凝聚軍民士氣", meta: `勝算 ${marProb}% · 免費 · 成功武藝 +2、軍功 +4、聲望 +4；小損則折糧 -12 擔、清譽 +4`, prob: marProb, action: "evt_hol_fls_inspect" },
          { title: "【果斷搶收半熟稻穀止損並開溝引水】務實保本將災損壓至最低", meta: "100% 免費 · 搶收粗糧 +8 擔、商才 +1、定力 +5", prob: 100, action: "evt_hol_fls_harvest" }
        ]
      },
      {
        id: "evt_hol_garden_poetry_admire", category: "hol", tone: "blessing",
        reqCond: () => (state.clanGardens || []).length >= 1,
        title: "名士慕名賞園 · 亭台松柏傳佳話",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `近日${state.clanName}府邸新修的園林雅景名噪一時，幾位途經本郡的清流名士與畫師聞名遞帖求見，盼能入園觀賞影壁松柏與荷池涼亭並題詠留念！`,
        choices: [
          { title: "【開門烹茶延客共辦園林詩會】以清雅門風結交天下文壇名流", meta: "100% 免費 · 聲望 +4、清譽 +4、文才 +2、藝才 +2、隨機名士好感 +4", prob: 100, action: "evt_hol_gpa_host" },
          { title: "【請畫師繪製《世家園林圖》贈予朝中故舊】借雅畫傳揚門閥氣韻", meta: "100% 免費 · 政績 +4、聲望 +4、朝廷忌憚 -3、後宅和睦 +4", prob: 100, action: "evt_hol_gpa_paint" },
          { title: "【婉謝外客僅邀正側室與子嗣園中賞景小酌】獨享清淨天倫之樂", meta: "100% 免費 · 在世子嗣親情 +4、正側室好感 +4、後宅和睦 +4、健康 +3", prob: 100, action: "evt_hol_gpa_open" }
        ]
      },
      {
        id: "evt_hol_home_banquet_rumor", category: "hol", tone: "crisis",
        reqCond: () => ((state.colleagueBanquetsDone || 0) >= 1 || (state.homeBanquetAffairs || 0) >= 1) && (effOff >= 1 || state.colleagueBanquetMonth === state.date.year * 100 + state.date.month),
        title: "花廳秘事風聲 · 坊間竊議府中夜宴",
        cg: CG_BANNERS.corrupt_banquet,
        desc: `茶樓酒肆間忽傳出幾句風言風語，暗指${state.clanName}近日在府中頻頻大設同僚夜宴、酒酣耳熱恐有不合禮法之私情或結黨營私之嫌，亟待家主妥善平息！`,
        choices: [
          { title: "【耗銀 75 兩託茶肆說書人改頌貴族禮賢佳話】花銀疏通市井口風，立時止息流言", meta: "耗銀 75 · 100% 清譽 +4、聲望 +3、朝廷忌憚 -4、後宅和睦 +3", prob: 100, costSilver: 75, action: "evt_hol_hbr_bribe" },
          { title: "【於朝堂坦蕩上書自陳宴客公心反擊造謠者】以理服人震懾政敵暗箭", meta: `勝算 ${witProb}% · 免費 · 成功清譽 +4、政績 +4、聲望 +4、忌憚 -4；未果則清譽 -3、忌憚 +5`, prob: witProb, action: "evt_hol_hbr_dignity" },
          { title: "【申飭府中僕役嚴守門禁並暫收宴風】內斂韜光，不予市井長舌置評", meta: "100% 免費 · 定力 +4、後宅和睦 +3、清譽 -2（零銀耗）", prob: 100, action: "evt_hol_hbr_discipline" }
        ]
      },
      {
        id: "evt_hol_drunk_official_gift", category: "hol", tone: "blessing",
        reqCond: () => (state.colleagueBanquetsDone || 0) >= 1 && (effOff >= 1 || state.colleagueBanquetMonth === state.date.year * 100 + state.date.month),
        title: "宿醉同僚晨謝 · 遣僕厚贈書畫佳釀",
        cg: CG_BANNERS.other_official,
        desc: `昨日應邀赴宴的朝中同僚酒醒後深感款待之情難忘，今晨特遣心腹管家送來一匣名貴字畫、會稽老酒與謝儀銀封，字裡行間更暗許日後朝議必為${state.clanName}鼎力美言！`,
        choices: [
          { title: "【欣然笑納謝儀並回帖互致同寅之誼】實惠與人情兼得，厚實公庫", meta: "100% 免費 · 收銀 +165 兩、政績 +4、聲望 +3、同僚好感 +4", prob: 100, action: "evt_hol_dog_accept" },
          { title: "【僅留字畫退回銀封以彰清流君子之交】廉潔拒賄反令同僚愈發敬重", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_dog_return" },
          { title: "【將佳釀珍果分賞府中正側室、子嗣與門客】闔府同沾官場喜氣", meta: "100% 免費 · 在世子嗣親情 +4、正側室好感 +4、門客好感 +4、後宅和睦 +4", prob: 100, action: "evt_hol_dog_share" }
        ]
      },
      {
        id: "evt_hol_western_merchant_haggle", category: "hol", tone: "tradeoff",
        reqCond: () => state.shops.length >= 1 || (state.winesBrewedDone || 0) >= 1,
        title: "西域胡商叩門 · 珍寶美酒討價還價",
        cg: CG_BANNERS.market,
        desc: `一支來自西域的駝隊商旅滿載琉璃、香料與駿馬入城，領隊胡商慕${state.clanName}商譽而來，欲與你當面就一批緊俏奇貨與陳年佳釀討價還價！`,
        choices: [
          { title: "【憑過人商才與胡商唇槍舌劍壓價轉售】以談判手腕賺取豐厚匯差並練商略", meta: `勝算 ${comProb}% · 免費 · 成功淨賺 +210 兩、商才 +2、聲望 +3；議價未諧仍得商才 +1、聲望 +5`, prob: comProb, action: "evt_hol_wmh_haggle" },
          { title: "【耗銀 95 兩一口價包下西域奇珍轉贈名門】以稀世胡珍廣結朝野權貴", meta: "耗銀 95 · 100% 聲望 +4、隨機名士好感 +4、獲得「羊脂白玉珮」×1", prob: 100, costSilver: 95, action: "evt_hol_wmh_buy" },
          { title: "【以自家陳糧 15 擔換購胡商緊俏貨銀】以物易物免耗現銀，互利共贏", meta: "需糧草≥15 · 100% 零銀耗 · 換得白銀 +145 兩、商才 +2、清譽 +4", prob: 100, action: "evt_hol_wmh_trade" }
        ]
      },
      {
        id: "evt_hol_match_contest_challenger", category: "hol", tone: "blessing",
        reqCond: () => !p.pregnancy && (state.children.some(c => isHomeKid(c) && c.age >= 16 && (!c.spouseName || c.spouseWidowed)) || ((state.matchContestsDone || 0) >= 1 && (!isPureHead(state) || spousePool.length === 0))),
        title: "名門公子慕名踢館 · 擂台招親風雲起",
        cg: CG_BANNERS.clan_summit,
        desc: `郡城高臺之上綵旗獵獵，幾位出身不凡的九州世家俊彥聞${state.clanName}風姿與家學盛名而來，當眾遞上詩箋與武帖，欲在擂台一較高下以求佳緣！`,
        choices: [
          { title: "【親自或遣族賢登台以武會友切磋弓馬】以硬實力折服群雄，揚我將門威風", meta: `勝算 ${marProb}% · 免費 · 成功軍功 +4、聲望 +4、武藝 +2、名門好感 +4；惜敗仍得武藝 +1、聲望 +5`, prob: marProb, action: "evt_hol_mcc_duel" },
          { title: "【設飛花令詩賦擂台考校群英才學】文采壓場贏得海內清流交口稱譽", meta: `勝算 ${litProb}% · 免費 · 成功聲望 +4、清譽 +4、文才 +2、藝才 +2；平手仍得文才 +1、清譽 +4`, prob: litProb, action: "evt_hol_mcc_poem" },
          { title: "【以禮相待設茶席廣納諸公子為座上賓】不爭一時勝負而廣結九州俊彥", meta: "100% 免費 · 聲望 +4、情意 +4、名門才俊好感 +4、後宅和睦 +4", prob: 100, action: "evt_hol_mcc_welcome" }
        ]
      },
      {
        id: "evt_hol_private_prison_plea", category: "hol", tone: "crisis",
        reqCond: () => (Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 4 || (p.nobilityRank || 0) >= 1) && accessibleClans.some(c => c.allied || c.bloodPact || (c.relation || 0) >= 20),
        title: "豪門私獄急報 · 友族遣使求情撤案",
        cg: CG_BANNERS.other_official,
        desc: `一名交好世家的心腹急匆匆叩門求見：其族中子弟遭藩鎮權貴羅織罪名關入府中私獄，懇請${state.clanName}看在同盟情分上出面為其求情撤案或設法營救！`,
        choices: [
          { title: "【以朝廷法度上書替其據理求情撤案】循正途仗義執言，既救友族又博清望", meta: `勝算 ${lawProb}% · 免費 · 成功友族關係 +4、聲望 +4、清譽 +4、謝銀 +140 兩；未獲准仍得清譽 +3`, prob: lawProb, action: "evt_hol_ppp_intervene" },
          { title: "【遣護院與死士趁夜潛入私獄劫人脫險】雷霆手段以武相救，然恐惹朝廷猜忌", meta: `勝算 ${marProb}% · 免費 · 成功友族關係 +4、軍功 +4、謝銀 +200 兩（忌憚 +3）；受阻則健康 -4、忌憚 +4`, prob: marProb, action: "evt_hol_ppp_rescue" },
          { title: "【以「不可干預私獄」為由婉拒求情】明哲保身避開藩鎮鋒芒，固守家門安穩", meta: "100% 免費 · 朝廷忌憚 -3、定力 +4（友族關係 -4）", prob: 100, action: "evt_hol_ppp_refuse" }
        ]
      },
      {
        id: "evt_hol_teahouse_retainer_offer", category: "hol", tone: "blessing",
        reqCond: () => (state.teahouseVisitsDone || 0) >= 1 || state.shops.some(s => s.typeId === "shop_tea"),
        title: "茶肆知音 · 寒門英才免費自薦入幕",
        cg: CG_BANNERS.teahouse_salon,
        desc: `於城中清風茶肆品茗論道之際，鄰座一名氣度不凡的寒門名士聽聞${state.clanName}仁厚雅量與家主談吐，竟離席拱手長揖：願分文不取拜入府中充當門客，助你整飭商鋪或輔佐朝務！`,
        choices: [
          { title: "【欣然延請入府為門客（滿員則改以厚禮結交）】免費納賢壯大府中幕僚班底", meta: "100% 免費 · 免費收得一名在世未仕名士為門客（滿員改獲謝銀 +95 兩）、好感 +4、聲望 +3", prob: 100, action: "evt_hol_tro_recruit" },
          { title: "【慨贈 55 兩科考盤纏 · 勉其入仕報國】不拘其於私府，反以禮相送博取清流美名", meta: "耗銀 55 · 100% 聲望 +4、清譽 +4、政績 +4、名士好感 +4", prob: 100, costSilver: 55, action: "evt_hol_tro_sponsor" },
          { title: "【把茶盡歡論天下大勢 · 約為紅塵清交】不涉雇傭而以知己相待，談古論今大有進益", meta: "100% 免費 · 文才 +2、計謀 +2、聲望 +3、心情 +4", prob: 100, action: "evt_hol_tro_chat" }
        ]
      },
      {
        id: "evt_hol_memorial_counter_storm", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 5,
        title: "奏疏掀浪 · 權貴黨羽聯名反彈劾",
        cg: CG_BANNERS.court,
        desc: `你近日於朝堂上呈的鐵面奏疏觸動了京中權貴與藩鎮黨羽的利益！幾名御史黨徒竟趁早朝聯名上表反咬${state.clanName}「結黨專權、僭越禮制」，滿殿朝臣一時鴉雀無聲，皆望向你如何接招！`,
        choices: [
          { title: "【當殿宣讀實證律條 · 條分縷析反將一軍】憑過人法度與口才於御前折服群奸", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、聲望 +4、清譽 +4、朝廷忌憚 -4；未竟仍持風骨，忌憚 +4、心情 -4`, prob: lawProb, action: "evt_hol_mcs_debate" },
          { title: "【密聯絡交好名門與朝堂同寅聯署聲援】以縱橫之術結網自保並反壓敵黨", meta: `勝算 ${witProb}% · 免費 · 成功權勢 +4、政績 +4、忌憚 -4、友族關係 +4；遇阻失聲望 -3`, prob: witProb, action: "evt_hol_mcs_ally" },
          { title: "【備禮 95 兩疏通中書門下省留中不發】花銀息事寧人，平穩度過朝堂風波", meta: "耗銀 95 · 100% 穩妥化解 · 朝廷忌憚 -4、政績 +4、定力 +3", prob: 100, costSilver: 95, action: "evt_hol_mcs_bribe" }
        ]
      },
      {
        id: "evt_hol_house_tenant_dispute", category: "hol", tone: "tradeoff",
        reqCond: () => (state.houses || 0) >= 1,
        title: "民居租戶急稟 · 寒窗舉子欠租求寬限",
        cg: CG_BANNERS.mansion_courtyard,
        desc: `名下城中民居的管事回稟：西巷小院租住的一位寒門舉子因家鄉遭兵燹斷了盤纏，已欠下兩月房租，此刻正忐忑登門奉上自抄古籍，懇求${state.clanName}寬限幾月待春闈放榜再行補齊！`,
        choices: [
          { title: "【慨然免除半年房租並贈筆墨助其趕考】以仁義結交潛力寒士，清名傳遍坊市", meta: "100% 免費 · 清譽 +4、聲望 +4、文才 +1、結識清流名士好感 +4", prob: 100, action: "evt_hol_htd_waive" },
          { title: "【依契書寬限十日照章核算欠租】恩威並施維護產業規矩，確保租金入庫", meta: `勝算 ${comProb}% · 免費 · 成功收回欠租 +115 兩、商才 +2；強催惹議清譽 -3、仍收 +55 兩`, prob: comProb, action: "evt_hol_htd_collect" },
          { title: "【延請其於府中私塾／書肆抄校典籍抵租】既解寒士燃眉之急，又為家族添得實益", meta: "100% 免費 · 淨益 +75 兩、文才 +2、清譽 +3、聲望 +3", prob: 100, action: "evt_hol_htd_hire" }
        ]
      },
      {
        id: "evt_hol_horse_market_rare", category: "hol", tone: "blessing",
        reqCond: () => !p.pregnancy && ((state.clanHorsesOwned || 0) >= 1 || (p.nobilityRank || 0) >= 1 || state.resources.silver >= 300),
        title: "西域馬販秘獻神駒 · 千里汗血馬擇主",
        cg: CG_BANNERS.chaos,
        desc: `一名牽著赤鬃駿馬的西域老馬販悄然來到${state.clanName}側門求見：他自涼州戰火中護出一匹日行千里的汗血烈駒，因耳聞貴府善待名馬且武威顯赫，特來詢問是否願收下這匹神駿！`,
        choices: [
          { title: "【擲銀 110 兩買下並納入家族馬廄馴養】低價撿漏絕世神駒，震動九州軍鎮", meta: "耗銀 110 · 100% 武藝 +3、魅力 +2、軍功 +4、聲望 +4、私兵士氣 +4", prob: 100, costSilver: 110, action: "evt_hol_hmr_buy" },
          { title: "【親自翻身上鞍馴服烈馬 · 以武勇贏得馬販折服贈駒】不花分文憑真本事降服龍駒", meta: `勝算 ${marProb}% · 免費 · 成功免費獲馬 · 武藝 +3、聲望 +4、軍功 +4；墜馬輕擦健康 -4`, prob: marProb, action: "evt_hol_hmr_tame" },
          { title: "【替其引薦京華將門換取中人厚酬】憑人脈轉手生財，穩賺不賠", meta: "100% 免費 · 獲仲介謝銀 +135 兩、商才 +2、將門名士好感 +4", prob: 100, action: "evt_hol_hmr_broker" }
        ]
      },
      {
        id: "evt_hol_refugee_camp_uprising", category: "hol", tone: "crisis",
        reqCond: () => (p.nobilityRank || 0) >= 1 || (state.fief?.troops || 0) >= 40,
        title: "封地流民嘯聚 · 饑荒逼迫欲襲莊倉",
        cg: CG_BANNERS.war,
        desc: `鄰郡連遭兵燹，大批衣衫襤褸的流民湧入你家封地外圍，其中幾名血性漢子因斷糧數日正鼓動眾人趁夜衝搶家族糧倉！管事十萬火急飛馬入府請示如何處置！`,
        choices: [
          { title: "【親赴流民營招撫精壯編入私兵軍營】化亂民為精兵，兼得仁義與武力", meta: `勝算 ${chaProb}% · 免費 · 成功私兵 +25（受上限約束）、士氣 +4、清譽 +4、軍功 +4；說服未成損銀 -70`, prob: chaProb, action: "evt_hol_rcu_enlist" },
          { title: "【即刻開倉撥糧 20 擔施粥安撫流民】以仁政平息饑民怨氣，萬民感戴", meta: "需糧草≥20 · 100% 零銀耗 · 聲望 +4、清譽 +4、農莊添佃、後宅和睦 +4", prob: 100, action: "evt_hol_rcu_relief" },
          { title: "【調動私兵護院列陣強硬驅散嘯聚眾人】以雷霆軍紀護住糧倉，震懾宵小", meta: `勝算 ${marProb}% · 免費 · 成功保糧並獲軍功 +4、威勢 +3（清譽 -4）；交手擦傷健康 -4`, prob: marProb, action: "evt_hol_rcu_suppress" }
        ]
      },
      {
        id: "evt_hol_noble_estate_audit", category: "hol", tone: "tradeoff",
        reqCond: () => (p.nobilityRank || 0) >= 1,
        title: "戶部勘界清丈 · 封邑新闢良田核稅",
        cg: CG_BANNERS.official_prefect,
        desc: `戶部度支使遣清丈官員巡視九州爵位封地，見${state.clanName}封邑近年闢田開湖、阡陌井然，特來核對新墾田畝清冊與歲貢定額，滿府上下皆屏息觀望！`,
        choices: [
          { title: "【據實呈報新闢田冊並按例補貢 80 兩】光明磊落贏得戶部讚譽與朝野清名", meta: "耗銀 80 · 100% 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -4", prob: 100, costSilver: 80, action: "evt_hol_nea_report" },
          { title: "【引《開荒免稅舊詔》據理力爭免徵三年】憑律例典故替封地百姓爭得免稅恩典", meta: `勝算 ${lawProb}% · 免費 · 成功封地免稅省銀 +160 兩、聲望 +4、清譽 +4；未獲准補稅 -65 兩`, prob: lawProb, action: "evt_hol_nea_exempt" },
          { title: "【設席款待清丈官並以「民夫興水利」折抵貢額】圓融周旋兼顧封邑收益與官場人情", meta: `勝算 ${witProb}% · 免費 · 成功折抵收銀 +110 兩、政績 +4、朝官好感 +4；稍費唇舌耗體力 -4`, prob: witProb, action: "evt_hol_nea_banquet" }
        ]
      },
      {
        id: "evt_hol_palace_consort_favor", category: "hol", tone: "blessing",
        reqCond: () => hasActivePalaceConsort || !!state.isRoyalKin,
        title: hasActivePalaceConsort ? "宮中傳旨賜宴 · 君侍承恩厚賞本宗" : "宮中傳旨賜宴 · 皇親恩遇厚賞本宗",
        cg: CG_BANNERS.edict_gate,
        desc: `洛京宮門快馬傳來喜報：天子在御花園品茗賞樂之際龍顏大悅，盛讚${state.clanName}${hasActivePalaceConsort ? "家學清雅、宮中族親侍君得體" : "皇親姻誼素著、家學門庭清雅"}，特降口諭遣內侍齎送御酒錦緞厚賞本宗！`,
        choices: [
          { title: "【叩謝天恩收下御賜內府銀兩與織錦】充實本宗公庫，光耀百年門楣", meta: "100% 免費 · 獲御賞白銀 +220 兩、家族聲望 +4、洛京宗室關係 +4", prob: 100, action: "evt_hol_pcf_silver" },
          { title: "【懇請改賜朝堂考成嘉獎並推恩本宗子弟】化宮廷恩寵為仕途實績與威望", meta: "100% 免費 · 政績 +4、軍功 +4、權勢 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_pcf_merit" },
          { title: "【謙辭重賞並轉捐御賜錦帛賑濟京郊寒民】以克己謙抑防範外戚猜忌，博得滿朝盛讚", meta: "100% 免費 · 清譽 +4、朝廷忌憚 -4、聲望 +4、洛京宗室關係 +4", prob: 100, action: "evt_hol_pcf_humble" }
        ]
      },
      {
        id: "evt_hol_temple_omen_scroll", category: "hol", tone: "tradeoff",
        reqCond: () => (state.templeWorshipsDone || 0) >= 1 || (state.mansion.wen_temple || 0) >= 1 || (state.mansion.wu_temple || 0) >= 1,
        title: "祠廟古碑顯靈籤 · 雲遊高僧解讖話盛衰",
        cg: CG_BANNERS.ancestral,
        desc: `清晨於文武祠廟焚香灑掃時，一位目光如電的雲遊高僧駐足殿前，望著香爐盤旋不散的青煙與你異瞳靈光低聲道：${state.clanName}氣運正逢轉折之秋，一念慈悲可化劫為福！`,
        choices: [
          { title: "【添香油銀 65 兩請高僧開壇為闔府誦經祈福】求得上上靈籤庇佑闔家康泰", meta: "耗銀 65 · 100% 幸運 +3、清譽 +4、健康 +4、心情 +4、扭轉凶運流年", prob: 100, costSilver: 65, action: "evt_hol_tos_donate" },
          { title: "【邀高僧入書齋以茶代酒參悟興衰之道】以智謀文理推演亂世大勢，大有所悟", meta: `勝算 ${litProb}% · 免費 · 成功文才 +2、計謀 +3、聲望 +4、定力 +4；意境深奧僅增定力 +4`, prob: litProb, action: "evt_hol_tos_ponder" },
          { title: "【淡笑拱手謝過，言「世家興衰全在人事」】不迷信讖緯而專務實業，氣骨剛健", meta: "100% 免費 · 定力 +4、商才 +2、聲望 +3", prob: 100, action: "evt_hol_tos_skeptic" }
        ]
      },
      {
        id: "evt_hol_elixir_cave_rumor", category: "hol", tone: "tradeoff",
        reqCond: () => (state.huntsCompleted || 0) >= 1 || socialTier >= 1,
        title: "丹師古洞奇聞 · 深山秘境傳聞前朝遺丹",
        cg: CG_BANNERS.chaos,
        desc: `城郊採藥老客神秘來報：連日暴雨沖開了崇山深處一處前朝煉丹師封存的石室洞府，據聞裡頭留有玉瓶丹藥與古本醫卷，然山道險峻且已有江湖游俠蠢蠢欲動！`,
        choices: [
          { title: (state.guards || 0) >= 1 ? "【親率護院火把入洞探尋前朝遺丹秘卷】憑武勇搶佔先機，奪得稀世靈藥" : "【親攜火把結伴入洞探尋前朝遺丹秘卷】憑武勇搶佔先機，奪得稀世靈藥", meta: `勝算 ${marProb}% · 免費 · 成功獲「龜齡延壽丹」×1 或「九花玉露丸」×2、銀 +120 兩、聲望 +4；遇機關輕傷健康 -4`, prob: marProb, action: "evt_hol_ecr_explore" },
          { title: "【出銀 75 兩雇請老採藥客與名醫穩妥清探】重金求穩分潤丹藥古籍，不冒身險", meta: "耗銀 75 · 100% 穩獲「九花玉露丸」×2、「紫蘇安胎飲」×1、文才 +2、健康 +4", prob: 100, costSilver: 75, action: "evt_hol_ecr_hire" },
          { title: "【將洞府圖譜轉交郡守衙門以防山匪爭奪生亂】放棄私利換取官府厚譽與清名", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -3", prob: 100, action: "evt_hol_ecr_ignore" }
        ]
      },
      {
        id: "evt_hol_clan_heirloom_custody", category: "hol", tone: "tradeoff",
        reqCond: () => hasWall && hasRebelPref && accessibleClans.some(c => c.allied || c.bloodPact || (c.relation || 0) >= 15),
        title: "亂世託寶 · 友族求寄傳家秘寶於塢堡",
        cg: CG_BANNERS.ancestral,
        desc: `連番烽煙驚動鄰郡，一位與本宗素有往來的世家故友連夜遣心腹趕至門前：對方塢堡正遭潰兵流寇窺伺，懇請暫將一匣先祖遺珍寄藏於${state.clanName}戒備森嚴的府庫中以避兵鋒，願奉厚謝！`,
        choices: [
          { title: "【慨然應允並加派護院嚴密看守】江湖義氣重千金，以塢堡威望庇護友族傳家珍匣", meta: "100% 免費 · 隨機世家友好 +4、家族聲望 +4、清譽 +4、獲謝禮白銀 +110 兩", prob: 100, action: "evt_hol_chc_guard" },
          { title: "【按商行保價規矩收取厚額押倉護寶費】公事公辦既保珍寶周全，亦充實本宗銀庫", meta: `勝算 ${comProb}% · 免費 · 成功收護寶銀 +210 兩、商才 +2、聲望 +3；對方略嫌市儈僅收 +120 兩、友好 -3`, prob: comProb, action: "evt_hol_chc_fee" },
          { title: "【婉辭託寶，惟贈糧道密圖助其速遷】不替外族攬火上身，穩守自家門戶安寧", meta: "100% 免費 · 定力 +4、朝廷忌憚 -5、聲望 +3", prob: 100, action: "evt_hol_chc_decline" }
        ]
      },
      {
        id: "evt_hol_city_shop_bidding", category: "hol", tone: "blessing",
        reqCond: () => effOff >= 6,
        title: "郡城新市競標 · 九州商幫爭奪官劃旺鋪",
        cg: CG_BANNERS.market,
        desc: `本郡新劃商業街市修築甫成，四方富商與鄰郡門閥聞風雲集郡署前爭相遞帖競標旺鋪！市集牙行報稱，此番開市競價熱度遠勝往年，正考驗你主政與理財的權衡手腕。`,
        choices: [
          { title: "【設明標暗投公平競價，契稅盡入公私兩利】兼顧政績清名與銀庫進帳，商賈心服", meta: "100% 免費 · 獲契稅分潤 +185 兩、政績 +4、清譽 +4、聲望 +4", prob: 100, action: "evt_hol_csb_fair" },
          { title: "【暗留兩處臨街黃金旺鋪交由族商低價承租】藉主政之便壯大本宗商號，財源滾滾", meta: `勝算 ${witProb}% · 免費 · 成功收銀 +185 兩、商才 +2、聲望 +3；遭清流非議清譽 -3、忌憚 +4（仍收 +175 兩）`, prob: witProb, action: "evt_hol_csb_reserve" },
          { title: "【減免三成契稅招商引資，惠及寒門小販與行商】藏富於民博取賢良郡守美名", meta: "100% 免費 · 清譽 +4、政績 +4、聲望 +4、朝廷忌憚 -4、商會貢獻 +5", prob: 100, action: "evt_hol_csb_discount" }
        ]
      },
      {
        id: "evt_hol_prison_escape_plot", category: "hol", tone: "crisis",
        reqCond: () => (state.prisoners || []).length >= 1,
        title: "地牢暗潮 · 敵幫死士夜探私獄欲劫囚",
        cg: CG_BANNERS.war,
        desc: `三更梆響，府邸角門忽傳異響——巡夜護院發覺數名蒙面黑衣死士正藉著夜霧翻牆潛向私獄地牢，似欲滅口或劫走府中關押的要犯，刀光已在廊簷下微閃！`,
        choices: [
          { title: "【將計就計張網設伏，生擒夜闖死士】趁黑合圍一網打盡，震懾暗中窺伺的敵手", meta: `勝算 ${marProb}% · 免費 · 成功繳獲贓銀 +165 兩、軍功 +4、聲望 +4、武藝 +2；激戰負傷健康 -4、修牆耗銀 -55 兩`, prob: marProb, action: "evt_hol_pep_ambush" },
          { title: "【立發響箭召郡兵連夜押解要犯移交州府】借朝廷王法化解私怨，穩妥保府平安", meta: "100% 免費 · 政績 +4、清譽 +4、朝廷忌憚 -4、聲望 +4", prob: 100, action: "evt_hol_pep_transfer" },
          { title: "【隔牆喝破幕後主使名號，逼其暗送賠罪銀兩退兵】以智謀反客為主，兵不血刃大賺一筆", meta: `勝算 ${witProb}% · 免費 · 成功對方驚退奉上封口銀 +210 兩、計謀 +2、聲望 +4；未能震懾致死士毀損偏院耗銀 -75 兩`, prob: witProb, action: "evt_hol_pep_deal" }
        ]
      },
      {
        id: "evt_hol_school_master_debate", category: "hol", tone: "blessing",
        reqCond: () => (state.mansion.school || 0) >= 1 || !!(typeof GameEngine !== "undefined" && GameEngine.resolveActiveSchoolMaster ? GameEngine.resolveActiveSchoolMaster(state) : state.clanSchoolMaster),
        title: "杏壇講學論道 · 鄰郡鴻儒登門問學",
        cg: CG_BANNERS.study,
        desc: `晴光灑入書院迴廊，鄰郡幾位德高望重的宿儒聞聽${state.clanName}重視家學、私塾絃誦不絕，特攜孤本經義登門拜訪，願與貴府名師及在學子弟共開杏壇論道之會！`,
        choices: [
          { title: "【掃榻設茶開壇論道，廣邀本郡寒門書生旁聽】文名遠播九州，清望與家學齊飛", meta: "100% 免費 · 家族聲望 +4、清譽 +4、文才 +2、全體適齡子嗣文才 +2", prob: 100, action: "evt_hol_smd_host" },
          { title: "【請宿儒親自點撥族中子嗣策論破題之法】借名家真傳打磨族中科舉種子", meta: "100% 免費 · 全體在世子嗣文才 +3、計謀 +2，家主政績 +4、心情 +4", prob: 100, action: "evt_hol_smd_children" },
          { title: "【備銀 65 兩刊刻講學錄分贈九州書院】著書立言流芳士林，大增仕途底蘊", meta: "耗銀 65 · 100% 家族聲望 +4、清譽 +4、文才 +3、朝廷忌憚 -4", prob: 100, costSilver: 65, action: "evt_hol_smd_donate" }
        ]
      },
      {
        id: "evt_hol_armory_blacksmith_lot", category: "hol", tone: "tradeoff",
        reqCond: () => (state.fief.troops || 0) >= 20 || (p.nobilityRank || 0) >= 1,
        title: "官營鐵匠坊清倉 · 河朔精鋼軍械暗售",
        cg: CG_BANNERS.war,
        desc: `軍鎮換防在即，一名熟識的軍械庫老匠師趁夜遞來密帖：河朔官坊正暗中低價出清一批成色上佳的精鋼陌刀與強弩箭鏃，若能搶先吃下可令私兵戰力暴漲，然恐招御史多疑！`,
        choices: [
          { title: "【擲銀 120 兩連夜買斷精鋼軍械裝備私兵】低價擴充武備，私兵士氣與戰力大振", meta: "耗銀 120 · 100% 私兵士氣 +4、軍功 +4、武藝 +2、聲望 +4（朝廷忌憚 +4）", prob: 100, costSilver: 120, action: "evt_hol_abl_buy" },
          { title: "【親驗火候巧議價，僅收合制護衛短刃與良鐵】精打細算避開違制忌諱，實惠穩妥", meta: `勝算 ${comProb}% · 免費 · 成功轉手生財 +135 兩、商才 +2、軍功 +4；辨鐵失準折損 -45 兩`, prob: comProb, action: "evt_hol_abl_inspect" },
          { title: "【拒絕私購並將走私線索密呈軍鎮都督】明哲保身兼得忠君清名，消除朝廷猜忌", meta: "100% 免費 · 清譽 +4、政績 +4、朝廷忌憚 -4、聲望 +4", prob: 100, action: "evt_hol_abl_report" }
        ]
      },
      {
        id: "evt_hol_garrison_raider_siege", category: "hol", tone: "crisis",
        reqCond: () => hasRebelPref && ((state.fief.troops || 0) >= 40 || !!state.garrisonPrefId),
        title: "流寇夜襲駐地 · 烽火告警私兵迎敵",
        cg: CG_BANNERS.war,
        desc: `暮色四合，急促的竹哨與烽煙驟然劃破夜空！一股流竄過境的悍匪見我族田莊商路豐厚，竟趁夜集結百餘馬賊突襲駐防外營，企圖趁亂劫糧奪銀！`,
        choices: [
          { title: "【憑堅壘強弩正面結陣迎擊，一舉擊潰來犯馬賊】以甲堅兵利痛擊流寇，揚威九州", meta: `勝算 ${marProb}% · 免費 · 成功繳獲賊銀 +190 兩、軍功 +4、聲望 +4、私兵士氣 +4；激戰折損私兵 -8 人、健康 -4`, prob: marProb, action: "evt_hol_grs_defend" },
          { title: "【棄外哨誘敵深入，舉火兩翼合圍斷其歸路】兵法奇謀全殲匪眾，大顯將帥智略", meta: `勝算 ${witProb}% · 免費 · 成功俘獲戰利銀 +220 兩、計謀 +2、軍功 +4、聲望 +4；被識破遭掠糧草 -18 擔、銀 -65 兩`, prob: witProb, action: "evt_hol_grs_ambush" },
          { title: "【備賞軍銀 45 兩固守塢堡，飛報郡兵兩面夾擊】保存實力零戰損，穩健化解危局", meta: "耗銀 45 · 100% 私兵無損 · 政績 +4、定力 +4、聲望 +3", prob: 100, costSilver: 45, action: "evt_hol_grs_parley" }
        ]
      },
      {
        id: "evt_hol_magistrate_petition", category: "hol", tone: "tradeoff",
        reqCond: () => effOff >= 3,
        title: "鳴冤鼓響 · 寒門舉子攔轎狀告豪強侵田",
        cg: CG_BANNERS.official_county,
        desc: `退衙歸府途中，數名滿身塵土的寒門讀書人忽跪伏官道高舉訴狀，泣訴鄉中豪族藉債強佔其祖產田畝，沿途圍觀百姓漸聚，眾目睽睽正望著你如何表態！`,
        choices: [
          { title: "【當街接狀升堂公審，鐵面勒令豪強退田賠罪】不畏權貴申張公道，博得青天美譽", meta: "100% 免費 · 政績 +4、清譽 +4、聲望 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_mp_justice" },
          { title: "【邀雙方入偏廳曉以利害，折價調停息訟止爭】圓融權衡既保百姓田契亦不結死仇", meta: `勝算 ${witProb}% · 免費 · 成功兩造心服獲謝禮 +155 兩、政績 +4、商才 +2；反覆斡旋耗體力 -4`, prob: witProb, action: "evt_hol_mp_settle" },
          { title: "【暗囑幕僚壓下訴狀，轉由豪族備銀私了結案】收籠豪門厚銀與人脈，然損士林清評", meta: "100% 免費 · 獲暗奉謝銀 +210 兩、權勢 +3（清譽 -4、朝廷忌憚 +4）", prob: 100, action: "evt_hol_mp_dismiss" }
        ]
      },
      {
        id: "evt_hol_branch_courier_boom", category: "hol", tone: "blessing",
        reqCond: () => (state.clanBranches || []).length >= 1 || (state.branchTradesDone || 0) >= 1,
        title: "別院飛鴿報價 · 外郡茶絲突現天價缺口",
        cg: CG_BANNERS.market,
        desc: `外郡別院管事連夜飛鴿傳書急報：因鄰境戰事阻斷官道，該郡茶葉錦緞一時奇貨可居、行價飆漲倍餘！若能趁機透過別院倉儲火速調貨，必可大發一筆亂世商財！`,
        choices: [
          { title: "【急撥 80 兩腳銀動員別院車隊連夜搶運出貨】快人一步搶佔暴利窗口，銀庫大豐收", meta: "耗銀 80 · 100% 實收商利 +185 兩（淨賺 +105）、商才 +2、聲望 +4", prob: 100, costSilver: 80, action: "evt_hol_bcb_rush" },
          { title: "【邀友好門閥合船分潤共銷緊俏貨源】獨樂不如眾樂，穩收利潤兼厚結世家商盟", meta: "100% 免費 · 實收分潤 +145 兩、隨機世家友好 +4、商會貢獻 +5、聲望 +4", prob: 100, action: "evt_hol_bcb_share" },
          { title: "【平價開倉穩住市面行情，杜絕奸商哄抬物價】以義商風骨贏取官民與商會盛讚", meta: "100% 免費 · 商會貢獻 +5、清譽 +4、政績 +4、聲望 +4", prob: 100, action: "evt_hol_bcb_hoard" }
        ]
      },
      {
        id: "evt_hol_corrupt_audit_trap", category: "hol", tone: "crisis",
        reqCond: () => effOff >= 5,
        title: "舊案反噬 · 被參豪族聯名上書反咬誣陷",
        cg: CG_BANNERS.other_official,
        desc: `先前辦案得罪的地方貪吏與豪強暗中串聯朝中黨羽，竟連夜遞上黑狀反咬${state.clanName}「私設衙刑、假公濟私」！若不及時反制，仕途考評與門庭清望皆恐受累！`,
        choices: [
          { title: "【呈上鐵證如山之卷宗帳冊於朝堂當面反參】以法理與實證徹底粉碎誣告，反贏聖眷", meta: `勝算 ${lawProb}% · 免費 · 成功徹底反殺誣告 · 政績 +4、清譽 +4、聲望 +4、忌憚 -4；舉證波折暫罰俸 -65 兩`, prob: lawProb, action: "evt_hol_cat_evidence" },
          { title: "【親訪朝堂故舊與清流御史聯名具保澄清】借人脈威望壓下黑狀，化險為夷", meta: `勝算 ${chaProb}% · 免費 · 成功故舊聯名力保 · 權勢 +4、聲望 +4、忌憚 -4；疏通費神耗銀 -75 兩`, prob: chaProb, action: "evt_hol_cat_allies" },
          { title: "【出銀 110 兩請京中中人轉圜銷案平息風波】破財消災免陷黨爭漩渦，穩妥自保", meta: "耗銀 110 · 100% 平安平息誣告 · 定力 +3、政績 +4、朝廷忌憚 -4", prob: 100, costSilver: 110, action: "evt_hol_cat_bribe" }
        ]
      },
      {
        id: "evt_hol_imperial_grain_levy", category: "hol", tone: "tradeoff",
        reqCond: () => (socialTier >= 2 || effOff >= 1 || (p.nobilityRank || 0) >= 1) && (state.farms.length >= 1 || state.resources.grain >= 45),
        title: "聖旨籌糧 · 禁軍出征急調本郡軍糧",
        cg: CG_BANNERS.edict_gate,
        desc: `洛京傳旨使者策馬直抵門庭：朝廷大軍平叛在即、前線軍糧告急，聖上聽聞${state.clanName}田莊豐實，特下旨命本宗籌措軍糧支援皇家禁軍！`,
        choices: [
          { title: "【慨然開倉上繳軍糧 30 擔報效社稷】傾力勤王贏得龍顏大悅，軍功與聖眷雙收", meta: "需糧草≥30 · 100% 零銀耗 · 軍功 +4、政績 +4、聲望 +4、洛京宗室關係 +4、忌憚 -4", prob: 100, action: "evt_hol_igl_full" },
          { title: "【以銀代糧急奉軍餉 95 兩協辦糧草】保住倉中口糧又全臣子本分，穩妥體面", meta: "耗銀 95 · 100% 軍功 +4、政績 +4、聲望 +4、朝廷忌憚 -4", prob: 100, costSilver: 95, action: "evt_hol_igl_half" },
          { title: "【上表陳明本郡收成尚薄，懇請減免緩徵】憑詞鋒博取寬限保庫存，惟恐聖上略生不悅", meta: `勝算 ${witProb}% · 免費 · 成功獲准免徵且得體察民情清譽 +3；未准遭斥聲望 -3、忌憚 +3`, prob: witProb, action: "evt_hol_igl_delay" }
        ]
      },
      {
        id: "evt_hol_wandering_alchemist", category: "hol", tone: "blessing",
        reqCond: () => (state.medicinesCraftedDone || 0) >= 1 || (state.mansion.warm_spring || 0) >= 1 || state.farms.length >= 1,
        title: "遊方丹師訪藥廬 · 秘傳古方切磋煉丹",
        cg: CG_BANNERS.spring,
        desc: `一位白鬚道骨的遊方老丹師循著藥香來到${state.clanName}門前，見貴府藥圃泉水清冽，欣然願於藥廬盤桓三日，將幾味失傳古藥方傾囊相授！`,
        choices: [
          { title: "【掃榻留宿三日，親隨老丹師研習炮製古法】學得奇術兼獲成藥入庫，受益無窮", meta: "100% 免費 · 獲「金瘡玉露膏」×2、「紫蘇安胎飲」×1、文才 +2、健康 +4、聲望 +3", prob: 100, action: "evt_hol_wa_learn" },
          { title: "【奉藥金 70 兩求購其隨身秘藏的珍稀丹丸】低價收羅名貴成藥充實家族藥庫", meta: "耗銀 70 · 100% 獲「麒麟送子湯」×1、「合歡醉春散」×2、「醉仙桃花釀」×2", prob: 100, costSilver: 70, action: "evt_hol_wa_buy" },
          { title: "【贈上等糧米與路銀送行，請其為本宗賜福題匾】結善緣積福德，清名氣運雙旺", meta: "100% 免費 · 幸運 +3、清譽 +4、心情 +4、聲望 +4", prob: 100, action: "evt_hol_wa_gift" }
        ]
      },
      {
        id: "evt_hol_frontier_supply_ambush", category: "hol", tone: "crisis",
        reqCond: () => hasRebelPref && ((state.warSupportsDone || 0) >= 1 || (state.fief.troops || 0) >= 40),
        title: "運糧官道遇伏 · 叛軍遊騎企圖火燒輜重",
        cg: CG_BANNERS.war,
        desc: `我族協助官軍押運軍糧的車隊行至峽谷官道時，山坡林間忽射下漫天火箭！數十名叛軍輕騎呼嘯衝下，意圖焚毀輜重斷絕前線補給！`,
        choices: [
          { title: "【親率私兵護衛迎面衝鋒，殺散叛軍遊騎】浴血保糧大破敵騎，立下顯赫戰功", meta: `勝算 ${marProb}% · 免費 · 成功軍功 +4、繳獲賞銀 +175 兩、聲望 +4、武藝 +2；遇創健康 -4、私兵 -6`, prob: marProb, action: "evt_hol_fsa_charge" },
          { title: "【棄空車誘敵搶掠，主力繞後火攻反圍遊騎】以奇計全保軍糧並反殲來犯之敵", meta: `勝算 ${witProb}% · 免費 · 成功軍功 +4、計謀 +2、賞銀 +195 兩、聲望 +4；識破失糧 -15 擔`, prob: witProb, action: "evt_hol_fsa_decoy" },
          { title: "【耗應急賞銀 55 兩就地結車陣死守待援】穩健護住全部輜重直至官軍趕來解圍", meta: "耗銀 55 · 100% 軍糧無損 · 軍功 +4、政績 +4、定力 +4、聲望 +4", prob: 100, costSilver: 55, action: "evt_hol_fsa_fortify" }
        ]
      },
      {
        id: "evt_hol_bodyguard_assassin", category: "hol", tone: "crisis",
        reqCond: () => !!activeBg || (state.guards || 0) >= 1,
        title: "長街暗箭 · 敵族刺客狙殺家主、親衛挺身護駕",
        cg: CG_BANNERS.chaos,
        desc: `薄暮回府行經杏花坊轉角，屋脊驟然射下三支淬毒冷箭！${activeBg ? `貼身親衛「${activeBg.name}」` : "隨行護院"}電光火石間拔刃格開冷箭並大喝護駕，數名蒙面刺客已持短刃撲下！`,
        choices: [
          { title: "【與親衛並肩反殺刺客，當街立威震懾宵小】以武勇反客為主生擒或擊斃刺客", meta: `勝算 ${marProb}% · 免費 · 成功繳獲贓銀 +155 兩、軍功 +4、聲望 +4、武藝 +2；激戰負傷健康 -4`, prob: marProb, action: "evt_hol_ba_counter" },
          { title: "【命親衛斷後活捉領頭刺客，拷問幕後黑手】追查暗殺線索與仇敵暗帳", meta: `勝算 ${witProb}% · 免費 · 成功得血仇線索 +1（若已雪仇則政績 +4）、計謀 +2、聲望 +4；刺客服毒逃逸心情 -4`, prob: witProb, action: "evt_hol_ba_capture" },
          { title: "【護駕急撤並鳴鑼招喚巡城金吾衛緝兇】平安脫身免冒鋒鏑，順勢借官府查辦", meta: "100% 免費 · 毫髮無傷 · 定力 +3、政績 +4、朝廷忌憚 -3", prob: 100, action: "evt_hol_ba_evade" }
        ]
      },
      {
        id: "evt_hol_capping_envoys", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 1 && state.children.some(c => isHomeKid(c) && !!c.courtesyName),
        title: "名門賀冠 · 九州世家遣使齊贈賀儀與名帖",
        cg: CG_BANNERS.clan_summit,
        desc: `聞聽${state.clanName}家風嚴謹、子弟及冠成材且門庭禮樂鼎盛，鄰近數家望族特遣執事奉上金玉賀儀與詩箋，登門慶賀並探詢今後聯宗往來之意！`,
        choices: [
          { title: hasHall ? "【耗銀 70 兩大開宗祠宴席回禮款待諸使】以名門氣度大展門風，博取九州盛讚" : "【耗銀 70 兩於正堂設宴回禮款待諸使】以名門氣度大展門風，博取九州盛讚", meta: "耗銀 70 · 100% 實收賀儀折銀 +195 兩（淨賺 +125）、隨機世家友好 +4、聲望 +4、後宅和睦 +4", prob: 100, costSilver: 70, action: "evt_hol_ce_banquet" },
          { title: "【依禮收下名帖賀儀並以自家墨寶回贈】不卑不亢清雅得體，名利兼收", meta: "100% 免費 · 收賀銀 +135 兩、聲望 +4、文才 +2、清譽 +3", prob: 100, action: "evt_hol_ce_accept" },
          { title: "【將各族賀禮全數轉捐本郡義學與寒門書生】仁厚義舉傳遍士林，清望大振", meta: "100% 免費 · 清譽 +4、聲望 +4、政績 +4、朝廷忌憚 -4", prob: 100, action: "evt_hol_ce_charity" }
        ]
      },
      {
        id: "evt_hol_inlaw_clan_feast", category: "hol", tone: "tradeoff",
        reqCond: () => state.children.some(c => c.alive && !c.expelled && !!c.marriedClanId && !c.spouseWidowed) || accessibleClans.some(c => c.allied || c.bloodPact),
        title: "親家聯宗議事 · 姻親望族邀共謀亂世商政大局",
        cg: CG_BANNERS.clan_summit,
        desc: `與本宗結有姻親或盟約的世家大族密遣族老赴府議事：眼下諸藩動向未明，親家願與${state.clanName}合資開闢新商路，或於朝堂聯名舉薦互為奧援！`,
        choices: [
          { title: "【合資 90 兩與親家共拓跨郡茶鹽大商號】姻親同心合股分紅，商財滾滾而來", meta: "耗銀 90 · 100% 首期分紅實收 +175 兩（淨賺 +85）、商才 +2、商會貢獻 +5、親家友好 +4", prob: 100, costSilver: 90, action: "evt_hol_icf_joint" },
          { title: "【於朝堂與親家互遞保薦摺、共築清流聲勢】借聯姻之力鞏固仕途與門閥權勢", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、權勢 +4、聲望 +4、親家友好 +4；遭敵黨微彈清譽 -4`, prob: lawProb, action: "evt_hol_icf_court" },
          { title: "【僅敘兒孫家常、婉拒過度捆綁以防禍福相連】亂世守拙明哲保身，細水長流", meta: "100% 免費 · 定力 +4、朝廷忌憚 -3、後宅和睦 +4、聲望 +3", prob: 100, action: "evt_hol_icf_cautious" }
        ]
      },
      {
        id: "evt_hol_tomb_robbers", category: "hol", tone: "crisis",
        reqCond: () => (state.clanTombs || []).length >= 1 || (state.funeralsHeldDone || 0) >= 1,
        title: "祖塋夜警 · 摸金校尉潛入宗族墓園盜掘碑林",
        cg: CG_BANNERS.ancestral_tomb,
        desc: `守陵老僕連夜策馬奔回報訊：三更時分有一夥手持洛陽鏟的摸金賊潛入${state.clanName}祖塋松林，竟企圖盜掘先人神道碑與陪葬明器，全族聞訊無不震怒！`,
        choices: [
          { title: "【率親衛與武藝護院夜伏松林，生擒摸金賊首】親手雪恥護全祖塋，震懾四方宵小", meta: `勝算 ${marProb}% · 免費 · 成功繳獲賊贓 +165 兩、軍功 +4、聲望 +4、武藝 +2；夜戰受創健康 -4`, prob: marProb, action: "evt_hol_tr_ambush" },
          { title: "【繪像行文郡衙並聯名九州世家通緝盜墓賊】以禮法輿論大張撻伐，借官府雷霆緝兇", meta: `勝算 ${lawProb}% · 免費 · 成功清譽 +4、政績 +4、聲望 +4、忌憚 -3；賊逃未獲心情 -4`, prob: lawProb, action: "evt_hol_tr_litigate" },
          { title: "【耗銀 60 兩重築祖塋石牆並增派守陵莊丁】固若金湯永絕後患，先靈安穩無擾", meta: "耗銀 60 · 100% 祖塋無損 · 風水 +1（上限內）或聲望 +4、清譽 +4、和睦 +4", prob: 100, costSilver: 60, action: "evt_hol_tr_fortify" }
        ]
      },
      {
        id: "evt_hol_ally_call_arms", category: "hol", tone: "tradeoff",
        reqCond: () => accessibleClans.some(c => c.allied || c.bloodPact || (c.relation || 0) >= 35),
        title: "盟族急書借兵 · 友族遭流寇圍莊馳函求援",
        cg: CG_BANNERS.war,
        desc: `與我族交好的望族遣親信連夜飛騎送來蠟丸急書：大批亂世流寇突襲其郊外莊園，該族守備吃緊，懇請${state.clanName}念在同盟之誼火速發兵或籌糧解圍！`,
        choices: [
          { title: "【急調府中精銳星夜馳援友族，合擊破寇】雪中送炭結下過命交情，威震九州諸閥", meta: `勝算 ${marProb}% · 免費 · 成功友族關係 +4、厚謝禮銀 +210 兩、軍功 +4、聲望 +4；苦戰健康 -4、私兵 -5`, prob: marProb, action: "evt_hol_aca_march" },
          { title: "【籌銀 85 兩雇募義勇並備乾糧馳援解圍】不折損本宗私兵而盡盟友之義，穩妥圓滿", meta: "耗銀 85 · 100% 實收謝禮 +145 兩（淨賺 +60）、友族關係 +4、清譽 +4、聲望 +4", prob: 100, costSilver: 85, action: "evt_hol_aca_supplies" },
          { title: "【稱本郡亦有匪警婉拒出兵，僅修書慰問】亂世先保自家根基，謹慎避戰", meta: "100% 免費 · 兵力無損 · 定力 +3，然該友族心寒關係 -4、清譽 -4", prob: 100, action: "evt_hol_aca_decline" }
        ]
      },
      {
        id: "evt_hol_epitaph_master", category: "hol", tone: "blessing",
        reqCond: () => (state.mansion?.ancestral_hall || 0) >= 1 || (state.funeralsHeldDone || 0) >= 1,
        title: "文壇巨擘過境 · 當代大儒願為先祖親題墓誌神道碑",
        cg: CG_BANNERS.study,
        desc: `名動九州的當代文章宗師遊歷路過本郡，聽聞${state.clanName}孤門中興、慎終追遠仁孝可風，竟主動遣門生遞帖，願親撰千字神道碑文與墓誌銘傳諸後世！`,
        choices: [
          { title: "【備潤筆禮銀 75 兩盛筵恭請大儒揮毫刻碑】名文配名門流芳百世，全族書香大振", meta: "耗銀 75 · 100% 聲望 +4、清譽 +4、家主文才 +3、全體在世子嗣文才 +2、和睦 +4", prob: 100, costSilver: 75, action: "evt_hol_em_feast" },
          { title: "【邀大儒品茶論經，以真才實學折服免潤筆】清雅論道以文會友，名利雙收", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、文才 +2、藝才 +2；平手仍獲聲望 +3、文才 +1`, prob: witProb, action: "evt_hol_em_poetry" },
          { title: "【誠邀大儒順道赴家族私塾開壇講學半日】惠澤闔府幼嗣學業，清譽遠播", meta: "100% 免費 · 聲望 +4、清譽 +4、全體在世子嗣文才與計謀各 +2", prob: 100, action: "evt_hol_em_donate" }
        ]
      },
      {
        id: "evt_hol_imperial_vacancy", category: "hol", tone: "blessing",
        reqCond: () => Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 5 || (p.nobilityRank || 0) >= 2 || !!state.isRoyalKin,
        title: "朝闕虛席 · 聖上垂詢世家可有堪當重任者舉薦",
        cg: CG_BANNERS.court,
        desc: `早朝散班之際，吏部尚書傳達御旨：京畿與江淮尚有數處清要官缺待補，天子素聞${state.clanName}家學淵源、門生遍布九州，特允你密摺舉薦堪當大任之才！`,
        choices: [
          { title: "【舉賢不避親，力薦府中俊彥與清流門生補缺】壯大本宗朝堂聲勢與門生故吏網絡", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、權勢 +4、聲望 +4、出師文生 +1；未蒙採納仍得清譽 +4`, prob: lawProb, action: "evt_hol_iv_merit" },
          { title: "【耗銀 60 兩順水推舟舉薦友好世家子弟結下深誼】博取友族重謝並築跨族政商同盟", meta: "耗銀 60 · 100% 實收友族厚禮 +140 兩（淨賺 +80）、隨機世家友好 +4、聲望 +4、權勢 +3", prob: 100, costSilver: 60, action: "evt_hol_iv_ally" },
          { title: "【謙稱不敢專擅用人之權，請聖上乾綱獨斷】急流守拙大消帝王猜忌，清流齊讚", meta: "100% 免費 · 清譽 +4、朝廷忌憚 -4、定力 +4、聲望 +3", prob: 100, action: "evt_hol_iv_humble" }
        ]
      },
      {
        id: "evt_hol_garden_snow_feast", category: "hol", tone: "blessing",
        reqCond: () => state.date.season === "冬" && ((state.mansion?.garden || 0) >= 1 || (state.mansion?.stage_hall || 0) >= 1 || (state.seasonalPartiesDone || 0) >= 1),
        title: "踏雪尋梅雅集 · 九州名士慕名齊赴本府宴會閣",
        cg: CG_BANNERS.garden_banquet,
        desc: `府中園林花木正盛，數名九州聞名的詩畫名士與風雅公子攜琴載酒慕名登門，願與${state.clanName}於水榭亭台共開一場流芳文壇的風雅盛會！`,
        choices: [
          { title: "【耗銀 70 兩開爐溫酒大辦九州詩畫雅宴】高朋滿座名士揮毫贈畫，名利雙收", meta: "耗銀 70 · 100% 賓客墨寶折銀 +160 兩（淨賺 +90）、文才 +2、藝才 +2、聲望 +4、和睦 +4", prob: 100, costSilver: 70, action: "evt_hol_gsf_grand" },
          { title: "【以即席聯句奪魁折服四座名士，風華絕代】不費分文憑才貌贏得滿堂喝采", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、文才 +2、魅力 +2；平手仍獲聲望 +3、心情 +4`, prob: witProb, action: "evt_hol_gsf_verse" },
          { title: "【婉謝外客改設暖閣私家團圓席，與正側室子嗣共賞】家宅溫馨細水長流", meta: "100% 免費 · 全體正側室與在世子嗣好感 +4、和睦 +4、心情 +5、情意 +4", prob: 100, action: "evt_hol_gsf_family" }
        ]
      },
      {
        id: "evt_hol_disciple_scandal", category: "hol", tone: "crisis",
        reqCond: () => ((state.graduatedLitDisciples || 0) + (state.graduatedMarDisciples || 0)) >= 1 || (state.hereditaryOfficesDone || 0) >= 1 || state.children.some(c => isClanKid(c) && c.recommendedOffice),
        title: "門生捲入黨爭 · 外任故吏遭政敵彈劾連累本宗",
        cg: CG_BANNERS.other_official,
        desc: `一名出身本宗門下、外放州縣的門生故吏近日在查稅時得罪權貴黨羽，反遭對方御史羅織罪名彈劾，連帶著朝中亦有風言影射${state.clanName}御下不嚴！`,
        choices: [
          { title: "【親撰辯疏於朝堂據理力爭，力保門生清白】護短明志令九州門生歸心效死", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、權勢 +4、聲望 +4、清譽 +3；落敗忌憚 +3、心情 -4`, prob: lawProb, action: "evt_hol_ds_defend" },
          { title: "【耗銀 95 兩暗中疏通都察院息事寧人並調離漩渦】化險為夷保住門生與本宗顏面", meta: "耗銀 95 · 100% 平安化解風波 · 定力 +3、聲望 +3、隨機世家友好 +4", prob: 100, costSilver: 95, action: "evt_hol_ds_mediate" },
          { title: "【大義滅親主動劃清界線並請朝廷依法嚴辦】即時止損換取天子信任，然失門生之心", meta: "100% 免費 · 清譽 +4、朝廷忌憚 -4，然權勢 -4", prob: 100, action: "evt_hol_ds_distance" }
        ]
      },
      {
        id: "evt_hol_imperial_procurement", category: "hol", tone: "blessing",
        reqCond: () => state.farms.length >= 1 && curSeason === "秋",
        title: "朝廷秋糧官採急令 · 諸郡世家競標直供大單",
        cg: CG_BANNERS.farm_harvest,
        desc: `轉運使司快馬下達急令：北方邊鎮秋防將至，特向本郡殷實世家溢價急採新穀與桑麻，凡如期足額交付者皆賜軍功政績與官採金字憑證！`,
        choices: [
          { title: "【撥出精糧 18 擔搶先接下邊鎮官採急單】以充足存糧博取朝廷重賞與高價折銀", meta: "需糧≥18 · 100% 實收銀 +165 兩、軍功 +4、聲望 +4、清譽 +4（存糧不足則改抽銀助運）", prob: 100, action: "evt_hol_ip_deliver" },
          { title: "【耗銀 65 兩精選莊園上等貢茶與良種並呈】以極品成色博取轉運使特等嘉許", meta: "耗銀 65 · 100% 實收賞銀 +145 兩（淨賺 +80）、政績 +4、商才 +2、聲望 +4", prob: 100, costSilver: 65, action: "evt_hol_ip_quality" },
          { title: "【婉謝官採保留存糧自守，防備亂世荒年】寧留餘糧在手以安闔府上下", meta: "100% 免費 · 粗糧 +12 擔、定力 +3、後宅和睦 +3", prob: 100, action: "evt_hol_ip_decline" }
        ]
      },
      {
        id: "evt_hol_canal_smugglers", category: "hol", tone: "crisis",
        reqCond: () => state.shops.length >= 1 || (state.clanBranches || []).length >= 1 || (state.caravansCompleted || 0) >= 1,
        title: "運河渡口漕幫索稅 · 水路商船受阻停泊",
        cg: CG_BANNERS.canal_caravan,
        desc: `一隊載滿綢緞與藥材的${state.clanName}運河商船行至石橋閘口時，忽遭地方漕幫頭目帶數十水手橫船截道，藉口水閘修繕強索重額「過江茶水銀」！`,
        choices: [
          { title: "【調遣府中親衛與鏢師硬闖閘口震懾漕幫】以雷霆武力立威，令水路宵小聞風讓道", meta: `勝算 ${marProb}% · 免費 · 成功繳獲賠禮銀 +150 兩、軍功 +4、聲望 +4；衝突受損銀 -55 兩、健康 -4`, prob: marProb, action: "evt_hol_cs_escort" },
          { title: "【憑九州商會名帖登船與漕幫總舵主談判議和】以商道規矩折服對方免去苛索", meta: `勝算 ${comProb}% · 免費 · 成功免稅通行並獲商利 +115 兩、商才 +2、聲望 +3；議價不成付銀 -50 兩`, prob: comProb, action: "evt_hol_cs_negotiate" },
          { title: "【耗銀 60 兩付清過江費並簽訂常年水道平安契】破財消災換取日後水路暢通", meta: "耗銀 60 · 100% 商貨安抵回收 +95 兩（淨賺 +35）、商會貢獻 +4、定力 +4", prob: 100, costSilver: 60, action: "evt_hol_cs_reroute" }
        ]
      },
      {
        id: "evt_hol_shadow_intercept", category: "hol", tone: "tradeoff",
        reqCond: () => state.npcs.some(n => isFreeLive(n) && !isBloodFeud(n) && !n.pregnancy && n.isRetainer && n.retainerDuty === "spy"),
        title: "暗樁截獲敵族密信 · 朝堂密檔機鋒權衡",
        cg: CG_BANNERS.other_official,
        desc: `深夜書齋，心腹暗樁悄悄送入一封自酒肆驛卒手中截獲的火漆密信——信中赫然載有九州某強藩望族私通漕運漏稅與圖謀排擠清流的確鑿把柄！`,
        choices: [
          { title: "【具疏密呈御前揭發強閥不法，立功邀賞】以鐵面忠貞贏得天子與清流盛讚", meta: `勝算 ${lawProb}% · 免費 · 成功政績 +4、清譽 +4、聲望 +4、最強敵族威勢 -4；遭反咬忌憚 +3`, prob: lawProb, action: "evt_hol_si_expose" },
          { title: "【暗遣心腹持抄本秘會對方家主，以把柄換取商路讓利】不動聲色榨取實惠銀兩", meta: `勝算 ${witProb}% · 免費 · 成功獲封口讓利銀 +195 兩、計謀 +2、權勢 +3（清譽 -3）；談崩對方關係 -4`, prob: witProb, action: "evt_hol_si_leverage" },
          { title: "【當場焚毀密信不涉朝堂黨爭漩渦】深諳亂世明哲保身之道，守正養晦", meta: "100% 免費 · 朝廷忌憚 -4、定力 +4、清譽 +3、心情 +3", prob: 100, action: "evt_hol_si_burn" }
        ]
      },
      {
        id: "evt_hol_canal_salt_windfall", category: "hol", tone: "blessing",
        reqCond: () => state.shops.length >= 1 || (state.canalFleetsDone || 0) >= 1 || (state.clanMines || []).length >= 1,
        title: "運河官鹽引票開閘 · 淮揚水運暴利商機",
        cg: CG_BANNERS.canal_caravan,
        desc: `兩淮轉運衙門臨時釋出一批官鹽水運引票，南來北往的巨賈聞風雲集運河碼頭！憑${state.clanName}如今的商望與船路人脈，正可搶佔頭籌！`,
        choices: [
          { title: "【籌銀 95 兩獨包頭批官鹽引票沿河疾運】趁市高北銷，賺取驚人漕運厚利", meta: "耗銀 95 · 100% 實收銀 +175 兩（淨賺 +80）、商才 +2、商會貢獻 +4、聲望 +4", prob: 100, costSilver: 95, action: "evt_hol_csw_charter" },
          { title: "【邀友好望族合股分運鹽引，共享水運之利】有錢同賺鞏固九州商盟根基", meta: "100% 免費 · 分紅實收 +145 兩、隨機望族友好 +4、聲望 +4、清譽 +4", prob: 100, action: "evt_hol_csw_share" },
          { title: "【購下平價官鹽轉撥本郡義倉平價惠民】不逐私利而收民心，清流齊聲讚譽", meta: "100% 免費 · 清譽 +4、政績 +4、朝廷忌憚 -4、聲望 +4", prob: 100, action: "evt_hol_csw_donate" }
        ]
      },
      {
        id: "evt_hol_academy_debate_clash", category: "hol", tone: "tradeoff",
        reqCond: () => (state.mansion.school || 0) >= 1 || (state.mansion.library || 0) >= 1 || (state.academyStudiesDone || 0) >= 1,
        title: "白鹿書院南北學派論戰 · 邀家主登壇折衝",
        cg: CG_BANNERS.academy_courtyard,
        desc: `清風拂過白鹿講壇，中原理學大儒與江南經世才子因賦稅與科舉策論激辯不下，書院山長素仰${state.clanName}書香清望，特請你登壇主持公論！`,
        choices: [
          { title: "【親登講壇融貫南北兩派立言折衝】憑真才實學定鼎士林輿論，名動天下書院", meta: `勝算 ${litProb}% · 免費 · 成功文才 +3、清譽 +4、聲望 +4、在府子嗣文才 +2；平局仍得文才 +1、聲望 +3`, prob: litProb, action: "evt_hol_adc_lead" },
          { title: "【出資 65 兩刻板印行雙方論著以廣文脈】慷慨捐資化解紛爭，兼收兩派好感", meta: "耗銀 65 · 100% 聲望 +4、清譽 +4、政績 +4、出師文生 +1（若已建書院）", prob: 100, costSilver: 65, action: "evt_hol_adc_patron" },
          { title: "【謙稱後學旁聽觀摩，不輕捲學派門戶之爭】靜觀其變反得計謀與清靜定力", meta: "100% 免費 · 計謀 +2、定力 +3、心情 +4、聲望 +3", prob: 100, action: "evt_hol_adc_neutral" }
        ]
      },
      {
        id: "evt_hol_hunting_ambush", category: "hol", tone: "crisis",
        reqCond: () => !p.pregnancy && (state.date.season === "秋" || state.date.season === "冬") && ((state.huntsCompleted || 0) >= 1 || (state.fief.troops || 0) >= 30 || (state.guards || 0) >= 2),
        title: "秋獮深山驚遇流寇伏兵 · 獵場血戰突圍",
        cg: CG_BANNERS.hunting_ground,
        desc: `楓林深處忽聞尖銳哨響！一夥潛伏於深山圍場外圍的潰兵流寇見${state.clanName}獵隊人馬鮮衣怒馬，竟拉弓圍攏妄圖劫馬擄人！`,
        choices: [
          { title: "【親率親衛與獵手策馬反衝，一舉擊潰伏寇】血戰揚威奪回賊馬與軍資", meta: `勝算 ${marProb}% · 免費 · 成功繳獲銀 +175 兩、軍功 +4、武藝 +2、聲望 +4；負傷健康 -4、軍功 +3`, prob: marProb, action: "evt_hol_ha_charge" },
          { title: "【借楓林地形布設連弩誘敵，以奇計破陣】兵不血刃重創悍匪並顯統兵智略", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +2、軍功 +4、私兵士氣 +4、聲望 +4；失算折銀 -60 兩`, prob: witProb, action: "evt_hol_ha_ambush" },
          { title: "【鳴響求援鏑箭棄置獵獲全速退回營盤】保全人馬性命為先，不與亡命之徒硬拚", meta: "100% 免費 · 全員平安、定力 +3，微損粗糧 -10 擔、聲望 -3", prob: 100, action: "evt_hol_ha_retreat" }
        ]
      }
    ];

    const romanceEvents = [
      {
        id: "evt_rom_secret_tryst", category: "romance", tone: "crisis",
        reqCond: () => !!unmarriedRom,
        targetNpcId: unmarriedRom ? unmarriedRom.id : null,
        title: "月下私會走漏 · 世家清流非議",
        cg: CG_BANNERS.chamber,
        desc: `昨夜你與「${unmarriedRom ? unmarriedRom.name : "心儀之人"}」於杏花巷月下私會談心，竟被一名好事的文士撞破，今早茶樓裡已傳出風言風語，對家宗族也派人前來探問虛實！`,
        choices: [
          { title: "【坦然護愛明心志】當眾牽住對方手腕大方承認兩情相悅", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、聲望 +3、心情 +4、其宗族關係 +4；失敗清譽 -4、聲望 -4（對方仍感動友誼 +3、愛戀 +5）`, prob: chaProb, action: "evt_rom_tryst_admit" },
          { title: "【打點茶肆平流言】花 75 兩請說書人改口稱為「夜會論詩」", meta: "耗銀 75 · 100% 圓滿化解流言 · 對方友誼 +3、愛戀 +3 · 清譽 +4", prob: 100, costSilver: 75, action: "evt_rom_tryst_cover" },
          { title: "【矢口否認先保清名】淡然撇清關係免惹世家清流閒話", meta: "100% 免費 · 清譽 +3、聲望 +5，然對方心冷友誼 -4、愛戀 -4、心情 -4", prob: 100, action: "evt_rom_tryst_deny" }
        ]
      },
      {
        id: "evt_rom_divorce_plea", category: "romance", tone: "crisis",
        reqCond: () => spousePool.length >= 1 && (minSpouseAff < 65 || curHarmony < 55),
        targetNpcId: lowestPartner ? lowestPartner.id : null,
        title: "青絲未雪恩先冷 · 正側室委屈請離",
        cg: CG_BANNERS.chamber,
        desc: `細雨敲窗，${lowestPartner ? (lowestPartner.isSpouse ? "正室" : "側君") : "枕邊人"}「${lowestPartner ? lowestPartner.name : "伴侶"}」獨坐燈下淚痕未乾，輕聲遞上一紙素箋嘆道：「自入府以來見你日日奔波、冷落院落，我斜倚薰籠坐到明，若君心已淡，不如賜我一紙和離書歸家吧……」`,
        choices: [
          { title: "【擁入懷中剖白深情】摒退僕役相擁徹夜細訴衷腸許以白首", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +5、愛戀 +4、後宅和睦 +4、心情 +4；未哄妥仍損和睦 -4、友誼 -5、愛戀 -3`, prob: chaProb, action: "evt_rom_divorce_coax" },
          { title: "【重修雅院描眉安撫】耗銀 85 兩翻新其花窗小院並親手題畫相贈", meta: "耗銀 85 · 100% 破涕為笑 · 對方友誼 +4、愛戀 +5 · 後宅和睦 +4 · 情意 +4", prob: 100, costSilver: 85, action: "evt_rom_divorce_gift" },
          { title: "【冷淡斥莫使小性子】稱族務繁重無暇哄人，拂袖轉宿書齋", meta: "100% 免費 · 定力 +4，然對方傷心友誼 -4、愛戀 -4、和睦 -4、心情 -4", prob: 100, action: "evt_rom_divorce_cold" }
        ]
      },
      {
        id: "evt_rom_love_rival", category: "romance", tone: "crisis",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 40),
        targetNpcId: topRom ? topRom.id : null,
        title: "權貴情敵攔路 · 爭風吃醋修羅場",
        cg: CG_BANNERS.court,
        desc: `與「${topRom ? topRom.name : "心上人"}」行經長街酒樓時，一名傲慢的藩鎮紈絝公子忽率家丁攔住去路，色眯眯盯著對方姿色才情，竟揚言要強行下聘納作禁臠！`,
        choices: [
          { title: "【挺身對峙護愛侶】跨前一步以武藝或銳辭當街壓服狂徒", meta: `勝算 ${duelProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、聲望 +4、情意 +4；失敗擦傷健康 -4、聲望 -3（對方關切友誼 +3、愛戀 +3）`, prob: duelProb, action: "evt_rom_rival_duel" },
          { title: "【重金包場宣示主權】豪擲 95 兩包下整座畫舫酒樓令情敵顏面掃地", meta: "耗銀 95 · 100% 震懾情敵 · 對方友誼 +5、愛戀 +4 · 聲望 +3 · 心情 +4", prob: 100, costSilver: 95, action: "evt_rom_rival_outbid" },
          { title: "【暫避鋒芒拉人繞道】顧忌對方權勢不願硬碰，匆匆帶人離場", meta: "100% 免費 · 無傷無損，然聲望 -3、對方微覺委屈友誼 -4、愛戀 -4、心情 -4", prob: 100, action: "evt_rom_rival_yield" }
        ]
      },
      {
        id: "evt_rom_elopement_plea", category: "romance", tone: "tradeoff",
        reqCond: () => state.children.some(c => isHomeKid(c) && !c.abductedByNpcId && c.age >= 15 && !c.spouseName),
        title: "兩情相悅私定終身 · 族人叩請成全",
        cg: CG_BANNERS.chamber,
        desc: `府中一名年輕族人與門下才俊日久生情、竟已暗換同心結私定終身！今日二人攜手跪於正堂階下，眼眶微紅懇請家主破除門第偏見，認下這樁良緣！`,
        choices: [
          { title: "【破格成全賜彩禮】撥銀 70 兩為二人操辦婚儀成就佳話", meta: "耗銀 70 · 100% 後宅和睦 +4 · 清譽 +4 · 聲望 +3 · 心情 +4", prob: 100, costSilver: 70, action: "evt_rom_elope_bless" },
          { title: "【出題考校才德再定】親自考較對方人品學識，過關便准入族", meta: `勝算 ${witProb}% · 免費 · 成功得佳婿聲望 +4、和睦 +4、定力 +3；未過關怨聲微起和睦 -4、心情 -3`, prob: witProb, action: "evt_rom_elope_test" },
          { title: "【恪守門第嚴令拆散】以世家聯姻大局為重，喝令二人斷絕往來", meta: "100% 免費 · 聲望 +5、清譽 +4，然府中怨氣深重和睦 -4、心情 -4", prob: 100, action: "evt_rom_elope_forbid" }
        ]
      },
      {
        id: "evt_rom_poetry_fame", category: "romance", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal && (p.stats.lit >= 48 || p.stats.art >= 48 || socialTier >= 1),
        title: "情詩流傳坊間 · 異瞳才俊惹相思",
        cg: CG_BANNERS.court,
        desc: `你隨手題在花箋上的一首婉約情詩不知被誰抄了出去，如今竟紅遍${pref.name}青樓茶肆與名門書齋！無數世家公子爭相傳抄寄贈心上人，更有人重金求見你這位異瞳詩仙！`,
        choices: [
          { title: "【蘭亭設茶以詩會友】順勢雅集回應滿城仰慕結識絕色知音", meta: `勝算 ${chaProb}% · 免費 · 成功結識高魅名流（友誼 +4、愛戀 +4）、聲望 +4、情意 +4、藝才 +2；受擾微累仍得聲望 +4`, prob: chaProb, action: "evt_rom_poem_embrace" },
          { title: "【書肆刊印賺取潤筆】授權書商雕版印行《異瞳風月集》分紅", meta: `勝算 ${comProb}% · 免費 · 成功大賺潤筆銀 +145 兩、藝才 +2（清譽微降 -4）；銷路平平得 +40 兩`, prob: comProb, action: "evt_rom_poem_sell" },
          { title: "【閉門謝客靜守清名】婉拒一切風月邀約專心家學免生桃花債", meta: "100% 免費 · 清譽 +4、定力 +3、文才 +2", prob: 100, action: "evt_rom_poem_lowkey" }
        ]
      },
      {
        id: "evt_rom_jealous_feast", category: "romance", tone: "tradeoff",
        reqCond: () => !isPureHead(state) && romPool.filter(n => (n.romance || 0) >= 45).length >= 2 && (curHarmony < 76 || romPool.slice(0, 2).some(n => (n.romance || 0) < 82)),
        targetNpcId: topRom ? topRom.id : null,
        targetNpcId2: secondRom ? secondRom.id : null,
        title: "花廳醋海修羅場 · 兩位佳人同席爭盞",
        cg: CG_BANNERS.chamber,
        desc: `今日花廳設席偏巧撞了期——「${topRom ? topRom.name : "知己甲"}」與「${secondRom ? secondRom.name : "知己乙"}」同時前來探訪！席間二人笑語溫和卻句句帶刺、互不相讓地替你斟酒夾菜，滿廳醋意暗湧！`,
        choices: [
          { title: "【巧語周旋左右逢源】笑誇二人各擅勝場並親自對敬合歡酒", meta: `勝算 ${chaProb}% · 免費 · 成功二人友誼 +4、愛戀 +4、和睦 +4、情意 +4、心情 +4；說漏嘴反致和睦 -4、二人友誼 -3、愛戀各 -4`, prob: chaProb, action: "evt_rom_feast_balance" },
          { title: "【各贈玉簪一視同仁】當場撥銀 80 兩備下一對羊脂玉簪分贈二人", meta: "耗銀 80 · 100% 笑顏並綻 · 二人友誼 +3、愛戀 +3 · 後宅和睦 +4 · 心情 +4", prob: 100, costSilver: 80, action: "evt_rom_feast_gift" },
          { title: "【偏心獨寵最愛之人】毫不掩飾傾心之意，滿席只牽最愛者之手", meta: `100% 免費 · ${topRom ? topRom.name : "偏愛者"}友誼 +5、愛戀 +4 與情動 +4，然另一人醋怒友誼 -4、愛戀 -4、和睦 -4`, prob: 100, action: "evt_rom_feast_favor" }
        ]
      },
      {
        id: "evt_rom_purple_hairpin", category: "romance", tone: "tradeoff",
        reqCond: () => !!unmarriedRom,
        targetNpcId: unmarriedRom ? unmarriedRom.id : null,
        title: "紫釵為信重逢 · 家族逼婚考驗",
        cg: CG_BANNERS.chamber,
        desc: `忽得密信急報：「${unmarriedRom ? unmarriedRom.name : "心上人"}」家中長輩欲強行逼其與陌生權閥聯姻，對方含淚託僕送來一支定情紫玉釵，只留八字「見釵如見人，盼君定奪」！`,
        choices: [
          { title: "【攜釵闖府當堂搶親】直赴對家門庭憑風采與深情力挽狂瀾", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、聲望 +4、情意 +4、心情 +4；失敗受阻健康 -4、聲望 -3（對方仍感念友誼 +3、愛戀 +3）`, prob: chaProb, action: "evt_rom_pin_rescue" },
          { title: "【備厚禮以正禮壓服】親攜 110 兩聘禮上門說服對家長輩退讓", meta: "耗銀 110 · 100% 圓滿化解逼婚 · 對方友誼 +4、愛戀 +4 · 該世家關係 +4 · 聲望 +3", prob: 100, costSilver: 110, action: "evt_rom_pin_dowry" },
          { title: "【密遞深情長信相約】託人回書安撫對方並立誓功成之日必迎歸", meta: "100% 免費 · 對方友誼 +3、愛戀 +5、定力 +3、文才 +2、心情 -4", prob: 100, action: "evt_rom_pin_letter" }
        ]
      },
      {
        id: "evt_rom_moonlit_visit", category: "romance", tone: "blessing",
        reqCond: () => romPool.length >= 1 && curSeason === "冬",
        targetNpcId: topRom ? topRom.id : null,
        title: "雪夜踏月訪梅 · 知己圍爐添香",
        cg: CG_BANNERS.chamber,
        desc: `寒夜初雪紛飛，門外忽然傳來輕輕叩環聲——竟是「${topRom ? topRom.name : "知己"}」披著狐裘、提著一壺溫熱青梅酒踏雪而來，眉眼沾著細雪笑道：「見窗內燈火未熄，特來陪你喝一杯。」`,
        choices: [
          { title: "【圍爐煮酒徹夜長談】添炭溫酒對雪細訴平生抱負與舊夢", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、心情 +4、情意 +4", prob: 100, action: "evt_rom_moon_drink" },
          { title: "【琴簫合奏鳳求凰】展琴取簫共譜一曲相思雅韻", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、藝才 +3、後宅和睦 +4、心情 +4", prob: 100, action: "evt_rom_moon_qin" },
          { title: "【執傘共步雪廊贈爐】遞上暖手鎏金手爐並肩賞盡庭中寒梅", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、情意 +4、健康 +3、清譽 +5", prob: 100, action: "evt_rom_moon_walk" }
        ]
      },
      {
        id: "evt_rom_sickbed_care", category: "romance", tone: "blessing",
        reqCond: () => romPool.length >= 1,
        targetNpcId: topRom ? topRom.id : null,
        title: "病榻衣不解帶 · 細熬湯藥見真情",
        cg: CG_BANNERS.chamber,
        desc: `近日連日奔波偶感風寒發起低熱，昏沉醒來時，卻見「${topRom ? topRom.name : "心上人"}」正坐在榻邊親手吹涼一碗熱騰騰的藥膳，眼下帶著熬夜的青影，見你睜眼瞬間綻出溫柔笑意。`,
        choices: [
          { title: "【留伴榻畔相依而眠】輕握對方微涼掌心，溫存調養整夜", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、和睦 +4、健康 +4、心情 +4", prob: 100, action: "evt_rom_sick_stay" },
          { title: "【執玉簪替其挽青絲】感念照料之恩，親手替其整理散落長髮", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、情意 +4、文才 +2、心情 +4", prob: 100, action: "evt_rom_sick_herb" },
          { title: "【執手許下白首之約】於病榻低聲立誓此生定不負這番深情", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、情動 +4、定力 +3、聲望 +3", prob: 100, action: "evt_rom_sick_pledge" }
        ]
      },
      {
        id: "evt_rom_homecoming_joy", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "省親團圓佳訊 · 姻親盛讚門庭",
        cg: CG_BANNERS.mansion,
        desc: `吉日良辰，${mainPartner ? `「${mainPartner.name}」本家親族遣使迎請省親團圓` : "已聯姻成家的子嗣攜姻親回門省親"}，對方族中長輩盛讚${state.clanName}待人溫厚、家風清正，特意回贈禮箱慶賀兩姓之好！`,
        choices: [
          { title: "【八抬軟轎盛儀陪行】親自備禮護送省親彰顯無雙寵愛", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、親家世家關係 +4、和睦 +4、聲望 +4、心情 +4", prob: 100, action: "evt_rom_home_escort" },
          { title: "【花廳設席反宴親家】邀請親家過府共聚把酒言歡並收賀禮", meta: "100% 免費 · 聲望 +3、收親家賀銀 +90 兩、和睦 +4、情意 +4", prob: 100, action: "evt_rom_home_feast" },
          { title: "【留居暖閣靜享清閒】謝絕繁文縟節，在府中共度甜蜜二人時光", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +5、情動 +4、心情 +5、體力 +5", prob: 100, action: "evt_rom_home_quiet" }
        ]
      },
      {
        id: "evt_rom_cold_war", category: "romance", tone: "crisis",
        reqCond: () => {
          const cwTarget = mainPartner || topRom;
          return (spousePool.length >= 1 || romPool.some(n => (n.romance || 0) >= 45)) && (curHarmony < 74 || (cwTarget && ((cwTarget.romance || 0) < 80 || (cwTarget.synergy || 0) < 45)));
        },
        targetNpcId: (mainPartner || topRom) ? (mainPartner || topRom).id : null,
        title: "舊箋生隙 · 誤會冷戰風波",
        cg: CG_BANNERS.chamber,
        desc: `案頭一封昔日故人寄來的泛黃詩箋不巧被「${(mainPartner || topRom) ? (mainPartner || topRom).name : "心上人"}」撞見，對方誤以為你舊情難忘，合上信匣垂眸冷淡離去，接連兩日閉門不見！`,
        choices: [
          { title: "【出示舊箋溫言解釋】親赴院中細說當年原委，執手剖白心跡", meta: `勝算 ${chaProb}% · 免費 · 成功冰釋前嫌友誼 +4、愛戀 +4、默契 +4、和睦 +4；解釋未妥仍留芥蒂友誼 -3、愛戀 -4、和睦 -4`, prob: chaProb, action: "evt_rom_cold_explain" },
          { title: "【備點心玉飾登門哄慰】花銀 75 兩親選對方心頭好並題箋賠罪", meta: "耗銀 75 · 100% 轉嗔為喜 · 對方友誼 +4、愛戀 +5、和睦 +4、心情 +4", prob: 100, costSilver: 75, action: "evt_rom_cold_gift" },
          { title: "【暫且冷靜各安院落】覺對方太過多心不肯低頭，先各自靜思幾日", meta: "100% 免費 · 定力 +5，然冷戰傷情友誼 -5、愛戀 -3、和睦 -4、心情 -4", prob: 100, action: "evt_rom_cold_pride" }
        ]
      },
      {
        id: "evt_rom_clan_object", category: "romance", tone: "crisis",
        reqCond: () => !!unmarriedClanRom,
        targetNpcId: unmarriedClanRom ? unmarriedClanRom.id : null,
        title: "門第阻愛 · 對方族老登門反對",
        cg: CG_BANNERS.court,
        desc: `你與「${unmarriedClanRom ? unmarriedClanRom.name : "心上人"}」往來漸密的消息傳回對方宗族，對家一位固執的族老竟親自登門，言辭間嫌棄${state.clanName}歷經戰禍根基尚淺，欲強令子弟與你斷絕往來！`,
        choices: [
          { title: "【據理陳述興族實績】不卑不亢展露才略與治家宏圖折服族老", meta: `勝算 ${witProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、其世家關係 +4、聲望 +3；失敗遭奚落聲望 -3、心情 -4（對方私下安慰友誼 +5、愛戀 +4）`, prob: witProb, action: "evt_rom_obj_prove" },
          { title: "【備厚禮商契彰顯誠意】奉上 100 兩重禮與互市契書打動長輩", meta: "耗銀 100 · 100% 族老點頭認可 · 對方友誼 +4、愛戀 +4、其世家關係 +4、聲望 +3", prob: 100, costSilver: 100, action: "evt_rom_obj_dowry" },
          { title: "【暫時退讓約定低調】先允諾減少明面往來，待功成名就再提親", meta: "100% 免費 · 定力 +3、清譽 +4，然對方黯然友誼 -4、愛戀 -4、心情 -4", prob: 100, action: "evt_rom_obj_stepback" }
        ]
      },
      {
        id: "evt_rom_night_assassin", category: "romance", tone: "crisis",
        reqCond: () => romPool.length >= 1 && state.date.year >= 2,
        targetNpcId: topRom ? topRom.id : null,
        title: "暗巷擋刀 · 危難見真情考驗",
        cg: CG_BANNERS.war,
        desc: `夜歸行經石板暗巷，數名蒙面死士忽自瓦簷撲落揮刀直取要害！危急關頭，「${topRom ? topRom.name : "心上人"}」竟本能拉住你欲以身相擋，刀光映照出兩人眼底的驚悸與牽掛！`,
        choices: [
          { title: "【反身護愛揮刃破敵】一把將對方護入身後迎擊死士，生死與共", meta: `勝算 ${combatProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、默契 +4、情意 +4、聲望 +3；失敗護人負傷健康 -4（對方含淚照料友誼 +4、愛戀 +5）`, prob: combatProb, action: "evt_rom_ass_shield" },
          { title: (state.guards || 0) >= 1 ? "【鳴鏑召護院官兵合圍】速發求援信號並擲銀 85 兩賞巡街武卒解圍" : "【高呼鳴警召巡城官兵合圍】速發求援信號並擲銀 85 兩賞巡街武卒解圍", meta: "耗銀 85 · 100% 雙雙無恙脫險 · 對方友誼 +4、愛戀 +4、聲望 +3、和睦 +4", prob: 100, costSilver: 85, action: "evt_rom_ass_guard" },
          { title: "【十指緊扣借夜霧突圍】無意戀戰，緊握對方掌心熟稔抄近巷脫身", meta: "100% 免費 · 驚險脫險無重傷，對方友誼 +3、愛戀 +5、心情 -3、聲望 -3", prob: 100, action: "evt_rom_ass_flee" }
        ]
      },
      {
        id: "evt_rom_rain_shelter", category: "romance", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal,
        title: "破廟避雨 · 孤燈共裘初動心",
        cg: CG_BANNERS.chamber,
        desc: `行經郊野忽遇傾盆驟雨，你策馬躲入山神古廟避雨，卻見廟中早有一位風姿出眾的公子生起一小堆柴火烤衣，雨幕隔絕塵世，孤燈搖曳間眉目更顯清俊動人。`,
        choices: [
          { title: "【解氅相贈抵足夜談】遞上乾爽狐裘共守柴火，從詩詞聊到亂世身世", meta: `勝算 ${chaProb}% · 免費 · 成功結識／深交名流（友誼 +5、愛戀 +4、默契 +4、情意 +4）；偶有拘謹仍得心情 +3`, prob: chaProb, action: "evt_rom_rain_cloak" },
          { title: "【分餅溫茶克己論道】禮數周全地隔火品茗閒談，進退有度", meta: "100% 免費 · 結識／增進友誼 +3、愛戀 +3、清譽 +3、文才 +2", prob: 100, action: "evt_rom_rain_talk" },
          { title: "【獨坐佛龕靜養閉目】雨歇即刻拱手告辭，不生多餘紅塵牽絆", meta: "100% 免費 · 體力 +5、定力 +3", prob: 100, action: "evt_rom_rain_distant" }
        ]
      },
      {
        id: "evt_rom_portrait_paint", category: "romance", tone: "tradeoff",
        reqCond: () => romPool.length >= 1,
        targetNpcId: topRom ? topRom.id : null,
        title: "丹青描眉 · 畫舫求畫風波",
        cg: CG_BANNERS.chamber,
        desc: `午後晴光照進畫舫軒窗，「${topRom ? topRom.name : "心上人"}」斜倚欄杆微風拂袖美如畫卷。鄰船幾位風雅文士見狀竟起鬨願出重金求一張小像，對方笑望向你等著你拿主意。`,
        choices: [
          { title: "【親自執筆細描眉眼】笑斥旁人莫窺，親手研墨替對方繪製絕色丹青", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +5、愛戀 +4、藝才 +3、情意 +4、心情 +4；筆拙畫歪惹對方輕笑友誼 +5、愛戀 +4`, prob: chaProb, action: "evt_rom_paint_self" },
          { title: "【重金延師繪雙人並蒂圖】花銀 65 兩請丹青聖手合繪二人並肩行樂圖", meta: "耗銀 65 · 100% 傳為風流佳話 · 對方友誼 +4、愛戀 +4、和睦 +4、聲望 +3", prob: 100, costSilver: 65, action: "evt_rom_paint_master" },
          { title: "【婉謝起鬨獨藏心底】拉下竹簾淡笑護住隱私，只留兩人私語時光", meta: "100% 免費 · 對方友誼 +3、愛戀 +5、情動 +4、清譽 +3", prob: 100, action: "evt_rom_paint_keep" }
        ]
      },
      {
        id: "evt_rom_secret_admirer", category: "romance", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal && hasHome && (state.servants || 0) >= 1,
        title: "無名玉匣 · 神秘仰慕者暗贈花箋",
        cg: CG_BANNERS.mansion,
        desc: `清晨門房送來一只雕花沉香木匣，內盛一塊溫潤墨玉與一箋未署名情詩，字字傾慕你的異瞳風姿與治家氣度，卻偏偏未留門牌姓氏，惹得滿府僕役竊竊猜測。`,
        choices: [
          { title: "【循墨香筆跡暗訪尋人】憑文采與細心推斷贈匣人身分並登門回禮", meta: `勝算 ${witProb}% · 免費 · 成功結識傾慕名流（友誼 +4、愛戀 +4）、情意 +4、計謀 +2；線索中斷仍得玉飾折銀 +60`, prob: witProb, action: "evt_rom_adm_trace" },
          { title: "【收玉折銀免生枝節】淡笑收下這番無名仰慕並妥存私庫", meta: "100% 免費 · 銀兩 +105、心情 +4（艷名 +3）", prob: 100, action: "evt_rom_adm_keep" },
          { title: "【原匣奉還明示守節】遣人將玉匣置回門房婉謝，彰顯世家清正門風", meta: "100% 免費 · 清譽 +4、和睦 +4、聲望 +3", prob: 100, action: "evt_rom_adm_return" }
        ]
      },
      {
        id: "evt_rom_courtesan_riddle", category: "romance", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal,
        title: "松竹燈謎 · 清倌設題覓知音",
        cg: CG_BANNERS.court,
        desc: `松竹風月閣今夜懸起百盞走馬宮燈，一位才貌雙絕的清倌於樓頭設下三道高難詩謎，聲稱不看門第財帛，凡能連破三題者即可入雅閣共品新茶、聽其獨奏一曲！`,
        choices: [
          { title: "【提筆揮毫連破三謎】展露世家文采驚艷滿樓賓客，奪得知音之約", meta: `勝算 ${witProb}% · 免費 · 成功結識絕色清倌（友誼 +4、愛戀 +4）、聲望 +3、藝才 +2、情意 +4；偶卡一題仍得文才 +1`, prob: witProb, action: "evt_rom_rid_solve" },
          { title: "【擲銀 70 兩包茶同樂】大度請滿廳雅士共賞絲竹順勢結交風流名士", meta: "耗銀 70 · 100% 結識一名松竹館／雅士人物（友誼 +4、愛戀 +5）、聲望 +3、心情 +4", prob: 100, costSilver: 70, action: "evt_rom_rid_bid" },
          { title: "【靜坐品茗細聽風聞】不爭風頭，趁滿座熱鬧暗中打聽坊間奇聞線索", meta: state.revenge?.resolved ? "100% 免費 · 計謀 +2、心情 +4，並偶得商道情報" : "100% 免費 · 計謀 +2、心情 +4，並偶得血仇線索或商道情報", prob: 100, action: "evt_rom_rid_watch" }
        ]
      },
      {
        id: "evt_rom_spring_blossom", category: "romance", tone: "blessing",
        reqCond: () => !p.pregnancy && romPool.length >= 1 && (!topRom || !topRom.pregnancy) && (state.date.season === "春" || state.date.month === 3 || state.date.month === 4),
        targetNpcId: topRom ? topRom.id : null,
        title: "杏花微雨 · 策馬踏青共折枝",
        cg: CG_BANNERS.mansion,
        desc: `城外十里杏林恰逢花期，微雨洗過青草格外清朗。「${topRom ? topRom.name : "心上人"}」早早牽來兩匹溫馴駿馬在門外相候，笑邀你放下案頭卷宗共赴半日春光。`,
        choices: [
          { title: "【同乘一騎漫遊杏林】收起拘謹共騎一馬，春風拂面衣香鬢影相依", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、默契 +4、情動 +4、心情 +4", prob: 100, action: "evt_rom_blos_ride" },
          { title: "【折枝杏花親簪髮際】採下最嬌嫩的花枝斜插對方髮間，笑語溫存", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、情意 +4、魅力 +2、和睦 +4", prob: 100, action: "evt_rom_blos_hairpin" },
          { title: "【臨溪鋪席對酌青梅】於花雨下攤開詩卷對弈小酌，洗盡塵勞", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、藝才 +2、健康 +4、體力 +5", prob: 100, action: "evt_rom_blos_picnic" }
        ]
      },
      {
        id: "evt_rom_lantern_wish", category: "romance", tone: "blessing",
        reqCond: () => romPool.length >= 1,
        targetNpcId: topRom ? topRom.id : null,
        title: "河燈許願 · 並肩放燈祈白首",
        cg: CG_BANNERS.chamber,
        desc: `夜色溫柔，護城河面星火點點如落銀河。「${topRom ? topRom.name : "心上人"}」親手糊了兩盞精緻的並蒂蓮花燈，在岸邊青石階上輕喚你並肩俯身，將心願寫在燈芯紙箋裡。`,
        choices: [
          { title: "【許願歲歲白首不離】十指相扣輕推蓮燈入水，唯願此生執手相伴", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、情意 +4、心情 +4", prob: 100, action: "evt_rom_wish_love" },
          { title: "【共祈門庭昌盛安康】許願亂世早息、家族血脈綿延，彼此扶持共進", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、聲望 +3、後宅和睦 +4、幸運 +2", prob: 100, action: "evt_rom_wish_clan" },
          { title: "【笑稱秘願湊近留吻】賣個關子不說願望，趁燈影昏黃輕吻對方眉心", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、情動 +4、心情 +5", prob: 100, action: "evt_rom_wish_secret" }
        ]
      },
      {
        id: "evt_rom_anniversary_vow", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1 || romPool.some(n => n.loveToken),
        targetNpcId: annivTarget ? annivTarget.id : null,
        title: "結髮周年 · 紅燭重溫定情夜",
        cg: CG_BANNERS.chamber,
        desc: `光陰荏苒，今日恰逢你與「${annivTarget ? annivTarget.name : "摯愛"}」締結良緣的周年紀念。對方早已暗自點亮龍鳳紅燭、溫好當年同飲的花雕，眉眼間滿是藏不住的溫柔期盼。`,
        choices: [
          { title: "【花廳家宴闔府同賀】小設溫馨家席，與親近族人共慶百年好合", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、後宅和睦 +4、聲望 +3、心情 +4", prob: 100, action: "evt_rom_anniv_banquet" },
          { title: "【暖閣紅燭重斟合巹】摒退僕役相擁耳鬢廝磨，重溫初定終身之夜", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情動 +4、情意 +4", prob: 100, action: "evt_rom_anniv_chamber" },
          { title: "【銘刻信物互贈情箋】親手替定情信物繫上新穗並互贈手書長箋珍藏", meta: "100% 免費 · 伴侶友誼 +5、愛戀 +4、文才 +2、藝才 +2、清譽 +4、和睦 +4", prob: 100, action: "evt_rom_anniv_gift" }
        ]
      },
      {
        id: "evt_mar_inlaw_visit", category: "romance", tone: "crisis",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "親家登門挑剔 · 婚後禮數風波",
        cg: CG_BANNERS.court,
        desc: `${mainPartner ? `${mainPartner.isSpouse ? "正室" : "側君"}「${mainPartner.name}」` : "枕邊人"}的本家長輩今日忽然過府省親，進門便對花廳茶具與排場挑三揀四，明裡暗裡心疼自家子弟委屈，令${mainPartner ? mainPartner.name : "伴侶"}夾在中間既焦急又愧疚！`,
        choices: [
          { title: "【執手迎客溫言折服】當堂握緊伴侶之手細數婚後相扶點滴", meta: `勝算 ${chaProb}% · 免費 · 成功伴侶友誼 +4、愛戀 +4${mainPartnerClan ? `、${mainPartnerClan.name}關係 +4` : ""}、和睦 +4、聲望 +3；失敗遭數落聲望 -3、和睦 -4`, prob: chaProb, action: "evt_mar_inlaw_defend" },
          { title: "【立備珍饈孝敬厚禮】耗銀 85 兩擺開盛席並回贈禮箱掙足顏面", meta: `耗銀 85 · 100% 親家笑逐顏開 · 伴侶友誼 +4、愛戀 +4${mainPartnerClan ? `、${mainPartnerClan.name}關係 +4` : ""}、和睦 +4`, prob: 100, costSilver: 85, action: "evt_mar_inlaw_feast" },
          { title: "【不卑不亢冷淡應付】只守常禮不願曲意逢迎，送走挑剔親家", meta: `100% 免費 · 定力 +3${mainPartnerClan ? `，然${mainPartnerClan.name}關係 -4` : "，然"}伴侶難堪友誼 -4、愛戀 -4、和睦 -4`, prob: 100, action: "evt_mar_inlaw_cold" }
        ]
      },
      {
        id: "evt_mar_consort_rank", category: "romance", tone: "crisis",
        reqCond: () => spousePool.length >= 2 && (curHarmony < 68 || minSpouseAff < 70),
        targetNpcId: mainPartner ? mainPartner.id : null,
        targetNpcId2: secondPartner ? secondPartner.id : null,
        title: "中饋權柄之爭 · 正側室暗起齟齬",
        cg: CG_BANNERS.chamber,
        desc: `府中「${mainPartner ? mainPartner.name : "正室"}」與「${secondPartner ? secondPartner.name : "側君"}」為庫房月例與花廳擺設起了爭執，兩院侍從互相遞話告狀，連案頭青瓷盞都摔裂一隻，後宅登時劍拔弩張！`,
        choices: [
          { title: "【立明晰內宅分司章程】公允劃分中饋總管與花廳雅務各展所長", meta: `勝算 ${witProb}% · 免費 · 成功二人友誼 +4、愛戀 +4、後宅和睦 +4、定力 +3；未平怨氣反損和睦 -4、二人友誼各 -5、愛戀各 -3`, prob: witProb, action: "evt_mar_rank_fair" },
          { title: "【備同等雲錦分院哄慰】花銀 90 兩各贈蜀錦玉飾並溫言安撫", meta: "耗銀 90 · 100% 風波頓平 · 二人友誼 +4、愛戀 +4、後宅和睦 +4、心情 +4", prob: 100, costSilver: 90, action: "evt_mar_rank_gifts" },
          { title: "【重申正室威儀嚴斥側君】以尊卑長幼定規矩，當堂責令側君退讓", meta: "100% 免費 · 聲望 +5、正室友誼 +3、愛戀 +5，然側君委屈友誼 -4、愛戀 -4、後宅和睦 -4", prob: 100, action: "evt_mar_rank_strict" }
        ]
      },
      {
        id: "evt_mar_rumor_neglect", category: "romance", tone: "crisis",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "坊間薄情流言 · 枕邊人夜半獨泣",
        cg: CG_BANNERS.chamber,
        desc: `市井茶肆不知被誰散播流言，誣指你「貴盛易心、漸漸冷落結髮枕邊人」。深夜回房時，竟撞見「${mainPartner ? mainPartner.name : "伴侶"}」獨坐孤燈前拭淚，見你進門又忙強顏歡笑替你捧上熱茶……`,
        choices: [
          { title: "【相擁徹夜攜手巡街破謠】溫存哄慰整夜，次日高調牽手逛遍長街", meta: `勝算 ${chaProb}% · 免費 · 成功伴侶友誼 +4、愛戀 +4、默契 +4、和睦 +4、聲望 +3；風聞猶存仍損聲望 -3（伴侶感念友誼 +3、愛戀 +5）`, prob: chaProb, action: "evt_mar_rumor_vow" },
          { title: "【斥銀查源嚴懲長舌宵小】撥銀 80 兩查出造謠幕後並令其登門謝罪", meta: "耗銀 80 · 100% 徹底洗刷冤名 · 伴侶友誼 +5、愛戀 +4、和睦 +4、清譽 +4", prob: 100, costSilver: 80, action: "evt_mar_rumor_trace" },
          { title: "【淡稱清者自清草草帶過】嫌流言荒唐未加細哄便逕自歇息", meta: "100% 免費 · 體力 +4，然枕邊人寒心友誼 -4、愛戀 -4、和睦 -4、心情 -4", prob: 100, action: "evt_mar_rumor_dismiss" }
        ]
      },
      {
        id: "evt_mar_child_debate", category: "romance", tone: "tradeoff",
        reqCond: () => spousePool.length >= 1 && state.children.some(isHomeKid),
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "教子歧見 · 嚴父慈親夜議家學",
        cg: CG_BANNERS.mansion,
        desc: `燈下檢閱族中異瞳子嗣功課時，「${mainPartner ? mainPartner.name : "伴侶"}」見孩兒指尖磨出墨繭心疼不已，主張寬鬆調養；你卻念及亂世多艱盼子成龍，兩人難得在教子之道上針鋒相對。`,
        choices: [
          { title: "【商定文武勞逸結合新法】細心折衷，上午經史習武、午後琴棋游藝", meta: `勝算 ${witProb}% · 免費 · 成功伴侶友誼 +4、愛戀 +5、和睦 +4、全體子嗣文武藝各 +3；略生分歧仍得和睦 +4`, prob: witProb, action: "evt_mar_edu_blend" },
          { title: "【順應伴侶慈心放假同遊】替孩兒停課三日，合家出遊盡享天倫", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、後宅和睦 +4、心情 +4、全體子嗣好感 +4", prob: 100, action: "evt_mar_edu_spoil" },
          { title: "【堅持嚴格家學督課加練】亂世容不得鬆懈，咬牙督促子嗣精進", meta: "100% 免費 · 全體子嗣文才 +3、計謀 +3、聲望 +5，然伴侶悶氣友誼 -3、愛戀 -4、和睦 -4", prob: 100, action: "evt_mar_edu_strict" }
        ]
      },
      {
        id: "evt_mar_dowry_invest", category: "romance", tone: "tradeoff",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "私房貼補家業 · 伴侶奉匣助周轉",
        cg: CG_BANNERS.mansion,
        desc: `夜深核帳時，「${mainPartner ? mainPartner.name : "伴侶"}」悄然捧出一隻紫檀私房玉匣推到案前，含笑柔聲道：「見你近來操持門庭奔波勞碌，這是我本家留下的體己積蓄，既是一家人便先拿去${hasCommerce ? "周轉商路" : "補貼家用與立業周轉"}吧。」`,
        choices: [
          { title: "【合股聯營紅利全歸伴侶】攜手投入九州行市，明言盈利悉數奉回", meta: `勝算 ${comProb}% · 免費 · 成功大賺銀兩 +165、伴侶友誼 +5、愛戀 +4、默契 +4、商才 +2；市況平平仍得銀 +55、友誼 +3、愛戀 +5`, prob: comProb, action: "evt_mar_inv_partner" },
          { title: "【溫言推回珍護體己銀】笑著替對方合上玉匣：「我怎捨得動你私房」", meta: "100% 免費 · 伴侶感動友誼 +4、愛戀 +4、後宅和睦 +4、清譽 +3、情意 +4", prob: 100, action: "evt_mar_inv_refuse" },
          { title: "【鄭重收下立契雙倍奉還】先解家族周轉之急，親寫字據承諾來日加倍酬謝", meta: "100% 免費 · 即時銀兩 +140、伴侶友誼 +3、愛戀 +3、後宅和睦 +3（定力 +4）", prob: 100, action: "evt_mar_inv_accept" }
        ]
      },
      {
        id: "evt_mar_inlaw_favor", category: "romance", tone: "tradeoff",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "親家託請關照 · 公私兩難抉擇",
        cg: CG_BANNERS.court,
        desc: `「${mainPartner ? mainPartner.name : "伴侶"}」本家一位遠房堂弟欲借${state.clanName}聲望走捷徑謀一樁商道差事，伴侶雖知不合家規，礙於本家親情仍輕聲替其求了半句情。`,
        choices: [
          { title: "【公開考校憑真本事錄用】立下公平試題，過關則錄、不過則婉謝", meta: `勝算 ${witProb}% · 免費 · 成功兩全其美！聲望 +3、清譽 +4、伴侶友誼 +4、愛戀 +4${mainPartnerClan ? `、${mainPartnerClan.name}關係 +4` : ""}；對方落榜微怨${mainPartnerClan ? `${mainPartnerClan.name}關係 -4` : "仍守清譽 +4"}`, prob: witProb, action: "evt_mar_fav_tact" },
          { title: "【念伴侶情面破例開方便】順水推舟給親家留足體面，籠絡姻親人心", meta: `100% 免費 · 伴侶友誼 +4、愛戀 +4${mainPartnerClan ? `、${mainPartnerClan.name}關係 +4` : ""}、和睦 +4，然清譽 -4、忌憚 +4`, prob: 100, action: "evt_mar_fav_grant" },
          { title: "【嚴守清規婉拒並溫言哄伴】不徇私情回絕託請，再親手烹茶安撫伴侶", meta: `100% 免費 · 清譽 +4、聲望 +3、定力 +3，然${mainPartnerClan ? `${mainPartnerClan.name}關係 -4、` : ""}伴侶微嘆友誼 -4、愛戀 -2`, prob: 100, action: "evt_mar_fav_reject" }
        ]
      },
      {
        id: "evt_mar_old_crush", category: "romance", tone: "tradeoff",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "舊日仰慕者重逢 · 伴侶暗吃飛醋",
        cg: CG_BANNERS.chamber,
        desc: `攜「${mainPartner ? mainPartner.name : "伴侶"}」赴花舫茶席時，偏巧重逢昔年曾熱烈仰慕你的風流名士。對方笑語殷勤頻頻敬酒，身旁枕邊人面上端雅從容，寬袖下的指尖卻悄悄攥緊了你的手腕，滿眼醋意翻湧！`,
        choices: [
          { title: "【高調扣指哄醋當眾撒糖】反握伴侶十指低笑「家中醋罈翻啦」", meta: `勝算 ${chaProb}% · 免費 · 成功伴侶耳根通紅友誼 +4、愛戀 +4、情動 +4、和睦 +4、情意 +4；語氣稍頑皮仍得和睦 +3`, prob: chaProb, action: "evt_mar_jeal_tease" },
          { title: "【婉謝敬酒攜伴逛街買甜】立刻起身離席，陪枕邊人漫步長街買糖栗子", meta: "100% 免費 · 伴侶心花怒放友誼 +4、愛戀 +4、後宅和睦 +4、心情 +4", prob: 100, action: "evt_mar_jeal_leave" },
          { title: "【顧全商誼多敘半盞清茶】與舊識談妥一筆門路情報，回府再慢慢哄人", meta: "100% 免費 · 銀兩 +95、商才 +2、聲望 +5，然枕邊人吃醋友誼 -4、愛戀 -4、和睦 -4", prob: 100, action: "evt_mar_jeal_chat" }
        ]
      },
      {
        id: "evt_mar_midnight_soup", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "深夜墨燈暖羹 · 伴侶守候書齋",
        cg: CG_BANNERS.chamber,
        desc: `三更寒露濕階，你獨坐書房核對族務帳冊至眼澀，門扉輕輕一響——竟是「${mainPartner ? mainPartner.name : "伴侶"}」披著大氅親手端來一碗剛熬好的蓮子雪梨溫羹，溫熱掌心輕輕替你揉開緊鎖眉間。`,
        choices: [
          { title: "【拉入懷中共飲溫甜蓮羹】放下狼毫擁緊枕邊人，細謝其無聲守候", meta: "100% 免費 · 伴侶友誼 +5、愛戀 +4、默契 +4、和睦 +4、健康 +4、心情 +4", prob: 100, action: "evt_mar_soup_embrace" },
          { title: "【立即收卷攜手回暖閣歇息】不負關懷當即吹燈同眠，養足精氣神", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +5、和睦 +4、體力 +5、健康 +3", prob: 100, action: "evt_mar_soup_sleep" },
          { title: "【燈下即席題贈定情小詩】蘸墨寫下相伴深情詩箋壓於玉鎮贈伴珍藏", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、情意 +4、文才 +2、藝才 +2", prob: 100, action: "evt_mar_soup_poem" }
        ]
      },
      {
        id: "evt_mar_couple_kitchen", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "煙火小廚 · 並肩親手烹家饌",
        cg: CG_BANNERS.mansion,
        desc: `偷得半日清閒，「${mainPartner ? mainPartner.name : "伴侶"}」興致勃勃支開府中廚子拉你鑽進小灶房。兩人挽起織錦長袖切春筍、試鮮湯，鼻尖沾了點細灰相視大笑，滿院都是最踏實的人間煙火氣。`,
        choices: [
          { title: "【親夾筍尖吹涼餵到唇邊】灶火微暖間打趣餵食，甜意直抵心坎", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、情動 +4、和睦 +4、心情 +5", prob: 100, action: "evt_mar_cook_taste" },
          { title: "【喚來子嗣族人共享家宴】端出雙人親烹佳餚與闔府晚輩同樂", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +5、和睦 +4、聲望 +3，全體在世子嗣好感 +4（無子則體力 +5）", prob: 100, action: "evt_mar_cook_kids" },
          { title: "【石桌開壇對酌陳年桂花釀】趁微風小院舉杯，卸下一切世家枷鎖", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情意 +4、健康 +3", prob: 100, action: "evt_mar_cook_wine" }
        ]
      },
      {
        id: "evt_mar_autumn_retreat", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1 && curSeason === "秋",
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "秋山紅葉別院 · 婚後二度蜜月",
        cg: CG_BANNERS.spring,
        desc: `霜降楓紅，「${mainPartner ? mainPartner.name : "伴侶"}」早已悄悄備妥城郊溫泉別院的車馬與行李，笑吟吟遞來鎏金手爐邀你拋開三日案牘，躲進紅葉溫泉山谷重溫新婚蜜意。`,
        choices: [
          { title: "【溫泉霧暖耳鬢廝磨纏綿】於山莊湯池洗盡風塵，兩人濃情似火", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情動 +4、和睦 +4、健康 +4", prob: 100, action: "evt_mar_ret_spring" },
          { title: "【攜手登高採楓夾入家譜】並肩看遍萬山紅遍，許願共赴十年之約", meta: "100% 免費 · 伴侶友誼 +5、愛戀 +4、聲望 +3、情意 +4、心情 +5", prob: 100, action: "evt_mar_ret_maple" },
          { title: "【古楓樹下封埋十年情書】各寫一封寄予十年後彼此的密箋藏於林間", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、文才 +2、定力 +3、和睦 +4", prob: 100, action: "evt_mar_ret_letter" }
        ]
      },
      // 10 Balanced Sensual & Desire Events (3 crisis + 4 tradeoff + 3 blessing)
      {
        id: "evt_des_aphrodisiac_incense", category: "romance", tone: "crisis",
        reqCond: () => romPool.length >= 1,
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "暗香迷魂 · 暖閣誤燃異域合歡香",
        cg: CG_BANNERS.chamber,
        desc: `${hasServants ? "僕役錯將坊間購來的西域異香餅放入暖閣銅爐！" : "不慎錯將坊間購得的西域異香餅點入室內銅爐！"}甜膩熾熱的異香瞬間瀰漫室中，前來敘話的「${desireTarget ? desireTarget.name : "心上人"}」雙頰緋紅、呼吸驟亂，緊攥著你的衣袖眼波瀲灩微顫，連你自己也覺得血脈僨張、春心難抑！`,
        choices: [
          { title: "【順應情潮擁吻解毒纏綿】摒退僕役落鎖相擁，以炙熱親密共度此劫", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、默契 +4、情動 +4、春心 +4、情意 +4（孕期自動轉輕憐安撫）", prob: 100, action: "evt_des_inc_yield" },
          { title: "【推窗引風冷泉並肩克制】憑定力扶人赴冷泉散去藥氣，強壓慾火", meta: `勝算 ${witProb}% · 免費 · 成功定力 +4、清譽 +4、對方友誼 +4、愛戀 +4、和睦 +4；體力難支健康 -4`, prob: witProb, action: "evt_des_inc_cold" },
          { title: "【急傳坐堂郎中奉清心湯】撥銀 60 兩延醫驅香配醒神湯穩妥化解", meta: "耗銀 60 · 100% 平安清心 · 對方友誼 +3、愛戀 +3、健康 +3、清譽 +3、和睦 +4", prob: 100, costSilver: 60, action: "evt_des_inc_purge" }
        ]
      },
      {
        id: "evt_des_drunk_courtyard", category: "romance", tone: "crisis",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 30),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "醉意迷離 · 假山竹影險遭狂徒輕薄",
        cg: CG_BANNERS.chamber,
        desc: `夜宴散席之際，「${desireTarget ? desireTarget.name : "心上人"}」不勝桃花醇釀醉得衣領微斜、眼尾染紅，獨自於假山竹林吹風醒酒時，竟遭一名好色紈絝攔住去路動手動腳！`,
        choices: [
          { title: "【挺身奪人擁入懷中護歸】寒聲震懾狂徒，將微醺失力的佳人緊擁回閣", meta: `勝算 ${duelProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、情動 +4、春心 +4、聲望 +3、和睦 +4；纏鬥略傷健康 -4`, prob: duelProb, action: "evt_des_drk_rescue" },
          { title: "【重金召護院清場乘輿護送】耗銀 70 兩命護院驅逐登徒子並親送安歇", meta: "耗銀 70 · 100% 滴水不漏 · 對方友誼 +4、愛戀 +4、和睦 +4、聲望 +3、春心 +4", prob: 100, costSilver: 70, action: "evt_des_drk_fend" },
          { title: "【遣僕役遠遠解圍以避瓜田】差人出面送走紈絝並扶對方回院，自己守禮避嫌", meta: "100% 免費 · 清譽 +4、定力 +3，然對方醉中落寞友誼 -3、愛戀 -4、心情 -3", prob: 100, action: "evt_des_drk_guard" }
        ]
      },
      {
        id: "evt_des_jealous_pillow", category: "romance", tone: "crisis",
        reqCond: () => !isPureHead(state) && (spousePool.length >= 2 || (spousePool.length >= 1 && romPool.filter(n => (n.romance || 0) >= 45).length >= 2)) && (curHarmony < 74 || minSpouseAff < 76),
        targetNpcId: desireTarget ? desireTarget.id : null,
        targetNpcId2: secondDesire ? secondDesire.id : null,
        title: "紅帳爭宵 · 醋海掀浪爭奪今夜枕席",
        cg: CG_BANNERS.chamber,
        desc: `三更將近，「${desireTarget ? desireTarget.name : "摯愛"}」與「${secondDesire ? secondDesire.name : "紅塵知己"}」竟不約而同身披輕薄寢衣、各捧暖酒與沉香撞在暖閣門前！兩人四目相對醋火暗燃，雙雙凝望著你追問今宵究竟要留誰共枕！`,
        choices: [
          { title: "【執手軟語哄慰許以分宵】左右逢源吻手安撫，允諾明日專程陪伴平醋海", meta: `勝算 ${chaProb}% · 免費 · 成功二人友誼 +4、愛戀 +4、和睦 +4、春心 +4、情意 +4；未平醋意和睦 -4`, prob: chaProb, action: "evt_des_jel_coax" },
          { title: "【設暖酒雙席笑留徹夜戲春】耗銀 80 兩備佳釀珍果邀二人共飲調笑盡歡", meta: "耗銀 80 · 100% 滿室春色 · 二人友誼 +4、愛戀 +4、情動 +4、春心 +4、情意 +4（清譽微降 -4）", prob: 100, costSilver: 80, action: "evt_des_jel_both" },
          { title: "【正色勸歸獨宿書齋守靜】申明內宅規矩請二人各自回房，獨眠明志", meta: "100% 免費 · 定力 +4、清譽 +4，然二人皆生悶氣友誼 -3、愛戀各 -4、和睦 -4", prob: 100, action: "evt_des_jel_fair" }
        ]
      },
      {
        id: "evt_des_spring_encounter", category: "romance", tone: "tradeoff",
        reqCond: () => romPool.length >= 1,
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "山莊野泉霧氣 · 屏風後撞見寬衣沐浴",
        cg: CG_BANNERS.spring,
        desc: `暮色霧氣繚繞城郊山莊湯池，你循暖香繞過漆金屏風，竟迎面撞見「${desireTarget ? desireTarget.name : "心上人"}」正赤裸雙肩倚在白玉池壁沐浴！水珠順著清瘦鎖骨滑落，四目驟然相撞，池水晃得滿室旖旎。`,
        choices: [
          { title: "【借霧色含笑寬衣共浴溫存】輕鎖木門步入暖池相擁纏吻，共浴溫湯", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +5、愛戀 +4、默契 +4、情動 +4、春心 +4、健康 +3；羞窘避讓清譽 -4`, prob: chaProb, action: "evt_des_spr_join" },
          { title: "【隔屏笑遞暖酒言語撩撥】隔著霧紗遞過熱酒與錦袍，字句曖昧勾人心弦", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、情動 +4、春心 +4、藝才 +1、心情 +4", prob: 100, action: "evt_des_spr_tease" },
          { title: "【紅耳疾步退避親自把門】守禮轉身離去並遣僕擋住閒雜人等護其周全", meta: "100% 免費 · 清譽 +4、定力 +3、對方感念友誼 +3、愛戀 +5、和睦 +3", prob: 100, action: "evt_des_spr_leave" }
        ]
      },
      {
        id: "evt_des_rain_pavilion", category: "romance", tone: "tradeoff",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 28),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "暴雨困閣 · 濕衣貼膚孤男共處一室",
        cg: CG_BANNERS.chamber,
        desc: `傾盆驟雨困住了遊湖歸途，你與「${desireTarget ? desireTarget.name : "心上人"}」雙雙躲入臨水竹閣。被大雨打濕的素白薄衫緊緊貼在修長腰身與鎖骨之上，寒雨淅瀝而炭盆微紅，彼此近在咫尺的微顫吐息令人心跳失序。`,
        choices: [
          { title: "【褪去濕衣相擁貼膚取暖】解帶披被緊擁入懷，唇舌交融驅散一身寒雨", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、情意 +4；微羞輕拒友誼 +3、愛戀 +5`, prob: chaProb, action: "evt_des_rai_warm" },
          { title: "【細心絞髮披氅對火訴心】替對方擰乾長髮披上乾爽大氅，依偎炭火細語", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、和睦 +4、健康 +3、心情 +4、情動 +4", prob: 100, action: "evt_des_rai_dry" },
          { title: "【守禮煮薑茶隔案論時局】克制心緒煮茶驅寒談詩論政，雨歇並肩返城", meta: "100% 免費 · 清譽 +4、文才 +2、計謀 +2、對方友誼 +3、愛戀 +5", prob: 100, action: "evt_des_rai_tea" }
        ]
      },
      {
        id: "evt_des_silk_paint", category: "romance", tone: "tradeoff",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 38),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "丹青寫意 · 密室解帶繪就春宵美人圖",
        cg: CG_BANNERS.chamber,
        desc: `畫室斜陽慵懶，「${desireTarget ? desireTarget.name : "心上人"}」半開玩笑地鬆開一側緋色衣領斜倚羅漢榻，眉眼含勾地問你敢不敢親執狼毫，在密室裡替他寫一幅唯獨二人可賞的半褪羅衫丹青。`,
        choices: [
          { title: "【執筆蘸硃點過鎖骨索吻】假借調色欺身近前，筆尖游走肌膚間順勢深吻", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、藝才 +3、情動 +4、春心 +4、情意 +4；墨漬弄花笑場藝才 +2`, prob: chaProb, action: "evt_des_pnt_pose" },
          { title: "【反客為主解領換卿寫真】笑著反解自己衣帶倚上軟枕，反邀對方執筆描摹", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、艷名 +5、情動 +4、春心 +4、心情 +4", prob: 100, action: "evt_des_pnt_switch" },
          { title: "【改繪端雅對弈圖藏書齋】笑替對方拉好衣襟，改畫一幅清雅雙人品茗圖", meta: "100% 免費 · 藝才 +2、文才 +2、清譽 +4、對方友誼 +3、愛戀 +3、和睦 +4", prob: 100, action: "evt_des_pnt_clothed" }
        ]
      },
      {
        id: "evt_des_courtesan_secret", category: "romance", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal && (socialTier >= 1 || state.resources.silver >= 120),
        title: "松竹閣密室秘戲圖 · 紅塵秘器暗標局",
        cg: CG_BANNERS.chamber,
        desc: `夜探${pref.name}松竹閣後院，一名西域異商正點起紗燈舉辦隱秘暗標，案上陳列著罕見的羊脂暖玉器、前朝孤本房中養生秘術與數瓶催情奇香，座中幾位蒙面世家公子已暗自舉牌角逐。`,
        choices: [
          { title: "【匿名舉牌拍下紅塵奇珍】擲銀 110 兩收得稀罕紅塵秘器與合歡醉春散", meta: "耗銀 110 · 100% 獲未藏秘器 1 件＋合歡醉春散 1 份（全藏改贈良藥＋情意 +4）· 春心 +4", prob: 100, costSilver: 110, action: "evt_des_sec_bid" },
          { title: "【暗翻孤本領悟調情要訣】趁人聲雜沓借光默記古籍房中養生與溫存心法", meta: `勝算 ${witProb}% · 免費 · 成功藝才 +2、魅力 +2、情意 +4、春心 +4；遭察覺清譽 -5`, prob: witProb, action: "evt_des_sec_study" },
          { title: "【清雅守節拂袖徑直離場】不涉紅塵暗標以免落人口實，昂首步出松竹閣", meta: "100% 免費 · 清譽 +4、定力 +3、聲望 +5", prob: 100, action: "evt_des_sec_skip" }
        ]
      },
      {
        id: "evt_des_massage_oil", category: "romance", tone: "blessing",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 38),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "沉香推拿 · 暖玉香油指尖游走解乏",
        cg: CG_BANNERS.chamber,
        desc: `見你連日操勞肩頸僵緊，「${desireTarget ? desireTarget.name : "心上人"}」溫熱了一碟沉水香茶油，輕輕褪下你外袍，沾著暖油的掌心順著肩胛、脊線一路向下揉壓，指腹有意無意擦過腰窩敏感軟肉，惹得你陣陣酥麻輕喘。`,
        choices: [
          { title: "【放任愛撫翻身拉入懷中深吻】順著溫熱滑膩的觸感將人壓回軟榻纏綿調情", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、默契 +4、情動 +4、春心 +4、體力 +5、情意 +4", prob: 100, action: "evt_des_oil_deep" },
          { title: "【笑著反按榻上親替對方推油】禮尚往來替眼前人塗油按揉，掌下旖旎溫存", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、和睦 +4、情動 +4、春心 +4、健康 +4、心情 +4", prob: 100, action: "evt_des_oil_return" },
          { title: "【沉香暖意裡安心小憩養神】任對方柔手舒緩筋骨，美美睡上一覺恢復元氣", meta: "100% 免費 · 健康 +4、體力 +5、對方友誼 +4、愛戀 +4、和睦 +4", prob: 100, action: "evt_des_oil_nap" }
        ]
      },
      {
        id: "evt_des_study_tease", category: "romance", tone: "blessing",
        reqCond: () => romPool.some(n => (n.romance || 0) >= 42),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "書齋磨墨暗撩 · 案前擁腰吻落耳畔",
        cg: CG_BANNERS.study,
        desc: `午後書齋靜謐，你正伏案${hasCommerce ? "核對商路卷宗" : "批閱經史家書"}，替你研墨的「${desireTarget ? desireTarget.name : "心上人"}」忽然俯身繞至椅後，修長手臂滑過腰際緊緊環抱，溫熱唇瓣若有似無地吻上你泛紅耳垂，低笑著問這筆風流帳該怎麼算。`,
        choices: [
          { title: "【擱筆反扣後頸仰頭深吻】任狼毫滾落宣紙暈開墨花，在書齋與之長吻失神", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、情動 +4、春心 +4、情意 +4、心情 +4", prob: 100, action: "evt_des_std_kiss" },
          { title: "【揮袖掃開卷宗抱上書案調情】笑將這撩火之人抱坐黃花梨書案，耳鬢廝磨", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、心情 +5", prob: 100, action: "evt_des_std_desk" },
          { title: "【握腕共書一闋纏綿情詞】笑壓心火執起對方沾墨的手腕，並肩題下定情艷詞", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、文才 +2、藝才 +2、和睦 +4、春心 +4", prob: 100, action: "evt_des_std_poem" }
        ]
      },
      {
        id: "evt_des_wedding_silk", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "紅綾戲春 · 枕畔伴侶親贈薄紗情趣新衣",
        cg: CG_BANNERS.chamber,
        desc: `龍鳳紅燭輕輕跳動，「${mainPartner ? mainPartner.name : "伴侶"}」耳根染紅地捧出一隻雕花漆匣——裡頭竟是特意找蘇杭名匠暗中織就的一對薄如蟬翼的絳紅鮫綃寢衣與鎏金小鈴，眼中閃爍著既害羞又熾熱的期盼。`,
        choices: [
          { title: "【當場換上紅紗倚懷勾人心魄】笑解外衫換上薄透紅綾，令伴侶看得呼吸驟停", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、和睦 +4、情意 +4", prob: 100, action: "evt_des_slk_wear" },
          { title: "【親替羞紅伴侶繫上紅綾金鈴】溫柔哄著為枕邊人試穿新衣，紅燭下細細溫存", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、和睦 +4、魅力 +2", prob: 100, action: "evt_des_slk_tease" },
          { title: "【珍藏朱漆匣中對酌桂花蜜酒】吻過伴侶泛紅眼尾將新衣妥藏，並肩小酌訴深情", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、和睦 +4、健康 +4、心情 +4、情意 +4", prob: 100, action: "evt_des_slk_treasure" }
        ]
      },
      // 10 Balanced Passion, Flirtation, Abduction-Crisis & Pre/Post-Marriage Events (4 crisis + 3 tradeoff + 3 blessing)
      {
        id: "evt_pas_bandit_abduct", category: "romance", tone: "crisis",
        reqCond: () => !p.pregnancy && (p.postpartumRestDays || 0) <= 0 && ((Array.isArray(p.traits) && p.traits.includes("體有異香") && (state.guards || 0) < 5) || ((state.fief.troops || 0) < 120 && (p.nobilityRank || 0) < 4)),
        title: (Array.isArray(p.traits) && p.traits.includes("體有異香")) ? "異香招匪 · 悍匪循香劫輿企圖強擄" : "荒道劫輿 · 悍匪垂涎異瞳美色企圖強擄",
        cg: CG_BANNERS.night_raid,
        desc: (Array.isArray(p.traits) && p.traits.includes("體有異香"))
          ? `車馬行經${pref.name}城郊荒道，山風拂過竟將你衣襟間天生的清幽異香送出數里！數名早就循香埋伏在密林裡的持刀悍匪驟然躍出攔道，匪首貪婪深嗅空中幽芳、盯著你的雙色異瞳狂笑喝令扯繩套人，企圖強擄回寨充作壓寨玩物！`
          : `車馬行經${pref.name}城郊荒道，數名持刀山匪忽自密林躍出攔住去路！匪首見你生就雙色異瞳絕世容顏，頓時目露貪婪淫邪，狂笑著喝令手下扯繩套人，企圖將你強擄回山寨充作壓寨玩物！`,
        choices: [
          { title: "【拔劍血戰斬繩反殺突圍】冷眸一凜親率護衛與暗衛殺出重圍", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +3、聲望 +4、繳獲銀兩 +140${state.revenge?.resolved ? "" : "、偶得血仇線索"}；落敗恐遭單人或多人拖入暗處強辱內射（縱為攻方亦可能受孕）並負傷健康 -4`, prob: combatProb, action: "evt_pas_abd_fight" },
          { title: "【佯作柔弱暗藏金針迷香反制】以美色誘匪首近身再驟然下藥點穴脫困", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +3、艷名 +4、聲望 +3、春心 +4；失手恐遭單人或多人制伏強辱內射（縱為攻方亦可能受孕）並損健康 -4、體力 -4`, prob: witProb, action: "evt_pas_abd_wit" },
          { title: "【放響箭急召知己／玄影馳援】發出密訊呼救或棄銀設餌脫險", meta: "100% 脫險 · 有正側室／關注知己時觸發英雄救美深情擁護（友誼 +4、愛戀 +4、情動 +4、春心 +4）；無援則棄銀或耗體力脫身", prob: 100, action: "evt_pas_abd_rescue" }
        ]
      },
      {
        id: "evt_pas_noble_harass", category: "romance", tone: "crisis",
        reqCond: () => effOff < 5 && (p.nobilityRank || 0) === 0,
        title: "長街調戲 · 豪門紈絝攔路輕薄挑釁",
        cg: CG_BANNERS.market,
        desc: `上燈時分漫步${pref.name}繁華夜市，一名滿身酒氣的豪門紈絝搖著泥金折扇攔住去路，竟大膽伸扇企圖輕挑你下頷，語帶輕佻調戲欲強拉你入畫舫雅間陪飲，引得長街行人紛紛側目！`,
        choices: [
          { title: "【反腕點穴當街掌摑立威】冷笑扣住對方手腕反抽一記響亮耳光斥退狂徒", meta: `勝算 ${duelProb}% · 免費 · 成功聲望 +3、清譽 +4、艷名 +4、心情 +4；推搡略損健康 -4、聲望 -3`, prob: duelProb, action: "evt_pas_har_slap" },
          { title: "【眼波流轉笑語反撩榨銀賠罪】故作嬌媚幾句暗諷令紈絝魂不守舍自掏重銀", meta: `勝算 ${chaProb}% · 免費 · 成功反賺銀兩 +120、艷名 +3、春心 +4、計謀 +2；惹閒話清譽 -3、心情 -3`, prob: chaProb, action: "evt_pas_har_tease" },
          { title: "【擲銀召護院與巡街衙差拿人】花銀 60 兩令衙差將登徒子押赴公堂震懾全街", meta: "耗銀 60 · 100% 體面完勝 · 聲望 +3、清譽 +3、定力 +3", prob: 100, costSilver: 60, action: "evt_pas_har_guard" }
        ]
      },
      {
        id: "evt_pas_forced_banquet", category: "romance", tone: "crisis",
        reqCond: () => (socialTier >= 2 || (p.gauges.allure || 0) >= 55) && effOff < 7 && (p.nobilityRank || 0) < 3,
        title: "權貴夜帖強邀 · 假宴逼婚鎖門試探",
        cg: CG_BANNERS.court,
        desc: `${pref.name}一名手握實權的倨傲權貴遣甲士送來夜宴帖子，名曰${hasCommerce ? "商議商路" : (effOff >= 1 ? "商議公事" : "品茗賞畫")}，入席後卻屏退侍從鎖上軒門，借酒端詳你絕世容顏，竟威逼利誘欲將你強行留宿內院迫作外室禁臠！`,
        choices: [
          { title: "【佯醉套話反握其貪墨把柄】假意應承周旋灌酒，反手握住死穴逼其開門賠禮", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +3、權勢 +4、聲望 +4、忌憚 -4；僵持脫身耗體力 -5、心情 -4`, prob: witProb, action: "evt_pas_frc_outwit" },
          { title: "【亮出匕首與族誓破窗突圍】寧為玉碎不作瓦全，寒刃橫頸震懾宵小殺出別院", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、定力 +4、聲望 +4；衝撞負傷健康 -4`, prob: combatProb, action: "evt_pas_frc_threat" },
          { title: "【重金暗賄管事假傳軍報脫身】塞給門房總管 95 兩假報急務，從容抽身離席", meta: "耗銀 95 · 100% 毫髮無損脫身 · 定力 +3、計謀 +1", prob: 100, costSilver: 95, action: "evt_pas_frc_bribe" }
        ]
      },
      {
        id: "evt_pas_married_tease", category: "romance", tone: "crisis",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "婚後外客輕佻調戲 · 枕邊人醋火暴發",
        cg: CG_BANNERS.court,
        desc: `攜${mainPartner ? `${mainPartner.isSpouse ? "正室" : "側君"}「${mainPartner.name}」` : "伴侶"}赴名門園宴，席間一名不知分寸的外郡客商竟藉遞酒之機輕撫你手背出言調戲！身旁的${mainPartner ? mainPartner.name : "伴侶"}登時眼神驟冷，掌中白玉杯幾乎捏碎，滿身醋火與佔有欲瞬間燃爆！`,
        choices: [
          { title: "【當眾抽手吻落伴侶頰畔宣示主權】笑喚「我家醋罈真酸」並許諾回閣任其折騰", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、情動 +4、春心 +4、和睦 +4、聲望 +3", prob: 100, action: "evt_pas_mrt_kiss" },
          { title: "【挽住伴侶並肩銳辭斥退登徒子】夫婦同心冷言譏諷令輕薄外客當眾無地自容", meta: `勝算 ${witProb}% · 免費 · 成功伴侶友誼 +5、愛戀 +4、聲望 +3、和睦 +4；爭執微失儀聲望 -3（伴侶仍感念友誼 +3、愛戀 +5）`, prob: witProb, action: "evt_pas_mrt_duel" },
          { title: "【顧全顏面溫言打圓場息事寧人】顧忌商誼淡笑帶過未加嚴斥，惹枕邊人暗自生悶氣", meta: "100% 免費 · 清譽 +3、定力 +4，然伴侶醋意難平友誼 -4、愛戀 -4、和睦 -4", prob: 100, action: "evt_pas_mrt_calm" }
        ]
      },
      {
        id: "evt_pas_premar_tent", category: "romance", tone: "tradeoff",
        reqCond: () => spousePool.length === 0 && romPool.length >= 1 && !p.pregnancy,
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "婚前秋獵帳中 · 未婚暗夜借酒試探",
        cg: CG_BANNERS.chamber,
        desc: `尚未成婚的秋山圍獵夜裡，驟雨困住了你與心動對象「${desireTarget ? desireTarget.name : "心上人"}」於同一座錦帳。炭火暖融、烈酒微醺，對方忽地欺身按住你手腕抵落狐裘，眼底暗火翻湧低聲問你婚前可願偷嘗一夕情潮……`,
        choices: [
          { title: "【主動環頸迎吻偷嘗婚前禁果餘韻】拋開矜持任唇舌交纏至氣息凌亂，情難自已", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、情意 +4（清譽 -3）；羞怯止步友誼 +3、愛戀 +3`, prob: chaProb, action: "evt_pas_prm_kiss" },
          { title: "【指尖輕抵唇瓣笑語吊足胃口】貼耳輕吐暖氣許諾待三書六禮明媒正娶再加倍償還", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、情動 +4、春心 +4、清譽 +3、艷名 +4", prob: 100, action: "evt_pas_prm_tease" },
          { title: "【恪守未婚元陽處子之禮隔毯夜談】笑推開微醺之人，守禮對坐論月話心至天明", meta: "100% 免費 · 清譽 +4、定力 +4、對方敬重友誼 +3、愛戀 +5", prob: 100, action: "evt_pas_prm_guard" }
        ]
      },
      {
        id: "evt_pas_secret_affair", category: "romance", tone: "tradeoff",
        reqCond: () => !isPureHead(state) && spousePool.length >= 1 && !!outsideRom,
        targetNpcId: outsideRom ? outsideRom.id : null,
        title: "紅牆偷香 · 非純愛婚後暗閣私會舊識",
        cg: CG_BANNERS.chamber,
        desc: `月色掩映竹牆，府外對你念念不忘的紅塵知己「${outsideRom ? outsideRom.name : "紅塵知己"}」竟冒險將一封薰香密箋塞進你袖口——字字泣血痴纏，只求今夜避開府中正側室耳目，於後園假山暗閣偷得片刻相擁纏吻！`,
        choices: [
          { title: "【避開耳目赴約暗閣偷歡纏綿】明知禁忌卻偏愛這份心跳失序，潛赴竹閣抵死擁吻", meta: `勝算 ${witProb}% · 免費 · 隱秘成功對方友誼 +4、愛戀 +4、情動 +4、春心 +4、情意 +4；風聲走漏和睦 -4、清譽 -4`, prob: witProb, action: "evt_pas_aff_meet" },
          { title: "【回箋寫下曖昧情詞若即若離】既不赴約也不絕情，三言兩語勾得對方魂牽夢縈", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、情動 +4、春心 +4、計謀 +2、艷名 +4", prob: 100, action: "evt_pas_aff_flirt" },
          { title: "【燭火焚箋歸院溫茶守伴】果斷燒掉密箋回歸暖閣陪伴枕邊人，斷絕府外桃花風波", meta: "100% 免費 · 後宅和睦 +4、清譽 +4、正側室友誼 +3、愛戀 +3（外客失落友誼 -3、愛戀 -4）", prob: 100, action: "evt_pas_aff_refuse" }
        ]
      },
      {
        id: "evt_pas_wine_flirt", category: "romance", tone: "tradeoff",
        reqCond: () => romPool.length >= 1,
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "畫舫醉臥 · 紅塵名士借酒輕撩解帶",
        cg: CG_BANNERS.market,
        desc: `秦淮燈火映水，畫舫輕晃。「${desireTarget ? desireTarget.name : "心上人"}」半醉斜倚在朱紅憑几旁，指尖忽然勾住你腰間玉帶流蘇輕輕一扯，將你帶入滿懷酒香之中，眼波瀲灩笑問今宵可願宿在船上不歸府。`,
        choices: [
          { title: "【反客為主壓回畫舫軟榻深吻】笑著反扣對方手腕，在水波搖曳與紗幔間肆意溫存", meta: `勝算 ${chaProb}% · 免費 · 成功對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、心情 +4；船晃笑鬧友誼 +3、愛戀 +3`, prob: chaProb, action: "evt_pas_win_stay" },
          { title: "【豪擲 65 兩點絲竹佳釀對酌調笑】重賞船家清唱助興，醉眼朦朧間耳鬢廝磨暢飲", meta: "耗銀 65 · 100% 風流盡興 · 對方友誼 +4、愛戀 +4、藝才 +2、情動 +4、春心 +4、聲望 +5", prob: 100, costSilver: 65, action: "evt_pas_win_drink" },
          { title: "【淡笑理帶拂袖登岸留餘韻】輕拍對方泛紅臉頰抽身離舟，留下一道令人抓心撓肝的背影", meta: "100% 免費 · 艷名 +5、清譽 +4、定力 +3、對方友誼 +3、愛戀 +5", prob: 100, action: "evt_pas_win_depart" }
        ]
      },
      {
        id: "evt_pas_spring_massage", category: "romance", tone: "blessing",
        reqCond: () => romPool.length >= 1 && (curSeason === "冬" || curSeason === "春"),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "梅雪野泉 · 心上人水下暗勾足尖纏綿",
        cg: CG_BANNERS.spring,
        desc: `山莊白玉湯池水霧蒸騰、紅梅落瓣。對面倚池閉目的「${desireTarget ? desireTarget.name : "心上人"}」竟悄悄在水波掩映下探出修長腳背，順著你小腿緩緩向上游移勾撩，睜眼時滿目狡黠與灼熱暗火！`,
        choices: [
          { title: "【鎖門撈人抵在白玉池壁深吻】不再忍耐直接涉水將撩火之人圈進懷裡濕熱纏吻", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、健康 +4、心情 +4", prob: 100, action: "evt_pas_spm_embrace" },
          { title: "【笑握對方纖細腳踝反手逗弄】反客為主捉住作亂的腳踝在水霧裡細細摩挲至其求饒", meta: "100% 免費 · 對方友誼 +5、愛戀 +4、情動 +4、春心 +4、情意 +4、心情 +4", prob: 100, action: "evt_pas_spm_tease" },
          { title: "【並肩倚池共飲暖酒賞梅聽泉】笑把人拉到身側相依小酌，洗盡連日塵勞", meta: "100% 免費 · 對方友誼 +4、愛戀 +5、健康 +4、體力 +5、和睦 +4", prob: 100, action: "evt_pas_spm_soak" }
        ]
      },
      {
        id: "evt_pas_premar_vow", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length === 0 && romPool.some(n => (n.romance || 0) >= 42),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "未婚偷送貼身玉帶 · 紅燭下先定私心",
        cg: CG_BANNERS.chamber,
        desc: `雖尚未正式下聘完婚，「${desireTarget ? desireTarget.name : "心上人"}」趁夜獨訪暖閣，耳根泛紅地捧出一條親手繡紋的貼身暗香玉帶，輕聲問你可否由他親手替你束在腰間，先將心意悄悄拴住。`,
        choices: [
          { title: "【展開雙臂任其貼身束帶趁機偷吻】感受微顫指尖繞過腰際，忽地低頭吻紅對方耳垂", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、情意 +4、心情 +4", prob: 100, action: "evt_pas_pmv_tie" },
          { title: "【解下自身香囊回繫對方腰間】笑稱禮尚往來，讓彼此體香日夜相伴不離", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、艷名 +4、情動 +4、春心 +4、聲望 +5", prob: 100, action: "evt_pas_pmv_return" },
          { title: "【共飲桂花蜜酒笑許明媒正娶】珍重收禮舉杯立誓，待時機成熟十里紅禮迎入門庭", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、清譽 +4、和睦 +4、心情 +4", prob: 100, action: "evt_pas_pmv_toast" }
        ]
      },
      {
        id: "evt_pas_after_quarrel", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "婚後床頭打架床尾和 · 紅帳撒嬌抵死哄纏",
        cg: CG_BANNERS.chamber,
        desc: `白日裡才為一樁家務小事賭氣冷臉，入夜熄燈後，「${mainPartner ? mainPartner.name : "伴侶"}」卻披著寬鬆半敞的素紗寢衣悄悄鑽進你的雲錦暖被，從身後緊緊摟住你的細腰，溫熱唇瓣輕咬著頸側軟肉含糊撒嬌討饒。`,
        choices: [
          { title: "【笑嘆翻身壓回錦枕熱吻和解】終究心軟，反身將軟糯撒嬌的伴侶吻得氣喘吁吁", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、和睦 +4、心情 +5", prob: 100, action: "evt_pas_qrl_forgive" },
          { title: "【故意板臉索三句情話方賞長吻】捏著伴侶發燙耳尖捉弄到底，惹得紅帳笑喘不斷", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、情動 +4、春心 +4、情意 +4、和睦 +4", prob: 100, action: "evt_pas_qrl_tease" },
          { title: "【輕揉泛紅耳垂相擁說開誤會】笑著替枕邊人掖好暖被，貼耳細語溫存安眠", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、和睦 +4、健康 +4、體力 +5", prob: 100, action: "evt_pas_qrl_cuddle" }
        ]
      },
      // 10 Balanced Chaotic-Era Clan, Kinsman, Retainer & Passion Events (4 crisis + 3 tradeoff + 3 blessing)
      {
        id: "evt_cln_fleeing_beauty", category: "romance", tone: "crisis",
        reqCond: () => hasWall || hasHome,
        title: "烽煙夜叩塢堡 · 落難公子求庇引追兵",
        cg: CG_BANNERS.chaos,
        desc: `五季兵火蔓延，深夜暴雨中忽有一名身著染血素錦、容貌清艷絕倫的流亡世家公子拍響${state.clanName}大門求庇，身後遠處已見叛鎮輕騎火把逼近！收留恐招兵禍，拒之則見死不救。`,
        choices: [
          { title: "【拔劍開門庇護 · 擊退叛鎮追騎】親率護院迎擊追兵，將受驚落難公子護入塢堡", meta: `勝算 ${combatProb}% · 免費 · 成功結識未遇名士（友誼 +4、愛戀 +4、情動 +4）、聲望 +4、武藝 +2；負傷擊退健康 -4`, prob: combatProb, action: "evt_cln_flt_shelter" },
          { title: "【藏人暗室 · 擲銀 75 兩酒肉打發追兵】將落難公子引入書齋密室，備酒銀送走叛軍", meta: "耗銀 75 · 100% 平安庇護 · 結識未遇名士（友誼 +4、愛戀 +4、情動 +4）、計謀 +2、聲望 +3", prob: 100, costSilver: 75, action: "evt_cln_flt_bribe" },
          { title: "【緊閉塢堡門閂 · 贈乾糧指小路離去】亂世保全族為先，遞過包袱助其繞道避禍", meta: "100% 免費無險 · 塢堡安然無虞、定力 +3，然清譽微降 -4", prob: 100, action: "evt_cln_flt_refuse" }
        ]
      },
      {
        id: "evt_cln_child_elopement", category: "romance", tone: "crisis",
        reqCond: () => !!unmarriedAdultChild && (curHarmony < 76 || (unmarriedAdultChild.affinity || 80) < 72),
        targetChildId: unmarriedAdultChild ? unmarriedAdultChild.id : null,
        title: "族中成年子弟私情 · 月下欲與秦淮樂師私奔",
        cg: CG_BANNERS.market,
        desc: `門房深夜急報：年已 ${unmarriedAdultChild ? unmarriedAdultChild.age : 16} 歲的未婚族中子弟「${unmarriedAdultChild ? unmarriedAdultChild.name : "族中俊彥"}」竟瞞著宗祠收拾好包袱，正欲翻牆赴秦淮畫舫與心儀已久的清雅樂師相約私奔！亂世流離在外險象環生，闔府上下頓時炸開了鍋。`,
        choices: [
          { title: "【開明作主 · 撥銀 85 兩明禮迎樂師入府相聚】念及亂世真情難得，成全後輩免其流離", meta: "耗銀 85 · 100% 化解私奔 · 子嗣好感 +4、藝才 +3、後宅和睦 +4、情意 +4、聲望 +3", prob: 100, costSilver: 85, action: "evt_cln_elp_bless" },
          { title: "【攔下長談曉以亂世利害 · 許其緩圖正緣】秉燭深談兵荒險惡，勸服子嗣先立業再論情", meta: `勝算 ${witProb}% · 免費 · 成功折服子嗣（計謀 +3、文才 +2、好感 +4、聲望 +3）；爭執生隙和睦 -4、心情 -4`, prob: witProb, action: "evt_cln_elp_talk" },
          { title: "【嚴申家法閉門思過 · 斷絕風月往來】命護院攔人入祠抄書，絕不容亂世荒唐私奔", meta: "100% 免費 · 守住門風清譽 +4、定力 +3，然子嗣怨懟好感 -4、和睦 -4（嚴明家法減半和睦損耗）", prob: 100, action: "evt_cln_elp_forbid" }
        ]
      },
      {
        id: "evt_cln_retainer_affair", category: "romance", tone: "crisis",
        reqCond: () => !!anyRetainer,
        targetNpcId: anyRetainer ? anyRetainer.id : null,
        title: "門客暖閣暗情 · 傾心敵藩細作險洩機密",
        cg: CG_BANNERS.study,
        desc: `深夜巡查${(state.mansion.library || 0) >= 1 ? "藏書閣外廊" : "書房外廊"}時，竟撞見府中門客「${anyRetainer ? anyRetainer.name : "府中門客"}」正與一名容姿俊艷的敵藩細作在暗燈下低語擁抱！對方原是奉命以色相誘探${state.clanName}商路與防務，卻似也對你家門客動了幾分真情。`,
        choices: [
          { title: "【將計就計 · 策反細作反遞假軍情給敵藩】寬言安撫這對苦命鴛鴦，聯手設局反陰敵藩", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +3、聲望 +4、門客好感 +4、獲銀 +115${state.revenge?.resolved ? "" : "（偶得血仇線索）"}；識破失銀 -65、聲望 -3`, prob: witProb, action: "evt_cln_ret_counter" },
          { title: "【擲銀 80 兩替細作贖身脫籍 · 成全亂世孽緣】暗助對方假死脫身，換得兩人死心塌地效忠", meta: "耗銀 80 · 100% 化敵為友 · 門客好感 +4、和睦 +4、情意 +4、聲望 +3", prob: 100, costSilver: 80, action: "evt_cln_ret_ransom" },
          { title: "【當場逐出細作並依家法申飭門客】鐵面無私絕不留患，立時清查書齋密檔", meta: "100% 免費保住機密 · 清譽 +4、定力 +3，然門客黯然好感 -4、和睦 -3（嚴明家法免降和睦）", prob: 100, action: "evt_cln_ret_punish" }
        ]
      },
      {
        id: "evt_cln_warlord_tribute", category: "romance", tone: "crisis",
        reqCond: () => clanRank >= 3 || (p.nobilityRank || 0) >= 1 || effOff >= 3,
        title: "強藩節度使兵臨城下 · 垂涎族中絕色索要和親納質",
        cg: CG_BANNERS.war,
        desc: `割據鄰郡的驕橫節度使藉口「巡境討逆」陳兵${pref.name}城外，其使者竟傲慢登門傳話：耳聞${state.clanName}滿門風雅俊彥、家主更有異瞳傾城之貌，若肯送出族中美色入幕侍宴和親，便保你族平安無事，否則立時斷糧封城！`,
        choices: [
          { title: "【據塢堡列陣拒辱 · 聯手鄰族亮劍逼退強藩】寧折不彎誓保闔族尊嚴，點兵登城迎戰", meta: `勝算 ${combatProb}% · 免費 · 成功聲望 +4、軍功 +4、武藝 +2、全族和睦 +4；苦戰守城損銀 -75、健康 -4`, prob: combatProb, action: "evt_cln_wld_defy" },
          { title: "【單騎赴宴談笑斡旋 · 以絕色氣度折服節度使】不卑不亢親赴軍帳舌戰利害，反令強藩敬服退兵", meta: `勝算 ${chaProb}% · 免費 · 成功聲望 +4、權勢 +4、艷名 +5、魅力 +2、情意 +4；僵持脫身耗體力 -5、心情 -4`, prob: chaProb, action: "evt_cln_wld_charm" },
          { title: "【備軍糧勞軍銀 110 兩體面換取退兵】寧破財也不折辱族中任何一人名節", meta: "耗銀 110 · 100% 平安保住闔府名節 · 聲望 +3、清譽 +4、和睦 +4", prob: 100, costSilver: 110, action: "evt_cln_wld_pay" }
        ]
      },
      {
        id: "evt_cln_curfew_tryst", category: "romance", tone: "tradeoff",
        reqCond: () => clanRank >= 3 || (state.cadetHouses || []).length >= 1 || !!adultChild,
        title: "亂世宵禁夜巡 · 旁支子弟私會花魁遭扣巡防營",
        cg: CG_BANNERS.market,
        desc: `五季軍管宵禁極嚴，你族一名風流年輕的旁支堂弟竟按捺不住相思，深夜偷偷爬出松竹閣花魁軒窗，被巡夜軍士當場扣住！消息已傳遍半條長街，軍營校尉正等著${state.clanName}家主親自前去領人處置。`,
        choices: [
          { title: "【出銀 70 兩打點軍營贖回族弟並低調掩飾】先將人平安領回府中再私下叮囑", meta: "耗銀 70 · 100% 穩妥領回 · 家族和睦 +4、情意 +4、聲望 +4（清譽微降 -3，嚴明家法免降）", prob: 100, costSilver: 70, action: "evt_cln_crf_bail" },
          { title: "【親赴巡防營引律據理周旋 · 替族弟保全面子】憑世家威望與朝野法度領人回府", meta: `勝算 ${lawProb}% · 免費 · 成功聲望 +3、政績 +3、清譽 +3、和睦 +4；遭軍官譏諷聲望 -3`, prob: lawProb, action: "evt_cln_crf_plead" },
          { title: "【當眾按宗法責罰二十戒尺以正家風】不徇私情嚴懲違禁，展現世家鐵面門規", meta: "100% 免費 · 清譽 +4、聲望 +3、定力 +3（和睦微降 -5，嚴明家法反增 +4）", prob: 100, action: "evt_cln_crf_cane" }
        ]
      },
      {
        id: "evt_cln_consort_rival", category: "romance", tone: "tradeoff",
        reqCond: () => !isPureHead(state) && spousePool.length >= 1,
        targetNpcId: mainPartner ? mainPartner.id : null,
        title: "戰亂故人投奔 · 伴侶昔日傾慕者登門求見",
        cg: CG_BANNERS.chamber,
        desc: `北地戰火迫使一名風度翩翩的落難公子逃奔至此，竟是府中伴侶「${mainPartner ? mainPartner.name : "枕邊伴侶"}」成婚前曾有數面之緣、對其痴心念念不忘的昔日愛慕者！如今對方登門求見敘舊，眼神裡藏不住半分熾熱與不甘，滿屋氣氛頓時微妙暗湧。`,
        choices: [
          { title: "【從容留茶設席 · 當眾牽手宣示恩愛令故人知難而退】大方落座與伴侶十指緊扣，溫柔而篤定", meta: `勝算 ${chaProb}% · 免費 · 成功伴侶友誼 +4、愛戀 +4、默契 +4、和睦 +4、春心 +4、聲望 +3；略生尷尬和睦 -3`, prob: chaProb, action: "evt_cln_cnr_trust" },
          { title: "【借題打趣反挑伴侶醋意 · 夜裡紅帳細細討賞】故意笑誇來客俊雅，激起枕邊人濃烈佔有慾", meta: `勝算 ${witProb}% · 免費 · 成功伴侶友誼 +5、愛戀 +4、情動 +4、春心 +4、情意 +4；醋意翻騰和睦 -4`, prob: witProb, action: "evt_cln_cnr_flirt" },
          { title: "【慨贈盤纏 60 兩妥善安置別院 · 以大度收服人心】不與落難人計較，彰顯名門氣度", meta: "耗銀 60 · 100% 體面圓滿 · 清譽 +4、聲望 +3、伴侶友誼 +4、愛戀 +4、和睦 +4", prob: 100, costSilver: 60, action: "evt_cln_cnr_gift" }
        ]
      },
      {
        id: "evt_cln_pavilion_scandal", category: "romance", tone: "tradeoff",
        reqCond: () => clanRank >= 3 || (state.cadetHouses || []).length >= 1 || !!adultChild,
        title: "松竹閣艷詩風波 · 族中俊彥豪擲千金爭花魁",
        cg: CG_BANNERS.market,
        desc: `城中松竹閣昨夜鬥詩選魁，${state.clanName}一位血氣方剛的旁支公子竟與鄰郡豪族少主為爭奪新晉絕色花魁的「頭夜聽曲帖」當眾填艷詞叫價，滿樓賓客起鬨叫好，一時風流傳聞沸沸揚揚！`,
        choices: [
          { title: "【替族弟拍下頭夜雅席 90 兩 · 壓下豪族威風】既保族人顏面，亦順勢結交絕色花魁", meta: "耗銀 90 · 100% 揚眉吐氣 · 聲望 +3、艷名 +3、情意 +4、結識花魁／樂師友誼 +4、愛戀 +5（清譽微降 -4，嚴明家法減半）", prob: 100, costSilver: 90, action: "evt_cln_pav_buy" },
          { title: "【親自登樓題雅詩一首 · 將風月爭端化作文壇佳話】揮毫壓場折服滿座名流與花魁", meta: `勝算 ${witProb}% · 免費 · 成功文才 +2、藝才 +2、聲望 +4、清譽 +4、魅力 +2；反惹起鬨清譽 -3`, prob: witProb, action: "evt_cln_pav_poem" },
          { title: "【遣護院將風流族弟拎回宗祠抄寫家訓】嚴加管束不許族中子弟流連煙花場所", meta: "100% 免費 · 清譽 +4、定力 +3、聲望 +5（和睦微降 -4，嚴明家法免降）", prob: 100, action: "evt_cln_pav_drag" }
        ]
      },
      {
        id: "evt_cln_siege_warmth", category: "romance", tone: "blessing",
        reqCond: () => romPool.length >= 1 && hasWall && curSeason === "冬" && hasRebelPref,
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "亂世圍城雪夜 · 孤堡紅爐旁炙熱相擁",
        cg: CG_BANNERS.mansion_fortress,
        desc: `城外遠處隱隱傳來藩鎮夜戰的鼓角與流火，大雪封鎖長街，${state.clanName}塢堡高牆內卻銀炭通紅。「${desireTarget ? desireTarget.name : "心上人"}」親自提著暖壺與狐裘推門而入，望著你被爐火映亮的異瞳低聲嘆道：亂世浮沉，唯此刻緊擁懷中之人才是真實。`,
        choices: [
          { title: "【扯過狐裘將人拉入懷中 · 烽火雪夜抵死擁吻取暖】忘卻城外兵戈，在紅爐錦毯間炙熱相擁", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、情動 +4、春心 +4、心情 +5、情意 +4", prob: 100, action: "evt_cln_sgw_kiss" },
          { title: "【與知己同巡塢堡分發熱酒肉湯 · 安定全族人心】並肩披雪慰勞護院與族人，暖意滿堡", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、後宅和睦 +4、私兵士氣 +4、聲望 +3、心情 +4", prob: 100, action: "evt_cln_sgw_feast" },
          { title: "【紅爐前十指相扣許下亂世生死相守之盟】共飲屠蘇暖酒，立誓共度五季風雪白頭", meta: "100% 免費 · 對方友誼 +4、愛戀 +4、默契 +4、和睦 +4、定力 +4、健康 +4", prob: 100, action: "evt_cln_sgw_vow" }
        ]
      },
      {
        id: "evt_cln_wedding_joy", category: "romance", tone: "blessing",
        reqCond: () => hasHall && hasHome && (hasHousehold || romPool.length >= 1 || socialTier >= 1),
        title: "亂世雙喜臨門 · 宗祠大婚族脈良緣合府同歡",
        cg: CG_BANNERS.wedding_banquet,
        desc: `兵荒馬亂之中最難得人間喜事！${state.clanName}一位勤勉忠厚的旁支族弟與郡中世交名門才俊喜結連理，兩府新人並肩於世家宗祠叩拜先祖，紅綢漫捲、絲竹喧天，沖淡了多月來五季戰禍的陰霾！`,
        choices: [
          { title: "【親為主婚人訓勉新人 · 並贈宗祠龍鳳玉佩賀禮】莊重主持合族婚禮，兩姓世交更添情誼", meta: "100% 免費 · 家族聲望 +4、後宅和睦 +4、清譽 +4、心情 +4、友族關係 +4", prob: 100, action: "evt_cln_wed_preside" },
          { title: desireTarget ? "【喜宴上與枕邊人／知己趁醉暗中牽手添春意】滿堂紅燭酒香裡眉目傳情，歸房心火難抑" : "【喜宴上滿斟喜酒廣敬賓朋添興致】滿堂紅燭酒香裡舉杯暢飲，喜氣滿懷", meta: desireTarget ? "100% 免費 · 情意 +4、春心 +4、心情 +5，心儀之人友誼 +4、愛戀 +5、情動 +4" : "100% 免費 · 情意 +4、春心 +4、心情 +5", prob: 100, action: "evt_cln_wed_drink" },
          { title: "【收下賓客賀儀並分賞全府僕役護院共慶良宵】合府上下喜氣洋洋，人手齊心", meta: "100% 免費 · 淨收禮銀 +115 兩、和睦 +4、聲望 +3、體力 +4", prob: 100, action: "evt_cln_wed_gift" }
        ]
      },
      {
        id: "evt_cln_spring_shelter", category: "romance", tone: "blessing",
        reqCond: () => curSeason === "冬" && hasHome && (romPool.length >= 1 || hasHousehold || !!anyRetainer),
        title: "避亂白玉溫泉莊 · 闔府與知己雪夜沐泉解憂",
        cg: CG_BANNERS.spring,
        desc: `趁著兩藩暫歇議和的難得間隙，你攜闔府族人與親密知己暫赴城郊背山面水的隱秘溫泉別莊休整。白霧嫋嫋、紅梅覆雪，熱泉暖得直透骨髓，彷彿將五季亂世的刀光血影暫且鎖在了山門之外。`,
        choices: [
          { title: "【屏退僕從邀心上人共入裡池 · 水霧氤氳極盡纏綿】鎖上竹扉浸身溫泉，紅梅雪夜共訴濃情", meta: "100% 免費 · 情動 +4、春心 +4、情意 +4、健康 +4、心情 +5（有心儀之人則友誼 +4、愛戀 +4、默契 +4）", prob: 100, action: "evt_cln_sps_private" },
          { title: "【開放外湯邀闔府子嗣門客同浴養生 · 舒筋活血】洗盡亂世風霜與暗傷，闔家身康體健", meta: "100% 免費 · 健康 +5、體力 +5、傷病全消、後宅和睦 +4、全體在世子嗣各屬性 +1", prob: 100, action: "evt_cln_sps_clan" },
          { title: "【倚泉烹茶與門客親友夜話天下大勢 · 運籌來年】借難得清閒梳理商路與朝局良策", meta: "100% 免費 · 計謀 +3、文才 +2、聲望 +3、政績 +3、心情 +4", prob: 100, action: "evt_cln_sps_plan" }
        ]
      },
      // 6 New Chaotic-Era Sensual, Drunk, Aphrodisiac, Pre-Marital Chastity & Sworn-Brother Romance Events (18 action handlers)
      {
        id: "evt_pas_drunk_bed", category: "romance", tone: "crisis",
        reqCond: () => !p.pregnancy && !!desireTarget && !desireTarget.pregnancy && (desireTarget.isSpouse || desireTarget.isSideConsort || (desireTarget.romance || 0) >= 30),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "醉酒亂情 · 慶功醉歸誤臥同榻",
        cg: CG_BANNERS.chamber,
        desc: `晚宴數壺陳年花雕與竹葉青下肚，你與「${desireTarget ? desireTarget.name : "心上人"}」雙雙醉得眼尾染霞、步履微晃。相互攙扶回到暖閣時一個重心不穩，兩人竟齊齊跌進鬆軟蜀錦大床！衣襟散開露出一片雪白鎖骨，濃烈酒香混著滾燙吐息近在咫尺，理智在酒精灼燒下搖搖欲墜。`,
        choices: [
          { title: "【借酒沉淪 · 抵死纏綿共度亂情夜】徹底拋卻禮法顧忌，展開完整醉酒激情歡好（觸發真實破身與受孕檢定）", meta: "100% 免費 · 觸發完整長篇醉酒歡好劇情 · 友誼 +4、愛戀 +4、情動 +4、春心 +4（注意：若未婚且受方為處子將婚前破身！）", prob: 100, action: "evt_pas_drb_yield" },
          { title: "【醉吻止步 · 咬牙守住最後清白底線】僅容唇舌抵死擁吻宣洩情潮，臨崖勒馬守住處子清白", meta: `勝算 ${witProb}% · 免費 · 成功守住處子 · 友誼 +4、愛戀 +4、情動 +4、定力 +4、清譽 +4；酒勁難支暈睡健康 -3`, prob: witProb, action: "evt_pas_drb_kiss" },
          { title: "【冷水澆面醒酒 · 備醒酒湯守禮分榻】耗銀 30 兩命僕奉醒神葛根湯並另設偏榻歇息", meta: "耗銀 30 · 100% 守住處子清譽 · 清譽 +4、健康 +3、友誼 +3、愛戀 +5", prob: 100, costSilver: 30, action: "evt_pas_drb_sober" }
        ]
      },
      {
        id: "evt_pas_aphrodisiac_wine", category: "romance", tone: "crisis",
        reqCond: () => !p.pregnancy && !!desireTarget && !desireTarget.pregnancy && (desireTarget.isSpouse || desireTarget.isSideConsort || (desireTarget.romance || 0) >= 30),
        targetNpcId: desireTarget ? desireTarget.id : null,
        title: "春藥暗算 · 宴席誤飲西域合歡醉春酒",
        cg: CG_BANNERS.chamber,
        desc: `赴宴途中竟遭政敵暗算，有人在你的玉杯中下了極烈的西域「合歡醉春散」！你強撐著逃入僻靜偏閣，渾身燥熱如焚、雙腿發軟。恰逢「${desireTarget ? desireTarget.name : "心上人"}」焦急尋來推門，見你異瞳水霧迷離、衣襟半扯的模樣，他眼底暗火頓燃、氣息驟濁！`,
        choices: [
          { title: "【藥性難抑 · 扯落衣帶求歡共解春毒】放棄抵抗緊攀對方肩頸，以激烈歡好化解蝕骨春藥（觸發真實破身與受孕檢定）", meta: "100% 免費 · 觸發完整長篇春藥歡好劇情 · 友誼 +4、愛戀 +4、默契 +4、春心 +4（注意：受方若為處子將破身！）", prob: 100, action: "evt_pas_aph_yield" },
          { title: "【忍痛咬破舌尖 · 憑定力與金針自逼春毒】強行刺穴排毒並讓對方遠站把風，死守清白名節", meta: `勝算 ${medProb}% · 免費 · 成功守住處子 · 定力 +4、清譽 +4、計謀 +2、友誼 +4、愛戀 +4；內傷耗損健康 -4`, prob: medProb, action: "evt_pas_aph_needle" },
          { title: "【擲銀 80 兩命暗衛封門急傳郎中解毒】重金連夜召名醫灌服解藥並反查下藥元兇", meta: "耗銀 80 · 100% 守住處子 · 聲望 +3、清譽 +4、計謀 +2、對方友誼 +3、愛戀 +3", prob: 100, costSilver: 80, action: "evt_pas_aph_doctor" }
        ]
      },
      {
        id: "evt_pas_premarital_break", category: "romance", tone: "tradeoff",
        reqCond: () => !!premaritalVirginTarget,
        targetNpcId: premaritalVirginTarget ? premaritalVirginTarget.id : null,
        title: "婚前破身 · 紅燭月下情深索求清白",
        cg: CG_BANNERS.chamber,
        desc: `尚無婚書聘禮，夜深人靜的暖閣裡卻早已情濃似蜜。「${premaritalVirginTarget ? premaritalVirginTarget.name : "心上人"}」將你緊緊圈在懷裡，吻得又深又急，聲線發顫地低語：亂世朝不保夕，他只想趁今宵將彼此徹底刻入骨血。然而世家禮法素來極重「大婚時受方是否處子」，此刻進退全在一念之間。`,
        choices: [
          { title: "【情難自禁 · 甘願婚前將處子清白交付眼前人】無懼流言提前交付初夜，日後若與此人完婚仍情深補禮", meta: "100% 免費 · 觸發完整長篇初夜破身劇情 · 友誼 +4、愛戀 +4、默契 +4、情意 +4（若日後嫁娶他人則恐引門閥清議）", prob: 100, action: "evt_pas_pmb_give" },
          { title: "【含淚執手立約 · 約定大婚花燭夜方交完璧】柔聲按住對方顫抖的手，許諾明媒正娶當夜奉上完璧之身", meta: "100% 免費 · 守住處子完璧 · 友誼 +4、愛戀 +4、默契 +4、清譽 +4、並獲「媒官紅線七折契書」加速成婚！", prob: 100, action: "evt_pas_pmb_vow" },
          { title: "【隔衣擁吻撫慰 · 留待十里聘禮洞房花燭】借綿長親吻與輕撫安撫情火，既增濃情又保處子清名", meta: "100% 免費 · 守住處子 · 友誼 +4、愛戀 +4、情動 +4、春心 +4、情意 +4", prob: 100, action: "evt_pas_pmb_tease" }
        ]
      },
      {
        id: "evt_pas_sworn_confession", category: "romance", tone: "tradeoff",
        reqCond: () => !!swornRom,
        targetNpcId: swornRom ? swornRom.id : null,
        title: "金蘭醉月 · 義兄弟情難自抑吐露愛意",
        cg: CG_BANNERS.sworn_oath,
        desc: `月夜廊下對飲三壇陳釀，曾與你焚香結拜為八拜之交的金蘭義兄弟「${swornRom ? swornRom.name : "義兄弟"}」忽然握住你的手腕，借著七分酒意將你抵在朱漆廊柱旁，眼底翻湧著壓抑許久的滾燙深情——他沙啞坦言，自己早已將你放在心尖最深處，願以一生相守，哪怕從金蘭化作枕邊白首！`,
        choices: [
          { title: "【不再壓抑 · 醉擁義兄傾訴兩情相悅纏綿一夜】順應心動與金蘭義兄弟跨越界線，展開完整深情歡好", meta: "100% 免費 · 觸發完整長篇金蘭動情劇情 · 友誼 +4、愛戀 +4、默契 +4、情動 +4（日後可直接提親結為「金蘭連理」！）", prob: 100, action: "evt_pas_swr_love" },
          { title: "【輕吻額角許諾心意 · 待正禮提親化金蘭為連理】回應愛意卻珍重對方名節，守住處子待明媒正娶", meta: "100% 免費 · 守住處子 · 友誼 +5、愛戀 +4、默契 +4、情意 +4、清譽 +3（提親享金蘭好感減免！）", prob: 100, action: "evt_pas_swr_token" },
          { title: "【拍肩笑嘆醉話 · 珍重維持肝膽相照的金蘭之誼】從容化解尷尬，仍以生死義兄弟相扶前行", meta: "100% 免費 · 好感 +4、定力 +4、聲望 +3、清譽 +3", prob: 100, action: "evt_pas_swr_brother" }
        ]
      },
      {
        id: "evt_pas_chastity_gossip", category: "romance", tone: "tradeoff",
        reqCond: () => (spousePool.length >= 1 || socialTier >= 2 || (hasHome && socialTier >= 1)) && hasPremaritalChastityBreach,
        title: "名節清議 · 世家茶會暗諷婚前處子風波",
        cg: CG_BANNERS.clan_summit,
        desc: `九州門閥向來嚴苛看重婚嫁時受方是否冰清處子。今日清流茶會上，幾名與你家素有嫌隙的世家子弟竟在屏風後搖扇竊語，影射${hasHome ? "你府中" : "你家"}風流多情、有失古禮處子門風，惹得滿座賓客目光頻頻投來！`,
        choices: [
          { title: "【凜然執禮反駁 · 當眾折服長舌門閥護住名節】引用經史禮義與自身實績反將一軍，震懾群小", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、權勢 +3${desireTarget ? "、伴侶友誼 +3、愛戀 +5" : ""}；略受掣肘清譽 -3`, prob: witProb, action: "evt_pas_chg_defend" },
          { title: "【擲銀 70 兩託茶肆雅士改頌世家仁義佳話】花銀疏通清流文壇壓下流言，保住內宅安寧", meta: "耗銀 70 · 100% 平息風波 · 清譽 +4、聲望 +3、後宅和睦 +4", prob: 100, costSilver: 70, action: "evt_pas_chg_bribe" },
          { title: "【淡笑自若 · 稱「真情豈容庸人置喙」坦蕩離席】不屑為流言低頭，灑脫氣度反令知音傾慕", meta: `100% 免費 · 定力 +4、心情 +4、艷名 +3${desireTarget ? "、伴侶／知己友誼 +3、愛戀 +3" : ""}（清譽微降 -4）`, prob: 100, action: "evt_pas_chg_proud" }
        ]
      },
      {
        id: "evt_pas_wedding_purity_praise", category: "romance", tone: "blessing",
        reqCond: () => (spousePool.length >= 1 || (hasHome && romPool.length >= 1 && socialTier >= 1)) && hasWeddingPurityMerit,
        title: "完璧佳話 · 郡中大儒題匾讚頌冰清門風",
        cg: CG_BANNERS.study,
        desc: `五季亂世禮崩樂壞之際，${hasHome ? "你府中" : "你家"}嚴守婚前處子清名、進退合乎古禮的風骨傳遍郡城。白鹿書院一位德高望重的大儒特親書「冰清玉潔 · 百年禮範」卷軸遣弟子登門致敬，令九州高門對你家刮目相看！`,
        choices: [
          { title: hasHome ? "【高懸正廳答謝 · 弘揚世家冰清禮範】將大儒墨寶懸於正房中堂，門庭清望一時無兩" : "【懸軸堂前答謝 · 弘揚門庭冰清禮範】將大儒墨寶懸於居室中堂，門庭清望一時無兩", meta: "100% 免費 · 家族聲望 +4、清譽 +4、政績 +3、心情 +4", prob: 100, action: "evt_pas_wpp_hang" },
          { title: "【設茶席 50 兩回謝大儒 · 廣結高門名流】邀書院清流共賞墨寶，順勢結識名士並獲媒官紅線契書", meta: "耗銀 50 · 100% 聲望 +3、清譽 +4、結識高門名士友誼 +4、愛戀 +4、免費獲媒官紅線七折！", prob: 100, costSilver: 50, action: "evt_pas_wpp_banquet" },
          { title: hasHome ? "【謙謝珍藏書齋 · 與心上人細品清白相守深意】不事張揚，將這份讚譽化作彼此間最溫柔的約定" : "【謙謝珍藏案匣 · 與心上人細品清白相守深意】不事張揚，將這份讚譽化作彼此間最溫柔的約定", meta: "100% 免費 · 清譽 +4、文才 +2、後宅和睦 +4、心儀之人友誼 +4、愛戀 +4", prob: 100, action: "evt_pas_wpp_humble" }
        ]
      },
      {
        id: "evt_mar_consort_harmony", category: "romance", tone: "blessing",
        reqCond: () => spousePool.length >= 2 && curHarmony >= 72 && minSpouseAff >= 70,
        targetNpcId: mainPartner ? mainPartner.id : null,
        targetNpcId2: secondPartner ? secondPartner.id : null,
        title: "後宅相得 · 正側室聯手理中饋",
        cg: CG_BANNERS.chamber,
        desc: `誰言世家多內鬥？你回府踏進花廳時，只見「${mainPartner ? mainPartner.name : "正室"}」與「${secondPartner ? secondPartner.name : "側君"}」正並肩坐在窗畔竹案前，一人核對月度庫房帳目、一人親手沏好明前新茶並分裝你愛吃的桂花糕，見你歸來雙雙含笑相迎，滿院清和雅靜！`,
        choices: [
          { title: "【並肩品茗笑讚二人賢德 · 共度暖閣清歡】牽住二人微暖掌心細訴珍重，後宅甜如蜜", meta: "100% 免費 · 二人友誼 +4、愛戀 +4、後宅和睦 +4、情意 +4、心情 +5", prob: 100, action: "evt_mar_ch_tea" },
          { title: "【嘉許中饋節流有方 · 商定開春家用新策】藉二人聯手理家之功省下不少公中開銷", meta: "100% 免費 · 省回銀兩 +135、商才 +2、二人友誼 +3、愛戀 +3、聲望 +3、和睦 +4", prob: 100, action: "evt_mar_ch_ledger" },
          { title: "【親書「琴瑟同心」雙扇回贈二人珍藏】各贈題詩折扇留作百年相守佳話", meta: "100% 免費 · 二人友誼 +4、愛戀 +5、藝才 +2、清譽 +4、後宅和睦 +4", prob: 100, action: "evt_mar_ch_gift" }
        ]
      }
    ];

    // Candidates for protagonist life-drama events (forced marriage, framed, abducted, promotion, sworn brotherhood, rescue)
    // Indefinite captive playthings strictly require eliminating their captor and are never trivially freed by a casual rescue event
    // Unmet NPC candidates strictly respect social-stratum accessibility so commoners cannot bypass stratum locks via bridge/reunion events
    const isStratumOk = n => !!(n && (n.met || !(typeof GameEngine !== "undefined" && GameEngine.canAccessNpcStratum) || GameEngine.canAccessNpcStratum(n, state).allowed));
    const crisisNpcEv = state.npcs.find(n => n.alive && !isBloodFeud(n) && ((n.abductedByNpcId && !n.captiveIndefinite) || (n.imprisonedMonths || 0) > 0)) || null;
    const rescueCandPool = state.npcs.filter(n => n.alive && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isPriorGenElder && !n.marriedToChildId && !isBioKin(p, n) && !n.abductedByNpcId && !(n.imprisonedMonths > 0) && isStratumOk(n) && (n.met || n.followed || (n.age || 20) <= 42));
    const rescueCandidateNpc = crisisNpcEv || (rescueCandPool.length ? pick(rescueCandPool) : null);
    const aggPoolAll = state.npcs.filter(n => n.alive && !n.isSpouse && !n.isSideConsort && !n.isSwornBrother && !n.isRetainer && !n.isPriorGenElder && !n.marriedToChildId && !isBioKin(p, n) && (n.affinity || 0) < 35 && !n.abductedByNpcId && !(n.imprisonedMonths > 0) && (n.role === "攻" || n.role === "互攻"));
    const banditAggPool = aggPoolAll.filter(n => n.occId === "occ_bandit" || n.occId === "occ_thug" || n.occId === "occ_bandit");
    const nobleAggPool = aggPoolAll.filter(n => ["occ_noble", "occ_official", "occ_general"].includes(n.occId));
    const abductorNpc = banditAggPool.length ? pick(banditAggPool) : (aggPoolAll.length ? pick(aggPoolAll) : null);
    const framerNpc = nobleAggPool.length ? pick(nobleAggPool) : (aggPoolAll.length ? pick(aggPoolAll) : null);
    const forcedSuitorNpc = nobleAggPool.find(n => !n.spouseNpcId && !n.fianceNpcId) || nobleAggPool[0] || aggPoolAll[0] || null;
    const curSwornCntEv = state.npcs.filter(n => n.alive && n.isSwornBrother).length;
    const swornCandPool = state.npcs.filter(n => isFreeLive(n) && n.met && !isBloodFeud(n) && !n.isSwornBrother && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && !isBioKin(p, n) && (n.affinity || 0) >= 35 && (n.occId !== "occ_bandit" || state.revenge?.resolved || (n.affinity || 0) >= 85));
    const swornCandNpc = swornCandPool.length ? pick(swornCandPool) : null;
    const rescueAllyNpc = state.npcs.find(n => isFreeLive(n) && !isBloodFeud(n) && (n.isSwornBrother || n.isSpouse || n.isSideConsort || (n.met && (n.affinity || 0) >= 60))) || null;

    // Family member & personal social drama candidates
    const teenOrAdultChild = state.children.find(c => isHomeKid(c) && c.age >= 14) || null;
    const contestChild = state.children.find(c => isHomeKid(c) && c.age >= 12) || null;
    const siblingPairKids = state.children.filter(c => isHomeKid(c) && c.age >= 10);
    const heroHasFragrance = Array.isArray(p.traits) && p.traits.includes("體有異香");
    const heroHasLure = Array.isArray(p.traits) && p.traits.includes("招蜂引蝶");
    const outingChild = state.children.find(c => isHomeKid(c) && !c.abductedByNpcId && c.age >= 18 && !c.pregnancy && Array.isArray(c.traits) && c.traits.includes("體有異香"))
      || state.children.find(c => isHomeKid(c) && !c.abductedByNpcId && c.age >= 18 && !c.pregnancy)
      || state.children.find(c => isHomeKid(c) && !c.abductedByNpcId && c.age >= 12 && !c.pregnancy && Array.isArray(c.traits) && c.traits.includes("體有異香"))
      || state.children.find(c => isHomeKid(c) && !c.abductedByNpcId && c.age >= 12 && !c.pregnancy)
      || null;
    const childPeerPool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && (n.age || 20) >= 16 && (n.age || 20) <= 32);
    const childSwornPeerPool = teenOrAdultChild ? childPeerPool.filter(n => !isBioKin(teenOrAdultChild, n)) : childPeerPool;
    const childPeerNpc = childSwornPeerPool.length ? pick(childSwornPeerPool) : null;
    const childLovePeerPool = unmarriedAdultChild ? childPeerPool.filter(n => !n.isRetainer && !n.isSwornBrother && !n.spouseNpcId && !n.fianceNpcId && !n.pregnancy && !n.loveToken && (n.romance || 0) < 35 && !isBioKin(unmarriedAdultChild, n) && (unmarriedAdultChild.role === "攻" ? n.role !== "攻" : (unmarriedAdultChild.role === "受" ? n.role !== "受" : true))) : [];
    const childLovePeerNpc = childLovePeerPool.length ? pick(childLovePeerPool) : null;
    const spouseEventTarget = spousePool.length ? pick(spousePool) : null;
    const spouseWithClan = spousePool.find(n => n.clanId && n.occId !== "occ_bandit" && n.clanId !== "clan_nosurname" && n.clanId !== "clan_market") || null;
    const activePalaceConsort = (state.palaceConsorts || []).find(pc => pc.alive !== false) || null;
    const activeCadetHouse = (state.cadetHouses || []).length ? pick(state.cadetHouses) : null;
    const activeRetiredElder = (state.retiredElders || []).find(e => e.alive !== false) || null;
    const aidFriendPool = state.npcs.filter(n => isFreeLive(n) && n.met && !isBloodFeud(n) && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && n.relation !== "先代長輩" && !isBioKin(p, n) && n.occId !== "occ_bandit" && (n.affinity || 0) >= 35);
    const aidFriendNpc = aidFriendPool.length ? pick(aidFriendPool) : null;
    const rivalEventPool = state.npcs.filter(n => isFreeLive(n) && n.met && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && n.relation !== "先代長輩" && !isBioKin(p, n) && ((n.affinity || 0) <= -15 || n.relation === "血仇宿敵"));
    const rivalEventNpc = rivalEventPool.length ? pick(rivalEventPool) : null;
    const moonVowTarget = topRom && isFreeLive(topRom) && (topRom.romance || 0) >= 40 ? topRom : null;
    const rainShelterTarget = topRom && isFreeLive(topRom) && (topRom.romance || 0) >= 35 ? topRom : null;
    const crossroadsPool = pureLockedGlobal ? [] : state.npcs.filter(n => isFreeLive(n) && n.met && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isSpouse && !n.isSideConsort && !n.isSwornBrother && !n.spouseNpcId && !n.fianceNpcId && !n.marriedToChildId && !n.isPriorGenElder && n.relation !== "先代長輩" && !isBioKin(p, n) && !n.bondIntent && (n.affinity || 0) >= 45);
    const crossroadsNpc = crossroadsPool.length ? pick(crossroadsPool) : null;
    const swornFreePool = state.npcs.filter(n => isFreeLive(n) && n.isSwornBrother && !isBloodFeud(n));
    const swornFreeNpc = swornFreePool.length ? pick(swornFreePool) : null;
    const healerPool = state.npcs.filter(n => isFreeLive(n) && n.occId === "occ_healer" && !isBloodFeud(n));
    const townHealerNpc = healerPool.length ? pick(healerPool) : null;
    const reunionPool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && n.relation !== "先代長輩" && !isBioKin(p, n) && isStratumOk(n) && (n.age || 22) <= 45);
    const reunionNpc = reunionPool.length ? pick(reunionPool) : null;
    const lanternCompNpc = rainShelterTarget || aidFriendNpc || swornFreeNpc || null;
    const lanternCompIsRom = !!(lanternCompNpc && rainShelterTarget && lanternCompNpc.id === rainShelterTarget.id);
    const mentorMasterPool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isSpouse && !n.isSideConsort && !isBioKin(p, n) && (!contestChild || !isBioKin(contestChild, n)) && isStratumOk(n) && ((n.stats?.lit || 0) >= 65 || (n.stats?.mar || 0) >= 65));
    const mentorMasterNpc = mentorMasterPool.length ? pick(mentorMasterPool) : null;
    const officialPeerPool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isPriorGenElder && !n.marriedToChildId && !isBioKin(p, n) && isStratumOk(n) && (n.occId === "occ_official" || n.occId === "occ_noble"));
    const officialPeerNpc = officialPeerPool.length ? pick(officialPeerPool) : null;
    const martialPeerPool = state.npcs.filter(n => isFreeLive(n) && !isBloodFeud(n) && n.occId !== "occ_bandit" && !n.isSpouse && !n.isSideConsort && !n.isPriorGenElder && !n.marriedToChildId && !isBioKin(p, n) && (!contestChild || !isBioKin(contestChild, n)) && isStratumOk(n) && (n.occId === "occ_general" || (n.stats?.mar || 0) >= 62));
    const martialPeerNpc = martialPeerPool.length ? pick(martialPeerPool) : null;

    const lifeDramaEvents = [
      {
        id: "evt_life_forced_marriage", category: "chaos", tone: "crisis",
        reqCond: () => !!forcedSuitorNpc && !mainSpouseObj && (state.date.year > 1 || state.date.month >= 4),
        targetNpcId: forcedSuitorNpc ? forcedSuitorNpc.id : null,
        targetNpcId2: rescueAllyNpc ? rescueAllyNpc.id : null,
        title: "權貴逼婚 · 強壓庚帖欲奪名節",
        cg: CG_BANNERS.court,
        desc: `晨霧未散，仗勢欺人的高門權貴「${forcedSuitorNpc ? forcedSuitorNpc.name : "豪強"}」竟率數十名持棍惡僕直闖${hasHome ? "府門，硬將燙金庚帖拍在正廳案几上" : "居處院門，硬將燙金庚帖拍在木案之上"}！對方傲慢宣稱久慕你異瞳姿容與家風，限定今日點頭應下這樁強壓婚約，否則便要動用官商勢力封死${state.clanName}生路！`,
        choices: [
          { title: "【援引大靖律令當堂駁斥 · 借清流輿論逼退惡霸】以禮法與文辯痛斥強婚惡行，令其不敢公然犯眾怒", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、定力 +3；失算遭壓賠銀 -75 兩、清譽 -5`, prob: witProb, action: "evt_lf_fm_wit" },
          { title: "【拔劍怒撕庚帖 · 拚死護住門楣清白】寧折不彎與惡僕短兵相接，捍衛家主尊嚴", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、聲望 +4、心情 +4；大敗重傷健康 -5（若傷重致命將力竭殉節、由二代承祧！）`, prob: combatProb, action: "evt_lf_fm_defy" },
          ...(rescueAllyNpc
            ? [{ title: `【急傳密箋求援「${rescueAllyNpc.name}」聯手反制】請摯交／伴侶火速帶人撐腰震退惡客`, meta: `100% 免費 · 化險為夷 · 「${rescueAllyNpc.name}」友誼 +4、默契 +3、聲望 +3`, prob: 100, action: "evt_lf_fm_ally" }]
            : [{ title: "【暗送 95 兩重禮託門閥長老出面轉圜退帖】破財消災保住門庭與自身清白", meta: "耗銀 95 · 100% 平安退帖 · 聲望 +4、清譽 +4", prob: 100, costSilver: 95, action: "evt_lf_fm_bribe" }]),
          { title: "【為保全族暫忍奇恥 · 被迫隨入別院險遭欺辱】不願連累族親隻身赴約，忍辱吞聲留待日後報仇", meta: "100% 免費 · 觸發完整逼婚別院受辱長篇劇情 · 保住全族銀產 · 定力 +3 · 與對方結下血海深仇", prob: 100, action: "evt_lf_fm_submit" }
        ]
      },
      {
        id: "evt_life_framed", category: "chaos", tone: "crisis",
        reqCond: () => !!framerNpc && (socialTier >= 1 || effOff >= 1 || (hasHome && state.date.year >= 2)),
        targetNpcId: framerNpc ? framerNpc.id : null,
        title: "政敵構陷 · 偽造罪證下詔獄",
        cg: CG_BANNERS.court,
        desc: `大禍從天而降！素懷忌恨的政敵「${framerNpc ? framerNpc.name : "奸佞"}」竟暗中勾結酷吏，偽造你私通逆黨的密信遞交州府，一隊帶刀差役已封鎖${state.clanName}大門，揚言要將你即刻押入陰森地牢嚴刑審問！`,
        choices: [
          { title: "【公堂條分縷析拆穿偽筆 · 以律例自證清白】沉著應對反查筆跡墨印，當堂翻案", meta: `勝算 ${lawProb}% · 免費 · 成功洗冤清譽 +4、政績 +4、聲望 +4；失算遭嚴刑健康 -5、聲望 -3（傷重恐瘐死獄中、由二代繼位！）`, prob: lawProb, action: "evt_lf_fr_defend" },
          { title: "【急調 110 兩族銀打點按察司並請清流作保】重金疏通火速雪冤，免受皮肉之苦", meta: "耗銀 110 · 100% 洗冤脫身 · 聲望 +5、朝廷忌憚 -3", prob: 100, costSilver: 110, action: "evt_lf_fr_bribe" },
          { title: "【寧死不屈痛斥奸佞 · 血濺公堂驚動巡按】以性命死諫護住族人清譽，威震朝野", meta: `勝算 ${combatProb}% · 免費 · 成功巡按親臨平反聲望 +5、清譽 +4、武藝 +2；大敗遭亂棍重創健康 -5（極高風險當場殉節、由二代承繼！）`, prob: combatProb, action: "evt_lf_fr_resist" },
          { title: "【為護家小無虞暫且隱忍入獄 · 夜半遭奸人暗室折辱】保全家族產業不致抄沒，含恨忍辱待他日清算", meta: "100% 免費 · 觸發完整詔獄夜半受辱長篇劇情 · 保住族產出獄 · 定力 +3 · 與政敵結下不共戴天之仇", prob: 100, action: "evt_lf_fr_yield" }
        ]
      },
      {
        id: "evt_life_abducted", category: "chaos", tone: "crisis",
        reqCond: () => !!abductorNpc && !p.pregnancy && (p.postpartumRestDays || 0) <= 0 && (heroHasFragrance || state.date.year >= 2 || state.date.month >= 5),
        targetNpcId: abductorNpc ? abductorNpc.id : null,
        targetNpcId2: rescueAllyNpc ? rescueAllyNpc.id : null,
        title: heroHasFragrance ? "暗香招劫 · 賊匪循香截車押入暗寨" : "荒郊遭擄 · 賊匪截車押入暗寨",
        cg: CG_BANNERS.captive_chamber,
        desc: heroHasFragrance
          ? `暮色低垂，你乘車行經${pref.name}城郊荒嶺時，晚風將你肌膚天生流溢的清幽異香送入林間！早就循香窺伺的兇悍惡徒「${abductorNpc ? abductorNpc.name : "悍匪"}」率眾暴起砍翻車夫，將你強行擄入荒山暗寨密室，貼近嗅著你頸側暗香目露貪婪淫光，危機已迫在眉睫！`
          : `暮色低垂，你乘車行經${pref.name}城郊荒嶺時忽聞林間一聲尖嘯！兇悍惡徒「${abductorNpc ? abductorNpc.name : "悍匪"}」率眾從密林殺出砍翻車夫，將你強行擄入荒山暗寨密室，火光映照下對方目光陰鷙又貪婪，危機已迫在眉睫！`,
        choices: [
          { title: "【趁夜掙斷麻繩奪刀血戰突圍】憑自身武藝與血性硬殺出一條血路", meta: `勝算 ${combatProb}% · 免費 · 成功突圍奪贓銀 +120 兩、軍功 +4、武藝 +2、聲望 +4；大敗重創健康 -5（除可能力竭殞命外，亦可能脫逃失敗被強留淪為「禁臠玩物」，遭單人或多人凌辱內射，須待隙自逃或滅掉對方救主！）`, prob: combatProb, action: "evt_lf_ab_fight" },
          ...(rescueAllyNpc
            ? [{ title: `【暗留玄玉記號 · 靜待「${rescueAllyNpc.name}」循跡破門馳援】拖延時間待心腹摯交帶兵營救`, meta: `100% 免費 · 摯交馳援 · 「${rescueAllyNpc.name}」友誼 +4、默契 +4、聲望 +3（援軍抵達前仍有機率遭凌辱內射，若遭伏擊救主失敗更可能被轉移秘囚淪為禁臠玩物！）`, prob: 100, action: "evt_lf_ab_rescue" }]
            : [{ title: "【冷靜周旋簽付 120 兩贖金保命脫險】以銀兩換取平安脫困，留得青山在", meta: "耗銀 120 · 談判籌贖 · 計謀 +2、定力 +5（惡徒有機率貪色撕毀贖約強留你作禁臠玩物，且脫困前亦可能遭強辱內射懷孕！）", prob: 100, costSilver: 120, action: "evt_lf_ab_ransom" }]),
          { title: "【中軟筋散動彈不得 · 暗室遭惡徒強行凌辱忍命圖報】力竭落入魔掌，牢記血仇待脫身後千倍討還", meta: "100% 免費 · 觸發完整暗寨受辱長篇劇情（可為單人或多人輪番強辱內射，且有機率被強留作禁臠玩物須自逃或滅敵脫困）· 定力 +3 · 記下血海深仇", prob: 100, action: "evt_lf_ab_yield" }
        ]
      },
      {
        id: "evt_fragrance_abduct", category: "chaos", tone: "crisis",
        reqCond: () => heroHasFragrance && !!abductorNpc && !p.pregnancy && (p.postpartumRestDays || 0) <= 0 && !p.abductedByNpcId,
        targetNpcId: abductorNpc ? abductorNpc.id : null,
        targetNpcId2: rescueAllyNpc ? rescueAllyNpc.id : null,
        title: "體有異香 · 宵小循芳設伏強擄入閣",
        cg: CG_BANNERS.captive_chamber,
        desc: `你生就「體有異香」，縱披重衣仍難掩衣袖間似蘭似麝的勾魂幽芳。今日行經${pref.name}僻靜竹巷時，惡徒「${abductorNpc ? abductorNpc.name : "狂徒"}」竟早買通地痞循著這縷異香尾隨半日，驟然於轉角撒出迷煙合圍，將你強行制伏擄入隱秘暗室，垂涎欲滴地逼近身前！`,
        choices: [
          { title: "【屏息凝神拔刃破圍 · 斬開伏兵殺出血路】絕不任人輕賤，拚死突圍", meta: `勝算 ${combatProb}% · 免費 · 成功突圍奪銀 +120 兩、軍功 +4、武藝 +2、聲望 +4；大敗負傷健康 -5 且高機率遭強留淪為「禁臠玩物」！`, prob: combatProb, action: "evt_lf_ab_fight" },
          ...(rescueAllyNpc
            ? [{ title: `【沿途暗留香帕玄玉記號 · 待「${rescueAllyNpc.name}」循跡殺到馳援】冷靜拖延靜候援軍破門`, meta: `100% 免費 · 摯交馳援 · 「${rescueAllyNpc.name}」友誼 +4、默契 +4、聲望 +3（援軍抵達前仍有遇辱或救主失敗淪為禁臠風險）`, prob: 100, action: "evt_lf_ab_rescue" }]
            : [{ title: "【以重銀 120 兩周旋議贖脫身】先求平安歸府，日後再僱足護院暗衛清算", meta: "耗銀 120 · 計謀 +2、定力 +5（狂徒垂涎異香仍有機率撕約強留禁臠！）", prob: 100, costSilver: 120, action: "evt_lf_ab_ransom" }]),
          { title: "【吸入迷煙渾身酥軟無力反抗 · 含恨記仇待脫困後千倍報復】隱忍求生", meta: "100% 免費 · 觸發完整暗閣凌辱長篇劇情並淪為禁臠玩物（可單人或多人輪番強辱） · 定力 +3 · 結下血仇", prob: 100, action: "evt_lf_ab_yield" }
        ]
      },
      {
        id: "evt_life_promotion_merit", category: "hol", tone: "blessing",
        reqCond: () => (p.officialRank || 0) >= 1 && (p.officialRank || 0) < 10 && ((p.officialMerit || 0) >= 40 || (p.militaryMerit || 0) >= 40 || p.stats.lit >= 58 || p.stats.mar >= 58),
        title: "天子特簡 · 政績卓著破格晉升",
        cg: CG_BANNERS.edict_gate,
        desc: `快馬自洛京飛報而來：巡察御史密奏稱你在${pref.name}任上政聲清肅、幹練過人，天子覽奏龍顏大悅，特降紅泥中旨破格超擢，准予你直接晉升官階一級並賜內府織錦嘉獎！`,
        choices: [
          { title: "【整冠拜受天恩 · 破格晉升官階一級】順勢登臨高位，光耀百年門楣", meta: "100% 免費 · 官階直升 +1 級 · 聲望 +4 · 權勢 +4 · 政績 +3 · 心情 +4", prob: 100, action: "evt_lf_pr_accept" },
          { title: "【謙辭越級升遷 · 懇請轉賜本郡免稅與清譽御匾】以克己廉明贏得滿朝清流讚譽", meta: "100% 免費 · 清譽 +4 · 聲望 +4 · 朝廷忌憚 -4 · 政績 +4", prob: 100, action: "evt_lf_pr_humble" },
          { title: "【順勢舉薦朝中故交共沐皇恩 · 並領御賞銀兩】化恩寵為滿朝人脈與實銀", meta: "100% 免費 · 獲御賞白銀 +140 兩 · 聲望 +3 · 權勢 +3 · 結交朝官友誼 +4", prob: 100, action: "evt_lf_pr_favor" }
        ]
      },
      {
        id: "evt_life_sworn_brother", category: "hol", tone: "blessing",
        reqCond: () => !!swornCandNpc && curSwornCntEv < 3,
        targetNpcId: swornCandNpc ? swornCandNpc.id : null,
        title: "患難同袍 · 焚香歃酒義結金蘭",
        cg: CG_BANNERS.sworn_oath,
        desc: `清秋月下，與你素來投契的知交「${swornCandNpc ? swornCandNpc.name : "故友"}」備下兩碗清酒與三炷高香，神色鄭重地舉杯向你笑道：「亂世浮沉，得一肝膽相照之知音難如登天！今日你我不如對月盟誓，義結金蘭為異姓兄弟，此後福禍同當！」`,
        choices: [
          { title: "【焚香歃酒對天盟誓 · 正式結為八拜金蘭義兄弟】以生死兄弟相扶持，默契無雙", meta: "100% 免費 · 結為金蘭義兄弟（預設守純友情 · 合擊+20%）· 友誼 +4 · 默契 +4 · 聲望 +3", prob: 100, action: "evt_lf_sw_oath" },
          ...((swornCandNpc && !pureLockedGlobal && !swornCandNpc.spouseNpcId && !swornCandNpc.fianceNpcId && swornCandNpc.bondIntent !== "friendship" && !isBioKin(swornCandNpc, p))
            ? [{ title: "【溫聲吐露藏於心底的傾慕 · 願以情緣相許而非兄弟】若心動相印便轉入細水長流的愛戀", meta: "100% 免費 · 切換發展愛戀 · 愛戀 +4 · 友誼 +3 · 默契 +3", prob: 100, action: "evt_lf_sw_romance" }]
            : []),
          { title: "【笑讚知己情誼 · 舉杯共飲保留君子清交】淡然致意，彼此照舊以摯友相待", meta: "100% 免費 · 友誼 +3 · 清譽 +5 · 心情 +3", prob: 100, action: "evt_lf_sw_polite" }
        ]
      },
      {
        id: "evt_life_rescue_npc", category: "chaos", tone: "tradeoff",
        reqCond: () => !!rescueCandidateNpc,
        targetNpcId: rescueCandidateNpc ? rescueCandidateNpc.id : null,
        title: crisisNpcEv ? "險境逢援 · 仗義營救落難故人" : "路見不平 · 荒橋拔刀救人",
        cg: CG_BANNERS.night_raid,
        desc: crisisNpcEv
          ? `探子火速報來急訊：正身陷險境的「${crisisNpcEv.name}」被惡黨看押在${pref.name}近郊據點，今夜戒備稍疏正是營救良機！你望著手中佩劍，決意趁夜親往一搏！`
          : `黃昏途經${pref.name}城外石橋時，只見數名兇徒正持刀圍困「${rescueCandidateNpc ? rescueCandidateNpc.name : "落難名士"}」欲行劫擄！對方衣袖染塵卻仍死守不退，見你策馬路過不禁投來求援目光！`,
        choices: [
          { title: `【拔劍衝陣力戰群惡 · 親手救出「${rescueCandidateNpc ? rescueCandidateNpc.name : "落難者"}」】捨身赴險救人於水火，立下過命大恩`, meta: `勝算 ${combatProb}% · 免費 · 成功救出對方友誼 +5、默契 +4、聲望 +4、武藝 +2；浴血負傷健康 -5（若重創致命恐力竭殉節、由二代繼位！）`, prob: combatProb, action: "evt_lf_rs_fight" },
          { title: "【暗放響箭疑兵包抄 · 以智謀兵不血刃解圍】聲東擊西驚走惡徒，毫髮無損救人", meta: `勝算 ${witProb}% · 免費 · 成功救出對方友誼 +4、計謀 +2、聲望 +4、清譽 +3；略耗周折花銀 -60 兩仍平安救出`, prob: witProb, action: "evt_lf_rs_scheme" },
          { title: "【急付 70 兩銀請鄰近巡防官兵火速圍剿解救】以官威與財力穩妥化險", meta: "耗銀 70 · 100% 穩妥救出 · 對方友誼 +4 · 清譽 +3 · 聲望 +3", prob: 100, costSilver: 70, action: "evt_lf_rs_escort" }
        ]
      },
      {
        id: "evt_fam_child_framed", category: "hol", tone: "crisis",
        reqCond: () => !!teenOrAdultChild,
        targetChildId: teenOrAdultChild ? teenOrAdultChild.id : null,
        targetNpcId: framerNpc ? framerNpc.id : null,
        title: "子弟蒙冤 · 試場官途遭政敵構陷",
        cg: CG_BANNERS.court,
        desc: `族中第 ${teenOrAdultChild ? teenOrAdultChild.generation : 2} 代子弟「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」今日神色凝重歸府稟報：嫉恨${state.clanName}崛起的政敵「${framerNpc ? framerNpc.name : "奸佞"}」竟暗中買通考吏與書吏，栽贓其在文會試卷中夾帶私語，若不即刻洗雪恐斷送前程並累及家聲！`,
        choices: [
          { title: `【家主親登公堂陳詞雪冤 · 拆穿偽證護住「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」】憑律法與威望當堂反制奸佞`, meta: `勝算 ${lawProb}% · 免費 · 成功洗冤子弟親情 +4、清譽 +4、聲望 +4；失算折損清譽 -5、聲望 -5`, prob: lawProb, action: "evt_fm_cf_law" },
          { title: "【撥銀 85 兩打點按察司與書院清流火速平反】穩妥壓下構陷，保住子弟前程無虞", meta: "耗銀 85 · 100% 平安洗冤 · 子弟親情 +3 · 聲望 +5 · 朝廷忌憚 -5", prob: 100, costSilver: 85, action: "evt_fm_cf_bribe" },
          { title: `【命「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」當眾即席賦策自證真才實學】藉此風波磨礪子弟膽識與急智`, meta: `勝算 ${Math.min(95, Math.max(38, Math.round(35 + ((teenOrAdultChild?.stats?.lit || 45) + (teenOrAdultChild?.stats?.sch || 45)) * 0.42)))}% · 免費 · 成功子弟文才 +3、計謀 +2、親情 +4、聲望 +4；略顯怯場仍增文才 +1、聲望 -4`, prob: Math.min(95, Math.max(38, Math.round(35 + ((teenOrAdultChild?.stats?.lit || 45) + (teenOrAdultChild?.stats?.sch || 45)) * 0.42))), action: "evt_fm_cf_self" }
        ]
      },
      {
        id: "evt_fam_child_abducted", category: "chaos", tone: "crisis",
        reqCond: () => !!outingChild && !!abductorNpc,
        targetChildId: outingChild ? outingChild.id : null,
        targetNpcId: abductorNpc ? abductorNpc.id : null,
        targetNpcId2: rescueAllyNpc ? rescueAllyNpc.id : null,
        title: "子弟遇險 · 遊歷城郊慘遭惡匪擄走",
        cg: CG_BANNERS.night_raid,
        desc: `驚變驟起！府中隨從渾身帶傷奔回報信：第 ${outingChild ? outingChild.generation : 2} 代子弟「${outingChild ? outingChild.name : "子弟"}」今午赴郊外踏青遊歷時，${(outingChild && Array.isArray(outingChild.traits) && outingChild.traits.includes("體有異香")) ? "因天生「體有異香」幽芳四溢竟招惹悍匪垂涎，" : ""}遭「${abductorNpc ? abductorNpc.name : "惡徒"}」伏擊擄走押往山腰破廟，賊人遣人丟來勒贖箭書限今夜子時回覆！`,
        choices: [
          { title: `【親率府衛夜襲破廟 · 浴血奪回「${outingChild ? outingChild.name : "子弟"}」】身先士卒救子脫險，震懾群賊`, meta: `勝算 ${combatProb}% · 免費 · 成功救回子弟親情 +5、子弟武藝 +2、家主武藝 +2、聲望 +4；若夜襲失利不僅負傷健康 -5，成年子嗣（≥18歲）更可能被搶走淪為惡徒「禁臠玩物」，須待其自逃或滅掉對方方能救出！`, prob: combatProb, action: "evt_fm_ca_raid" },
          ...(rescueAllyNpc
            ? [{ title: `【火速傳訊「${rescueAllyNpc.name}」聯手包抄破廟救人】借摯交之力前後夾擊平安搶回子弟`, meta: `100% 免費 · 搶回子弟 · 子弟親情 +4 · 「${rescueAllyNpc.name}」友誼 +4、默契 +3 · 聲望 +3（若子弟已成年≥18歲，援救前仍有機率已遭凌辱內射並懷孕）`, prob: 100, action: "evt_fm_ca_ally" }]
            : []),
          { title: "【籌銀 110 兩速贖子弟平安歸府 · 再圖日後清剿】以骨肉性命安危為最重，穩妥脫險", meta: "耗銀 110 · 籌贖談判 · 子弟親情 +4 · 後宅和睦 +3 · 定力 +4（若子弟已成年≥18歲，惡徒有機率撕毀贖約強留作禁臠玩物，須待自逃或剿滅對方救回！）", prob: 100, costSilver: 110, action: "evt_fm_ca_ransom" }
        ]
      },
      {
        id: "evt_fam_child_sworn", category: "hol", tone: "blessing",
        reqCond: () => !!teenOrAdultChild && !!childPeerNpc,
        targetChildId: teenOrAdultChild ? teenOrAdultChild.id : null,
        targetNpcId: childPeerNpc ? childPeerNpc.id : null,
        title: "龍虎同儕 · 族中子弟與名士義結金蘭",
        cg: CG_BANNERS.sworn_oath,
        desc: `春風拂院，第 ${teenOrAdultChild ? teenOrAdultChild.generation : 2} 代子弟「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」神采飛揚地攜同九州英彥「${childPeerNpc ? childPeerNpc.name : "青年才俊"}」入堂拜見——二人在書院演武切磋間一見如故、志趣相投，特來叩請家主作見證，欲於庭前焚香義結金蘭！`,
        choices: [
          { title: "【欣然撥銀 55 兩設酒席見證二人義結金蘭】替下一代廣植患難人脈，兩姓交情益厚", meta: `耗銀 55 · 100% 子弟親情 +4、魅力 +2 · 「${childPeerNpc ? childPeerNpc.name : "才俊"}」友誼 +4 · 家族聲望 +4`, prob: 100, costSilver: 55, action: "evt_fm_cs_feast" },
          { title: "【親書勉辭贈劍勉勵二人文武互砥】不尚奢靡而重義氣學業，傳為美談", meta: "100% 免費 · 子弟文才 +2、武藝 +2、親情 +3 · 清譽 +3 · 聲望 +3", prob: 100, action: "evt_fm_cs_mentor" },
          { title: "【叮囑亂世交友須留三分分寸，先觀其行再定深交】老成持重，鍛鍊子弟識人之明", meta: "100% 免費 · 子弟計謀 +2 · 定力 +5 · 聲望 +4", prob: 100, action: "evt_fm_cs_caution" }
        ]
      },
      {
        id: "evt_fam_child_romance", category: "hol", tone: "tradeoff",
        reqCond: () => !!unmarriedAdultChild && !!childLovePeerNpc,
        targetChildId: unmarriedAdultChild ? unmarriedAdultChild.id : null,
        targetNpcId: childLovePeerNpc ? childLovePeerNpc.id : null,
        title: "情竇初開 · 成年子弟傾心名士叩請成全",
        cg: CG_BANNERS.wedding_banquet,
        desc: `燭影搖紅，已屆婚齡的第 ${unmarriedAdultChild ? unmarriedAdultChild.generation : 2} 代子弟「${unmarriedAdultChild ? unmarriedAdultChild.name : "子弟"}」耳根泛紅地跪於書案前，鼓起勇氣稟告家主：自己與九州才俊「${childLovePeerNpc ? childLovePeerNpc.name : "心儀之人"}」多次雅集同行已互生傾慕、兩情相悅，懇請家主代為下聘成全這段良緣！`,
        choices: [
          { title: `【備聘銀 110 兩順水推舟 · 親自主持二人大婚定親】成全小兒女真情，喜結兩姓良緣`, meta: `耗銀 110 · 100% 立即為「${unmarriedAdultChild ? unmarriedAdultChild.name : "子弟"}」與「${childLovePeerNpc ? childLovePeerNpc.name : "佳婿"}」成親 · 親情 +5 · 和睦 +4 · 聲望 +4`, prob: 100, costSilver: 110, action: "evt_fm_cr_marry" },
          { title: "【溫言嘉許真情，約定待來年功名或家業再進一階便行大禮】既顧全心意亦激勵上進", meta: "100% 免費 · 子弟文才 +2、親情 +5 · 對方友誼 +5 · 清譽 +5", prob: 100, action: "evt_fm_cr_wait" },
          { title: "【以門第大局為重婉勸先專心族務、暫緩私情】嚴守世家規矩，穩固清望", meta: "100% 免費 · 清譽 +5 · 定力 +5（子弟略感失落親情 -5）", prob: 100, action: "evt_fm_cr_forbid" }
        ]
      },
      {
        id: "evt_fam_spouse_crisis", category: "hol", tone: "crisis",
        reqCond: () => !!spouseEventTarget,
        targetNpcId: spouseEventTarget ? spouseEventTarget.id : null,
        title: "護短風波 · 枕邊人赴會遭權貴紈絝刁難",
        cg: CG_BANNERS.garden_banquet,
        desc: `${hasServants ? "貼身隨從氣喘吁吁趕回書齋急報" : "與同席鄰友一同匆匆趕來報信"}：${spouseEventTarget && spouseEventTarget.isSpouse ? "正室" : "側君"}「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」今日出席城南花會茶席時，竟遭一名目中無人的權閥紈絝言語輕薄、故意潑茶刁難，滿座賓客俱在冷眼旁觀${state.clanName}如何處置！`,
        choices: [
          { title: `【策馬親赴茶會護短 · 當眾逼狂徒向「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」賠罪】不容枕邊人受半點委屈，威震全城`, meta: `勝算 ${combatProb}% · 免費 · 成功伴侶友誼 +4、愛戀 +4、後宅和睦 +4、聲望 +4；略生推擠健康 -3（伴侶仍深感暖意愛戀 +3）`, prob: combatProb, action: "evt_fm_sp_defend" },
          { title: "【冷眼收集對方商鋪稅弊，三日內暗斷其財路反殺】殺人誅心，讓狂徒家族親自登門磕頭謝罪", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +2、聲望 +4、伴侶友誼 +4、愛戀 +3、後宅和睦 +3；未竟全功仍得計謀 +1`, prob: witProb, action: "evt_fm_sp_scheme" },
          { title: "【先接枕邊人回暖閣溫言撫慰 · 並斥銀 60 兩增配貼身護衛】體貼安撫為上，杜絕日後再遭騷擾", meta: "耗銀 60 · 100% 伴侶友誼 +3、愛戀 +5 · 後宅和睦 +4 · 心情 +3", prob: 100, costSilver: 60, action: "evt_fm_sp_comfort" }
        ]
      },
      {
        id: "evt_fam_palace_intrigue", category: "hol", tone: "crisis",
        reqCond: () => !!activePalaceConsort,
        title: "深宮暗箭 · 入宮君侍密箋急報後宮構陷",
        cg: CG_BANNERS.edict_gate,
        desc: `深夜一隻信鴿悄然落在書齋窗欞——竟是在洛京深宮侍君的本宗子弟「${activePalaceConsort ? activePalaceConsort.name : "宮中族親"}」（${activePalaceConsort ? (activePalaceConsort.rankTitle || activePalaceConsort.title || "君侍") : "君侍"}）託心腹送出的密箋！信中稱宮內嫉妒他得寵的對頭暗中設局栽贓巫蠱違禁物，急需本宗裡應外合化解危局！`,
        choices: [
          { title: "【連夜籌銀 95 兩打通內廷近侍反栽贓證、助君侍步步高升】財勢通神，反手徹底扳倒宮中對頭", meta: "耗銀 95 · 100% 化解宮變 · 君侍月例永久 +15 兩 · 聲望 +4 · 權勢 +3", prob: 100, costSilver: 95, action: "evt_fm_pi_bribe" },
          { title: "【調動族中暗探截獲偽物來源，呈交御史臺反殺政敵】以智謀洗清嫌疑並博天子深信", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、朝廷忌憚 -3、計謀 +2；受阻仍保君侍平安僅微損聲望 -4`, prob: witProb, action: "evt_fm_pi_intel" },
          { title: "【密諭君侍稱病避寵韜光養晦，以靜制動度過風頭】不露鋒芒保得安穩長久", meta: "100% 免費 · 君侍安然無恙 · 定力 +3 · 朝廷忌憚 -5", prob: 100, action: "evt_fm_pi_lowkey" }
        ]
      },
      {
        id: "evt_fam_cadet_elder_council", category: "hol", tone: "blessing",
        reqCond: () => !!activeCadetHouse || !!activeRetiredElder,
        title: activeRetiredElder ? "元老垂訓 · 先代長輩臨軒共議族計" : "分房敬宗 · 別房房主歸宗獻策反哺",
        cg: CG_BANNERS.ancestral,
        desc: activeRetiredElder
          ? `清晨宗祠香煙裊裊，致仕頤養的先代元老「${activeRetiredElder.name}」拄杖步入正堂，將多年歷練總結的朝野權謀與治家秘冊交至你手中，並細細垂詢族中後輩近況，言辭殷切充滿期許！`
          : `紅塵萬里不斷宗脈！昔年析產立戶的同姓別房「${activeCadetHouse ? activeCadetHouse.houseName : "別房"}」房主「${activeCadetHouse ? (activeCadetHouse.currentHeadName || activeCadetHouse.founderName) : "族親"}」率車隊滿載土儀歸宗祭祖，更願與大宗聯手拓展跨郡商路！`,
        choices: [
          { title: "【焚香奉茶恭聽治家錦囊與朝野秘策】虛心受教增益智略，滿族交口稱賢", meta: "100% 免費 · 計謀 +2 · 文才 +2 · 聲望 +4 · 清譽 +3", prob: 100, action: "evt_fm_ce_wisdom" },
          { title: "【聯手大宗與別房共闢新商路分潤紅利】宗族同心合力生財，銀庫充盈", meta: "100% 免費 · 獲聯營紅利銀 +145 兩 · 商才 +2 · 聲望 +5", prob: 100, action: "evt_fm_ce_trade" },
          { title: "【撥銀 50 兩設宗祠闔族家宴賞賜後輩】趁長輩與別房歸聚大開家宴，凝聚闔族人心", meta: "耗銀 50 · 100% 在府子嗣親情 +3 · 後宅和睦 +4 · 聲望 +4 · 心情 +4", prob: 100, costSilver: 50, action: "evt_fm_ce_feast" }
        ]
      },
      {
        id: "evt_life_friend_betrayal_or_aid", category: "hol", tone: "tradeoff",
        reqCond: () => !!aidFriendNpc,
        targetNpcId: aidFriendNpc ? aidFriendNpc.id : null,
        title: "雪中送炭 · 摯交遭債主逼門急求援手",
        cg: CG_BANNERS.market,
        desc: `細雨初歇，向來重情義的知交「${aidFriendNpc ? aidFriendNpc.name : "故友"}」竟罕見地神色窘迫登門拜訪——原來對方家中遭黑心票號設套連環算利，債主限三日內交出急銀，否則便要查封祖產，情急之下特來懇請你拉上一把！`,
        choices: [
          { title: `【二話不說撥銀 90 兩替「${aidFriendNpc ? aidFriendNpc.name : "摯友"}」清償急債】患難見真情，從此生死相託`, meta: "耗銀 90 · 100% 對方友誼 +5、默契 +4 · 清譽 +4 · 聲望 +4（載入生平義舉事蹟）", prob: 100, costSilver: 90, action: "evt_lf_fa_pay" },
          { title: "【親攜帳冊與律條直赴票號拆穿高利騙局】憑商才與口才不花一文逼退奸商", meta: `勝算 ${comProb}% · 免費 · 成功對方友誼 +4、商才 +2、聲望 +3；未談妥仍替對方緩期一月（友誼 +4）`, prob: comProb, action: "evt_lf_fa_audit" },
          { title: "【婉言近來家庫吃緊，僅奉茶安撫致歉】明哲保身不擔外債，惟難免令故人失望", meta: "100% 免費 · 定力 +4（對方略覺寒心友誼 -5）", prob: 100, action: "evt_lf_fa_decline" }
        ]
      },
      {
        id: "evt_life_romance_moonlit_vow", category: "romance", tone: "blessing",
        reqCond: () => !!moonVowTarget,
        targetNpcId: moonVowTarget ? moonVowTarget.id : null,
        title: "月下共誓 · 心上人執手細訴長相守",
        cg: CG_BANNERS.chamber,
        desc: `銀月懸於花影之間，與你情意日深的「${moonVowTarget ? moonVowTarget.name : "心上人"}」獨自候在迴廊石階旁，見你走近便輕輕握住你微涼的手指，眼波在月光下流轉著說不盡的溫柔與眷戀，低聲道亂世風雨難測，唯有此刻掌心相貼方覺此生無憾。`,
        choices: [
          { title: `【執手共誓細水長流 · 與「${moonVowTarget ? moonVowTarget.name : "心上人"}」互許不離不棄】深情相約，將真心刻入歲月`, meta: "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 情意 +4 · 心情 +4（載入情緣生平事蹟）", prob: 100, action: "evt_lf_mv_vow" },
          { title: "【趁月色濃情攜手入暖閣纏綿一夜】抵死纏綿細品彼此溫度，展開完整長篇歡好", meta: "100% 免費 · 觸發完整三千字深情歡好劇情 · 友誼 +3 · 愛戀 +5 · 情動 +4", prob: 100, action: "evt_lf_mv_night" },
          { title: "【於花箋對題雙絕句互贈珍藏】風雅清絕，留下傳世情詩佳話", meta: "100% 免費 · 文才 +2 · 藝才 +2 · 友誼 +3 · 愛戀 +3 · 清譽 +5", prob: 100, action: "evt_lf_mv_poem" }
        ]
      },
      {
        id: "evt_life_rival_reconcile_duel", category: "chaos", tone: "tradeoff",
        reqCond: () => !!rivalEventNpc,
        targetNpcId: rivalEventNpc ? rivalEventNpc.id : null,
        title: "宿敵狹路 · 恩怨積深今朝定分曉",
        cg: CG_BANNERS.war,
        desc: `長街暮色沉沉，竟與積怨已深的宿敵「${rivalEventNpc ? rivalEventNpc.name : "仇家"}」在朱雀橋頭狹路相逢！對方冷笑按劍攔在馬前，周圍行人紛紛避讓，這筆糾纏許久的舊帳眼看就在今朝了斷！`,
        choices: [
          { title: `【拔劍迎戰「${rivalEventNpc ? rivalEventNpc.name : "宿敵"}」 · 橋頭快意恩仇】憑武藝當街擊潰宿敵揚眉吐氣`, meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、軍功 +4、聲望 +4；大敗重傷健康 -5（傷重致命恐當場殉節、由二代繼位！）`, prob: combatProb, action: "evt_lf_rd_duel" },
          { title: "【暗遞其貪墨不法密卷予巡城司 · 借王法送仇家下獄】不費一兵一卒讓宿敵身陷囹圄三月", meta: `勝算 ${witProb}% · 免費 · 成功宿敵收押下獄 3 月、計謀 +2、聲望 +4、清譽 +3；未能坐實反遭反咬聲望 -5`, prob: witProb, action: "evt_lf_rd_jail" },
          { title: "【舉壺相邀橋畔小樓談判 · 試圖化干戈為玉帛】亂世多一敵不如多一助，展現世家器量", meta: `勝算 ${chaProb}% · 免費 · 成功化解血仇宿怨、對方好感大幅回暖（友誼 +5）、清譽 +4、聲望 +4；談判破裂不歡而散心情 -5`, prob: chaProb, action: "evt_lf_rd_peace" }
        ]
      },
      // ==================== PHASE 122: 8 NEW PROTAGONIST & FAMILY MEMBER EVENTS ====================
      {
        id: "evt_fam_child_talent_contest", category: "hol", tone: "blessing",
        reqCond: () => !!contestChild,
        targetChildId: contestChild ? contestChild.id : null,
        title: "少年雙魁 · 郡城文武才俊大比",
        cg: CG_BANNERS.academy_courtyard,
        desc: `秋高氣爽，${pref.name}郡學與校場聯手舉辦一年一度「少年文武雙魁大比」，各家世家子弟雲集角逐。族中第 ${contestChild ? contestChild.generation : 2} 代子弟「${contestChild ? contestChild.name : "子弟"}」摩拳擦掌，一早便整好衣冠前來請示家主該主攻文試策論還是演武射藝！`,
        choices: [
          { title: `【命「${contestChild ? contestChild.name : "子弟"}」主攻文試策論 · 以詞章驚艷全場】`, meta: `勝算 ${Math.min(95, Math.max(38, Math.round(35 + ((contestChild?.stats?.lit || 45) * 0.65))))}% · 免費 · 成功子弟文才 +3、藝才 +2、親情 +4、聲望 +4、清譽 +3；未奪魁仍增文才 +1`, prob: Math.min(95, Math.max(38, Math.round(35 + ((contestChild?.stats?.lit || 45) * 0.65)))), action: "evt_fm_tc_lit" },
          { title: `【命「${contestChild ? contestChild.name : "子弟"}」登校場比試騎射武藝 · 威震同儕】`, meta: `勝算 ${Math.min(95, Math.max(38, Math.round(35 + ((contestChild?.stats?.mar || 45) * 0.65))))}% · 免費 · 成功子弟武藝 +3、魅力 +2、親情 +4、聲望 +4、軍功 +3；惜敗仍增武藝 +1`, prob: Math.min(95, Math.max(38, Math.round(35 + ((contestChild?.stats?.mar || 45) * 0.65)))), action: "evt_fm_tc_mar" },
          { title: "【親赴考場全程陪同指點 · 重歷練勝於一時勝負】", meta: "100% 免費 · 子弟文武各 +1、親情 +4 · 清譽 +5 · 後宅和睦 +3", prob: 100, action: "evt_fm_tc_mentor" }
        ]
      },
      {
        id: "evt_fam_spouse_kin_feast", category: "romance", tone: "blessing",
        reqCond: () => !!spouseWithClan,
        targetNpcId: spouseWithClan ? spouseWithClan.id : null,
        title: "歸省本家 · 枕邊人故族設宴相邀",
        cg: CG_BANNERS.garden_banquet,
        desc: `晨光微煦，${spouseWithClan && spouseWithClan.isSpouse ? "正室" : "側君"}「${spouseWithClan ? spouseWithClan.name : "伴侶"}」手捧一封紅箋含笑走來——原來其本家宗族近來舉辦家宴，特備下請帖誠邀你偕枕邊人一道歸省敘舊。對方雖嘴上客氣，眉眼間卻藏不住想在你面前炫耀自家年少趣事的歡喜。`,
        choices: [
          { title: "【備銀 75 兩採辦珍茶蜀錦厚禮偕行歸省】周全禮數給足枕邊人顏面，親家合歡", meta: "耗銀 75 · 100% 伴侶友誼 +4、愛戀 +4 · 親家世家友好 +4 · 後宅和睦 +4 · 聲望 +4", prob: 100, costSilver: 75, action: "evt_fm_sk_gift" },
          { title: "【席間以文才風儀折服本家宗長 · 替枕邊人爭光】憑氣度談吐贏得滿堂敬重", meta: `勝算 ${witProb}% · 免費 · 成功文才 +2、聲望 +4、清譽 +4、伴侶友誼 +4、愛戀 +4、本家友好 +3；平穩應對亦得友誼 +5、愛戀 +5`, prob: witProb, action: "evt_fm_sk_poetry" },
          { title: `【趁宴歇牽著「${spouseWithClan ? spouseWithClan.name : "伴侶"}」漫步其年少常坐的梅林私語】偷得浮生半日甜`, meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4 · 情意 +3 · 心情 +4", prob: 100, action: "evt_fm_sk_intimate" }
        ]
      },
      {
        id: "evt_fam_sibling_rivalry", category: "hol", tone: "tradeoff",
        reqCond: () => siblingPairKids.length >= 2,
        targetChildId: siblingPairKids[0] ? siblingPairKids[0].id : null,
        targetChildId2: siblingPairKids[1] ? siblingPairKids[1].id : null,
        title: "雙子爭先 · 兄弟較勁暗起齟齬",
        cg: CG_BANNERS.ancestral,
        desc: `午後院中傳來一陣爭執聲——族中「${siblingPairKids[0] ? siblingPairKids[0].name : "長子"}」與「${siblingPairKids[1] ? siblingPairKids[1].name : "次子"}」因功課評比與家務分派互不相讓，兩名少年各執己見、眼看就要紅著眼圈鬧僵，都等著你這位家主居中裁斷！`,
        choices: [
          { title: "【一碗水端平 · 逐一細數二人長處溫言化解】讓兄弟明瞭各有所長無分高下", meta: "100% 免費 · 二人親情 +4 · 後宅和睦 +4 · 心情 +4", prob: 100, action: "evt_fm_sr_fair" },
          { title: "【順勢交辦一樁須二人通力合作的族務 · 化競爭為默契】以實務鍛鍊兄弟同心", meta: "100% 免費 · 二人商才與計謀各 +2、親情 +3 · 後宅和睦 +4 · 聲望 +3", prob: 100, action: "evt_fm_sr_cooperate" },
          { title: "【嚴肅訓飭同室不可相煎 · 罰二人共抄家訓自省】立威正風，戒驕戒躁", meta: "100% 免費 · 二人文才各 +2 · 定力 +4 · 清譽 +3（二人親情各 -3）", prob: 100, action: "evt_fm_sr_strict" }
        ]
      },
      {
        id: "evt_fam_retainer_counsel", category: "hol", tone: "blessing",
        reqCond: () => !!anyRetainer,
        targetNpcId: anyRetainer ? anyRetainer.id : null,
        title: "幕府忠諫 · 門客挑燈呈獻破局秘策",
        cg: CG_BANNERS.study,
        desc: `更漏已過二鼓，忠心耿耿的府中門客「${anyRetainer ? anyRetainer.name : "門客"}」猶未歇息，手捧一冊寫滿批註的細卷前來求見。他細察近月${hasCommerce ? "九州貨殖商情與稅務脈動" : (effOff >= 1 ? "朝野政局與州府動向" : "本郡時勢與世家消長")}，熬了三宿擬出一條兼顧進退的良策，懇請家主定奪。`,
        choices: [
          { title: `【採納「${anyRetainer ? anyRetainer.name : "門客"}」秘策雷霆推行 · 搶佔先機】信任幕僚放手施為`, meta: `勝算 ${witProb}% · 免費 · 成功獲利銀 +115 兩、計謀 +2、聲望 +4、門客友誼 +4、默契 +4；遇波折仍得計謀 +1、友誼 +5`, prob: witProb, action: "evt_fm_rc_adopt" },
          { title: "【賜銀 55 兩與錦緞厚賞忠諫 · 彰顯禮賢下士】重賞之下幕府歸心", meta: "耗銀 55 · 100% 門客友誼 +5、默契 +4 · 清譽 +3 · 後宅和睦 +5", prob: 100, costSilver: 55, action: "evt_fm_rc_reward" },
          { title: "【留他在燈下溫酒對酌 · 共話亂世抱負至天明】以知音相待，勝過千金賞賜", meta: "100% 免費 · 門客友誼 +4、默契 +3 · 心情 +4 · 定力 +3", prob: 100, action: "evt_fm_rc_drink" }
        ]
      },
      {
        id: "evt_life_friendship_crossroads", category: "hol", tone: "tradeoff",
        reqCond: () => !pureLockedGlobal && !!crossroadsNpc,
        targetNpcId: crossroadsNpc ? crossroadsNpc.id : null,
        title: "紅塵抉擇 · 知交燈下試探心意",
        cg: CG_BANNERS.festival_lantern,
        desc: `晚風拂過長橋花燈，與你往來日密的「${crossroadsNpc ? crossroadsNpc.name : "知交"}」今日並肩散步時格外沉默。行至柳蔭無人處，他忽然停步回眸，指尖輕輕摩挲著衣袖，似笑非笑卻藏著幾分緊張問道：「${p.name}，咱們相識這許久……在你心裡，我究竟是一輩子把酒論道的知交，還是……能再往前走一步的人？」`,
        choices: [
          { title: `【坦誠相告「願結一世肝膽知己」 · 正式定調純友情路線】止乎清交，相伴江湖無猜忌`, meta: "100% 免費 · 鎖定純友情路線（不再累計愛戀）· 友誼 +5 · 默契 +4 · 清譽 +3 · 心情 +4", prob: 100, action: "evt_lf_fc_friend" },
          { title: `【輕握他微涼的指尖微笑點頭 · 正式開啟細水長流愛戀】捅破窗紙，讓心動落地生根`, meta: "100% 免費 · 切換發展愛戀路線 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 心情 +4", prob: 100, action: "evt_lf_fc_romance" },
          { title: "【含笑舉盞道「來日方長，順其自然」 · 暫留三分餘韻】不急定論，留待歲月水到渠成", meta: "100% 免費 · 維持自由走向 · 友誼 +3 · 默契 +3 · 定力 +3 · 心情 +3", prob: 100, action: "evt_lf_fc_natural" }
        ]
      },
      {
        id: "evt_life_sworn_tribulation", category: "chaos", tone: "crisis",
        reqCond: () => !!swornFreeNpc,
        targetNpcId: swornFreeNpc ? swornFreeNpc.id : null,
        title: "金蘭患難 · 義兄弟遇伏星夜求援",
        cg: CG_BANNERS.war,
        desc: `深夜一聲急促的竹哨劃破長空——與你八拜結義的金蘭兄弟「${swornFreeNpc ? swornFreeNpc.name : "義兄弟"}」竟在城外官道遭一夥悍匪與腐吏私兵前後夾擊，退守古渡口苦戰待援，差心腹拼死衝出重圍向你遞來求救血書！`,
        choices: [
          { title: `【提槍策馬殺入重圍 · 與「${swornFreeNpc ? swornFreeNpc.name : "義兄弟"}」並肩血戰破敵】不求同年同月生，患難見真情`, meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、軍功 +3、聲望 +4、義兄友誼 +5、默契 +5；負傷健康 -4（極險恐殉義由二代繼位，仍保義兄脫困）`, prob: combatProb, action: "evt_lf_st_charge" },
          { title: "【四面山坡布設疑兵火把虛張聲勢 · 智驚伏敵解圍】巧用地形兵不血刃救出義兄", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +2、清譽 +3、聲望 +4、義兄友誼 +4、默契 +4；小挫仍掩護脫圍（友誼 +5）`, prob: witProb, action: "evt_lf_st_scheme" },
          { title: "【急撥 80 兩銀僱請重甲鏢師與巡兵接應】穩妥保得二人毫髮無損歸來", meta: "耗銀 80 · 100% 平安救回 · 義兄友誼 +4、默契 +3 · 聲望 +3 · 和睦 +3", prob: 100, costSilver: 80, action: "evt_lf_st_silver" }
        ]
      },
      {
        id: "evt_life_romance_rain_shelter", category: "romance", tone: "blessing",
        reqCond: () => !!rainShelterTarget,
        targetNpcId: rainShelterTarget ? rainShelterTarget.id : null,
        title: "驟雨同簷 · 竹亭共傘細訴衷腸",
        cg: CG_BANNERS.chamber,
        desc: `午後晴空忽轉驟雨，豆大雨點密密打在青瓦竹葉間。你與心儀之人「${rainShelterTarget ? rainShelterTarget.name : "心上人"}」倉促避入城郊臨水竹亭，兩人肩頭皆沾了些許涼意。雨幕將塵世喧囂隔絕在外，對方抬眸望進你雙色異瞳，呼吸微熱地靠過半步，衣袖間幽香與濕潤雨氣悄然交織。`,
        choices: [
          { title: `【輕手替「${rainShelterTarget ? rainShelterTarget.name : "心上人"}」拭去髮梢雨水 · 相擁取暖傾訴深情】溫柔細膩情意漸濃`, meta: "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 情意 +3 · 心情 +4", prob: 100, action: "evt_lf_rr_tender" },
          { title: "【趁雨勢未歇相攜入暖舍榻畔 · 抵死纏綿共度旖旎春宵】情難自禁化作熾熱歡好", meta: "100% 免費 · 觸發完整三千字深情歡好劇情 · 友誼 +4 · 愛戀 +5 · 默契 +4 · 情動 +4", prob: 100, action: "evt_lf_rr_passion" },
          { title: "【共撐一把油紙傘踏雨緩歸 · 並肩慢行細數來日方長】細水長流最動人心", meta: "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +3 · 清譽 +3 · 和睦 +3 · 心情 +4", prob: 100, action: "evt_lf_rr_umbrella" }
        ]
      },
      {
        id: "evt_life_scholar_salon", category: "hol", tone: "blessing",
        reqCond: () => socialTier >= 1 || (p.stats.lit || 0) >= 50 || (p.examRank || 0) >= 1,
        title: "杏壇雅辯 · 九州名士高閣論治道",
        cg: CG_BANNERS.teahouse_salon,
        desc: `暮春清風送爽，${pref.name}杏壇名宿在臨江高閣舉辦「安民治世雅辯」，四方儒生、仕宦與游俠才俊雲集一堂。席間就亂世賑糧、均賦與禮樂教化各抒己見，主講先生見你神采沉靜，特意微笑示意請你發表高論。`,
        choices: [
          { title: "【登席侃侃而談安民實策 · 以真知灼見折服四座】一鳴驚人贏得朝野清望", meta: `勝算 ${witProb}% · 免費 · 成功文才 +2、計謀 +2、聲望 +4、清譽 +4、政績 +3；小有爭鋒亦得文才 +1`, prob: witProb, action: "evt_lf_ss_debate" },
          { title: "【斥銀 45 兩備名茶雅點遍交席間才俊】以茶會友，結識兩位投契名士", meta: "耗銀 45 · 100% 結識 2 位同階名士（友誼 +4）· 魅力 +2 · 心情 +4", prob: 100, costSilver: 45, action: "evt_lf_ss_befriend" },
          { title: "【謙居末座虛心記錄各方嘉言 · 韜光養晦】低調積學反獲名宿暗讚", meta: "100% 免費 · 文才 +2 · 定力 +3 · 清譽 +5", prob: 100, action: "evt_lf_ss_listen" }
        ]
      },
      // ==================== PHASE 123: 8 NEW PROTAGONIST & FAMILY MEMBER EVENTS ====================
      {
        id: "evt_fam_child_illness", category: "hol", tone: "crisis",
        reqCond: () => !!aliveKid,
        targetChildId: aliveKid ? aliveKid.id : null,
        targetNpcId: townHealerNpc ? townHealerNpc.id : null,
        title: "骨肉牽掛 · 子嗣深夜突染寒熱",
        cg: CG_BANNERS.apothecary_hall,
        desc: `三更風冷，族中第 ${aliveKid ? aliveKid.generation : 2} 代子嗣「${aliveKid ? aliveKid.name : "幼子"}」忽感風寒發起高熱，小臉燒得通紅、在錦被間呢喃呼喚家主。眼下夜深露重，必須立刻定奪救治之法！`,
        choices: [
          { title: `【星夜備銀 60 兩急請${townHealerNpc ? `名醫「${townHealerNpc.name}」` : "杏林名醫"}過府施針】重金求醫萬無一失`, meta: `耗銀 60 · 100% 速癒 · 子弟親情 +4 · 後宅和睦 +4 · 心情 +3${townHealerNpc ? ` · 名醫「${townHealerNpc.name}」友誼 +4` : ""}`, prob: 100, costSilver: 60, action: "evt_fm_ci_healer" },
          { title: `【親自守榻照方煎藥退燒至黎明】骨肉連心寸步不離`, meta: `勝算 ${witProb}% · 免費 · 成功子弟親情 +5、和睦 +4、清譽 +5；微倦體力 -3 仍退熱（親情 +3）`, prob: witProb, action: "evt_fm_ci_vigil" },
          { title: "【取出府中常備驅寒散穩妥調護】沉著處置靜候藥效", meta: "100% 免費 · 子弟親情 +3 · 定力 +3 · 心情 +5", prob: 100, action: "evt_fm_ci_herb" }
        ]
      },
      {
        id: "evt_fam_child_charity", category: "hol", tone: "blessing",
        reqCond: () => !!contestChild,
        targetChildId: contestChild ? contestChild.id : null,
        title: "仁心傳家 · 子弟城門自設義粥棚",
        cg: CG_BANNERS.tax_street,
        desc: `清晨歸來途經城門，忽見一群流民正井然有序地排隊領取熱粥——走近一看，掌勺分粥的竟是族中第 ${contestChild ? contestChild.generation : 2} 代子弟「${contestChild ? contestChild.name : "子弟"}」！他悄悄攢下月例銀子濟貧，見你來到有些靦腆卻目光澄澈地請示該如何妥善接續。`,
        choices: [
          { title: `【欣然撥銀 65 兩添糧擴大義粥棚 · 揚${state.clanName}仁聲】成全赤子善念`, meta: "耗銀 65 · 100% 子弟魅力 +2、親情 +4 · 清譽 +4 · 家族聲望 +4（載入子弟生平紀事）", prob: 100, costSilver: 65, action: "evt_fm_cc_expand" },
          { title: `【親授「${contestChild ? contestChild.name : "子弟"}」施粥籌糧與記帳核算之法】仁德與實幹兼修`, meta: "100% 免費 · 子弟商才 +2、計謀 +2、親情 +4 · 聲望 +3 · 清譽 +5", prob: 100, action: "evt_fm_cc_teach" },
          { title: "【摸頭溫言嘉勉其悲憫赤子之心】慈愛鼓勵勝過千金", meta: "100% 免費 · 子弟親情 +4 · 後宅和睦 +4 · 心情 +4", prob: 100, action: "evt_fm_cc_praise" }
        ]
      },
      {
        id: "evt_fam_spouse_anniversary_gift", category: "romance", tone: "blessing",
        reqCond: () => !!spouseEventTarget,
        targetNpcId: spouseEventTarget ? spouseEventTarget.id : null,
        title: "燭影巧思 · 枕邊人親製信物贈君",
        cg: CG_BANNERS.chamber,
        desc: `晚燈初上，${spouseEventTarget && spouseEventTarget.isSpouse ? "正室" : "側君"}「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」微垂眼睫從袖中取出一只錦盒——裡頭竟是他瞞著你熬了數夜親手雕琢佩飾與繡製的雲紋玉珮香囊，指腹還留著微淺刻痕，輕聲笑道：「不知合不合你心意。」`,
        choices: [
          { title: `【當場佩於腰間將「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」擁入懷中細吻眉眼】珍重萬分深情款款`, meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4、默契 +4 · 和睦 +4 · 心情 +4", prob: 100, action: "evt_fm_sg_cherish" },
          { title: "【熄去外燈攜手入錦帳 · 以滿室春宵回應這份痴心】展開完整三千字深情歡好", meta: "100% 免費 · 觸發完整三千字溫存劇情 · 伴侶友誼 +4、愛戀 +5、默契 +4", prob: 100, action: "evt_fm_sg_night" },
          { title: "【備銀 65 兩親購同源白玉扳指回贈作雙玉定情】禮尚情濃琴瑟和鳴", meta: "耗銀 65 · 100% 伴侶友誼 +5、愛戀 +5、默契 +4 · 和睦 +4 · 情意 +4 · 聲望 +5", prob: 100, costSilver: 65, action: "evt_fm_sg_return" }
        ]
      },
      {
        id: "evt_fam_spouse_jealous_gossip", category: "romance", tone: "tradeoff",
        reqCond: () => !!spouseEventTarget,
        targetNpcId: spouseEventTarget ? spouseEventTarget.id : null,
        title: "流言微醋 · 坊間妄議引伴侶暗生醋意",
        cg: CG_BANNERS.teahouse_salon,
        desc: `坊間茶肆忽傳有外郡俊彥對你傾慕不已、託人遞了題詩折扇。你歸來時，${spouseEventTarget && spouseEventTarget.isSpouse ? "正室" : "側君"}「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」表面雲淡風輕替你斟茶，眼尾卻微不可察地染上一絲酸意，語帶試探問起那位外郡才俊的風采。`,
        choices: [
          { title: `【輕按他微緊的指尖含笑起誓「此心唯你一人」】柔聲安撫瞬間融化醋意`, meta: "100% 免費 · 伴侶友誼 +4、愛戀 +4 · 後宅和睦 +4 · 心情 +4", prob: 100, action: "evt_fm_sj_reassure" },
          { title: "【低首吻落微紅耳垂笑逗其吃醋模樣極為動人】打趣調情反添暖閣情趣", meta: "100% 免費 · 伴侶友誼 +4、愛戀 +5、默契 +4 · 心情 +4", prob: 100, action: "evt_fm_sj_tease" },
          { title: "【當眾澄清流言並盛讚枕邊人賢德 · 護全伴侶體面】堂正堵住悠悠眾口", meta: "100% 免費 · 清譽 +4 · 聲望 +3 · 伴侶友誼 +4、愛戀 +3 · 和睦 +4", prob: 100, action: "evt_fm_sj_clear" }
        ]
      },
      {
        id: "evt_fam_elder_secret_vault", category: "hol", tone: "blessing",
        reqCond: () => !!activeRetiredElder || hasHall || (state.generation || 1) >= 2,
        title: "先祖遺澤 · 密匣舊卷揭百年人情",
        cg: CG_BANNERS.ancestral,
        desc: `${activeRetiredElder ? `致仕元老「${activeRetiredElder.name}」於${hasHall ? "宗祠" : "祖宅舊龕"}開啟一只塵封已久的烏木暗匣` : `整理${hasHall ? "宗祠" : "祖宅舊龕"}舊檔時，你在香案暗格中尋出一軸塵封多年的先祖手記`}——裡頭詳載著早年先祖曾於危難之際傾囊搭救某家九州望族，並存有一紙親筆欠契與致謝信物，今朝該族已然興盛，此份舊諾正好可用！`,
        choices: [
          { title: "【憑舊契與故交世家兌現昔日資助承諾】化陳年人情為現銀實益", meta: "100% 免費 · 收回謝儀白銀 +130 兩 · 商才 +2 · 聲望 +5", prob: 100, action: "evt_fm_es_claim" },
          { title: "【當眾焚毀陳年債契以示不挾恩圖報】大度義氣轟動九州門閥", meta: "100% 免費 · 清譽 +4 · 聲望 +4 · 友族世家關係 +4", prob: 100, action: "evt_fm_es_honor" },
          { title: "【將先祖手記供於堂前領族中子嗣研讀傳承】薪火相傳增益家學", meta: "100% 免費 · 在府子嗣文才 +2、計謀 +1 · 後宅和睦 +4 · 清譽 +3", prob: 100, action: "evt_fm_es_study" }
        ]
      },
      {
        id: "evt_life_childhood_friend_reunion", category: "hol", tone: "blessing",
        reqCond: () => !!reunionNpc,
        targetNpcId: reunionNpc ? reunionNpc.id : null,
        title: "故人重逢 · 長橋偶遇昔年同窗",
        cg: CG_BANNERS.market,
        desc: `細雨薄霧間途經${pref.name}青石長橋，你忽見茶棚簷下一道似曾相識的青衫背影——上前相認，竟是年少曾共研墨硯的故人「${reunionNpc ? reunionNpc.name : "舊窗故友"}」！對方近月旅途盤纏遭竊正窘迫難言，見你神采依舊既驚喜又微感羞赧。`,
        choices: [
          { title: `【設席款待並厚贈 50 兩盤纏助「${reunionNpc ? reunionNpc.name : "故人"}」度過難關】患難重逢最見真心`, meta: "耗銀 50 · 100% 結識並友誼 +5、默契 +4 · 清譽 +3 · 聲望 +3", prob: 100, costSilver: 50, action: "evt_lf_cr_host" },
          { title: "【親筆修書引薦門路助其重振營生】授人以漁顯世家器局", meta: `勝算 ${witProb}% · 免費 · 成功計謀 +2、聲望 +3、對方友誼 +4、默契 +3；未即刻定妥仍得友誼 +5`, prob: witProb, action: "evt_lf_cr_recommend" },
          { title: "【同坐茶棚分飲熱茶細數少年舊夢】清茶淡話不傷故人自尊", meta: "100% 免費 · 對方友誼 +4 · 心情 +4 · 定力 +5", prob: 100, action: "evt_lf_cr_tea" }
        ]
      },
      {
        id: "evt_life_midnight_assassin", category: "chaos", tone: "crisis",
        reqCond: () => (socialTier >= 1 || (p.officialRank || 0) >= 1 || !state.revenge.resolved) && !!abductorNpc,
        targetNpcId: abductorNpc ? abductorNpc.id : null,
        title: "暗夜死士 · 蒙面刺客潛簷行刺",
        cg: CG_BANNERS.war,
        desc: `無月寒夜，瓦片忽傳一聲極輕微的異響——一道黑衣蒙面身影已如鬼魅般掠破窗紙，寒光直取你所在${hasHome ? "內室書案" : "燈下客榻"}！這名身手狠辣的死士顯然受暗敵買兇而來，千鈞一髮間唯有憑決斷化險為夷！`,
        choices: [
          { title: "【反手拔劍正面硬撼死士 · 欲生擒逼問幕後主使】以武止戈震懾暗敵", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、軍功 +3、聲望 +4${state.revenge?.resolved ? "" : "、血仇線索 +1"}；失手重創健康 -5（極險恐當場殉命由二代承祧！）`, prob: combatProb, action: "evt_lf_ma_fight" },
          { title: activeBg ? `【急喚貼身親衛「${activeBg.name}」聯手合圍生擒死士】親衛護駕萬無一失` : "【拉動案下暗鈴觸發疑陣圍困刺客】憑事先佈防智擒歹徒", meta: activeBg ? `100% 免費 · 平安擒賊繳賞銀 +90 兩 · 計謀 +2 · 聲望 +4 · 親衛好感 +4` : `勝算 ${witProb}% · 免費 · 成功繳賞銀 +90 兩、計謀 +2、聲望 +4；機關微偏擦傷健康 -3`, prob: activeBg ? 100 : witProb, action: "evt_lf_ma_trap" },
          { title: "【借書案掩護翻窗鳴哨召來巡城兵馬】先保周全不逞匹夫之勇", meta: "100% 免費 · 毫髮無損 · 定力 +3 · 清譽 +5", prob: 100, action: "evt_lf_ma_escape" }
        ]
      },
      {
        id: "evt_life_festival_lantern_wish", category: "hol", tone: "blessing",
        reqCond: () => !!lanternCompNpc,
        targetNpcId: lanternCompNpc ? lanternCompNpc.id : null,
        title: "千燈共渡 · 夜市河畔並肩放蓮燈",
        cg: CG_BANNERS.festival_lantern,
        desc: `晚風送暖，${pref.name}城河兩岸懸滿萬盞琉璃花燈，水面倒映著點點金輝。與你投契的「${lanternCompNpc ? lanternCompNpc.name : "知交"}」買來兩盞並蒂蓮花燈遞入你手中，笑道今宵燈火如晝，不如趁這片刻閒暇各許一樁心願隨波遠去。`,
        choices: [
          { title: `【虔誠合十祈願${state.clanName}基業長青、闔府安康】胸懷家族綿延大願`, meta: "100% 免費 · 家族聲望 +4 · 後宅和睦 +4 · 心情 +4 · 對方友誼 +3", prob: 100, action: "evt_lf_lw_clan" },
          { title: lanternCompIsRom ? `【輕握「${lanternCompNpc ? lanternCompNpc.name : "心上人"}」手腕低語「願歲歲花燈皆與君同看」】燈火深情細水長流` : `【與「${lanternCompNpc ? lanternCompNpc.name : "摯交"}」相視一笑共祝彼此平生順遂、清交長存】純摯友誼歷久彌堅`, meta: lanternCompIsRom ? "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 情意 +3 · 心情 +4" : "100% 免費 · 友誼 +5 · 默契 +4 · 清譽 +5 · 心情 +4（純友情不越界）", prob: 100, action: "evt_lf_lw_bond" },
          { title: `【拉著「${lanternCompNpc ? lanternCompNpc.name : "友人"}」聯手連闖河畔古韻燈謎攤奪彩】才氣默契驚艷夜市`, meta: `勝算 ${witProb}% · 免費 · 成功贏頭彩白銀 +95 兩、文才 +2、藝才 +1、對方友誼 +4、默契 +3；惜未奪魁亦增友誼 +5、心情 +3`, prob: witProb, action: "evt_lf_lw_riddle" }
        ]
      },
      // ==================== PHASE 124: 8 NEW PROTAGONIST & FAMILY MEMBER EVENTS ====================
      {
        id: "evt_fam_child_mentor_offer", category: "hol", tone: "blessing",
        reqCond: () => !!contestChild && !!mentorMasterNpc,
        targetChildId: contestChild ? contestChild.id : null,
        targetNpcId: mentorMasterNpc ? mentorMasterNpc.id : null,
        title: "名宿惜才 · 高人相中子嗣欲收門徒",
        cg: CG_BANNERS.academy_courtyard,
        desc: `九州名宿「${mentorMasterNpc ? mentorMasterNpc.name : "名師"}」偶遇第 ${contestChild ? contestChild.generation : 2} 代子嗣「${contestChild ? contestChild.name : "子弟"}」論學試劍，驚嘆其根骨悟性俱佳，特登門含笑提議願傾囊相授一季絕學！`,
        choices: [
          { title: `【備束脩茶禮 55 兩行正式拜師大禮】讓「${contestChild ? contestChild.name : "子弟"}」師從高人精進文武`, meta: "耗銀 55 · 100% 子弟文才 +2、武藝 +2、親情 +4 · 名宿友誼 +4 · 聲望 +4", prob: 100, costSilver: 55, action: "evt_fm_mo_accept" },
          { title: "【誠意以學養論道邀名宿免費留館指點】以文會友省費又長才", meta: `勝算 ${witProb}% · 免費 · 成功子弟文才 +2、計謀 +2、親情 +4、名宿友誼 +4、聲望 +4；未成仍獲贈卷文才 +1`, prob: witProb, action: "evt_fm_mo_gift" },
          { title: "【謙謝好意 · 親手調教世家子嗣根基】重家學傳承增父子情分", meta: "100% 免費 · 子弟親情 +4、文才 +1 · 後宅和睦 +4 · 清譽 +5", prob: 100, action: "evt_fm_mo_self" }
        ]
      },
      {
        id: "evt_fam_child_first_business", category: "hol", tone: "tradeoff",
        reqCond: () => !!teenOrAdultChild,
        targetChildId: teenOrAdultChild ? teenOrAdultChild.id : null,
        title: "少年試商 · 子弟請命獨掌時令商單",
        cg: CG_BANNERS.market,
        desc: `第 ${teenOrAdultChild ? teenOrAdultChild.generation : 2} 代子弟「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」近日細察坊市茶葉與藥材行市，興奮地捧著手繪價目表來求見：懇請家主撥給 60 兩本銀，讓他親自談一筆時令小單磨礪貨殖本領！`,
        choices: [
          { title: `【慨然撥銀 60 兩放手讓「${teenOrAdultChild ? teenOrAdultChild.name : "子弟"}」獨自運作】實戰最練商才`, meta: `耗銀 60 · 勝算 ${Math.min(94, Math.max(42, Math.round(38 + ((teenOrAdultChild?.stats?.com || 45) + (teenOrAdultChild?.stats?.sch || 45)) * 0.42)))}% · 成則交回銀 +135 兩、子弟商才 +3、計謀 +2、親情 +4、聲望 +4；小虧收回 35 兩仍增商才 +2`, prob: Math.min(94, Math.max(42, Math.round(38 + ((teenOrAdultChild?.stats?.com || 45) + (teenOrAdultChild?.stats?.sch || 45)) * 0.42))), costSilver: 60, action: "evt_fm_fb_fund" },
          { title: "【不急動銀 · 手把手教他核價看貨與防詐門道】細心授藝穩步成長", meta: "100% 免費 · 子弟商才 +2、文才 +1、親情 +4 · 後宅和睦 +3", prob: 100, action: "evt_fm_fb_coach" },
          { title: "【先命其清點家內用度開支習熟帳理】穩健理財節流生銀", meta: "100% 免費 · 節流省銀 +40 兩 · 子弟計謀 +2 · 定力 +3", prob: 100, action: "evt_fm_fb_cautious" }
        ]
      },
      {
        id: "evt_fam_spouse_midautumn_duet", category: "romance", tone: "blessing",
        reqCond: () => !!spouseEventTarget,
        targetNpcId: spouseEventTarget ? spouseEventTarget.id : null,
        title: "花前合奏 · 枕邊人月下邀共譜清音",
        cg: CG_BANNERS.garden_banquet,
        desc: `明月如水，${spouseEventTarget && spouseEventTarget.isSpouse ? "正室" : "側君"}「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」已在廊畔擺好七弦古琴與湘妃竹笛，見你步來眼底綻開清柔笑意，遞上玉笛邀你同譜一曲，讓喧囂塵世都融化在月色清音之間。`,
        choices: [
          { title: `【執笛應和與「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」合奏清音】琴瑟和鳴情深意長`, meta: "100% 免費 · 藝才 +2 · 伴侶友誼 +4、愛戀 +4、默契 +4 · 和睦 +4 · 心情 +4", prob: 100, action: "evt_fm_md_duet" },
          { title: "【擱下琴笛擁人入懷 · 攜手步入錦帳共度柔情春宵】展開完整三千字深情歡好", meta: "100% 免費 · 觸發完整三千字溫存劇情 · 伴侶友誼 +4、愛戀 +5、默契 +4", prob: 100, action: "evt_fm_md_passion" },
          { title: "【倚聲填詞成曲贈予枕邊人珍藏】風雅詞章流傳內外", meta: "100% 免費 · 文才 +2、藝才 +1 · 清譽 +3 · 伴侶友誼 +4、愛戀 +4 · 和睦 +4", prob: 100, action: "evt_fm_md_song" }
        ]
      },
      {
        id: "evt_fam_retainer_rival_poach", category: "hol", tone: "tradeoff",
        reqCond: () => !!anyRetainer,
        targetNpcId: anyRetainer ? anyRetainer.id : null,
        title: "重金挖角 · 他族密信厚祿誘府中門客",
        cg: CG_BANNERS.study,
        desc: `夜色沉沉，府中門客「${anyRetainer ? anyRetainer.name : "門客"}」手捧一封未拆火漆的密函前來稟報——原來城中敵對望族竟暗派牙客許以雙倍束脩欲高薪挖角！他將密函雙手奉於你案前，神色平靜卻正等著家主如何表態。`,
        choices: [
          { title: `【連信不拆直接投入炭盆焚毀 · 示以絕對信任】士為知己者死，令「${anyRetainer ? anyRetainer.name : "門客"}」徹底歸心`, meta: "100% 免費 · 門客友誼 +5、默契 +5 · 後宅和睦 +3 · 家族聲望 +4", prob: 100, action: "evt_fm_rp_trust" },
          { title: "【親賜 65 兩厚賞嘉勉忠義 · 彰顯主上寬厚】重金禮遇穩固幕府", meta: "耗銀 65 · 100% 門客友誼 +4、默契 +4 · 清譽 +3 · 心情 +3", prob: 100, costSilver: 65, action: "evt_fm_rp_bonus" },
          { title: "【將計就計命其虛與委蛇反賺敵族禮金】智戲對頭一箭雙鵰", meta: `勝算 ${witProb}% · 免費 · 成功反賺白銀 +120 兩、計謀 +2、聲望 +4、門客友誼 +4；敵覺未成仍得友誼 +5`, prob: witProb, action: "evt_fm_rp_double" }
        ]
      },
      {
        id: "evt_fam_cadet_aid_return", category: "hol", tone: "tradeoff",
        reqCond: () => !!activeCadetHouse,
        title: "別房馳信 · 同姓分房遭地痞商戰求援",
        cg: CG_BANNERS.clan_summit,
        desc: `外郡立戶的同姓別房「${activeCadetHouse ? activeCadetHouse.houseName : "別房"}」遣快騎馳書大宗：當地豪強嫉恨別房生意日興，聯手壓價搶奪糧源，別房懇請大宗暫借財力或聲望撐腰，事成後必奉厚利回饋宗祠！`,
        choices: [
          { title: "【果斷撥銀 70 兩馳援別房聯手反擊商戰】同氣連枝反敗為勝", meta: "耗銀 70 · 100% 捷報收回紅利 +135 兩（淨賺 +65）· 聲望 +4 · 和睦 +4 · 商才 +2", prob: 100, costSilver: 70, action: "evt_fm_ca_back" },
          { title: "【發去大宗印信公函威懾地方豪強】以門閥清望不戰屈人", meta: `勝算 ${witProb}% · 免費 · 成功聲望 +4、清譽 +4、計謀 +2；平緩僵局仍得聲望 +4`, prob: witProb, action: "evt_fm_ca_mediate" },
          { title: "【修書授以守拙穩客之策勉勵共克時艱】以靜制動細水長流", meta: "100% 免費 · 定力 +3 · 聲望 +5 · 後宅和睦 +3", prob: 100, action: "evt_fm_ca_bless" }
        ]
      },
      {
        id: "evt_life_tavern_heroic_stand", category: "chaos", tone: "tradeoff",
        reqCond: () => !!reunionNpc,
        targetNpcId: reunionNpc ? reunionNpc.id : null,
        title: "酒肆義舉 · 惡霸砸攤欺凌老翁",
        cg: CG_BANNERS.teahouse_salon,
        desc: `城中酒肆正值午間喧鬧，幾名橫行鄉里的潑皮忽闖入掀翻賣糖老翁貨攤、索要保護費，四座客商敢怒不敢言。鄰桌素聞雅名的「${reunionNpc ? reunionNpc.name : "名士"}」亦正凝眸看著你會如何處置！`,
        choices: [
          { title: "【拍案而起揮拳將惡霸轟出酒肆】快意除暴贏盡滿堂喝采", meta: `勝算 ${combatProb}% · 免費 · 成功武藝 +2、聲望 +4、清譽 +4、旁觀之「${reunionNpc ? reunionNpc.name : "名士"}」欽佩結交（友誼 +4）；微傷健康 -3 仍得清譽 +4`, prob: combatProb, action: "evt_lf_th_fight" },
          { title: "【朗聲援引大靖律令當眾叱退惡徒】以理服人震懾宵小", meta: `勝算 ${witProb}% · 免費 · 成功文才 +2、清譽 +4、聲望 +4、「${reunionNpc ? reunionNpc.name : "名士"}」友誼 +4；亦得清譽 +4`, prob: witProb, action: "evt_lf_th_wit" },
          { title: "【掏銀 35 兩補貼攤損並護送老翁歸家】仁厚解圍不惹是非", meta: "耗銀 35 · 100% 清譽 +4 · 和睦 +5 · 心情 +4 · 對方友誼 +3", prob: 100, costSilver: 35, action: "evt_lf_th_pay" }
        ]
      },
      {
        id: "evt_life_romance_plum_snow", category: "romance", tone: "blessing",
        reqCond: () => !!rainShelterTarget,
        targetNpcId: rainShelterTarget ? rainShelterTarget.id : null,
        title: "踏雪尋梅 · 寒山亭畔圍爐溫酒",
        cg: CG_BANNERS.spring,
        desc: `寒山梅林暗香浮動，你與心上人「${rainShelterTarget ? rainShelterTarget.name : "心上人"}」避入山畔暖亭圍爐煮酒。對方將微暖大氅輕輕披在你肩頭，指尖不經意擦過你頸側微溫肌膚，眸光在紅泥小火爐映照下柔得能化開滿山冰雪。`,
        choices: [
          { title: `【順勢靠進「${rainShelterTarget ? rainShelterTarget.name : "心上人"}」肩畔共飲暖酒細訴白首】紅爐溫存情深如海`, meta: "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 情意 +4 · 心情 +4", prob: 100, action: "evt_lf_ps_warm" },
          { title: "【趁酒意微醺相擁步入暖舍湯池 · 共赴三千字旖旎良宵】雪夜熾情徹底交融", meta: "100% 免費 · 觸發完整三千字溫存劇情 · 友誼 +4 · 愛戀 +5 · 默契 +4", prob: 100, action: "evt_lf_ps_night" },
          { title: "【攤開素箋為紅梅下的他親繪一幅丹青小像】風雅留影歲歲珍藏", meta: "100% 免費 · 藝才 +2 · 魅力 +1 · 友誼 +4 · 愛戀 +4 · 清譽 +5", prob: 100, action: "evt_lf_ps_paint" }
        ]
      },
      {
        id: "evt_life_court_night_counsel", category: "hol", tone: "tradeoff",
        reqCond: () => (effOff >= 1 || socialTier >= 2) && !!officialPeerNpc,
        targetNpcId: officialPeerNpc ? officialPeerNpc.id : null,
        title: "深夜密談 · 朝堂同僚登門求教治策",
        cg: CG_BANNERS.other_official,
        desc: `夜靜更深，素車簡從的朝野名流「${officialPeerNpc ? officialPeerNpc.name : "同僚"}」秘密登門求見——明日朝會將議州郡賦稅與賑災僵局，兩派爭執不下，對方深服你見識過人，特連夜攜卷軸請教破局之道！`,
        choices: [
          { title: "【連夜合撰均賦恤民實策 · 助其於朝議力挽狂瀾】以清正實政揚名朝野", meta: `勝算 ${witProb}% · 免費 · 成功文才 +2、政績 +4、清譽 +4、聲望 +4、對方友誼 +4；未採亦得文才 +1、友誼 +5`, prob: witProb, action: "evt_lf_nc_reform" },
          { title: "【順勢結為朝堂互保盟友並收下潤筆謝儀】政脈與財源雙收", meta: "100% 免費 · 權勢 +4 · 政績 +3 · 謝銀 +100 兩 · 對方友誼 +4、默契 +4", prob: 100, action: "evt_lf_nc_alliance" },
          { title: "【不偏不倚點出折衷良方 · 持正守中不涉黨爭】明哲保身消解猜忌", meta: "100% 免費 · 定力 +4 · 清譽 +3 · 朝廷忌憚 -3 · 對方友誼 +3", prob: 100, action: "evt_lf_nc_neutral" }
        ]
      },
      // ==================== PHASE 126: 8 NEW PROTAGONIST & FAMILY MEMBER EVENTS ====================
      {
        id: "evt_fam_child_martial_spar", category: "hol", tone: "blessing",
        reqCond: () => !!contestChild && !!martialPeerNpc,
        targetChildId: contestChild ? contestChild.id : null,
        targetNpcId: martialPeerNpc ? martialPeerNpc.id : null,
        title: "校場比武 · 子嗣與名門少俠公開切磋",
        cg: CG_BANNERS.hunting_ground,
        desc: `郡城演武校場旌旗獵獵，武道名家「${martialPeerNpc ? martialPeerNpc.name : "武師"}」見第 ${contestChild ? contestChild.generation : 2} 代子嗣「${contestChild ? contestChild.name : "子嗣"}」步法沉穩、目光炯炯，興起切磋之意，微笑抱拳邀其登臺以木劍比試十合！`,
        choices: [
          { title: `【勉勵「${contestChild ? contestChild.name : "子嗣"}」登臺全力應戰一顯家風】以武會友淬鍊鋒芒`, meta: `勝算 ${Math.min(92, Math.max(40, Math.round(35 + ((contestChild?.stats?.mar || 45) + (contestChild?.stats?.sch || 45)) * 0.42)))}% · 免費 · 成則子弟武藝 +2、親情 +4、聲望 +4、對方友誼 +4；惜敗仍長武藝 +1、定力 +4`, prob: Math.min(92, Math.max(40, Math.round(35 + ((contestChild?.stats?.mar || 45) + (contestChild?.stats?.sch || 45)) * 0.42))), action: "evt_fm_ms_spar" },
          { title: "【在臺下沉聲點破招架虛實 · 教其見招拆招】實戰講解兼修兵謀", meta: "100% 免費 · 子弟武藝 +1、計謀 +2、親情 +4 · 清譽 +5", prob: 100, action: "evt_fm_ms_guide" },
          { title: "【切磋後設席 45 兩款待武師與校場諸君】豪爽結交廣植武林人脈", meta: "耗銀 45 · 100% 子弟魅力 +2、親情 +3 · 對方友誼 +4 · 聲望 +3 · 和睦 +5", prob: 100, costSilver: 45, action: "evt_fm_ms_feast" }
        ]
      },
      {
        id: "evt_fam_child_poetry_fame", category: "hol", tone: "blessing",
        reqCond: () => !!teenOrAdultChild,
        targetChildId: teenOrAdultChild ? teenOrAdultChild.id : null,
        title: "詩名傳巷 · 子嗣詞賦驚艷郡城文社",
        cg: CG_BANNERS.academy_courtyard,
        desc: `第 ${teenOrAdultChild ? teenOrAdultChild.generation : 2} 代子嗣「${teenOrAdultChild ? teenOrAdultChild.name : "子嗣"}」近日於郡城詩社即席賦就一首詠史七律，清峻流暢、一時傳抄坊間，書肆掌櫃更登門詢問家主可願出資雕版印行其少年詩卷！`,
        choices: [
          { title: `【慨撥 50 兩為「${teenOrAdultChild ? teenOrAdultChild.name : "子嗣"}」雕版印行少年詩集】文脈流芳打響清門名號`, meta: "耗銀 50 · 100% 子弟文才 +2、藝才 +2、親情 +4 · 聲望 +4 · 清譽 +3", prob: 100, costSilver: 50, action: "evt_fm_pf_print" },
          { title: "【溫言誡其戒驕戒躁 · 趁勝深研經史根基】厚積薄發不慕浮名", meta: "100% 免費 · 子弟文才 +2、計謀 +1、親情 +3 · 定力 +3 · 清譽 +3", prob: 100, action: "evt_fm_pf_humble" },
          { title: "【親自攜其再赴文社與諸儒當眾應和論詩】父子雙璧驚艷四座", meta: `勝算 ${witProb}% · 免費 · 成則子弟文才 +3、魅力 +1、聲望 +4；未佔盡風頭仍得文才 +1、親情 +4`, prob: witProb, action: "evt_fm_pf_salon" }
        ]
      },
      {
        id: "evt_fam_spouse_rain_bath", category: "romance", tone: "blessing",
        reqCond: () => !!spouseEventTarget && ((state.mansion.warm_spring || 0) >= 1 || socialTier >= 1),
        targetNpcId: spouseEventTarget ? spouseEventTarget.id : null,
        title: "暖泉夜話 · 枕邊人備妥花瓣湯池候君歸",
        cg: CG_BANNERS.spring,
        desc: `細雨敲窗，你忙完一日族務歸府，只見${spouseEventTarget && spouseEventTarget.isSpouse ? "正室" : "側君"}「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」早已在${(state.mansion.warm_spring || 0) >= 1 ? "暖閣湯池備下溫熱藥泉" : "暖室備妥熱氣騰騰的藥浴木桶"}與新摘梅瓣，燭光映得水霧氤氳，他笑著上前替你解下微濕外袍，輕聲喚你共浴解乏。`,
        choices: [
          { title: `【攜手步入溫湯讓「${spouseEventTarget ? spouseEventTarget.name : "伴侶"}」細細按摩肩頸】溫馨解乏情意更濃`, meta: "100% 免費 · 健康 +3 · 體力 +4 · 心情 +4 · 和睦 +4 · 伴侶友誼 +4、愛戀 +4、默契 +4", prob: 100, action: "evt_fm_rb_soak" },
          { title: "【反手將人攬入懷中 · 於水霧氤氳間共赴三千字纏綿春宵】湯泉交融盡釋深情", meta: "100% 免費 · 觸發完整三千字湯泉溫存劇情 · 伴侶友誼 +4、愛戀 +5、默契 +4", prob: 100, action: "evt_fm_rb_passion" },
          { title: "【圍爐共飲紅棗薑茶 · 細商來季後宅與子嗣安排】歲月靜好相濡以沫", meta: "100% 免費 · 健康 +4 · 定力 +5 · 和睦 +4 · 伴侶友誼 +4、愛戀 +3", prob: 100, action: "evt_fm_rb_tea" }
        ]
      },
      {
        id: "evt_fam_retainer_scheme_save", category: "hol", tone: "tradeoff",
        reqCond: () => !!anyRetainer,
        targetNpcId: anyRetainer ? anyRetainer.id : null,
        title: "幕僚破局 · 門客夜查暗帳識破官商連環套",
        cg: CG_BANNERS.study,
        desc: `三更燈下，府中門客「${anyRetainer ? anyRetainer.name : "門客"}」急步呈上一本紅筆批註的對帳冊——原來鄰郡豪商勾結狡吏設下虛契連環套，差點便令${state.clanName}白白吃下巨額暗虧！幸虧他提前徹夜核清印鑑破綻，此刻正請示家主如何反制。`,
        choices: [
          { title: `【與「${anyRetainer ? anyRetainer.name : "門客"}」合設反手扣押契據之局反敲一筆】以彼之道還施彼身`, meta: `勝算 ${witProb}% · 免費 · 成則反賺違約銀 +115 兩、計謀 +2、聲望 +4、門客友誼 +4、默契 +4；敵警覺撤退仍得計謀 +1、友誼 +5`, prob: witProb, action: "evt_fm_rs_counter" },
          { title: "【果斷止損並親賜 50 兩嘉獎門客徹夜盡忠】穩守根本收盡幕府人心", meta: "耗銀 50 · 100% 定力 +3 · 清譽 +3 · 門客友誼 +5、默契 +4", prob: 100, costSilver: 50, action: "evt_fm_rs_reward" },
          { title: "【將偽契實證整卷呈交州府按察司公辦】借律法立清名震懾宵小", meta: "100% 免費 · 清譽 +4 · 朝廷忌憚 -3 · 門客友誼 +3 · 聲望／政績 +3", prob: 100, action: "evt_fm_rs_report" }
        ]
      },
      {
        id: "evt_fam_elder_clan_recipe", category: "hol", tone: "blessing",
        reqCond: () => !!activeRetiredElder || (state.mansion.ancestral_hall || 0) >= 1,
        title: "祖傳秘方 · 家族舊匣重現前代養生古卷",
        cg: CG_BANNERS.apothecary_hall,
        desc: `${activeRetiredElder ? `致仕元老「${activeRetiredElder.name}」` : (hasServants ? "宗祠老僕" : "你親手")}整理先代書箱時，從紫檀夾層尋出一卷保存完好的前朝養生調氣古方與先人親筆醫案，字跡端秀、配伍溫潤，正是歷代世家用以固本培元之珍藏！`,
        choices: [
          { title: "【撥銀 55 兩按古方採藥熬製養生膏分贈闔府】全族康健其樂融融", meta: "耗銀 55 · 100% 健康 +4 · 和睦 +4 · 心情 +4 · 全體在府伴侶與子嗣親情好感 +5 · 聲望 +5", prob: 100, costSilver: 55, action: "evt_fm_ec_brew" },
          { title: "【將簡化平安茶方免費抄贈城中濟世藥堂施惠百姓】仁心傳世清名大振", meta: "100% 免費 · 清譽 +4 · 聲望 +4 · 心情 +3 · 文才 +1", prob: 100, action: "evt_fm_ec_charity" },
          { title: (state.mansion.library || 0) >= 1 ? "【精校古卷裝裱入家族書閣供子弟研習家學】文脈相傳惠及後世" : "【精校古卷裝裱珍藏案頭供子弟研習家學】文脈相傳惠及後世", meta: "100% 免費 · 定力 +3 · 文才 +2 · 全體在府子嗣文才 +1 · 和睦 +5", prob: 100, action: "evt_fm_ec_vault" }
        ]
      },
      {
        id: "evt_life_bridge_flood_rescue", category: "chaos", tone: "tradeoff",
        reqCond: () => !!reunionNpc,
        targetNpcId: reunionNpc ? reunionNpc.id : null,
        title: "洪峰斷橋 · 暴雨急流中驚現翻覆渡船",
        cg: CG_BANNERS.chaos,
        desc: `連日豪雨引發山洪暴漲，渡口木橋忽被濁浪沖垮，一艘載著商客與孩童的渡船在急流中劇烈傾覆！岸畔恰好停駐避雨的「${reunionNpc ? reunionNpc.name : "名士"}」焦急萬分卻人手不足，眾人正齊齊望向神色鎮定的你。`,
        choices: [
          { title: "【綁繩躍入急流力挽船舷救人上岸】捨生忘死彰顯俠骨仁風", meta: `勝算 ${combatProb}% · 免費 · 成則武藝 +2、聲望 +4、清譽 +4、與「${reunionNpc ? reunionNpc.name : "名士"}」結交（友誼 +4）；逆浪擦傷健康 -3 仍得清譽 +5`, prob: combatProb, action: "evt_lf_bf_dive" },
          { title: "【高聲調度岸邊民夫結繩搭木架起救生索道】沉著指揮兵不血刃救全船", meta: `勝算 ${witProb}% · 免費 · 成則計謀 +2、清譽 +4、聲望 +4、「${reunionNpc ? reunionNpc.name : "名士"}」友誼 +4；亦得清譽 +4、心情 +3`, prob: witProb, action: "evt_lf_bf_rope" },
          { title: "【慨出 45 兩包下岸邊客棧煮薑湯安置受災渡客】厚德濟困感人肺腑", meta: "耗銀 45 · 100% 清譽 +4 · 聲望 +3 · 和睦 +5 · 心情 +3 · 對方友誼 +3", prob: 100, costSilver: 45, action: "evt_lf_bf_fund" }
        ]
      },
      {
        id: "evt_life_romance_moon_boat", category: "romance", tone: "blessing",
        reqCond: () => !!rainShelterTarget,
        targetNpcId: rainShelterTarget ? rainShelterTarget.id : null,
        title: "畫舫聽雨 · 心上人泛舟湖心對月共酌",
        cg: CG_BANNERS.festival_lantern,
        desc: `晚風輕拂碧波，心上人「${rainShelterTarget ? rainShelterTarget.name : "心上人"}」悄然包下一葉精緻畫舫邀你夜遊湖心。舫內珠簾半捲、溫酒飄香，萬點燈火倒映水面搖曳生輝，他舉杯相邀時眼底藏著幾乎要滿溢而出的深情。`,
        choices: [
          { title: `【並肩倚坐畫舫船頭共飲花雕細數燈影】良辰美景情愫愈深`, meta: "100% 免費 · 友誼 +4 · 愛戀 +4 · 默契 +4 · 情意 +4 · 心情 +4", prob: 100, action: "evt_lf_mb_lean" },
          { title: "【放下珠簾擁入舫內錦榻 · 共赴三千字碧波春宵】搖曳舟影中徹底交融", meta: "100% 免費 · 觸發完整三千字溫存劇情 · 友誼 +4 · 愛戀 +5 · 默契 +4", prob: 100, action: "evt_lf_mb_night" },
          { title: "【取湘妃竹笛臨湖吹奏一曲贈予心上人】清音渡水傳為風雅佳話", meta: "100% 免費 · 藝才 +2 · 魅力 +1 · 清譽 +5 · 友誼 +4 · 愛戀 +4 · 心情 +4", prob: 100, action: "evt_lf_mb_flute" }
        ]
      },
      {
        id: "evt_life_merchant_silk_guild", category: "hol", tone: "tradeoff",
        reqCond: () => (state.shops && state.shops.length > 0) || (p.stats.com || 0) >= 55,
        title: "絲會爭標 · 江南大商幫邀競標秋貢錦緞單",
        cg: CG_BANNERS.market,
        desc: `秋高氣爽，江南絲綢總會傳出重磅商機——一批直供洛京貴閥的頭等秋貢織錦公開招標承運，到場皆是精明老到的行商巨賈。席間眾商正暗自角力估價，你望著手中樣緞紋理，心中已開始盤算最穩妥的進退之策。`,
        choices: [
          { title: "【押銀 75 兩精算絲價放手競標頭等貢單】敢賭敢贏奪取豐厚差價", meta: `耗銀 75 · 勝算 ${Math.min(92, Math.max(40, Math.round(32 + (p.stats.com || 45) * 0.55 + (p.stats.sch || 45) * 0.16)))}% · 成則實收 +165 兩（淨賺 +90）、商才 +2、聲望 +4；微挫收回 45 兩仍得商才 +1`, prob: Math.min(92, Math.max(40, Math.round(32 + (p.stats.com || 45) * 0.55 + (p.stats.sch || 45) * 0.16))), costSilver: 75, action: "evt_lf_sg_bid" },
          { title: "【邀友好世家商幫聯手拆份承接穩賺佣利】分攤風險兼拓商盟情誼", meta: "100% 免費 · 淨賺 +55 兩 · 商才 +1 · 聲望 +3 · 隨機友好世家關係 +5", prob: 100, action: "evt_lf_sg_partner" },
          { title: "【不急競價，細察各坊織機染藝與報價門道】厚植本領以待來年", meta: "100% 免費 · 商才 +2 · 藝才 +1 · 定力 +5 · 清譽 +4", prob: 100, action: "evt_lf_sg_inspect" }
        ]
      }
    ];

    const rawPool = categoryFilter === "market"
      ? marketEvents
      : (categoryFilter === "chaos"
        ? [...chaosEvents, ...lifeDramaEvents.filter(e => e.category === "chaos")]
        : (categoryFilter === "hol"
          ? [...holEvents, ...lifeDramaEvents.filter(e => e.category === "hol")]
          : (categoryFilter === "romance"
            ? [...romanceEvents, ...lifeDramaEvents.filter(e => e.category === "romance")]
            : [...chaosEvents, ...marketEvents, ...holEvents, ...romanceEvents, ...lifeDramaEvents])));

    // Filter out events whose clan-stage preconditions are not yet met
    const isVeryEarlyPenniless = state.date.year === 1 && state.date.month <= 3 && state.resources.silver < 80 && state.shops.length === 0 && state.farms.length === 0;
    let eligible = rawPool.filter(e => {
      if (e.reqCond && !e.reqCond()) return false;
      if (isVeryEarlyPenniless && (e.category === "hol" || e.category === "romance") && e.tone === "crisis") return false;
      return true;
    });
    if (!eligible.length) eligible = rawPool.filter(e => !e.reqCond || e.reqCond());
    if (!eligible.length) eligible = chaosEvents.filter(e => !e.reqCond || e.reqCond());

    const recent = Array.isArray(state.recentEvents) ? state.recentEvents : [];
    const fresh = eligible.filter(e => !recent.includes(e.id));
    const candidates = fresh.length ? fresh : eligible;

    // Dynamic Equilibrium Director (fortuneMeter + max-2 streak guard)
    const meter = typeof state.fortuneMeter === "number" ? state.fortuneMeter : 0;
    const streak = state.eventStreak || { tone: null, count: 0 };

    let allowedTones = ["blessing", "tradeoff", "crisis"];
    if (streak.tone === "crisis" && streak.count >= 2) {
      // Never allow 3 consecutive crises -> guarantee comeback relief
      allowedTones = ["blessing", "tradeoff"];
    } else if (streak.tone === "blessing" && streak.count >= 2) {
      // Never allow 3 consecutive pure blessings -> enforce realistic headwinds
      allowedTones = ["crisis", "tradeoff"];
    }

    // Tone weights shift dynamically toward equilibrium based on fortuneMeter
    let weights;
    if (meter >= 25) weights = { crisis: 52, tradeoff: 33, blessing: 15 };
    else if (meter <= -25) weights = { blessing: 55, tradeoff: 32, crisis: 13 };
    else weights = { blessing: 34, tradeoff: 36, crisis: 30 };

    // Keep only tones that actually exist in candidates & allowedTones
    const availableTones = allowedTones.filter(t => candidates.some(e => e.tone === t));
    let targetTone = null;
    if (availableTones.length) {
      const totalW = availableTones.reduce((s, t) => s + (weights[t] || 30), 0);
      let roll = Math.random() * totalW;
      for (const t of availableTones) {
        roll -= (weights[t] || 30);
        if (roll <= 0) { targetTone = t; break; }
      }
      if (!targetTone) targetTone = availableTones[0];
    }

    const tonePool = targetTone ? candidates.filter(e => e.tone === targetTone) : candidates;
    // Check if an eligible met NPC has reached a new unseen Romance Stage (20 / 45 / 70 / 90)
    if (!categoryFilter && typeof GameEngine !== "undefined" && GameEngine.getRomanceStage && Math.random() < 0.35) {
      const romStageCands = (state.npcs || []).filter(n => {
        if (!n.alive || !n.met || n.abductedByNpcId || (n.imprisonedMonths || 0) > 0 || isBloodFeud(n) || n.marriedToChildId || n.isPriorGenElder || n.relation === "先代長輩" || isBioKin(p, n)) return false;
        if (!(n.isSpouse || n.isSideConsort || n.isRetainer || n.isSwornBrother) && GameEngine.canAccessNpcStratum && !GameEngine.canAccessNpcStratum(n, state).allowed) return false;
        if (pureLockedGlobal && !n.isSpouse) return false;
        const rs = GameEngine.getRomanceStage(n);
        return !!(rs && !rs.isHostileBandit && rs.nextEventStage);
      });
      if (romStageCands.length) {
        const chosenRomNpc = pick(romStageCands);
        const rs = GameEngine.getRomanceStage(chosenRomNpc);
        const stageEv = generateRomanceStageEvent(state, chosenRomNpc, rs.nextEventStage.stage, rs.archetype.id);
        if (stageEv) {
          if (!Array.isArray(state.recentEvents)) state.recentEvents = [];
          state.recentEvents.push(stageEv.id);
          if (state.recentEvents.length > 16) state.recentEvents.shift();
          return stageEv;
        }
      }
    }
    // Check if an eligible met NPC has reached a new unseen Friendship Stage (20 / 45 / 70 / 90)
    if (!categoryFilter && typeof GameEngine !== "undefined" && GameEngine.getFriendshipStage && Math.random() < 0.32) {
      const frdStageCands = (state.npcs || []).filter(n => {
        if (!n.alive || !n.met || n.abductedByNpcId || (n.imprisonedMonths || 0) > 0 || isBloodFeud(n) || n.marriedToChildId || n.isPriorGenElder || n.relation === "先代長輩" || isBioKin(p, n)) return false;
        if (!(n.isSpouse || n.isSideConsort || n.isRetainer || n.isSwornBrother) && GameEngine.canAccessNpcStratum && !GameEngine.canAccessNpcStratum(n, state).allowed) return false;
        if (n.occId === "occ_bandit" && !(state.revenge && state.revenge.resolved) && (n.affinity || 0) < 85) return false;
        const fs = GameEngine.getFriendshipStage(n);
        return !!(fs && !fs.isTaboo && !fs.isHostileBandit && fs.nextEventStage);
      });
      if (frdStageCands.length) {
        const chosenFrdNpc = pick(frdStageCands);
        const fs = GameEngine.getFriendshipStage(chosenFrdNpc);
        const fStageEv = generateFriendshipStageEvent(state, chosenFrdNpc, fs.nextEventStage.stage, fs.archetype.id);
        if (fStageEv) {
          if (!Array.isArray(state.recentEvents)) state.recentEvents = [];
          state.recentEvents.push(fStageEv.id);
          if (state.recentEvents.length > 16) state.recentEvents.shift();
          return fStageEv;
        }
      }
    }
    let chosen = pick(tonePool.length ? tonePool : candidates);
    // Protagonist with innate "體有異香" or "招蜂引蝶" attracts abduction & harassment ambush events when guards/escorts are light
    if ((heroHasFragrance || heroHasLure) && !p.abductedByNpcId && (p.postpartumRestDays || 0) <= 0) {
      const fragIds = ["evt_fragrance_abduct", "evt_life_abducted", "evt_pas_bandit_abduct", "evt_pas_forced_banquet", "evt_pas_noble_harass"];
      const fragPool = candidates.filter(e => fragIds.includes(e.id));
      if (fragPool.length) {
        const fragRisk = (typeof GameEngine !== "undefined" && GameEngine.getFragranceAbductRisk)
          ? GameEngine.getFragranceAbductRisk(p, state).riskPct
          : (heroHasFragrance ? 22 : 12);
        if (Math.random() < Math.min(0.42, Math.max(0.06, fragRisk / 100))) {
          chosen = pick(fragPool);
        }
      }
    }

    // Record recent history and streak tracking
    if (!Array.isArray(state.recentEvents)) state.recentEvents = [];
    state.recentEvents.push(chosen.id);
    if (state.recentEvents.length > 16) state.recentEvents.shift();

    if (!state.eventStreak) state.eventStreak = { tone: null, count: 0 };
    if (state.eventStreak.tone === chosen.tone) state.eventStreak.count += 1;
    else { state.eventStreak.tone = chosen.tone; state.eventStreak.count = 1; }

    return chosen;
  }

  // 12 realistic chaotic-era workplace random events tied to the 8 zero-silver gigs
  function generateWorkEvent(state, gigId) {
    const p = state.player;
    const pref = state.prefectures.find(pr => pr.id === state.currentPrefId) || state.prefectures[1];
    const prefName = pref ? pref.name : "郡城";
    const era = (typeof GameEngine !== "undefined" && GameEngine.getDynastyEra) ? GameEngine.getDynastyEra(state) : { name: "亂世" };
    const canMeetWorkNpc = n => (typeof GameEngine !== "undefined" && GameEngine.canAccessNpcStratum) ? GameEngine.canAccessNpcStratum(n, state).allowed : true;
    const isWorkBioKin = n => (typeof GameEngine !== "undefined" && GameEngine.isPlayerBioKin) ? GameEngine.isPlayerBioKin(n, state) : false;
    const isWorkBloodFeud = n => !!(n && n.relation === "血仇宿敵" && (n.affinity || 0) < 20);
    const baseWorkPool = (state.npcs || []).filter(n => n.alive && !n.abductedByNpcId && !(n.imprisonedMonths > 0) && !isWorkBloodFeud(n) && n.occId !== "occ_bandit" && !n.marriedToChildId && !n.isPriorGenElder && n.relation !== "先代長輩" && !isWorkBioKin(n) && canMeetWorkNpc(n));
    const culturedWorkPool = baseWorkPool.filter(n => ["occ_noble", "occ_official", "occ_storyteller", "occ_pawnbroker", "occ_healer", "occ_courtesan", "occ_graincloth"].includes(n.occId));
    const scholarPool = culturedWorkPool.length ? culturedWorkPool : baseWorkPool;
    const patronNpc = scholarPool.length ? pick(scholarPool) : null;
    const patronName = patronNpc ? patronNpc.name : "雅士公子";
    const litArtProb = Math.min(92, Math.max(25, Math.round(36 + (p.stats.lit + p.stats.art) * 0.36)));
    const schProb = Math.min(92, Math.max(28, Math.round(38 + p.stats.sch * 0.55)));
    const marSchProb = Math.min(92, Math.max(25, Math.round(34 + (p.stats.mar + p.stats.sch) * 0.36)));
    const comChaProb = Math.min(92, Math.max(25, Math.round(34 + (p.stats.com + p.stats.cha) * 0.36)));
    const schComProb = Math.min(92, Math.max(25, Math.round(36 + (p.stats.sch + p.stats.com) * 0.36)));
    const schChaProb = Math.min(92, Math.max(25, Math.round(36 + (p.stats.sch + p.stats.cha) * 0.36)));
    const litProb = Math.min(92, Math.max(28, Math.round(38 + p.stats.lit * 0.55)));
    const artChaProb = Math.min(92, Math.max(25, Math.round(35 + (p.stats.art + p.stats.cha) * 0.36)));
    const comProb = Math.min(92, Math.max(28, Math.round(36 + p.stats.com * 0.58)));

    const workEvents = [
      {
        id: "evt_work_scribe_ink", category: "work", gigId: "gig_scribe", tone: "tradeoff",
        title: "翰墨書肆 · 墨漬誤卷風波",
        cg: CG_BANNERS.study,
        desc: `你在${prefName}翰墨書肆伏案謄抄前朝孤本，臨近收尾時一名跑進門買字帖的頑童誤撞案角，硯台傾覆，一大片濃墨正巧潑在末頁紙邊！掌櫃聞聲皺眉走來，這卷書乃是城中士紳預訂之物。`,
        choices: [
          { title: "【自掏碎銀買宣紙重抄賠禮】寧可貼補紙墨錢，也要保住清流字攤信譽", meta: "100% · 花費 5 兩 · 清譽 +4、文才 +1、聲望 +5", costSilver: 5, prob: 100, action: "evt_work_sc_repay" },
          { title: "【就墨跡補繪寒梅一枝化瑕為瑜】以書畫筆意巧改墨漬成卷尾清供", meta: `${litArtProb}%（文藝檢定）· 成則獲貴客另賞 +10 兩與藝才 +2；敗則掌櫃扣銀 -4 兩`, prob: litArtProb, action: "evt_work_sc_paint" },
          { title: "【據理分說請掌櫃共擔紙費】指出童子闖肆非己之過，不肯獨吞虧空", meta: `${schProb}%（計謀檢定）· 成則免賠並獲補貼 +3 兩；敗則掌櫃不悅扣工錢 -3 兩`, prob: schProb, action: "evt_work_sc_argue" }
        ]
      },
      {
        id: "evt_work_scribe_patron", category: "work", gigId: "gig_scribe", tone: "blessing",
        title: "翰墨書肆 · 寒門雅客賞字",
        cg: CG_BANNERS.teahouse_salon,
        desc: `抄經歇腕之際，路過書肆的「${patronName}」停步案前，見你一筆楷書清勁挺拔、抬眸時異瞳流光更添風華，不禁擊節讚嘆，當場取出素面摺扇欲請你題詩留墨並出銀致謝。`,
        choices: [
          { title: `【揮毫題扇與「${patronName}」結交】借翰墨因緣結識城中雅士`, meta: `100% · 潤筆賞銀 +8 兩、文才 +1、聲望 +3、結識${patronName}(好感 +4)`, prob: 100, action: "evt_work_sp_gift", targetNpcId: patronNpc ? patronNpc.id : null },
          { title: "【婉謝逾格厚賞 · 僅收書肆常例】不卑不亢守住寒門士子風骨", meta: `100% · 實收常例 +4 兩、清譽 +5、定力 +3、${patronName}好感 +4`, prob: 100, action: "evt_work_sp_humble", targetNpcId: patronNpc ? patronNpc.id : null },
          { title: "【藉題字閒談探聽城中秘聞】順口問起近日藩鎮動向與舊案傳言", meta: `100% · 潤筆 +3 兩、計謀 +1${state.revenge?.resolved ? "、聲望 +3" : "，機率獲市井線索 +1（否則聲望 +3）"}`, prob: 100, action: "evt_work_sp_ask" }
        ]
      },
      {
        id: "evt_work_dock_bully", category: "work", gigId: "gig_dock", tone: "crisis",
        title: "漕運碼頭 · 腳行把頭剋扣工錢",
        cg: CG_BANNERS.canal_caravan,
        desc: `${era.name}流民漸多，漕運碼頭的腳行把頭見你面生單薄，竟在過秤結帳時暗移秤砣，硬稱你少扛了四袋稻米，企圖剋扣近半腳錢與粗糧，身旁幾名壯漢更斜眼瞪視。`,
        choices: [
          { title: "【亂世孤身暫忍一時】少領殘薪免起血光，把屈辱記在心底", meta: "100% · 遭剋扣 -4 兩、心情 -4，但免受傷且定力 +4", prob: 100, action: "evt_work_db_endure" },
          { title: "【當眾掰正鐵秤據理力爭】冷聲揭穿秤星貓膩，亮出世家筋骨震懾把頭", meta: `${marSchProb}%（武計檢定）· 成則追回銀 +8 兩與粗糧 +2 擔、聲望 +4；敗則推搡受傷`, prob: marSchProb, action: "evt_work_db_stand" },
          { title: "【暗中招呼同工苦力齊聲停卸】聯合十餘名腳夫逼糧行東家出面主持公道", meta: `${comChaProb}%（商魅檢定）· 成則補發 +6 兩、清譽 +4、商才 +1；敗則遭把頭擠兌失銀 -2 兩`, prob: comChaProb, action: "evt_work_db_rally" }
        ]
      },
      {
        id: "evt_work_dock_rain", category: "work", gigId: "gig_dock", tone: "tradeoff",
        title: "漕運碼頭 · 驟雨搶搬官糧",
        cg: CG_BANNERS.canal_caravan,
        desc: `午後天色驟暗、傾盆急雨砸向${prefName}漕運棧橋，岸邊百餘袋待入倉的糧包眼看要被雨水泡壞！糧行掌櫃焦頭爛額，在雨幕中大喊凡肯加把勁搶扛者皆有額外散銀與濕米相酬。`,
        choices: [
          { title: "【冒雨咬牙多扛三趟搶救糧袋】拚著濕寒風邪換點血汗加賞", meta: "100% · 體力 -4、健康 -4 · 額外得賞銀 +9 兩、粗糧 +3 擔、武藝 +1", prob: 100, action: "evt_work_dr_rush" },
          { title: "【急智組織油布竹篙搭起避雨棚】先護糧垛再分批移倉，省力免損貨", meta: `${schComProb}%（計商檢定）· 成則無傷獲賞 +7 兩、粗糧 +2 擔、計謀 +1；敗則滑倒微傷`, prob: schComProb, action: "evt_work_dr_tarp" },
          { title: "【護完分內糧袋便避雨歇息】留得青山在不拚寒病，平穩保身", meta: "100% · 健康 +3、體力 +4（無額外賞錢）", prob: 100, action: "evt_work_dr_rest" }
        ]
      },
      {
        id: "evt_work_tavern_drunk", category: "work", gigId: "gig_tavern", tone: "crisis",
        title: "清風茶肆 · 醉客調戲異瞳跑堂",
        cg: CG_BANNERS.teahouse_salon,
        desc: `你端著溫茶穿行堂間，鄰桌幾名豪門惡奴喝得滿臉通紅，忽然瞥見你生得藍金異瞳、眉目傾城，竟伸手攔路輕佻拉扯你的袖角，哄笑著要你坐下斟酒作陪！`,
        choices: [
          { title: "【冷臉巧身閃避 · 借滾茶逼退】手腕一傾令滾水濺落對方衣擺，寸步不讓", meta: `${schChaProb}%（計魅檢定）· 成則保住體面獲茶客打賞 +7 兩、定力 +4；敗則打翻茶具賠 -5 兩`, prob: schChaProb, action: "evt_work_td_dodge" },
          { title: "【強壓慍色抽身周旋 · 暗記家徽】冷靜記下其主家紋飾與酒後狂言", meta: `100% · 艷名 +2、心情 -4 · 計謀 +1${state.revenge?.resolved ? "、聲望 +3" : "，機率獲市井線索 +1（否則聲望 +3）"}`, prob: 100, action: "evt_work_td_probe" },
          { title: "【摔壺正色請四座清流茶客評理】寧賠茶器錢也絕不容惡奴玷污清白", meta: "100% · 賠器費 4 兩 · 清譽 +4、定力 +4、護住元陽體面", costSilver: 4, prob: 100, action: "evt_work_td_scold" }
        ]
      },
      {
        id: "evt_work_tavern_rumor", category: "work", gigId: "gig_tavern", tone: "tradeoff",
        title: "清風茶肆 · 隔牆耳聽亂世密語",
        cg: CG_BANNERS.teahouse_salon,
        desc: `你提銅壺入雅間添炭時，忽聞屏風後兩名外鄉商賈壓低聲音密談，言語間提及下月某郡米鹽行市異動，更夾雜疑似${state.revenge?.resolved ? "藩鎮私鹽走私" : "黑風寨銷贓轉手"}的暗語。`,
        choices: [
          { title: "【佯作撥炭多留半盞茶細聽全貌】冒著怠工受責的風險記全底細", meta: `${schProb}%（計謀檢定）· 成則得茶資 +5 兩並${state.revenge?.resolved ? "商才 +2" : "機率獲市井線索 +1（否則商才 +2）"}；敗則掌櫃扣銀 -3 兩`, prob: schProb, action: "evt_work_tr_listen" },
          { title: "【點到即止記下商路風聲便退】不惹是非，暗中積累行市見識", meta: "100% · 商才 +1、順手多收茶資 +4 兩（零風險）", prob: 100, action: "evt_work_tr_note" },
          { title: "【把行市風聲轉告茶博士換茶錢】與市井消息靈通之輩互通有無", meta: "100% · 實收茶資賞銀 +6 兩、藝才 +1", prob: 100, action: "evt_work_tr_share" }
        ]
      },
      {
        id: "evt_work_apothecary_herb", category: "work", gigId: "gig_apothecary", tone: "crisis",
        title: "濟世藥堂 · 錯抓虎狼之藥驚魂",
        cg: CG_BANNERS.apothecary_hall,
        desc: `藥堂午後門庭若市，你替郎中校對藥包時眼尖一瞥，竟發現身旁忙昏頭的學徒把性烈有毒的生川烏當作熟地黃抓進了一帖安胎補劑裡，病家夥計馬上就要拎走！`,
        choices: [
          { title: "【當堂喝止並依方重配救人】人命關天絕不姑息，立保病家父子平安", meta: "100% · 郎中重謝 +9 兩、獲贈傷寒金瘡藥 1 份、清譽 +5、文才 +1", prob: 100, action: "evt_work_ah_stop" },
          { title: "【悄然調換藥材替同工遮掩】事後私下嚴叮對方勿再疏忽，留人一條生路", meta: "100% · 實得微賞 +4 兩、清譽 +3、健康 +3、和睦 +3", prob: 100, action: "evt_work_ah_quiet" },
          { title: "【救場後順勢請益君臣佐使藥理】借機向坐堂老郎中求教本草奧義", meta: `${litProb}%（文才檢定）· 成則健康 +3、文才 +2、獲贈紫蘇安胎飲 1 份；敗則耗體力 -5`, prob: litProb, action: "evt_work_ah_study" }
        ]
      },
      {
        id: "evt_work_pawn_fake", category: "work", gigId: "gig_pawn_clerk", tone: "tradeoff",
        title: "長街當鋪 · 殘玉典當爭執",
        cg: CG_BANNERS.market,
        desc: `一名衣衫單薄的寒門書生捧著半塊溫潤青玉前來典當，只為替家中臥病老父湊抓藥錢。你細手摩挲玉底，卻一眼識破玉身乃舊玉拼黏補胎，實價遠不如對方所盼。`,
        choices: [
          { title: "【依當鋪行規照實拆穿並壓價】替東家守住銀櫃不吃虧", meta: "100% · 掌櫃喜給分紅 +10 兩、商才 +2，唯見書生落淚略折清譽 -2", prob: 100, action: "evt_work_pf_strict" },
          { title: "【暗指書生另沽舊卷並自墊碎銀濟急】亂世同是落難人，能拉一把是一把", meta: "100% · 花費 4 兩 · 清譽 +3、聲望 +4、心情 +4、幸運 +1", costSilver: 4, prob: 100, action: "evt_work_pf_help" },
          { title: "【細辨殘玉雲紋套問舊門閥來歷】這枚玉紋竟似前朝失落望族信物", meta: `${schComProb}%（商計檢定）· 成則商才 +2、計謀 +1，並得${state.revenge?.resolved ? "藏寶圖殘片" : "機率市井線索或藏寶圖殘片"}；敗則商才 +1`, prob: schComProb, action: "evt_work_pf_trace" }
        ]
      },
      {
        id: "evt_work_escort_toll", category: "work", gigId: "gig_escort", tone: "tradeoff",
        title: "龍門鏢局 · 關卡兵丁勒索過路錢",
        cg: CG_BANNERS.war,
        desc: `押運貨車行至${prefName}郊外荒野關卡，幾名衣甲不整的藩鎮散兵斜橫長槍攔路，皮笑肉不笑地獅子大開口索要「驗關茶水錢」，鏢隊眾人手按刀柄一時劍拔弩張。`,
        choices: [
          { title: "【按江湖規矩遞上碎銀息事寧人】破財消災保鏢貨準時安抵", meta: "100% · 花費 6 兩 · 鏢頭感念周全另補 3 兩、計謀 +1、免受傷", costSilver: 6, prob: 100, action: "evt_work_et_bribe" },
          { title: "【亮出寒刃並報郡衙公幹名目喝退】以氣勢與兵法口令震懾散兵", meta: `${marSchProb}%（武計檢定）· 成則省銀獲鏢頭加賞 +12 兩、武藝 +2、聲望 +4；敗則起衝突受傷 -8`, prob: marSchProb, action: "evt_work_et_bluff" },
          { title: "【獻策趁夜改走荒嶺羊腸道繞關】避開勒索關卡但崎嶇山路極耗氣力", meta: "100% · 體力 -4 · 獲險路押鏢津貼 +8 兩、武藝 +1", prob: 100, action: "evt_work_et_detour" }
        ]
      },
      {
        id: "evt_work_music_patron", category: "work", gigId: "gig_music_hall", tone: "tradeoff",
        title: "松竹風月閣 · 貴客擲金求揭面紗",
        cg: CG_BANNERS.opera_playhouse,
        desc: `一曲清商琴音方歇，二樓雕花雅座裡一名氣派不凡的權貴「${patronName}」竟擲下一錠雪花銀在紅毯上，含笑點名要你摘下輕紗近前奉茶一盞，滿堂賓客霎時鴉雀無聲。`,
        choices: [
          { title: "【隔簾斂袖婉拒 · 守身立規】明言只售清音不侍杯酒，寸步不失體面", meta: "100% · 保住元陽清白 · 清譽 +4、定力 +5、獲清賞 +6 兩", prob: 100, action: "evt_work_mp_refuse" },
          { title: "【即席改彈古風清調暗寓風骨】以才藝與氣節折服雅座賓客", meta: `${artChaProb}%（藝魅檢定）· 成則賞銀 +14 兩、藝才 +2、結識${patronName}；敗則僅得薄酬 +2 兩`, prob: artChaProb, action: "evt_work_mp_song", targetNpcId: patronNpc ? patronNpc.id : null },
          { title: "【佯作失手撥斷絲弦順勢退場】借修弦之名靈巧脫身避開糾纏", meta: "100% · 補弦費 3 兩 · 平安脫身、定力 +3", costSilver: 3, prob: 100, action: "evt_work_mp_snap" }
        ]
      },
      {
        id: "evt_work_yamen_bribe", category: "work", gigId: "gig_yamen_clerk", tone: "tradeoff",
        title: "郡守衙門 · 胥吏暗遞潤筆改卷",
        cg: CG_BANNERS.official_county,
        desc: `夜燈下謄抄本郡秋稅魚鱗冊時，一旁的老書吏四顧無人，悄然往你袖口塞進一小錠碎銀，壓低嗓音示意你把城東富戶名下的十畝水田漏寫成荒坡。`,
        choices: [
          { title: "【凜然退回私銀 · 秉筆直書】寧可受老吏穿小鞋，也絕不舞文弄墨", meta: "100% · 清譽 +3、政績 +5、文才 +1（遭老吏挑刺減工錢 -3 兩）", prob: 100, action: "evt_work_yb_refuse" },
          { title: "【暗留塗改底冊密報佐貳上官】借此揭發衙中積弊博取上官賞識", meta: `${schProb}%（計謀檢定）· 成則賞銀 +12 兩、政績 +5、清譽 +4、聲望 +5；敗則反遭倒打一耙`, prob: schProb, action: "evt_work_yb_report" },
          { title: "【假作墨污拖延推託 · 圓滑退銀】既不改帳也不與老吏撕破臉", meta: "100% · 計謀 +1、穩領本分茶水銀 +4 兩", prob: 100, action: "evt_work_yb_smooth" }
        ]
      },
      {
        id: "evt_work_livelihood_price", category: "work", gigId: "all", tone: "crisis",
        title: "市井百業 · 亂世米貴工荒風波",
        cg: CG_BANNERS.tax_street,
        desc: `${era.name}戰火波及商道，${prefName}近月市集米價節節攀升，各家工坊東家藉口生意難做，欲將夥計工錢折減三成，眾做工者面露難色、怨聲漸起。`,
        choices: [
          { title: "【挺身折衷提議「以糧抵銀」】請東家按實發粗糧抵補工錢，先解溫飽之急", meta: "100% · 領得口糧 +4 擔、清譽 +4、聲望 +5", prob: 100, action: "evt_work_lp_grain" },
          { title: "【咬牙多熬半宿夜工換足額現銀】拿體力硬扛亂世生計", meta: "100% · 體力 -4、健康 -4、心情 -4 · 掙足現銀 +8 兩", prob: 100, action: "evt_work_lp_overtime" },
          { title: "【與熟識攤販湊資倒騰柴米微利】趁市價未穩靈活賺取些許差價", meta: `${comProb}%（商才檢定）· 成則商才 +2、淨利 +11 兩；敗則遇差役驅攤失銀 -3 兩`, prob: comProb, action: "evt_work_lp_trade" }
        ]
      }
    ];

    const matching = workEvents.filter(e => e.gigId === gigId || e.gigId === "all");
    const recent = Array.isArray(state.recentEvents) ? state.recentEvents : [];
    const freshSpecific = matching.filter(e => e.gigId === gigId && !recent.includes(e.id));
    const freshAny = matching.filter(e => !recent.includes(e.id));
    const pool = freshSpecific.length ? freshSpecific : (freshAny.length ? freshAny : matching);
    const chosen = pick(pool);

    if (!Array.isArray(state.recentEvents)) state.recentEvents = [];
    state.recentEvents.push(chosen.id);
    if (state.recentEvents.length > 16) state.recentEvents.shift();

    return chosen;
  }

  // 16 personality-differentiated Romance Milestone Events (4 Romance Stages x 4 Personality Archetypes = 48 choices)
  function generateRomanceStageEvent(state, npc, stageNum, archId) {
    if (!state || !npc) return null;
    const p = state.player;
    const pref = (state.prefectures || []).find(pr => pr.id === state.currentPrefId) || (state.prefectures || [])[0];
    const prefName = pref ? pref.name : "郡城";
    const nm = npc.name;
    const pers = npc.personality || "沉穩儒雅";
    const temp = npc.temperament || "溫文爾雅";
    const stageDef = ROMANCE_STAGES.find(s => s.stage === stageNum) || ROMANCE_STAGES[1];
    const archDef = PERSONALITY_ARCHETYPES[archId] || PERSONALITY_ARCHETYPES.gentle;
    const chaProb = Math.min(92, Math.max(38, Math.round(42 + (p.stats.cha + p.stats.art) * 0.34)));
    const witProb = Math.min(92, Math.max(38, Math.round(40 + (p.stats.lit + p.stats.sch) * 0.34)));
    const marProb = Math.min(92, Math.max(38, Math.round(40 + p.stats.mar * 0.52)));
    const romHasCommerce = (state.shops?.length || 0) > 0 || (state.farms?.length || 0) > 0 || (state.tradeContracts?.length || 0) > 0;
    const romHasHome = (state.mansion?.main_hall || 0) >= 1;
    const romHasGarden = (state.mansion?.garden || 0) >= 1;
    const romHasSpring = (state.mansion?.warm_spring || 0) >= 1;
    const romHasHall = (state.mansion?.ancestral_hall || 0) >= 1;
    const romHasGuards = (state.guards || 0) >= 1 || !!(typeof GameEngine !== "undefined" && GameEngine.resolveActiveBodyguard ? GameEngine.resolveActiveBodyguard() : state.bodyguard);

    const events = {
      // ==================== STAGE 1: Budding Affection (Romance 20-44) ====================
      s1_gentle: {
        id: "evt_rom_s1_gentle", category: "romance", tone: "blessing",
        title: `情竇初動 · ${nm}（${archDef.name}）墨跡藏詩`,
        cg: CG_BANNERS.study,
        desc: `暮春微雨輕敲窗欞，你與素來「${pers}」的${nm}同坐${romHasHome ? "書齋" : "茶室窗畔"}整理舊卷。你低頭${romHasCommerce ? "核對帳頁" : "翻閱書頁"}時，他溫熱的袖口忽地掠過肩頭替你拂去沾上的海棠殘瓣。待他起身續茶，你無意間瞥見硯台下壓著半張未署名的紅箋，工整小楷寫著詠嘆異瞳清光的半闋詞，墨色猶濕。回過神來，${nm}端茶轉身，望見你手中詞箋，向來從容的眉梢竟掠過一絲罕見的侷促與微紅。`,
        choices: [
          { title: "【提筆在詞尾續下兩句笑意相和】順著他的含蓄心意輕輕點破", meta: "100% · 愛戀 +4 · 友誼 +5 · 默契 +3 · 藝才 +1 · 心情 +4", prob: 100, action: "evt_rom_s1_g_a" },
          { title: "【溫言讚其字體清雅、將詞箋妥帖折入袖中】珍藏心意細水長流", meta: "100% · 愛戀 +4 · 友誼 +3 · 清譽 +3 · 情意 +4", prob: 100, action: "evt_rom_s1_g_b" },
          { title: "【佯作未見詩意、微笑接茶談論古籍】以克制試探他的深淺", meta: "100% · 愛戀 +5 · 友誼 +3 · 定力 +4 · 文才 +1", prob: 100, action: "evt_rom_s1_g_c" },
          ...(!npc.isSpouse && !npc.isSideConsort ? [{ title: "【溫言明志 · 止乎知交】坦承唯願結為純粹知音，轉為純友情路線", meta: "100% · 鎖定純友情路線 · 友誼 +4 · 定力 +4 · 日後不再累計愛戀", prob: 100, action: "evt_rom_s1_decline_friend" }] : [])
        ]
      },
      s1_bold: {
        id: "evt_rom_s1_bold", category: "romance", tone: "blessing",
        title: `情竇初動 · ${nm}（${archDef.name}）長街橫刃護短`,
        cg: CG_BANNERS.market,
        desc: `${prefName}長街燈市人潮摩肩接踵，幾個醉酒紈絝見你異瞳絕色竟攔路出言輕佻。未等你開口，素來「${pers}」的${nm}已大步跨來橫身擋在你前頭，冷眸如刃一聲低喝便震得那群無賴連滾帶爬逃散。轉回身時，方才滿身殺伐氣的他卻忽地耳根發熱，從懷裡掏出還帶著餘溫的糖炒栗子與熱胡餅硬塞進你掌心，粗聲道：「街上雜魚多，往後出門叫上我。」`,
        choices: [
          { title: "【笑著剝開一顆栗子遞到他唇邊】以溫柔回報他的直率護短", meta: "100% · 愛戀 +4 · 友誼 +5 · 情動 +4 · 心情 +4", prob: 100, action: "evt_rom_s1_b_a" },
          { title: "【與他並肩逛完燈市並回贈玉墜佩飾】許下日後同遊之約", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +3 · 情意 +4", prob: 100, action: "evt_rom_s1_b_b" },
          { title: "【拱手致謝讚其俠氣、笑道自己亦能防身】保持從容傲骨反惹其更欣賞", meta: `${marProb}%（武藝檢定）· 成則愛戀 +5、武藝 +1、定力 +4；敗則愛戀 +5、友誼 +4`, prob: marProb, action: "evt_rom_s1_b_c" },
          ...(!npc.isSpouse && !npc.isSideConsort ? [{ title: "【豪爽拍肩 · 義結知己】直言只願與其把酒言歡論交情，轉為純友情路線", meta: "100% · 鎖定純友情路線 · 友誼 +4 · 定力 +4 · 日後不再累計愛戀", prob: 100, action: "evt_rom_s1_decline_friend" }] : [])
        ]
      },
      s1_aloof: {
        id: "evt_rom_s1_aloof", category: "romance", tone: "blessing",
        title: `情竇初動 · ${nm}（${archDef.name}）雨亭傾傘微融`,
        cg: CG_BANNERS.garden_banquet,
        desc: `突來急雨鎖住長廊，你正望著階前水花發愁，身側忽然傳來清冽松雪氣息。平素「${pers}」、最不喜與人近身的${nm}竟無聲撐開油紙傘立在你身旁。一路送你回坊，他始終默不作聲，唯獨傘骨卻一點點全傾向你這邊，自己半邊玄袖被雨水浸透滴水也渾然不覺。臨至${romHasHome ? "宅門" : "居處院門"}，他垂眸替你擋開簷下滴雨，只清冷留下一句：「你身子骨畏寒，淋病了麻煩。」`,
        choices: [
          { title: "【輕拉住他微濕的袖角邀入廊下飲碗薑湯】趁冰霜微融拉近距離", meta: "100% · 愛戀 +4 · 友誼 +3 · 默契 +3 · 心情 +4", prob: 100, action: "evt_rom_s1_a_a" },
          { title: "【取出懷中素帕細細替他拭去肩頭雨珠】無聲溫柔令他呼吸微滯", meta: "100% · 愛戀 +4 · 情動 +4 · 情意 +4", prob: 100, action: "evt_rom_s1_a_b" },
          { title: "【致謝道明朝必備好茶登門回禮】進退有度不逼迫其心防", meta: "100% · 愛戀 +3 · 友誼 +4 · 清譽 +4 · 定力 +3", prob: 100, action: "evt_rom_s1_a_c" },
          ...(!npc.isSpouse && !npc.isSideConsort ? [{ title: "【揖手明禮 · 君子之交】言明唯慕其高義願作清淡知己，轉為純友情路線", meta: "100% · 鎖定純友情路線 · 友誼 +4 · 定力 +4 · 日後不再累計愛戀", prob: 100, action: "evt_rom_s1_decline_friend" }] : [])
        ]
      },
      s1_sly: {
        id: "evt_rom_s1_sly", category: "romance", tone: "tradeoff",
        title: `情竇初動 · ${nm}（${archDef.name}）執扇挑頷試心`,
        cg: CG_BANNERS.teahouse_salon,
        desc: `茶樓雅閣珠簾低垂，素來「${pers}」的${nm}慢悠悠搖著湘妃摺扇，忽然趁侍從退下時傾身向前，扇骨冰涼地輕挑起你下頷。他笑眼彎彎、目光卻幽深地鎖住你那雙絕色異瞳，嗓音壓得極低：「算來咱們相識也有好些日子了，家主這雙眼睛看過多少人，偏偏落到我身上時會多停半息——說說看，你是真動了心，還是在盤算什麼買賣？」`,
        choices: [
          { title: "【不退反進握住他執扇的手腕笑反問】與他見招拆招撩動心弦", meta: `${chaProb}%（魅藝檢定）· 成則愛戀 +4、情動 +4、魅力 +1；敗則愛戀 +3、計謀 +1`, prob: chaProb, action: "evt_rom_s1_s_a" },
          { title: "【坦然凝視他笑言「買賣算得清，真心卻難算」】以誠破巧反令他怔住", meta: "100% · 愛戀 +5 · 友誼 +3 · 默契 +3 · 心情 +3", prob: 100, action: "evt_rom_s1_s_b" },
          { title: "【輕拍開摺扇含笑轉開話題】留三分懸念吊足他的胃口", meta: "100% · 愛戀 +4 · 計謀 +2 · 定力 +5 · 情意 +3", prob: 100, action: "evt_rom_s1_s_c" },
          ...(!npc.isSpouse && !npc.isSideConsort ? [{ title: "【笑撥摺扇 · 只論交情】直白言明僅願結盟同謀不談兒女私情，轉為純友情路線", meta: "100% · 鎖定純友情路線 · 友誼 +4 · 定力 +4 · 日後不再累計愛戀", prob: 100, action: "evt_rom_s1_decline_friend" }] : [])
        ]
      },

      // ==================== STAGE 2: Mutual Longing (Romance 45-69) ====================
      s2_gentle: {
        id: "evt_rom_s2_gentle", category: "romance", tone: "blessing",
        title: `兩情繾綣 · ${nm}（${archDef.name}）秉燭披氅吐露真心`,
        cg: CG_BANNERS.study,
        desc: `三更更漏已盡，你為${romHasCommerce ? "籌措家業連夜對帳" : "謀劃門庭前程連夜伏案苦思"}倦極伏案。朦朧間肩頭忽地一暖，一件薰著淡雅沉水香的大氅輕輕披落身畔。睜眼望去，「${pers}」的${nm}正端著剛溫好的參棗茶靜坐案側，見你醒來，溫熱指尖不再如往昔般守禮避嫌，而是輕輕覆上你微涼手背，低聲輕嘆：「旁人總說${p.name}家主撐起門庭何等了得，唯有我看著你夜深孤燈獨守，心口疼得厲害。今後這份苦，分我一半好不好？」`,
        choices: [
          { title: "【反手與他十指緊扣靠入他肩頭片刻】卸下家主重擔回應這份深情", meta: "100% · 愛戀 +4 · 友誼 +3 · 默契 +4 · 體力 +4 · 心情 +4", prob: 100, action: "evt_rom_s2_g_a" },
          { title: "【輕撫他眼下倦容柔聲許諾日後並肩】兩心相印情意倍增", meta: "100% · 愛戀 +4 · 友誼 +4 · 和睦 +3 · 情意 +4", prob: 100, action: "evt_rom_s2_g_b" },
          { title: romHasHome ? "【飲盡參茶笑問他何時肯光明正大留在府中】直球試探令他耳根通紅" : "【飲盡參茶笑問他何時肯光明正大長伴左右】直球試探令他耳根通紅", meta: "100% · 愛戀 +4 · 情動 +4 · 魅力 +1 · 心情 +4", prob: 100, action: "evt_rom_s2_g_c" }
        ]
      },
      s2_bold: {
        id: "evt_rom_s2_bold", category: "romance", tone: "tradeoff",
        title: `兩情繾綣 · ${nm}（${archDef.name}）醋海翻波牆角逼問`,
        cg: CG_BANNERS.garden_banquet,
        desc: `方才${romHasGarden ? "園中宴客" : "城中茶樓雅集"}，一位鄰郡俊公子頻頻向你敬酒遞詩，言語甚是殷勤。才剛散席，手腕便被一雙滾燙粗糲的大掌一把扣住。素來「${pers}」的${nm}直接將你拉進無人迴廊的太湖石影後，高大身軀帶著淡淡酒氣與炙熱體溫將你圈在懷中，濃眉緊鎖、醋意幾乎要從眼底燒出來，嗓音低啞：「那小白臉盯了你一整晚！${p.name}，給我句痛快話，你心裡到底有沒有我？」`,
        choices: [
          { title: "【踮腳吻上他滾燙下頷笑他吃醋模樣可愛】徹底點燃他的熾熱愛火", meta: "100% · 愛戀 +4 · 情動 +4 · 春心 +4 · 心情 +4", prob: 100, action: "evt_rom_s2_b_a" },
          { title: "【伸手環住他勁腰低聲安撫「我眼裡唯有你」】柔情化解醋意、默契大增", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 情意 +4", prob: 100, action: "evt_rom_s2_b_b" },
          { title: "【笑著輕推他胸膛反問「那你又願拿什麼留住我」】以退為進拿捏猛虎", meta: `${chaProb}%（魅藝檢定）· 成則愛戀 +4、情動 +4、計謀 +1；敗則愛戀 +3、定力 +4`, prob: chaProb, action: "evt_rom_s2_b_c" }
        ]
      },
      s2_aloof: {
        id: "evt_rom_s2_aloof", category: "romance", tone: "blessing",
        title: `兩情繾綣 · ${nm}（${archDef.name}）雪梅林下醉酒吐真`,
        cg: CG_BANNERS.spring,
        desc: `冬夜清寒，梅林月色如霜。素日滴酒不沾、「${pers}」的${nm}今夜竟破例飲了半盞青梅暖酒。見你準備轉身回房，他忽地伸手扯住你的披風繫帶，向來古井無波的眼尾染上一抹醉人緋紅。他呼吸微亂，指尖顫著輕輕摩挲你腕骨，低不可聞地開口：「從前我以為此生清淨獨行便已足夠……可自打你闖進來，我連翻書打坐都靜不下心。${p.name}，你究竟對我施了什麼術？」`,
        choices: [
          { title: "【牽起他冰涼修長的手貼上自己心口】讓他聽見彼此同樣失序的心跳", meta: "100% · 愛戀 +4 · 默契 +4 · 情動 +4 · 心情 +4", prob: 100, action: "evt_rom_s2_a_a" },
          { title: "【輕擁入懷替他擋去寒風溫聲回應情意】融化他多年孤清心牆", meta: "100% · 愛戀 +4 · 友誼 +4 · 情意 +4 · 和睦 +3", prob: 100, action: "evt_rom_s2_a_b" },
          { title: "【含笑執他衣襟輕語「這術一輩子都解不開」】令清冷之人徹底淪陷", meta: "100% · 愛戀 +4 · 情動 +4 · 魅力 +1 · 心情 +4", prob: 100, action: "evt_rom_s2_a_c" }
        ]
      },
      s2_sly: {
        id: "evt_rom_s2_sly", category: "romance", tone: "tradeoff",
        title: `兩情繾綣 · ${nm}（${archDef.name}）暗閣設局反交真心`,
        cg: CG_BANNERS.chamber,
        desc: `原以為只是商議坊市密事，踏入暗閣後雕花木門卻被反手輕輕落鎖。素來「${pers}」的${nm}屏退所有侍從，懶洋洋地倚在軟榻旁替你斟滿一杯西域紅酒，趁你接杯時順勢將你拉進懷中，下巴擱在你肩窩裡低笑，語氣裡頭一回沒了半點戲謔：「算了一輩子銀錢與人心，次次皆是我設局請君入甕，怎料遇上你，反倒成了我日夜牽掛、甘願輸得一敗塗地的那個。」`,
        choices: [
          { title: "【勾起他頸項輕吻耳垂低語「那便甘願輸我一輩子」】針鋒相對卻愛意沸騰", meta: "100% · 愛戀 +4 · 情動 +4 · 春心 +4 · 魅力 +1", prob: 100, action: "evt_rom_s2_s_a" },
          { title: "【端杯與他交杯共飲、笑納這份罕見的真心】共赴情局兩不相負", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 情意 +4", prob: 100, action: "evt_rom_s2_s_b" },
          { title: "【反客為主反問他暗閣藏著幾分真幾分假】以智交鋒反激起更強佔有欲", meta: `${witProb}%（智謀檢定）· 成則愛戀 +4、計謀 +2、情動 +4；敗則愛戀 +3、定力 +5`, prob: witProb, action: "evt_rom_s2_s_c" }
        ]
      },

      // ==================== STAGE 3: Deep Devotion (Romance 70-89) ====================
      s3_gentle: {
        id: "evt_rom_s3_gentle", category: "romance", tone: "blessing",
        title: `刻骨纏綿 · ${nm}（${archDef.name}）雨夜解冠柔情決堤`,
        cg: CG_BANNERS.chamber,
        desc: `秋雨打芭蕉，暖閣紅燭剪了又長。平素最重規矩分寸、「${pers}」的${nm}今夜卻親手替你拔去髮間白玉簪，長髮如墨垂落肩頭。他的吻自你微涼的眉心一路落至眼尾異瞳與泛紅耳廓，克制經年的深情終於在輕顫呼吸間徹底決堤，啞著嗓子貼在你唇邊低問：「${p.name}……我忍了太久太久。今晚別再把我當外人，讓我好好疼你，好不好？」`,
        choices: [
          { title: "【熄燈落帳徹底交託身心 · 共赴三千字溫存良宵】順從心意靈肉交融", meta: "100% · 觸發完整暖閣纏綿劇情 · 愛戀 +4 · 友誼 +3 · 默契 +4 · 春心 +4", prob: 100, action: "evt_rom_s3_g_a" },
          { title: "【深吻相擁徹夜長談、留待大婚紅燭圓滿】珍重情深更顯克制溫柔", meta: "100% · 愛戀 +4 · 友誼 +4 · 清譽 +3 · 和睦 +4 · 情意 +4", prob: 100, action: "evt_rom_s3_g_b" },
          { title: "【執他十指立下「此生唯君不負」之私盟】許諾未來令他熱淚盈眶", meta: "100% · 愛戀 +4 · 默契 +4 · 心情 +4 · 情意 +4", prob: 100, action: "evt_rom_s3_g_c" }
        ]
      },
      s3_bold: {
        id: "evt_rom_s3_bold", category: "romance", tone: "blessing",
        title: `刻骨纏綿 · ${nm}（${archDef.name}）熱酒紅帳霸道相擁`,
        cg: CG_BANNERS.chamber,
        desc: `慶功歸來的暖閣裡炭火燒得滾燙，「${pers}」的${nm}一身風塵與烈酒餘香尚未散盡，見你親自替他解開披風，忽然手臂一收將你打橫抱起輕放上軟錦長榻。他欺身壓下、滾燙掌心緊扣你細腰，灼熱唇舌磨過你微紅的鎖骨，嗓音低沉而充滿壓迫般的炙熱愛意：「走南闖北看過萬里山河，可每回夜裡閉上眼，滿腦子只有你。今晚這屋裡，誰也別想打擾咱們！」`,
        choices: [
          { title: "【伸臂勾緊他寬闊肩背迎上熱吻 · 沉淪此夜】任由這份滾燙愛火席捲全身", meta: "100% · 觸發完整暖閣纏綿劇情 · 愛戀 +4 · 情動 +4 · 默契 +4 · 春心 +4", prob: 100, action: "evt_rom_s3_b_a" },
          { title: "【按住他滾燙胸膛笑哄「先替你包紮擦身再說」】鐵漢化繞指柔倍感疼惜", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 健康 +3 · 和睦 +4", prob: 100, action: "evt_rom_s3_b_b" },
          { title: "【反身壓倒他笑言今夜誰聽誰的還未可知】勢均力敵激得他開懷大笑", meta: `${marProb}%（武藝檢定）· 成則愛戀 +4、情動 +4、武藝 +1；敗則愛戀 +4、心情 +4`, prob: marProb, action: "evt_rom_s3_b_c" }
        ]
      },
      s3_aloof: {
        id: "evt_rom_s3_aloof", category: "romance", tone: "blessing",
        title: `刻骨纏綿 · ${nm}（${archDef.name}）湯池霧起清霜盡融`,
        cg: CG_BANNERS.spring,
        desc: `白霧氤氳的${romHasSpring ? "府中暖泉" : "城郊山間暖泉"}池畔，水光瀲灩映出兩道貼近的身影。平日裡冷若冰霜、「${pers}」的${nm}此刻長髮半濕貼在白皙頸側，平素不可侵犯的孤高氣場盡數褪去。水波輕晃間，他主動游近扣住你十指抵在溫熱青石池壁上，眼底波光瀲灩、聲音輕顫卻無比篤定：「別躲……旁人只當我無情無欲，唯獨你把我拉進紅塵。既拉了我下來，今晚便不許放手。」`,
        choices: [
          { title: "【在水霧朦朧間回吻他微涼唇瓣 · 湯池共赴雲雨】見證高嶺之雪為你徹底融化", meta: "100% · 觸發完整暖泉纏綿劇情 · 愛戀 +4 · 情動 +4 · 默契 +4 · 春心 +4", prob: 100, action: "evt_rom_s3_a_a" },
          { title: "【輕撫他濕潤長髮相擁浸泉細語心事】留存清雅餘韻情意更深", meta: "100% · 愛戀 +4 · 友誼 +4 · 健康 +4 · 心情 +4 · 情意 +4", prob: 100, action: "evt_rom_s3_a_b" },
          { title: "【為他披上暖袍牽回書房共焚沉水香】珍視彼此清名與長久相伴", meta: "100% · 愛戀 +4 · 友誼 +4 · 清譽 +3 · 默契 +4", prob: 100, action: "evt_rom_s3_a_c" }
        ]
      },
      s3_sly: {
        id: "evt_rom_s3_sly", category: "romance", tone: "tradeoff",
        title: `刻骨纏綿 · ${nm}（${archDef.name}）紅綾繞腕偏執索愛`,
        cg: CG_BANNERS.chamber,
        desc: `紅燭搖曳的密閣之中，「${pers}」的${nm}笑意妖冶而溫柔，從袖中抽出一條柔軟的蘇繡紅綾，不輕不重地纏繞在你與他的手腕之間打下同心結。他俯身貼近，微熱吐息拂過你微顫的睫毛，眼底深處藏著近乎瘋魔的佔有與痴戀：「家主可知，每回見你對旁人笑，我都恨不得把你藏進這間誰也找不到的密室裡。今晚既落進我手心，可得好好補償我這段日子的煎熬。」`,
        choices: [
          { title: "【輕扯紅綾將他拉入懷中 · 紅帳徹底失控沉淪】以同樣熾熱的佔有回應偏執", meta: "100% · 觸發完整紅帳纏綿劇情 · 愛戀 +4 · 情動 +4 · 春心 +4 · 默契 +4", prob: 100, action: "evt_rom_s3_s_a" },
          { title: "【吻住他不安的眉眼輕語「我從未想過逃離」】撫平他心底最深的患得患失", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 和睦 +4 · 情意 +4", prob: 100, action: "evt_rom_s3_s_b" },
          { title: "【順勢反纏他手腕笑問究竟誰困住了誰】在危險情網中掌控主導", meta: `${chaProb}%（魅藝檢定）· 成則愛戀 +4、魅力 +2、計謀 +1；敗則愛戀 +4、情動 +4`, prob: chaProb, action: "evt_rom_s3_s_c" }
        ]
      },

      // ==================== STAGE 4: Lifelong Vow (Romance 90-100) ====================
      s4_gentle: {
        id: "evt_rom_s4_gentle", category: "romance", tone: "blessing",
        title: `傾心白首 · ${nm}（${archDef.name}）青絲結髮共譜家乘`,
        cg: CG_BANNERS.ancestral,
        desc: `${romHasHall ? "宗祠" : "祖宅舊院"}外梅雪初晴，素來「${pers}」的${nm}手捧一隻雕花紫檀木匣走來。匣內是他耗費數月親筆小楷謄寫的《並蒂家乘》，末頁還用紅線細細繫著一縷剪下的黑髮。他在長明燈前握緊你的雙手，眼底溫柔得彷彿盛滿整個天下：「亂世如萍，多少門閥轉眼成煙。唯獨與你相守的每一日，叫我覺得此生無憾。願以青絲結髮為證，無論往後是繁華錦繡還是風雪泥濘，我都陪你走到白頭。」`,
        choices: [
          { title: "【剪下一縷青絲與他並結同心收入錦囊】結髮為盟永不相負", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 和睦 +4 · 聲望 +3 · 情意 +4", prob: 100, action: "evt_rom_s4_g_a" },
          { title: "【含淚相擁歸房共度結髮圓滿良宵】以整夜溫存銘刻白首之約", meta: "100% · 觸發完整結髮纏綿劇情 · 愛戀 +4 · 默契 +4 · 和睦 +4 · 心情 +4", prob: 100, action: "evt_rom_s4_g_b" },
          { title: romHasHome ? "【將《並蒂家乘》鄭重供入書齋案頭、共飲合巹溫酒】細水長流歲歲相依" : "【將《並蒂家乘》鄭重珍藏案頭、共飲合巹溫酒】細水長流歲歲相依", meta: "100% · 愛戀 +4 · 友誼 +4 · 清譽 +4 · 文才 +2 · 聲望 +3", prob: 100, action: "evt_rom_s4_g_c" }
        ]
      },
      s4_bold: {
        id: "evt_rom_s4_bold", category: "romance", tone: "blessing",
        title: `傾心白首 · ${nm}（${archDef.name}）鐵肩擋箭生死相託`,
        cg: CG_BANNERS.chaos,
        desc: `歸宅途經青石暗巷，屋瓦上忽有敵對餘孽放冷箭暗算！千鈞一髮之際，「${pers}」的${nm}竟連半瞬猶豫也無，猛地飛身將你死死護入懷底，自己以肩頭玄甲硬生生扛下那支流矢！箭矢僅劃破護肩皮肉，${romHasGuards ? "侍衛轉眼擒下刺客" : "巡城差役聞聲趕來擒下刺客"}。他卻顧不得包紮滲血的臂膀，急切地捧著你的臉上下端詳，見你毫髮無損方才咧嘴一笑，滿目深情如火：「別哭，老子的命早就拴在你身上了，替你擋箭是我的福氣！」`,
        choices: [
          { title: "【紅著眼眶親手替他敷藥包紮、緊緊抱住不放】生死與共深情入骨", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 和睦 +4 · 聲望 +3 · 情意 +4", prob: 100, action: "evt_rom_s4_b_a" },
          { title: "【歸府後在暖閣輕憐慢吻以身慰藉這份捨命之愛】溫柔纏綿共證生死盟", meta: "100% · 觸發完整深情纏綿劇情 · 愛戀 +4 · 默契 +4 · 春心 +4 · 心情 +4", prob: 100, action: "evt_rom_s4_b_b" },
          { title: romHasGuards ? "【拔劍冷聲命親衛徹查幕後、立誓絕不讓愛人再涉險】並肩鐵血守護彼此" : "【拔劍冷聲誓言徹查幕後、絕不讓愛人再涉險】並肩鐵血守護彼此", meta: "100% · 愛戀 +4 · 友誼 +4 · 武藝 +2 · 軍功 +3 · 聲望 +3", prob: 100, action: "evt_rom_s4_b_c" }
        ]
      },
      s4_aloof: {
        id: "evt_rom_s4_aloof", category: "romance", tone: "blessing",
        title: `傾心白首 · ${nm}（${archDef.name}）棄仙歸塵唯君獨守`,
        cg: CG_BANNERS.mansion_courtyard,
        desc: `大雪漫庭，紅梅映階。一向超凡脫塵、「${pers}」的${nm}立於雪簷之下，親手將多年來視若性命的隱世玉簡與遠遊行囊緩緩封入紫檀匣中交予你保管。他步近身前，不再掩飾眼底熾烈而澄澈的愛意，低頭虔誠地輕吻過你左眼金瞳與右眼藍瞳，嗓音清冷卻重逾千鈞：「昔年我以為紅塵皆苦、唯獨清修可長久。如今方悟，只要人間有你在處，便是我的極樂與歸途。此生不離，不棄。」`,
        choices: [
          { title: "【緊握檀匣與他雪中相擁許下三生之約】從此仙骨歸塵只為一人", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 清譽 +4 · 聲望 +3 · 情意 +4", prob: 100, action: "evt_rom_s4_a_a" },
          { title: "【牽他入紅燭暖閣於飛雪夜徹底交融】以滾燙體溫銘記歸塵誓言", meta: "100% · 觸發完整雪夜纏綿劇情 · 愛戀 +4 · 默契 +4 · 春心 +4 · 和睦 +4", prob: 100, action: "evt_rom_s4_a_b" },
          { title: "【為他掃去眉間落雪笑道「往後歲月我陪你慢慢看盡」】清雅相知萬年不渝", meta: "100% · 愛戀 +4 · 友誼 +4 · 藝才 +2 · 定力 +4 · 心情 +4", prob: 100, action: "evt_rom_s4_a_c" }
        ]
      },
      s4_sly: {
        id: "evt_rom_s4_sly", category: "romance", tone: "blessing",
        title: `傾心白首 · ${nm}（${archDef.name}）交付底牌甘為臣虜`,
        cg: CG_BANNERS.chamber,
        desc: `深宵燭火明滅，素來步步為營、對天下人皆留三分戒心的「${pers}」${nm}，今夜卻將自己暗中經營十數載的商號印信、私庫密鑰與所有足以掣肘自己的軟肋密冊，一併放入你掌心。他罕見地收斂了所有狡黠鋒芒，單膝微屈於錦榻前仰首望著你，唇角彎起一抹既無奈又痴迷的笑：「世人都怕我笑裡藏刀，唯有你——拿著我的命門，我反倒比任何時候都安心。${p.name}，這輩子我便徹底交給你管束了。」`,
        choices: [
          { title: "【扶他起身將印信與他的手一同握緊】雙強並肩共掌亂世棋局", meta: "100% · 愛戀 +4 · 友誼 +4 · 默契 +4 · 計謀 +2 · 權勢 +3 · 聲望 +3", prob: 100, action: "evt_rom_s4_s_a" },
          { title: "【笑著勾起他下頷吻落紅帳 · 讓這位狐狸徹底臣服】甜虐交織情潮難收", meta: "100% · 觸發完整深宵纏綿劇情 · 愛戀 +4 · 默契 +4 · 春心 +4 · 情意 +4", prob: 100, action: "evt_rom_s4_s_b" },
          { title: "【收下私印笑言「若敢負心便連本帶利討回來」】愛恨濃烈卻信任無間", meta: "100% · 愛戀 +4 · 友誼 +4 · 商才 +2 · 和睦 +4 · 心情 +4", prob: 100, action: "evt_rom_s4_s_c" }
        ]
      }
    };

    const key = `s${stageNum}_${archDef.id}`;
    const tpl = events[key] || events.s1_gentle;
    return {
      ...tpl,
      targetNpcId: npc.id,
      romanceStageKey: "s" + stageNum,
      romanceArch: archDef.id,
      romanceStageTitle: stageDef.title
    };
  }

  // 16 personality-differentiated Friendship Milestone Events (4 Friendship Stages x 4 Personality Archetypes = 48 choices)
  function generateFriendshipStageEvent(state, npc, stageNum, archId) {
    if (!state || !npc) return null;
    const p = state.player;
    const pref = (state.prefectures || []).find(pr => pr.id === state.currentPrefId) || (state.prefectures || [])[0];
    const prefName = pref ? pref.name : "郡城";
    const nm = npc.name;
    const pers = npc.personality || "沉穩儒雅";
    const stageDef = FRIENDSHIP_STAGES.find(s => s.stage === stageNum) || FRIENDSHIP_STAGES[1];
    const archDef = PERSONALITY_ARCHETYPES[archId] || PERSONALITY_ARCHETYPES.gentle;
    const witProb = Math.min(92, Math.max(38, Math.round(40 + (p.stats.lit + p.stats.sch) * 0.34)));
    const marProb = Math.min(92, Math.max(38, Math.round(40 + p.stats.mar * 0.52)));
    const comProb = Math.min(92, Math.max(38, Math.round(40 + (p.stats.com + p.stats.sch) * 0.34)));
    // Adapt all friendship stage prose to actual player progression (no commerce/office/mansion/guard mismatches)
    const fHasCommerce = (state.shops?.length || 0) > 0 || (state.farms?.length || 0) > 0 || (state.tradeContracts?.length || 0) > 0;
    const fHasOffice = Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) >= 1;
    const fHasHome = (state.mansion?.main_hall || 0) >= 1;
    const fHasLibrary = (state.mansion?.library || 0) >= 1;
    const fHasWall = (state.mansion?.gate_wall || 0) >= 1 || (state.fief?.troops || 0) > 0;
    const fHasHall = (state.mansion?.ancestral_hall || 0) >= 1;
    const fHasServants = (state.servants || 0) >= 1;
    const fHasCarriage = fHasCommerce || !!p.horseId || !!p.equippedHorse;

    const events = {
      // ==================== STAGE 1: Cup & Soul Rapport (Affinity 20-44) ====================
      f1_gentle: {
        id: "evt_frd_f1_gentle", category: "clan", tone: "blessing",
        title: `杯酒相知 · ${nm}（${archDef.name}）孤本燈下共校`,
        cg: CG_BANNERS.academy_courtyard,
        desc: `秋雨輕敲${fHasHome ? "書齋" : "茶軒"}軒窗，素來「${pers}」的${nm}借來一部險些失傳的前朝實錄孤本，特來邀你秉燭共校脫文錯簡。茶煙嫋嫋之間，他屢屢讚賞你對世家興衰的獨到見解，並將手邊珍藏的注疏箋紙分出一半遞予你，微笑慨嘆：「亂世浮躁，人皆逐利，難得遇上一位肯靜心論史的知音。」`,
        choices: [
          { title: "【通宵共校補全缺卷、並署雙名於跋尾】以文會友結下翰墨清誼", meta: "100% · 友誼 +4 · 默契 +3 · 文才 +1 · 清譽 +4 · 心情 +3", prob: 100, action: "evt_frd_f1_g_a" },
          { title: "【結合亂世民生闡發治政心得與他暢論】棋逢對手引為經世知己", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、文才 +1、計謀 +1、聲望 +4；敗則友誼 +4、文才 +1`, prob: witProb, action: "evt_frd_f1_g_b" },
          { title: fHasHome ? "【備好溫潤薑茶點心、邀他日後常來府齋共讀】潤物無聲細水長流" : "【備好溫潤薑茶點心、邀他日後常聚茶軒共讀】潤物無聲細水長流", meta: "100% · 友誼 +4 · 默契 +5 · 和睦 +4 · 體力 +4", prob: 100, action: "evt_frd_f1_g_c" }
        ]
      },
      f1_bold: {
        id: "evt_frd_f1_bold", category: "clan", tone: "blessing",
        title: `杯酒相知 · ${nm}（${archDef.name}）校場切磋痛飲`,
        cg: CG_BANNERS.hunting_ground,
        desc: `城外演武場秋風獵獵，素來「${pers}」的${nm}提著兩罈烈酒朗聲攔住你，目光灼灼上下打量，忽地哈哈大笑：「久聞${p.name}家主雖生得清雅，骨子裡卻有股不服輸的硬氣！今日閒來無事，咱們不講虛套，先比三合拳腳弓馬，再把這兩罈酒分個乾淨，如何？」`,
        choices: [
          { title: "【挽袖下場與他實打實過上三合】以武會友打出惺惺相惜", meta: `${marProb}%（武藝檢定）· 成則友誼 +4、默契 +3、武藝 +1、軍功 +5；敗則友誼 +5、武藝 +1`, prob: marProb, action: "evt_frd_f1_b_a" },
          { title: "【拍開泥封大碗對飲、暢談亂世防務與兵法】不拘小節贏得鐵血認可", meta: "100% · 友誼 +4 · 默契 +5 · 心情 +4 · 聲望 +3", prob: 100, action: "evt_frd_f1_b_b" },
          { title: "【挽弓遠射百步柳葉展現巧勁、再贈自釀藥酒】以巧勁折服悍將之心", meta: "100% · 友誼 +3 · 藝才 +1 · 定力 +4 · 體力 +3", prob: 100, action: "evt_frd_f1_b_c" }
        ]
      },
      f1_aloof: {
        id: "evt_frd_f1_aloof", category: "clan", tone: "blessing",
        title: `杯酒相知 · ${nm}（${archDef.name}）雪寺無言手談`,
        cg: CG_BANNERS.teahouse_salon,
        desc: `寒山古寺松影婆娑，素來「${pers}」、慣常獨來獨往的${nm}正於石亭獨自覆盤殘局。見你駐足觀棋，他並未如往常般冷淡離席，反而默默將黑子盒推至對面。半日下來兩人幾乎未吐一字，唯有落子清響與松風相和。收官之際，他難得抬眸望你一眼，淡淡道：「棋品不俗。」`,
        choices: [
          { title: "【亦不多言、順著殘局走勢連落三著妙手破劫】高山流水無聲處最得其賞識", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、默契 +3、藝才 +1、計謀 +1；敗則友誼 +5、定力 +4`, prob: witProb, action: "evt_frd_f1_a_a" },
          { title: "【默契靜坐伴他聽完一局松濤、臨別只拱手一揖】尊重孤清邊界反令心門微開", meta: "100% · 友誼 +4 · 默契 +3 · 清譽 +4 · 定力 +4", prob: 100, action: "evt_frd_f1_a_b" },
          { title: "【奉上一餅陳年崖茶置於棋枰之側、笑道來日再續】君子淡交留有餘韻", meta: "100% · 友誼 +3 · 聲望 +4 · 心情 +3 · 藝才 +1", prob: 100, action: "evt_frd_f1_a_c" }
        ]
      },
      f1_sly: {
        id: "evt_frd_f1_sly", category: "clan", tone: "tradeoff",
        title: `杯酒相知 · ${nm}（${archDef.name}）鬼市拆局成損友`,
        cg: CG_BANNERS.market,
        desc: `${prefName}夜市燈火迷離，一家古玩暗攤正拿贗品前朝玉印哄抬高價。你正準備出言點破，身側忽然傳來一聲輕笑——素來「${pers}」的${nm}搖著摺扇湊近，眼中閃著看熱鬧的精光：「這攤主做舊的酸蝕手法連三成火候都不到，家主若有興致，不如咱們一唱一和，把那假印背後的真貨給逼出來？」`,
        choices: [
          { title: "【心領神會與他一黑一白連環殺價拆穿機關】聯手撿漏痛快分帳", meta: `${comProb}%（商才檢定）· 成則友誼 +4、默契 +3、銀兩 +45、商才 +1；敗則友誼 +4、計謀 +1`, prob: comProb, action: "evt_frd_f1_s_a" },
          { title: "【反手藉他之口抬高聲勢、順勢打探鬼市暗流情報】棋逢狡狐彼此刮目相看", meta: "100% · 友誼 +4 · 計謀 +1 · 權勢 +3 · 心情 +3", prob: 100, action: "evt_frd_f1_s_b" },
          { title: "【笑拒渾水卻請他赴茶樓共飲明前茶、互摸底細】不貪小利反顯沉穩氣度", meta: "100% · 友誼 +3 · 定力 +4 · 清譽 +3 · 銀兩 +25", prob: 100, action: "evt_frd_f1_s_c" }
        ]
      },

      // ==================== STAGE 2: Mutual Aid in Hardship (Affinity 45-69) ====================
      f2_gentle: {
        id: "evt_frd_f2_gentle", category: "clan", tone: "blessing",
        title: `患難相扶 · ${nm}（${archDef.name}）流言構陷仗義執筆`,
        cg: CG_BANNERS.other_official,
        desc: `近日郡中忽有匿名揭帖四散，藉你昔年遭劫流落之事惡意中傷宗族清譽，連幾位素日交好的文士也開始觀望避嫌。危急之際，素來「${pers}」的${nm}竟親冒物議登門，展開連夜查訪得來的筆跡證據與親撰辯文，語氣溫和卻字字鏗鏘：「太平年方能坐等清者自清，亂世裡若無人替你執筆正名，黑水便會漫過門檻。這篇聯名檄文，我替你領銜！」`,
        choices: [
          { title: "【攜手將實證與辯文送印坊散播全郡、徹底反擊造謠者】聯手清源挽回門庭清譽", meta: "100% · 友誼 +5 · 默契 +4 · 清譽 +4 · 聲望 +3 · 文才 +1", prob: 100, action: "evt_frd_f2_g_a" },
          { title: "【勸他莫要獨扛政敵鋒芒、聯手暗查幕後指使者】護友周全兩心益堅", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、計謀 +2、聲望 +3、宗族關係 +4；敗則友誼 +3、清譽 +4`, prob: witProb, action: "evt_frd_f2_g_b" },
          { title: fHasLibrary ? "【於府中設清茶謝席、將家族藏書閣鑰匙抄副相贈】投桃報李深結書香之盟" : "【設清茶謝席、將家傳珍藏古卷手札抄副相贈】投桃報李深結書香之盟", meta: "100% · 友誼 +4 · 默契 +4 · 和睦 +3 · 聲望 +3", prob: 100, action: "evt_frd_f2_g_c" }
        ]
      },
      f2_bold: {
        id: "evt_frd_f2_bold", category: "clan", tone: "tradeoff",
        title: `患難相扶 · ${nm}（${archDef.name}）荒道遇劫背靠血戰`,
        cg: CG_BANNERS.chaos,
        desc: `暮色蒼茫的官道密林間，一批亡命流寇借著大霧攔截你的${fHasCarriage ? "車馬" : "行旅去路"}，刀光四起之際，馬蹄聲如雷霆貫耳！素來「${pers}」的${nm}竟聞訊疾馳十餘里趕來，單騎衝破匪陣躍下馬背，反手與你背靠背迎敵，咧嘴朗笑聲震林葉：「這幫雜碎連我朋友也敢動！${p.name}，左邊歸你，右邊歸我，今兒個殺他個痛快！」`,
        choices: [
          { title: "【拔刀與他背靠背迎戰流寇、殺出一條血路】生死並肩立下過命交情", meta: `${marProb}%（武藝檢定）· 成則友誼 +4、默契 +4、武藝 +2、軍功 +3、銀兩 +60；敗則友誼 +3、體力 -4、武藝 +1`, prob: marProb, action: "evt_frd_f2_b_a" },
          { title: fHasCarriage ? "【指揮車夫結陣護貨、配合他側翼突擊合圍殲敵】文武配合天衣無縫" : "【借林木地形聲東擊西、配合他側翼突擊合圍退敵】文武配合天衣無縫", meta: "100% · 友誼 +5 · 默契 +4 · 計謀 +1 · 聲望 +3 · 軍功 +5", prob: 100, action: "evt_frd_f2_b_b" },
          { title: "【擊退匪眾後替他包紮擦傷、並將繳獲輜重分半致謝】有福同享重情重義", meta: "100% · 友誼 +4 · 默契 +4 · 和睦 +3 · 銀兩 +45 · 聲望 +3", prob: 100, action: "evt_frd_f2_b_c" }
        ]
      },
      f2_aloof: {
        id: "evt_frd_f2_aloof", category: "clan", tone: "blessing",
        title: `患難相扶 · ${nm}（${archDef.name}）疫起寒夜暗送靈藥`,
        cg: CG_BANNERS.mansion_courtyard,
        desc: `入冬時節${prefName}突發時疫，藥價一日三漲，${fHasServants ? "連你府上亦有僕役染寒發熱" : "連你居處亦受寒氣侵襲、身邊缺藥少醫"}，坊間卻一劑難求。正當你焦頭爛額之際，${fHasServants ? "三更門房忽報牆頭有人留下一隻封蠟紫檀藥箱" : "三更忽聞院外叩門輕響，推門見階前放著一隻封蠟紫檀藥箱"}。你推門追至雪巷，只見素來「${pers}」的${nm}一襲素袍立於冷月之下，肩頭落滿霜雪。他未多客套，只微頷首道：「裡面是連夜配齊的避瘟散與參片，夠你${fHasHome ? "全府" : "一家"}撐過寒冬。保重。」`,
        choices: [
          { title: "【執燈追送出巷、鄭重許諾此恩銘記五內】雪中送炭點破外冷內熱", meta: "100% · 友誼 +4 · 默契 +4 · 健康 +4 · 和睦 +3 · 心情 +4", prob: 100, action: "evt_frd_f2_a_a" },
          { title: "【安頓自家之餘更煎半數於巷口施藥救濟鄰里】以仁德回應知音孤高之心", meta: "100% · 友誼 +5 · 清譽 +4 · 聲望 +3 · 健康 +3", prob: 100, action: "evt_frd_f2_a_b" },
          { title: "【暗記恩情並尋稀世寒潭古墨與藥典靜置其案頭】不事張揚最合清冷脾性", meta: "100% · 友誼 +4 · 默契 +4 · 藝才 +1 · 定力 +3", prob: 100, action: "evt_frd_f2_a_c" }
        ]
      },
      f2_sly: {
        id: "evt_frd_f2_sly", category: "clan", tone: "tradeoff",
        title: `患難相扶 · ${nm}（${archDef.name}）${fHasCommerce ? "權貴設套聯手反坑" : (fHasOffice ? "政敵設局聯手反制" : "豪強訛詐聯手反坑")}`,
        cg: CG_BANNERS.corrupt_banquet,
        desc: fHasCommerce
          ? `城中一名跋扈權貴眼紅你近日商途漸起，假借夜宴之名設下鴻門債契欲低價吞併你的字號。酒過三巡正要攤牌，素來「${pers}」的${nm}竟笑吟吟搖著摺扇踱入席間，順手把一本蓋滿官倉暗戳的密帳拍在案上，眼尾一挑看向臉色鐵青的設局者：「真巧，在下正巧查到貴府去年倒賣軍糧的舊帳。這桌酒若是吃得不痛快，明兒個《京報》頭版可就有好戲看了。」`
          : (fHasOffice
            ? `郡中一名跋扈官員忌憚你在公署聲望日隆，假借同寅夜宴拿出偽造公庫帳單欲栽贓打壓你。酒過三巡正要發難，素來「${pers}」的${nm}竟笑吟吟搖著摺扇踱入席間，順手把一本蓋滿官倉暗戳的密帳拍在案上，眼尾一挑看向臉色鐵青的設局者：「真巧，在下正巧查到貴府去年倒賣軍糧的舊帳。這桌酒若是吃得不痛快，明兒個《京報》頭版可就有好戲看了。」`
            : `坊中一名跋扈豪強覬覦你家祖宅舊地契，假借酒席之名拿出偽造陳年借據欲強壓訛詐。酒過三巡正要逼你畫押，素來「${pers}」的${nm}竟笑吟吟搖著摺扇踱入席間，順手把一本蓋滿官倉暗戳的私帳拍在案上，眼尾一挑看向臉色鐵青的設局者：「真巧，在下正巧查到貴府去年勾結黑市的舊帳。這桌酒若是吃得不痛快，明兒個《京報》頭版可就有好戲看了。」`),
        choices: [
          { title: fHasCommerce ? "【順勢一唱一和逼對方倒賠違約銀兩與鋪面】聯手反殺盆滿缽滿" : "【順勢一唱一和逼對方當場撕毀偽契並倒賠壓驚銀兩】聯手反殺痛快出氣", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、默契 +4、銀兩 +80、商才 +1、計謀 +1；敗則友誼 +3、計謀 +1`, prob: witProb, action: "evt_frd_f2_s_a" },
          { title: "【趁機壓下密帳換取對手在城中的讓步與人情】以退為進擴大門第勢力", meta: "100% · 友誼 +5 · 權勢 +3 · 聲望 +3 · 計謀 +1", prob: 100, action: "evt_frd_f2_s_b" },
          { title: "【事成後邀他在河舫對飲笑道「欠你一計、來日雙倍奉還」】損友默契渾然天成", meta: "100% · 友誼 +4 · 默契 +4 · 心情 +4 · 銀兩 +50", prob: 100, action: "evt_frd_f2_s_c" }
        ]
      },

      // ==================== STAGE 3: Sworn Confidant (Affinity 70-89) ====================
      f3_gentle: {
        id: "evt_frd_f3_gentle", category: "clan", tone: "blessing",
        title: `莫逆知交 · ${nm}（${archDef.name}）清流聯策破局安民`,
        cg: CG_BANNERS.court,
        desc: `朝堂與藩鎮暗潮洶湧，地方苛稅與漕運積弊已令數郡民怨沸騰。素來「${pers}」的${nm}攜一疊親手勘察三月的戶籍鹽鐵策論登門，神色凝重而誠懇：「單憑一己之力難撼舊黨盤根錯節，可你我如今既有書香清名、又${fHasCommerce ? "通庶務商情" : "深諳坊間民生疾苦"}。若由你補足錢糧實算、由我聯絡清流聯署上陳，或能替這亂世百姓爭來三年喘息之機！」`,
        choices: [
          { title: "【連夜合著《均賦安民十策》呈遞朝野並刊登《京報》】名動九州清流共仰", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、默契 +4、文才 +2、清譽 +4、聲望 +4；敗則友誼 +3、文才 +1、清譽 +5`, prob: witProb, action: "evt_frd_f3_g_a" },
          { title: fHasCommerce ? "【暗中協調沿途商會配合平糶糧價、務求策論落地見效】腳踏實地福澤鄉梓" : "【暗中聯絡鄉紳義倉平糶賑濟、務求策論落地見效】腳踏實地福澤鄉梓", meta: "100% · 友誼 +5 · 默契 +5 · 商才 +1 · 聲望 +3 · 銀兩 +75", prob: 100, action: "evt_frd_f3_g_b" },
          { title: "【替他預留退路並勸其隱去過激彈劾字眼、保二人周全】肝膽相照思慮萬全", meta: "100% · 友誼 +5 · 計謀 +2 · 定力 +4 · 宗族關係 +4", prob: 100, action: "evt_frd_f3_g_c" }
        ]
      },
      f3_bold: {
        id: "evt_frd_f3_bold", category: "clan", tone: "blessing",
        title: `莫逆知交 · ${nm}（${archDef.name}）營帳沙盤共議防務`,
        cg: CG_BANNERS.fief_stronghold,
        desc: `夜色深沉，巡防營帳內火把獵獵。素來「${pers}」的${nm}命親兵退至十丈之外，將繪有九州關隘、駐兵佈防與山匪暗道的機密沙盤攤開在你面前，重重拍上你肩頭：「外頭爾虞我詐，我信不過那幫滿口仁義的滑頭，唯獨信得過你${p.name}！這幅關防佈勢圖連我族叔都沒看過，今日邀你同參，往後兩家守望相助，誰也休想動咱們一根汗毛！」`,
        choices: [
          { title: "【俯身推演關隘地形、補出三處伏兵奇策與糧道接應】雙傑合謀震懾宵小", meta: `${marProb}%（武藝檢定）· 成則友誼 +4、默契 +4、武藝 +2、軍功 +3、聲望 +3；敗則友誼 +3、武藝 +1、軍功 +5`, prob: marProb, action: "evt_frd_f3_b_a" },
          { title: fHasWall ? "【當場承諾兩家塢堡互開糧草軍械通路、立下攻守約】鐵血同盟固若金湯" : "【當場立下危難互通警報、傾力馳援之攻守約】鐵血同盟固若金湯", meta: "100% · 友誼 +5 · 默契 +4 · 權勢 +3 · 宗族關係 +4 · 聲望 +3", prob: 100, action: "evt_frd_f3_b_b" },
          { title: "【大笑舉碗敬他赤誠肝膽、並贈精鍛護心鏡】英雄惜英雄義薄雲天", meta: "100% · 友誼 +5 · 體力 +4 · 心情 +4 · 軍功 +5 · 和睦 +3", prob: 100, action: "evt_frd_f3_b_c" }
        ]
      },
      f3_aloof: {
        id: "evt_frd_f3_aloof", category: "clan", tone: "blessing",
        title: `莫逆知交 · ${nm}（${archDef.name}）竹林烹茶吐露舊秘`,
        cg: CG_BANNERS.study,
        desc: `雨後竹林清氣沁人，素來守口如瓶、「${pers}」的${nm}親自汲泉烹茶，竟罕見地褪去所有防備，緩緩說起自己早年家族蒙冤、隱忍流離的陳年舊痛，並從袖中取出一枚封存十載的秘聞玉牒。他垂眸看著杯中浮沉的翠葉，嗓音清冷卻無比鄭重：「這樁隱秘我藏了十餘載，從未對第二人提起。唯有你，值得我毫無保留。」`,
        choices: [
          { title: "【靜靜傾聽並起誓必助其守密、待時機成熟共雪前恥】千金一諾徹底走進孤高心扉", meta: "100% · 友誼 +4 · 默契 +4 · 清譽 +4 · 定力 +4 · 聲望 +3", prob: 100, action: "evt_frd_f3_a_a" },
          { title: "【細讀秘牒替他抽絲剝繭理出當年的真兇脈絡】以智解憂成為唯一依靠", meta: `${witProb}%（智謀檢定）· 成則友誼 +4、計謀 +2、文才 +1、聲望 +3；敗則友誼 +3、定力 +3`, prob: witProb, action: "evt_frd_f3_a_b" },
          { title: "【續上一盞熱茶輕道「往事已矣，今後你背後尚有我與宗族」】不驚不擾最撫孤心", meta: "100% · 友誼 +5 · 默契 +5 · 心情 +4 · 和睦 +4", prob: 100, action: "evt_frd_f3_a_c" }
        ]
      },
      f3_sly: {
        id: "evt_frd_f3_sly", category: "clan", tone: "tradeoff",
        title: `莫逆知交 · ${nm}（${archDef.name}）密室攤牌互交底牌`,
        cg: CG_BANNERS.canal_caravan,
        desc: `漕幫暗樓頂層紅燈微搖，素來對天下人皆留八分心眼、「${pers}」的${nm}竟主動揮退暗樁，將自己手下的暗線名冊、南北水路暗號與三樁足以震動鄰郡官場的籌碼名錄全數推到你案前。他托腮笑得妖冶卻眼底一片清明：「別裝驚訝了，${p.name}。這亂世裡聰明人多得是，能跟我既算得清利害、又絕不會背後捅刀子的，數來數去也就你一個。敢不敢搭個夥，把${fHasCommerce ? "這半壁商道" : "這州郡黑白兩道的暗線消息"}捏在咱們手裡？」`,
        choices: [
          { title: fHasCommerce ? "【爽快簽下暗股密契、兩家商號情報互通共分厚利】雙狐合謀財源廣進" : "【爽快簽下互助密契、雙方暗線情報互通共謀厚利】雙狐合謀財源廣進", meta: `${comProb}%（商才檢定）· 成則友誼 +4、默契 +4、銀兩 +110、商才 +2、權勢 +3；敗則友誼 +3、商才 +1、銀兩 +50`, prob: comProb, action: "evt_frd_f3_s_a" },
          { title: fHasCommerce ? "【收下名錄並回贈自家商路密信、笑稱互攥把柄方才踏實】勢均力敵最得狐狸敬重" : "【收下名錄並回贈自己掌握的城中暗情密信、笑稱互攥把柄方才踏實】勢均力敵最得狐狸敬重", meta: "100% · 友誼 +5 · 默契 +4 · 計謀 +2 · 聲望 +3", prob: 100, action: "evt_frd_f3_s_b" },
          { title: "【借其情報網順手清剿幾處黑市蠹蟲、既賺清名又得實利】黑白通吃穩紮穩打", meta: "100% · 友誼 +4 · 清譽 +3 · 聲望 +3 · 銀兩 +75", prob: 100, action: "evt_frd_f3_s_c" }
        ]
      },

      // ==================== STAGE 4: Life-and-Death Trust (Affinity 90-100) ====================
      f4_gentle: {
        id: "evt_frd_f4_gentle", category: "clan", tone: "blessing",
        title: `生死託付 · ${nm}（${archDef.name}）兩姓書香百年世交盟`,
        cg: CG_BANNERS.sworn_oath,
        desc: `春風拂過${fHasHall ? "宗祠古柏" : "祖宅舊柏"}，素來「${pers}」的${nm}捧著一卷裝幀莊重的《兩姓世交金蘭譜》親自登門。譜中載明兩家日後子弟互為師友、科場互相舉薦、危難互為庇護之約，更附有他以平生清譽作保的宗門印信。他鄭重拱手長揖，眼底光華溫潤而篤定：「五代十國興衰無常，多少高門轉眼成灰。唯願你我兩族締結百年世交，縱使日後天翻地覆，子孫憑此譜相見，仍當如手足相扶持！」`,
        choices: [
          { title: fHasHall ? "【於祠堂長明燈前鄭重落印、宣告兩族締結百年世交】清流盛譽震動九州" : "【於先祖靈位前鄭重落印、宣告兩族締結百年世交】清流盛譽震動九州", meta: "100% · 友誼封頂 +9 · 默契 +4 · 清譽 +4 · 文才 +2 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_g_a" },
          { title: "【籌資合辦兩姓義塾與藏書樓、惠澤寒門後進子弟】德澤綿長家風大振", meta: "100% · 友誼 +4 · 默契 +4 · 藝才 +2 · 和睦 +4 · 聲望 +4 · 宗族關係 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_g_b" },
          { title: "【將家族孤本與手札回贈存檔、許諾世代互為清流奧援】君子之盟萬載不磨", meta: "100% · 友誼 +4 · 默契 +4 · 定力 +4 · 心情 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_g_c" }
        ]
      },
      f4_bold: {
        id: "evt_frd_f4_bold", category: "clan", tone: "blessing",
        title: `生死託付 · ${nm}（${archDef.name}）歃血虎符亂世互保`,
        cg: CG_BANNERS.war,
        desc: `烽煙漸起於遠郊，素來「${pers}」的${nm}解下腰間象徵親兵調度權的半枚玄鐵虎符，重重按進你掌心，又親自倒滿兩大碗烈酒，目光如炬直視著你：「亂世裡空口白話不值半文錢！這半枚玄鐵符見之如見我本人。日後無論是藩鎮兵變、還是朝廷構陷，只要你遣人送符來，我便是提著腦袋也帶弟兄殺出來護你滿門！幹了這碗，咱們生死同舟！」`,
        choices: [
          { title: "【仰頭飲盡烈酒並將本族信印相換、立下亂世互保死盟】肝膽照九州無人敢犯", meta: "100% · 友誼封頂 +9 · 默契 +4 · 武藝 +2 · 軍功 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_b_a" },
          { title: fHasWall ? "【檢閱兩家聯防護衛並合演陣法、打造亂世鐵壁塢堡】兵威震四境基業穩固" : "【與其共訂兩家聯防暗號與撤退路線、互作亂世鐵壁】兵威震四境基業穩固", meta: "100% · 友誼 +4 · 默契 +4 · 權勢 +4 · 軍功 +4 · 宗族關係 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_b_b" },
          { title: "【握緊虎符沉聲許諾「若君有難，我亦傾族相救絕不退半步」】鐵血赤誠動天地", meta: "100% · 友誼 +4 · 健康 +4 · 定力 +4 · 和睦 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_b_c" }
        ]
      },
      f4_aloof: {
        id: "evt_frd_f4_aloof", category: "clan", tone: "blessing",
        title: `生死託付 · ${nm}（${archDef.name}）千金一諾託付古譜`,
        cg: CG_BANNERS.sworn_oath,
        desc: `秋雪微降，庭前疏竹映月。一向不染凡塵、「${pers}」的${nm}今夜親捧一隻塵封的沉香木匣${fHasHome ? "步入中堂" : "來到居處"}，匣中乃他師門與家傳數代的珍稀秘典、人脈玉簡與一方隱世暗印。他神情清冽卻破天荒地朝你深深一禮，字字清越如玉石相擊：「半生獨行，從不信世間有所謂莫逆。遇見你之後方知，高山流水原來真非虛言。此匣交予你妥存，自此往後，不論隱逸出世或身陷危局，你皆是我此生唯一可託生死之人。」`,
        choices: [
          { title: "【雙手鄭重接過木匣、許諾誓死護其傳承永不負託】高士託孤般之至高信任", meta: "100% · 友誼封頂 +9 · 默契 +4 · 藝才 +2 · 清譽 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_a_a" },
          { title: "【將秘典要義與其切磋印證、共同點亮亂世文脈薪火】雙絕相得益彰傳世千秋", meta: "100% · 友誼 +4 · 默契 +4 · 文才 +2 · 定力 +4 · 心情 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_a_b" },
          { title: (state.mansion?.main_hall || 0) >= 2 ? "【於府中闢出一座靜竹別院永留其名、道明隨時皆有歸處】留一片清淨人間伴知音" : "【於居處留出一間清淨竹軒永留其位、道明隨時皆有歸處】留一片清淨人間伴知音", meta: "100% · 友誼 +4 · 默契 +4 · 健康 +4 · 和睦 +4 · 宗族關係 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_a_c" }
        ]
      },
      f4_sly: {
        id: "evt_frd_f4_sly", category: "clan", tone: "blessing",
        title: `生死託付 · ${nm}（${archDef.name}）黑白雙手共掌九州`,
        cg: CG_BANNERS.official_chancellor,
        desc: `高閣夜風吹動鎏金紗帳，俯瞰${prefName}萬家燈火。素來笑裡藏刀、連枕邊人都未必輕信的「${pers}」${nm}，今夜卻將自己暗中掌控的九州錢莊總契、江湖暗線總冊與一柄從未示人的烏金摺扇盡數置於棋盤中央。他執起一顆黑子落定天元，抬眸望你笑得肆意張揚：「這天下棋局太大，一個人下未免無趣，交給蠢貨又不放心。${p.name}，黑子歸我，白子歸你——咱們聯手，把這亂世翻個底朝天，如何？」`,
        choices: [
          { title: "【執起白子落於星位與他舉杯碰盞、結成九州幕後雙璧】權謀奇略所向披靡", meta: "100% · 友誼封頂 +9 · 默契 +4 · 計謀 +2 · 權勢 +4 · 銀兩 +140 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_s_a" },
          { title: fHasCommerce ? "【與他合資立下貫通南北十三郡的秘密聯號商行】富甲天下兩族共榮" : "【與他合資籌建貫通南北的新興秘密聯號】自此共拓基業兩族共榮", meta: "100% · 友誼 +4 · 默契 +4 · 商才 +2 · 銀兩 +140 · 宗族關係 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_s_b" },
          { title: "【笑接烏金摺扇約法三章「外事聯手、內不負義」】奇謀相伴亦守心中底線", meta: "100% · 友誼 +4 · 默契 +4 · 魅力 +2 · 清譽 +4 · 定力 +4 · 聲望 +4 · 解鎖成就「知交滿天下」", prob: 100, action: "evt_frd_f4_s_c" }
        ]
      }
    };

    const key = `f${stageNum}_${archDef.id}`;
    const tpl = events[key] || events.f1_gentle;
    return {
      ...tpl,
      targetNpcId: npc.id,
      friendshipStageKey: "f" + stageNum,
      friendshipArch: archDef.id,
      friendshipStageTitle: stageDef.title
    };
  }

  // Generate status- & stat-matched interactive events triggered by Jingbao newspaper intelligence clues (7 categories x 3 choices = 21 actions)
  function generateGazetteLeadEvent(state, clue) {
    if (!state || !clue) return null;
    const p = state.player;
    const pref = (state.prefectures || []).find(pr => pr.id === (clue.prefId || state.currentPrefId)) || (state.prefectures || [])[0];
    const prefName = pref ? pref.name : "郡城";
    const luckyBoost = (p.gifts || []).includes("吉星高照") ? 6 : 0;
    const litProb = Math.min(86, Math.max(22, Math.round(18 + p.stats.lit * 0.60 + p.stats.sch * 0.14 + luckyBoost)));
    const marProb = Math.min(86, Math.max(22, Math.round(18 + p.stats.mar * 0.60 + p.stats.sch * 0.14 + luckyBoost)));
    const comProb = Math.min(86, Math.max(22, Math.round(18 + p.stats.com * 0.58 + p.stats.sch * 0.16 + luckyBoost)));
    const artProb = Math.min(86, Math.max(22, Math.round(18 + p.stats.art * 0.60 + p.stats.cha * 0.12 + luckyBoost)));
    const witProb = Math.min(88, Math.max(22, Math.round(18 + (p.stats.lit + p.stats.sch) * 0.37 + luckyBoost + ((p.gifts || []).includes("巧舌如簧") ? 8 : 0))));
    const medProb = Math.min(88, witProb + ((p.skills || []).includes("杏林妙手") ? 12 : 0));
    const lawProb = Math.min(88, Math.max(22, Math.round(16 + (p.stats.lit + p.stats.sch) * 0.36 + Math.max(p.officialRank || 0, p.retiredOfficial?.rank || 0) * 3 + luckyBoost + ((p.skills || []).includes("律法刑名") ? 10 : 0))));

    // 1. Official & Gentry Salon Celebrity Clue (replaces instant direct visit)
    if (clue.id === "lead_social") {
      const npc = (state.npcs || []).find(n => n.id === clue.npcId && n.alive) || null;
      if (!npc) return null;
      const occName = (typeof OCCUPATION_CATALOG !== "undefined" && OCCUPATION_CATALOG[npc.occId]) ? OCCUPATION_CATALOG[npc.occId].name : "名士";
      const venue = clue.venue || "清風茶軒";
      const activity = clue.activity || "雅集清談";
      const npcPref = (state.prefectures || []).find(pr => pr.id === npc.prefId);
      const spotPref = npcPref ? npcPref.name : prefName;
      const isMet = !!npc.met;
      let checkProb = witProb;
      let checkLabel = "才識檢定";
      let cgImg = CG_BANNERS.teahouse_salon;
      let statKey = "lit";
      if (npc.occId === "occ_general") {
        checkProb = marProb; checkLabel = "武藝兵謀檢定"; cgImg = CG_BANNERS.hunting_ground; statKey = "mar";
      } else if (npc.occId === "occ_official") {
        checkProb = witProb; checkLabel = "政論智謀檢定"; cgImg = CG_BANNERS.other_official; statKey = "sch";
      } else if (npc.occId === "occ_noble") {
        checkProb = p.stats.art >= p.stats.lit ? artProb : litProb;
        checkLabel = p.stats.art >= p.stats.lit ? "風雅藝才檢定" : "詩文才學檢定";
        cgImg = CG_BANNERS.garden_banquet;
        statKey = p.stats.art >= p.stats.lit ? "art" : "lit";
      } else if (npc.occId === "occ_courtesan") {
        checkProb = artProb; checkLabel = "音律藝才檢定"; cgImg = CG_BANNERS.opera_playhouse; statKey = "art";
      } else if (["occ_pawnbroker", "occ_graincloth", "occ_broker", "occ_peddler"].includes(npc.occId)) {
        checkProb = comProb; checkLabel = "商略行情檢定"; cgImg = CG_BANNERS.market; statKey = "com";
      } else if (["occ_healer", "occ_diviner"].includes(npc.occId)) {
        checkProb = medProb; checkLabel = "醫理見識檢定"; cgImg = CG_BANNERS.apothecary_hall; statKey = "lit";
      } else {
        checkProb = witProb; checkLabel = "機變見識檢定"; cgImg = CG_BANNERS.teahouse_salon; statKey = "sch";
      }
      const statCn = { lit: "文才", mar: "武藝", com: "商才", art: "藝才", sch: "計謀" }[statKey] || "文才";
      const desc = isMet
        ? `循著《京報》刊載的名流行蹤，你於${spotPref}「${venue}」恰遇故友「${occName}」${npc.name}（${npc.personality || "沉穩儒雅"}）正與座客${activity}。遠遠瞥見你進門，${npc.name}眉梢微展，抬手示意身旁留了半席空位。座中官紳商賈往來不絕，談鋒正健，既是續舊之良機，亦是一場無聲較量氣度與真本事的雅集。`
        : `你按《京報》線索尋至${spotPref}「${venue}」，只見檐下燈影微明，聞名一方的「${occName}」${npc.name}（${npc.personality || "沉穩儒雅"} · ${npc.temperament || "氣度不凡"}）果真在席中主持${activity}。門外賓客俱須憑實打實的門第與才名方能入內，貿然上前套近乎只會遭人冷待；你理好衣襟步入軒中，正思量如何借席間話題恰到好處地與其搭上話頭。`;
      return {
        id: "evt_jb_social",
        category: "gazette",
        tone: "tradeoff",
        title: `京報線索 · ${venue}${isMet ? "雅集重逢" : "循跡遇"}${npc.name}`,
        cg: cgImg,
        desc,
        gazetteLeadId: clue.id,
        targetNpcId: npc.id,
        leadStatKey: statKey,
        leadWasMet: isMet,
        choices: [
          {
            title: isMet
              ? `【順著席間議題與${npc.name}一唱一和、力壓全座】以真才實學共揚清名`
              : `【借席間${activity}之題切入對答、展露匹配其圈層的真才實學】憑實力贏得青眼結識`,
            meta: `${checkProb}%（${checkLabel}）· 成則${isMet ? "友誼 +5、默契 +3" : "正式結識並友誼 +4"}、聲望 +4（${statCn}<80時偶有感悟+1）；敗則失色遇冷、心情 -4、聲望 -2`,
            prob: checkProb,
            action: "evt_jb_soc_impress"
          },
          {
            title: isMet
              ? `【不搶鋒芒，待散席後邀${npc.name}移步廊下烹茶敘舊】細水長流穩固交情`
              : `【按禮數於旁奉茶致意、投其所好溫和攀談】循序漸進結下初識之緣`,
            meta: `100% · ${isMet ? "友誼 +3 · 默契 +2" : "正式結識並友誼 +2"} · 清譽 +2 · 心情 +2 · 聲望 +2`,
            prob: 100,
            action: "evt_jb_soc_polite"
          },
          {
            title: `【暫不急於登前攀談，於角落靜觀席中人脈往來與言外風聲】先蓄籌碼再圖後效`,
            meta: `100% · 定力 +3 · 心情 +2${state.revenge?.resolved ? "" : "（若血仇未雪，有機率聽得黑風寨線索）"}`,
            prob: 100,
            action: "evt_jb_soc_observe"
          }
        ]
      };
    }

    // 2. Front-Page Editorial Debate & Submission Clue
    if (clue.id === "lead_editorial") {
      const topic = clue.topic || "時政論說";
      const edTitle = clue.refTitle || "時政社論";
      const isBizTopic = ["ed_salt_commerce", "ed_steamer_canal"].includes(clue.subtype);
      const salonProb = isBizTopic ? comProb : litProb;
      const salonCheckLabel = isBizTopic ? "商才檢定" : "文才檢定";
      const inOffice = (p.officialRank || 0) >= 1;
      return {
        id: "evt_jb_editorial",
        category: "gazette",
        tone: "tradeoff",
        title: `京報論說線索 · 「${topic}」清議交鋒`,
        cg: CG_BANNERS.jingbao_press,
        desc: `本期《京報》頭版一篇《${edTitle}》刊出後，${prefName}的書院茶社與商會公所頓時議論蜂起。報館主筆放出話來，凡言之有物、出身與學識足以服眾者，其駁論或補策皆可擇優刊登次期「來稿選錄」；城中士紳商賈亦正為此題聚議分歧，正是你憑自身門第與見解發聲立名的契機。`,
        gazetteLeadId: clue.id,
        leadSubtype: clue.subtype || "ed_exam_merit",
        leadRefTitle: edTitle,
        choices: [
          {
            title: `【連夜援筆撰寫實務策論投寄《京報》館】爭登清議頭欄揚名九州`,
            meta: `${witProb}%（智謀文策檢定）· 成則清譽 +3、聲望 +4、薄酬 +25兩${inOffice ? "、政績 +3" : ""}（文才<82時偶悟+1）；敗則退稿徒耗心力、心情 -3`,
            prob: witProb,
            action: "evt_jb_ed_submit"
          },
          {
            title: isBizTopic
              ? `【親赴沿江商會公所就鹽鐵轉運之弊展開實務辯論】以實帳算術折服眾商`
              : `【步入郡城清議書院與諸位名士舉子當面切磋】舌戰群儒立清流風骨`,
            meta: `${salonProb}%（${salonCheckLabel}）· 成則清譽 +3、聲望 +4${isBizTopic ? "、薄酬 +30兩" : ""}（${isBizTopic ? "商才" : "計謀"}<82時偶悟+1）；敗則聲望 -1、心情 -3`,
            prob: salonProb,
            action: "evt_jb_ed_salon"
          },
          {
            title: `【不爭口舌之快，細拆社論背後的政策風向以調整自家籌謀】靜水深流先佔便宜`,
            meta: `100% · 定力 +3 · 心情 +2`,
            prob: 100,
            action: "evt_jb_ed_apply"
          }
        ]
      };
    }

    // 3. Telegraphic Dispatch Clue (Disaster Relief / Rebel Border War / Overseas Port Commerce)
    if (clue.id === "lead_telegraph") {
      const mode = clue.subtype || "port";
      if (mode === "disaster") {
        const dName = clue.disasterName || "天災";
        return {
          id: "evt_jb_telegraph_disaster",
          category: "gazette",
          tone: "tradeoff",
          title: `京報急電線索 · ${prefName}「${dName}」義賑平糶`,
          cg: CG_BANNERS.tax_street,
          desc: `《京報》前線急電甫一貼出，${prefName}因「${dName}」導致街市糧緊、災民惶然。城中幾家大糧商已蠢蠢欲動打算囤糧抬價，地方官署則焦頭爛額四處籌銀調米。你既早一步讀透電報細情，又身具相應門第與籌算手腕，此刻正是搶在流言失控前插手救局的關鍵時刻。`,
          gazetteLeadId: clue.id,
          leadSubtype: "disaster",
          leadPrefId: clue.prefId || state.currentPrefId,
          choices: [
            {
              title: `【自墊本銀搶先調糧平價糶賣、正面壓制奸商哄抬】仗義疏財博取朝野盛讚`,
              meta: `${comProb}%（商才檢定）· 墊銀 60兩（不足按現銀）· 成則清譽 +5、聲望 +5${(p.officialRank || 0) >= 1 ? "、政績 +3" : ""}；敗則運道受阻清譽 +2、心情 -3`,
              prob: comProb,
              action: "evt_jb_tel_act"
            },
            {
              title: `【聯絡官署與鄰郡友好世家合組義賑隊分擔糧責】同舟共濟穩妥施惠`,
              meta: `100% · 清譽 +3 · 聲望 +4${(p.officialRank || 0) >= 1 ? " · 政績 +2" : ""} · 隨機非匪世家關係 +4`,
              prob: 100,
              action: "evt_jb_tel_coord"
            },
            {
              title: `【比對電報災情與沿江糧道帳冊、核查是否有人藉災貪墨】暗握把柄留作後著`,
              meta: `100% · 定力 +3 · 聲望 +1`,
              prob: 100,
              action: "evt_jb_tel_intel"
            }
          ]
        };
      }
      if (mode === "rebel") {
        return {
          id: "evt_jb_telegraph_rebel",
          category: "gazette",
          tone: "crisis",
          title: `京報軍電線索 · ${prefName}叛部渡口暗流`,
          cg: CG_BANNERS.war,
          desc: `《京報》邊鎮專電披露${prefName}叛部正於渡口集結轉運私糧，官軍哨探雖察其跡卻一時兵力分散。你反覆推敲電文中提及的河道時辰與山隘位置，察覺叛軍補給線正露出一處轉瞬即逝的空檔；憑你如今的身分與武略見識，足以遞策軍前或率幹練人手伺機截斷其走私暗線。`,
          gazetteLeadId: clue.id,
          leadSubtype: "rebel",
          leadPrefId: clue.prefId || state.currentPrefId,
          choices: [
            {
              title: `【趁夜親率精銳或聯同官哨突襲叛軍渡口走私糧船】出奇制勝立邊防實功`,
              meta: `${marProb}%（武藝檢定）· 成則軍功 +5、聲望 +4、繳獲銀 +55兩（武藝<82時偶悟+1${state.revenge?.resolved ? "" : "；未雪仇有機率獲暗線"}）；敗則遇伏掛彩健康 -3、體力 -5、心情 -4`,
              prob: marProb,
              action: "evt_jb_tel_act"
            },
            {
              title: `【整理詳實地形與糧道線索呈送州郡守備並共商合圍】協防地方不冒孤險`,
              meta: `100% · 軍功 +3 · 聲望 +4 · 清譽 +2 · 隨機非匪世家關係 +4`,
              prob: 100,
              action: "evt_jb_tel_coord"
            },
            {
              title: `【暗中抄錄邊防電報異動與各鎮糧價關聯、預先佈置自家商道防線】居安思危`,
              meta: `100% · 定力 +3 · 聲望 +1`,
              prob: 100,
              action: "evt_jb_tel_intel"
            }
          ]
        };
      }
      const cheapNm = clue.cheapGoodName || "江南絲綢";
      const hotNm = clue.hotGoodName || "西域香料";
      return {
        id: "evt_jb_telegraph_port",
        category: "gazette",
        tone: "tradeoff",
        title: `京報商電線索 · 域外商埠「${cheapNm}／${hotNm}」行情突變`,
        cg: CG_BANNERS.steamer_wharf,
        desc: `海西商埠專電搶先半日傳入郡城：大批南洋與西域商舶抵港搶購「${hotNm}」，而「${cheapNm}」則因集中卸貨壓倉急跌。市面多數小商尚未反應過來，碼頭牙行卻已暗流湧動，既有真貨急拋，亦混著奸商趁亂開出的虛假提貨單。`,
        gazetteLeadId: clue.id,
        leadSubtype: "port",
        leadRefTitle: `${cheapNm}／${hotNm}`,
        choices: [
          {
            title: `【親赴牙行核驗艙單、押本 60 兩搶簽「${cheapNm}」低買高轉短單】承擔市況風險搏取差利`,
            meta: `押本 60兩 · ${comProb}%（商才檢定）· 成則收回 +105兩（淨利 +45兩）、聲望 +3（商才<82時偶悟+1）；敗則誤簽滯單僅回 20兩（淨蝕 -40兩）、心情 -3`,
            prob: comProb,
            costSilver: 60,
            action: "evt_jb_tel_act"
          },
          {
            title: `【攜專電消息尋相熟世家商幫合資分攤艙位、穩賺居間薄佣】互利共贏低險生財`,
            meta: `100% · 銀兩 +25兩 · 聲望 +3 · 隨機非匪世家關係 +4`,
            prob: 100,
            action: "evt_jb_tel_coord"
          },
          {
            title: `【不急於下場博弈，先記錄外港商舶抵離週期與各行市暗盤規律】蓄勢待時`,
            meta: `100% · 定力 +3 · 聲望 +1`,
            prob: 100,
            action: "evt_jb_tel_intel"
          }
        ]
      };
    }

    // 4. Street-Level Society News Clue (grounded for Tier 0+ commoners and gentry alike)
    if (clue.id === "lead_society") {
      const sub = clue.subtype || "soc_tea_poem";
      const newsTitle = clue.refTitle || "坊市奇聞";
      let stepProb = witProb;
      let stepLabel = "智謀檢定";
      let statKey = "sch";
      let cgImg = CG_BANNERS.market;
      let sceneText = `你順著《京報》市井新聞「${newsTitle}」的來稿線索走訪${prefName}坊市，正撞見街坊商賈聚在一處議論此事。當事掌櫃與幾名街頭好手正犯難如何收場，見你神色沉穩、舉止合度，紛紛側目看過來。`;
      let choice1Title = `【上前點破關鍵、露一手真本事幫現場解圍】贏得坊間喝采與酬謝`;
      if (sub === "soc_tea_poem" || sub === "soc_academy_debate") {
        stepProb = litProb; stepLabel = "文才檢定"; statKey = "lit"; cgImg = CG_BANNERS.teahouse_salon;
        sceneText = `你循《京報》「${newsTitle}」尋至${prefName}茶樓酒肆，果見廳中懸著徵詩論策的木牌，幾名寒門書生與富商東家正圍案爭鋒。茶博士笑迎進門，道凡自認胸藏筆墨者皆可即席題詠或駁論，勝者免茶資更有東家贈銀。`;
        choice1Title = `【拂袖提筆當眾應題和詩論策】以錦繡文章折服滿座`;
      } else if (sub === "soc_pawn_inkstone" || sub === "soc_fake_bill" || sub === "soc_night_steamer" || sub === "soc_beggar_ledger") {
        stepProb = comProb; stepLabel = "商才檢定"; statKey = "com"; cgImg = sub === "soc_night_steamer" ? CG_BANNERS.steamer_wharf : CG_BANNERS.market;
        sceneText = `你按《京報》「${newsTitle}」所載走進${prefName}西市商號與渡口，正逢掌櫃對著一疊可疑銀票、流當舊物與殘缺貨帳眉頭緊鎖。亂世坊間魚龍混雜，若能幫其辨明真偽、理順帳目，既能掙筆實在酬銀，亦能贏得商行口碑。`;
        choice1Title = `【細查印紋貨色與帳腳破綻、替掌櫃當場辨偽理帳】憑好眼力掙實利口碑`;
      } else if (sub === "soc_herb_charity") {
        stepProb = medProb; stepLabel = "醫理文才檢定"; statKey = "lit"; cgImg = CG_BANNERS.apothecary_hall;
        sceneText = `你循《京報》「${newsTitle}」來到${prefName}濟世藥堂外，只見領藥的搬運腳夫排成長龍，老郎中忙得汗透青衫，連藥方登記與藥材配伍都險些出岔。你見狀立於廊下，正可憑自身識字辨藥之能上前搭手。`;
        choice1Title = `【挽袖協助分揀藥材、核對藥方並安撫候診坊眾】義舉贏得街坊交口稱讚`;
      } else if (sub === "soc_opera_star") {
        stepProb = artProb; stepLabel = "藝才檢定"; statKey = "art"; cgImg = CG_BANNERS.opera_playhouse;
        sceneText = `你依《京報》「${newsTitle}」步入${prefName}丹桂戲樓，紅燈高掛、鑼鼓初歇，頭牌男旦剛下台歇息，茶座間幾位戲迷卻因曲牌宮調爭得面紅耳赤，連戲班管事也在旁為難如何打圓場。`;
        choice1Title = `【輕叩茶盞點出崑腔板眼精妙處、替名伶解圍圓場】知音之譽傳遍戲園`;
      }
      const statCn = { lit: "文才", com: "商才", art: "藝才", sch: "計謀" }[statKey] || "計謀";
      return {
        id: "evt_jb_society",
        category: "gazette",
        tone: "blessing",
        title: `京報市井線索 · ${newsTitle}`,
        cg: cgImg,
        desc: sceneText,
        gazetteLeadId: clue.id,
        leadSubtype: sub,
        leadStatKey: statKey,
        leadRefTitle: newsTitle,
        choices: [
          {
            title: choice1Title,
            meta: `${stepProb}%（${stepLabel}）· 成則酬銀 +22兩、清譽 +3、聲望 +4、心情 +3（${statCn}<76時偶悟+1；有機緣結識市井人物）；敗則插手失利、心情 -3`,
            prob: stepProb,
            action: "evt_jb_socnews_stepin"
          },
          {
            title: `【不圖顯擺風頭，默默搭手幫忙維持秩序與跑腿照應】務實積攢街坊好感`,
            meta: `100% · 茶錢 +10兩 · 清譽 +2 · 聲望 +2 · 心情 +2`,
            prob: 100,
            action: "evt_jb_socnews_help"
          },
          {
            title: `【退坐茶棚點壺粗茶、靜聽坊間三教九流閒話收集暗情】於煙火處聽風辨向`,
            meta: `100% · 定力 +2 · 心情 +2${state.revenge?.resolved ? "" : "（治安／當鋪／渡口案於血仇未雪時有機會得黑風寨線索）"}`,
            prob: 100,
            action: "evt_jb_socnews_listen"
          }
        ]
      };
    }

    // 5. Commerce Steamer Schedule / Theater Playbill Clue
    if (clue.id === "lead_commerce") {
      const mode = clue.subtype || "theater";
      const refTitle = clue.refTitle || (mode === "steamer" ? "沿江商輪航線" : "城中戲園新戲");
      if (mode === "steamer") {
        return {
          id: "evt_jb_commerce_steamer",
          category: "gazette",
          tone: "tradeoff",
          title: `京報船期線索 · ${refTitle}急艙商機`,
          cg: CG_BANNERS.steamer_wharf,
          desc: `你按《京報》船期表算準啟碇時辰趕至江岸碼頭，只見「${refTitle}」正升火待發，汽笛隱隱作響。原來有一家外郡商號臨行退了半艙急位，船老大為免空艙虧損願折價轉讓，然而江面風汛未定，關津查驗亦須過硬的算帳與交涉本事。`,
          gazetteLeadId: clue.id,
          leadSubtype: "steamer",
          leadRefTitle: refTitle,
          choices: [
            {
              title: `【押銀 55 兩搶下特價急艙並押運緊俏輕貨轉手】借輪船時效搏取差利`,
              meta: `押本 55兩 · ${comProb}%（商才檢定）· 成則實收 +100兩（淨利 +45兩）、聲望 +3（商才<82時偶悟+1）；敗則風阻壓價僅回 20兩（淨虧 -35兩）、心情 -3`,
              prob: comProb,
              costSilver: 55,
              action: "evt_jb_com_bold"
            },
            {
              title: `【僅搭少許樣貨試運並於船頭請船商共飲、摸熟沿江轉運門路】穩健拓網`,
              meta: `100% · 淨利 +22兩 · 聲望 +2`,
              prob: 100,
              action: "evt_jb_com_steady"
            },
            {
              title: `【站在棧橋詳記各幫卸貨品類與水關稅率、留作日後行市參照】暗蓄商情`,
              meta: `100% · 定力 +3 · 心情 +2`,
              prob: 100,
              action: "evt_jb_com_watch"
            }
          ]
        };
      }
      const socialTier = (typeof GameEngine !== "undefined" && GameEngine.getSocialStatus) ? GameEngine.getSocialStatus(state).tier : 0;
      const seatDesc = socialTier >= 2 ? "憑著郡中望戶以上的體面，管事殷勤引你登上二樓珠簾雅廂" : "你買了張池座清茶票，於熱鬧紛呈的堂下找了個視線絕佳的位子坐定";
      return {
        id: "evt_jb_commerce_theater",
        category: "gazette",
        tone: "blessing",
        title: `京報戲碼線索 · ${refTitle}觀戲際遇`,
        cg: CG_BANNERS.opera_playhouse,
        desc: `循著《京報》戲碼預告，你赴園觀賞壓軸劇目「${refTitle}」。${seatDesc}。台上水袖翻飛、鑼鼓鏗鏘，唱到緊要處，滿堂喝采此起彼落；中場歇息時，戲班班主與幾位雅客正就劇本尾聲改編與曲韻拿捏低聲商議。`,
        gazetteLeadId: clue.id,
        leadSubtype: "theater",
        leadRefTitle: refTitle,
        choices: [
          {
            title: `【趁中場品茶之際妙論唱詞立意與節奏轉折】以過人雅藝贏得滿席讚賞`,
            meta: `${artProb}%（藝才檢定）· 成則心情 +4、清譽 +2、聲望 +4（藝才<82時偶悟+1）；敗則評曲失準、心情 -2`,
            prob: artProb,
            action: "evt_jb_com_bold"
          },
          {
            title: `【安心聽完整本好戲並隨手打賞後台班底茶錢】雅俗共賞愉悅身心`,
            meta: `100% · 耗銀 15兩（不足免耗）· 心情 +4 · 清譽 +2 · 聲望 +2`,
            prob: 100,
            action: "evt_jb_com_steady"
          },
          {
            title: `【借聽戲之名留心觀察周遭官紳商客的私下交頭接耳】於絲竹聲裡窺知風向`,
            meta: `100% · 定力 +3 · 心情 +2`,
            prob: 100,
            action: "evt_jb_com_watch"
          }
        ]
      };
    }

    // 6. Imperial Court Gazette & Memorial Excerpt Clue (Officials / Tier 2+ Only)
    if (clue.id === "lead_court") {
      const memTitle = clue.refTitle || "朝臣奏摺政務";
      const memAuthor = clue.author || "朝堂堂官";
      return {
        id: "evt_jb_court",
        category: "gazette",
        tone: "tradeoff",
        title: `京報宮門抄線索 · 因應「${memTitle}」`,
        cg: CG_BANNERS.edict_gate,
        desc: `你細讀《京報》後半版摘錄的宮門抄與${memAuthor}《${memTitle}》，一眼便看出朝廷近月即將在倉儲、關津或地方吏治上動真格。尋常百姓看過只作談資，而你憑現有官身或郡中望戶門第，既摸得到衙署與清流脈絡，更可搶在公文下達州郡之前未雨綢繆、借勢建功。`,
        gazetteLeadId: clue.id,
        leadRefTitle: memTitle,
        choices: [
          {
            title: `【順應奏摺主旨連夜草擬地方實務條陳、托官脈呈遞州署與部堂】切中時弊博取考課嘉許`,
            meta: `${lawProb}%（政略法理檢定）· 成則${(p.officialRank || 0) >= 1 ? "政績 +4、" : ""}清譽 +4、聲望 +4、忌憚 -4（計謀<82時偶悟+1）；敗則留中不發定力 +1、心情 -4`,
            prob: lawProb,
            action: "evt_jb_crt_memorial"
          },
          {
            title: `【搶先整頓本郡門下倉帳稅契、配合新詔公開示信於地方】務實穩健樹立清名`,
            meta: `100% · ${(p.officialRank || 0) >= 1 ? "政績 +3 · " : ""}清譽 +3 · 聲望 +3 · 忌憚 -3`,
            prob: 100,
            action: "evt_jb_crt_align"
          },
          {
            title: `【暗中盤點奏摺背後牽涉的朝堂派系與州郡利益網】以靜制動化險為夷`,
            meta: `100% · 權勢 +2 · 忌憚 -3 · 定力 +2`,
            prob: 100,
            action: "evt_jb_crt_probe"
          }
        ]
      };
    }

    // 7. Literary Supplement Poetry & Essay Exchange Clue
    if (clue.id === "lead_literary") {
      const litTitle = clue.refTitle || "《江樓夜雨聽鐘》";
      const isArt = clue.leadStatKey === "art";
      const checkProb = isArt ? artProb : litProb;
      const checkLabel = isArt ? "藝才檢定" : "文才檢定";
      const statCn = isArt ? "藝才" : "文才";
      return {
        id: "evt_jb_literary",
        category: "gazette",
        tone: "blessing",
        title: `京報副刊線索 · 唱和${litTitle}`,
        cg: CG_BANNERS.study,
        desc: `本期《京報》文藝副刊所載佳作${litTitle}在城中書肆茶寮一時洛陽紙貴，副刊編輯更於文末附啟：凡依原韻續賦和詩、題畫補記或撰精闢短評寄至報館者，擇優刊登下期副刊並致薄酬。憑你積累的${statCn}功底，正可借此筆墨雅事一展胸襟。`,
        gazetteLeadId: clue.id,
        leadStatKey: isArt ? "art" : "lit",
        leadRefTitle: litTitle,
        choices: [
          {
            title: isArt ? `【磨墨展箋依其意境配成小品題畫、寄送報館副刊評選】筆墨生輝揚名文苑` : `【依原韻精斟字句賦和詩短評、投寄報館爭登副刊頭條】以才情贏得士林交譽`,
            meta: `${checkProb}%（${checkLabel}）· 成則清譽 +4、聲望 +4、稿酬 +22兩、心情 +4（${statCn}<82時偶悟+1）；敗則落選退稿、心情 -2`,
            prob: checkProb,
            action: "evt_jb_lit_reply"
          },
          {
            title: `【循副刊線索赴城中墨莊茶寮與同好文士清談雅評】不求虛名只覓同頻知音`,
            meta: `100% · 心情 +4 · 清譽 +2 · 聲望 +2`,
            prob: 100,
            action: "evt_jb_lit_gather"
          },
          {
            title: `【將佳作精抄批註置於自家書案、留與族中後輩臨摹涵養】文脈傳家靜養心氣`,
            meta: `100% · 定力 +3 · 和睦 +3（6至14歲幼輩${statCn}<55時有機率開竅+1，否則心情 +3）`,
            prob: 100,
            action: "evt_jb_lit_copy"
          }
        ]
      };
    }

    return null;
  }

  // Generate an auto-triggered interactive seasonal festival event on the festival day
  function generateFestivalEvent(state, fest, hasInviteCands = false) {
    if (!state || !fest) return null;
    const p = state.player;
    const pref = (state.prefectures || []).find(pr => pr.id === state.currentPrefId) || (state.prefectures || [])[0];
    const prefName = pref ? pref.name : "郡城";
    const spouses = (state.npcs || []).filter(n => n.alive && (n.isSpouse || n.isSideConsort));
    const closeFriend = (state.npcs || []).find(n => n.alive && n.followed && n.met && !(n.occId === "occ_bandit" && !state.revenge?.resolved));
    const companionName = spouses.length ? spouses[0].name : (closeFriend ? closeFriend.name : null);
    const livingKids = (state.children || []).filter(c => c.alive && !c.expelled && !c.splitOut && !c.inPalace);
    const familyPhrase = companionName
      ? `府中${spouses.length ? `正側室「${companionName}」` : `知交「${companionName}」`}${livingKids.length ? `與 ${livingKids.length} 位子嗣` : ""}`
      : (livingKids.length ? `府中 ${livingKids.length} 位子嗣與僕役` : `${state.clanName}內外`);

    const sceneMap = {
      fest_lantern: {
        cg: CG_BANNERS.festival_lantern,
        title: `歲時佳節 · 正月上元燈會`,
        desc: `正月十五暮色初降，${prefName}十里長街已懸滿走馬宮燈與魚龍彩棚，鼓樂笙歌隔牆可聞。${familyPhrase}正於簷下添燈備酒，盼著家主${p.name}一聲令下，是依古禮廣懸燈彩同遊長街，還是闔府煮一鍋桂花元宵簡樸團圓。`,
        simpleMeta: "免費 · 100% · 心情 +4 · 後宅和睦 +3 · 聲望 +5 · 情意 +3 · 親友與子嗣好感 +3",
        grandExtra: "情意 +4"
      },
      fest_qingming: {
        cg: CG_BANNERS.ancestral_tomb,
        title: `歲時佳節 · 三月清明祭祖`,
        desc: `三月煙雨微潤，山坡柳色新青，又值歲時清明掃墓祭祖之期。宗祠香案早已拂拭一新，${familyPhrase}皆換上素淨青衫候在庭前，待家主${p.name}主持焚香告慰先考先父英靈，修葺祖塋以固家族根脈。`,
        simpleMeta: "免費 · 100% · 心情 +4 · 後宅和睦 +3 · 聲望 +5 · 清譽 +2 · 親友與子嗣好感 +3",
        grandExtra: "清譽 +4 · 享宗祠靈位與祖塋風水額外聲望庇蔭"
      },
      fest_dragonboat: {
        cg: CG_BANNERS.canal_caravan,
        title: `歲時佳節 · 五月端午賽舟`,
        desc: `五月初五榴花似火，江畔龍舟鼓聲震天，街巷門楣皆懸滿艾草菖蒲。管事已備好雄黃清酒與五彩香囊，${familyPhrase}精神振奮，正請示家主${p.name}是盛辦競渡犒賞府眾、驅邪強身，抑或府中包粽清賞度過端陽。`,
        simpleMeta: "免費 · 100% · 心情 +4 · 健康 +3 · 後宅和睦 +3 · 聲望 +5 · 親友與子嗣好感 +3",
        grandExtra: "健康 +4 · 傷病消減 · 部曲士氣 +4"
      },
      fest_midautumn: {
        cg: CG_BANNERS.garden_banquet,
        title: `歲時佳節 · 八月中秋團圓宴`,
        desc: `八月十五碧空如洗，一輪明月高懸飛簷之上，庭院丹桂幽香陣陣。花廳已陳開月餅瓜果與陳年桂花釀，${familyPhrase}望月笑談，正待家主${p.name}入席主持團圓夜宴，共敘門閥情誼。`,
        simpleMeta: "免費 · 100% · 心情 +4 · 後宅和睦 +3 · 聲望 +5 · 清譽 +2 · 親友與子嗣好感 +3",
        grandExtra: "清譽 +5 · 親友好感大幅提升"
      },
      fest_newyear: {
        cg: CG_BANNERS.mansion_courtyard,
        title: `歲時佳節 · 臘月除夕守歲`,
        desc: `歲律將更，府門桃符已換新紅，庭中炭盆噼啪作響，遠處街坊爆竹聲此起彼落。${familyPhrase}與府中僕役齊聚正堂守歲拜年，盼著家主${p.name}頒發壓歲紅封、共話來年族運長興。`,
        simpleMeta: "免費 · 100% · 心情 +4 · 後宅和睦 +3 · 聲望 +5 · 清譽 +2 · 親友與子嗣好感 +3",
        grandExtra: "清譽 +4 · 闔府領壓歲紅封"
      }
    };
    const cfg = sceneMap[fest.id] || sceneMap.fest_lantern;
    const canGrand = (state.resources?.silver || 0) >= fest.cost;
    return {
      id: `evt_auto_${fest.id}`,
      category: "clan",
      tone: "blessing",
      title: cfg.title,
      cg: cfg.cg,
      festivalId: fest.id,
      festivalMonth: state.date.month,
      desc: cfg.desc,
      choices: [
        {
          title: `【簡樸家宴 · 溫馨過節】備清茶家常菜餚，與府中眾人平實共度${fest.name}`,
          meta: cfg.simpleMeta,
          prob: 100,
          action: "evt_fest_simple"
        },
        {
          title: `【盛辦${fest.name} · 依古禮大慶】廣設儀席犒賞闔府（需銀 ${fest.cost} 兩${canGrand ? "" : " · 銀兩不足"}）`,
          meta: `耗銀 ${fest.cost} 兩 · 100% · 聲望 +${fest.rep} · 心情 +${fest.mood} · 後宅和睦 +4 · 親友好感 +${fest.aff} · 子嗣親情 +3 · ${cfg.grandExtra}`,
          costSilver: fest.cost,
          prob: 100,
          action: "evt_fest_grand"
        },
        {
          title: `【專心族務 · 暫緩節儀】婉謝繁文縟節先理要務（本月內仍可自側欄補辦）`,
          meta: "免費 · 100% · 體力 +4 · 定力 +4 · 保留本月補辦資格",
          prob: 100,
          action: "evt_fest_skip"
        },
        ...(hasInviteCands ? [{
          title: `【邀約親友共遊${fest.name} · 賞景或把酒共歡】自選知交好友或心上人同遊過節`,
          meta: "清遊 30 兩 / 把酒共歡 50 兩 · 朋友或愛戀對象皆可邀約，把酒暢飲有機會因醉觸發親密事件",
          prob: 100,
          action: "evt_fest_invite_pick"
        }] : [])
      ]
    };
  }

  // Generate an interactive drunken temptation event during a festival companion drinking outing
  function generateFestivalDrunkEvent(state, fest, npc, isFriendOnly = false) {
    if (!state || !fest || !npc) return null;
    const p = state.player;
    const nm = npc.name;
    const voice = getVoice(npc.personality);
    const quote = isFriendOnly ? pick(voice.visit) : pick(voice.tender);
    const sceneMap = {
      fest_lantern: {
        cg: CG_BANNERS.festival_lantern,
        setting: `上元花燈漸稀，你們躲進臨河暖閣避風續酌，幾盞陳年梨花白下肚，滿城火樹銀花映進眼底也變得朦朧微晃。`
      },
      fest_qingming: {
        cg: CG_BANNERS.garden_banquet,
        setting: `清明踏青歸來恰逢細雨敲簷，兩人於杏花酒肆臨窗對飲暖身，溫熱竹葉青漸漸蒸紅了眼尾與耳根。`
      },
      fest_dragonboat: {
        cg: CG_BANNERS.canal_caravan,
        setting: `端午龍舟散場後，你們乘畫舫泊於荷塘深處暢飲雄黃佳釀，晚風裹著荷香與濃醇酒氣把人薰得骨軟心熱。`
      },
      fest_midautumn: {
        cg: CG_BANNERS.garden_banquet,
        setting: `中秋銀月如水，庭中丹桂飄香，幾壺陳釀桂花酒喝得酣暢淋漓，連晚風拂過衣襟都帶著醉人的微燙。`
      },
      fest_newyear: {
        cg: CG_BANNERS.chamber,
        setting: `除夕守歲圍爐煮屠蘇酒，門外爆竹聲遠遠散開，炭火烘得暖閣醉意薰然、再也分不清酒氣與體溫。`
      }
    };
    const cfg = sceneMap[fest.id] || sceneMap.fest_lantern;
    const relTone = isFriendOnly
      ? `平日裡與「${nm}」向來守禮論交、止乎知己，此刻他卻在七分醉意裡失了平日克制，修長手指忽地扣住你的手腕將人拉進微燙懷中，眼尾泛紅、聲音微啞地低語：${quote} 滾燙酒氣貼著耳廓拂過，連你自己的心跳也驟然亂了節拍……`
      : `「${nm}」早已飲得雙頰飛紅、眸色深得發亮，趁著僕從退下添炭之際，他忽然傾身把你半擁進雕花屏風後的軟榻裡，帶著醇厚酒香的滾燙吐息掃過鎖骨，低啞傾訴道：${quote} 彼此衣襟微鬆，酒意與情火在紅燭下轟然燃起……`;

    const choices = [
      {
        title: `【順從酒意 · 與「${nm}」醉夜沉淪】放任佳節醇酒沖垮最後克制，共度銷魂醉夜`,
        meta: isFriendOnly
          ? "100% · 觸發約 1500 字海棠浪漫風醉酒親密劇情 · 友誼與默契大增 · 維持純友情設定不強制轉愛戀"
          : "100% · 觸發約 1500 字海棠浪漫風醉酒親密劇情 · 友誼、愛戀與默契大增 · 含初夜與受孕判定",
        prob: 100,
        action: "evt_fest_drunk_yield"
      },
      {
        title: `【強自清明 · 煮醒酒茶送回歇息】守住分寸穩妥照料，留住佳節清雅餘韻`,
        meta: "100% · 不發生親密行為 · 友誼 +5 · 定力 +3 · 清譽 +3 · 心情 +3",
        prob: 100,
        action: "evt_fest_drunk_sober"
      }
    ];
    if (isFriendOnly) {
      choices.push({
        title: `【酒後明心 · 沉淪並轉走愛戀路線】趁醉意捅破窗紙，共度醉夜並改定為「發展愛戀」`,
        meta: "100% · 觸發約 1500 字海棠浪漫風醉酒親密劇情 · 切換為發展愛戀路線 · 友誼、愛戀與默契大增",
        prob: 100,
        action: "evt_fest_drunk_yield_romance"
      });
    }
    return {
      id: `evt_fest_drunk_${fest.id}`,
      category: "romance",
      tone: "tradeoff",
      title: `${fest.name}微醺 · 與「${nm}」酒醉情迷`,
      cg: cfg.cg,
      targetNpcId: npc.id,
      festivalId: fest.id,
      festivalName: fest.name,
      isFriendDrunk: !!isFriendOnly,
      desc: `${cfg.setting}${relTone}`,
      choices
    };
  }

  // Generate an auto-triggered marriage proposal / promotion event when all thresholds and silver are met
  function generateAutoMarriageEvent(state, npc, req, kind) {
    if (!state || !npc || !req) return null;
    const p = state.player;
    const nm = npc.name;
    const voice = getVoice(npc.personality);
    const tenderQuote = pick(voice.tender);
    const isPromote = kind === "promote";
    const isMain = kind === "main" || isPromote;
    const isSide = kind === "side";
    const roleLabel = isPromote ? "冊立扶正為正室" : (isMain ? "迎立為家族正室" : "正式納為府中側君");
    const cg = CG_BANNERS.wedding_banquet;
    const title = isPromote
      ? `良緣圓滿 · 扶正「${nm}」為正室`
      : (isMain ? `紅鸞星動 · 與「${nm}」喜結正室良緣` : `青廬納側 · 禮聘「${nm}」為府中側君`);
    const ritesNote = isMain && !isPromote
      ? (req.hasFullSixRites
        ? "三書六禮皆已周全，只待紅妝十里抬入大門。"
        : (req.nextRite ? `亦可先依古禮行「${req.nextRite.name}」折減聘銀並積蓄十里紅妝盛譽。` : ""))
      : (isSide
        ? (req.hasFullSideRites
          ? "納側三禮皆已禮成，青廬喜燭與敬茶儀仗俱備，只待吉時花轎過門入籍！"
          : (req.nextSideRite ? `納側亦講世家體面，可先依古禮行「${req.nextSideRite.name}」折減聘銀並彰顯青廬盛儀。` : ""))
        : "");
    const desc = isPromote
      ? `正室之位空懸，側君「${nm}」多年相伴早已與你情比金堅（愛戀 ${npc.romance || 0}、友誼 ${npc.affinity}）。今夜紅燭映窗，他替你理好衣襟輕聲說道：${tenderQuote} 族中長老亦紛紛請命，盼家主${p.name}擇吉日將其正式冊立扶正、執掌中饋。`
      : `你與「${nm}」歷經細水長流相處，早已情意相通（愛戀 ${npc.romance || 0}、友誼 ${npc.affinity}）。今日他眼波含情望向你低語：${tenderQuote} 媒官與府中管事皆報稱吉期與聘銀（${req.cost} 兩）皆已俱備，正是${roleLabel}的大好時機。${ritesNote}`;

    const choices = [
      {
        title: `【良辰已至 · 立即${roleLabel}】備聘 ${req.cost} 兩舉行${isSide ? "過門敬茶納側儀典" : "大婚盛典"}`,
        meta: `耗銀 ${req.cost} 兩 · 100% · 正式${roleLabel} · 聲望與情誼大漲${isMain && req.hasFullSixRites ? " · 觸發十里紅妝盛典" : (isSide && req.hasFullSideRites ? " · 觸發青廬敬茶盛儀" : "")}`,
        prob: 100,
        action: "evt_auto_marry_accept"
      }
    ];
    if (isMain && !isPromote && req.nextRite && (state.resources?.silver || 0) >= req.nextRite.cost && (p.stamina || 0) >= req.nextRite.stamina) {
      choices.push({
        title: `【先循古禮 · 遣媒行「${req.nextRite.name}」】循序籌辦三書六禮再議迎親`,
        meta: `耗銀 ${req.nextRite.cost} 兩 · 體力 -${req.nextRite.stamina} · 推進三書六禮進度並折減大婚門檻／聘銀`,
        prob: 100,
        action: "evt_auto_marry_rite"
      });
    } else if (isSide && req.nextSideRite && (state.resources?.silver || 0) >= req.nextSideRite.cost && (p.stamina || 0) >= req.nextSideRite.stamina) {
      choices.push({
        title: `【先循納側古禮 · 行「${req.nextSideRite.name}」】循序備妥納側三禮再行過門敬茶`,
        meta: `耗銀 ${req.nextSideRite.cost} 兩 · 體力 -${req.nextSideRite.stamina} · 推進納側儀制進度並折減納側門檻／聘銀`,
        prob: 100,
        action: "evt_auto_marry_side_rite"
      });
    }
    choices.push({
      title: "【暫緩婚期 · 細水長流】且再相伴一段時日，四個月內不復催促",
      meta: "免費 · 100% · 友誼 +3 · 心情 +4 · 暫緩 120 日",
      prob: 100,
      action: "evt_auto_marry_defer"
    });
    if (!isPromote) {
      choices.push({
        title: "【止乎知交 · 轉為純友情路線】婉言表明不議婚嫁，改作平生摯友",
        meta: "免費 · 100% · 鎖定純友情路線 · 友誼 +4 · 日後不再催婚或累計愛戀",
        prob: 100,
        action: "evt_auto_marry_friend"
      });
    }
    return {
      id: `evt_auto_marriage_${kind}`,
      category: "romance",
      tone: "blessing",
      title,
      cg,
      targetNpcId: npc.id,
      autoMarryAsMain: isMain,
      autoMarryKind: kind,
      autoNextRiteId: req.nextRite ? req.nextRite.id : null,
      autoNextSideRiteId: req.nextSideRite ? req.nextSideRite.id : null,
      desc,
      choices
    };
  }

  // Generate an auto-triggered Side Consort ceremonial rite opportunity when affinity>=30 and romance>=30
  function generateAutoSideRiteEvent(state, npc, nextSideRite) {
    if (!state || !npc || !nextSideRite) return null;
    const nm = npc.name;
    const stepWord = nextSideRite.step === 1 ? "首禮" : (nextSideRite.step === 2 ? "次禮" : "終禮");
    return {
      id: `evt_auto_side_rite_${nextSideRite.id}`,
      category: "romance",
      tone: "blessing",
      title: `納側三禮 · 可為「${nm}」行「${nextSideRite.name}」`,
      cg: CG_BANNERS.wedding_banquet,
      targetNpcId: npc.id,
      autoNextSideRiteId: nextSideRite.id,
      desc: `府中雖已有正室主掌中饋，然你與「${nm}」情投意合（友誼 ${npc.affinity}、愛戀 ${npc.romance || 0}），納為側君亦當遵循世家禮度以示珍重。管事稟報眼下正可依序行納側第 ${nextSideRite.step} 步${stepWord}「${nextSideRite.name}」（需銀 ${nextSideRite.cost} 兩、體力 ${nextSideRite.stamina}）：${nextSideRite.desc}`,
      choices: [
        {
          title: `【備辦側禮 · 行「${nextSideRite.name}」】依世家古禮風光籌辦納側儀制`,
          meta: `耗銀 ${nextSideRite.cost} 兩 · 體力 -${nextSideRite.stamina} · 100% · 增進情誼並折減納側門檻／聘銀`,
          prob: 100,
          action: "evt_auto_side_rite_accept"
        },
        {
          title: "【暫緩納側儀制 · 日後再議】先處理其餘家務，稍後自行決定",
          meta: "免費 · 100% · 心情 +2 · 本步納側禮不再重複彈窗",
          prob: 100,
          action: "evt_auto_side_rite_defer"
        },
        {
          title: "【婉謝議親 · 轉為純友情路線】定調為知交好友，不再觸發情緣與籌婚",
          meta: "免費 · 100% · 鎖定純友情路線 · 友誼 +4 · 日後不再累計愛戀",
          prob: 100,
          action: "evt_auto_rite_friend"
        }
      ]
    };
  }

  // Generate an auto-triggered Six Rites betrothal opportunity when affinity>=35 and romance>=35
  function generateAutoBetrothalRiteEvent(state, npc, nextRite) {
    if (!state || !npc || !nextRite) return null;
    const nm = npc.name;
    const stepWord = nextRite.step === 1 ? "首禮" : (nextRite.step === 2 ? "次禮" : "終禮");
    return {
      id: `evt_auto_rite_${nextRite.id}`,
      category: "romance",
      tone: "blessing",
      title: `三書六禮 · 可與「${nm}」行「${nextRite.name}」`,
      cg: CG_BANNERS.wedding_banquet,
      targetNpcId: npc.id,
      autoNextRiteId: nextRite.id,
      desc: `你與「${nm}」情誼漸篤（友誼 ${npc.affinity}、愛戀 ${npc.romance || 0}），已合乎世家籌婚三書六禮之門檻。媒官登門稟報，眼下正可依古禮行第 ${nextRite.step} 步${stepWord}「${nextRite.name}」（需銀 ${nextRite.cost} 兩、體力 ${nextRite.stamina}）：${nextRite.desc}`,
      choices: [
        {
          title: `【遣媒備禮 · 行「${nextRite.name}」】依世家古禮穩步籌婚`,
          meta: `耗銀 ${nextRite.cost} 兩 · 體力 -${nextRite.stamina} · 100% · 增進友誼與愛戀，折減大婚門檻／聘禮`,
          prob: 100,
          action: "evt_auto_rite_accept"
        },
        {
          title: "【日後再議六禮 · 暫不急辦】先專心其餘事務，待他日自行決定",
          meta: "免費 · 100% · 心情 +2 · 本步六禮不再重複彈窗",
          prob: 100,
          action: "evt_auto_rite_defer"
        },
        {
          title: "【婉謝議親 · 轉為純友情路線】定調為知交好友，不再觸發情緣與籌婚",
          meta: "免費 · 100% · 鎖定純友情路線 · 友誼 +4 · 日後不再累計愛戀",
          prob: 100,
          action: "evt_auto_rite_friend"
        }
      ]
    };
  }

  // Generate an auto-triggered matchmaking event for an adult unmarried home child
  function generateAutoChildMarriageEvent(state, child) {
    if (!state || !child) return null;
    const isRemarry = !!(child.spouseName && child.spouseWidowed);
    return {
      id: `evt_auto_child_marriage_${child.id}`,
      category: "clan",
      tone: "blessing",
      title: isRemarry ? `子嗣續弦 · 媒官為「${child.name}」登門說親` : `門當戶對 · 媒官為「${child.name}」登門議親`,
      cg: CG_BANNERS.wedding_banquet,
      targetChildId: child.id,
      desc: `第 ${child.generation || 2} 代族嗣「${child.name}」如今已年屆 ${child.age} 歲，風姿才幹漸成氣候。城中官媒與幾家相稱門戶聞訊登門遞上庚帖，言明只要備妥 150 兩世家聘禮，便可為「${child.name}」${isRemarry ? "續締良緣" : "覓得門當戶對之佳偶"}，開枝散葉延續宗族香火。`,
      choices: [
        {
          title: `【准其議親 · 備聘 150 兩為「${child.name}」完婚】延續血脈、拓展親家脈絡`,
          meta: "耗銀 150 兩 · 100% · 立即擇良門聯姻，聲望與親家關係並漲",
          prob: 100,
          action: "evt_auto_child_marry_accept"
        },
        {
          title: `【暫緩婚事 · 令「${child.name}」專心進業】待來年再議良配`,
          meta: "免費 · 100% · 子嗣文才 +1 · 計謀 +1 · 心情 +3 · 本年不再重複提親",
          prob: 100,
          action: "evt_auto_child_marry_defer"
        }
      ]
    };
  }

  // Generate an interactive banquet invitation event when friendly NPCs get engaged, marry, or welcome a newborn child
  function generateNpcBanquetEvent(state, invite, hostNpc, partnerNpc) {
    if (!state || !invite || !hostNpc || !partnerNpc) return null;
    const p = state.player;
    const hostClan = state.clans.find(c => c.id === hostNpc.clanId && c.id !== "clan_bandit");
    const partnerClan = state.clans.find(c => c.id === partnerNpc.clanId && c.id !== "clan_bandit");
    const clanNames = [...new Set([hostClan?.name, partnerClan?.name].filter(Boolean))].join("與");
    const hostRelTag = hostNpc.isSwornBrother ? "金蘭義兄" : (hostNpc.isRetainer ? "府中門客" : "摯友");
    const clanMeta = clanNames ? ` · ${clanNames}關係上漲` : "";

    if (invite.type === "engage") {
      return {
        id: `evt_npc_banquet_engage_${hostNpc.id}_${partnerNpc.id}`,
        category: "clan",
        tone: "blessing",
        title: `定親喜帖 · ${hostRelTag}「${hostNpc.name}」邀赴訂婚喜宴`,
        cg: CG_BANNERS.garden_banquet,
        targetNpcId: hostNpc.id,
        partnerNpcId: partnerNpc.id,
        banquetType: "engage",
        desc: `晨間門房捧入一封撒金灑銀的紅箋喜帖，原是你平素相交頗篤的${hostRelTag}「${hostNpc.name}」近日與「${partnerNpc.name}」兩心相契，已於本月互換庚帖訂下白首婚約！念及與你${state.clanName}往來深厚，二人特遣管家登門下帖，誠邀你親臨定親喜宴見證良緣、共飲喜酒。`,
        choices: [
          {
            title: `【親備 60 兩厚禮登門賀喜，並作證婚嘉賓題贈賀聯】為${hostNpc.name}與${partnerNpc.name}撐足世家顏面`,
            meta: `耗銀 60 兩 · 100% · 雙方友誼 +4、默契 +3、家族聲望 +3${(p.stats?.lit || 0) >= 65 ? "（文才卓著額外 +2）" : ""}、清譽 +4、心情 +4${clanMeta}`,
            prob: 100,
            costSilver: 60,
            action: "evt_npcb_eng_lavish"
          },
          {
            title: `【備 25 兩喜儀親赴定親宴把盞，為良緣獻上祝福】誠心赴約並與席間親友談笑結緣`,
            meta: `耗銀 25 兩 · 100% · 雙方友誼 +4、心情 +4${clanMeta}，席間更有望順道結識 1 位同席賓客`,
            prob: 100,
            costSilver: 25,
            action: "evt_npcb_eng_normal"
          },
          {
            title: `【空手攜賀詩赴宴，順道於席間聽取坊間政商風聲】以才名賀喜並趁熱鬧打探行情`,
            meta: state.revenge?.resolved ? "免費 · 100% · 雙方友誼各 +4、商才／計謀 +1、順帶打聽商情盤纏 +30 兩" : "免費 · 100% · 雙方友誼各 +4、計謀 +1、盤纏 +30 兩或 25% 得血仇暗查線索",
            prob: 100,
            action: "evt_npcb_eng_toast"
          },
          {
            title: `【遣家僕代送賀帖與薄禮致意，留府照理族務】婉謝親赴而不失世家禮數`,
            meta: "耗銀 10 兩（不足則口頭代賀）· 100% · 雙方友誼各 +2、體力 +3",
            prob: 100,
            action: "evt_npcb_eng_decline"
          }
        ]
      };
    }

    if (invite.type === "wedding") {
      const pregNote = p.pregnancy ? "（你現正懷胎在身，席間以清茶代酒照樣能替新人擋場祝賀、無傷胎氣）" : "";
      return {
        id: `evt_npc_banquet_wedding_${hostNpc.id}_${partnerNpc.id}`,
        category: "clan",
        tone: "blessing",
        title: `花燭喜宴 · ${hostRelTag}「${hostNpc.name}」與「${partnerNpc.name}」大婚邀賓`,
        cg: CG_BANNERS.wedding_banquet,
        targetNpcId: hostNpc.id,
        partnerNpcId: partnerNpc.id,
        banquetType: "wedding",
        desc: `十里長街張燈結綵、鼓樂喧天！${hostRelTag}「${hostNpc.name}」與「${partnerNpc.name}」籌備數月，終於擇得黃道吉日正式拜堂成親、花燭合巹！新人特地為你留出正廳上座，遣喜僕快馬遞來描金大紅婚柬，盼你親臨婚宴喝一杯合巹喜酒，共證他二人百年好合。${pregNote}`,
        choices: [
          {
            title: `【攜 100 兩重禮親臨主禮致賀】贈雙璧賀禮並登席致辭，令滿堂賓客交口稱譽`,
            meta: `耗銀 100 兩 · 100% · 雙方友誼 +4、默契 +4、家族聲望 +3、清譽 +5、心情 +4${clanMeta}，並於滿堂賓朋間結識 1 位名士`,
            prob: 100,
            costSilver: 100,
            action: "evt_npcb_wed_lavish"
          },
          {
            title: `【備 40 兩喜儀赴宴暢敘，共賀佳偶百年好合】熱熱鬧鬧赴席聽戲飲宴`,
            meta: `耗銀 40 兩 · 100% · 雙方友誼 +4、藝才 +1、心情 +4${clanMeta}`,
            prob: 100,
            costSilver: 40,
            action: "evt_npcb_wed_normal"
          },
          {
            title: p.pregnancy
              ? `【以茶代酒巧言替新人解圍擋鬧洞房】親力護場助興，不耗銀兩又保胎氣安穩`
              : `【席間豪飲助興、替新人擋酒化解賓客鬧洞房】仗義解圍令新人感激不盡`,
            meta: "免費 · 耗體力 8 · 100% · 雙方友誼 +4、默契 +4、清譽 +3、心情 +4",
            prob: 100,
            action: "evt_npcb_wed_drink"
          },
          {
            title: `【遣管家奉 15 兩賀儀與親筆賀詩致意】留守府邸料理要務，禮到意亦到`,
            meta: "耗銀 15 兩（不足則僅呈賀詩）· 100% · 雙方友誼各 +3、體力 +4",
            prob: 100,
            action: "evt_npcb_wed_decline"
          }
        ]
      };
    }

    // Full-moon / newborn celebration banquet
    const babyName = invite.childName || "麟兒";
    return {
      id: `evt_npc_banquet_fullmoon_${hostNpc.id}_${partnerNpc.id}_${babyName}`,
      category: "clan",
      tone: "blessing",
      title: `滿月湯餅宴 · ${hostRelTag}「${hostNpc.name}」喜得麟兒「${babyName}」邀賀`,
      cg: CG_BANNERS.fullmoon_feast,
      targetNpcId: hostNpc.id,
      partnerNpcId: partnerNpc.id,
      npcChildId: invite.childId || null,
      childName: babyName,
      banquetType: "fullmoon",
      desc: `喜鵲登梅報新晴！${hostRelTag}「${hostNpc.name}」與伴侶「${partnerNpc.name}」近日喜得一名粉雕玉琢的男嬰，取名「${babyName}」。夫婦二人滿懷喜悅大開湯餅滿月宴，遣人送來染紅喜蛋與請帖，誠邀你這位交情匪淺的世家故交過府抱娃同樂、共沾弄璋喜氣！`,
      choices: [
        {
          title: `【贈長命金鎖與 80 兩湯餅厚禮，認作世交義侄預結伴讀之緣】自幼結下兩代世交`,
          meta: `耗銀 80 兩 · 100% · 雙方友誼 +4、家族聲望 +3、清譽 +5${clanMeta}，且「${babyName}」文才 +3 並預記伴讀舊識！`,
          prob: 100,
          costSilver: 80,
          action: "evt_npcb_fm_lavish"
        },
        {
          title: `【備 30 兩壓歲紅封親赴湯餅宴抱娃賀喜】舉杯共祝新丁平安順遂`,
          meta: `耗銀 30 兩 · 100% · 雙方友誼 +4、心情 +4${clanMeta}`,
          prob: 100,
          costSilver: 30,
          action: "evt_npcb_fm_normal"
        },
        {
          title: `【親筆題贈《麟兒百福圖》賀軸並暢談教子家學】文雅賀禮不落俗套`,
          meta: "免費 · 100% · 雙方友誼 +3、文才 +1、聲望 +3、清譽 +3、心情 +4",
          prob: 100,
          action: "evt_npcb_fm_blessing"
        },
        {
          title: `【遣人送去賀帖與安康艾草香囊，改日再登門探望】心意既到又不誤族中正事`,
          meta: "免費 · 100% · 雙方友誼各 +3、體力 +3",
          prob: 100,
          action: "evt_npcb_fm_decline"
        }
      ]
    };
  }

  // Interactive event showcasing a married pure-love descendant gracefully declining a noble gift of a side consort
  function buildChildPureLoveEvent(state, child) {
    const peerClans = (typeof GameEngine !== "undefined" && GameEngine.getAccessiblePeerClans)
      ? GameEngine.getAccessiblePeerClans(state)
      : state.clans.filter(c => c.id !== "clan_bandit" && c.id !== "clan_crown");
    const offerClan = peerClans.length ? pick(peerClans) : null;
    const offerName = offerClan ? offerClan.name : "州郡望族";
    return {
      id: "evt_child_pure_love_vow",
      category: "romance",
      tone: "blessing",
      targetChildId: child.id,
      title: `純愛佳話 · ${child.name}婉拒名門贈側`,
      cg: CG_BANNERS.garden_banquet,
      desc: `第 ${child.generation} 代成年子弟「${child.name}」（現年 ${child.age} 歲，正室為「${child.spouseName}」）近來才名漸揚，「${offerName}」有意結納善緣，竟遣使備厚禮欲贈一名俊雅側君入其偏院。誰料「${child.name}」當場溫言璧謝來使，朗聲直言「我心匪石，不可轉也，此生既與「${child.spouseName}」結髮，便唯守一生一世一雙人，斷不另納側室」！一時之間，世家公子純愛深情的佳話傳遍坊間，眾人皆矚目家主如何表態。`,
      pureLoveChildContext: {
        childId: child.id,
        offerClanId: offerClan ? offerClan.id : null,
        offerClanName: offerName
      },
      choices: [
        {
          title: `【題匾嘉許 · 盛讚「${child.name}」一生一雙人重情重義】頒下「琴瑟和鳴」雅匾，成全後輩純愛美談`,
          meta: "免費 · 100% · 清譽 +4、聲望 +3、後宅和睦 +4、子嗣親情 +4（堅定其純愛專情本心）",
          prob: 100,
          action: "evt_cpl_praise"
        },
        {
          title: `【備席禮謝來使 · 化贈側為兩族文武之交】耗銀 60 兩設宴款待「${offerName}」使者，既保純愛又不傷顏面`,
          meta: `耗銀 60 兩 · 100% · 聲望 +4、清譽 +5、「${offerName}」關係 +4、子嗣商才/魅力各 +1`,
          prob: 100,
          costSilver: 60,
          action: "evt_cpl_banquet"
        },
        {
          title: `【私下勸導開枝散葉 · 試勸「${child.name}」放下純愛執念】告以世家綿延不易，勸其日後不必拘泥一偶`,
          meta: "免費 · 65% 勸鬆純愛執念（日後可納側室，子嗣親情 -4）；35% 堅貞不改反增清譽 +3、聲望 +5",
          prob: 65,
          action: "evt_cpl_persuade"
        }
      ]
    };
  }

  // Build a tailored fragrance-lured abduction ambush event (used on travel, street stroll, or low-guard monthly checks)
  function buildFragranceAbductEvent(state, abductorNpc, locationHint = "城郊荒道") {
    if (!state || !state.player || !abductorNpc) return null;
    const p = state.player;
    const isFreeLive = n => !!(n && n.alive && !n.abductedByNpcId && !(n.imprisonedMonths > 0));
    const isBloodFeud = n => !!(n && n.relation === "血仇宿敵" && (n.affinity || 0) < 20);
    const rescueAllyNpc = (state.npcs || []).find(n => isFreeLive(n) && !isBloodFeud(n) && n.id !== abductorNpc.id && (n.isSwornBrother || n.isSpouse || n.isSideConsort || (n.met && (n.affinity || 0) >= 60))) || null;
    const guardBonus = (state.guards || 0) * 5 + (state.escortLevel || 0) * 8;
    const combatProb = Math.min(92, Math.max(24, Math.round(30 + (p.stats.mar || 35) * 0.55 + guardBonus)));
    return {
      id: `evt_fragrance_ambush_${abductorNpc.id}_${state.date.totalDays}`,
      title: "異香招劫 · 惡徒循芳截道強擄",
      category: "chaos",
      tone: "crisis",
      cg: CG_BANNERS.captive_chamber,
      targetNpcId: abductorNpc.id,
      targetNpcId2: rescueAllyNpc ? rescueAllyNpc.id : null,
      desc: `風送清芬，你天生「體有異香」的幽芳終究難以遮掩！途經「${locationHint}」時，兇悍歹徒「${abductorNpc.name}」竟率伏兵循香攔路、一舉衝散隨從將你逼入絕境，陰鷙的目光死死鎖定你泛著幽香的衣領，企圖當場將你強擄回暗閣充作玩物！`,
      choices: [
        { title: "【拔劍斬繩血戰突圍】拚盡武藝殺出重圍，絕不屈從", meta: `勝算 ${combatProb}% · 免費 · 成功突圍奪贓銀 +120 兩、軍功 +4、武藝 +2、聲望 +4；大敗負傷健康 -5 且高機率遭強留淪為「禁臠玩物」！`, prob: combatProb, action: "evt_lf_ab_fight" },
        ...(rescueAllyNpc
          ? [{ title: `【暗留香帕玄玉記號 · 靜待「${rescueAllyNpc.name}」循跡破門馳援】拖延時間盼援軍殺到`, meta: `100% 免費 · 摯交馳援 · 「${rescueAllyNpc.name}」友誼 +4、默契 +4、聲望 +3（援軍破門前仍有機率遭辱或遇伏淪為禁臠！）`, prob: 100, action: "evt_lf_ab_rescue" }]
          : [{ title: "【冷靜周旋簽付 120 兩贖金保命脫險】破財消災再圖後報", meta: "耗銀 120 · 計謀 +2、定力 +5（惡徒垂涎異香仍有機率撕約強留禁臠！）", prob: 100, costSilver: 120, action: "evt_lf_ab_ransom" }]),
        { title: "【中軟筋散動彈不得 · 含恨受制記下血仇】留命待日後雪恥", meta: "100% 免費 · 觸發完整暗室凌辱長篇劇情並淪為禁臠玩物（可單人或多人輪番強辱） · 定力 +3 · 結下血仇", prob: 100, action: "evt_lf_ab_yield" }
      ]
    };
  }

  return {
    pick,
    getVoice,
    buildPrologue,
    buildIntimacyStory,
    buildNpIntimacyStory,
    buildInternalAffairIntimacyStory,
    buildChildAutoSideConsortEvent,
    buildChildInLawInterestEvent,
    buildChildPureLoveEvent,
    buildClanInternalAffairEvent,
    buildNpcIntimacyLog,
    buildColleagueHomeDrunkEvent,
    buildDrunkBanquetNpcStory,
    buildForcedViolationStory,
    buildFragranceAbductEvent,
    ANCESTOR_DREAMS,
    generateLetter,
    generateChildLetter,
    generateRandomEvent,
    generateWorkEvent,
    generateRomanceStageEvent,
    generateFriendshipStageEvent,
    generateGazetteLeadEvent,
    generateFestivalEvent,
    generateFestivalDrunkEvent,
    generateAutoMarriageEvent,
    generateAutoBetrothalRiteEvent,
    generateAutoSideRiteEvent,
    generateAutoChildMarriageEvent,
    generateNpcBanquetEvent
  };
})();
