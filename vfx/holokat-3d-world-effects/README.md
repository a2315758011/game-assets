# Holokat 3D World Effects

从 Holokat 的 MIT 开源游戏素材项目中筛选出的可复用 3D 实时环境特效子集。

## 入库内容
- **16 种实时 3D 特效**：雨、瀑布水花、落叶、花瓣、种子、溪流涟漪、沼泽气泡、余烬、扬尘、孢子、屋檐滴水、飘雪、篝火、林间光束、洞穴尘埃、池塘泡沫。
- **2 张 3D 粒子 Flipbook 图集**：火焰/爆炸、烟雾；均为 1536×1536 RGBA、6×6 网格、36 帧。
- Three.js 运行代码、效果目录、帧率/混合模式元数据及 MIT 许可。

上游的外部来源条目和依赖独立生物模型的乌鸦群效果不纳入本便携子集。

## Three.js 接入
需要 Three.js r169+，并由项目构建器或 import map 将 `three` 解析到 Three.js。

```js
import { createEffectModel } from './runtime/index.js';
const fx = await createEffectModel('watch_fire', { intensity: 1 });
scene.add(fx.group);
fx.update(clock.elapsedTime); // 每帧调用
fx.dispose(); // 移除时释放几何体、材质和粒子资源
```

运行时采用 Y-up、米制坐标。火焰/爆炸和烟雾 Flipbook 是独立贴图，供 3D billboard/particle 材质使用；并未自动绑定进程序化效果工厂。

## 来源与授权
- 上游项目：https://github.com/holokat/game-assets
- 作者：Holokat
- 许可：MIT，复制或再分发时保留 LICENSE.txt。
- 原始 Flipbook 元数据保存在 textures/spell-vfx-atlases.json。

本包不是 Gabriel Aguiar 的作品。Gabriel Aguiar 的博主作品推荐目录另见 `../recommendations/gabriel-aguiar-prod.json`。

## 引擎兼容性
运行时代码面向 Three.js。PNG Flipbook 图集和 JSON 帧元数据可作为 Unity、Cocos、Unreal 等引擎自建 3D 粒子材质的输入；这些引擎需要各自的导入/材质配置。
