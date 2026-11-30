// cr: haimiya md saca
// Plugin Haimiya MD (game/brickbreaker.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/brickbreaker.js'), { category: 'game', name: 'game-brickbreaker' })
