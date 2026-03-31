/* ═══════════════════════════════════════
   stories-family.js — Family & Friendship Stories
   ═══════════════════════════════════════ */

const familyStories = [

  {
    id: 'f01',
    emoji: '👩',
    titlePa: 'ਮਾਂ ਦਾ ਪਿਆਰ',
    titleEn: 'A Mother\'s Love',
    cat: 'family', accent: '#FF4081',
    age: '4–8', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਛੋਟੀ ਪਰੀ ਨੂੰ ਸਕੂਲ ਜਾਣਾ ਪਸੰਦ ਨਹੀਂ ਸੀ। ਇੱਕ ਦਿਨ ਉਹ [[ਰੋ|cry]] ਰਹੀ ਸੀ। ਉਸਦੀ [[ਮਾਂ|mother]] ਨੇ ਉਸਨੂੰ ਗੋਦੀ ਵਿੱਚ ਲੈ ਲਿਆ ਅਤੇ ਪੁੱਛਿਆ, "ਕੀ ਹੋਇਆ ਮੇਰੀ ਪਰੀ?"',
        en: 'Little Pari didn\'t like going to school. One day she was crying. Her mother took her in her arms and asked softly, "What happened my little fairy?"'
      },
      {
        pa: 'ਪਰੀ ਨੇ ਕਿਹਾ, "ਸਕੂਲ ਵਿੱਚ ਕੋਈ ਮੇਰਾ [[ਦੋਸਤ|friend]] ਨਹੀਂ।" ਮਾਂ ਨੇ [[ਮੁਸਕਰਾ|smile]] ਕੇ ਕਿਹਾ, "ਪਹਿਲਾਂ ਤੁਸੀਂ ਦੋਸਤ ਬਣੋ — ਦੂਜਿਆਂ ਦੀ ਮਦਦ ਕਰੋ, ਪਹਿਲਾਂ ਹੈਲੋ ਕਹੋ।"',
        en: 'Pari said, "I have no friends at school." Her mother smiled and said, "You be a friend first — help others, say hello first, be kind."'
      },
      {
        pa: 'ਅਗਲੇ ਦਿਨ ਪਰੀ ਨੇ ਇੱਕ ਬੱਚੇ ਦੀ [[ਮਦਦ|help]] ਕੀਤੀ ਜੋ ਰੋ ਰਿਹਾ ਸੀ। ਉਹ ਪੱਕੇ ਦੋਸਤ ਬਣ ਗਏ। ਘਰ ਆ ਕੇ ਪਰੀ ਨੇ [[ਖੁਸ਼ੀ|happiness]] ਨਾਲ ਮਾਂ ਨੂੰ ਜੱਫ਼ੀ ਪਾਈ — "ਮਾਂ ਤੁਸੀਂ ਸਹੀ ਕਿਹਾ ਸੀ!"',
        en: 'The next day Pari helped a child who was crying. They became the best of friends. Coming home Pari happily hugged her mother — "Mama you were right!"'
      }
    ],
    vocab: [
      { word: 'ਮਾਂ',     wordEn: 'Mother',    meaning: 'ਸਭ ਤੋਂ ਵੱਧ ਪਿਆਰ ਕਰਨ ਵਾਲੀ' },
      { word: 'ਦੋਸਤ',   wordEn: 'Friend',    meaning: 'ਜੋ ਖੁਸ਼ੀ-ਗ਼ਮੀ ਵਿੱਚ ਸਾਥ ਦੇਵੇ' },
      { word: 'ਮਦਦ',    wordEn: 'Help',      meaning: 'ਕਿਸੇ ਦੀ ਲੋੜ ਵਿੱਚ ਕੰਮ ਆਉਣਾ' },
      { word: 'ਖੁਸ਼ੀ',  wordEn: 'Happiness', meaning: 'ਮਨ ਵਿੱਚ ਚੰਗਾ ਮਹਿਸੂਸ ਕਰਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਦੋਸਤ ਬਣਾਉਣ ਲਈ ਪਹਿਲਾਂ ਖ਼ੁਦ ਦੋਸਤ ਬਣੋ।',
    moralEn: 'Moral: To make friends you must first be a friend — show kindness and others will come.',
    quiz: [
      {
        qPa: 'ਪਰੀ ਕਿਉਂ ਰੋ ਰਹੀ ਸੀ?',
        qEn: 'Why was Pari crying?',
        options: [
          { pa: 'ਭੁੱਖ ਲੱਗੀ ਸੀ', en: 'She was hungry' },
          { pa: 'ਸਕੂਲ ਵਿੱਚ ਕੋਈ ਦੋਸਤ ਨਹੀਂ ਸੀ', en: 'She had no friends at school' },
          { pa: 'ਡਿੱਗ ਗਈ ਸੀ', en: 'She had fallen down' }
        ],
        correct: 1
      },
      {
        qPa: 'ਮਾਂ ਨੇ ਕੀ ਸਲਾਹ ਦਿੱਤੀ?',
        qEn: 'What advice did the mother give?',
        options: [
          { pa: 'ਸਕੂਲ ਨਾ ਜਾਓ', en: 'Don\'t go to school' },
          { pa: 'ਪਹਿਲਾਂ ਖ਼ੁਦ ਦੋਸਤ ਬਣੋ', en: 'Be a friend first yourself' },
          { pa: 'ਟੀਚਰ ਨੂੰ ਦੱਸੋ', en: 'Tell the teacher' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'f02',
    emoji: '👧👦',
    titlePa: 'ਭੈਣ-ਭਰਾ ਦਾ ਪਿਆਰ',
    titleEn: 'The Love of Siblings',
    cat: 'family', accent: '#FF4081',
    age: '4–8', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਮਨਪ੍ਰੀਤ ਅਤੇ ਉਸਦਾ ਛੋਟਾ ਭਰਾ ਗੁਰਪ੍ਰੀਤ ਹਮੇਸ਼ਾ [[ਝਗੜਦੇ|fight, argue]] ਰਹਿੰਦੇ ਸਨ। ਇੱਕ ਦਿਨ ਗੁਰਪ੍ਰੀਤ [[ਜੰਗਲ|forest]] ਵਿੱਚ ਖੇਡਣ ਗਿਆ ਅਤੇ [[ਗੁੰਮ|lost]] ਹੋ ਗਿਆ।',
        en: 'Manpreet and her younger brother Gurpreet were always fighting. One day Gurpreet went to play in the forest and got lost.'
      },
      {
        pa: 'ਮਨਪ੍ਰੀਤ ਬਹੁਤ [[ਚਿੰਤਤ|worried, anxious]] ਹੋ ਗਈ। ਉਹ ਭੱਜ ਕੇ ਗਈ ਅਤੇ ਉਸਨੂੰ [[ਲੱਭਿਆ|searched, found]] । ਗੁਰਪ੍ਰੀਤ ਇੱਕ ਦਰੱਖਤ ਦੇ ਹੇਠਾਂ ਰੋ ਰਿਹਾ ਸੀ। ਮਨਪ੍ਰੀਤ ਨੇ ਉਸਨੂੰ ਘੁੱਟ ਕੇ ਜੱਫ਼ੀ ਪਾਈ।',
        en: 'Manpreet became very worried. She ran and searched for him. Gurpreet was sitting under a tree crying. Manpreet held him in a tight hug.'
      },
      {
        pa: 'ਗੁਰਪ੍ਰੀਤ ਨੇ ਕਿਹਾ, "ਭੈਣੇ ਮੈਨੂੰ ਮਾਫ਼ ਕਰ ਦੇ।" ਮਨਪ੍ਰੀਤ ਨੇ ਕਿਹਾ, "ਅਸੀਂ ਭੈਣ-ਭਰਾ ਹਾਂ — [[ਝਗੜਾ|quarrel]] ਭੁੱਲ ਜਾਂਦੇ ਹਾਂ।" ਉਸ ਦਿਨ ਤੋਂ ਦੋਵੇਂ ਬਹੁਤ [[ਪਿਆਰ|love]] ਨਾਲ ਰਹੇ।',
        en: 'Gurpreet said, "Sister please forgive me." Manpreet said, "We are siblings — we forget our quarrels." From that day both lived together with great love.'
      }
    ],
    vocab: [
      { word: 'ਝਗੜਦੇ',   wordEn: 'Fighting',  meaning: 'ਗੁੱਸੇ ਵਿੱਚ ਲੜਨਾ' },
      { word: 'ਚਿੰਤਤ',  wordEn: 'Worried',   meaning: 'ਕਿਸੇ ਬਾਰੇ ਪਰੇਸ਼ਾਨ ਹੋਣਾ' },
      { word: 'ਮਾਫ਼ ਕਰਨਾ', wordEn: 'Forgive', meaning: 'ਗ਼ਲਤੀ ਭੁੱਲਾਉਣਾ' },
      { word: 'ਪਿਆਰ',    wordEn: 'Love',      meaning: 'ਦਿਲ ਦੀ ਡੂੰਘੀ ਭਾਵਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਭੈਣ-ਭਰਾ ਦਾ ਪਿਆਰ ਸਭ ਤੋਂ ਕੀਮਤੀ ਰਿਸ਼ਤਾ ਹੈ।',
    moralEn: 'Moral: The love between siblings is one of the most precious bonds in life — cherish it.',
    quiz: [
      {
        qPa: 'ਗੁਰਪ੍ਰੀਤ ਕਿੱਥੇ ਗੁੰਮ ਹੋਇਆ?',
        qEn: 'Where did Gurpreet get lost?',
        options: [
          { pa: 'ਸਕੂਲ ਵਿੱਚ', en: 'At school' },
          { pa: 'ਜੰਗਲ ਵਿੱਚ', en: 'In the forest' },
          { pa: 'ਬਾਜ਼ਾਰ ਵਿੱਚ', en: 'In the market' }
        ],
        correct: 1
      },
      {
        qPa: 'ਭੈਣ-ਭਰਾ ਦਾ ਰਿਸ਼ਤਾ ਕਿਹੋ ਜਿਹਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ?',
        qEn: 'How should siblings treat each other?',
        options: [
          { pa: 'ਹਮੇਸ਼ਾ ਝਗੜਦੇ ਰਹੋ', en: 'Always fight' },
          { pa: 'ਪਿਆਰ ਅਤੇ ਮਾਫ਼ੀ ਨਾਲ', en: 'With love and forgiveness' },
          { pa: 'ਇੱਕ-ਦੂਜੇ ਨੂੰ ਨਜ਼ਰਅੰਦਾਜ਼ ਕਰੋ', en: 'Ignore each other' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'f03',
    emoji: '🤝',
    titlePa: 'ਸੱਚਾ ਦੋਸਤ',
    titleEn: 'A True Friend',
    cat: 'family', accent: '#FF4081',
    age: '5–9', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਅਮਨ ਅਤੇ ਵਿਕਰਮ ਪੱਕੇ [[ਦੋਸਤ|friends]] ਸਨ। ਇੱਕ ਦਿਨ ਅਮਨ ਇੱਕ ਔਖੀ ਪ੍ਰੀਖਿਆ ਵਿੱਚ [[ਫੇਲ|fail, did not pass]] ਹੋ ਗਿਆ। ਉਸਦੇ ਬਾਕੀ ਦੋਸਤ ਉਸ ਨਾਲ ਖੇਡਣ ਤੋਂ [[ਇਨਕਾਰ|refuse, say no]] ਕਰਨ ਲੱਗੇ।',
        en: 'Aman and Vikram were close friends. One day Aman failed a difficult exam. His other friends refused to play with him anymore.'
      },
      {
        pa: 'ਪਰ ਵਿਕਰਮ ਹਰ ਰੋਜ਼ ਆਉਂਦਾ ਅਤੇ ਅਮਨ ਨੂੰ [[ਪੜ੍ਹਨ|study]] ਵਿੱਚ ਮਦਦ ਕਰਦਾ। ਉਹ ਕਿਹਾ ਕਰਦਾ, "ਇੱਕ ਵਾਰ ਦੀ [[ਹਾਰ|failure, loss]] ਤੋਂ ਕੁਝ ਨਹੀਂ ਹੁੰਦਾ — ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।"',
        en: 'But Vikram came every day and helped Aman study. He would say, "One failure means nothing — try again!"'
      },
      {
        pa: 'ਅਗਲੀ ਵਾਰ ਅਮਨ ਬਹੁਤ ਵਧੀਆ [[ਨੰਬਰ|marks, score]] ਲੈ ਕੇ ਆਇਆ। ਉਸਨੇ ਵਿਕਰਮ ਦਾ [[ਧੰਨਵਾਦ|thanks, gratitude]] ਕੀਤਾ। ਅਮਨ ਨੇ ਸਮਝਿਆ — ਬੁਰੇ ਵਕਤ ਵਿੱਚ ਸਾਥ ਦੇਣ ਵਾਲਾ ਹੀ ਸੱਚਾ ਦੋਸਤ ਹੈ।',
        en: 'Next time Aman scored excellent marks. He thanked Vikram with all his heart. Aman understood — the one who stands by you in hard times is a true friend.'
      }
    ],
    vocab: [
      { word: 'ਦੋਸਤ',     wordEn: 'Friend',   meaning: 'ਜੋ ਹਮੇਸ਼ਾ ਸਾਥ ਦੇਵੇ' },
      { word: 'ਹਾਰ',      wordEn: 'Failure',  meaning: 'ਸਫ਼ਲ ਨਾ ਹੋਣਾ' },
      { word: 'ਕੋਸ਼ਿਸ਼',  wordEn: 'Try',      meaning: 'ਹਿੰਮਤ ਨਾਲ ਮੁੜ ਯਤਨ ਕਰਨਾ' },
      { word: 'ਧੰਨਵਾਦ',  wordEn: 'Gratitude', meaning: 'ਮਦਦ ਲਈ ਸ਼ੁਕਰਗੁਜ਼ਾਰੀ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਔਖੇ ਵਕਤ ਵਿੱਚ ਜੋ ਸਾਥ ਦੇਵੇ, ਉਹੀ ਸੱਚਾ ਦੋਸਤ ਹੈ।',
    moralEn: 'Moral: A true friend is one who stands by you in your most difficult times.',
    quiz: [
      {
        qPa: 'ਅਮਨ ਦੀ ਮਦਦ ਕਿਸਨੇ ਕੀਤੀ?',
        qEn: 'Who helped Aman?',
        options: [
          { pa: 'ਕਲਾਸ ਦੇ ਸਾਰੇ ਦੋਸਤਾਂ ਨੇ', en: 'All classmates' },
          { pa: 'ਵਿਕਰਮ ਨੇ', en: 'Vikram' },
          { pa: 'ਟੀਚਰ ਨੇ', en: 'The teacher' }
        ],
        correct: 1
      },
      {
        qPa: 'ਸੱਚਾ ਦੋਸਤ ਕੌਣ ਹੁੰਦਾ ਹੈ?',
        qEn: 'Who is a true friend?',
        options: [
          { pa: 'ਜੋ ਖੁਸ਼ੀ ਵਿੱਚ ਸਾਥ ਦੇਵੇ', en: 'One who is with you in happy times' },
          { pa: 'ਜੋ ਔਖੇ ਵਕਤ ਸਾਥ ਦੇਵੇ', en: 'One who stands by you in hard times' },
          { pa: 'ਜੋ ਮਜ਼ੇਦਾਰ ਹੋਵੇ', en: 'One who is fun' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'f04',
    emoji: '👴',
    titlePa: 'ਦਾਦੇ ਦੀ ਸਿੱਖਿਆ',
    titleEn: 'Grandpa\'s Lesson',
    cat: 'family', accent: '#FF4081',
    age: '4–8', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਛੋਟੇ ਸੋਨੂ ਨੂੰ ਆਪਣੇ [[ਦਾਦੇ|grandfather, dada]] ਨਾਲ ਬੈਠਣਾ ਬਹੁਤ ਪਸੰਦ ਸੀ। ਇੱਕ ਦਿਨ ਉਸਨੇ ਪੁੱਛਿਆ, "ਦਾਦੇ ਜੀ ਕੀ ਮੈਂ ਕਦੇ ਵੱਡਾ ਆਦਮੀ ਬਣ ਸਕਦਾ ਹਾਂ?" ਦਾਦੇ ਮੁਸਕਰਾਏ।',
        en: 'Little Sonu loved sitting with his grandfather. One day he asked, "Grandpa can I ever become a great person?" Grandpa smiled warmly.'
      },
      {
        pa: 'ਦਾਦੇ ਨੇ ਇੱਕ ਛੋਟਾ [[ਬੀਜ|seed]] ਦਿਖਾਇਆ ਅਤੇ ਕਿਹਾ, "ਇਹ ਛੋਟਾ ਬੀਜ ਇੱਕ ਵੱਡਾ [[ਰੁੱਖ|tree]] ਬਣੇਗਾ। ਤੂੰ ਵੀ ਇਸ ਵਰਗਾ ਹੈ। [[ਪਾਣੀ|water]] ਮਤਲਬ ਮਿਹਨਤ, [[ਧੁੱਪ|sunshine]] ਮਤਲਬ ਸੱਚ — ਇਨ੍ਹਾਂ ਨਾਲ ਤੂੰ ਵੀ ਵੱਡਾ ਬਣੇਂਗਾ।"',
        en: 'Grandpa showed him a tiny seed and said, "This small seed will become a great tree. You are just like it. Water means hard work, sunshine means truth — with these you will also grow great."'
      },
      {
        pa: 'ਸੋਨੂ ਨੇ ਉਹ ਬੀਜ ਜ਼ਮੀਨ ਵਿੱਚ ਲਗਾਇਆ ਅਤੇ ਹਰ ਰੋਜ਼ [[ਪਾਣੀ|water]] ਦਿੱਤਾ। ਕੁਝ ਮਹੀਨਿਆਂ ਬਾਅਦ ਉੱਥੇ ਇੱਕ ਛੋਟਾ ਰੁੱਖ ਖੜ੍ਹਾ ਸੀ। ਸੋਨੂ ਸਮਝ ਗਿਆ — [[ਲਗਨ|dedication, consistent effort]] ਨਾਲ ਸਭ ਕੁਝ ਸੰਭਵ ਹੈ।',
        en: 'Sonu planted the seed and watered it every single day. A few months later a small tree stood there. Sonu understood — with dedication and consistent effort everything is possible.'
      }
    ],
    vocab: [
      { word: 'ਦਾਦੇ',  wordEn: 'Grandfather', meaning: 'ਪਿਤਾ ਦੇ ਪਿਤਾ' },
      { word: 'ਬੀਜ',   wordEn: 'Seed',        meaning: 'ਜਿਸ ਤੋਂ ਰੁੱਖ ਉੱਗਦਾ ਹੈ' },
      { word: 'ਧੁੱਪ',  wordEn: 'Sunshine',    meaning: 'ਸੂਰਜ ਦੀ ਰੋਸ਼ਨੀ ਅਤੇ ਗਰਮੀ' },
      { word: 'ਲਗਨ',   wordEn: 'Dedication',  meaning: 'ਕਿਸੇ ਕੰਮ ਵਿੱਚ ਡੁੱਬ ਜਾਣਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਮਿਹਨਤ ਅਤੇ ਸੱਚ ਨਾਲ ਤੁਸੀਂ ਕੁਝ ਵੀ ਬਣ ਸਕਦੇ ਹੋ।',
    moralEn: 'Moral: With hard work and truth you can become anything you dream of becoming.',
    quiz: [
      {
        qPa: 'ਦਾਦੇ ਨੇ ਬੀਜ ਨਾਲ ਕੀ ਸਮਝਾਇਆ?',
        qEn: 'What did grandpa explain with the seed?',
        options: [
          { pa: 'ਬੀਜ ਖਾਓ', en: 'Eat the seed' },
          { pa: 'ਮਿਹਨਤ ਅਤੇ ਸੱਚ ਨਾਲ ਵੱਡੇ ਬਣੋ', en: 'Grow great with hard work and truth' },
          { pa: 'ਰੁੱਖ ਕੱਟੋ', en: 'Cut trees' }
        ],
        correct: 1
      },
      {
        qPa: 'ਪਾਣੀ ਕਿਸ ਚੀਜ਼ ਦਾ ਪ੍ਰਤੀਕ ਸੀ?',
        qEn: 'What did water represent in the story?',
        options: [
          { pa: 'ਖੇਡ', en: 'Play' },
          { pa: 'ਮਿਹਨਤ', en: 'Hard work' },
          { pa: 'ਦੌਲਤ', en: 'Wealth' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'f05',
    emoji: '⭐',
    titlePa: 'ਦਿਆਲੂ ਬੱਚਾ',
    titleEn: 'The Kind Child',
    cat: 'family', accent: '#FF4081',
    age: '4–7', duration: '3 min',
    paragraphs: [
      {
        pa: 'ਛੋਟੀ ਜਸਮੀਤ ਸਕੂਲ ਤੋਂ ਵਾਪਸ ਆ ਰਹੀ ਸੀ। ਰਾਹ ਵਿੱਚ ਉਸਨੇ ਇੱਕ [[ਬੁੱਢੀ|old woman]] ਦਾਦੀ ਨੂੰ ਦੇਖਿਆ ਜੋ ਭਾਰਾ [[ਥੈਲਾ|bag]] ਚੁੱਕ ਕੇ ਔਖੀ ਤੁਰ ਰਹੀ ਸੀ।',
        en: 'Little Jasmeet was returning from school. On the way she saw an old grandmother struggling to carry a heavy bag.'
      },
      {
        pa: 'ਜਸਮੀਤ ਨੇ ਤੁਰੰਤ ਜਾ ਕੇ ਕਿਹਾ, "ਦਾਦੀ ਜੀ ਮੈਂ [[ਮਦਦ|help]] ਕਰਾਂ?" ਦਾਦੀ ਨੇ [[ਖੁਸ਼ੀ|happiness]] ਨਾਲ ਹਾਂ ਕਿਹਾ। ਜਸਮੀਤ ਉਸਦੇ ਘਰ ਤੱਕ ਥੈਲਾ ਲੈ ਕੇ ਗਈ।',
        en: 'Jasmeet immediately went and said, "Grandma may I help?" The grandmother happily said yes. Jasmeet carried the bag all the way to her home.'
      },
      {
        pa: 'ਦਾਦੀ ਨੇ ਕਿਹਾ, "ਤੂੰ ਬਹੁਤ [[ਦਿਆਲੂ|kind-hearted]] ਬੱਚੀ ਹੈਂ। ਰੱਬ ਤੈਨੂੰ ਖੁਸ਼ ਰੱਖੇ।" ਜਸਮੀਤ ਦੇ ਦਿਲ ਵਿੱਚ ਬਹੁਤ ਵਧੀਆ ਮਹਿਸੂਸ ਹੋਇਆ। [[ਦੂਜਿਆਂ|others]] ਦੀ ਮਦਦ ਕਰਨ ਵਿੱਚ ਸੱਚੀ ਖੁਸ਼ੀ ਮਿਲਦੀ ਹੈ।',
        en: 'The grandmother said, "You are such a kind child. May God keep you happy." Jasmeet felt wonderful in her heart. True happiness comes from helping others.'
      }
    ],
    vocab: [
      { word: 'ਦਿਆਲੂ',    wordEn: 'Kind',      meaning: 'ਦੂਜਿਆਂ ਦਾ ਭਲਾ ਚਾਹੁਣਾ' },
      { word: 'ਮਦਦ',      wordEn: 'Help',      meaning: 'ਲੋੜਵੰਦ ਨੂੰ ਸਹਾਰਾ ਦੇਣਾ' },
      { word: 'ਬੁੱਢੀ',    wordEn: 'Old woman', meaning: 'ਵੱਡੀ ਉਮਰ ਦੀ ਔਰਤ' },
      { word: 'ਦੂਜਿਆਂ',  wordEn: 'Others',    meaning: 'ਆਪਣੇ ਤੋਂ ਇਲਾਵਾ ਹੋਰ ਲੋਕ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਦੂਜਿਆਂ ਦੀ ਮਦਦ ਕਰੋ — ਇਸ ਵਿੱਚ ਸੱਚੀ ਖੁਸ਼ੀ ਮਿਲਦੀ ਹੈ।',
    moralEn: 'Moral: Help others whenever you can — true happiness comes from being kind and generous.',
    quiz: [
      {
        qPa: 'ਜਸਮੀਤ ਨੇ ਕੀ ਕੀਤਾ?',
        qEn: 'What did Jasmeet do?',
        options: [
          { pa: 'ਦਾਦੀ ਨੂੰ ਅਣਡਿੱਠ ਕੀਤਾ', en: 'Ignored the grandmother' },
          { pa: 'ਦਾਦੀ ਦਾ ਥੈਲਾ ਚੁੱਕਿਆ', en: 'Carried grandma\'s bag' },
          { pa: 'ਘਰ ਭੱਜ ਗਈ', en: 'Ran home' }
        ],
        correct: 1
      },
      {
        qPa: 'ਸੱਚੀ ਖੁਸ਼ੀ ਕਿੱਥੋਂ ਮਿਲਦੀ ਹੈ?',
        qEn: 'Where does true happiness come from?',
        options: [
          { pa: 'ਖਿਡੌਣਿਆਂ ਤੋਂ', en: 'From toys' },
          { pa: 'ਦੂਜਿਆਂ ਦੀ ਮਦਦ ਕਰਨ ਤੋਂ', en: 'From helping others' },
          { pa: 'ਮਿਠਾਈ ਤੋਂ', en: 'From sweets' }
        ],
        correct: 1
      }
    ]
  }

]; // end familyStories
