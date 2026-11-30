// cr: haimiya md saca
// Plugin Haimiya MD (owner/reseller.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/owner/reseller.js'), { category: 'owner', name: 'owner-reseller' })
