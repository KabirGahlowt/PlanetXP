// dialogueManager.js
import { dialogues } from './dialogues.js';

let currentDialogue = null;

// Update dialogue state based on player position
export function updateDialogue(player, tileSize) {
    const nearby = dialogues.find(d => {
        const dx = player.x / tileSize - d.x;
        const dy = player.y / tileSize - d.y;
        return Math.abs(dx) < 1 && Math.abs(dy) < 1;
    });
    if (nearby && !currentDialogue) {
        currentDialogue = nearby;
    }
}

// Draw pixelated dialogue box with pixel font and word wrap
function drawPixelatedDialogueBox(ctx, x, y, width, height) {
    const borderColor = 'white';
    const backgroundColor = 'black';

    // Draw background rectangle
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(x, y, width, height);

    // Draw thick pixelated border
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 3;
    ctx.strokeRect(x + 1.5, y + 1.5, width - 3, height - 3);
}

function drawPixelatedDialogue(ctx, text, canvasWidth, canvasHeight) {
    const padding = 10;
    const boxWidth = canvasWidth * 0.6;
    const boxHeight = 60;
    const x = (canvasWidth - boxWidth) / 2;
    const y = canvasHeight - boxHeight - 20;

    drawPixelatedDialogueBox(ctx, x, y, boxWidth, boxHeight);

    ctx.fillStyle = 'white';
    ctx.font = '16px "Press Start 2P", monospace';
    ctx.textBaseline = 'top';

    const lineHeight = 18;
    const words = text.split(' ');
    let line = '';
    let lineNumber = 0;

    for (let i = 0; i < words.length; i++) {
        const testLine = line + words[i] + ' ';
        const metrics = ctx.measureText(testLine);
        if (metrics.width > boxWidth - 2 * padding && i > 0) {
            ctx.fillText(line, x + padding, y + padding + lineNumber * lineHeight);
            line = words[i] + ' ';
            lineNumber++;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line, x + padding, y + padding + lineNumber * lineHeight);
}

// Exported function to draw the current dialogue if any
export function drawDialogue(ctx, canvas) {
    if (!currentDialogue) return;
    drawPixelatedDialogue(ctx, currentDialogue.text, canvas.width, canvas.height);
}

// Handle input to dismiss dialogue
export function handleDialogueInput(e) {
    if (e.code === 'Space' && currentDialogue) {
        currentDialogue = null;
    }
}
