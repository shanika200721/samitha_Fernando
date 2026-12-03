// Turns the originals in /imgs into small WebP files in /public/photos and
// writes src/data/photos.json (sizes). Run: npm run images
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "public/photos");

// name: [source file, crop as fractions {top, bottom, left, right} to cut off]
const list = {
  whiteboard: ["teaching-classes/510969758_23906958872326370_4473092001237436549_n.jpg", { bottom: 0.1 }],
  logs: ["teaching-classes/512021867_23906962878992636_2310689220356909913_n.jpg", { bottom: 0.1 }],
  "final-2024-si": ["seminar/511123096_23906961115659479_6562983557557678762_n.jpg", { bottom: 0.1 }],
  "final-2024-en": ["seminar/512740142_23906002939088630_1902847494558686542_n.jpg", { bottom: 0.1 }],
  hall: ["seminar/512737143_23906004942421763_4219103311918798231_n.jpg", { bottom: 0.07 }],
  "final-2025": ["seminar/626867603_25880499038305667_4944843971550789012_n.jpg"],
  "seminar-blue": ["seminar/627499739_25904936855861885_3224339380631898997_n.jpg"],
  "last-day-2025": ["seminar/633426451_26000064296349140_7149453686071713775_n.jpg", { bottom: 0.08 }],
  "last-day-batch": ["seminar/513937770_23943559678666289_1196354297857286396_n.jpg", { bottom: 0.09 }],
  champions: ["champion-league-special paper series/541191777_24482387118116873_3134104232145321459_n.jpg"],
  bat: ["teaching-classes/511540880_23906274532394804_4382792739427013037_n.jpg", { bottom: 0.08 }],
  "online-accounting": ["other events/513616571_23906246519064272_2637269834704475600_n.jpg"],
  // cropped above the number plate on purpose
  car: ["other events/576948633_25085445014477744_1138338260343857563_n.jpg", { top: 0.33, bottom: 0.235 }],
  cockpit: ["other events/511047686_23909732475382343_5509563760894485652_n.jpg"],
  airport: ["other events/521403916_24136877916001130_1848457391064466137_n.jpg"],
  kiriwehera: ["religions/592897272_25349274281428148_5200325597771117054_n.jpg"],
  hills: ["vacation/511294061_23915040098184914_3150007179766787844_n.jpg"],
  universal: ["vacation/512008986_23910776688611255_1839764642740123110_n.jpg"],
  "maldives-chair": ["vacation/607208430_25583580121330895_8128128903720960712_n.jpg"],
  "maldives-sea": ["vacation/607432227_25583583017997272_2780365391867168681_n.jpg"],
  "give-truck": ["volunterring-donations/607691429_25571685499187024_6665210515378294806_n.jpg"],
  "give-village": ["volunterring-donations/607870420_25571688945853346_5512164593212367384_n.jpg"],
  "give-speech": ["volunterring-donations/637469478_26014652501556986_965740952152729107_n.jpg"],
};

fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(path.join(root, "src/data"), { recursive: true });
const meta = {};
for (const [name, [file, c = {}]] of Object.entries(list)) {
  const src = path.join(root, "imgs", file);
  const m = await sharp(src).metadata();
  const { top = 0, bottom = 0, left = 0, right = 0 } = c;
  const box = {
    left: Math.round(m.width * left),
    top: Math.round(m.height * top),
    width: Math.floor(m.width * (1 - left - right)),
    height: Math.floor(m.height * (1 - top - bottom)),
  };
  const big = Math.min(1600, box.width);
  const small = Math.min(800, box.width);
  for (const [w, tag] of [[big, "lg"], [small, "sm"]])
    await sharp(src).extract(box).resize(w).webp({ quality: 74 }).toFile(path.join(out, `${name}-${tag}.webp`));
  meta[name] = { w: big, h: Math.round((big * box.height) / box.width), sm: small };
}
// Hero cut-out: trim the empty space around the figure.
const trimmed = await sharp(path.join(root, "assets-src/samitha-cutout.png"))
  .trim({ threshold: 20 })
  .toBuffer({ resolveWithObject: true });
const { width, height } = trimmed.info;
const cut = await sharp(trimmed.data)
  .extract({ left: 0, top: 0, width, height: Math.round(height * 0.74) })
  .toBuffer();
for (const [w, tag] of [[1000, "lg"], [560, "sm"]]) {
  const i = await sharp(cut).resize(w).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(out, `cutout-${tag}.webp`));
  if (tag === "lg") meta.cutout = { w: i.width, h: i.height, sm: 560 };
}
fs.writeFileSync(path.join(root, "src/data/photos.json"), JSON.stringify(meta, null, 2) + "\n");
console.log(`${Object.keys(meta).length} photos written`);
