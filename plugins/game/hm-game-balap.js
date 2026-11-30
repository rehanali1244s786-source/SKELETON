// cr: haimiya md saca
// Plugin Haimiya MD (game/balap.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/balap.js'), { category: 'game', name: 'game-balap' })
