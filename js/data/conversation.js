/* ==========================================================================
   ORBIT LEX — Everyday & Overseas Travel Conversation Dataset
   Designed for Gemini Live Pre-Flight Speaking Warmup (Daily & Travel English)
   6 Practical Scenes × 6 Short Spoken Turns + 8 Survival Rescue Phrases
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
    openingLine: "Hey! Let's practice keeping a conversation going even when you get stuck. Ready?",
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
