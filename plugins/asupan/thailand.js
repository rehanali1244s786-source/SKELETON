// cr: haimiya md saca
// cecan/thailand — satu file: metadata + kode fitur (gabungan dari engine5/plugins/cecan/thailand.js)
const __hm = require("../../lib/adapter/e5.js")
const __meta = {
  "name": "thailand",
  "command": [
    "thailand"
  ],
  "category": "asupan",
  "desc": "Fitur thailand",
  "usage": ".thailand",
  "limit": true
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/cecan").split('\\').join('/')
module.exports = __hm.plugin("cecan/thailand", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/thailand.js'
  const __hmDef = (m) => (m && m.__esModule ? m.default : m);
  const __hmExports = {};
  const sendCecan = __hmDef(require("../../lib/ext/lib/scrape/cecan.js"));
  
  const handler = async (m, { sock, reply }) => {
  	try {
  		await sendCecan(sock, m, reply, 'Thailand');
  	} catch (e) {
  		console.error('[CECAN THAILAND ERROR]', e);
  		await sock.sendMessage(m.chat, { react: { text: '⚠️', key: m.key } });
  		reply('❌ Gagal mengambil gambar cecan Thailand.');
  	}
  };
  
  handler.help = ['thailand'];
  handler.tags = ['cewerandom'];
  handler.command = ['thailand'];
  handler.limit = true;
  
  const __hmDefault = handler;
  Object.defineProperty(__hmExports, "default", { enumerable: true, get: () => __hmDefault });
  return __hmExports
})
