// cr: haimiya md saca
// canvas/fakeovo — satu file: metadata + kode fitur (gabungan dari engine3/plugins/canvas/fakeovo.js)
const __hm = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "fakeovo",
  "command": [
    "fakeovo",
    "fake-ovo"
  ],
  "category": "image",
  "desc": "Membuat canvas fake ovo",
  "usage": ".fake-ovo <nama>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/canvas").split('\\').join('/')
module.exports = __hm.plugin("canvas/fakeovo", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/fakeovo.js'
  const __hmDef = (m) => (m && m.__esModule ? m.default : m);
  const __hmExports = {};
  const axios = __hmDef(require("axios"));
  const te = __hmDef(require("../../lib/ext/src/lib/haimiya-error.js"));
  
  const pluginConfig = {
      name: "fakeovo",
      alias: ["fake-ovo", "fakeovo"],
      category: "canvas",
      description: "Membuat canvas fake ovo",
      usage: ".fake-ovo <nama>",
      example: ".fake-ovo Jokowi",
      isOwner: false,
      isPremium: false,
      isGroup: false,
      isPrivate: false,
      cooldown: 5,
      energi: 2,
      isEnabled: true,
  };
  
  async function handler(m, { sock, text }) {
      if (!text) return m.reply(`Format salah!\n\n> Contoh: .fake-ovo Budi`);
      
      await m.react("🕕");
      try {
          const url = `https://kyzznekoo.zone.id/api/canvas/fake-ovo?q=${encodeURIComponent(text)}`;
          const res = await axios.get(url, {
              responseType: 'arraybuffer',
              headers: {
                  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36",
                  "Content-Type": "application/json"
              }
          });
          await sock.sendMessage(m.chat, { image: Buffer.from(res.data), caption: "✅ Berhasil membuat fake ovo" }, { quoted: m });
          await m.react("✅");
      } catch (e) {
          console.error("[FakeOvo Error]", e);
          await m.react("❌");
          m.reply(te(m.prefix, m.command, m.pushName));
      }
  }
  
  
  
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
