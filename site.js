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
 "sceneLead": [
  "전장마다 달라지는 길과 우리 악기의 선율을 감상하세요.",
  "Explore the winding paths and listen to music inspired by traditional Korean instruments.",
  "欣赏各处蜿蜒的小路，聆听韩国传统乐器的旋律。",
  "戦場ごとに異なる道と、韓国の伝統楽器をイメージした旋律をお楽しみください。"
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
const scenes = [
 {
  "art": "garden",
  "title": [
   "매화 정원",
   "Plum Garden",
   "梅花庭院",
   "梅の庭"
  ],
  "song": [
   "매화 한 잎 돌아와",
   "One Plum Petal",
   "一瓣梅花归来",
   "梅一輪の帰り道"
  ],
  "track": "M004_ready"
 },
 {
  "art": "village",
  "title": [
   "한옥 처마길",
   "Hanok Lane",
   "韩屋檐路",
   "韓屋の軒道"
  ],
  "song": [
   "처마 끝에 머문 볕",
   "Sun on the Eaves",
   "檐角阳光",
   "軒先の陽だまり"
  ],
  "track": "M024_ready"
 },
 {
  "art": "pond",
  "title": [
   "연못 돌다리",
   "Pond Bridge",
   "池塘石桥",
   "池の石橋"
  ],
  "song": [
   "징검돌 건너",
   "Across the Stones",
   "踏过汀步",
   "飛び石を渡って"
  ],
  "track": "M022_ready"
 },
 {
  "art": "market",
  "title": [
   "황토 장터",
   "Clay Market",
   "黄土集市",
   "黄土の市場"
  ],
  "song": [
   "장날의 발걸음",
   "Market Footsteps",
   "集市脚步",
   "市の日の足音"
  ],
  "track": "M012_ready"
 },
 {
  "art": "king2",
  "title": [
   "자개 나룻길",
   "Pearl Ferry",
   "螺钿渡口",
   "螺鈿の渡し"
  ],
  "song": [
   "물비늘에 박은 별",
   "Stars on Water",
   "粼波嵌星",
   "水面に散る星"
  ],
  "track": "M026_ready"
 }
];
const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const codes = ['ko','en','zh-Hans','ja'];
const names = all('#languages button');
let lang=0, current=0, scene=0, active=0;
try {
  const choice = localStorage.getItem('jangseung.language');
  if (codes.includes(choice)) lang = codes.indexOf(choice);
} catch {}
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
  const locale=['ko','en','zh_CN','ja'][lang];
  const shot=[locale+'-pick',locale+'-equip','king'][i];
  find('#example').src='assets/'+shot+'.webp';
  find('#example').alt=tr('f'+i);
}
const viewer=find('#viewer'), video=find('video'), full=find('#full');
function openMedia(mode){
  const isFilm=mode==='film';
  full.hidden=isFilm;
  video.hidden=!isFilm;
  if(isFilm){
    stopSong();
    if(!video.getAttribute('src')) video.src='assets/gameplay.mp4';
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
function showScene(i){
  const old=scene;
  scene=(i+scenes.length)%scenes.length;
  const item=scenes[scene];
  write(find('#count'),'0'+(scene+1)+' / 0'+scenes.length);
  write(find('#map'),item.title[lang]);
  write(find('#song'),item.song[lang]);
  find('#view').src='assets/'+item.art+'.webp';
  find('#view').alt=item.title[lang];
  dots.forEach((b,j)=>{
    label(b,scenes[j].title[lang]);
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
