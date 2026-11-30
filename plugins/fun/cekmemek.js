// cr: haimiya md saca
// fun/cekmemek — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/cekmemek.js)
const __hm = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "cekmemek",
  "command": [
    "cekmemek",
    "cekmmk"
  ],
  "category": "fun",
  "desc": "Imported from Haimiya MD V4.6",
  "usage": "",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 1,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __hm.plugin("fun/cekmemek", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/cekmemek.js'
  const __hmExports = {};
  const FEATURE_CREDIT = "Fitur By: Haimiya MD\nFitur SC Bot Haimiya MD 👑";
  
  
  const pluginConfig = {
    name: "cekmemek",
    alias: ["cekmmk"],
    category: "fun",
    description: "Imported from Haimiya MD V4.6",
    usage: "",
    example: "",
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 3,
    energi: 1,
    isEnabled: true,
  };
  
  async function handler(m, { sock, command, text }) {
      const conn = sock;
  	
      if (!text) return conn.reply(m.chat, '• *Example :* .cekmemek elaina', m)
  	
    conn.reply(m.chat, `
  ╭━━━━°「 *Memeknya ${text}* 」°
  ┃
  ┊• Nama : ${text}
  ┃• Memek : ${pickRandom(['Putih mulus','Hitam','Pink','Pink Mulus','Hitam mulus'])}
  ┊• Jembut : ${pickRandom(['Lebat','Tipis','Gada Jembut', 'Bersih'])}
  ┃• Lobang : ${pickRandom(['Perawan','Ga Perawan','Besar','Sempit'])}
  ╰═┅═━––––––๑
  `.trim(), m)
  }
  
  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)]
  }
  
  
  
  Object.defineProperty(__hmExports, "FEATURE_CREDIT", { enumerable: true, get: () => FEATURE_CREDIT });
  Object.defineProperty(__hmExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__hmExports, "handler", { enumerable: true, get: () => handler });
  return __hmExports
})
