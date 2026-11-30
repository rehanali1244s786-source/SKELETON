// cr: haimiya md saca
// Plugin Haimiya MD (owner/block.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/owner/block.js'), { category: 'owner', name: 'owner-block' })
