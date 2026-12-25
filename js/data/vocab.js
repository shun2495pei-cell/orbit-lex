/* ==========================================================================
   ORBIT LEX — Curated Vocabulary Dataset
   Tracks:
     - core      : 基礎・高頻度コア（大学英語・論理接続・基本動詞）
     - toeic     : TOEIC 600→800+ 頻出語彙・言い換え
     - materials : 理工・材料・宇宙工学コア（専門英語・論文・研究室向け）
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.VOCAB = [
  /* ===================== TRACK 1: CORE (基礎コア) ===================== */
  {
    id: "c001", en: "indicate", ja: "〜を示す、指し示す", pos: "verb", track: "core", level: 1,
    ipa: "/ˈɪndɪkeɪt/",
    synonyms: ["show", "demonstrate", "suggest", "point out"],
    morphology: "in- (中へ) + dic (言う/示す) + -ate (動詞化)",
    collocations: ["indicate that ...", "clearly indicate", "results indicate"],
    exampleEn: "The experimental data indicate a strong correlation between temperature and strength.",
    exampleJa: "実験データは温度と強度の強い相関を示している。",
    nuance: "showよりフォーマルで、データやグラフが事実を客観的に示すとき（論文・TOEIC）に頻出。"
  },
  {
    id: "c002", en: "occur", ja: "起こる、生じる", pos: "verb", track: "core", level: 1,
    ipa: "/əˈkɜːr/",
    synonyms: ["happen", "take place", "arise"],
    morphology: "oc- (〜の方へ) + cur (走る) → 目の前に飛び出してくる",
    collocations: ["occur during ...", "crack occurs", "frequently occur"],
    exampleEn: "Fatigue failure often occurs under repeated cyclic loading.",
    exampleJa: "疲労破壊は繰り返しの周期荷重のもとでしばしば起こる。",
    nuance: "happenの書き言葉版。科学現象やトラブルの発生を述べるときに使う（受動態にしない点に注意）。"
  },
  {
    id: "c003", en: "require", ja: "〜を必要とする、要求する", pos: "verb", track: "core", level: 1,
    ipa: "/rɪˈkwaɪər/",
    synonyms: ["need", "demand", "necessitate"],
    morphology: "re- (再び/強意) + quir (求める)",
    collocations: ["require high precision", "be required to do", "require further study"],
    exampleEn: "Spacecraft components require high thermal stability.",
    exampleJa: "宇宙機の部品には高い熱安定性が必要とされる。",
    nuance: "needより客観的・公式な響き。条件や仕様として必須であることを表す。"
  },
  {
    id: "c004", en: "maintain", ja: "〜を維持する、保つ", pos: "verb", track: "core", level: 1,
    ipa: "/meɪnˈteɪn/",
    synonyms: ["keep", "preserve", "sustain", "retain"],
    morphology: "main (手) + tain (保つ) → 手で支え続ける",
    collocations: ["maintain a constant temperature", "maintain structural integrity"],
    exampleEn: "We must maintain a constant vacuum level inside the chamber.",
    exampleJa: "チャンバー内の真空度を一定に維持しなければならない。",
    nuance: "状態・水準・品質を保ち続ける定番動詞。keepをワンランク引き上げる言い換え。"
  },
  {
    id: "c005", en: "significant", ja: "重要な、著しい、有意な", pos: "adj", track: "core", level: 1,
    ipa: "/sɪɡˈnɪfɪkənt/",
    synonyms: ["considerable", "substantial", "notable", "major"],
    morphology: "sign (印) + -fic (作る) + -ant → 印を残すほど大きい",
    collocations: ["significant improvement", "statistically significant", "significant difference"],
    exampleEn: "Adding titanium resulted in a significant increase in corrosion resistance.",
    exampleJa: "チタンの添加により耐食性が著しく向上した。",
    nuance: "論文・TOEICともに最重要級。big / large の代わりに使うと一気に自然な英文になる。"
  },
  {
    id: "c006", en: "approach", ja: "アプローチ、手法；〜に近づく", pos: "noun/verb", track: "core", level: 1,
    ipa: "/əˈproʊtʃ/",
    synonyms: ["method", "strategy", "technique"],
    morphology: "ap- (〜へ) + proach (近い)",
    collocations: ["take a new approach", "practical approach to ...", "approach the limit"],
    exampleEn: "This novel approach reduces manufacturing costs by 30 percent.",
    exampleJa: "この新しい手法により製造コストが30%削減される。",
    nuance: "動詞で使うときは他動詞（approach to 〜 ではなく直接目的語を取る）がTOEIC頻出ポイント。"
  },
  {
    id: "c007", en: "contribute", ja: "貢献する、〜の一因となる", pos: "verb", track: "core", level: 1,
    ipa: "/kənˈtrɪbjuːt/",
    synonyms: ["add to", "lead to", "play a role in"],
    morphology: "con- (共に) + tribute (与える)",
    collocations: ["contribute to + 名詞/動名詞", "major contributing factor"],
    exampleEn: "Fine grain structures contribute to higher yield strength.",
    exampleJa: "微細な結晶粒組織はより高い降伏強度に寄与する。",
    nuance: "良い貢献だけでなく「（劣化などの）原因の一端になる」という意味でも理工系英語で多用される。"
  },
  {
    id: "c008", en: "obtain", ja: "〜を得る、取得する", pos: "verb", track: "core", level: 1,
    ipa: "/əbˈteɪn/",
    synonyms: ["acquire", "gain", "achieve", "get"],
    morphology: "ob- (〜に対して) + tain (保つ)",
    collocations: ["obtain accurate results", "obtain data from ...", "be easily obtained"],
    exampleEn: "Accurate stress-strain curves were obtained from the tensile test.",
    exampleJa: "引張試験から正確な応力-ひずみ曲線が得られた。",
    nuance: "getのフォーマル版。実験データ・許可・情報を努力や手順を経て入手する場面で使う。"
  },
  {
    id: "c009", en: "compare", ja: "〜を比較する", pos: "verb", track: "core", level: 1,
    ipa: "/kəmˈper/",
    synonyms: ["contrast", "evaluate against", "benchmark"],
    morphology: "com- (共に) + pare (等しい)",
    collocations: ["compared with / to ...", "compare A with B", "in comparison with"],
    exampleEn: "Compared with conventional alloys, this composite is 40% lighter.",
    exampleJa: "従来の合金と比較して、この複合材料は40%軽い。",
    nuance: "Compared with/to 〜 で文を始める構文はレポート・スピーキング両方で超便利。"
  },
  {
    id: "c010", en: "determine", ja: "〜を決定する、特定する、測定して求める", pos: "verb", track: "core", level: 1,
    ipa: "/dɪˈtɜːrmɪn/",
    synonyms: ["decide", "identify", "establish", "measure"],
    morphology: "de- (完全に) + termin (境界/終わり) → 境界をはっきりさせる",
    collocations: ["determine the cause", "determine the optimal condition", "be determined by"],
    exampleEn: "X-ray diffraction was used to determine the crystal phase.",
    exampleJa: "結晶相を特定するためにX線回折が用いられた。",
    nuance: "単なる「決める(decide)」ではなく、分析・実験を通じて値を突き止める・決定づけるニュアンス。"
  },
  {
    id: "c011", en: "affect", ja: "〜に影響を及ぼす", pos: "verb", track: "core", level: 1,
    ipa: "/əˈfekt/",
    synonyms: ["influence", "impact", "alter"],
    morphology: "af- (〜へ) + fect (作る/作用する)",
    collocations: ["significantly affect", "adversely affect", "directly affect"],
    exampleEn: "Cooling rate strongly affects the microstructure of steel.",
    exampleJa: "冷却速度は鋼の微細組織に強く影響を与える。",
    nuance: "動詞はaffect、名詞はeffect（効果・影響）。混同しやすい定番ペア。"
  },
  {
    id: "c012", en: "enhance", ja: "（品質・性能・価値）を高める、強化する", pos: "verb", track: "core", level: 2,
    ipa: "/ɪnˈhæns/",
    synonyms: ["improve", "boost", "strengthen", "elevate"],
    morphology: "en- (〜にする) + hance (高く)",
    collocations: ["enhance performance", "enhance durability", "enhance efficiency"],
    exampleEn: "Surface coating significantly enhances wear resistance.",
    exampleJa: "表面コーティングは耐摩耗性を大幅に向上させる。",
    nuance: "improveより「もともと良いものの性能・魅力をさらに引き上げる」という工学・ビジネス好みの動詞。"
  },
  {
    id: "c013", en: "reduce", ja: "〜を減らす、低減する", pos: "verb", track: "core", level: 1,
    ipa: "/rɪˈduːs/",
    synonyms: ["decrease", "lower", "minimize", "cut"],
    morphology: "re- (後ろへ) + duce (導く)",
    collocations: ["reduce weight", "reduce friction", "reduce the risk of ..."],
    exampleEn: "Lightweight alloys help reduce fuel consumption during launch.",
    exampleJa: "軽量合金は打ち上げ時の燃料消費削減に役立つ。",
    nuance: "化学・材料文脈では「還元する」という意味にもなる重要語。"
  },
  {
    id: "c014", en: "provide", ja: "〜を提供する、与える", pos: "verb", track: "core", level: 1,
    ipa: "/prəˈvaɪd/",
    synonyms: ["supply", "offer", "give", "deliver"],
    morphology: "pro- (前に) + vide (見る) → 先を見越して備える",
    collocations: ["provide insight into ...", "provide A with B", "provide protection against"],
    exampleEn: "This simulation provides valuable insight into thermal stress.",
    exampleJa: "このシミュレーションは熱応力に関する貴重な知見を提供する。",
    nuance: "provide A with B / provide B for A の前置詞パターンはTOEIC・作文で必須。"
  },
  {
    id: "c015", en: "ensure", ja: "〜を確実にする、保証する", pos: "verb", track: "core", level: 1,
    ipa: "/ɪnˈʃʊr/",
    synonyms: ["guarantee", "make sure", "secure"],
    morphology: "en- (〜にする) + sure (確かな)",
    collocations: ["ensure safety", "ensure that ...", "ensure reliability"],
    exampleEn: "Strict quality inspection ensures the reliability of rocket engines.",
    exampleJa: "厳格な品質検査がロケットエンジンの信頼性を確実にする。",
    nuance: "make sureのフォーマル版。insure（保険をかける）・assure（人に請け合う）と区別。"
  },
  {
    id: "c016", en: "prevent", ja: "〜を防ぐ、妨げる", pos: "verb", track: "core", level: 1,
    ipa: "/prɪˈvent/",
    synonyms: ["avoid", "inhibit", "stop", "suppress"],
    morphology: "pre- (前に) + vent (来る) → 先回りして止める",
    collocations: ["prevent A from -ing", "prevent oxidation", "prevent failure"],
    exampleEn: "An oxide layer prevents the aluminum surface from corroding.",
    exampleJa: "酸化皮膜はアルミニウム表面が腐食するのを防ぐ。",
    nuance: "prevent O from -ing は瞬時に口から出せるようにすべき超頻出構文。"
  },
  {
    id: "c017", en: "evaluate", ja: "〜を評価する", pos: "verb", track: "core", level: 1,
    ipa: "/ɪˈvæljueɪt/",
    synonyms: ["assess", "examine", "analyze", "appraise"],
    morphology: "e- (外へ) + valu (価値) + -ate → 価値を引き出して判断する",
    collocations: ["evaluate mechanical properties", "evaluate the effectiveness of"],
    exampleEn: "We evaluated the fracture toughness of each sample at cryogenic temperatures.",
    exampleJa: "極低温における各試料の破壊靭性を評価した。",
    nuance: "研究発表で「〜を評価した」と言うときの第一選択動詞。"
  },
  {
    id: "c018", en: "observe", ja: "〜を観察する、観測する；（規則を）守る", pos: "verb", track: "core", level: 1,
    ipa: "/əbˈzɜːrv/",
    synonyms: ["notice", "detect", "monitor", "examine"],
    morphology: "ob- (〜に対して) + serve (見守る)",
    collocations: ["observe under a microscope", "be clearly observed", "observe safety rules"],
    exampleEn: "No visible cracks were observed on the specimen surface.",
    exampleJa: "試験片の表面に目視できる亀裂は観察されなかった。",
    nuance: "実験結果の記述で「〜が見られた」を was observed と書けると一気に論文らしくなる。"
  },
  {
    id: "c019", en: "conduct", ja: "（実験・調査を）実施する；（熱・電気を）伝導する", pos: "verb", track: "core", level: 1,
    ipa: "/kənˈdʌkt/",
    synonyms: ["carry out", "perform", "execute"],
    morphology: "con- (共に) + duct (導く)",
    collocations: ["conduct an experiment", "conduct research", "conduct heat/electricity"],
    exampleEn: "We conducted tensile tests at three different strain rates.",
    exampleJa: "3つの異なるひずみ速度で引張試験を実施した。",
    nuance: "実験を「行う(do)」の自然なコロケーションは conduct / perform / carry out。"
  },
  {
    id: "c020", en: "consist", ja: "（〜から）成る、構成される", pos: "verb", track: "core", level: 1,
    ipa: "/kənˈsɪst/",
    synonyms: ["be composed of", "be made up of", "comprise"],
    morphology: "con- (共に) + sist (立つ)",
    collocations: ["consist of ...", "consist mainly of ..."],
    exampleEn: "The heat shield consists of carbon-carbon composite panels.",
    exampleJa: "その耐熱シールドは炭素-炭素複合材料パネルから構成されている。",
    nuance: "受動態（is consisted of）には絶対にしない！能動態 consists of で使うのが鉄則。"
  },
  {
    id: "c021", en: "appropriate", ja: "適切な、ふさわしい", pos: "adj", track: "core", level: 1,
    ipa: "/əˈproʊpriət/",
    synonyms: ["suitable", "proper", "fitting", "adequate"],
    morphology: "ap- (〜へ) + propri (固有の) + -ate",
    collocations: ["appropriate material", "take appropriate measures", "be appropriate for"],
    exampleEn: "Selecting an appropriate alloy is critical for turbine blades.",
    exampleJa: "タービンブレードには適切な合金の選定が極めて重要だ。",
    nuance: "TOEIC・論文ともに頻出。suitable と並ぶ「適切な」の定番。"
  },
  {
    id: "c022", en: "sufficient", ja: "十分な", pos: "adj", track: "core", level: 2,
    ipa: "/səˈfɪʃənt/",
    synonyms: ["enough", "adequate", "ample"],
    morphology: "suf- (下に/十分に) + fic (作る)",
    collocations: ["sufficient strength", "sufficient data", "be sufficient to do"],
    exampleEn: "The sample did not have sufficient ductility for cold rolling.",
    exampleJa: "その試料は冷間圧延に十分な延性を持っていなかった。",
    nuance: "enoughのフォーマル版。反意語 insufficient（不十分な）もセットで押さえる。"
  },
  {
    id: "c023", en: "essential", ja: "不可欠な、極めて重要な", pos: "adj", track: "core", level: 1,
    ipa: "/ɪˈsenʃəl/",
    synonyms: ["crucial", "vital", "critical", "indispensable"],
    morphology: "ess (存在する) + -ential → 本質に根ざした",
    collocations: ["essential for ...", "play an essential role", "it is essential to do"],
    exampleEn: "Thermal management is essential for long-duration space missions.",
    exampleJa: "熱制御は長期の宇宙ミッションに不可欠である。",
    nuance: "importantより強い「無くてはならない」。critical / crucial と好んで言い換えられる。"
  },
  {
    id: "c024", en: "conventional", ja: "従来の、慣習的な", pos: "adj", track: "core", level: 2,
    ipa: "/kənˈvenʃənəl/",
    synonyms: ["traditional", "standard", "existing", "typical"],
    morphology: "con- (共に) + vent (来る) + -ional → 皆が集まって決めた",
    collocations: ["conventional method", "conventional materials", "unlike conventional ..."],
    exampleEn: "Unlike conventional steels, titanium alloys offer a high strength-to-weight ratio.",
    exampleJa: "従来の鋼とは異なり、チタン合金は高い比強度を提供する。",
    nuance: "研究発表で「従来法 vs 提案法」を対比するときに必須の形容詞。"
  },
  {
    id: "c025", en: "gradually", ja: "徐々に、次第に", pos: "adv", track: "core", level: 1,
    ipa: "/ˈɡrædʒuəli/",
    synonyms: ["steadily", "progressively", "step by step"],
    morphology: "grad (段階/歩み) + -ual + -ly",
    collocations: ["gradually increase", "gradually decrease", "gradually cool down"],
    exampleEn: "The specimen was gradually heated to 800 degrees Celsius.",
    exampleJa: "試験片は800℃まで徐々に加熱された。",
    nuance: "グラフや実験条件を説明するときの定番副詞。rapidly（急速に）と対になる。"
  },
  {
    id: "c026", en: "rapidly", ja: "急速に、素早く", pos: "adv", track: "core", level: 1,
    ipa: "/ˈræpɪdli/",
    synonyms: ["quickly", "sharply", "swiftly", "dramatically"],
    morphology: "rapid (速い) + -ly",
    collocations: ["rapidly cool (quench)", "rapidly expand", "grow rapidly"],
    exampleEn: "When the steel is rapidly cooled, a hard martensitic phase forms.",
    exampleJa: "鋼を急冷すると、硬いマルテンサイト相が形成される。",
    nuance: "変化スピードの速さを客観的に表す。fastより書き言葉・スピーチ向き。"
  },
  {
    id: "c027", en: "accurate", ja: "正確な、的確な", pos: "adj", track: "core", level: 1,
    ipa: "/ˈækjərət/",
    synonyms: ["precise", "exact", "reliable"],
    morphology: "ac- (〜へ) + cur (注意/ケア) + -ate → 注意深く仕上げた",
    collocations: ["accurate measurement", "accurate prediction", "highly accurate"],
    exampleEn: "Accurate temperature control is necessary during sintering.",
    exampleJa: "焼結中には正確な温度制御が必要である。",
    nuance: "accurateは「真値に近い（正確さ）」、preciseは「ばらつきが小さく細かい（精密さ）」。理工系では超重要な区別！"
  },
  {
    id: "c028", en: "reliable", ja: "信頼できる、確実な", pos: "adj", track: "core", level: 1,
    ipa: "/rɪˈlaɪəbəl/",
    synonyms: ["dependable", "trustworthy", "consistent"],
    morphology: "rely (頼る) + -able (できる)",
    collocations: ["reliable data", "highly reliable system", "reliable performance"],
    exampleEn: "Aerospace engineering demands reliable materials under extreme conditions.",
    exampleJa: "航空宇宙工学は極限環境下で信頼できる材料を要求する。",
    nuance: "名詞 reliability（信頼性）は工学・TOEIC両方で超頻出。"
  },
  {
    id: "c029", en: "investigate", ja: "〜を調査する、研究する", pos: "verb", track: "core", level: 2,
    ipa: "/ɪnˈvestɪɡeɪt/",
    synonyms: ["examine", "explore", "study", "analyze"],
    morphology: "in- (中へ) + vestig (足跡) + -ate → 足跡をたどって調べる",
    collocations: ["investigate the effect of A on B", "investigate the mechanism"],
    exampleEn: "This study investigates the effect of heat treatment on aluminum alloys.",
    exampleJa: "本研究はアルミニウム合金に対する熱処理の影響を調査する。",
    nuance: "論文のアブストラクト第1文で最もよく使われる動詞の一つ。"
  },
  {
    id: "c030", en: "demonstrate", ja: "〜を実証する、明確に示す", pos: "verb", track: "core", level: 2,
    ipa: "/ˈdemənstreɪt/",
    synonyms: ["prove", "show", "illustrate", "verify"],
    morphology: "de- (完全に) + monstr (示す) + -ate",
    collocations: ["clearly demonstrate", "demonstrate the feasibility of", "demonstrate that ..."],
    exampleEn: "The test results clearly demonstrated the superior toughness of the alloy.",
    exampleJa: "試験結果はその合金の優れた靭性を明確に実証した。",
    nuance: "showより説得力が強く、実験や証拠によって裏付けられたことを示す。"
  },
  {
    id: "c031", en: "furthermore", ja: "さらに、そのうえ", pos: "adv", track: "core", level: 2,
    ipa: "/ˌfɜːrðərˈmɔːr/",
    synonyms: ["moreover", "in addition", "besides"],
    morphology: "further (さらに遠くへ) + more (より多く)",
    collocations: ["Furthermore, ...", "Furthermore, it should be noted that ..."],
    exampleEn: "The alloy is lightweight; furthermore, it resists oxidation at high temperatures.",
    exampleJa: "その合金は軽量である。さらに、高温での酸化にも耐える。",
    nuance: "文章作成で and / also ばかりになるのを防ぐ論理接続副詞の代表格。"
  },
  {
    id: "c032", en: "consequently", ja: "その結果として、したがって", pos: "adv", track: "core", level: 2,
    ipa: "/ˈkɑːnsɪkwəntli/",
    synonyms: ["therefore", "as a result", "thus", "hence"],
    morphology: "con- (共に) + sequ (続く) + -ent + -ly",
    collocations: ["Consequently, ...", "and consequently ..."],
    exampleEn: "Microcracks propagated rapidly; consequently, the component failed.",
    exampleJa: "微小亀裂が急速に進展し、その結果として部品が破損した。",
    nuance: "so の代わりに使うと因果関係が論理的・学術的に伝わる。"
  },
  {
    id: "c033", en: "whereas", ja: "一方で、〜であるのに対して", pos: "conj", track: "core", level: 2,
    ipa: "/ˌwerˈæz/",
    synonyms: ["while", "in contrast to"],
    morphology: "where + as → 対比を導く接続詞",
    collocations: ["A is ..., whereas B is ..."],
    exampleEn: "Metals are generally ductile, whereas ceramics tend to be brittle.",
    exampleJa: "金属は一般に延性があるのに対し、セラミックスは脆い傾向がある。",
    nuance: "材料特性の比較（A vs B）を一文でスマートに書ける最強の接続詞。"
  },
  {
    id: "c034", en: "despite", ja: "〜にもかかわらず（前置詞）", pos: "prep", track: "core", level: 1,
    ipa: "/dɪˈspaɪt/",
    synonyms: ["in spite of", "regardless of"],
    morphology: "de- (下に) + spite (見る)",
    collocations: ["despite its low cost", "despite the challenges", "despite being ..."],
    exampleEn: "Despite its low density, carbon fiber exhibits remarkably high strength.",
    exampleJa: "低密度であるにもかかわらず、炭素繊維は極めて高い強度を示す。",
    nuance: "TOEIC超頻出！despiteの後ろは「名詞句」（althoughの後ろはSV）。despite of は誤り。"
  },
  {
    id: "c035", en: "enable", ja: "（人・物が）〜できるようにする", pos: "verb", track: "core", level: 1,
    ipa: "/ɪˈneɪbəl/",
    synonyms: ["allow", "permit", "make possible"],
    morphology: "en- (〜にする) + able (できる)",
    collocations: ["enable A to do", "enable real-time monitoring"],
    exampleEn: "This sensor enables engineers to detect structural damage early.",
    exampleJa: "このセンサーにより、技術者は構造損傷を早期に検出できる。",
    nuance: "「〜によって…が可能になる」を主語＝技術/材料で書くときの鉄板構文（無生物主語）。"
  },
  {
    id: "c036", en: "achieve", ja: "〜を達成する、実現する", pos: "verb", track: "core", level: 1,
    ipa: "/əˈtʃiːv/",
    synonyms: ["accomplish", "attain", "reach", "realize"],
    morphology: "a- (〜へ) + chieve (頭/頂点) → 頂点に到達する",
    collocations: ["achieve a balance between A and B", "achieve high efficiency"],
    exampleEn: "We aimed to achieve a balance between high strength and ductility.",
    exampleJa: "高い強度と延性の両立を達成することを目指した。",
    nuance: "目標値・性能・両立（balance）を実現する場面で会話・作文ともに非常に使いやすい。"
  },
  {
    id: "c037", en: "identify", ja: "〜を特定する、識別する", pos: "verb", track: "core", level: 1,
    ipa: "/aɪˈdentɪfaɪ/",
    synonyms: ["recognize", "pinpoint", "determine", "detect"],
    morphology: "ident (同じ) + -ify (〜化する) → 同一であると見抜く",
    collocations: ["identify the root cause", "identify key factors", "identify defects"],
    exampleEn: "SEM images helped us identify the origin of the fracture.",
    exampleJa: "SEM画像によって破断の起点を特定することができた。",
    nuance: "findより専門的で「原因・欠陥・特徴をはっきり突き止める」ニュアンス。"
  },
  {
    id: "c038", en: "eliminate", ja: "〜を取り除く、排除する", pos: "verb", track: "core", level: 2,
    ipa: "/ɪˈlɪmɪneɪt/",
    synonyms: ["remove", "get rid of", "eradicate"],
    morphology: "e- (外へ) + limin (敷居) + -ate → 敷居の外へ追い出す",
    collocations: ["eliminate defects", "eliminate residual stress", "eliminate impurities"],
    exampleEn: "Vacuum melting helps eliminate unwanted gas impurities.",
    exampleJa: "真空溶解は不要なガス不純物を取り除くのに役立つ。",
    nuance: "removeより「完全に根絶する・ゼロに近づける」強いニュアンス。"
  },
  {
    id: "c039", en: "tend", ja: "〜する傾向がある", pos: "verb", track: "core", level: 1,
    ipa: "/tend/",
    synonyms: ["be inclined to", "be likely to", "be prone to"],
    morphology: "tend (伸ばす/向かう)",
    collocations: ["tend to + 動詞原形", "tend to increase with ..."],
    exampleEn: "Coarse grains tend to lower the toughness of metallic materials.",
    exampleJa: "粗大な結晶粒は金属材料の靭性を低下させる傾向がある。",
    nuance: "断定を避けて科学的に述べる（ヘッジング）ときの必須表現。"
  },
  {
    id: "c040", en: "vary", ja: "変化する、異なる", pos: "verb", track: "core", level: 1,
    ipa: "/ˈveri/",
    synonyms: ["differ", "change", "fluctuate", "range"],
    morphology: "vari (多様な)",
    collocations: ["vary depending on ...", "vary widely", "vary from A to B"],
    exampleEn: "Mechanical properties vary significantly depending on the heat treatment.",
    exampleJa: "機械的特性は熱処理によって大きく異なる。",
    nuance: "名詞 variety、形容詞 various / variable もまとめて派生で覚えると効率的。"
  },
  {
    id: "c041", en: "crucial", ja: "極めて重要な、決定的な", pos: "adj", track: "core", level: 2,
    ipa: "/ˈkruːʃəl/",
    synonyms: ["critical", "vital", "essential", "decisive"],
    morphology: "cruc (十字路) + -ial → 運命の分かれ道となるほど重要",
    collocations: ["play a crucial role in ...", "crucial factor", "be crucial to ..."],
    exampleEn: "Weight reduction plays a crucial role in rocket payload capacity.",
    exampleJa: "軽量化はロケットのペイロード搭載能力において決定的な役割を果たす。",
    nuance: "importantの言い換えで最も使える単語の一つ。Gemini Liveの会話でも自然に響く。"
  },
  {
    id: "c042", en: "feature", ja: "特徴、機能；〜を特徴とする", pos: "noun/verb", track: "core", level: 1,
    ipa: "/ˈfiːtʃər/",
    synonyms: ["characteristic", "property", "attribute"],
    morphology: "feat (作る) + -ure → 形作られた姿",
    collocations: ["key feature", "microstructural feature", "feature a new design"],
    exampleEn: "A key feature of this alloy is its resistance to thermal shock.",
    exampleJa: "この合金の主な特徴は熱衝撃への耐性である。",
    nuance: "製品の機能（TOEIC）でも、組織の特徴（材料工学）でも使える万能語。"
  },
  {
    id: "c043", en: "estimate", ja: "〜を見積もる、推定する；見積もり", pos: "verb/noun", track: "core", level: 1,
    ipa: "/ˈestɪmeɪt/ (v), /ˈestɪmət/ (n)",
    synonyms: ["approximate", "calculate", "assess", "project"],
    morphology: "estim (価値を測る) + -ate",
    collocations: ["estimate the lifetime", "rough estimate", "be estimated to be ..."],
    exampleEn: "We estimated the fatigue life of the component using finite element analysis.",
    exampleJa: "有限要素解析を用いて部品の疲労寿命を推定した。",
    nuance: "TOEICでは「費用の見積もり」、工学では「寿命・値の推定」として頻出。"
  },
  {
    id: "c044", en: "considerable", ja: "かなりの、相当な", pos: "adj", track: "core", level: 2,
    ipa: "/kənˈsɪdərəbəl/",
    synonyms: ["substantial", "significant", "marked"],
    morphology: "consider (考慮する) + -able → 考慮に値するほど大きい",
    collocations: ["considerable attention", "considerable amount of ...", "considerable effort"],
    exampleEn: "Nickel-based superalloys have attracted considerable attention in aerospace.",
    exampleJa: "ニッケル基超合金は航空宇宙分野でかなりの注目を集めている。",
    nuance: "considerate（思いやりのある）と混同しやすい！TOEICの鉄板ひっかけ問題。"
  },
  {
    id: "c045", en: "overall", ja: "全体的な、総合的な；全体として", pos: "adj/adv", track: "core", level: 1,
    ipa: "/ˌoʊvərˈɔːl/",
    synonyms: ["general", "total", "comprehensive"],
    morphology: "over + all → 全体を見渡して",
    collocations: ["overall performance", "overall efficiency", "overall, the results ..."],
    exampleEn: "Overall, the composite demonstrated better stability than expected.",
    exampleJa: "全体として、その複合材料は予想以上の安定性を示した。",
    nuance: "結論をまとめるときに Overall, ... で切り出すと英語スピーキングが一気に締まる。"
  },

  /* ===================== TRACK 2: TOEIC (600→800+) ===================== */
  {
    id: "t001", en: "implement", ja: "（計画・方針・システムを）実行する、導入する", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈɪmplɪment/",
    synonyms: ["execute", "carry out", "put into practice", "deploy"],
    morphology: "im- (中へ) + ple (満たす) + -ment → 計画を中身で満たす",
    collocations: ["implement a strategy", "implement new guidelines", "fully implemented"],
    exampleEn: "The lab implemented a stricter safety protocol last month.",
    exampleJa: "研究室は先月、より厳格な安全手順を導入した。",
    nuance: "TOEIC 700+の超定番。do / start のビジネス・技術版。"
  },
  {
    id: "t002", en: "feasible", ja: "実現可能な、実行できる", pos: "adj", track: "toeic", level: 2,
    ipa: "/ˈfiːzəbəl/",
    synonyms: ["practical", "viable", "achievable", "possible"],
    morphology: "feas (作る/行う) + -ible (できる)",
    collocations: ["technically feasible", "economically feasible", "feasibility study"],
    exampleEn: "Mass production of this ceramic coating is now economically feasible.",
    exampleJa: "このセラミックコーティングの量産は今や経済的に実現可能だ。",
    nuance: "単なる possible ではなく「技術的・コスト的に現実味がある」を表す重要語。"
  },
  {
    id: "t003", en: "substantial", ja: "相当な、実質的な、大幅な", pos: "adj", track: "toeic", level: 2,
    ipa: "/səbˈstænʃəl/",
    synonyms: ["significant", "considerable", "sizable", "major"],
    morphology: "sub- (下に) + stant (立つ) + -ial → 実体のある",
    collocations: ["substantial reduction", "substantial investment", "substantial progress"],
    exampleEn: "The redesigned nozzle led to a substantial reduction in weight.",
    exampleJa: "再設計されたノズルにより大幅な軽量化が達成された。",
    nuance: "TOEIC Part 7で large / big の言い換えとして頻出。"
  },
  {
    id: "t004", en: "comply", ja: "（規則・基準に）従う、準拠する", pos: "verb", track: "toeic", level: 2,
    ipa: "/kəmˈplaɪ/",
    synonyms: ["conform to", "adhere to", "obey", "follow"],
    morphology: "com- (完全に) + ply (満たす)",
    collocations: ["comply with regulations", "comply with safety standards", "in compliance with"],
    exampleEn: "All aerospace parts must comply with strict international standards.",
    exampleJa: "すべての航空宇宙部品は厳格な国際基準に準拠しなければならない。",
    nuance: "自動詞なので必ず前置詞 with とセットで使う（comply with 〜）。"
  },
  {
    id: "t005", en: "allocate", ja: "（予算・時間・資源を）割り当てる、配分する", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈæləkeɪt/",
    synonyms: ["assign", "distribute", "allot", "devote"],
    morphology: "al- (〜へ) + loc (場所) + -ate → 持ち場を決める",
    collocations: ["allocate funds to ...", "allocate resources", "budget allocation"],
    exampleEn: "The agency allocated additional funding to lunar material research.",
    exampleJa: "その機関は月面材料研究に追加資金を割り当てた。",
    nuance: "TOEIC Part 5〜7で頻出のビジネス動詞。名詞 allocation もセットで。"
  },
  {
    id: "t006", en: "promptly", ja: "迅速に、遅滞なく、時間通りに", pos: "adv", track: "toeic", level: 1,
    ipa: "/ˈprɑːmptli/",
    synonyms: ["immediately", "quickly", "without delay", "punctually"],
    morphology: "prompt (素早い/即座の) + -ly",
    collocations: ["respond promptly", "start promptly at 9:00", "address the issue promptly"],
    exampleEn: "The seminar will begin promptly at 10:00 a.m. in Room 302.",
    exampleJa: "ゼミは302号室で午前10時ちょうどに開始します。",
    nuance: "「即座に」と「時間ぴったりに」の2つの意味がTOEICリスニング・リーディング双方で頻出。"
  },
  {
    id: "t007", en: "revised", ja: "改訂された、修正された", pos: "adj", track: "toeic", level: 1,
    ipa: "/rɪˈvaɪzd/",
    synonyms: ["updated", "modified", "amended"],
    morphology: "re- (再び) + vis (見る) + -ed → 見直して直した",
    collocations: ["revised schedule", "revised version", "revised budget"],
    exampleEn: "Please refer to the revised schedule for next week's lab sessions.",
    exampleJa: "来週の実験日程については改訂版スケジュールを参照してください。",
    nuance: "動詞 revise（見直す・修正する）はTOEICで updated / modified の言い換え定番。"
  },
  {
    id: "t008", en: "tentative", ja: "仮の、暫定的な", pos: "adj", track: "toeic", level: 2,
    ipa: "/ˈtentətɪv/",
    synonyms: ["provisional", "temporary", "preliminary"],
    morphology: "tent (試みる) + -ative → 試しに置いてみた",
    collocations: ["tentative schedule", "tentative plan", "tentative agreement"],
    exampleEn: "This is a tentative launch date and may change due to weather.",
    exampleJa: "これは暫定的な打ち上げ日であり、天候により変更される場合があります。",
    nuance: "TOEICのメール・アナウンス問題で「確定していない」の言い換えとして超頻出。"
  },
  {
    id: "t009", en: "discrepancy", ja: "食い違い、不一致、誤差", pos: "noun", track: "toeic", level: 3,
    ipa: "/dɪˈskrepənsi/",
    synonyms: ["difference", "inconsistency", "mismatch", "gap"],
    morphology: "dis- (離れて) + crep (鳴る) → 音が調和しない",
    collocations: ["discrepancy between A and B", "explain the discrepancy", "billing discrepancy"],
    exampleEn: "There was a slight discrepancy between the simulated and measured values.",
    exampleJa: "シミュレーション値と実測値の間にわずかな食い違いがあった。",
    nuance: "TOEIC 800点帯の重要語であり、実験値と理論値のズレを説明するときにもドンピシャ！"
  },
  {
    id: "t010", en: "streamline", ja: "（業務・工程を）合理化する、効率化する", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈstriːmlaɪn/",
    synonyms: ["simplify", "optimize", "make more efficient"],
    morphology: "stream (流れ) + line (線) → 流線形にして抵抗を減らす",
    collocations: ["streamline the process", "streamline operations", "streamlined workflow"],
    exampleEn: "Automating data analysis helped streamline our entire workflow.",
    exampleJa: "データ解析の自動化により、ワークフロー全体が合理化された。",
    nuance: "元は流体力学の「流線形にする」が語源！工学部生なら一発でイメージできる。"
  },
  {
    id: "t011", en: "mandatory", ja: "必須の、義務的な", pos: "adj", track: "toeic", level: 2,
    ipa: "/ˈmændətɔːri/",
    synonyms: ["required", "compulsory", "obligatory"],
    morphology: "mand (命じる) + -atory",
    collocations: ["mandatory attendance", "mandatory training", "be mandatory for ..."],
    exampleEn: "Safety orientation is mandatory for all students entering the lab.",
    exampleJa: "研究室に入るすべての学生にとって安全講習は必須である。",
    nuance: "optional（任意の）の対義語。TOEICで required の言い換えとして頻出。"
  },
  {
    id: "t012", en: "preliminary", ja: "予備の、初期段階の、暫定的な", pos: "adj", track: "toeic", level: 2,
    ipa: "/prɪˈlɪmɪneri/",
    synonyms: ["initial", "preparatory", "early-stage"],
    morphology: "pre- (前に) + limin (敷居) + -ary → 入口の前に行う",
    collocations: ["preliminary results", "preliminary test", "preliminary findings"],
    exampleEn: "Our preliminary results suggest that the coating prevents oxidation.",
    exampleJa: "予備実験の結果、そのコーティングが酸化を防ぐことが示唆された。",
    nuance: "学会発表の「予備的な結果ですが…」でもTOEICの「初期調査」でも超頻出。"
  },
  {
    id: "t013", en: "accommodate", ja: "〜を収容する；（要望・条件に）対応する", pos: "verb", track: "toeic", level: 2,
    ipa: "/əˈkɑːmədeɪt/",
    synonyms: ["hold", "house", "adapt to", "meet needs"],
    morphology: "ac- (〜へ) + com- + mod (適度) + -ate",
    collocations: ["accommodate up to 200 people", "accommodate special requests", "accommodate thermal expansion"],
    exampleEn: "The joint was designed to accommodate thermal expansion during reentry.",
    exampleJa: "その継手は大気圏再突入時の熱膨張を吸収できるよう設計された。",
    nuance: "TOEICのホテル・会場文脈だけでなく、工学で「ひずみや膨張を吸収する」にも使う！"
  },
  {
    id: "t014", en: "durable", ja: "耐久性のある、長持ちする", pos: "adj", track: "toeic", level: 1,
    ipa: "/ˈdʊrəbəl/",
    synonyms: ["long-lasting", "sturdy", "robust", "tough"],
    morphology: "dur (硬い/続く) + -able (できる)",
    collocations: ["highly durable", "durable material", "durable coating"],
    exampleEn: "Engineers are developing more durable batteries for lunar rovers.",
    exampleJa: "技術者たちは月面探査車向けのより耐久性の高いバッテリーを開発している。",
    nuance: "名詞 durability（耐久性）とセットでTOEIC・材料工学の双方で超重要。"
  },
  {
    id: "t015", en: "prior", ja: "前の、事前の", pos: "adj", track: "toeic", level: 1,
    ipa: "/ˈpraɪər/",
    synonyms: ["previous", "earlier", "preceding"],
    morphology: "pri (最初の/前の) + -or",
    collocations: ["prior to + 名詞/動名詞", "prior experience", "prior notice"],
    exampleEn: "All specimens were polished prior to microscopic observation.",
    exampleJa: "すべての試験片は顕微鏡観察に先立って研磨された。",
    nuance: "prior to 〜（〜より前に）は before のフォーマル表現。TOEIC Part 5超頻出。"
  },
  {
    id: "t016", en: "exceed", ja: "〜を超える、上回る", pos: "verb", track: "toeic", level: 1,
    ipa: "/ɪkˈsiːd/",
    synonyms: ["surpass", "go beyond", "outperform"],
    morphology: "ex- (外へ) + ceed (行く) → 枠を越えて行く",
    collocations: ["exceed expectations", "exceed the limit", "exceed 1,000 degrees"],
    exampleEn: "The alloy's tensile strength exceeded our initial target by 15 percent.",
    exampleJa: "その合金の引張強度は当初目標を15%上回った。",
    nuance: "over を使うよりも動詞 exceed 一語で表現すると簡潔でプロっぽい。"
  },
  {
    id: "t017", en: "inspect", ja: "〜を検査する、点検する", pos: "verb", track: "toeic", level: 1,
    ipa: "/ɪnˈspekt/",
    synonyms: ["examine", "check", "review", "audit"],
    morphology: "in- (中を) + spect (見る)",
    collocations: ["inspect for defects", "thorough inspection", "non-destructive inspection"],
    exampleEn: "Technicians inspect every weld for microcracks before assembly.",
    exampleJa: "技術者は組み立て前にすべての溶接部に微小亀裂がないか検査する。",
    nuance: "checkより厳密・専門的。非破壊検査（non-destructive inspection）も覚えておきたい。"
  },
  {
    id: "t018", en: "comprehensive", ja: "包括的な、網羅的な", pos: "adj", track: "toeic", level: 2,
    ipa: "/ˌkɑːmprɪˈhensɪv/",
    synonyms: ["thorough", "extensive", "complete", "all-inclusive"],
    morphology: "com- (すべて) + prehend (つかむ) + -ive → 全部をつかみ取る",
    collocations: ["comprehensive review", "comprehensive analysis", "comprehensive guide"],
    exampleEn: "The paper provides a comprehensive overview of titanium metallurgy.",
    exampleJa: "その論文はチタン冶金学の包括的な概観を提供している。",
    nuance: "comprehensible（理解できる）との区別がTOEICの定番トラップ。"
  },
  {
    id: "t019", en: "verify", ja: "〜を検証する、事実か確認する", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈverɪfaɪ/",
    synonyms: ["confirm", "validate", "check", "authenticate"],
    morphology: "ver (真実) + -ify (〜にする) → 真実だと確かめる",
    collocations: ["verify the results", "verify the hypothesis", "experimental verification"],
    exampleEn: "Additional experiments were performed to verify the simulation model.",
    exampleJa: "シミュレーションモデルを検証するために追加実験が行われた。",
    nuance: "checkより「データや証拠で正しさを裏付ける」ニュアンスが強い。"
  },
  {
    id: "t020", en: "modify", ja: "〜を修正する、一部変更する、改質する", pos: "verb", track: "toeic", level: 1,
    ipa: "/ˈmɑːdɪfaɪ/",
    synonyms: ["adjust", "alter", "revise", "adapt"],
    morphology: "mod (様式/度合い) + -ify (〜化する)",
    collocations: ["modify the design", "surface modification", "slightly modified"],
    exampleEn: "We modified the heat treatment process to refine the grain size.",
    exampleJa: "結晶粒径を微細化するために熱処理プロセスを一部変更した。",
    nuance: "changeより「改善のために部分的に調整する」。材料工学では「表面改質」にも使う。"
  },
  {
    id: "t021", en: "compatible", ja: "互換性のある、両立する、適合する", pos: "adj", track: "toeic", level: 2,
    ipa: "/kəmˈpætəbəl/",
    synonyms: ["consistent", "harmonious", "suitable", "well-matched"],
    morphology: "com- (共に) + pat (感じる/耐える) + -ible",
    collocations: ["be compatible with ...", "biocompatible material", "chemically compatible"],
    exampleEn: "The new sensor is fully compatible with existing telemetry systems.",
    exampleJa: "その新しいセンサーは既存のテレメトリシステムと完全な互換性がある。",
    nuance: "IT・TOEICでも、材料の「生体適合性(biocompatible)」「化学的適合性」でも活躍。"
  },
  {
    id: "t022", en: "mitigate", ja: "（リスク・被害・影響を）軽減する、緩和する", pos: "verb", track: "toeic", level: 3,
    ipa: "/ˈmɪtɪɡeɪt/",
    synonyms: ["reduce", "alleviate", "minimize", "lessen"],
    morphology: "mit (穏やかな) + -igate (〜にする)",
    collocations: ["mitigate risk", "mitigate thermal stress", "mitigate radiation damage"],
    exampleEn: "Multi-layer insulation helps mitigate extreme temperature swings in orbit.",
    exampleJa: "多層断熱材は軌道上での極端な温度変化を緩和するのに役立つ。",
    nuance: "悪い影響・リスクを和らげるワンランク上の動詞。宇宙・安全工学・TOEIC高得点帯で頻出。"
  },
  {
    id: "t023", en: "delegate", ja: "（権限・業務を）委任する；代表者", pos: "verb/noun", track: "toeic", level: 2,
    ipa: "/ˈdelɪɡeɪt/ (v), /ˈdelɪɡət/ (n)",
    synonyms: ["assign", "entrust", "hand over"],
    morphology: "de- (離れて) + leg (送る/任せる) + -ate",
    collocations: ["delegate tasks to ...", "international delegates"],
    exampleEn: "The project leader delegated data collection to two junior engineers.",
    exampleJa: "プロジェクトリーダーはデータ収集を2人の若手技術者に任せた。",
    nuance: "TOEICのオフィス・会議文脈で頻出。名詞では「学会・会議の代表者」。"
  },
  {
    id: "t024", en: "shortage", ja: "不足、欠乏", pos: "noun", track: "toeic", level: 1,
    ipa: "/ˈʃɔːrtɪdʒ/",
    synonyms: ["scarcity", "lack", "deficit", "insufficiency"],
    morphology: "short (短い/足りない) + -age (状態)",
    collocations: ["shortage of rare metals", "labor shortage", "address a shortage"],
    exampleEn: "A global shortage of rare earth elements has affected magnet production.",
    exampleJa: "レアアースの世界的な不足が磁石の生産に影響を与えている。",
    nuance: "lack と並ぶ頻出語。資源・人員・部品の不足を語るときにすぐ出したい。"
  },
  {
    id: "t025", en: "resolve", ja: "（問題・紛争を）解決する；決意する", pos: "verb", track: "toeic", level: 1,
    ipa: "/rɪˈzɑːlv/",
    synonyms: ["solve", "settle", "fix", "address"],
    morphology: "re- (再び/完全に) + solve (解く)",
    collocations: ["resolve an issue", "resolve a conflict", "promptly resolved"],
    exampleEn: "The engineering team resolved the vibration issue before the launch.",
    exampleJa: "技術チームは打ち上げ前に振動の問題を解決した。",
    nuance: "solve（数式やパズルを解く）より、実務トラブルや課題をきっちり収束させる響き。"
  },
  {
    id: "t026", en: "alternative", ja: "代替の、別の；代替案", pos: "adj/noun", track: "toeic", level: 1,
    ipa: "/ɔːlˈtɜːrnətɪv/",
    synonyms: ["substitute", "replacement", "option", "another"],
    morphology: "alter (別の) + -native",
    collocations: ["alternative material", "viable alternative to ...", "explore alternatives"],
    exampleEn: "Researchers are seeking a low-cost alternative to platinum catalysts.",
    exampleJa: "研究者たちは白金触媒の低コストな代替材料を探している。",
    nuance: "TOEICでも材料研究（レアメタル代替など）でも極めて頻出。発音・スペルを確実に。"
  },
  {
    id: "t027", en: "substantially", ja: "大幅に、かなり", pos: "adv", track: "toeic", level: 2,
    ipa: "/səbˈstænʃəli/",
    synonyms: ["significantly", "considerably", "markedly", "greatly"],
    morphology: "substantial + -ly",
    collocations: ["substantially higher", "substantially improve", "differ substantially"],
    exampleEn: "The new alloy performed substantially better under cyclic stress.",
    exampleJa: "新しい合金は周期応力下で大幅に優れた性能を示した。",
    nuance: "Part 5の品詞問題（形容詞 substantial vs 副詞 substantially）でもよく狙われる。"
  },
  {
    id: "t028", en: "consecutive", ja: "連続した、引き続いての", pos: "adj", track: "toeic", level: 2,
    ipa: "/kənˈsekjətɪv/",
    synonyms: ["successive", "back-to-back", "in a row"],
    morphology: "con- (共に) + secut (続く) + -ive",
    collocations: ["for three consecutive days", "consecutive failures", "consecutive cycles"],
    exampleEn: "The furnace operated continuously for five consecutive days.",
    exampleJa: "その加熱炉は5日間連続で稼働し続けた。",
    nuance: "TOEICの数字・期間問題で in a row の言い換えとして頻出。"
  },
  {
    id: "t029", en: "authorize", ja: "〜を認可する、権限を与える", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈɔːθəraɪz/",
    synonyms: ["approve", "permit", "sanction", "empower"],
    morphology: "author (権限者) + -ize (〜化する)",
    collocations: ["authorized personnel only", "authorize a purchase", "written authorization"],
    exampleEn: "Only authorized personnel are permitted inside the cleanroom.",
    exampleJa: "許可された関係者のみがクリーンルームへの立ち入りを許されている。",
    nuance: "研究室・工場の掲示やTOEIC Part 7のお知らせ文で定番中の定番。"
  },
  {
    id: "t030", en: "defective", ja: "欠陥のある、不良の", pos: "adj", track: "toeic", level: 2,
    ipa: "/dɪˈfektɪv/",
    synonyms: ["faulty", "flawed", "malfunctioning"],
    morphology: "de- (欠けて) + fect (作る) + -ive",
    collocations: ["defective part", "defective unit", "replace defective items"],
    exampleEn: "Any defective sensor must be replaced immediately prior to testing.",
    exampleJa: "欠陥のあるセンサーはすべて試験前に直ちに交換しなければならない。",
    nuance: "名詞 defect（欠陥・結晶格子欠陥）は材料工学でも超重要ワード。"
  },
  {
    id: "t031", en: "assemble", ja: "〜を組み立てる；集まる", pos: "verb", track: "toeic", level: 1,
    ipa: "/əˈsembəl/",
    synonyms: ["put together", "construct", "build", "gather"],
    morphology: "as- (〜へ) + sembl (同じ/一緒) → 一つにまとめる",
    collocations: ["assemble a prototype", "assembly line", "final assembly"],
    exampleEn: "Engineers assembled the satellite bus inside a Class 100 cleanroom.",
    exampleJa: "技術者たちはクラス100のクリーンルーム内で衛星バスを組み立てた。",
    nuance: "製造・宇宙機・TOEIC工場アナウンスのどれでも頻出。名詞 assembly。"
  },
  {
    id: "t032", en: "collaborate", ja: "共同研究する、協力する", pos: "verb", track: "toeic", level: 1,
    ipa: "/kəˈlæbəreɪt/",
    synonyms: ["cooperate", "partner with", "work together"],
    morphology: "col- (共に) + labor (働く) + -ate",
    collocations: ["collaborate with ...", "collaborate on a project", "international collaboration"],
    exampleEn: "Our university collaborates with aerospace companies on lightweight alloys.",
    exampleJa: "私たちの大学は軽量合金に関して航空宇宙企業と共同研究している。",
    nuance: "Gemini Liveで自分の研究・将来のキャリアを語るときにも大活躍する動詞。"
  },
  {
    id: "t033", en: "specify", ja: "〜を明記する、具体的に指定する", pos: "verb", track: "toeic", level: 2,
    ipa: "/ˈspesɪfaɪ/",
    synonyms: ["define", "state clearly", "designate", "stipulate"],
    morphology: "spec (種/特徴) + -ify (〜化する)",
    collocations: ["specify the requirements", "unless otherwise specified", "technical specifications"],
    exampleEn: "The manual specifies the maximum operating temperature for the valve.",
    exampleJa: "マニュアルにはそのバルブの最大使用温度が明記されている。",
    nuance: "名詞 specification（仕様、略して specs）は技術英語・TOEIC両方の必須語。"
  },
  {
    id: "t034", en: "notify", ja: "（人）に通知する、知らせる", pos: "verb", track: "toeic", level: 1,
    ipa: "/ˈnoʊtɪfaɪ/",
    synonyms: ["inform", "alert", "let someone know"],
    morphology: "not (知る) + -ify (〜させる)",
    collocations: ["notify A of B", "notify the supervisor", "advance notification"],
    exampleEn: "Please notify the lab manager immediately if any equipment malfunctions.",
    exampleJa: "機器に異常が生じた場合は直ちに研究室管理者に通知してください。",
    nuance: "notify 人 of 物（または that節）。TOEIC Part 5の語法定番。"
  },
  {
    id: "t035", en: "stringent", ja: "厳格な、厳しい（基準・規制など）", pos: "adj", track: "toeic", level: 3,
    ipa: "/ˈstrɪndʒənt/",
    synonyms: ["strict", "rigorous", "demanding", "tight"],
    morphology: "string (きつく締める) + -ent",
    collocations: ["stringent standards", "stringent quality control", "stringent requirements"],
    exampleEn: "Space-grade materials must pass stringent outgassing tests.",
    exampleJa: "宇宙グレードの材料は厳格なアウトガス試験に合格しなければならない。",
    nuance: "strictのハイレベル言い換え。TOEIC 800+・航空宇宙の仕様書でよく出る。"
  },

  /* ===================== TRACK 3: MATERIALS & AEROSPACE (材料・宇宙工学) ===================== */
  {
    id: "m001", en: "alloy", ja: "合金", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈælɔɪ/",
    synonyms: ["metallic blend", "metal mixture"],
    morphology: "al- (〜へ) + loy (結びつける)",
    collocations: ["aluminum alloy", "titanium alloy", "nickel-based superalloy", "alloying element"],
    exampleEn: "Titanium alloys are widely used in airframes due to their high specific strength.",
    exampleJa: "チタン合金は高い比強度のため機体構造に広く用いられている。",
    nuance: "材料系で最も基本的な名詞の一つ。発音は第1音節にアクセント（ア・ロイ）。"
  },
  {
    id: "m002", en: "tensile", ja: "引張りの、張力の", pos: "adj", track: "materials", level: 1,
    ipa: "/ˈtensəl/",
    synonyms: ["pulling", "stretching"],
    morphology: "tens (引っ張る) + -ile (〜に関する)",
    collocations: ["tensile strength", "tensile test", "tensile stress", "ultimate tensile strength (UTS)"],
    exampleEn: "The tensile strength of the specimen reached 950 MPa after aging.",
    exampleJa: "時効処理後、試験片の引張強度は950 MPaに達した。",
    nuance: "圧縮の compressive、せん断の shear と3点セットで即答できるようにしよう。"
  },
  {
    id: "m003", en: "ductile", ja: "延性のある（破断前に大きく伸びる）", pos: "adj", track: "materials", level: 2,
    ipa: "/ˈdʌktəl/",
    synonyms: ["malleable", "deformable", "pliable"],
    morphology: "duct (引き伸ばす) + -ile → 引き伸ばせる",
    collocations: ["ductile fracture", "ductile material", "high ductility"],
    exampleEn: "Copper is a highly ductile metal that can be drawn into thin wires.",
    exampleJa: "銅は細い線に引き伸ばすことができる非常に延性の高い金属である。",
    nuance: "対義語は brittle（脆い）。名詞は ductility（延性）。"
  },
  {
    id: "m004", en: "brittle", ja: "脆い（ほとんど変形せず割れる）", pos: "adj", track: "materials", level: 1,
    ipa: "/ˈbrɪtəl/",
    synonyms: ["fragile", "breakable", "non-ductile"],
    morphology: "古英語 breotan (砕く) に由来",
    collocations: ["brittle fracture", "become brittle at low temperatures", "ductile-to-brittle transition"],
    exampleEn: "Some steels become brittle when exposed to extremely low temperatures.",
    exampleJa: "一部の鋼は極低温にさらされると脆くなる。",
    nuance: "fragileはガラスや壊れやすい荷物など日常語、brittleは材料力学の「脆性」を指す専門語。"
  },
  {
    id: "m005", en: "fatigue", ja: "（材料の）疲労；肉体的な疲れ", pos: "noun", track: "materials", level: 1,
    ipa: "/fəˈtiːɡ/",
    synonyms: ["cyclic wear", "exhaustion"],
    morphology: "fatig (疲れさせる)",
    collocations: ["fatigue life", "fatigue crack", "fatigue resistance", "thermal fatigue"],
    exampleEn: "Metal fatigue is a leading cause of structural failure in aircraft.",
    exampleJa: "金属疲労は航空機における構造破壊の主要因である。",
    nuance: "日常英語では「疲労・倦怠感」、材料工学では「繰り返し応力による疲労」。発音はファティーグ。"
  },
  {
    id: "m006", en: "microstructure", ja: "微細組織、ミクロ組織", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈmaɪkroʊstrʌktʃər/",
    synonyms: ["internal grain structure"],
    morphology: "micro- (微小な) + structure (構造)",
    collocations: ["observe the microstructure", "fine microstructure", "microstructural evolution"],
    exampleEn: "Heat treatment controls the microstructure and thus the mechanical properties.",
    exampleJa: "熱処理は微細組織を制御し、ひいては機械的特性を制御する。",
    nuance: "材料系の授業・論文で最も登場頻度が高いコア単語の一つ。"
  },
  {
    id: "m007", en: "corrosion", ja: "腐食、さびによる劣化", pos: "noun", track: "materials", level: 1,
    ipa: "/kəˈroʊʒən/",
    synonyms: ["rusting", "chemical degradation", "oxidative decay"],
    morphology: "cor- (完全に) + ros (かじる) + -ion → 化学反応が金属をかじる",
    collocations: ["corrosion resistance", "stress corrosion cracking", "prevent corrosion"],
    exampleEn: "Adding chromium greatly improves the corrosion resistance of steel.",
    exampleJa: "クロムの添加は鋼の耐食性を大きく向上させる。",
    nuance: "動詞 corrode、形容詞 corrosive（腐食性の）。erosion（物理的摩耗・浸食）と区別。"
  },
  {
    id: "m008", en: "composite", ja: "複合材料；複合の", pos: "noun/adj", track: "materials", level: 1,
    ipa: "/kəmˈpɑːzɪt/",
    synonyms: ["hybrid material", "combined"],
    morphology: "com- (共に) + pos (置く) + -ite → 異素材を組み合わせたもの",
    collocations: ["carbon-fiber-reinforced polymer (CFRP)", "ceramic matrix composite (CMC)", "composite structure"],
    exampleEn: "Carbon fiber composites are essential for modern launch vehicles.",
    exampleJa: "炭素繊維複合材料は現代の打ち上げロケットに不可欠である。",
    nuance: "宇宙・航空分野の主役級ワード。CFRP / CMC などの略語とセットで覚える。"
  },
  {
    id: "m009", en: "thermal", ja: "熱の、温度に関する", pos: "adj", track: "materials", level: 1,
    ipa: "/ˈθɜːrməl/",
    synonyms: ["heat-related", "caloric"],
    morphology: "therm (熱) + -al (形容詞化)",
    collocations: ["thermal conductivity", "thermal expansion", "thermal barrier coating", "thermal shock"],
    exampleEn: "Spacecraft experience severe thermal cycling between sunlight and shadow.",
    exampleJa: "宇宙機は日照と日陰の間で過酷な熱サイクルを経験する。",
    nuance: "heatの形容詞形として材料・宇宙英語で毎日のように使う超頻出語。"
  },
  {
    id: "m010", en: "degradation", ja: "劣化、性能低下", pos: "noun", track: "materials", level: 2,
    ipa: "/ˌdeɡrəˈdeɪʃən/",
    synonyms: ["deterioration", "decay", "decline"],
    morphology: "de- (下に) + grad (段階) + -ation → グレードが落ちること",
    collocations: ["thermal degradation", "radiation degradation", "material degradation"],
    exampleEn: "Atomic oxygen in low Earth orbit causes surface degradation of polymers.",
    exampleJa: "地球低軌道の原子状酸素は高分子材料の表面劣化を引き起こす。",
    nuance: "動詞 degrade。宇宙環境（放射線・UV・原子状酸素）による材料劣化の説明に必須。"
  },
  {
    id: "m011", en: "fracture", ja: "破断、破壊、亀裂；破断する", pos: "noun/verb", track: "materials", level: 1,
    ipa: "/ˈfræktʃər/",
    synonyms: ["break", "rupture", "crack", "failure"],
    morphology: "fract (壊す/折る) + -ure",
    collocations: ["fracture toughness", "fracture surface", "brittle fracture"],
    exampleEn: "We examined the fracture surface using a scanning electron microscope.",
    exampleJa: "走査型電子顕微鏡を用いて破断面を観察した。",
    nuance: "breakの専門版。fracture toughness（破壊靭性）は材料力学の重要指標。"
  },
  {
    id: "m012", en: "specimen", ja: "試験片、試料、標本", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈspesɪmən/",
    synonyms: ["sample", "test piece"],
    morphology: "spec (見る) + -imen → 観察・試験するために切り出したもの",
    collocations: ["tensile specimen", "prepare a specimen", "specimen dimensions"],
    exampleEn: "Each specimen was machined according to ASTM standards.",
    exampleJa: "各試験片はASTM規格に従って機械加工された。",
    nuance: "sampleとほぼ同義だが、機械試験用に所定形状に加工した「試験片」を特に specimen と呼ぶ。"
  },
  {
    id: "m013", en: "strain", ja: "ひずみ（変形の割合）；負担をかける", pos: "noun/verb", track: "materials", level: 1,
    ipa: "/streɪn/",
    synonyms: ["deformation", "elongation", "mechanical distortion"],
    morphology: "string (きつく引く) に由来",
    collocations: ["stress-strain curve", "plastic strain", "strain rate", "strain hardening"],
    exampleEn: "Elastic strain recovers completely once the external load is removed.",
    exampleJa: "弾性ひずみは外力を取り除くと完全に元に戻る。",
    nuance: "stress（応力＝単位面積あたりの力）と strain（ひずみ＝変形率）は材料力学の二大基礎用語。"
  },
  {
    id: "m014", en: "yield", ja: "降伏する（塑性変形を始める）；生み出す、収率", pos: "verb/noun", track: "materials", level: 2,
    ipa: "/jiːld/",
    synonyms: ["produce", "give way", "generate"],
    morphology: "古英語 gieldan (払う/譲る) → 力に屈して変形する",
    collocations: ["yield strength", "yield point", "yield promising results"],
    exampleEn: "Refining the grain size significantly increased the yield strength.",
    exampleJa: "結晶粒径の微細化により降伏強度が大幅に増加した。",
    nuance: "「降伏する(yield strength)」と「結果を生み出す(yield results)」の両方の意味が超頻出！"
  },
  {
    id: "m015", en: "annealing", ja: "焼なまし（アニーリング：加熱後徐冷する熱処理）", pos: "noun", track: "materials", level: 2,
    ipa: "/əˈniːlɪŋ/",
    synonyms: ["softening heat treatment"],
    morphology: "an- (〜に) + neal (燃やす/焼く)",
    collocations: ["annealing temperature", "vacuum annealing", "relieve internal stress by annealing"],
    exampleEn: "Annealing relieves residual stress and restores ductility after cold working.",
    exampleJa: "焼なましは冷間加工後の残留応力を除去し、延性を回復させる。",
    nuance: "quenching（焼入れ）・tempering（焼戻し）・aging（時効）と熱処理4兄弟で覚えよう。"
  },
  {
    id: "m016", en: "grain", ja: "結晶粒；（木目・粒）", pos: "noun", track: "materials", level: 1,
    ipa: "/ɡreɪn/",
    synonyms: ["crystallite", "particle"],
    morphology: "ラテン語 granum (種・粒)",
    collocations: ["grain boundary", "grain size", "grain refinement", "fine-grained"],
    exampleEn: "Grain boundaries act as barriers to dislocation motion.",
    exampleJa: "結晶粒界は転位の移動に対する障壁として働く。",
    nuance: "日常英語では「穀物・粒」だが、金属・セラミックスでは「結晶粒」を指す最重要単語。"
  },
  {
    id: "m017", en: "dislocation", ja: "転位（結晶格子の線欠陥）", pos: "noun", track: "materials", level: 3,
    ipa: "/ˌdɪsloʊˈkeɪʃən/",
    synonyms: ["line defect", "displacement"],
    morphology: "dis- (離れて) + loc (場所) + -ation → 原子配列がズレた場所",
    collocations: ["dislocation density", "dislocation motion", "pin dislocations"],
    exampleEn: "Plastic deformation in metals is governed primarily by dislocation motion.",
    exampleJa: "金属の塑性変形は主に転位の移動によって支配される。",
    nuance: "材料強度学の核心キーワード。医療英語では「脱臼」。"
  },
  {
    id: "m018", en: "oxidation", ja: "酸化", pos: "noun", track: "materials", level: 1,
    ipa: "/ˌɑːksɪˈdeɪʃən/",
    synonyms: ["oxygen reaction", "tarnishing"],
    morphology: "ox (酸素) + -id + -ation",
    collocations: ["high-temperature oxidation", "oxidation resistance", "oxide layer"],
    exampleEn: "Protective coatings are required to prevent high-temperature oxidation.",
    exampleJa: "高温酸化を防ぐために保護コーティングが必要である。",
    nuance: "動詞 oxidize、名詞 oxide（酸化物）。宇宙機の再突入耐熱材では必須の概念。"
  },
  {
    id: "m019", en: "sintering", ja: "焼結（粉末を融点以下で加熱し焼き固める工程）", pos: "noun", track: "materials", level: 2,
    ipa: "/ˈsɪntərɪŋ/",
    synonyms: ["powder consolidation", "thermal bonding"],
    morphology: "ドイツ語 Sinter (湯の花/焼結塊) に由来",
    collocations: ["spark plasma sintering (SPS)", "sintering temperature", "sintered ceramic"],
    exampleEn: "Spark plasma sintering enables rapid densification of ceramic powders.",
    exampleJa: "放電プラズマ焼結はセラミック粉末の高速緻密化を可能にする。",
    nuance: "セラミックス・粉末冶金・3D金属積層造形（AM）で頻出。"
  },
  {
    id: "m020", en: "conductivity", ja: "伝導率、伝導性（熱・電気）", pos: "noun", track: "materials", level: 1,
    ipa: "/ˌkɑːndʌkˈtɪvəti/",
    synonyms: ["conduction capacity"],
    morphology: "conduct (導く) + -ivity (性質)",
    collocations: ["thermal conductivity", "electrical conductivity", "high/low conductivity"],
    exampleEn: "Ceramic thermal barrier coatings must have very low thermal conductivity.",
    exampleJa: "セラミック遮熱コーティングは非常に低い熱伝導率を持つ必要がある。",
    nuance: "形容詞 conductive、名詞 conductor（導体）／insulator（絶縁体・断熱材）。"
  },
  {
    id: "m021", en: "propulsion", ja: "推進、推進力、推進システム", pos: "noun", track: "materials", level: 1,
    ipa: "/prəˈpʌlʃən/",
    synonyms: ["thrust generation", "drive system"],
    morphology: "pro- (前へ) + puls (押す) + -ion → 前へ押し出す力",
    collocations: ["rocket propulsion", "electric propulsion", "propulsion system", "propellant"],
    exampleEn: "Advanced heat-resistant alloys are crucial for liquid rocket propulsion.",
    exampleJa: "先進的な耐熱合金は液体ロケット推進にとって極めて重要である。",
    nuance: "宇宙工学の最重要ワードの一つ。propellant（推進剤）もセットで覚えよう。"
  },
  {
    id: "m022", en: "trajectory", ja: "軌道、弾道、飛行経路", pos: "noun", track: "materials", level: 2,
    ipa: "/trəˈdʒektəri/",
    synonyms: ["flight path", "course", "orbit path"],
    morphology: "tra- (横切って) + ject (投げる) + -ory → 投げられたものが描く軌跡",
    collocations: ["reentry trajectory", "launch trajectory", "adjust the trajectory"],
    exampleEn: "Precise thrust control keeps the spacecraft on its planned trajectory.",
    exampleJa: "精密な推力制御により宇宙機は計画された軌道上に保たれる。",
    nuance: "orbit（周回軌道）と trajectory（打ち上げ・遷移・再突入などの経路）の使い分けができるとかっこいい。"
  },
  {
    id: "m023", en: "payload", ja: "ペイロード（ロケットや衛星の有効積載物・搭載機器）", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈpeɪloʊd/",
    synonyms: ["cargo", "useful load", "scientific instruments"],
    morphology: "pay (収益を生む/目的の) + load (積荷)",
    collocations: ["payload capacity", "payload fairing", "maximize payload mass"],
    exampleEn: "Reducing structural mass directly increases the rocket's payload capacity.",
    exampleJa: "構造質量の削減はロケットのペイロード搭載能力を直接的に高める。",
    nuance: "宇宙分野×材料軽量化の意義を英語で語るときのキラーフレーズ。"
  },
  {
    id: "m024", en: "withstand", ja: "（高温・衝撃・圧力などに）耐える", pos: "verb", track: "materials", level: 1,
    ipa: "/wɪðˈstænd/",
    synonyms: ["resist", "endure", "tolerate", "bear"],
    morphology: "with- (逆らって) + stand (立つ) → 踏ん張って耐える",
    collocations: ["withstand extreme temperatures", "withstand high stress", "withstand radiation"],
    exampleEn: "The heat shield must withstand temperatures exceeding 1,600 degrees Celsius.",
    exampleJa: "耐熱シールドは1,600℃を超える温度に耐えなければならない。",
    nuance: "材料系・宇宙系で最も頻繁に使う動詞の一つ！過去形は withstood。"
  },
  {
    id: "m025", en: "radiation", ja: "放射線、放射（熱ふく射）", pos: "noun", track: "materials", level: 1,
    ipa: "/ˌreɪdiˈeɪʃən/",
    synonyms: ["ionizing rays", "thermal emission"],
    morphology: "radi (光線/放射) + -ation",
    collocations: ["cosmic radiation", "radiation shielding", "thermal radiation", "radiation-hardened"],
    exampleEn: "Polyethylene-based composites show strong potential for space radiation shielding.",
    exampleJa: "ポリエチレン系複合材料は宇宙放射線遮蔽に対して高い可能性を示している。",
    nuance: "宇宙環境では「宇宙放射線」と、真空中での「熱放射（ふく射）」の2つの意味で超重要。"
  },
  {
    id: "m026", en: "vacuum", ja: "真空；真空の", pos: "noun/adj", track: "materials", level: 1,
    ipa: "/ˈvækjuːm/",
    synonyms: ["void", "airless space"],
    morphology: "vac (空の) + -uum",
    collocations: ["ultra-high vacuum", "in a vacuum", "vacuum chamber", "vacuum furnace"],
    exampleEn: "In the vacuum of space, heat cannot be transferred by convection.",
    exampleJa: "宇宙の真空空間では、熱は対流によって伝わることができない。",
    nuance: "スペル注意（cが1つ、uが2つ：v-a-c-u-u-m）。"
  },
  {
    id: "m027", en: "ablation", ja: "アブレーション（表面が溶融・蒸発して熱を逃がす現象）", pos: "noun", track: "materials", level: 3,
    ipa: "/əˈbleɪʃən/",
    synonyms: ["sacrificial heat removal", "surface erosion"],
    morphology: "ab- (離れて) + lat (運ぶ) + -ion → 表面ごと熱を運び去る",
    collocations: ["ablative heat shield", "ablation rate", "thermal protection by ablation"],
    exampleEn: "Ablative materials protect reentry capsules by absorbing intense aerodynamic heat.",
    exampleJa: "アブレーション材は強烈な空力加熱を吸収することで再突入カプセルを保護する。",
    nuance: "宇宙材料の象徴的ワード！はやぶさ2のカプセル耐熱材などを英語で説明できる。"
  },
  {
    id: "m028", en: "fatigue-resistant", ja: "耐疲労性の、疲労に強い", pos: "adj", track: "materials", level: 2,
    ipa: "/fəˈtiːɡ rɪˈzɪstənt/",
    synonyms: ["durable under cyclic load", "high-endurance"],
    morphology: "fatigue + resistant (〜に耐性のある)",
    collocations: ["heat-resistant", "corrosion-resistant", "wear-resistant"],
    exampleEn: "Developing fatigue-resistant alloys extends the service life of reusable rockets.",
    exampleJa: "耐疲労性合金の開発は再使用型ロケットの耐用寿命を延ばす。",
    nuance: "「名詞 + -resistant」は材料工学で超便利な複合形容詞パターン！"
  },
  {
    id: "m029", en: "density", ja: "密度、緻密さ", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈdensəti/",
    synonyms: ["mass per unit volume", "compactness"],
    morphology: "dens (密な) + -ity",
    collocations: ["low density", "relative density", "dislocation density", "energy density"],
    exampleEn: "Magnesium alloys have an exceptionally low density among structural metals.",
    exampleJa: "マグネシウム合金は構造用金属の中で極めて低い密度を持つ。",
    nuance: "形容詞 dense（高密度の・緻密な）、動詞 densify（緻密化する）。"
  },
  {
    id: "m030", en: "toughness", ja: "靭性（破壊するまでに吸収できるエネルギーの大きさ）", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈtʌfnəs/",
    synonyms: ["resistance to fracture", "impact durability"],
    morphology: "tough (粘り強い) + -ness",
    collocations: ["fracture toughness", "impact toughness", "high toughness"],
    exampleEn: "Hardness and toughness often exhibit a trade-off relationship in steels.",
    exampleJa: "鋼において硬さと靭性はしばしばトレードオフの関係を示す。",
    nuance: "strength（強さ）、hardness（硬さ）、stiffness（剛性）、toughness（靭性）の4つは必ず英語で区別！"
  },
  {
    id: "m031", en: "stiffness", ja: "剛性（変形のしにくさ、ヤング率に対応）", pos: "noun", track: "materials", level: 2,
    ipa: "/ˈstɪfnəs/",
    synonyms: ["rigidity", "resistance to elastic deformation"],
    morphology: "stiff (硬直した/たわみにくい) + -ness",
    collocations: ["specific stiffness", "bending stiffness", "high stiffness-to-weight ratio"],
    exampleEn: "Carbon fibers provide exceptional stiffness for satellite antennas.",
    exampleJa: "炭素繊維は人工衛星のアンテナに極めて高い剛性をもたらす。",
    nuance: "「壊れにくさ(strength)」ではなく「たわみにくさ(stiffness)」。宇宙構造物では超重要。"
  },
  {
    id: "m032", en: "elastic", ja: "弾性の（力を抜くと元に戻る）", pos: "adj", track: "materials", level: 1,
    ipa: "/ɪˈlæstɪk/",
    synonyms: ["springy", "recoverable", "resilient"],
    morphology: "ギリシャ語 elastikos (駆動できる・跳ね返る)",
    collocations: ["elastic modulus", "elastic deformation", "elastic limit"],
    exampleEn: "Below the yield point, the material undergoes reversible elastic deformation.",
    exampleJa: "降伏点以下では、材料は可逆的な弾性変形を起こす。",
    nuance: "対になる plastic（塑性の：元に戻らない変形）とセットで必須。"
  },
  {
    id: "m033", en: "plasticity", ja: "塑性（力を除いても変形が残る性質）", pos: "noun", track: "materials", level: 2,
    ipa: "/plæˈstɪsəti/",
    synonyms: ["permanent deformability", "moldability"],
    morphology: "plast (形作る) + -icity",
    collocations: ["plastic deformation", "superplasticity", "plastic zone"],
    exampleEn: "Understanding crystal plasticity helps predict how metals deform during forging.",
    exampleJa: "結晶塑性を理解することは鍛造時に金属がどう変形するかの予測に役立つ。",
    nuance: "日常の「プラスチック」ではなく、材料力学では「塑性」を意味する点に注意。"
  },
  {
    id: "m034", en: "crystalline", ja: "結晶質の、結晶性の", pos: "adj", track: "materials", level: 2,
    ipa: "/ˈkrɪstəlaɪn/",
    synonyms: ["ordered atomic structure"],
    morphology: "crystal (結晶) + -ine (〜の性質を持つ)",
    collocations: ["crystalline phase", "polycrystalline", "single-crystal blade"],
    exampleEn: "Unlike amorphous glass, metals typically have a crystalline atomic arrangement.",
    exampleJa: "非晶質のガラスとは異なり、金属は通常、結晶性の原子配列を持つ。",
    nuance: "対義語 amorphous（非晶質の・アモルファスの）も重要。"
  },
  {
    id: "m035", en: "precipitate", ja: "析出物；析出する", pos: "noun/verb", track: "materials", level: 3,
    ipa: "/prɪˈsɪpɪtət/ (n), /prɪˈsɪpɪteɪt/ (v)",
    synonyms: ["second-phase particle", "deposit"],
    morphology: "pre- (前へ) + cipit (頭) + -ate → 固相・液相から急に現れ落ちる",
    collocations: ["precipitation hardening", "fine precipitates", "precipitate along grain boundaries"],
    exampleEn: "Fine precipitates impede dislocation motion and strengthen the aluminum alloy.",
    exampleJa: "微細な析出物が転位の移動を妨げ、アルミニウム合金を強化する。",
    nuance: "ジュラルミンなど航空宇宙用アルミ合金の強化機構（析出強化）を語る必須語。"
  },
  {
    id: "m036", en: "creep", ja: "クリープ（高温・一定応力下で時間とともに進む変形）", pos: "noun/verb", track: "materials", level: 2,
    ipa: "/kriːp/",
    synonyms: ["time-dependent deformation"],
    morphology: "creep (ゆっくり這う) → じわじわ伸びる現象",
    collocations: ["creep resistance", "creep rupture", "high-temperature creep"],
    exampleEn: "Single-crystal superalloys are engineered to maximize creep resistance in jet engines.",
    exampleJa: "単結晶超合金はジェットエンジンでの耐クリープ性を最大化するよう設計されている。",
    nuance: "高温材料・ロケットターボポンプ・ジェットエンジン研究の超頻出語。"
  },
  {
    id: "m037", en: "cryogenic", ja: "極低温の（液体水素・液体酸素など）", pos: "adj", track: "materials", level: 2,
    ipa: "/ˌkraɪəˈdʒenɪk/",
    synonyms: ["ultra-low temperature"],
    morphology: "cryo- (極寒/氷) + -gen (生む) + -ic",
    collocations: ["cryogenic tank", "cryogenic propellant", "cryogenic temperature"],
    exampleEn: "Liquid hydrogen tanks require alloys that retain toughness at cryogenic temperatures.",
    exampleJa: "液体水素タンクには極低温でも靭性を保つ合金が必要である。",
    nuance: "宇宙ロケットの燃料タンク材料を語るときに必ず出るカッコいい専門形容詞。"
  },
  {
    id: "m038", en: "substrate", ja: "基板、基材（コーティングや薄膜の土台）", pos: "noun", track: "materials", level: 2,
    ipa: "/ˈsʌbstreɪt/",
    synonyms: ["base material", "underlying layer"],
    morphology: "sub- (下に) + strat (層/広げる) → 下に敷かれた層",
    collocations: ["silicon substrate", "metal substrate", "adhesion to the substrate"],
    exampleEn: "A thin ceramic film was deposited onto the titanium substrate.",
    exampleJa: "チタン基材の上に薄いセラミック薄膜が成膜された。",
    nuance: "半導体・薄膜・表面改質・コーティング研究では毎日のように目にする単語。"
  },
  {
    id: "m039", en: "fabrication", ja: "作製、製造、加工", pos: "noun", track: "materials", level: 2,
    ipa: "/ˌfæbrɪˈkeɪʃən/",
    synonyms: ["manufacturing", "production", "synthesis"],
    morphology: "fabric (作る/工房) + -ation",
    collocations: ["sample fabrication", "additive fabrication", "fabrication process"],
    exampleEn: "Additive manufacturing simplifies the fabrication of complex rocket injectors.",
    exampleJa: "積層造形は複雑なロケット噴射器の作製を簡素化する。",
    nuance: "動詞 fabricate。研究室で試料を「作製する」と言うときに make の代わりに使う。"
  },
  {
    id: "m040", en: "characterization", ja: "特性評価、キャラクタリゼーション（構造や性質の解析）", pos: "noun", track: "materials", level: 2,
    ipa: "/ˌkærəktərəˈzeɪʃən/",
    synonyms: ["property analysis", "material evaluation"],
    morphology: "character (特性) + -ize + -ation",
    collocations: ["microstructural characterization", "surface characterization", "characterize the material"],
    exampleEn: "X-ray diffraction and SEM were used for material characterization.",
    exampleJa: "材料の特性評価のためにX線回折とSEMが用いられた。",
    nuance: "材料系の英語論文の「実験方法」セクションにほぼ100%登場するキーワード。"
  },
  {
    id: "m041", en: "homogeneous", ja: "均質な、均一な", pos: "adj", track: "materials", level: 2,
    ipa: "/ˌhoʊməˈdʒiːniəs/",
    synonyms: ["uniform", "consistent", "even"],
    morphology: "homo- (同じ) + gen (種類) + -eous → どこを取っても同じ組成",
    collocations: ["homogeneous microstructure", "homogeneous distribution", "homogenization treatment"],
    exampleEn: "Heat treatment produced a homogeneous distribution of alloying elements.",
    exampleJa: "熱処理により合金元素の均一な分布が得られた。",
    nuance: "対義語 heterogeneous（不均質な・異種の）。uniform と並ぶ重要語。"
  },
  {
    id: "m042", en: "porosity", ja: "気孔率、多孔性（内部の微小な空洞の割合）", pos: "noun", track: "materials", level: 3,
    ipa: "/pɔːˈrɑːsəti/",
    synonyms: ["void fraction", "sponginess"],
    morphology: "por (穴/孔) + -osity (状態)",
    collocations: ["low porosity", "reduce porosity", "porous ceramic"],
    exampleEn: "Excessive porosity weakens sintered parts and triggers fatigue cracks.",
    exampleJa: "過度な気孔率は焼結部品を弱め、疲労亀裂の起点となる。",
    nuance: "形容詞 porous（多孔質の）。焼結・鋳造・3D金属造形の品質評価で必須。"
  },
  {
    id: "m043", en: "residual", ja: "残留の、残存する", pos: "adj", track: "materials", level: 2,
    ipa: "/rɪˈzɪdʒuəl/",
    synonyms: ["remaining", "leftover"],
    morphology: "re- (後ろに) + sid (座る) + -ual → 後まで居座る",
    collocations: ["residual stress", "residual strain", "relieve residual stress"],
    exampleEn: "Laser welding can introduce tensile residual stress near the weld seam.",
    exampleJa: "レーザー溶接は溶接線付近に引張残留応力を生じさせることがある。",
    nuance: "residual stress（残留応力）は溶接・熱処理・3Dプリントの超頻出コロケーション。"
  },
  {
    id: "m044", en: "orbit", ja: "（天体・衛星の）周回軌道；周回する", pos: "noun/verb", track: "materials", level: 1,
    ipa: "/ˈɔːrbɪt/",
    synonyms: ["orbital path", "revolve around"],
    morphology: "orb (円・球) + -it",
    collocations: ["low Earth orbit (LEO)", "in orbit", "enter orbit", "orbital debris"],
    exampleEn: "Orbital debris poses a serious impact hazard to operational satellites.",
    exampleJa: "スペースデブリは運用中の人工衛星に深刻な衝突リスクをもたらす。",
    nuance: "形容詞 orbital（軌道の）。LEO / GEO（静止軌道）などの略語と一緒に使われる。"
  },
  {
    id: "m045", en: "reusable", ja: "再使用可能な", pos: "adj", track: "materials", level: 1,
    ipa: "/ˌriːˈjuːzəbəl/",
    synonyms: ["recoverable", "multi-use"],
    morphology: "re- (再び) + use (使う) + -able (できる)",
    collocations: ["reusable launch vehicle", "reusable rocket", "reusable heat shield"],
    exampleEn: "Reusable rockets demand materials that endure repeated thermal and mechanical loads.",
    exampleJa: "再使用型ロケットには繰り返しの熱・機械荷重に耐える材料が求められる。",
    nuance: "現代宇宙開発のトレンドそのもの。自分の興味をGemini Liveで話す際の必須単語。"
  },
  {
    id: "m046", en: "suppress", ja: "（反応・成長・振動などを）抑制する、抑え込む", pos: "verb", track: "materials", level: 2,
    ipa: "/səˈpres/",
    synonyms: ["inhibit", "restrain", "curb", "prevent"],
    morphology: "sup- (下に) + press (押す) → 下へ押さえつける",
    collocations: ["suppress grain growth", "suppress crack propagation", "suppress oxidation"],
    exampleEn: "Small additions of zirconium suppress abnormal grain growth during heating.",
    exampleJa: "微量のジルコニウム添加は加熱中の異常粒成長を抑制する。",
    nuance: "stopより科学的。「結晶粒粗大化や亀裂進展を抑える」ときの最頻出動詞。"
  },
  {
    id: "m047", en: "propagate", ja: "（亀裂・波・熱などが）伝播する、進展する", pos: "verb", track: "materials", level: 3,
    ipa: "/ˈprɑːpəɡeɪt/",
    synonyms: ["spread", "advance", "extend", "grow"],
    morphology: "pro- (前へ) + pag (固定する/広げる) + -ate",
    collocations: ["crack propagation", "propagate rapidly", "propagate through the matrix"],
    exampleEn: "Once a fatigue crack reaches a critical length, it propagates rapidly.",
    exampleJa: "疲労亀裂が臨界長さに達すると、急速に進展する。",
    nuance: "crack propagation（亀裂進展）は材料破壊力学の鉄板フレーズ。"
  },
  {
    id: "m048", en: "adhesion", ja: "密着性、接着、付着", pos: "noun", track: "materials", level: 2,
    ipa: "/ədˈhiːʒən/",
    synonyms: ["bonding", "attachment", "sticking"],
    morphology: "ad- (〜へ) + hes (くっつく) + -ion",
    collocations: ["strong adhesion", "coating adhesion", "interfacial adhesion"],
    exampleEn: "Surface roughness plays a key role in improving coating adhesion.",
    exampleJa: "表面粗さはコーティングの密着性向上に重要な役割を果たす。",
    nuance: "動詞 adhere (to)、形容詞 adhesive（接着剤／粘着性の）。"
  },
  {
    id: "m049", en: "exhibit", ja: "（特性・挙動を）示す、呈する；展示する", pos: "verb", track: "materials", level: 2,
    ipa: "/ɪɡˈzɪbɪt/",
    synonyms: ["display", "show", "demonstrate", "possess"],
    morphology: "ex- (外へ) + hibit (持つ) → 外へ差し出して見せる",
    collocations: ["exhibit high strength", "exhibit ductile behavior", "exhibit superior resistance"],
    exampleEn: "The novel alloy exhibited superior strength even at 1,000 degrees Celsius.",
    exampleJa: "その新規合金は1,000℃においても優れた強度を示した。",
    nuance: "材料が「〜という特性を示す」を英語で書くときの最上級に自然な動詞！TOEICでは「展示する」。"
  },
  {
    id: "m050", en: "trade-off", ja: "トレードオフ（一方を立てると他方が犠牲になる関係）", pos: "noun", track: "materials", level: 1,
    ipa: "/ˈtreɪd ɔːf/",
    synonyms: ["compromise", "balance", "give-and-take"],
    morphology: "trade (交換する) + off → 何かと引き換えにする",
    collocations: ["strength-ductility trade-off", "overcome the trade-off", "trade-off between A and B"],
    exampleEn: "Overcoming the strength-ductility trade-off is a classic challenge in metallurgy.",
    exampleJa: "強度と延性のトレードオフを克服することは金属工学の古典的課題である。",
    nuance: "工学議論・TOEICビジネス・Gemini Liveのディスカッションすべてで使える超便利語。"
  },

  /* ===================== TRACK 4: ACADEMIC (論文・学術基礎) ===================== */
  {
    id: "a001", en: "hypothesis", ja: "仮説", pos: "noun", track: "academic", level: 1,
    ipa: "/haɪˈpɑːθəsɪs/",
    synonyms: ["working theory", "proposition", "assumption"],
    morphology: "hypo- (下に) + thesis (置くこと) → 議論の土台に置く考え",
    collocations: ["test a hypothesis", "support our hypothesis", "propose a hypothesis"],
    exampleEn: "The experimental findings strongly support our initial hypothesis.",
    exampleJa: "実験結果は私たちの当初の仮説を強く支持している。",
    nuance: "複数形は hypotheses (/haɪˈpɑːθəsiːz/)。英語論文のIntroductionで必須。"
  },
  {
    id: "a002", en: "abstract", ja: "要旨、アブストラクト；抽象的な", pos: "noun/adj", track: "academic", level: 1,
    ipa: "/ˈæbstrækt/ (n), /æbˈstrækt/ (adj)",
    synonyms: ["summary", "overview", "synopsis"],
    morphology: "abs- (離れて) + tract (引く) → 核となる部分だけ抜き出す",
    collocations: ["submit an abstract", "abstract of a paper", "abstract concept"],
    exampleEn: "Always read the abstract first to grasp the main findings of a paper.",
    exampleJa: "論文の主な知見をつかむため、常に最初に要旨を読みなさい。",
    nuance: "学会提出の「要旨」は名詞（第1音節強勢）、理論が「抽象的な」は形容詞。"
  },
  {
    id: "a003", en: "methodology", ja: "研究手法、方法論", pos: "noun", track: "academic", level: 1,
    ipa: "/ˌmeθəˈdɑːlədʒi/",
    synonyms: ["method", "procedure", "experimental approach"],
    morphology: "method (方法) + -ology (学問・体系)",
    collocations: ["research methodology", "experimental methodology", "adopt a methodology"],
    exampleEn: "Section 2 describes the experimental methodology used in this study.",
    exampleJa: "第2節では本研究で用いた実験手法について説明する。",
    nuance: "単なる1つの方法(method)より、実験手順や解析の体系全体を指す論文定番語。"
  },
  {
    id: "a004", en: "correlation", ja: "相関、相関関係", pos: "noun", track: "academic", level: 1,
    ipa: "/ˌkɔːrəˈleɪʃən/",
    synonyms: ["relationship", "association", "link"],
    morphology: "cor- (共に) + relation (関係)",
    collocations: ["strong correlation between A and B", "positive/negative correlation", "correlation does not imply causation"],
    exampleEn: "We found a strong positive correlation between annealing time and grain size.",
    exampleJa: "焼なまし時間と結晶粒径の間に強い正の相関を見出した。",
    nuance: "相関(correlation)と因果関係(causation)を区別するのは理工系論文の基本。"
  },
  {
    id: "a005", en: "parameter", ja: "パラメータ、媒介変数、条件値", pos: "noun", track: "academic", level: 1,
    ipa: "/pəˈræmɪtər/",
    synonyms: ["variable", "factor", "setting"],
    morphology: "para- (そばに) + meter (測る)",
    collocations: ["process parameters", "key parameter", "optimize parameters"],
    exampleEn: "Laser power and scan speed are critical process parameters in 3D printing.",
    exampleJa: "レーザー出力と走査速度は3Dプリントにおける重要なプロセス条件である。",
    nuance: "実験条件やシミュレーションの入力変数を指す、理系論文の最頻出名詞。"
  },
  {
    id: "a006", en: "phenomenon", ja: "現象", pos: "noun", track: "academic", level: 1,
    ipa: "/fəˈnɑːmɪnən/",
    synonyms: ["occurrence", "effect", "event"],
    morphology: "ギリシャ語 phainein (現れる・見える)",
    collocations: ["physical phenomenon", "observe a phenomenon", "explain this phenomenon"],
    exampleEn: "This phenomenon can be explained by atomic diffusion at high temperatures.",
    exampleJa: "この現象は高温における原子拡散によって説明できる。",
    nuance: "複数形は phenomena（単数 phenomenon と混同しやすいので論文執筆時要注意！）。"
  },
  {
    id: "a007", en: "mechanism", ja: "メカニズム、機構、仕組み", pos: "noun", track: "academic", level: 1,
    ipa: "/ˈmekənɪzəm/",
    synonyms: ["process", "working principle", "pathway"],
    morphology: "mechan (機械/仕掛け) + -ism",
    collocations: ["strengthening mechanism", "underlying mechanism", "clarify the mechanism"],
    exampleEn: "Further work is required to clarify the underlying fracture mechanism.",
    exampleJa: "根底にある破壊メカニズムを解明するにはさらなる研究が必要である。",
    nuance: "理工系論文のDiscussionで「なぜその現象が起きたのか」を論じるときの主役ワード。"
  },
  {
    id: "a008", en: "criterion", ja: "基準、判定条件（複数形 criteria）", pos: "noun", track: "academic", level: 2,
    ipa: "/kraɪˈtɪriən/",
    synonyms: ["standard", "benchmark", "requirement"],
    morphology: "crit (判断する) + -erion",
    collocations: ["selection criteria", "meet the criteria", "design criterion"],
    exampleEn: "Weight and thermal stability were the primary selection criteria for the alloy.",
    exampleJa: "重量と熱安定性がその合金の主要な選定基準であった。",
    nuance: "単数が criterion、複数が criteria。実際の論文では複数形 criteria の登場率が圧倒的に高い。"
  },
  {
    id: "a009", en: "assumption", ja: "仮定、前提", pos: "noun", track: "academic", level: 1,
    ipa: "/əˈsʌmpʃən/",
    synonyms: ["premise", "presumption", "supposition"],
    morphology: "as- (〜へ) + sumpt (取る) + -ion → 前提として受け入れること",
    collocations: ["based on the assumption that ...", "valid assumption", "under this assumption"],
    exampleEn: "The calculation was performed under the assumption of uniform heat transfer.",
    exampleJa: "均一な熱伝達を仮定して計算が行われた。",
    nuance: "動詞 assume（仮定する）。理論モデルやシミュレーションの前提条件を述べるときに必須。"
  },
  {
    id: "a010", en: "limitation", ja: "限界、制約、研究上の課題", pos: "noun", track: "academic", level: 1,
    ipa: "/ˌlɪmɪˈteɪʃən/",
    synonyms: ["constraint", "restriction", "drawback"],
    morphology: "limit (限界) + -ation",
    collocations: ["major limitation", "overcome the limitations of ...", "acknowledge limitations"],
    exampleEn: "One limitation of this study is the relatively small sample size.",
    exampleJa: "本研究の1つの限界は、試料数が比較的小さい点にある。",
    nuance: "論文のDiscussion終盤で自分の研究の制約を客観的に述べる定番ワード。"
  },
  {
    id: "a011", en: "implication", ja: "示唆、意義、含意", pos: "noun", track: "academic", level: 2,
    ipa: "/ˌɪmplɪˈkeɪʃən/",
    synonyms: ["significance", "consequence", "meaning"],
    morphology: "im- (中へ) + plic (折り込む) + -ation → 結果の中に織り込まれた意味",
    collocations: ["practical implications", "important implication for ...", "broad implications"],
    exampleEn: "These results have important practical implications for spacecraft design.",
    exampleJa: "これらの結果は宇宙機設計にとって重要な実用的意義を持つ。",
    nuance: "動詞 imply（暗に示す）。結論セクションで「この発見が将来何につながるか」を語る重要語。"
  },
  {
    id: "a012", en: "interpret", ja: "（データ・結果を）解釈する；通訳する", pos: "verb", track: "academic", level: 1,
    ipa: "/ɪnˈtɜːrprət/",
    synonyms: ["explain", "make sense of", "analyze"],
    morphology: "inter- (間) + pret (仲介する) → データと読者の間を取り持つ",
    collocations: ["interpret the data", "interpret results with caution", "data interpretation"],
    exampleEn: "The diffraction peaks were interpreted using standard crystal databases.",
    exampleJa: "回折ピークは標準的な結晶データベースを用いて解釈された。",
    nuance: "名詞 interpretation。データを読み解いて意味づけする論文必須動詞。"
  },
  {
    id: "a013", en: "derive", ja: "（式・結論を）導き出す；（〜に）由来する", pos: "verb", track: "academic", level: 2,
    ipa: "/dɪˈraɪv/",
    synonyms: ["deduce", "obtain from", "originate from"],
    morphology: "de- (離れて) + riv (川・流れ) → 本流から引き出す",
    collocations: ["derive an equation", "be derived from ...", "derive a conclusion"],
    exampleEn: "The governing equation was derived from the law of energy conservation.",
    exampleJa: "支配方程式はエネルギー保存則から導出された。",
    nuance: "「式を導出する(derive an equation)」と「〜から得られる(be derived from)」の両方が頻出。"
  },
  {
    id: "a014", en: "cite", ja: "（論文・文献を）引用する", pos: "verb", track: "academic", level: 1,
    ipa: "/saɪt/",
    synonyms: ["reference", "quote", "refer to"],
    morphology: "cit (呼び出す) → 根拠として先行研究を呼び出す",
    collocations: ["widely cited paper", "cite previous studies", "citation count"],
    exampleEn: "Several recent papers were cited to support this theoretical model.",
    exampleJa: "この理論モデルを裏付けるため、最近の複数の論文が引用された。",
    nuance: "名詞 citation（引用・被引用数）。site（場所）・sight（視覚）と同音異義語なのでスペル注意。"
  },
  {
    id: "a015", en: "subsequent", ja: "その後の、後続の", pos: "adj", track: "academic", level: 2,
    ipa: "/ˈsʌbsɪkwənt/",
    synonyms: ["following", "later", "ensuing"],
    morphology: "sub- (後に) + sequ (続く) + -ent",
    collocations: ["subsequent heat treatment", "subsequent analysis", "subsequently"],
    exampleEn: "The samples were rolled and subjected to subsequent annealing.",
    exampleJa: "試料は圧延され、その後の焼なまし処理に供された。",
    nuance: "after that / next の学術版。実験工程を順番に書くときに副詞 subsequently とともに超便利。"
  },
  {
    id: "a016", en: "respectively", ja: "それぞれ、おのおの（対応する順で）", pos: "adv", track: "academic", level: 1,
    ipa: "/rɪˈspektɪvli/",
    synonyms: ["in that order", "individually"],
    morphology: "respective (それぞれの) + -ly",
    collocations: ["A and B were X and Y, respectively."],
    exampleEn: "The yield strengths of Alloy A and Alloy B were 420 MPa and 560 MPa, respectively.",
    exampleJa: "合金Aと合金Bの降伏強度はそれぞれ420 MPaと560 MPaであった。",
    nuance: "理系論文で最も登場頻度の高い副詞の一つ！必ず文末にコンマを打って並べるのが型。"
  },
  {
    id: "a017", en: "approximately", ja: "おおよそ、約", pos: "adv", track: "academic", level: 1,
    ipa: "/əˈprɑːksɪmətli/",
    synonyms: ["roughly", "about", "nearly"],
    morphology: "ap- (〜へ) + proxim (近い) + -ate + -ly",
    collocations: ["approximately 20%", "approximately equal to ..."],
    exampleEn: "The specimen thickness was maintained at approximately 2.0 millimeters.",
    exampleJa: "試験片の厚さは約2.0ミリメートルに保たれた。",
    nuance: "about の学術・フォーマル版。論文では about より approximately を使うのが標準。"
  },
  {
    id: "a018", en: "validate", ja: "（モデル・手法の）妥当性を検証する、実証する", pos: "verb", track: "academic", level: 2,
    ipa: "/ˈvælɪdeɪt/",
    synonyms: ["verify", "confirm", "corroborate"],
    morphology: "valid (妥当な/有効な) + -ate (〜化する)",
    collocations: ["validate the model", "experimental validation", "validate the hypothesis"],
    exampleEn: "Wind-tunnel tests were conducted to validate the numerical simulation.",
    exampleJa: "数値シミュレーションの妥当性を検証するために風洞試験が実施された。",
    nuance: "verify（計算や手順が正しいか確認）に対し、validate（現実と合致して妥当か検証）と使い分ける。"
  },
  {
    id: "a019", en: "threshold", ja: "しきい値、臨界値、境界値", pos: "noun", track: "academic", level: 2,
    ipa: "/ˈθreʃhoʊld/",
    synonyms: ["critical value", "limit", "cutoff point"],
    morphology: "古英語（入口の敷居）→ それを超えると状態が変わる境界線",
    collocations: ["threshold value", "exceed the threshold", "stress threshold"],
    exampleEn: "Crack growth accelerates once the stress intensity exceeds a critical threshold.",
    exampleJa: "応力拡大係数が臨界しきい値を超えると亀裂成長が加速する。",
    nuance: "物理・材料・AI・統計のどの分野の論文でも必ず出会う重要名詞。"
  },
  {
    id: "a020", en: "distribution", ja: "分布；分配", pos: "noun", track: "academic", level: 1,
    ipa: "/ˌdɪstrɪˈbjuːʃən/",
    synonyms: ["spread", "profile", "dispersion"],
    morphology: "dis- (分けて) + tribute (配る) + -ion",
    collocations: ["grain size distribution", "temperature distribution", "uniform distribution"],
    exampleEn: "Figure 3 shows the grain size distribution measured by EBSD.",
    exampleJa: "図3はEBSDによって測定された結晶粒径分布を示している。",
    nuance: "グラフやマップの説明で「〜分布」を表すときの定番名詞。TOEICでは「流通・配布」。"
  },
  {
    id: "a021", en: "proportional", ja: "比例する、釣り合った", pos: "adj", track: "academic", level: 1,
    ipa: "/prəˈpɔːrʃənəl/",
    synonyms: ["corresponding", "commensurate"],
    morphology: "pro- (〜に応じて) + portion (割合) + -al",
    collocations: ["be proportional to ...", "directly proportional", "inversely proportional"],
    exampleEn: "In the elastic region, stress is directly proportional to strain.",
    exampleJa: "弾性域において、応力はひずみに正比例する。",
    nuance: "正比例(directly proportional to)、反比例(inversely proportional to)は理系英語の超基礎！"
  },
  {
    id: "a022", en: "empirical", ja: "経験的な、実験データに基づく、実証的な", pos: "adj", track: "academic", level: 2,
    ipa: "/ɪmˈpɪrɪkəl/",
    synonyms: ["experimental", "observational", "evidence-based"],
    morphology: "ギリシャ語 empeiria (経験・実験)",
    collocations: ["empirical formula", "empirical evidence", "empirical model"],
    exampleEn: "The Hall-Petch relation was originally established as an empirical law.",
    exampleJa: "ホール・ペッチの関係式はもともと経験則として確立された。",
    nuance: "theoretical（理論的な）と対をなす学術最重要形容詞。"
  },
  {
    id: "a023", en: "quantitative", ja: "定量的な（数値で測れる）", pos: "adj", track: "academic", level: 1,
    ipa: "/ˈkwɑːntəteɪtɪv/",
    synonyms: ["numerical", "measurable"],
    morphology: "quant (量) + -itative",
    collocations: ["quantitative analysis", "quantitative evaluation", "quantitatively"],
    exampleEn: "Quantitative analysis revealed a 12 percent reduction in pore volume.",
    exampleJa: "定量解析により気孔体積が12%減少したことが明らかになった。",
    nuance: "qualitative（定性的な＝性質・傾向の記述）と必ずセットで区別して覚えよう。"
  },
  {
    id: "a024", en: "qualitative", ja: "定性的な（数値ではなく性質・傾向の）", pos: "adj", track: "academic", level: 1,
    ipa: "/ˈkwɑːləteɪtɪv/",
    synonyms: ["descriptive", "non-numerical"],
    morphology: "qual (質) + -itative",
    collocations: ["qualitative observation", "qualitative comparison", "qualitative agreement"],
    exampleEn: "SEM images provided qualitative evidence of ductile dimple formation.",
    exampleJa: "SEM画像は延性ディンプル形成の定性的な証拠を提供した。",
    nuance: "quantitative（量）vs qualitative（質）。スペルと発音が似ているので要注意。"
  },
  {
    id: "a025", en: "attribute", ja: "（結果を〜に）起因すると考える；属性・特性", pos: "verb/noun", track: "academic", level: 2,
    ipa: "/əˈtrɪbjuːt/ (v), /ˈætrɪbjuːt/ (n)",
    synonyms: ["ascribe to", "credit to", "characteristic"],
    morphology: "at- (〜へ) + tribute (割り当てる) → 原因を〜に帰する",
    collocations: ["be attributed to ...", "attribute A to B", "key attribute"],
    exampleEn: "The improved toughness can be attributed to the fine-grained microstructure.",
    exampleJa: "靭性の向上は微細な結晶粒組織に起因すると考えられる。",
    nuance: "can be attributed to 〜（〜に起因すると考えられる）は論文考察セクションの最強フレーズ！"
  },
  {
    id: "a026", en: "consistent", ja: "一致した、整合性のある、一貫した", pos: "adj", track: "academic", level: 1,
    ipa: "/kənˈsɪstənt/",
    synonyms: ["in agreement with", "aligned", "coherent"],
    morphology: "con- (共に) + sist (立つ) + -ent → 矛盾なく並び立つ",
    collocations: ["be consistent with ...", "consistent results", "consistently"],
    exampleEn: "Our experimental measurements are consistent with previous literature.",
    exampleJa: "私たちの実験測定値は先行文献と一致している。",
    nuance: "be consistent with 〜（〜と整合する・一致する）は前置詞 with とセットで即答しよう。"
  },
  {
    id: "a027", en: "predominantly", ja: "主に、大半が、優勢に", pos: "adv", track: "academic", level: 2,
    ipa: "/prɪˈdɑːmɪnəntli/",
    synonyms: ["mainly", "primarily", "chiefly", "largely"],
    morphology: "pre- (前に) + domin (支配する) + -ant + -ly",
    collocations: ["consist predominantly of ...", "occur predominantly at ..."],
    exampleEn: "At high temperatures, deformation occurs predominantly via grain-boundary sliding.",
    exampleJa: "高温では、変形は主に結晶粒界すべりによって起こる。",
    nuance: "mainly の学術アップグレード表現。論文で「ほとんどが〜である」と書くときに映える。"
  },
  {
    id: "a028", en: "clarify", ja: "〜を明らかにする、解明する、明確にする", pos: "verb", track: "academic", level: 1,
    ipa: "/ˈklærəfaɪ/",
    synonyms: ["elucidate", "explain clearly", "make clear"],
    morphology: "clar (明るい/明確な) + -ify (〜にする)",
    collocations: ["clarify the mechanism", "in order to clarify ...", "clarify the role of ..."],
    exampleEn: "The objective of this work is to clarify the role of oxygen impurities.",
    exampleJa: "本研究の目的は酸素不純物の役割を明らかにすることである。",
    nuance: "「〜を解明する」を表す論文の定番動詞。より硬い同義語に elucidate がある。"
  },
  {
    id: "a029", en: "summarize", ja: "〜を要約する、まとめる", pos: "verb", track: "academic", level: 1,
    ipa: "/ˈsʌməraɪz/",
    synonyms: ["outline", "sum up", "recap"],
    morphology: "sum (合計/要点) + -arize (〜化する)",
    collocations: ["be summarized in Table 1", "to summarize, ...", "summarize the findings"],
    exampleEn: "The chemical compositions of all specimens are summarized in Table 1.",
    exampleJa: "全試験片の化学組成は表1にまとめられている。",
    nuance: "are summarized in Table 1 / Fig. 2 は論文・ゼミ発表スライドで毎回使える鉄板文。"
  },
  {
    id: "a030", en: "conclude", ja: "〜と結論づける、終える", pos: "verb", track: "academic", level: 1,
    ipa: "/kənˈkluːd/",
    synonyms: ["deduce", "determine", "finish"],
    morphology: "con- (完全に) + clude (閉じる) → 議論を締めくくる",
    collocations: ["it can be concluded that ...", "conclude from ...", "in conclusion"],
    exampleEn: "From these findings, it can be concluded that heat treatment enhances durability.",
    exampleJa: "これらの知見から、熱処理は耐久性を高めると結論づけることができる。",
    nuance: "名詞 conclusion。プレゼンの締めでも論文の最終段落でも必須の動詞。"
  }
];
