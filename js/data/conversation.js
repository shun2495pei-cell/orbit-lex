/* ==========================================================================
   ORBIT LEX — Everyday & Overseas Travel Conversation Dataset
   Designed for Gemini Live Pre-Flight Speaking Warmup + 10-Min Dynamic Live Sessions
   6 Practical Scenes × 6 Short Spoken Turns + Story Arcs & Twists +
   8 Survival Rescue Phrases + 8 Conversation Expander Phrases + Expansion Topics
   ========================================================================== */
window.ORBIT_LEX = window.ORBIT_LEX || {};

window.ORBIT_LEX.RESCUE_PHRASES = [
  {
    id: "r01",
    en: "Sorry, could you say that again?",
    ja: "すみません、もう一度言ってもらえますか？",
    when: "聞き取れなかったとき（一番よく使う！）",
    easy: "One more time, please?"
  },
  {
    id: "r02",
    en: "Could you speak a little more slowly?",
    ja: "もう少しゆっくり話してもらえますか？",
    when: "相手の話すスピードが速すぎるとき",
    easy: "More slowly, please."
  },
  {
    id: "r03",
    en: "Let me think for a second...",
    ja: "ちょっと考えさせてください…",
    when: "言いたい英語を頭の中で組み立てている間のつなぎ",
    easy: "Just a second..."
  },
  {
    id: "r04",
    en: "How do you say ___ in English?",
    ja: "英語で___は何と言いますか？",
    when: "単語が出てこないとき（日本語をそのまま入れてOK）",
    easy: "What is ___ in English?"
  },
  {
    id: "r05",
    en: "Sorry, what does ___ mean?",
    ja: "すみません、___はどういう意味ですか？",
    when: "相手が使った知らない単語を聞くとき",
    easy: "What is ___?"
  },
  {
    id: "r06",
    en: "Do you mean ___?",
    ja: "それって___ということですか？",
    when: "自分の理解が合っているか確認するとき",
    easy: "You mean ___?"
  },
  {
    id: "r07",
    en: "Sounds good! / That makes sense.",
    ja: "いいですね！／なるほど！",
    when: "会話のテンポを保つ相づち・リアクション",
    easy: "Nice! / I see."
  },
  {
    id: "r08",
    en: "Actually, I'm still learning English.",
    ja: "実はまだ英語を勉強中なんです。",
    when: "最初に伝えておくと相手もやさしく話してくれる",
    easy: "I'm learning English."
  }
];

window.ORBIT_LEX.EXPANDER_PHRASES = [
  {
    id: "e01",
    en: "Really? What about you?",
    ja: "本当ですか？あなたはどうですか？",
    when: "答えた後に質問を返して、会話のキャッチボールを続ける最強フレーズ",
    easy: "Really? And you?"
  },
  {
    id: "e02",
    en: "Actually, in Japan, we usually...",
    ja: "実は日本では普段…なんですよ。",
    when: "自分の身近な経験や日本との違いに話題を広げたいとき",
    easy: "In Japan, we usually..."
  },
  {
    id: "e03",
    en: "That sounds interesting! Tell me more.",
    ja: "面白そうですね！もっと教えてください。",
    when: "相手の話を深掘りして、新しい展開を引き出したいとき",
    easy: "Interesting! Tell me more."
  },
  {
    id: "e04",
    en: "Oh no, really? Then what do you recommend?",
    ja: "えっ本当ですか？じゃあ何がおすすめですか？",
    when: "売り切れ・予定変更などハプニングが起きたときの切り返し",
    easy: "Oh no! What else is good?"
  },
  {
    id: "e05",
    en: "To be honest, I like ___ because...",
    ja: "正直なところ、___が好きなんです。なぜなら…",
    when: "Yes/Noで終わらせず、理由を1文足して話す量を増やすとき",
    easy: "I like ___ because..."
  },
  {
    id: "e06",
    en: "By the way, are there any good places around here?",
    ja: "ちなみに、この辺りにおすすめの場所はありますか？",
    when: "注文や用件が終わった後に、雑談や次の行動へ自然に話題を移すとき",
    easy: "By the way, any good places nearby?"
  },
  {
    id: "e07",
    en: "Speaking of that, I've always wanted to try...",
    ja: "そういえば、ずっと…を試してみたかったんです。",
    when: "相手の話から連想して、自分の興味ややりたいことへつなぐとき",
    easy: "Speaking of that, I want to try..."
  },
  {
    id: "e08",
    en: "Let's wrap up and give me feedback!",
    ja: "そろそろ終了して、今日のフィードバックをもらえますか？",
    when: "10分ほど話して満足したときに、綺麗に締めて振り返りをもらう合図",
    easy: "Let's wrap up! Any tips?"
  }
];

window.ORBIT_LEX.LIVE_TOPICS = [
  {
    id: "food",
    icon: "🍜",
    labelJa: "食べ物・日本食",
    promptEn: "favorite local foods, Japanese dishes (like ramen, sushi, matcha), and cafe culture"
  },
  {
    id: "travel",
    icon: "✈️",
    labelJa: "旅行・行きたい場所",
    promptEn: "travel memories, places to visit around town, and dream destinations"
  },
  {
    id: "weekend",
    icon: "🎬",
    labelJa: "週末・趣味・映画",
    promptEn: "hobbies, movies/music, and how we usually spend weekends"
  },
  {
    id: "culture",
    icon: "🇯🇵",
    labelJa: "日本と海外の違い",
    promptEn: "fun cultural differences between Japan and abroad (shops, manners, daily life)"
  },
  {
    id: "campus",
    icon: "🚀",
    labelJa: "大学・宇宙・将来の夢",
    promptEn: "university life, studying engineering/materials, space dreams, and future goals (kept casual and easy to explain)"
  },
  {
    id: "local",
    icon: "🗺️",
    labelJa: "地元イベント・街歩き",
    promptEn: "hidden local spots, markets, parks, or fun plans for the rest of the day"
  }
];

window.ORBIT_LEX.CONVERSATION_SCENES = [
  {
    id: "cafe",
    icon: "☕",
    title: "カフェ・レストラン注文",
    shortTitle: "カフェ・食事",
    subtitle: "ドリンク注文・おすすめを聞く・持ち帰り・お会計",
    partnerRole: "friendly local cafe barista / restaurant server",
    situationJa: "海外のカフェやカジュアルなレストランで注文・会計をする場面",
    situationEn: "Ordering coffee or food at a casual local cafe abroad",
    openingLine: "Hi there! Welcome in. What can I get started for you today?",
    storyArc: {
      nextSceneId: "shopping",
      chainBridgeJa: "カフェでおすすめされた近くのローカル市場・お土産店へ移動して買い物へ！",
      chainBridgeEn: "After finishing at the cafe, you tell me about a cool local market/souvenir shop right next door and smoothly transition the roleplay so I walk in and you play the friendly shop clerk there.",
      expansionJa: "注文のあとに店員さんと日本・旅行先・おすすめの地元スポットの雑談へ発展",
      expansionEn: "Since the cafe is relaxed and not too busy, naturally chat with me like a friendly local barista about my trip, Japanese cafes/food, and fun things to do in the neighborhood today.",
      twists: [
        {
          labelJa: "⚡ 売り切れ＆季節限定の裏メニュー提案",
          promptEn: "After my first order, warmly tell me that item (or the blueberry muffin) just sold out 5 minutes ago, and suggest two fun local seasonal specials so I have to ask questions and choose."
        },
        {
          labelJa: "⚡ 注文のちょっとした勘違い＋無料試食",
          promptEn: "Create a light, friendly mix-up (for example, ask if I wanted hot or iced, or accidentally offer a sample of a new local pastry) and ask me to describe what flavors I usually like."
        },
        {
          labelJa: "⚡ 日本好きの店員さんと旅行・グルメ雑談",
          promptEn: "While preparing the order, notice I'm visiting from Japan and excitedly mention you've always wanted to visit Japan—ask me for food and travel tips while sharing your local favorites."
        },
        {
          labelJa: "⚡ 近くでローカルイベント開催中！予定を一緒に相談",
          promptEn: "After taking the order, mention there is a special local street market or live music happening nearby today, and help me plan how to spend the rest of my afternoon."
        }
      ]
    },
    turns: [
      {
        id: "cafe_1",
        partnerEn: "Hi there! What can I get for you today?",
        partnerJa: "こんにちは！今日は何にしましょうか？",
        goalJa: "アイスラテを1つ、持ち帰りでお願いします。",
        answerEn: "Could I get an iced latte to go, please?",
        easyAlt: "One iced latte to go, please.",
        keyChunk: "Could I get ~ to go?",
        tipJa: "注文の定番は Could I get 〜? または Can I have 〜?。「持ち帰り」はアメリカ英語で to go、イギリス系では takeaway が通じます。"
      },
      {
        id: "cafe_2",
        partnerEn: "Sure! What size would you like? Small, medium, or large?",
        partnerJa: "かしこまりました！サイズはどれにしますか？S・M・Lがあります。",
        goalJa: "Mサイズでお願いします。あと、氷は少なめにできますか？",
        answerEn: "Medium, please. And could I have less ice?",
        easyAlt: "Medium, please. Less ice, please.",
        keyChunk: "could I have less ~?",
        tipJa: "「氷少なめ」は less ice、「氷なし」は no ice、「甘さ控えめ」は less sugar でそのまま伝わります。"
      },
      {
        id: "cafe_3",
        partnerEn: "Anything to eat with that?",
        partnerJa: "ご一緒に何か食べ物もいかがですか？",
        goalJa: "おすすめはありますか？",
        answerEn: "What do you recommend?",
        easyAlt: "Any recommendations?",
        keyChunk: "What do you recommend?",
        tipJa: "迷ったときに最強の一言。レストランでもカフェでも、これを聞けば会話が自然に広がります。"
      },
      {
        id: "cafe_4",
        partnerEn: "Our blueberry muffin is really popular today.",
        partnerJa: "今日はブルーベリーマフィンがとても人気ですよ。",
        goalJa: "いいですね！じゃあそれも1つください。",
        answerEn: "Sounds good! I'll take one of those, too.",
        easyAlt: "Sounds good! One muffin, please.",
        keyChunk: "Sounds good! I'll take ~",
        tipJa: "まず Sounds good!（いいですね！）とリアクションしてから注文すると、一気にネイティブらしい会話になります。"
      },
      {
        id: "cafe_5",
        partnerEn: "Alright, your total is nine dollars and fifty cents.",
        partnerJa: "はい、合計で9ドル50セントになります。",
        goalJa: "クレジットカードで払えますか？",
        answerEn: "Can I pay by credit card?",
        easyAlt: "Credit card, OK?",
        keyChunk: "Can I pay by ~?",
        tipJa: "現金なら Can I pay in cash?、タッチ決済なら Can I tap my card? も海外では超頻出です。"
      },
      {
        id: "cafe_6",
        partnerEn: "Here you go! Have a great day!",
        partnerJa: "お待たせしました！良い一日を！",
        goalJa: "ありがとう！あなたも良い一日を！",
        answerEn: "Thank you! You too!",
        easyAlt: "Thanks! You too!",
        keyChunk: "Thank you! You too!",
        tipJa: "海外では店員さんから Have a great day! / Have a good one! とよく言われます。反射で You too! と返せれば満点です。"
      }
    ]
  },
  {
    id: "airport",
    icon: "✈️",
    title: "空港・ホテル・移動",
    shortTitle: "空港・ホテル",
    subtitle: "入国審査・チェックイン・Wi-Fi・道や乗り換えを聞く",
    partnerRole: "polite hotel receptionist or airport staff member",
    situationJa: "海外到着後の空港・ホテル・駅でスムーズに移動しチェックインする場面",
    situationEn: "Arriving abroad: airport immigration, hotel check-in, and getting around",
    openingLine: "Welcome! How can I help you today? Are you checking in?",
    storyArc: {
      nextSceneId: "cafe",
      chainBridgeJa: "チェックイン後、フロントに教えてもらった近所の人気カフェで一息つく流れへ！",
      chainBridgeEn: "After check-in and getting directions, smoothly transition to the next scene where I arrive at the cozy neighborhood cafe you recommended, and you play the friendly barista greeting me.",
      expansionJa: "チェックイン後に初日の観光プラン・おすすめの夜ご飯・交通手段を相談する展開",
      expansionEn: "After handling the room check-in, shift into helping me plan my first day in the city: recommend hidden dinner spots, ask what kind of sightseeing I enjoy, and chat about my trip from Japan.",
      twists: [
        {
          labelJa: "⚡ 部屋の清掃待ち＋無料の部屋アップグレード提案",
          promptEn: "Politely explain my room needs 20 more minutes to be ready, and offer either a free upgrade to a higher floor with a city view OR a complimentary drink voucher at the lounge—let me ask questions and decide."
        },
        {
          labelJa: "⚡ 乗る予定の電車が遅延！別の行き方を一緒に作戦会議",
          promptEn: "When I ask about getting downtown, mention the main train line has a short delay today and help me compare taking the bus, walking through a scenic park, or sharing a taxi."
        },
        {
          labelJa: "⚡ 予約のちょっとした確認＋朝食・おすすめスポット案内",
          promptEn: "Have a quick friendly check about my reservation details (like breakfast included or bed preference), then enthusiastically help me build a mini itinerary for my 5-day stay."
        }
      ]
    },
    turns: [
      {
        id: "air_1",
        partnerEn: "What is the purpose of your visit, and how long are you staying?",
        partnerJa: "滞在の目的と、どれくらい滞在される予定ですか？",
        goalJa: "観光です。5日間滞在します。",
        answerEn: "Sightseeing. I'm staying for five days.",
        easyAlt: "Just sightseeing, for five days.",
        keyChunk: "I'm staying for ~ days.",
        tipJa: "入国審査は短く明確でOK。観光＝sightseeing、学会や仕事なら business / a conference と言えます。"
      },
      {
        id: "air_2",
        partnerEn: "Welcome to the hotel! How can I help you?",
        partnerJa: "ホテルへようこそ！ご用件をどうぞ。",
        goalJa: "チェックインをお願いします。予約しています。",
        answerEn: "Hi, I'd like to check in. I have a reservation.",
        easyAlt: "Check in, please. I have a reservation.",
        keyChunk: "I'd like to ~ / I have a reservation.",
        tipJa: "I'd like to 〜（〜したいのですが）は丁寧に希望を伝える万能フレーズ。レストラン予約でもそのまま使えます。"
      },
      {
        id: "air_3",
        partnerEn: "Here is your room key. Do you have any questions?",
        partnerJa: "こちらがお部屋の鍵です。何かご質問はありますか？",
        goalJa: "Wi-Fiのパスワードと、チェックアウトは何時か教えてもらえますか？",
        answerEn: "What's the Wi-Fi password, and what time is check-out?",
        easyAlt: "What time is check-out?",
        keyChunk: "What time is ~?",
        tipJa: "What time is breakfast / check-out? はホテルで必須の定番質問です。"
      },
      {
        id: "air_4",
        partnerEn: "Is there anything else I can help you with?",
        partnerJa: "ほかに何かお手伝いできることはありますか？",
        goalJa: "チェックアウト後に荷物を預かってもらえますか？",
        answerEn: "Could you keep my luggage after check-out?",
        easyAlt: "Can I leave my bag here?",
        keyChunk: "Can I leave my bag here?",
        tipJa: "luggage がパッと出なくても bag で100%通じます。言える単語で短く伝えるのが会話のコツ！"
      },
      {
        id: "air_5",
        partnerEn: "Sure, no problem! Are you heading downtown today?",
        partnerJa: "もちろんです！今日は市街地へ向かわれますか？",
        goalJa: "はい、一番近い駅までどうやって行けばいいですか？",
        answerEn: "Yes. How do I get to the nearest station?",
        easyAlt: "How can I get to the station?",
        keyChunk: "How do I get to ~?",
        tipJa: "道案内の最強フレーズは How do I get to 〜?（〜へはどう行けばいいですか？）。"
      },
      {
        id: "air_6",
        partnerEn: "Just walk straight for two blocks and turn left. It takes about five minutes.",
        partnerJa: "まっすぐ2ブロック歩いて左に曲がってください。歩いて5分ほどです。",
        goalJa: "なるほど、分かりました！とても助かります、ありがとう。",
        answerEn: "Got it, thank you so much! That's really helpful.",
        easyAlt: "Got it! Thank you so much.",
        keyChunk: "Got it! / That's really helpful.",
        tipJa: "「分かりました」は日常会話では Got it! や I see! が自然です（I understand は少しかしこまった響き）。"
      }
    ]
  },
  {
    id: "smalltalk",
    icon: "💬",
    title: "はじめまして・日常雑談",
    shortTitle: "雑談・自己紹介",
    subtitle: "出身・週末の過ごし方・趣味・大学や研究をやさしく話す",
    partnerRole: "friendly local person or international student chatting casually",
    situationJa: "海外のカフェ・イベント・ホームステイ先で初対面の人と気軽に雑談する場面",
    situationEn: "Having a relaxed everyday chat with a friendly new acquaintance",
    openingLine: "Hey! Nice to meet you. Where are you visiting from?",
    storyArc: {
      nextSceneId: "cafe",
      chainBridgeJa: "意気投合して「近くの美味しいカフェ・レストランに行こう！」と一緒にお店へ入る流れ！",
      chainBridgeEn: "After hitting it off in our chat, say 'Hey, I'm getting a little hungry—want to grab a drink or snack at my favorite spot nearby?' and continue our hangout while deciding what to order together.",
      expansionJa: "自己紹介のあと、趣味・日本と海外のカルチャーギャップ・将来の夢や週末プランまで深掘り",
      expansionEn: "Go beyond basic introductions into genuine, fun back-and-forth topics: favorite food, surprising cultural differences, hobbies, university/future dreams, and light 'would you rather' choices.",
      twists: [
        {
          labelJa: "⚡ 相手も日本旅行を計画中！おすすめを逆質問される",
          promptEn: "Midway through our chat, get excited and say you're planning a 1-week trip to Japan next year, and ask me where to go, what to eat, and any etiquette tips I recommend."
        },
        {
          labelJa: "⚡ 意外な共通点発見＆「どっち派？」トーク",
          promptEn: "Discover a fun shared interest (movies, food, travel, or space/science) and play a relaxed 2-3 question 'which do you prefer and why?' game (e.g., mountains vs beach, morning vs night person)."
        },
        {
          labelJa: "⚡ 明日の半日プランを一緒に立てる展開",
          promptEn: "Offer two totally different ideas for tomorrow (a relaxing riverside market vs a famous science/space museum) and ask me to help decide and plan the day together."
        }
      ]
    },
    turns: [
      {
        id: "talk_1",
        partnerEn: "Hey, nice to meet you! Where are you from?",
        partnerJa: "こんにちは、はじめまして！どちらから来たんですか？",
        goalJa: "日本から来ました。ここに来るのは初めてなんです。",
        answerEn: "I'm from Japan. Actually, it's my first time here.",
        easyAlt: "I'm from Japan. This is my first time here.",
        keyChunk: "Actually, it's my first time ~",
        tipJa: "出身＋ひと言（初めて来た／気に入ってる等）を足すと、相手が質問を返しやすくなり会話が続きます。"
      },
      {
        id: "talk_2",
        partnerEn: "Oh, welcome! How are you liking it so far?",
        partnerJa: "ようこそ！今のところどうですか？楽しんでますか？",
        goalJa: "すごく楽しいです！食べ物が美味しくて、人もみんな親切ですね。",
        answerEn: "I love it! The food is great, and everyone is so friendly.",
        easyAlt: "I really like it! The food is delicious.",
        keyChunk: "I love it! / everyone is so ~",
        tipJa: "How are you liking it so far?（今のところどう？）は海外で超よく聞かれます。I love it! / It's great! と明るく返しましょう。"
      },
      {
        id: "talk_3",
        partnerEn: "So, what do you do back in Japan?",
        partnerJa: "日本では普段何をされているんですか？（仕事や勉強など）",
        goalJa: "大学生で、工学（材料）を勉強しています。将来は宇宙関係の仕事がしたいです。",
        answerEn: "I'm a university student. I study engineering, and I'm interested in space.",
        easyAlt: "I'm a college student. I study engineering.",
        keyChunk: "I study ~ / I'm interested in ~",
        tipJa: "日常会話では最初から難しい専門用語は不要！engineering や space のような簡単な言葉で十分会話が弾みます。"
      },
      {
        id: "talk_4",
        partnerEn: "That sounds really cool! What do you usually do on weekends?",
        partnerJa: "すごいですね！週末は普段どんなことをして過ごしますか？",
        goalJa: "普段は友達と出かけたり、家でゆっくり映画を観たりします。",
        answerEn: "I usually hang out with friends or relax at home and watch movies.",
        easyAlt: "I usually watch movies or meet my friends.",
        keyChunk: "I usually ~",
        tipJa: "hang out with friends（友達と遊ぶ・ぶらぶらする）はネイティブの日常会話で play with friends よりずっと自然です。"
      },
      {
        id: "talk_5",
        partnerEn: "Nice! Do you have any plans for tomorrow?",
        partnerJa: "いいですね！明日は何か予定がありますか？",
        goalJa: "まだ決めてないんです。おすすめの場所はありますか？",
        answerEn: "Not yet. Do you have any recommendations around here?",
        easyAlt: "No plans yet. Any good places nearby?",
        keyChunk: "Not yet. / around here",
        tipJa: "質問されたら「答える＋相手に質問を返す」のが英会話キャッチボールの黄金ルールです！"
      },
      {
        id: "talk_6",
        partnerEn: "There's a great park and a local market near the river. You should check it out!",
        partnerJa: "川沿いに素敵な公園とローカル市場がありますよ。ぜひ行ってみてください！",
        goalJa: "面白そう！行ってみます。教えてくれてありがとう！",
        answerEn: "That sounds awesome! I'll definitely check it out. Thanks!",
        easyAlt: "Sounds great! I'll go there. Thanks!",
        keyChunk: "That sounds ~! / I'll check it out.",
        tipJa: "check it out（行ってみる・見てみる）はお店・映画・場所なんにでも使える超便利な日常表現です。"
      }
    ]
  },
  {
    id: "shopping",
    icon: "🛍️",
    title: "買い物・街歩き",
    shortTitle: "買い物・街歩き",
    subtitle: "見ているだけ・サイズ確認・試着・値段を聞く",
    partnerRole: "helpful shop clerk at a clothing or souvenir store",
    situationJa: "海外のお土産屋・アパレルショップ・スーパーで買い物をする場面",
    situationEn: "Shopping at a local clothing or souvenir store abroad",
    openingLine: "Hi! Welcome in. Let me know if you're looking for anything specific!",
    storyArc: {
      nextSceneId: "trouble",
      chainBridgeJa: "お店を出たあと、次の目的地へ向かう途中でちょっとしたハプニング発生→地元スタッフに相談！",
      chainBridgeEn: "After I finish shopping, smoothly transition to the street outside where I look a little lost trying to find the bus stop/station back to my hotel, and you switch to a helpful local passerby.",
      expansionJa: "自分の買い物だけでなく、日本の家族・友達へのお土産選びやファッション・街歩きの雑談へ",
      expansionEn: "Expand from buying one item into picking out gifts for friends or family back in Japan, chatting about personal style, souvenirs, and other fun shops on the street.",
      twists: [
        {
          labelJa: "⚡ 欲しいサイズがラスト1点の展示品 or 色違いのみ",
          promptEn: "Tell me the color I wanted is out of stock in my size, but offer two fun alternatives (a different color or a limited local design) and help me compare them."
        },
        {
          labelJa: "⚡ 友達へのお土産も探す展開（相手の好みを英語で説明！）",
          promptEn: "Notice I might also be shopping for souvenirs and ask who I'm buying gifts for back in Japan (friends, family, or lab mates), asking about their personalities so we can pick the perfect gift."
        },
        {
          labelJa: "⚡ まとめ買い割引＆レジでのちょっとしたローカル雑談",
          promptEn: "Mention a 'buy two, get 20% off the second item' deal, help me pick a small second item, and chat about what else I'm doing around the neighborhood today."
        }
      ]
    },
    turns: [
      {
        id: "shop_1",
        partnerEn: "Hi! Are you looking for anything in particular today?",
        partnerJa: "こんにちは！今日は何か特別にお探しのものはありますか？",
        goalJa: "ありがとうございます、ちょっと見ているだけです。",
        answerEn: "Thanks, I'm just looking around.",
        easyAlt: "I'm just looking, thank you.",
        keyChunk: "I'm just looking around.",
        tipJa: "海外のショップでは入店直後に必ず話しかけられます。笑顔で I'm just looking, thanks! と言えれば焦りません。"
      },
      {
        id: "shop_2",
        partnerEn: "Take your time! Let me know if you need a different size.",
        partnerJa: "ごゆっくりどうぞ！違うサイズが必要なら言ってくださいね。",
        goalJa: "すみません、これのもう少し大きいサイズはありますか？",
        answerEn: "Excuse me, do you have this in a larger size?",
        easyAlt: "Do you have a bigger size?",
        keyChunk: "Do you have this in ~?",
        tipJa: "色違いなら Do you have this in another color? / in black? と入れ替えるだけで応用できます。"
      },
      {
        id: "shop_3",
        partnerEn: "Yes, we have one right here! Would you like to try it on?",
        partnerJa: "はい、ちょうどこちらに1つあります！試着してみますか？",
        goalJa: "はい、試着してもいいですか？試着室はどこですか？",
        answerEn: "Yes, can I try this on? Where is the fitting room?",
        easyAlt: "Yes, please. Where is the fitting room?",
        keyChunk: "Can I try this on?",
        tipJa: "「試着する」は try on。fitting room はアメリカでは dressing room と言うこともあります。"
      },
      {
        id: "shop_4",
        partnerEn: "It's right over there in the back. How does it fit?",
        partnerJa: "奥のあちらにありますよ。着心地はどうですか？",
        goalJa: "サイズぴったりです！ちなみにこれはいくらですか？",
        answerEn: "It fits great! By the way, how much is this?",
        easyAlt: "It's good! How much is this?",
        keyChunk: "It fits great! / By the way, ~",
        tipJa: "少し話題を変えたいときの By the way, ...（ちなみに…）は日常会話で超使えるつなぎ言葉です。"
      },
      {
        id: "shop_5",
        partnerEn: "It's forty dollars, and it's 20% off today.",
        partnerJa: "40ドルですが、今日は20%オフですよ。",
        goalJa: "本当ですか？じゃあこれにします！",
        answerEn: "Really? Then I'll take this one!",
        easyAlt: "Really? I'll take it!",
        keyChunk: "I'll take this one!",
        tipJa: "「これを買います」は I'll buy this よりも I'll take this / I'll take it が圧倒的に自然です。"
      },
      {
        id: "shop_6",
        partnerEn: "Would you like a bag or a receipt?",
        partnerJa: "袋やレシートは必要ですか？",
        goalJa: "レシートだけお願いします。袋は大丈夫です。",
        answerEn: "Just the receipt, please. I don't need a bag.",
        easyAlt: "Receipt only, please. No bag.",
        keyChunk: "Just ~, please. / I don't need ~",
        tipJa: "No thanks, I'm good.（いえ大丈夫です）も、袋や追加オプションを断るときに毎日使える表現です。"
      }
    ]
  },
  {
    id: "trouble",
    icon: "🆘",
    title: "困ったとき・トラブル対応",
    shortTitle: "トラブル対応",
    subtitle: "道に迷う・注文違い・忘れ物・体調不良・助けを求める",
    partnerRole: "kind local staff member or passerby helping a traveler",
    situationJa: "海外で少し困ったときに落ち着いて助けを求める場面",
    situationEn: "Politely asking for help during minor everyday travel hiccups",
    openingLine: "Hi, you look a bit lost. Is everything okay? Can I help?",
    storyArc: {
      nextSceneId: "smalltalk",
      chainBridgeJa: "トラブル解決後、助けてくれた親切な地元の人と歩きながら楽しく雑談へ！",
      chainBridgeEn: "Once the first small problem is smoothly solved, walk together toward the destination and turn it into a warm everyday chat about my trip, Japan, and local life.",
      expansionJa: "1つ目の困りごとを解決したあと、お礼から会話が弾んで旅のエピソードやおすすめスポットの話へ",
      expansionEn: "After solving the first travel hiccup together, keep the momentum going: either handle one more tiny everyday detail or walk together while chatting casually about travel stories and local tips.",
      twists: [
        {
          labelJa: "⚡ 助けを求めたら、相手も同じ方向！歩きながら雑談へ",
          promptEn: "After helping me with the initial hiccup (getting lost or finding a place), realize you're heading the same way, offer to walk with me for a few minutes, and start a friendly conversation."
        },
        {
          labelJa: "⚡ スマホの充電切れピンチ！代替案を一緒に考える",
          promptEn: "Add a realistic mini-twist: my phone battery is almost dead (or the cafe/pharmacy I wanted is closed for lunch), so we work together to find a backup plan."
        },
        {
          labelJa: "⚡ 忘れ物の特徴を英語で説明するミニミッション",
          promptEn: "Ask me to describe a lost item (like a backpack, umbrella, or water bottle—color, size, where I last saw it) in simple English, then happily help me locate it."
        }
      ]
    },
    turns: [
      {
        id: "trb_1",
        partnerEn: "Excuse me, do you need any help?",
        partnerJa: "すみません、何かお困りですか？",
        goalJa: "すみません、ちょっと道に迷ってしまって。今どのあたりですか？",
        answerEn: "Sorry, I think I'm lost. Where are we on this map?",
        easyAlt: "I'm lost. Where am I?",
        keyChunk: "I think I'm lost.",
        tipJa: "スマホの地図を見せながら Where are we? と言えば、言葉が少なくても確実に助けてもらえます。"
      },
      {
        id: "trb_2",
        partnerEn: "Here is your pasta! Enjoy your meal.",
        partnerJa: "お待たせしました、パスタです！どうぞ召し上がれ。",
        goalJa: "すみません、私が頼んだのはこれではないみたいです。",
        answerEn: "Excuse me, I don't think I ordered this.",
        easyAlt: "Sorry, I didn't order this.",
        keyChunk: "Excuse me, I don't think ~",
        tipJa: "I don't think I ordered this（頼んでいない気がするんですが）とクッションを入れると、角が立たず丁寧です。"
      },
      {
        id: "trb_3",
        partnerEn: "Oh, I'm so sorry about that! What did you order?",
        partnerJa: "あっ、大変申し訳ありません！何をご注文でしたか？",
        goalJa: "チキンサンドを頼みました。大丈夫ですよ、気にしないでください。",
        answerEn: "I ordered the chicken sandwich. No worries!",
        easyAlt: "Chicken sandwich. It's okay!",
        keyChunk: "No worries!",
        tipJa: "No worries!（大丈夫ですよ／気にしないで）は海外で相手を安心させる最高の一言です。"
      },
      {
        id: "trb_4",
        partnerEn: "Hi, reception speaking. How can I help you?",
        partnerJa: "はい、フロントです。どうなさいましたか？",
        goalJa: "部屋のエアコンが動かないみたいなんです。",
        answerEn: "The air conditioner in my room isn't working.",
        easyAlt: "My AC doesn't work.",
        keyChunk: "~ isn't working.",
        tipJa: "機械や設備の故障は全部 「〜 isn't working」（Wi-Fi / shower / key card など）で一発で伝わります！"
      },
      {
        id: "trb_5",
        partnerEn: "Is everything alright? You look a little pale.",
        partnerJa: "大丈夫ですか？少し顔色が悪いですよ。",
        goalJa: "ちょっと頭痛がして。近くに薬局はありますか？",
        answerEn: "I have a slight headache. Is there a pharmacy nearby?",
        easyAlt: "I have a headache. Where is a pharmacy?",
        keyChunk: "I have a ~ / Is there a ~ nearby?",
        tipJa: "headache（頭痛）、stomachache（腹痛）、fever（熱）＋ Is there a pharmacy nearby? を覚えておくと安心です。"
      },
      {
        id: "trb_6",
        partnerEn: "There's a pharmacy right across the street. Let me walk you there.",
        partnerJa: "通りのすぐ向かいに薬局がありますよ。そこまで案内しますね。",
        goalJa: "本当にありがとうございます！すごく助かりました。",
        answerEn: "Thank you so much! I really appreciate your help.",
        easyAlt: "Thank you so much! You saved me.",
        keyChunk: "I really appreciate ~",
        tipJa: "本当に感謝を伝えたいときの I really appreciate it. は、日常でもビジネスでも一生使える表現です。"
      }
    ]
  },
  {
    id: "rescue",
    icon: "🛟",
    title: "聞き返し・つなぎ（会話サバイバル）",
    shortTitle: "聞き返し・つなぎ",
    subtitle: "聞き取れない・詰まった・知らない単語を自然に切り返す練習",
    partnerRole: "patient, encouraging English conversation partner",
    situationJa: "相手が速かったり、言いたい単語が出ないときに沈黙せず会話をつなぐ練習",
    situationEn: "Practicing natural clarification, buying time, and keeping a conversation flowing",
    openingLine: "Hey! Let's have a fun chat and practice keeping the conversation going even if you get stuck. How has your week been so far?",
    storyArc: {
      nextSceneId: "smalltalk",
      chainBridgeJa: "聞き返し・言い換えのコツをつかんだら、そのまま自然なフリー雑談＆ミニゲームへ突入！",
      chainBridgeEn: "After a couple of quick clarification moments, smoothly shift into a relaxed everyday conversation where I get to ask you questions and keep the flow going naturally.",
      expansionJa: "「知らない単語を英語で説明し合う」「日本の文化を簡単な英語で伝える」など楽しい会話ラリーへ",
      expansionEn: "Turn the session into an engaging 10-minute chat: occasionally sprinkle in one fun everyday idiom or food word so I can practice asking 'What does ___ mean?', and invite me to explain a Japanese food or hobby in simple English.",
      twists: [
        {
          labelJa: "⚡ 簡単な英語で「日本の料理・場所」を説明するチャレンジ",
          promptEn: "Ask me to explain 1-2 Japanese things (like onigiri, kotatsu, or a favorite snack) using only simple English words, cheering me on and guessing enthusiastically."
        },
        {
          labelJa: "⚡ たまにネイティブ定番表現を1つ混ぜて聞き返し実践",
          promptEn: "Occasionally drop one fun everyday phrase (like 'grab a bite' or 'chill out') naturally in context so I can practice asking 'What does ___ mean?' and immediately trying it in my own sentence."
        },
        {
          labelJa: "⚡ 週末の小旅行を2人で計画するロールプレイ",
          promptEn: "Propose planning an imaginary weekend road trip together—budget, food, places to visit—so we have lots of natural back-and-forth questions and choices."
        }
      ]
    },
    turns: [
      {
        id: "res_1",
        partnerEn: "So we're gonna head over to that neighborhood right after lunch, okay?",
        partnerJa: "じゃあランチのすぐ後にあのエリアに向かおうと思うんだけど、いい？",
        goalJa: "すみません、もう一回言ってもらえますか？",
        answerEn: "Sorry, could you say that again?",
        easyAlt: "One more time, please?",
        keyChunk: "Could you say that again?",
        tipJa: "聞き返すのは恥ずかしいことではありません！ネイティブ同士でも日常茶飯事。黙るより100倍会話が弾みます。"
      },
      {
        id: "res_2",
        partnerEn: "Oh sure! We're going to visit the downtown area right after lunch.",
        partnerJa: "もちろん！ランチのすぐ後に市街地に行く予定だよ。",
        goalJa: "すみません、もう少しゆっくり話してもらえますか？",
        answerEn: "Could you speak a little more slowly, please?",
        easyAlt: "More slowly, please?",
        keyChunk: "Could you speak a little more slowly?",
        tipJa: "Gemini Live でも人間相手でも、これを言うだけで相手がぐっと分かりやすく話してくれます。"
      },
      {
        id: "res_3",
        partnerEn: "No problem at all! What kind of food do you feel like eating?",
        partnerJa: "全然大丈夫だよ！どんな食べ物が食べたい気分？",
        goalJa: "うーん、ちょっと考えさせてください…何か温かいものがいいな。",
        answerEn: "Hmm, let me think for a second... Maybe something warm.",
        easyAlt: "Just a second... Something warm, maybe.",
        keyChunk: "Let me think for a second...",
        tipJa: "無言で止まるとAIは「話し終わった」と判断して割り込みがち。Let me think... を口癖にすると会話のペースを握れます！"
      },
      {
        id: "res_4",
        partnerEn: "Something warm sounds nice! Like soup or noodles?",
        partnerJa: "温かいものいいね！スープとか麺類とか？",
        goalJa: "そう、ラーメンみたいな！英語で「だし」って何て言いますか？",
        answerEn: "Yes, like ramen! By the way, how do you say dashi in English?",
        easyAlt: "Yes! How do you say dashi in English?",
        keyChunk: "How do you say ___ in English?",
        tipJa: "分からない単語はそのまま聞いてOK！これが言えるだけで、会話しながら生きた単語が増えていきます。"
      },
      {
        id: "res_5",
        partnerEn: "We usually call it Japanese soup stock or broth.",
        partnerJa: "普段は Japanese soup stock とか broth って呼ぶよ。",
        goalJa: "なるほど！broth ってどういう意味ですか？",
        answerEn: "Oh, I see! What does broth mean?",
        easyAlt: "I see. What is broth?",
        keyChunk: "What does ___ mean?",
        tipJa: "知らない単語をスルーせず What does 〜 mean? と聞くと、会話が自然に続き理解も深まります。"
      },
      {
        id: "res_6",
        partnerEn: "It's the flavorful liquid made by simmering meat, fish, or vegetables.",
        partnerJa: "お肉や魚、野菜を煮込んで作る旨味のあるスープのことだよ。",
        goalJa: "なるほど、よく分かりました！教えてくれてありがとう。",
        answerEn: "Oh, that makes sense! Thanks for explaining.",
        easyAlt: "Got it! Thank you.",
        keyChunk: "That makes sense!",
        tipJa: "That makes sense!（なるほど、納得した！）は英会話で一番よく使われるスマートな相づちです。"
      }
    ]
  }
];
