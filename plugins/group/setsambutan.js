// cr: haimiya md saca
// .setsambutan — atur pesan sambutan owner (Auto Sambut) di grup ini. Teks boleh beberapa baris.
const { getDatabase } = require('../../lib/ext/src/lib/haimiya-database.js')

const DEFAULT = 'Halo {user}! Selamat datang kembali 🙇‍♂️'
const UNITS = { s: 1e3, m: 6e4, h: 36e5, d: 864e5, w: 6048e5 }
const parseTime = (s) => {
  const m = String(s || '').match(/^([\d.]+)\s*([smhdw])/i)
  return m ? parseFloat(m[1]) * UNITS[m[2].toLowerCase()] : null
}
const fmt = (ms) => (ms < 6e4 ? `${ms / 1e3} detik` : ms < 36e5 ? `${ms / 6e4} menit` : ms < 864e5 ? `${ms / 36e5} jam` : `${ms / 864e5} hari`)

module.exports = {
  name: 'setsambutan',
  command: ['setsambutan', 'setsambut'],
  category: 'group',
  desc: 'Atur pesan sambutan owner (Auto Sambut) di grup ini',
  usage: '<teks> | on | off | tes | reset | delay <2h>',
  owner: true,
  group: true,
  run: async ({ from, body, prefix, reply, sock, msg }) => {
    const db = getDatabase()
    const g = db.getGroup(from) || {}
    const cfg = g.autoSambut || { enabled: false, delayMs: 2 * 60 * 60 * 1000, pesanList: [DEFAULT], lastChats: {} }
    if (!Array.isArray(cfg.pesanList) || !cfg.pesanList.length) cfg.pesanList = [DEFAULT]
    const save = () => { db.setGroup(from, { autoSambut: cfg }); if (db.save) db.save() }

    const raw = String(body || '').replace(/^\S+\s*/, '').trim() // pertahankan baris baru
    const sub = raw.split(/\s+/)[0].toLowerCase()

    if (!raw) {
      return reply(
        `*SET SAMBUTAN*\nStatus: *${cfg.enabled ? 'aktif' : 'mati'}* • Idle: *${fmt(cfg.delayMs || 72e5)}*\nPesan saat ini:\n${cfg.pesanList.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\n` +
          `${prefix}setsambutan <teks> — ganti pesan & aktifkan (boleh beberapa baris)\n${prefix}setsambutan on | off\n${prefix}setsambutan delay 2h\n${prefix}setsambutan tes\n${prefix}setsambutan reset\n\n_Placeholder: {user} = mention owner, {name} = nama owner_`
      )
    }
    if (sub === 'on' || sub === 'off') { cfg.enabled = sub === 'on'; save(); return reply(`✅ Auto sambut ${cfg.enabled ? 'diaktifkan' : 'dimatikan'} di grup ini.`) }
    if (sub === 'reset') { cfg.pesanList = [DEFAULT]; save(); return reply('♻️ Pesan sambutan dikembalikan ke bawaan.') }
    if (sub === 'delay') {
      const ms = parseTime(raw.split(/\s+/)[1])
      if (!ms) return reply(`Format waktu salah. Contoh: ${prefix}setsambutan delay 2h (s/m/h/d/w)`)
      cfg.delayMs = ms; save(); return reply(`⏱️ Owner disambut setelah idle *${fmt(ms)}*.`)
    }
    if (sub === 'tes' || sub === 'test') {
      const sender = msg?.key?.participant || msg?.participant || ''
      const num = String(sender).split('@')[0].split(':')[0]
      const t = String(cfg.pesanList[Math.floor(Math.random() * cfg.pesanList.length)]).replace(/\{user\}/gi, `@${num}`).replace(/\{name\}/gi, msg?.pushName || 'owner')
      return sock.sendMessage(from, { text: t, mentions: sender ? [sender] : [] })
    }
    cfg.pesanList = [raw.slice(0, 1500)]
    cfg.enabled = true
    save()
    return reply(`✅ Pesan sambutan diatur & diaktifkan:\n${cfg.pesanList[0]}`)
  }
}
