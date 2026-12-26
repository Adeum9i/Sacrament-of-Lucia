// Run from the project root with FFmpeg, fontconfig and Noto Serif installed.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
const work = mkdtempSync(tmpdir() + "/lucia-");
const baby = ["foundling", 0, 0, 1254];
const home = ["prologue", 630, 0, 620];
const fire = ["fire", 0, 0, 620];
const gates = ["prologue", 630, 630, 620];
const abbey = ["chapel", 0, 0, 1536];
const films = {
  childhood: [
    [
      baby,
      0.25,
      "Sister Agness found a newborn",
      "at Saint Gabriel’s Monastery.",
    ],
    [
      baby,
      0.68,
      "Mother Seraphina named her Lucia",
      "and found a family to adopt her.",
    ],
    [
      home,
      0.04,
      "A blacksmith and his wife, the village herbalist,",
      "took Lucia home and raised her as their own.",
    ],
    [
      home,
      0.32,
      "Her father guided her hammer as they forged",
      "a little iron cross together.",
    ],
    [
      home,
      0.49,
      "Each winter, she and her mother sewed a sachet",
      "of dried lavender to keep beneath her pillow.",
    ],
    [
      fire,
      0.26,
      "At sixteen, Lucia came back from the market",
      "with a basket of groceries. Her home was on fire.",
    ],
    [
      ["fire", 630, 0, 620],
      0.04,
      "She found both her parents dead.",
      "She ran all the way to Saint Gabriel’s.",
    ],
    [
      ["fire", 0, 630, 620],
      0.22,
      "“Sister Agness, my mother and father…",
      "I found them. They’re dead.”",
    ],
  ],
  calling: [
    [
      ["fire", 0, 630, 620],
      0.48,
      "Agness held her close. “Come inside, Lucia.",
      "You can stay with us.”",
    ],
    [
      ["fire", 630, 630, 620],
      0.26,
      "That night, Mother Seraphina told her,",
      "“Your birth mother left a letter for you.”",
    ],
    [
      ["fire", 630, 630, 620],
      0.55,
      "“Her name was Isabella. She left you here",
      "because she believed we could keep you safe.”",
    ],
    [
      abbey,
      0,
      "“Your birth mother was human, Lucia.",
      "Your father was a demon.”",
    ],
    [
      ["training", 0, 0, 620],
      0.3,
      "For two years, the sisters trained Lucia",
      "to hunt demons. Each dawn began in the cloister.",
    ],
    [
      ["training", 630, 0, 620],
      0.16,
      "By candlelight, Sister Agness taught her",
      "the ancient rites of protection.",
    ],
    [
      ["training", 630, 0, 620],
      0.98,
      "At first, Lucia could sense evil only when",
      "it was close enough to touch.",
    ],
    [
      ["training", 0, 630, 620],
      0.32,
      "By eighteen, she could feel it beyond the walls.",
      "Her eyes shone a brighter blue.",
    ],
    [
      ["training", 630, 630, 620],
      0.06,
      "On Lucia’s eighteenth birthday, Mother Seraphina",
      "placed a staff in her hands.",
    ],
    [
      gates,
      0.18,
      "With her staff in hand, Lucia was ready",
      "to begin the search for her mother.",
    ],
  ],
};
for (const [film, shots] of Object.entries({
  opening: [...films.childhood, ...films.calling],
})) {
  const list = [];
  for (const [i, [[art, x, y, w], focus, a, b]] of shots.entries()) {
    const path = work + "/" + film + i;
    const h = 2 * Math.floor((w * 9) / 32);
    const height = art === "chapel" ? 1024 : art === "title" ? 940 : w;
    const start = 2 * Math.floor((y + (height - h) * focus) / 2);
    const lines = [a, b].map((line, n) => {
      writeFileSync(path + n + ".txt", line);
      return (
        "drawtext=font=Noto Serif:textfile=" +
        path +
        n +
        ".txt:fontsize=36:fontcolor=0xfff1d5:shadowcolor=black:shadowy=2:x=(w-text_w)/2:y=" +
        (575 + n * 50)
      );
    });
    const zoom = i % 2 ? "1.065-on*0.00055" : "1+on*0.00055";
    const filters = [
      "crop=" + [w, h, x, start].join(":"),
      "scale=3200:1800",
      "format=yuv444p",
      "zoompan=z='" +
        zoom +
        "':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=120:s=1280x720:fps=24",
      "setsar=1",
      ...Array.from(
        { length: 30 },
        (_, j) =>
          "drawbox=y=" +
          (420 + j * 10) +
          ":w=iw:h=10:color=black@" +
          0.8 * Math.min(j / 16, 1) +
          ":t=fill",
      ),
      ...lines,
      "fade=in:d=0.35",
      "fade=out:st=4.6:d=0.4",
    ];
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-y",
      "-i",
      "public/assets/" + art + ".png",
      "-vf",
      filters.join(","),
      "-pix_fmt",
      "yuv420p",
      "-c:v",
      "libx264",
      "-preset",
      "veryfast",
      "-crf",
      "20",
      "-threads",
      "4",
      path + ".mp4",
    ]);
    list.push("file '" + path + ".mp4'");
  }
  const card = work + "/ending.mp4";
  const closing = [
    "scale=1280:720,setsar=1",
    "drawbox=w=iw:h=ih:color=black@0.75:t=fill",
    "drawtext=font=Noto Serif:text='THE JOURNEY BEGINS':fontsize=78:fontcolor=0xffda94:x=(w-text_w)/2:y=228",
    "drawbox=x=385:y=355:w=510:h=2:color=0xbc905f:t=fill",
    "drawtext=font=Noto Serif:text='Find your mother.':fontsize=40:fontcolor=0xffefd7:x=(w-text_w)/2:y=395",
    "drawtext=font=Noto Serif:text='Hunt the demons that prey on the living.':fontsize=40:fontcolor=0xffefd7:x=(w-text_w)/2:y=455",
    "fade=in:d=0.6",
    "fade=out:st=4.4:d=0.6",
  ];
  execFileSync("ffmpeg", [
    "-loglevel",
    "error",
    "-loop",
    "1",
    "-framerate",
    "24",
    "-i",
    "public/assets/title.png",
    "-vf",
    closing.join(","),
    "-t",
    "5",
    "-pix_fmt",
    "yuv420p",
    "-c:v",
    "libx264",
    "-preset",
    "veryfast",
    "-crf",
    "20",
    "-threads",
    "4",
    card,
  ]);
  list.push("file '" + card + "'");
  writeFileSync(work + "/list", list.join("\n"));
  execFileSync("ffmpeg", [
    "-loglevel",
    "error",
    "-y",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    work + "/list",
    "-c",
    "copy",
    "-movflags",
    "+faststart",
    "public/assets/" + film + ".mp4",
  ]);
}
