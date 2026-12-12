# game-assets 游戏素材中央仓库

各游戏不再各自复制素材文件，统一从这里取。新素材先进这里，游戏里填地址接入。

## 游戏怎么接入

素材走 jsDelivr 加速（自带跨域许可），加载失败自动切 GitHub 原始地址兜底：

```js
const ASSET_BASE = 'https://cdn.jsdelivr.net/gh/a2315758011/game-assets@main';
const ASSET_FALLBACK = 'https://raw.githubusercontent.com/a2315758011/game-assets/main';

function assetURL(path) {
  return ASSET_BASE + '/' + path; // 失败时换 ASSET_FALLBACK + '/' + path 重试
}
// 用法：assetURL('packs/quaternius-ultimate-monsters/models/monster.glb')
```

注意：jsDelivr 对 `@main` 分支有约 12 小时缓存，素材更新后最长半天生效；
要立即生效可把地址里的 `@main` 换成具体提交号（commit hash）。

## 目录约定

```
packs/<素材包名>/        第三方整套素材包（如 quaternius-ultimate-monsters）
  manifest.json          包内清单：名称、格式、许可、标签、文件列表
  models/  textures/  audio/
audio/                   散装音效、音乐
textures/                散装贴图
```

## 上新规则

1. 只收许可允许使用的素材（CC0 / CC-BY / 已购授权），来源和许可写进 manifest.json。
2. 模型优先 GLB；入库前能压就压（Draco/meshopt），单文件尽量控制在 5MB 内。
3. 每个素材包必须带 manifest.json，不写清单 = 没入库。
4. 入库后在本文件下方「素材包一览」登记一行。

## 素材包一览

| 目录 | 内容 | 许可 | 来源 |
|------|------|------|------|
| packs/blender-heroes | 战士（带动画）、暗影魔 | 自有素材 | 游戏2怪物系统 |
| packs/sunset-shrine | 兽人、史莱姆、蜘蛛（均带动画） | 自有素材 | 落日神殿 |
| packs/quaternius-ultimate-monsters | 40 只怪物（各 14 段动画，Draco 压缩） | CC0 1.0 | Quaternius Ultimate Monsters |
| audio/ | 攻击挥击、命中闷响、展品出场音效 | 自产 | 程序合成 |

## 素材博物馆（游戏式展示）

本仓库配了一个 3D 展馆：操纵角色走近展品，自动播放它的动画和音效，像看 3D 宣传片。
展馆入口在大厅：`games/asset-museum`（jmqxgp.5yu.fun），展品数据全部实时取自本仓库。
