// cr: haimiya md saca
// Plugin Haimiya MD (channel/swch.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/channel/swch.js'), { category: 'channel', name: 'channel-swch' })
