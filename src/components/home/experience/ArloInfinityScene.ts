import * as THREE from 'three';

const TAU = Math.PI * 2;
const SEGMENTS = 176;
const SIDES = 10;

class InfinityCurve extends THREE.Curve<THREE.Vector3> {
  constructor() { super(); }

  getPoint(t: number, target = new THREE.Vector3()) {
    const angle = t * TAU;
    return target.set(2.23 * Math.sin(angle), 1.07 * Math.sin(2 * angle), 0.46 * Math.cos(angle));
  }
}

export function mountInfinityScene(host: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.setAttribute('data-arlo-threejs-canvas', '');
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new THREE.Scene();
  const object = new THREE.Group();
  scene.add(object);
  const camera = new THREE.OrthographicCamera(-3, 3, 2, -2, 0.1, 30);
  camera.position.set(0, 0, 9);

  const curve = new InfinityCurve();
  const points = curve.getSpacedPoints(SEGMENTS);
  const vertices: number[] = [];
  const indices: number[] = [];
  const paths: THREE.Vector3[][] = [[], []];
  const tangent = new THREE.Vector3();
  const widthAxis = new THREE.Vector3();
  const depthAxis = new THREE.Vector3();
  const vertex = new THREE.Vector3();

  for (let i = 0; i < SEGMENTS; i++) {
    const angle = TAU * i / SEGMENTS;
    const twist = 0.71 * Math.sin(2 * angle - 0.2);
    const width = 0.29 + 0.054 * Math.cos(2 * angle + 0.3);
    curve.getTangentAt(i / SEGMENTS, tangent);
    widthAxis.set(-tangent.y, tangent.x, 0).normalize().applyAxisAngle(tangent, twist);
    depthAxis.crossVectors(tangent, widthAxis).normalize();
    for (let j = 0; j < SIDES; j++) {
      const cross = TAU * j / SIDES;
      vertex.copy(points[i]).addScaledVector(widthAxis, width * Math.cos(cross)).addScaledVector(depthAxis, 0.089 * Math.sin(cross));
      vertices.push(vertex.x, vertex.y, vertex.z);
      const a = i * SIDES + j;
      const b = i * SIDES + (j + 1) % SIDES;
      const c = ((i + 1) % SEGMENTS) * SIDES + j;
      const d = ((i + 1) % SEGMENTS) * SIDES + (j + 1) % SIDES;
      indices.push(a, b, c, b, d, c);
    }
    paths[0].push(points[i].clone().addScaledVector(widthAxis, width * 0.93).addScaledVector(depthAxis, 0.061));
    paths[1].push(points[i].clone().addScaledVector(widthAxis, -width * 0.96).addScaledVector(depthAxis, 0.051));
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  const ribbon = new THREE.MeshPhysicalMaterial({
    color: 0x0b63e5, metalness: 0.54, roughness: 0.23,
    clearcoat: 1, clearcoatRoughness: 0.24, side: THREE.DoubleSide,
  });
  object.add(new THREE.Mesh(geometry, ribbon));

  const rails = paths.map((points, i) => new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), SEGMENTS, i === 0 ? 0.022 : 0.015, 7, true),
    new THREE.MeshPhysicalMaterial({ color: i === 0 ? 0xc9e7ff : 0x7276ff, emissive: i === 0 ? 0x4386ff : 0x3b3acc, emissiveIntensity: 0.26, metalness: 0.24, roughness: 0.25, clearcoat: 0.9 }),
  ));
  object.add(...rails);

  const ambient = new THREE.HemisphereLight(0xf1f8ff, 0x183459, 2.18);
  const key = new THREE.DirectionalLight(0xeaf7ff, 3.7);
  key.position.set(-3.5, 5.2, 6);
  const rim = new THREE.DirectionalLight(0x70b6ff, 3.65);
  rim.position.set(2.5, -3, -4);
  const glint = new THREE.PointLight(0xcbeeff, 20, 10, 2);
  const violet = new THREE.DirectionalLight(0x9274ff, 2.65);
  violet.position.set(-3, -2.6, 2.2);
  scene.add(ambient, key, rim, glint, violet);

  let dark = false;
  let active = false;
  let disposed = false;
  let frame = 0;
  let last = 0;
  let phase = 0;
  let x = 0;
  let y = 0;
  let smoothX = 0;
  let smoothY = 0;

  function render() {
    if (disposed) { return; }
    object.rotation.set(
      -0.11 + Math.sin(phase) * 0.11 + smoothY * 0.09,
      0.09 + Math.sin(phase * 2) * 0.19 + smoothX * 0.17,
      -0.065 + Math.sin(phase) * 0.06,
    );
    glint.position.set(Math.sin(phase * 2) * 3.1, Math.cos(phase * 2) * 1.65 + 0.6, 3.35);
    renderer.render(scene, camera);
  }

  function tick(time: number) {
    frame = 0;
    if (!active || disposed) { return; }
    const dt = last ? Math.min((time - last) / 1000, 0.055) : 0;
    last = time;
    phase = (phase + dt * TAU / 13) % TAU;
    const blend = 1 - Math.exp(-dt * 7);
    smoothX += (x - smoothX) * blend;
    smoothY += (y - smoothY) * blend;
    render();
    frame = requestAnimationFrame(tick);
  }

  function resize() {
    if (disposed) { return; }
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    const ratio = width / height;
    const halfY = Math.max(1.56, 2.84 / ratio);
    camera.left = -halfY * ratio;
    camera.right = halfY * ratio;
    camera.top = halfY;
    camera.bottom = -halfY;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  const observer = new ResizeObserver(resize);
  host.appendChild(canvas);
  observer.observe(host);
  resize();

  return {
    setActive(next: boolean) {
      if (active === next || disposed) { return; }
      active = next;
      last = 0;
      if (frame) { cancelAnimationFrame(frame); }
      frame = 0;
      if (active) { frame = requestAnimationFrame(tick); }
    },
    setDark(next: boolean) {
      if (next === dark || disposed) { return; }
      dark = next;
      ribbon.color.setHex(dark ? 0x318bff : 0x0b63e5);
      ambient.intensity = dark ? 2.6 : 2.18;
      rim.intensity = dark ? 4.8 : 3.65;
      render();
    },
    setPointer(pointX: number, pointY: number) {
      if (!active || disposed) { return; }
      x = THREE.MathUtils.clamp(pointX, -1, 1);
      y = THREE.MathUtils.clamp(pointY, -1, 1);
    },
    dispose() {
      if (disposed) { return; }
      disposed = true;
      if (frame) { cancelAnimationFrame(frame); }
      observer.disconnect();
      geometry.dispose();
      ribbon.dispose();
      for (const rail of rails) {
        rail.geometry.dispose();
        rail.material.dispose();
      }
      renderer.dispose();
      if (!renderer.getContext().isContextLost()) { renderer.forceContextLoss(); }
      canvas.remove();
    },
  };
}
