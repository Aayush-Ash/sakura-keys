import {
  AdditiveBlending,
  AmbientLight,
  CanvasTexture,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createEmblem, paintKeycaps } from "@/lib/keyboard-3d/artwork";
import {
  CAP_HEIGHT,
  createKeycap,
  createSlab,
} from "@/lib/keyboard-3d/geometry";
import { LAYOUT_ROWS, LAYOUT_WIDTH, PLACED_KEYS } from "@/lib/keyboard-layout";
import { THEMES, type ThemeId } from "@/lib/themes";

const CASE_WIDTH = LAYOUT_WIDTH + 0.95;
const CASE_DEPTH = LAYOUT_ROWS + 0.95;
const CASE_HEIGHT = 0.62;
const CAP_REST_Y = 0.42;
const TRAVEL = 0.2;
const TYPING_ANGLE = 0.09;

const BASE_PITCH = 0.92;
const PITCH_RANGE = [0.45, 1.45] as const;
const YAW_LIMIT = 0.7;
const HOVER_YAW = 0.09;
const HOVER_PITCH = 0.05;

const RIPPLE_SPEED = 13;
const RIPPLE_SECONDS = 0.75;
const PARTICLE_COUNT = 48;
const PARTICLES_PER_PRESS = 3;

const WHITE = new Color("#fff");

interface KeyObject {
  /** 0 at rest, 1 fully down. */
  depth: number;
  flash: number;
  isNext: boolean;
  material: MeshStandardMaterial;
  mesh: Mesh;
  nextGlow: number;
  pressed: boolean;
  /** Clock time until which the theme-change wave holds this key down. */
  waveEnd: number;
  waveStart: number;
  x: number;
  z: number;
}

interface Particle {
  age: number;
  life: number;
  mesh: Mesh<PlaneGeometry, MeshBasicMaterial>;
  spin: number;
  velocity: Vector3;
}

interface Ripple {
  start: number;
  x: number;
  z: number;
}

function approach(from: number, to: number, rate: number, dt: number) {
  const next = from + (to - from) * (1 - Math.exp(-rate * dt));
  return Math.abs(next - to) < 0.0015 ? to : next;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

/** A soft rounded-rectangle glow, used for the underglow and the shadow. */
function createGlowTexture(w: number, h: number, inset: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Draw the shape off-canvas so that only its blurred shadow lands here.
    ctx.shadowColor = "#fff";
    ctx.shadowBlur = inset;
    ctx.shadowOffsetX = w * 2;
    ctx.fillStyle = "#fff";
    for (let i = 0; i < 2; i++) {
      ctx.beginPath();
      ctx.roundRect(
        inset - w * 2,
        inset,
        w - inset * 2,
        h - inset * 2,
        inset / 2
      );
      ctx.fill();
    }
  }
  return new CanvasTexture(canvas);
}

/**
 * The WebGL keyboard. It renders only while something is moving, so it costs
 * nothing when idle.
 */
export class KeyboardScene {
  private readonly accent = new Color();
  private readonly camera = new PerspectiveCamera(26, 1, 1, 100);
  private readonly canvas: HTMLCanvasElement;
  private readonly capSheet = document.createElement("canvas");
  private readonly capTexture: CanvasTexture;
  private readonly caseMaterial = new MeshStandardMaterial({
    metalness: 0.55,
    roughness: 0.38,
  });
  private clock = 0;
  private distance = 20;
  private drag: { id: number; x: number; y: number } | null = null;
  private frame = 0;
  private readonly glow = new Color();
  private readonly glowMaterial: MeshBasicMaterial;
  private hoverX = 0;
  private hoverY = 0;
  private readonly keyLight = new DirectionalLight("#fff", 2.1);
  private readonly keys = new Map<string, KeyObject>();
  private lastTime = 0;
  private nextParticle = 0;
  private readonly particles: Particle[] = [];
  private particleTexture: CanvasTexture | null = null;
  private pitch = BASE_PITCH;
  private pitchOffset = 0;
  private readonly reducedMotion: boolean;
  private readonly renderer: WebGLRenderer;
  private readonly resizeObserver: ResizeObserver;
  private readonly rimLight = new DirectionalLight("#fff", 1.6);
  private ripples: Ripple[] = [];
  private readonly scene = new Scene();
  private readonly stripMaterial = new MeshBasicMaterial();
  private theme: ThemeId | null = null;
  private yaw = 0;
  private yawOffset = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    this.renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      canvas,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    const pmrem = new PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.scene.environment = pmrem.fromScene(room, 0.04).texture;
    this.scene.environmentIntensity = 0.32;
    room.dispose();
    pmrem.dispose();

    this.capTexture = new CanvasTexture(this.capSheet);
    this.capTexture.colorSpace = SRGBColorSpace;
    this.capTexture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();

    this.glowMaterial = new MeshBasicMaterial({
      blending: AdditiveBlending,
      depthWrite: false,
      map: createGlowTexture(512, 288, 72),
      transparent: true,
    });

    this.buildLights();
    this.buildBoard();
    this.buildParticles();

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas);
    this.resize();

    window.addEventListener("pointermove", this.onPointerMove);
    canvas.addEventListener("pointerdown", this.onPointerDown);
    canvas.addEventListener("dblclick", this.onDoubleClick);
    window.addEventListener("pointerup", this.onPointerUp);
    window.addEventListener("pointercancel", this.onPointerUp);
  }

  // ---- public API ----

  setTheme(theme: ThemeId) {
    if (theme === this.theme) {
      return;
    }
    const isChange = this.theme !== null;
    this.theme = theme;
    const palette = THEMES[theme].keyboard;

    // The sheet is always the same size, so the texture updates in place.
    paintKeycaps(this.capSheet, theme, palette);
    this.capTexture.needsUpdate = true;

    this.accent.set(palette.next);
    this.glow.set(palette.glow);
    this.caseMaterial.color.set(palette.case);
    this.stripMaterial.color.set(palette.glow);
    this.glowMaterial.color.set(palette.glow).multiplyScalar(0.8);
    this.keyLight.color.set(palette.light);
    this.rimLight.color.set(palette.rim);

    this.particleTexture?.dispose();
    this.particleTexture = new CanvasTexture(createEmblem(theme, palette.rim));
    this.particleTexture.colorSpace = SRGBColorSpace;
    for (const { mesh } of this.particles) {
      mesh.material.map = this.particleTexture;
    }

    if (isChange && !this.reducedMotion) {
      for (const key of this.keys.values()) {
        key.waveStart = this.clock + (key.x + LAYOUT_WIDTH / 2) * 0.035;
        key.waveEnd = key.waveStart + 0.09;
      }
    }
    this.invalidate();
  }

  setPressed(ids: ReadonlySet<string>) {
    for (const [id, key] of this.keys) {
      const pressed = ids.has(id);
      if (pressed && !key.pressed) {
        this.onKeyDown(key);
      }
      key.pressed = pressed;
    }
    this.invalidate();
  }

  setNext(ids: readonly string[]) {
    for (const [id, key] of this.keys) {
      key.isNext = ids.includes(id);
    }
    this.invalidate();
  }

  dispose() {
    cancelAnimationFrame(this.frame);
    this.resizeObserver.disconnect();
    window.removeEventListener("pointermove", this.onPointerMove);
    this.canvas.removeEventListener("pointerdown", this.onPointerDown);
    this.canvas.removeEventListener("dblclick", this.onDoubleClick);
    window.removeEventListener("pointerup", this.onPointerUp);
    window.removeEventListener("pointercancel", this.onPointerUp);
    this.scene.traverse((object) => {
      if (object instanceof Mesh) {
        object.geometry.dispose();
        const { material } = object;
        for (const m of Array.isArray(material) ? material : [material]) {
          m.map?.dispose();
          m.dispose();
        }
      }
    });
    this.scene.environment?.dispose();
    this.keyLight.dispose();
    this.renderer.dispose();
  }

  // ---- setup ----

  private buildLights() {
    this.keyLight.position.set(-5, 11, 5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.radius = 3;
    this.keyLight.shadow.normalBias = 0.03;
    const { camera } = this.keyLight.shadow;
    camera.left = -10;
    camera.right = 10;
    camera.top = 7;
    camera.bottom = -7;
    camera.near = 1;
    camera.far = 26;
    this.rimLight.position.set(6, 5, -9);
    this.scene.add(
      this.keyLight,
      this.rimLight,
      new AmbientLight("#fff", 0.35)
    );
  }

  private buildBoard() {
    const board = new Group();
    board.rotation.x = TYPING_ANGLE;

    const well = { width: LAYOUT_WIDTH + 0.12, depth: LAYOUT_ROWS + 0.12 };
    const rim = new Mesh(
      createSlab({
        bevel: 0.09,
        depth: CASE_DEPTH,
        height: CASE_HEIGHT,
        radius: 0.42,
        well: { ...well, radius: 0.1 },
        width: CASE_WIDTH,
      }),
      this.caseMaterial
    );
    const plate = new Mesh(
      createSlab({
        bevel: 0.02,
        depth: well.depth + 0.3,
        height: 0.2,
        radius: 0.1,
        width: well.width + 0.3,
      }),
      this.caseMaterial
    );
    const strip = new Mesh(
      createSlab({
        bevel: 0.03,
        depth: CASE_DEPTH - 0.04,
        height: 0.1,
        radius: 0.42,
        width: CASE_WIDTH - 0.04,
      }),
      this.stripMaterial
    );
    strip.position.y = -0.09;
    for (const mesh of [rim, plate]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    }
    board.add(rim, plate, strip);

    for (const spec of PLACED_KEYS) {
      const centerX = spec.x + spec.width / 2;
      const centerZ = spec.row + 0.5;
      const material = new MeshStandardMaterial({
        map: this.capTexture,
        roughness: 0.52,
      });
      const mesh = new Mesh(
        createKeycap(spec.width, centerX, centerZ),
        material
      );
      const x = centerX - LAYOUT_WIDTH / 2;
      const z = centerZ - LAYOUT_ROWS / 2;
      // Rows lean towards the middle, like a sculpted keycap set.
      mesh.rotation.x = (spec.row - 3) * -0.025;
      mesh.position.set(x, CAP_REST_Y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      board.add(mesh);
      this.keys.set(spec.id, {
        depth: 0,
        flash: 0,
        isNext: false,
        material,
        mesh,
        nextGlow: 0,
        pressed: false,
        waveEnd: 0,
        waveStart: 0,
        x,
        z,
      });
    }

    const shadow = new Mesh(
      new PlaneGeometry(CASE_WIDTH * 1.22, CASE_DEPTH * 1.5),
      new MeshBasicMaterial({
        color: "#000",
        depthWrite: false,
        map: createGlowTexture(512, 288, 56),
        opacity: 0.75,
        transparent: true,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.set(0, -0.62, 0.35);
    shadow.renderOrder = -2;

    const underglow = new Mesh(
      new PlaneGeometry(CASE_WIDTH * 1.26, CASE_DEPTH * 1.6),
      this.glowMaterial
    );
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = -0.6;
    underglow.renderOrder = -1;

    this.scene.add(shadow, underglow, board);
  }

  private buildParticles() {
    if (this.reducedMotion) {
      return;
    }
    const geometry = new PlaneGeometry(0.42, 0.42);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const mesh = new Mesh(
        geometry,
        new MeshBasicMaterial({
          depthWrite: false,
          opacity: 0,
          transparent: true,
        })
      );
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({
        age: 1,
        life: 1,
        mesh,
        spin: 0,
        velocity: new Vector3(),
      });
    }
  }

  // ---- input ----

  private readonly onPointerMove = (e: PointerEvent) => {
    if (this.drag?.id === e.pointerId) {
      this.yawOffset = clamp(
        this.yawOffset + (e.clientX - this.drag.x) * 0.006,
        -YAW_LIMIT,
        YAW_LIMIT
      );
      this.pitchOffset = clamp(
        this.pitchOffset + (e.clientY - this.drag.y) * 0.005,
        PITCH_RANGE[0] - BASE_PITCH,
        PITCH_RANGE[1] - BASE_PITCH
      );
      this.drag.x = e.clientX;
      this.drag.y = e.clientY;
      this.invalidate();
      return;
    }
    if (this.reducedMotion || e.pointerType === "touch") {
      return;
    }
    this.hoverX = (e.clientX / window.innerWidth) * 2 - 1;
    this.hoverY = (e.clientY / window.innerHeight) * 2 - 1;
    this.invalidate();
  };

  private readonly onPointerDown = (e: PointerEvent) => {
    this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    this.canvas.setPointerCapture(e.pointerId);
  };

  private readonly onPointerUp = (e: PointerEvent) => {
    if (this.drag?.id === e.pointerId) {
      this.drag = null;
    }
  };

  private readonly onDoubleClick = () => {
    this.yawOffset = 0;
    this.pitchOffset = 0;
    this.invalidate();
  };

  private onKeyDown(key: KeyObject) {
    key.flash = 1;
    if (this.reducedMotion) {
      return;
    }
    this.ripples.push({ start: this.clock, x: key.x, z: key.z });
    for (let i = 0; i < PARTICLES_PER_PRESS; i++) {
      const particle = this.particles[this.nextParticle];
      this.nextParticle = (this.nextParticle + 1) % this.particles.length;
      particle.age = 0;
      particle.life = 0.7 + Math.random() * 0.5;
      particle.spin = (Math.random() - 0.5) * 7;
      particle.velocity.set(
        (Math.random() - 0.5) * 2.4,
        2.2 + Math.random() * 1.6,
        (Math.random() - 0.5) * 1.6 - 0.6
      );
      particle.mesh.position.set(key.x, CAP_REST_Y + CAP_HEIGHT, key.z);
      particle.mesh.visible = true;
    }
  }

  // ---- drawing ----

  private resize() {
    const { clientHeight, clientWidth } = this.canvas;
    if (!(clientWidth && clientHeight)) {
      return;
    }
    this.renderer.setSize(clientWidth, clientHeight, false);
    this.camera.aspect = clientWidth / clientHeight;
    this.camera.updateProjectionMatrix();
    this.fitCamera();
    // Setting the size clears the canvas, so draw now rather than next frame.
    this.render();
    this.invalidate();
  }

  /** Back away until the whole case fits, whatever shape the canvas is. */
  private fitCamera() {
    const corner = new Vector3();
    this.distance = 20;
    for (let i = 0; i < 12; i++) {
      this.placeCamera(0, BASE_PITCH);
      this.camera.updateMatrixWorld();
      let extent = 0;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          for (const y of [-0.4, 1.2]) {
            corner
              .set((sx * CASE_WIDTH) / 2, y, (sz * CASE_DEPTH) / 2)
              .project(this.camera);
            extent = Math.max(extent, Math.abs(corner.x), Math.abs(corner.y));
          }
        }
      }
      this.distance *= extent / 0.93;
    }
  }

  private placeCamera(yaw: number, pitch: number) {
    // Step back while turned, so the near corner stays in the picture.
    const distance = this.distance * (1 + Math.abs(Math.sin(yaw)) * 0.7);
    const flat = Math.cos(pitch) * distance;
    this.camera.position.set(
      Math.sin(-yaw) * flat,
      Math.sin(pitch) * distance,
      Math.cos(yaw) * flat
    );
    this.camera.lookAt(0, 0.1, 0.15);
  }

  private invalidate() {
    if (!this.frame) {
      this.lastTime = performance.now();
      this.frame = requestAnimationFrame(this.tick);
    }
  }

  private readonly tick = (now: number) => {
    const dt = clamp((now - this.lastTime) / 1000, 0, 0.05);
    this.lastTime = now;
    this.clock += dt;
    const moving = this.update(dt);
    this.render();
    this.frame = moving ? requestAnimationFrame(this.tick) : 0;
  };

  private render() {
    if (!this.theme) {
      return;
    }
    this.placeCamera(this.yaw, this.pitch);
    this.renderer.render(this.scene, this.camera);
  }

  /** Steps every animation and reports whether any is still running. */
  private update(dt: number) {
    this.ripples = this.ripples.filter(
      (r) => this.clock - r.start < RIPPLE_SECONDS
    );
    let moving = this.ripples.length > 0;
    moving = this.updateView(dt) || moving;
    for (const key of this.keys.values()) {
      moving = this.updateKey(key, dt) || moving;
    }
    for (const particle of this.particles) {
      moving = this.updateParticle(particle, dt) || moving;
    }
    return moving;
  }

  private updateView(dt: number) {
    const yaw = this.yawOffset + this.hoverX * HOVER_YAW;
    const pitch = this.pitchOffset + BASE_PITCH + this.hoverY * HOVER_PITCH;
    this.yaw = approach(this.yaw, yaw, 7, dt);
    this.pitch = approach(this.pitch, pitch, 7, dt);
    return this.yaw !== yaw || this.pitch !== pitch;
  }

  private updateKey(key: KeyObject, dt: number) {
    const inWave = this.clock >= key.waveStart && this.clock < key.waveEnd;
    if (inWave) {
      key.flash = Math.max(key.flash, 0.8);
    }
    const down = key.pressed || inWave ? 1 : 0;
    key.depth = approach(key.depth, down, down ? 60 : 22, dt);
    key.flash = approach(key.flash, 0, 6, dt);
    const next = key.isNext ? 1 : 0;
    key.nextGlow = approach(key.nextGlow, next, 18, dt);
    key.mesh.position.y = CAP_REST_Y - key.depth * TRAVEL;

    // Light caps show the tint, dark caps show the glow, so use both.
    key.material.color.copy(WHITE).lerp(this.accent, key.nextGlow * 0.85);
    const ripple = this.rippleAt(key);
    const { emissive } = key.material;
    emissive.copy(this.glow).multiplyScalar(key.flash * 0.75 + ripple * 0.4);
    emissive.r += this.accent.r * key.nextGlow * 0.22;
    emissive.g += this.accent.g * key.nextGlow * 0.22;
    emissive.b += this.accent.b * key.nextGlow * 0.22;

    return (
      key.depth !== down ||
      key.flash !== 0 ||
      key.nextGlow !== next ||
      this.clock < key.waveEnd
    );
  }

  private rippleAt(key: KeyObject) {
    let total = 0;
    for (const ripple of this.ripples) {
      const age = this.clock - ripple.start;
      const distance = Math.hypot(key.x - ripple.x, key.z - ripple.z);
      const offset = distance - age * RIPPLE_SPEED;
      total += Math.exp(-offset * offset) * (1 - age / RIPPLE_SECONDS) ** 2;
    }
    return Math.min(total, 1);
  }

  private updateParticle(particle: Particle, dt: number) {
    const { mesh, velocity } = particle;
    if (!mesh.visible) {
      return false;
    }
    particle.age += dt;
    const progress = particle.age / particle.life;
    if (progress >= 1) {
      mesh.visible = false;
      return false;
    }
    velocity.y -= 3.2 * dt;
    mesh.position.addScaledVector(velocity, dt);
    mesh.quaternion.copy(this.camera.quaternion);
    mesh.rotateZ(particle.spin * particle.age);
    mesh.material.opacity = 1 - progress * progress;
    return true;
  }
}
