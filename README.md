# game-assets 游戏素材中央仓库

各游戏不再各自复制素材文件，统一从这里取。新素材先进这里，游戏里填地址接入。

## 游戏怎么接入

素材走 jsDelivr 加速（自带跨域许可），加载失败自动切 GitHub 原始地址兜底：

```js
const ASSET_BASE = 'https://cdn.jsdelivr.net/gh/a2315758011/game-assets@main';
const ASSET_FALLBACK = 'https://raw.githubusercontent.com/a2315758011/game-assets/main';
function assetURL(path) { return ASSET_BASE + '/' + path; }
```

注意：jsDelivr 对 `@main` 分支有约 12 小时缓存；要立即生效可换成具体提交号。

### 共享缓存（一次下载，处处复用）

`hub/gw-cache.js` 是唯一缓存层：模型字节存 IndexedDB「gw-hub-cache」（键=仓库相对路径），缩略图快照存 Cache Storage「gw3d-hub-thumbs」。素材博物馆页与各游戏侧边栏/背包已接同一层；同源（同域名）下所有游戏共享同一份，任何一边看过或下过的模型，另一边零重下。

```js
import { gwCache } from '<仓库路径>/hub/gw-cache.js';
const buf = await gwCache.fetchGLB('packs/<包>/<模型>.glb', { primary: ASSET_BASE, fallback: ASSET_FALLBACK });
```

## 目录约定
```
packs/<素材包名>/        第三方整套模型素材包
vfx/<特效包名>/          3D 实时特效、运行代码、Flipbook 贴图及 manifest
audio/                   散装音效、音乐
textures/                散装贴图
```

## 上新规则

**强制规范：** [素材原始功能与数据保全规范](ASSET_PRESERVATION_POLICY.md)。所有新采集、转换、压缩、入库和展馆展示必须遵守；原始文件与原始能力档案不得被运行副本替代。
1. 只收许可允许使用的素材（CC0 / CC-BY / MIT / 已购授权），来源和许可写进对应 manifest.json。
2. 模型优先提供 GLB 运行副本，但必须先按《素材原始功能与数据保全规范》保存原始文件及完整功能档案。压缩/优化只能生成独立运行副本，不得覆盖原件或静默删减功能；5MB 仅为运行副本优化参考，不是牺牲模型、贴图、骨骼、表情或动画的硬性门槛。
3. 每个素材包必须带 manifest.json。
4. VFX 必须区分实时 3D 运行特效与 2D Flipbook 贴图。
5. 外部付费素材只登记官方入口；没有购买/授权的内容不得复制入库。
6. 外部 CC0 模型可按来源提供的 CDN 直连；若镜像入库，必须记录原始来源、许可、文件大小和 SHA-256，不得混淆两种状态。

## 素材编号

每件素材都有唯一编号（001 起），写在各包 manifest.json 条目的 `asset_id` 字段；总表见 `packs/registry.json`（编号 → 名称 / 所在包 / 文件）。对 AI 说「用 137 号素材」即可定位到具体模型。编号永不复用、永不改号，新素材追加最大号。

## 模型素材包一览
| 目录 | 内容 | 许可 | 来源 |
|------|------|------|------|
| packs/blender-heroes | 战士（带动画）、暗影魔 | 自有素材 | 游戏2怪物系统 |
| packs/sunset-shrine | 兽人、史莱姆、蜘蛛（均带动画） | 自有素材 | 落日神殿 |
| packs/quaternius-ultimate-monsters | 40 只怪物（各 14 段动画，Draco 压缩） | CC0 1.0 | Quaternius Ultimate Monsters |
| packs/quaternius-universal-animation-library | 43 段通用人形动作（标准版，含 GLB） | CC0 1.0 | Quaternius |
| packs/quaternius-universal-animation-library-2 | 43 段动作（连击、跑酷、农耕、僵尸等） | CC0 1.0 | Quaternius |
| packs/kaykit-character-animations | 161 段官方标称动作；14 个 GLB 动作组 + 2 个骨架预览模型 | CC0 1.0 | Kay Lousberg / KayKit |
| packs/3dassets-dev-blogger-picks | 12 件怪物、动物、建筑、塔防与载具 GLB；二进制已镜像入库（2.58 MB） | CC0 1.0 | 3DAssets.dev（平台由宋宋推荐） |
| packs/3dassets-dev-buildings | 30 栋环球建筑 GLB（奇幻城镇、中世纪村落、日式城下町、中式宫殿园林、韩屋、希腊海岛、运河小镇、维京、西部、丛林神庙、雪村、渔港、月球基地），二进制已镜像入库（17 MB） | CC0 1.0 | 3DAssets.dev buildings 分类 |
| packs/3dassets-dev-wings-picks | 25 件翅膀主题 GLB（巨龙/飞龙多姿态、猛禽、天鹅、渡鸦、翼龙、蝙蝠、帝王蝶、天马、天使、炽天使、狮鹫、鲼类），二进制已镜像入库（5.16 MB） | CC0 1.0 | 3DAssets.dev 翅膀主题精选 |
| packs/3dassets-dev-xianxia-picks | 85 件修仙主题 GLB（宗门建筑、炼丹丹药、飞剑兵器、法宝器物、法阵、灵兽仙禽、仙景竹林荷塘云台、修士人物带动画、修炼器物），逐件预览图审美审查，二进制已镜像入库（6.44 MB） | CC0 1.0 | 3DAssets.dev 修仙主题精选 |
| packs/3dassets-dev-xianxia-picks-2 | 24 件修仙补遗 GLB（灵兽坐骑：妖狼/野猪/灵猴/灵蛇/双马/双鹰；宗门建筑：瞭望塔/石造山门/石砌塔门/石祭坛/蟠蛇石雕/羽蛇石柱；坊市：摊位×3/独轮车；灯彩：绢纱宫灯/荷花水灯/纸灯笼×3/钟架铜钟），逐件预览图审美审查，二进制已镜像入库（6.1 MB） | CC0 1.0 | 3DAssets.dev 修仙补遗精选 |
| packs/quaternius-monster-pack-2 | 13 只怪物（蝙蝠、龙、骷髅、史莱姆、蛙、鼠、蛇×2、蜘蛛、黄蜂、哥布林、僵尸×2，均带攻击/死亡/移动动画，Draco 压缩） | CC0 1.0 | Quaternius Patreon 免费包（beep2bleep 镜像） |
| packs/quaternius-dinosaur-pack | 6 只史前巨兽（霸王龙、迅猛龙、三角龙、剑龙、雷龙、副栉龙，均带动画，Draco 压缩） | CC0 1.0 | Quaternius Patreon 免费包（beep2bleep 镜像） |
| packs/quaternius-animal-pets | 17 只动物宠物（猫/狗/哈巴狗/赤狐/狼/鸟/小鸡/老鹰/猪/绵羊/奶牛/马/羊驼/斑马/鱼/食人鱼/鲸，均带骨骼动画，FBX 转 GLB） | CC0 1.0 | Quaternius Patreon 免费包（beep2bleep 镜像） |
| packs/kaykit-skeletons | 4 只骷髅角色（法师/小怪/盗贼/战士，各 95 段动作，含近战远程格挡闪避死亡复活） | CC0 1.0 | KayKit Character Pack: Skeletons 1.0（官方 GitHub） |
| packs/kenney-blocky-characters | 18 只方块风小人（各 27 段动作，节点式绑定，单只约 0.1MB） | CC0 1.0 | Kenney Blocky Characters（Cinevva CC0 转载） |
| packs/kenney-graveyard-kit | 91 件墓地套件（5 只角色各 32 段动作 + 86 件墓碑/石墓/栅栏/棺材等场景件，含外部贴图） | CC0 1.0 | Kenney Graveyard Kit（Cinevva 转载 + 官方整包扩充） |
| packs/kenney-mini-characters | 12 只迷你小人（男女各 6 款，各 32 段动作，蒙皮绑定） | CC0 1.0 | Kenney Mini Characters（Cinevva CC0 转载） |
| packs/quaternius-ultimate-animated-characters | 10 只标准人形角色（士兵/骑士/僵尸男女款等，各 17 段动作） | CC0 1.0 | Quaternius Ultimate Animated Characters（Cinevva CC0 转载） |
| packs/quaternius-zombie-apocalypse-kit | 60 件僵尸启示录套件（4 只僵尸各 9-16 段动画、4 名幸存者各 20 段动画、德牧/巴哥、6 辆载具、9 件武器、末日街道道具） | CC0 1.0 | Quaternius Zombie Apocalypse Kit（Cinevva 转载 + WarLike-Engine 官方源档案镜像扩充） |
| packs/kenney-projectiles | 17 件子弹与投掷物 GLB（塔防子弹/炮弹/箭矢/巨石弹、泡沫弹×4、手雷×2、弹匣×2、平台箭矢×2、炸弹、迷你弓箭/弓，4-20KB） | CC0 1.0 | Kenney Tower Defense / Blaster / Platformer / Mini Characters 官方包 |
| packs/animated-mechanisms-picks | 53 件机关与陷阱 GLB（地刺/落石/摆斧/滚石/飞镖墙/压力板/拉杆/齿轮/曲柄/各类门闸/吊桥/囚笼/宝箱/火把等，取自 Animated Mechanisms Kit 与 Dungeon Room Builder 两系列，1.25 MB） | CC0 1.0 | 3DAssets.dev 机关套件精选 |
| packs/kenney-car-kit | 28 件低模载具 GLB（警车/救护车/出租车/消防车/垃圾车/卡车/平板卡车/厢式货车/轿车/运动轿车/越野车/赛车/拖拉机/铲车 + 8 款车轮） | CC0 1.0 | Kenney Car Kit 1.4（ETdoFresh/kenney.nl 镜像） |
| packs/kenney-road-kit | 302 块自包含 glTF 路面模块（直道/弯道/路口/匝道/坡道/斑马线等，可拼装公路高速系统） | CC0 1.0 | Kenney 3D Road Pack（ETdoFresh/kenney.nl 镜像） |
| packs/kenney-food-kit | 200 件食品与厨房道具 GLB（罐头/汽水罐/酱料瓶/纸袋/外卖盒/面包/果蔬/餐具炊具，可作搜刮物资） | CC0 1.0 | Kenney Food Kit 1.2（ETdoFresh/kenney.nl 镜像） |
| packs/kenney-nature-kit | 329 件自然环境 GLB（松树/橡树/棕榈树/岩石/草丛/灌木/树桩/木箱/栅栏/池塘，含秋季深色变体） | CC0 1.0 | Kenney Nature Kit 2.1（ETdoFresh/kenney.nl 镜像） |
| packs/3dassets-dev-mega-weapons | 169 件大型武器库 GLB（机枪/步枪/狙击枪/霰弹枪/手枪/火箭筒/榴弹发射器/地雷/近战武器/瞄具握把配件，121 MB） | CC0 1.0 | 3DAssets.dev 大型武器库 |
| packs/3dassets-dev-armoured-column | 74 件装甲纵队与野战营地 GLB（坦克/装甲车/卡车/野战帐篷/掩体/油料补给） | CC0 1.0 | 3DAssets.dev 装甲纵队 |
| packs/3dassets-dev-battle-royale-town | 82 件大逃杀小镇与机场 GLB（街区建筑/加油站/跑道/飞机/空投补给/操作员动作场景） | CC0 1.0 | 3DAssets.dev 大逃杀小镇 |
| packs/3dassets-dev-missile-silo | 54 件冷战导弹发射井与指挥掩体 GLB（发射井剖切/导弹/电机/天线/指挥设备） | CC0 1.0 | 3DAssets.dev 导弹发射井 |
| packs/3dassets-dev-trench-line | 97 件 1917 战壕线 GLB（战壕段/射击位/铁丝网/掩蔽壕/帐篷/火炮前车/哑弹） | CC0 1.0 | 3DAssets.dev WW1 Trench Line 1917 |
| packs/3dassets-dev-mech-hangar | 112 件机甲机库与战斗框架 GLB（机库建筑/维护设备/停机坪/简报室/弹坑沙袋） | CC0 1.0 | 3DAssets.dev 机甲机库 |
| packs/quaternius-animated-tanks | 4 辆动画坦克（带炮塔旋转/开火动画） | CC0 1.0 | Quaternius Animated Tanks |
| packs/quaternius-animated-mechs | 4 台动画机甲（Line/Scout/Hopper 等，带行走动画，可换装躯干/腿/臂部件） | CC0 1.0 | Quaternius Animated Mech |
| packs/quaternius-survival-gear | 53 件生存装备 GLB（急救包/油桶/丙烷罐/篝火/木柴/火把/船桨等） | CC0 1.0 | Quaternius Survival Gear |
| packs/quaternius-scifi-guns | 35 件科幻枪械组装件（突击步枪/弩整机 + 枪托等可换装零件） | CC0 1.0 | Quaternius Sci-Fi Guns |
| audio/kenney-impact-sounds | 130 条撞击类音效 OGG（碰撞/碎裂/金属/木质/脚步） | CC0 1.0 | Kenney Impact Sounds（ETdoFresh/kenney.nl 镜像） |
| audio/kenney-interface-sounds | 100 条 UI 音效 OGG（确认/取消/悬停/开关/错误） | CC0 1.0 | Kenney Interface Sounds（ETdoFresh/kenney.nl 镜像） |
| audio/kenney-music-jingles | 85 段胜利/失败/提示 jingle OGG（8-bit/打击乐/拨弦/萨克斯/钢弦） | CC0 1.0 | Kenney Music Jingles（ETdoFresh/kenney.nl 镜像） |
| audio/war-combat-sounds | 152 条战争战斗音效 OGG（射击 84/爆炸 40/载具 28，枪械/炮击/爆炸/坦克引擎等） | CC0 1.0 | free-sfx-library（GitHub 公开镜像） |

| packs/gobkit-dino-pack | 10 只恐龙（甲龙/食肉牛龙/偷蛋龙/厚头龙/蛇颈龙/翼龙/棘龙/剑龙/霸王龙/三角龙），每只 4 段独立动画，16 骨骼 | CC0 1.0 | Gobkit Free Dinosaur Pack |
| packs/gobkit-insect001-pack | 30 只昆虫怪物，每只 23 段动作（待机/攻击/死亡/爬行/飞行/蜇刺/觅食等），16 骨骼 | CC0 1.0 | Gobkit Free Insect Pack Vol.1 |
| packs/gobkit-insect002-pack | 30 只昆虫怪物，每只至少 19 段动作；GolofaBeetle 实际解析到 27 段，24 骨骼 | CC0 1.0 | Gobkit Free Insect Pack Vol.2 |
| packs/gobkit-human006-pack | 8 名兽人角色，每只 7 段动作（攻击/死亡/受击/待机/特殊/跑/走），13 骨骼 | CC0 1.0 | Gobkit Free Character Pack Vol.6 |

| packs/gobkit-human003-pack | 8 名奇幻军队角色（弓箭手、步兵、重装战士、国王、骑士队长、民兵、女祭司、斥候），每只 7 段战斗动画，13 骨骼 | CC0 1.0 | Gobkit Free Character Pack Vol.3 |
| packs/gobkit-human010-pack | 8 名血铁军团敌人（重装巨兵、戟兵、盾卫、兽人蛮兵、火焰术士等），每只 7 段战斗动画，13 骨骼 | CC0 1.0 | Gobkit Free Character Pack Vol.10 |
| packs/gobkit-human011-pack | 8 名恐怖怪物（夜巫、幽灵、缝合巨怪、木乃伊、吸血鬼女伯爵、狼人队长等），每只 7 段战斗动画，13 骨骼 | CC0 1.0 | Gobkit Free Character Pack Vol.11 |

## 3D VFX 特效
| 目录 | 内容 | 许可 | 来源 |
|------|------|------|------|
| vfx/holokat-3d-world-effects | 16 种实时 3D 环境特效、2 张 36 帧火焰/爆炸/烟雾 Flipbook 图集 | MIT | Holokat |
| vfx/blender-25-effects | 40 张 Blender 预渲染翻页图集（爆炸/火焰/光环/冲击波/平面光效 × 火/蓝焰/魔法/烟雾变体，6×5 网格 30 帧） | CC0 1.0 | flamming（OpenGameArt） |
| vfx/kenney-particle-pack | 96 张粒子贴图（烟雾/火焰/火花/泥土/光斑/枪口焰等，用于 3D 粒子广告牌） | CC0 1.0 | Kenney（kenney.nl，Calinou 镜像） |
| vfx/public-domain-alphas | 181 张特效 Alpha 贴图（光斑/烟雾/魔法纹样遮罩，2048px 原图入库时降至 768px 灰度） | CC0 1.0 | OwlishMedia（OpenGameArt） |
| vfx/glow-wings-effects | 19 件光效翻页图集：8 色光翼（QQ飞车风发光翅膀）、天使圣盾 20 帧、火焰之怒 5 式、大地冲击 5 式 | CC0 1.0 | cethiel（OpenGameArt） |
| vfx/combat-skill-effects | 35 件战斗技能特效图集：4 色×5 式武器斩击 20 件、法术 GIF 转图集 10 件（火球/闪电球/黑爆等）、独立光效 5 件（编号 834-868） | CC0 1.0 | Cethiel / mikodrak / rubberduck（OpenGameArt） |
| vfx/class-combat-effects | 50 件职业战斗特效图集：枪口火焰 10 件（火/离子×5 型）、刀光单帧 12 件、像素法术弹 14 件、能量投射物 5 组、蓄力魔弹 3 件、烟雾隐身+传送光柱、投掷爆炸 4 色（编号 869-918） | CC0 1.0 | Reactorcore / devwizard / Cethiel / mamble / beast / rubberduck / Idylwild（OpenGameArt） |
| vfx/reactorcore-muzzle-flash | 142 件枪口火焰特效 PNG（多口径枪口焰/火花/烟尘序列帧，像素风，与馆内平滑粒子风格不同，已单独成包） | CC0 1.0 | Reactorcore（OpenGameArt） |

- [Holokat 3D World Effects 使用说明](vfx/holokat-3d-world-effects/README.md)
- [Blender 25 式特效图集清单](vfx/blender-25-effects/manifest.json)
- [Kenney 粒子贴图包清单](vfx/kenney-particle-pack/manifest.json)
- [Public Domain Alphas 清单](vfx/public-domain-alphas/manifest.json)
- [多位 VFX 创作者推荐索引](vfx/recommendations/creator-vfx-index.json)
- [Gabriel Aguiar Prod. 3D VFX 套件目录](vfx/recommendations/gabriel-aguiar-prod.json)

## 博主推荐与外部购买入口
推荐目录区分实际入库素材与仅登记的外部直链。未下载/未复制的资源不会标记为本仓库二进制文件。

- [3D 角色动作推荐索引](packs/recommendations/creator-3d-character-actions.json)
- [Christina Creates Games · 高质量 3D 资产博主精选（11 项，含推荐证据与官方购买入口）](packs/recommendations/christina-creates-games-3d-picks.json)
- [3DAssets.dev 博主推荐模型精选（12 件，已镜像入库）](packs/3dassets-dev-blogger-picks/manifest.json)
- [Quaternius UAL1 动作包清单](packs/quaternius-universal-animation-library/manifest.json)
- [Quaternius UAL2 动作包清单](packs/quaternius-universal-animation-library-2/manifest.json)
- [KayKit 161 段角色动作包清单](packs/kaykit-character-animations/manifest.json)


## 高品质二次元角色候选
- [高品质二次元角色候选与 Cocos 渲染技术路线（15 项外部候选/技术参考；未购买或下载）](packs/recommendations/anime-character-quality-picks-2026-12.json)

## 素材博物馆
3D 展馆入口在大厅：`games/asset-museum`（jmqxgp.5yu.fun），展品数据取自本仓库；支持本仓库 GLB 与经过许可核验的外部 CC0 GLB 直链。
- [怪物、龙族与机甲 · 3D 游戏资产精选（11 项，含授权与下载状态）](packs/recommendations/dragon-monster-mech-picks-2026-12.json)

## 2026-12-14 · 二次元 RPG 角色与龙类补充

- [Dawn to Dusk Games · 二次元 RPG 角色与奇幻生物（11件）](packs/dawn-to-dusk-anime-rpg-2026/manifest.json)：CC0；1名法师、2套冒险者服装、8个奇幻生物；2K贴图；主角候选与普通怪物分级。
- [Vinish.dev · 12款骨骼动画龙类](packs/vinish-animated-dragons-2026/manifest.json)：CC BY 4.0；12个龙类GLB；64k–159k三角面、512px贴图；保留作者署名，定位中远景/副本变体。

本次新增 23 个 GLB，编号 3950–3972；均已做 Meshopt + WebP 优化，单文件不超过 5MB。浏览器实机加载尚未验收，详见各包 manifest。
