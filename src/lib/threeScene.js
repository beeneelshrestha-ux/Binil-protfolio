import * as THREE from "three";

export function createThreeScene(canvas) {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!canvas || prefersReducedMotion) return null;

  let scrollProgress = 0;
  let mouse = { x: 0, y: 0 };
  let rafId;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050508, 0.035);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 120);
  camera.position.set(0, 0, 18);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  if ("outputColorSpace" in renderer) {
    renderer.outputColorSpace = THREE.SRGBColorSpace;
  }

  scene.add(new THREE.AmbientLight(0xffffff, 0.25));

  const keyLight = new THREE.DirectionalLight(0x39ff14, 1.4);
  keyLight.position.set(6, 8, 10);
  scene.add(keyLight);

  const fillLight = new THREE.PointLight(0xff2bd6, 24, 80);
  fillLight.position.set(-10, -4, 8);
  scene.add(fillLight);

  const rimLight = new THREE.PointLight(0x5ecbff, 18, 70);
  rimLight.position.set(8, 2, -6);
  scene.add(rimLight);

  const shapes = [];
  const configs = [
    { geo: new THREE.IcosahedronGeometry(2.2, 1), color: 0x39ff14, wire: false, pos: [-7, 2, -2] },
    { geo: new THREE.OctahedronGeometry(1.8, 0), color: 0xff2bd6, wire: true, pos: [8, -1, -4] },
    { geo: new THREE.TorusKnotGeometry(1.3, 0.38, 120, 16), color: 0x5ecbff, wire: true, pos: [0, -4, -6] },
    { geo: new THREE.TetrahedronGeometry(1.6, 0), color: 0xf5f5f5, wire: false, pos: [6, 5, -8] },
    { geo: new THREE.BoxGeometry(1.4, 1.4, 1.4), color: 0x39ff14, wire: true, pos: [-5, -5, -5] },
  ];

  configs.forEach((cfg, index) => {
    const material = new THREE.MeshStandardMaterial({
      color: cfg.color,
      emissive: cfg.color,
      emissiveIntensity: cfg.wire ? 0.35 : 0.18,
      metalness: 0.55,
      roughness: 0.28,
      wireframe: cfg.wire,
      transparent: true,
      opacity: cfg.wire ? 0.75 : 0.88,
    });

    const mesh = new THREE.Mesh(cfg.geo, material);
    mesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
    mesh.userData = {
      base: mesh.position.clone(),
      rotSpeed: 0.15 + index * 0.05,
      floatOffset: index * 1.7,
    };
    scene.add(mesh);
    shapes.push(mesh);
  });

  const count = window.innerWidth < 768 ? 180 : 320;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const c1 = new THREE.Color("#39ff14");
  const c2 = new THREE.Color("#ff2bd6");
  const c3 = new THREE.Color("#5ecbff");

  for (let i = 0; i < count; i += 1) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 60;
    positions[i3 + 1] = (Math.random() - 0.5) * 40;
    positions[i3 + 2] = (Math.random() - 0.5) * 40;
    const pick = Math.random();
    const color = pick < 0.33 ? c1 : pick < 0.66 ? c2 : c3;
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(particles);

  const linePositions = [];
  const maxDist = 5.5;
  for (let i = 0; i < count; i += 1) {
    for (let j = i + 1; j < count; j += 1) {
      const dx = positions[i * 3] - positions[j * 3];
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < maxDist) {
        linePositions.push(
          positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
          positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
        );
      }
    }
  }

  const lines = new THREE.LineSegments(
    new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3)),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.05 })
  );
  scene.add(lines);

  function onPointerMove(event) {
    mouse.x = (event.clientX / window.innerWidth - 0.5) * 2;
    mouse.y = (event.clientY / window.innerHeight - 0.5) * 2;
  }

  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("resize", onResize);

  function animate() {
    rafId = requestAnimationFrame(animate);
    const time = performance.now() * 0.001;

    shapes.forEach((mesh, i) => {
      const data = mesh.userData;
      mesh.rotation.x = time * data.rotSpeed * 0.35;
      mesh.rotation.y = time * data.rotSpeed;
      mesh.position.y = data.base.y + Math.sin(time + data.floatOffset) * 0.8;
      mesh.position.x = data.base.x + Math.cos(time * 0.6 + i) * (0.4 + scrollProgress * 1.2);
      mesh.position.z = data.base.z - scrollProgress * 6;
    });

    particles.rotation.y = time * 0.03 + scrollProgress * 0.4;
    particles.rotation.x = time * 0.015;
    lines.rotation.copy(particles.rotation);

    camera.position.x += (mouse.x * 3 - camera.position.x) * 0.04;
    camera.position.y += (-mouse.y * 2 - camera.position.y) * 0.04;
    camera.position.z = 18 - scrollProgress * 8;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  animate();

  return {
    setScrollProgress(value) {
      scrollProgress = value;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
    },
  };
}
