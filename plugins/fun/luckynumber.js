// cr: haimiya md saca
// fun/luckynumber — satu file: metadata + kode fitur (gabungan dari engine5/plugins/fun/luckynumber.js)
const __hm = require("../../lib/adapter/e5.js")
const __meta = {
  "name": "luckynumber",
  "command": [
    "luckynumber",
    "angkehoki"
  ],
  "category": "fun",
  "desc": "Fitur luckynumber",
  "usage": ".luckynumber",
  "limit": true
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __hm.plugin("fun/luckynumber", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/luckynumber.js'
  const __hmExports = {};
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  
  const handler = async (m, { sock }) => {
  	await sock.sendMessage(m.chat, { react: { text: '🍀', key: m.key } }).catch(() => null);
  
  	const number = randInt(1, 99);
  	const text = `🍀 *ANGKA KEBERUNTUNGAN HARI INI* 🍀\n\n` +
  		`🎯 Angka Hoki: *${number}*\n\n` +
  		`Semoga harimu penuh keberuntungan!\n\n` +
  		`© ${global.namaBot}`;
  
  	return sock.sendMessage(m.chat, { text }, { quoted: m });
  };
  
  handler.help = ['luckynumber'];
  handler.tags = ['fun'];
  handler.command = ['luckynumber', 'angkehoki'];
  handler.limit = true
  
  const __hmDefault = handler;
  Object.defineProperty(__hmExports, "default", { enumerable: true, get: () => __hmDefault });
  return __hmExports
})
