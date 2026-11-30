// cr: haimiya md saca
// Plugin Haimiya MD (economy/toko.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/economy/toko.js'), { category: 'rpg', name: 'economy-toko' })
