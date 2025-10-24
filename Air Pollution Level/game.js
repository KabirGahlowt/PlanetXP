import { handleDialogueInput } from './dialogueManager.js';
import { updateDialogue, drawDialogue } from './dialogueManager.js';
document.addEventListener('keydown', handleDialogueInput);
// Load FINAL map data (assuming FINAL.js is loaded as TileMaps["FINAL"])
const mapData = TileMaps['FINAL'];

const tileSize = mapData.tilewidth;
const mapWidth = mapData.width;
const mapHeight = mapData.height;

const layer = mapData.layers.find(l => l.type === 'tilelayer' && l.visible);

// Tiles allowed to walk on (notcollide from tileset properties)
const allowedTiles = new Set();
// Uncomment and adapt if you want to fetch walkable tile gids from mapData tilesets
/*
mapData.tilesets.forEach(tileset => {
  if (tileset.tiles) {
    tileset.tiles.forEach(tile => {
      if (tile.properties) {
        tile.properties.forEach(prop => {
          if (prop.name === "notcollide" && prop.value === "true") {
            allowedTiles.add(tileset.firstgid + tile.id);
          }
        });
      }
    });
  }
});
*/

function isAllowedTile(tileGid) {
    if (allowedTiles.size === 0) return tileGid > 0;
    return allowedTiles.has(tileGid);
}

// Load tileset images dynamically
const tilesetImages = {};
let imagesLoaded = 0;
const totalImages = mapData.tilesets.length;

mapData.tilesets.forEach(tileset => {
    const img = new Image();
    img.src = tileset.image.replace(/\\/g, '/');
    img.onload = () => {
        imagesLoaded++;
        if (imagesLoaded === totalImages) {
            startGame();
        }
    };
    tilesetImages[tileset.name] = img;
});

// Helper to find tileset for a gid
function findTileset(tileGid) {
    for (let i = mapData.tilesets.length - 1; i >= 0; i--) {
        const ts = mapData.tilesets[i];
        if (tileGid >= ts.firstgid) return { tileset: ts, index: i };
    }
    return null;
}

// Player sprites and animation setup
const playerSprites = {
    down: new Image(),
    side: new Image(),
    up: new Image()
};
playerSprites.down.src = 'assets/Run_Down-Sheet.png';
playerSprites.side.src = 'assets/Run_right-Sheet.png';
playerSprites.up.src = 'assets/Run_Up-Sheet.png';

// Player object with animation info
let player = {
    x: tileSize * 6.5,
    y: tileSize * 24,
    width: 64,
    height: 64,
    speed: 3,
    direction: 'down',
    frame: 0,
    frameCount: 6,
    frameTimer: 0,
    frameInterval: 100,
    facingLeft: false
};

// Keyboard input state
const keys = {};
document.addEventListener('keydown', e => { keys[e.code] = true; });
document.addEventListener('keyup', e => { keys[e.code] = false; });

// Canvas setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let zoom = 3;
const minZoom = 0.5;
const maxZoom = 3;
const viewportWidth = 960;
const viewportHeight = 540;
canvas.width = viewportWidth;
canvas.height = viewportHeight;

const bgm=new Audio('assets/bgm.mp3');
bgm.volume=0.05;
bgm.loop = true;


// Camera that follows player with zoom
const camera = {
    x: 0,
    y: 0,
    width: viewportWidth / zoom,
    height: viewportHeight / zoom,
    update() {
        this.width = canvas.width / zoom;
        this.height = canvas.height / zoom;
        this.x = player.x + player.width / 2 - this.width / 2;
        this.y = player.y + player.height / 2 - this.height / 2;
        this.x = Math.max(0, Math.min(this.x, mapWidth * tileSize - this.width));
        this.y = Math.max(0, Math.min(this.y, mapHeight * tileSize - this.height));
    }
};

// Zoom control by mouse wheel
canvas.addEventListener('wheel', e => {
    e.preventDefault();
    if (e.deltaY < 0) zoom = Math.min(maxZoom, zoom + 0.1);
    else zoom = Math.max(minZoom, zoom - 0.1);
});

// Resize canvas and update camera
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    camera.width = canvas.width / zoom;
    camera.height = canvas.height / zoom;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Draw the visible map according to camera
function drawMap() {
    const startCol = Math.floor(camera.x / tileSize);
    const endCol = Math.min(mapWidth, Math.ceil((camera.x + camera.width) / tileSize));
    const startRow = Math.floor(camera.y / tileSize);
    const endRow = Math.min(mapHeight, Math.ceil((camera.y + camera.height) / tileSize));

    for (let layerIdx = 0; layerIdx < mapData.layers.length; layerIdx++) {
        const mapLayer = mapData.layers[layerIdx];
        if (mapLayer.type !== "tilelayer" || !mapLayer.visible) continue;

        for (let row = startRow; row < endRow; row++) {
            for (let col = startCol; col < endCol; col++) {
                const i = row * mapWidth + col;
                const tileGid = mapLayer.data[i];
                if (tileGid === 0) continue;

                const tsInfo = findTileset(tileGid);
                if (!tsInfo) continue;

                const ts = tsInfo.tileset;
                const img = tilesetImages[ts.name];
                const tileId = tileGid - ts.firstgid;
                const tilesPerRow = Math.floor(ts.imagewidth / ts.tilewidth);
                const sx = (tileId % tilesPerRow) * ts.tilewidth;
                const sy = Math.floor(tileId / tilesPerRow) * ts.tileheight;

                ctx.drawImage(
                    img,
                    sx, sy, ts.tilewidth, ts.tileheight,
                    (col * tileSize - camera.x) * zoom,
                    (row * tileSize - camera.y) * zoom,
                    tileSize * zoom,
                    tileSize * zoom
                );
            }
        }
    }
}

// Draw animated player sprite with flipping if left
function drawPlayer() {
    let spriteSheet = playerSprites.down;
    if (player.direction === 'up') spriteSheet = playerSprites.up;
    else if (player.direction === 'side') spriteSheet = playerSprites.side;

    const frameX = player.frame * player.width;
    const frameY = 0;

    ctx.save();

    if (player.direction === 'side' && player.facingLeft) {
        ctx.translate((player.x - camera.x) * zoom + player.width * zoom / 2, (player.y - camera.y) * zoom + player.height * zoom / 2);
        ctx.scale(-1, 1);
        ctx.translate(-player.width * zoom / 2, -player.height * zoom / 2);
        ctx.drawImage(spriteSheet, frameX, frameY, player.width, player.height, 0, 0, player.width * zoom, player.height * zoom);
    } else {
        ctx.drawImage(spriteSheet, frameX, frameY, player.width, player.height, (player.x - camera.x) * zoom, (player.y - camera.y) * zoom, player.width * zoom, player.height * zoom);
    }

    ctx.restore();
}

// Collision check helper
function isColliding(x, y, width, height) {
    const startX = Math.floor(x / tileSize);
    const endX = Math.floor((x + width - 1) / tileSize);
    const startY = Math.floor(y / tileSize);
    const endY = Math.floor((y + height - 1) / tileSize);
    if (startX < 0 || endX >= mapWidth || startY < 0 || endY >= mapHeight) return true;
    for (let ty = startY; ty <= endY; ty++) {
        for (let tx = startX; tx <= endX; tx++) {
            const idx = ty * mapWidth + tx;
            const tileGid = layer.data[idx];
            if (!isAllowedTile(tileGid)) return true;
        }
    }
    return false;
}
function logPlayerTilePosition() {
    const playerCol = Math.floor((player.x + player.width / 2) / tileSize);
    const playerRow = Math.floor((player.y + player.height / 2) / tileSize);
    console.log(`Player tile position: row=${playerRow}, col=${playerCol}`);
}

function checkForTileTransition() {
    const playerCol = Math.floor((player.x + player.width / 2) / tileSize);
    const playerRow = Math.floor((player.y + player.height / 2) / tileSize);

    // Example: transition when player reaches tile (10, 5)
    if (playerCol === 51 && playerRow === 9) {
        window.location.href = 'Q1.html'; // URL of the new HTML page
    }
    if (playerCol === 5 && playerRow === 12) {
        window.location.href = 'Q2.html'; // URL of the new HTML page
    }
    if (playerCol === 26 && playerRow === 3) {
        window.location.href = 'Q3.html'; // URL of the new HTML page
    }
}
// Update player position, animation and check collisions
let lastTimestamp = 0;
function updatePlayer(timestamp) {
    if (!lastTimestamp) lastTimestamp = timestamp;
    const deltaTime = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    let newX = player.x;
    let newY = player.y;
    let moved = false;

    if (keys['ArrowUp']) {
        newY -= player.speed;
        player.direction = 'up';
        moved = true;
    }
    if (keys['ArrowDown']) {
        newY += player.speed;
        player.direction = 'down';
        moved = true;
    }
    if (keys['ArrowLeft']) {
        newX -= player.speed;
        player.direction = 'side';
        player.facingLeft = true;
        moved = true;
    }
    if (keys['ArrowRight']) {
        newX += player.speed;
        player.direction = 'side';
        player.facingLeft = false;
        moved = true;
    }

    // Uncomment to enable collision check
    // if (!isColliding(newX, newY, player.width, player.height)) {
    player.x = newX;
    player.y = newY;
    // }

    if (moved) {
        player.frameTimer += deltaTime;
        if (player.frameTimer > player.frameInterval) {
            player.frame = (player.frame + 1) % player.frameCount;
            player.frameTimer = 0;
        }
    } else {
        player.frame = 0;
        player.frameTimer = 0;
    }
    checkForTileTransition();
    //logPlayerTilePosition();
}

// Main game loop
function gameLoop(timestamp = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    camera.update();
    drawMap();
    updatePlayer(timestamp);
    drawPlayer();
    updateDialogue(player, tileSize);
    drawDialogue(ctx, canvas);
    bgm.play();
    requestAnimationFrame(gameLoop);
}

// Start game after tileset images have loaded
function startGame() {
    requestAnimationFrame(gameLoop);
}

