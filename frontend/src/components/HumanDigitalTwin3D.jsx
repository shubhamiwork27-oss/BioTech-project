import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createFresnelMaterial(colorHex = 0x22d3ee, opacity = 0.28) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
    },
    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewPos = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(normalize(vNormal), viewDir)), 2.2);
        float alpha = clamp(uOpacity * 0.22 + fresnel * uOpacity * 1.45, 0.0, 0.85);
        gl_FragColor = vec4(uColor * (0.75 + fresnel * 0.9), alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
  });
}

function makeTube(points, radius, color, opacity = 0.85) {
  const curve = new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const geo = new THREE.TubeGeometry(curve, 18, radius, 8, false);
  const mat = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
  });
  return new THREE.Mesh(geo, mat);
}

function makeLimb(rTop, rBot, len, segs = 14) {
  return new THREE.CylinderGeometry(rTop, rBot, len, segs, 1, false);
}

export default function HumanDigitalTwin3D({
  telemetry,
  scenario,
  activeSystems,
  selectedOrgan,
  onSelectOrgan,
  isPlaying,
}) {
  const mountRef = useRef(null);
  const stateRef = useRef({
    telemetry,
    activeSystems,
    selectedOrgan,
    isPlaying,
  });

  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);

  useEffect(() => {
    stateRef.current = { telemetry, activeSystems, selectedOrgan, isPlaying };
  }, [telemetry, activeSystems, selectedOrgan, isPlaying]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const cameraCtrlRef = useRef({
    yaw: 0.16,
    pitch: 0.08,
    distance: 3.45,
    reset() {
      this.yaw = 0.16;
      this.pitch = 0.08;
      this.distance = 3.45;
    },
    zoom(delta) {
      this.distance = Math.max(2.15, Math.min(5.0, this.distance + delta));
    },
  });

  const [hudAngles, setHudAngles] = useState({ yaw: 9, zoom: 100 });
  const [markerCoords, setMarkerCoords] = useState({
    brain: { x: 50, y: 15, visible: true },
    lungs: { x: 44, y: 34, visible: true },
    heart: { x: 54, y: 36, visible: true },
    dna: { x: 50, y: 50, visible: true },
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || 540;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 40);
    camera.position.set(0, 0.18, cameraCtrlRef.current.distance);

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle Lighting for Organ Depth
    const ambient = new THREE.AmbientLight(0x7dd3fc, 0.85);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.4);
    keyLight.position.set(2.5, 3.5, 3.2);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x0284c7, 1.1);
    rimLight.position.set(-2.8, 1.5, -2.5);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    rootGroup.position.y = -0.06;
    scene.add(rootGroup);

    // ---------- 1. HOLOGRAPHIC HUMAN BODY SHELL ----------
    const shellMat = createFresnelMaterial(0x22d3ee, 0.34);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.085,
    });

    const bodyShellGroup = new THREE.Group();
    const addBodyPart = (geo, pos, rot = [0, 0, 0], scale = [1, 1, 1]) => {
      const m = new THREE.Mesh(geo, shellMat);
      m.position.set(...pos);
      m.rotation.set(...rot);
      m.scale.set(...scale);
      bodyShellGroup.add(m);
      const w = new THREE.Mesh(geo, wireMat);
      w.position.copy(m.position);
      w.rotation.copy(m.rotation);
      w.scale.copy(m.scale);
      bodyShellGroup.add(w);
    };

    // Head & Neck
    addBodyPart(new THREE.SphereGeometry(0.145, 22, 18), [0, 1.12, 0.01], [0, 0, 0], [0.9, 1.12, 0.96]);
    addBodyPart(makeLimb(0.058, 0.068, 0.14, 14), [0, 0.93, 0]);

    // Sculpted Torso (Lathe profile)
    const torsoPts = [
      new THREE.Vector2(0.01, -0.35),
      new THREE.Vector2(0.19, -0.32),
      new THREE.Vector2(0.21, -0.18),
      new THREE.Vector2(0.175, -0.02),
      new THREE.Vector2(0.235, 0.18),
      new THREE.Vector2(0.26, 0.31),
      new THREE.Vector2(0.18, 0.38),
      new THREE.Vector2(0.07, 0.41),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 24);
    addBodyPart(torsoGeo, [0, 0.46, 0], [0, 0, 0], [1, 1, 0.62]);

    // Shoulders & Arms
    [-1, 1].forEach((side) => {
      addBodyPart(new THREE.SphereGeometry(0.075, 14, 12), [side * 0.255, 0.77, 0]);
      addBodyPart(makeLimb(0.064, 0.052, 0.36), [side * 0.305, 0.57, 0], [0.06, 0, side * -0.18]);
      addBodyPart(makeLimb(0.05, 0.038, 0.35), [side * 0.36, 0.24, 0.04], [-0.14, 0, side * -0.08]);
      addBodyPart(new THREE.SphereGeometry(0.04, 10, 10), [side * 0.38, 0.04, 0.07], [0, 0, 0], [0.8, 1.35, 0.6]);

      // Legs
      addBodyPart(new THREE.SphereGeometry(0.092, 14, 12), [side * 0.115, 0.07, 0]);
      addBodyPart(makeLimb(0.092, 0.066, 0.48), [side * 0.12, -0.2, 0], [0, 0, side * -0.03]);
      addBodyPart(new THREE.SphereGeometry(0.064, 12, 10), [side * 0.125, -0.46, 0.01]);
      addBodyPart(makeLimb(0.062, 0.042, 0.48), [side * 0.125, -0.72, -0.01]);
      addBodyPart(new THREE.BoxGeometry(0.085, 0.05, 0.18), [side * 0.125, -0.98, 0.045]);
    });

    rootGroup.add(bodyShellGroup);

    // ---------- 2. SKELETAL FRAMEWORK ----------
    const skeletonGroup = new THREE.Group();
    const boneMat = new THREE.MeshBasicMaterial({
      color: 0x93c5fd,
      transparent: true,
      opacity: 0.24,
    });

    // Spine vertebrae
    for (let i = 0; i < 14; i += 1) {
      const y = 0.14 + i * 0.054;
      const v = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.032, 10), boneMat);
      v.position.set(0, y, -0.035);
      skeletonGroup.add(v);
    }

    // Ribcage arcs
    for (let r = 0; r < 6; r += 1) {
      const y = 0.47 + r * 0.046;
      const rad = 0.145 + Math.sin((r / 5) * Math.PI) * 0.035;
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.0085, 8, 22, Math.PI * 1.48),
        boneMat
      );
      rib.rotation.x = Math.PI / 2;
      rib.rotation.z = -Math.PI * 0.74;
      rib.scale.set(1, 0.65, 1);
      rib.position.set(0, y, -0.01);
      skeletonGroup.add(rib);
    }

    // Sternum & Pelvis
    const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.22, 0.015), boneMat);
    sternum.position.set(0, 0.6, 0.095);
    skeletonGroup.add(sternum);

    const pelvis = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 10, 22), boneMat);
    pelvis.rotation.x = Math.PI / 2.2;
    pelvis.scale.set(1.15, 0.65, 1);
    pelvis.position.set(0, 0.14, 0);
    skeletonGroup.add(pelvis);

    // Limb bone shafts + glowing joint rings
    const jointMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.45,
    });
    [-1, 1].forEach((side) => {
      const humerus = new THREE.Mesh(makeLimb(0.016, 0.014, 0.34, 8), boneMat);
      humerus.position.set(side * 0.305, 0.57, 0);
      humerus.rotation.z = side * -0.18;
      skeletonGroup.add(humerus);

      const femur = new THREE.Mesh(makeLimb(0.022, 0.017, 0.44, 8), boneMat);
      femur.position.set(side * 0.12, -0.2, 0);
      skeletonGroup.add(femur);

      const tibia = new THREE.Mesh(makeLimb(0.017, 0.013, 0.44, 8), boneMat);
      tibia.position.set(side * 0.125, -0.72, -0.01);
      skeletonGroup.add(tibia);

      const kneeRing = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.004, 8, 20), jointMat);
      kneeRing.rotation.x = Math.PI / 2;
      kneeRing.position.set(side * 0.125, -0.46, 0.01);
      skeletonGroup.add(kneeRing);
    });

    rootGroup.add(skeletonGroup);

    // ---------- 3. INTERACTIVE ORGANS & BODY SYSTEMS ----------
    const pickableOrgans = [];

    // NERVOUS SYSTEM + BRAIN
    const nervousGroup = new THREE.Group();
    const brainMat = new THREE.MeshPhongMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.9,
      shininess: 60,
    });
    const brainGroup = new THREE.Group();
    brainGroup.position.set(0, 1.14, 0.01);
    [-1, 1].forEach((side) => {
      const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.068, 18, 14), brainMat);
      lobe.position.set(side * 0.042, 0, 0);
      lobe.scale.set(0.85, 0.95, 1.25);
      lobe.userData = { organId: 'brain' };
      brainGroup.add(lobe);
      pickableOrgans.push(lobe);
    });
    nervousGroup.add(brainGroup);

    // Spinal cord + nerve branches
    nervousGroup.add(makeTube([[0, 1.05, -0.02], [0, 0.55, -0.035], [0, 0.14, -0.03]], 0.011, 0x38bdf8, 0.75));
    [-1, 1].forEach((side) => {
      nervousGroup.add(
        makeTube(
          [
            [0, 0.8, -0.02],
            [side * 0.22, 0.74, 0],
            [side * 0.34, 0.38, 0.02],
            [side * 0.38, 0.08, 0.06],
          ],
          0.0045,
          0x67e8f9,
          0.55
        )
      );
      nervousGroup.add(
        makeTube(
          [
            [0, 0.16, -0.02],
            [side * 0.11, -0.05, 0],
            [side * 0.125, -0.46, 0],
            [side * 0.125, -0.88, -0.01],
          ],
          0.005,
          0x67e8f9,
          0.52
        )
      );
    });
    rootGroup.add(nervousGroup);

    // RESPIRATORY SYSTEM (Lungs + Trachea)
    const respiratoryGroup = new THREE.Group();
    const lungMat = new THREE.MeshPhongMaterial({
      color: 0xfb7185,
      emissive: 0xbe123c,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.68,
      shininess: 40,
    });
    respiratoryGroup.add(makeTube([[0, 0.9, 0.02], [0, 0.72, 0.02]], 0.015, 0x93c5fd, 0.8));
    const lungsPivot = new THREE.Group();
    lungsPivot.position.set(0, 0.61, 0.015);
    [-1, 1].forEach((side) => {
      const lung = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), lungMat);
      lung.position.set(side * 0.092, 0, 0);
      lung.scale.set(0.85, 1.48, 0.78);
      lung.rotation.z = side * -0.14;
      lung.userData = { organId: 'lungs' };
      lungsPivot.add(lung);
      pickableOrgans.push(lung);
    });
    respiratoryGroup.add(lungsPivot);
    rootGroup.add(respiratoryGroup);

    // CARDIOVASCULAR SYSTEM (Heart + Arterial/Venous Tree)
    const cardioGroup = new THREE.Group();
    const heartMat = new THREE.MeshPhongMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.94,
      shininess: 80,
    });
    const heartPivot = new THREE.Group();
    heartPivot.position.set(0.032, 0.59, 0.055);
    const heartMesh = new THREE.Mesh(new THREE.SphereGeometry(0.054, 18, 16), heartMat);
    heartMesh.scale.set(0.9, 1.18, 0.85);
    heartMesh.rotation.z = 0.25;
    heartMesh.userData = { organId: 'heart' };
    heartPivot.add(heartMesh);
    pickableOrgans.push(heartMesh);
    cardioGroup.add(heartPivot);

    // Major vessels (arterial red + venous blue)
    cardioGroup.add(makeTube([[0.01, 0.63, 0.04], [0, 0.82, 0.01], [0, 1.06, 0.01]], 0.007, 0xf43f5e, 0.8));
    cardioGroup.add(makeTube([[0.01, 0.59, 0.03], [0, 0.35, 0.01], [0, 0.14, 0.01]], 0.009, 0xf43f5e, 0.78));
    [-1, 1].forEach((side) => {
      cardioGroup.add(
        makeTube(
          [
            [0, 0.74, 0.02],
            [side * 0.24, 0.74, 0],
            [side * 0.35, 0.34, 0.03],
            [side * 0.38, 0.06, 0.06],
          ],
          0.0045,
          0xfb7185,
          0.72
        )
      );
      cardioGroup.add(
        makeTube(
          [
            [0, 0.14, 0.01],
            [side * 0.11, -0.02, 0.01],
            [side * 0.125, -0.45, 0.01],
            [side * 0.125, -0.9, 0.01],
          ],
          0.0055,
          0xf43f5e,
          0.72
        )
      );
      cardioGroup.add(
        makeTube(
          [
            [-0.015, 0.14, -0.005],
            [side * 0.1, -0.04, -0.005],
            [side * 0.115, -0.46, -0.005],
            [side * 0.115, -0.9, 0],
          ],
          0.0045,
          0x38bdf8,
          0.55
        )
      );
    });
    rootGroup.add(cardioGroup);

    // DIGESTIVE SYSTEM
    const digestiveGroup = new THREE.Group();
    const gutMat = new THREE.MeshPhongMaterial({
      color: 0xf59e0b,
      emissive: 0xb45309,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.65,
    });
    const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 12), gutMat);
    stomach.position.set(0.045, 0.39, 0.04);
    stomach.scale.set(1.25, 0.78, 0.72);
    digestiveGroup.add(stomach);
    const gutCoil = new THREE.Mesh(new THREE.TorusKnotGeometry(0.062, 0.017, 44, 8, 2, 3), gutMat);
    gutCoil.position.set(0, 0.25, 0.035);
    gutCoil.scale.set(1.25, 0.85, 0.65);
    digestiveGroup.add(gutCoil);
    rootGroup.add(digestiveGroup);

    // ENDOCRINE / ADRENAL + DNA BEACON
    const endocrineGroup = new THREE.Group();
    const adrMat = new THREE.MeshPhongMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.92,
    });
    [-1, 1].forEach((side) => {
      const adr = new THREE.Mesh(new THREE.OctahedronGeometry(0.025, 1), adrMat);
      adr.position.set(side * 0.065, 0.36, -0.015);
      adr.userData = { organId: 'dna' };
      endocrineGroup.add(adr);
      pickableOrgans.push(adr);
    });
    rootGroup.add(endocrineGroup);

    // ---------- 4. HOLOGRAPHIC SCANNING PLATFORM & RINGS ----------
    const platformGroup = new THREE.Group();
    platformGroup.position.y = -1.03;

    const ringSpecs = [
      { r: 0.66, tube: 0.01, color: 0x22d3ee, opacity: 0.85 },
      { r: 0.52, tube: 0.006, color: 0x38bdf8, opacity: 0.65 },
      { r: 0.35, tube: 0.005, color: 0x7dd3fc, opacity: 0.5 },
    ];
    ringSpecs.forEach((spec) => {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(spec.r, spec.tube, 8, 64),
        new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity })
      );
      rMesh.rotation.x = Math.PI / 2;
      platformGroup.add(rMesh);
    });

    const discGlow = new THREE.Mesh(
      new THREE.CircleGeometry(0.64, 48),
      new THREE.MeshBasicMaterial({
        color: 0x0284c7,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      })
    );
    discGlow.rotation.x = -Math.PI / 2;
    platformGroup.add(discGlow);
    rootGroup.add(platformGroup);

    // Concentric Torso HUD Scanning Rings
    const orbitRing1 = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.0045, 8, 72),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.42 })
    );
    orbitRing1.position.set(0, 0.45, 0);
    orbitRing1.rotation.set(Math.PI / 2.4, 0.25, 0);
    rootGroup.add(orbitRing1);

    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.74, 0.0035, 8, 72, Math.PI * 1.35),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.32 })
    );
    orbitRing2.position.set(0, 0.38, 0);
    orbitRing2.rotation.set(Math.PI / 2.1, -0.3, 0);
    rootGroup.add(orbitRing2);

    // Scanning Laser Plane
    const scanRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.42, 48),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.28,
        side: THREE.DoubleSide,
      })
    );
    scanRing.rotation.x = Math.PI / 2;
    rootGroup.add(scanRing);

    // Subtle Holographic Particles (90 points, ultra-lightweight)
    const particleCount = 90;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      const ang = (i / particleCount) * Math.PI * 2;
      const rad = 0.42 + (i % 5) * 0.12;
      pPositions[i * 3] = Math.cos(ang) * rad;
      pPositions[i * 3 + 1] = -0.95 + ((i * 0.17) % 2.2);
      pPositions[i * 3 + 2] = Math.sin(ang) * rad;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const particles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        color: 0x67e8f9,
        size: 0.018,
        transparent: true,
        opacity: 0.55,
      })
    );
    rootGroup.add(particles);

    // ---------- 5. INTERACTION: ROTATE, ZOOM, RAYCAST ----------
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let dragging = false;
    let dragDist = 0;
    let lastX = 0;
    let lastY = 0;

    const canvas = renderer.domElement;

    const onPointerDown = (e) => {
      dragging = true;
      dragDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      cameraCtrlRef.current.yaw += dx * 0.009;
      cameraCtrlRef.current.pitch = Math.max(
        -0.35,
        Math.min(0.45, cameraCtrlRef.current.pitch + dy * 0.006)
      );
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      if (dragDist < 6) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(pickableOrgans, false);
        if (hits.length > 0 && hits[0].object.userData?.organId) {
          const hitId = hits[0].object.userData.organId;
          onSelectOrgan(stateRef.current.selectedOrgan === hitId ? null : hitId);
        }
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      cameraCtrlRef.current.zoom(e.deltaY * 0.0018);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    // ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    // Projection helper for floating 3D organ markers
    const anchors = {
      brain: new THREE.Vector3(0, 1.16, 0.05),
      lungs: new THREE.Vector3(-0.14, 0.63, 0.08),
      heart: new THREE.Vector3(0.09, 0.59, 0.1),
      dna: new THREE.Vector3(0.08, 0.36, 0.06),
    };
    const tmpVec = new THREE.Vector3();

    let animId = 0;
    let clock = 0;
    let lastTime = performance.now();
    let hudThrottle = 0;

    const animate = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!reducedMotion) clock += dt;

      const { telemetry: tData, activeSystems: sys, selectedOrgan: sel, isPlaying: playing } =
        stateRef.current;

      // System Visibility
      nervousGroup.visible = sys.includes('nervous');
      respiratoryGroup.visible = sys.includes('respiratory');
      cardioGroup.visible = sys.includes('cardiovascular');
      digestiveGroup.visible = sys.includes('digestive');
      endocrineGroup.visible = sys.includes('endocrine');

      // Highlight selected organ emissive intensity
      brainMat.emissiveIntensity = sel === 'brain' ? 1.5 : 0.7;
      lungMat.emissiveIntensity = sel === 'lungs' ? 1.2 : 0.45;
      heartMat.emissiveIntensity = sel === 'heart' ? 1.65 : 0.9;
      adrMat.emissiveIntensity = sel === 'dna' ? 1.65 : 0.85;

      // Real-time physiological animations
      if (!reducedMotion) {
        const beatFreq = (tData.hr / 60) * Math.PI * 2;
        const pulse = Math.pow(Math.max(0, Math.sin(clock * beatFreq * 0.5)), 4);
        const hScale = 1 + pulse * 0.16;
        heartPivot.scale.set(hScale, hScale, hScale);

        const breathFreq = (tData.resp / 60) * Math.PI * 2;
        const breath = 1 + Math.sin(clock * breathFreq) * 0.055;
        lungsPivot.scale.set(breath, 1 + (breath - 1) * 0.5, breath);

        orbitRing1.rotation.z += dt * 0.35;
        orbitRing2.rotation.z -= dt * 0.28;
        particles.rotation.y += dt * 0.08;

        const scanSpeed = playing ? 1.35 : 0.55;
        scanRing.position.y = Math.sin(clock * scanSpeed) * 0.98 + 0.08;
        scanRing.material.opacity = playing ? 0.34 : 0.14;

        if (autoRotateRef.current && !dragging) {
          cameraCtrlRef.current.yaw += dt * 0.16;
        }
      }

      rootGroup.rotation.y = cameraCtrlRef.current.yaw;
      rootGroup.rotation.x = cameraCtrlRef.current.pitch;
      camera.position.z += (cameraCtrlRef.current.distance - camera.position.z) * 0.14;
      camera.lookAt(0, 0.12, 0);

      renderer.render(scene, camera);

      // Update projected 2D HUD marker positions every ~3 frames
      hudThrottle += 1;
      if (hudThrottle % 3 === 0) {
        rootGroup.updateMatrixWorld();
        const nextMarkers = {};
        for (const [key, localVec] of Object.entries(anchors)) {
          tmpVec.copy(localVec).applyMatrix4(rootGroup.matrixWorld).project(camera);
          nextMarkers[key] = {
            x: Math.max(12, Math.min(88, (tmpVec.x * 0.5 + 0.5) * 100)),
            y: Math.max(12, Math.min(88, (-tmpVec.y * 0.5 + 0.5) * 100)),
            visible: tmpVec.z < 1,
          };
        }
        setMarkerCoords(nextMarkers);
        setHudAngles({
          yaw: Math.round(((cameraCtrlRef.current.yaw * 180) / Math.PI) % 360),
          zoom: Math.round((3.45 / cameraCtrlRef.current.distance) * 100),
        });
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('wheel', onWheel);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, [onSelectOrgan]);

  const organCards = [
    {
      id: 'brain',
      title: 'Brain',
      value: scenario.brainStatus,
      accent: '#38bdf8',
      note: scenario.organNotes.brain,
    },
    {
      id: 'heart',
      title: 'Heart',
      value: `${telemetry.hr} BPM`,
      accent: '#f43f5e',
      note: scenario.organNotes.heart,
    },
    {
      id: 'lungs',
      title: 'Lungs',
      value: `${telemetry.resp} /min`,
      accent: '#60a5fa',
      note: scenario.organNotes.lungs,
    },
    {
      id: 'dna',
      title: 'DNA / Adrenal',
      value: scenario.dnaStatus,
      accent: '#10b981',
      note: scenario.organNotes.dna,
    },
  ];

  const activeOrgan = organCards.find((o) => o.id === selectedOrgan);

  return (
    <div className="bj-center-stage">
      {/* Top Technical Telemetry & Camera Toolbar */}
      <div className="bj-twin-hud-top">
        <div className="bj-twin-coords">
          <span>
            TWIN-04 // {scenario.category.toUpperCase()}
          </span>
          <span style={{ color: '#94a3b8' }}>
            YAW {hudAngles.yaw}° • ZOOM {hudAngles.zoom}% • DRAG TO ROTATE
          </span>
        </div>

        <div className="bj-twin-toolbar">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            className={`bj-twin-toolbtn ${autoRotate ? 'bj-twin-toolbtn--active' : ''}`}
          >
            {autoRotate ? 'ORBIT ON' : 'ORBIT OFF'}
          </button>
          <button
            type="button"
            onClick={() => cameraCtrlRef.current.zoom(-0.35)}
            className="bj-twin-toolbtn"
            aria-label="Zoom in"
          >
            +
          </button>
          <button
            type="button"
            onClick={() => cameraCtrlRef.current.zoom(0.35)}
            className="bj-twin-toolbtn"
            aria-label="Zoom out"
          >
            −
          </button>
          <button
            type="button"
            onClick={() => cameraCtrlRef.current.reset()}
            className="bj-twin-toolbtn"
          >
            RESET
          </button>
        </div>
      </div>

      {/* Compact Periphery Organ Diagnostic Dock */}
      <div className="bj-organ-dock">
        {organCards.map((card) => {
          const isSel = selectedOrgan === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectOrgan(isSel ? null : card.id)}
              className={`bj-organ-card ${isSel ? 'bj-organ-card--selected' : ''}`}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: card.accent,
                  boxShadow: `0 0 8px ${card.accent}`,
                  flexShrink: 0,
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div className="bj-organ-card__title">{card.title}</div>
                <div className="bj-organ-card__val">{card.value}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 3D WebGL Canvas Mount */}
      <div ref={mountRef} className="bj-twin-canvas-wrap" style={{ cursor: 'grab' }} />

      {/* 3D Projected Anatomical Tracking Markers */}
      {[
        { id: 'brain', label: 'CRANIAL', pos: markerCoords.brain },
        { id: 'lungs', label: 'PULM', pos: markerCoords.lungs },
        { id: 'heart', label: `CARDIAC ${telemetry.hr}`, pos: markerCoords.heart },
        { id: 'dna', label: `ADR ${telemetry.adrenaline.toFixed(1)}x`, pos: markerCoords.dna },
      ].map((m) =>
        m.pos.visible ? (
          <button
            key={m.id}
            type="button"
            onClick={() => onSelectOrgan(selectedOrgan === m.id ? null : m.id)}
            className={`bj-3d-marker ${selectedOrgan === m.id ? 'bj-3d-marker--active' : ''}`}
            style={{ left: `${m.pos.x}%`, top: `${m.pos.y}%` }}
          >
            <span className="bj-3d-marker__dot" />
            <span>{m.label}</span>
          </button>
        ) : null
      )}

      {/* Selected Organ Callout Card */}
      {activeOrgan && (
        <div className="bj-panel bj-panel--active bj-organ-inspector">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
            <span className="bj-mono" style={{ fontSize: 10, color: '#22d3ee', fontWeight: 600 }}>
              {activeOrgan.title.toUpperCase()} DIAGNOSTIC
            </span>
            <button
              type="button"
              onClick={() => onSelectOrgan(null)}
              style={{
                background: 'none',
                border: 0,
                color: '#94a3b8',
                cursor: 'pointer',
                fontSize: 11,
                padding: 0,
              }}
            >
              ✕
            </button>
          </div>
          <div className="bj-display" style={{ fontSize: 14, fontWeight: 700, color: '#f8fafc', marginBottom: 4 }}>
            {activeOrgan.value}
          </div>
          <p style={{ margin: 0, fontSize: 11, lineHeight: 1.38, color: '#cbd5e1' }}>
            {activeOrgan.note}
          </p>
        </div>
      )}
    </div>
  );
}
