// cr: haimiya md saca
// Plugin Haimiya MD (downloader/play2.js) — dijalankan lewat lib/haimiya-bridge.js
module.exports = require('../../lib/haimiya-bridge.js').bridge(require('../../lib/haimiya/plugins/downloader/play2.js'), { category: 'downloader', name: 'downloader-play2' })
