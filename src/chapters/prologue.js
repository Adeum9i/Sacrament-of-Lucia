export function memories(token) {
  const forge = token === "cross";
  return [
    [
      "The midnight bell",
      "An older nun found a newborn on the steps of Saint Gabriel’s Monastery. Lucia’s name was stitched into the blanket in blue thread. Tucked inside was a letter from her mother.",
    ],
    [
      "A home by the forge",
      "A blacksmith and his wife, the village herbalist, adopted Lucia. Her father guided her hammer as they forged a tiny iron cross. Each winter, she and her mother sewed a lavender sachet for her pillow.",
    ],
    [
      "Sixteen winters",
      "At sixteen, Lucia came home to a cold forge. Someone had murdered both her parents. She buried them side by side. Long after the rain began, she stood between their graves.",
    ],
    [
      "A keepsake",
      "After the burial, Lucia set out for Saint Gabriel’s. What did she carry to remember her parents by?",
    ],
    [
      "The road home",
      forge
        ? "As she walked, Lucia ran her thumb over a dent in the iron cross. She remembered the day her hammer slipped and her father told her to leave the mark."
        : "As she walked, Lucia pressed the sachet to her cheek. For a moment she was back in the kitchen, threading a needle while her mother stripped lavender from the stems.",
    ],
    [
      "The confession",
      "“Your birth mother was human,” the abbess told her. “Your father was a demon.” For two years the sisters trained Lucia to hunt the creatures whose blood she shared.",
    ],
    [
      "The letter",
      "On Lucia’s eighteenth birthday, the abbess laid a letter on the altar. “Your mother left this with you. She made me promise to wait until today.”",
    ],
    [
      "The first hunt",
      "Beyond the monastery, demons circled the valley. Lucia took up her staff. First she would read her mother’s words. Then she would hunt whatever stood between them.",
    ],
  ];
}
export const letter =
  "My Lucia, if you wish to find me, follow the river to the drowned bell tower. A demon there can speak in my voice. If you hear me calling from the water, keep walking.";
