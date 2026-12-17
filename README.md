# Fudan University Handan Campus 1:1 3D Models (`fudan-handan-3d`)

**复旦大学邯郸校区 1:1 开源高精度三维建筑与校园实景模型库**

[![Models](https://img.shields.io/badge/3D%20Models-81%20GLB%20(300.7%20MB)-blue)](./models/catalog.json)
[![Coverage](https://img.shields.io/badge/Handan%20Campus-117%2F117%20OSM%20Buildings-brightgreen)](./models/catalog.json)
[![Format](https://img.shields.io/badge/Format-glTF%202.0%20%2B%20Draco-orange)](https://www.khronos.org/gltf/)
[![Models License](https://img.shields.io/badge/Models-CC%20BY%204.0-lightgrey)](./LICENSE-MODELS)
[![Code License](https://img.shields.io/badge/Viewer%20Code-MIT-yellow)](./LICENSE)

![Fudan Handan Campus 1:1 Aerial Overview](./docs/images/hero_campus_aerial.jpg)

---

## 项目简介 / Overview

本仓库开源了 **复旦大学邯郸校区（本部及东/南/北区核心建筑群）** 的 **1:1 实尺三维模型资产** 及配套的 **Three.js 交互式 WebGL 实景漫游端**：

- **全覆盖**：共 **81 个 Draco 压缩 `.glb` 精模**（总计 `300.69 MB`，单文件均 `< 9 MB`，无需 Git LFS 即可直接 clone 使用），完整覆盖邯郸校区 **117 栋建筑轮廓**、零穿模 3D 校园道路/人行道/斑马线、复旦代表性绿化树种与校园家具、以及周边杨浦城市背景。
- **地标级精度**：包含光华楼（142m 双塔 + 外敞东西辅楼 + 双层台阶与 1F 架空穿堂）、邯郸路 220 号正校门、1921 老校门、1968 毛主席像（12.26m 三数模式）、第三教学楼（含 3108）、子彬院（小白宫）、相辉堂（1947 南堂 + 2018 北堂）、理科图书馆、百年复旦源（相伯堂/简公堂/景莱堂/寒冰馆/奕住堂）、校训墙、燕园 1920 奠基石、马相伯李登辉双人铜像、苏步青铜像等。
- **开箱即用**：所有模型采用标准 **glTF 2.0 Binary (`.glb`) + Draco 压缩**，可直接导入 **Blender、Three.js、Unity、Unreal Engine、Godot**，并附带统一的米制世界坐标清单 [`models/catalog.json`](./models/catalog.json)。

> **English Summary**: Open-source 1:1 scale 3D architectural model collection of **Fudan University Handan Campus (Shanghai)** — **81 Draco-compressed `.glb` assets** (300.7 MB total, covering 117/117 campus buildings, 3D road network, campus sculptures, and botanical props) plus a self-contained **React + Three.js WebGL interactive viewer**.

---

## 视觉预览 / Showcase

| 邯郸路 220 号正校门 / Handan Rd 220 Main Gate | 光华楼 (142m) / Guanghua Twin Towers |
| :---: | :---: |
| ![220 Main Gate](./docs/images/hero_gate220.jpg) | ![Guanghua Tower](./docs/images/hero_guanghua.jpg) |

| 复旦老校门 (1921) / Historic Old Gate | 燕园 1920 奠基石 / Yanyuan 1920 Foundation Stone |
| :---: | :---: |
| ![1921 Old Gate](./docs/images/hero_oldgate.jpg) | ![1920 Foundation Stone](./docs/images/hero_yanyuan_1920.jpg) |

### 全校 12 景分镜总览 / 12-Shot Campus Overview

![Campus Film Contact Sheet](./docs/images/showcase_contact_sheet.jpg)

### 核心地标与雕塑近景 / Close-Up Landmark & Sculpture Audit

![Landmarks Close-up Sheet](./docs/images/landmarks_qa_sheet.jpg)

---

## 仓库结构 / Repository Structure

```text
fudan-handan-3d/
├── models/                  # 81 个 Draco 压缩 .glb 精模 (300.69 MB)
│   ├── catalog.json         # 全部模型坐标、高度、朝向与体积清单 (JSON)
│   ├── guanghua_tower.glb   # 光华楼 (142m)
│   ├── gate_220.glb         # 邯郸路 220 号正校门
│   ├── old_gate.glb         # 1921 复旦老校门
│   ├── mao_statue.glb       # 1968 毛主席像
│   ├── fudan_roads_kit.glb  # 全校零穿模 3D 沥青道路/人行道/斑马线套件
│   ├── fudan_sculptures_motto_kit.glb  # 校训墙/奠基石/马李像/苏步青像/日晷等
│   ├── ...                  # 其余教学楼/院系楼/图书馆/食堂/宿舍群
│   └── props/               # 14 个校园绿化树种与路灯长椅等部件
├── viewer/                  # Three.js + React + Vite 实时 3D 校园漫游前端
│   ├── public/
│   │   ├── assets/          # CC0 HDRI 天空光照 & 校园基础 PBR 贴图
│   │   ├── data/            # handan_campus_map.json (OSM 路网与绿化点位)
│   │   └── draco/           # Google Draco WASM 解码器
│   └── src/                 # 全校大地图漫游、GTA 街头漫步、单栋精模检视器
├── docs/images/             # 实机渲染展示图
├── LICENSE                  # 代码开源协议 (MIT)
└── LICENSE-MODELS           # 3D 模型开源协议 (CC BY 4.0) 与第三方署名说明
```

---

## 快速开始 / Quick Start

### 1. 直接使用 3D 模型（Blender / Unity / Unreal / Three.js）

```bash
git clone https://github.com/ctf714/fudan-handan-3d.git
```

- **Blender (3.6 / 4.x)**：`File → Import → glTF 2.0 (.glb/.gltf)`，直接选择 `models/*.glb` 即可（Blender 原生支持 Draco 解码）。
- **Unity / Unreal Engine / Godot**：直接拖入支持 Draco 的 glTF 导入器（如 Unity `glTFast`、Unreal `glTF Importer`、Godot 4 原生 glTF 导入）。
- **程序化批量组装全校场景**：读取 [`models/catalog.json`](./models/catalog.json)，按每个资产的 `position_m`、`rotation_y_deg`、`target_height_m` 摆放即可无缝还原 1:1 复旦邯郸全校：
  - **坐标原点 `(0, 0, 0)`**：毛主席像（1968）正中心
  - **单位与轴向**：米制（`1 unit = 1 meter`），右手 Y-Up 坐标系（`+X` 向东、`+Y` 向上、`+Z` 向南）
  - **Three.js 提示**：加载 Draco `.glb` 时请配置 `DRACOLoader`（解码器已附带在 `viewer/public/draco/`）。

### 2. 启动交互式 WebGL 校园漫游端

需要 **Node.js >= 18**：

```bash
cd viewer
npm install
npm run dev
```

浏览器打开 `http://127.0.0.1:5173`，支持：
- **全校实景总图**：16 个一键机位视角、自由飞览、`WASD` 第一人称街头漫步、电影级自动巡游模式、晴朗日光 / 复旦晚霞实时切换
- **单栋建筑精模检视台**：360° 环绕观察每一栋建筑细节、尺寸与建模工艺说明

---

## 模型清单 / Complete Asset Inventory

### 校园建筑、道路与雕塑资产（67 个 GLB）

<details>
<summary>点击展开完整 67 项建筑与世界套件清单（含实测净高、世界坐标、朝向与体积）</summary>

| 文件 (`models/`) | 建筑 / 资产名称 | 分区批次 | 净高 | 坐标 `(x, z)` m | 朝向 `rotY` | 体积 |
| :--- | :--- | :--- | ---: | :---: | ---: | ---: |
| `gate_220.glb` | 邯郸路 220 号正校门 | Batch 2 精模 | 7.3m | (29.8, 78.4) | 19.6° | 4.43 MB |
| `mao_statue.glb` | 毛主席像 (1968) | Batch 2 精模 | 12.3m | (0.0, 0.0) | 19.6° | 7.39 MB |
| `building_3.glb` | 第三教学楼 (含 3108 与全家) | Batch 2 精模 | 18.2m | (70.9, -52.6) | 20.1° | 5.16 MB |
| `guanghua_tower.glb` | 光华楼 (142m) | Batch 1 精模 | 142.1m | (158.3, -274.2) | 19.2° | 8.49 MB |
| `old_gate.glb` | 复旦老校门 (1921) | Batch 1 精模 | 7.4m | (-274.7, 141.1) | 30.7° | 5.63 MB |
| `zibin_court.glb` | 子彬院 (数学楼 1925) | Batch 3 全向精模 | 19.4m | (-311.0, 12.4) | 31.1° | 7.45 MB |
| `science_library.glb` | 复旦大学理科图书馆 | Batch 3 精模 | 19.8m | (-77.1, 27.8) | 19.6° | 5.68 MB |
| `xianghui_hall.glb` | 相辉堂 (南堂·北堂) | Batch 3 精模 | 17.6m | (-402.0, -3.0) | 31.1° | 5.11 MB |
| `xiangbo_hall.glb` | 相伯堂 (100# 陈永泰文博馆) | Batch 4 百年复旦源 | 13.6m | (-367.9, 135.8) | 121.2° | 4.82 MB |
| `jiangong_hall.glb` | 简公堂 (200# 复旦博物馆) | Batch 4 百年复旦源 | 14.6m | (-393.5, 93.6) | 121.1° | 3.13 MB |
| `jinglai_hall.glb` | 景莱堂 (300# 蔡冠深人文馆) | Batch 4 百年复旦源 | 14.0m | (-419.7, 51.5) | 121.1° | 3.08 MB |
| `hanbing_hall.glb` | 寒冰馆 (400# 校工会) | Batch 4 百年复旦源 | 15.9m | (-331.2, -20.9) | 31.1° | 4.32 MB |
| `yizhu_hall.glb` | 奕住堂 (700# 校友馆) | Batch 4 百年复旦源 | 13.7m | (-314.1, 140.4) | 211.1° | 4.77 MB |
| `building_1.glb` | 第一教学楼 | Batch 5 教学核 | 15.5m | (-183.0, 9.4) | 30.5° | 4.34 MB |
| `building_2.glb` | 第二教学楼 | Batch 5 教学核 | 15.6m | (78.3, -25.2) | 20.0° | 4.31 MB |
| `building_4.glb` | 第四教学楼 | Batch 5 教学核 | 20.7m | (-205.4, -108.9) | 20.0° | 5.99 MB |
| `zonghe_building.glb` | 综合楼 (南楼·北楼) | Batch 5 教学核 | 18.8m | (-155.8, 72.0) | 30.8° | 2.51 MB |
| `libarts_library.glb` | 文科图书馆 | Batch 6 文化轴 | 25.5m | (159.9, 149.1) | 18.7° | 4.13 MB |
| `yeyaozhen_center.glb` | 叶耀珍楼·学生活动中心 | Batch 6 文化轴 | 19.7m | (174.5, 8.5) | 19.0° | 3.78 MB |
| `majinming_hall.glb` | 马锦明楼 | Batch 6 文化轴 | 13.4m | (-253.4, 115.1) | 31.1° | 4.80 MB |
| `fudan_archive.glb` | 复旦大学档案馆 | Batch 6 文化轴 | 12.5m | (-210.7, 79.0) | 30.6° | 5.99 MB |
| `japan_center.glb` | 日本研究中心 | Batch 6 文化轴 | 14.1m | (-226.3, 122.6) | 31.1° | 4.36 MB |
| `building_6.glb` | 第六教学楼 | Batch 6 文化轴 | 18.4m | (78.6, 279.4) | 19.3° | 3.72 MB |
| `liren_bio.glb` | 立人生物楼 | Batch 7 理科北轴 | 19.4m | (41.9, -132.1) | 20.0° | 4.39 MB |
| `henglong_physics.glb` | 恒隆物理楼 | Batch 7 理科北轴 | 22.0m | (-54.4, -163.9) | 18.9° | 4.40 MB |
| `chemistry_hall.glb` | 化学楼 | Batch 7 理科北轴 | 19.4m | (-115.5, -75.4) | 20.1° | 4.34 MB |
| `computing_center.glb` | 计算中心 | Batch 7 理科北轴 | 21.2m | (19.7, -249.5) | 19.2° | 3.91 MB |
| `zhiku_building.glb` | 智库楼 | Batch 7 理科北轴 | 17.0m | (41.6, -195.7) | 18.4° | 5.42 MB |
| `science_hall.glb` | 科学楼 | Batch 7 理科北轴 | 19.4m | (-88.3, -241.3) | 19.0° | 2.31 MB |
| `yuanchengying_hall.glb` | 袁成英楼 | Batch 7 理科北轴 | 20.8m | (-20.8, -298.0) | 19.0° | 4.27 MB |
| `microelectronics.glb` | 微电子学院 | Batch 7 理科北轴 | 18.6m | (52.2, -322.9) | 19.0° | 5.44 MB |
| `yifu_tech.glb` | 逸夫科技楼 | Batch 8 西区科研 | 27.0m | (-275.8, -71.8) | 21.7° | 3.99 MB |
| `yifu_building.glb` | 逸夫楼 | Batch 8 西区科研 | 23.0m | (-184.1, -195.3) | 19.3° | 3.99 MB |
| `foreign_lang.glb` | 外文楼 | Batch 8 西区科研 | 25.1m | (-471.2, -37.2) | 31.4° | 3.83 MB |
| `modern_physics.glb` | 现代物理研究所 | Batch 8 西区科研 | 15.5m | (-386.3, -135.8) | 21.4° | 6.43 MB |
| `genetics_building.glb` | 遗传学楼 | Batch 8 西区科研 | 19.7m | (-253.2, -211.1) | 19.0° | 5.41 MB |
| `yuejin_building.glb` | 跃进楼 | Batch 8 西区科研 | 18.2m | (-170.4, -245.1) | 19.0° | 4.27 MB |
| `optics_building.glb` | 兴业光学楼 | Batch 8 西区科研 | 19.1m | (-203.8, -33.9) | 31.1° | 3.69 MB |
| `lightsrc_building.glb` | 电光源楼 | Batch 8 西区科研 | 16.7m | (-244.4, -9.6) | 31.1° | 3.62 MB |
| `materials_1.glb` | 材料一楼 | Batch 8 西区科研 | 18.3m | (-363.6, -78.0) | 31.1° | 3.77 MB |
| `materials_2.glb` | 材料二楼 | Batch 8 西区科研 | 18.2m | (-319.2, -105.2) | 22.4° | 3.80 MB |
| `moyun_building.glb` | 抹云楼 | Batch 8 西区科研 | 21.0m | (-280.7, -117.8) | 20.9° | 3.67 MB |
| `dsm_lab.glb` | 帝斯曼联合实验室 | Batch 8 西区科研 | 18.0m | (-506.1, -59.0) | 21.4° | 3.83 MB |
| `starr_building.glb` | 史带楼 (管理学院) | Batch 9 管院与南区 | 34.0m | (288.7, 83.3) | 30.4° | 3.73 MB |
| `lidasan_building.glb` | 李达三楼 (管理学院) | Batch 9 管院与南区 | 35.6m | (237.4, 90.9) | 20.7° | 3.70 MB |
| `siyuan_building.glb` | 思源楼 (管理学院) | Batch 9 管院与南区 | 19.5m | (267.5, 123.2) | 18.5° | 4.21 MB |
| `campus_hospital.glb` | 复旦大学校医院 | Batch 9 管院与南区 | 13.0m | (367.0, -64.2) | 19.7° | 3.67 MB |
| `zhengda_dev.glb` | 正大管理发展中心 | Batch 9 管院与南区 | 16.2m | (432.4, -67.5) | 19.7° | 3.76 MB |
| `us_center.glb` | 美国研究中心 (谢希德厅) | Batch 9 管院与南区 | 16.2m | (-20.2, 221.6) | 24.7° | 3.93 MB |
| `fanhai_building.glb` | 泛海楼 (经济学院) | Batch 9 管院与南区 | 26.6m | (5.7, 303.4) | 25.9° | 3.62 MB |
| `crowne_plaza.glb` | 复旦皇冠假日酒店 | Batch 9 管院与南区 | 67.9m | (-144.8, 280.8) | 33.8° | 5.58 MB |
| `civilization_a.glb` | 中华文明资源中心 A楼 | Batch 9 管院与南区 | 10.9m | (-428.7, 111.4) | 27.8° | 2.33 MB |
| `civilization_b.glb` | 中华文明资源中心 B楼 | Batch 9 管院与南区 | 10.7m | (-311.5, 172.9) | 31.1° | 2.34 MB |
| `yuantianfan_b.glb` | 袁天凡慧敏校园 B栋 | Batch 9 管院与南区 | 23.2m | (-73.7, 334.8) | 29.1° | 3.61 MB |
| `danyuan_canteen.glb` | 旦苑餐厅 (本部食堂) | Batch 10 食堂与园林 | 17.1m | (264.1, -390.8) | 19.4° | 3.66 MB |
| `qingyun_hall.glb` | 卿云楼 | Batch 10 食堂与园林 | 18.4m | (430.7, -105.2) | 19.7° | 3.82 MB |
| `tongzhou_tower.glb` | 同舟大厦 | Batch 10 食堂与园林 | 26.4m | (413.9, -301.5) | 24.6° | 3.64 MB |
| `student_services.glb` | 学生服务站 | Batch 10 食堂与园林 | 10.8m | (354.2, -154.4) | 20.5° | 4.20 MB |
| `campus_bath.glb` | 本部浴室 | Batch 10 食堂与园林 | 9.4m | (132.0, -367.8) | 19.6° | 4.13 MB |
| `temp_activity.glb` | 临时学生活动中心 | Batch 10 食堂与园林 | 9.0m | (389.0, -200.8) | 19.3° | 3.73 MB |
| `campus_post.glb` | 复旦大学邮局 | Batch 10 食堂与园林 | 8.2m | (-7.8, 100.2) | 20.0° | 4.19 MB |
| `fudan_gardens_track_kit.glb` | 燕园·曦园·本部田径场实景套件 | Batch 10 园林运动 | 26.5m | (0.0, 0.0) | 0.0° | 5.07 MB |
| `fudan_dorms_east_kit.glb` | 东区学生公寓与附属楼群套件 | Batch 11 宿舍精模 | 22.0m | (0.0, 0.0) | 0.0° | 8.67 MB |
| `fudan_dorms_west_kit.glb` | 本部西区/南区宿舍与附属楼群套件 | Batch 11 宿舍精模 | 22.0m | (0.0, 0.0) | 0.0° | 7.47 MB |
| `fudan_roads_kit.glb` | 邯郸本部零穿模3D道路路缘与围栏套件 | Batch 12 景观道路 | 1.5m | (0.0, 0.0) | 0.0° | 4.49 MB |
| `fudan_sculptures_motto_kit.glb` | 校训墙·1920奠基石·苏步青·外文楼马李像·烈士广场·日晷与国旗坪 | Batch 12 景观雕塑 | 19.0m | (0.0, 0.0) | 0.0° | 7.26 MB |
| `fudan_city_context_kit.glb` | 杨浦周边城市天际线实景背景 | Batch 12 城市背景 | 68.0m | (0.0, 0.0) | 0.0° | 0.32 MB |

</details>

### 校园植物与街道家具组件（14 个 GLB，`models/props/`）

<details>
<summary>点击展开 14 项绿化与街道家具组件（香樟、银杏、悬铃木、红枫、雪松、路灯、长椅等）</summary>

| 文件 (`models/`) | 体积 |
| :--- | ---: |
| `props/fudan_bench.glb` | 0.01 MB |
| `props/fudan_bench_v3.glb` | 0.01 MB |
| `props/fudan_boxwood_hedge.glb` | 0.06 MB |
| `props/fudan_camphor_tree.glb` | 0.18 MB |
| `props/fudan_cedar_tree.glb` | 0.41 MB |
| `props/fudan_flowerbed_patch.glb` | 0.12 MB |
| `props/fudan_ginkgo_tree.glb` | 0.17 MB |
| `props/fudan_loropetalum_ball.glb` | 0.06 MB |
| `props/fudan_maple_tree.glb` | 0.11 MB |
| `props/fudan_plane_tree.glb` | 0.17 MB |
| `props/fudan_streetlamp.glb` | 0.03 MB |
| `props/fudan_streetlamp_v3.glb` | 0.03 MB |
| `props/fudan_trashbin.glb` | 0.01 MB |
| `props/fudan_tree_pit.glb` | 0.00 MB |

</details>

---

## 开源协议与署名 / License & Attribution

本项目采用 **代码与 3D 资产分离双协议**：

| 范围 | 协议 | 说明 |
| :--- | :---: | :--- |
| `models/**`、`docs/images/**` | **[CC BY 4.0](./LICENSE-MODELS)** | 允许学习、研究、影视/游戏/科研二次创作与商用，须保留原作者署名并注明修改 |
| `viewer/**`（前端代码与配置） | **[MIT License](./LICENSE)** | 宽松开源，可自由修改与分发 |

### 第三方素材与数据致谢 / Third-Party Attributions

1. **毛主席像实景三维扫描底模** (`models/mao_statue.glb`)：雕像主体基于 Sketchfab 用户 `1821427398` 发布的 CC BY 4.0 摄影测量扫描网格精修减面，结合手工 CAD 建模的复旦 1968“三数模式”12.26m 六层粉红花岗岩碑座与广场构成。
2. **校园路网与建筑地理底图数据** (`viewer/public/data/handan_campus_map.json`)：衍生自 [OpenStreetMap](https://www.openstreetmap.org/copyright)（© OpenStreetMap contributors，ODbL 协议）。
3. **天空光照与基础材质** (`viewer/public/assets/`)：采用 [Poly Haven](https://polyhaven.com/) CC0 HDRI 及程序化 PBR 贴图。
4. **Draco 几何解码器** (`viewer/public/draco/`)：Google [Draco](https://github.com/google/draco)（Apache-2.0 协议）。

> 本项目为复旦校园三维建模开源交流项目，与复旦大学官方无隶属关系。如对校园历史建筑尺寸或细节有更精准的实测建议，欢迎提 Issue 或 Pull Request 共同完善！
