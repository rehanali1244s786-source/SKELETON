// cr: haimiya md saca
// Plugin Haimiya MD (game/pianolive.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/pianolive.js'), { category: 'game', name: 'game-pianolive' })
