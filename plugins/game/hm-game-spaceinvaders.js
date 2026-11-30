// cr: haimiya md saca
// Plugin Haimiya MD (game/spaceinvaders.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/spaceinvaders.js'), { category: 'game', name: 'game-spaceinvaders' })
