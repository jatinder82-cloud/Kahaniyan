/* ═══════════════════════════════════════
   stories-panchtantra.js — Moral & Panchtantra Stories
   ═══════════════════════════════════════ */

const panchtantraStories = [

  {
    id: 'p01',
    emoji: '💰',
    titlePa: 'ਸੱਚ ਦਾ ਸੁਨਹਿਰਾ ਖਜ਼ਾਨਾ',
    titleEn: 'The Golden Treasure of Truth',
    cat: 'panchtantra', accent: '#7B2D8B',
    age: '5–9', duration: '5 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਦੋ ਭਰਾ ਰਹਿੰਦੇ ਸਨ — ਇੱਕ [[ਇਮਾਨਦਾਰ|honest, truthful]] ਰਾਮੂ ਅਤੇ ਇੱਕ [[ਝੂਠਾ|dishonest, liar]] ਸ਼ਾਮੂ। ਰਾਮੂ ਹਮੇਸ਼ਾ ਸੱਚ ਬੋਲਦਾ ਅਤੇ ਮਿਹਨਤ ਕਰਦਾ ਸੀ। ਸ਼ਾਮੂ ਝੂਠ ਬੋਲ ਕੇ ਆਸਾਨ ਰਾਹ ਲੱਭਦਾ ਸੀ।',
        en: 'In a village lived two brothers — honest Ramu and dishonest Shamu. Ramu always spoke the truth and worked hard. Shamu looked for easy shortcuts by telling lies.'
      },
      {
        pa: 'ਇੱਕ ਦਿਨ ਦੋਵਾਂ ਨੂੰ ਜੰਗਲ ਵਿੱਚ ਇੱਕ [[ਖਜ਼ਾਨਾ|treasure]] ਮਿਲਿਆ। ਸ਼ਾਮੂ ਨੇ [[ਝੂਠ|lie]] ਬੋਲ ਕੇ ਸਾਰਾ ਖਜ਼ਾਨਾ ਆਪਣੇ ਕੋਲ ਰੱਖ ਲਿਆ। ਰਾਮੂ ਚੁੱਪ ਰਿਹਾ।',
        en: 'One day both brothers found a treasure in the forest. Shamu lied and kept all the treasure for himself. Ramu stayed quiet and said nothing.'
      },
      {
        pa: 'ਪਰ ਝੂਠ ਦਾ ਖਜ਼ਾਨਾ ਟਿਕਿਆ ਨਹੀਂ — ਸ਼ਾਮੂ ਦਾ ਸੋਨਾ ਚੋਰੀ ਹੋ ਗਿਆ। ਰਾਮੂ ਨੇ ਆਪਣੀ [[ਮਿਹਨਤ|hard work]] ਨਾਲ ਵਧੀਆ ਜ਼ਿੰਦਗੀ ਬਣਾਈ। ਸੱਚ ਅਤੇ ਇਮਾਨਦਾਰੀ ਹੀ ਅਸਲ ਖਜ਼ਾਨਾ ਹੈ।',
        en: 'But a treasure built on lies did not last — Shamu\'s gold was stolen. Ramu built a good life through his honest hard work. Truth and honesty are the real treasure.'
      }
    ],
    vocab: [
      { word: 'ਇਮਾਨਦਾਰ', wordEn: 'Honest',    meaning: 'ਸੱਚ ਬੋਲਣ ਅਤੇ ਸਹੀ ਕੰਮ ਕਰਨ ਵਾਲਾ' },
      { word: 'ਖਜ਼ਾਨਾ',   wordEn: 'Treasure',  meaning: 'ਕੀਮਤੀ ਚੀਜ਼ਾਂ' },
      { word: 'ਝੂਠ',      wordEn: 'Lie',       meaning: 'ਸੱਚ ਦੇ ਉਲਟ ਗੱਲ' },
      { word: 'ਮਿਹਨਤ',   wordEn: 'Hard work', meaning: 'ਲਗਨ ਨਾਲ ਕੀਤਾ ਕੰਮ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਸੱਚ ਅਤੇ ਇਮਾਨਦਾਰੀ ਹੀ ਜ਼ਿੰਦਗੀ ਦਾ ਅਸਲ ਖਜ਼ਾਨਾ ਹੈ।',
    moralEn: 'Moral: Truth and honesty are the greatest treasures in life — more valuable than any gold.',
    quiz: [
      {
        qPa: 'ਰਾਮੂ ਅਤੇ ਸ਼ਾਮੂ ਵਿੱਚੋਂ ਕੌਣ ਇਮਾਨਦਾਰ ਸੀ?',
        qEn: 'Between Ramu and Shamu, who was honest?',
        options: [
          { pa: 'ਸ਼ਾਮੂ', en: 'Shamu' },
          { pa: 'ਰਾਮੂ', en: 'Ramu' },
          { pa: 'ਦੋਵੇਂ', en: 'Both' }
        ],
        correct: 1
      },
      {
        qPa: 'ਅਸਲ ਖਜ਼ਾਨਾ ਕੀ ਹੈ?',
        qEn: 'What is the real treasure?',
        options: [
          { pa: 'ਸੋਨਾ ਅਤੇ ਚਾਂਦੀ', en: 'Gold and silver' },
          { pa: 'ਸੱਚ ਅਤੇ ਇਮਾਨਦਾਰੀ', en: 'Truth and honesty' },
          { pa: 'ਵੱਡਾ ਘਰ', en: 'A big house' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'p02',
    emoji: '🐑',
    titlePa: 'ਝੂਠਾ ਚਰਵਾਹਾ',
    titleEn: 'The Lying Shepherd',
    cat: 'panchtantra', accent: '#7B2D8B',
    age: '5–9', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਪਿੰਡ ਵਿੱਚ ਇੱਕ [[ਚਰਵਾਹਾ|shepherd, one who tends sheep]] ਮੁੰਡਾ ਰੋਜ਼ ਪਹਾੜ ਤੇ [[ਭੇਡਾਂ|sheep]] ਚਰਾਉਂਦਾ ਸੀ। ਉਸਨੂੰ ਇਕੱਲੇਪਣ ਵਿੱਚ ਬੋਰੀਅਤ ਮਹਿਸੂਸ ਹੁੰਦੀ ਸੀ।',
        en: 'In a village, a shepherd boy grazed his sheep on the hill every day. He felt very bored and lonely up on the hill alone.'
      },
      {
        pa: 'ਉਸਨੇ ਸ਼ਰਾਰਤ ਵਿੱਚ [[ਰੌਲਾ|shout, noise]] ਪਾਇਆ — "ਬਘਿਆੜ ਆਇਆ! ਬਘਿਆੜ ਆਇਆ!" ਪਿੰਡ ਦੇ ਲੋਕ ਭੱਜ ਕੇ ਆਏ ਪਰ [[ਬਘਿਆੜ|wolf]] ਕੋਈ ਨਹੀਂ ਸੀ। ਮੁੰਡਾ ਹੱਸਿਆ। ਉਸਨੇ ਕਈ ਵਾਰ ਇਹੀ ਕੀਤਾ।',
        en: 'For fun he shouted — "Wolf! Wolf!" The villagers ran up but there was no wolf. The boy laughed. He did this many times.'
      },
      {
        pa: 'ਇੱਕ ਦਿਨ ਸੱਚਮੁੱਚ [[ਬਘਿਆੜ|wolf]] ਆ ਗਿਆ। ਮੁੰਡੇ ਨੇ ਰੌਲਾ ਪਾਇਆ ਪਰ ਕੋਈ ਨਹੀਂ ਆਇਆ — ਕਿਉਂਕਿ ਕਿਸੇ ਨੇ ਉਸਤੇ [[ਭਰੋਸਾ|trust, belief]] ਨਹੀਂ ਕੀਤਾ। ਝੂਠ ਬੋਲਣ ਵਾਲੇ ਦਾ ਭਰੋਸਾ ਗੁੰਮ ਜਾਂਦਾ ਹੈ।',
        en: 'One day a real wolf came. The boy shouted but nobody came — because nobody trusted him anymore. A liar loses everyone\'s trust.'
      }
    ],
    vocab: [
      { word: 'ਚਰਵਾਹਾ',  wordEn: 'Shepherd', meaning: 'ਭੇਡਾਂ ਚਰਾਉਣ ਵਾਲਾ' },
      { word: 'ਬਘਿਆੜ',  wordEn: 'Wolf',      meaning: 'ਕੁੱਤੇ ਵਰਗਾ ਜੰਗਲੀ ਜਾਨਵਰ' },
      { word: 'ਭਰੋਸਾ',   wordEn: 'Trust',     meaning: 'ਕਿਸੇ ਤੇ ਯਕੀਨ ਕਰਨਾ' },
      { word: 'ਸ਼ਰਾਰਤ',  wordEn: 'Mischief',  meaning: 'ਗ਼ਲਤ ਮਨਸ਼ੇ ਨਾਲ ਕੀਤੀ ਖੇਡ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਝੂਠ ਬੋਲਣ ਵਾਲੇ ਦਾ ਭਰੋਸਾ ਟੁੱਟ ਜਾਂਦਾ ਹੈ। ਹਮੇਸ਼ਾ ਸੱਚ ਬੋਲੋ।',
    moralEn: 'Moral: A liar loses everyone\'s trust. Always tell the truth — even when it is hard.',
    quiz: [
      {
        qPa: 'ਜਦੋਂ ਸੱਚਮੁੱਚ ਬਘਿਆੜ ਆਇਆ ਤਾਂ ਕੀ ਹੋਇਆ?',
        qEn: 'What happened when the wolf really came?',
        options: [
          { pa: 'ਸਾਰੇ ਲੋਕ ਆਏ', en: 'Everyone came to help' },
          { pa: 'ਕੋਈ ਨਹੀਂ ਆਇਆ', en: 'Nobody came' },
          { pa: 'ਬਘਿਆੜ ਭੱਜ ਗਿਆ', en: 'The wolf ran away' }
        ],
        correct: 1
      },
      {
        qPa: 'ਮੁੰਡੇ ਨੇ ਝੂਠ ਕਿਉਂ ਬੋਲਿਆ?',
        qEn: 'Why did the boy lie?',
        options: [
          { pa: 'ਡਰ ਗਿਆ ਸੀ', en: 'He was scared' },
          { pa: 'ਸ਼ਰਾਰਤ ਵਿੱਚ', en: 'Out of mischief and boredom' },
          { pa: 'ਮਦਦ ਮੰਗਣੀ ਸੀ', en: 'He needed real help' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'p03',
    emoji: '🏹',
    titlePa: 'ਸਾਂਝ ਵਿੱਚ ਤਾਕਤ',
    titleEn: 'Strength in Unity',
    cat: 'panchtantra', accent: '#7B2D8B',
    age: '5–9', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਕਿਸਾਨ ਦੇ ਚਾਰ [[ਪੁੱਤਰ|sons]] ਸਨ ਜੋ ਹਮੇਸ਼ਾ [[ਲੜਦੇ|fighting, quarrelling]] ਰਹਿੰਦੇ ਸਨ। ਕਿਸਾਨ ਬਹੁਤ ਚਿੰਤਤ ਸੀ। ਇੱਕ ਦਿਨ ਉਸਨੇ ਚਾਰਾਂ ਨੂੰ ਬੁਲਾਇਆ।',
        en: 'A farmer had four sons who were always quarrelling with each other. The farmer was very worried. One day he called all four of them together.'
      },
      {
        pa: 'ਉਸਨੇ ਇੱਕ-ਇੱਕ [[ਸੋਟੀ|stick]] ਦਿੱਤੀ ਅਤੇ ਕਿਹਾ ਤੋੜੋ। ਸਾਰਿਆਂ ਨੇ ਆਸਾਨੀ ਨਾਲ ਤੋੜ ਦਿੱਤੀ। ਫਿਰ ਉਸਨੇ ਚਾਰ ਸੋਟੀਆਂ ਦਾ [[ਬੰਡਲ|bundle, tied together]] ਦਿੱਤਾ — ਕੋਈ ਨਾ ਤੋੜ ਸਕਿਆ।',
        en: 'He gave each son one stick and asked them to break it. Each broke his stick easily. Then he gave them a bundle of four sticks tied together — nobody could break it.'
      },
      {
        pa: 'ਕਿਸਾਨ ਨੇ ਕਿਹਾ, "ਇੱਕ-ਇੱਕ ਸੋਟੀ ਵਾਂਗੂੰ ਤੁਸੀਂ ਵੱਖਰੇ-ਵੱਖਰੇ [[ਕਮਜ਼ੋਰ|weak]] ਹੋ, ਪਰ [[ਇੱਕਠੇ|together, united]] ਰਹੋ ਤਾਂ ਕੋਈ ਨਹੀਂ ਤੋੜ ਸਕਦਾ।" ਭਰਾਵਾਂ ਨੂੰ ਸਮਝ ਆ ਗਈ।',
        en: 'The farmer said, "Like the single sticks you are weak alone, but together nobody can break you." The brothers finally understood.'
      }
    ],
    vocab: [
      { word: 'ਸੋਟੀ',     wordEn: 'Stick',    meaning: 'ਲੱਕੜ ਦੀ ਡੰਡੀ' },
      { word: 'ਬੰਡਲ',     wordEn: 'Bundle',   meaning: 'ਇੱਕਠੇ ਬੰਨ੍ਹੀਆਂ ਚੀਜ਼ਾਂ' },
      { word: 'ਇੱਕਠੇ',    wordEn: 'Together', meaning: 'ਸਾਂਝੇ ਤੌਰ ਤੇ, ਮਿਲ ਕੇ' },
      { word: 'ਕਮਜ਼ੋਰ',  wordEn: 'Weak',     meaning: 'ਤਾਕਤ ਦੀ ਘਾਟ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਇੱਕਜੁੱਟ ਰਹੋ — ਏਕਤਾ ਵਿੱਚ ਹੀ ਤਾਕਤ ਹੈ।',
    moralEn: 'Moral: Stay united — there is great strength when you work and stand together.',
    quiz: [
      {
        qPa: 'ਕਿਸਾਨ ਨੇ ਕੀ ਸਿੱਖਿਆ ਦਿੱਤੀ?',
        qEn: 'What lesson did the farmer give?',
        options: [
          { pa: 'ਸੋਟੀਆਂ ਕਿਵੇਂ ਤੋੜਨੀਆਂ ਹਨ', en: 'How to break sticks' },
          { pa: 'ਇੱਕਜੁੱਟ ਰਹਿਣ ਦੀ ਤਾਕਤ', en: 'The strength of staying united' },
          { pa: 'ਖੇਤੀ ਕਿਵੇਂ ਕਰਨੀ ਹੈ', en: 'How to farm' }
        ],
        correct: 1
      },
      {
        qPa: 'ਬੰਡਲ ਵਾਲੀਆਂ ਸੋਟੀਆਂ ਕੋਈ ਕਿਉਂ ਨਾ ਤੋੜ ਸਕਿਆ?',
        qEn: 'Why could nobody break the bundle of sticks?',
        options: [
          { pa: 'ਬਹੁਤ ਮੋਟੀਆਂ ਸਨ', en: 'They were too thick' },
          { pa: 'ਏਕਤਾ ਵਿੱਚ ਤਾਕਤ ਸੀ', en: 'There is strength in unity' },
          { pa: 'ਗਿੱਲੀਆਂ ਸਨ', en: 'They were wet' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'p04',
    emoji: '🦅',
    titlePa: 'ਮਿਹਨਤ ਦਾ ਫਲ',
    titleEn: 'The Fruit of Hard Work',
    cat: 'moral', accent: '#2980B9',
    age: '5–9', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਬੁੱਢੇ [[ਕਿਸਾਨ|farmer]] ਦੇ ਤਿੰਨ ਪੁੱਤਰ ਸਨ ਜੋ ਬਹੁਤ [[ਆਲਸੀ|lazy]] ਸਨ। ਜਦੋਂ ਕਿਸਾਨ [[ਬਿਮਾਰ|sick, ill]] ਹੋਇਆ ਤਾਂ ਉਸਨੇ ਕਿਹਾ, "ਮੇਰੇ ਖੇਤ ਵਿੱਚ ਇੱਕ ਵੱਡਾ ਖਜ਼ਾਨਾ ਦੱਬਿਆ ਹੋਇਆ ਹੈ।"',
        en: 'An old farmer had three very lazy sons. When the farmer fell sick he said to them, "There is a great treasure buried somewhere in my field."'
      },
      {
        pa: 'ਤਿੰਨੇ ਪੁੱਤਰ [[ਉਤਸ਼ਾਹ|excitement, enthusiasm]] ਨਾਲ ਸਾਰਾ ਖੇਤ ਪੁੱਟ ਮਾਰਿਆ। ਖਜ਼ਾਨਾ ਤਾਂ ਕੋਈ ਨਾ ਮਿਲਿਆ ਪਰ ਖੇਤ ਪੁੱਟਣ ਨਾਲ ਜ਼ਮੀਨ ਤਿਆਰ ਹੋ ਗਈ। ਉਨ੍ਹਾਂ ਨੇ [[ਫ਼ਸਲ|crop]] ਬੀਜੀ।',
        en: 'All three sons excitedly dug up the entire field searching for the treasure. They found no treasure but the digging had turned the soil perfectly. They planted a crop.'
      },
      {
        pa: 'ਫ਼ਸਲ ਬਹੁਤ ਵਧੀਆ ਹੋਈ। ਬੁੱਢੇ ਕਿਸਾਨ ਨੇ ਮੁਸਕਰਾ ਕੇ ਕਿਹਾ, "ਦੇਖੋ ਤੁਹਾਨੂੰ ਖਜ਼ਾਨਾ ਮਿਲਿਆ — [[ਮਿਹਨਤ|hard work]] ਹੀ ਅਸਲ ਖਜ਼ਾਨਾ ਹੈ!"',
        en: 'The crop grew beautifully. The old farmer smiled and said, "You found your treasure — hard work itself is the greatest treasure!"'
      }
    ],
    vocab: [
      { word: 'ਕਿਸਾਨ',   wordEn: 'Farmer',      meaning: 'ਖੇਤੀ ਕਰਨ ਵਾਲਾ' },
      { word: 'ਆਲਸੀ',   wordEn: 'Lazy',        meaning: 'ਕੰਮ ਕਰਨ ਤੋਂ ਜੀ ਚੁਰਾਉਣ ਵਾਲਾ' },
      { word: 'ਉਤਸ਼ਾਹ', wordEn: 'Enthusiasm',  meaning: 'ਖੁਸ਼ੀ ਅਤੇ ਜੋਸ਼ ਨਾਲ ਕੰਮ ਕਰਨਾ' },
      { word: 'ਫ਼ਸਲ',    wordEn: 'Crop',        meaning: 'ਖੇਤ ਵਿੱਚ ਉੱਗੀ ਖਾਣ ਵਾਲੀ ਚੀਜ਼' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਮਿਹਨਤ ਹੀ ਅਸਲ ਖਜ਼ਾਨਾ ਹੈ। ਕਦੇ ਆਲਸ ਨਾ ਕਰੋ।',
    moralEn: 'Moral: Hard work is the greatest treasure. Never be lazy — effort always brings rewards.',
    quiz: [
      {
        qPa: 'ਬੁੱਢੇ ਕਿਸਾਨ ਦਾ ਅਸਲ ਖਜ਼ਾਨਾ ਕੀ ਸੀ?',
        qEn: 'What was the farmer\'s real treasure?',
        options: [
          { pa: 'ਸੋਨੇ ਦੇ ਸਿੱਕੇ', en: 'Gold coins' },
          { pa: 'ਮਿਹਨਤ ਦਾ ਸਬਕ', en: 'The lesson of hard work' },
          { pa: 'ਹੀਰੇ-ਜਵਾਹਰਾਤ', en: 'Diamonds and jewels' }
        ],
        correct: 1
      },
      {
        qPa: 'ਖੇਤ ਪੁੱਟਣ ਦਾ ਕੀ ਫ਼ਾਇਦਾ ਹੋਇਆ?',
        qEn: 'What benefit came from digging the field?',
        options: [
          { pa: 'ਖਜ਼ਾਨਾ ਮਿਲਿਆ', en: 'They found treasure' },
          { pa: 'ਜ਼ਮੀਨ ਤਿਆਰ ਹੋਈ ਅਤੇ ਫ਼ਸਲ ਵਧੀਆ ਹੋਈ', en: 'The soil was ready and the crop grew well' },
          { pa: 'ਪਾਣੀ ਮਿਲਿਆ', en: 'They found water' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'p05',
    emoji: '🌊',
    titlePa: 'ਤਿੰਨ ਮੱਛੀਆਂ',
    titleEn: 'The Three Fish',
    cat: 'panchtantra', accent: '#7B2D8B',
    age: '5–9', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਤਲਾਬ ਵਿੱਚ ਤਿੰਨ [[ਮੱਛੀਆਂ|fish]] ਰਹਿੰਦੀਆਂ ਸਨ। ਇੱਕ ਦਿਨ ਉਨ੍ਹਾਂ ਨੇ [[ਮਛੇਰਿਆਂ|fishermen]] ਨੂੰ ਕਹਿੰਦੇ ਸੁਣਿਆ, "ਕੱਲ੍ਹ ਇੱਥੇ [[ਜਾਲ|net]] ਪਾਵਾਂਗੇ।" ਸਭ ਤੋਂ ਸਿਆਣੀ ਮੱਛੀ ਨੇ ਕਿਹਾ, "ਸਾਨੂੰ ਹੁਣੇ ਚਲੇ ਜਾਣਾ ਚਾਹੀਦਾ।"',
        en: 'Three fish lived in a pond. One day they heard fishermen say "Tomorrow we will cast our net here." The wisest fish said, "We must leave right now."'
      },
      {
        pa: 'ਦੂਜੀ ਮੱਛੀ ਨੇ ਕਿਹਾ, "ਮੈਂ ਕੱਲ੍ਹ ਤੱਕ [[ਇੰਤਜ਼ਾਰ|wait]] ਕਰਾਂਗੀ।" ਤੀਜੀ ਮੱਛੀ ਨੇ ਕਿਹਾ, "ਜੋ ਹੋਵੇਗਾ ਦੇਖਿਆ ਜਾਵੇਗਾ।" ਸਿਆਣੀ ਮੱਛੀ ਉਸੇ ਰਾਤ ਚਲੀ ਗਈ।',
        en: 'The second fish said "I will wait until tomorrow." The third fish said "Whatever happens, we will deal with it." The wise fish left that very night.'
      },
      {
        pa: 'ਅਗਲੀ ਸਵੇਰ ਮਛੇਰੇ ਆਏ। ਦੋ ਮੱਛੀਆਂ [[ਜਾਲ|net]] ਵਿੱਚ ਫਸ ਗਈਆਂ। ਸਿਆਣੀ ਮੱਛੀ [[ਸੁਰੱਖਿਅਤ|safe]] ਸੀ। [[ਸਮੇਂ ਸਿਰ|on time, at the right moment]] ਲਏ ਫ਼ੈਸਲੇ ਜ਼ਿੰਦਗੀ ਬਚਾਉਂਦੇ ਹਨ।',
        en: 'The next morning the fishermen came. Two fish were caught in the net. The wise fish was safe. Decisions taken at the right time can save your life.'
      }
    ],
    vocab: [
      { word: 'ਮਛੇਰੇ',    wordEn: 'Fishermen', meaning: 'ਮੱਛੀਆਂ ਫੜਨ ਵਾਲੇ' },
      { word: 'ਇੰਤਜ਼ਾਰ', wordEn: 'Wait',       meaning: 'ਉਡੀਕ ਕਰਨਾ' },
      { word: 'ਸੁਰੱਖਿਅਤ', wordEn: 'Safe',      meaning: 'ਕਿਸੇ ਖ਼ਤਰੇ ਤੋਂ ਦੂਰ' },
      { word: 'ਫ਼ੈਸਲਾ',   wordEn: 'Decision',  meaning: 'ਕੀ ਕਰਨਾ ਹੈ ਉਹ ਚੁਣਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਸਹੀ ਸਮੇਂ ਤੇ ਸੋਚ-ਸਮਝ ਕੇ ਫ਼ੈਸਲਾ ਕਰੋ।',
    moralEn: 'Moral: Make wise decisions at the right time — do not wait until it is too late.',
    quiz: [
      {
        qPa: 'ਸਿਆਣੀ ਮੱਛੀ ਨੇ ਕੀ ਕੀਤਾ?',
        qEn: 'What did the wise fish do?',
        options: [
          { pa: 'ਉਡੀਕ ਕੀਤੀ', en: 'Waited' },
          { pa: 'ਉਸੇ ਰਾਤ ਚਲੀ ਗਈ', en: 'Left that very night' },
          { pa: 'ਛੁਪ ਗਈ', en: 'Hid herself' }
        ],
        correct: 1
      },
      {
        qPa: 'ਕਿਹੜੀਆਂ ਮੱਛੀਆਂ ਫਸੀਆਂ?',
        qEn: 'Which fish got caught?',
        options: [
          { pa: 'ਸਿਆਣੀ ਮੱਛੀ', en: 'The wise fish' },
          { pa: 'ਜਿਨ੍ਹਾਂ ਨੇ ਉਡੀਕ ਕੀਤੀ', en: 'The ones who waited' },
          { pa: 'ਕੋਈ ਨਹੀਂ', en: 'None of them' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'p06',
    emoji: '🌿',
    titlePa: 'ਰੁੱਖ ਦੀ ਦੋਸਤੀ',
    titleEn: 'Friendship with a Tree',
    cat: 'nature', accent: '#00897B',
    age: '4–8', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਪਿੰਡ ਦੇ ਬਾਹਰ ਇੱਕ ਵੱਡਾ [[ਰੁੱਖ|tree]] ਸੀ। ਸਾਰੇ ਬੱਚੇ ਉਸਦੀ [[ਛਾਂ|shade, shadow]] ਵਿੱਚ ਖੇਡਦੇ, ਉਸਦੇ ਫਲ ਖਾਂਦੇ ਅਤੇ ਉਸਦੀਆਂ ਟਾਹਣੀਆਂ ਤੇ ਝੂਲਦੇ ਸਨ। ਰੁੱਖ ਸਭ ਨੂੰ [[ਪਿਆਰ|love]] ਕਰਦਾ ਸੀ।',
        en: 'Outside a village stood a large tree. All the children played in its shade, ate its fruits, and swung on its branches. The tree loved everyone dearly.'
      },
      {
        pa: 'ਜਦੋਂ ਬੱਚੇ ਵੱਡੇ ਹੋ ਗਏ ਤਾਂ ਕੋਈ ਨਾ ਆਇਆ। ਇੱਕ ਦਿਨ ਇੱਕ ਬੁੱਢਾ ਆਦਮੀ [[ਥੱਕਿਆ|tired, exhausted]] ਹੋਇਆ ਆਇਆ। ਰੁੱਖ ਨੇ ਛਾਂ ਦਿੱਤੀ ਅਤੇ ਉਹ ਆਦਮੀ ਆਪਣੇ ਬਚਪਨ ਦੇ ਦੋਸਤ ਰੁੱਖ ਨੂੰ ਪਛਾਣ ਗਿਆ।',
        en: 'When the children grew up nobody came anymore. One day a tired old man came. The tree gave him shade and the man recognized his childhood friend the tree.'
      },
      {
        pa: 'ਬੁੱਢੇ ਆਦਮੀ ਦੀਆਂ ਅੱਖਾਂ ਭਰ ਆਈਆਂ। ਉਸਨੇ ਰੁੱਖ ਨੂੰ [[ਜੱਫ਼ੀ|hug, embrace]] ਪਾਈ। ਰੁੱਖ ਨੇ [[ਖ਼ੁਸ਼ੀ|happiness, joy]] ਮਹਿਸੂਸ ਕੀਤੀ। ਕੁਦਰਤ ਸਾਡੀ ਸਭ ਤੋਂ ਵੱਡੀ ਦੋਸਤ ਹੈ।',
        en: 'The old man\'s eyes filled with tears. He hugged the tree. The tree felt the warmth of happiness. Nature is our greatest friend of all.'
      }
    ],
    vocab: [
      { word: 'ਛਾਂ',    wordEn: 'Shade',    meaning: 'ਰੁੱਖ ਦੇ ਹੇਠਾਂ ਦੀ ਠੰਡੀ ਜਗ੍ਹਾ' },
      { word: 'ਥੱਕਿਆ', wordEn: 'Tired',    meaning: 'ਕੰਮ ਤੋਂ ਬਾਅਦ ਥਕਾਵਟ ਮਹਿਸੂਸ ਕਰਨਾ' },
      { word: 'ਜੱਫ਼ੀ',  wordEn: 'Hug',      meaning: 'ਪਿਆਰ ਨਾਲ ਬਾਹਾਂ ਵਿੱਚ ਲੈਣਾ' },
      { word: 'ਕੁਦਰਤ', wordEn: 'Nature',   meaning: 'ਰੁੱਖ, ਪਾਣੀ, ਪਹਾੜ — ਰੱਬ ਦੀ ਬਣਾਈ ਦੁਨੀਆਂ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਰੁੱਖ ਲਗਾਓ, ਕੁਦਰਤ ਦੀ ਰੱਖਿਆ ਕਰੋ। ਕੁਦਰਤ ਸਾਡੀ ਦੋਸਤ ਹੈ।',
    moralEn: 'Moral: Plant trees, protect nature. Our natural world is our dearest and most giving friend.',
    quiz: [
      {
        qPa: 'ਰੁੱਖ ਬੱਚਿਆਂ ਨੂੰ ਕੀ ਦਿੰਦਾ ਸੀ?',
        qEn: 'What did the tree give the children?',
        options: [
          { pa: 'ਪੈਸੇ', en: 'Money' },
          { pa: 'ਛਾਂ, ਫਲ ਅਤੇ ਖੇਡਣ ਦੀ ਜਗ੍ਹਾ', en: 'Shade, fruits and a place to play' },
          { pa: 'ਕੱਪੜੇ', en: 'Clothes' }
        ],
        correct: 1
      },
      {
        qPa: 'ਇਸ ਕਹਾਣੀ ਤੋਂ ਕੀ ਸਿੱਖਦੇ ਹਾਂ?',
        qEn: 'What do we learn from this story?',
        options: [
          { pa: 'ਰੁੱਖ ਕੱਟੋ', en: 'Cut down trees' },
          { pa: 'ਕੁਦਰਤ ਦੀ ਰੱਖਿਆ ਕਰੋ', en: 'Protect nature' },
          { pa: 'ਰੁੱਖਾਂ ਤੋਂ ਦੂਰ ਰਹੋ', en: 'Stay away from trees' }
        ],
        correct: 1
      }
    ]
  }

]; // end panchtantraStories
