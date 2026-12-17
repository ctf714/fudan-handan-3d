import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import HandanCampusMap from './HandanCampusMap';
import { HERO_LANDMARKS } from './campusHeroRegistry';

interface CameraPreset {
  label: string;
  pos: [number, number, number];
  target: [number, number, number];
}

type BuildingId = string;

interface BuildingSpec {
  id: BuildingId;
  shortLabel: string;
  title: string;
  subtitle: string;
  modelUrl: string;
  realPhotos: { label: string; url: string }[];
  targetHeight: number;
  targetWidth?: number;
  rotateY?: number;
  plazaSize: [number, number];
  lawnColor: string;
  shadowExtent: number;
  humanPos: [number, number, number];
  presets: CameraPreset[];
  dimensionsLabel: string;
  methodLabel: string;
}

const CORE_BUILDINGS: Record<string, BuildingSpec> = {
  gate_220: {
    id: 'gate_220',
    shortLabel: '220号正校门',
    title: '邯郸路 220 号正校门 · 邯郸本部',
    subtitle: 'v2 博物馆级精建 · 真 3D 立体深红“復旦大學”/卷草铁艺校徽大门/4K 交通牌与铜牌/值班室内景',
    modelUrl: '/models/gate_220.glb',
    realPhotos: [],
    targetHeight: 7.25,
    rotateY: 0,
    plazaSize: [44, 24],
    lawnColor: '#46743b',
    shadowExtent: 26,
    humanPos: [4.2, 0, 7.6],
    dimensionsLabel: '总宽 ~28.2m（含两侧红砖围墙铁栏 ~42m）× 檐深 ~6.8m × 高 7.25m',
    methodLabel: 'Blender 4.2 v2 精模（真 3D 立体毛体“復旦大學”/双环卷草铁艺大门/4K 实拍 4 交通牌与 2 告示牌/镀金铜牌与 220 号门牌/弧形窗檐与室内/抬杆阻车球）',
    presets: [
      { label: '正面全景（復旦大學）', pos: [0, 3.2, 23], target: [0, 3.4, 0] },
      { label: '3/4 红砖花窗与铁艺大门', pos: [-16, 4.0, 17], target: [1, 3.3, 0] },
      { label: '3D 立体匾额与筒灯特写', pos: [-2.8, 3.2, 10.2], target: [0, 4.9, 1.5] },
      { label: '校园内背面视角（抬杆/弧窗）', pos: [5, 3.4, -21], target: [0, 3.4, 0] },
    ],
  },
  mao_statue: {
    id: 'mao_statue',
    shortLabel: '毛主席像',
    title: '毛主席像（1968）· 邯郸本部',
    subtitle: 'v2 专业 40万面实景三维扫描精修（CC BY 4.0）+ 复旦“三数模式”12.26m 切角基阶与六层粉红花岗岩碑座',
    modelUrl: '/models/mao_statue.glb',
    realPhotos: [],
    targetHeight: 12.26,
    rotateY: 0,
    plazaSize: [26, 26],
    lawnColor: '#46743b',
    shadowExtent: 20,
    humanPos: [4.2, 0, 6.0],
    dimensionsLabel: '复旦 1968 “三数模式”原尺：总高 12.26m（雕像 7.10m + 六层粉红花岗岩碑座与切角基阶 5.16m）',
    methodLabel: '40.2万面专业实景摄影测量扫描（1821427398 / Sketchfab, CC BY 4.0，精裁优化至 12.5万面）+ Blender CAD 六层错缝粉红花岗岩/3K“毛泽东”汉白玉牌/古典花钵花坛',
    presets: [
      { label: '正面全景（12.26m 三数模式）', pos: [0, 5.2, 22.5], target: [0, 6.0, 0] },
      { label: '雕像面部与双排扣大衣特写', pos: [1.8, 10.6, 6.8], target: [0, 10.4, 0] },
      { label: '背面 3/4（背手托帽细节）', pos: [-9.5, 7.6, -13.5], target: [0, 7.0, 0] },
      { label: '左前 3/4 碑座花坛与花钵', pos: [-14.5, 5.8, 16.5], target: [0, 5.8, 0] },
    ],
  },
  bldg_3: {
    id: 'bldg_3',
    shortLabel: '第三教学楼·3108',
    title: '第三教学楼（含 3108）· 邯郸本部',
    subtitle: 'v2 博物馆级精建 · 深色格栅外廊/室内课桌窗帘/空调落水管/亮灯小卖部/毛石假山红枫与校园单车',
    modelUrl: '/models/building_3.glb',
    realPhotos: [],
    targetHeight: 17.5,
    rotateY: 0,
    plazaSize: [112, 70],
    lawnColor: '#48763c',
    shadowExtent: 64,
    humanPos: [-16, 0, 15],
    dimensionsLabel: '总宽 ~80.5m × 进深 ~36.2m × 高 17.5m（4 层 L 型主楼 + 东翼 3108 报告厅楼）',
    methodLabel: 'Blender 4.2 v2 10.5万面全立面精模（深色格栅吊顶与双排筒灯/真窗帘黑板课桌内景/名言竖幅/空调外机落水管/立边金属顶/3108红阶梯座椅/亮灯小卖部/毛石红枫单车）',
    presets: [
      { label: '三教广场、硕果与红枫全景', pos: [14, 5.6, 36], target: [-14, 6.4, -2] },
      { label: '外廊窗帘/空调/大台阶特写', pos: [-14, 4.4, 21], target: [-20, 5.2, -1] },
      { label: '西山墙、小卖部与单车排', pos: [-58, 6.0, 20], target: [-26, 6.8, -4] },
      { label: '东翼 3108 报告厅与四跨白框', pos: [54, 10.5, 48], target: [20, 7.2, 4] },
      { label: '高空航拍（立边金属顶与卫星对照）', pos: [0, 78, 56], target: [0, 4, 0] },
    ],
  },
  guanghua: {
    id: 'guanghua',
    shortLabel: '光华楼 (142m)',
    title: '光华楼 · 邯郸本部',
    subtitle: '全墙面 3D 精建 · 双层台阶中层车道 / 1F 主辅楼架空穿堂 / 外敞式东西辅楼 · 1:1 142m',
    modelUrl: '/models/guanghua_tower.glb',
    realPhotos: [],
    targetHeight: 142,
    rotateY: 0,
    plazaSize: [250, 145],
    lawnColor: '#4c7b3f',
    shadowExtent: 135,
    humanPos: [14, 0, 48],
    dimensionsLabel: '总宽 ~207m × 进深 ~80m × 高 142m（Zoom-20 卫星 + OSM 实测）',
    methodLabel: '零模糊贴图 · 全墙面 12万+ 三角面真 3D 窗格/科林斯柱/双层台阶中层车道/1F架空穿堂/外敞辅楼（Blender 4.2 PBR）',
    presets: [
      { label: '光草全景', pos: [0, 34, 235], target: [0, 52, 0] },
      { label: '双层台阶与中层车行弯道', pos: [52, 9.2, 86], target: [-6, 5.2, 34] },
      { label: '1F 主辅楼架空穿堂通道', pos: [-50, 3.8, 56], target: [-49.5, 4.2, -18] },
      { label: '1F 正门柱廊与三座门厅', pos: [10, 13.5, 92], target: [0, 12.2, 22] },
      { label: '高空航拍（对照卫星图）', pos: [0, 235, 165], target: [0, 14, 0] },
      { label: '西辅楼半圆弧门廊（光华楼）', pos: [-140, 16, 8], target: [-90, 12, 1] },
      { label: '东辅楼敞开花园与玻璃廊', pos: [148, 54, 52], target: [82, 14, 1] },
      { label: '北立面与15F大穹顶', pos: [-14, 58, -210], target: [0, 54, 0] },
    ],
  },
  old_gate: {
    id: 'old_gate',
    shortLabel: '老校门 (1921)',
    title: '复旦老校门（1921）· 邯郸本部',
    subtitle: '纯手工 CAD 精建 · 逐片青瓦/立体斗拱/真镂空栅栏/双面匾额与校徽',
    modelUrl: '/models/old_gate.glb',
    realPhotos: [],
    targetHeight: 6.9,
    rotateY: 0,
    plazaSize: [24, 18],
    lawnColor: '#46743b',
    shadowExtent: 14,
    humanPos: [4.6, 0, 4.2],
    dimensionsLabel: '总宽 ~10.9m × 檐深 ~4.0m × 脊高 6.9m（4级花岗岩台阶+双侧坡道）',
    methodLabel: 'Blender 4.2 纯手工 1:1 建筑 CAD 精模（33道筒瓦/6组斗拱/24根真镂空栅栏/3K实拍双面匾额与校徽）',
    presets: [
      { label: '正面全景（復旦大學）', pos: [0, 2.5, 13.5], target: [0, 3.1, 0] },
      { label: '背面全景（敬業樂群）', pos: [0, 2.5, -13.5], target: [0, 3.1, 0] },
      { label: '镂空栅栏与校徽近景', pos: [0.8, 1.9, 4.6], target: [0, 1.75, 0] },
      { label: '斗拱瓦檐与背面匾额近景', pos: [0, 3.8, -5.6], target: [0, 4.45, -0.3] },
      { label: '3/4 悬山翘角透视', pos: [-8.6, 3.6, 9.8], target: [0, 3.1, 0] },
    ],
  },
  zibin: {
    id: 'zibin',
    shortLabel: '子彬院 (小白宫)',
    title: '子彬院（数学楼 · 1925）· 邯郸本部',
    subtitle: 'v3 360° 四面全实景精建 · 南半圆四柱门廊 / 北矩形双柱后门廊与山花 / 东西双敞开庭院、无障碍坡道与三角阶梯露台',
    modelUrl: '/models/zibin_court.glb?v=3',
    realPhotos: [],
    targetHeight: 17.2,
    rotateY: 0,
    plazaSize: [84, 76],
    lawnColor: '#48763c',
    shadowExtent: 48,
    humanPos: [6, 0, 28],
    dimensionsLabel: '总宽 ~56.0m × 进深 ~46.5m × 脊高 17.2m（1925 百年历史保护建筑 · 四面全精建）',
    methodLabel: 'Blender 4.2 v3 ~10万面全向精模（1024px灰板瓦/粉刷PBR/南半圆四柱门廊+32宝瓶栏杆/北矩形双柱门廊+2F露台与山花/东西全窗卷草浮雕+小尖顶老虎窗/北翼内凹三角阶梯露台/东西双敞开庭院弧形青石径、无障碍扶手坡道与双开侧门）',
    presets: [
      { label: '南立面全景（小白宫）', pos: [0, 7.5, 58], target: [0, 7.5, 6] },
      { label: '南门廊与宝瓶栏杆特写', pos: [7, 5.8, 30], target: [0, 6.2, 16] },
      { label: '北立面矩形双柱门廊特写', pos: [-11, 4.4, -36], target: [0, 5.4, -22] },
      { label: '北立面五段式斜拍全景', pos: [-32, 6.2, -42], target: [0, 6.0, -19] },
      { label: '西侧敞开庭院（坡道+侧门+小径）', pos: [-39, 5.2, 2.5], target: [-13, 4.6, -1.5] },
      { label: '西山墙与小尖顶老虎窗', pos: [-52, 8.2, 14], target: [-20, 7.8, 12] },
      { label: '西北高空航拍（双庭院+三角露台）', pos: [-46, 36, -38], target: [0, 5.5, -2] },
    ],
  },
  xianghui: {
    id: 'xianghui',
    shortLabel: '相辉堂 (南/北堂)',
    title: '相辉堂（1947 南堂 + 2018 北堂）· 邯郸本部',
    subtitle: 'v2 博物馆级精建 · 真 3D 金属金字“相輝堂” / 68道小青瓦歇山顶与瓦当 / 虚掩朱红格窗 / 北堂三段式清水混凝土百叶',
    modelUrl: '/models/xianghui_hall.glb?v=3',
    realPhotos: [],
    targetHeight: 16.9,
    rotateY: 0,
    plazaSize: [68, 72],
    lawnColor: '#48763c',
    shadowExtent: 44,
    humanPos: [5, 0, 28],
    dimensionsLabel: '总宽 ~39.5m × 总进深 ~45.0m × 脊高 16.9m（1947 歇山顶南堂 + 下沉庭院 + 2018 北堂）',
    methodLabel: 'Blender 4.2 v2 4.0万面精模（真3D挤出金字“相輝堂”/68道小青瓦筒瓦+136枚瓦当+歇山顶红百叶山花/真0.36m深窗洞与微启朱红木格窗/双侧真花岗岩阶梯+深凹胡桃木门厅/北堂78片清水混凝土百叶+竖槽陶板+灰白条纹礼堂盒）',
    presets: [
      { label: '南堂正面全景（相辉堂）', pos: [0, 6.2, 52], target: [0, 7.0, 12] },
      { label: '门厅与真 3D 金字“相輝堂”特写', pos: [0, 4.4, 34], target: [0, 4.8, 19] },
      { label: '东侧新旧共生（对照 ArchDaily）', pos: [34, 4.4, 21], target: [14, 6.6, -5] },
      { label: '航拍总览（歇山顶+北堂绿屋面）', pos: [44, 32, 34], target: [0, 6.0, -3] },
    ],
  },
  scilib: {
    id: 'scilib',
    shortLabel: '理科图书馆',
    title: '复旦大学理科图书馆 · 邯郸本部',
    subtitle: 'v2 博物馆级精建 · 真 3D 竖排金字“圖書館” / 1.25m深凹门厅与真门禁闸机内景 / 竖槽石板 / 橘红筒瓦双天井',
    modelUrl: '/models/science_library.glb?v=3',
    realPhotos: [],
    targetHeight: 18.8,
    rotateY: 0,
    plazaSize: [108, 86],
    lawnColor: '#48763c',
    shadowExtent: 58,
    humanPos: [8, 0, 34],
    dimensionsLabel: '总宽 ~80.8m × 进深 ~52.7m × 顶高 18.8m（四翼橘红瓦顶双天井格局）',
    methodLabel: 'Blender 4.2 v2 5.5万面精模（深红褐面砖/橘红筒瓦双PBR+立体瓦垄/真3D挤出竖排金字“圖書館”/1.25m深凹三跨门厅与敞开双门+3组不锈钢门禁闸机内景/竖槽窗间石板/褶皱蓝灰窗帘与书架/双头投光灯+白PVC落水管+荧光绿电话亭+双内庭园）',
    presets: [
      { label: '正面入口全景（圖書館）', pos: [0, 5.2, 54], target: [0, 5.8, 20] },
      { label: '深凹门厅/真3D金字/门禁闸机特写', pos: [-5.5, 4.8, 44], target: [-3.0, 5.6, 24] },
      { label: '3/4 斜拍（绿电话亭+坡道+投光灯）', pos: [-26, 5.6, 45], target: [-2, 5.2, 22] },
      { label: '高空航拍（橘红筒瓦双天井对照）', pos: [52, 42, 54], target: [0, 5, 0] },
    ],
  },
};

const BUILDINGS: Record<string, BuildingSpec> = { ...CORE_BUILDINGS };
const BUILDING_ORDER: string[] = ['gate_220', 'mao_statue', 'bldg_3', 'zibin', 'xianghui', 'scilib', 'guanghua', 'old_gate'];

for (const h of HERO_LANDMARKS) {
  if (h.isWorldKit || h.id in BUILDINGS) continue;
  const dist = Math.max(82, h.targetHeight * 2.8);
  const midY = Math.max(5.5, h.targetHeight * 0.44);
  BUILDINGS[h.id] = {
    id: h.id,
    shortLabel: h.name.replace(/\s*\(.*?\)/g, '').slice(0, 12),
    title: `${h.name} · 邯郸本部`,
    subtitle: `${h.batch} · 实景照片 + Google Zoom-20 卫星图 1:1 Blender 4.2 Draco PBR 精模`,
    modelUrl: h.glb,
    realPhotos: [],
    targetHeight: h.targetHeight,
    rotateY: 0,
    plazaSize: [Math.max(108, dist * 1.8), Math.max(108, dist * 1.8)],
    lawnColor: '#48763c',
    shadowExtent: Math.max(68, dist * 1.05),
    humanPos: [8, 0, Math.max(22, dist * 0.34)],
    dimensionsLabel: `实测建筑净高 ${h.targetHeight.toFixed(1)}m · 卫星坐标 (${h.x}m, ${h.z}m) · 朝向 ${h.rotYDeg}°`,
    methodLabel: 'Blender 4.2 全向 PBR 精模 + 1024px 法线/粗糙度贴图 + Draco 网格压缩',
    presets: [
      { label: '正面全景', pos: [-dist * 0.14, midY * 1.25, dist], target: [-dist * 0.08, midY, 0] },
      { label: '左前 3/4 斜拍', pos: [-dist * 0.78, midY * 1.35, dist * 0.78], target: [0, midY, 0] },
      { label: '背面立面', pos: [dist * 0.35, midY * 1.25, -dist], target: [0, midY, 0] },
      { label: '高空航拍', pos: [dist * 0.80, dist * 0.88, dist * 0.80], target: [0, midY * 0.6, 0] },
    ],
  };
  BUILDING_ORDER.push(h.id);
}

interface MeshStats {
  meshes: number;
  triangles: number;
  vertices: number;
  textures: string[];
  sizeMeters: [number, number, number];
}

function SingleBuildingInspector({ initialId, onBackToMap }: { initialId: BuildingId; onBackToMap: () => void }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<BuildingId>(initialId);
  const [timeMode, setTimeMode] = useState<'day' | 'sunset'>('day');
  const [wireframe, setWireframe] = useState(false);
  const [showRef, setShowRef] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [stats, setStats] = useState<MeshStats | null>(null);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelRootRef = useRef<THREE.Group | null>(null);
  const envApplyRef = useRef<((mode: 'day' | 'sunset') => void) | null>(null);
  const sceneObjectsRef = useRef<{
    plaza?: THREE.Mesh;
    humanRef?: THREE.Group;
    sun?: THREE.DirectionalLight;
  }>({});

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.96;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#c9ddf0', 0.00065);

    const camera = new THREE.PerspectiveCamera(44, el.clientWidth / el.clientHeight, 0.2, 2400);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI * 0.495;
    controls.minDistance = 2.0;
    controls.maxDistance = 650;
    controlsRef.current = controls;

    // Sky
    const sky = new Sky();
    sky.scale.setScalar(2000);
    scene.add(sky);

    const sun = new THREE.DirectionalLight('#fff6e5', 1.85);
    sun.castShadow = true;
    sun.shadow.mapSize.set(4096, 4096);
    sun.shadow.bias = -0.0003;
    sun.shadow.normalBias = 0.05;
    scene.add(sun);
    scene.add(sun.target);
    sceneObjectsRef.current.sun = sun;

    const hemi = new THREE.HemisphereLight('#cde4ff', '#6d7a5c', 0.28);
    scene.add(hemi);

    // Load Poly Haven PBR ground textures
    const texLoader = new THREE.TextureLoader();
    const loadPbr = (folder: string, repeatX: number, repeatY: number) => {
      const cfg = (t: THREE.Texture, isColor: boolean) => {
        t.wrapS = THREE.RepeatWrapping;
        t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(repeatX, repeatY);
        t.anisotropy = 8;
        if (isColor) t.colorSpace = THREE.SRGBColorSpace;
        return t;
      };
      return {
        map: cfg(texLoader.load(`/assets/textures/${folder}/diff.jpg`), true),
        normalMap: cfg(texLoader.load(`/assets/textures/${folder}/nor.jpg`), false),
        roughnessMap: cfg(texLoader.load(`/assets/textures/${folder}/rough.jpg`), false),
      };
    };

    const grassPbr = loadPbr('leafy_grass', 90, 90);
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(900, 64),
      new THREE.MeshStandardMaterial({
        ...grassPbr,
        roughness: 0.92,
        metalness: 0.0,
      })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    scene.add(ground);

    const paverPbr = loadPbr('concrete_pavers_02', 30, 18);
    const plaza = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.08, 1),
      new THREE.MeshStandardMaterial({
        ...paverPbr,
        roughness: 0.85,
        metalness: 0.02,
      })
    );
    plaza.position.y = -0.04;
    plaza.receiveShadow = true;
    scene.add(plaza);
    sceneObjectsRef.current.plaza = plaza;

    // Authentic Guangcao foreground details (granite sphere bollards, white wrought-iron lawn railing, Magnolia lampposts)
    const guangcaoGroup = new THREE.Group();
    const stoneBallMat = new THREE.MeshStandardMaterial({ color: '#c9c2b8', roughness: 0.72, metalness: 0.02 });
    const darkStoneMat = new THREE.MeshStandardMaterial({ color: '#8a847c', roughness: 0.80 });
    const whiteIronMat = new THREE.MeshStandardMaterial({ color: '#e6e8ea', roughness: 0.42, metalness: 0.35 });
    const globeMat = new THREE.MeshStandardMaterial({ color: '#fffdf5', emissive: '#fff4d4', emissiveIntensity: 0.22, roughness: 0.2 });
    const lampPoleMat = new THREE.MeshStandardMaterial({ color: '#39414a', roughness: 0.45, metalness: 0.7 });

    // Front paved stone avenue strip across Guangcao south edge (z = 115..138)
    const avePbr = loadPbr('granite_tile', 36, 5);
    const avenue = new THREE.Mesh(
      new THREE.BoxGeometry(260, 0.1, 24),
      new THREE.MeshStandardMaterial({ ...avePbr, roughness: 0.82 })
    );
    avenue.position.set(0, -0.01, 126);
    avenue.receiveShadow = true;
    guangcaoGroup.add(avenue);

    // Row of carved granite sphere bollards (real guanghua_angle.jpg foreground!)
    const sphereGeo = new THREE.SphereGeometry(0.52, 18, 14);
    const plinthGeo = new THREE.CylinderGeometry(0.32, 0.38, 0.24, 14);
    for (let x = -72; x <= 72; x += 9) {
      const b = new THREE.Mesh(sphereGeo, stoneBallMat);
      b.position.set(x, 0.62, 115.2);
      b.castShadow = true;
      b.receiveShadow = true;
      const p = new THREE.Mesh(plinthGeo, darkStoneMat);
      p.position.set(x, 0.12, 115.2);
      guangcaoGroup.add(b, p);
    }

    // White wrought-iron Guangcao lawn fence behind the stone spheres
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(190, 0.06, 0.06), whiteIronMat);
    topRail.position.set(0, 0.85, 111.5);
    const botRail = new THREE.Mesh(new THREE.BoxGeometry(190, 0.06, 0.06), whiteIronMat);
    botRail.position.set(0, 0.22, 111.5);
    guangcaoGroup.add(topRail, botRail);
    const picketGeo = new THREE.BoxGeometry(0.05, 0.85, 0.05);
    const picketInst = new THREE.InstancedMesh(picketGeo, whiteIronMat, 240);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 240; i++) {
      dummy.position.set(-95 + (i * 190) / 239, 0.45, 111.5);
      dummy.updateMatrix();
      picketInst.setMatrixAt(i, dummy.matrix);
    }
    picketInst.castShadow = true;
    guangcaoGroup.add(picketInst);

    // Fudan Magnolia 5-globe lampposts (玉兰花路灯) flanking the avenue
    for (const lx of [-62, -32, 32, 62]) {
      const lp = new THREE.Group();
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.17, 7.6, 12), lampPoleMat);
      pole.position.y = 3.8;
      pole.castShadow = true;
      lp.add(pole);
      const topG = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), globeMat);
      topG.position.y = 7.95;
      lp.add(topG);
      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 2;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.06, 0.06), lampPoleMat);
        arm.position.set(Math.cos(ang) * 0.45, 7.05, Math.sin(ang) * 0.45);
        arm.rotation.y = -ang;
        const g = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), globeMat);
        g.position.set(Math.cos(ang) * 0.92, 7.25, Math.sin(ang) * 0.92);
        lp.add(arm, g);
      }
      lp.position.set(lx, 0, 116.5);
      guangcaoGroup.add(lp);
    }
    scene.add(guangcaoGroup);
    (sceneObjectsRef.current as Record<string, unknown>).guangcaoGroup = guangcaoGroup;

    // 1.75m human scale reference silhouette (grounded flush at y = 0)
    const human = new THREE.Group();
    const humanMat = new THREE.MeshStandardMaterial({ color: '#1d4ed8', roughness: 0.55 });
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.20, 0.96, 8, 12), humanMat);
    body.position.y = 0.68;
    body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 14), humanMat);
    head.position.y = 1.56;
    head.castShadow = true;
    human.add(body, head);
    scene.add(human);
    sceneObjectsRef.current.humanRef = human;

    // Model container
    const modelRoot = new THREE.Group();
    scene.add(modelRoot);
    modelRootRef.current = modelRoot;

    // HDRI & lighting switcher
    const pmrem = new THREE.PMREMGenerator(renderer);
    const rgbe = new RGBELoader();
    const envCache: Record<string, THREE.Texture> = {};

    const applyEnv = (mode: 'day' | 'sunset') => {
      const uniforms = sky.material.uniforms;
      const phi = THREE.MathUtils.degToRad(mode === 'day' ? 50 : 80);
      const theta = THREE.MathUtils.degToRad(mode === 'day' ? 38 : -55);
      const sunVec = new THREE.Vector3().setFromSphericalCoords(1, phi, theta);
      uniforms['turbidity'].value = mode === 'day' ? 2.2 : 6.5;
      uniforms['rayleigh'].value = mode === 'day' ? 2.1 : 3.2;
      uniforms['mieCoefficient'].value = mode === 'day' ? 0.004 : 0.012;
      uniforms['mieDirectionalG'].value = 0.82;
      uniforms['sunPosition'].value.copy(sunVec);

      sun.position.copy(sunVec).multiplyScalar(280);
      sun.color.set(mode === 'day' ? '#fff6e6' : '#ffb468');
      sun.intensity = mode === 'day' ? 1.85 : 1.55;
      hemi.intensity = mode === 'day' ? 0.28 : 0.22;
      renderer.toneMappingExposure = mode === 'day' ? 0.72 : 0.68;
      scene.fog = new THREE.FogExp2(mode === 'day' ? '#c9ddf0' : '#d9a982', 0.00045);

      if (envCache[mode]) {
        scene.environment = envCache[mode];
      } else {
        rgbe.load(`/assets/hdri/${mode}.hdr`, (hdr) => {
          const envRT = pmrem.fromEquirectangular(hdr);
          hdr.dispose();
          envCache[mode] = envRT.texture;
          scene.environment = envRT.texture;
        });
      }
    };
    envApplyRef.current = applyEnv;
    applyEnv('day');

    // Post-processing
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(el.clientWidth, el.clientHeight),
      0.06,
      0.30,
      1.05
    );
    composer.addPass(bloom);
    const smaa = new SMAAPass(
      el.clientWidth * renderer.getPixelRatio(),
      el.clientHeight * renderer.getPixelRatio()
    );
    composer.addPass(smaa);
    composer.addPass(new OutputPass());

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
      composer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let raf = 0;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      controls.update();
      composer.render();
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) {
        el.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    envApplyRef.current?.(timeMode);
  }, [timeMode]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
      controlsRef.current.autoRotateSpeed = 0.85;
    }
  }, [autoRotate]);

  useEffect(() => {
    const root = modelRootRef.current;
    if (!root) return;
    root.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mats = Array.isArray((obj as THREE.Mesh).material)
          ? ((obj as THREE.Mesh).material as THREE.Material[])
          : [(obj as THREE.Mesh).material as THREE.Material];
        for (const m of mats) {
          if ('wireframe' in m) {
            (m as THREE.MeshStandardMaterial).wireframe = wireframe;
          }
        }
      }
    });
  }, [wireframe]);

  useEffect(() => {
    const spec = BUILDINGS[activeId];
    const root = modelRootRef.current;
    if (!root) return;

    setLoading(true);
    setErrorMsg(null);
    setStats(null);

    // Clear previous model
    while (root.children.length > 0) {
      const child = root.children[0];
      root.remove(child);
    }

    // Update plaza, shadow camera & human scale reference
    const { plaza, humanRef, sun } = sceneObjectsRef.current;
    const gcGroup = (sceneObjectsRef.current as Record<string, unknown>).guangcaoGroup as THREE.Group | undefined;
    if (gcGroup) {
      gcGroup.visible = activeId === 'guanghua';
    }
    if (plaza) {
      plaza.scale.set(spec.plazaSize[0], 1, spec.plazaSize[1]);
    }
    if (humanRef) {
      humanRef.position.set(...spec.humanPos);
    }
    if (sun) {
      const d = spec.shadowExtent;
      sun.shadow.camera.left = -d;
      sun.shadow.camera.right = d;
      sun.shadow.camera.top = d;
      sun.shadow.camera.bottom = -d;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 700;
      sun.shadow.camera.updateProjectionMatrix();
    }

    // Snap camera to default preset
    const p0 = spec.presets[0];
    if (cameraRef.current && controlsRef.current) {
      cameraRef.current.position.set(...p0.pos);
      controlsRef.current.target.set(...p0.target);
      controlsRef.current.update();
    }

    const loader = new GLTFLoader();
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/');
    loader.setDRACOLoader(dracoLoader);
    let cancelled = false;
    const sep = spec.modelUrl.includes('?') ? '&t=' : '?t=';
    loader.load(
      spec.modelUrl + sep + Date.now(),
      (gltf) => {
        if (cancelled) return;
        const obj = gltf.scene;
        if (spec.rotateY) obj.rotation.y = spec.rotateY;

        // Normalize to exact real-world meter height and ground base at y = 0
        obj.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(obj);
        const rawSize = box.getSize(new THREE.Vector3());
        const scale = rawSize.y > 0.001 ? spec.targetHeight / rawSize.y : 1;
        obj.scale.multiplyScalar(scale);
        obj.updateMatrixWorld(true);
        const box2 = new THREE.Box3().setFromObject(obj);
        const center2 = box2.getCenter(new THREE.Vector3());
        obj.position.x -= center2.x;
        obj.position.z -= center2.z;
        obj.position.y -= box2.min.y;
        obj.updateMatrixWorld(true);

        const finalBox = new THREE.Box3().setFromObject(obj);
        const finalSize = finalBox.getSize(new THREE.Vector3());

        let meshes = 0;
        let triangles = 0;
        let vertices = 0;
        const texSet = new Set<string>();

        obj.traverse((node) => {
          if ((node as THREE.Mesh).isMesh) {
            const m = node as THREE.Mesh;
            m.castShadow = true;
            m.receiveShadow = true;
            meshes++;
            const geom = m.geometry;
            vertices += geom.attributes.position?.count ?? 0;
            triangles += geom.index ? geom.index.count / 3 : (geom.attributes.position?.count ?? 0) / 3;
            const mats = Array.isArray(m.material) ? m.material : [m.material];
            for (const mat of mats) {
              const std = mat as THREE.MeshStandardMaterial;
              if (std) {
                std.wireframe = wireframe;
                std.envMapIntensity = 0.42;
                if (std.map?.image) {
                  texSet.add(`${std.map.image.width}×${std.map.image.height}`);
                }
              }
            }
          }
        });

        root.add(obj);
        setStats({
          meshes,
          triangles: Math.round(triangles),
          vertices,
          textures: Array.from(texSet),
          sizeMeters: [
            Number(finalSize.x.toFixed(1)),
            Number(finalSize.y.toFixed(1)),
            Number(finalSize.z.toFixed(1)),
          ],
        });
        setLoading(false);
      },
      undefined,
      (err) => {
        if (cancelled) return;
        setErrorMsg(String(err));
        setLoading(false);
      }
    );

    return () => {
      cancelled = true;
    };
  }, [activeId]);

  const spec = BUILDINGS[activeId];

  const jumpPreset = (p: CameraPreset) => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(...p.pos);
    controlsRef.current.target.set(...p.target);
    controlsRef.current.update();
  };

  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div ref={mountRef} style={{ width: '100%', height: '100%' }} />

      {/* Top Left Header & Building Switcher */}
      <div
        style={{
          position: 'absolute',
          top: 16,
          left: 16,
          background: 'rgba(13, 17, 23, 0.82)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 12,
          padding: '14px 16px',
          maxWidth: 370,
          boxShadow: '0 8px 32px rgba(0,0,0,0.35)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 11, letterSpacing: 1.2, color: '#60a5fa', fontWeight: 700 }}>
            GTA旦 · 1:1 单体精鉴台 ({BUILDING_ORDER.length} 栋精模)
          </div>
          <button
            onClick={onBackToMap}
            style={{
              padding: '4px 10px',
              borderRadius: 7,
              border: '1px solid rgba(96,165,250,0.45)',
              background: 'rgba(37,99,235,0.28)',
              color: '#dbeafe',
              fontSize: 11,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            ← 返回本部大地图
          </button>
        </div>
        <div style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>{spec.title}</div>
        <div style={{ fontSize: 12, color: '#9ca3af', marginTop: 2 }}>{spec.subtitle}</div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 10, maxHeight: 168, overflowY: 'auto', paddingRight: 4 }}>
          {BUILDING_ORDER.map((id) => (
            <button
              key={id}
              onClick={() => setActiveId(id)}
              style={{
                flex: '1 1 auto',
                padding: '7px 10px',
                borderRadius: 8,
                border: activeId === id ? '1px solid #3b82f6' : '1px solid rgba(255,255,255,0.14)',
                background: activeId === id ? '#2563eb' : 'rgba(255,255,255,0.06)',
                color: '#fff',
                fontWeight: 600,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {BUILDINGS[id].shortLabel}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 12, fontSize: 12, color: '#d1d5db', lineHeight: 1.6 }}>
          <div><strong>尺寸：</strong>{spec.dimensionsLabel}</div>
          <div><strong>管线：</strong>{spec.methodLabel}</div>
          {stats && (
            <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid rgba(255,255,255,0.1)', color: '#93c5fd' }}>
              网格：{stats.triangles.toLocaleString()} 三角面 · {stats.vertices.toLocaleString()} 顶点
              {stats.textures.length > 0 && ` · 贴图 ${stats.textures.join(', ')}`}
              <br />
              模型外框：{stats.sizeMeters[0]}m × {stats.sizeMeters[2]}m × {stats.sizeMeters[1]}m（蓝人为 1.75m 比例尺）
            </div>
          )}
        </div>
      </div>

      {/* Bottom Camera Presets + Lighting Controls */}
      <div
        style={{
          position: 'absolute',
          bottom: 18,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 8,
          background: 'rgba(13, 17, 23, 0.84)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 12,
          padding: '10px 14px',
        }}
      >
        {spec.presets.map((p) => (
          <button
            key={p.label}
            onClick={() => jumpPreset(p)}
            style={{
              padding: '6px 12px',
              borderRadius: 7,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(255,255,255,0.08)',
              color: '#f3f4f6',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            {p.label}
          </button>
        ))}
        <div style={{ width: 1, background: 'rgba(255,255,255,0.15)', margin: '0 2px' }} />
        <button
          onClick={() => setTimeMode((t) => (t === 'day' ? 'sunset' : 'day'))}
          style={{
            padding: '6px 12px',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.18)',
            background: timeMode === 'sunset' ? '#b45309' : '#0369a1',
            color: '#fff',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          {timeMode === 'day' ? '晴朗日光' : '金色黄昏'}
        </button>
        <button
          onClick={() => setWireframe((w) => !w)}
          style={{
            padding: '6px 12px',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.18)',
            background: wireframe ? '#7c3aed' : 'rgba(255,255,255,0.08)',
            color: '#fff',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          {wireframe ? '关闭线框' : '查看网格线框'}
        </button>
        <button
          onClick={() => setAutoRotate((r) => !r)}
          style={{
            padding: '6px 12px',
            borderRadius: 7,
            border: '1px solid rgba(255,255,255,0.18)',
            background: autoRotate ? '#059669' : 'rgba(255,255,255,0.08)',
            color: '#fff',
            fontSize: 12,
            cursor: 'pointer',
          }}
        >
          {autoRotate ? '停止环绕' : '360° 环绕'}
        </button>
        {spec.realPhotos.length > 0 && (
          <button
            onClick={() => setShowRef((s) => !s)}
            style={{
              padding: '6px 12px',
              borderRadius: 7,
              border: '1px solid rgba(255,255,255,0.18)',
              background: showRef ? '#2563eb' : 'rgba(255,255,255,0.08)',
              color: '#fff',
              fontSize: 12,
              cursor: 'pointer',
            }}
          >
            {showRef ? '隐藏实拍对照' : '显示实拍对照'}
          </button>
        )}
      </div>

      {/* Right Reference Photo Compare Card */}
      {showRef && spec.realPhotos.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 16,
            right: 16,
            width: 280,
            maxHeight: 'calc(100vh - 110px)',
            overflowY: 'auto',
            background: 'rgba(13, 17, 23, 0.84)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 12,
            padding: 12,
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, color: '#93c5fd' }}>
            真实照片 1:1 对照参考
          </div>
          {spec.realPhotos.map((ph) => (
            <div key={ph.url}>
              <img
                src={ph.url}
                alt={ph.label}
                style={{ width: '100%', borderRadius: 8, display: 'block', border: '1px solid rgba(255,255,255,0.1)' }}
              />
              <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 4 }}>{ph.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Loading / Error Overlay */}
      {(loading || errorMsg) && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(13, 17, 23, 0.55)',
            pointerEvents: 'none',
          }}
        >
          <div style={{ background: '#111827', padding: '16px 24px', borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)' }}>
            {errorMsg ? `模型加载失败：${errorMsg}` : `正在加载 1:1 AI 3D 模型：${spec.title} ...`}
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [viewMode, setViewMode] = useState<'campus' | 'inspector'>('campus');
  const [inspectorId, setInspectorId] = useState<BuildingId>('gate_220');

  if (viewMode === 'campus') {
    return (
      <HandanCampusMap
        onSwitchToInspector={(id) => {
          if (id && id in BUILDINGS) setInspectorId(id as BuildingId);
          setViewMode('inspector');
        }}
      />
    );
  }
  return <SingleBuildingInspector initialId={inspectorId} onBackToMap={() => setViewMode('campus')} />;
}
