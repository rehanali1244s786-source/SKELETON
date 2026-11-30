// cr: haimiya md saca
// owner/ganti-haimiya-mp4 — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-haimiya-mp4.js)
const __hm = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "ganti-haimiya.mp4",
  "command": [
    "ganti-haimiya.mp4",
    "gantihaimiyavideo",
    "sethaimiyavideo",
    "gantihaimiyavideo",
    "sethaimiyavideo"
  ],
  "category": "owner",
  "desc": "Ganti video Haimiya MD.mp4",
  "usage": ".ganti-haimiya.mp4 (reply/kirim video)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/owner").split('\\').join('/')
module.exports = __hm.plugin("owner/ganti-haimiya-mp4", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-haimiya-mp4.js'
  const __hmDef = (m) => (m && m.__esModule ? m.default : m);
  const __hmExports = {};
  const fs = __hmDef(require("fs"));
  const path = __hmDef(require("path"));
  const te = __hmDef(require("../../lib/ext/src/lib/haimiya-error.js"));
  const { updateAssetUrl } = require("../../lib/ext/src/lib/haimiya-uploader.js");
  const pluginConfig = {
      name: 'ganti-haimiya.mp4',
      alias: ['gantihaimiyavideo', 'sethaimiyavideo'],
      category: 'owner',
      description: 'Ganti video Haimiya MD.mp4',
      usage: '.ganti-haimiya.mp4 (reply/kirim video)',
      example: '.ganti-haimiya.mp4',
      isOwner: true,
      isPremium: false,
      isGroup: false,
      isPrivate: false,
      cooldown: 5,
      energi: 0,
      isEnabled: true
  }
  
  async function handler(m, { sock }) {
      const isVideo = m.type === 'videoMessage' || (m.quoted && m.quoted.type === 'videoMessage')
      
      if (!isVideo) {
          return m.reply(`🎬 *ɢᴀɴᴛɪ Haimiya MD.ᴍᴘ4*\n\n> Kirim/reply video untuk mengganti\n> File: assets/video/haimiya.mp4`)
      }
      
      try {
          let buffer
          if (m.quoted && m.quoted.isMedia) {
              buffer = await m.quoted.download()
          } else if (m.isMedia) {
              buffer = await m.download()
          }
          
          if (!buffer) {
              return m.reply(`❌ Gagal mendownload video`)
          }
          
          await m.reply(`⏳ Sedang mengupload gambar...`)
          try {
              const newUrl = await updateAssetUrl('haimiya-mp4', buffer, 'Haimiya MD.mp4')
              m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> File Haimiya MD.mp4 telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
          } catch (e) {
              m.reply(`❌ Gagal mengupload file: ${e.message}`)
          }
      } catch (error) {
          await m.reply(te(m.prefix, m.command, m.pushName))
      }
  }
  
  
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
