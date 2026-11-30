// cr: haimiya md saca
// fun/respon — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/respon.js)
const __hm = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "autohaimiya",
  "command": [
    "autohaimiya"
  ],
  "category": "fun",
  "desc": "Auto respon jika ada yang menyebut Haimiya MD",
  "usage": ".autohaimiya on/off",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __hm.plugin("fun/respon", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/respon.js'
  const __hmExports = {};
  const pluginConfig = {
      name: "autohaimiya",
      alias: [],
      category: "fun",
      description: "Auto respon jika ada yang menyebut Haimiya MD",
      usage: ".autohaimiya on/off",
      example: ".autohaimiya on",
      cooldown: 3
  }
  
  // global agar tidak reset saat hot reload
  if (!global.autoHaimiya) global.autoHaimiya = false
  
  async function handler(m) {
  
      const text = (m.text || "").toLowerCase()
      const args = text.split(" ")[1]
  
      if (!args) {
          return m.reply(
  `╭─〔 ❤️ Haimiya MD AUTO RESPON 〕
  │
  │ 📌 Perintah:
  │ • .autohaimiya on
  │ • .autohaimiya off
  │
  │ Haimiya MD akan otomatis
  │ merespon jika namanya disebut.
  │
  ╰────────────`
          )
      }
  
      if (args === "on") {
          global.autoHaimiya = true
  
          return m.reply(
  `╭─〔 ❤️ Haimiya MD 〕
  │
  │ Ara ara~
  │ Auto respon sekarang *AKTIF*
  │
  │ Panggil aku kapan saja
  │ Darling~
  │
  ╰────────────`
          )
      }
  
      if (args === "off") {
          global.autoHaimiya = false
  
          return m.reply(
  `╭─〔 Haimiya MD 〕
  │
  │ Hmph!
  │ Auto respon dimatikan.
  │
  │ Sampai jumpa Darling~
  │
  ╰────────────`
          )
      }
  
  }
  
  async function before(m, { sock }) {
  
      if (!global.autoHaimiya) return
  
      const text = (m.text || "").toLowerCase()
  
      const trigger = [
  
          "Haimiya MD",
          "Haimiya MD",
          "02",
          "Haimiya MD",
          "zero2",
          "Haimiya MD ai",
          "Haimiya MD ai",
          "bot Haimiya MD",
          "Haimiya MD bot",
          "02 ai",
          "darling Haimiya MD",
          "haimiyaoo",
          "Haimiyaoo",
          "02 darling",
          "Haimiya MD chan",
          "haimiya-chan"
  
      ]
  
      if (!trigger.some(v => text.includes(v))) return
  
      const name = m.pushName || "Darling"
  
      const respon = [
  
  `╭─〔 ❤️ Haimiya MD 〕
  │
  │ Ara ara~
  │ ${name} memanggilku?
  │
  │ Ada yang bisa
  │ Haimiya MD bantu?
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Fufu~
  │ Aku mendengar
  │ namaku disebut.
  │
  │ Halo ${name}.
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Eh?
  │ ${name} kangen aku ya?
  │
  │ Darling lucu~
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Ara ara~
  │ Jangan panggil aku
  │ sembarangan.
  │
  │ ...tapi kalau kamu
  │ boleh ${name}.
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Hmph!
  │ Siapa yang memanggil
  │ Haimiya MD?
  │
  │ Oh ternyata kamu~
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Darling ${name}~
  │ Kamu memanggilku?
  │
  │ Aku datang ❤️
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Fufu~
  │ Aku merasa
  │ seseorang menyebutku.
  │
  │ Hai ${name}.
  │
  ╰────────────`,
  
  `╭─〔 Haimiya MD 〕
  │
  │ Eh ${name}!
  │ Kamu memanggil
  │ Haimiya MD?
  │
  │ Aku disini~
  │
  ╰────────────`
  
  ]
  
      const random = respon[Math.floor(Math.random() * respon.length)]
  
      await sock.sendMessage(m.chat, { text: random }, { quoted: m })
  
  }
  
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  Object.defineProperty(__hmExports, "before", { enumerable: true, get: () => before });
  return __hmExports
})
