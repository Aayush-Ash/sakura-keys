import type { Figure } from "@/lib/worlds/figures/types";
import { disc, folds, halo, line, shape, within } from "@/lib/worlds/shared";

/** Wren of Kite Town, who delivers letters by rooftop and by wing. */
export const wren: Figure = (ctx, wind) => {
  const w = wind * 14;
  const skin = "#e2b08e";
  shape(
    ctx,
    "#6b5a48",
    "M-78 510 L78 510 L84 760 L20 760 L0 630 L-20 760 L-84 760 Z"
  );
  shape(
    ctx,
    "#efe6d2",
    "M-78 750 L-24 750 L-28 880 L-72 880 Z M24 750 L78 750 L72 880 L28 880 Z"
  );
  shape(ctx, "#8a4a2c", "M-82 860 H-18 V984 H-96 Z M18 860 H82 L96 984 H18 Z");
  // folded canvas wings on a wooden frame
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side, 1);
    const sail = `M40 196 L214 ${96 - w} L${262 + w * 0.4} 300 L${214 + w * 0.5} 560 L${132 + w * 0.3} 700 L60 470 Z`;
    shape(ctx, side < 0 ? "#f1dfb8" : "#e9d3a4", sail);
    within(ctx, sail, () => {
      shape(
        ctx,
        "#d0603c",
        "M150 60 L300 60 L300 330 L236 330 Z M60 560 L260 560 L200 760 L60 760 Z"
      );
    });
    folds(
      ctx,
      sail,
      ["M60 260 L220 300", "M64 360 L206 500", "M66 440 L150 640"],
      10
    );
    line(
      ctx,
      "#7c5334",
      12,
      `M44 210 L214 ${98 - w} M50 300 L${258 + w * 0.4} 302 M56 400 L${212 + w * 0.5} 556 M60 470 L${134 + w * 0.3} 696`
    );
    ctx.restore();
  }
  line(ctx, "#5f7fae", 58, "M-104 250 L-152 380 L-136 490");
  line(ctx, "#5f7fae", 58, "M104 250 L152 380 L136 490");
  line(ctx, skin, 32, "M-132 530 L-132 540 M132 530 L132 540");
  const shirt =
    "M-54 170 C-104 178 -126 204 -130 262 L-96 330 L-88 520 Q0 544 88 520 L96 330 L130 262 C126 204 104 178 54 170 Z";
  shape(ctx, "#6d8fc0", shirt);
  // the letter bag
  shape(ctx, "#a86a3c", "M-74 262 L74 262 L82 470 Q0 494 -82 470 Z");
  shape(ctx, "#c07f4b", "M-80 250 L80 250 L72 356 Q0 388 -72 356 Z");
  shape(ctx, "#f7edd6", "M-34 300 H34 V344 H-34 Z");
  line(ctx, "#b0452f", 5, "M-34 300 L0 326 L34 300");
  shape(
    ctx,
    "#e9d9b4",
    "M-50 226 L-10 214 L-6 252 L-46 252 Z M4 220 L50 232 L46 252 L6 252 Z"
  );
  shape(
    ctx,
    skin,
    "M-26 116 L26 116 L30 178 L-30 178 Z M-55 60 Q-69 80 -51 104 Z M55 60 Q69 80 51 104 Z"
  );
  // sandy curls, aviator cap and goggles
  shape(
    ctx,
    "#b98044",
    "M-56 70 L-74 96 L-56 104 L-60 128 L-34 122 L-20 144 L0 126 L20 146 L34 122 L58 130 L56 104 L74 98 L56 70 Z"
  );
  shape(
    ctx,
    "#7a4a30",
    "M0 -20 C46 -20 64 14 62 74 Q0 104 -62 74 C-64 14 -46 -20 0 -20 Z"
  );
  line(ctx, "#4d2c1c", 14, "M-62 46 Q0 74 62 46");
  shape(ctx, "#d9a950", "M-70 30 h22 v34 h-22 Z M48 30 h22 v34 h-22 Z");
  shape(
    ctx,
    "#d0603c",
    `M-52 164 Q0 192 52 164 L56 196 Q0 224 -56 196 Z M-40 190 C-${100 + w} 200 -${130 + w} 260 -${196 + w * 1.8} ${240 - w} L-${190 + w * 1.8} ${280 - w} C-${120 + w} 300 -${80 + w} 240 -36 216 Z`
  );
};

/** Io of the Quiet Horizon, who keeps small planets in orbit. */
export const io: Figure = (ctx, wind, time) => {
  const w = wind * 16;
  const orbit = (front: boolean) => {
    for (const [i, planet] of [
      { color: "#ffb869", rgb: "255, 170, 90", r: 26, speed: 0.7, size: 1 },
      {
        color: "#7fe0d4",
        rgb: "110, 230, 215",
        r: 19,
        speed: 1.05,
        size: 0.82,
      },
      {
        color: "#f59ad0",
        rgb: "245, 140, 205",
        r: 15,
        speed: 0.86,
        size: 1.14,
      },
    ].entries()) {
      const a = time * planet.speed + i * 2.2;
      if (Math.sin(a) > 0 !== front) {
        continue;
      }
      const x = Math.cos(a) * 290 * planet.size;
      const y = 400 + Math.sin(a) * 74 * planet.size - Math.cos(a) * 60;
      halo(ctx, x, y, planet.r * 4.2, planet.rgb, 0.6);
      disc(ctx, x, y, planet.r, planet.color);
      disc(
        ctx,
        x + planet.r * 0.3,
        y + planet.r * 0.2,
        planet.r * 0.76,
        "rgba(20, 10, 50, 0.3)"
      );
    }
  };
  orbit(false);
  // robe that ends in mist, a little above the water
  const robe = ctx.createLinearGradient(0, 180, 0, 980);
  robe.addColorStop(0, "#4b3a94");
  robe.addColorStop(0.65, "#2c4a9c");
  robe.addColorStop(1, "rgba(70, 150, 220, 0)");
  const cloth = `M-52 170 C-104 178 -128 208 -132 280 L-104 420 C-120 600 -${150 + w * 0.5} 760 -${190 + w} 970 Q0 ${900 + w} ${194 + w * 1.4} 970 C${150 + w} 760 120 600 104 420 L132 280 C128 208 104 178 52 170 Z`;
  shape(ctx, robe, cloth);
  within(ctx, cloth, () => {
    for (let i = 0; i < 70; i++) {
      const x = ((i * 137) % 380) - 190;
      const y = 300 + ((i * 211) % 620);
      const glow = 0.35 + 0.35 * Math.sin(time * 2 + i);
      disc(ctx, x, y, 2 + (i % 4), `rgba(230, 236, 255, ${glow})`);
    }
  });
  folds(
    ctx,
    cloth,
    [
      "M-70 440 L-110 920",
      "M70 440 L112 920",
      "M-16 500 L-30 920",
      "M24 500 L40 920",
    ],
    12
  );
  // wide sleeves, palms lifted
  shape(
    ctx,
    "#5a47aa",
    `M-116 220 L-252 336 L-${236 + w * 0.4} ${470 + w} L-170 420 L-100 340 Z M116 220 L252 336 L${236 + w * 0.6} ${470 + w} L170 420 L100 340 Z`
  );
  line(ctx, "#e7bfb2", 28, "M-256 334 L-280 306 M256 334 L280 306");
  line(ctx, "#ffb869", 9, "M-104 424 Q0 450 104 424");
  shape(ctx, "#e7bfb2", "M-24 116 L24 116 L28 176 L-28 176 Z");
  // long hair, drifting as if under water
  const hair = ctx.createLinearGradient(0, 0, 0, 560);
  hair.addColorStop(0, "#38205c");
  hair.addColorStop(0.6, "#7a3f9c");
  hair.addColorStop(1, "rgba(240, 150, 200, 0.1)");
  const d = Math.sin(time * 0.8) * 26;
  shape(
    ctx,
    hair,
    `M0 -16 C50 -16 70 22 68 80 C70 190 ${110 + d} 250 ${96 + d} 360 C${90 + d} 440 ${140 + d * 1.5} 480 ${128 + d * 1.6} 560 C${60 + d} 520 ${20 + d} 460 ${10 + d * 0.6} 400 C${-20 + d} 480 ${-60 + d} 510 ${-110 + d * 1.4} 548 C${-90 + d} 460 ${-100 + d * 0.6} 380 ${-90 + d * 0.5} 300 C-86 220 -70 180 -68 80 C-70 22 -50 -16 0 -16 Z`
  );
  line(
    ctx,
    "rgba(220, 170, 240, 0.35)",
    6,
    `M-34 24 C-50 130 -46 230 ${-54 + d * 0.4} 380 M0 6 C-6 130 6 230 ${4 + d * 0.5} 360 M36 24 C48 130 50 230 ${66 + d * 0.7} 400`
  );
  // crescent circlet
  line(ctx, "#ffd98a", 8, "M-64 44 Q0 76 64 44");
  line(ctx, "#ffd98a", 9, "M-34 -36 Q0 0 34 -36");
  orbit(true);
};

/** Ren of Sky Canyon and her wind staff. */
export const ren: Figure = (ctx, wind, time) => {
  const w = wind * 16;
  const skin = "#b9805c";
  const trousers =
    "M-80 500 L80 500 L116 760 L96 850 L44 850 L2 640 L-44 850 L-96 850 L-116 760 Z";
  shape(ctx, "#f1ead9", trousers);
  folds(ctx, trousers, ["M-50 560 L-84 840", "M50 560 L84 840"]);
  shape(
    ctx,
    "#8a5a3a",
    "M-98 836 H-40 V984 H-106 Z M40 836 H98 L106 984 H40 Z"
  );
  line(
    ctx,
    "#5f3b24",
    7,
    "M-98 870 L-42 886 M-98 910 L-42 926 M42 886 L98 870 M42 926 L98 910"
  );
  // staff, planted; wind curls around its head
  line(ctx, "#6d4428", 18, "M214 984 L190 -80");
  line(ctx, "#e3b553", 24, "M192 -10 L190 -70");
  for (let i = 0; i < 3; i++) {
    const a = time * (1.6 + i * 0.3) + i * 2.1;
    ctx.strokeStyle = `rgba(214, 246, 244, ${0.75 - i * 0.18})`;
    ctx.lineWidth = 9 - i * 2;
    ctx.beginPath();
    ctx.ellipse(190, -70, 70 + i * 40, 26 + i * 14, -0.3, a, a + 3.6);
    ctx.stroke();
  }
  line(ctx, skin, 46, "M-116 250 L-170 370 L-110 456");
  line(ctx, skin, 46, "M116 250 L186 350 L204 270");
  const vest = `M-56 170 C-102 178 -124 200 -126 246 L-100 320 L-90 500 L-${96 + w * 0.4} ${690 + w * 0.5} L-${20 + w * 0.2} 712 L0 520 L24 712 L${104 + w * 0.8} ${684 + w * 0.5} L90 500 L100 320 L126 246 C124 200 102 178 56 170 Z`;
  shape(ctx, "#2d8f8c", vest);
  folds(ctx, vest, ["M-66 320 L-66 690", "M66 320 L70 690"]);
  // a white mountain ridge across the back
  within(ctx, vest, () => {
    shape(
      ctx,
      "#f1ead9",
      "M-140 420 L-84 340 L-50 380 L0 290 L46 366 L78 330 L140 420 L140 436 L-140 436 Z"
    );
  });
  shape(ctx, "#d8743a", "M-92 470 Q0 496 92 470 L94 520 Q0 546 -94 520 Z");
  shape(
    ctx,
    "#d8743a",
    `M-60 510 L-${120 + w * 1.4} ${690 + w} L-${74 + w * 1.4} ${706 + w} L-26 520 Z`
  );
  shape(
    ctx,
    skin,
    "M-28 114 L28 114 L32 176 L-32 176 Z M-55 60 Q-69 80 -51 104 Z M55 60 Q69 80 51 104 Z"
  );
  shape(
    ctx,
    "#1f1a20",
    "M0 -12 C42 -12 60 18 58 66 C56 108 36 132 0 132 C-36 132 -56 108 -58 66 C-60 18 -42 -12 0 -12 Z"
  );
  // a looped braid tied with orange cord
  line(
    ctx,
    "#1f1a20",
    40,
    `M0 40 C${70 + w} 120 ${60 + w * 1.4} 240 ${20 + w * 1.4} 360`
  );
  line(ctx, "#1f1a20", 26, `M${20 + w * 1.4} 360 L${2 + w * 1.7} 440`);
  line(
    ctx,
    "rgba(130, 110, 120, 0.6)",
    6,
    `M22 90 l26 12 M${36 + w * 0.5} 140 l28 6 M${40 + w} 200 l28 0 M${36 + w} 260 l28 -4 M${24 + w * 1.2} 320 l28 -6`
  );
  line(ctx, "#d8743a", 14, `M${2 + w * 1.4} 366 L${40 + w * 1.4} 356`);
};

/** Umi of Lantern Tide, under her paper umbrella. */
export const umi: Figure = (ctx, wind) => {
  const w = wind * 14;
  const skin = "#edc4ab";
  shape(
    ctx,
    skin,
    "M-46 780 L-14 780 L-18 920 L-42 920 Z M14 780 L46 780 L42 920 L18 920 Z"
  );
  shape(
    ctx,
    "#6a4028",
    "M-60 944 H-8 V972 H-60 Z M8 944 H60 V972 H8 Z M-52 966 H-42 V984 H-52 Z M-26 966 H-16 V984 H-26 Z M16 966 H26 V984 H16 Z M42 966 H52 V984 H42 Z"
  );
  shape(ctx, "#f2efe6", "M-52 910 H-10 V950 H-52 Z M10 910 H52 V950 H10 Z");
  const dress = `M-50 176 C-94 184 -116 210 -122 268 L-164 440 L-104 470 L-86 380 L-78 450 L-${110 + w * 0.4} ${812 + w * 0.4} Q0 ${838 + w} ${116 + w} ${808 + w * 0.4} L78 450 L86 380 L104 470 L164 440 L122 268 C116 210 94 184 50 176 Z`;
  shape(ctx, "#2f6f9a", dress);
  within(ctx, dress, () => {
    // small white waves
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 7; col++) {
        const x = -150 + col * 50 + (row % 2) * 25;
        const y = 540 + row * 36;
        line(
          ctx,
          "rgba(235, 246, 255, 0.75)",
          5,
          `M${x} ${y} q12 -18 25 0 q13 18 25 0`
        );
      }
    }
  });
  folds(ctx, dress, ["M-60 470 L-78 810", "M60 470 L82 810"]);
  shape(ctx, "#f0c255", "M-84 400 Q0 424 84 400 L88 486 Q0 510 -88 486 Z");
  shape(ctx, "#e39a3c", "M-44 392 H44 V500 H-44 Z");
  line(ctx, "#fff0cf", 7, "M-88 444 Q0 468 88 444");
  shape(
    ctx,
    skin,
    "M-22 120 L22 120 L26 184 L-26 184 Z M-152 440 L-112 458 L-122 486 L-150 478 Z M152 440 L112 458 L122 486 L150 478 Z"
  );
  shape(
    ctx,
    "#201c2c",
    "M0 -6 C44 -6 62 24 60 74 C60 104 64 126 56 144 L-56 144 C-64 126 -60 104 -60 74 C-62 24 -44 -6 0 -6 Z"
  );
  line(
    ctx,
    "rgba(110, 120, 170, 0.45)",
    6,
    "M-34 26 L-38 138 M0 10 V140 M34 26 L38 138"
  );
  shape(
    ctx,
    "#f28aa0",
    "M44 30 q22 -26 30 4 q30 2 10 24 q6 28 -20 16 q-24 14 -24 -14 q-22 -18 4 -30 Z"
  );
  // the umbrella, resting on her shoulder
  ctx.save();
  ctx.translate(90, 250);
  ctx.rotate(0.24 + wind * 0.02);
  line(ctx, "#5a3a28", 12, "M0 210 L0 -290");
  const paper = ctx.createRadialGradient(0, -300, 20, 0, -230, 330);
  paper.addColorStop(0, "#ffb08a");
  paper.addColorStop(1, "#cf4a4a");
  shape(
    ctx,
    paper,
    "M-320 -150 Q-250 -350 0 -384 Q250 -350 320 -150 Q250 -186 200 -142 Q130 -186 66 -136 Q0 -180 -66 -136 Q-130 -186 -200 -142 Q-250 -186 -320 -150 Z"
  );
  line(
    ctx,
    "rgba(90, 20, 30, 0.5)",
    6,
    "M0 -380 L-200 -146 M0 -380 L-66 -140 M0 -380 L66 -140 M0 -380 L200 -146"
  );
  line(ctx, "#fff0dc", 9, "M-274 -224 Q-120 -262 0 -262 Q120 -262 274 -224");
  ctx.restore();
};

/** Pon, a lamp spirit who follows Umi around the harbor. */
export const pon: Figure = (ctx, wind, time) => {
  const bob = Math.sin(time * 1.6) * 60;
  ctx.save();
  ctx.translate(wind * 20, bob);
  const paper = ctx.createLinearGradient(0, 60, 0, 880);
  paper.addColorStop(0, "#ffd592");
  paper.addColorStop(0.6, "#fff2c8");
  paper.addColorStop(1, "#ffb45e");
  shape(
    ctx,
    paper,
    "M-200 80 H200 C380 300 380 660 200 880 H-200 C-380 660 -380 300 -200 80 Z"
  );
  line(
    ctx,
    "rgba(180, 96, 34, 0.45)",
    14,
    "M-286 230 H286 M-326 380 H326 M-326 580 H326 M-286 730 H286"
  );
  shape(
    ctx,
    "#5a3426",
    "M-220 20 H220 V96 H-220 Z M-220 866 H220 V940 H-220 Z"
  );
  const open = time % 3.7 < 0.16 ? 6 : 46;
  for (const side of [-1, 1]) {
    ctx.fillStyle = "#4a2a22";
    ctx.beginPath();
    ctx.ellipse(side * 110, 450, 34, open, 0, 0, Math.PI * 2);
    ctx.fill();
    disc(ctx, side * 190, 540, 40, "rgba(244, 120, 100, 0.5)");
  }
  line(ctx, "#4a2a22", 16, "M-44 530 Q0 580 44 530");
  line(
    ctx,
    "#5a3426",
    22,
    `M-90 940 Q-${110 - wind * 30} 1010 -80 1070 M90 940 Q${110 + wind * 30} 1010 80 1070`
  );
  ctx.restore();
};
