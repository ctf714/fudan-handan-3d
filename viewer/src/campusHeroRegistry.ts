// Auto-generated 1:1 Fudan Handan Campus Hero & Architectural Kit Registry (117/117 OSM Coverage!)
export interface HeroPlacement {
  id: string;
  name: string;
  batch: string;
  glb: string;
  x: number;
  z: number;
  rotYDeg: number;
  targetHeight: number;
  hideOsmIds: string[];
  hideRadius: number;
  hideCenter?: [number, number];
  isWorldKit?: boolean;
  hideLabel?: boolean;
}

export interface MapViewPreset {
  label: string;
  pos: [number, number, number];
  target: [number, number, number];
}

export const MAP_PRESETS: MapViewPreset[] = [
  { label: '全校卫星总览', pos: [40, 440, 360], target: [-20, 0, -60] },
  { label: '220校门→毛像中轴', pos: [46, 11, 134], target: [10, 7, -15] },
  { label: '光华大道校训墙', pos: [-96, 3.2, -1], target: [-106, 1.4, -14] },
  { label: '光华楼与光草', pos: [245, 42, -55], target: [165, 52, -260] },
  { label: '外文楼前马李像·相辉堂', pos: [-435, 3.5, 21], target: [-444, 2, 14] },
  { label: '子彬院·苏步青·无穷大', pos: [-312, 4.5, 76], target: [-316, 2.5, 58] },
  { label: '燕园1920校训石·老校门', pos: [-190, 6, 146], target: [-194, 1.5, 130] },
  { label: '国旗坪·日晷·烈士广场', pos: [-110, 26, -52], target: [-136, 2, -88] },
  { label: '复旦源博物馆群(100#-700#)', pos: [-265, 46, 185], target: [-365, 8, 82] },
  { label: '一教·二教·三教·综合楼', pos: [-95, 42, 95], target: [-85, 8, 5] },
  { label: '理科北轴(立人·恒隆·化学·智库)', pos: [55, 58, -65], target: [-40, 10, -175] },
  { label: '西区科研(逸夫科技·外文·现物)', pos: [-205, 52, 25], target: [-310, 12, -105] },
  { label: '文科馆·叶耀珍·曦园·六教', pos: [195, 48, 225], target: [135, 12, 85] },
  { label: '美研·泛海·皇冠酒店', pos: [-95, 82, 465], target: [-65, 22, 265] },
  { label: '管院(史带·李达三)·田径场', pos: [475, 76, 245], target: [335, 12, 108] },
  { label: '旦苑餐厅·东区公寓', pos: [465, 65, -20], target: [310, 10, -210] },
];

export const HERO_LANDMARKS: HeroPlacement[] = [
  {
    "id": "gate_220",
    "name": "邯郸路 220 号正校门",
    "batch": "Batch 2 精模",
    "glb": "/models/gate_220.glb",
    "x": 29.8,
    "z": 78.4,
    "rotYDeg": 19.6,
    "targetHeight": 7.28,
    "hideOsmIds": [],
    "hideRadius": 18
  },
  {
    "id": "mao_statue",
    "name": "毛主席像 (1968)",
    "batch": "Batch 2 精模",
    "glb": "/models/mao_statue.glb",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 19.6,
    "targetHeight": 12.26,
    "hideOsmIds": [],
    "hideRadius": 12
  },
  {
    "id": "bldg_3",
    "name": "第三教学楼 (含 3108 与全家)",
    "batch": "Batch 2 精模",
    "glb": "/models/building_3.glb",
    "x": 70.9,
    "z": -52.6,
    "rotYDeg": 20.05,
    "targetHeight": 18.2,
    "hideOsmIds": [],
    "hideRadius": 28,
    "hideCenter": [
      73.4,
      -59.4
    ]
  },
  {
    "id": "guanghua",
    "name": "光华楼 (142m)",
    "batch": "Batch 1 精模",
    "glb": "/models/guanghua_tower.glb",
    "x": 158.3,
    "z": -274.2,
    "rotYDeg": 19.21,
    "targetHeight": 142.07,
    "hideOsmIds": [],
    "hideRadius": 58,
    "hideCenter": [
      165.2,
      -276.7
    ]
  },
  {
    "id": "old_gate",
    "name": "复旦老校门 (1921)",
    "batch": "Batch 1 精模",
    "glb": "/models/old_gate.glb",
    "x": -274.7,
    "z": 141.1,
    "rotYDeg": 30.71,
    "targetHeight": 7.36,
    "hideOsmIds": [
      "1423491906"
    ],
    "hideRadius": 12
  },
  {
    "id": "zibin",
    "name": "子彬院 (数学楼 1925)",
    "batch": "Batch 3 全向精模",
    "glb": "/models/zibin_court.glb?v=3",
    "x": -311.0,
    "z": 12.4,
    "rotYDeg": 31.12,
    "targetHeight": 19.45,
    "hideOsmIds": [
      "302897747"
    ],
    "hideRadius": 28
  },
  {
    "id": "scilib",
    "name": "复旦大学理科图书馆",
    "batch": "Batch 3 精模",
    "glb": "/models/science_library.glb?v=3",
    "x": -77.1,
    "z": 27.8,
    "rotYDeg": 19.61,
    "targetHeight": 19.8,
    "hideOsmIds": [],
    "hideRadius": 34
  },
  {
    "id": "xianghui",
    "name": "相辉堂 (南堂·北堂)",
    "batch": "Batch 3 精模",
    "glb": "/models/xianghui_hall.glb?v=3",
    "x": -402.0,
    "z": -3.0,
    "rotYDeg": 31.12,
    "targetHeight": 17.64,
    "hideOsmIds": [],
    "hideRadius": 24
  },
  {
    "id": "xiangbo_100",
    "name": "相伯堂 (100# 陈永泰文博馆)",
    "batch": "Batch 4 百年复旦源",
    "glb": "/models/xiangbo_hall.glb?v=6",
    "x": -367.92,
    "z": 135.79,
    "rotYDeg": 121.25,
    "targetHeight": 13.6,
    "hideOsmIds": [
      "1423491905"
    ],
    "hideRadius": 0
  },
  {
    "id": "jiangong_200",
    "name": "简公堂 (200# 复旦博物馆)",
    "batch": "Batch 4 百年复旦源",
    "glb": "/models/jiangong_hall.glb?v=6",
    "x": -393.53,
    "z": 93.57,
    "rotYDeg": 121.13,
    "targetHeight": 14.58,
    "hideOsmIds": [
      "302897767"
    ],
    "hideRadius": 0
  },
  {
    "id": "jinglai_300",
    "name": "景莱堂 (300# 蔡冠深人文馆)",
    "batch": "Batch 4 百年复旦源",
    "glb": "/models/jinglai_hall.glb?v=6",
    "x": -419.66,
    "z": 51.46,
    "rotYDeg": 121.13,
    "targetHeight": 14.0,
    "hideOsmIds": [
      "302897755"
    ],
    "hideRadius": 0
  },
  {
    "id": "hanbing_400",
    "name": "寒冰馆 (400# 校工会)",
    "batch": "Batch 4 百年复旦源",
    "glb": "/models/hanbing_hall.glb?v=6",
    "x": -331.23,
    "z": -20.92,
    "rotYDeg": 31.11,
    "targetHeight": 15.88,
    "hideOsmIds": [
      "302897759"
    ],
    "hideRadius": 0
  },
  {
    "id": "yizhu_700",
    "name": "奕住堂 (700# 校友馆)",
    "batch": "Batch 4 百年复旦源",
    "glb": "/models/yizhu_hall.glb?v=6",
    "x": -314.07,
    "z": 140.43,
    "rotYDeg": 211.13,
    "targetHeight": 13.7,
    "hideOsmIds": [
      "302897765"
    ],
    "hideRadius": 0
  },
  {
    "id": "bldg_1",
    "name": "第一教学楼",
    "batch": "Batch 5 教学核",
    "glb": "/models/building_1.glb?v=6",
    "x": -183.0,
    "z": 9.42,
    "rotYDeg": 30.51,
    "targetHeight": 15.54,
    "hideOsmIds": [
      "302207139"
    ],
    "hideRadius": 0
  },
  {
    "id": "bldg_2",
    "name": "第二教学楼",
    "batch": "Batch 5 教学核",
    "glb": "/models/building_2.glb?v=6",
    "x": 78.29,
    "z": -25.19,
    "rotYDeg": 20.04,
    "targetHeight": 15.6,
    "hideOsmIds": [
      "52519809"
    ],
    "hideRadius": 0
  },
  {
    "id": "bldg_4",
    "name": "第四教学楼",
    "batch": "Batch 5 教学核",
    "glb": "/models/building_4.glb?v=6",
    "x": -205.37,
    "z": -108.9,
    "rotYDeg": 20.0,
    "targetHeight": 20.7,
    "hideOsmIds": [
      "244262924"
    ],
    "hideRadius": 0
  },
  {
    "id": "zonghe",
    "name": "综合楼 (南楼·北楼)",
    "batch": "Batch 5 教学核",
    "glb": "/models/zonghe_building.glb?v=6",
    "x": -155.85,
    "z": 71.96,
    "rotYDeg": 30.84,
    "targetHeight": 18.8,
    "hideOsmIds": [
      "302207140"
    ],
    "hideRadius": 0
  },
  {
    "id": "libarts",
    "name": "文科图书馆",
    "batch": "Batch 6 文化轴",
    "glb": "/models/libarts_library.glb?v=6",
    "x": 159.9,
    "z": 149.07,
    "rotYDeg": 18.73,
    "targetHeight": 25.5,
    "hideOsmIds": [
      "729116299"
    ],
    "hideRadius": 0
  },
  {
    "id": "yeyaozhen",
    "name": "叶耀珍楼·学生活动中心",
    "batch": "Batch 6 文化轴",
    "glb": "/models/yeyaozhen_center.glb?v=6",
    "x": 174.46,
    "z": 8.53,
    "rotYDeg": 18.96,
    "targetHeight": 19.74,
    "hideOsmIds": [
      "1423491899",
      "301674311"
    ],
    "hideRadius": 0
  },
  {
    "id": "majinming",
    "name": "马锦明楼",
    "batch": "Batch 6 文化轴",
    "glb": "/models/majinming_hall.glb?v=6",
    "x": -253.43,
    "z": 115.08,
    "rotYDeg": 31.12,
    "targetHeight": 13.45,
    "hideOsmIds": [
      "302897742"
    ],
    "hideRadius": 0
  },
  {
    "id": "archive",
    "name": "复旦大学档案馆",
    "batch": "Batch 6 文化轴",
    "glb": "/models/fudan_archive.glb?v=6",
    "x": -210.67,
    "z": 79.04,
    "rotYDeg": 30.58,
    "targetHeight": 12.48,
    "hideOsmIds": [
      "1423500403"
    ],
    "hideRadius": 0
  },
  {
    "id": "japan_ctr",
    "name": "日本研究中心",
    "batch": "Batch 6 文化轴",
    "glb": "/models/japan_center.glb?v=6",
    "x": -226.31,
    "z": 122.62,
    "rotYDeg": 31.11,
    "targetHeight": 14.05,
    "hideOsmIds": [
      "302897776"
    ],
    "hideRadius": 0
  },
  {
    "id": "bldg_6",
    "name": "第六教学楼",
    "batch": "Batch 6 文化轴",
    "glb": "/models/building_6.glb?v=6",
    "x": 78.57,
    "z": 279.4,
    "rotYDeg": 19.29,
    "targetHeight": 18.37,
    "hideOsmIds": [
      "729110439"
    ],
    "hideRadius": 0
  },
  {
    "id": "liren_bio",
    "name": "立人生物楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/liren_bio.glb?v=6",
    "x": 41.87,
    "z": -132.09,
    "rotYDeg": 20.04,
    "targetHeight": 19.38,
    "hideOsmIds": [
      "301674319"
    ],
    "hideRadius": 0
  },
  {
    "id": "henglong",
    "name": "恒隆物理楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/henglong_physics.glb?v=6",
    "x": -54.37,
    "z": -163.92,
    "rotYDeg": 18.89,
    "targetHeight": 21.97,
    "hideOsmIds": [
      "301674316"
    ],
    "hideRadius": 0
  },
  {
    "id": "chemistry",
    "name": "化学楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/chemistry_hall.glb?v=6",
    "x": -115.45,
    "z": -75.44,
    "rotYDeg": 20.05,
    "targetHeight": 19.38,
    "hideOsmIds": [
      "301674307"
    ],
    "hideRadius": 0
  },
  {
    "id": "comp_ctr",
    "name": "计算中心",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/computing_center.glb?v=6",
    "x": 19.71,
    "z": -249.51,
    "rotYDeg": 19.21,
    "targetHeight": 21.17,
    "hideOsmIds": [
      "100234317"
    ],
    "hideRadius": 0
  },
  {
    "id": "zhiku",
    "name": "智库楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/zhiku_building.glb?v=6",
    "x": 41.64,
    "z": -195.65,
    "rotYDeg": 18.44,
    "targetHeight": 17.04,
    "hideOsmIds": [
      "100234258"
    ],
    "hideRadius": 0
  },
  {
    "id": "science_hall",
    "name": "科学楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/science_hall.glb?v=6",
    "x": -88.27,
    "z": -241.35,
    "rotYDeg": 19.0,
    "targetHeight": 19.4,
    "hideOsmIds": [
      "302928379"
    ],
    "hideRadius": 0
  },
  {
    "id": "yuanchengying",
    "name": "袁成英楼",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/yuanchengying_hall.glb?v=6",
    "x": -20.75,
    "z": -297.99,
    "rotYDeg": 19.0,
    "targetHeight": 20.77,
    "hideOsmIds": [
      "302928375"
    ],
    "hideRadius": 0
  },
  {
    "id": "microelec",
    "name": "微电子学院",
    "batch": "Batch 7 理科北轴",
    "glb": "/models/microelectronics.glb?v=6",
    "x": 52.16,
    "z": -322.94,
    "rotYDeg": 18.99,
    "targetHeight": 18.59,
    "hideOsmIds": [
      "302928371"
    ],
    "hideRadius": 0
  },
  {
    "id": "yifu_tech",
    "name": "逸夫科技楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/yifu_tech.glb?v=6",
    "x": -275.8,
    "z": -71.78,
    "rotYDeg": 21.67,
    "targetHeight": 26.96,
    "hideOsmIds": [
      "302897793"
    ],
    "hideRadius": 0
  },
  {
    "id": "yifu_bldg",
    "name": "逸夫楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/yifu_building.glb?v=6",
    "x": -184.11,
    "z": -195.26,
    "rotYDeg": 19.3,
    "targetHeight": 23.0,
    "hideOsmIds": [
      "302897790"
    ],
    "hideRadius": 0
  },
  {
    "id": "foreign_lang",
    "name": "外文楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/foreign_lang.glb?v=6",
    "x": -471.19,
    "z": -37.23,
    "rotYDeg": 31.38,
    "targetHeight": 25.14,
    "hideOsmIds": [
      "302089574"
    ],
    "hideRadius": 0
  },
  {
    "id": "mod_phys",
    "name": "现代物理研究所",
    "batch": "Batch 8 西区科研",
    "glb": "/models/modern_physics.glb?v=6",
    "x": -386.28,
    "z": -135.79,
    "rotYDeg": 21.44,
    "targetHeight": 15.49,
    "hideOsmIds": [
      "302897745"
    ],
    "hideRadius": 0
  },
  {
    "id": "genetics",
    "name": "遗传学楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/genetics_building.glb?v=6",
    "x": -253.2,
    "z": -211.08,
    "rotYDeg": 18.99,
    "targetHeight": 19.69,
    "hideOsmIds": [
      "302928384"
    ],
    "hideRadius": 0
  },
  {
    "id": "yuejin",
    "name": "跃进楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/yuejin_building.glb?v=6",
    "x": -170.44,
    "z": -245.07,
    "rotYDeg": 18.99,
    "targetHeight": 18.2,
    "hideOsmIds": [
      "302928378"
    ],
    "hideRadius": 0
  },
  {
    "id": "optics",
    "name": "兴业光学楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/optics_building.glb?v=6",
    "x": -203.84,
    "z": -33.93,
    "rotYDeg": 31.12,
    "targetHeight": 19.08,
    "hideOsmIds": [
      "302897772"
    ],
    "hideRadius": 0
  },
  {
    "id": "lightsrc",
    "name": "电光源楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/lightsrc_building.glb?v=6",
    "x": -244.41,
    "z": -9.55,
    "rotYDeg": 31.11,
    "targetHeight": 16.72,
    "hideOsmIds": [
      "302897780"
    ],
    "hideRadius": 0
  },
  {
    "id": "mat_1",
    "name": "材料一楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/materials_1.glb?v=6",
    "x": -363.61,
    "z": -77.98,
    "rotYDeg": 31.11,
    "targetHeight": 18.34,
    "hideOsmIds": [
      "302897782"
    ],
    "hideRadius": 0
  },
  {
    "id": "mat_2",
    "name": "材料二楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/materials_2.glb?v=6",
    "x": -319.22,
    "z": -105.15,
    "rotYDeg": 22.39,
    "targetHeight": 18.2,
    "hideOsmIds": [
      "1423491902"
    ],
    "hideRadius": 0
  },
  {
    "id": "moyun",
    "name": "抹云楼",
    "batch": "Batch 8 西区科研",
    "glb": "/models/moyun_building.glb?v=6",
    "x": -280.72,
    "z": -117.82,
    "rotYDeg": 20.94,
    "targetHeight": 21.0,
    "hideOsmIds": [
      "1423491903"
    ],
    "hideRadius": 0
  },
  {
    "id": "dsm_lab",
    "name": "帝斯曼联合实验室",
    "batch": "Batch 8 西区科研",
    "glb": "/models/dsm_lab.glb?v=6",
    "x": -506.15,
    "z": -59.03,
    "rotYDeg": 21.39,
    "targetHeight": 18.0,
    "hideOsmIds": [
      "302897740"
    ],
    "hideRadius": 0
  },
  {
    "id": "starr",
    "name": "史带楼 (管理学院)",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/starr_building.glb?v=6",
    "x": 288.72,
    "z": 83.33,
    "rotYDeg": 30.36,
    "targetHeight": 34.03,
    "hideOsmIds": [
      "1423500405"
    ],
    "hideRadius": 0
  },
  {
    "id": "lidasan",
    "name": "李达三楼 (管理学院)",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/lidasan_building.glb?v=6",
    "x": 237.42,
    "z": 90.93,
    "rotYDeg": 20.73,
    "targetHeight": 35.6,
    "hideOsmIds": [
      "1423500406"
    ],
    "hideRadius": 0
  },
  {
    "id": "siyuan",
    "name": "思源楼 (管理学院)",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/siyuan_building.glb?v=6",
    "x": 267.51,
    "z": 123.23,
    "rotYDeg": 18.5,
    "targetHeight": 19.5,
    "hideOsmIds": [
      "1423500404"
    ],
    "hideRadius": 0
  },
  {
    "id": "hospital",
    "name": "复旦大学校医院",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/campus_hospital.glb?v=6",
    "x": 367.0,
    "z": -64.17,
    "rotYDeg": 19.68,
    "targetHeight": 13.0,
    "hideOsmIds": [
      "301674303"
    ],
    "hideRadius": 0
  },
  {
    "id": "zhengda_dev",
    "name": "正大管理发展中心",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/zhengda_dev.glb?v=6",
    "x": 432.37,
    "z": -67.51,
    "rotYDeg": 19.69,
    "targetHeight": 16.23,
    "hideOsmIds": [
      "301674318"
    ],
    "hideRadius": 0
  },
  {
    "id": "us_center",
    "name": "美国研究中心 (谢希德厅)",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/us_center.glb?v=6",
    "x": -20.21,
    "z": 221.58,
    "rotYDeg": 24.69,
    "targetHeight": 16.23,
    "hideOsmIds": [
      "302928372"
    ],
    "hideRadius": 0
  },
  {
    "id": "fanhai",
    "name": "泛海楼 (经济学院)",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/fanhai_building.glb?v=6",
    "x": 5.67,
    "z": 303.39,
    "rotYDeg": 25.87,
    "targetHeight": 26.61,
    "hideOsmIds": [
      "641471721"
    ],
    "hideRadius": 0
  },
  {
    "id": "crowne_plaza",
    "name": "复旦皇冠假日酒店",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/crowne_plaza.glb?v=6",
    "x": -144.75,
    "z": 280.78,
    "rotYDeg": 33.75,
    "targetHeight": 67.93,
    "hideOsmIds": [
      "729110437"
    ],
    "hideRadius": 0
  },
  {
    "id": "civiliz_a",
    "name": "中华文明资源中心 A楼",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/civilization_a.glb?v=6",
    "x": -428.66,
    "z": 111.4,
    "rotYDeg": 27.8,
    "targetHeight": 10.92,
    "hideOsmIds": [
      "1169365212"
    ],
    "hideRadius": 0
  },
  {
    "id": "civiliz_b",
    "name": "中华文明资源中心 B楼",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/civilization_b.glb?v=6",
    "x": -311.5,
    "z": 172.92,
    "rotYDeg": 31.13,
    "targetHeight": 10.72,
    "hideOsmIds": [
      "1169365211"
    ],
    "hideRadius": 0
  },
  {
    "id": "yuantianfan",
    "name": "袁天凡慧敏校园 B栋",
    "batch": "Batch 9 管院与南区",
    "glb": "/models/yuantianfan_b.glb?v=6",
    "x": -73.67,
    "z": 334.76,
    "rotYDeg": 29.05,
    "targetHeight": 23.21,
    "hideOsmIds": [
      "1423500414"
    ],
    "hideRadius": 0
  },
  {
    "id": "danyuan",
    "name": "旦苑餐厅 (本部食堂)",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/danyuan_canteen.glb?v=6",
    "x": 264.1,
    "z": -390.81,
    "rotYDeg": 19.43,
    "targetHeight": 17.05,
    "hideOsmIds": [
      "301674317"
    ],
    "hideRadius": 0
  },
  {
    "id": "qingyun",
    "name": "卿云楼",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/qingyun_hall.glb?v=6",
    "x": 430.69,
    "z": -105.19,
    "rotYDeg": 19.68,
    "targetHeight": 18.4,
    "hideOsmIds": [
      "301674310"
    ],
    "hideRadius": 0
  },
  {
    "id": "tongzhou",
    "name": "同舟大厦",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/tongzhou_tower.glb?v=6",
    "x": 413.91,
    "z": -301.49,
    "rotYDeg": 24.6,
    "targetHeight": 26.44,
    "hideOsmIds": [
      "496441475"
    ],
    "hideRadius": 0
  },
  {
    "id": "stu_service",
    "name": "学生服务站",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/student_services.glb?v=6",
    "x": 354.24,
    "z": -154.37,
    "rotYDeg": 20.5,
    "targetHeight": 10.79,
    "hideOsmIds": [
      "301674315"
    ],
    "hideRadius": 0
  },
  {
    "id": "campus_bath",
    "name": "本部浴室",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/campus_bath.glb?v=6",
    "x": 131.97,
    "z": -367.84,
    "rotYDeg": 19.61,
    "targetHeight": 9.41,
    "hideOsmIds": [
      "1423491897"
    ],
    "hideRadius": 0
  },
  {
    "id": "temp_act",
    "name": "临时学生活动中心",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/temp_activity.glb?v=6",
    "x": 389.02,
    "z": -200.78,
    "rotYDeg": 19.34,
    "targetHeight": 9.03,
    "hideOsmIds": [
      "1423491898"
    ],
    "hideRadius": 0
  },
  {
    "id": "campus_post",
    "name": "复旦大学邮局",
    "batch": "Batch 10 食堂与园林",
    "glb": "/models/campus_post.glb?v=6",
    "x": -7.83,
    "z": 100.24,
    "rotYDeg": 19.96,
    "targetHeight": 8.19,
    "hideOsmIds": [
      "302532394"
    ],
    "hideRadius": 0
  },
  {
    "id": "kit_gardens_track",
    "name": "燕园·曦园·本部田径场实景套件",
    "batch": "Batch 10 园林运动",
    "glb": "/models/fudan_gardens_track_kit.glb?v=6",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 26.5,
    "hideOsmIds": [],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  },
  {
    "id": "kit_dorms_east",
    "name": "东区学生公寓与附属楼群套件",
    "batch": "Batch 11 宿舍精模",
    "glb": "/models/fudan_dorms_east_kit.glb?v=6",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 22.0,
    "hideOsmIds": [
      "52519858",
      "52519921",
      "52519928",
      "52519929",
      "52519932",
      "301674305",
      "301674308",
      "301674309",
      "301674312",
      "302928376",
      "496440254",
      "496440255",
      "496440256",
      "496440257",
      "496441474",
      "72250075",
      "72250080",
      "369193915",
      "369193952",
      "729110438",
      "729110445"
    ],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  },
  {
    "id": "kit_dorms_west",
    "name": "本部西区/南区宿舍与附属楼群套件",
    "batch": "Batch 11 宿舍精模",
    "glb": "/models/fudan_dorms_west_kit.glb?v=6",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 22.0,
    "hideOsmIds": [
      "302214171",
      "302214182",
      "302214195",
      "302532395",
      "302897744",
      "302897749",
      "302897769",
      "302897774",
      "302897784",
      "302897786",
      "302928374",
      "302928387",
      "1423491895",
      "1423491900",
      "1423500476",
      "1423500477",
      "1423500478",
      "1423500479",
      "1423505037",
      "1423505038",
      "1423505088",
      "1423505089",
      "729110443",
      "436875208",
      "436875209",
      "436875218",
      "436875221",
      "436875222",
      "436875225",
      "436875230",
      "436875231",
      "729110444"
    ],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  },
  {
    "id": "kit_roads",
    "name": "邯郸本部零穿模3D道路路缘与围栏套件",
    "batch": "Batch 12 景观道路",
    "glb": "/models/fudan_roads_kit.glb?v=11",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 1.5,
    "hideOsmIds": [],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  },
  {
    "id": "kit_sculptures_motto",
    "name": "校训墙·1920奠基石·苏步青·外文楼马李像·烈士广场·日晷与国旗坪",
    "batch": "Batch 12 景观雕塑",
    "glb": "/models/fudan_sculptures_motto_kit.glb?v=10",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 19.0,
    "hideOsmIds": [],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  },
  {
    "id": "kit_city_context",
    "name": "杨浦周边城市天际线实景背景",
    "batch": "Batch 12 城市背景",
    "glb": "/models/fudan_city_context_kit.glb?v=11",
    "x": 0.0,
    "z": 0.0,
    "rotYDeg": 0.0,
    "targetHeight": 68.0,
    "hideOsmIds": [],
    "hideRadius": 0,
    "isWorldKit": true,
    "hideLabel": true
  }
];
