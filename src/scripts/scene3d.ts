import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export interface Scene3DHandle {
  setScrollProgress: (progress: number) => void;
  setSection: (sectionId: string) => void;
  destroy: () => void;
}

const moods = new Map([
  ['hero', { presence: 1, warmth: 1 }],
  ['projects', { presence: 0.48, warmth: 0.48 }],
  ['experience', { presence: 0.38, warmth: 0.05 }],
  ['about', { presence: 0.54, warmth: 0.42 }],
  ['contact', { presence: 0.80, warmth: 0.90 }],
]);

function fractureGeometry() {
  // Three subdivides each original edge into (detail + 1) segments.
  const sphere = new THREE.IcosahedronGeometry(1.18, 27);
  sphere.deleteAttribute('normal');
  sphere.deleteAttribute('uv');
  const geometry = mergeVertices(sphere);
  sphere.dispose();

  // Outward normals, distance to the break, and vitreous fraction. The two
  // broad front breaks flank a narrow buried face, as in the specimen.
  const planes = [
    [-0.48, 0.36, 0.92, 0.81, 0.04], [0.38, 0.02, 0.97, 0.87, 0.99],
    [-0.52, -0.46, 0.74, 0.88, 0.95], [0.69, 0.58, 0.44, 0.83, 0.91],
    [-0.46, 0.91, 0.13, 0.88, 0.77], [0.31, 0.96, -0.23, 0.80, 0.15],
    [0.99, -0.16, 0.18, 0.90, 0.94], [-0.92, 0.14, -0.19, 0.87, 0.36],
    [-0.74, -0.59, -0.23, 0.90, 0.89], [0.15, -1, 0.07, 0.82, 0.18],
    [0.62, -0.42, -0.72, 0.86, 0.96], [-0.24, 0.39, -0.92, 0.86, 0.10],
    [0.11, -0.53, -0.85, 0.90, 0.82],
  ].map(([x, y, z, depth, gloss], i) => {
    const normal = new THREE.Vector3(x, y, z).normalize();
    const tangent = new THREE.Vector3().crossVectors(normal, new THREE.Vector3(0, 1, 0)).normalize();
    const bitangent = new THREE.Vector3().crossVectors(normal, tangent);
    return { normal, tangent, bitangent, depth, gloss, phase: i * 2.39996 };
  });

  const positions = geometry.getAttribute('position');
  const gloss = new Float32Array(positions.count);
  const ridge = new Float32Array(positions.count);
  const striation = new Float32Array(positions.count);
  const ray = new THREE.Vector3();
  for (let i = 0; i < positions.count; i++) {
    ray.fromBufferAttribute(positions, i).normalize();
    let first = Infinity, second = Infinity;
    let face = planes[0], grain = 0;
    for (const plane of planes) {
      const facing = ray.dot(plane.normal);
      if (facing < 0.48) continue;
      const distance = plane.depth / facing;
      const u = ray.dot(plane.tangent) * distance + 0.42 * Math.cos(plane.phase);
      const v = ray.dot(plane.bitangent) * distance + 0.47 * Math.sin(plane.phase);
      const shell = Math.hypot(u * 1.12, v * 0.84);
      const arc = shell * 30 + 0.86 * Math.sin(v * 6 + plane.phase);
      const step = Math.tanh(3.8 * Math.sin(arc));
      const split = Math.abs(Math.sin(u * 12 + v * 8 + Math.sin(v * 9)));
      const chips = Math.max(0, Math.sin(u * 8 - v * 5 + plane.phase)) ** 3;
      const cut = distance + (0.095 * shell * shell + 0.014 * step +
        chips * (0.047 * split + 0.015 * Math.sin(arc * 2))) / facing;
      if (cut < first) {
        second = first;
        first = cut;
        face = plane;
        grain = Math.atan2(v, u) + 0.28 * shell;
      } else {
        second = Math.min(second, cut);
      }
    }
    // F2 - F1 for the two closest cuts gives the width of the cleavage seam.
    const edge = 1 - THREE.MathUtils.smoothstep(second - first, 0.004, 0.08);
    const { x, y, z } = ray;
    const radius = first - edge * (0.012 + 0.008 * Math.sin(x * 58 + z * 31));
    positions.setXYZ(i, radius * (1.25 * x - 0.16 * y),
      radius * (1.15 * y - 0.10 * x + 0.045 * Math.sin(5 * x + 2 * z)), radius * 1.05 * z);
    gloss[i] = face.gloss;
    ridge[i] = edge;
    striation[i] = grain;
  }
  geometry.setAttribute('aGloss', new THREE.BufferAttribute(gloss, 1));
  geometry.setAttribute('aRidge', new THREE.BufferAttribute(ridge, 1));
  geometry.setAttribute('aStriation', new THREE.BufferAttribute(striation, 1));
  geometry.computeVertexNormals();
  return geometry;
}

function carbonMaterial(warmth: { value: number }) {
  const material = new THREE.MeshPhysicalMaterial({
    color: '#151820', roughness: 0.13, metalness: 0.16, ior: 1.68,
    clearcoat: 0.36, clearcoatRoughness: 0.09, transparent: true,
  });
  const varying = 'varying vec3 vFracture; varying vec3 vStone;';
  material.onBeforeCompile = shader => {
    shader.uniforms.uWarmth = warmth;
    shader.vertexShader = varying + `
      attribute float aGloss; attribute float aRidge; attribute float aStriation;
    ` + shader.vertexShader.replace('#include <begin_vertex>', `
      #include <begin_vertex>
      vFracture = vec3(aGloss, aRidge, aStriation);
      vStone = position;
    `);
    shader.fragmentShader = varying + 'uniform float uWarmth;\n' + shader.fragmentShader
      .replace('#include <roughnessmap_fragment>', `
        float glass = smoothstep(0.30, 0.83, vFracture.x);
        float edge = vFracture.y;
        float phase = vFracture.z * 156.0 + 1.4 * sin(dot(vStone, vec3(32., 24., 13.)));
        float lines = sin(phase) * (1.0 - smoothstep(0.7, 3.14, fwidth(phase)));
        float roughnessFactor = mix(0.69 + 0.075 * lines, 0.09 + 0.055 * edge, glass);
        diffuseColor.rgb *= mix(1.0 + 0.12 * lines, 0.33, glass) * (1.0 - 0.24 * edge);
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
        vec3 facet = normalize(cross(dx, dy));
        normal = normalize(mix(normal, facet, 0.05 + 0.26 * edge));
        float relief = (1.0 - glass) * lines * 0.00055;
        vec3 sx = cross(dy, normal), sy = cross(normal, dx);
        float area = dot(dx, sx);
        normal = normalize(normal - sign(area) * (dFdx(relief)*sx + dFdy(relief)*sy) / max(abs(area), 1e-8));
      `)
      .replace('#include <lights_physical_fragment>', `
        #include <lights_physical_fragment>
        material.clearcoat *= glass;
      `)
      .replace('#include <opaque_fragment>', `
        float rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.4);
        float backRight = smoothstep(-0.15, 0.85, dot(normal, vec3(0.92, 0.36, -0.15)));
        outgoingLight += vec3(1., 0.188, 0.067) * uWarmth * rim * backRight * (0.16 + 0.18 * edge);
        #include <opaque_fragment>
      `);
  };
  return material;
}

function carbonDust() {
  const positions = new Float32Array(180 * 3);
  const seeds = new Float32Array(180);
  let seed = 169;
  const random = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296;
  for (let i = 0; i < seeds.length; i++) {
    const angle = random() * Math.PI * 2;
    const y = random() * 2 - 1;
    const radius = 1.35 + random() * 1.05;
    const ring = radius * Math.sqrt(1 - y * y);
    positions.set([ring * Math.cos(angle), radius * y * 0.85, ring * Math.sin(angle)], i * 3);
    seeds[i] = random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('seed', new THREE.BufferAttribute(seeds, 1));
  const material = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { density: { value: 1 }, pixels: { value: 1 } },
    vertexShader: `
      attribute float seed; varying float mote; uniform float pixels;
      void main() {
        mote = seed;
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp((1.1 + 1.5 * seed) * pixels * 5. / -mv.z, 1., 5.);
      }`,
    fragmentShader: `
      varying float mote; uniform float density;
      void main() {
        float spot = 1. - smoothstep(0.02, 0.5, length(gl_PointCoord - 0.5));
        vec3 tint = mix(vec3(0.43, 0.47, 0.53), vec3(1., 0.45, 0.22), step(0.88, mote));
        gl_FragColor = vec4(tint, density * spot * (0.05 + 0.14 * mote));
      }`,
  });
  const dust = new THREE.Points(geometry, material);
  dust.renderOrder = 1;
  return dust;
}

export function initScene3D(canvas: HTMLCanvasElement): Scene3DHandle | null {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch {
    return null;
  }
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, 0.1, 40);
  const anchor = new THREE.Group();
  const warmth = { value: 1 };
  const stone = new THREE.Mesh(fractureGeometry(), carbonMaterial(warmth));
  const dust = carbonDust();
  anchor.add(stone, dust);
  scene.add(anchor);
  scene.environmentIntensity = 0.68;
  function light(color: string, intensity: number, x: number, y: number, z: number) {
    const lamp = new THREE.DirectionalLight(color, intensity);
    lamp.position.set(x, y, z);
    scene.add(lamp);
    return lamp;
  }
  light('#e2ebff', 2.3, -3, 5, 4);
  const ember = light('#ff7849', 2.1, 3, 1.4, -2);
  let environment: THREE.WebGLRenderTarget | undefined;
  function rebuildStudio() {
    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    try {
      environment?.dispose();
      environment = pmrem.fromScene(room, 0.012);
      scene.environment = environment.texture;
    } finally {
      pmrem.dispose();
      room.dispose();
    }
  }

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = new THREE.Vector2(), tilt = new THREE.Vector2();
  const listeners = new AbortController();
  const events = { signal: listeners.signal };
  let targetMood = moods.get('hero')!;
  let presence = 1, scroll = 0, targetScroll = 0, time = 0;
  let frame = 0, previous = 0, mobile = false, disposed = false, lost = false;
  function render(dt: number) {
    const still = motion.matches;
    const blend = still ? 1 : -Math.expm1(-4.2 * dt);
    if (!still) time += dt;
    scroll += (targetScroll - scroll) * blend;
    presence += (targetMood.presence - presence) * blend;
    warmth.value += (targetMood.warmth - warmth.value) * blend;
    if (still) tilt.set(0, 0);
    else tilt.lerp(pointer, blend);
    camera.position.z = 5.85 + scroll * 0.95;
    anchor.position.y = 0.06 + scroll * 0.38 + Math.sin(time * 0.21) * 0.035;
    stone.rotation.set(-0.06 + tilt.y * 0.10 + 0.09 * scroll,
      -0.12 + Math.sin(time * 0.085) * 0.20 + tilt.x * 0.18 + scroll * 1.65,
      -0.04 + Math.sin(time * 0.13) * 0.025);
    dust.rotation.y = time * 0.018 + scroll * 0.5;
    stone.material.opacity = presence * (mobile ? 0.45 : 1);
    dust.material.uniforms.density.value = stone.material.opacity;
    ember.intensity = warmth.value * 2.1;
    renderer.render(scene, camera);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = previous = 0;
  }
  function tick(now: number) {
    frame = 0;
    if (lost || disposed || document.hidden) return;
    render(previous ? Math.min((now - previous) / 1000, 0.08) : 0);
    previous = now;
    frame = requestAnimationFrame(tick);
  }
  function refresh() {
    stop();
    if (lost || disposed || document.hidden) return;
    if (motion.matches) render(0);
    else frame = requestAnimationFrame(tick);
  }
  function resize() {
    if (disposed || lost) return;
    const width = Math.max(1, canvas.clientWidth), height = Math.max(1, canvas.clientHeight);
    mobile = width < 960;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    dust.material.uniforms.pixels.value = renderer.getPixelRatio();
    camera.setViewOffset(width, height, mobile ? 0 : -width * 0.275, 0, width, height);
    const aspect = width / height;
    anchor.scale.setScalar(mobile ? 0.76 * Math.min(1, 1.35 * aspect) : Math.min(1.05, 0.40 * aspect));
    anchor.position.z = mobile ? -0.55 : 0;
    refresh();
  }
  function destroy() {
    if (disposed) return;
    disposed = true;
    listeners.abort();
    stop();
    stone.geometry.dispose();
    stone.material.dispose();
    dust.geometry.dispose();
    dust.material.dispose();
    scene.environment = null;
    environment?.dispose();
    renderer.dispose();
  }
  try {
    rebuildStudio();
    window.addEventListener('pointermove', event => {
      if (event.pointerType !== 'touch' && !motion.matches) {
        pointer.set(2 * event.clientX / window.innerWidth - 1, 1 - 2 * event.clientY / window.innerHeight);
      }
    }, events);
    window.addEventListener('blur', () => pointer.set(0, 0), events);
    window.addEventListener('resize', resize, events);
    motion.addEventListener('change', refresh, events);
    document.addEventListener('visibilitychange', refresh, events);
    canvas.addEventListener('webglcontextlost', event => {
      event.preventDefault();
      lost = true;
      stop();
    }, events);
    canvas.addEventListener('webglcontextrestored', () => {
      try {
        rebuildStudio();
        lost = false;
        resize();
      } catch {
        destroy();
      }
    }, events);
    resize();
  } catch {
    destroy();
    return null;
  }
  return {
    setScrollProgress(progress) {
      if (disposed || !Number.isFinite(progress)) return;
      targetScroll = THREE.MathUtils.clamp(progress, 0, 1);
      // Reduced motion holds the composition still between resize/section changes.
    },
    setSection(sectionId) {
      const mood = moods.get(sectionId.replace(/^#/, ''));
      if (disposed || !mood || targetMood === mood) return;
      targetMood = mood;
      if (motion.matches) refresh();
    },
    destroy,
  };
}
