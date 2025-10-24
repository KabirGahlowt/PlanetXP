// Assumes start-room.js and dialogueManager.js are loaded before this script

// Load map data from start-room.js
import { handleDialogueInput } from './dialogueManager.js';
import { updateDialogue, drawDialogue } from './dialogueManager.js';
document.addEventListener('keydown', handleDialogueInput);

const mapData = TileMaps['start-room'];

const tileSize = mapData.tilewidth;
const mapWidth = mapData.width;
const mapHeight = mapData.height;

const layer = mapData.layers.find(l => l.type === 'tilelayer' && l.visible);

// Tiles the player is allowed to walk on (if any tile properties are set for collision)
const allowedTiles = new Set();
// If start-room.js uses `notcollide` like in smoke.js, fetch those, otherwise allow all non-zero tiles
// mapData.tilesets.forEach(tileset => {
//     if (tileset.tiles) {
//         tileset.tiles.forEach(tile => {
//             if (tile.properties) {
//                 tile.properties.forEach(prop => {
//                     if (prop.name === "notcollide" && prop.value === "true") {
//                         allowedTiles.add(tileset.firstgid + tile.id);
//                     }
//                 });
//             }
//         });
//     }
// });
// If allowedTiles is empty, default to all non-zero tiles
function isAllowedTile(tileGid) {
    if (allowedTiles.size === 0) return tileGid > 0;
    return allowedTiles.has(tileGid);
}

// Load all tileset images
const tilesetImages = mapData.tilesets.map(ts => {
    const img = new Image();
    img.src = ts.image;
    return img;
});

// Helper to find which tileset a tileGid belongs to
function findTileset(tileGid) {
    for (let i = mapData.tilesets.length - 1; i >= 0; i--) {
        const ts = mapData.tilesets[i];
        if (tileGid >= ts.firstgid) {
            return { tileset: ts, index: i };
        }
    }
    return null;
}

// Player sprites for animation
const playerSprites = {
    down: new Image(),
    side: new Image(),
    up: new Image()
};

// Provide your sprite sheet paths here
playerSprites.down.src = 'assets/Run_Down-Sheet.png';
playerSprites.side.src = 'assets/Run_right-Sheet.png';
playerSprites.up.src = 'assets/Run_Up-Sheet.png';

// Player setup with animation properties
let player = {
    x: tileSize * 2,
    y: tileSize * 2,
    width: 64, // sprite frame width
    height: 64, // sprite frame height
    speed: 2,
    direction: 'down',
    frame: 0,
    frameCount: 6,          // number of animation frames in sprite sheet
    frameTimer: 0,
    frameInterval: 100,     // milliseconds between frames
    facingLeft: false
};

// Keyboard input
let keys = {};
document.addEventListener('keydown', e => { keys[e.code] = true; });
document.addEventListener('keyup', e => { keys[e.code] = false; });

// Collision check function (adjust or enable as needed)
function isColliding(x, y, width, height) {
    const startX = Math.floor(x / tileSize);
    const endX = Math.floor((x + width - 1) / tileSize);
    const startY = Math.floor(y / tileSize);
    const endY = Math.floor((y + height - 1) / tileSize);
    if (
        startX < 0 || endX >= mapWidth ||
        startY < 0 || endY >= mapHeight
    ) return true;
    for (let ty = startY; ty <= endY; ty++) {
        for (let tx = startX; tx <= endX; tx++) {
            const idx = ty * mapWidth + tx;
            const tileGid = layer.data[idx];
            if (!isAllowedTile(tileGid)) return true;
        }
    }
    return false;
}

function checkForTileTransition() {
    const playerCol = Math.floor((player.x + player.width / 2) / tileSize);
    const playerRow = Math.floor((player.y + player.height / 2) / tileSize);

    // Example: transition when player reaches tile (10, 5)
    if (playerCol === 7 && playerRow === 3) {
        window.location.href = 'new-page.html'; // URL of the new HTML page
    }
}

function logPlayerTilePosition() {
    const playerCol = Math.floor((player.x + player.width / 2) / tileSize);
    const playerRow = Math.floor((player.y + player.height / 2) / tileSize);
    console.log(`Player tile position: row=${playerRow}, col=${playerCol}`);
}

const bgm=new Audio('assets/lobby bgm.mp3');
bgm.volume=0.05;
bgm.loop = true;


const walkSound = new Audio('assets/walking sound.mp3');
walkSound.loop = true; // Loop so sound continues while moving

let isWalkingSoundPlaying = false;
walkSound.volume = 0.10;

function updatePlayer(deltaTime) {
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


    // You can enable collision check here if desired
    // if (!isColliding(newX, newY, player.width, player.height)) {
    player.x = newX;
    player.y = newY;
    // }
    //walking sound
    // if (moved) {
    //     if (!isWalkingSoundPlaying) {
    //         walkSound.play();
    //         isWalkingSoundPlaying = true;
    //     }
    // } else {
    //     if (isWalkingSoundPlaying) {
    //         walkSound.pause();
    //         // Optionally reset to start so it restarts properly on next play
    //         walkSound.currentTime = 0;
    //         isWalkingSoundPlaying = false;
    //     }
    // }


    // Animation frame update
    if (moved) {
        player.frameTimer += deltaTime;
        if (player.frameTimer > player.frameInterval) {
            player.frame = (player.frame + 1) % player.frameCount;
            player.frameTimer = 0;
        }
    } else {
        player.frame = 0; // Reset to idle frame
        player.frameTimer = 0;
    }
    //logPlayerTilePosition();
    checkForTileTransition();
}

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let zoom = 4;
const viewportWidth = 960;
const viewportHeight = 540;
canvas.width = viewportWidth;
canvas.height = viewportHeight;
const minZoom = 0.5;
const maxZoom = 3;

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

// Zoom control (mouse wheel)
canvas.addEventListener('wheel', e => {
    e.preventDefault();
    if (e.deltaY < 0) {
        zoom = Math.min(maxZoom, zoom + 0.1);
    } else {
        zoom = Math.max(minZoom, zoom - 0.1);
    }
});

// Resize canvas and update camera viewport
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    camera.width = canvas.width / zoom;
    camera.height = canvas.height / zoom;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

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
                const tilesetInfo = findTileset(tileGid);
                if (!tilesetInfo) continue;
                const ts = tilesetInfo.tileset;
                const ti = tilesetInfo.index;
                const tileId = tileGid - ts.firstgid;
                const img = tilesetImages[ti];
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

function drawPlayer() {
    let spriteSheet = playerSprites.down;
    if (player.direction === 'up') spriteSheet = playerSprites.up;
    else if (player.direction === 'side') spriteSheet = playerSprites.side;

    let frameX = player.frame * player.width;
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

let lastTimestamp = 0;



function gameLoop(timestamp = 0) {
    let deltaTime = timestamp - lastTimestamp;
    lastTimestamp = timestamp;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    camera.update();
    drawMap();
    updatePlayer(deltaTime);
    drawPlayer();
    updateDialogue(player, tileSize);
    drawDialogue(ctx, canvas);
    bgm.play();
    requestAnimationFrame(gameLoop);
}


let imagesToLoad = tilesetImages.length + 3;  // include playerSprites images

function onImageLoad() {
    imagesToLoad--;
    if (imagesToLoad === 0) {
        gameLoop();
    }
}

// Attach onload handlers for tileset images
tilesetImages.forEach(img => img.onload = onImageLoad);

// Attach onload handlers for player sprites
playerSprites.down.onload = onImageLoad;
playerSprites.side.onload = onImageLoad;
playerSprites.up.onload = onImageLoad;
