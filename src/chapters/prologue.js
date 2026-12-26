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
      "“Your birth mother was human,” Mother Seraphina told her. “Your father was a demon.” For two years the sisters trained Lucia to hunt the creatures whose blood she shared.",
    ],
    [
      "Eighteen",
      "On her eighteenth birthday, Lucia stood before the altar at Saint Gabriel’s.",
    ],
    [
      "The first hunt",
      "Beyond the monastery, demons circled the valley. Lucia took up her staff. She would find her birth mother and hunt the demons that preyed on the living.",
    ],
  ];
}
export const letter =
  "My dearest child, I left you at the monastery because I could not keep you safe with me. I think of you every day. If I am alive when you read this, find me. There is more to your abilities than you know. With all my love and regret, your mother, Isabella.";
