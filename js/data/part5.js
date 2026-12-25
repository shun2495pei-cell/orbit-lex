/* ==========================================================================
   ORBIT LEX — TOEIC Part 5 Speed Blitz Dataset
   Target: 10 seconds per question (品詞 / 語法 / 前置詞・接続詞 / 語彙)
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.PART5_QUESTIONS = [
  {
    id: "q001", category: "品詞問題", targetSec: 10,
    sentence: "The newly developed ceramic coating performed ___ better than the conventional version.",
    options: ["substantial", "substantially", "substance", "substantiate"],
    answer: "substantially",
    translation: "新しく開発されたセラミックコーティングは従来版より大幅に優れた性能を発揮した。",
    explanation: "比較級 better を修飾できるのは副詞。よって -ly が付く substantially が正解（5秒で即答したい鉄板問題）。"
  },
  {
    id: "q002", category: "前置詞 vs 接続詞", targetSec: 10,
    sentence: "___ the tight budget constraints, the aerospace team delivered the prototype ahead of schedule.",
    options: ["Although", "Despite", "However", "Whereas"],
    answer: "Despite",
    translation: "厳しい予算制約にもかかわらず、航空宇宙チームは予定より早く試作品を納品した。",
    explanation: "空欄の後ろが the tight budget constraints（名詞句のみ、動詞なし）なので前置詞 Despite が正解。Although/Whereasは後ろにSVが必要。"
  },
  {
    id: "q003", category: "品詞問題", targetSec: 10,
    sentence: "All engineering interns must attend the ___ safety orientation before entering the cleanroom.",
    options: ["mandate", "mandates", "mandatory", "mandatorily"],
    answer: "mandatory",
    translation: "すべての工学系インターンはクリーンルームに入る前に必須の安全講習に参加しなければならない。",
    explanation: "the [空欄] safety orientation の形。名詞句を修飾する形容詞 mandatory（必須の）が最適。"
  },
  {
    id: "q004", category: "語彙・コロケーション", targetSec: 12,
    sentence: "Please ___ the laboratory director immediately if you notice any unusual vibrations.",
    options: ["notify", "explain", "speak", "mention"],
    answer: "notify",
    translation: "異常な振動に気づいた場合は直ちに研究室長に通知してください。",
    explanation: "後ろに「人（the laboratory director）」を直接目的語に取れるのは notify のみ。explain/mention は「人」を目的語にできない。"
  },
  {
    id: "q005", category: "品詞問題", targetSec: 10,
    sentence: "Dr. Sato gave a very ___ presentation on high-temperature titanium alloys at the symposium.",
    options: ["inform", "information", "informative", "informatively"],
    answer: "informative",
    translation: "佐藤博士はシンポジウムで高温用チタン合金について非常に有益な発表を行った。",
    explanation: "very [空欄] presentation。名詞 presentation を修飾する形容詞 informative（有益な・情報量の多い）を選ぶ。"
  },
  {
    id: "q006", category: "前置詞・語法", targetSec: 10,
    sentence: "Every satellite component must be thoroughly inspected ___ shipment to the launch site.",
    options: ["prior to", "before to", "previous", "ahead"],
    answer: "prior to",
    translation: "すべての人工衛星部品は射場への出荷前に徹底的に検査されなければならない。",
    explanation: "「〜より前に」を表す前置詞句は prior to（または before 単独、ahead of）。before to は誤り。"
  },
  {
    id: "q007", category: "語彙問題", targetSec: 12,
    sentence: "The committee will review the ___ schedule and announce the final dates next Monday.",
    options: ["tentative", "consecutive", "compatible", "defective"],
    answer: "tentative",
    translation: "委員会は暫定スケジュールを見直し、来週月曜日に最終日程を発表する。",
    explanation: "後ろに announce the final dates（最終日程を発表する）とあるため、「仮の・暫定的な」tentative が文脈に完璧に一致。"
  },
  {
    id: "q008", category: "品詞問題", targetSec: 10,
    sentence: "Accurate calibration is essential to ensure the ___ of thermal measurement instruments.",
    options: ["rely", "reliable", "reliably", "reliability"],
    answer: "reliability",
    translation: "熱計測機器の信頼性を確実にするためには正確な校正が不可欠である。",
    explanation: "the [空欄] of の間には名詞が入る。reliability（信頼性）が正解。"
  },
  {
    id: "q009", category: "語彙問題", targetSec: 12,
    sentence: "Management decided to ___ additional funding to the next-generation propulsion project.",
    options: ["allocate", "comply", "occur", "consist"],
    answer: "allocate",
    translation: "経営陣は次世代推進プロジェクトに追加資金を割り当てることを決定した。",
    explanation: "funding（資金）を目的語に取れる他動詞は allocate（割り当てる）。comply/occur/consist は自動詞。"
  },
  {
    id: "q010", category: "接続詞・文脈", targetSec: 12,
    sentence: "___ the simulation predicted a minor temperature rise, the actual test showed no change.",
    options: ["Whereas", "Despite", "Because of", "During"],
    answer: "Whereas",
    translation: "シミュレーションではわずかな温度上昇が予測されたのに対し、実試験では変化は見られなかった。",
    explanation: "空欄の後ろに SV（the simulation predicted ...）があり、後半と対比しているため接続詞 Whereas が正解。"
  },
  {
    id: "q011", category: "品詞問題", targetSec: 10,
    sentence: "The testing furnace has been operating ___ for seventy-two hours without interruption.",
    options: ["continue", "continuous", "continuously", "continuity"],
    answer: "continuously",
    translation: "その試験炉は中断なく72時間連続で稼働している。",
    explanation: "動詞 has been operating を修飾するのは副詞 continuously。"
  },
  {
    id: "q012", category: "語彙・トラップ", targetSec: 12,
    sentence: "The research team received a ___ amount of support from international partner universities.",
    options: ["considerable", "considerate", "considering", "consideration"],
    answer: "considerable",
    translation: "研究チームは海外の提携大学から相当な支援を受けた。",
    explanation: "a [空欄] amount of 〜（かなりの量の〜）。considerate（思いやりのある）に引っかからないよう注意！"
  },
  {
    id: "q013", category: "動詞の形・受動態", targetSec: 10,
    sentence: "The revised maintenance guidelines will be ___ across all testing facilities next month.",
    options: ["implement", "implementing", "implemented", "implementation"],
    answer: "implemented",
    translation: "改訂された保守ガイドラインは来月すべての試験施設に導入される予定だ。",
    explanation: "主語（ガイドライン）は「導入される」側なので will be + 過去分詞（implemented）。"
  },
  {
    id: "q014", category: "語彙問題", targetSec: 12,
    sentence: "Engineers must identify the cause of the ___ between the calculated and measured weights.",
    options: ["discrepancy", "efficiency", "occupancy", "frequency"],
    answer: "discrepancy",
    translation: "技術者たちは計算重量と実測重量の間の食い違いの原因を特定しなければならない。",
    explanation: "between A and B と相性が良く「食い違い・不一致」を表す discrepancy が正解。"
  },
  {
    id: "q015", category: "品詞・分詞問題", targetSec: 10,
    sentence: "Only ___ personnel are allowed to access the high-vacuum testing chamber.",
    options: ["authorize", "authorized", "authorizing", "authorization"],
    answer: "authorized",
    translation: "許可された関係者のみが高真空試験チャンバーへの立ち入りを許されている。",
    explanation: "「許可された人員」は過去分詞の形容詞用法 authorized personnel。TOEIC超頻出表現。"
  },
  {
    id: "q016", category: "語彙問題", targetSec: 12,
    sentence: "The new software update was designed to ___ the quality inspection workflow.",
    options: ["streamline", "exceed", "withstand", "consist"],
    answer: "streamline",
    translation: "その新しいソフトウェア更新は品質検査のワークフローを合理化するために設計された。",
    explanation: "workflow（業務手順）を目的語に取って「合理化する・効率化する」は streamline。"
  },
  {
    id: "q017", category: "品詞問題", targetSec: 10,
    sentence: "The supplier apologized for delivering ___ sensors and promised immediate replacements.",
    options: ["defect", "defective", "defectively", "defection"],
    answer: "defective",
    translation: "納入業者は欠陥のあるセンサーを納品したことを謝罪し、即時の交換を約束した。",
    explanation: "名詞 sensors を修飾する形容詞 defective（欠陥のある）が正解。"
  },
  {
    id: "q018", category: "語彙・前置詞連動", targetSec: 10,
    sentence: "This diagnostic module is fully ___ with both legacy and next-generation spacecraft buses.",
    options: ["compatible", "feasible", "stringent", "durable"],
    answer: "compatible",
    translation: "この診断モジュールは旧型・次世代双方の宇宙機バスと完全な互換性がある。",
    explanation: "be compatible with 〜（〜と互換性がある）。後ろの with が大きなヒント。"
  },
  {
    id: "q019", category: "副詞語彙", targetSec: 10,
    sentence: "The morning seminar will start ___ at 9:30 a.m., so please arrive a few minutes early.",
    options: ["promptly", "gradually", "tentatively", "roughly"],
    answer: "promptly",
    translation: "午前のゼミは午前9時30分ちょうどに開始しますので、数分前に到着してください。",
    explanation: "start promptly at [時刻]（ちょうど〜時に開始する）はTOEIC超定番フレーズ。"
  },
  {
    id: "q020", category: "語彙問題", targetSec: 12,
    sentence: "To ___ potential thermal damage, engineers installed additional ceramic insulation layers.",
    options: ["mitigate", "delegate", "specify", "collaborate"],
    answer: "mitigate",
    translation: "潜在的な熱損傷を軽減するため、技術者たちは追加のセラミック断熱層を設置した。",
    explanation: "damage / risk（損傷・リスク）を目的語に取って「軽減・緩和する」は mitigate。"
  }
];
