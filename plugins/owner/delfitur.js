// cr: haimiya md saca
const pm = require('../../lib/pluginmgr')

module.exports = {
  name: 'delfitur',
  command: ['delfitur', 'delplugin', 'hapusfitur'],
  category: 'owner',
  desc: 'Hapus plugin berdasarkan perintahnya (dicadangkan dulu)',
  usage: '<perintah>',
  owner: true,
  run: async (ctx) => {
    try {
      return await runDel(ctx)
    } catch (e) {
      console.log('[DELFITUR] error:', e && e.stack || e)
      return ctx.reply(`❌ Gagal menghapus fitur: ${String(e && e.message || e).slice(0, 200)}`)
    }
  }
}

async function runDel({ args, prefix, plugins, reloadPlugins, reply }) {
  const q = String((args && args[0]) || '').toLowerCase().replace(/^[./!#]/, '')
  if (!q) return reply(`Format: ${prefix}delfitur <perintah>\nContoh: ${prefix}delfitur halo`)
  const list = Array.isArray(plugins) ? plugins : []
  const plugin = list.find((p) => pm.commandsOf(p).includes(q) || String(p.name).toLowerCase() === q)
  if (!plugin) return reply(`Tidak ada plugin dengan perintah/nama "${q}".\nCek daftar dengan ${prefix}menu, lalu pakai nama perintah persis (tanpa spasi).`)
  if (!plugin.__file) return reply(`Plugin "${q}" tidak bisa dihapus lewat chat (file asalnya tidak tercatat).`)
  const r = pm.remove({ plugin, reload: reloadPlugins })
  if (r.error) return reply(`❌ ${r.error}`)
  const warn = r.warn ? `\n⚠️ ${r.warn}` : ''
  await reply(`🗑️ Dihapus: plugins/${r.file}\nCadangan: database/plugin-backup/${r.backup}\nPulihkan dengan ${prefix}addfitur (kirim file cadangan).${warn}`)
}
