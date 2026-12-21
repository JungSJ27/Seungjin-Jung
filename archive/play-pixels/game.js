(() => {
  const GAME_PARENT_ID = "game-root";

  const R2_ROOT = "https://pub-7ab3678ff1cb45fd9bc95ef16f0d8b39.r2.dev/";
  const R2_PIXELS_DIR = R2_ROOT + "archive/pixels/";


  const PLAYER_FRONT_URL = "/archive/PiFront.png";
  const PLAYER_SIDE_URL = "/archive/PiSide.png";
  const PLAYER_BACK_URL = "/archive/PiBack.png";

  const MAP_KEY = "map";
  const MAP_JSON = "/archive/pixels.json";

  const MIN_ZOOM = 0.4;
  const MAX_ZOOM = 4.0;
  const PLAY_ZOOM_MIN = 1.8;
  const PLAYER_SPEED = 220;
  const PLAYER_SCALE = 0.7;

  const message = document.querySelector('#message');
  let failed = false;
  function fail(reason) {
    failed = true;
    message.hidden = false;
    message.textContent = reason + ' ';
    const retry = document.createElement('a');
    retry.href = location.href;
    retry.textContent = 'Retry';
    message.append(retry);
  }
  if (!window.Phaser) return fail('Could not load Phaser.');
  const held = new Map();
  for (const button of document.querySelectorAll('[data-dir]')) {
    button.onpointerdown = e => {
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      held.set(e.pointerId, button.dataset.dir);
    };
    button.onlostpointercapture = button.onpointerup = button.onpointercancel = e => held.delete(e.pointerId);
  }
  window.addEventListener('blur', () => held.clear());
  window.addEventListener('pageshow', () => { isChangingPage = false; });
  const pressed = dir => [...held.values()].includes(dir);
  let game;
  let player;
  let cursors;

  let collisionBodies = [];
  let doorZones = [];
  let isChangingPage = false;
  let lastDirection = "front";

  function toR2TilesetUrl(tiledImagePath) {
    if (!tiledImagePath) return "";
    let s = String(tiledImagePath).replace(/\\/g, "/");
    if (/^https?:\/\//i.test(s)) return s;
    const file = s.split("/").pop();
    return R2_PIXELS_DIR + file;
  }

  function getTiledProperty(obj, key) {
    if (!obj || !Array.isArray(obj.properties)) return null;
    const found = obj.properties.find((p) => p.name === key);
    return found ? found.value : null;
  }

  const config = {
    type: Phaser.AUTO,
    audio: { noAudio: true },
    parent: GAME_PARENT_ID,
    backgroundColor: "#080911",
    pixelArt: true,
    roundPixels: true,
    physics: {
      default: "arcade",
      arcade: {
        debug: false
      }
    },
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: "100%",
      height: "100%",
      autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: { preload, create, update }
  };

  game = new Phaser.Game(config);
  window.__pp2_game = game;

  function preload() {
    this.load.setCORS("anonymous");

    this.load.on("loaderror", (file) => {
      if (!failed) fail('Could not load ' + (file.src || file.key) + '.');
      console.error("loaderror" , file && file.key, file && file.src);
    });

    this.load.tilemapTiledJSON(MAP_KEY, MAP_JSON);


    this.load.image("playerFront", PLAYER_FRONT_URL);
    this.load.image("playerSide", PLAYER_SIDE_URL);
    this.load.image("playerBack", PLAYER_BACK_URL);
  }

  function create() {
    const scene = this;

    if (failed) return;
    const cached = scene.cache.tilemap.get(MAP_KEY);
    const raw = cached && cached.data ? cached.data : null;

    if (!raw) {
      if (!failed) fail('Map not found.');
      return;
    }

    const rawTilesets = Array.isArray(raw.tilesets) ? raw.tilesets : [];

    // Only fetch tilesets referenced by this Tiled map.
    const used = new Set();
    const scan = layers => {
      for (const layer of layers) {
        if (layer.layers) scan(layer.layers);
        if (layer.type !== 'tilelayer') continue;
        if (!Array.isArray(layer.data)) return false;
        for (const gid of layer.data) if (gid) used.add(gid & 0x0fffffff);
      }
      return true;
    };
    const filterTiles = scan(raw.layers || []) && used.size > 0;
    for (const ts of rawTilesets) {
      if (filterTiles && ts?.tilecount && !Array.from(used).some(id =>
        id >= ts.firstgid && id < ts.firstgid + ts.tilecount)) continue;
      if (!ts || !ts.name) continue;
      if (ts.source) continue;
      if (!ts.image) continue;

      const key = "ts_" + ts.name;
      const url = toR2TilesetUrl(ts.image);

      scene.load.image(key, url);
      ts.__phaserKey = key;
    }

    scene.load.once("complete", () => {
      if (failed) return;
      const map = scene.make.tilemap({ key: MAP_KEY });

      const phaserTilesets = [];
      for (const ts of rawTilesets) {
        if (!ts || !ts.__phaserKey) continue;

        const phTs = map.addTilesetImage(
          ts.name,
          ts.__phaserKey,
          ts.tilewidth,
          ts.tileheight,
          ts.margin || 0,
          ts.spacing || 0
        );

        if (phTs) phaserTilesets.push(phTs);
      }

      const layerDepths = {
        Background: 0,
        BG1: 1,
        Floor: 2,
        mat: 3,

        Wall_Back: 40,
        Wall: 40,

        Wall_Front: 2500,

        Furniture: 3000,
        Furniture2: 3100,
        Window: 3200,

        Top: 3300,
        Shadow: 3400,
        Door1: 3500,
        Gate: 3600,

        Inter: 3700
      };

      const createdLayers = [];

      for (const layerData of raw.layers || []) {
        if (layerData.type !== "tilelayer") continue;

        const layer = map.createLayer(layerData.name, phaserTilesets, 0, 0);
        if (!layer) continue;

        layer.setAlpha(1);
        layer.setVisible(true);
        layer.setDepth(layerDepths[layerData.name] ?? 50);
        createdLayers.push(layer);
      }

      const tileBounds = getNonEmptyTileBounds(map);
      const startX = tileBounds ? (tileBounds.minX + tileBounds.maxX) / 2 : map.widthInPixels / 2;
      const startY = tileBounds ? (tileBounds.minY + tileBounds.maxY) / 2 : map.heightInPixels / 2;

      const cam = scene.cameras.main;
      cam.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

      const zoomFill = Math.max(scene.scale.width / map.widthInPixels, scene.scale.height / map.heightInPixels);
      const startZoom = Phaser.Math.Clamp(Math.max(PLAY_ZOOM_MIN, zoomFill), MIN_ZOOM, MAX_ZOOM);
      cam.setZoom(startZoom);

      player = scene.physics.add.sprite(startX, startY, "playerFront");
      player.setOrigin(0.5, 0.85);
      player.setScale(PLAYER_SCALE);
      player.body.setSize(18, 18);
      player.body.setOffset(21, 42);
      player.body.setCollideWorldBounds(true);
      player.setDepth(player.y);

      scene.physics.world.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

      createCollisionFromObjectLayer(scene, map, player);
      createDoorZones(scene, map, player);

      cam.startFollow(player, true, 0.12, 0.12);

      cursors = scene.input.keyboard.addKeys({
        up: "W",
        down: "S",
        left: "A",
        right: "D",
        up2: "UP",
        down2: "DOWN",
        left2: "LEFT",
        right2: "RIGHT"
      });

      message.hidden = !failed;
      console.log("map ok", {
        w: map.widthInPixels,
        h: map.heightInPixels,
        layers: createdLayers.map((l) => l.layer.name),
        collisionCount: collisionBodies.length,
        doorCount: doorZones.length
      });
    });

    scene.load.start();
  }

  function createCollisionFromObjectLayer(scene, map, player) {
    collisionBodies = [];

    const collisionLayer =
      map.getObjectLayer("Collision") ||
      map.getObjectLayer("Collison");

    if (!collisionLayer || !collisionLayer.objects || !collisionLayer.objects.length) {
      console.warn("Collision object layer not found or empty");
      return;
    }

    const collisionGroup = scene.physics.add.staticGroup();

    collisionLayer.objects.forEach((obj) => {
      const w = Math.max(1, obj.width || 1);
      const h = Math.max(1, obj.height || 1);
      const x = obj.x + w / 2;
      const y = obj.y + h / 2;

      const blocker = scene.add.zone(x, y, w, h);
      blocker.setOrigin(0.5, 0.5);
      blocker.setVisible(false);
      blocker.setDepth(-999);

      scene.physics.add.existing(blocker, true);
      blocker.body.setSize(w, h);
      blocker.body.updateFromGameObject();

      collisionGroup.add(blocker);
      collisionBodies.push(blocker);
    });

    scene.physics.add.collider(player, collisionGroup);
    console.log("Collision objects created:", collisionBodies.length);
  }

  function createDoorZones(scene, map, player) {
    doorZones = [];

    const doorsLayer =
      map.getObjectLayer("Doors") ||
      map.getObjectLayer("Door");

    if (!doorsLayer || !doorsLayer.objects || !doorsLayer.objects.length) {
      console.warn("Doors object layer not found or empty");
      return;
    }

    doorsLayer.objects.forEach((obj, index) => {
      const to =
        getTiledProperty(obj, "to") ||
        getTiledProperty(obj, "url") ||
        obj.name ||
        "/archive/works/ㄱㄴㄷ/";

      const w = Math.max(1, obj.width || 32);
      const h = Math.max(1, obj.height || 32);
      const x = obj.x + w / 2;
      const y = obj.y + h / 2;

      const zone = scene.add.rectangle(x, y, w, h, 0x00ff00, 0);
      zone.setOrigin(0.5, 0.5);
      zone.setVisible(false);
      zone.setDepth(-998);

      scene.physics.add.existing(zone, true);
      zone.body.setSize(w, h);
      zone.body.updateFromGameObject();

      scene.physics.add.overlap(player, zone, () => {
        if (isChangingPage) return;
        isChangingPage = true;
        console.log("GO TO:", to);
        location.href = to;
      });

      doorZones.push(zone);

      console.log("Door link ready:", {
        index,
        name: obj.name,
        to
      });
    });

    console.log("Door zones created:", doorZones.length);
  }

  function update() {
    if (failed || !player || !cursors) return;

    let vx = 0;
    let vy = 0;

    if (pressed("left") || cursors.left.isDown || cursors.left2.isDown) vx -= 1;
    if (pressed("right") || cursors.right.isDown || cursors.right2.isDown) vx += 1;
    if (pressed("up") || cursors.up.isDown || cursors.up2.isDown) vy -= 1;
    if (pressed("down") || cursors.down.isDown || cursors.down2.isDown) vy += 1;

    if (vx !== 0 || vy !== 0) {
      const len = Math.hypot(vx, vy);
      vx /= len;
      vy /= len;
    }

player.body.setVelocity(vx * PLAYER_SPEED, vy * PLAYER_SPEED);

if (vy > 0) {
  setPlayerDirection("front");
} else if (vy < 0) {
  setPlayerDirection("back");
} else if (vx > 0) {
  setPlayerDirection("right");
} else if (vx < 0) {
  setPlayerDirection("left");
}

player.setDepth(player.y + 4000);
  }

  function setPlayerDirection(direction) {
    if (!player || direction === lastDirection) return;

    lastDirection = direction;

    if (direction === "front") {
      player.setTexture("playerFront");
      player.setFlipX(false);
    }

    if (direction === "back") {
      player.setTexture("playerBack");
      player.setFlipX(false);
    }

    if (direction === "right") {
      player.setTexture("playerSide");
      player.setFlipX(false);
    }

    if (direction === "left") {
      player.setTexture("playerSide");
      player.setFlipX(true);
    }
  }

  function getNonEmptyTileBounds(map) {
    const tw = map.tileWidth;
    const th = map.tileHeight;

    let minTX = Infinity;
    let minTY = Infinity;
    let maxTX = -Infinity;
    let maxTY = -Infinity;
    let found = false;

    for (const layer of map.layers || []) {
      const data = layer && layer.data ? layer.data : null;
      if (!data) continue;

      for (let y = 0; y < data.length; y++) {
        const row = data[y];
        if (!row) continue;

        for (let x = 0; x < row.length; x++) {
          const tile = row[x];
          if (tile && tile.index > 0) {
            found = true;
            if (x < minTX) minTX = x;
            if (y < minTY) minTY = y;
            if (x > maxTX) maxTX = x;
            if (y > maxTY) maxTY = y;
          }
        }
      }
    }

    if (!found) return null;

    return {
      minX: minTX * tw,
      minY: minTY * th,
      maxX: (maxTX + 1) * tw,
      maxY: (maxTY + 1) * th
    };
  }
})();