/* ═══════════════════════════════════════
   stories-animals.js — Animal Stories
   ═══════════════════════════════════════ */

const animalStories = [

  {
    id: 'a01',
    emoji: '🦊',
    titlePa: 'ਚਾਲਾਕ ਰੱਬੜੀ',
    titleEn: 'The Clever Fox',
    cat: 'animals', accent: '#27AE60',
    age: '4–7', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਸੰਘਣੇ [[ਜੰਗਲ|forest, thick woods]] ਵਿੱਚ ਇੱਕ ਬਹੁਤ [[ਚਾਲਾਕ|clever, smart and cunning]] ਰੱਬੜੀ ਰਹਿੰਦੀ ਸੀ। ਉਹ ਹਮੇਸ਼ਾ ਆਪਣੀ ਅਕਲ ਨਾਲ ਮੁਸ਼ਕਲਾਂ ਹੱਲ ਕਰਦੀ ਸੀ। ਇੱਕ ਦਿਨ ਉਸਨੂੰ ਬਹੁਤ [[ਭੁੱਖ|hunger]] ਲੱਗੀ ਹੋਈ ਸੀ।',
        en: 'In a thick forest there lived a very clever fox. She always solved problems using her sharp mind. One day she was feeling very hungry.'
      },
      {
        pa: 'ਉਸਨੇ ਇੱਕ [[ਦਰੱਖਤ|tree]] ਦੀ ਟਾਹਣੀ ਤੇ ਬੈਠੇ ਕਾਂ ਦੇ ਮੂੰਹ ਵਿੱਚ ਰੋਟੀ ਦਾ ਟੁਕੜਾ ਦੇਖਿਆ। ਰੱਬੜੀ ਨੇ ਸੋਚਿਆ ਅਤੇ [[ਤਾਰੀਫ਼|praise, flattery]] ਕਰਨੀ ਸ਼ੁਰੂ ਕੀਤੀ, "ਵਾਹ ਕਾਂ ਜੀ, ਤੁਹਾਡੀ ਆਵਾਜ਼ ਬਹੁਤ ਮਿੱਠੀ ਹੈ, ਜ਼ਰਾ ਗਾਓ ਤਾਂ ਸਹੀ!"',
        en: 'She spotted a crow sitting on a tree branch with a piece of bread in his beak. The fox thought and began to flatter him, "Wow Mr. Crow, your voice is so sweet — please sing for me!"'
      },
      {
        pa: 'ਕਾਂ ਨੇ [[ਖੁਸ਼|happy, pleased]] ਹੋ ਕੇ ਗਾਉਣ ਲਈ ਮੂੰਹ ਖੋਲ੍ਹਿਆ। ਰੋਟੀ ਦਾ ਟੁਕੜਾ ਡਿੱਗ ਪਿਆ ਅਤੇ ਰੱਬੜੀ ਨੇ ਝੱਟ ਚੁੱਕ ਲਿਆ। ਕਾਂ ਨੂੰ [[ਸਮਝ|understanding, lesson]] ਆ ਗਈ — ਝੂਠੀ ਤਾਰੀਫ਼ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ!',
        en: 'The crow happily opened his beak to sing. The piece of bread fell down and the fox quickly grabbed it. The crow learned his lesson — beware of false flattery!'
      }
    ],
    vocab: [
      { word: 'ਚਾਲਾਕ',  wordEn: 'Clever',    meaning: 'ਤੇਜ਼ ਦਿਮਾਗ਼ ਵਾਲਾ' },
      { word: 'ਤਾਰੀਫ਼', wordEn: 'Flattery',  meaning: 'ਝੂਠੀ ਪ੍ਰਸ਼ੰਸਾ ਕਰਨਾ' },
      { word: 'ਭੁੱਖ',   wordEn: 'Hunger',    meaning: 'ਖਾਣੇ ਦੀ ਲੋੜ ਮਹਿਸੂਸ ਕਰਨਾ' },
      { word: 'ਸਮਝ',    wordEn: 'Lesson',    meaning: 'ਕਿਸੇ ਗੱਲ ਨੂੰ ਜਾਣਨਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਝੂਠੀ ਤਾਰੀਫ਼ ਕਰਨ ਵਾਲਿਆਂ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ।',
    moralEn: 'Moral: Beware of those who use false flattery to get what they want.',
    quiz: [
      {
        qPa: 'ਰੱਬੜੀ ਨੇ ਕਾਂ ਨੂੰ ਕੀ ਕਿਹਾ?',
        qEn: 'What did the fox say to the crow?',
        options: [
          { pa: 'ਤੁਹਾਡੀ ਆਵਾਜ਼ ਬਹੁਤ ਮਿੱਠੀ ਹੈ', en: 'Your voice is very sweet' },
          { pa: 'ਤੁਸੀਂ ਬਹੁਤ ਬਦਸੂਰਤ ਹੋ', en: 'You are very ugly' },
          { pa: 'ਰੋਟੀ ਦਿਓ', en: 'Give me the bread' }
        ],
        correct: 0
      },
      {
        qPa: 'ਇਸ ਕਹਾਣੀ ਤੋਂ ਕੀ ਸਿੱਖਿਆ ਮਿਲਦੀ ਹੈ?',
        qEn: 'What is the lesson of this story?',
        options: [
          { pa: 'ਕਾਂ ਚੰਗਾ ਗਾਉਂਦਾ ਹੈ', en: 'Crows sing well' },
          { pa: 'ਝੂਠੀ ਤਾਰੀਫ਼ ਤੋਂ ਸਾਵਧਾਨ ਰਹੋ', en: 'Beware of false flattery' },
          { pa: 'ਰੋਟੀ ਛੁਪਾ ਕੇ ਰੱਖੋ', en: 'Hide your food' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'a02',
    emoji: '🐘',
    titlePa: 'ਹੱਥੀ ਅਤੇ ਚੂਹਾ',
    titleEn: 'The Elephant and the Mouse',
    cat: 'animals', accent: '#27AE60',
    age: '4–7', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਵੱਡੇ ਜੰਗਲ ਵਿੱਚ ਇੱਕ ਵਿਸ਼ਾਲ [[ਹੱਥੀ|elephant – the largest land animal]] ਰਹਿੰਦਾ ਸੀ। ਉਹ ਬਹੁਤ [[ਘਮੰਡੀ|proud, arrogant]] ਸੀ ਅਤੇ ਸੋਚਦਾ ਸੀ ਕਿ ਮੈਂ ਹੀ ਸਭ ਤੋਂ ਤਾਕਤਵਰ ਹਾਂ। ਇੱਕ ਦਿਨ ਉਸਨੇ ਇੱਕ ਛੋਟੇ [[ਚੂਹੇ|mouse]] ਦਾ ਘਰ ਕੁਚਲ ਦਿੱਤਾ।',
        en: 'In a large forest there lived a huge elephant. He was very proud and thought himself the most powerful of all. One day he accidentally crushed a tiny mouse\'s home.'
      },
      {
        pa: 'ਚੂਹੇ ਨੇ ਗੁੱਸੇ ਵਿੱਚ ਕਿਹਾ, "ਮੈਂ ਤੈਨੂੰ ਇੱਕ ਦਿਨ ਮਦਦ ਕਰਾਂਗਾ!" ਹੱਥੀ ਜ਼ੋਰ ਨਾਲ ਹੱਸਿਆ। ਕੁਝ ਦਿਨਾਂ ਬਾਅਦ ਹੱਥੀ [[ਜਾਲ|net, trap]] ਵਿੱਚ ਫਸ ਗਿਆ ਅਤੇ ਬਾਹਰ ਨਹੀਂ ਨਿਕਲ ਸਕਦਾ ਸੀ।',
        en: 'The mouse said angrily "I will help you one day!" The elephant laughed loudly. A few days later the elephant got caught in a hunter\'s net and could not get free.'
      },
      {
        pa: 'ਚੂਹੇ ਨੇ ਆਪਣੇ ਤਿੱਖੇ [[ਦੰਦਾਂ|teeth]] ਨਾਲ ਜਾਲ ਕੱਟ ਦਿੱਤਾ ਅਤੇ ਹੱਥੀ ਨੂੰ [[ਆਜ਼ਾਦ|free, released]] ਕਰ ਦਿੱਤਾ। ਹੱਥੀ ਨੇ ਕਿਹਾ, "ਮਾਫ਼ ਕਰਨਾ, ਹੁਣ ਸਮਝ ਆਈ — ਕੋਈ ਵੀ ਛੋਟਾ ਨਹੀਂ ਹੁੰਦਾ।"',
        en: 'The mouse gnawed through the net with his sharp teeth and set the elephant free. The elephant said, "I am sorry — now I understand — no one is too small to help."'
      }
    ],
    vocab: [
      { word: 'ਹੱਥੀ',    wordEn: 'Elephant',  meaning: 'ਵੱਡਾ ਜਾਨਵਰ ਜਿਸਦੀ ਲੰਮੀ ਸੁੰਡ ਹੁੰਦੀ ਹੈ' },
      { word: 'ਘਮੰਡੀ',  wordEn: 'Proud',     meaning: 'ਜੋ ਦੂਜਿਆਂ ਨੂੰ ਛੋਟਾ ਸਮਝੇ' },
      { word: 'ਜਾਲ',     wordEn: 'Net/Trap',  meaning: 'ਜਾਨਵਰਾਂ ਨੂੰ ਫੜਨ ਦਾ ਸਾਧਨ' },
      { word: 'ਆਜ਼ਾਦ',  wordEn: 'Free',      meaning: 'ਕਿਸੇ ਬੰਧਨ ਤੋਂ ਮੁਕਤ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਕਿਸੇ ਨੂੰ ਵੀ ਕਮਜ਼ੋਰ ਜਾਂ ਛੋਟਾ ਨਾ ਸਮਝੋ।',
    moralEn: 'Moral: Never underestimate anyone — even the smallest can help in a big way.',
    quiz: [
      {
        qPa: 'ਚੂਹੇ ਨੇ ਹੱਥੀ ਦੀ ਮਦਦ ਕਿਵੇਂ ਕੀਤੀ?',
        qEn: 'How did the mouse help the elephant?',
        options: [
          { pa: 'ਖਾਣਾ ਦਿੱਤਾ', en: 'Gave food' },
          { pa: 'ਜਾਲ ਕੱਟ ਦਿੱਤਾ', en: 'Cut the net' },
          { pa: 'ਦੌੜ ਕੇ ਭੱਜ ਗਿਆ', en: 'Ran away' }
        ],
        correct: 1
      },
      {
        qPa: 'ਹੱਥੀ ਨੂੰ ਕੀ ਸਿੱਖਿਆ ਮਿਲੀ?',
        qEn: 'What did the elephant learn?',
        options: [
          { pa: 'ਚੂਹੇ ਖ਼ਤਰਨਾਕ ਹੁੰਦੇ ਹਨ', en: 'Mice are dangerous' },
          { pa: 'ਕੋਈ ਵੀ ਛੋਟਾ ਨਹੀਂ ਹੁੰਦਾ', en: 'No one is too small' },
          { pa: 'ਜੰਗਲ ਛੱਡ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ', en: 'Should leave the forest' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'a03',
    emoji: '🦁',
    titlePa: 'ਸ਼ੇਰ ਅਤੇ ਚੂਹਾ',
    titleEn: 'The Lion and the Mouse',
    cat: 'animals', accent: '#27AE60',
    age: '4–7', duration: '3 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਵਾਰ ਜੰਗਲ ਦਾ [[ਰਾਜਾ|king]] ਸ਼ੇਰ ਸੁੱਤਾ ਪਿਆ ਸੀ। ਇੱਕ ਛੋਟਾ ਚੂਹਾ ਉਸਦੀ ਪਿੱਠ ਤੇ ਚੜ੍ਹ ਕੇ ਖੇਡਣ ਲੱਗਾ। ਸ਼ੇਰ [[ਜਾਗ|awake]] ਗਿਆ ਅਤੇ ਗੁੱਸੇ ਵਿੱਚ ਚੂਹੇ ਨੂੰ ਫੜ ਲਿਆ।',
        en: 'Once the king of the jungle — the lion — was sleeping. A small mouse climbed onto his back and started playing. The lion woke up and angrily caught the mouse.'
      },
      {
        pa: 'ਚੂਹੇ ਨੇ [[ਮਿੰਨਤ|request, plea]] ਕੀਤੀ, "ਮਹਾਰਾਜ ਮੈਨੂੰ ਛੱਡ ਦਿਓ, ਮੈਂ ਇੱਕ ਦਿਨ ਤੁਹਾਡੇ ਕੰਮ ਆਵਾਂਗਾ।" ਸ਼ੇਰ ਹੱਸਿਆ ਪਰ [[ਦਿਆਲਤਾ|kindness]] ਨਾਲ ਛੱਡ ਦਿੱਤਾ।',
        en: 'The mouse pleaded, "Your Majesty please let me go, one day I will be useful to you." The lion laughed but kindly let him go.'
      },
      {
        pa: 'ਕੁਝ ਦਿਨਾਂ ਬਾਅਦ ਸ਼ੇਰ ਸ਼ਿਕਾਰੀ ਦੇ ਜਾਲ ਵਿੱਚ ਫਸ ਗਿਆ। ਚੂਹੇ ਨੇ ਜਾਲ ਕੱਟ ਕੇ ਸ਼ੇਰ ਨੂੰ ਆਜ਼ਾਦ ਕਰ ਦਿੱਤਾ। [[ਦੋਸਤੀ|friendship]] ਵਿੱਚ ਤਾਕਤ ਹੁੰਦੀ ਹੈ।',
        en: 'A few days later the lion got trapped in a hunter\'s net. The mouse cut through the net and freed the lion. There is great strength in friendship.'
      }
    ],
    vocab: [
      { word: 'ਰਾਜਾ',      wordEn: 'King',       meaning: 'ਸਭ ਤੋਂ ਵੱਡਾ, ਸ਼ਾਸਕ' },
      { word: 'ਮਿੰਨਤ',    wordEn: 'Plea',       meaning: 'ਬੇਨਤੀ ਕਰਨਾ' },
      { word: 'ਦਿਆਲਤਾ',  wordEn: 'Kindness',   meaning: 'ਦਰਦ ਸਮਝ ਕੇ ਮਦਦ ਕਰਨਾ' },
      { word: 'ਦੋਸਤੀ',    wordEn: 'Friendship', meaning: 'ਪਿਆਰ ਦਾ ਰਿਸ਼ਤਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਦਿਆਲਤਾ ਦਿਖਾਓ — ਇੱਕ ਦਿਨ ਉਹ ਜ਼ਰੂਰ ਵਾਪਸ ਆਉਂਦੀ ਹੈ।',
    moralEn: 'Moral: Show kindness to others — it always comes back when you need it most.',
    quiz: [
      {
        qPa: 'ਸ਼ੇਰ ਨੇ ਚੂਹੇ ਨੂੰ ਕਿਉਂ ਛੱਡਿਆ?',
        qEn: 'Why did the lion let the mouse go?',
        options: [
          { pa: 'ਡਰ ਗਿਆ', en: 'Got scared' },
          { pa: 'ਦਿਆਲਤਾ ਦਿਖਾਈ', en: 'Showed kindness' },
          { pa: 'ਭੁੱਖ ਨਹੀਂ ਸੀ', en: 'Was not hungry' }
        ],
        correct: 1
      },
      {
        qPa: 'ਚੂਹੇ ਨੇ ਸ਼ੇਰ ਦੀ ਕਿਵੇਂ ਮਦਦ ਕੀਤੀ?',
        qEn: 'How did the mouse help the lion?',
        options: [
          { pa: 'ਖਾਣਾ ਲਿਆਇਆ', en: 'Brought food' },
          { pa: 'ਜਾਲ ਕੱਟਿਆ', en: 'Cut the net' },
          { pa: 'ਸ਼ਿਕਾਰੀ ਨੂੰ ਭਜਾਇਆ', en: 'Chased the hunter' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'a04',
    emoji: '🐢',
    titlePa: 'ਕੱਛੂ ਅਤੇ ਖਰਗੋਸ਼',
    titleEn: 'The Tortoise and the Hare',
    cat: 'animals', accent: '#27AE60',
    age: '4–8', duration: '4 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ ਜੰਗਲ ਵਿੱਚ ਇੱਕ [[ਖਰਗੋਸ਼|hare, rabbit]] ਅਤੇ ਇੱਕ [[ਕੱਛੂ|tortoise]] ਰਹਿੰਦੇ ਸਨ। ਖਰਗੋਸ਼ ਬਹੁਤ ਤੇਜ਼ ਦੌੜਦਾ ਸੀ ਅਤੇ ਕੱਛੂ ਦੀ ਹਮੇਸ਼ਾ [[ਮਜ਼ਾਕ|mockery, making fun]] ਉਡਾਉਂਦਾ ਸੀ।',
        en: 'In a forest there lived a hare and a tortoise. The hare ran very fast and always made fun of the slow tortoise.'
      },
      {
        pa: 'ਕੱਛੂ ਨੇ ਕਿਹਾ, "ਚੱਲੋ [[ਦੌੜ|race]] ਲਗਾਈਏ।" ਖਰਗੋਸ਼ ਹੱਸਿਆ ਪਰ ਮੰਨ ਗਿਆ। ਦੌੜ ਸ਼ੁਰੂ ਹੋਈ। ਖਰਗੋਸ਼ ਬਹੁਤ ਅੱਗੇ ਨਿਕਲ ਗਿਆ ਅਤੇ ਰਸਤੇ ਵਿੱਚ [[ਨੀਂਦ|sleep]] ਆ ਜਾਣ ਕਾਰਨ ਸੌਂ ਗਿਆ।',
        en: 'The tortoise said, "Let\'s have a race!" The hare laughed but agreed. The race began. The hare got far ahead and fell asleep on the way, thinking he had plenty of time.'
      },
      {
        pa: 'ਕੱਛੂ ਹੌਲੀ-ਹੌਲੀ ਪਰ [[ਲਗਾਤਾਰ|continuously, without stopping]] ਚੱਲਦਾ ਰਿਹਾ ਅਤੇ [[ਮੰਜ਼ਿਲ|finish line, destination]] ਤੇ ਪਹੁੰਚ ਗਿਆ। ਜਦੋਂ ਖਰਗੋਸ਼ ਜਾਗਿਆ ਤਾਂ ਕੱਛੂ ਜਿੱਤ ਚੁੱਕਾ ਸੀ।',
        en: 'The tortoise kept walking slowly but continuously and reached the finish line. When the hare woke up the tortoise had already won the race!'
      }
    ],
    vocab: [
      { word: 'ਖਰਗੋਸ਼',    wordEn: 'Hare',         meaning: 'ਛੋਟਾ ਤੇਜ਼ ਜਾਨਵਰ ਜਿਸ ਦੇ ਲੰਮੇ ਕੰਨ ਹੁੰਦੇ ਹਨ' },
      { word: 'ਕੱਛੂ',       wordEn: 'Tortoise',     meaning: 'ਹੌਲੀ ਚੱਲਣ ਵਾਲਾ ਜਾਨਵਰ' },
      { word: 'ਲਗਾਤਾਰ',   wordEn: 'Continuously', meaning: 'ਬਿਨਾ ਰੁਕੇ' },
      { word: 'ਮੰਜ਼ਿਲ',    wordEn: 'Destination',  meaning: 'ਉਹ ਜਗ੍ਹਾ ਜਿੱਥੇ ਅਸੀਂ ਪਹੁੰਚਣਾ ਚਾਹੁੰਦੇ ਹਾਂ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਲਗਾਤਾਰ ਮਿਹਨਤ ਅਤੇ ਲਗਨ ਨਾਲ ਕੋਈ ਵੀ ਮੰਜ਼ਿਲ ਮਿਲਦੀ ਹੈ।',
    moralEn: 'Moral: Slow and steady wins the race — consistent effort always beats idle boasting.',
    quiz: [
      {
        qPa: 'ਖਰਗੋਸ਼ ਦੌੜ ਕਿਉਂ ਹਾਰਿਆ?',
        qEn: 'Why did the hare lose the race?',
        options: [
          { pa: 'ਬਿਮਾਰ ਹੋ ਗਿਆ', en: 'Got sick' },
          { pa: 'ਰਸਤੇ ਵਿੱਚ ਸੌਂ ਗਿਆ', en: 'Fell asleep on the way' },
          { pa: 'ਗੁੰਮ ਹੋ ਗਿਆ', en: 'Got lost' }
        ],
        correct: 1
      },
      {
        qPa: 'ਕੱਛੂ ਕਿਵੇਂ ਜਿੱਤਿਆ?',
        qEn: 'How did the tortoise win?',
        options: [
          { pa: 'ਬਹੁਤ ਤੇਜ਼ ਦੌੜਿਆ', en: 'Ran very fast' },
          { pa: 'ਰੁਕੇ ਬਿਨਾ ਚੱਲਦਾ ਰਿਹਾ', en: 'Kept going without stopping' },
          { pa: 'ਖਰਗੋਸ਼ ਨੇ ਛੱਡ ਦਿੱਤਾ', en: 'The hare gave up' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'a05',
    emoji: '🐦',
    titlePa: 'ਕਾਂ ਦੀ ਸਿਆਣਪ',
    titleEn: 'The Clever Crow',
    cat: 'animals', accent: '#27AE60',
    age: '4–7', duration: '3 min',
    paragraphs: [
      {
        pa: 'ਗਰਮੀ ਦੇ ਦਿਨ ਸਨ। ਇੱਕ [[ਕਾਂ|crow]] ਨੂੰ ਬਹੁਤ [[ਪਿਆਸ|thirst]] ਲੱਗੀ ਸੀ। ਉਸਨੇ ਬਹੁਤ ਭਾਲਿਆ ਪਰ ਪਾਣੀ ਕਿਤੇ ਨਹੀਂ ਮਿਲਿਆ। ਅਖ਼ੀਰ ਉਸਨੂੰ ਇੱਕ [[ਘੜਾ|pot, pitcher]] ਦਿਖਿਆ ਜਿਸ ਵਿੱਚ ਥੋੜ੍ਹਾ ਪਾਣੀ ਸੀ।',
        en: 'It was a hot summer day. A crow was very thirsty. He searched everywhere but found no water. Finally he spotted a pot with a little water at the bottom.'
      },
      {
        pa: 'ਘੜੇ ਵਿੱਚ ਪਾਣੀ ਬਹੁਤ [[ਡੂੰਘਾ|deep, far down]] ਸੀ — ਕਾਂ ਦੀ ਚੁੰਝ ਤੱਕ ਨਹੀਂ ਪਹੁੰਚਦੀ ਸੀ। ਕਾਂ ਨੇ [[ਸੋਚਿਆ|thought, reflected]] ਅਤੇ ਇੱਕ ਤਰਕੀਬ ਲੱਭੀ।',
        en: 'The water was too deep in the pot — the crow\'s beak could not reach it. The crow thought hard and came up with a clever idea.'
      },
      {
        pa: 'ਕਾਂ ਨੇ ਇੱਕ-ਇੱਕ ਕਰਕੇ [[ਕੰਕਰ|pebbles, small stones]] ਘੜੇ ਵਿੱਚ ਪਾਉਣੇ ਸ਼ੁਰੂ ਕੀਤੇ। ਪਾਣੀ ਉੱਪਰ ਆ ਗਿਆ ਅਤੇ ਕਾਂ ਨੇ [[ਪੀਤਾ|drank]] ਅਤੇ ਪਿਆਸ ਬੁਝਾਈ। [[ਅਕਲ|wisdom, intelligence]] ਤਾਕਤ ਤੋਂ ਵੱਡੀ ਹੁੰਦੀ ਹੈ!',
        en: 'The crow dropped pebbles into the pot one by one. The water rose to the top and the crow drank and quenched his thirst. Intelligence is greater than strength!'
      }
    ],
    vocab: [
      { word: 'ਪਿਆਸ',   wordEn: 'Thirst',      meaning: 'ਪਾਣੀ ਪੀਣ ਦੀ ਇੱਛਾ' },
      { word: 'ਘੜਾ',     wordEn: 'Pot',         meaning: 'ਪਾਣੀ ਭਰਨ ਵਾਲਾ ਮਿੱਟੀ ਦਾ ਭਾਂਡਾ' },
      { word: 'ਕੰਕਰ',   wordEn: 'Pebbles',     meaning: 'ਛੋਟੇ-ਛੋਟੇ ਪੱਥਰ' },
      { word: 'ਅਕਲ',    wordEn: 'Intelligence', meaning: 'ਸੋਚਣ-ਸਮਝਣ ਦੀ ਸ਼ਕਤੀ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਅਕਲ ਅਤੇ ਸੋਚ ਨਾਲ ਹਰ ਮੁਸ਼ਕਲ ਦਾ ਹੱਲ ਲੱਭਿਆ ਜਾ ਸਕਦਾ ਹੈ।',
    moralEn: 'Moral: With intelligence and creative thinking, every problem can be solved.',
    quiz: [
      {
        qPa: 'ਕਾਂ ਨੇ ਕੀ ਤਰਕੀਬ ਲਗਾਈ?',
        qEn: 'What clever trick did the crow use?',
        options: [
          { pa: 'ਘੜਾ ਤੋੜ ਦਿੱਤਾ', en: 'Broke the pot' },
          { pa: 'ਕੰਕਰ ਪਾ ਕੇ ਪਾਣੀ ਉੱਪਰ ਕੀਤਾ', en: 'Added pebbles to raise the water' },
          { pa: 'ਕਿਸੇ ਹੋਰ ਤੋਂ ਮਦਦ ਮੰਗੀ', en: 'Asked someone else for help' }
        ],
        correct: 1
      },
      {
        qPa: 'ਇਸ ਕਹਾਣੀ ਤੋਂ ਕੀ ਸਿੱਖਦੇ ਹਾਂ?',
        qEn: 'What do we learn from this story?',
        options: [
          { pa: 'ਕਾਂ ਬਹੁਤ ਕਾਲੇ ਹੁੰਦੇ ਹਨ', en: 'Crows are very black' },
          { pa: 'ਅਕਲ ਤਾਕਤ ਤੋਂ ਵੱਡੀ ਹੈ', en: 'Intelligence beats strength' },
          { pa: 'ਪਾਣੀ ਘੜਿਆਂ ਵਿੱਚ ਰੱਖੋ', en: 'Store water in pots' }
        ],
        correct: 1
      }
    ]
  },

  {
    id: 'a06',
    emoji: '🐕',
    titlePa: 'ਲਾਲਚੀ ਕੁੱਤਾ',
    titleEn: 'The Greedy Dog',
    cat: 'animals', accent: '#27AE60',
    age: '4–7', duration: '3 min',
    paragraphs: [
      {
        pa: 'ਇੱਕ [[ਕੁੱਤੇ|dog]] ਨੂੰ ਕਿਤੋਂ ਰੋਟੀ ਦਾ ਇੱਕ ਵੱਡਾ ਟੁਕੜਾ ਮਿਲਿਆ। ਉਹ ਖੁਸ਼ੀ ਨਾਲ ਮੂੰਹ ਵਿੱਚ ਰੋਟੀ ਲੈ ਕੇ ਘਰ ਵੱਲ ਚੱਲਿਆ। ਰਾਹ ਵਿੱਚ ਇੱਕ ਨਦੀ ਪਾਰ ਕਰਨੀ ਸੀ।',
        en: 'A dog found a large piece of bread. He happily picked it up in his mouth and headed home. On the way he had to cross a river.'
      },
      {
        pa: 'ਪੁੱਲ ਤੇ ਜਾ ਕੇ ਉਸਨੇ ਪਾਣੀ ਵਿੱਚ ਆਪਣਾ [[ਪਰਛਾਵਾਂ|reflection, shadow]] ਦੇਖਿਆ। ਉਸਨੂੰ ਲੱਗਾ ਕਿ ਇੱਕ ਹੋਰ ਕੁੱਤਾ ਹੈ ਜਿਸਦੇ ਕੋਲ ਵੱਡੀ ਰੋਟੀ ਹੈ। [[ਲਾਲਚ|greed, wanting more]] ਵਿੱਚ ਉਸਨੇ ਉਹ ਰੋਟੀ ਵੀ ਖੋਹਣ ਲਈ ਮੂੰਹ ਖੋਲ੍ਹਿਆ।',
        en: 'On the bridge he saw his own reflection in the water. He thought it was another dog with an even bigger piece of bread. In greed he opened his mouth to grab that bread too.'
      },
      {
        pa: 'ਮੂੰਹ ਖੋਲ੍ਹਣ ਨਾਲ ਉਸਦੀ ਆਪਣੀ ਰੋਟੀ [[ਨਦੀ|river]] ਵਿੱਚ ਡਿੱਗ ਗਈ। ਹੁਣ ਉਸ ਕੋਲ ਕੁਝ ਵੀ ਨਹੀਂ ਸੀ। [[ਲਾਲਚ|greed]] ਬੁਰੀ ਬਲਾ ਹੈ।',
        en: 'By opening his mouth his own bread fell into the river. Now he had nothing at all. Greed is a terrible thing.'
      }
    ],
    vocab: [
      { word: 'ਪਰਛਾਵਾਂ', wordEn: 'Reflection', meaning: 'ਪਾਣੀ ਜਾਂ ਸ਼ੀਸ਼ੇ ਵਿੱਚ ਦਿਖਣ ਵਾਲੀ ਆਪਣੀ ਤਸਵੀਰ' },
      { word: 'ਲਾਲਚ',    wordEn: 'Greed',      meaning: 'ਹੋਰ ਚਾਹੁਣਾ, ਸੰਤੋਖ ਨਾ ਹੋਣਾ' },
      { word: 'ਨਦੀ',      wordEn: 'River',      meaning: 'ਵਗਦਾ ਪਾਣੀ' },
      { word: 'ਸੰਤੋਖ',   wordEn: 'Contentment', meaning: 'ਜੋ ਕੋਲ ਹੈ ਉਸ ਨਾਲ ਖੁਸ਼ ਰਹਿਣਾ' }
    ],
    moralPa: 'ਸਿੱਖਿਆ: ਲਾਲਚ ਕਦੇ ਨਾ ਕਰੋ। ਜੋ ਕੋਲ ਹੈ ਉਸ ਵਿੱਚ ਸੰਤੋਖ ਰੱਖੋ।',
    moralEn: 'Moral: Never be greedy. Be content and grateful for what you already have.',
    quiz: [
      {
        qPa: 'ਕੁੱਤੇ ਦੀ ਰੋਟੀ ਕਿਵੇਂ ਡਿੱਗੀ?',
        qEn: 'How did the dog lose his bread?',
        options: [
          { pa: 'ਕਿਸੇ ਨੇ ਖੋਹ ਲਈ', en: 'Someone snatched it' },
          { pa: 'ਲਾਲਚ ਵਿੱਚ ਮੂੰਹ ਖੋਲ੍ਹਿਆ', en: 'Opened mouth in greed' },
          { pa: 'ਹਵਾ ਨੇ ਉਡਾ ਦਿੱਤੀ', en: 'The wind blew it away' }
        ],
        correct: 1
      },
      {
        qPa: 'ਪਾਣੀ ਵਿੱਚ ਕੁੱਤੇ ਨੇ ਕੀ ਦੇਖਿਆ?',
        qEn: 'What did the dog see in the water?',
        options: [
          { pa: 'ਮੱਛੀ', en: 'A fish' },
          { pa: 'ਆਪਣਾ ਪਰਛਾਵਾਂ', en: 'His own reflection' },
          { pa: 'ਬਿੱਲੀ', en: 'A cat' }
        ],
        correct: 1
      }
    ]
  }

]; // end animalStories
