# PlanetXP
SIH 2025 Project
A pixel-art 2D adventure game engine built in vanilla JavaScript using HTML5 Canvas. Build, customize, and expand your own retro-style RPGs and interactive quiz adventures—direct in the browser.
Features

    Large Tilemap Support: Load and render multi-layer maps exported from Tiled (and similar editors), using JSON format.

    Animated Player Sprite: Single sprite sheet for all directions (up/down/left/right) and frames, with seamless animation.

    Camera & Zoom: Smooth, player-following camera with mouse wheel zoom for both gameplay and exploration.

    Responsive Controls: Arrow keys for movement, with customizable speed.

    Quiz/Dialogue Engine: Interactive in-game quizzes appear on certain tiles, with support for retries, a 3-life system, and "game over" handling.

    Audio Effects: Walking sound effects (25% volume), background music support, and simple sound integration.

    Tile-based Events: Open new pages or trigger events when reaching specific tiles—perfect for puzzles, level exits, or information screens.

    Fully Customizable: Easy to update maps, sprites, questions, tile actions, and more.

Inner Project Structure
/assets/        # Spritesheets, tiles, sounds, backgrounds
canvas.html     # Main game view, houses the canvas element
home.html       # Home/start screen (optional)
Q1.html         # Example quiz/choice popup (customize as needed)
game.js         # Game engine: logic, rendering, input, camera
FINAL.js        # Main level map data (JSON from Tiled export)
start-room.js   # Alternate/first room (JSON from Tiled export)
...

Getting Started

    Clone the repository

    Make sure your assets (tilesets, sprite sheets) are placed in the /assets directory as expected.

    Open canvas.html in your browser to start the game.

    (For quizzes) Edit or add HTML quiz files like Q1.html as needed.

    Edit game.js, FINAL.js, and map/quiz files to expand your world and logic.

How To Customize

    Change the player sprite: Swap out your sprite sheet and adjust frameWidth, frameHeight, and sprite sheet logic in game.js.

    Edit map layouts using Tiled, then export as JSON and update FINAL.js.

    Add new in-game events (like loading quiz pages) by checking the player’s tile in the update loop.
