# 接手说明（给任何改这个仓库的 AI）

这是游戏素材中央仓库，服务 game-worlds、creator-worlds 等所有游戏仓库。

## 铁律

1. 只收许可允许使用的素材（CC0 / CC-BY / 已购授权），来源和许可必须写进对应素材包的 manifest.json，写不清的不入库。
2. 每个素材包必须带 manifest.json（名称、格式、许可、来源、标签、文件列表）；不写清单 = 没入库。
3. 模型优先 GLB，入库前能压就压（Draco/meshopt），单文件尽量 ≤5MB；上传大文件后核对字节数与尾部完整性，防止截断。
4. 入库后在 README.md「素材包一览」表登记一行，漏登 = 没做完。
5. 提交前 `git pull --rebase --autostash` 拿最新，改完尽快推送，不攒大改动；禁止 force push 和 reset --hard。
6. 不放任何账号凭据、密钥、隐私信息。
7. 游戏侧接入方式见 README.md「游戏怎么接入」；游戏仓库里已有的旧素材不回迁，新素材一律进这里。
8. 每件素材必须带 `asset_id` 编号（三位数字字符串，如 "013"）：编号按 packs/index.json 顺序分配，一旦分配永不复用、永不改号，新素材追加当前最大号；总表在 packs/registry.json，编号与来源自带 ID 冲突时来源字段改名（如 source_asset_id）。
9. UI 对标库在 `ui-reference/`（2026-12-16 起）：每个对标对象一个目录，固定三件套——参考截图 + `SPEC.md` 量化规格卡（按钮位置/大小/间距/配色必须给数值）+ LICENSE/来源说明。改任何游戏 UI 前先读对应 `SPEC.md`，按卡施工、不得自行发挥；新对标按此结构入库。当前已有：`ui-reference/miniworld/`（迷你世界，全游戏默认对标基准）。
