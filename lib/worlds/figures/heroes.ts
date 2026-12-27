import type { Figure } from "@/lib/worlds/figures/types";
import { disc, folds, line, shape, within } from "@/lib/worlds/shared";

// The original cast of SakuraKeys, one hero for each world.

/** Akari of Moonlit Blade: crane-white hair, a night-blue coat, a paper lantern. */
export const akari: Figure = (ctx, wind, time) => {
  const w = wind * 18;
  const skin = "#efcdb8";
  shape(
    ctx,
    "#2a2d55",
    "M-84 520 L84 520 L108 800 Q56 826 14 804 L0 640 L-14 804 Q-56 826 -108 800 Z"
  );
  shape(
    ctx,
    "#d9d6e6",
    "M-80 796 L-26 800 L-34 955 L-72 955 Z M26 800 L80 796 L72 955 L34 955 Z"
  );
  shape(ctx, "#3a2430", "M-84 948 H-24 V984 H-92 Z M24 948 H84 L92 984 H24 Z");
  // sword across the back of the hips
  line(ctx, "#141226", 20, "M-226 620 L96 486");
  line(ctx, "#e6b95a", 26, "M96 486 L102 483");
  line(ctx, "#b0455f", 17, "M112 479 L186 448");
  const coat = `M-54 168 C-104 176 -132 204 -146 268 L-190 ${500 + w * 0.3} L-118 ${522 + w * 0.3} L-104 430 L-${140 + w} ${770 - w * 0.4} Q-40 ${742 + w} 0 ${694 + w * 0.3} Q50 ${746 + w} ${152 + w * 1.6} ${762 + w} L104 430 L118 522 L190 500 L146 268 C132 204 104 176 54 168 Z`;
  shape(ctx, "#28357e", coat);
  within(ctx, coat, () => {
    // three moons rising along the hem
    for (const [x, y, r] of [
      [-92, 690, 54],
      [96, 660, 42],
      [20, 590, 26],
    ]) {
      disc(ctx, x + w * 0.6, y, r, "#dfe3ff");
      disc(ctx, x + w * 0.6 + r * 0.4, y - r * 0.18, r * 0.86, "#28357e");
    }
  });
  folds(ctx, coat, [
    "M-92 420 L-112 760",
    "M88 420 L118 750",
    "M-30 470 L-46 740",
    "M34 470 L44 720",
  ]);
  shape(ctx, "#b0455f", "M-98 432 Q0 458 98 432 L100 482 Q0 508 -100 482 Z");
  shape(
    ctx,
    "#c95a74",
    `M-26 440 L-66 410 L-60 500 Z M26 440 L66 410 L60 500 Z M-20 470 L-${40 + w} ${640 + w} L-${4 + w} 630 L4 470 Z`
  );
  // lantern
  line(ctx, skin, 34, "M170 500 L176 520");
  line(ctx, "#4a3226", 9, "M176 526 L250 516");
  const sway = Math.sin(time * 1.3) * 8;
  line(ctx, "#4a3226", 5, `M250 516 L${250 + sway} 560`);
  shape(
    ctx,
    "#ffd592",
    `M${222 + sway} 566 h56 q20 46 0 92 h-56 q-20 -46 0 -92 Z`
  );
  line(
    ctx,
    "#b0702c",
    5,
    `M${216 + sway} 590 h68 M${213 + sway} 612 h74 M${216 + sway} 636 h68`
  );
  shape(
    ctx,
    "#3a2430",
    `M${222 + sway} 556 h56 v14 h-56 Z M${222 + sway} 654 h56 v14 h-56 Z`
  );
  shape(
    ctx,
    skin,
    "M-24 116 L24 116 L28 178 L-28 178 Z M-54 60 Q-68 80 -50 104 Z M54 60 Q68 80 50 104 Z"
  );
  shape(
    ctx,
    "#e9e6f7",
    "M0 -14 C42 -14 62 16 60 66 C58 110 38 136 0 136 C-38 136 -58 110 -60 66 C-62 16 -42 -14 0 -14 Z"
  );
  shape(
    ctx,
    "#f5f3ff",
    `M-26 14 C-80 40 -${110 + w} 160 -${96 + w * 1.6} 300 C-${92 + w * 1.6} 370 -${120 + w * 2} 420 -${150 + w * 2.4} ${470 + w} C-${70 + w * 1.6} 440 -${30 + w} 380 -${36 + w} 280 C-${40 + w * 0.6} 180 -10 110 26 14 Z`
  );
  line(
    ctx,
    "rgba(120, 124, 180, 0.45)",
    6,
    `M-20 40 C-60 110 -${78 + w} 200 -${74 + w * 1.4} 320 M0 30 C-40 110 -${54 + w} 200 -${56 + w * 1.2} 330 M30 20 Q40 70 24 116`
  );
  shape(ctx, "#b0455f", "M-34 4 H32 V28 H-34 Z");
};

/** Yuki, Akari's white fox. */
export const fox: Figure = (ctx, wind, time) => {
  const flick = time % 5 < 0.25 ? 16 : 0;
  const tail = Math.sin(time * 1.2) * 26 + wind * 14;
  shape(
    ctx,
    "#dfe2f4",
    `M120 900 C330 960 ${470 + tail} 780 ${400 + tail} 480 C${392 + tail} 400 ${330 + tail} 420 ${318 + tail} 500 C300 640 200 740 90 760 Z`
  );
  shape(
    ctx,
    "#f6b9a4",
    `M${400 + tail} 480 C${392 + tail} 400 ${330 + tail} 420 ${318 + tail} 500 C${340 + tail} 540 ${380 + tail} 540 ${404 + tail} 520 Z`
  );
  shape(
    ctx,
    "#eef0fb",
    "M-90 380 C-190 560 -210 800 -190 984 L190 984 C220 800 170 560 90 380 Z"
  );
  line(
    ctx,
    "rgba(110, 118, 170, 0.3)",
    12,
    "M-60 700 L-70 980 M60 700 L70 980 M0 480 L0 900"
  );
  shape(
    ctx,
    "#f4f5ff",
    `M-150 120 L-${176 + flick} -60 L-60 30 Q0 10 60 30 L176 -60 L150 120 C170 260 90 400 0 420 C-90 400 -170 260 -150 120 Z`
  );
  shape(
    ctx,
    "#f0a48e",
    `M-134 90 L-${156 + flick} -16 L-84 44 Z M134 90 L156 -16 L84 44 Z`
  );
  line(ctx, "#c65a6c", 12, "M-60 110 Q-20 80 0 130 Q20 80 60 110");
};

/** Hoshi of Comet Twilight, who has waited all year for tonight. */
export const hoshi: Figure = (ctx, wind) => {
  const w = wind * 18;
  const skin = "#eec5ab";
  shape(
    ctx,
    "#2f3560",
    "M-66 640 L-10 640 L-14 830 L-58 830 Z M10 640 L66 640 L58 830 L14 830 Z"
  );
  shape(
    ctx,
    "#c8553d",
    "M-74 800 L-6 800 L-8 984 L-92 984 Q-90 940 -68 930 Z M6 800 L74 800 L68 930 Q90 940 92 984 L8 984 Z"
  );
  // pointing at the sky
  line(ctx, "#e8a83c", 62, "M-104 250 L-192 150 L-222 40");
  line(ctx, skin, 30, "M-226 18 L-234 -22");
  line(ctx, "#e8a83c", 62, "M108 250 L158 390 L142 500");
  line(ctx, skin, 32, "M138 540 L138 548");
  const coat = `M-54 176 C-106 184 -130 210 -134 280 L-${128 + w * 0.3} ${668 + w * 0.4} Q0 ${708 + w} ${136 + w} ${664 + w * 0.4} L134 280 C130 210 106 184 54 176 Z`;
  shape(ctx, "#f0b446", coat);
  folds(ctx, coat, [
    "M-88 300 L-92 690",
    "M88 300 L98 690",
    "M-24 520 L-32 700",
    "M36 520 L44 700",
  ]);
  // a satchel full of star maps
  shape(ctx, "#6c4630", "M-78 420 L78 420 L84 566 Q0 586 -84 566 Z");
  shape(ctx, "#835739", "M-84 408 L84 408 L78 484 Q0 508 -78 484 Z");
  line(ctx, "#4d2f20", 13, "M-70 410 L-54 190 M70 410 L54 190");
  line(ctx, "#f2ead6", 26, "M-52 398 L62 386");
  shape(ctx, skin, "M-24 122 L24 122 L28 180 L-28 180 Z");
  // short teal hair with a star clip, under the wind
  shape(
    ctx,
    "#1f5a6b",
    `M0 -14 C50 -14 74 20 74 70 C74 96 ${84 + w * 0.5} 118 ${96 + w} 130 L58 134 L44 150 L22 136 L0 152 L-22 136 L-46 150 L-58 132 L-${84 - w * 0.5} 132 C-74 112 -74 96 -74 70 C-74 20 -50 -14 0 -14 Z`
  );
  line(
    ctx,
    "rgba(120, 210, 220, 0.45)",
    7,
    "M-38 22 C-50 60 -46 100 -48 124 M0 6 L0 128 M38 22 C50 60 44 100 48 122"
  );
  shape(
    ctx,
    "#ffd968",
    "M50 22 L57 40 L76 41 L61 53 L67 71 L50 60 L34 71 L40 53 L25 41 L44 40 Z"
  );
  // the long knitted scarf
  shape(ctx, "#4f7fd0", "M-68 164 Q0 200 68 164 L74 204 Q0 238 -74 204 Z");
  shape(
    ctx,
    "#4f7fd0",
    `M30 196 C${110 + w} 210 ${160 + w * 1.4} 300 ${272 + w * 2} ${280 - w * 1.4} L${280 + w * 2} ${330 - w * 1.4} C${160 + w * 1.4} 356 ${90 + w} 280 20 222 Z`
  );
  line(
    ctx,
    "#dfe9ff",
    9,
    `M${222 + w * 1.7} ${292 - w} L${230 + w * 1.7} ${338 - w} M${190 + w * 1.5} ${290 - w * 0.6} L${194 + w * 1.5} ${334 - w * 0.6}`
  );
};

/** Hoshi's brass telescope, and the cat that sleeps beside it. */
export const telescope: Figure = (ctx, _wind, time) => {
  line(ctx, "#4b3526", 24, "M0 420 L-190 984 M0 420 L190 984 M0 420 L20 984");
  line(ctx, "#6d4c34", 10, "M-110 744 L116 744");
  ctx.save();
  ctx.translate(0, 390);
  ctx.rotate(-0.62);
  shape(ctx, "#b9853c", "M-230 -34 H150 V34 H-230 Z");
  shape(ctx, "#8c5f28", "M150 -48 H330 V48 H150 Z M-300 -20 H-230 V20 H-300 Z");
  shape(
    ctx,
    "#f1d08a",
    "M-230 -34 H150 V-18 H-230 Z M150 -48 H330 V-30 H150 Z"
  );
  shape(
    ctx,
    "#5f3f1c",
    "M136 -52 H156 V52 H136 Z M314 -54 H336 V54 H314 Z M-240 -40 H-222 V40 H-240 Z"
  );
  ctx.restore();
  // a sitting cat
  const tail = Math.sin(time * 1.5) * 24;
  line(
    ctx,
    "#1d1a2c",
    26,
    `M330 960 C430 970 ${470 + tail} 900 ${440 + tail} 830`
  );
  shape(
    ctx,
    "#241f36",
    "M230 984 C210 860 230 780 280 760 C340 780 370 860 352 984 Z M226 780 L222 690 L256 716 H306 L340 690 L336 780 C330 826 232 826 226 780 Z"
  );
};

/** Kage of Neon Ronin, who works the rooftops when it rains. */
export const kage: Figure = (ctx, wind) => {
  const w = wind * 18;
  shape(
    ctx,
    "#1a1728",
    "M-80 520 L80 520 L92 900 L34 900 L2 640 L-34 900 L-92 900 Z"
  );
  shape(
    ctx,
    "#262236",
    "M-98 880 H-28 V984 H-110 Z M28 880 H98 L110 984 H28 Z"
  );
  line(ctx, "#20e6ff", 7, "M-102 966 H-30 M30 966 H102");
  // blade held low, glowing in the wet air
  ctx.save();
  ctx.shadowColor = "#20e6ff";
  ctx.shadowBlur = 34;
  shape(ctx, "#d8fbff", "M196 556 L470 868 L458 872 L184 570 Z");
  ctx.restore();
  line(ctx, "#4a2f5c", 22, "M136 494 L190 560");
  shape(
    ctx,
    "#ff4fa0",
    `M-40 176 C-${120 + w} 170 -${170 + w} 230 -${290 + w * 1.7} ${200 - w} L-${300 + w * 1.7} ${252 - w} C-${180 + w} 284 -${110 + w} 240 -40 230 Z`
  );
  const coat = `M-58 170 C-112 178 -140 206 -150 270 L-176 ${520 + w * 0.2} L-116 532 L-106 430 L-${150 + w} ${850 - w * 0.5} Q-60 ${812 + w} -8 ${846 + w * 0.4} L0 620 L10 ${846 + w * 0.4} Q70 ${816 + w} ${156 + w * 1.4} ${838 + w * 0.6} L106 430 L116 532 L176 520 L150 270 C140 206 112 178 58 170 Z`;
  shape(ctx, "#2a2342", coat);
  folds(ctx, coat, [
    "M-96 420 L-116 830",
    "M94 420 L120 820",
    "M-44 480 L-60 830",
    "M44 480 L60 830",
  ]);
  line(ctx, "#ff4fa0", 6, "M0 200 V600 M-94 380 H94");
  line(ctx, "#20e6ff", 6, "M-60 230 L0 290 L60 230");
  shape(
    ctx,
    "#d6a68e",
    "M116 510 H168 V548 H122 Z M-168 510 H-116 V548 H-162 Z"
  );
  shape(ctx, "#ff4fa0", "M-66 162 Q0 200 66 162 L72 206 Q0 240 -72 206 Z");
  shape(ctx, "#1b1528", "M-52 50 H52 V130 Q0 160 -52 130 Z");
  const hat = ctx.createLinearGradient(0, -70, 0, 90);
  hat.addColorStop(0, "#7d6a62");
  hat.addColorStop(1, "#3a2d38");
  shape(ctx, hat, "M0 -74 Q70 -10 196 66 Q0 112 -196 66 Q-70 -10 0 -74 Z");
  line(
    ctx,
    "rgba(20, 10, 26, 0.5)",
    5,
    "M0 -70 L-120 76 M0 -70 L-50 90 M0 -70 L30 92 M0 -70 L110 78"
  );
};

/** Bit, a stray robot cat. */
export const robotCat: Figure = (ctx, _wind, time) => {
  const tail = Math.sin(time * 2) * 40;
  line(
    ctx,
    "#2b2f45",
    34,
    `M170 900 C360 940 ${440 + tail} 780 ${380 + tail} 600`
  );
  disc(ctx, 380 + tail, 596, 24, "#20e6ff");
  shape(
    ctx,
    "#3a4060",
    "M-150 470 C-220 640 -220 860 -190 984 H190 C220 860 220 640 150 470 Z"
  );
  shape(ctx, "#4a5278", "M-90 560 H90 V760 Q0 800 -90 760 Z");
  disc(ctx, 0, 660, 36, "#0c1020");
  disc(ctx, 0, 660, 20 + Math.sin(time * 3) * 4, "#20e6ff");
  shape(
    ctx,
    "#464e74",
    "M-220 180 L-216 -30 L-100 70 H100 L216 -30 L220 180 V360 Q220 460 120 460 H-120 Q-220 460 -220 360 Z"
  );
  shape(
    ctx,
    "#0c1020",
    "M-170 170 H170 V350 Q170 390 130 390 H-130 Q-170 390 -170 350 Z"
  );
  const open = time % 4.2 < 0.16 ? 6 : 46;
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#ffd84a";
    ctx.beginPath();
    ctx.ellipse(side * 78, 268, 30, open, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};

/** Captain Mio of Grand Voyage. */
export const mio: Figure = (ctx, wind) => {
  const w = wind * 20;
  const skin = "#c98d68";
  shape(
    ctx,
    "#ece2cc",
    "M-78 520 L78 520 L82 770 L18 770 L0 630 L-18 770 L-82 770 Z"
  );
  shape(
    ctx,
    "#4a2a1c",
    "M-90 740 L-12 740 L-12 984 L-96 984 Z M12 740 L90 740 L96 984 L12 984 Z"
  );
  line(ctx, "#6d432c", 12, "M-90 752 L-14 752 M14 752 L90 752");
  // arm holding the spyglass out to sea
  line(ctx, "#1d5a68", 60, "M-104 246 L-196 214 L-214 150");
  line(ctx, skin, 30, "M-216 118 L-214 104");
  line(ctx, "#8a5a28", 26, "M-196 86 L-256 78");
  line(ctx, "#e7b95c", 36, "M-262 76 L-344 64");
  line(ctx, "#1d5a68", 60, "M108 246 L168 370 L108 470");
  const coat = `M-58 170 C-108 178 -134 206 -140 270 L-104 340 L-98 520 L-${134 + w} ${812 - w * 0.4} Q-60 ${776 + w} -6 ${816 + w * 0.4} L0 600 L14 ${812 + w * 0.4} Q100 ${790 + w} ${206 + w * 1.8} ${746 + w} C${160 + w} 660 110 600 98 520 L104 340 L140 270 C134 206 108 178 58 170 Z`;
  shape(ctx, "#1f7080", coat);
  folds(ctx, coat, [
    "M-80 340 L-96 800",
    "M80 340 L120 780",
    "M-36 560 L-46 800",
    `M50 540 L${110 + w} 780`,
  ]);
  line(
    ctx,
    "#e7b95c",
    8,
    `M-${134 + w} ${806 - w * 0.4} Q-60 ${770 + w} -8 ${808 + w * 0.4} M14 ${806 + w * 0.4} Q100 ${784 + w} ${204 + w * 1.8} ${740 + w}`
  );
  shape(ctx, "#7a4a2c", "M-100 486 Q0 512 100 486 L102 530 Q0 556 -102 530 Z");
  shape(ctx, "#e7b95c", "M-20 498 H20 V542 H-20 Z");
  shape(ctx, "#f2e9d6", "M-60 166 Q0 200 60 166 L64 206 Q0 236 -64 206 Z");
  shape(
    ctx,
    skin,
    "M-26 116 L26 116 L30 180 L-30 180 Z M-54 62 Q-68 82 -50 106 Z M54 62 Q68 82 50 106 Z"
  );
  // a thick copper braid
  shape(
    ctx,
    "#8e4424",
    "M-58 40 C-62 104 -38 136 0 136 C38 136 62 104 58 40 Z"
  );
  for (let i = 0; i < 7; i++) {
    const x = 6 + i * 4 + w * i * 0.16;
    shape(
      ctx,
      i % 2 ? "#a4532c" : "#8e4424",
      `M${x - 30 + i * 2} ${112 + i * 44} Q${x} ${98 + i * 44} ${x + 30 - i * 2} ${112 + i * 44} Q${x + 26 - i * 2} ${166 + i * 44} ${x} ${174 + i * 44} Q${x - 26 + i * 2} ${166 + i * 44} ${x - 30 + i * 2} ${112 + i * 44} Z`
    );
  }
  shape(ctx, "#e7b95c", `M${10 + w} 412 h44 v18 h-44 Z`);
  // the captain's hat and its feather
  shape(
    ctx,
    "#173a52",
    "M-126 40 C-120 -20 -70 -6 -58 -26 C-40 -72 40 -72 58 -26 C70 -6 120 -20 126 40 Q0 78 -126 40 Z"
  );
  line(ctx, "#e7b95c", 8, "M-124 40 Q0 76 124 40");
  shape(
    ctx,
    "#f6efe0",
    `M66 -14 C${120 + w} -110 ${200 + w * 1.6} -120 ${262 + w * 2} ${-70 - w} C${210 + w * 1.6} -60 ${140 + w} -20 76 14 Z`
  );
};
