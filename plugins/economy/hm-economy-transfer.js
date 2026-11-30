// cr: haimiya md saca
// Plugin Haimiya MD (economy/transfer.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/economy/transfer.js'), { category: 'rpg', name: 'economy-transfer' })
