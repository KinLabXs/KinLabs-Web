import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import * as S from "./shaders";

const CONFIG = {
  simRes: 128,
  dyeRes: 512,
  pressureIterations: 20,
  curl: 18,
  velocityDissipation: 0.25,
  densityDissipation: 1.2,
  splatRadius: 0.0018,
  splatForce: 5000,
  dyeAmount: 0.035,
  idleEvery: 1.4,
};

type Target = THREE.WebGLRenderTarget;
type Double = { read: Target; write: Target; swap(): void };

function makeTarget(w: number, h: number): Target {
  return new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
  });
}

function makeDouble(w: number, h: number): Double {
  const d = {
    read: makeTarget(w, h),
    write: makeTarget(w, h),
    swap() {
      [d.read, d.write] = [d.write, d.read];
    },
  };
  return d;
}

function resolution(base: number, w: number, h: number) {
  const aspect = w > h ? w / h : h / w;
  const min = Math.round(base), max = Math.round(base * aspect);
  return w > h ? { w: max, h: min } : { w: min, h: max };
}

function material(frag: string, uniforms: Record<string, THREE.IUniform>) {
  return new THREE.ShaderMaterial({
    vertexShader: S.baseVert,
    fragmentShader: frag,
    uniforms: { texelSize: { value: new THREE.Vector2() }, ...uniforms },
    depthTest: false,
    depthWrite: false,
  });
}

/**
 * GPU fluid smoke: velocity/dye ping-pong FBOs, cursor splats, advection,
 * pressure projection, then a bloom pass. Returns a tick/resize/dispose handle.
 */
export function createFluid(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  scene.add(quad);

  const u = (value: unknown = null) => ({ value });
  const mats = {
    splat: material(S.splatFrag, { uTarget: u(), aspectRatio: u(1), radius: u(CONFIG.splatRadius), color: u(new THREE.Vector3()), point: u(new THREE.Vector2()) }),
    advection: material(S.advectionFrag, { uVelocity: u(), uSource: u(), dt: u(0), dissipation: u(0) }),
    divergence: material(S.divergenceFrag, { uVelocity: u() }),
    curl: material(S.curlFrag, { uVelocity: u() }),
    vorticity: material(S.vorticityFrag, { uVelocity: u(), uCurl: u(), curl: u(CONFIG.curl), dt: u(0) }),
    pressure: material(S.pressureFrag, { uPressure: u(), uDivergence: u() }),
    gradient: material(S.gradientFrag, { uPressure: u(), uVelocity: u() }),
    clear: material(S.clearFrag, { uTexture: u(), value: u(0.8) }),
    display: material(S.displayFrag, { uTexture: u(), uScroll: u(0) }),
  };

  const composer = new EffectComposer(renderer);
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.35, 0.7, 0.15);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  let velocity: Double, dye: Double, pressure: Double, divergence: Target, curl: Target;
  const simTexel = new THREE.Vector2();
  let aspect = 1;

  const pass = (m: THREE.ShaderMaterial, target: Target | null) => {
    quad.material = m;
    renderer.setRenderTarget(target);
    renderer.render(scene, camera);
  };

  function allocate(w: number, h: number) {
    // ponytail: resize reallocates and resets the smoke; copy old FBOs if that ever shows.
    [velocity, dye, pressure].forEach((d) => d && (d.read.dispose(), d.write.dispose()));
    divergence?.dispose();
    curl?.dispose();
    const sim = resolution(CONFIG.simRes, w, h);
    const dyeR = resolution(w < 700 ? CONFIG.dyeRes / 2 : CONFIG.dyeRes, w, h);
    velocity = makeDouble(sim.w, sim.h);
    pressure = makeDouble(sim.w, sim.h);
    divergence = makeTarget(sim.w, sim.h);
    curl = makeTarget(sim.w, sim.h);
    dye = makeDouble(dyeR.w, dyeR.h);
    simTexel.set(1 / sim.w, 1 / sim.h);
    Object.values(mats).forEach((m) => m.uniforms.texelSize.value.copy(simTexel));
    mats.display.uniforms.texelSize.value.set(1 / dyeR.w, 1 / dyeR.h);
  }

  function splat(x: number, y: number, dx: number, dy: number, amount = CONFIG.dyeAmount) {
    const su = mats.splat.uniforms;
    su.aspectRatio.value = aspect;
    su.point.value.set(x, y);
    su.uTarget.value = velocity.read.texture;
    su.color.value.set(dx, dy, 0);
    pass(mats.splat, velocity.write);
    velocity.swap();
    su.uTarget.value = dye.read.texture;
    su.color.value.set(amount, amount, amount);
    pass(mats.splat, dye.write);
    dye.swap();
  }

  function randomSplat() {
    const a = Math.random() * Math.PI * 2;
    const f = 0.004 + Math.random() * 0.004;
    splat(0.25 + Math.random() * 0.6, 0.2 + Math.random() * 0.6, Math.cos(a) * f * CONFIG.splatForce, Math.sin(a) * f * CONFIG.splatForce, CONFIG.dyeAmount * 1.4);
  }

  function step(dt: number) {
    mats.curl.uniforms.uVelocity.value = velocity.read.texture;
    pass(mats.curl, curl);

    const v = mats.vorticity.uniforms;
    v.uVelocity.value = velocity.read.texture;
    v.uCurl.value = curl.texture;
    v.dt.value = dt;
    pass(mats.vorticity, velocity.write);
    velocity.swap();

    mats.divergence.uniforms.uVelocity.value = velocity.read.texture;
    pass(mats.divergence, divergence);

    mats.clear.uniforms.uTexture.value = pressure.read.texture;
    pass(mats.clear, pressure.write);
    pressure.swap();

    mats.pressure.uniforms.uDivergence.value = divergence.texture;
    for (let i = 0; i < CONFIG.pressureIterations; i++) {
      mats.pressure.uniforms.uPressure.value = pressure.read.texture;
      pass(mats.pressure, pressure.write);
      pressure.swap();
    }

    const g = mats.gradient.uniforms;
    g.uPressure.value = pressure.read.texture;
    g.uVelocity.value = velocity.read.texture;
    pass(mats.gradient, velocity.write);
    velocity.swap();

    const a = mats.advection.uniforms;
    a.dt.value = dt;
    a.uVelocity.value = velocity.read.texture;
    a.uSource.value = velocity.read.texture;
    a.dissipation.value = CONFIG.velocityDissipation;
    pass(mats.advection, velocity.write);
    velocity.swap();

    a.uVelocity.value = velocity.read.texture;
    a.uSource.value = dye.read.texture;
    a.dissipation.value = CONFIG.densityDissipation;
    pass(mats.advection, dye.write);
    dye.swap();
  }

  let idle = 0;
  const last = { x: -1, y: -1 };

  return {
    resize(w: number, h: number) {
      if (!w || !h) return;
      aspect = w / h;
      renderer.setSize(w, h, false);
      composer.setSize(w, h);
      bloom.resolution.set(w, h);
      allocate(w, h);
      for (let i = 0; i < 6; i++) randomSplat();
    },
    /** px/py: pointer in canvas pixels (or <0 when outside). */
    tick(dt: number, px: number, py: number, scroll: number) {
      if (!dye) return; // not sized yet
      dt = Math.min(dt, 1 / 60);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (px >= 0 && py >= 0 && px <= w && py <= h) {
        if (last.x >= 0 && (px !== last.x || py !== last.y)) {
          splat(px / w, 1 - py / h, ((px - last.x) / w) * CONFIG.splatForce, (-(py - last.y) / h) * CONFIG.splatForce);
        }
        last.x = px;
        last.y = py;
      } else last.x = last.y = -1;

      idle += dt;
      if (idle > CONFIG.idleEvery) {
        idle = 0;
        randomSplat();
      }

      step(dt);
      mats.display.uniforms.uTexture.value = dye.read.texture;
      mats.display.uniforms.uScroll.value = scroll;
      quad.material = mats.display;
      renderer.setRenderTarget(null);
      composer.render(dt);
    },
    dispose() {
      [velocity, dye, pressure].forEach((d) => (d.read.dispose(), d.write.dispose()));
      divergence.dispose();
      curl.dispose();
      Object.values(mats).forEach((m) => m.dispose());
      quad.geometry.dispose();
      composer.dispose();
      renderer.dispose();
    },
  };
}
