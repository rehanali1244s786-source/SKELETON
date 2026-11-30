// cr: haimiya md saca
// Plugin Haimiya MD (economy/saldo.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/economy/saldo.js'), { category: 'rpg', name: 'economy-saldo' })
