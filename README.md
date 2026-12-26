# Virtual Asakusa — Illustrated Adventure (Asset Integration Build)

This build is a new asset-integration milestone for the browser game. It keeps the existing exploration and ESL mission flow while replacing the placeholder player and NPC bodies with separate, custom-generated GLB character assets.

## Included 3D assets

`assets/models/`
- `player_adventurer.glb` — player character
- `npc_guide.glb` — local guide
- `npc_shopkeeper.glb` — shopkeeper
- `npc_foodseller.glb` — food seller
- `asakusa_lantern.glb` — reusable Japanese paper lantern prop
- `asakusa_tree.glb` — stylized street tree prop

The models are original procedural meshes made for this project. They are actual GLB files loaded at runtime with Three.js GLTFLoader, not pictures or screenshots. The character models are currently static (no skeletal animation yet); the game adds subtle idle movement to NPCs. Further work is needed for fully rigged walk/talk animations and more bespoke architectural meshes.

## Run locally

Because the project uses JavaScript modules, run it from a local web server rather than opening `index.html` directly. For example:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages

Upload the contents of this ZIP to the root of the repository, preserving the `src/` and `assets/` folders. Ensure GitHub Pages is configured to publish from the branch and root folder containing `index.html`.

## Controls

- WASD / arrow keys: move
- Drag mouse or touch: rotate camera
- E / TALK: interact with nearby characters
- Touch D-pad: move on phones and tablets

## Notes

Three.js is loaded from jsDelivr and the UI font from Google Fonts, so the published page needs an internet connection. This is an incremental development build, not a claim of feature parity with the Messenger reference game.
