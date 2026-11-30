// cr: haimiya md saca
// fun/simi2 — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/simi2.js)
const __hm = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "simi2",
  "command": [
    "simi2",
    "simisimi2"
  ],
  "category": "fun",
  "desc": "Simi chat variant dari Haimiya MD.",
  "usage": ".simi2 <teks>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 5,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __hm.plugin("fun/simi2", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/simi2.js'
  const __hmDef = (m) => (m && m.__esModule ? m.default : m);
  const __hmExports = {};
  const FEATURE_CREDIT = "Fitur By: Haimiya MD\nFitur SC Bot Haimiya MD 👑";
  
  
  const fetch = __hmDef(require("node-fetch"));
  
  let handler = async (m, { sock, text, prefix, command }) => {
      if (!text) throw `Contoh: ${prefix + command} halo`
      try {
          let res = await fetch(`https://api.nexray.web.id/ai/simisimi?text=${encodeURIComponent(text)}`)
          let json = await res.json()
          if (json.status) {
              await sock.sendMessage(m.chat, { text: json.result }, { quoted: m })
          } else {
              throw 'Gagal mendapatkan respon dari Simi.'
          }
      } catch (e) {
          throw 'Terjadi kesalahan sistem.'
      }
  }
  const pluginConfig = {
    name: 'simi2',
    alias: ['simisimi2'],
    category: 'fun',
    description: 'Simi chat variant dari Haimiya MD.',
    usage: '.simi2 <teks>',
    example: '.simi2 <teks>',
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 5,
    energi: 1,
    isEnabled: true,
  };
  
  
  
  Object.defineProperty(__hmExports, "FEATURE_CREDIT", { enumerable: true, get: () => FEATURE_CREDIT });
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
