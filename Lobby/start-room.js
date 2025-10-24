(function (name, data) {
   if (typeof onTileMapLoaded === 'undefined') {
      if (typeof TileMaps === 'undefined') TileMaps = {};
      TileMaps[name] = data;
   } else {
      onTileMapLoaded(name, data);
   }
   if (typeof module === 'object' && module && module.exports) {
      module.exports = data;
   }
})("start-room",
   {
      "compressionlevel": -1,
      "height": 10,
      "infinite": false,
      "layers": [
         {
            "data": [229, 229, 229, 229, 229, 229, 229, 229, 229, 213,
               245, 245, 245, 245, 245, 245, 245, 245, 245, 213,
               261, 261, 261, 261, 261, 261, 261, 261, 261, 213,
               163, 163, 163, 163, 163, 163, 163, 163, 163, 213,
               198, 229, 230, 163, 163, 163, 163, 163, 163, 213,
               214, 246, 246, 163, 163, 163, 163, 163, 163, 213,
               214, 262, 262, 163, 163, 163, 163, 163, 163, 213,
               214, 163, 163, 163, 163, 163, 163, 163, 163, 213,
               214, 163, 163, 163, 163, 163, 163, 163, 163, 213,
               213, 213, 213, 213, 213, 213, 213, 213, 213, 213],
            "height": 10,
            "id": 1,
            "name": "Tile Layer 1",
            "opacity": 1,
            "type": "tilelayer",
            "visible": true,
            "width": 10,
            "x": 0,
            "y": 0
         },
         {
            "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 466, 511, 512, 466, 0, 0, 0,
               0, 0, 0, 482, 0, 0, 482, 824, 824, 0,
               0, 0, 0, 645, 594, 595, 0, 840, 840, 0,
               0, 0, 0, 1094, 610, 611, 1094, 0, 0, 0,
               0, 568, 568, 1094, 1094, 1094, 1094, 0, 0, 0,
               0, 582, 582, 1094, 1094, 1094, 1094, 0, 0, 0,
               0, 0, 661, 0, 0, 0, 0, 0, 0, 0,
               0, 0, 642, 0, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            "height": 10,
            "id": 2,
            "name": "Tile Layer 2",
            "opacity": 1,
            "type": "tilelayer",
            "visible": true,
            "width": 10,
            "x": 0,
            "y": 0
         },
         {
            "data": [0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               1205, 1202, 0, 0, 0, 0, 0, 717, 717, 0,
               0, 0, 0, 0, 0, 0, 0, 697, 1211, 0,
               0, 0, 0, 0, 0, 0, 0, 745, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 734, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 750, 0,
               0, 1206, 0, 0, 0, 0, 0, 0, 1206, 0,
               0, 1222, 0, 0, 0, 0, 0, 0, 1222, 0,
               0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            "height": 10,
            "id": 3,
            "name": "Tile Layer 3",
            "opacity": 1,
            "type": "tilelayer",
            "visible": true,
            "width": 10,
            "x": 0,
            "y": 0
         }],
      "nextlayerid": 4,
      "nextobjectid": 1,
      "orientation": "orthogonal",
      "renderorder": "right-down",
      "tiledversion": "1.11.2",
      "tileheight": 48,
      "tilesets": [
         {
            "columns": 16,
            "firstgid": 1,
            "image": "assets/Inside_A2.png",
            "imageheight": 576,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside1",
            "spacing": 0,
            "tilecount": 192,
            "tileheight": 48,
            "tilewidth": 48
         },
         {
            "columns": 16,
            "firstgid": 193,
            "image": "assets/SF_Inside_A4.png",
            "imageheight": 720,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside2",
            "spacing": 0,
            "tilecount": 240,
            "tileheight": 48,
            "tilewidth": 48
         },
         {
            "columns": 16,
            "firstgid": 433,
            "image": "assets/Inside_B.png",
            "imageheight": 768,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside3",
            "spacing": 0,
            "tilecount": 256,
            "tileheight": 48,
            "tilewidth": 48
         },
         {
            "columns": 16,
            "firstgid": 689,
            "image": "assets/SF_Inside_B.png",
            "imageheight": 768,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside4",
            "spacing": 0,
            "tilecount": 256,
            "tileheight": 48,
            "tilewidth": 48
         },
         {
            "columns": 16,
            "firstgid": 945,
            "image": "assets/Inside_A2.png",
            "imageheight": 576,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside5",
            "spacing": 0,
            "tilecount": 192,
            "tileheight": 48,
            "tilewidth": 48
         },
         {
            "columns": 16,
            "firstgid": 1137,
            "image": "assets/SF_Inside_C.png",
            "imageheight": 768,
            "imagewidth": 768,
            "margin": 0,
            "name": "inside6",
            "spacing": 0,
            "tilecount": 256,
            "tileheight": 48,
            "tilewidth": 48
         }],
      "tilewidth": 48,
      "type": "map",
      "version": "1.10",
      "width": 10
   });