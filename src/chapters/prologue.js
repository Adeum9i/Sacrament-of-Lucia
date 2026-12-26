export function memories(token) {
  const forge = token === "cross";
  return [
    [
      "The midnight bell",
      "An older nun found a newborn on the steps of Saint Gabriel’s Monastery. A single word was stitched into her blanket in blue thread. Lucia.",
    ],
    [
      "A home by the forge",
      "A blacksmith and his wife, the village herbalist, adopted Lucia. " +
        (forge
          ? "Her father taught her to strike iron between breaths. Together they forged a tiny cross from his first broken hammer."
          : "Her mother taught her to gather lavender before dawn. Every winter they sewed a fresh sachet to tuck beneath Lucia’s pillow."),
    ],
    [
      "Sixteen winters",
      "Lucia came home to a cold forge. Someone had murdered both her parents. After the burial, she took " +
        (forge ? "the iron cross" : "the last lavender sachet") +
        " and walked through the rain to Saint Gabriel’s.",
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
