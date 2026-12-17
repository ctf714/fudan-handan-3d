// Auto-generated SJTU-Inspired 12-Chapter Fudan Handan Campus Cinematic Storyboard Engine
export interface CinemaShot {
  id: string;
  title: string;
  subtitle?: string;
  caption: string;
  captionSegments?: [number, number, string][];
  isOpeningTitle?: boolean;
  isClosingTitle?: boolean;
  duration: number;
  tStart: number;
  tEnd: number;
  ease: string;
  lensMm: number;
  lensCurve?: number[];
  fstop: number;
  sunElev: [number, number];
  sunAzim: [number, number];
  haze: number;
  eyes: [number, number, number][];
  targets: [number, number, number][];
}

export const CINEMA_TOTAL_DURATION = 68.5;
export const CINEMA_SHOTS: CinemaShot[] = [
  {
    "id": "act01_opening_aerial",
    "title": "日月光华 · 复旦大学",
    "subtitle": "FUDAN UNIVERSITY · HANDAN CAMPUS",
    "caption": "",
    "isOpeningTitle": true,
    "duration": 5.5,
    "ease": "smooth",
    "lensMm": 34.0,
    "fstop": 8.0,
    "sunElev": [
      27.0,
      26.5
    ],
    "sunAzim": [
      38.0,
      42.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        185.0,
        142.0,
        255.0
      ],
      [
        132.0,
        122.0,
        178.0
      ],
      [
        82.0,
        104.0,
        102.0
      ],
      [
        42.0,
        88.0,
        46.0
      ]
    ],
    "targets": [
      [
        25.0,
        16.0,
        -45.0
      ],
      [
        45.0,
        22.0,
        -88.0
      ],
      [
        72.0,
        28.0,
        -138.0
      ],
      [
        98.0,
        34.0,
        -178.0
      ]
    ],
    "tStart": 0.0,
    "tEnd": 5.5
  },
  {
    "id": "act02_gate220_mao",
    "title": "正校门 · 毛主席像",
    "caption": "| 正校门",
    "captionSegments": [
      [
        0.3,
        4.1,
        "| 正校门"
      ],
      [
        4.45,
        8.3,
        "| 毛主席像"
      ]
    ],
    "duration": 8.7,
    "ease": "linger_mid",
    "lensMm": 40.0,
    "fstop": 5.6,
    "sunElev": [
      26.0,
      25.5
    ],
    "sunAzim": [
      42.0,
      45.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        42.5,
        5.4,
        118.0
      ],
      [
        34.2,
        4.3,
        94.0
      ],
      [
        23.5,
        3.8,
        62.0
      ],
      [
        15.8,
        5.2,
        35.0
      ],
      [
        13.0,
        7.2,
        24.5
      ]
    ],
    "targets": [
      [
        29.8,
        4.6,
        78.4
      ],
      [
        26.0,
        4.5,
        62.0
      ],
      [
        3.0,
        6.2,
        4.0
      ],
      [
        0.0,
        7.0,
        0.0
      ],
      [
        0.0,
        7.8,
        0.0
      ]
    ],
    "tStart": 5.5,
    "tEnd": 14.2
  },
  {
    "id": "act03_scilib_front",
    "title": "理科图书馆",
    "caption": "| 理科图书馆",
    "captionSegments": [
      [
        0.3,
        4.65,
        "| 理科图书馆"
      ]
    ],
    "duration": 5.0,
    "ease": "smooth",
    "lensMm": 28.0,
    "fstop": 6.4,
    "sunElev": [
      29.0,
      28.5
    ],
    "sunAzim": [
      42.0,
      44.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -62.0,
        11.2,
        81.0
      ],
      [
        -58.0,
        11.8,
        78.0
      ],
      [
        -54.0,
        12.4,
        74.5
      ]
    ],
    "targets": [
      [
        -77.1,
        10.5,
        27.8
      ],
      [
        -77.1,
        10.8,
        27.8
      ],
      [
        -77.1,
        11.0,
        27.8
      ]
    ],
    "tStart": 14.2,
    "tEnd": 19.2
  },
  {
    "id": "act04_bldg3_front",
    "title": "第三教学楼",
    "caption": "| 第三教学楼",
    "captionSegments": [
      [
        0.3,
        4.65,
        "| 第三教学楼"
      ]
    ],
    "duration": 5.0,
    "ease": "smooth",
    "lensMm": 32.0,
    "fstop": 6.4,
    "sunElev": [
      29.0,
      28.5
    ],
    "sunAzim": [
      44.0,
      46.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        86.0,
        22.5,
        -24.0
      ],
      [
        82.0,
        22.9,
        -28.0
      ],
      [
        78.0,
        22.9,
        -32.0
      ]
    ],
    "targets": [
      [
        70.9,
        9.5,
        -54.0
      ],
      [
        70.9,
        9.2,
        -54.0
      ],
      [
        70.9,
        9.0,
        -54.0
      ]
    ],
    "tStart": 19.2,
    "tEnd": 24.2
  },
  {
    "id": "act05_motto_wall",
    "title": "校训墙",
    "caption": "| 校训墙",
    "captionSegments": [
      [
        0.3,
        4.15,
        "| 校训墙"
      ]
    ],
    "duration": 4.5,
    "ease": "linger_mid",
    "lensMm": 52.0,
    "fstop": 3.4,
    "sunElev": [
      34.0,
      33.5
    ],
    "sunAzim": [
      32.0,
      34.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -109.5,
        2.35,
        -3.6
      ],
      [
        -105.0,
        2.15,
        -4.6
      ],
      [
        -100.8,
        2.15,
        -6.2
      ],
      [
        -96.2,
        2.45,
        -8.5
      ]
    ],
    "targets": [
      [
        -107.2,
        1.35,
        -14.0
      ],
      [
        -106.0,
        1.32,
        -14.0
      ],
      [
        -104.8,
        1.32,
        -14.0
      ],
      [
        -103.5,
        1.45,
        -14.0
      ]
    ],
    "tStart": 24.2,
    "tEnd": 28.7
  },
  {
    "id": "act06_guanghua_danyuan_onetake",
    "title": "光华楼 · 旦苑",
    "caption": "| 光华楼",
    "captionSegments": [
      [
        0.3,
        3.55,
        "| 光华大道"
      ],
      [
        3.95,
        11.75,
        "| 光华楼"
      ],
      [
        12.15,
        15.4,
        "| 旦苑"
      ]
    ],
    "duration": 15.8,
    "ease": "linear",
    "lensMm": 24.0,
    "lensCurve": [
      34.0,
      30.0,
      22.0,
      18.0,
      18.0,
      23.0,
      28.0,
      28.0,
      28.0,
      30.0,
      32.0,
      30.0,
      30.0
    ],
    "fstop": 6.4,
    "sunElev": [
      27.5,
      26.0
    ],
    "sunAzim": [
      44.0,
      50.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -76.0,
        3.6,
        -32.8
      ],
      [
        13.3,
        3.8,
        -64.4
      ],
      [
        114.4,
        15.5,
        -100.2
      ],
      [
        166.0,
        29.0,
        -134.0
      ],
      [
        184.0,
        48.0,
        -130.0
      ],
      [
        214.0,
        18.0,
        -188.0
      ],
      [
        225.4,
        5.5,
        -232.0
      ],
      [
        212.9,
        4.2,
        -267.8
      ],
      [
        205.7,
        4.0,
        -288.6
      ],
      [
        197.8,
        4.4,
        -311.3
      ],
      [
        234.0,
        22.5,
        -338.0
      ],
      [
        274.0,
        16.5,
        -342.0
      ],
      [
        282.0,
        16.0,
        -348.0
      ]
    ],
    "targets": [
      [
        13.3,
        3.8,
        -64.4
      ],
      [
        114.4,
        5.0,
        -100.2
      ],
      [
        160.0,
        36.0,
        -260.0
      ],
      [
        158.3,
        74.0,
        -274.2
      ],
      [
        158.3,
        78.0,
        -274.2
      ],
      [
        204.0,
        20.0,
        -276.0
      ],
      [
        205.7,
        4.2,
        -288.6
      ],
      [
        197.8,
        4.2,
        -311.3
      ],
      [
        200.0,
        5.2,
        -336.0
      ],
      [
        250.0,
        9.0,
        -372.0
      ],
      [
        264.1,
        9.5,
        -390.8
      ],
      [
        264.1,
        9.5,
        -390.8
      ],
      [
        264.1,
        9.5,
        -390.8
      ]
    ],
    "tStart": 28.7,
    "tEnd": 44.5
  },
  {
    "id": "act07_yanyuan_1920",
    "title": "燕园",
    "caption": "| 燕园",
    "captionSegments": [
      [
        0.25,
        3.4,
        "| 燕园"
      ]
    ],
    "duration": 3.7,
    "ease": "linger_mid",
    "lensMm": 46.0,
    "fstop": 3.8,
    "sunElev": [
      33.0,
      32.5
    ],
    "sunAzim": [
      28.0,
      30.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -192.2,
        1.78,
        136.6
      ],
      [
        -193.2,
        1.85,
        135.8
      ],
      [
        -194.4,
        1.98,
        135.4
      ]
    ],
    "targets": [
      [
        -194.0,
        1.15,
        130.0
      ],
      [
        -194.0,
        1.2,
        130.0
      ],
      [
        -194.0,
        1.24,
        130.0
      ]
    ],
    "tStart": 44.5,
    "tEnd": 48.2
  },
  {
    "id": "act08_old_gate_1921",
    "title": "老校门",
    "caption": "| 老校门",
    "captionSegments": [
      [
        0.25,
        3.45,
        "| 老校门"
      ]
    ],
    "duration": 3.8,
    "ease": "smooth",
    "lensMm": 42.0,
    "fstop": 4.8,
    "sunElev": [
      27.0,
      26.5
    ],
    "sunAzim": [
      48.0,
      50.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -261.2,
        3.8,
        163.5
      ],
      [
        -264.6,
        3.6,
        157.8
      ],
      [
        -268.0,
        3.4,
        152.2
      ]
    ],
    "targets": [
      [
        -274.7,
        3.6,
        141.1
      ],
      [
        -274.7,
        3.6,
        141.1
      ],
      [
        -274.7,
        3.7,
        141.1
      ]
    ],
    "tStart": 48.2,
    "tEnd": 52.0
  },
  {
    "id": "act09_xianghui_front",
    "title": "相辉堂",
    "caption": "| 相辉堂",
    "captionSegments": [
      [
        0.25,
        2.7,
        "| 相辉堂"
      ]
    ],
    "duration": 3.0,
    "ease": "smooth",
    "lensMm": 36.0,
    "fstop": 5.6,
    "sunElev": [
      25.5,
      25.0
    ],
    "sunAzim": [
      50.0,
      52.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -375.5,
        8.8,
        41.5
      ],
      [
        -372.0,
        8.4,
        46.5
      ],
      [
        -368.5,
        8.2,
        51.5
      ]
    ],
    "targets": [
      [
        -402.0,
        7.6,
        -3.0
      ],
      [
        -402.0,
        7.6,
        -3.0
      ],
      [
        -402.0,
        7.6,
        -3.0
      ]
    ],
    "tStart": 52.0,
    "tEnd": 55.0
  },
  {
    "id": "act10_foreign_mali_front",
    "title": "外文楼",
    "caption": "| 外文楼",
    "captionSegments": [
      [
        0.25,
        2.9,
        "| 外文楼"
      ]
    ],
    "duration": 3.2,
    "ease": "linger_mid",
    "lensMm": 46.0,
    "fstop": 4.0,
    "sunElev": [
      24.0,
      23.5
    ],
    "sunAzim": [
      56.0,
      58.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -436.2,
        2.35,
        18.8
      ],
      [
        -435.5,
        2.32,
        19.6
      ],
      [
        -434.8,
        2.42,
        20.6
      ]
    ],
    "targets": [
      [
        -444.2,
        1.85,
        13.8
      ],
      [
        -444.2,
        1.85,
        13.8
      ],
      [
        -444.5,
        2.02,
        13.5
      ]
    ],
    "tStart": 55.0,
    "tEnd": 58.2
  },
  {
    "id": "act11_zibin_su_front",
    "title": "子彬院",
    "caption": "| 子彬院",
    "captionSegments": [
      [
        0.25,
        3.0,
        "| 子彬院"
      ]
    ],
    "duration": 3.3,
    "ease": "linger_mid",
    "lensMm": 42.0,
    "fstop": 4.2,
    "sunElev": [
      30.0,
      29.0
    ],
    "sunAzim": [
      36.0,
      38.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        -307.6,
        2.55,
        67.6
      ],
      [
        -310.2,
        3.2,
        68.8
      ],
      [
        -314.0,
        5.8,
        71.0
      ]
    ],
    "targets": [
      [
        -310.0,
        2.25,
        62.0
      ],
      [
        -310.4,
        2.85,
        54.0
      ],
      [
        -311.0,
        6.4,
        22.0
      ]
    ],
    "tStart": 58.2,
    "tEnd": 61.5
  },
  {
    "id": "act12_golden_finale",
    "title": "复旦大学邯郸校区",
    "subtitle": "博学而笃志 · 切问而近思",
    "caption": "",
    "isClosingTitle": true,
    "duration": 7.0,
    "ease": "linger_end",
    "lensMm": 32.0,
    "fstop": 8.0,
    "sunElev": [
      13.5,
      11.2
    ],
    "sunAzim": [
      68.0,
      76.0
    ],
    "haze": 0.0,
    "eyes": [
      [
        335.0,
        64.0,
        88.0
      ],
      [
        360.0,
        120.0,
        212.0
      ],
      [
        308.0,
        184.0,
        326.0
      ],
      [
        225.0,
        238.0,
        415.0
      ]
    ],
    "targets": [
      [
        115.0,
        36.0,
        -165.0
      ],
      [
        55.0,
        28.0,
        -110.0
      ],
      [
        10.0,
        22.0,
        -75.0
      ],
      [
        -15.0,
        18.0,
        -55.0
      ]
    ],
    "tStart": 61.5,
    "tEnd": 68.5
  }
];

function catmullRom3(
  p0: [number, number, number],
  p1: [number, number, number],
  p2: [number, number, number],
  p3: [number, number, number],
  u: number
): [number, number, number] {
  const u2 = u * u;
  const u3 = u2 * u;
  return [0, 1, 2].map((k) =>
    0.5 * (
      2 * p1[k] +
      (-p0[k] + p2[k]) * u +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 +
      (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3
    )
  ) as [number, number, number];
}

function evalSpline3(pts: [number, number, number][], tNorm: number): [number, number, number] {
  const n = pts.length;
  if (n <= 1) return pts[0] ?? [0, 20, 0];
  const t = Math.max(0, Math.min(1, tNorm)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(t));
  const u = t - i;
  return catmullRom3(
    pts[Math.max(0, i - 1)],
    pts[i],
    pts[i + 1],
    pts[Math.min(n - 1, i + 2)],
    u
  );
}

function easeVal(u: number, mode: string): number {
  const c = Math.max(0, Math.min(1, u));
  if (mode === 'linear') return c;
  if (mode === 'linger_mid') {
    const s = c * c * (3 - 2 * c);
    return 0.55 * s + 0.45 * (c - 0.12 * Math.sin(2 * Math.PI * c));
  }
  if (mode === 'linger_end') return 1 - Math.pow(1 - c, 2.1);
  if (mode === 'accelerate_out') return Math.pow(c, 1.45);
  return c * c * (3 - 2 * c);
}

export interface CinemaFrameState {
  shot: CinemaShot;
  shotIndex: number;
  eye: [number, number, number];
  target: [number, number, number];
  activeCaption: string;
  fovDeg: number;
  sunElevDeg: number;
  sunAzimDeg: number;
  progress: number;
}

export function evaluateCinemaAt(tSec: number): CinemaFrameState {
  const t = Math.max(0, Math.min(CINEMA_TOTAL_DURATION - 0.001, tSec));
  let idx = CINEMA_SHOTS.length - 1;
  for (let i = 0; i < CINEMA_SHOTS.length; i++) {
    if (t >= CINEMA_SHOTS[i].tStart && t < CINEMA_SHOTS[i].tEnd) {
      idx = i;
      break;
    }
  }
  const sh = CINEMA_SHOTS[idx];
  const localT = t - sh.tStart;
  const localU = localT / Math.max(0.01, sh.duration);
  const u = easeVal(localU, sh.ease);
  const eye = evalSpline3(sh.eyes, u);
  if (eye[1] < 1.5) eye[1] = 1.5;
  const target = evalSpline3(sh.targets, u);
  let activeCaption = sh.caption || '';
  if (sh.captionSegments && sh.captionSegments.length > 0) {
    activeCaption = '';
    for (const [s0, s1, txt] of sh.captionSegments) {
      if (localT >= s0 && localT <= s1) {
        activeCaption = txt;
        break;
      }
    }
  }
  let lensMm = sh.lensMm;
  const lc = (sh as unknown as { lensCurve?: number[] }).lensCurve;
  if (lc && lc.length >= 2) {
    const ft = Math.max(0, Math.min(1, u)) * (lc.length - 1);
    const fi = Math.min(lc.length - 2, Math.floor(ft));
    lensMm = lc[fi] + (lc[fi + 1] - lc[fi]) * (ft - fi);
  }
  // 35mm full-frame vertical FOV (24mm sensor height) from physical lens_mm!
  const fovDeg = (2 * Math.atan(12 / lensMm) * 180) / Math.PI;
  const sunElevDeg = sh.sunElev[0] + (sh.sunElev[1] - sh.sunElev[0]) * localU;
  const sunAzimDeg = sh.sunAzim[0] + (sh.sunAzim[1] - sh.sunAzim[0]) * localU;
  return { shot: sh, shotIndex: idx, eye, target, activeCaption, fovDeg, sunElevDeg, sunAzimDeg, progress: t / CINEMA_TOTAL_DURATION };
}
