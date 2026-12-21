/**
 * Every raster image on the site, resized and converted to WebP at build time
 * by vite-imagetools.
 *
 * Source art lives at full resolution in ./img; the `w=` list on each import is
 * the set of widths actually shipped, sized to ~1x and ~2x of the CSS box the
 * image renders into. Keep those lists in step with the layout, an image
 * rendered at 56px does not need a 2731px source (Skate.png used to ship 12.2MB
 * into a thumbnail).
 *
 * Each import yields `{ sources: { webp }, img: { src, w, h } }`. Pass the whole
 * object to <Mark image={...}> and it wires up srcset, a fallback src and
 * intrinsic dimensions.
 */

// Hero portrait, 112px, 144px at sm.
import headshot from "./img/headshot.jpg?w=144;288;432&format=webp&quality=80&as=picture";

// Company logos, framed tiles up to 128px (the experience stage on laptops).
import ms from "./img/ms.png?w=128;256;384&format=webp&quality=88&as=picture";
import ibm from "./img/ibm.png?w=128;256;384&format=webp&quality=88&as=picture";
import as from "./img/as.png?w=128;256;384&format=webp&quality=88&as=picture";
import sp from "./img/sp.png?w=128;256;384&format=webp&quality=88&as=picture";
import st from "./img/st.png?w=128;256;384&format=webp&quality=88&as=picture";

// Project shots, large showcase cards (up to ~520px wide, 2x retina).
import nucleus from "./img/nucleus.png?w=640;1120&format=webp&quality=84&as=picture";
import cv from "./img/cv.png?w=640;1120&format=webp&quality=84&as=picture";
import cg from "./img/cg.png?w=640;1120&format=webp&quality=84&as=picture";
import nm from "./img/nm.png?w=640;1120&format=webp&quality=84&as=picture";
import cc from "./img/cc.png?w=640;1120&format=webp&quality=84&as=picture";
import offbeat from "./img/offbeat.webp?w=640;1120&format=webp&quality=84&as=picture";
import duet from "./img/duet.png?w=640;1120&format=webp&quality=84&as=picture";
import yin from "./img/yin.png?w=640;1120&format=webp&quality=84&as=picture";
import ora from "./img/ora.png?w=640;1120&format=webp&quality=84&as=picture";
import huddle from "./img/huddle.png?w=640;1120&format=webp&quality=84&as=picture";
import factory from "./img/factory.png?w=640;1120&format=webp&quality=84&as=picture";

// Extracurricular wordmarks, wide 128–144px tiles.
import QTMA from "./img/QTMA.png?w=256;384&format=webp&quality=88&as=picture";
import QMIND from "./img/QMIND.png?w=256;384&format=webp&quality=88&as=picture";
import ICONS from "./img/ICONS.png?w=256;384&format=webp&quality=88&as=picture";

// Hobby photos, 4:3 cards up to ~340px wide, object-cover.
import Football from "./img/Football.png?w=400;800&format=webp&quality=80&as=picture";
import Hockey from "./img/Hockey.png?w=400;800&format=webp&quality=80&as=picture";
import Skate from "./img/Skate.png?w=400;800&format=webp&quality=80&as=picture";
import Shoe from "./img/Shoe.png?w=400;800&format=webp&quality=80&as=picture";
// Workout.png carries its rotation in EXIF, which the resize drops, so turn it here.
import Workout from "./img/Workout.png?w=400;800&rotate=90&format=webp&quality=80&as=picture";
import hiking from "./img/hiking.jpg?w=400;800&format=webp&quality=80&as=picture";

// Book covers, 56x84.
import ah from "./img/ah.jpg?w=112;224&format=webp&quality=82&as=picture";
import aia from "./img/aia.jpg?w=112;224&format=webp&quality=82&as=picture";

/** What vite-imagetools returns for `as=picture`. */
export type Picture = {
  sources: { webp: string };
  img: { src: string; w: number; h: number };
};

export const IMAGES = {
  headshot,
  ms,
  ibm,
  as,
  sp,
  st,
  nucleus,
  cv,
  cg,
  nm,
  cc,
  offbeat,
  yin,
  duet,
  ora,
  huddle,
  factory,
  QTMA,
  QMIND,
  ICONS,
  Football,
  Hockey,
  Skate,
  Shoe,
  Workout,
  hiking,
  ah,
  aia,
} satisfies Record<string, Picture>;

export type ImageKey = keyof typeof IMAGES;
