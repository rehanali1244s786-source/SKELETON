// cr: haimiya md saca
// .votepoll — vote POLLING postingan saluran lewat API izzxd (GET /api/whatsapp/votech).
// Beda dengan .votech (API jiyyad, kirim pesan): di sini kamu memilih NOMOR OPSI polling.
// Kunci: global.izzxdkey di settings.js. Owner saja.
'use strict'
const axios = require('axios')

const BASE_URL = 'https://api.izzxd.my.id/api/whatsapp/votech'
const POST_RE = /^https?:\/\/(?:www\.)?whatsapp\.com\/channel\/[\w-]+\/\d+/i

// apa pun (string / object / Error) -> teks yang bisa dibaca, tidak pernah "[object Object]"
function toText(v) {
  if (v == null) return ''
  if (typeof v === 'string') return v.trim()
  if (typeof v === 'number' || typeof v === 'boolean') return String(v)
  if (v instanceof Error) return v.message || String(v)
  if (typeof v === 'object') {
    for (const k of ['message', 'error', 'msg', 'detail', 'reason']) {
      const t = toText(v[k])
      if (t) return t
    }
    try { return JSON.stringify(v).slice(0, 300) } catch { return 'Respon tidak dikenali' }
  }
  return String(v)
}

function errMessage(err) {
  const status = err?.response?.status
  const d = err?.response?.data
  let msg = ''
  if (typeof d === 'string' && d) msg = /<html|<!doctype/i.test(d) ? `Server API mengembalikan halaman error${status ? ` (HTTP ${status})` : ''}` : d.slice(0, 200)
  else if (d) msg = toText(d)
  if (!msg) msg = toText(err?.message) || 'Error tidak dikenali'
  if (status && !msg.includes(String(status))) msg += ` (HTTP ${status})`
  return msg
}

module.exports = {
  name: 'votepoll',
  command: ['votepoll', 'votech2', 'izzvote'],
  category: 'channel',
  emoji: '🗳️',
  desc: 'Vote polling postingan saluran (API izzxd)',
  usage: '<link postingan saluran> <nomor opsi>',
  owner: true,
  selfReact: true,
  run: async ({ prefix, command, text, reply, react }) => {
    const p = prefix || '.'
    const [url, opt] = String(text || '').trim().split(/\s+/)
    if (!url) {
      return reply(`Format:\n${p}${command} <link postingan saluran> <nomor opsi>\n\nContoh:\n${p}${command} https://whatsapp.com/channel/0029Vb9CezRJENxwSHvras1o/100 2`)
    }
    if (!POST_RE.test(url)) return reply('Link harus berupa link *postingan* saluran (ada nomor postingan di belakang).')
    const option = parseInt(opt, 10)
    if (!Number.isInteger(option) || option < 1) return reply(`Nomor opsi polling diperlukan (angka mulai 1).\nContoh: ${p}${command} ${url} 2`)
    const apikey = global.izzxdkey
    if (!apikey) return reply('API key izzxd belum diisi. Isi *global.izzxdkey* di settings.js.')

    const started = Date.now()
    try {
      await react('⏳')
      const res = await axios.get(BASE_URL, { params: { url, option, apikey }, timeout: 30000 })
      const d = res.data
      const ok = typeof d === 'object' && d !== null && (d.status === true || d.success === true || d.status === 200 || d.status === 'success')
      if (!ok) throw new Error(toText(d?.error) || toText(d?.message) || toText(d) || 'Respon API tidak dikenali')
      await react('✅')
      // data bisa ada di d.result / d.data (object) — dipecah jadi baris rapi, bukan JSON mentah
      const r = [d.result, d.data].find((x) => x && typeof x === 'object' && !Array.isArray(x)) || {}
      const note = [d.message, typeof d.result === 'string' ? d.result : ''].map(toText).find(Boolean) || ''
      const lines = [
        `• Opsi  : ${r.option ?? option}`,
        `• Post  : ${r.target || url}`,
        r.responseTime ? `• API   : ${r.responseTime}` : '',
        `• Waktu : ${Date.now() - started}ms`
      ].filter(Boolean)
      return reply(`✅ *Vote Polling Terkirim*\n\n${lines.join('\n')}${note ? `\n\n${note.slice(0, 300)}` : ''}`)
    } catch (e) {
      console.error('[VOTEPOLL]', errMessage(e))
      await react('❌')
      return reply(`❌ Gagal vote polling: ${errMessage(e)}`)
    }
  }
}
