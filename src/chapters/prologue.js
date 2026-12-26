export function memories(token) {
  const forge = token === "cross";
  return [
    [
      "The midnight bell",
      "Sister Agness found a newborn at Saint Gabriel’s Monastery and brought her to Mother Superior Seraphina. Mother Seraphina named her Lucia and found a family to adopt her.",
    ],
    [
      "A home by the forge",
      "A blacksmith and his wife, the village herbalist, adopted Lucia. Her father guided her hammer as they forged a tiny iron cross. Each winter, she and her mother sewed a lavender sachet for her pillow.",
    ],
    [
      "Sixteen winters",
      "At sixteen, Lucia returned from the market with a basket of groceries. Her home was on fire. She found both her parents dead.",
    ],
    [
      "The road to Saint Gabriel’s",
      "Lucia ran all the way to the monastery. She barely had enough breath left to call for Sister Agness.",
    ],
    [
      "At the gate",
      "“Sister Agness, my mother and father… I found them. They’re dead.” Agness held her close. “Come inside, Lucia. You can stay with us.”",
    ],
    [
      "Isabella’s letter",
      "That night, Mother Seraphina showed Lucia a letter. “Your birth mother left this for you. Her name was Isabella. She left you here because she believed we could keep you safe.”",
    ],
    [
      "A keepsake",
      "That night at Saint Gabriel’s, which memory of home did Lucia hold on to?",
    ],
    [
      "A memory of home",
      forge
        ? "Lucia thought of the dent in the iron cross. She remembered the day her hammer slipped and her father told her to leave the mark."
        : "Lucia remembered the scent of the lavender sachet. For a moment she was back in the kitchen, threading a needle while her mother stripped lavender from the stems.",
    ],
    [
      "The confession",
      "“Your birth mother was human,” Mother Seraphina told her. “Your father was a demon.”",
    ],
    [
      "The cloister",
      "For two years, the sisters trained Lucia to hunt demons. Every dawn she practiced in the cloister, learning to read a shift of weight and duck before the blow came.",
    ],
    [
      "By candlelight",
      "Sister Agness taught her the ancient rites of protection. At first, Lucia could sense evil only when it was close enough to touch.",
    ],
    [
      "Eighteen",
      "By eighteen, Lucia could feel the presence of evil beyond the monastery walls. Her eyes shone a brighter blue.",
    ],
    [
      "The ceremony",
      "On Lucia’s eighteenth birthday, Mother Seraphina placed a staff in her hands before the altar at Saint Gabriel’s.",
    ],
    [
      "The first hunt",
      "Beyond the monastery, demons circled the valley. Lucia took up her staff. She would find her birth mother and hunt the demons that preyed on the living.",
    ],
  ];
}

// Isabella’s letter from Pride. Preserve manuscript wording and punctuation.
export const letter = `My Dearest child,

As I write these words, my heart aches with a mixture of sorrow and hope. I made a choice that has haunted me in many ways, but this was the darkness I have always feared. You see my child, there are forces in this world, shadows that lurk in corners unseen, which I could not shield you from if you stayed with me. Swaddled in innocence, this is the only way I can save you. The monastery, with its walls steeped in prayer and devotion, can protect you.

Know that a day will not pass without the thought of you filling my mind and broken heart. As you come of age and stand at the threshold of discovering the truths that were hidden from you, I pray you understand why I chose this path.

The darkness comes in many forms, even in love. I was compelled to leave you here from a mother’s deepest desire to protect her child, to offer you a chance at a life free from shadows that once threatened and engulfed us both.

If I am alive when you read this, you will find me and you will find out the truth. There is more to your abilities than you know. I pray you will forgive me, you are our only hope to survival.

With all my love and regret,
Your mother, Isabella`;
