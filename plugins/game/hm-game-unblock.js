// cr: haimiya md saca
// Plugin Haimiya MD (game/unblock.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/game/unblock.js'), { category: 'game', name: 'game-unblock' })
