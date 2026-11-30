// cr: haimiya md saca
// Plugin Haimiya MD (economy/bank.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/economy/bank.js'), { category: 'rpg', name: 'economy-bank' })
