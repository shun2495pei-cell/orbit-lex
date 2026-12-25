/* ==========================================================================
   ORBIT LEX — Sentence Builder & Collocation Dataset
   Stage 1: CHUNK_PUZZLES      (語順パズル — 英文の骨格を体で覚える)
   Stage 2: COLLOCATIONS       (コロケーション穴埋め — 自然な動詞・前置詞のペア)
   Stage 3: INSTANT_WRITING    (瞬間ライティング — 日→英アウトプット演習)
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.CHUNK_PUZZLES = [
  {
    id: "p001", track: "materials", level: 1,
    ja: "耐熱性を向上させるために、私たちは少量のチタンを添加した。",
    chunks: ["To improve", "heat resistance,", "we added", "a small amount of", "titanium."],
    grammarNote: "「〜するために」は文頭に To + 動詞原形 を置くと、論文・プレゼンで目的が一瞬で伝わる。"
  },
  {
    id: "p002", track: "materials", level: 1,
    ja: "従来の鋼と比較して、この合金ははるかに軽く、より強度が高い。",
    chunks: ["Compared with", "conventional steel,", "this alloy", "is much lighter", "and stronger."],
    grammarNote: "Compared with A, B is ...（Aと比較してBは…だ）は比較表現の黄金テンプレート。"
  },
  {
    id: "p003", track: "core", level: 1,
    ja: "実験結果は、冷却速度が微細組織に強く影響することを示している。",
    chunks: ["The experimental results", "indicate that", "cooling rate", "strongly affects", "the microstructure."],
    grammarNote: "「結果が〜を示す」＝ The results indicate/show that SV。論文・レポートで毎日使える型。"
  },
  {
    id: "p004", track: "materials", level: 2,
    ja: "金属は一般に延性があるのに対し、セラミックスは脆い傾向がある。",
    chunks: ["Metals are", "generally ductile,", "whereas", "ceramics tend", "to be brittle."],
    grammarNote: "A, whereas B（Aである一方、Bは…）＋ tend to（〜する傾向がある）の学術コンボ。"
  },
  {
    id: "p005", track: "materials", level: 2, inanimate: true,
    ja: "酸化皮膜はアルミニウム表面が腐食するのを防ぐ。",
    chunks: ["An oxide layer", "prevents", "the aluminum surface", "from", "corroding."],
    grammarNote: "prevent O from -ing（Oが〜するのを防ぐ）。無生物主語で簡潔に書ける必須構文。"
  },
  {
    id: "p006", track: "core", level: 1, inanimate: true,
    ja: "この新しいセンサーにより、技術者は構造損傷を早期に検出できる。",
    chunks: ["This new sensor", "enables engineers", "to detect", "structural damage", "early."],
    grammarNote: "enable 人 to 動詞（人が〜するのを可能にする）。技術メリットを伝える最強構文。"
  },
  {
    id: "p007", track: "toeic", level: 1,
    ja: "すべての試験片は顕微鏡観察の前に注意深く研磨された。",
    chunks: ["All specimens", "were carefully polished", "prior to", "microscopic", "observation."],
    grammarNote: "prior to + 名詞（〜より前に）。実験手順の受動態記述（be + 過去分詞）の定番。"
  },
  {
    id: "p008", track: "materials", level: 2,
    ja: "軽量化はロケットのペイロード搭載能力を高める上で決定的な役割を果たす。",
    chunks: ["Weight reduction", "plays a crucial role", "in increasing", "rocket payload", "capacity."],
    grammarNote: "play a crucial role in -ing（〜において決定的な役割を果たす）。面接・英会話でも映える。"
  },
  {
    id: "p009", track: "core", level: 1,
    ja: "低密度であるにもかかわらず、炭素繊維は極めて高い強度を示す。",
    chunks: ["Despite its", "low density,", "carbon fiber", "exhibits remarkably", "high strength."],
    grammarNote: "Despite + 名詞句（〜にもかかわらず）＋ exhibit（特性を示す）。"
  },
  {
    id: "p010", track: "toeic", level: 2,
    ja: "すべての航空宇宙部品は厳格な国際安全基準に準拠しなければならない。",
    chunks: ["All aerospace", "components must", "comply with", "strict international", "safety standards."],
    grammarNote: "must comply with 〜（〜に準拠しなければならない）。TOEIC・仕様書で超頻出。"
  },
  {
    id: "p011", track: "materials", level: 2,
    ja: "焼なましは冷間加工中に生じた残留応力を取り除くのに役立つ。",
    chunks: ["Annealing helps", "eliminate residual", "stress generated", "during cold", "working."],
    grammarNote: "help + 動詞原形（〜するのに役立つ）＋ 過去分詞の後置修飾（generated during ...）。"
  },
  {
    id: "p012", track: "core", level: 2, inanimate: true,
    ja: "本研究はアルミニウム合金の強度に対する熱処理の影響を調査する。",
    chunks: ["This study", "investigates the effect", "of heat treatment", "on the strength", "of aluminum alloys."],
    grammarNote: "the effect of A on B（Bに対するAの影響）。理工系レポートのタイトル・導入で鉄板！"
  },
  {
    id: "p013", track: "toeic", level: 1,
    ja: "データ解析を自動化することで、私たちのワークフロー全体が合理化された。",
    chunks: ["Automating", "data analysis", "helped streamline", "our entire", "workflow."],
    grammarNote: "動名詞主語（Automating ...）＋ help + 原形不定詞のスマートな英文。"
  },
  {
    id: "p014", track: "materials", level: 2,
    ja: "耐熱シールドは1,600℃を超える温度に耐えなければならない。",
    chunks: ["The heat shield", "must withstand", "temperatures exceeding", "1,600 degrees", "Celsius."],
    grammarNote: "temperatures exceeding ...（〜を超える温度）。現在分詞の後置修飾が簡潔。"
  },
  {
    id: "p015", track: "core", level: 1,
    ja: "全体として、この複合材料は私たちが予想したよりも高い安定性を示した。",
    chunks: ["Overall,", "the composite", "demonstrated higher", "stability than", "we expected."],
    grammarNote: "Overall, ... で結論をまとめ、than we expected（予想以上に）で評価を添える。"
  },
  {
    id: "p016", track: "academic", level: 1,
    ja: "図1に示すように、試験片の硬さは焼なまし温度の上昇とともに低下した。",
    chunks: ["As shown in", "Figure 1,", "the hardness", "decreased with", "increasing annealing temperature."],
    grammarNote: "As shown in Figure 1, ...（図1に示すように）＋ with increasing 〜（〜の増加とともに）は理系論文の黄金コンボ！"
  },
  {
    id: "p017", track: "academic", level: 1,
    ja: "この現象は高温における急速な原子拡散に起因すると考えられる。",
    chunks: ["This phenomenon", "can be", "attributed to", "rapid atomic diffusion", "at high temperatures."],
    grammarNote: "can be attributed to 〜（〜に起因すると考えられる）。論文の考察で原因を述べる最強テンプレート。"
  },
  {
    id: "p018", track: "academic", level: 1,
    ja: "合金Aと合金Bの降伏強度はそれぞれ420 MPaと560 MPaであった。",
    chunks: ["The yield strengths", "of Alloy A and Alloy B", "were 420 MPa", "and 560 MPa,", "respectively."],
    grammarNote: "A and B were X and Y, respectively.（それぞれXとYであった）。数値比較を1文で美しく書ける必須構文。"
  },
  {
    id: "p019", track: "academic", level: 1,
    ja: "本研究の目的は疲労亀裂の進展メカニズムを明らかにすることである。",
    chunks: ["The objective", "of this study", "is to clarify", "the propagation mechanism", "of fatigue cracks."],
    grammarNote: "The objective/aim of this study is to 動詞原形 ...（本研究の目的は〜することである）。論文序論の決め台詞。"
  },
  {
    id: "p020", track: "academic", level: 2, inanimate: true,
    ja: "これらの実験結果は先行研究で報告された理論モデルと一致している。",
    chunks: ["These experimental", "results are", "consistent with", "the theoretical model", "reported in previous studies."],
    grammarNote: "be consistent with 〜（〜と一致・整合している）＋ 過去分詞 reported in ... の後置修飾。"
  },
  {
    id: "p021", track: "academic", level: 2, inanimate: true,
    ja: "この熱処理によって、私たちは強度を損なわずに結晶粒を微細化できた。",
    chunks: ["This heat treatment", "enabled us", "to refine", "the grain size", "without losing strength."],
    grammarNote: "【無生物主語① 可能】「〜によって私たちは…できた」→ [処理・手法] enabled us to 動詞。Because of ..., we could ... を卒業しよう！"
  },
  {
    id: "p022", track: "academic", level: 2, inanimate: true,
    ja: "高い製造コストのせいで、この合金を宇宙機用に量産できていない。",
    chunks: ["High manufacturing", "costs prevent", "this alloy from", "being mass-produced", "for spacecraft."],
    grammarNote: "【無生物主語② 阻止】「〜のせいで…できない」→ [原因] prevent O from -ing。受動動名詞 being mass-produced も論文頻出！"
  },
  {
    id: "p023", track: "academic", level: 2, inanimate: true,
    ja: "過度な気孔の存在が原因で、試験片は早期に疲労破壊を起こした。",
    chunks: ["The presence", "of excessive pores", "caused the specimen", "to undergo", "early fatigue failure."],
    grammarNote: "【無生物主語③ 原因・結果】「〜が原因でOが…した」→ [原因] caused O to 動詞。resulted in + 名詞 も同じ感覚で使える。"
  },
  {
    id: "p024", track: "academic", level: 1, inanimate: true,
    ja: "図2を見ると、冷却速度が上がるにつれて硬さが急激に上昇することがわかる。",
    chunks: ["Figure 2 reveals", "that hardness", "increases sharply", "as the cooling", "rate rises."],
    grammarNote: "【無生物主語④ 図表主語】「図2を見ると…がわかる」→ When we look at Fig. 2... は冗長！Figure 2 shows / reveals that ... で一撃。"
  },
  {
    id: "p025", track: "academic", level: 2, inanimate: true,
    ja: "チタンを少量添加することで、この複合材料ははるかに軽量で耐久性の高いものになる。",
    chunks: ["Adding a small", "amount of titanium", "makes this composite", "much lighter", "and more durable."],
    grammarNote: "【無生物主語⑤ 状態変化】「〜することでOがCになる」→ [動名詞/名詞] makes O + 形容詞。論文の要約やプレゼンで超スマート。"
  },
  {
    id: "p026", track: "academic", level: 2, inanimate: true,
    ja: "このシンプルなモデルによって、高温における応力緩和の挙動を説明できる。",
    chunks: ["This simple model", "accounts for", "the stress relaxation", "behavior observed", "at high temperatures."],
    grammarNote: "【無生物主語⑥ 説明・理由】「〜によって…を説明できる」→ [モデル・要因] accounts for / explains [現象]。"
  }
];

window.ORBIT_LEX.COLLOCATIONS = [
  {
    id: "col01", track: "core",
    sentenceEn: "We ___ a series of tensile tests to evaluate the alloy.",
    sentenceJa: "その合金を評価するために一連の引張試験を実施した。",
    answer: "conducted",
    options: ["conducted", "made", "built", "did make"],
    explanation: "実験・試験を「実施する」は conduct / perform / carry out が自然なコロケーション。"
  },
  {
    id: "col02", track: "materials",
    sentenceEn: "The heat shield consists ___ carbon-carbon composite panels.",
    sentenceJa: "耐熱シールドは炭素-炭素複合材料パネルから構成されている。",
    answer: "of",
    options: ["of", "with", "by", "from"],
    explanation: "consist of 〜（〜から成る）。能動態＋of が絶対ルール。"
  },
  {
    id: "col03", track: "core",
    sentenceEn: "Fine grain structures contribute ___ higher yield strength.",
    sentenceJa: "微細な結晶粒組織はより高い降伏強度に寄与する。",
    answer: "to",
    options: ["to", "for", "with", "into"],
    explanation: "contribute to + 名詞/動名詞（〜に貢献する・寄与する）。前置詞 to が必須。"
  },
  {
    id: "col04", track: "toeic",
    sentenceEn: "Every component must comply ___ strict aerospace standards.",
    sentenceJa: "すべての部品は厳格な航空宇宙基準に準拠しなければならない。",
    answer: "with",
    options: ["with", "to", "for", "at"],
    explanation: "comply with 〜（〜に従う・準拠する）。TOEIC Part 5超頻出前置詞。"
  },
  {
    id: "col05", track: "materials",
    sentenceEn: "This study investigates the effect of cooling rate ___ hardness.",
    sentenceJa: "本研究は硬さに対する冷却速度の影響を調査する。",
    answer: "on",
    options: ["on", "to", "for", "about"],
    explanation: "effect of A on B（Bに対するAの影響）。影響の対象には必ず on を使う。"
  },
  {
    id: "col06", track: "materials", inanimate: true,
    sentenceEn: "An oxide coating prevents the metal surface ___ corroding.",
    sentenceJa: "酸化物コーティングは金属表面が腐食するのを防ぐ。",
    answer: "from",
    options: ["from", "to", "against", "of"],
    explanation: "prevent A from -ing（Aが〜するのを防ぐ）。keep / stop でも同じ型。"
  },
  {
    id: "col07", track: "materials",
    sentenceEn: "The specimen ___ heat treatment at 600 degrees Celsius for two hours.",
    sentenceJa: "試験片は600℃で2時間の熱処理を受けた。",
    answer: "underwent",
    options: ["underwent", "attended", "entered", "joined"],
    explanation: "undergo heat treatment / testing / deformation（熱処理・試験・変形を受ける）は材料英語の鉄板！"
  },
  {
    id: "col08", track: "core",
    sentenceEn: "Weight reduction plays a crucial ___ in spacecraft design.",
    sentenceJa: "軽量化は宇宙機設計において決定的な役割を果たす。",
    answer: "role",
    options: ["role", "task", "work", "duty"],
    explanation: "play a crucial/key/vital role in 〜（〜で重要な役割を果たす）。"
  },
  {
    id: "col09", track: "toeic",
    sentenceEn: "The lab manual must be reviewed prior ___ operating the furnace.",
    sentenceJa: "加熱炉を操作する前に研究室マニュアルを確認しなければならない。",
    answer: "to",
    options: ["to", "than", "of", "from"],
    explanation: "prior to + 名詞/動名詞（〜より前に）。to は前置詞なので動詞は -ing 形になる。"
  },
  {
    id: "col10", track: "core",
    sentenceEn: "We need to achieve a ___ between high strength and good ductility.",
    sentenceJa: "高い強度と良好な延性のバランスを達成する必要がある。",
    answer: "balance",
    options: ["balance", "level", "middle", "equal"],
    explanation: "achieve / strike a balance between A and B（AとBのバランスを取る・両立する）。"
  },
  {
    id: "col11", track: "materials",
    sentenceEn: "The new sensor is fully compatible ___ existing telemetry systems.",
    sentenceJa: "新しいセンサーは既存のテレメトリシステムと完全な互換性がある。",
    answer: "with",
    options: ["with", "for", "at", "by"],
    explanation: "be compatible with 〜（〜と互換性がある・適合する）。"
  },
  {
    id: "col12", track: "core", inanimate: true,
    sentenceEn: "This simulation provides valuable ___ into thermal stress distribution.",
    sentenceJa: "このシミュレーションは熱応力分布に関する貴重な知見を提供する。",
    answer: "insight",
    options: ["insight", "sight", "vision", "viewpoint"],
    explanation: "provide insight into 〜（〜に関する深い知見・洞察を与える）。論文の締めでも頻出。"
  },
  {
    id: "col13", track: "materials",
    sentenceEn: "Fine precipitates act as barriers ___ dislocation motion.",
    sentenceJa: "微細な析出物は転位の移動に対する障壁として働く。",
    answer: "to",
    options: ["to", "of", "with", "at"],
    explanation: "barrier to 〜（〜に対する障壁）。resistance to 〜 も同じく前置詞 to を使う。"
  },
  {
    id: "col14", track: "toeic",
    sentenceEn: "Please notify the supervisor ___ any equipment malfunction immediately.",
    sentenceJa: "機器の不具合があれば直ちに指導教員に知らせてください。",
    answer: "of",
    options: ["of", "to", "for", "with"],
    explanation: "notify 人 of 事柄（人に〜を通知する）。inform 人 of 〜 と同じ語法。"
  },
  {
    id: "col15", track: "materials",
    sentenceEn: "Titanium alloys have attracted considerable ___ in aerospace engineering.",
    sentenceJa: "チタン合金は航空宇宙工学においてかなりの注目を集めている。",
    answer: "attention",
    options: ["attention", "looking", "sight", "watching"],
    explanation: "attract / draw considerable attention（かなりの注目を集める）。研究背景の導入定番。"
  },
  {
    id: "col16", track: "academic",
    sentenceEn: "The improved durability can be ___ to the uniform oxide coating.",
    sentenceJa: "耐久性の向上は均一な酸化物コーティングに起因すると考えられる。",
    answer: "attributed",
    options: ["attributed", "contributed", "distributed", "derived"],
    explanation: "be attributed to 〜（〜に起因すると考えられる）。論文の考察セクション最頻出フレーズ。"
  },
  {
    id: "col17", track: "academic",
    sentenceEn: "Our measured values are fully consistent ___ the predictions of the model.",
    sentenceJa: "私たちの実測値はモデルの予測と完全に一致している。",
    answer: "with",
    options: ["with", "to", "for", "by"],
    explanation: "be consistent with 〜（〜と一致・整合している）。前置詞 with が必須。"
  },
  {
    id: "col18", track: "academic",
    sentenceEn: "Within the elastic limit, stress is directly proportional ___ strain.",
    sentenceJa: "弾性限度内では、応力はひずみに正比例する。",
    answer: "to",
    options: ["to", "with", "for", "on"],
    explanation: "be proportional to 〜（〜に比例する）。directly（正比例）/ inversely（反比例）もセットで覚えよう。"
  },
  {
    id: "col19", track: "academic",
    sentenceEn: "The governing equation was ___ from the principle of energy conservation.",
    sentenceJa: "支配方程式はエネルギー保存の原理から導出された。",
    answer: "derived",
    options: ["derived", "cited", "summarized", "concluded"],
    explanation: "be derived from 〜（〜から導出される・由来する）。理論セクションの超定番動詞。"
  },
  {
    id: "col20", track: "academic", inanimate: true,
    sentenceEn: "All chemical compositions of the samples are ___ in Table 1.",
    sentenceJa: "試料の化学組成はすべて表1にまとめられている。",
    answer: "summarized",
    options: ["summarized", "interpreted", "validated", "assumed"],
    explanation: "be summarized in Table 1 / Figure 2（表1にまとめられている）は論文執筆の即戦力テンプレート。"
  },
  {
    id: "col21", track: "academic", inanimate: true,
    sentenceEn: "This novel technique ___ researchers to observe dislocation motion in real time.",
    sentenceJa: "この新手法により、研究者は転位の移動をリアルタイムで観察できる。",
    answer: "enables",
    options: ["enables", "can", "makes", "lets to"],
    explanation: "【無生物主語① 可能】enable 人 to 動詞（〜により人が…できる）。make/let は原形不定詞なので後ろに to があるときは enable/allow。"
  },
  {
    id: "col22", track: "academic", inanimate: true,
    sentenceEn: "High-temperature oxidation ___ in rapid degradation of the turbine blade surface.",
    sentenceJa: "高温酸化が原因で、タービンブレード表面の急速な劣化が生じる。",
    answer: "results",
    options: ["results", "causes", "leads", "brings"],
    explanation: "【無生物主語③ 結果】result in + 結果（〜という結果を引き起こす）。lead to / cause + 名詞（前置詞なし）と前置詞の組み合わせで区別！"
  },
  {
    id: "col23", track: "academic", inanimate: true,
    sentenceEn: "Figure 4 clearly ___ that fatigue life decreases exponentially with increasing stress.",
    sentenceJa: "図4を見ると、応力の増加に伴い疲労寿命が指数関数的に低下することが明確にわかる。",
    answer: "demonstrates",
    options: ["demonstrates", "looks", "watches", "sees"],
    explanation: "【無生物主語④ 図表主語】Figure / Table を主語にして shows / indicates / reveals / demonstrates that SV と書くのが論文の王道。"
  },
  {
    id: "col24", track: "academic", inanimate: true,
    sentenceEn: "Atomic diffusion along grain boundaries ___ for the accelerated creep rate.",
    sentenceJa: "結晶粒界に沿った原子拡散によって、加速したクリープ速度を説明できる。",
    answer: "accounts",
    options: ["accounts", "explains", "describes", "clarifies"],
    explanation: "【無生物主語⑥ 説明】account for 〜（〜の原因を説明する）。後ろに前置詞 for があるのが決定打（explain/describe/clarifyは他動詞でfor不要）。"
  },
  {
    id: "col25", track: "academic", inanimate: true,
    sentenceEn: "Severe thermal shock ___ the brittle ceramic coating to crack immediately.",
    sentenceJa: "激しい熱衝撃によって、脆いセラミックコーティングに直ちに亀裂が入った。",
    answer: "caused",
    options: ["caused", "made", "resulted", "led"],
    explanation: "【無生物主語③ 原因】cause O to 動詞（〜が原因でOが…する）。makeは原形、result in / lead to は名詞を取る。"
  },
  {
    id: "col26", track: "academic", inanimate: true,
    sentenceEn: "Its exceptionally low density ___ magnesium an attractive candidate for lightweight structures.",
    sentenceJa: "極めて低い密度のおかげで、マグネシウムは軽量構造物の魅力的な候補となっている。",
    answer: "makes",
    options: ["makes", "turns", "becomes", "changes"],
    explanation: "【無生物主語⑤ 状態変化】make O C（[特性]のおかげでOがCになる）。turn/change into と構文が異なる点に注意。"
  }
];

window.ORBIT_LEX.INSTANT_WRITING = [
  {
    id: "w001", track: "materials", level: 1,
    ja: "私は材料工学を専攻しており、宇宙用材料に興味があります。",
    patternHint: "I major in ___ ___ and am interested in ___ ___.",
    keywords: ["materials engineering", "space materials"],
    modelEn: "I major in materials engineering and am interested in space materials.",
    acceptedPatterns: [
      "i major in materials engineering and am interested in space materials",
      "i am majoring in materials engineering and am interested in space materials",
      "i am majoring in materials engineering and i am interested in space materials",
      "i major in materials engineering and i am interested in space materials",
      "i major in materials engineering and am interested in aerospace materials",
      "i major in materials engineering and i am interested in aerospace materials",
      "i major in materials science and am interested in space materials",
      "i major in materials science and i am interested in space materials",
      "i am majoring in materials science and am interested in space materials",
      "i study materials science and am interested in space materials",
      "i major in materials science and i am interested in aerospace materials"
    ],
    tip: "Gemini Liveでの自己紹介テッパン文！major in 〜（〜を専攻する）を瞬時に出せるように。"
  },
  {
    id: "w002", track: "materials", level: 1,
    ja: "この合金は高い耐熱性を持っています。",
    patternHint: "This ___ has high ___ ___.",
    keywords: ["alloy", "heat resistance"],
    modelEn: "This alloy has high heat resistance.",
    acceptedPatterns: [
      "this alloy has high heat resistance",
      "this alloy has a high heat resistance",
      "this alloy exhibits high heat resistance",
      "this alloy shows high heat resistance",
      "this alloy possesses high heat resistance",
      "this alloy has high temperature resistance",
      "this alloy has high thermal resistance",
      "this alloy exhibits high thermal resistance"
    ],
    tip: "has の代わりに exhibits を使うとさらに論文・専門英語らしくなります（熱の通しにくさ＝thermal resistance と区別して耐熱性は heat resistance が正確）。"
  },
  {
    id: "w003", track: "core", level: 1,
    ja: "実験結果は私たちの仮説を支持している。",
    patternHint: "The experimental ___ support our ___.",
    keywords: ["results", "hypothesis"],
    modelEn: "The experimental results support our hypothesis.",
    acceptedPatterns: [
      "the experimental results support our hypothesis",
      "experimental results support our hypothesis",
      "the experiment results support our hypothesis",
      "the experimental result supports our hypothesis",
      "the experimental results confirm our hypothesis",
      "experimental results confirm our hypothesis",
      "the experimental result confirms our hypothesis"
    ],
    tip: "results（複数形）なので動詞は support。support / confirm our hypothesis は定番。"
  },
  {
    id: "w004", track: "materials", level: 2,
    ja: "耐熱シールドは極端な高温に耐えなければならない。",
    patternHint: "The heat shield must ___ extremely high ___.",
    keywords: ["withstand", "temperatures"],
    modelEn: "The heat shield must withstand extremely high temperatures.",
    acceptedPatterns: [
      "the heat shield must withstand extremely high temperatures",
      "the heat shield must withstand extremely high temperature",
      "the heat shield must withstand extreme temperatures",
      "the heat shield must withstand extreme high temperatures",
      "heat shields must withstand extremely high temperatures",
      "heat shields must withstand extreme temperatures"
    ],
    tip: "withstand（耐える）は他動詞なので前置詞不要で直接 temperatures を続けます。「極端に高い」は副詞 extremely + high。"
  },
  {
    id: "w005", track: "core", level: 1,
    ja: "従来の材料と比較して、これは30%軽い。",
    patternHint: "Compared ___ conventional materials, this is 30% ___.",
    keywords: ["with", "lighter"],
    modelEn: "Compared with conventional materials, this is 30% lighter.",
    acceptedPatterns: [
      "compared with conventional materials this is 30% lighter",
      "compared to conventional materials this is 30% lighter",
      "compared with conventional materials this is 30 percent lighter",
      "compared to conventional materials this is 30 percent lighter",
      "compared with conventional material this is 30% lighter",
      "compared to conventional material this is 30% lighter",
      "compared with the conventional materials this is 30% lighter",
      "compared to the conventional materials this is 30% lighter",
      "compared with conventional materials this one is 30% lighter",
      "compared to conventional materials this one is 30% lighter",
      "compared with conventional materials this material is 30% lighter",
      "compared to conventional materials this material is 30% lighter"
    ],
    tip: "Compared with/to 〜, で始めるだけで比較文が一瞬で組み立てられます。"
  },
  {
    id: "w006", track: "toeic", level: 2,
    ja: "すべての部品は安全基準に準拠しなければならない。",
    patternHint: "All parts must ___ ___ safety ___.",
    keywords: ["comply with", "standards"],
    modelEn: "All parts must comply with safety standards.",
    acceptedPatterns: [
      "all parts must comply with safety standards",
      "all components must comply with safety standards",
      "all parts must comply with the safety standards",
      "all components must comply with the safety standards",
      "all parts have to comply with safety standards",
      "all components have to comply with safety standards",
      "all parts have to comply with the safety standards",
      "all components have to comply with the safety standards",
      "all the parts must comply with safety standards",
      "every part must comply with safety standards",
      "every component must comply with safety standards"
    ],
    tip: "comply with safety standards を1つの塊（チャンク）として覚えよう。"
  },
  {
    id: "w007", track: "materials", level: 2,
    ja: "私たちは材料の強度を評価するために引張試験を実施した。",
    patternHint: "We ___ a tensile test to ___ the strength of the material.",
    keywords: ["conducted", "evaluate"],
    modelEn: "We conducted a tensile test to evaluate the strength of the material.",
    acceptedPatterns: [
      "we conducted a tensile test to evaluate the strength of the material",
      "we performed a tensile test to evaluate the strength of the material",
      "we carried out a tensile test to evaluate the strength of the material",
      "we conducted tensile tests to evaluate the strength of the material",
      "we performed tensile tests to evaluate the strength of the material",
      "we conducted a tensile test to evaluate the material strength",
      "we performed a tensile test to evaluate the material strength",
      "we conducted a tensile test to evaluate the material s strength"
    ],
    tip: "We conducted [試験名] to evaluate [目的] は研究発表の最強テンプレート。"
  },
  {
    id: "w008", track: "core", level: 1, inanimate: true,
    ja: "このコーティングは金属が腐食するのを防ぐ。",
    patternHint: "This coating ___ the metal ___ corroding.",
    keywords: ["prevents", "from"],
    modelEn: "This coating prevents the metal from corroding.",
    acceptedPatterns: [
      "this coating prevents the metal from corroding",
      "this coating prevents metal from corroding",
      "this coating prevents the metal from corrosion",
      "this coating prevents metal from corrosion",
      "this coating prevents metals from corroding",
      "this coating prevents the metals from corroding",
      "this coating prevents metals from corrosion",
      "this coating prevents the metals from corrosion"
    ],
    tip: "prevent A from -ing を反射的にタイピングできると作文スピードが劇的に上がります。"
  },
  {
    id: "w009", track: "materials", level: 2,
    ja: "軽量化は宇宙開発において重要な役割を果たす。",
    patternHint: "Weight reduction ___ a crucial ___ in space development.",
    keywords: ["plays", "role"],
    modelEn: "Weight reduction plays a crucial role in space development.",
    acceptedPatterns: [
      "weight reduction plays a crucial role in space development",
      "weight reduction plays an important role in space development",
      "weight reduction plays a key role in space development",
      "weight reduction plays a vital role in space development",
      "weight reduction plays a critical role in space development",
      "weight reduction plays a significant role in space development",
      "reducing weight plays a crucial role in space development",
      "reducing weight plays an important role in space development",
      "weight reduction plays a crucial role in space exploration",
      "weight reduction plays an important role in space exploration"
    ],
    tip: "crucial / important / key / vital のどれでもOK。すぐ口から出る型にしよう。"
  },
  {
    id: "w010", track: "core", level: 2,
    ja: "熱処理は鋼の微細組織に大きく影響する。",
    patternHint: "Heat treatment significantly ___ the ___ of steel.",
    keywords: ["affects", "microstructure"],
    modelEn: "Heat treatment significantly affects the microstructure of steel.",
    acceptedPatterns: [
      "heat treatment significantly affects the microstructure of steel",
      "heat treatment greatly affects the microstructure of steel",
      "heat treatment strongly affects the microstructure of steel",
      "heat treatment significantly affects steel microstructure",
      "heat treatment greatly affects steel microstructure",
      "heat treatment strongly affects steel microstructure",
      "heat treatment significantly influences the microstructure of steel",
      "heat treatment greatly influences the microstructure of steel",
      "heat treatment affects the microstructure of steel significantly",
      "heat treatment affects the microstructure of steel greatly",
      "heat treatments significantly affect the microstructure of steel"
    ],
    tip: "主語が単数（Heat treatment）なので三単現の -s（affects）を忘れずに！"
  },
  {
    id: "w011", track: "academic", level: 1,
    ja: "図1に示すように、強度は温度の上昇とともに低下した。",
    patternHint: "As ___ in Figure 1, the strength ___ with increasing temperature.",
    keywords: ["As shown in Figure 1", "decreased"],
    modelEn: "As shown in Figure 1, the strength decreased with increasing temperature.",
    acceptedPatterns: [
      "as shown in figure 1 the strength decreased with increasing temperature",
      "as shown in fig 1 the strength decreased with increasing temperature",
      "as shown in figure 1 strength decreased with increasing temperature",
      "as shown in fig 1 strength decreased with increasing temperature",
      "as shown in figure 1 the strength decreased as temperature increased",
      "as shown in figure 1 the strength decreased as the temperature increased"
    ],
    tip: "As shown in Figure 1, ...（図1に示すように）は英語論文・発表スライドの最重要導入句。"
  },
  {
    id: "w012", track: "academic", level: 2,
    ja: "これらの結果は先行研究と一致している。",
    patternHint: "These results are ___ ___ previous studies.",
    keywords: ["consistent with", "previous studies"],
    modelEn: "These results are consistent with previous studies.",
    acceptedPatterns: [
      "these results are consistent with previous studies",
      "these results are consistent with the previous studies",
      "these findings are consistent with previous studies",
      "these results are consistent with previous research",
      "these results agree with previous studies"
    ],
    tip: "be consistent with previous studies（先行研究と整合する）はDiscussionの鉄板表現。"
  },
  {
    id: "w013", track: "academic", level: 2,
    ja: "本研究の目的はそのメカニズムを明らかにすることである。",
    patternHint: "The ___ of this study is to ___ the mechanism.",
    keywords: ["objective", "clarify"],
    modelEn: "The objective of this study is to clarify the mechanism.",
    acceptedPatterns: [
      "the objective of this study is to clarify the mechanism",
      "the aim of this study is to clarify the mechanism",
      "the purpose of this study is to clarify the mechanism",
      "the goal of this study is to clarify the mechanism",
      "the objective of this research is to clarify the mechanism",
      "the aim of this research is to clarify the mechanism",
      "the purpose of this research is to clarify the mechanism"
    ],
    tip: "objective / aim / purpose のどれでも自然。英語論文のIntroduction末尾に毎回書ける型です。"
  },
  {
    id: "w014", track: "academic", level: 2, inanimate: true,
    ja: "この現象は高温における拡散に起因すると考えられる。",
    patternHint: "This ___ can be ___ to diffusion at high temperatures.",
    keywords: ["phenomenon", "attributed"],
    modelEn: "This phenomenon can be attributed to diffusion at high temperatures.",
    acceptedPatterns: [
      "this phenomenon can be attributed to diffusion at high temperatures",
      "this phenomenon can be attributed to diffusion at high temperature",
      "this phenomenon may be attributed to diffusion at high temperatures",
      "this phenomenon is attributed to diffusion at high temperatures"
    ],
    tip: "can be attributed to 〜（〜に起因すると考えられる）をスッと出せると考察文が一気に学術的になります。"
  },
  {
    id: "w015", track: "academic", level: 2, inanimate: true,
    ja: "この手法によって、私たちは材料の欠陥を正確に検出できる。（無生物主語で）",
    patternHint: "This method ___ us to ___ material defects accurately.",
    keywords: ["enables", "detect"],
    modelEn: "This method enables us to detect material defects accurately.",
    acceptedPatterns: [
      "this method enables us to detect material defects accurately",
      "this method allows us to detect material defects accurately",
      "this method enables us to accurately detect material defects",
      "this method allows us to accurately detect material defects",
      "this method enables us to detect defects in materials accurately",
      "this method allows us to detect defects in materials accurately",
      "this approach enables us to detect material defects accurately",
      "this approach allows us to detect material defects accurately"
    ],
    tip: "【無生物主語① 可能】「〜によって私たちは…できる」を We can ... で書かず、This method enables/allows us to ... に変換する癖をつけよう！"
  },
  {
    id: "w016", track: "academic", level: 1, inanimate: true,
    ja: "図2を見ると、合金の強度が熱処理後に向上していることがわかる。（無生物主語で）",
    patternHint: "Figure 2 ___ that the strength of the alloy ___ after heat treatment.",
    keywords: ["Figure 2 shows", "improved"],
    modelEn: "Figure 2 shows that the strength of the alloy improved after heat treatment.",
    acceptedPatterns: [
      "figure 2 shows that the strength of the alloy improved after heat treatment",
      "fig 2 shows that the strength of the alloy improved after heat treatment",
      "figure 2 indicates that the strength of the alloy improved after heat treatment",
      "figure 2 reveals that the strength of the alloy improved after heat treatment",
      "figure 2 demonstrates that the strength of the alloy improved after heat treatment",
      "figure 2 shows that the alloy strength improved after heat treatment",
      "fig 2 shows that the alloy strength improved after heat treatment",
      "figure 2 shows that the strength of the alloy increased after heat treatment",
      "figure 2 shows that the strength of the alloy improves after heat treatment"
    ],
    tip: "【無生物主語④ 図表主語】「図を見ると…がわかる」＝ Figure 2 shows / indicates / reveals that SV。日本語に引きずられて We can see... と書かないのが論文のコツ！"
  },
  {
    id: "w017", track: "academic", level: 2, inanimate: true,
    ja: "不純物が原因で、部品が破損した。（無生物主語で）",
    patternHint: "___ caused the component to ___.",
    keywords: ["Impurities", "caused"],
    modelEn: "Impurities caused the component to fail.",
    acceptedPatterns: [
      "impurities caused the component to fail",
      "the impurities caused the component to fail",
      "impurities caused the part to fail",
      "impurities caused the component to break",
      "impurities caused the part to break",
      "impurities led to component failure",
      "impurities resulted in component failure",
      "impurities led to failure of the component",
      "impurities resulted in failure of the component"
    ],
    tip: "【無生物主語③ 原因・結果】cause O to 動詞 / result in + 名詞 / lead to + 名詞 の3つを自在に使い分けられると英語論文が一気に締まります。"
  },
  {
    id: "w018", track: "academic", level: 2, inanimate: true,
    ja: "コストが高いため、この材料を広く使用できない。（無生物主語で）",
    patternHint: "High cost ___ this material from being ___ used.",
    keywords: ["prevents", "widely"],
    modelEn: "High cost prevents this material from being widely used.",
    acceptedPatterns: [
      "high cost prevents this material from being widely used",
      "high costs prevent this material from being widely used",
      "the high cost prevents this material from being widely used",
      "high cost prevents the material from being widely used",
      "high costs prevent the material from being widely used",
      "high cost prevents us from using this material widely",
      "high costs prevent us from using this material widely"
    ],
    tip: "【無生物主語② 阻止】「〜のため…できない」を High cost prevents A from -ing に変換！論文の課題説明（Introduction）で超頻出。"
  },
  {
    id: "w019", track: "academic", level: 2, inanimate: true,
    ja: "軽量であるおかげで、この合金は宇宙応用に適している。（無生物主語で）",
    patternHint: "Its low weight ___ this alloy ___ for space applications.",
    keywords: ["makes", "suitable"],
    modelEn: "Its low weight makes this alloy suitable for space applications.",
    acceptedPatterns: [
      "its low weight makes this alloy suitable for space applications",
      "its lightweight makes this alloy suitable for space applications",
      "low weight makes this alloy suitable for space applications",
      "its low weight makes the alloy suitable for space applications",
      "its low weight makes this alloy ideal for space applications",
      "its low weight makes this alloy appropriate for space applications",
      "its low density makes this alloy suitable for space applications"
    ],
    tip: "【無生物主語⑤ 状態変化】Its [長所] makes this material suitable for [用途] は、材料系の論文・学会発表・面接すべてで使える黄金構文！"
  },
  {
    id: "w020", track: "academic", level: 2, inanimate: true,
    ja: "このモデルによって、実験結果を説明できる。（無生物主語で）",
    patternHint: "This model ___ ___ the experimental results.",
    keywords: ["accounts for", "experimental results"],
    modelEn: "This model accounts for the experimental results.",
    acceptedPatterns: [
      "this model accounts for the experimental results",
      "this model explains the experimental results",
      "this model can account for the experimental results",
      "this model can explain the experimental results",
      "the model accounts for the experimental results",
      "the model explains the experimental results"
    ],
    tip: "【無生物主語⑥ 説明】「〜によって説明できる」→ This model accounts for / explains 〜。主語を人ではなくモデル・理論に置くと一気にネイティブ論文調に。"
  }
];
