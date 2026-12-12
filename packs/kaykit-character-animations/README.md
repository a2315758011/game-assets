# KayKit Character Animations 1.1

- Creator: Kay Lousberg
- License: CC0 1.0 Universal (commercial use allowed; attribution not required)
- Official page: https://kaylousberg.com/game-assets/character-animations
- Free download: https://kaylousberg.itch.io/kaykit-character-animations
- Source package: Free 1.1, 14 MB
- Original formats: GLB and FBX
- Mirrored format: GLB
- Rigs: Rig_Medium and Rig_Large

## Contents

14 animated GLB sets, grouped by rig and category, plus the two official mannequin preview models. Each animation GLB contains a skinned mesh, a skin and embedded animation clips. The manifest records every animation name and SHA-256.

The official page advertises 161 animations. Binary inspection found 173 embedded entries across the 14 GLBs: category files repeat the T-Pose reference clip. Counting one T-Pose per rig yields 159 playable action clips plus 2 rig reference poses = 161.

## Using in a game

Load the selected category GLB with your engine's glTF/GLB loader. Its animation clips are embedded in the same file. The museum reads the `anims` list in `manifest.json` and plays each clip in sequence; `all_anims` preserves the source clip names including the T-Pose reference.

For a custom humanoid, use the engine's skeletal retargeting tools. These animations are authored for KayKit's Rig_Medium / Rig_Large proportions, so inspect foot placement, hand grips and weapon alignment after retargeting.

## Files

- `models/Rig_Medium/`: 8 animation sets
- `models/Rig_Large/`: 6 animation sets
- `models/Mannequin_Medium.glb`, `models/Mannequin_Large.glb`: official rig preview models
- `LICENSE.txt`: license text
- `manifest.json`: animation names, rig, source, license, hashes and sizes

The FBX originals remain available from the official download page; this warehouse mirror prioritizes GLB for direct game-engine import.
