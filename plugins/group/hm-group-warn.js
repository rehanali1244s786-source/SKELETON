// cr: haimiya md saca
// Plugin Haimiya MD (group/warn.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/group/warn.js'), { category: 'group', name: 'group-warn' })
