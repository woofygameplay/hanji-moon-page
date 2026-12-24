'use strict';
const strings = {
  "skip": ["본문 바로가기","Skip to content","跳到正文","本文へ","前往內容","Đến nội dung","К содержанию","Ir ao conteúdo","Zum Inhalt","Aller au contenu","Ir al contenido","Vai al contenuto"],
  "navHome": ["게임 소개","Overview","游戏介绍","ゲーム紹介","遊戲介紹","Giới thiệu","Об игре","Visão geral","Überblick","Aperçu","El juego","Il gioco"],
  "navGuard": ["수호령","Guardians","守护灵","守護霊","守護靈","Hộ vệ","Стражи","Guardiões","Wächter","Gardiens","Guardianes","Guardiani"],
  "navPlay": ["게임 특징","Gameplay","游戏特色","遊び方","玩法","Cách chơi","Как играть","Como jogar","Spielprinzip","Gameplay","Cómo jugar","Come si gioca"],
  "navScene": ["전장 갤러리","Battlefields","战场画廊","戦場の風景","戰場","Chiến trường","Карты","Cenários","Schauplätze","Champs de bataille","Escenarios","Scenari"],
  "navFaq": ["자주 묻는 질문","FAQ","常见问题","よくある質問","常見問題","Hỏi đáp","Вопросы","Dúvidas","FAQ","FAQ","Preguntas","Domande"],
  "genre": ["한국 설화 타워 디펜스","Korean folklore tower defense","韩国传说塔防","韓国伝承タワーディフェンス","韓國傳說塔防","Thủ tháp dân gian Hàn Quốc","Оборона башен в мире корейских легенд","Defesa de torres e folclore coreano","Tower Defense aus Koreas Sagenwelt","Tower defense de légende coréenne","Defensa de torres y folclore coreano","Difesa a torri e miti coreani"],
  "pitch": ["달빛에 깨어난 수호령을 불러\n마을로 드는 백귀를 막아내세요.","Summon guardians under the full moon.\nStop the ghosts at the village gates.","在月光下唤醒守护灵，\n挡住涌向村庄的百鬼。","月夜に目覚める守護霊を呼び、\n村に迫る百鬼を食い止めよう。","在月光下喚醒守護靈，\n擋住湧向村莊的百鬼。","Gọi thần hộ vệ dưới trăng.\nChặn bầy quỷ ngoài cổng làng.","Призовите стражей в полнолуние.\nНе пустите призраков в деревню.","Invoque os guardiões ao luar.\nBarre os fantasmas na entrada da vila.","Rufe die Wächter im Mondlicht.\nHalte die Geister vor dem Dorf auf.","Invoquez les gardiens au clair de lune.\nRepoussez les esprits aux portes du village.","Invoca guardianes bajo la luna.\nFrena a los espectros a las puertas de la aldea.","Evoca i guardiani al chiaro di luna.\nFerma gli spiriti alle porte del villaggio."],
  "watch": ["플레이 영상 보기","Watch gameplay","观看游戏视频","プレイ映像","觀看遊戲影片","Xem video","Смотреть видео","Ver vídeo","Video ansehen","Voir la vidéo","Ver vídeo","Guarda il video"],
  "learn": ["게임 살펴보기","Explore","了解玩法","遊び方を見る","探索玩法","Khám phá","Об игре","Explorar","Entdecken","Découvrir","Explorar","Scopri"],
  "steam": ["Steam 출시 예정","Coming to Steam","即将登陆 Steam","Steam で発売予定","即將在 Steam 推出","Sắp ra mắt trên Steam","Скоро в Steam","Em breve no Steam","Bald auf Steam","Bientôt sur Steam","Próximamente en Steam","Presto su Steam"],
  "spirits": ["마을을 지키는 수호령","Meet the guardians","守护村庄的神灵","村を守る守護霊たち","守護村莊的神靈","Những vị thần hộ vệ","Стражи деревни","Guardiões da aldeia","Die Wächter des Dorfes","Les gardiens du village","Guardianes de la aldea","I guardiani del villaggio"],
  "spiritLead": ["기본 수호령 16종에서 시작해 2단계 24종과 3단계 7종을 만나세요. 재료를 누르면 그 수호령의 조합을 볼 수 있습니다.","Start with 16 guardians and discover 24 at tier 2 and 7 at tier 3. Select an ingredient to follow its recipe.","从16种基础守护灵出发，合成24种2阶和7种3阶守护灵。点选材料可查看它的合成方式。","基本の16体から、2段階の24体、3段階の7体へ。素材を選ぶと、その守護霊の合成方法を確認できます。","從16種基礎守護靈開始，合成24種2階和7種3階守護靈。點選材料可查看合成方式。","Từ 16 hộ vệ cơ bản, hãy khám phá 24 hộ vệ bậc 2 và 7 hộ vệ bậc 3. Chọn nguyên liệu để xem cách ghép.","Начните с 16 стражей. На втором уровне их 24, на третьем — 7. Выберите стража в рецепте, чтобы узнать, как его получить.","Comece com 16 guardiões e descubra 24 de grau 2 e 7 de grau 3. Selecione um ingrediente para ver sua receita.","Beginne mit 16 Wächtern. Entdecke 24 auf Stufe 2 und 7 auf Stufe 3. Wähle eine Zutat, um ihr Rezept zu sehen.","Partez de 16 gardiens et découvrez les 24 du niveau 2 et les 7 du niveau 3. Sélectionnez un ingrédient pour voir sa recette.","Empieza con 16 guardianes y descubre 24 de nivel 2 y 7 de nivel 3. Elige un ingrediente para ver su receta.","Parti da 16 guardiani e scoprine 24 di grado 2 e 7 di grado 3. Seleziona un ingrediente per vederne la ricetta."],
  "features": ["매번 달라지는 수호의 길","A new defense every time","每一局都有新战法","戦いのたびに変わる守り方","每局都有新戰法","Mỗi trận một chiến thuật","Каждый раз новая тактика","Uma defesa diferente a cada partida","Immer eine neue Taktik","À chaque partie sa stratégie","Una estrategia para cada partida","Una strategia per ogni partita"],
  "scenes": ["전장의 풍경과 소리","Sights and sounds","战场风光与乐曲","戦場の風景と音色","戰場風光與樂曲","Cảnh sắc và âm nhạc","Пейзажи и музыка","Paisagens e melodias","Schauplätze und Musik","Paysages et mélodies","Paisajes y melodías","Paesaggi e melodie"],
  "navMonster": ["몬스터","Monsters","怪物","モンスター","怪物","Quái vật","Монстры","Monstros","Monster","Monstres","Monstruos","Mostri"],
  "navItems": ["아이템","Items","道具","アイテム","道具","Vật phẩm","Предметы","Itens","Ausrüstung","Objets","Objetos","Oggetti"],
  "foes": ["밤길을 뒤덮는 귀신들","Ghosts on the night road","夜路上的鬼怪","夜道を埋める鬼たち","佔據夜路的鬼怪","Ma quỷ trên đường đêm","Призраки ночных дорог","Fantasmas na estrada","Geister der Nacht","Les spectres de la nuit","Fantasmas del camino","Spiriti della notte"],
  "foeLead": ["어둠 속에서 다가오는 여덟 귀신의 습성과 약점을 살펴보세요.","Meet the eight foes that haunt the road. Each has a trick and a weakness.","八种鬼怪趁夜来袭，摸清它们的招数和弱点吧。","闇に紛れて現れる8種類の鬼たち。その習性と弱点を探りましょう。","八種鬼怪乘夜來襲，找出牠們的招式與弱點。","Tìm hiểu mánh khóe và điểm yếu của tám kẻ địch.","Узнайте повадки и слабости восьми ночных врагов.","Descubra os truques e as fraquezas dos oito inimigos.","Lerne die Tricks und Schwächen der acht Gegner kennen.","Découvrez les ruses et les faiblesses des huit adversaires.","Descubre las tretas y debilidades de los ocho enemigos.","Scopri trucchi e punti deboli degli otto nemici."],
  "arms": ["기본 무예 저항","Base Arms resistance","基础武艺抗性","基本武芸耐性","基礎武藝抗性","Kháng Võ cơ bản","Защита от оружия","Resistência a armas","Waffenresistenz","Résistance aux armes","Resistencia a armas","Resistenza alle armi"],
  "arts": ["기본 도술 저항","Base Arts resistance","基础道术抗性","基本道術耐性","基礎道術抗性","Kháng Phép cơ bản","Защита от магии","Resistência à magia","Magieresistenz","Résistance à la magie","Resistencia a magia","Resistenza alla magia"],
  "gear": ["수호령의 장비","Gear for your guardians","守护灵的装备","守護霊の装備","守護靈的裝備","Trang bị hộ vệ","Снаряжение стражей","Equipamento dos guardiões","Ausrüstung der Wächter","Équipement des gardiens","Equipo de los guardianes","Equipaggiamento dei guardiani"],
  "gearLead": ["수호령 하나에 장비 두 개를 착용할 수 있습니다. 가방 속 0강 장비를 둘씩 조합해 전설 장비를 완성해 보세요.","Each guardian can wear two items. Combine pairs of unenhanced items in your bag to craft legendary gear.","每位守护灵可穿戴两件装备。将背包中未强化的装备两两合成，打造传说装备。","守護霊は装備を2つまで身に着けられます。袋の中の未強化の装備を2つずつ合成し、伝説の装備を作りましょう。","每位守護靈可裝備兩件道具。將背包中未強化的裝備兩兩合成，打造傳說裝備。","Mỗi hộ vệ mang hai món. Ghép từng cặp trang bị chưa nâng cấp trong túi để tạo đồ huyền thoại.","Страж может носить два предмета. Объединяйте неулучшенные предметы в сумке попарно, чтобы создать легендарное снаряжение.","Cada guardião usa dois itens. Combine pares de itens sem melhorias na bolsa para criar equipamento lendário.","Jeder Wächter trägt zwei Gegenstände. Kombiniere je zwei unverstärkte Stücke aus dem Beutel zu legendärer Ausrüstung.","Chaque gardien porte deux objets. Combinez deux objets non améliorés du sac pour progresser vers un équipement légendaire.","Cada guardián lleva dos objetos. Combina por parejas los objetos sin mejorar de la bolsa para forjar equipo legendario.","Ogni guardiano porta due oggetti. Combina a coppie gli oggetti non potenziati nella borsa per creare equipaggiamento leggendario."],
  "break": ["공격 유형이 맞으면 직접 타격으로 2초간 적의 해당 저항을 {n}%p 낮춥니다.","With a matching attack type, direct hits reduce that resistance by {n} percentage points for 2 seconds.","攻击类型匹配时，直接命中可使敌人对应抗性降低{n}个百分点，持续2秒。","攻撃タイプが合うと、直接攻撃で敵の該当耐性を2秒間、{n}ポイント下げます。","類型相符時，直接命中使對應抗性降低{n}個百分點，持續2秒。","Đúng loại, đòn đánh trực tiếp giảm {n} điểm phần trăm kháng tương ứng trong 2 giây.","Если тип совпадает, прямой удар на 2 с снижает эту защиту на {n} п. п.","Com o tipo certo, golpes diretos reduzem a resistência em {n} pontos percentuais por 2 s.","Bei passendem Typ senken direkte Treffer die Resistenz für 2 s um {n} Prozentpunkte.","Si le type correspond, les coups directs réduisent cette résistance de {n} points pendant 2 s.","Si el tipo coincide, los golpes directos reducen esa resistencia en {n} puntos porcentuales durante 2 s.","Se il tipo coincide, i colpi diretti riducono la resistenza di {n} punti percentuali per 2 s."],
  "needs": ["조합 재료","Ingredients","合成材料","合成素材","合成材料","Nguyên liệu","Материалы","Materiais","Zutaten","Matériaux","Materiales","Materiali"],
  "makes": ["조합 결과","Crafts into","可合成","合成先","可合成","Ghép thành","Результат","Resultado","Ergebnis","Résultat","Resultado","Risultato"],
  "upgrade": ["강화","Enhancement","强化","強化","強化","Nâng cấp","Улучшение","Melhoria","Verstärkung","Amélioration","Mejora","Potenziamento"],
  "pendantHint": ["수호석과 장비 파편으로 최대 +5까지 강화할 수 있습니다.","Spend Wardstones and Gear Shards to enhance this item up to +5.","消耗守护石和装备碎片，最高可强化至+5。","守護石と装備の欠片で最大+5まで強化できます。","消耗守護石與裝備碎片，最高可強化至+5。","Dùng đá hộ mệnh và mảnh trang bị để nâng đến +5.","Камни и осколки позволяют улучшить предмет до +5.","Use pedras e fragmentos para melhorar até +5.","Mit Steinen und Splittern bis +5 verstärken.","Utilisez pierres et éclats pour atteindre +5.","Usa piedras y fragmentos para mejorar hasta +5.","Usa pietre e frammenti per arrivare a +5."],
  "stage1": ["1~10회","Waves 1–10","第1至10波","第1〜10ウェーブ","第1至10波","Đợt 1–10","Волны 1–10","Ondas 1–10","Wellen 1–10","Vagues 1–10","Oleadas 1–10","Ondate 1–10"],
  "stage2": ["11~20회","Waves 11–20","第11至20波","第11〜20ウェーブ","第11至20波","Đợt 11–20","Волны 11–20","Ondas 11–20","Wellen 11–20","Vagues 11–20","Oleadas 11–20","Ondate 11–20"],
  "stage3": ["무한 체험 21~30회","Endless · 21–30","无尽体验 · 第21至30波","無限体験 · 第21〜30ウェーブ","無盡體驗 · 第21至30波","Vô tận · 21–30","Без конца · 21–30","Infinito · 21–30","Endlos · 21–30","Infini · 21–30","Infinito · 21–30","Infinito · 21–30"],
  "sceneLead": ["구간마다 세 전장 중 한 곳이 펼쳐집니다. 아홉 전장의 길과 저마다 다른 우리 악기의 선율을 만나 보세요.","Each leg takes you to one of three battlefields. Explore all nine paths and listen to their Korean melodies.","每个阶段会随机进入三个战场之一。探访九处战场，聆听各自的韩国传统乐器旋律。","区間ごとに3つの戦場のうち1つが選ばれます。9つの道と、それぞれに響く韓国の伝統楽器の音色をお楽しみください。","每個階段會進入三個戰場之一。走訪九處戰場，聆聽各自的韓國傳統樂器旋律。","Mỗi chặng có ba chiến trường để chọn ngẫu nhiên. Khám phá chín con đường và giai điệu nhạc cụ Hàn Quốc.","На каждом этапе выпадает одна из трёх карт. Изучите все девять дорог и послушайте их корейские мелодии.","Cada etapa sorteia um de três cenários. Conheça os nove caminhos e ouça suas melodias coreanas.","Pro Abschnitt wird einer von drei Schauplätzen ausgelost. Erkunde alle neun Wege und höre ihre koreanischen Melodien.","Chaque étape propose un terrain parmi trois. Explorez les neuf chemins au son des instruments coréens.","En cada tramo te espera uno de tres escenarios. Explora los nueve caminos y escucha sus melodías coreanas.","Ogni tappa sorteggia uno dei tre scenari. Esplora tutti e nove i sentieri e ascolta le loro melodie coreane."],
  "menu": ["메뉴","Menu","菜单","メニュー","選單","Menu","Меню","Menu","Menü","Menu","Menú","Menu"],
  "language": ["언어","Language","语言","言語","語言","Ngôn ngữ","Язык","Idioma","Sprache","Langue","Idioma","Lingua"],
  "musicOn": ["배경음악 켜기","Play music","播放音乐","音楽を再生","播放音樂","Phát nhạc","Включить музыку","Tocar música","Musik starten","Écouter","Reproducir música","Avvia musica"],
  "musicOff": ["음악 정지","Stop music","停止音乐","音楽を停止","停止音樂","Dừng nhạc","Выключить музыку","Parar música","Musik stoppen","Arrêter la musique","Parar música","Ferma musica"],
  "audioError": ["음악을 재생할 수 없습니다.","Could not play the music.","音乐无法播放。","音楽を再生できません。","無法播放音樂。","Không thể phát nhạc.","Не удалось включить музыку.","Não foi possível tocar a música.","Musik nicht verfügbar.","Lecture impossible.","No se pudo reproducir la música.","Riproduzione non riuscita."],
  "prev": ["이전 전장","Previous field","上个战场","前の戦場","上個戰場","Trước","Предыдущая карта","Cenário anterior","Vorherige Karte","Terrain précédent","Escenario anterior","Scenario precedente"],
  "next": ["다음 전장","Next field","下个战场","次の戦場","下個戰場","Tiếp","Следующая карта","Próximo cenário","Nächste Karte","Terrain suivant","Escenario siguiente","Scenario successivo"],
  "zoom": ["크게 보기","Enlarge image","查看大图","拡大する","放大圖片","Phóng to","Увеличить","Ampliar","Vergrößern","Agrandir","Ampliar","Ingrandisci"],
  "close": ["닫기","Close","关闭","閉じる","關閉","Đóng","Закрыть","Fechar","Zu","Fermer","Cerrar","Chiudi"],
  "top": ["맨 위로","Back to top","回到顶部","ページ上部へ","回到頂端","Lên đầu","Наверх","Voltar ao topo","Nach oben","Haut de page","Volver arriba","Torna su"],
  "dist": ["사거리","Range","射程","射程","射程","Tầm","Радиус","Alcance","Reichweite","Portée","Alcance","Portata"],
  "unit": ["칸"," tiles","格","マス","格"," ô"," кл."," casas"," Felder"," cases"," casillas"," caselle"],
  "f0": ["다섯 번째는 내 선택","Your fifth summon","第五次由你选","5回目は自分で選ぶ","第五次由你選","Lần triệu hồi thứ năm","Пятый призыв","A quinta invocação","Der fünfte Ruf","La cinquième invocation","La quinta invocación","La quinta evocazione"],
  "d0": ["F로 수호령을 부르세요. 다섯 번째마다 16종 중 하나를 고릅니다. 첫 추천 카드에는 지금 가진 수호령과 만들 수 있는 조합이 보입니다.","Press F to summon. Every fifth time, choose from all 16 guardians. The first suggestions show what you can make with the team you already have.","按 F 召唤。每第五次可从16种守护灵中任选其一。首次推荐会展示与现有队伍可完成的合成。","Fで召喚。5回ごとに16体から1体を選べます。最初のおすすめには、今の仲間と合成できる守護霊が表示されます。","按 F 召喚。每第五次可從16種守護靈中任選一種。首次推薦會顯示與現有隊伍可完成的合成。","Nhấn F để triệu hồi. Cứ mỗi 5 lần, bạn được chọn 1 trong 16 hộ vệ. Gợi ý đầu tiên cho biết bạn có thể ghép gì với đội hiện tại.","Нажмите F для призыва. Каждый пятый раз выбирайте из 16 стражей. Первые подсказки покажут, кого можно создать с вашим отрядом.","Use F para invocar. A cada cinco invocações, escolha entre 16 guardiões. As primeiras sugestões mostram as combinações possíveis com sua equipe.","Rufe mit F einen Wächter. Bei jedem fünften Ruf wählst du aus 16 Wächtern. Die ersten Vorschläge zeigen, welche Kombinationen zu deinem Team passen.","Appuyez sur F pour invoquer. Une fois sur cinq, choisissez parmi 16 gardiens. Les premières suggestions indiquent les fusions possibles avec votre équipe.","Pulsa F para invocar. Cada cinco invocaciones, elige entre 16 guardianes. Las primeras sugerencias muestran qué puedes crear con tu equipo.","Premi F per evocare. Ogni cinque evocazioni scegli tra 16 guardiani. I primi suggerimenti mostrano le fusioni possibili con la tua squadra."],
  "f1": ["별을 올릴까, 조합할까?","Promote or fuse?","升星还是合成？","昇格か、合成か","升星還是合成？","Tăng sao hay ghép?","Повысить или объединить?","Promover ou combinar?","Aufwerten oder fusionieren?","Promotion ou fusion ?","¿Ascender o fusionar?","Promozione o fusione?"],
  "d1": ["같은 별의 동일한 수호령 셋은 승급에, 서로 다른 1성 둘은 조합에 씁니다. C를 눌러 사라질 시너지를 확인하고, 첫 조합 뒤에는 3단계 목표를 추적하세요.","Promote three identical guardians with the same stars, or fuse two different one-star guardians. Press C to check lost synergies. After your first fusion, track a tier 3 goal.","三只同星同种守护灵可升星，两只不同的1星守护灵可按配方合成。按 C 查看会失去的羁绊，首次合成后可追踪3阶目标。","同じ星の同じ守護霊3体で昇格、異なる星1の2体で合成します。Cで失う相乗効果を確認し、初合成後は3段階の目標を追跡しましょう。","三隻同星同種守護靈可升星，兩隻不同的1星守護靈可依配方合成。按 C 查看會失去的羈絆，首次合成後可追蹤3階目標。","Tăng sao bằng 3 hộ vệ giống hệt nhau cùng số sao, hoặc ghép 2 hộ vệ 1 sao khác nhau. Nhấn C để xem cộng hưởng sẽ mất. Sau lần ghép đầu, hãy theo dõi mục tiêu bậc 3.","Три одинаковых стража с равным числом звёзд дают повышение. Двух разных с одной звездой можно объединить. Клавиша C покажет потерю синергий. После первого слияния выберите цель уровня 3.","Promova três iguais com as mesmas estrelas ou combine dois diferentes de uma estrela. Use C para conferir as sinergias que perderá. Após a primeira fusão, acompanhe uma meta de grau 3.","Drei gleiche Wächter mit gleicher Sternzahl steigen auf. Zwei verschiedene mit je einem Stern können fusionieren. Prüfe mit C, welche Synergien wegfallen. Verfolge danach ein Ziel der Stufe 3.","Promouvez trois gardiens identiques de même rang ou fusionnez deux gardiens différents à une étoile. Vérifiez les synergies perdues avec C. Après la première fusion, suivez un objectif de niveau 3.","Asciende a tres iguales con las mismas estrellas o fusiona dos distintos de una estrella. Pulsa C para ver qué sinergias perderás. Tras la primera fusión, sigue un objetivo de nivel 3.","Promuovi tre guardiani identici con le stesse stelle o fondine due diversi da una stella. Con C vedi le sinergie perse. Dopo la prima fusione, segui un obiettivo di grado 3."],
  "f2": ["열 번의 방어, 새로운 전장","A new map every ten waves","每十波更换战场","10ウェーブごとに次の戦場へ","每十波更換戰場","Đổi bản đồ sau mười đợt","Новая карта каждые 10 волн","Novo mapa a cada 10 ondas","Alle 10 Wellen eine neue Karte","Nouveau terrain toutes les 10 vagues","Nuevo mapa cada 10 oleadas","Nuova mappa ogni 10 ondate"],
  "d2": ["열 번째 웨이브마다 보스가 길을 나섭니다. 다음 전장에 들어서면 달라진 길과 지형 효과를 살펴보고, 전투가 시작되기 전에 수호령을 다시 배치하세요.","A boss leads every tenth wave. On the next map, read the new route and its terrain effects, then reposition your guardians for free before the fight.","每十波都有首领来袭。转入下一处战场后，先观察路线与地形效果，再于开战前免费调整守护灵的位置。","10ウェーブごとにボスが登場。次の戦場に進んだら新しい道と地形効果を確かめ、開戦前に守護霊を無料で配置し直しましょう。","每十波會有首領來襲。轉入新戰場後，觀察路線及地形效果，再於開戰前重新部署守護靈。","Trùm xuất hiện mỗi mười đợt. Xem địa hình và bố trí lại hộ vệ khi chuyển bản đồ.","Каждую десятую волну приходит босс. На новой карте изучите путь и расставьте стражей заново.","Um chefe aparece a cada dez ondas. Estude o próximo terreno e reposicione seus guardiões antes do combate.","In jeder zehnten Welle erscheint ein Boss. Prüfe danach Weg und Gelände und stelle die Wächter neu auf.","Un boss arrive toutes les dix vagues. Étudiez le nouveau terrain et replacez vos gardiens avant le combat.","Cada diez oleadas llega un jefe. Estudia la nueva ruta y recoloca a tus guardianes antes de luchar.","Ogni dieci ondate arriva un boss. Studia il terreno e riposiziona i guardiani prima della battaglia."],
  "q0": ["언제 어디에서 플레이할 수 있나요?","Where and when can I play?","游戏何时推出？支持哪些平台？","いつ、どこで遊べますか？","何時可以玩？支援哪些平台？","Khi nào và trên nền tảng nào?","Когда и где выйдет игра?","Quando e onde posso jogar?","Wann und wo erscheint das Spiel?","Quand et où pourrai-je jouer ?","¿Cuándo y dónde podré jugar?","Quando e dove potrò giocare?"],
  "a0": ["Windows PC용으로 개발 중이며 Steam에서 출시할 예정입니다. 데모 공개일과 정식 출시일은 아직 정해지지 않았습니다.","Hanji Moon: A Hundred Ghosts is in development for Windows PC on Steam. Dates for the public demo and full release have not been announced.","游戏正在为 Windows PC 开发，计划在 Steam 发布。试玩版和正式版的发布日期尚未确定。","Windows PC向けに開発中で、Steamで発売予定です。体験版の公開日と正式発売日は未定です。","預計在 Steam 推出 Windows PC 版。試玩版與正式版日期尚未確定。","Game sẽ có trên Steam cho Windows PC. Chưa ấn định ngày ra mắt bản chơi thử hay bản chính thức.","Игра выйдет в Steam для Windows. Даты выхода демоверсии и полной игры пока не определены.","O jogo chegará ao Steam para Windows. As datas da demo e do lançamento ainda não foram definidas.","Das Spiel erscheint auf Steam für Windows. Termine für Demo und Vollversion stehen noch nicht fest.","Le jeu sortira sur Steam pour Windows. Les dates de la démo et de la sortie restent à définir.","El juego llegará a Steam para Windows. La demo y la versión completa aún no tienen fecha.","Il gioco arriverà su Steam per Windows. Non sono ancora state fissate date per la demo o la versione completa."],
  "q1": ["데모에는 어떤 콘텐츠가 있나요?","What’s in the demo?","试玩版包含哪些内容？","体験版では何が遊べますか？","試玩版可玩哪些內容？","Bản thử có gì?","Что есть в демоверсии?","O que há na demo?","Was bietet die Demo?","Que propose la démo ?","¿Qué incluye la demo?","Cosa offre la demo?"],
  "a1": ["수습 방어와 주간 도전, LAN 협동은 20웨이브를 막으면 30웨이브까지 더 도전할 수 있습니다. 보스 연전과 한정 보급은 20웨이브에서 끝납니다. 진행과 기록은 이 PC에 저장됩니다.","In standard, weekly and LAN co-op runs, clear wave 20 to choose whether to continue to wave 30. Boss Rush and Rations end at wave 20. Progress and records stay on your PC.","普通防守、每周挑战和局域网合作通关第20波后，可选择继续至第30波。首领连战和限量补给在第20波结束。进度和纪录保存在本机。","通常防衛・週間挑戦・LAN協力は20ウェーブ突破後、30まで続けられます。ボス連戦と限定補給は20で終了。進行状況と記録はPCに保存されます。","一般防守、每週挑戰和區域網路合作通過第20波後，可選擇繼續至第30波。首領連戰和限量補給在第20波結束。進度和紀錄存於本機。","Phòng thủ thường, thử thách tuần và co-op LAN cho phép chơi tiếp từ đợt 20 đến 30. Liên chiến trùm và Tiếp tế hạn chế kết thúc ở đợt 20. Tiến trình và kỷ lục được lưu trên máy.","В обычной защите, вызове недели и игре по LAN после 20 волн можно продолжить до 30-й. Череда боссов и Скудный запас заканчиваются на 20-й волне. Прогресс и рекорды хранятся на ПК.","Na defesa normal, no desafio semanal e no modo LAN, você pode seguir da onda 20 até a 30. Série de chefes e Provisões terminam na 20. Progresso e recordes ficam no PC.","Im Standardspiel, in der Wochenaufgabe und im LAN-Koop kannst du nach Welle 20 bis Welle 30 weiterspielen. Bossserie und Knapper Vorrat enden nach 20 Wellen. Dein Fortschritt und deine Rekorde bleiben auf dem PC.","En défense classique, en défi hebdomadaire et en coop LAN, vous pouvez poursuivre après la vague 20 jusqu’à la vague 30. Ruée des boss et Rations se terminent à la vague 20. Votre progression et vos records restent sur votre PC.","En defensa normal, reto semanal y cooperativo LAN puedes seguir de la oleada 20 a la 30. Cadena de jefes y Suministros terminan en la 20. El progreso y los récords se guardan en tu PC.","Nella difesa normale, nella sfida settimanale e in cooperativa LAN puoi proseguire dall’ondata 20 alla 30. Serie di boss e Scorte limitate finiscono alla 20. Progressi e record restano sul PC."],
  "q2": ["친구와 함께 할 수 있나요?","Can I play with a friend?","能和朋友一起玩吗？","友達と一緒に遊べますか？","可以和朋友一起玩嗎？","Có thể chơi cùng bạn bè không?","Можно играть с другом?","Posso jogar com amigos?","Gibt es einen Koop-Modus?","Puis-je jouer à deux ?","¿Puedo jugar con otra persona?","Si può giocare in due?"],
  "a2": ["혼자서는 오프라인으로 플레이할 수 있습니다. 데모의 2인 협동은 같은 로컬 네트워크의 PC 두 대를 사용합니다. 수호대장은 편성과 장비를, 진법사는 수호진의 위치와 기술을 맡습니다. 두 PC 모두 데모 0.20.20을 사용하세요.","Play solo offline or join a friend on two PCs on the same local network. In the demo, the captain manages the team and gear while the strategist positions wards and casts spells. Use demo 0.20.20 on both PCs.","可以离线单人游玩。试玩版支持同一局域网内两台电脑进行双人合作。队长负责阵容和装备，阵法师负责布阵和施法。 两台电脑都请使用试玩版0.20.20。","ソロはオフラインで遊べます。体験版の2人協力では同じLAN上のPCを2台使い、隊長が編成と装備を、陣法師が陣の配置と技を担当します。 両方のPCで体験版0.20.20を使用してください。","可離線單人遊玩，也可用同一區域網路上的兩台電腦合作。隊長管理陣容與裝備，陣法師布陣施法。 兩台電腦都請使用試玩版0.20.20。","Chơi đơn ngoại tuyến hoặc chơi đôi trên hai PC cùng mạng LAN. Đội trưởng quản lý đội và trang bị, quân sư bố trí trận pháp và dùng phép. Dùng bản 0.20.20 trên cả hai máy.","Играйте в одиночку без сети или вдвоём на двух ПК в одной локальной сети. Командир отвечает за отряд и снаряжение, стратег ставит печати и колдует. На обоих ПК нужна демоверсия 0.20.20.","Jogue offline ou em dupla com dois PCs na mesma rede local. O capitão cuida do grupo e dos itens, e o estrategista posiciona proteções e usa magia. Use a demo 0.20.20 nos dois PCs.","Spiele offline allein oder zu zweit mit zwei PCs im selben LAN. Der Hauptmann verwaltet Truppe und Ausrüstung, der Stratege setzt Schutzzeichen und Zauber ein. Beide PCs benötigen Demo 0.20.20.","Jouez seul hors ligne ou à deux sur deux PC en réseau local. Le capitaine gère l’équipe et les objets, le stratège place les sceaux et lance des sorts. Utilisez la démo 0.20.20 sur les deux PC.","Juega sin conexión o en dos PC en la misma red local. El capitán gestiona el grupo y el equipo, mientras el estratega coloca sellos y lanza hechizos. Usa la demo 0.20.20 en ambos PC.","Gioca offline o su due PC nella stessa rete locale. Il capitano gestisce squadra e oggetti, lo stratega piazza sigilli e lancia incantesimi. Usa la demo 0.20.20 su entrambi i PC."],
  "q3": ["어떤 언어를 지원하나요?","Which languages are supported?","支持哪些语言？","対応言語は何ですか？","支援哪些語言？","Hỗ trợ ngôn ngữ nào?","Какие языки доступны?","Quais idiomas estão disponíveis?","Welche Sprachen gibt es?","Quelles langues sont disponibles ?","¿Qué idiomas hay disponibles?","Quali lingue sono disponibili?"],
  "a3": ["데모 0.20.20은 한국어, 영어, 중국어 간체·번체, 일본어, 베트남어, 러시아어, 브라질 포르투갈어, 독일어, 프랑스어, 스페인어, 이탈리아어를 지원합니다. 첫 화면에서 F2를 누르고 언어를 선택하세요. 다음 실행에도 설정이 유지됩니다. 협동 모드에서는 각자 방에 입장하기 전에 선택할 수 있습니다.","Demo 0.20.20 supports Korean, English, Simplified and Traditional Chinese, Japanese, Vietnamese, Russian, Brazilian Portuguese, German, French, Spanish and Italian. Press F2 on the title screen to choose a language. The game remembers your choice. In co-op, each player can choose before joining the room.","试玩版 0.20.20 支持韩语、英语、简体中文、繁体中文、日语、越南语、俄语、巴西葡萄牙语、德语、法语、西班牙语和意大利语。在标题画面按 F2 选择语言，游戏会记住你的选择。合作时，双方可在加入房间前分别设置语言。","体験版 0.20.20 は韓国語、英語、中国語（簡体字・繁体字）、日本語、ベトナム語、ロシア語、ポルトガル語（ブラジル）、ドイツ語、フランス語、スペイン語、イタリア語に対応しています。タイトル画面で F2 を押して言語を選ぶと、次回も設定が保持されます。協力プレイでは入室前に各自で選べます。","試玩版 0.20.20 支援韓文、英文、簡體中文、繁體中文、日文、越南文、俄文、巴西葡萄牙文、德文、法文、西班牙文和義大利文。在標題畫面按 F2 選擇語言，遊戲會記住你的選擇。合作時，雙方可在加入房間前各自設定語言。","Bản chơi thử 0.20.20 hỗ trợ tiếng Hàn, Anh, Trung giản thể và phồn thể, Nhật, Việt, Nga, Bồ Đào Nha (Brazil), Đức, Pháp, Tây Ban Nha và Ý. Nhấn F2 ở màn hình chính để chọn ngôn ngữ. Trò chơi sẽ ghi nhớ lựa chọn này. Khi chơi hợp tác, mỗi người có thể chọn riêng trước khi vào phòng.","Демо 0.20.20 доступно на корейском, английском, китайском (упрощённое и традиционное письмо), японском, вьетнамском, русском, бразильском португальском, немецком, французском, испанском и итальянском языках. Нажмите F2 на титульном экране. Игра запомнит ваш выбор. В совместной игре каждый выбирает язык до входа в комнату.","A demo 0.20.20 está disponível em coreano, inglês, chinês simplificado e tradicional, japonês, vietnamita, russo, português do Brasil, alemão, francês, espanhol e italiano. Pressione F2 na tela inicial para escolher o idioma. O jogo salva sua escolha. No modo cooperativo, cada pessoa pode escolher antes de entrar na sala.","Die Demo 0.20.20 unterstützt Koreanisch, Englisch, Chinesisch (vereinfacht und traditionell), Japanisch, Vietnamesisch, Russisch, brasilianisches Portugiesisch, Deutsch, Französisch, Spanisch und Italienisch. Drücke im Titelbild F2, um die Sprache auszuwählen. Das Spiel speichert deine Wahl. Im Koop-Modus wählt ihr die Sprache jeweils vor dem Beitritt zum Raum.","La démo 0.20.20 est disponible en coréen, anglais, chinois simplifié et traditionnel, japonais, vietnamien, russe, portugais du Brésil, allemand, français, espagnol et italien. Appuyez sur F2 à l’écran titre pour choisir votre langue. Le jeu mémorise votre choix. En coopération, chaque joueur peut choisir sa langue avant de rejoindre le salon.","La demo 0.20.20 está disponible en coreano, inglés, chino simplificado y tradicional, japonés, vietnamita, ruso, portugués de Brasil, alemán, francés, español e italiano. Pulsa F2 en la pantalla de título para elegir el idioma. El juego recuerda tu elección. En cooperativo, cada persona puede elegir su idioma antes de entrar en la sala.","La demo 0.20.20 è disponibile in coreano, inglese, cinese semplificato e tradizionale, giapponese, vietnamita, russo, portoghese brasiliano, tedesco, francese, spagnolo e italiano. Premi F2 nella schermata del titolo per scegliere la lingua. Il gioco ricorda la tua scelta. In cooperativa ogni giocatore può sceglierla prima di entrare nella stanza."],
  "title": ["한지문: 백귀막이","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts","Hanji Moon: A Hundred Ghosts"],
  "edition": ["데모 0.20.20","Demo 0.20.20","试玩版 0.20.20","体験版 0.20.20","試玩版 0.20.20","Bản chơi thử 0.20.20","Демо 0.20.20","Demo 0.20.20","Demo 0.20.20","Démo 0.20.20","Demo 0.20.20","Demo 0.20.20"],
  "blessings": ["신령의 가호","Blessings","神灵庇佑","神霊の加護","神靈庇佑","Phước lành","Благословения","Bênçãos","Segnungen","Bénédictions","Bendiciones","Benedizioni"],
  "players": ["LAN 협동","LAN co-op","局域网合作","LAN協力","區域網路合作","Co-op LAN","Игра по LAN","Cooperação em LAN","LAN-Koop","Coop en LAN","Cooperativo LAN","Cooperativa LAN"],
  "f3": ["보스에게 첫 서리 예약","Queue Frost for the boss","为首领预备霜阵","ボスに霜陣を予約","為首領預約霜陣","Đặt trước Băng cho trùm","Лёд для босса","Prepare Gelo para o chefe","Eis für den Boss","Préparer le Gel","Prepara Hielo para el jefe","Prepara Gelo per il boss"],
  "d3": ["LAN 협동에서 진법사는 보스 웨이브가 시작된 뒤 보스가 나오기 전에 Q를 누르세요. 등장 직후 서리진을 시전합니다. 다시 Q를 누르면 횟수를 쓰지 않고 취소합니다.","In LAN co-op, the strategist can press Q during a boss wave before the boss appears. Frost casts on arrival. Press Q again to cancel without spending a charge.","局域网合作时，阵法师可在首领波开始后、首领登场前按 Q。首领出现时会施放霜阵。再按 Q 可取消，不消耗次数。","LAN協力ではボスのウェーブ開始後、登場前に陣術師がQを押すと、登場直後に霜陣を使います。もう一度Qで回数を消費せずに解除できます。","區域網路合作時，陣法師可在首領波開始後、首領登場前按 Q。首領出現時會施放霜陣。再按 Q 可取消，不消耗次數。","Trong co-op LAN, người điều khiển trận pháp nhấn Q khi đợt trùm bắt đầu, trước khi trùm xuất hiện. Băng sẽ được tung khi trùm đến. Nhấn Q lần nữa để hủy mà không mất lượt.","В игре по LAN тактик может нажать Q после начала волны, пока босс ещё не появился. Лёд сработает при появлении босса. Повторное нажатие Q отменяет приказ без расхода заряда.","No modo LAN, o estrategista pode apertar Q no início da onda, antes de o chefe aparecer. Gelo será lançado assim que ele chegar. Aperte Q de novo para cancelar sem gastar uma carga.","Im LAN-Koop drückt der Stratege in der Bosswelle Q, bevor der Boss erscheint. Bei dessen Ankunft wird Eis gewirkt. Erneutes Drücken bricht den Auftrag ab und spart die Ladung.","En coop LAN, le stratège peut appuyer sur Q pendant la vague du boss, avant son arrivée. Le Gel sera lancé dès son apparition. Appuyez de nouveau sur Q pour annuler sans dépenser de charge.","En cooperativo LAN, el estratega puede pulsar Q al empezar la oleada del jefe, antes de que aparezca. Hielo se lanzará en cuanto llegue. Pulsa Q otra vez para cancelar sin gastar una carga.","In cooperativa LAN, lo stratega può premere Q durante l’ondata del boss, prima che appaia. Gelo verrà lanciato al suo arrivo. Premi di nuovo Q per annullare senza consumare cariche."],
  "q4": ["4·5단계 수호령도 쓸 수 있나요?","Can I play with tier 4 and 5 guardians?","能使用4阶和5阶守护灵吗？","4・5段階の守護霊も使えますか？","能使用4階和5階守護靈嗎？","Có thể dùng hộ vệ bậc 4 và 5 không?","Можно ли играть со стражами 4-го и 5-го уровней?","Posso jogar com guardiões de grau 4 e 5?","Kann ich mit Wächtern der Stufen 4 und 5 spielen?","Puis-je jouer avec les gardiens de niveaux 4 et 5 ?","¿Puedo usar guardianes de nivel 4 y 5?","Posso usare i guardiani di grado 4 e 5?"],
  "a4": ["모든 데모 모드에서 3단계까지 플레이할 수 있습니다. 첫 화면이나 완주 후 얼리 액세스 미리보기에서 4·5단계 조합 예시와 5단계 전투 장면을 살펴보세요.","All demo modes go up to tier 3. Open the Early Access preview from the title screen or after a clear to see tier 4 and 5 recipes and tier 5 guardians in battle.","试玩版所有模式最高可用3阶。在标题画面或通关后打开抢先体验预览，查看4阶和5阶合成示例及5阶战斗演示。","体験版は全モードで3段階までです。タイトル画面またはクリア後の早期アクセスプレビューで、4・5段階の合成例と5段階の戦闘を見られます。","試玩版所有模式最高可用3階。在標題畫面或通關後開啟搶先體驗預覽，可查看4階和5階合成範例及5階戰鬥演示。","Mọi chế độ chơi thử đều giới hạn ở bậc 3. Mở bản xem trước truy cập sớm ở màn hình đầu hoặc sau khi thắng để xem cách ghép bậc 4 và 5 cùng trận đánh bậc 5.","Во всех режимах демо доступны стражи до 3-го уровня. В главном меню или после победы откройте обзор раннего доступа, чтобы увидеть рецепты 4-го и 5-го уровней и бой стражей 5-го уровня.","Todos os modos da demo vão até o grau 3. Na tela inicial ou após vencer, abra a prévia do acesso antecipado para ver receitas dos graus 4 e 5 e guardiões de grau 5 em combate.","Alle Demomodi gehen bis Stufe 3. Die Early-Access-Vorschau im Hauptmenü oder nach einem Sieg zeigt Rezepte der Stufen 4 und 5 und Wächter der Stufe 5 im Kampf.","Tous les modes de la démo vont jusqu’au niveau 3. Depuis l’écran titre ou après une victoire, ouvrez l’aperçu de l’accès anticipé pour voir des recettes de niveaux 4 et 5 et des combats de niveau 5.","Todos los modos de la demo llegan hasta el nivel 3. Abre la vista previa del acceso anticipado en la pantalla inicial o tras ganar para ver recetas de nivel 4 y 5 y combates de nivel 5.","Tutte le modalità della demo arrivano al grado 3. Apri l’anteprima dell’accesso anticipato dal menu iniziale o dopo una vittoria per vedere ricette di grado 4 e 5 e combattimenti di grado 5."],
  "film": ["전장 9곳의 플레이 장면을 모은 영상입니다.","A montage of gameplay from all nine battlefields.","九处战场的实机片段合集。","9つの戦場のプレイ映像をまとめています。","九處戰場的實機片段合集。","Tổng hợp cảnh chơi ở chín chiến trường.","Подборка игровых сцен с девяти карт.","Cenas de jogo dos nove campos de batalha.","Spielszenen aus allen neun Schlachtfeldern.","Extraits de jeu sur les neuf champs de bataille.","Escenas de juego de los nueve campos de batalla.","Scene di gioco dai nove campi di battaglia."],
  "tier1": ["1단계","Tier 1","1阶","1段階","1階","Bậc 1","Ур. 1","Grau 1","Stufe 1","Niv. 1","Nivel 1","Grado 1"],
  "tier2": ["2단계","Tier 2","2阶","2段階","2階","Bậc 2","Ур. 2","Grau 2","Stufe 2","Niv. 2","Nivel 2","Grado 2"],
  "tier3": ["3단계","Tier 3","3阶","3段階","3階","Bậc 3","Ур. 3","Grau 3","Stufe 3","Niv. 3","Nivel 3","Grado 3"],
  "artsSchool": ["도술","Arts","道术","道術","道術","Phép","Магия","Magia","Magie","Magie","Magia","Magia"],
  "armsSchool": ["무예","Arms","武艺","武芸","武藝","Võ","Бой","Armas","Waffen","Armes","Armas","Armi"],
  "maps": ["전장","Maps","战场","戦場","戰場","Bản đồ","Карты","Mapas","Karten","Cartes","Mapas","Mappe"]
};
const spirits = [
  {"art":"dragon","name":["청룡","Azure Dragon","青龙","青龍","青龍","Thanh Long","Лазурный дракон","Dragão Azul","Blauer Drache","Dragon azur","Dragón azul","Drago azzurro"],"tier":1,"school":1,"range":3.4,"story":["푸른 물결이 목표를 넘어 주변의 적 둘까지 덮칩니다. 귀신들이 한데 모이는 굽이에서 힘을 발휘합니다.","A blue wave surges past its target to strike two more foes. Place the dragon at a bend where ghosts gather.","青色波浪越过目标，波及周围两个敌人。在鬼群聚集的弯道上大显身手。","青い波が標的の周りの敵2体も襲います。鬼が集まる曲がり角で真価を発揮します。","水波穿過目標，再擊中兩名敵人。適合守在彎道。","Sóng xuyên mục tiêu, đánh thêm hai địch. Đặt ở khúc cua.","Волна бьёт ещё двух врагов за целью. Поставьте дракона у поворота.","A onda atinge mais dois inimigos atrás do alvo. Posicione o dragão na curva.","Die Welle trifft zwei weitere Gegner hinter dem Ziel. Ideal für Kurven.","La vague frappe deux autres ennemis derrière la cible. Placez le dragon dans un virage.","La ola alcanza a dos enemigos más tras el objetivo. Coloca al dragón en una curva.","L’onda colpisce altri due nemici dietro il bersaglio. Posiziona il drago in curva."],"recipes":[]},
  {"art":"haechi","name":["해치","Haechi","獬豸","ヘチ","獬豸","Haechi","Хэчхи","Haechi","Haechi","Haechi","Haechi","Haechi"],"tier":1,"school":0,"range":3,"story":["세 번째 발구름마다 적에게 표식을 남깁니다. 3초간 이어지는 표식에 맞춰 동료의 공격을 집중하세요.","Every third stomp marks its target for three seconds. Focus your allies’ attacks on the mark.","每第三次踏地会给敌人留下持续3秒的标记。让同伴瞄准标记集火吧。","3回に1回、踏みつけた敵に3秒間の印を残します。印を目がけて攻撃を集中させましょう。","每第三擊標記目標3秒，趁機集火。","Mỗi đòn thứ ba đánh dấu mục tiêu 3 giây. Hãy tập trung tấn công.","Каждый третий удар отмечает цель на 3 с. Сосредоточьте огонь на метке.","A cada três golpes, marca o alvo por 3 s. Concentre o ataque na marca.","Jeder dritte Treffer markiert das Ziel für 3 s. Bündle dort die Angriffe.","Chaque troisième coup marque la cible pendant 3 s. Concentrez vos tirs sur elle.","Cada tercer golpe marca al objetivo durante 3 s. Concentra el fuego en él.","Ogni terzo colpo marca il bersaglio per 3 s. Concentra il fuoco sul marchio."],"recipes":[]},
  {"art":"tiger","name":["백호","White Tiger","白虎","白虎","白虎","Bạch Hổ","Белый тигр","Tigre Branco","Weißer Tiger","Tigre blanc","Tigre blanco","Tigre bianca"],"tier":1,"school":0,"range":2.5,"story":["한 번 물면 놓지 않는 산의 맹수입니다. 같은 적을 연달아 할퀴면 피해가 15% 늘어납니다.","A relentless hunter. Consecutive strikes on the same foe deal 15% more damage.","紧咬猎物不放的猛兽。连续攻击同一敌人时，伤害提高15%。","一度狙った獲物は逃しません。同じ敵への連続攻撃はダメージが15%上がります。","連續攻擊同一目標，傷害增加15%。","Đánh liên tiếp cùng mục tiêu tăng 15% sát thương.","Повторные удары по одной цели наносят на 15% больше урона.","Golpes seguidos no mesmo alvo causam 15% mais dano.","Folgetreffer auf dasselbe Ziel verursachen 15% mehr Schaden.","Les coups successifs sur la même cible infligent 15% de dégâts en plus.","Los golpes seguidos al mismo objetivo infligen un 15% más de daño.","I colpi consecutivi sullo stesso bersaglio infliggono il 15% di danni in più."],"recipes":[]},
  {"art":"turtle","name":["현무","Black Tortoise","玄武","玄武","玄武","Huyền Vũ","Чёрная черепаха","Tartaruga Negra","Schwarze Schildkröte","Tortue noire","Tortuga negra","Tartaruga nera"],"tier":1,"school":1,"range":2.7,"story":["물살로 적의 발을 묶습니다. 1.5초 동안 이동 속도를 16% 낮춰 다른 수호령이 공격할 시간을 벌어줍니다.","A strong current slows enemies by 16% for 1.5 seconds, buying time for the other guardians to strike.","以水流牵制敌人，在1.5秒内使其减速16%，为其他守护灵争取攻击时间。","水流で敵の移動速度を1.5秒間16%下げ、仲間が攻撃する時間を稼ぎます。","激流使敵人減速16%，持續1.5秒。","Dòng nước làm chậm địch 16% trong 1,5 giây.","Поток замедляет врагов на 16% на 1,5 с.","A correnteza desacelera inimigos em 16% por 1,5 s.","Die Strömung bremst Gegner 1,5 s lang um 16%.","Le courant ralentit les ennemis de 16% pendant 1,5 s.","La corriente ralentiza a los enemigos un 16% durante 1,5 s.","La corrente rallenta i nemici del 16% per 1,5 s."],"recipes":[]},
  {"art":"dokkaebi","name":["도깨비 수호령","Goblin Guard","鬼怪守护灵","トッケビ","鬼怪守護靈","Dokkaebi","Токкэби","Dokkaebi","Dokkaebi","Dokkaebi","Dokkaebi","Dokkaebi"],"tier":1,"school":0,"range":2.3,"story":["묵직한 방망이를 휘두릅니다. 네 번째 공격마다 주위의 적 셋에게도 60%의 피해를 줍니다.","A mighty swing of the club deals 60% damage to three nearby foes every fourth hit.","挥动沉重的木棒，每第四击对周围三个敌人造成60%伤害。","重いこん棒を振り回し、4回に1回、周囲の敵3体にも60%のダメージを与えます。","每第四擊揮棒，對附近三名敵人各造成60%傷害。","Mỗi đòn thứ tư vung chùy, gây 60% sát thương lên từng địch trong ba địch gần đó.","Каждый четвёртый взмах дубины наносит по 60% урона трём врагам рядом.","A cada quatro golpes, a clava causa 60% de dano a cada um de três inimigos próximos.","Jeder vierte Keulenschlag trifft drei Gegner in der Nähe mit je 60% Schaden.","Chaque quatrième coup de massue inflige 60% de dégâts à chacun des trois ennemis proches.","Cada cuarto golpe de maza inflige un 60% de daño a cada uno de tres enemigos cercanos.","Ogni quarto colpo di clava infligge il 60% di danni a ciascuno di tre nemici vicini."],"recipes":[]},
  {"art":"post","name":["장승령","Totem Spirit","长栍灵","道祖柱の霊","長栍守護靈","Hồn Jangseung","Дух Чансына","Jangseung","Jangseung-Geist","Esprit du jangseung","Espíritu Jangseung","Spirito Jangseung"],"tier":1,"school":0,"range":2.6,"story":["마을 어귀에 뿌리내린 든든한 길목지기입니다. 적을 2.4초 동안 25% 느리게 만들어 걸음을 붙잡습니다.","A steadfast sentinel at the village gate. It slows enemies by 25% for 2.4 seconds.","扎根村口的可靠卫士，使敌人减速25%，持续2.4秒。","村の入口に立つ頼もしい番人。敵の移動速度を2.4秒間25%下げます。","在村口守望，使敵人減速25%，持續2.4秒。","Giữ cổng làng, làm chậm địch 25% trong 2,4 giây.","Охраняет вход в деревню и замедляет врагов на 25% на 2,4 с.","Protege a entrada e desacelera inimigos em 25% por 2,4 s.","Bewacht den Dorfeingang und bremst Gegner 2,4 s lang um 25%.","Garde l’entrée et ralentit les ennemis de 25% pendant 2,4 s.","Vigila la entrada y ralentiza a los enemigos un 25% durante 2,4 s.","Sorveglia l’ingresso e rallenta i nemici del 25% per 2,4 s."],"recipes":[]},
  {"art":"sotdae","name":["솟대령","Sotdae Spirit","神杆灵","ソッテの霊","神桿靈","Hồn Sotdae","Дух Соттэ","Sotdae","Sotdae-Geist","Esprit du sotdae","Espíritu Sotdae","Spirito Sotdae"],"tier":1,"school":1,"range":4.4,"story":["솟대 위의 새가 멀리 내다본 길을 동료에게 알려줍니다. 이웃한 수호령의 사거리가 0.3칸 늘어납니다.","A bird atop a tall pole watches the road, extending the range of adjacent guardians by 0.3 tiles.","神杆上的鸟儿眺望远方，使相邻守护灵的射程增加0.3格。","高い柱の上の鳥が道を見渡し、隣り合う守護霊の射程を0.3マス伸ばします。","桿頂的鳥使相鄰守護靈的射程增加0.3格。","Chim trên cột tăng 0,3 ô tầm đánh cho hộ vệ liền kề.","Птица на шесте увеличивает дальность соседей на 0,3 клетки.","A ave aumenta o alcance dos guardiões adjacentes em 0,3 casa.","Der Vogel auf dem Pfahl erhöht die Reichweite benachbarter Wächter um 0,3 Felder.","L’oiseau accroît la portée des gardiens adjacents de 0,3 case.","El ave aumenta el alcance de los guardianes vecinos en 0,3 casillas.","L’uccello aumenta la portata dei guardiani adiacenti di 0,3 caselle."],"recipes":[]},
  {"art":"toad","name":["두꺼비 도령","Toad Prince","蟾蜍公子","ヒキガエル若君","蟾蜍公子","Cậu Cóc","Принц-жаба","Príncipe Sapo","Krötenprinz","Prince Crapaud","Príncipe Sapo","Principe Rospo"],"tier":1,"school":0,"range":2.6,"story":["전장에 배치해 두면 웨이브를 막아낼 때마다 수호석 두 개를 더 챙겨줍니다. 다음 소환을 도와주는 복덩이입니다.","Keep this lucky toad on the field to earn two extra Wardstones per cleared wave for your next summon.","让这位福星留在战场上，每守住一波就能多得到两块守护石，用于下次召唤。","戦場に出しておくと、ウェーブを守るたびに守護石を2個余分にもらえます。次の召喚を助ける福の神です。","留在場上時，每守住一波多獲得兩顆守護石。","Khi có mặt trên sân, mỗi đợt thắng nhận thêm hai đá hộ mệnh.","Пока принц на поле, за каждую отбитую волну вы получаете ещё два камня.","Em campo, concede duas pedras extras por onda vencida.","Auf dem Feld gewährt er pro überstandener Welle zwei weitere Steine.","Sur le terrain, il accorde deux pierres de plus par vague repoussée.","En el campo, otorga dos piedras más por oleada superada.","In campo concede due pietre extra per ogni ondata superata."],"recipes":[]},
  {"art":"pine-spirit","name":["솔바람령","Pine Spirit","松风灵","松風の霊","松風靈","Hồn Thông","Дух сосны","Espírito do Pinho","Kieferngeist","Esprit du pin","Espíritu del pino","Spirito del pino"],"tier":1,"school":1,"range":4.1,"story":["3타마다 25% 추가타","Extra 25% hit every 3rd attack","每3击追加25%伤害","3撃ごとに25%追撃","每3擊追加25%傷害","Mỗi đòn thứ 3: +25%","Каждый 3-й удар: +25%","A cada 3 golpes: +25%","Jeder 3. Treffer: +25%","Chaque 3e coup: +25%","Cada 3 golpes: +25%","Ogni 3 colpi: +25%"],"recipes":[]},
  {"art":"bird","name":["주작","Vermilion Bird","朱雀","朱雀","朱雀","Chu Tước","Алая птица","Ave Vermelha","Roter Vogel","Oiseau vermillon","Ave bermellón","Uccello vermiglio"],"tier":1,"school":1,"range":3.2,"story":["세 번째 공격마다 불깃이 흩날립니다. 목표 주변의 적 셋에게 공격 피해의 80%를 각각 가합니다.","Every third attack scatters burning feathers, dealing 80% damage to each of three nearby foes.","每第三击都会撒下火羽，对目标周围三个敌人各造成80%伤害。","3回攻撃するたびに炎の羽が舞い、周囲の敵3体にそれぞれ80%のダメージを与えます。","每第三擊灑下火羽，對附近三名敵人各造成80%傷害。","Mỗi đòn thứ ba tung lông lửa, gây 80% sát thương cho từng địch trong ba địch gần đó.","Каждый третий удар наносит по 80% урона трём врагам рядом.","A cada três ataques, penas de fogo causam 80% de dano a cada um de três inimigos próximos.","Jeder dritte Angriff trifft drei Gegner in der Nähe mit je 80% Schaden.","À chaque troisième attaque, les plumes infligent 80% de dégâts à chacun des trois ennemis proches.","Cada tercer ataque inflige un 80% de daño a cada uno de tres enemigos cercanos.","Ogni terzo attacco infligge l’80% di danni a ciascuno di tre nemici vicini."],"recipes":[]},
  {"art":"imugi","name":["이무기","Imugi","螭龙","イムギ","螭龍","Imugi","Имуги","Imugi","Imugi","Imugi","Imugi","Imugi"],"tier":1,"school":0,"range":3.7,"story":["용이 되려는 이무기는 적을 쓰러뜨리며 힘을 키웁니다. 주 대상을 처치할 때마다 공격력이 2%씩, 다섯 번까지 오릅니다.","An aspiring dragon that gains 2% attack each time it finishes its primary target, stacking up to five times.","渴望化龙的螭龙，每次击杀主要目标时攻击力提高2%，最多叠加五次。","竜を目指すイムギ。主な標的を倒すたびに攻撃力が2%ずつ、最大5回まで上がります。","擊敗主要目標時攻擊力提升2%，最多疊加五次。","Hạ mục tiêu chính tăng 2% công, cộng dồn tối đa năm lần.","За убийство основной цели получает +2% к атаке, до пяти раз.","Cada alvo principal abatido concede +2% de ataque, até cinco vezes.","Jedes besiegte Hauptziel gewährt +2% Angriff, bis zu fünfmal.","Chaque cible principale vaincue augmente l’attaque de 2%, jusqu’à cinq fois.","Cada blanco principal abatido otorga un 2% de ataque, hasta cinco veces.","Ogni bersaglio principale eliminato aumenta l’attacco del 2%, fino a cinque volte."],"recipes":[]},
  {"art":"fox","name":["구미호 수호령","Nine-Tail","九尾狐守护灵","九尾の狐","九尾狐守護靈","Cửu Vĩ Hồ","Девятихвостая","Nove Caudas","Neunschwanz","Neuf-Queues","Nueve Colas","Nove Code"],"tier":1,"school":1,"range":3.9,"story":["긴 사거리로 멀리 있는 귀신을 먼저 노립니다. 꽃잎처럼 피어난 표식은 적에게 1.6초 동안 남습니다.","The fox can reach distant ghosts, leaving a petal-like mark on its target for 1.6 seconds.","九尾狐能瞄准远处的鬼魂，在敌人身上留下持续1.6秒的花瓣印记。","遠くの鬼を狙える長い射程を持ち、敵に花びらのような印を1.6秒間残します。","從遠處攻擊，留下持續1.6秒的花瓣印記。","Đánh từ xa, để lại dấu cánh hoa trong 1,6 giây.","Издалека оставляет на цели метку в виде лепестка на 1,6 с.","Ataca à distância e marca o alvo com uma pétala por 1,6 s.","Markiert das Ziel aus der Ferne für 1,6 s mit einem Blütenblatt.","À distance, marque la cible d’un pétale pendant 1,6 s.","Desde lejos, marca al objetivo con un pétalo durante 1,6 s.","Da lontano segna il bersaglio con un petalo per 1,6 s."],"recipes":[]},
  {"art":"pegasus","name":["천마","Sky Horse","天马","天馬","天馬","Thiên Mã","Небесный конь","Cavalo Celeste","Himmelspferd","Cheval céleste","Caballo celestial","Cavallo celeste"],"tier":1,"school":0,"range":3.6,"story":["발 빠른 귀신을 쫓아 구름 위를 달립니다. 빠른 적에게는 발굽의 일격이 15% 더 강해집니다.","It gallops across the clouds, dealing 15% extra damage to fast enemies.","踏云追击疾行的鬼魂。对快速敌人造成的伤害提高15%。","雲の上を駆け、足の速い敵にはひづめの一撃で15%の追加ダメージを与えます。","騰雲奔馳，對快速敵人額外造成15%傷害。","Phi trên mây, gây thêm 15% sát thương lên địch nhanh.","Скачет по облакам и наносит быстрым врагам на 15% больше урона.","Galopa nas nuvens e causa 15% mais dano a inimigos velozes.","Galoppiert über Wolken und fügt schnellen Gegnern 15% mehr Schaden zu.","Galope sur les nuages et inflige 15% de dégâts en plus aux ennemis rapides.","Galopa sobre las nubes e inflige un 15% más de daño a los enemigos veloces.","Galoppa sulle nuvole e infligge il 15% di danni in più ai nemici veloci."],"recipes":[]},
  {"art":"snowdrop-sapsali","name":["눈꽃 삽살개","Snowdrop Sapsali","雪花犬","雪花のサプサル犬","雪花犬","Chó Sapsali Hoa Tuyết","Снежный сапсали","Sapsali da Neve","Schnee-Sapsali","Sapsali des neiges","Sapsali de las nieves","Sapsali delle nevi"],"tier":1,"school":0,"range":2.4,"story":["같은 적 연속 타격 +25%","Same target · Damage +25%","同一目标 · 伤害 +25%","同じ対象 · ダメージ +25%","同一目標 · 傷害 +25%","Cùng mục tiêu · Sát thương +25%","Та же цель · Урон +25%","Mesmo alvo · Dano +25%","Selbes Ziel · Schaden +25%","Même cible · Dégâts +25%","Mismo blanco · Daño +25%","Stesso bersaglio · Danni +25%"],"recipes":[]},
  {"art":"tide-otter","name":["해류 수달","Tide Otter","潮汐水獭","潮流のカワウソ","潮汐水獺","Rái Cá Hải Lưu","Выдра прилива","Lontra da Maré","Gezeitenotter","Loutre des marées","Nutria de las mareas","Lontra delle maree"],"tier":1,"school":1,"range":3.2,"story":["2초간 둔화 25%","Slow 25% · 2s","减速 25% · 2s","減速 25% · 2s","減速 25% · 2s","Chậm 25% · 2s","Медл. 25% · 2s","Lento 25% · 2s","Träge 25% · 2s","Lent 25% · 2s","Lento 25% · 2s","Lento 25% · 2s"],"recipes":[]},
  {"art":"ember-magpie","name":["불씨 까치","Ember Magpie","余烬喜鹊","残り火のカササギ","餘燼喜鵲","Chim Ác Là Lửa","Огненная сорока","Pega das Brasas","Glutelster","Pie des braises","Urraca de las brasas","Gazza delle braci"],"tier":1,"school":1,"range":3.1,"story":["3타마다 주변 3기 55%","3 × Hit → Nearby ×3 · 55%","3 × 击 → 周围 ×3 · 55%","3 × 打 → 周囲 ×3 · 55%","3 × 擊 → 周圍 ×3 · 55%","3 × Đòn → Gần ×3 · 55%","3 × Удар → Рядом ×3 · 55%","3 × Golpe → Perto ×3 · 55%","3 × Treffer → Nähe ×3 · 55%","3 × Coup → Proche ×3 · 55%","3 × Golpe → Cerca ×3 · 55%","3 × Colpo → Vicino ×3 · 55%"],"recipes":[]},
  {"art":"phoenix","name":["봉황","Phoenix","凤凰","鳳凰","鳳凰","Phượng hoàng","Феникс","Fênix","Phönix","Phénix","Fénix","Fenice"],"tier":2,"school":1,"range":3.5,"story":["3타마다 주변 둘 55%","3 × Hit → Nearby ×2 · 55%","3 × 击 → 周围 ×2 · 55%","3 × 打 → 周囲 ×2 · 55%","3 × 擊 → 周圍 ×2 · 55%","3 × Đòn → Gần ×2 · 55%","3 × Удар → Рядом ×2 · 55%","3 × Golpe → Perto ×2 · 55%","3 × Treffer → Nähe ×2 · 55%","3 × Coup → Proche ×2 · 55%","3 × Golpe → Cerca ×2 · 55%","3 × Colpo → Vicino ×2 · 55%"],"recipes":[["bird","sotdae"],["ember-magpie","pine-spirit"]]},
  {"art":"sun-crow","name":["삼족오","Sun Crow","三足乌","三足烏","三足烏","Quạ ba chân","Ворон солнца","Corvo solar","Sonnenrabe","Corbeau solaire","Cuervo solar","Corvo solare"],"tier":2,"school":0,"range":3.2,"story":["5타마다 40% 추가타","5 × Hit → Extra hit 40%","5 × 击 → 追击 40%","5 × 打 → 追撃 40%","5 × 擊 → 追擊 40%","5 × Đòn → Đòn phụ 40%","5 × Удар → Доп. удар 40%","5 × Golpe → Golpe extra 40%","5 × Treffer → Zusatztreffer 40%","5 × Coup → Coup en plus 40%","5 × Golpe → Golpe extra 40%","5 × Colpo → Colpo extra 40%"],"recipes":[["bird","dokkaebi"],["sotdae","ember-magpie"]]},
  {"art":"jade-turtle","name":["청거북 정령","Jade Turtle","青龟灵","青亀の霊","青龜靈","Rùa ngọc","Дух черепахи","Tartaruga","Jadeschildkröte","Tortue de jade","Tortuga de jade","Testuggine"],"tier":2,"school":1,"range":3.4,"story":["아군 전체 둔화 지속 +6%p","All · Slow Duration +6%p","全体 · 减速 持续 +6%p","全体 · 減速 持続 +6%p","全體 · 減速 持續 +6%p","Tất cả · Chậm Duy trì +6%p","Все · Медл. Время +6%p","Todos · Lento Duração +6%p","Alle · Träge Dauer +6%p","Tous · Lent Durée +6%p","Todos · Lento Duración +6%p","Tutti · Lento Durata +6%p"],"recipes":[["turtle","toad"],["tide-otter","post"]]},
  {"art":"mountain-tiger","name":["산신 호랑이","Mountain Tiger","山神虎","山神の虎","山神虎","Hổ thần núi","Горный тигр","Tigre divino","Bergtiger","Tigre du mont","Tigre del monte","Tigre dei monti"],"tier":2,"school":0,"range":2.6,"story":["보스 피해 +20%","Boss +20%","首领 +20%","ボス +20%","首領 +20%","Trùm +20%","Босс +20%","Chefe +20%","Boss +20%","Boss +20%","Jefe +20%","Boss +20%"],"recipes":[["tiger","post"],["snowdrop-sapsali","pine-spirit"]]},
  {"art":"yellow-dragon","name":["황룡","Yellow Dragon","黄龙","黄龍","黃龍","Hoàng Long","Жёлтый дракон","Dragão áureo","Golddrache","Dragon d’or","Dragón dorado","Drago d’oro"],"tier":2,"school":1,"range":3.5,"story":["0.6초 충전 뒤 대상 지점 반경 2칸 90% 원형 피해","0.6s → Area r2 · 90%","0.6s → 范围 r2 · 90%","0.6s → 範囲 r2 · 90%","0.6s → 範圍 r2 · 90%","0.6s → Vùng r2 · 90%","0.6s → Зона r2 · 90%","0.6s → Área r2 · 90%","0.6s → Fläche r2 · 90%","0.6s → Zone r2 · 90%","0.6s → Área r2 · 90%","0.6s → Area r2 · 90%"],"recipes":[["dragon","toad"],["imugi","bird"]]},
  {"art":"moon-rabbit","name":["달토끼","Moon Rabbit","月兔","月の兎","月兔","Thỏ trăng","Лунный заяц","Coelho lunar","Mondhase","Lapin lunaire","Conejo lunar","Lepre lunare"],"tier":2,"school":0,"range":2.9,"story":["2초간 공격 속도 +35%","Attack speed +35% · 2s","攻速 +35% · 2s","攻撃速度 +35% · 2s","攻速 +35% · 2s","Tốc đánh +35% · 2s","Темп атак +35% · 2s","Vel. ataque +35% · 2s","Angriffstempo +35% · 2s","Vit. attaque +35% · 2s","Vel. ataque +35% · 2s","Vel. attacco +35% · 2s"],"recipes":[["fox","toad"],["sotdae","dokkaebi"]]},
  {"art":"sanye","name":["산예","Sanye","狻猊","狻猊","狻猊","Toan Nghê","Санье","Sanye","Sanye","Sanye","Sanye","Sanye"],"tier":2,"school":0,"range":2.6,"story":["방어 12% 이상인 적 +22%","Defense ≥12% → +22%","防御 ≥12% → +22%","防御 ≥12% → +22%","防禦 ≥12% → +22%","Thủ ≥12% → +22%","Защита ≥12% → +22%","Defesa ≥12% → +22%","Abwehr ≥12% → +22%","Défense ≥12% → +22%","Defensa ≥12% → +22%","Difesa ≥12% → +22%"],"recipes":[["haechi","tiger"],["snowdrop-sapsali","dokkaebi"]]},
  {"art":"gold-haechi","name":["금빛 해치","Gold Haechi","金獬豸","黄金のヘチ","金獬豸","Hae chi vàng","Золотой Хэчи","Haechi de ouro","Gold-Haechi","Haechi d’or","Haechi dorado","Haechi d’oro"],"tier":2,"school":0,"range":3.1,"story":["방어 강화 중인 적의 방어 12%p 감소 2초","Defense −12%p · 2s","防御 −12%p · 2s","防御 −12%p · 2s","防禦 −12%p · 2s","Thủ −12%p · 2s","Защита −12%p · 2s","Defesa −12%p · 2s","Abwehr −12%p · 2s","Défense −12%p · 2s","Defensa −12%p · 2s","Difesa −12%p · 2s"],"recipes":[["haechi","toad"],["haechi","ember-magpie"]]},
  {"art":"ink-imugi","name":["먹빛 이무기","Ink Imugi","墨螭","墨のイムギ","墨螭","Imugi mực","Чёрный Имуги","Imugi negro","Tusch-Imugi","Imugi d’encre","Imugi de tinta","Imugi nero"],"tier":2,"school":1,"range":3.4,"story":["표식을 모두 소모, 중첩당 35% 추가타, 최대 3중첩","Consume Mark → Extra hit 35% ×1–3","消耗 标记 → 追击 35% ×1–3","消費 印 → 追撃 35% ×1–3","消耗 標記 → 追擊 35% ×1–3","Tiêu hao Dấu ấn → Đòn phụ 35% ×1–3","Расход Метка → Доп. удар 35% ×1–3","Consome Marca → Golpe extra 35% ×1–3","Verbrauch Mal → Zusatztreffer 35% ×1–3","Consomme Marque → Coup en plus 35% ×1–3","Consume Marca → Golpe extra 35% ×1–3","Consuma Marchio → Colpo extra 35% ×1–3"],"recipes":[["imugi","dokkaebi"],["dragon","tide-otter"]]},
  {"art":"white-dragon","name":["백룡","White Dragon","白龙","白龍","白龍","Bạch Long","Белый дракон","Dragão branco","Weißdrache","Dragon blanc","Dragón blanco","Drago bianco"],"tier":2,"school":1,"range":3.6,"story":["경로 전방 1칸씩 진행하는 직선 화염 22% 4회","Forward 1 → 4 · 22% ×4","前方 1 → 4 · 22% ×4","前方 1 → 4 · 22% ×4","前方 1 → 4 · 22% ×4","Trước 1 → 4 · 22% ×4","Вперёд 1 → 4 · 22% ×4","Frente 1 → 4 · 22% ×4","Vorwärts 1 → 4 · 22% ×4","Devant 1 → 4 · 22% ×4","Frente 1 → 4 · 22% ×4","Avanti 1 → 4 · 22% ×4"],"recipes":[["dragon","turtle"],["imugi","snowdrop-sapsali"]]},
  {"art":"snow-tiger","name":["설산 백호","Snow Tiger","雪山白虎","雪山白虎","雪山白虎","Hổ Tuyết","Снежный тигр","Tigre da Neve","Schneetiger","Tigre des neiges","Tigre de nieve","Tigre delle nevi"],"tier":2,"school":0,"range":2.4,"story":["체력 절반 이하 정예 +25%","+25% vs elites below half HP","对半血及以下精英+25%","HP半分以下の精鋭に+25%","對半血及以下菁英+25%","Tinh anh · Máu <50% → +25%","Элита · ОЗ <50% → +25%","Elite · PV <50% → +25%","Elite · LP <50% → +25%","Élite · PV <50% → +25%","Élite · PV <50% → +25%","Élite · PV <50% → +25%"],"recipes":[["tiger","snowdrop-sapsali"],["tiger","turtle"]]},
  {"art":"deep-tortoise","name":["심해 현무","Deep Tortoise","深海玄武","深海玄武","深海玄武","Huyền Vũ Biển","Дух глубин","Tartaruga Abissal","Tiefseegeist","Tortue marine","Tortuga abisal","Tartaruga abissale"],"tier":2,"school":1,"range":3.2,"story":["2.8초간 30% 둔화, 주변 둘 15% 피해와 같은 둔화","30% slow for 2.8s. Two nearby take 15% and the same slow.","减速30%持续2.8秒。周围2名受到15%伤害及同等减速。","2.8秒間30%減速。周囲2体に15%ダメージと同じ減速。","減速30%持續2.8秒。周圍2名受到15%傷害及同等減速。","Chậm 30% · 2,8 s / 2 địch gần: 15% + Chậm 30% · 2,8 s","Медл. 30% · 2,8 с / 2 рядом: 15% + Медл. 30% · 2,8 с","Lento 30% · 2,8 s / 2 próximos: 15% + Lento 30% · 2,8 s","Träge 30% · 2,8 s / 2 nahe Ziele: 15% + Träge 30% · 2,8 s","Lent 30% · 2,8 s / 2 proches: 15% + Lent 30% · 2,8 s","Lento 30% · 2,8 s / 2 cercanos: 15% + Lento 30% · 2,8 s","Lento 30% · 2,8 s / 2 vicini: 15% + Lento 30% · 2,8 s"],"recipes":[["turtle","tide-otter"],["turtle","pine-spirit"]]},
  {"art":"scarlet-bird","name":["적염 주작","Scarlet Bird","赤炎朱雀","赤炎朱雀","赤焰朱雀","Chu Tước Đỏ","Алая птица","Ave Escarlate","Feuervogel","Oiseau écarlate","Ave escarlata","Uccello scarlatto"],"tier":2,"school":1,"range":3.1,"story":["3타마다 주변 셋 75%, 같은 경로 1.5칸 안 연속 3타 시 잔불 10% 2회","Every 3rd hit deals 75% to 3 nearby. Three hits within 1.5 tiles trigger two 10% burns.","每3击对周围3名造成75%伤害，同一路段1.5格内连击3次触发两次10%余火。","3撃ごとに周囲3体に75%。同じ道の1.5マス内で3連撃すると10%の残り火2回。","每3擊對周圍3名造成75%傷害，同一路段1.5格內連擊3次觸發兩次10%餘火。","Mỗi đòn thứ 3: 3 địch gần · 75% / 3 đòn liền trong 1,5 ô: cháy 2×10%","Каждый 3-й удар: 3 рядом · 75% / 3 удара подряд в 1,5 кл.: ожог 2×10%","A cada 3 golpes: 3 próximos · 75% / 3 golpes seguidos em 1,5 casa: fogo 2×10%","Jeder 3. Treffer: 3 nahe Ziele · 75% / 3 Treffer in Folge auf 1,5 Feldern: Brand 2×10%","Chaque 3e coup : 3 proches · 75% / 3 coups de suite à 1,5 case : brûlure 2×10%","Cada 3 golpes: 3 cercanos · 75% / 3 golpes seguidos en 1,5 casillas: fuego 2×10%","Ogni 3 colpi: 3 vicini · 75% / 3 colpi di fila in 1,5 caselle: fuoco 2×10%"],"recipes":[["bird","ember-magpie"],["bird","post"]]},
  {"art":"azure-storm-dragon","name":["뇌운 청룡","Azure Storm Dragon","雷云青龙","雷雲の青龍","雷雲青龍","Thanh Long Lôi Vân","Грозовой дракон","Dragão do Trovão","Blitz-Azurdrache","Dragon de foudre","Dragón del trueno","Drago del tuono"],"tier":2,"school":1,"range":3.6,"story":["주변 4기 95%","Area ×4 · 95%","范围 ×4 · 95%","範囲 ×4 · 95%","範圍 ×4 · 95%","Vùng ×4 · 95%","Зона ×4 · 95%","Área ×4 · 95%","Fläche ×4 · 95%","Zone ×4 · 95%","Área ×4 · 95%","Area ×4 · 95%"],"recipes":[["dragon","ember-magpie"],["dragon","dokkaebi"]]},
  {"art":"gold-dokkaebi","name":["황금 도깨비","Gold Dokkaebi","金鬼怪","黄金のトッケビ","金鬼怪","Yêu tinh vàng","Златой токкэби","Duende de ouro","Goldkobold","Lutin d’or","Duende dorado","Folletto d’oro"],"tier":2,"school":0,"range":2.6,"story":["4회 적중 시 웨이브당 수호석 1개","4 × Hit → +1 Wardstones / Wave","4 × 击 → +1 守护石 / 波次","4 × 打 → +1 守護石 / ウェーブ","4 × 擊 → +1 守護石 / 波次","4 × Đòn → +1 Đá hộ mệnh / Đợt","4 × Удар → +1 Камни / Волна","4 × Golpe → +1 Pedras / Onda","4 × Treffer → +1 Steine / Welle","4 × Coup → +1 Pierres / Vague","4 × Golpe → +1 Piedras / Oleada","4 × Colpo → +1 Pietre / Ondata"],"recipes":[["dokkaebi","toad"],["dokkaebi","ember-magpie"]]},
  {"art":"moon-gumiho","name":["달그림자 구미호","Moon Gumiho","月影九尾狐","月影の九尾狐","月影九尾狐","Cáo bóng trăng","Кумихо луны","Gumiho lunar","Mondgumiho","Gumiho lunaire","Gumiho lunar","Gumiho lunare"],"tier":2,"school":1,"range":3.3,"story":["기존 표식을 주변 셋에 남은 시간만큼 전파","Mark → Spread ×3","标记 → 扩散 ×3","印 → 伝播 ×3","標記 → 擴散 ×3","Dấu ấn → Lan ×3","Метка → Цепь ×3","Marca → Propaga ×3","Mal → Kette ×3","Marque → Propagation ×3","Marca → Propaga ×3","Marchio → Propaga ×3"],"recipes":[["fox","imugi"],["fox","tide-otter"]]},
  {"art":"cloud-steed","name":["구름 천마","Cloud Steed","云天马","雲の天馬","雲天馬","Thiên mã mây","Конь облаков","Corcel da nuvem","Wolkenross","Cheval des nues","Corcel de nube","Destriero celeste"],"tier":2,"school":0,"range":3.2,"story":["3초간 출구 우선 추격, 사거리 +0.6칸","Last 20% · Range +0.6 (3s)","最后 20% · 射程 +0.6 (3s)","最後 20% · 射程 +0.6 (3s)","最後 20% · 射程 +0.6 (3s)","Cuối 20% · Tầm +0.6 (3s)","Последний 20% · Радиус +0.6 (3s)","Último 20% · Alcance +0.6 (3s)","Letzter 20% · Reichweite +0.6 (3s)","Dernier 20% · Portée +0.6 (3s)","Último 20% · Alcance +0.6 (3s)","Ultimo 20% · Portata +0.6 (3s)"],"recipes":[["pegasus","pine-spirit"],["pegasus","dragon"]]},
  {"art":"gate-jangseung","name":["장승 수문령","Gate Jangseung","守门长栍","門のチャンスン","守門長栍","Thần giữ cổng","Страж ворот","Vigia do portão","Torwächter","Garde-porte","Guardián","Guardiano"],"tier":2,"school":0,"range":2.6,"story":["인접 공격력 저하 지속 −35%","Adjacent · Attack ↓ Duration −35%","相邻 · 攻击力 ↓ 持续 −35%","隣接 · 攻撃力 ↓ 持続 −35%","相鄰 · 攻擊力 ↓ 持續 −35%","Kề · Công ↓ Duy trì −35%","Рядом · Атака ↓ Время −35%","Adjacente · Ataque ↓ Duração −35%","Nebenan · Angriff ↓ Dauer −35%","Voisins · Attaque ↓ Durée −35%","Adyacente · Ataque ↓ Duración −35%","Adiacente · Attacco ↓ Durata −35%"],"recipes":[["post","haechi"],["post","toad"]]},
  {"art":"jade-toad","name":["청옥 두꺼비","Jade Toad","青玉蟾","翡翠の蟾蜍","青玉蟾","Cóc ngọc","Жаба нефрита","Sapo de jade","Jadekröte","Crapaud de jade","Sapo de jade","Rospo di giada"],"tier":2,"school":0,"range":3,"story":["첫 8초간 인접 첫 타워 방해 1회 무효","0–8s · Adjacent Block Debuff ×1","0–8s · 相邻 免疫 弱化 ×1","0–8s · 隣接 無効 弱体 ×1","0–8s · 相鄰 免疫 弱化 ×1","0–8s · Kề Chặn Suy yếu ×1","0–8s · Рядом Блок Слабость ×1","0–8s · Adjacente Bloqueio Fraqueza ×1","0–8s · Nebenan Block Schwäche ×1","0–8s · Voisins Bloque Malus ×1","0–8s · Adyacente Bloquea Debilidad ×1","0–8s · Adiacente Blocca Malus ×1"],"recipes":[["toad","pine-spirit"],["toad","tide-otter"]]},
  {"art":"hill-hare","name":["산달 토끼","Hill Hare","山月兔","山月の兎","山月兔","Thỏ núi","Горный заяц","Lebre do monte","Berghase","Lièvre des monts","Liebre del monte","Lepre dei monti"],"tier":2,"school":0,"range":2.6,"story":["연속 적중당 공격 속도 +4%, 최대 +20%","Same target · Attack speed +4% ×5","同一目标 · 攻速 +4% ×5","同じ対象 · 攻撃速度 +4% ×5","同一目標 · 攻速 +4% ×5","Cùng mục tiêu · Tốc đánh +4% ×5","Та же цель · Темп атак +4% ×5","Mesmo alvo · Vel. ataque +4% ×5","Selbes Ziel · Angriffstempo +4% ×5","Même cible · Vit. attaque +4% ×5","Mismo blanco · Vel. ataque +4% ×5","Stesso bersaglio · Vel. attacco +4% ×5"],"recipes":[["fox","pine-spirit"],["fox","snowdrop-sapsali"]]},
  {"art":"jar-dokkaebi","name":["장독 도깨비","Jar Dokkaebi","瓮鬼怪","甕のトッケビ","甕鬼怪","Quỷ chum","Токкэби кувшина","Duende do pote","Krugkobold","Lutin du pot","Duende del tarro","Folletto del vaso"],"tier":2,"school":1,"range":2.6,"story":["경로 반경 1.5칸 3초간 18% 둔화 장판","Path ±1.5 · Slow 18% · 3s","路径 ±1.5 · 减速 18% · 3s","経路 ±1.5 · 減速 18% · 3s","路徑 ±1.5 · 減速 18% · 3s","Đường ±1.5 · Chậm 18% · 3s","Путь ±1.5 · Медл. 18% · 3s","Caminho ±1.5 · Lento 18% · 3s","Weg ±1.5 · Träge 18% · 3s","Chemin ±1.5 · Lent 18% · 3s","Ruta ±1.5 · Lento 18% · 3s","Via ±1.5 · Lento 18% · 3s"],"recipes":[["dokkaebi","post"],["dokkaebi","turtle"]]},
  {"art":"star-fox-spirit","name":["별빛 여우령","Star Fox Spirit","星光狐灵","星の狐霊","星光狐靈","Hồ ly sao","Звёздный лис","Raposa estelar","Sternenfuchs","Renard astral","Zorro estelar","Volpe astrale"],"tier":2,"school":1,"range":3.4,"story":["표식 없는 적을 처음 조준하면 2.5초 표식","New target → Mark 2.5s","新目标 → 标记 2.5s","新たな対象 → 印 2.5s","新目標 → 標記 2.5s","Mục tiêu mới → Dấu ấn 2.5s","Новая цель → Метка 2.5s","Novo alvo → Marca 2.5s","Neues Ziel → Mal 2.5s","Nouvelle cible → Marque 2.5s","Nuevo blanco → Marca 2.5s","Nuovo bersaglio → Marchio 2.5s"],"recipes":[["fox","sotdae"],["fox","bird"]]},
  {"art":"cloud-girin","name":["구름 기린","Cloud Girin","云麒麟","雲の麒麟","雲麒麟","Kỳ lân mây","Кирин облаков","Girin das nuvens","Wolken-Girin","Girin des nues","Girin celeste","Girin celeste"],"tier":2,"school":1,"range":3.4,"story":["인접 액티브의 남은 대기 −0.8초, 자신과 같은 ID 제외","Adjacent · Cooldown −0.8s · except self","相邻 · 冷却 −0.8s · 同类除外","隣接 · 待機時間 −0.8s · 同種以外","相鄰 · 冷卻 −0.8s · 同類除外","Kề · Hồi chiêu −0.8s · Trừ cùng loại","Рядом · Откат −0.8s · Кроме подобных","Adjacente · Recarga −0.8s · Exceto iguais","Nebenan · Abklingzeit −0.8s · Andere Arten","Voisins · Recharge −0.8s · Autres types","Adyacente · Recarga −0.8s · Otros tipos","Adiacente · Ricarica −0.8s · Altri tipi"],"recipes":[["pegasus","sotdae"],["haechi","dragon"]]},
  {"art":"moon-phoenix","name":["달빛 봉황","Moon Phoenix","月色凤凰","月の鳳凰","月色鳳凰","Phượng trăng","Лунный феникс","Fênix lunar","Mondphönix","Phénix lunaire","Fénix lunar","Fenice lunare"],"tier":2,"school":1,"range":3.8,"story":["대상 주변 반경 1.8칸 20% 4회","Area r1.8 · 20% ×4","范围 r1.8 · 20% ×4","範囲 r1.8 · 20% ×4","範圍 r1.8 · 20% ×4","Vùng r1.8 · 20% ×4","Зона r1.8 · 20% ×4","Área r1.8 · 20% ×4","Fläche r1.8 · 20% ×4","Zone r1.8 · 20% ×4","Área r1.8 · 20% ×4","Area r1.8 · 20% ×4"],"recipes":[["bird","snowdrop-sapsali"],["bird","tide-otter"]]},
  {"art":"gate-warden","name":["사신의 수문장","Gate Warden","四象守门将","四神の門番","四象守門將","Thần giữ cổng","Страж врат","Guarda do portão","Torwächter","Garde du portail","Guardián del portal","Custode del varco"],"tier":3,"school":1,"range":2.7,"story":["3타마다 2.4초 표식과 주변 둘 50%","Every 3rd hit marks for 2.4s and hits 2 nearby for 50%","每3击标记2.4秒，周围2名受到50%伤害","3撃ごとに2.4秒の印と周囲2体に50%","每3擊標記2.4秒，周圍2名受到50%傷害","Mỗi đòn thứ 3: Dấu ấn 2,4 s + 2 địch gần · 50%","Каждый 3-й удар: Метка 2,4 с + 2 рядом · 50%","A cada 3 golpes: Marca 2,4 s + 2 próximos · 50%","Jeder 3. Treffer: Mal 2,4 s + 2 nahe Ziele · 50%","Chaque 3e coup: Marque 2,4 s + 2 proches · 50%","Cada 3 golpes: Marca 2,4 s + 2 cercanos · 50%","Ogni 3 colpi: Marchio 2,4 s + 2 vicini · 50%"],"recipes":[["gate-jangseung","white-dragon"],["gold-haechi","jade-turtle"],["azure-storm-dragon","snow-tiger"]]},
  {"art":"moon-fox-king","name":["달빛 여우왕","Moon Fox King","月光狐王","月の狐王","月光狐王","Vua cáo trăng","Лисий царь","Rei das raposas","Fuchskönig","Roi renard","Rey zorro","Re volpe"],"tier":3,"school":1,"range":3.35,"story":["표식 적 단일 피해 +18%","vs marked +18%","对标记 +18%","対標的 +18%","對標記 +18%","Địch bị dấu +18%","По метке +18%","C/ marca +18%","Bei Marke +18%","Sur marque +18%","Con marca +18%","Su marchio +18%"],"recipes":[["moon-gumiho","moon-rabbit"],["star-fox-spirit","hill-hare"]]},
  {"art":"dusk-phoenix","name":["황혼의 봉황","Dusk Phoenix","暮色凤凰","黄昏の鳳凰","暮色鳳凰","Phượng chiều","Феникс заката","Fênix do ocaso","Abendphönix","Phénix du soir","Fénix del ocaso","Fenice del vespro"],"tier":3,"school":1,"range":3.35,"story":["반경 2.3칸 19% 5회","Area r2.3 · 19% ×5","范围 r2.3 · 19% ×5","範囲 r2.3 · 19% ×5","範圍 r2.3 · 19% ×5","Vùng r2.3 · 19% ×5","Зона r2.3 · 19% ×5","Área r2.3 · 19% ×5","Fläche r2.3 · 19% ×5","Zone r2.3 · 19% ×5","Área r2.3 · 19% ×5","Area r2.3 · 19% ×5"],"recipes":[["phoenix","sun-crow"],["moon-phoenix","scarlet-bird"]]},
  {"art":"moon-rider","name":["천마 달빛객","Moon Rider","天马月客","天馬の月客","天馬月客","Kỵ sĩ trăng","Лунный всадник","Cavaleiro lunar","Mondreiter","Cavalier lunaire","Jinete lunar","Cavaliere lunare"],"tier":3,"school":0,"range":2.7,"story":["빠른 적 우선 추격, 피해 +18%","Fast enemies +18%","快速敌人 +18%","速い敵 +18%","快速敵人 +18%","Địch nhanh +18%","Быстрые +18%","Velozes +18%","Schnelle +18%","Rapides +18%","Rápidos +18%","Rapidi +18%"],"recipes":[["cloud-steed","moon-rabbit"],["cloud-girin","hill-hare"]]},
  {"art":"fivefold-dragon","name":["오방 황룡","Fivefold Dragon","五方黄龙","五方の黄龍","五方黃龍","Rồng ngũ phương","Дракон стихий","Dragão de cinco cores","Fünffarbdrache","Dragon aux cinq tons","Dragón de cinco tonos","Drago dei cinque colori"],"tier":3,"school":1,"range":3.35,"story":["경로 반경 2.5칸 22% 5회","Path ±2.5 · 22% ×5","路径 ±2.5 · 22% ×5","経路 ±2.5 · 22% ×5","路徑 ±2.5 · 22% ×5","Đường ±2.5 · 22% ×5","Путь ±2.5 · 22% ×5","Caminho ±2.5 · 22% ×5","Weg ±2.5 · 22% ×5","Chemin ±2.5 · 22% ×5","Ruta ±2.5 · 22% ×5","Via ±2.5 · 22% ×5"],"recipes":[["yellow-dragon","white-dragon"],["ink-imugi","gold-haechi"]]},
  {"art":"fourfold-chief","name":["사신 대장","Fourfold Chief","四象统领","四神の大将","四象統領","Tướng Tứ Tượng","Вождь четырёх","Líder dos Quatro","Viererfürst","Chef des Quatre","Líder de los Cuatro","Capo dei Quattro"],"tier":3,"school":0,"range":2.5,"story":["둔화 적 +18%","+18% vs slowed enemies","对减速敌人+18%","減速中の敵に+18%","對減速敵人+18%","+18% lên địch chậm","+18% по замедленным","+18% contra lentos","+18% gegen Verlangsamte","+18% contre les ralentis","+18% contra ralentizados","+18% contro rallentati"],"recipes":[["mountain-tiger","jade-turtle"],["sanye","white-dragon"],["deep-tortoise","scarlet-bird"]]},
  {"art":"gold-toad","name":["금섬 두꺼비","Gold Toad","金蟾","金のガマ","金蟾","Cóc vàng","Золотая жаба","Sapo de ouro","Goldkröte","Crapaud d’or","Sapo dorado","Rospo d’oro"],"tier":3,"school":0,"range":3.2,"story":["3초간 표식 +18%","Mark +18% · 3s","标记 +18% · 3s","印 +18% · 3s","標記 +18% · 3s","Dấu ấn +18% · 3s","Метка +18% · 3s","Marca +18% · 3s","Mal +18% · 3s","Marque +18% · 3s","Marca +18% · 3s","Marchio +18% · 3s"],"recipes":[["jade-toad","gold-dokkaebi"],["moon-rabbit","jar-dokkaebi"]]}
];
const monsters = [
{
  "art": "runner",
  "name": ["짚신 달음귀","Straw Runner","草鞋疾行鬼","草履の疾走鬼","草鞋疾行鬼","Ma Giày Rơm","Бегун в лаптях","Corredor de Palha","Strohläufer","Coureur de paille","Corredor de paja","Corridore di paglia"],
  "rank": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "story": ["짚신을 신고 튀어나와 첫 2초 동안 15% 더 빠르게 달립니다.","It sprints out in straw sandals, moving 15% faster for the first two seconds.","它脚踏草鞋飞奔而出，登场后前2秒移速提升15%。","草履で飛び出し、最初の2秒間は移動速度が15%上がります。","穿著草鞋衝出，前2秒移速提升15%。","Chạy nhanh hơn 15% trong 2 giây đầu.","В первые 2 с бежит на 15% быстрее.","Corre 15% mais rápido nos primeiros 2 s.","Läuft die ersten 2 s um 15% schneller.","Court 15% plus vite pendant les 2 premières secondes.","Corre un 15% más rápido durante los primeros 2 s.","Corre il 15% più veloce nei primi 2 s."],
  "resist": [8,36]
},
{
  "art": "echo",
  "name": ["논두렁 메아리","Paddy Echo","田埂回声","畦の残響","田埂回聲","Vọng Đồng","Эхо полей","Eco do Arrozal","Feldecho","Écho de la rizière","Eco del arrozal","Eco della risaia"],
  "rank": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "story": ["본체의 체력을 30%씩 지닌 메아리 둘이 0.4초 간격으로 뒤따릅니다.","Two echoes follow at 0.4-second intervals, each with 30% of the leader’s HP.","两个回声每隔0.4秒跟随出现，各自拥有本体30%的生命值。","本体のHPの30%を持つ残響が2体、0.4秒間隔で後に続きます。","兩個回聲以0.4秒的間隔跟隨，各有本體30%的生命。","Hai bóng theo sau cách nhau 0,4 giây, mỗi bóng có 30% máu của bản thể.","Следом с интервалом 0,4 с выходят две копии с 30% здоровья каждая.","Dois ecos seguem a intervalos de 0,4 s, cada um com 30% da vida do original.","Zwei Echos folgen im Abstand von 0,4 s mit je 30% der Lebenspunkte des Originals.","Deux échos suivent à 0,4 s d’intervalle, avec chacun 30% des PV de l’original.","Le siguen dos ecos a intervalos de 0,4 s, cada uno con el 30% de su vida.","Due echi seguono a intervalli di 0,4 s, ciascuno con il 30% dei PV dell’originale."],
  "resist": [40,4]
},
{
  "art": "shade",
  "name": ["초가집 그늘귀","Thatch Shade","茅屋影鬼","茅屋の影鬼","茅屋影鬼","Bóng Nhà Tranh","Тень хижины","Sombra da Cabana","Hüttenschatten","Ombre du chaume","Sombra de la choza","Ombra della capanna"],
  "rank": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "story": ["그림자 속에 몸을 숨겨 처음 받는 피해를 25% 줄입니다.","It hides in the shadows, taking 25% less damage from the first hit.","它藏身暗影，首次受到的伤害降低25%。","影に身を隠し、最初の一撃で受けるダメージを25%減らします。","躲進陰影，首次受擊傷害降低25%。","Ẩn trong bóng tối, giảm 25% sát thương đòn đầu.","Тень поглощает 25% урона от первого удара.","A sombra absorve 25% do primeiro golpe.","Der Schatten fängt 25% des ersten Treffers ab.","L’ombre absorbe 25% du premier coup.","La sombra absorbe el 25% del primer golpe.","L’ombra assorbe il 25% del primo colpo."],
  "resist": [4,50]
},
{
  "art": "goblin",
  "name": ["기왓장 도깨비","Tile Goblin","瓦片鬼怪","瓦のトッケビ","瓦片鬼怪","Quỷ Ngói","Черепичный бес","Duende da Telha","Ziegelkobold","Lutin des tuiles","Duende de teja","Folletto delle tegole"],
  "rank": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "story": ["머리에 인 기왓장으로 첫 일격의 피해를 35% 줄입니다.","The tile on its head absorbs 35% of the first hit.","它用头顶的瓦片挡下首次攻击35%的伤害。","頭に載せた瓦で最初の一撃のダメージを35%減らします。","頭上的瓦片擋下首次攻擊35%的傷害。","Viên ngói đỡ 35% sát thương đòn đầu.","Черепица поглощает 35% урона от первого удара.","A telha bloqueia 35% do primeiro golpe.","Der Ziegel fängt 35% des ersten Treffers ab.","La tuile absorbe 35% du premier coup.","La teja absorbe el 35% del primer golpe.","La tegola assorbe il 35% del primo colpo."],
  "resist": [50,4]
},
{
  "art": "cairn",
  "name": ["돌무지 수호귀","Cairn Guard","石堆守护鬼","石塚の守護鬼","石堆守護鬼","Vệ Binh Đá","Страж камней","Vigia de Pedra","Steinwächter","Garde de pierre","Guarda de piedra","Guardia di pietra"],
  "rank": ["정예","Elite","精英","精鋭","菁英","Tinh anh","Элита","Elite","Elite","Élite","Élite","Élite"],
  "story": ["8초마다 첫 2초 동안 돌갑옷을 굳혀 방어력을 20% 높입니다.","Its stone armor hardens for the first two seconds of every eight, raising defense by 20%.","每8秒的前2秒，石甲硬化，防御提升20%。","8秒周期の最初の2秒間は石の鎧が固まり、防御が20%上がります。","每8秒的前2秒硬化石甲，防禦提升20%。","Cứ 8 giây, giáp đá tăng 20% phòng thủ trong 2 giây đầu.","Каждые 8 с каменная броня на 2 с повышает защиту на 20%.","A armadura eleva a defesa em 20% por 2 s a cada 8 s.","Alle 8 s erhöht der Steinpanzer die Abwehr für 2 s um 20%.","Toutes les 8 s, la pierre renforce sa défense de 20% pendant 2 s.","Cada 8 s, la piedra aumenta la defensa un 20% durante 2 s.","Ogni 8 s l’armatura aumenta la difesa del 20% per 2 s."],
  "resist": [65,10]
},
{
  "art": "wraith",
  "name": ["서리 물귀","Frost Wraith","霜水鬼","霜の水鬼","霜水鬼","Ma Sương","Дух инея","Espectro de Gelo","Frostgeist","Spectre de givre","Espectro de hielo","Spettro di gelo"],
  "rank": ["정예","Elite","精英","精鋭","菁英","Tinh anh","Элита","Elite","Elite","Élite","Élite","Élite"],
  "story": ["등장과 동시에, 이후 5초마다 두 칸 안에 있는 동료의 방어력을 2초간 12% 높입니다.","On arrival and every five seconds after, it raises the defense of allies within two tiles by 12% for two seconds.","登场时及之后每5秒，使两格内同伴的防御提升12%，持续2秒。","出現時と以降5秒ごとに、2マス以内の仲間の防御を2秒間12%上げます。","登場時及之後每5秒，使兩格內同伴防禦提升12%，持續2秒。","Khi xuất hiện và mỗi 5 giây sau đó, tăng 12% phòng thủ cho đồng minh trong 2 ô suốt 2 giây.","При появлении и каждые 5 с на 2 с повышает защиту союзников в радиусе двух клеток на 12%.","Ao chegar e a cada 5 s, aumenta em 12% a defesa dos aliados a até duas casas por 2 s.","Bei Ankunft und alle 5 s erhalten Verbündete im Umkreis von zwei Feldern 2 s lang +12% Abwehr.","À son arrivée puis toutes les 5 s, augmente de 12% la défense des alliés à deux cases ou moins pendant 2 s.","Al llegar y cada 5 s, los aliados a dos casillas o menos ganan un 12% de defensa durante 2 s.","All’arrivo e ogni 5 s aumenta del 12% la difesa degli alleati entro due caselle per 2 s."],
  "resist": [10,65]
},
{
  "art": "storm-tiger",
  "name": ["흑운 산군","Storm Tiger","黑云山君","黒雲の山君","黑雲山君","Hổ Mây Đen","Тигр грозы","Tigre da Tormenta","Sturmtiger","Tigre d’orage","Tigre de tormenta","Tigre della tempesta"],
  "rank": ["보스","Boss","首领","ボス","首領","Trùm","Босс","Chefe","Boss","Boss","Jefe","Boss"],
  "story": ["체력이 70%와 35%까지 떨어질 때마다 최대 체력의 4%만큼 보호막을 두릅니다.","When its HP drops to 70% and again at 35%, the tiger gains a shield worth 4% of its maximum HP.","生命值降至70%和35%时，各获得相当于最大生命值4%的护盾。","HPが70%と35%まで減るたびに、最大HPの4%分の障壁をまといます。","生命降至70%與35%時，各獲得相當於最大生命4%的護盾。","Khi máu giảm tới 70% và 35%, nhận lá chắn bằng 4% máu tối đa.","При 70% и 35% здоровья получает щит на 4% максимального здоровья.","Ao chegar a 70% e 35% de vida, ganha um escudo de 4% da vida máxima.","Bei 70% und 35% Leben erhält er einen Schild über 4% seines maximalen Lebens.","À 70% puis 35% de PV, gagne un bouclier valant 4% de ses PV max.","Al bajar al 70% y al 35% de vida obtiene un escudo del 4% de su vida máxima.","Al 70% e al 35% dei PV ottiene uno scudo pari al 4% dei PV massimi."],
  "resist": [58,16]
},
{
  "art": "moon-king",
  "name": ["만월 물귀왕","Moon King","满月水鬼王","満月の水鬼王","滿月水鬼王","Vua Thủy Quỷ","Лунный царь","Rei da Lua","Mondkönig","Roi de la lune","Rey de la Luna","Re della Luna"],
  "rank": ["보스","Boss","首领","ボス","首領","Trùm","Босс","Chefe","Boss","Boss","Jefe","Boss"],
  "story": ["8초와 16초에 체력을 회복하고 서리 물귀를 부릅니다. 체력이 절반으로 줄면 무예와 도술 저항이 뒤바뀝니다.","At 8 and 16 seconds, he heals and summons a Frost Wraith. His Arms and Arts resistances swap at half HP.","第8秒和第16秒时恢复生命并召唤霜水鬼。生命降至一半时，武艺与道术抗性互换。","8秒後と16秒後にHPを回復し、霜の水鬼を呼びます。HPが半分になると武芸と道術の耐性が入れ替わります。","第8秒及第16秒回復生命並召喚霜水鬼。生命減半時，武藝與道術抗性互換。","Giây 8 và 16, vua hồi máu và gọi Ma Sương. Khi còn nửa máu, kháng Võ và Phép đổi chỗ.","На 8-й и 16-й секундах лечится и призывает духа инея. При половине здоровья защита от оружия и магии меняется местами.","Aos 8 e 16 s, cura-se e chama um Espectro de Gelo. Com metade da vida, troca as resistências a armas e magia.","Nach 8 und 16 s heilt er sich und ruft einen Frostgeist. Bei halbem Leben tauscht er Waffen- und Magieresistenz.","À 8 et 16 s, il se soigne et invoque un spectre de givre. À mi-vie, ses résistances aux armes et à la magie s’inversent.","A los 8 y 16 s se cura e invoca un espectro de hielo. A media vida intercambia sus resistencias a armas y magia.","A 8 e 16 s si cura ed evoca uno spettro di gelo. A metà vita scambia le resistenze ad armi e magia."],
  "resist": [16,58]
}
];
const items = [
{
  "art": "talisman",
  "name": ["청옥 부적","Jade Talisman","青玉符","青玉の札","青玉符","Bùa Ngọc","Нефритовый талисман","Talismã de Jade","Jadetalisman","Talisman de jade","Talismán de jade","Talismano di giada"],
  "grade": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "match": ["도술","Arts","道术","道術","道術","Phép","Магия","Magia","Magie","Magie","Magia","Magia"],
  "effect": ["공격력 +8%","ATK +8%","攻击+8%","攻撃力+8%","攻擊力 +8%","Công +8%","Атака +8%","ATQ +8%","Angriff +8%","ATQ +8%","ATQ +8%","ATT +8%"],
  "shred": 12,
  "parts": []
},
{
  "art": "beads",
  "name": ["철목 염주","Ironwood Beads","铁木念珠","鉄木の数珠","鐵木念珠","Tràng hạt gỗ","Чётки","Contas de madeira","Holzperlen","Chapelet de bois","Cuentas de madera","Rosario di legno"],
  "grade": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "match": ["무예","Arms","武艺","武芸","武藝","Võ","Бой","Armas","Waffen","Armes","Armas","Armi"],
  "effect": ["공격력 +6%, 보스 피해 +4%","ATK +6%, boss damage +4%","攻击+6%，首领伤害+4%","攻撃力+6%、ボスダメージ+4%","攻擊+6%，首領傷害+4%","Công +6%, sát thương lên trùm +4%","Атака +6%, урон по боссам +4%","ATQ +6%, dano a chefes +4%","Angriff +6%, Bossschaden +4%","ATQ +6%, dégâts aux boss +4%","ATQ +6%, daño a jefes +4%","ATT +6%, danni ai boss +4%"],
  "shred": 12,
  "parts": []
},
{
  "art": "insignia",
  "name": ["백호 문양패","Tiger Insignia","白虎纹牌","白虎の紋章","白虎紋牌","Thẻ Bạch Hổ","Знак тигра","Insígnia do Tigre","Tigerabzeichen","Insigne du tigre","Insignia del tigre","Emblema della tigre"],
  "grade": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "match": ["무예","Arms","武艺","武芸","武藝","Võ","Бой","Armas","Waffen","Armes","Armas","Armi"],
  "effect": ["단일 대상 피해 +10%","Single-target damage +10%","单体伤害+10%","単体ダメージ+10%","單體傷害 +10%","Sát thương đơn mục tiêu +10%","Урон по одной цели +10%","Dano em alvo único +10%","Einzelzielschaden +10%","Dégâts monocibles +10%","Daño a un objetivo +10%","Danni a un bersaglio +10%"],
  "shred": 12,
  "parts": []
},
{
  "art": "seal",
  "name": ["돌산 인장","Stone Seal","石山印","岩山の印","石山印","Ấn Núi Đá","Каменная печать","Selo de Pedra","Steinsiegel","Sceau de pierre","Sello de piedra","Sigillo di pietra"],
  "grade": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "match": ["무예","Arms","武艺","武芸","武藝","Võ","Бой","Armas","Waffen","Armes","Armas","Armi"],
  "effect": ["가까운 적 피해 +12%","Damage to nearby targets +12%","近距离伤害+12%","近い敵へのダメージ+12%","近距離傷害 +12%","Sát thương tầm gần +12%","Урон вблизи +12%","Dano de perto +12%","Nahschaden +12%","Dégâts de près +12%","Daño de cerca +12%","Danni da vicino +12%"],
  "shred": 12,
  "parts": []
},
{
  "art": "pendant",
  "name": ["달빛 노리개","Moon Pendant","月光佩饰","月光の飾り","月光佩飾","Ngọc Bội Trăng","Лунный кулон","Pingente Lunar","Mondanhänger","Pendentif lunaire","Colgante lunar","Pendente lunare"],
  "grade": ["일반","Common","普通","通常","普通","Thường","Обыч.","Comum","Normal","Commun","Común","Comune"],
  "match": ["도술","Arts","道术","道術","道術","Phép","Магия","Magia","Magie","Magie","Magia","Magia"],
  "effect": ["공격 속도 +8%","Attack speed +8%","攻速+8%","攻撃速度+8%","攻擊速度 +8%","Tốc đánh +8%","Скорость атаки +8%","Velocidade de ataque +8%","Angriffstempo +8%","Vitesse d’attaque +8%","Velocidad de ataque +8%","Velocità d’attacco +8%"],
  "shred": 12,
  "parts": []
},
{
  "art": "jade",
  "name": ["청옥 해치패","Haechi Jade","青玉獬豸牌","青玉ヘチの札","青玉獬豸牌","Ngọc Haechi","Нефрит Хэчхи","Jade de Haechi","Haechi-Jade","Jade de Haechi","Jade de Haechi","Giada di Haechi"],
  "grade": ["영웅","Heroic","英雄","英雄","英雄","Anh hùng","Героич.","Heroico","Heroisch","Héroïque","Heroico","Eroico"],
  "match": ["도술","Arts","道术","道術","道術","Phép","Магия","Magia","Magie","Magie","Magia","Magia"],
  "effect": ["공격력 +15%, 단일 대상 피해 +12%","ATK +15%, single-target damage +12%","攻击+15%，单体伤害+12%","攻撃力+15%、単体ダメージ+12%","攻擊力 +15% · 單體傷害 +12%","Công +15% · Sát thương đơn mục tiêu +12%","Атака +15% · Урон по одной цели +12%","ATQ +15% · Dano em alvo único +12%","Angriff +15% · Einzelzielschaden +12%","ATQ +15% · Dégâts monocibles +12%","ATQ +15% · Daño a un objetivo +12%","ATT +15% · Danni a un bersaglio +12%"],
  "shred": 18,
  "parts": ["talisman","insignia"]
},
{
  "art": "pass",
  "name": ["산령 호패","Mountain Pass","山灵号牌","山霊の牌","山靈號牌","Thẻ Sơn Linh","Знак горного духа","Selo da Montanha","Bergsiegel","Insigne de la montagne","Placa de la montaña","Tessera montana"],
  "grade": ["영웅","Heroic","英雄","英雄","英雄","Anh hùng","Героич.","Heroico","Heroisch","Héroïque","Heroico","Eroico"],
  "match": ["무예","Arms","武艺","武芸","武藝","Võ","Бой","Armas","Waffen","Armes","Armas","Armi"],
  "effect": ["보스 피해 +15%, 공격력 +10%","Boss damage +15%, ATK +10%","首领伤害+15%，攻击+10%","ボスダメージ+15%、攻撃力+10%","首領傷害 +15% · 攻擊力 +10%","Sát thương lên trùm +15% · Công +10%","Урон по боссам +15% · Атака +10%","Dano a chefes +15% · ATQ +10%","Bossschaden +15% · Angriff +10%","Dégâts aux boss +15% · ATQ +10%","Daño a jefes +15% · ATQ +10%","Danni ai boss +15% · ATT +10%"],
  "shred": 18,
  "parts": ["beads","seal"]
},
{
  "art": "orb",
  "name": ["해치 심판옥","Judgment Orb","獬豸审判玉","ヘチの裁き玉","獬豸審判玉","Ngọc Phán Xét","Сфера суда","Orbe do Julgamento","Urteilskugel","Orbe du jugement","Orbe del juicio","Sfera del giudizio"],
  "grade": ["전설","Legend","传说","伝説","傳說","Huyền thoại","Легендарный","Lendário","Legendär","Légendaire","Legendario","Leggendario"],
  "match": ["공용","All","通用","共通","通用","Mọi loại","Любой тип","Todos","Alle","Tous","Todos","Tutti"],
  "effect": ["공격력 +22%, 보스 피해 +20%","ATK +22%, boss damage +20%","攻击+22%，首领伤害+20%","攻撃力+22%、ボスダメージ+20%","攻擊力 +22% · 首領傷害 +20%","Công +22% · Sát thương lên trùm +20%","Атака +22% · Урон по боссам +20%","ATQ +22% · Dano a chefes +20%","Angriff +22% · Bossschaden +20%","ATQ +22% · Dégâts aux boss +20%","ATQ +22% · Daño a jefes +20%","ATT +22% · Danni ai boss +20%"],
  "shred": 24,
  "parts": ["jade","pass"]
}
];
const scenes = [
{
  "art": "wall",
  "title": ["초가 돌담길","Stone Wall","茅屋石墙路","茅屋の石垣","茅屋石牆路","Đường tường đá","Дорога у стены","Muro de pedra","Steinmauer","Mur de pierre","Muro de piedra","Muro di pietra"],
  "song": ["돌담 너머 까치 소리","Beyond the Wall","墙外鹊声","石垣の向こうのカササギ","牆外鵲聲","Bên kia tường","За стеной","Além do muro","Hinter der Mauer","Derrière le mur","Tras el muro","Oltre il muro"],
  "track": "M002_ready",
  "stage": 1,
  "terrain": ["장승 앞 그늘에서 적의 이동 속도가 18% 줄어듭니다.","Enemies slow by 18% in the shade before the totem.","长栍前阴影内敌人减速18%。","道祖柱前の日陰で敵の移動速度が18%低下。","長栍前的陰影使敵人減速18%。","Bóng râm trước cột hộ vệ làm chậm địch 18%.","В тени перед тотемом враги замедляются на 18%.","A sombra diante do totem reduz a velocidade em 18%.","Im Schatten vor dem Totem sind Gegner 18% langsamer.","Les ennemis ralentissent de 18% à l’ombre du totem.","La sombra ante el tótem ralentiza a los enemigos un 18%.","L’ombra davanti al totem rallenta i nemici del 18%."]
},
{
  "art": "village",
  "title": ["한옥 처마길","Hanok Lane","韩屋檐路","韓屋の軒道","韓屋簷路","Mái hiên hanok","Карниз ханока","Viela hanok","Hanok-Gasse","Allée des hanoks","Calle hanok","Vicolo hanok"],
  "song": ["처마 끝에 머문 볕","Sun on the Eaves","檐角阳光","軒先の陽だまり","簷角陽光","Nắng trên mái","Солнце на крыше","Sol no beiral","Sonne am Dach","Soleil sur les toits","Sol en el alero","Sole sul tetto"],
  "track": "M024_ready",
  "stage": 1,
  "terrain": ["왼쪽 회차로에서 인접 연계된 수호령의 직접 타격에 14%가 더해집니다.","Direct hits from linked guardians deal +14% on the left bend.","左侧弯道上，相邻连携守护灵的直接攻击伤害+14%。","左の折返しで隣接連携中の直接攻撃が14%増加。","左側彎道上，相鄰連攜的守護靈直接命中時傷害增加14%。","Ở khúc cua trái, đòn trực tiếp của hộ vệ liên kết gây thêm 14% sát thương.","На левом повороте прямые удары связанных стражей наносят на 14% больше урона.","Na curva à esquerda, golpes diretos de guardiões ligados causam 14% mais dano.","In der Linkskurve verursachen direkte Treffer verbundener Wächter 14% mehr Schaden.","Dans le virage gauche, les coups directs des gardiens liés infligent 14% de dégâts en plus.","En la curva izquierda, los golpes directos de guardianes enlazados infligen un 14% más de daño.","Nella curva a sinistra i colpi diretti dei guardiani legati infliggono il 14% di danni in più."]
},
{
  "art": "paddy",
  "title": ["논두렁 길","Paddy Path","田埂小路","畦道","田埂小路","Đường bờ ruộng","Межа","Arrozal","Reisfeldweg","Rizière","Arrozal","Risaia"],
  "song": ["벼 이삭의 물결","Waves of Rice","稻浪","稲穂の波","稻浪","Sóng lúa","Волны риса","Ondas de arroz","Wogen im Reisfeld","Vagues de riz","Olas de arroz","Onde di riso"],
  "track": "M003_ready",
  "stage": 1,
  "terrain": ["물 댄 논은 적 이동 속도 −20%, 마른 논은 +12%입니다. 매 웨이브 서로 바뀝니다.","Flooded fields slow by 20%, dry fields speed up by 12%. They swap each wave.","水田减速20%，旱田加速12%，每波互换。","水田は移動速度−20%、乾いた田は+12%。毎波交代。","水田減速20%，旱田加速12%。每波互換。","Ruộng ngập làm chậm 20%, ruộng khô tăng tốc 12%. Đổi chỗ mỗi đợt.","Залитое поле замедляет на 20%, сухое ускоряет на 12%. Они меняются каждую волну.","O campo alagado desacelera em 20% e o seco acelera em 12%. Eles se alternam a cada onda.","Nasse Felder bremsen um 20%, trockene beschleunigen um 12%. Sie wechseln jede Welle.","Les parcelles inondées ralentissent de 20%, les sèches accélèrent de 12%. Elles alternent à chaque vague.","Los arrozales inundados ralentizan un 20% y los secos aceleran un 12%. Se alternan en cada oleada.","I campi allagati rallentano del 20%, quelli asciutti accelerano del 12%. Si alternano a ogni ondata."]
},
{
  "art": "garden",
  "title": ["매화 정원","Plum Garden","梅花庭院","梅の庭","梅花庭院","Vườn mai","Сливовый сад","Jardim de ameixas","Pflaumengarten","Jardin des pruniers","Jardín de ciruelos","Giardino dei pruni"],
  "song": ["매화 한 잎 돌아와","One Plum Petal","一瓣梅花归来","梅一輪の帰り道","一瓣梅花歸來","Một cánh mai","Лепесток сливы","Pétala de ameixeira","Eine Pflaumenblüte","Pétale de prunier","Pétalo de ciruelo","Petalo di pruno"],
  "track": "M004_ready",
  "stage": 2,
  "terrain": ["꽃잎이 흩날리는 원호에서는 무예와 도술의 협공 보너스가 12%p 오릅니다.","Petal arcs add 12 points to the Arms and Arts combo bonus.","花瓣飘落的弧段内，武艺与道术夹击加成提高12个百分点。","花びらが舞う弧で武芸と道術の挟撃ボーナスが12ポイント上昇。","花瓣飛舞的彎道上，武藝與道術的夾擊加成提高12個百分點。","Cung đường hoa rơi tăng 12 điểm phần trăm thưởng phối hợp Võ và Phép.","На дуге с лепестками бонус за сочетание боя и магии растёт на 12 п. п.","Na curva das pétalas, o bônus de combo de armas e magia ganha 12 pontos percentuais.","Im Blütenbogen steigt der Kombobonus für Waffen und Magie um 12 Prozentpunkte.","Dans la courbe aux pétales, le bonus de combo armes et magie augmente de 12 points.","La curva de los pétalos añade 12 puntos al bono de combo de armas y magia.","Nella curva dei petali il bonus combo di armi e magia aumenta di 12 punti percentuali."]
},
{
  "art": "pine",
  "title": ["소나무 고갯길","Pine Pass","松林山道","松の峠道","松林山道","Đèo thông","Сосновый перевал","Passo dos pinhos","Kiefernpass","Col des pins","Paso de los pinos","Passo dei pini"],
  "song": ["솔향을 따라","Follow the Pine","循松香而行","松の香りを追って","循松香而行","Theo hương thông","Запах хвои","Aroma de pinho","Dem Kiefernduft nach","Parfum de pin","Aroma de pino","Profumo di pino"],
  "track": "M006_ready",
  "stage": 2,
  "terrain": ["오르막에서 적 이동 속도 −18%, 내리막에서 +20%가 적용됩니다.","Enemies move 18% slower uphill and 20% faster downhill.","敌人上坡减速18%，下坡加速20%。","登りで敵の移動速度−18%、下りで+20%。","敵人上坡減速18%，下坡加速20%。","Địch lên dốc chậm 18%, xuống dốc nhanh 20%.","В гору враги идут на 18% медленнее, под гору на 20% быстрее.","Na subida os inimigos ficam 18% mais lentos e na descida, 20% mais rápidos.","Bergauf sind Gegner 18% langsamer, bergab 20% schneller.","Les ennemis ralentissent de 18% en montée et accélèrent de 20% en descente.","Los enemigos van un 18% más despacio al subir y un 20% más rápido al bajar.","I nemici rallentano del 18% in salita e accelerano del 20% in discesa."]
},
{
  "art": "pond",
  "title": ["연못 돌다리","Pond Bridge","池塘石桥","池の石橋","池塘石橋","Cầu đá","Каменный мост","Ponte de pedra","Steinbrücke","Pont de pierre","Puente de piedra","Ponte di pietra"],
  "song": ["징검돌 건너","Across the Stones","踏过汀步","飛び石を渡って","踏過汀步","Qua lối đá","По камням","Pelas pedras","Über die Steine","De pierre en pierre","Sobre las piedras","Sulle pietre"],
  "track": "M022_ready",
  "stage": 2,
  "terrain": ["물결이 닿은 다리에서 적 이동 속도가 28% 줄어듭니다. 3초마다 다음 돌로 옮겨갑니다.","The ripple slows by 28% and moves to the next stone every 3s.","波纹所在的桥上敌人减速28%，每3秒移至下一块石。","波の届く橋で28%減速。3秒ごとに次の石へ移動。","水波使敵人減速28%，每3秒移到下一塊石頭。","Gợn sóng làm chậm 28% và chuyển sang hòn đá tiếp theo mỗi 3 giây.","Рябь замедляет на 28% и каждые 3 с переходит на следующий камень.","A onda desacelera em 28% e passa à pedra seguinte a cada 3 s.","Die Welle bremst um 28% und wandert alle 3 s zum nächsten Stein.","L’onde ralentit de 28% et passe à la pierre suivante toutes les 3 s.","La onda ralentiza un 28% y pasa a la siguiente piedra cada 3 s.","L’onda rallenta del 28% e passa alla pietra successiva ogni 3 s."]
},
{
  "art": "king2",
  "title": ["자개 나룻길","Pearl Ferry","螺钿渡口","螺鈿の渡し","螺鈿渡口","Bến xà cừ","Лунная пристань","Balsa de nácar","Perlmuttfähre","Bac de nacre","Ferri de nácar","Molo di perla"],
  "song": ["물비늘에 박은 별","Stars on Water","粼波嵌星","水面に散る星","粼波嵌星","Sao trên mặt nước","Звёзды на воде","Estrelas na água","Sterne auf dem Wasser","Étoiles sur l’eau","Estrellas en el agua","Stelle sull’acqua"],
  "track": "M026_ready",
  "stage": 3,
  "terrain": ["금빛은 무예, 옥빛은 도술이 강합니다. 맞는 피해 +18%, 다른 피해 −10%입니다.","Gold favors Arms, jade favors Arts. Matching damage +18%, other −10%.","金色强化武艺，绿色强化道术。匹配伤害+18%，其他−10%。","金色は武芸、翡翠色は道術が有利。一致+18%、不一致−10%。","金色強化武藝，玉色強化道術。相符傷害+18%，其他傷害−10%。","Vàng ưu tiên Võ, ngọc ưu tiên Phép. Đúng loại +18% sát thương, khác loại −10%.","Золото усиливает бой, нефрит — магию. Урон нужного типа +18%, другого −10%.","O ouro favorece armas e o jade, magia. Dano do tipo certo +18%, do outro −10%.","Gold stärkt Waffen, Jade stärkt Magie. Passender Schaden +18%, anderer −10%.","L’or favorise les armes et le jade la magie. Dégâts du bon type +18%, sinon −10%.","El oro favorece las armas y el jade la magia. Daño afín +18%, otro −10%.","L’oro favorisce le armi, la giada la magia. Danni affini +18%, altri −10%."]
},
{
  "art": "market",
  "title": ["황토 장터","Clay Market","黄土集市","黄土の市場","黃土集市","Chợ đất đỏ","Глиняный рынок","Feira de barro","Lehmmarkt","Marché d’argile","Mercado de barro","Mercato d’argilla"],
  "song": ["장날의 발걸음","Market Footsteps","集市脚步","市の日の足音","集市腳步","Bước chân phiên chợ","Шаги на рынке","Passos na feira","Schritte auf dem Markt","Pas au marché","Pasos en el mercado","Passi al mercato"],
  "track": "M012_ready",
  "stage": 3,
  "terrain": ["매 웨이브 입구와 장승이 바뀝니다. 시장 교차로를 두 번 지날 때 받는 피해가 12% 늘어납니다.","Entrance and totem swap each wave. Both passes through the market crossing deal +12% damage.","每波交换入口与长栍。两次经过集市路口时受到伤害+12%。","毎波入口と道祖柱が交代。市場の交差点を通る2回とも被ダメージ+12%。","入口與長栍每波互換。兩次穿過集市路口時，敵人受到的傷害增加12%。","Cổng và cột đổi chỗ mỗi đợt. Cả hai lần qua ngã tư, địch chịu thêm 12% sát thương.","Вход и тотем меняются местами каждую волну. На обоих проходах через перекрёсток враги получают на 12% больше урона.","Entrada e totem trocam de lado a cada onda. Nas duas passagens pelo cruzamento, os inimigos sofrem 12% mais dano.","Eingang und Totem tauschen jede Welle die Plätze. An der Kreuzung erleiden Gegner beide Male 12% mehr Schaden.","Entrée et totem s’inversent à chaque vague. Les ennemis subissent 12% de dégâts en plus à chaque passage au carrefour.","Entrada y tótem se intercambian en cada oleada. Ambos pasos por el cruce aumentan el daño recibido un 12%.","Ingresso e totem si scambiano a ogni ondata. I nemici subiscono il 12% di danni in più in entrambi i passaggi all’incrocio."]
},
{
  "art": "steps",
  "title": ["청자 계단길","Jade Steps","青瓷阶梯","青磁の階段","青瓷階梯","Bậc men ngọc","Нефритовые ступени","Escada de celadon","Seladontreppe","Escalier de céladon","Escalera de celadón","Scala di celadon"],
  "song": ["옥빛 층계","Jade Stairs","碧玉台阶","翡翠の階段","玉色階梯","Thềm ngọc","Нефритовая лестница","Degraus de jade","Jadestufen","Marches de jade","Escalones de jade","Gradini di giada"],
  "track": "M030_ready",
  "stage": 3,
  "terrain": ["울림이 맺힌 계단에서 적은 16% 빨라집니다. 둔화나 표식이 있으면 가속 대신 받는 피해가 22% 늘어납니다.","Resonant steps speed enemies by 16%. Slowed or marked enemies instead take +22% damage.","共鸣台阶上敌人加速16%。被减速或标记时改为受到伤害+22%。","共鳴の段で敵が16%加速。減速か印があれば加速せず被ダメージ+22%。","共鳴階梯使敵人加速16%。被減速或標記的敵人改為多受22%傷害。","Bậc cộng hưởng tăng tốc 16%. Địch bị làm chậm hoặc đánh dấu sẽ chịu thêm 22% sát thương thay cho tăng tốc.","Ступени ускоряют на 16%. Замедленные или отмеченные враги вместо ускорения получают на 22% больше урона.","Os degraus aceleram em 16%. Inimigos lentos ou marcados recebem 22% mais dano em vez de acelerar.","Die Stufen beschleunigen um 16%. Verlangsamte oder markierte Gegner erleiden stattdessen 22% mehr Schaden.","Les marches accélèrent de 16%. Les ennemis ralentis ou marqués subissent à la place 22% de dégâts en plus.","Los escalones aceleran un 16%. Los enemigos ralentizados o marcados reciben un 22% más de daño en su lugar.","I gradini accelerano del 16%. I nemici rallentati o marcati subiscono invece il 22% di danni in più."]
}
];
const find = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const codes = ['ko','en','zh-Hans','ja','zh-Hant','vi','ru','pt-BR','de','fr','es','it'];
const mediaCodes = ['ko','en','zh_CN','ja','zh_TW','vi','ru','pt_BR','de','fr','es','it'];
const names = all('#languages button');
function localeIndex(tag){
  if(typeof tag!=='string')return -1;
  const exact=codes.indexOf(tag);
  if(exact>=0)return exact;
  try {
    const locale=new Intl.Locale(tag.replaceAll('_','-'));
    if(locale.language==='zh'){
      const traditional=locale.script ? locale.script==='Hant' : ['TW','HK','MO'].includes(locale.region);
      return codes.indexOf(traditional?'zh-Hant':'zh-Hans');
    }
    return codes.findIndex(code=>code.split('-')[0]===locale.language);
  } catch {return -1}
}
function detectLanguage(preferences){
  for(const tag of preferences){
    const index=localeIndex(tag);
    if(index!==-1)return index;
  }
  return codes.indexOf('en');
}
let lang=detectLanguage(navigator.languages || [navigator.language]), current=0, scene=0, active=0;
let foe=monsters.findIndex(row=>row.art==='storm-tiger'), gear=items.findIndex(row=>row.art==='orb');
try {
  const choice = localStorage.getItem('hanji-moon.language') || localStorage.getItem('jangseung.language');
  if (codes.includes(choice)) lang = codes.indexOf(choice);
} catch {}
const addressLocale=localeIndex(new URLSearchParams(location.search).get('lang'));
if(addressLocale>=0)lang=addressLocale;
const musicVersion='night-film-1';
const videoVersion='moonlight-1';
function mediaPath(filename){
  const prefix=lang===0 && !['pick.webp','equip.webp','coop.webp'].includes(filename)?'':mediaCodes[lang]+'-';
  const version=filename.endsWith('.webp')?'lantern-1':videoVersion;
  return 'assets/'+prefix+filename+'?v='+version;
}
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
    const visible=buttons.filter(b=>!b.hidden);
    const i=visible.indexOf(document.activeElement);
    const to=e.key==='Home'?0:e.key==='End'?visible.length-1:(i+(e.key==='ArrowRight'?1:-1)+visible.length)%visible.length;
    visible[to].focus();
    callback(buttons.indexOf(visible[to]));
  });
  return buttons;
};
const portraitButtons=tabs(find('#thumbs'),spirits,showSpirit);
const tierButtons=tabs(find('#tiers'),[1,2,3],index=>{
  showSpirit(spirits.findIndex(s=>s.tier===index+1));
});
const byArt=new Map(spirits.map((s,i)=>[s.art,i]));
const results=spirits.map(s=>spirits.filter(target=>target.recipes.some(pair=>pair.includes(s.art))));
const tierCounts=tierButtons.map((_,i)=>spirits.filter(s=>s.tier===i+1).length);
portraitButtons.forEach((b,i)=>{
  const img=new Image();
  img.loading='lazy';
  img.alt='';
  img.src='assets/'+spirits[i].art+'.webp?v=0.20.20';
  b.append(img);
});
// Some in-game translations share a name across tiers.
function spiritName(item){
  const name=item.name[lang];
  const shared=spirits.some(other=>other!==item && other.name[lang]===name);
  return shared ? name+' ('+tr('tier'+item.tier)+')' : name;
}
function recipeButton(art){
  const index=byArt.get(art);
  const button=document.createElement('button');
  write(button,spiritName(spirits[index]));
  button.onclick=()=>{
    showSpirit(index);
    const heading=find('#spiritName');
    heading.tabIndex=-1;
    heading.focus({preventScroll:true});
    if(heading.getBoundingClientRect().top<find('header').offsetHeight){
      heading.scrollIntoView({block:'center'});
    }
  };
  return button;
}
function showSpirit(i){
  current=i;
  const item=spirits[i];
  const img=find('#heroArt');
  img.src='assets/'+item.art+'.webp?v=0.20.20';
  img.alt=spiritName(item);
  write(find('#spiritName'),img.alt);
  write(find('#story'),item.story[lang]);
  const range=item.range.toLocaleString(codes[lang],{maximumFractionDigits:2});
  find('#traits').replaceChildren(tr('tier'+item.tier),document.createElement('i'),tr(item.school?'artsSchool':'armsSchool'),document.createElement('i'),tr('dist')+' '+range+tr('unit'));
  tierButtons.forEach((b,j)=>{
    write(b,tr('tier'+(j+1))+' · '+tierCounts[j]);
    b.setAttribute('aria-pressed',item.tier===j+1);
  });
  portraitButtons.forEach((b,j)=>{
    b.hidden=item.tier!==spirits[j].tier;
    label(b,spiritName(spirits[j]));
    b.setAttribute('aria-pressed',i===j);
  });
  find('#thumbs').dataset.tier=item.tier;
  const box=find('#recipes');
  box.replaceChildren();
  if(item.recipes.length){
    const label=document.createElement('strong');
    write(label,tr('needs')+' · 1★ + 1★');
    box.append(label);
    for(const [left,right] of item.recipes){
      const row=document.createElement('div');
      row.append(recipeButton(left),' + ',recipeButton(right));
      box.append(row);
    }
  }else{
    const label=document.createElement('strong');
    write(label,tr('makes'));
    box.append(label,...results[i].map(s=>recipeButton(s.art)));
  }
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
  for(let i=0;i<4;i++){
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
  find('#example').src=mediaPath(['pick.webp','equip.webp','king.webp','coop.webp'][i]);
  find('#example').alt=tr('f'+i);
}
const viewer=find('#viewer'), video=find('video'), full=find('#full');
function openMedia(mode){
  const isFilm=mode==='film';
  full.hidden=isFilm;
  video.hidden=!isFilm;
  if(isFilm){
    stopSong();
    video.poster=mediaPath('garden.webp');
    const clip=mediaPath('gameplay.mp4');
    if(video.getAttribute('src')!==clip) video.src=clip;
    video.currentTime=0;
  } else {
    const source=find(mode==='feature'?'#example':'#view');
    full.src=source.src;
    full.alt=source.alt;
  }
  const caption=tr('edition')+' · '+names[lang].textContent;
  write(find('#media-caption'),caption);
  label(viewer,(isFilm?tr('watch'):full.alt)+' · '+caption);
  viewer.showModal();
  if(isFilm) video.play().catch(()=>{});
}
all('[data-watch]').forEach(el=>el.addEventListener('click',()=>openMedia('film')));
find('.screen').onclick=()=>openMedia('feature');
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
  player.src='assets/'+scenes[scene].track+'.mp3?v='+musicVersion;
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
const titleHeading=find('#game-title');
const titleArt=new Image(1080,540);
titleArt.className='title-art';
titleArt.alt='';
titleArt.fetchPriority='high';
titleHeading.prepend(titleArt);
// Reserve the same space for text until the matching language artwork loads.
titleArt.addEventListener('load',()=>{
  titleHeading.classList.toggle('has-art',titleArt.complete && titleArt.naturalWidth>0);
});
titleArt.addEventListener('error',()=>titleHeading.classList.remove('has-art'));
function translate(i){
  if(i!==lang){
    full.removeAttribute('src');
    if(video.hasAttribute('src')){
      video.removeAttribute('poster');
      video.removeAttribute('src');
      video.load();
    }
  }
  lang=i;
  document.documentElement.lang=codes[i];
  const [series,subtitle]=tr('title').split(': ');
  for(const el of all('.series'))write(el,series);
  const ink='assets/hanji-ink-'+(codes[i]==='ko'?'ko':'en')+'.webp';
  for(const anchor of all('.brand')){
    anchor.setAttribute('aria-label',tr('title'));
    const mark=anchor.querySelector('.wordmark');
    if(mark.getAttribute('src')===ink)continue;
    mark.hidden=true;
    mark.onload=()=>{mark.hidden=false};
    mark.onerror=()=>{mark.hidden=true};
    mark.src=ink;
  }
  titleHeading.setAttribute('aria-label',tr('title'));
  const logo='assets/hanji-title-'+(codes[i]==='ko'?'ko':'en')+'.webp?v=ghost-1';
  if(titleArt.getAttribute('src')!==logo){
    titleHeading.classList.remove('has-art');
    titleArt.src=logo;
  }
  write(find('#game-title .subtitle'),subtitle);
  document.title=tr('title')+' | '+tr('genre');
  find('meta[name=description]').content=tr('title')+' · '+tr('pitch').replace('\n',' ')+' '+tr('edition')+' · '+tr('spiritLead');
  for(const el of all('[data-k]'))write(el,tr(el.dataset.k));
  write(language.querySelector('span'),names[lang].textContent);
  names.forEach((b,j)=>b.setAttribute('aria-pressed',j===lang));
  for(const [selector,key] of Object.entries({'#dismiss':'close','.top':'top','#toggle':'menu','.next':'next','.prev':'prev','.enlarge':'zoom','.screen':'zoom','.scroll':'navGuard'})){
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
  for(const j of [1,2,4,0,3]){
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
  const url=new URL(location.href);
  if(url.searchParams.has('lang')){
    url.searchParams.set('lang',codes[i]);
    history.replaceState(null,'',url);
  }
  markSection();
  language.focus({preventScroll:true});
  try{localStorage.setItem('hanji-moon.language',codes[i])} catch {}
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
