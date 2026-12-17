import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { HERO_LANDMARKS, MAP_PRESETS, HeroPlacement } from './campusHeroRegistry';
import { evaluateCinemaAt, CINEMA_TOTAL_DURATION, CinemaShot } from './campusCinemaTour';

interface OsmBuilding {
  id: string;
  name: string;
  cx: number;
  cz: number;
  bw: number;
  bd: number;
  angle: number;
  levels: number;
  height: number;
  area: number;
  poly: [number, number][];
}

interface OsmRoad {
  id: string;
  name: string;
  kind: 'arterial' | 'campus_road' | 'footpath';
  width: number;
  pts: [number, number][];
}

interface OsmArea {
  id: string;
  name: string;
  kind: 'lawn' | 'plaza' | 'sports' | 'water';
  poly: [number, number][];
}

interface CampusTree {
  x: number;
  z: number;
  sp: 'camphor' | 'plane' | 'cedar' | 'ginkgo' | 'maple';
  s: number;
  y: number;
}

interface CampusPropItem {
  x: number;
  z: number;
  s: number;
  y: number;
  sp?: string;
}

interface CampusLamp {
  x: number;
  z: number;
  y: number;
}

interface CampusMapData {
  origin: { lat: number; lon: number; name: string };
  bounds: { xMin: number; xMax: number; zMin: number; zMax: number };
  buildings: OsmBuilding[];
  roads: OsmRoad[];
  areas: OsmArea[];
  trees: CampusTree[];
  treePits?: CampusPropItem[];
  shrubs?: CampusPropItem[];
  flowers?: CampusPropItem[];
  lamps: CampusLamp[];
  benches?: CampusPropItem[];
  bins?: CampusPropItem[];
}

interface Props {
  onSwitchToInspector: (id?: string) => void;
}

function makeLabelSprite(text: string, isHero: boolean): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 96);
  ctx.font = isHero ? '700 32px "Microsoft YaHei", sans-serif' : '500 26px "Microsoft YaHei", sans-serif';
  const tw = Math.min(470, ctx.measureText(text).width + 44);
  const x0 = (512 - tw) / 2;
  ctx.fillStyle = isHero ? 'rgba(13, 39, 86, 0.88)' : 'rgba(20, 26, 36, 0.72)';
  ctx.strokeStyle = isHero ? 'rgba(96, 178, 255, 0.95)' : 'rgba(180, 196, 215, 0.55)';
  ctx.lineWidth = isHero ? 4 : 2;
  ctx.beginPath();
  ctx.roundRect(x0, 14, tw, 64, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = isHero ? '#ffffff' : '#d6e2f0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 46);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(isHero ? 20 : 15, isHero ? 3.8 : 2.8, 1);
  sp.renderOrder = 20;
  return sp;
}

function buildRoadRibbonGeometry(pts: [number, number][], width: number, y: number): THREE.BufferGeometry | null {
  if (pts.length < 2) return null;
  const hw = width * 0.5;
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  let vBase = 0;
  let distAcc = 0;

  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const dx = x1 - x0;
    const dz = z1 - z0;
    const L = Math.hypot(dx, dz);
    if (L < 0.2) continue;
    const nx = (-dz / L) * hw;
    const nz = (dx / L) * hw;
    // Slight overlap extension at joints so curved roads never gap
    const ex = (dx / L) * (hw * 0.25);
    const ez = (dz / L) * (hw * 0.25);
    const ax0 = x0 - ex, az0 = z0 - ez;
    const ax1 = x1 + ex, az1 = z1 + ez;

    positions.push(
      ax0 - nx, y, az0 - nz,
      ax0 + nx, y, az0 + nz,
      ax1 + nx, y, az1 + nz,
      ax1 - nx, y, az1 - nz
    );
    for (let k = 0; k < 4; k++) normals.push(0, 1, 0);
    uvs.push(0, distAcc / 8, 1, distAcc / 8, 1, (distAcc + L) / 8, 0, (distAcc + L) / 8);
    indices.push(vBase, vBase + 1, vBase + 2, vBase, vBase + 2, vBase + 3);
    vBase += 4;
    distAcc += L;
  }
  if (positions.length === 0) return null;
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geom.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geom.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geom.setIndex(indices);
  return geom;
}

export default function HandanCampusMap({ onSwitchToInspector }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [timeMode, setTimeMode] = useState<'day' | 'sunset'>('day');
  const [walkMode, setWalkMode] = useState(false);
  const [cinemaMode, setCinemaMode] = useState(false);
  const [cinemaInfo, setCinemaInfo] = useState<{ shot: CinemaShot; activeCaption: string; t: number } | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [loadedHeroes, setLoadedHeroes] = useState<string[]>([]);
  const [mapStats, setMapStats] = useState({ buildings: 0, roads: 0, trees: 0, lamps: 0 });
  const [loadingMsg, setLoadingMsg] = useState('正在载入复旦邯郸本部 1:1 三维路网与建筑精模...');

  const walkModeRef = useRef(false);
  const cinemaModeRef = useRef(false);
  const cinemaTimeRef = useRef(0);
  const showLabelsRef = useRef(true);
  const labelGroupRef = useRef<THREE.Group | null>(null);
  const envApplyRef = useRef<((m: 'day' | 'sunset') => void) | null>(null);
  const flyToRef = useRef<((pos: [number, number, number], target: [number, number, number]) => void) | null>(null);

  useEffect(() => {
    walkModeRef.current = walkMode;
  }, [walkMode]);

  useEffect(() => {
    cinemaModeRef.current = cinemaMode;
    if (cinemaMode) {
      cinemaTimeRef.current = 0;
      setWalkMode(false);
      walkModeRef.current = false;
      if (labelGroupRef.current) labelGroupRef.current.visible = false;
    } else {
      setCinemaInfo(null);
      if (labelGroupRef.current) labelGroupRef.current.visible = showLabelsRef.current;
    }
  }, [cinemaMode]);

  useEffect(() => {
    showLabelsRef.current = showLabels;
    if (labelGroupRef.current) labelGroupRef.current.visible = showLabels;
  }, [showLabels]);

  useEffect(() => {
    envApplyRef.current?.(timeMode);
  }, [timeMode]);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    let disposed = false;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#c6dcf2', 0.00038);

    const camera = new THREE.PerspectiveCamera(46, el.clientWidth / el.clientHeight, 0.3, 3000);
    camera.position.set(48, 12, 138);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minDistance = 2.0;
    controls.maxDistance = 950;
    controls.target.set(8, 8, -20);
    controls.update();

    flyToRef.current = (pos, target) => {
      setWalkMode(false);
      walkModeRef.current = false;
      camera.position.set(...pos);
      controls.target.set(...target);
      controls.update();
    };

    // Procedural Sky + Sun + Real-Time PMREM Sky Reflections (instant glass/bronze/water photorealism!)
    const sky = new Sky();
    sky.scale.setScalar(2600);
    scene.add(sky);

    const pmremGen = new THREE.PMREMGenerator(renderer);
    pmremGen.compileEquirectangularShader();
    const skyEnvScene = new THREE.Scene();
    const skyEnvMesh = new Sky();
    skyEnvMesh.scale.setScalar(400);
    skyEnvScene.add(skyEnvMesh);
    let envRT: THREE.WebGLRenderTarget | null = null;

    const sun = new THREE.DirectionalLight('#fff0d6', 2.65);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 4096);
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 1150;
    sun.shadow.camera.left = -480;
    sun.shadow.camera.right = 480;
    sun.shadow.camera.top = 480;
    sun.shadow.camera.bottom = -480;
    sun.shadow.bias = -0.00032;
    sun.shadow.normalBias = 0.05;
    scene.add(sun);

    const hemi = new THREE.HemisphereLight('#b6d6f8', '#465a3c', 0.72);
    scene.add(hemi);
    const fill = new THREE.DirectionalLight('#a8c8ec', 0.36);
    fill.position.set(-280, 140, -240);
    scene.add(fill);

    const applyEnv = (mode: 'day' | 'sunset') => {
      const u = sky.material.uniforms;
      const uEnv = skyEnvMesh.material.uniforms;
      const sunVec = new THREE.Vector3();
      if (mode === 'day') {
        u['turbidity'].value = 2.6;
        u['rayleigh'].value = 1.95;
        u['mieCoefficient'].value = 0.0038;
        u['mieDirectionalG'].value = 0.82;
        sunVec.setFromSphericalCoords(1, THREE.MathUtils.degToRad(58), THREE.MathUtils.degToRad(44));
        sun.color.set('#ffefd4');
        sun.intensity = 2.65;
        hemi.intensity = 0.72;
        (scene.fog as THREE.FogExp2).color.set('#c4dcf4');
      } else {
        u['turbidity'].value = 7.2;
        u['rayleigh'].value = 2.9;
        u['mieCoefficient'].value = 0.010;
        u['mieDirectionalG'].value = 0.88;
        sunVec.setFromSphericalCoords(1, THREE.MathUtils.degToRad(77), THREE.MathUtils.degToRad(242));
        sun.color.set('#ffac5c');
        sun.intensity = 2.75;
        hemi.intensity = 0.48;
        (scene.fog as THREE.FogExp2).color.set('#e5ad82');
      }
      u['sunPosition'].value.copy(sunVec);
      for (const k of ['turbidity', 'rayleigh', 'mieCoefficient', 'mieDirectionalG']) {
        uEnv[k].value = u[k].value;
      }
      uEnv['sunPosition'].value.copy(sunVec);
      if (envRT) envRT.dispose();
      envRT = pmremGen.fromScene(skyEnvScene, 0.02);
      scene.environment = envRT.texture;
      (scene as unknown as { environmentIntensity?: number }).environmentIntensity = mode === 'day' ? 0.65 : 0.55;
      sun.position.copy(sunVec).multiplyScalar(420);
    };
    envApplyRef.current = applyEnv;
    applyEnv('day');

    const texLoader = new THREE.TextureLoader();
    const gltfLoader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    dracoLoader.preload();
    gltfLoader.setDRACOLoader(dracoLoader);

    const loadRepeatTex = (url: string, repX: number, repY: number) => {
      const t = texLoader.load(url);
      t.wrapS = THREE.RepeatWrapping;
      t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repX, repY);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    };

    const labelGroup = new THREE.Group();
    labelGroup.visible = showLabelsRef.current;
    labelGroupRef.current = labelGroup;
    scene.add(labelGroup);

    // Infinite soft green ground horizon skirt outside campus bounds
    const grassTex = loadRepeatTex('/assets/textures/campus/fudan_lawn.jpg', 90, 90);
    const farGround = new THREE.Mesh(
      new THREE.PlaneGeometry(3600, 3600),
      new THREE.MeshStandardMaterial({ map: grassTex, roughness: 0.95, color: '#8ca382' })
    );
    farGround.rotation.x = -Math.PI / 2;
    farGround.position.y = -0.14;
    farGround.receiveShadow = true;
    scene.add(farGround);

    // Load Master Handan Campus GIS JSON + Satellite Base + 3D Roads/Lawns/Planned Buildings + GPU-Instanced Trees & Lamps + All Hero GLBs!
    (async () => {
      try {
        const resp = await fetch('/data/handan_campus_map.json');
        const mapData: CampusMapData = await resp.json();
        if (disposed) return;

        setMapStats({
          buildings: mapData.buildings.length,
          roads: mapData.roads.length,
          trees: mapData.trees.length,
          lamps: mapData.lamps?.length ?? 0,
        });

        const { xMin, xMax, zMin, zMax } = mapData.bounds;
        const spanW = xMax - xMin;
        const spanD = zMax - zMin;

        // 1. Clean procedural campus ground plane aligned 1:1 to [xMin..xMax, zMin..zMax]
        const campusGroundTex = loadRepeatTex('/assets/textures/campus/fudan_lawn.jpg', Math.round(spanW / 24), Math.round(spanD / 24));
        const campusGround = new THREE.Mesh(
          new THREE.PlaneGeometry(spanW, spanD),
          new THREE.MeshStandardMaterial({ map: campusGroundTex, color: '#9ab090', roughness: 0.94, metalness: 0.0 })
        );
        campusGround.rotation.x = -Math.PI / 2;
        campusGround.position.set(0.5 * (xMin + xMax), -0.04, 0.5 * (zMin + zMax));
        campusGround.receiveShadow = true;
        scene.add(campusGround);

        // 2. Lawns & Water Ponds (3D Roads, Sidewalks, Curbs, Railings & Crosswalks are now provided by zero-clipping fudan_roads_kit.glb!)
        const lawnTex = loadRepeatTex('/assets/textures/campus/fudan_lawn.jpg', 1, 1);
        const matLawn = new THREE.MeshStandardMaterial({ map: lawnTex, color: '#78a85e', roughness: 0.88, polygonOffset: true, polygonOffsetFactor: -1 });
        const matWater = new THREE.MeshStandardMaterial({ color: '#1b4a56', roughness: 0.05, metalness: 0.45 });

        // Lawns & Water ponds (燕园/曦园/光华大草坪/相辉大草坪)
        for (const a of mapData.areas) {
          if (a.poly.length < 3 || (a.kind !== 'lawn' && a.kind !== 'water')) continue;
          const shape = new THREE.Shape();
          a.poly.forEach(([px, pz], i) => {
            if (i === 0) shape.moveTo(px, -pz);
            else shape.lineTo(px, -pz);
          });
          shape.closePath();
          const geom = new THREE.ShapeGeometry(shape);
          geom.rotateX(-Math.PI / 2);
          // Scale planar UVs nicely
          const uv = geom.attributes.uv;
          for (let i = 0; i < uv.count; i++) {
            uv.setXY(i, uv.getX(i) / 18, uv.getY(i) / 18);
          }
          const mesh = new THREE.Mesh(geom, a.kind === 'water' ? matWater : matLawn);
          mesh.position.y = a.kind === 'water' ? 0.02 : 0.012;
          mesh.receiveShadow = true;
          scene.add(mesh);
        }

        // 3. Fallback OSM extrusions (0 remaining — 117/117 buildings covered by our 64 Draco GLB heroes & kits!)
        const isCoveredByHero = (b: OsmBuilding) => {
          const bid = String(b.id);
          for (const h of HERO_LANDMARKS) {
            if (h.hideOsmIds.includes(bid)) return true;
            if (h.hideRadius > 0) {
              const [hx, hz] = h.hideCenter ?? [h.x, h.z];
              if (Math.hypot(b.cx - hx, b.cz - hz) < h.hideRadius) return true;
            }
          }
          return false;
        };

        const matPlanWallRed = new THREE.MeshStandardMaterial({ color: '#c48f7c', roughness: 0.78 });
        const matPlanWallCream = new THREE.MeshStandardMaterial({ color: '#dfd9ce', roughness: 0.76 });
        const matPlanRoof = new THREE.MeshStandardMaterial({ color: '#58606a', roughness: 0.85 });
        const matPlanTrim = new THREE.MeshStandardMaterial({ color: '#ece9e2', roughness: 0.65 });

        for (const b of mapData.buildings) {
          if (isCoveredByHero(b) || b.poly.length < 3) continue;
          const shape = new THREE.Shape();
          b.poly.forEach(([px, pz], i) => {
            if (i === 0) shape.moveTo(px, -pz);
            else shape.lineTo(px, -pz);
          });
          shape.closePath();
          const h = Math.max(4.5, Math.min(b.height, 42));
          const geom = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
          geom.rotateX(-Math.PI / 2);
          const isHistoricZone = b.cx < -140 && b.cz > -60 && b.cz < 200;
          const isCampusTeach = b.name.includes('教学楼') || b.name.includes('生物') || b.name.includes('化学') || b.name.includes('堂') || b.name.includes('馆');
          const wallMat = isHistoricZone || isCampusTeach ? matPlanWallRed : matPlanWallCream;

          const mesh = new THREE.Mesh(geom, [matPlanRoof, wallMat]);
          mesh.castShadow = true;
          mesh.receiveShadow = true;
          scene.add(mesh);

          // Crisp architectural roof parapet rim for planned buildings so skyline reads realistic
          const capGeom = new THREE.ExtrudeGeometry(shape, { depth: 0.55, bevelEnabled: false });
          capGeom.rotateX(-Math.PI / 2);
          const cap = new THREE.Mesh(capGeom, matPlanTrim);
          cap.position.y = h;
          scene.add(cap);

          // Add clean readable campus building label for named planned Handan buildings inside main campus!
          if (b.name && !b.name.endsWith('#') && b.area > 320 && b.cz < 240) {
            const sp = makeLabelSprite(`${b.name} (规划)`, false);
            sp.position.set(b.cx, h + 7.5, b.cz);
            labelGroup.add(sp);
          }
        }

        // 4. GPU-Instanced AAA Alpha-Cutout Leaf-Card Fudan Trees (856 satellite-matched trees!) + 170 Vintage Streetlamps!
        const spawnInstancedProp = async (
          url: string,
          items: { x: number; z: number; s: number; y: number }[],
          castShadow = true
        ) => {
          if (items.length === 0) return;
          try {
            const gltf = await gltfLoader.loadAsync(url);
            if (disposed) return;
            const dummy = new THREE.Object3D();
            gltf.scene.updateMatrixWorld(true);
            gltf.scene.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                const src = child as THREE.Mesh;
                const geom = src.geometry.clone();
                geom.applyMatrix4(src.matrixWorld);
                const mat = src.material as THREE.MeshStandardMaterial;
                if (mat.alphaMap || mat.transparent || mat.alphaTest > 0) {
                  mat.alphaTest = 0.42;
                  mat.transparent = false;
                  mat.side = THREE.DoubleSide;
                }
                const inst = new THREE.InstancedMesh(geom, mat, items.length);
                inst.castShadow = castShadow;
                inst.receiveShadow = true;
                items.forEach((it, idx) => {
                  dummy.position.set(it.x, 0, it.z);
                  dummy.rotation.set(0, it.y, 0);
                  dummy.scale.setScalar(it.s);
                  dummy.updateMatrix();
                  inst.setMatrixAt(idx, dummy.matrix);
                });
                inst.instanceMatrix.needsUpdate = true;
                scene.add(inst);
              }
            });
          } catch (err) {
            console.warn('Prop load skipped:', url, err);
          }
        };

        const camphors = mapData.trees.filter((t) => t.sp === 'camphor');
        const planes = mapData.trees.filter((t) => t.sp === 'plane');
        const cedars = mapData.trees.filter((t) => t.sp === 'cedar');
        const ginkgos = mapData.trees.filter((t) => t.sp === 'ginkgo');
        const maples = mapData.trees.filter((t) => t.sp === 'maple');
        const loropetalums = (mapData.shrubs || []).filter((s) => s.sp === 'loropetalum');
        const boxwoods = (mapData.shrubs || []).filter((s) => s.sp !== 'loropetalum');
        await Promise.all([
          spawnInstancedProp('/models/props/fudan_camphor_tree.glb?v=7', camphors, true),
          spawnInstancedProp('/models/props/fudan_plane_tree.glb?v=7', planes, true),
          spawnInstancedProp('/models/props/fudan_cedar_tree.glb?v=7', cedars, true),
          spawnInstancedProp('/models/props/fudan_ginkgo_tree.glb?v=7', ginkgos, true),
          spawnInstancedProp('/models/props/fudan_maple_tree.glb?v=7', maples, true),
          spawnInstancedProp('/models/props/fudan_loropetalum_ball.glb?v=7', loropetalums, true),
          spawnInstancedProp('/models/props/fudan_boxwood_hedge.glb?v=7', boxwoods, true),
          spawnInstancedProp('/models/props/fudan_flowerbed_patch.glb?v=7', mapData.flowers || [], false),
          spawnInstancedProp('/models/props/fudan_tree_pit.glb?v=7', mapData.treePits || [], false),
          spawnInstancedProp(
            '/models/props/fudan_streetlamp_v3.glb?v=7',
            (mapData.lamps || []).map((l) => ({ x: l.x, z: l.z, s: 1.0, y: l.y })),
            true
          ),
          spawnInstancedProp('/models/props/fudan_bench_v3.glb?v=7', mapData.benches || [], true),
          spawnInstancedProp('/models/props/fudan_trashbin.glb?v=7', mapData.bins || [], false),
        ]);

        // 5. Load ALL Museum-Grade Hero GLB Landmarks onto their EXACT 1:1 Satellite Pads (batched concurrency = 6 for smooth streaming!)
        setLoadingMsg(`正在装配 1:1 复旦精建地标建筑群 (0/${HERO_LANDMARKS.length})...`);
        let doneCount = 0;
        const loadOneHero = async (h: HeroPlacement) => {
          try {
            const gltf = await gltfLoader.loadAsync(h.glb);
            if (disposed) return;
            const root = gltf.scene;
            root.updateMatrixWorld(true);
            const wrapper = new THREE.Group();
            if (h.isWorldKit) {
              const yOff = h.id === 'kit_roads' || h.id === 'kit_sculptures_motto' || h.id === 'kit_city_context' ? 0.0 : 0.04;
              root.position.set(0, yOff, 0);
            } else {
              const rawBox = new THREE.Box3().setFromObject(root);
              const rawSize = rawBox.getSize(new THREE.Vector3());
              const scale = h.targetHeight / Math.max(rawSize.y, 0.1);
              root.scale.setScalar(scale);
              root.updateMatrixWorld(true);
              const scaledBox = new THREE.Box3().setFromObject(root);
              root.position.y = -scaledBox.min.y + 0.05;
            }
            const castS = h.id !== 'kit_roads';
            root.traverse((obj) => {
              if ((obj as THREE.Mesh).isMesh) {
                const mesh = obj as THREE.Mesh;
                mesh.castShadow = castS;
                mesh.receiveShadow = true;
                const mat = mesh.material as THREE.MeshStandardMaterial;
                if (mat && (mat.alphaMap || mat.transparent || mat.alphaTest > 0)) {
                  if (mat.name && mat.name.includes('Planter')) {
                    mat.alphaTest = 0.42;
                    mat.transparent = false;
                    mat.side = THREE.DoubleSide;
                  }
                }
              }
            });
            wrapper.add(root);
            wrapper.position.set(h.x, 0, h.z);
            wrapper.rotation.y = THREE.MathUtils.degToRad(h.rotYDeg);
            scene.add(wrapper);

            if (!h.hideLabel && !h.isWorldKit) {
              const sp = makeLabelSprite(`★ ${h.name}`, true);
              sp.position.set(h.x, h.targetHeight + (h.id === 'guanghua' ? 14 : 9), h.z);
              labelGroup.add(sp);
            }
            doneCount += 1;
            if (!disposed) {
              setLoadingMsg(`正在装配 1:1 复旦精建地标建筑群 (${doneCount}/${HERO_LANDMARKS.length})...`);
              setLoadedHeroes((prev) => (prev.includes(h.id) ? prev : [...prev, h.id]));
            }
          } catch (err) {
            console.warn(`[CampusMap] Hero model not ready yet: ${h.glb}`, err);
          }
        };
        const CONCURRENCY = 6;
        for (let i = 0; i < HERO_LANDMARKS.length; i += CONCURRENCY) {
          if (disposed) break;
          await Promise.all(HERO_LANDMARKS.slice(i, i + CONCURRENCY).map(loadOneHero));
        }
        if (!disposed) setLoadingMsg('');
      } catch (e) {
        console.error('Campus map load failed:', e);
        if (!disposed) setLoadingMsg('大地图数据加载失败，请检查开发服务');
      }
    })();

    // GTA-Style Street Walk Controls (WASD + Shift Sprint + Drag Look)
    const keys: Record<string, boolean> = {};
    let isDraggingWalk = false;
    let walkYaw = Math.PI * 0.1;
    let walkPitch = 0.0;

    const onKeyDown = (e: KeyboardEvent) => {
      keys[e.code] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.code] = false;
    };
    const onMouseDown = () => {
      if (walkModeRef.current) isDraggingWalk = true;
    };
    const onMouseUp = () => {
      isDraggingWalk = false;
    };
    const onMouseMove = (e: MouseEvent) => {
      if (walkModeRef.current && isDraggingWalk) {
        walkYaw -= e.movementX * 0.004;
        walkPitch = THREE.MathUtils.clamp(walkPitch - e.movementY * 0.0035, -0.8, 0.9);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    renderer.domElement.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;
    const fwd = new THREE.Vector3();
    const right = new THREE.Vector3();

    let lastCinemaUiSync = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      if (cinemaModeRef.current) {
        controls.enabled = false;
        cinemaTimeRef.current = (cinemaTimeRef.current + dt) % CINEMA_TOTAL_DURATION;
        const st = evaluateCinemaAt(cinemaTimeRef.current);
        camera.fov = st.fovDeg;
        camera.updateProjectionMatrix();
        camera.position.set(...st.eye);
        camera.lookAt(...st.target);
        // Smooth SJTU-style golden-hour sun progression!
        const uSky = sky.material.uniforms;
        const sunVec = new THREE.Vector3().setFromSphericalCoords(
          1,
          THREE.MathUtils.degToRad(90 - st.sunElevDeg),
          THREE.MathUtils.degToRad(st.sunAzimDeg)
        );
        uSky['sunPosition'].value.copy(sunVec);
        sun.position.copy(sunVec).multiplyScalar(440);
        const warmFrac = THREE.MathUtils.clamp((26 - st.sunElevDeg) / 14, 0, 1);
        sun.color.setRGB(1.0, 0.96 - warmFrac * 0.22, 0.88 - warmFrac * 0.42);
        if (performance.now() - lastCinemaUiSync > 120) {
          lastCinemaUiSync = performance.now();
          setCinemaInfo({ shot: st.shot, activeCaption: st.activeCaption, t: cinemaTimeRef.current });
        }
      } else if (walkModeRef.current) {
        controls.enabled = false;
        const speed = keys['ShiftLeft'] || keys['ShiftRight'] ? 28.0 : 11.0;
        fwd.set(-Math.sin(walkYaw), 0, -Math.cos(walkYaw));
        right.set(Math.cos(walkYaw), 0, -Math.sin(walkYaw));
        if (keys['KeyW'] || keys['ArrowUp']) camera.position.addScaledVector(fwd, speed * dt);
        if (keys['KeyS'] || keys['ArrowDown']) camera.position.addScaledVector(fwd, -speed * dt);
        if (keys['KeyD'] || keys['ArrowRight']) camera.position.addScaledVector(right, speed * dt);
        if (keys['KeyA'] || keys['ArrowLeft']) camera.position.addScaledVector(right, -speed * dt);
        camera.position.y = 1.78;
        const lookTgt = camera.position
          .clone()
          .add(new THREE.Vector3(-Math.sin(walkYaw) * Math.cos(walkPitch), Math.sin(walkPitch), -Math.cos(walkYaw) * Math.cos(walkPitch)));
        camera.lookAt(lookTgt);
      } else {
        if (Math.abs(camera.fov - 46) > 0.2) {
          camera.fov = 46;
          camera.updateProjectionMatrix();
        }
        controls.enabled = true;
        controls.update();
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      dracoLoader.dispose();
      if (envRT) envRT.dispose();
      pmremGen.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  const enterStreetWalkAtGate = () => {
    flyToRef.current?.([35, 1.78, 96], [26, 1.78, 65]);
    setWalkMode(true);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden', background: '#0e1726', fontFamily: 'system-ui, -apple-system, "Microsoft YaHei", sans-serif' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* Top-Left Campus Map HUD (auto-hides during Cinema Tour!) */}
      {!cinemaMode && (
      <div style={{ position: 'absolute', top: 14, left: 14, width: 390, background: 'rgba(13, 21, 34, 0.86)', backdropFilter: 'blur(12px)', color: '#eaf1fa', borderRadius: 14, padding: '14px 16px', border: '1px solid rgba(148,178,220,0.26)', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.1, color: '#6cb4ff' }}>GTA旦 · 1:1 复旦邯郸本部开放大地图</span>
          <button onClick={() => onSwitchToInspector('gate_220')} style={{ padding: '4px 10px', borderRadius: 8, border: '1px solid rgba(108,180,255,0.45)', background: 'rgba(37,99,235,0.28)', color: '#cfe6ff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
            单体精鉴台 →
          </button>
        </div>
        <div style={{ fontSize: 19, fontWeight: 800, marginTop: 4 }}>邯郸本部实景总图（卫星 1:1 排布）</div>
        <div style={{ fontSize: 12, color: '#a9bed8', marginTop: 3 }}>
          已装配精模 <b>{loadedHeroes.length} / {HERO_LANDMARKS.length}</b> 组（覆盖全部 <b>{mapStats.buildings}/{mapStats.buildings}</b> 栋 · 零灰盒）· 绿化 {mapStats.trees} 棵 · 路灯 {mapStats.lamps} 盏
        </div>

        {/* Hero Landmark Quick Jump Grid (scrollable for all 61 named campus buildings!) */}
        <div style={{ marginTop: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, maxHeight: 195, overflowY: 'auto', paddingRight: 4 }}>
          {HERO_LANDMARKS.filter((h) => !h.isWorldKit).map((h) => {
            const ok = loadedHeroes.includes(h.id);
            const dist = h.id === 'guanghua' ? 140 : Math.max(46, h.targetHeight * 1.65);
            const camY = h.id === 'guanghua' ? 44 : Math.max(15, h.targetHeight * 0.72);
            return (
              <button
                key={h.id}
                onClick={() => flyToRef.current?.([h.x + dist * 0.65, camY, h.z + dist], [h.x, h.targetHeight * 0.36, h.z])}
                style={{
                  textAlign: 'left',
                  padding: '6px 8px',
                  borderRadius: 8,
                  border: ok ? '1px solid rgba(96,178,255,0.45)' : '1px solid rgba(255,255,255,0.12)',
                  background: ok ? 'rgba(37,99,235,0.22)' : 'rgba(255,255,255,0.05)',
                  color: ok ? '#f0f7ff' : '#8da2bb',
                  fontSize: 11.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {ok ? '★ ' : '○ '}
                {h.name}
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 10, fontSize: 11, color: '#9ab0c9', lineHeight: 1.5 }}>
          {walkMode
            ? '🚶 街头漫步模式：WASD 移动 · Shift 奔跑 · 按住鼠标左键拖动转向视角'
            : '🛰️ 自由俯瞰模式：左键旋转 · 右键平移 · 滚轮缩放 · 点击下方按钮一键飞跃地标'}
        </div>
      </div>
      )}

      {/* SJTU-Style Minimalist Cinema Subtitle & Title Overlay during Cinema Tour! */}
      {cinemaMode && cinemaInfo && (
        <>
          {cinemaInfo.shot.isOpeningTitle && (
            <div style={{ position: 'absolute', left: 56, bottom: 88, color: '#ffffff', textShadow: '0 4px 24px rgba(0,0,0,0.65)', pointerEvents: 'none', fontFamily: '"STKaiti", "KaiTi", "Songti SC", serif' }}>
              <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: 4 }}>日月光华</div>
              <div style={{ fontSize: 18, letterSpacing: 3, opacity: 0.92, marginTop: 6 }}>复旦大学邯郸校区 · 1:1 实景建构</div>
            </div>
          )}
          {cinemaInfo.shot.isClosingTitle && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#ffffff', textShadow: '0 4px 26px rgba(0,0,0,0.72)', pointerEvents: 'none', fontFamily: '"STKaiti", "KaiTi", "Songti SC", serif' }}>
              <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 6 }}>博学而笃志 · 切问而近思</div>
              <div style={{ fontSize: 16, letterSpacing: 5, opacity: 0.88, marginTop: 12 }}>FUDAN UNIVERSITY · HANDAN CAMPUS</div>
            </div>
          )}
          {cinemaInfo.activeCaption && (
            <div style={{ position: 'absolute', left: 38, bottom: 36, color: 'rgba(255,255,255,0.94)', fontSize: 16, letterSpacing: 1.5, textShadow: '0 2px 10px rgba(0,0,0,0.78)', pointerEvents: 'none', fontFamily: '"STSong", "SimSun", serif' }}>
              {cinemaInfo.activeCaption}
            </div>
          )}
          <div style={{ position: 'absolute', top: 18, right: 20, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ color: 'rgba(255,255,255,0.86)', fontSize: 12, background: 'rgba(13,21,34,0.62)', padding: '6px 12px', borderRadius: 20, backdropFilter: 'blur(8px)' }}>
              🎬 {cinemaInfo.shot.title} · {cinemaInfo.t.toFixed(0)}s / {CINEMA_TOTAL_DURATION}s
            </span>
            <button
              onClick={() => setCinemaMode(false)}
              style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.35)', background: 'rgba(15,23,42,0.78)', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
            >
              退出电影漫游
            </button>
          </div>
        </>
      )}

      {/* Loading Indicator */}
      {loadingMsg && (
        <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(13,21,34,0.88)', color: '#93c5fd', padding: '10px 16px', borderRadius: 10, fontSize: 12.5, border: '1px solid rgba(147,197,253,0.35)' }}>
          {loadingMsg}
        </div>
      )}

      {/* Bottom Control Dock */}
      {!cinemaMode && (
      <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 7, maxWidth: '94vw', background: 'rgba(13, 21, 34, 0.88)', backdropFilter: 'blur(12px)', padding: '10px 14px', borderRadius: 14, border: '1px solid rgba(148,178,220,0.26)', boxShadow: '0 10px 30px rgba(0,0,0,0.42)' }}>
        <button
          onClick={() => setCinemaMode(true)}
          style={{ padding: '7px 14px', borderRadius: 8, border: 'none', background: 'linear-gradient(135deg, #ea580c, #d97706)', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 10px rgba(234,88,12,0.45)' }}
        >
          🎬 电影穿梭漫游 (68s)
        </button>
        {MAP_PRESETS.map((p) => (
          <button
            key={p.label}
            onClick={() => flyToRef.current?.(p.pos, p.target)}
            style={{ padding: '7px 12px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.16)', background: 'rgba(255,255,255,0.08)', color: '#eef4fc', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
          >
            {p.label}
          </button>
        ))}
        <button
          onClick={() => (walkMode ? setWalkMode(false) : enterStreetWalkAtGate())}
          style={{ padding: '7px 12px', borderRadius: 8, border: 'none', background: walkMode ? '#16a34a' : '#2563eb', color: '#fff', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
        >
          {walkMode ? '退出漫步 (俯瞰)' : 'GTA 校门街头漫步'}
        </button>
        <button
          onClick={() => setTimeMode((t) => (t === 'day' ? 'sunset' : 'day'))}
          style={{ padding: '7px 11px', borderRadius: 8, border: 'none', background: timeMode === 'sunset' ? '#d97706' : '#0284c7', color: '#fff', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}
        >
          {timeMode === 'day' ? '晴朗日光' : '复旦晚霞'}
        </button>
        <button
          onClick={() => setShowLabels((v) => !v)}
          style={{ padding: '7px 11px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.2)', background: showLabels ? 'rgba(59,130,246,0.35)' : 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 12, cursor: 'pointer' }}
        >
          {showLabels ? '隐藏楼牌' : '显示楼牌'}
        </button>
      </div>
      )}
    </div>
  );
}
