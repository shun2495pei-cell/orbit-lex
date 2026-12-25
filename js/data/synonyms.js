/* ==========================================================================
   ORBIT LEX — Synonym & Paraphrase Arena Dataset
   1. SYNONYM_ARENAS : 文脈・ニュアンスに最適な類義語を選ぶ実戦問題
   2. PARAPHRASE_PAIRS : TOEIC・論文の言い換えスピードマッチ用ペア
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.SYNONYM_ARENAS = [
  {
    id: "s001",
    groupTitle: "「高める・増やす」の使い分け",
    track: "materials",
    promptEn: "Applying a thermal barrier coating significantly ___ the heat resistance of turbine blades.",
    promptJa: "遮熱コーティングを施すことで、タービンブレードの耐熱性が大幅に向上する。",
    answer: "enhances",
    options: ["enhances", "expands", "enlarges", "multiplies"],
    nuances: [
      { word: "enhance", note: "品質・性能・耐性などの「質や価値」をさらに引き上げる（本問の正解）" },
      { word: "expand", note: "体積・面積・事業規模などを「広げる・膨張させる」" },
      { word: "enlarge", note: "写真・穴・サイズなどの「物理的大きさ」を大きくする" },
      { word: "multiply", note: "数を「掛け算的に急増させる」" }
    ]
  },
  {
    id: "s002",
    groupTitle: "「脆い・壊れやすい」の使い分け",
    track: "materials",
    promptEn: "Although ceramics are extremely hard, they tend to be ___ and fracture without much plastic deformation.",
    promptJa: "セラミックスは極めて硬いものの、脆い傾向があり、大きな塑性変形なしに破断する。",
    answer: "brittle",
    options: ["brittle", "weak", "soft", "delicate"],
    nuances: [
      { word: "brittle", note: "材料力学の「脆性」：硬くても変形せずパキッと割れる性質（正解）" },
      { word: "weak", note: "強度が低いこと全般（セラミックスは圧縮強度などは強いので不適）" },
      { word: "soft", note: "硬さが低い・柔らかい（hardと矛盾）" },
      { word: "delicate", note: "繊細で扱い注意な（精密機器やガラス工芸など）" }
    ]
  },
  {
    id: "s003",
    groupTitle: "「正確 vs 精密」の使い分け",
    track: "core",
    promptEn: "The sensor readings were tightly clustered, meaning they were ___, even though they were offset from the true value.",
    promptJa: "センサーの測定値は狭い範囲に集まっており、真値からはズレていたものの「精密」であった。",
    answer: "precise",
    options: ["precise", "accurate", "rough", "valid"],
    nuances: [
      { word: "precise", note: "ばらつきが小さく再現性が高い「精密さ」（正解）" },
      { word: "accurate", note: "真の値（ターゲット中心）に近い「正確さ」" },
      { word: "rough", note: "おおまかな・概算の" },
      { word: "valid", note: "論理的・法的に妥当な・有効な" }
    ]
  },
  {
    id: "s004",
    groupTitle: "「耐える」の使い分け",
    track: "materials",
    promptEn: "Spacecraft heat shields must ___ intense aerodynamic heating during atmospheric reentry.",
    promptJa: "宇宙機の耐熱シールドは大気圏再突入時の強烈な空力加熱に耐えなければならない。",
    answer: "withstand",
    options: ["withstand", "suffer", "undergo", "accept"],
    nuances: [
      { word: "withstand", note: "圧力・高温・衝撃に対して壊れずに「耐え抜く」（正解）" },
      { word: "suffer", note: "損傷や悪影響を「被る・苦しむ」" },
      { word: "undergo", note: "試験・熱処理・変化などを「経験する・受ける」（耐え抜く含意はない）" },
      { word: "accept", note: "提案や条件を「受け入れる」" }
    ]
  },
  {
    id: "s005",
    groupTitle: "「守る・従う」の使い分け（TOEIC頻出）",
    track: "toeic",
    promptEn: "All structural components must ___ with international aerospace safety regulations.",
    promptJa: "すべての構造部品は国際的な航空宇宙安全規制に準拠しなければならない。",
    answer: "comply",
    options: ["comply", "obey", "follow", "agree"],
    nuances: [
      { word: "comply (+ with)", note: "規則・法律・仕様に公式に「準拠する」（後ろにwithが来る決定打！）" },
      { word: "obey", note: "他動詞（with不要）。命令やルールに従う" },
      { word: "follow", note: "他動詞（with不要）。手順や指示に従う" },
      { word: "agree (+ with)", note: "人や意見に「同意する」（規制準拠には使わない）" }
    ]
  },
  {
    id: "s006",
    groupTitle: "「減らす・緩和する」の使い分け",
    track: "toeic",
    promptEn: "Engineers added a damper system to ___ the risk of resonance during rocket launch.",
    promptJa: "技術者たちはロケット打ち上げ時の共振リスクを軽減するためダンパーシステムを追加した。",
    answer: "mitigate",
    options: ["mitigate", "shrink", "shorten", "narrow"],
    nuances: [
      { word: "mitigate", note: "リスク・被害・悪影響の深刻さを「軽減・緩和する」（正解）" },
      { word: "shrink", note: "布・体積・市場などが物理的に「縮む」" },
      { word: "shorten", note: "長さや時間を「短くする」" },
      { word: "narrow", note: "幅や選択肢を「狭める」" }
    ]
  },
  {
    id: "s007",
    groupTitle: "「示す（実験結果・材料特性）」の使い分け",
    track: "materials",
    promptEn: "The new titanium alloy ___ remarkable fatigue resistance even after 10 million cycles.",
    promptJa: "その新しいチタン合金は1,000万サイクル後も顕著な耐疲労性を示した。",
    answer: "exhibited",
    options: ["exhibited", "explained", "claimed", "expressed"],
    nuances: [
      { word: "exhibit", note: "材料・試料が特定の「特性や挙動を示す・呈する」（論文最頻出・正解）" },
      { word: "explain", note: "理由や仕組みを言葉で「説明する」" },
      { word: "claim", note: "人が事実だと「主張する」" },
      { word: "express", note: "感情や意見を「表現する」" }
    ]
  },
  {
    id: "s008",
    groupTitle: "「実施する（実験）」のコロケーション",
    track: "core",
    promptEn: "Our research group will ___ a series of tensile tests at cryogenic temperatures next week.",
    promptJa: "私たちの研究グループは来週、極低温で一連の引張試験を実施する予定だ。",
    answer: "conduct",
    options: ["conduct", "make", "create", "produce"],
    nuances: [
      { word: "conduct", note: "実験・調査・研究を「実施する」の定番コロケーション（正解）" },
      { word: "make", note: "make an experiment は不自然（make a mistake / decision 等）" },
      { word: "create", note: "新しい物やデザインを「創造する」" },
      { word: "produce", note: "製品や結果を「生み出す・生産する」" }
    ]
  },
  {
    id: "s009",
    groupTitle: "「抑制する・止める」の使い分け",
    track: "materials",
    promptEn: "Adding trace amounts of niobium helps ___ grain growth during high-temperature annealing.",
    promptJa: "微量のニオブ添加は高温焼なまし中の結晶粒成長を抑制するのに役立つ。",
    answer: "suppress",
    options: ["suppress", "cancel", "reject", "forbid"],
    nuances: [
      { word: "suppress", note: "粒成長・振動・反応などの現象を「抑え込む・抑制する」（正解）" },
      { word: "cancel", note: "予定・予約・効果を「取り消す・打ち消す」" },
      { word: "reject", note: "提案や不良品を「却下する・はねる」" },
      { word: "forbid", note: "ルールで人に〜を「禁止する」" }
    ]
  },
  {
    id: "s010",
    groupTitle: "「実現可能な」の使い分け（TOEIC・研究提案）",
    track: "toeic",
    promptEn: "We need to evaluate whether manufacturing solar panels on the Moon is technically ___.",
    promptJa: "月面で太陽電池パネルを製造することが技術的に実現可能か評価する必要がある。",
    answer: "feasible",
    options: ["feasible", "capable", "accessible", "available"],
    nuances: [
      { word: "feasible", note: "計画・手法が技術的・経済的に「実行・実現可能である」（正解）" },
      { word: "capable", note: "人や機器に〜する「能力がある」（be capable of ...）" },
      { word: "accessible", note: "場所・情報に「アクセスしやすい」" },
      { word: "available", note: "物や人が「入手可能・利用可能である」" }
    ]
  },
  {
    id: "s011",
    groupTitle: "「予備的な・暫定的な」の使い分け",
    track: "toeic",
    promptEn: "These ___ findings from our initial pilot test are encouraging, though full-scale experiments are needed to confirm them.",
    promptJa: "本格的な確認実験が必要ではあるが、初期のパイロット試験によるこれらの予備的な発見は有望である。",
    answer: "preliminary",
    options: ["preliminary", "previous", "prior", "former"],
    nuances: [
      { word: "preliminary", note: "本格調査・本試験に先立つ「予備的・初期段階の」（正解）" },
      { word: "previous", note: "時間的に一つ「前の」（previous study＝先行研究）" },
      { word: "prior", note: "「事前の」（prior notice / prior to ...）" },
      { word: "former", note: "「元〜・前任の・前者の」" }
    ]
  },
  {
    id: "s012",
    groupTitle: "「かなり・相当な」のトラップ回避（TOEIC定番）",
    track: "toeic",
    promptEn: "Developing reusable launch vehicles requires a ___ investment of time and resources.",
    promptJa: "再使用型ロケットの開発には時間と資源の相当な投資が必要である。",
    answer: "considerable",
    options: ["considerable", "considerate", "considered", "considering"],
    nuances: [
      { word: "considerable", note: "量・程度が「かなりの、相当な」（正解）" },
      { word: "considerate", note: "人の性格が「思いやりのある」（超頻出ひっかけ！）" },
      { word: "considered", note: "熟慮された（a considered opinion）" },
      { word: "considering", note: "前置詞/接続詞「〜を考慮すると」" }
    ]
  },
  {
    id: "s013",
    groupTitle: "「食い違い・ズレ」の使い分け",
    track: "toeic",
    promptEn: "The team investigated the ___ between the finite-element simulation and the actual test data.",
    promptJa: "チームは有限要素シミュレーションと実測データの間の食い違いを調査した。",
    answer: "discrepancy",
    options: ["discrepancy", "distance", "diversity", "division"],
    nuances: [
      { word: "discrepancy", note: "本来一致すべき数値・記録・報告間の「食い違い・不一致」（正解）" },
      { word: "distance", note: "空間的な「距離」" },
      { word: "diversity", note: "「多様性」" },
      { word: "division", note: "「分割・部門」" }
    ]
  },
  {
    id: "s014",
    groupTitle: "「確認する・検証する」の使い分け",
    track: "core",
    promptEn: "Independent laboratory tests were conducted to ___ the manufacturer's strength claims.",
    promptJa: "メーカーの強度に関する主張を検証するため、独立した実験室試験が実施された。",
    answer: "verify",
    options: ["verify", "notice", "watch", "look"],
    nuances: [
      { word: "verify", note: "データや実験で主張・モデルの真偽を「検証・裏付けする」（正解）" },
      { word: "notice", note: "変化や存在にふと「気づく」" },
      { word: "watch", note: "動きを目で「見守る」" },
      { word: "look", note: "自動詞（look at 〜）。視線を向ける" }
    ]
  },
  {
    id: "s015",
    groupTitle: "「〜にもかかわらず」の文法×意味選択",
    track: "core",
    promptEn: "___ its extremely low weight, the carbon composite panel can support heavy structural loads.",
    promptJa: "極めて軽量であるにもかかわらず、その炭素複合材パネルは重い構造荷重を支えられる。",
    answer: "Despite",
    options: ["Despite", "Although", "However", "Whereas"],
    nuances: [
      { word: "Despite", note: "前置詞：直後に「名詞句（its extremely low weight）」を取る（正解）" },
      { word: "Although", note: "接続詞：直後に「主語＋動詞（SV）」が必要" },
      { word: "However", note: "副詞：文頭でコンマを打って使う（名詞句は直後に置けない）" },
      { word: "Whereas", note: "接続詞：SVを導いて対比を表す" }
    ]
  },
  {
    id: "s016",
    groupTitle: "「改訂する・調整する」の使い分け",
    track: "materials",
    promptEn: "We ___ the sintering temperature profile to eliminate residual pores in the ceramic.",
    promptJa: "セラミック中の残留気孔を除去するため、焼結温度プロファイルを修正した。",
    answer: "modified",
    options: ["modified", "replaced", "exchanged", "transferred"],
    nuances: [
      { word: "modify", note: "元の設計・条件をベースに改善のため「一部修正・調整する」（正解）" },
      { word: "replace", note: "古いものを丸ごと別のものに「取り替える」" },
      { word: "exchange", note: "二者間で「交換する」" },
      { word: "transfer", note: "別の場所・人へ「移す・移動する」" }
    ]
  },
  {
    id: "s017",
    groupTitle: "「亀裂が進展する」の専門動詞",
    track: "materials",
    promptEn: "Under cyclic loading, a tiny surface notch can initiate a crack that ___ across the entire plate.",
    promptJa: "繰り返し荷重下では、微小な表面切欠きが起点となり亀裂が板全体へ進展することがある。",
    answer: "propagates",
    options: ["propagates", "improves", "rises", "climbs"],
    nuances: [
      { word: "propagate", note: "亀裂・波動・信号などが媒質の中を「伝播・進展する」（正解）" },
      { word: "improve", note: "状態が「良くなる」" },
      { word: "rise", note: "数値や温度が上へ「上昇する」" },
      { word: "climb", note: "坂やグラフが「登る」" }
    ]
  },
  {
    id: "s018",
    groupTitle: "「厳格な（基準）」のハイレベル言い換え",
    track: "toeic",
    promptEn: "Materials selected for manned spacecraft must meet ___ flammability and outgassing standards.",
    promptJa: "有人宇宙船に選ばれる材料は厳格な燃焼性・アウトガス基準を満たさなければならない。",
    answer: "stringent",
    options: ["stringent", "severe", "harsh", "cruel"],
    nuances: [
      { word: "stringent", note: "規制・品質基準・試験条件が「厳格な・厳しい」（正解）" },
      { word: "severe", note: "損傷・嵐・症状などが「深刻な・激しい」" },
      { word: "harsh", note: "宇宙環境や気候が「過酷な」（harsh space environment）" },
      { word: "cruel", note: "人や行為が「残酷な」" }
    ]
  },
  {
    id: "s019",
    groupTitle: "「包括的な vs 理解しやすい」のトラップ回避",
    track: "toeic",
    promptEn: "The professor recommended a ___ textbook covering all major classes of engineering materials, from metals and polymers to ceramics and composites.",
    promptJa: "教授は金属・高分子からセラミックス・複合材料まで主要な工学材料をすべて網羅した包括的な教科書を勧めた。",
    answer: "comprehensive",
    options: ["comprehensive", "comprehensible", "competitive", "comparable"],
    nuances: [
      { word: "comprehensive", note: "範囲が広く「包括的な・網羅的な」（正解）" },
      { word: "comprehensible", note: "内容が「理解しやすい・理解可能な」" },
      { word: "competitive", note: "「競争力のある」" },
      { word: "comparable", note: "「匹敵する・比較可能な」" }
    ]
  },
  {
    id: "s020",
    groupTitle: "「〜を確実にする」3兄弟の使い分け",
    track: "toeic",
    promptEn: "Double-checking the sensor calibration will ___ that the thermal data are reliable.",
    promptJa: "センサー校正を二重確認することで、熱データの信頼性が確実になる。",
    answer: "ensure",
    options: ["ensure", "insure", "assure", "secure"],
    nuances: [
      { word: "ensure (+ that節 / 名詞)", note: "結果や安全を「確実にする」（正解）" },
      { word: "insure", note: "車・建物などに「保険をかける」" },
      { word: "assure (+ 人 + that節)", note: "「人」に対して大丈夫だと請け合う（後ろに人が必須）" },
      { word: "secure", note: "資金・場所・ボルトなどを「確保する・固定する」（that節は取らない）" }
    ]
  },
  {
    id: "s021",
    groupTitle: "論文基礎：「定量 vs 定性」の使い分け",
    track: "academic",
    promptEn: "A ___ analysis was performed to measure the exact percentage of pores in each sintered sample.",
    promptJa: "各焼結試料中の気孔の正確な割合を数値測定するため、定量解析が行われた。",
    answer: "quantitative",
    options: ["quantitative", "qualitative", "tentative", "subjective"],
    nuances: [
      { word: "quantitative", note: "数値・割合・データ量で測る「定量的な」（exact percentageが決め手・正解）" },
      { word: "qualitative", note: "数値ではなく性質や見た目の傾向を述べる「定性的な」" },
      { word: "tentative", note: "仮の・暫定的な" },
      { word: "subjective", note: "主観的な（科学論文で避けたい表現）" }
    ]
  },
  {
    id: "s022",
    groupTitle: "論文考察：「〜に起因する」の定番動詞",
    track: "academic",
    promptEn: "The sudden drop in fracture toughness can be ___ to coarse carbides formed along grain boundaries.",
    promptJa: "破壊靭性の急激な低下は、結晶粒界に沿って形成された粗大な炭化物に起因すると考えられる。",
    answer: "attributed",
    options: ["attributed", "contributed", "distributed", "substituted"],
    nuances: [
      { word: "attribute (be attributed to)", note: "結果が「〜に起因すると考えられる」（論文考察の最重要構文・正解）" },
      { word: "contribute", note: "自動詞（受動態 be contributed to 〜 にせず能動態で使う）" },
      { word: "distribute", note: "「分布させる・配布する」" },
      { word: "substitute", note: "「〜を代わりに用いる・置換する」" }
    ]
  },
  {
    id: "s023",
    groupTitle: "論文結果：「先行研究と一致する」の使い分け",
    track: "academic",
    promptEn: "Our experimental stress-strain curves are highly ___ with the theoretical predictions reported last year.",
    promptJa: "私たちの実験による応力-ひずみ曲線は、昨年報告された理論予測と高い整合性を示している。",
    answer: "consistent",
    options: ["consistent", "persistent", "resistant", "insistent"],
    nuances: [
      { word: "consistent (+ with)", note: "データ・理論・先行研究と「一致している・整合性がある」（正解）" },
      { word: "persistent", note: "しつこい・持続的な（persistent problem）" },
      { word: "resistant (+ to)", note: "熱や腐食などに「耐性がある」（前置詞は to）" },
      { word: "insistent", note: "人が強く主張して譲らない" }
    ]
  },
  {
    id: "s024",
    groupTitle: "論文表現：「経験的 vs 理論的」の使い分け",
    track: "academic",
    promptEn: "Rather than deriving the formula from first principles, they proposed an ___ equation fitted to experimental data.",
    promptJa: "第一原理から式を導出するのではなく、彼らは実験データに適合させた経験式を提案した。",
    answer: "empirical",
    options: ["empirical", "theoretical", "hypothetical", "abstract"],
    nuances: [
      { word: "empirical", note: "理論導出ではなく実験・観測データから導かれた「経験的な・実証的な」（正解）" },
      { word: "theoretical", note: "理論に基づく（first principles側なので文脈と逆）" },
      { word: "hypothetical", note: "仮説上の・仮想の" },
      { word: "abstract", note: "抽象的な" }
    ]
  }
];

window.ORBIT_LEX.PARAPHRASE_PAIRS = [
  { source: "enhance", target: "improve / boost", tag: "TOEIC・論文", hint: "性能・品質を引き上げる" },
  { source: "substantial", target: "considerable / significant", tag: "TOEIC頻出", hint: "かなりの・大幅な" },
  { source: "feasible", target: "practical / viable", tag: "研究・ビジネス", hint: "実現可能な" },
  { source: "comply with", target: "conform to / adhere to", tag: "TOEIC頻出", hint: "規則に準拠する" },
  { source: "mitigate", target: "alleviate / reduce", tag: "宇宙・TOEIC", hint: "リスクや影響を緩和する" },
  { source: "prior to", target: "before", tag: "TOEIC・論文", hint: "〜より前に" },
  { source: "mandatory", target: "required / compulsory", tag: "TOEIC頻出", hint: "必須の・義務的な" },
  { source: "preliminary", target: "initial / early-stage", tag: "論文・TOEIC", hint: "予備的な・初期の" },
  { source: "conduct", target: "carry out / perform", tag: "実験・論文", hint: "（実験・調査を）実施する" },
  { source: "obtain", target: "acquire / gain", tag: "論文・TOEIC", hint: "（データ・結果を）得る" },
  { source: "eliminate", target: "remove completely", tag: "材料・TOEIC", hint: "完全に取り除く" },
  { source: "discrepancy", target: "inconsistency / mismatch", tag: "TOEIC 800+", hint: "数値や報告の食い違い" },
  { source: "withstand", target: "endure / resist", tag: "材料・宇宙", hint: "過酷な条件に耐える" },
  { source: "suppress", target: "inhibit / restrain", tag: "材料・論文", hint: "成長や反応を抑制する" },
  { source: "stringent", target: "strict / rigorous", tag: "TOEIC 800+", hint: "基準が厳格な" },
  { source: "streamline", target: "simplify / optimize", tag: "TOEIC頻出", hint: "工程を合理化する" },
  { source: "conventional", target: "traditional / existing", tag: "論文・発表", hint: "従来の" },
  { source: "crucial", target: "vital / critical", tag: "会話・論文", hint: "極めて重要な" },
  { source: "exceed", target: "surpass / go beyond", tag: "TOEIC・工学", hint: "基準や予想を上回る" },
  { source: "promptly", target: "immediately / without delay", tag: "TOEIC頻出", hint: "迅速に・即座に" },
  { source: "durable", target: "long-lasting / robust", tag: "材料・TOEIC", hint: "耐久性のある" },
  { source: "verify", target: "confirm / validate", tag: "研究・TOEIC", hint: "正しさを検証する" },
  { source: "consequently", target: "therefore / as a result", tag: "ライティング", hint: "その結果として" },
  { source: "homogeneous", target: "uniform / consistent", tag: "材料工学", hint: "均質な・均一な" },
  { source: "clarify", target: "elucidate / make clear", tag: "論文基礎", hint: "メカニズム等を解明する" },
  { source: "predominantly", target: "mainly / primarily", tag: "論文基礎", hint: "主に・大半が" },
  { source: "subsequent", target: "following / later", tag: "論文基礎", hint: "その後の・後続の" },
  { source: "approximately", target: "roughly / about", tag: "論文基礎", hint: "おおよそ・約" },
  { source: "attribute A to B", target: "ascribe A to B", tag: "論文考察", hint: "AはBに起因すると考える" },
  { source: "empirical", target: "experimental / evidence-based", tag: "論文基礎", hint: "経験的な・実験データに基づく" }
];
