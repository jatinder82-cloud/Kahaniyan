/* ═══════════════════════════════════════
   stories-guru.js — 10 Sikh Guru Stories
   ═══════════════════════════════════════ */

const guruStories = [

  /* 1 ─────────────────────────────────── */
  {
    id: 'g01',
    emoji: '🌾',
    titlePa: 'ਸੱਚਾ ਸੌਦਾ',
    titleEn: 'The True Bargain',
    guru: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ',
    guruEn: 'Guru Nanak Dev Ji',
    age: '5–10', duration: '5 min',
    paragraphs: [
      {
        pa: 'ਬਹੁਤ ਸਮਾਂ ਪਹਿਲਾਂ ਪੰਜਾਬ ਦੇ ਪਿੰਡ [[ਤਲਵੰਡੀ|Talwandi – the birthplace of Guru Nanak Dev Ji]] ਵਿੱਚ ਛੋਟੇ [[ਨਾਨਕ|Nanak – the holy name of the First Guru]] ਦਾ ਜਨਮ ਹੋਇਆ। ਉਹ ਬਚਪਨ ਤੋਂ ਹੀ ਬਹੁਤ [[ਦਿਆਲੂ|kind-hearted, always helping the needy]] ਸਨ ਅਤੇ ਗਰੀਬਾਂ ਦੀ ਮਦਦ ਕਰਦੇ ਸਨ।',
        en: 'Long ago in the village of Talwandi, Punjab, little Nanak was born. From childhood he was very kind-hearted and always helped those in need.'
      },
      {
        pa: 'ਇੱਕ ਦਿਨ ਉਨ੍ਹਾਂ ਦੇ ਪਿਤਾ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ ਵੀਹ ਰੁਪਏ ਦਿੱਤੇ ਅਤੇ ਕਿਹਾ, "ਜਾਓ [[ਵਪਾਰ|trade or business]] ਕਰੋ।" ਰਾਹ ਵਿੱਚ ਨਾਨਕ ਜੀ ਨੇ ਭੁੱਖੇ [[ਸਾਧੂਆਂ|holy men, saints]] ਨੂੰ ਦੇਖਿਆ ਅਤੇ ਸਾਰੇ ਪੈਸੇ ਨਾਲ ਉਨ੍ਹਾਂ ਲਈ [[ਭੋਜਨ|food, a meal]] ਖਰੀਦ ਕੇ ਖੁਆ ਦਿੱਤਾ।',
        en: 'One day his father gave him twenty rupees and said "Go do some trade." On the way Nanak saw hungry holy men and spent all the money buying food to feed them.'
      },
      {
        pa: 'ਜਦੋਂ ਉਹ ਘਰ ਵਾਪਸ ਆਏ ਤਾਂ ਪਿਤਾ ਜੀ ਨੇ ਪੁੱਛਿਆ, "ਕੀ ਕੀਤਾ?" ਨਾਨਕ ਜੀ ਨੇ [[ਸ਼ਾਂਤੀ|peace, calmness]] ਨਾਲ ਕਿਹਾ, "ਪਿਤਾ ਜੀ ਮੈਂ ਸੱਚਾ ਸੌਦਾ ਕੀਤਾ — ਭੁੱਖਿਆਂ ਨੂੰ ਭੋਜਨ ਖਿਲਾਉਣਾ ਸਭ ਤੋਂ ਵੱਡਾ [[ਮੁਨਾਫ਼ਾ|profit, gain]] ਹੈ।" ਉਸ ਦਿਨ ਤੋਂ ਉਸ ਜਗ੍ਹਾ ਦਾ ਨਾਂ ਸੱਚਾ ਸੌਦਾ ਪੈ ਗਿਆ।',
        en: 'When he returned home his father asked "What did you do?" Nanak Ji calmly replied "Father, I made the true bargain — feeding the hungry is the greatest profit." From that day that place became known as Sacha Sauda.'
      }
    ],
    vocab: [
      { word: 'ਦਿਆਲੂ',   wordEn: 'Kind-hearted', meaning: 'ਜੋ ਦੂਜਿਆਂ ਦਾ ਦਰਦ ਸਮਝੇ' },
      { word: 'ਵਪਾਰ',    wordEn: 'Trade',         meaning: 'ਚੀਜ਼ਾਂ ਖਰੀਦਣਾ-ਵੇਚਣਾ' },
      { word: 'ਸਾਧੂ',    wordEn: 'Holy man',      meaning: 'ਰੱਬ ਦੀ ਭਗਤੀ ਕਰਨ ਵਾਲਾ' },
      { word: 'ਮੁਨਾਫ਼ਾ',  wordEn: 'Profit',        meaning: 'ਕਮਾਈ, ਫ਼ਾਇਦਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਗਰੀਬਾਂ ਅਤੇ ਭੁੱਖਿਆਂ ਦੀ ਮਦਦ ਕਰਨਾ ਸਭ ਤੋਂ ਵੱਡਾ ਕੰਮ ਹੈ।',
    moralEn: 'Moral: Helping the poor and the hungry is the greatest deed of all.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਨਾਨਕ ਜੀ ਨੇ ਪੈਸੇ ਕਿਸ ਕੰਮ ਲਈ ਖਰਚ ਕੀਤੇ?',
        qEn: 'What did Guru Nanak Ji spend the money on?',
        options: [
          { pa: 'ਮਠਿਆਈ ਖਰੀਦੀ', en: 'Bought sweets' },
          { pa: 'ਭੁੱਖੇ ਲੋਕਾਂ ਨੂੰ ਭੋਜਨ ਖਿਲਾਇਆ', en: 'Fed hungry people' },
          { pa: 'ਕੱਪੜੇ ਖਰੀਦੇ', en: 'Bought clothes' }
        ],
        correct: 1
      },
      {
        qPa: 'ਨਾਨਕ ਜੀ ਨੇ ਇਸ ਕੰਮ ਨੂੰ ਕੀ ਕਿਹਾ?',
        qEn: 'What did Nanak Ji call this act?',
        options: [
          { pa: 'ਝੂਠਾ ਕੰਮ', en: 'A wrong deed' },
          { pa: 'ਵੱਡਾ ਨੁਕਸਾਨ', en: 'A big loss' },
          { pa: 'ਸੱਚਾ ਸੌਦਾ', en: 'The True Bargain' }
        ],
        correct: 2
      }
    ]
  },

  /* 2 ─────────────────────────────────── */
  {
    id: 'g02',
    emoji: '🪨',
    titlePa: 'ਪੱਥਰ ਰੋਕਣਾ',
    titleEn: 'Stopping the Boulder',
    guru: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ',
    guruEn: 'Guru Nanak Dev Ji',
    age: '5–10', duration: '5 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਆਪਣੇ ਸਾਥੀ [[ਮਰਦਾਨਾ|Mardana – Guru Nanak\'s beloved companion who played the rebab]] ਨਾਲ ਯਾਤਰਾ ਕਰਦੇ ਹੋਏ ਪਹਾੜੀ ਖੇਤਰ ਵਿੱਚ ਪਹੁੰਚੇ। ਉੱਥੇ ਪਹਾੜ ਦੀ ਚੋਟੀ ਤੇ ਇੱਕ ਘਮੰਡੀ [[ਵਲੀ ਕੰਧਾਰੀ|Wali Kandhari – a proud man who controlled the spring water]] ਰਹਿੰਦਾ ਸੀ।',
        en: 'Guru Nanak Dev Ji was travelling with his companion Mardana in a hilly region. On top of the mountain lived a proud man named Wali Kandhari who controlled the spring water.'
      },
      {
        pa: 'ਵਲੀ ਕੰਧਾਰੀ ਨੇ ਮਰਦਾਨੇ ਨੂੰ [[ਪਾਣੀ|water]] ਦੇਣ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ। ਗੁਰੂ ਜੀ ਨੇ [[ਪ੍ਰਾਰਥਨਾ|prayer]] ਕੀਤੀ ਅਤੇ ਹੇਠਾਂ ਨਵਾਂ ਚਸ਼ਮਾ ਫੁੱਟ ਪਿਆ। ਗੁੱਸੇ ਵਿੱਚ ਕੰਧਾਰੀ ਨੇ ਪਹਾੜ ਤੋਂ ਇੱਕ ਵੱਡਾ [[ਪੱਥਰ|boulder, large rock]] ਰੋਲ ਕੇ ਭੇਜਿਆ।',
        en: 'Wali Kandhari refused to give water to Mardana. Guru Ji prayed and a fresh spring burst forth below. In anger, Kandhari rolled a huge boulder down the mountain towards Guru Ji.'
      },
      {
        pa: 'ਗੁਰੂ ਨਾਨਕ ਜੀ ਨੇ ਆਪਣਾ ਹੱਥ ਚੁੱਕਿਆ ਅਤੇ [[ਚਮਤਕਾਰ|miracle, amazing act]] ਨਾਲ ਪੱਥਰ ਰੁਕ ਗਿਆ। ਉਸ ਪੱਥਰ ਤੇ ਗੁਰੂ ਜੀ ਦੇ ਹੱਥ ਦਾ ਨਿਸ਼ਾਨ ਅੱਜ ਵੀ ਪੰਜਾ ਸਾਹਿਬ ਗੁਰਦੁਆਰੇ ਵਿੱਚ ਦੇਖਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
        en: 'Guru Nanak Ji raised his hand and by a miracle the boulder stopped. The handprint on that boulder can still be seen today at Panja Sahib Gurdwara.'
      }
    ],
    vocab: [
      { word: 'ਮਰਦਾਨਾ',    wordEn: 'Mardana',   meaning: 'ਗੁਰੂ ਜੀ ਦੇ ਸਾਥੀ ਜੋ ਰਬਾਬ ਵਜਾਉਂਦੇ ਸਨ' },
      { word: 'ਘਮੰਡੀ',     wordEn: 'Proud',     meaning: 'ਜੋ ਆਪਣੇ ਆਪ ਨੂੰ ਬਹੁਤ ਵੱਡਾ ਸਮਝੇ' },
      { word: 'ਪ੍ਰਾਰਥਨਾ',  wordEn: 'Prayer',   meaning: 'ਰੱਬ ਨਾਲ ਗੱਲ ਕਰਨਾ' },
      { word: 'ਚਮਤਕਾਰ',   wordEn: 'Miracle',  meaning: 'ਹੈਰਾਨੀ ਵਾਲਾ ਕੰਮ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਘਮੰਡ ਕਦੇ ਨਹੀਂ ਕਰਨਾ ਚਾਹੀਦਾ। ਰੱਬ ਦੀ ਕਿਰਪਾ ਸਭ ਤੋਂ ਵੱਡੀ ਤਾਕਤ ਹੈ।',
    moralEn: 'Moral: Never be proud or cruel. God\'s grace is the greatest power of all.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਜੀ ਦੇ ਹੱਥ ਦਾ ਨਿਸ਼ਾਨ ਕਿੱਥੇ ਹੈ?',
        qEn: 'Where is the handprint of Guru Ji?',
        options: [
          { pa: 'ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ', en: 'In Amritsar' },
          { pa: 'ਪੰਜਾ ਸਾਹਿਬ ਗੁਰਦੁਆਰੇ ਵਿੱਚ', en: 'At Panja Sahib Gurdwara' },
          { pa: 'ਦਿੱਲੀ ਵਿੱਚ', en: 'In Delhi' }
        ],
        correct: 1
      },
      {
        qPa: 'ਵਲੀ ਕੰਧਾਰੀ ਨੇ ਕੀ ਕੀਤਾ?',
        qEn: 'What did Wali Kandhari do?',
        options: [
          { pa: 'ਮਾਫ਼ੀ ਮੰਗੀ', en: 'Asked for forgiveness' },
          { pa: 'ਪਾਣੀ ਦਿੱਤਾ', en: 'Gave water' },
          { pa: 'ਪਹਾੜ ਤੋਂ ਪੱਥਰ ਰੋਲਿਆ', en: 'Rolled a boulder from the mountain' }
        ],
        correct: 2
      }
    ]
  },

  /* 3 ─────────────────────────────────── */
  {
    id: 'g03',
    emoji: '🍞',
    titlePa: 'ਭਾਈ ਲਾਲੋ ਦੀ ਰੋਟੀ',
    titleEn: 'Bhai Lalo\'s Honest Bread',
    guru: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ',
    guruEn: 'Guru Nanak Dev Ji',
    age: '5–10', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਵਾਰ ਗੁਰੂ ਨਾਨਕ ਜੀ ਇੱਕ ਪਿੰਡ ਆਏ। ਉੱਥੇ ਇੱਕ ਗਰੀਬ [[ਤਰਖਾਣ|carpenter, wood-worker]] ਭਾਈ ਲਾਲੋ ਰਹਿੰਦਾ ਸੀ ਜੋ [[ਮਿਹਨਤ|hard work, honest labour]] ਨਾਲ ਰੋਟੀ ਕਮਾਉਂਦਾ ਸੀ। ਗੁਰੂ ਜੀ ਉਸਦੇ ਘਰ ਰਹੇ।',
        en: 'Once Guru Nanak Ji came to a village. There lived a poor carpenter named Bhai Lalo who earned his bread through honest hard work. Guru Ji stayed at his humble home.'
      },
      {
        pa: 'ਪਿੰਡ ਦੇ ਅਮੀਰ ਜ਼ਿਮੀਂਦਾਰ [[ਮਲਿਕ ਭਾਗੋ|Malik Bhago – a rich landlord]] ਨੇ ਵੱਡੀ ਦਾਅਵਤ ਕੀਤੀ। ਉਸਨੇ ਗੁਰੂ ਜੀ ਨੂੰ ਸੱਦਿਆ ਪਰ ਗੁਰੂ ਜੀ ਨੇ ਉਸਦਾ [[ਖਾਣਾ|food, feast]] ਖਾਣ ਤੋਂ ਇਨਕਾਰ ਕਰ ਦਿੱਤਾ।',
        en: 'The rich landlord Malik Bhago held a grand feast. He invited Guru Ji but Guru Ji refused to eat his food.'
      },
      {
        pa: 'ਗੁਰੂ ਜੀ ਨੇ ਇੱਕ ਹੱਥ ਵਿੱਚ ਲਾਲੋ ਦੀ ਸੁੱਕੀ ਰੋਟੀ ਅਤੇ ਦੂਜੇ ਹੱਥ ਵਿੱਚ ਭਾਗੋ ਦਾ ਖਾਣਾ ਫੜਿਆ। ਲਾਲੋ ਦੀ ਰੋਟੀ ਵਿੱਚੋਂ [[ਦੁੱਧ|milk]] ਅਤੇ ਭਾਗੋ ਦੇ ਖਾਣੇ ਵਿੱਚੋਂ [[ਲਹੂ|blood]] ਟਪਕਣ ਲੱਗਾ। ਗੁਰੂ ਜੀ ਨੇ ਕਿਹਾ, "ਮਿਹਨਤ ਦੀ ਕਮਾਈ ਦੁੱਧ ਵਰਗੀ ਹੈ, ਅਤੇ ਜ਼ੁਲਮ ਦੀ ਕਮਾਈ ਲਹੂ ਵਰਗੀ।"',
        en: 'Guru Ji held Lalo\'s dry bread in one hand and Bhago\'s feast in the other. Milk dripped from Lalo\'s bread and blood from Bhago\'s food. Guru Ji said, "Honest earnings are like milk, while wealth from oppression is like blood."'
      }
    ],
    vocab: [
      { word: 'ਤਰਖਾਣ',  wordEn: 'Carpenter', meaning: 'ਲੱਕੜ ਦਾ ਕੰਮ ਕਰਨ ਵਾਲਾ' },
      { word: 'ਮਿਹਨਤ',  wordEn: 'Hard work', meaning: 'ਲਗਨ ਨਾਲ ਕੰਮ ਕਰਨਾ' },
      { word: 'ਦਾਅਵਤ',  wordEn: 'Feast',      meaning: 'ਵੱਡਾ ਖਾਣਾ' },
      { word: 'ਜ਼ੁਲਮ',  wordEn: 'Oppression', meaning: 'ਕਿਸੇ ਤੇ ਜ਼ੋਰ-ਜ਼ਬਰ ਕਰਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਹਮੇਸ਼ਾ ਮਿਹਨਤ ਅਤੇ ਇਮਾਨਦਾਰੀ ਨਾਲ ਕਮਾਓ।',
    moralEn: 'Moral: Always earn through honest hard work — never through cheating or oppressing others.',
    quiz: [
      {
        qPa: 'ਭਾਈ ਲਾਲੋ ਕੀ ਕੰਮ ਕਰਦਾ ਸੀ?',
        qEn: 'What work did Bhai Lalo do?',
        options: [
          { pa: 'ਵਪਾਰੀ', en: 'A merchant' },
          { pa: 'ਤਰਖਾਣ', en: 'A carpenter' },
          { pa: 'ਕਿਸਾਨ', en: 'A farmer' }
        ],
        correct: 1
      },
      {
        qPa: 'ਗੁਰੂ ਜੀ ਨੇ ਕੀ ਦੱਸਿਆ?',
        qEn: 'What did Guru Ji teach?',
        options: [
          { pa: 'ਅਮੀਰਾਂ ਦਾ ਖਾਣਾ ਵਧੀਆ ਹੁੰਦਾ ਹੈ', en: 'Rich people\'s food is better' },
          { pa: 'ਮਿਹਨਤ ਦੀ ਕਮਾਈ ਦੁੱਧ ਵਰਗੀ ਹੈ', en: 'Honest earnings are like milk' },
          { pa: 'ਭਾਗੋ ਚੰਗਾ ਇਨਸਾਨ ਹੈ', en: 'Bhago is a good person' }
        ],
        correct: 1
      }
    ]
  },

  /* 4 ─────────────────────────────────── */
  {
    id: 'g04',
    emoji: '🙏',
    titlePa: 'ਨਿਮਰਤਾ ਦੀ ਸਿੱਖਿਆ',
    titleEn: 'The Lesson of Humility',
    guru: 'ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ',
    guruEn: 'Guru Angad Dev Ji',
    age: '5–10', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਗੁਰੂ ਨਾਨਕ ਜੀ ਦੇ ਉੱਤਰਾਧਿਕਾਰੀ ਬਣੇ। ਉਹ ਬਹੁਤ [[ਨਿਮਰ|humble, modest]] ਸਨ ਅਤੇ ਹਰ ਕਿਸੇ ਨਾਲ ਪਿਆਰ ਨਾਲ ਪੇਸ਼ ਆਉਂਦੇ ਸਨ। ਉਨ੍ਹਾਂ ਨੇ ਖ਼ੁਦ ਬੱਚਿਆਂ ਨੂੰ [[ਗੁਰਮੁਖੀ|Gurmukhi – the Punjabi script created to write Gurbani]] ਲਿਪੀ ਸਿਖਾਈ।',
        en: 'Guru Angad Dev Ji became the successor of Guru Nanak Ji. He was very humble and treated everyone with love. He personally taught children the Gurmukhi script.'
      },
      {
        pa: 'ਇੱਕ ਵਾਰ ਇੱਕ ਅਮੀਰ ਆਦਮੀ ਗੁਰੂ ਜੀ ਕੋਲ ਆਇਆ ਅਤੇ [[ਘਮੰਡ|arrogance, pride]] ਨਾਲ ਬੋਲਿਆ। ਗੁਰੂ ਜੀ ਨੇ ਉਸ ਨੂੰ [[ਸੇਵਾ|selfless service]] ਦੀ ਮਹੱਤਤਾ ਸਮਝਾਈ। ਉਨ੍ਹਾਂ ਕਿਹਾ, "ਸੇਵਾ ਕਰਨ ਨਾਲ ਮਨ ਸਾਫ਼ ਹੁੰਦਾ ਹੈ।"',
        en: 'Once a rich man came to Guru Ji and spoke with arrogance. Guru Ji explained the importance of selfless service to him. He said, "Service purifies the mind and heart."'
      },
      {
        pa: 'ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਬੱਚਿਆਂ ਲਈ [[ਅਖਾੜੇ|akhara – wrestling ground, playground]] ਵੀ ਬਣਵਾਏ ਤਾਂ ਜੋ ਬੱਚੇ ਸਰੀਰਕ ਤੌਰ ਤੇ ਵੀ ਮਜ਼ਬੂਤ ਹੋਣ। ਉਨ੍ਹਾਂ ਦੀ [[ਸਿੱਖਿਆ|teaching, lesson]] ਸੀ — ਤੰਦਰੁਸਤ ਮਨ ਤੰਦਰੁਸਤ ਸਰੀਰ ਵਿੱਚ ਵੱਸਦਾ ਹੈ।',
        en: 'Guru Angad Dev Ji also built wrestling grounds for children so they would be strong in body too. His teaching was — a healthy mind lives in a healthy body.'
      }
    ],
    vocab: [
      { word: 'ਨਿਮਰ',      wordEn: 'Humble',    meaning: 'ਆਪਣੇ ਆਪ ਨੂੰ ਛੋਟਾ ਸਮਝਣਾ' },
      { word: 'ਗੁਰਮੁਖੀ',  wordEn: 'Gurmukhi',  meaning: 'ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦੀ ਲਿਪੀ' },
      { word: 'ਘਮੰਡ',      wordEn: 'Pride',     meaning: 'ਖ਼ੁਦ ਨੂੰ ਬਹੁਤ ਵੱਡਾ ਸਮਝਣਾ' },
      { word: 'ਸੇਵਾ',      wordEn: 'Service',   meaning: 'ਬਿਨਾ ਇਨਾਮ ਮੰਗੇ ਮਦਦ ਕਰਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਨਿਮਰਤਾ ਅਤੇ ਸੇਵਾ ਭਾਵਨਾ ਇਨਸਾਨ ਨੂੰ ਮਹਾਨ ਬਣਾਉਂਦੀ ਹੈ।',
    moralEn: 'Moral: Humility and the spirit of selfless service make a person truly great.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਅੰਗਦ ਦੇਵ ਜੀ ਨੇ ਬੱਚਿਆਂ ਨੂੰ ਕੀ ਸਿਖਾਇਆ?',
        qEn: 'What did Guru Angad Dev Ji teach children?',
        options: [
          { pa: 'ਗੁਰਮੁਖੀ ਲਿਪੀ', en: 'Gurmukhi script' },
          { pa: 'ਤੈਰਾਕੀ', en: 'Swimming' },
          { pa: 'ਵਪਾਰ', en: 'Business' }
        ],
        correct: 0
      },
      {
        qPa: 'ਗੁਰੂ ਜੀ ਦੀ ਕੀ ਸਿੱਖਿਆ ਸੀ?',
        qEn: 'What was Guru Ji\'s teaching?',
        options: [
          { pa: 'ਅਮੀਰ ਬਣੋ', en: 'Become rich' },
          { pa: 'ਸੇਵਾ ਕਰਨ ਨਾਲ ਮਨ ਸਾਫ਼ ਹੁੰਦਾ ਹੈ', en: 'Service purifies the mind' },
          { pa: 'ਘਮੰਡ ਕਰੋ', en: 'Be proud' }
        ],
        correct: 1
      }
    ]
  },

  /* 5 ─────────────────────────────────── */
  {
    id: 'g05',
    emoji: '🤝',
    titlePa: 'ਬਰਾਬਰੀ ਦਾ ਸੁਨੇਹਾ',
    titleEn: 'The Message of Equality',
    guru: 'ਗੁਰੂ ਅਮਰਦਾਸ ਜੀ',
    guruEn: 'Guru Amar Das Ji',
    age: '5–10', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਅਮਰਦਾਸ ਜੀ ਨੇ ਸਿਖਾਇਆ ਕਿ ਸਾਰੇ ਇਨਸਾਨ [[ਬਰਾਬਰ|equal]] ਹਨ। ਅਮੀਰ ਹੋਵੇ ਜਾਂ ਗਰੀਬ, [[ਰਾਜਾ|king]] ਹੋਵੇ ਜਾਂ ਆਮ ਆਦਮੀ — ਰੱਬ ਦੀ ਨਜ਼ਰ ਵਿੱਚ ਸਾਰੇ ਇੱਕੋ ਜਿਹੇ ਹਨ।',
        en: 'Guru Amar Das Ji taught that all human beings are equal. Whether rich or poor, king or commoner — in the eyes of God everyone is the same.'
      },
      {
        pa: 'ਉਨ੍ਹਾਂ ਨੇ ਇੱਕ ਨਿਯਮ ਬਣਾਇਆ — "[[ਪਹਿਲੇ ਪੰਗਤ ਫਿਰ ਸੰਗਤ|First sit together in the langar, then come to the congregation]]।" ਭਾਵ ਪਹਿਲਾਂ ਸਾਰੇ ਇੱਕੋ [[ਪੰਗਤ|pangat – rows where everyone sits together to eat]] ਵਿੱਚ ਬੈਠ ਕੇ ਲੰਗਰ ਖਾਣ, ਫਿਰ ਮਿਲਣ।',
        en: 'He made a rule — "First sit in the langar together, then come to the congregation." This meant everyone must first sit together in rows to eat, regardless of status.'
      },
      {
        pa: 'ਇੱਕ ਵਾਰ ਇੱਕ ਵੱਡਾ [[ਬਾਦਸ਼ਾਹ|emperor, king]] ਗੁਰੂ ਜੀ ਕੋਲ ਆਇਆ। ਉਸਨੂੰ ਵੀ ਸਾਰਿਆਂ ਦੇ ਨਾਲ ਜ਼ਮੀਨ ਤੇ ਬੈਠ ਕੇ [[ਲੰਗਰ|langar – free community kitchen, free meals for all]] ਖਾਣਾ ਪਿਆ। ਉਸਨੇ ਕਿਹਾ, "ਇੱਥੇ ਸੱਚੀ ਬਰਾਬਰੀ ਹੈ।"',
        en: 'Once a great emperor came to Guru Ji. Even he had to sit on the ground with everyone and eat langar together. He said, "Here there is true equality."'
      }
    ],
    vocab: [
      { word: 'ਬਰਾਬਰ',  wordEn: 'Equal',       meaning: 'ਸਭ ਇੱਕੋ ਜਿਹੇ, ਕੋਈ ਛੋਟਾ ਵੱਡਾ ਨਹੀਂ' },
      { word: 'ਪੰਗਤ',   wordEn: 'Pangat',      meaning: 'ਕਤਾਰ ਵਿੱਚ ਬੈਠ ਕੇ ਭੋਜਨ ਖਾਣਾ' },
      { word: 'ਲੰਗਰ',   wordEn: 'Langar',      meaning: 'ਸਭ ਲਈ ਮੁਫ਼ਤ ਭੋਜਨ' },
      { word: 'ਬਾਦਸ਼ਾਹ', wordEn: 'Emperor',     meaning: 'ਵੱਡਾ ਰਾਜਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਰੱਬ ਦੀ ਨਜ਼ਰ ਵਿੱਚ ਸਾਰੇ ਇਨਸਾਨ ਬਰਾਬਰ ਹਨ।',
    moralEn: 'Moral: In the eyes of God all human beings are equal — no one is higher or lower.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਅਮਰਦਾਸ ਜੀ ਦਾ ਨਿਯਮ ਕੀ ਸੀ?',
        qEn: 'What was Guru Amar Das Ji\'s rule?',
        options: [
          { pa: 'ਪਹਿਲੇ ਪੰਗਤ ਫਿਰ ਸੰਗਤ', en: 'First langar, then congregation' },
          { pa: 'ਪਹਿਲੇ ਅਮੀਰ ਖਾਣ', en: 'Rich people eat first' },
          { pa: 'ਰਾਜਾ ਵੱਖਰਾ ਬੈਠੇ', en: 'King sits separately' }
        ],
        correct: 0
      },
      {
        qPa: 'ਲੰਗਰ ਕੀ ਹੈ?',
        qEn: 'What is Langar?',
        options: [
          { pa: 'ਇੱਕ ਮਹਿੰਗਾ ਰੈਸਟੋਰੈਂਟ', en: 'An expensive restaurant' },
          { pa: 'ਸਭ ਲਈ ਮੁਫ਼ਤ ਭੋਜਨ', en: 'Free food for everyone' },
          { pa: 'ਸਿਰਫ਼ ਰਾਜਿਆਂ ਲਈ ਭੋਜਨ', en: 'Food only for kings' }
        ],
        correct: 1
      }
    ]
  },

  /* 6 ─────────────────────────────────── */
  {
    id: 'g06',
    emoji: '🏛️',
    titlePa: 'ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਸਥਾਪਨਾ',
    titleEn: 'Founding of Amritsar',
    guru: 'ਗੁਰੂ ਰਾਮਦਾਸ ਜੀ',
    guruEn: 'Guru Ram Das Ji',
    age: '5–10', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਰਾਮਦਾਸ ਜੀ ਚੌਥੇ ਗੁਰੂ ਸਨ। ਉਨ੍ਹਾਂ ਨੇ ਇੱਕ ਨਵੇਂ ਸ਼ਹਿਰ ਦੀ ਨੀਂਹ ਰੱਖੀ ਜਿਸਦਾ ਨਾਂ [[ਰਾਮਦਾਸਪੁਰ|Ramdaspura – the city later known as Amritsar]] ਸੀ, ਜੋ ਬਾਅਦ ਵਿੱਚ [[ਅੰਮ੍ਰਿਤਸਰ|Amritsar – City of the Nectar of Immortality]] ਕਹਿਲਾਇਆ।',
        en: 'Guru Ram Das Ji was the fourth Guru. He laid the foundation of a new city called Ramdaspura, which later became known as Amritsar — the City of the Nectar of Immortality.'
      },
      {
        pa: 'ਉਨ੍ਹਾਂ ਨੇ ਇੱਕ ਵੱਡਾ [[ਸਰੋਵਰ|sarovar – sacred pool, holy tank]] ਖੁਦਵਾਇਆ। ਕਿਹਾ ਜਾਂਦਾ ਹੈ ਕਿ ਇਸ ਦੇ ਪਾਣੀ ਵਿੱਚ ਇਸ਼ਨਾਨ ਕਰਨ ਨਾਲ ਮਨ ਅਤੇ ਸਰੀਰ ਦੋਵੇਂ ਸ਼ੁੱਧ ਹੁੰਦੇ ਹਨ।',
        en: 'He had a large sacred pool dug. It is said that bathing in its waters purifies both the mind and body.'
      },
      {
        pa: 'ਅੱਜ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ [[ਦਰਬਾਰ ਸਾਹਿਬ|Darbar Sahib – the Golden Temple, the holiest Sikh shrine]] ਜਾਂ ਸੁਨਹਿਰੀ ਮੰਦਰ ਹੈ ਜੋ ਸਿੱਖਾਂ ਦਾ ਸਭ ਤੋਂ ਪਵਿੱਤਰ ਸਥਾਨ ਹੈ। ਹਰ ਸਾਲ ਲੱਖਾਂ ਲੋਕ ਉੱਥੇ ਜਾਂਦੇ ਹਨ।',
        en: 'Today in Amritsar stands Darbar Sahib — the Golden Temple — the holiest shrine of the Sikhs. Every year millions of people visit this beautiful place.'
      }
    ],
    vocab: [
      { word: 'ਅੰਮ੍ਰਿਤਸਰ',   wordEn: 'Amritsar',      meaning: 'ਅੰਮ੍ਰਿਤ ਦਾ ਸਰੋਵਰ — ਪਵਿੱਤਰ ਸ਼ਹਿਰ' },
      { word: 'ਸਰੋਵਰ',        wordEn: 'Sacred pool',   meaning: 'ਪਵਿੱਤਰ ਤਾਲਾਬ' },
      { word: 'ਦਰਬਾਰ ਸਾਹਿਬ', wordEn: 'Golden Temple', meaning: 'ਸਿੱਖਾਂ ਦਾ ਸਭ ਤੋਂ ਪਵਿੱਤਰ ਸਥਾਨ' },
      { word: 'ਨੀਂਹ',         wordEn: 'Foundation',   meaning: 'ਇਮਾਰਤ ਦਾ ਅਧਾਰ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਮਿਲ ਕੇ ਕੰਮ ਕਰਨ ਨਾਲ ਵੱਡੀਆਂ ਮੰਜ਼ਿਲਾਂ ਹਾਸਲ ਹੁੰਦੀਆਂ ਹਨ।',
    moralEn: 'Moral: Working together we can achieve great things that last for generations.',
    quiz: [
      {
        qPa: 'ਅੰਮ੍ਰਿਤਸਰ ਸ਼ਹਿਰ ਕਿਸ ਗੁਰੂ ਜੀ ਨੇ ਵਸਾਇਆ?',
        qEn: 'Which Guru founded the city of Amritsar?',
        options: [
          { pa: 'ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ', en: 'Guru Nanak Dev Ji' },
          { pa: 'ਗੁਰੂ ਰਾਮਦਾਸ ਜੀ', en: 'Guru Ram Das Ji' },
          { pa: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ', en: 'Guru Gobind Singh Ji' }
        ],
        correct: 1
      },
      {
        qPa: 'ਦਰਬਾਰ ਸਾਹਿਬ ਕੀ ਹੈ?',
        qEn: 'What is Darbar Sahib?',
        options: [
          { pa: 'ਇੱਕ ਸਕੂਲ', en: 'A school' },
          { pa: 'ਸਿੱਖਾਂ ਦਾ ਪਵਿੱਤਰ ਸਥਾਨ', en: 'The holiest Sikh shrine' },
          { pa: 'ਇੱਕ ਬਾਜ਼ਾਰ', en: 'A market' }
        ],
        correct: 1
      }
    ]
  },

  /* 7 ─────────────────────────────────── */
  {
    id: 'g07',
    emoji: '⚔️',
    titlePa: 'ਮੀਰੀ ਅਤੇ ਪੀਰੀ',
    titleEn: 'Miri and Piri',
    guru: 'ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਜੀ',
    guruEn: 'Guru Hargobind Ji',
    age: '6–10', duration: '5 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਜੀ ਛੇਵੇਂ ਗੁਰੂ ਸਨ। ਜਦੋਂ ਉਨ੍ਹਾਂ ਦੇ ਪਿਤਾ ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਨੇ [[ਸ਼ਹਾਦਤ|shaheedi – martyrdom, giving one\'s life for truth]] ਪ੍ਰਾਪਤ ਕੀਤੀ, ਤਾਂ ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਜੀ ਨੇ ਫ਼ੈਸਲਾ ਕੀਤਾ ਕਿ ਹੁਣ ਸਿੱਖਾਂ ਨੂੰ ਸੰਤ ਅਤੇ ਸਿਪਾਹੀ ਦੋਵੇਂ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।',
        en: 'Guru Hargobind Ji was the sixth Guru. When his father Guru Arjan Dev Ji achieved martyrdom, Guru Hargobind Ji decided that Sikhs must now be both saints and soldiers.'
      },
      {
        pa: 'ਉਨ੍ਹਾਂ ਨੇ ਦੋ [[ਤਲਵਾਰਾਂ|swords]] ਪਹਿਨੀਆਂ — ਇੱਕ [[ਮੀਰੀ|Miri – the sword of worldly power, standing up for justice]] ਅਤੇ ਇੱਕ [[ਪੀਰੀ|Piri – the sword of spiritual power, devotion to God]] । ਮੀਰੀ ਮਤਲਬ ਦੁਨੀਆਵੀ ਤਾਕਤ ਅਤੇ ਪੀਰੀ ਮਤਲਬ ਰੂਹਾਨੀ ਤਾਕਤ।',
        en: 'He wore two swords — one called Miri (worldly power, standing up for justice) and one called Piri (spiritual power, devotion to God). Together they represent the balance of worldly life and spiritual life.'
      },
      {
        pa: 'ਗੁਰੂ ਜੀ ਨੇ ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ [[ਅਕਾਲ ਤਖ਼ਤ|Akal Takht – the Throne of the Timeless God, centre of Sikh temporal authority]] ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ। ਉਹ ਸਿੱਖਿਆ ਦਿੰਦੇ ਸਨ — ਜ਼ੁਲਮ ਦੇ ਵਿਰੁੱਧ ਖੜ੍ਹੇ ਹੋਣਾ ਧਰਮ ਹੈ।',
        en: 'Guru Ji established the Akal Takht in Amritsar. He taught — standing up against oppression and injustice is a religious duty.'
      }
    ],
    vocab: [
      { word: 'ਮੀਰੀ',      wordEn: 'Miri',        meaning: 'ਦੁਨੀਆਵੀ ਤਾਕਤ — ਜ਼ੁਲਮ ਦਾ ਟਾਕਰਾ' },
      { word: 'ਪੀਰੀ',      wordEn: 'Piri',        meaning: 'ਰੂਹਾਨੀ ਤਾਕਤ — ਰੱਬ ਦੀ ਭਗਤੀ' },
      { word: 'ਸ਼ਹਾਦਤ',   wordEn: 'Martyrdom',   meaning: 'ਸੱਚ ਲਈ ਆਪਣੀ ਜ਼ਿੰਦਗੀ ਦੇਣਾ' },
      { word: 'ਅਕਾਲ ਤਖ਼ਤ', wordEn: 'Akal Takht', meaning: 'ਸਿੱਖਾਂ ਦੀ ਸਰਵਉੱਚ ਸੰਸਥਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਜ਼ੁਲਮ ਦੇ ਵਿਰੁੱਧ ਖੜ੍ਹੇ ਹੋਣਾ ਅਤੇ ਰੱਬ ਨੂੰ ਯਾਦ ਰੱਖਣਾ — ਦੋਵੇਂ ਜ਼ਰੂਰੀ ਹਨ।',
    moralEn: 'Moral: Standing against injustice and remembering God — both are equally important in life.',
    quiz: [
      {
        qPa: 'ਮੀਰੀ ਅਤੇ ਪੀਰੀ ਕੀ ਦਰਸਾਉਂਦੇ ਹਨ?',
        qEn: 'What do Miri and Piri represent?',
        options: [
          { pa: 'ਦੋ ਨਦੀਆਂ', en: 'Two rivers' },
          { pa: 'ਦੁਨੀਆਵੀ ਅਤੇ ਰੂਹਾਨੀ ਤਾਕਤ', en: 'Worldly and spiritual power' },
          { pa: 'ਦੋ ਸ਼ਹਿਰ', en: 'Two cities' }
        ],
        correct: 1
      },
      {
        qPa: 'ਅਕਾਲ ਤਖ਼ਤ ਕਿੱਥੇ ਹੈ?',
        qEn: 'Where is the Akal Takht?',
        options: [
          { pa: 'ਦਿੱਲੀ ਵਿੱਚ', en: 'In Delhi' },
          { pa: 'ਅੰਮ੍ਰਿਤਸਰ ਵਿੱਚ', en: 'In Amritsar' },
          { pa: 'ਲਾਹੌਰ ਵਿੱਚ', en: 'In Lahore' }
        ],
        correct: 1
      }
    ]
  },

  /* 8 ─────────────────────────────────── */
  {
    id: 'g08',
    emoji: '🦅',
    titlePa: 'ਕੁਰਬਾਨੀ ਦੇ ਪਿਤਾ',
    titleEn: 'Father of Sacrifice',
    guru: 'ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ',
    guruEn: 'Guru Tegh Bahadur Ji',
    age: '7–10', duration: '5 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ ਨੌਵੇਂ ਗੁਰੂ ਸਨ। ਉਨ੍ਹਾਂ ਦਾ ਨਾਂ ਉਨ੍ਹਾਂ ਦੀ [[ਬਹਾਦਰੀ|bravery, courage]] ਦੱਸਦਾ ਹੈ — "ਤੇਗ਼" ਮਤਲਬ ਤਲਵਾਰ ਅਤੇ "ਬਹਾਦਰ" ਮਤਲਬ ਬਹਾਦਰ।',
        en: 'Guru Tegh Bahadur Ji was the ninth Guru. His very name tells of his bravery — "Tegh" means sword and "Bahadur" means brave.'
      },
      {
        pa: 'ਉਸ ਸਮੇਂ [[ਕਸ਼ਮੀਰੀ ਪੰਡਿਤਾਂ|Kashmiri Pandits – Hindu scholars and priests from Kashmir]] ਨੂੰ ਜ਼ਬਰਦਸਤੀ ਧਰਮ ਬਦਲਣ ਲਈ ਮਜਬੂਰ ਕੀਤਾ ਜਾ ਰਿਹਾ ਸੀ। ਉਹ ਗੁਰੂ ਜੀ ਕੋਲ ਮਦਦ ਲਈ ਆਏ। ਗੁਰੂ ਜੀ ਨੇ [[ਹਿੰਮਤ|courage, bravery]] ਨਾਲ ਉਨ੍ਹਾਂ ਦੀ ਰੱਖਿਆ ਕਰਨ ਦਾ ਫ਼ੈਸਲਾ ਕੀਤਾ।',
        en: 'At that time the Kashmiri Pandits were being forced to change their religion. They came to Guru Ji for help. Guru Ji bravely decided to protect their right to their faith.'
      },
      {
        pa: 'ਗੁਰੂ ਜੀ ਨੇ ਕਿਹਾ — "ਦੂਜੇ ਦੇ [[ਧਰਮ|faith, religion]] ਦੀ ਰੱਖਿਆ ਕਰਨਾ ਸਾਡਾ ਫ਼ਰਜ਼ ਹੈ।" ਉਨ੍ਹਾਂ ਦੀ [[ਕੁਰਬਾਨੀ|sacrifice, selfless giving]] ਨੂੰ ਯਾਦ ਕਰਦੇ ਹੋਏ ਉਨ੍ਹਾਂ ਨੂੰ "ਹਿੰਦ ਦੀ ਚਾਦਰ" ਕਿਹਾ ਜਾਂਦਾ ਹੈ ਭਾਵ ਭਾਰਤ ਦੀ ਰੱਖਿਆ ਕਰਨ ਵਾਲੇ।',
        en: 'Guru Ji said — "It is our duty to protect the faith of others." For his great sacrifice, he is remembered as "Hind di Chadar" — the Protector of India.'
      }
    ],
    vocab: [
      { word: 'ਬਹਾਦਰੀ',    wordEn: 'Bravery',    meaning: 'ਡਰ ਤੋਂ ਬਿਨਾ ਸੱਚ ਤੇ ਖੜ੍ਹੇ ਹੋਣਾ' },
      { word: 'ਕੁਰਬਾਨੀ',  wordEn: 'Sacrifice',  meaning: 'ਦੂਜਿਆਂ ਲਈ ਆਪਣਾ ਸਭ ਕੁਝ ਦੇ ਦੇਣਾ' },
      { word: 'ਧਰਮ',       wordEn: 'Faith',      meaning: 'ਰੱਬ ਵਿੱਚ ਵਿਸ਼ਵਾਸ ਅਤੇ ਧਾਰਮਿਕ ਅਕੀਦਾ' },
      { word: 'ਹਿੰਮਤ',     wordEn: 'Courage',    meaning: 'ਡਰ ਦੇ ਬਾਵਜੂਦ ਸਹੀ ਕੰਮ ਕਰਨ ਦੀ ਤਾਕਤ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਦੂਜਿਆਂ ਦੀ ਰੱਖਿਆ ਲਈ ਖੜ੍ਹੇ ਹੋਣਾ ਸੱਚੀ ਬਹਾਦਰੀ ਹੈ।',
    moralEn: 'Moral: Standing up to protect others — even at great personal cost — is true bravery.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਤੇਗ਼ ਬਹਾਦਰ ਜੀ ਨੂੰ ਕੀ ਕਿਹਾ ਜਾਂਦਾ ਹੈ?',
        qEn: 'What is Guru Tegh Bahadur Ji called?',
        options: [
          { pa: 'ਹਿੰਦ ਦੀ ਚਾਦਰ', en: 'Protector of India' },
          { pa: 'ਪੰਜਾਬ ਦਾ ਰਾਜਾ', en: 'King of Punjab' },
          { pa: 'ਮਹਾਨ ਵਪਾਰੀ', en: 'Great merchant' }
        ],
        correct: 0
      },
      {
        qPa: 'ਗੁਰੂ ਜੀ ਨੇ ਕਿਸਦੀ ਰੱਖਿਆ ਕੀਤੀ?',
        qEn: 'Whose protection did Guru Ji stand up for?',
        options: [
          { pa: 'ਕਸ਼ਮੀਰੀ ਪੰਡਿਤਾਂ ਦੀ', en: 'Kashmiri Pandits' },
          { pa: 'ਵਪਾਰੀਆਂ ਦੀ', en: 'Merchants' },
          { pa: 'ਰਾਜਿਆਂ ਦੀ', en: 'Kings' }
        ],
        correct: 0
      }
    ]
  },

  /* 9 ─────────────────────────────────── */
  {
    id: 'g09',
    emoji: '🦁',
    titlePa: 'ਖਾਲਸਾ ਦੀ ਸਾਜਨਾ',
    titleEn: 'Creation of the Khalsa',
    guru: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ',
    guruEn: 'Guru Gobind Singh Ji',
    age: '6–10', duration: '6 min',
    paragraphs: [
      {
        pa: 'ਸੰਨ 1699 ਵਿੱਚ [[ਵਿਸਾਖੀ|Vaisakhi – the harvest festival, also the day Khalsa was born]] ਵਾਲੇ ਦਿਨ ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਨੇ ਆਨੰਦਪੁਰ ਸਾਹਿਬ ਵਿੱਚ ਇੱਕ ਵੱਡੀ ਸੰਗਤ ਇਕੱਠੀ ਕੀਤੀ। ਉਨ੍ਹਾਂ ਨੇ ਹੱਥ ਵਿੱਚ ਤਲਵਾਰ ਫੜ ਕੇ ਪੁੱਛਿਆ, "ਕੋਈ ਹੈ ਜੋ ਸੱਚ ਲਈ ਆਪਣਾ ਸਿਰ ਦੇਣ ਨੂੰ ਤਿਆਰ ਹੈ?"',
        en: 'In the year 1699 on Vaisakhi day, Guru Gobind Singh Ji gathered a great congregation at Anandpur Sahib. Holding his sword he asked, "Is there anyone ready to give their head for truth?"'
      },
      {
        pa: 'ਇੱਕ-ਇੱਕ ਕਰਕੇ [[ਪੰਜ ਪਿਆਰੇ|Panj Pyare – the Five Beloved Ones, the first five Khalsa members]] ਅੱਗੇ ਆਏ। ਗੁਰੂ ਜੀ ਨੇ ਉਨ੍ਹਾਂ ਸਭ ਨੂੰ [[ਅੰਮ੍ਰਿਤ|Amrit – the nectar of immortality, Sikh baptismal water]] ਛਕਾਇਆ ਅਤੇ ਖਾਲਸੇ ਦੀ ਸਥਾਪਨਾ ਕੀਤੀ।',
        en: 'One by one the Panj Pyare — the Five Beloved Ones — stepped forward. Guru Ji gave them Amrit and established the Khalsa Panth.'
      },
      {
        pa: 'ਗੁਰੂ ਜੀ ਨੇ ਖਾਲਸੇ ਨੂੰ ਪੰਜ ਕਕਾਰ ਦਿੱਤੇ — ਕੇਸ, ਕੰਘਾ, ਕੜਾ, ਕਿਰਪਾਨ ਅਤੇ ਕਛਹਿਰਾ। ਹਰ ਇੱਕ ਦਾ ਆਪਣਾ [[ਮਹੱਤਵ|importance, significance]] ਹੈ। ਖਾਲਸੇ ਦਾ ਅਰਥ ਹੈ — ਸ਼ੁੱਧ ਅਤੇ ਬਹਾਦਰ।',
        en: 'Guru Ji gave the Khalsa the Five Kakaars — uncut hair (Kes), comb (Kangha), steel bracelet (Kara), small sword (Kirpan), and undergarment (Kachhehra). Each has its own importance. Khalsa means — pure and brave.'
      }
    ],
    vocab: [
      { word: 'ਵਿਸਾਖੀ',    wordEn: 'Vaisakhi',    meaning: 'ਵਾਢੀ ਦਾ ਤਿਉਹਾਰ ਅਤੇ ਖਾਲਸੇ ਦਾ ਜਨਮਦਿਨ' },
      { word: 'ਪੰਜ ਪਿਆਰੇ', wordEn: 'Panj Pyare',  meaning: 'ਪਹਿਲੇ ਪੰਜ ਖਾਲਸੇ ਜਿਨ੍ਹਾਂ ਨੇ ਸਿਰ ਦਿੱਤਾ' },
      { word: 'ਅੰਮ੍ਰਿਤ',   wordEn: 'Amrit',       meaning: 'ਪਵਿੱਤਰ ਜਲ ਜੋ ਖਾਲਸੇ ਨੂੰ ਛਕਾਇਆ ਜਾਂਦਾ ਹੈ' },
      { word: 'ਖਾਲਸਾ',     wordEn: 'Khalsa',      meaning: 'ਸ਼ੁੱਧ ਅਤੇ ਬਹਾਦਰ — ਗੁਰੂ ਜੀ ਦੇ ਚੇਲੇ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਸੱਚ ਅਤੇ ਇਨਸਾਫ਼ ਲਈ ਬਹਾਦਰੀ ਨਾਲ ਖੜ੍ਹੇ ਹੋਵੋ।',
    moralEn: 'Moral: Stand bravely for truth and justice — that is the spirit of the Khalsa.',
    quiz: [
      {
        qPa: 'ਖਾਲਸੇ ਦੀ ਸਾਜਨਾ ਕਿਸ ਦਿਨ ਹੋਈ?',
        qEn: 'On which day was the Khalsa created?',
        options: [
          { pa: 'ਦੀਵਾਲੀ', en: 'Diwali' },
          { pa: 'ਵਿਸਾਖੀ', en: 'Vaisakhi' },
          { pa: 'ਲੋਹੜੀ', en: 'Lohri' }
        ],
        correct: 1
      },
      {
        qPa: 'ਪੰਜ ਪਿਆਰੇ ਕੌਣ ਸਨ?',
        qEn: 'Who were the Panj Pyare?',
        options: [
          { pa: 'ਪੰਜ ਰਾਜੇ', en: 'Five kings' },
          { pa: 'ਪਹਿਲੇ ਪੰਜ ਖਾਲਸੇ', en: 'The first five Khalsa members' },
          { pa: 'ਪੰਜ ਵਪਾਰੀ', en: 'Five merchants' }
        ],
        correct: 1
      }
    ]
  },

  /* 10 ─────────────────────────────────── */
  {
    id: 'g10',
    emoji: '👦',
    titlePa: 'ਚਾਰ ਸਾਹਿਬਜ਼ਾਦੇ',
    titleEn: 'The Four Sahibzade',
    guru: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ',
    guruEn: 'Guru Gobind Singh Ji',
    age: '7–10', duration: '6 min',
    paragraphs: [
      {
        pa: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਚਾਰ [[ਸਾਹਿਬਜ਼ਾਦੇ|Sahibzade – the four sons of Guru Gobind Singh Ji]] ਸਨ — ਬਾਬਾ ਅਜੀਤ ਸਿੰਘ ਜੀ, ਬਾਬਾ ਜੁਝਾਰ ਸਿੰਘ ਜੀ, ਬਾਬਾ ਜ਼ੋਰਾਵਰ ਸਿੰਘ ਜੀ ਅਤੇ ਬਾਬਾ ਫ਼ਤਹਿ ਸਿੰਘ ਜੀ। ਇਹ ਸਾਰੇ ਬਹਾਦਰ ਅਤੇ ਨਿਡਰ ਸਨ।',
        en: 'Guru Gobind Singh Ji had four sons — Baba Ajit Singh Ji, Baba Jujhar Singh Ji, Baba Zorawar Singh Ji, and Baba Fateh Singh Ji. All four were brave and fearless.'
      },
      {
        pa: 'ਵੱਡੇ ਦੋ ਸਾਹਿਬਜ਼ਾਦੇ ਚਮਕੌਰ ਦੀ [[ਜੰਗ|battle, war]] ਵਿੱਚ [[ਸ਼ਹੀਦ|shaheed – martyr, one who gives their life for truth]] ਹੋ ਗਏ। ਛੋਟੇ ਦੋ ਸਾਹਿਬਜ਼ਾਦੇ — ਜ਼ੋਰਾਵਰ ਸਿੰਘ (9 ਸਾਲ) ਅਤੇ ਫ਼ਤਹਿ ਸਿੰਘ (7 ਸਾਲ) — ਨੂੰ ਸਰਹੰਦ ਵਿੱਚ ਕੈਦ ਕੀਤਾ ਗਿਆ।',
        en: 'The two older sons became martyrs in the Battle of Chamkaur. The two younger sons — Zorawar Singh (aged 9) and Fateh Singh (aged 7) — were taken prisoner at Sirhind.'
      },
      {
        pa: 'ਜ਼ਾਲਮਾਂ ਨੇ ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਨੂੰ ਕਿਹਾ, "ਧਰਮ ਛੱਡ ਦੇਵੋ।" ਪਰ ਉਨ੍ਹਾਂ ਨੇ ਬਿਲਕੁਲ ਨਹੀਂ ਮੰਨਿਆ। ਇਹ ਛੋਟੇ ਬੱਚੇ ਇੰਨੀ ਵੱਡੀ [[ਹਿੰਮਤ|courage, bravery]] ਦਿਖਾ ਕੇ ਸਦਾ ਲਈ ਇਤਿਹਾਸ ਵਿੱਚ ਅਮਰ ਹੋ ਗਏ।',
        en: 'The oppressors told the young Sahibzade "Give up your faith." But they refused completely. These young children showed such incredible courage that they became immortal in history forever.'
      }
    ],
    vocab: [
      { word: 'ਸਾਹਿਬਜ਼ਾਦੇ', wordEn: 'Sahibzade',  meaning: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਚਾਰ ਪੁੱਤਰ' },
      { word: 'ਜੰਗ',         wordEn: 'Battle',     meaning: 'ਲੜਾਈ' },
      { word: 'ਸ਼ਹੀਦ',       wordEn: 'Martyr',     meaning: 'ਸੱਚ ਲਈ ਜ਼ਿੰਦਗੀ ਕੁਰਬਾਨ ਕਰਨ ਵਾਲਾ' },
      { word: 'ਹਿੰਮਤ',       wordEn: 'Courage',    meaning: 'ਡਰ ਨਾ ਮੰਨਣਾ, ਸੱਚ ਤੇ ਡਟੇ ਰਹਿਣਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਸੱਚ ਅਤੇ ਧਰਮ ਤੇ ਡਟੇ ਰਹੋ, ਭਾਵੇਂ ਕਿੰਨੀ ਵੀ ਮੁਸ਼ਕਲ ਆਵੇ।',
    moralEn: 'Moral: Stand firm in truth and faith — no matter how great the difficulty or challenge.',
    quiz: [
      {
        qPa: 'ਗੁਰੂ ਗੋਬਿੰਦ ਸਿੰਘ ਜੀ ਦੇ ਕਿੰਨੇ ਪੁੱਤਰ ਸਨ?',
        qEn: 'How many sons did Guru Gobind Singh Ji have?',
        options: [
          { pa: 'ਦੋ', en: 'Two' },
          { pa: 'ਤਿੰਨ', en: 'Three' },
          { pa: 'ਚਾਰ', en: 'Four' }
        ],
        correct: 2
      },
      {
        qPa: 'ਛੋਟੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਨੇ ਕੀ ਕੀਤਾ?',
        qEn: 'What did the younger Sahibzade do?',
        options: [
          { pa: 'ਧਰਮ ਛੱਡ ਦਿੱਤਾ', en: 'Gave up their faith' },
          { pa: 'ਡਰ ਕੇ ਭੱਜ ਗਏ', en: 'Ran away in fear' },
          { pa: 'ਡਟ ਕੇ ਧਰਮ ਤੇ ਕਾਇਮ ਰਹੇ', en: 'Stood firm in their faith' }
        ],
        correct: 2
      }
    ]
  }

]; // end guruStories
