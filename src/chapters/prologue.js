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
      "At sixteen, Lucia returned from the market with a basket of groceries. Her home was on fire. Her parents had been murdered. The sisters were already there to take her back to Saint Gabriel’s. They had always known someone would come for the family.",
    ],
    [
      "A keepsake",
      "As the sisters led Lucia away, which memory of her parents did she hold on to?",
    ],
    [
      "The road home",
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
  "My Lucia, if you wish to find me, follow the river to the drowned bell tower. A demon there can speak in my voice. If you hear me calling from the water, keep walking.";
