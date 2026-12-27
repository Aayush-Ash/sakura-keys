import {
  BufferGeometry,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Path,
  Shape,
} from "three";
import { LAYOUT_ROWS, LAYOUT_WIDTH } from "@/lib/keyboard-layout";

const CORNER_STEPS = 5;
const EDGE_STEPS = 6;
const DISH_DEPTH = 0.055;
export const CAP_HEIGHT = 0.5;

/** A closed loop of points around a rounded rectangle, always the same count. */
function roundedLoop(halfW: number, halfD: number, radius: number) {
  const points: [number, number][] = [];
  const corners = [
    [halfW - radius, halfD - radius, 0],
    [-halfW + radius, halfD - radius, Math.PI / 2],
    [-halfW + radius, -halfD + radius, Math.PI],
    [halfW - radius, -halfD + radius, Math.PI * 1.5],
  ];
  for (const [i, [cx, cz, start]] of corners.entries()) {
    for (let s = 0; s <= CORNER_STEPS; s++) {
      const a = start + (s / CORNER_STEPS) * (Math.PI / 2);
      points.push([cx + Math.cos(a) * radius, cz + Math.sin(a) * radius]);
    }
    const [lastX, lastZ] = points.at(-1) as [number, number];
    const [nx, nz, nextStart] = corners[(i + 1) % 4];
    const toX = nx + Math.cos(nextStart) * radius;
    const toZ = nz + Math.sin(nextStart) * radius;
    for (let s = 1; s < EDGE_STEPS; s++) {
      const t = s / EDGE_STEPS;
      points.push([lastX + (toX - lastX) * t, lastZ + (toZ - lastZ) * t]);
    }
  }
  return points;
}

/**
 * A keycap: tapered sides, a soft top edge and a shallow finger dish (the
 * spacebar bulges instead). `x` and `z` place its texture on the shared sheet.
 */
export function createKeycap(width: number, x: number, z: number) {
  const halfW = width / 2 - 0.035;
  const halfD = 0.5 - 0.035;
  const dish = width > 4 ? -DISH_DEPTH * 0.7 : DISH_DEPTH;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // [height, inset, corner radius], bottom to top
  const profile = [
    [0, 0, 0.09],
    [0.18, 0.045, 0.11],
    [0.38, 0.1, 0.14],
    [0.45, 0.122, 0.15],
    [0.485, 0.145, 0.15],
    [CAP_HEIGHT, 0.175, 0.14],
  ];
  const rings = profile.map(([y, inset, radius]) =>
    roundedLoop(halfW - inset, halfD - inset, radius).map(
      ([px, pz]) => [px, y, pz] as const
    )
  );
  const rim = rings.at(-1) ?? [];
  const topW = halfW - 0.175;
  const topD = halfD - 0.175;
  for (const scale of [0.94, 0.84, 0.7, 0.53, 0.35, 0.17, 0]) {
    rings.push(
      rim.map(([px, , pz]) => {
        const x01 = (px * scale) / topW;
        const z01 = (pz * scale) / topD;
        const y = CAP_HEIGHT - dish * (1 - x01 * x01) * (1 - z01 * z01);
        return [px * scale, y, pz * scale] as const;
      })
    );
  }

  const count = rim.length;
  for (const ring of rings) {
    for (const [px, py, pz] of ring) {
      positions.push(px, py, pz);
      uvs.push((x + px) / LAYOUT_WIDTH, 1 - (z + pz) / LAYOUT_ROWS);
    }
  }
  for (let r = 0; r < rings.length - 1; r++) {
    for (let i = 0; i < count; i++) {
      const a = r * count + i;
      const b = r * count + ((i + 1) % count);
      indices.push(a, a + count, b, b, a + count, b + count);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function tracePath<T extends Path>(path: T, w: number, d: number, r: number) {
  const x = w / 2;
  const y = d / 2;
  path.moveTo(-x + r, -y);
  path.lineTo(x - r, -y);
  path.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
  path.lineTo(x, y - r);
  path.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
  path.lineTo(-x + r, y);
  path.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
  path.lineTo(-x, -y + r);
  path.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5, false);
  return path;
}

/** A rounded slab lying flat with its base at y = 0, optionally with a well. */
export function createSlab(options: {
  bevel: number;
  depth: number;
  height: number;
  radius: number;
  well?: { depth: number; radius: number; width: number };
  width: number;
}) {
  const { bevel, depth, height, radius, well, width } = options;
  const shape = tracePath(
    new Shape(),
    width - bevel * 2,
    depth - bevel * 2,
    radius
  );
  if (well) {
    shape.holes.push(
      tracePath(
        new Path(),
        well.width + bevel * 2,
        well.depth + bevel * 2,
        well.radius
      )
    );
  }
  const geometry = new ExtrudeGeometry(shape, {
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: bevel,
    bevelThickness: bevel,
    curveSegments: 10,
    depth: height - bevel * 2,
  });
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, bevel, 0);
  return geometry;
}
