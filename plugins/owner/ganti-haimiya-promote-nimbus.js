// cr: haimiya md saca
// owner/ganti-haimiya-promote — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-haimiya-promote.js)
const __hm = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "ganti-haimiya-promote.jpg",
  "command": [
    "ganti-haimiya-promote.jpg",
    "gantihaimiyapromote",
    "sethaimiyapromote",
    "gantihaimiyapromote",
    "sethaimiyapromote"
  ],
  "category": "owner",
  "desc": "Ganti gambar haimiya-promote.jpg",
  "usage": ".ganti-haimiya-promote.jpg (reply/kirim gambar)",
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
module.exports = __hm.plugin("owner/ganti-haimiya-promote", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-haimiya-promote.js'
  const __hmDef = (m) => (m && m.__esModule ? m.default : m);
  const __hmExports = {};
  const fs = __hmDef(require("fs"));
  const path = __hmDef(require("path"));
  const te = __hmDef(require("../../lib/ext/src/lib/haimiya-error.js"));
  const { updateAssetUrl } = require("../../lib/ext/src/lib/haimiya-uploader.js");
  const pluginConfig = {
      name: 'ganti-haimiya-promote.jpg',
      alias: ['gantihaimiyapromote', 'sethaimiyapromote'],
      category: 'owner',
      description: 'Ganti gambar haimiya-promote.jpg',
      usage: '.ganti-haimiya-promote.jpg (reply/kirim gambar)',
      example: '.ganti-haimiya-promote.jpg',
      isOwner: true,
      isPremium: false,
      isGroup: false,
      isPrivate: false,
      cooldown: 5,
      energi: 0,
      isEnabled: true
  }
  
  async function handler(m, { sock }) {
      const isImage = m.isImage || (m.quoted && m.quoted.type === 'imageMessage')
      if (!isImage) return m.reply(`🖼️ *ɢᴀɴᴛɪ HAIMIYA-PROMOTE.JPG*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/haimiya-promote.jpg`)
      try {
          let buffer = m.quoted && m.quoted.isMedia ? await m.quoted.download() : await m.download()
          if (!buffer) return m.reply('❌ Gagal mendownload gambar')
          await m.reply(`⏳ Sedang mengupload gambar...`)
          try {
              const newUrl = await updateAssetUrl('haimiya-promote', buffer, 'haimiya-promote.jpg')
              m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar haimiya-promote.jpg telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
          } catch (e) {
              m.reply(`❌ Gagal mengupload gambar: ${e.message}`)
          }
      } catch (error) {
          await m.reply(te(m.prefix, m.command, m.pushName))
      }
  }
  
  
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
