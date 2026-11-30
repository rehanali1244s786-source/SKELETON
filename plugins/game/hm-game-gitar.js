// cr: haimiya md saca
// Plugin Haimiya MD (game/gitar.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/gitar.js'), { category: 'game', name: 'game-gitar' })
