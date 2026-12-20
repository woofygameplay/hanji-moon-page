'use strict';
const strings = {
 "skip": [
  "본문 바로가기",
  "Skip to content",
  "跳到正文",
  "本文へ"
 ],
 "navHome": [
  "게임 소개",
  "Overview",
  "游戏介绍",
  "ゲーム紹介"
 ],
 "navGuard": [
  "수호령",
  "Guardians",
  "守护灵",
  "守護霊"
 ],
 "navPlay": [
  "게임 특징",
  "Gameplay",
  "游戏特色",
  "遊び方"
 ],
 "navScene": [
  "전장 갤러리",
  "Battlefields",
  "战场画廊",
  "戦場の風景"
 ],
 "navFaq": [
  "자주 묻는 질문",
  "FAQ",
  "常见问题",
  "よくある質問"
 ],
 "genre": [
  "한국 설화 타워 디펜스",
  "Korean folklore tower defense",
  "韩国传说塔防",
  "韓国伝承タワーディフェンス"
 ],
 "pitch": [
  "전설 속 신수를 불러 모아\n귀신들의 행렬에서 마을을 지켜내세요.",
  "Summon legendary guardians and defend your village from a procession of ghosts.",
  "召集传说中的神兽，\n守护村庄，抵御百鬼夜行。",
  "伝説の神獣を呼び集め、\n夜道を行く鬼たちから村を守ろう。"
 ],
 "watch": [
  "플레이 영상 보기",
  "Watch gameplay",
  "观看游戏视频",
  "プレイ映像"
 ],
 "learn": [
  "게임 살펴보기",
  "Explore",
  "了解玩法",
  "遊び方を見る"
 ],
 "steam": [
  "Steam 출시 예정",
  "Coming to Steam",
  "即将登陆 Steam",
  "Steam で発売予定"
 ],
 "spirits": [
  "마을을 지키는 수호령",
  "Meet the guardians",
  "守护村庄的神灵",
  "村を守る守護霊たち"
 ],
 "spiritLead": [
  "네 방위를 지키는 사신부터 익살스러운 도깨비까지, 함께 싸울 수호령을 만나보세요.",
  "Pick a guardian to discover how they fight, from the Four Symbols to the mischievous Dokkaebi.",
  "从镇守四方的四象到顽皮的鬼怪，选择一位守护灵，了解它的战斗方式。",
  "四方を守る四神からお茶目なトッケビまで、気になる守護霊を選んでみよう。"
 ],
 "features": [
  "매번 달라지는 수호의 길",
  "A new defense every time",
  "每一局都有新战法",
  "戦いのたびに変わる守り方"
 ],
 "scenes": [
  "전장의 풍경과 소리",
  "Sights and sounds",
  "战场风光与乐曲",
  "戦場の風景と音色"
 ],
 "navMonster": ["몬스터","Monsters","怪物","モンスター"],
 "navItems": ["아이템","Items","道具","アイテム"],
 "foes": ["밤길을 뒤덮는 귀신들","Ghosts on the night road","夜路上的鬼怪","夜道を埋める鬼たち"],
 "foeLead": [
  "어둠 속에서 다가오는 여덟 귀신의 습성과 약점을 살펴보세요.",
  "Meet the eight foes that haunt the road. Each has a trick and a weakness.",
  "八种鬼怪趁夜来袭，摸清它们的招数和弱点吧。",
  "闇に紛れて現れる8種類の鬼たち。その習性と弱点を探りましょう。"
 ],
 "arms": ["기본 무예 저항","Base Arms resistance","基础武艺抗性","基本武芸耐性"],
 "arts": ["기본 도술 저항","Base Arts resistance","基础道术抗性","基本道術耐性"],
 "gear": ["수호령의 장비","Gear for your guardians","守护灵的装备","守護霊の装備"],
 "gearLead": [
  "수호령 하나에 장비 두 개를 착용할 수 있습니다. 가방 속 0강 장비를 둘씩 조합해 전설 장비를 완성해 보세요.",
  "Each guardian can wear two items. Combine pairs of unenhanced items in your bag to craft legendary gear.",
  "每位守护灵可穿戴两件装备。将背包中未强化的装备两两合成，打造传说装备。",
  "守護霊は装備を2つまで身に着けられます。袋の中の未強化の装備を2つずつ合成し、伝説の装備を作りましょう。"
 ],
 "break": [
  "공격 유형이 맞으면 직접 타격으로 2초간 적의 해당 저항을 {n}%p 낮춥니다.",
  "With a matching attack type, direct hits reduce that resistance by {n} percentage points for 2 seconds.",
  "攻击类型匹配时，直接命中可使敌人对应抗性降低{n}个百分点，持续2秒。",
  "攻撃タイプが合うと、直接攻撃で敵の該当耐性を2秒間、{n}ポイント下げます。"
 ],
 "needs": ["조합 재료","Ingredients","合成材料","合成素材"],
 "makes": ["조합 결과","Crafts into","可合成","合成先"],
 "upgrade": ["강화","Enhancement","强化","強化"],
 "pendantHint": [
  "수호석과 장비 파편으로 최대 +5까지 강화할 수 있습니다.",
  "Spend Wardstones and Gear Shards to enhance this item up to +5.",
  "消耗守护石和装备碎片，最高可强化至+5。",
  "守護石と装備の欠片で最大+5まで強化できます。"
 ],
 "stage1": ["1~10회","Waves 1–10","第1至10波","第1〜10ウェーブ"],
 "stage2": ["11~20회","Waves 11–20","第11至20波","第11〜20ウェーブ"],
 "stage3": ["무한 체험 21~30회","Endless · 21–30","无尽体验 · 第21至30波","無限体験 · 第21〜30ウェーブ"],
 "sceneLead": [
  "구간마다 세 전장 중 한 곳이 펼쳐집니다. 아홉 전장의 길과 저마다 다른 우리 악기의 선율을 만나 보세요.",
  "Each leg takes you to one of three battlefields. Explore all nine paths and listen to their Korean melodies.",
  "每个阶段会随机进入三个战场之一。探访九处战场，聆听各自的韩国传统乐器旋律。",
  "区間ごとに3つの戦場のうち1つが選ばれます。9つの道と、それぞれに響く韓国の伝統楽器の音色をお楽しみください。"
 ],
 "menu": [
  "메뉴",
  "Menu",
  "菜单",
  "メニュー"
 ],
 "language": [
  "언어",
  "Language",
  "语言",
  "言語"
 ],
 "musicOn": [
  "배경음악 켜기",
  "Play music",
  "播放音乐",
  "音楽を再生"
 ],
 "musicOff": [
  "음악 정지",
  "Stop music",
  "停止音乐",
  "音楽を停止"
 ],
 "audioError": [
  "음악을 재생할 수 없습니다.",
  "Could not play the music.",
  "音乐无法播放。",
  "音楽を再生できません。"
 ],
 "prev": [
  "이전 전장",
  "Previous field",
  "上个战场",
  "前の戦場"
 ],
 "next": [
  "다음 전장",
  "Next field",
  "下个战场",
  "次の戦場"
 ],
 "zoom": [
  "크게 보기",
  "Enlarge image",
  "查看大图",
  "拡大する"
 ],
 "close": [
  "닫기",
  "Close",
  "关闭",
  "閉じる"
 ],
 "top": [
  "맨 위로",
  "Back to top",
  "回到顶部",
  "ページ上部へ"
 ],
 "dist": [
  "사거리",
  "Range",
  "射程",
  "射程"
 ],
 "unit": [
  "칸",
  " tiles",
  "格",
  "マス"
 ],
 "f0": [
  "소환의 운과 선택",
  "Draw and choose",
  "随机召唤，自由选择",
  "運と選択の召喚"
 ],
 "d0": [
  "어떤 수호령이 찾아올지는 운에 달렸습니다. 다섯 번째 소환은 직접 고를 차례입니다. 함께 싸우면 강해지는 동료를 골라 보세요.",
  "Each summon is a surprise. Every fifth time, choose exactly who joins your team to complete a synergy.",
  "每次召唤都有惊喜。每逢第五次，你可以亲自挑选守护灵，补齐羁绊。",
  "誰が来るかは運次第。5回に1回は好きな守護霊を選んで、足りない相性効果を補えます。"
 ],
 "f1": [
  "별을 올리고 장비를 맞추세요",
  "Merge and equip",
  "升星合成，搭配装备",
  "星を重ねて装備を選ぶ"
 ],
 "d1": [
  "같은 별 등급의 동일한 수호령 셋을 모으면 승급할 수 있습니다. 서로 다른 수호령으로 상위 신수를 만들고, 무예와 도술에 맞는 장비로 적의 저항을 낮추세요.",
  "Merge three copies of the same star level, or combine different guardians into a stronger one. Match gear to Arms or Arts attacks to lower enemy resistance.",
  "集齐三个同名同星的守护灵即可升星，也可以将不同的守护灵合成更强的神兽。与武艺或道术匹配的装备能削弱敌人的抗性。",
  "同じ星の同じ守護霊を3体集めて昇格させたり、異なる守護霊を合成したりできます。武芸と道術に合う装備で敵の耐性を下げましょう。"
 ],
 "f2": [
  "열 번의 방어, 새로운 전장",
  "A new map every ten waves",
  "每十波更换战场",
  "10ウェーブごとに次の戦場へ"
 ],
 "d2": [
  "열 번째 웨이브마다 보스가 길을 나섭니다. 다음 전장에 들어서면 달라진 길과 지형 효과를 살펴보고, 전투가 시작되기 전에 수호령을 다시 배치하세요.",
  "A boss leads every tenth wave. On the next map, read the new route and its terrain effects, then reposition your guardians for free before the fight.",
  "每十波都有首领来袭。转入下一处战场后，先观察路线与地形效果，再于开战前免费调整守护灵的位置。",
  "10ウェーブごとにボスが登場。次の戦場に進んだら新しい道と地形効果を確かめ、開戦前に守護霊を無料で配置し直しましょう。"
 ],
 "q0": [
  "언제 어디에서 플레이할 수 있나요?",
  "Where and when can I play?",
  "游戏何时推出？支持哪些平台？",
  "いつ、どこで遊べますか？"
 ],
 "a0": [
  "Windows PC용으로 개발 중이며 Steam에서 출시할 예정입니다. 데모 공개일과 정식 출시일은 아직 정해지지 않았습니다.",
  "Jangseung Guardians is in development for Windows PC on Steam. Dates for the public demo and full release have not been announced.",
  "游戏正在为 Windows PC 开发，计划在 Steam 发布。试玩版和正式版的发布日期尚未确定。",
  "Windows PC向けに開発中で、Steamで発売予定です。体験版の公開日と正式発売日は未定です。"
 ],
 "q1": [
  "데모에는 어떤 콘텐츠가 있나요?",
  "What’s in the demo?",
  "试玩版包含哪些内容？",
  "体験版では何が遊べますか？"
 ],
 "a1": [
  "첫 전투 연습으로 시작해 수습 방어 20웨이브에 도전할 수 있습니다. 완주하면 같은 편성으로 30웨이브까지 무한 모드를 체험합니다. 주간 도전과 보스 연전, 한정 보급도 준비되어 있습니다.",
  "Learn the basics in a guided battle, then defend for 20 waves. Keep your team for an Endless preview up to wave 30, or try weekly challenges, Boss Rush and Limited Supplies.",
  "通过首战练习熟悉操作，再挑战20波见习防守。通关后可沿用阵容体验无尽模式至第30波。还有每周挑战、首领连战和限量补给。",
  "初陣の練習を終えたら、見習い防衛の20ウェーブに挑戦。クリアした編成で30ウェーブまで無限モードを体験できます。週間挑戦、ボス連戦、限定補給もあります。"
 ],
 "q2": [
  "친구와 함께 할 수 있나요?",
  "Can I play with a friend?",
  "能和朋友一起玩吗？",
  "友達と一緒に遊べますか？"
 ],
 "a2": [
  "혼자서는 오프라인으로 플레이할 수 있습니다. 데모의 2인 협동은 같은 로컬 네트워크의 PC 두 대를 사용합니다. 수호대장은 편성과 장비를, 진법사는 수호진의 위치와 기술을 맡습니다.",
  "Play solo offline or join a friend on two PCs on the same local network. In the demo, the captain manages the team and gear while the strategist positions wards and casts spells.",
  "可以离线单人游玩。试玩版支持同一局域网内两台电脑进行双人合作。队长负责阵容和装备，阵法师负责布阵和施法。",
  "ソロはオフラインで遊べます。体験版の2人協力では同じLAN上のPCを2台使い、隊長が編成と装備を、陣法師が陣の配置と技を担当します。"
 ],
 "q3": [
  "어떤 언어를 지원하나요?",
  "Which languages are supported?",
  "支持哪些语言？",
  "対応言語は何ですか？"
 ],
 "a3": [
  "현재 데모는 한국어, 영어, 중국어 간체, 일본어를 지원합니다. 첫 화면에서 F2를 누르면 언어를 바꿀 수 있습니다.",
  "The current demo supports Korean, English, Simplified Chinese and Japanese. Press F2 on the title screen to change the language.",
  "目前试玩版支持韩语、英语、简体中文和日语。在标题画面按 F2 即可切换语言。",
  "現在の体験版は韓国語、英語、簡体字中国語、日本語に対応しています。タイトル画面でF2を押すと言語を切り替えられます。"
 ],
 "stamp": ["수\n호","Ward","守\n護","守\n護"],
 "title": [
  "장승수호대",
  "Jangseung Guardians",
  "长栍守护队",
  "チャンスン守護隊"
 ]
};
const spirits = [
 {
  "art": "dragon",
  "name": [
   "청룡",
   "Azure Dragon",
   "青龙",
   "青龍"
  ],
  "school": [
   "도술",
   "Arts",
   "道术",
   "道術"
  ],
  "range": 3.4,
  "story": [
   "푸른 물결이 목표를 넘어 주변의 적 둘까지 덮칩니다. 귀신들이 한데 모이는 굽이에서 힘을 발휘합니다.",
   "A blue wave surges past its target to strike two more foes. Place the dragon at a bend where ghosts gather.",
   "青色波浪越过目标，波及周围两个敌人。在鬼群聚集的弯道上大显身手。",
   "青い波が標的の周りの敵2体も襲います。鬼が集まる曲がり角で真価を発揮します。"
  ]
 },
 {
  "art": "tiger",
  "name": [
   "백호",
   "White Tiger",
   "白虎",
   "白虎"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 2.5,
  "story": [
   "한 번 물면 놓지 않는 산의 맹수입니다. 같은 적을 연달아 할퀴면 피해가 15% 늘어납니다.",
   "A relentless hunter. Consecutive strikes on the same foe deal 15% more damage.",
   "紧咬猎物不放的猛兽。连续攻击同一敌人时，伤害提高15%。",
   "一度狙った獲物は逃しません。同じ敵への連続攻撃はダメージが15%上がります。"
  ]
 },
 {
  "art": "turtle",
  "name": [
   "현무",
   "Black Tortoise",
   "玄武",
   "玄武"
  ],
  "school": [
   "도술",
   "Arts",
   "道术",
   "道術"
  ],
  "range": 2.7,
  "story": [
   "물살로 적의 발을 묶습니다. 1.5초 동안 이동 속도를 16% 낮춰 다른 수호령이 공격할 시간을 벌어줍니다.",
   "A strong current slows enemies by 16% for 1.5 seconds, buying time for the other guardians to strike.",
   "以水流牵制敌人，在1.5秒内使其减速16%，为其他守护灵争取攻击时间。",
   "水流で敵の移動速度を1.5秒間16%下げ、仲間が攻撃する時間を稼ぎます。"
  ]
 },
 {
  "art": "bird",
  "name": [
   "주작",
   "Vermilion Bird",
   "朱雀",
   "朱雀"
  ],
  "school": [
   "도술",
   "Arts",
   "道术",
   "道術"
  ],
  "range": 3.2,
  "story": [
   "세 번째 공격마다 불깃이 흩날립니다. 목표 주변의 적 셋에게 공격 피해의 80%를 각각 가합니다.",
   "Every third attack scatters burning feathers, dealing 80% damage to each of three nearby foes.",
   "每第三击都会撒下火羽，对目标周围三个敌人各造成80%伤害。",
   "3回攻撃するたびに炎の羽が舞い、周囲の敵3体にそれぞれ80%のダメージを与えます。"
  ]
 },
 {
  "art": "haechi",
  "name": [
   "해치",
   "Haechi",
   "獬豸",
   "ヘチ"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 3,
  "story": [
   "세 번째 발구름마다 적에게 표식을 남깁니다. 3초간 이어지는 표식에 맞춰 동료의 공격을 집중하세요.",
   "Every third stomp marks its target for three seconds. Focus your allies’ attacks on the mark.",
   "每第三次踏地会给敌人留下持续3秒的标记。让同伴瞄准标记集火吧。",
   "3回に1回、踏みつけた敵に3秒間の印を残します。印を目がけて攻撃を集中させましょう。"
  ]
 },
 {
  "art": "imugi",
  "name": [
   "이무기",
   "Imugi",
   "螭龙",
   "イムギ"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 3.7,
  "story": [
   "용이 되려는 이무기는 적을 쓰러뜨리며 힘을 키웁니다. 주 대상을 처치할 때마다 공격력이 2%씩, 다섯 번까지 오릅니다.",
   "An aspiring dragon that gains 2% attack each time it finishes its primary target, stacking up to five times.",
   "渴望化龙的螭龙，每次击杀主要目标时攻击力提高2%，最多叠加五次。",
   "竜を目指すイムギ。主な標的を倒すたびに攻撃力が2%ずつ、最大5回まで上がります。"
  ]
 },
 {
  "art": "dokkaebi",
  "name": [
   "도깨비 수호령",
   "Goblin Guard",
   "鬼怪守护灵",
   "トッケビ"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 2.3,
  "story": [
   "묵직한 방망이를 휘두릅니다. 네 번째 공격마다 주위의 적 셋에게도 60%의 피해를 줍니다.",
   "A mighty swing of the club deals 60% damage to three nearby foes every fourth hit.",
   "挥动沉重的木棒，每第四击对周围三个敌人造成60%伤害。",
   "重いこん棒を振り回し、4回に1回、周囲の敵3体にも60%のダメージを与えます。"
  ]
 },
 {
  "art": "fox",
  "name": [
   "구미호 수호령",
   "Nine-Tail",
   "九尾狐守护灵",
   "九尾の狐"
  ],
  "school": [
   "도술",
   "Arts",
   "道术",
   "道術"
  ],
  "range": 3.9,
  "story": [
   "긴 사거리로 멀리 있는 귀신을 먼저 노립니다. 꽃잎처럼 피어난 표식은 적에게 1.6초 동안 남습니다.",
   "The fox can reach distant ghosts, leaving a petal-like mark on its target for 1.6 seconds.",
   "九尾狐能瞄准远处的鬼魂，在敌人身上留下持续1.6秒的花瓣印记。",
   "遠くの鬼を狙える長い射程を持ち、敵に花びらのような印を1.6秒間残します。"
  ]
 },
 {
  "art": "pegasus",
  "name": [
   "천마",
   "Sky Horse",
   "天马",
   "天馬"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 3.6,
  "story": [
   "발 빠른 귀신을 쫓아 구름 위를 달립니다. 빠른 적에게는 발굽의 일격이 15% 더 강해집니다.",
   "It gallops across the clouds, dealing 15% extra damage to fast enemies.",
   "踏云追击疾行的鬼魂。对快速敌人造成的伤害提高15%。",
   "雲の上を駆け、足の速い敵にはひづめの一撃で15%の追加ダメージを与えます。"
  ]
 },
 {
  "art": "post",
  "name": [
   "장승령",
   "Totem Spirit",
   "长栍灵",
   "道祖柱の霊"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 2.6,
  "story": [
   "마을 어귀에 뿌리내린 든든한 길목지기입니다. 적을 2.4초 동안 25% 느리게 만들어 걸음을 붙잡습니다.",
   "A steadfast sentinel at the village gate. It slows enemies by 25% for 2.4 seconds.",
   "扎根村口的可靠卫士，使敌人减速25%，持续2.4秒。",
   "村の入口に立つ頼もしい番人。敵の移動速度を2.4秒間25%下げます。"
  ]
 },
 {
  "art": "sotdae",
  "name": [
   "솟대령",
   "Sotdae Spirit",
   "神杆灵",
   "ソッテの霊"
  ],
  "school": [
   "도술",
   "Arts",
   "道术",
   "道術"
  ],
  "range": 4.4,
  "story": [
   "솟대 위의 새가 멀리 내다본 길을 동료에게 알려줍니다. 이웃한 수호령의 사거리가 0.3칸 늘어납니다.",
   "A bird atop a tall pole watches the road, extending the range of adjacent guardians by 0.3 tiles.",
   "神杆上的鸟儿眺望远方，使相邻守护灵的射程增加0.3格。",
   "高い柱の上の鳥が道を見渡し、隣り合う守護霊の射程を0.3マス伸ばします。"
  ]
 },
 {
  "art": "toad",
  "name": [
   "두꺼비 도령",
   "Toad Prince",
   "蟾蜍公子",
   "ヒキガエル若君"
  ],
  "school": [
   "무예",
   "Arms",
   "武艺",
   "武芸"
  ],
  "range": 2.6,
  "story": [
   "전장에 배치해 두면 웨이브를 막아낼 때마다 수호석 두 개를 더 챙겨줍니다. 다음 소환을 도와주는 복덩이입니다.",
   "Keep this lucky toad on the field to earn two extra Wardstones per cleared wave for your next summon.",
   "让这位福星留在战场上，每守住一波就能多得到两块守护石，用于下次召唤。",
   "戦場に出しておくと、ウェーブを守るたびに守護石を2個余分にもらえます。次の召喚を助ける福の神です。"
  ]
 }
];
const monsters = [
  {"art":"runner","name":["짚신 달음귀","Straw Runner","草鞋疾行鬼","草履の疾走鬼"],"rank":["일반","Common","普通","通常"],"story":["짚신을 신고 튀어나와 첫 2초 동안 15% 더 빠르게 달립니다.","It sprints out in straw sandals, moving 15% faster for the first two seconds.","它脚踏草鞋飞奔而出，登场后前2秒移速提升15%。","草履で飛び出し、最初の2秒間は移動速度が15%上がります。"],"resist":[8,36]},
  {"art":"echo","name":["논두렁 메아리","Paddy Echo","田埂回声","畦の残響"],"rank":["일반","Common","普通","通常"],"story":["본체의 체력을 30%씩 지닌 메아리 둘이 0.4초 간격으로 뒤따릅니다.","Two echoes follow at 0.4-second intervals, each with 30% of the leader’s HP.","两个回声每隔0.4秒跟随出现，各自拥有本体30%的生命值。","本体のHPの30%を持つ残響が2体、0.4秒間隔で後に続きます。"],"resist":[40,4]},
  {"art":"shade","name":["초가집 그늘귀","Thatch Shade","茅屋影鬼","茅屋の影鬼"],"rank":["일반","Common","普通","通常"],"story":["그림자 속에 몸을 숨겨 처음 받는 피해를 25% 줄입니다.","It hides in the shadows, taking 25% less damage from the first hit.","它藏身暗影，首次受到的伤害降低25%。","影に身を隠し、最初の一撃で受けるダメージを25%減らします。"],"resist":[4,50]},
  {"art":"goblin","name":["기왓장 도깨비","Tile Goblin","瓦片鬼怪","瓦のトッケビ"],"rank":["일반","Common","普通","通常"],"story":["머리에 인 기왓장으로 첫 일격의 피해를 35% 줄입니다.","The tile on its head absorbs 35% of the first hit.","它用头顶的瓦片挡下首次攻击35%的伤害。","頭に載せた瓦で最初の一撃のダメージを35%減らします。"],"resist":[50,4]},
  {"art":"cairn","name":["돌무지 수호귀","Cairn Guard","石堆守护鬼","石塚の守護鬼"],"rank":["정예","Elite","精英","精鋭"],"story":["8초마다 첫 2초 동안 돌갑옷을 굳혀 방어력을 20% 높입니다.","Its stone armor hardens for the first two seconds of every eight, raising defense by 20%.","每8秒的前2秒，石甲硬化，防御提升20%。","8秒周期の最初の2秒間は石の鎧が固まり、防御が20%上がります。"],"resist":[65,10]},
  {"art":"wraith","name":["서리 물귀","Frost Wraith","霜水鬼","霜の水鬼"],"rank":["정예","Elite","精英","精鋭"],"story":["등장과 동시에, 이후 5초마다 두 칸 안에 있는 동료의 방어력을 2초간 12% 높입니다.","On arrival and every five seconds after, it raises the defense of allies within two tiles by 12% for two seconds.","登场时及之后每5秒，使两格内同伴的防御提升12%，持续2秒。","出現時と以降5秒ごとに、2マス以内の仲間の防御を2秒間12%上げます。"],"resist":[10,65]},
  {"art":"storm-tiger","name":["흑운 산군","Storm Tiger","黑云山君","黒雲の山君"],"rank":["보스","Boss","首领","ボス"],"story":["체력이 70%와 35%까지 떨어질 때마다 최대 체력의 4%만큼 보호막을 두릅니다.","When its HP drops to 70% and again at 35%, the tiger gains a shield worth 4% of its maximum HP.","生命值降至70%和35%时，各获得相当于最大生命值4%的护盾。","HPが70%と35%まで減るたびに、最大HPの4%分の障壁をまといます。"],"resist":[58,16]},
  {"art":"moon-king","name":["만월 물귀왕","Moon King","满月水鬼王","満月の水鬼王"],"rank":["보스","Boss","首领","ボス"],"story":["8초와 16초에 체력을 회복하고 서리 물귀를 부릅니다. 체력이 절반으로 줄면 무예와 도술 저항이 뒤바뀝니다.","At 8 and 16 seconds, he heals and summons a Frost Wraith. His Arms and Arts resistances swap at half HP.","第8秒和第16秒时恢复生命并召唤霜水鬼。生命降至一半时，武艺与道术抗性互换。","8秒後と16秒後にHPを回復し、霜の水鬼を呼びます。HPが半分になると武芸と道術の耐性が入れ替わります。"],"resist":[16,58]}
];
const items = [
  {"art":"talisman","name":["청옥 부적","Jade Talisman","青玉符","青玉の札"],"grade":["일반","Common","普通","通常"],"match":["도술","Arts","道术","道術"],"effect":["공격력 +8%","ATK +8%","攻击+8%","攻撃力+8%"],"shred":12,"parts":[]},
  {"art":"beads","name":["철목 염주","Ironwood Beads","铁木念珠","鉄木の数珠"],"grade":["일반","Common","普通","通常"],"match":["무예","Arms","武艺","武芸"],"effect":["공격력 +6%, 보스 피해 +4%","ATK +6%, boss damage +4%","攻击+6%，首领伤害+4%","攻撃力+6%、ボスダメージ+4%"],"shred":12,"parts":[]},
  {"art":"insignia","name":["백호 문양패","Tiger Insignia","白虎纹牌","白虎の紋章"],"grade":["일반","Common","普通","通常"],"match":["무예","Arms","武艺","武芸"],"effect":["단일 대상 피해 +10%","Single-target damage +10%","单体伤害+10%","単体ダメージ+10%"],"shred":12,"parts":[]},
  {"art":"seal","name":["돌산 인장","Stone Seal","石山印","岩山の印"],"grade":["일반","Common","普通","通常"],"match":["무예","Arms","武艺","武芸"],"effect":["가까운 적 피해 +12%","Damage to nearby targets +12%","近距离伤害+12%","近い敵へのダメージ+12%"],"shred":12,"parts":[]},
  {"art":"pendant","name":["달빛 노리개","Moon Pendant","月光佩饰","月光の飾り"],"grade":["일반","Common","普通","通常"],"match":["도술","Arts","道术","道術"],"effect":["공격 속도 +8%","Attack speed +8%","攻速+8%","攻撃速度+8%"],"shred":12,"parts":[]},
  {"art":"jade","name":["청옥 해치패","Haechi Jade","青玉獬豸牌","青玉ヘチの札"],"grade":["영웅","Heroic","英雄","英雄"],"match":["도술","Arts","道术","道術"],"effect":["공격력 +15%, 단일 대상 피해 +12%","ATK +15%, single-target damage +12%","攻击+15%，单体伤害+12%","攻撃力+15%、単体ダメージ+12%"],"shred":18,"parts":["talisman","insignia"]},
  {"art":"pass","name":["산령 호패","Mountain Pass","山灵号牌","山霊の牌"],"grade":["영웅","Heroic","英雄","英雄"],"match":["무예","Arms","武艺","武芸"],"effect":["보스 피해 +15%, 공격력 +10%","Boss damage +15%, ATK +10%","首领伤害+15%，攻击+10%","ボスダメージ+15%、攻撃力+10%"],"shred":18,"parts":["beads","seal"]},
  {"art":"orb","name":["해치 심판옥","Judgment Orb","獬豸审判玉","ヘチの裁き玉"],"grade":["전설","Legend","传说","伝説"],"match":["공용","All","通用","共通"],"effect":["공격력 +22%, 보스 피해 +20%","ATK +22%, boss damage +20%","攻击+22%，首领伤害+20%","攻撃力+22%、ボスダメージ+20%"],"shred":24,"parts":["jade","pass"]}
];
const scenes = [
  {"art":"wall","title":["초가 돌담길","Stone Wall","茅屋石墙路","茅屋の石垣"],"song":["돌담 너머 까치 소리","Beyond the Wall","墙外鹊声","石垣の向こうのカササギ"],"track":"M002_ready","stage":1,"terrain":["장승 앞 그늘에서 적의 이동 속도가 18% 줄어듭니다.","Enemies slow by 18% in the shade before the totem.","长栍前阴影内敌人减速18%。","道祖柱前の日陰で敵の移動速度が18%低下。"]},
  {"art":"village","title":["한옥 처마길","Hanok Lane","韩屋檐路","韓屋の軒道"],"song":["처마 끝에 머문 볕","Sun on the Eaves","檐角阳光","軒先の陽だまり"],"track":"M024_ready","stage":1,"terrain":["왼쪽 회차로에서 인접 연계된 수호령의 직접 타격에 14%가 더해집니다.","Direct hits from linked guardians deal +14% on the left bend.","左侧弯道上，相邻连携守护灵的直接攻击伤害+14%。","左の折返しで隣接連携中の直接攻撃が14%増加。"]},
  {"art":"paddy","title":["논두렁 길","Paddy Path","田埂小路","畦道"],"song":["벼 이삭의 물결","Waves of Rice","稻浪","稲穂の波"],"track":"M003_ready","stage":1,"terrain":["물 댄 논은 적 이동 속도 −20%, 마른 논은 +12%입니다. 매 웨이브 서로 바뀝니다.","Flooded fields slow by 20%, dry fields speed up by 12%. They swap each wave.","水田减速20%，旱田加速12%，每波互换。","水田は移動速度−20%、乾いた田は+12%。毎波交代。"]},
  {"art":"garden","title":["매화 정원","Plum Garden","梅花庭院","梅の庭"],"song":["매화 한 잎 돌아와","One Plum Petal","一瓣梅花归来","梅一輪の帰り道"],"track":"M004_ready","stage":2,"terrain":["꽃잎이 흩날리는 원호에서는 무예와 도술의 협공 보너스가 12%p 오릅니다.","Petal arcs add 12 points to the Arms and Arts combo bonus.","花瓣飘落的弧段内，武艺与道术夹击加成提高12个百分点。","花びらが舞う弧で武芸と道術の挟撃ボーナスが12ポイント上昇。"]},
  {"art":"pine","title":["소나무 고갯길","Pine Pass","松林山道","松の峠道"],"song":["솔향을 따라","Follow the Pine","循松香而行","松の香りを追って"],"track":"M006_ready","stage":2,"terrain":["오르막에서 적 이동 속도 −18%, 내리막에서 +20%가 적용됩니다.","Enemies move 18% slower uphill and 20% faster downhill.","敌人上坡减速18%，下坡加速20%。","登りで敵の移動速度−18%、下りで+20%。"]},
  {"art":"pond","title":["연못 돌다리","Pond Bridge","池塘石桥","池の石橋"],"song":["징검돌 건너","Across the Stones","踏过汀步","飛び石を渡って"],"track":"M022_ready","stage":2,"terrain":["물결이 닿은 다리에서 적 이동 속도가 28% 줄어듭니다. 3초마다 다음 돌로 옮겨갑니다.","The ripple slows by 28% and moves to the next stone every 3s.","波纹所在的桥上敌人减速28%，每3秒移至下一块石。","波の届く橋で28%減速。3秒ごとに次の石へ移動。"]},
  {"art":"king2","title":["자개 나룻길","Pearl Ferry","螺钿渡口","螺鈿の渡し"],"song":["물비늘에 박은 별","Stars on Water","粼波嵌星","水面に散る星"],"track":"M026_ready","stage":3,"terrain":["금빛은 무예, 옥빛은 도술이 강합니다. 맞는 피해 +18%, 다른 피해 −10%입니다.","Gold favors Arms, jade favors Arts. Matching damage +18%, other −10%.","金色强化武艺，绿色强化道术。匹配伤害+18%，其他−10%。","金色は武芸、翡翠色は道術が有利。一致+18%、不一致−10%。"]},
  {"art":"market","title":["황토 장터","Clay Market","黄土集市","黄土の市場"],"song":["장날의 발걸음","Market Footsteps","集市脚步","市の日の足音"],"track":"M012_ready","stage":3,"terrain":["매 웨이브 입구와 장승이 바뀝니다. 시장 교차로를 두 번 지날 때 받는 피해가 12% 늘어납니다.","Entrance and totem swap each wave. Both passes through the market crossing deal +12% damage.","每波交换入口与长栍。两次经过集市路口时受到伤害+12%。","毎波入口と道祖柱が交代。市場の交差点を通る2回とも被ダメージ+12%。"]},
  {"art":"steps","title":["청자 계단길","Jade Steps","青瓷阶梯","青磁の階段"],"song":["옥빛 층계","Jade Stairs","碧玉台阶","翡翠の階段"],"track":"M030_ready","stage":3,"terrain":["울림이 맺힌 계단에서 적은 16% 빨라집니다. 둔화나 표식이 있으면 가속 대신 받는 피해가 22% 늘어납니다.","Resonant steps speed enemies by 16%. Slowed or marked enemies instead take +22% damage.","共鸣台阶上敌人加速16%。被减速或标记时改为受到伤害+22%。","共鳴の段で敵が16%加速。減速か印があれば加速せず被ダメージ+22%。"]}
];
const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const codes = ['ko','en','zh-Hans','ja'];
const mediaCodes = ['ko','en','zh_CN','ja'];
const names = all('#languages button');
function detectLanguage(preferences){
  for(const tag of preferences){
    const base=tag.toLowerCase().split(/[-_]/)[0];
    const index=codes.findIndex(code=>code.split('-')[0]===base);
    if(index!==-1)return index;
  }
  return codes.indexOf('en');
}
let lang=detectLanguage(navigator.languages || [navigator.language]), current=0, scene=0, active=0;
let foe=monsters.findIndex(row=>row.art==='storm-tiger'), gear=items.findIndex(row=>row.art==='orb');
try {
  const choice = localStorage.getItem('jangseung.language');
  if (codes.includes(choice)) lang = codes.indexOf(choice);
} catch {}
const mediaPath = filename => 'assets/'+(lang===0?'':mediaCodes[lang]+'-')+filename;
const tr = key => strings[key][lang];
const icon = id => '<svg aria-hidden="true" class="icon"><use href="#'+id+'"/></svg>';
const write = (el,s) => el.textContent=s;
const label = (el,s) => {
  el.setAttribute('aria-label', s);
  el.title=s;
};
const tabs = (root,items,callback) => {
  const buttons=items.map((item,i)=>{
    const button=document.createElement('button');
    button.addEventListener('click',()=>callback(i));
    root.append(button);
    return button;
  });
  root.addEventListener('keydown',e=>{
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const i=buttons.indexOf(document.activeElement);
    const to=e.key==='Home'?0:e.key==='End'?items.length-1:(i+(e.key==='ArrowRight'?1:-1)+items.length)%items.length;
    buttons[to].focus();
    callback(to);
  });
  return buttons;
};
const portraits=tabs(find('#thumbs'),spirits,showSpirit);
portraits.forEach((b,i)=>{
  const img=new Image();
  img.loading='lazy';
  img.alt='';
  img.src='assets/'+spirits[i].art+'.webp';
  b.append(img);
});
function showSpirit(i){
  current=i;
  const item=spirits[i];
  const img=find('#heroArt');
  img.src='assets/'+item.art+'.webp';
  img.alt=item.name[lang];
  write(find('#spiritName'),item.name[lang]);
  write(find('#story'),item.story[lang]);
  find('#traits').replaceChildren(item.school[lang],document.createElement('i'),tr('dist')+' '+item.range.toFixed(1)+tr('unit'));
  portraits.forEach((b,j)=>{
    label(b,spirits[j].name[lang]);
    b.setAttribute('aria-pressed',i===j);
  });
}
function cardStrip(selector, rows, choose){
  const buttons=tabs(find(selector),rows,choose);
  buttons.forEach((button,i)=>{
    const img=new Image();
    img.alt='';
    img.loading='lazy';
    img.src='assets/'+rows[i].art+'.webp';
    button.append(img,document.createElement('span'));
  });
  return index=>buttons.forEach((button,i)=>{
    write(button.lastElementChild,rows[i].name[lang]);
    button.setAttribute('aria-pressed',i===index);
  });
}
const markFoe=cardStrip('#enemies',monsters,showFoe);
const markGear=cardStrip('#relics',items,showGear);
function showFoe(index){
  foe=index;
  const row=monsters[index];
  markFoe(index);
  find('#foeArt').src='assets/'+row.art+'.webp';
  write(find('#foeName'),row.name[lang]);
  write(find('#rank'),row.rank[lang]);
  write(find('#foeStory'),row.story[lang]);
  all('.resists div').forEach((meter,i)=>{
    write(meter.querySelector('b'),row.resist[i]+'%');
    meter.style.setProperty('--percent',row.resist[i]+'%');
  });
}
function showGear(index){
  gear=index;
  const row=items[index];
  markGear(index);
  find('#itemArt').src='assets/'+row.art+'.webp';
  write(find('#itemName'),row.name[lang]);
  write(find('#grade'),row.grade[lang]+' · '+row.match[lang]);
  write(find('#itemEffect'),row.effect[lang]);
  write(find('#itemBreak'),tr('break').replace('{n}',row.shred));
  const crafting=row.parts.length>0;
  const links=crafting ? row.parts : items.filter(item=>item.parts.includes(row.art)).map(item=>item.art);
  const parts=find('#parts');
  parts.replaceChildren();
  write(find('#recipeLabel'),tr(crafting?'needs':links.length?'makes':'upgrade'));
  if(!links.length)write(parts,tr('pendantHint'));
  links.forEach((key,n)=>{
    const j=items.findIndex(item=>item.art===key);
    const b=document.createElement('button'), img=new Image();
    img.alt='';
    img.src='assets/'+key+'.webp';
    img.loading='lazy';
    b.append(img,items[j].name[lang]);
    b.onclick=()=>{
      showGear(j);
      find('#relics [aria-pressed=true]').focus({preventScroll:true});
    };
    if(n>0)parts.append(' + ');
    parts.append(b);
  });
}
function setupFeatures(){
  const choices=find('#choices');
  choices.replaceChildren();
  for(let i=0;i<3;i++){
    const group=document.createElement('div');
    group.className='feature';
    const button=document.createElement('button');
    button.innerHTML='<b>0'+(i+1)+'</b><span>'+tr('f'+i)+'</span>'+icon('down');
    const copy=document.createElement('p');
    copy.id='feature-'+i;
    copy.textContent=tr('d'+i);
    button.setAttribute('aria-controls',copy.id);
    button.addEventListener('click',()=>selectFeature(i));
    group.append(button,copy);
    choices.append(group);
  }
  selectFeature(active);
}
function selectFeature(i){
  active=i;
  all('.feature').forEach((el,j)=>{
    el.querySelector('button').setAttribute('aria-expanded',i===j);
    el.querySelector('p').hidden=i!==j;
  });
  find('#example').src=i===2 ? mediaPath('king.webp') : 'assets/'+mediaCodes[lang]+(i===0?'-pick.webp':'-equip.webp');
  find('#example').alt=tr('f'+i);
}
const viewer=find('#viewer'), video=find('video'), full=find('#full');
function openMedia(mode){
  const isFilm=mode==='film';
  full.hidden=isFilm;
  video.hidden=!isFilm;
  if(isFilm){
    stopSong();
    const clip=mediaPath('gameplay.mp4');
    if(video.getAttribute('src')!==clip) video.src=clip;
    video.currentTime=0;
  } else {
    full.src=find('#view').src;
    full.alt=scenes[scene].title[lang];
  }
  label(viewer,isFilm?tr('watch'):full.alt);
  viewer.showModal();
  if(isFilm) video.play().catch(()=>{});
}
all('[data-watch]').forEach(el=>el.addEventListener('click',()=>openMedia('film')));
find('.enlarge').onclick=()=>openMedia('picture');
find('#dismiss').onclick=()=>viewer.close();
viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close()});
viewer.addEventListener('close',()=>{video.pause()});
const player=find('#player'), sound=find('#music'), listen=find('#listen');
let playing=false, audioVersion=0;
function displaySound(){
  sound.setAttribute('aria-pressed',playing);
  listen.setAttribute('aria-pressed',playing);
  const msg=tr(playing?'musicOff':'musicOn')+' · '+scenes[scene].song[lang];
  label(sound,msg);
  label(listen,msg);
  listen.querySelector('use').setAttribute('href',playing?'#pause':'#play');
}
function stopSong(){
  audioVersion++;
  player.pause();
  playing=false;
  displaySound();
}
async function playSong(){
  const request=++audioVersion;
  player.src='assets/'+scenes[scene].track+'.mp3';
  player.volume=0.55;
  playing=true;
  displaySound();
  try {await player.play()} catch {
    if(request!==audioVersion)return;
    stopSong();
    write(find('#notice'),tr('audioError'));
    setTimeout(()=>write(find('#notice'),''),3500);
  }
}
sound.onclick=listen.onclick=()=>playing?stopSong():playSong();
player.onended=stopSong;
const dots=tabs(find('#dots'),scenes,i=>showScene(i));
for(const stage of new Set(scenes.map(row=>row.stage))){
  const group=document.createElement('div');
  group.setAttribute('role','group');
  const heading=document.createElement('strong');
  heading.id=heading.dataset.k='stage'+stage;
  group.setAttribute('aria-labelledby',heading.id);
  group.append(heading,...dots.filter((b,j)=>scenes[j].stage===stage));
  find('#dots').append(group);
}
function showScene(i){
  const old=scene;
  scene=(i+scenes.length)%scenes.length;
  const item=scenes[scene];
  write(find('#count'),'0'+(scene+1)+' / 0'+scenes.length);
  write(find('#map'),item.title[lang]);
  write(find('#song'),item.song[lang]);
  write(find('#terrain'),item.terrain[lang]);
  find('#view').src=mediaPath(item.art+'.webp');
  find('#view').alt=item.title[lang];
  dots.forEach((b,j)=>{
    write(b,scenes[j].title[lang]);
    b.setAttribute('aria-pressed',j===scene);
  });
  if(playing && old!==scene) playSong();
  displaySound();
}
find('.next').onclick=()=>showScene(scene+1);
find('.prev').onclick=()=>showScene(scene-1);
const menu=find('#nav'),toggle=find('#toggle'),languages=find('#languages'),language=find('#language');
function closeNav(){
  toggle.setAttribute('aria-expanded','false');
  menu.classList.remove('open');
  language.setAttribute('aria-expanded','false');
  languages.hidden=true;
}
toggle.onclick=()=>{
  const open=!menu.classList.contains('open');
  closeNav();
  toggle.setAttribute('aria-expanded',open);
  menu.classList.toggle('open',open);
  if(open)menu.querySelector('a').focus({preventScroll:true});
};
language.onclick=()=>{
  const open=languages.hidden;
  closeNav();
  language.setAttribute('aria-expanded',open);
  languages.hidden=!open;
  if(open)names[lang].focus({preventScroll:true});
};
document.addEventListener('click',e=>{
  if(!e.target.closest('.chooser, #toggle'))closeNav();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!languages.hidden)language.focus();
    if(menu.classList.contains('open'))toggle.focus();
    closeNav();
  }
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('header'))closeNav();
});
function translate(i){
  lang=i;
  document.documentElement.lang=codes[i];
  document.title=tr('title')+' | '+tr('genre');
  for(const el of all('[data-k]'))write(el,tr(el.dataset.k));
  write(language.querySelector('span'),names[lang].textContent);
  names.forEach((b,j)=>b.setAttribute('aria-pressed',j===lang));
  for(const [selector,key] of Object.entries({'#dismiss':'close','.top':'top','#toggle':'menu','.next':'next','.prev':'prev','.enlarge':'zoom','.scroll':'navGuard'})){
    label(find(selector),tr(key));
  }
  label(language,tr('language')+' · '+names[i].textContent);
  showSpirit(current);
  showFoe(foe);
  showGear(gear);
  setupFeatures();
  showScene(scene);
  const qs=find('#questions');
  const visible=all('details').map(el=>el.open);
  qs.replaceChildren();
  for(let j=0;j<4;j++){
    const details=document.createElement('details'), q=document.createElement('summary'),a=document.createElement('p');
    q.textContent=tr('q'+j);
    a.textContent=tr('a'+j);
    details.open=!!visible[j];
    details.append(q,a);
    qs.append(details);
  }
}
names.forEach((b,i)=>b.onclick=()=>{
  closeNav();
  translate(i);
  markSection();
  language.focus({preventScroll:true});
  try{localStorage.setItem('jangseung.language',codes[i])} catch {}
});
translate(lang);
const links=all('nav a'),sections=links.map(a=>find(a.hash));
function markSection(){
  const last=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
  const offset=innerHeight*.32;
  const i=last?sections.length-1:Math.max(0,sections.findLastIndex(section=>section.getBoundingClientRect().top<offset));
  links.forEach((link,j)=>{
    if(link.classList.contains('active')===(i===j)&&link.hasAttribute('aria-current')===(i===j))return;
    link.classList.toggle('active',i===j);
    if(i===j)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
markSection();
window.addEventListener('scroll',markSection,{passive:true});
window.addEventListener('resize',markSection);
