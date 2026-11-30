// cr: haimiya md saca
// lib/haimiyamenu.js — tampilan MENU TEKS gaya Haimiya MD (header kotak + kategori ╭┈┈⬡「 」).
// Daftar command tetap diambil dari plugin yang benar-benar ada, jadi menu selalu sinkron dengan fitur.
'use strict'

const SC = { a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ', i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ' }
const sc = (t) => String(t).toLowerCase().replace(/[a-z]/g, (c) => SC[c])
const LINE = '━━━━━━━━━━━━━━━━'

// o: { ucapan, name, botname, versi, status, mode, limit, total, owner, daftar, readmore }
function header(o = {}) {
  const botname = o.botname || global.botname || global.namaBot || 'Haimiya MD'
  const rows = (arr) => arr.filter(Boolean).map(([k, v]) => `┃ ◈ ${k.padEnd(7, ' ')}: ${v}`).join('\n')
  return [
    `✦ ${sc(botname)} ✦`,
    `Halo *${o.name || 'User'}*, ${String(o.ucapan || 'selamat datang').toLowerCase()} 👋`,
    'Pilih menu di bawah, atau ketik perintah langsung ya.',
    '',
    `╭${LINE}⬣`,
    `┃ ✧ ${sc('info bot')}`,
    `┣${LINE}`,
    rows([
      ['Bot', botname],
      ['Versi', o.versi || global.versi || '1.0'],
      ['Mode', o.mode || 'Public'],
      o.total ? ['Fitur', `${o.total} perintah`] : null,
      ['Owner', o.owner || global.namaOwner || '-'],
      ['Credit', global.credit || 'KurezaMD']
    ]),
    `╰${LINE}⬣`,
    '',
    `╭${LINE}⬣`,
    `┃ ✧ ${sc('info kamu')}`,
    `┣${LINE}`,
    rows([
      ['Nama', o.name || 'User'],
      ['Status', o.status || 'User'],
      ['Limit', o.limit || 'Free'],
      o.daftar ? ['Daftar', o.daftar] : null
    ]),
    `╰${LINE}⬣`,
    o.readmore || ''
  ].join('\n')
}

// satu kategori: ╭┈┈⬡「 *ᴄᴀᴛᴇɢᴏʀʏ ᴍᴇɴᴜ* 」 / ┃ 〄 .cmd / ╰┈┈┈┈┈┈┈┈⬡
function section(category, cmds = [], prefix = '.') {
  if (!cmds.length) return ''
  const body = cmds.map((c) => `┃ 〄 ${prefix}${c}`).join('\n')
  return `╭┈┈⬡「 *${sc(category)} ᴍᴇɴᴜ* 」\n${body}\n╰┈┈┈┈┈┈┈┈⬡`
}

// daftar kategori untuk menu utama
function categories(cats = [], prefix = '.') {
  const lines = ['all', ...cats].map((c) => `┃ 〄 ${prefix}menu ${c}`)
  return `╭┈┈⬡「 *${sc('kategori menu')}* 」\n${lines.join('\n')}\n╰┈┈┈┈┈┈┈┈⬡`
}


// ikon kategori: pakai ikon bawaan kategori, lalu peta kata kunci, terakhir dipilih dari kumpulan emoji.
// `taken` (Set) menjaga supaya tiap kategori mendapat emoji yang berbeda.
const EXTRA = { berita: '📰', converter: '🔁', information: '📋', info: 'ℹ️', linode: '☁️', vps: '🖧', other: '🎲', survival: '🏕️', system: '⚙️', random: '🎲', main: '🏠', menfess: '💌', clan: '🛡️', crypto: '🪙', economy: '💰', github: '🐙', freefire: '🔥', genshin: '🌌', minecraft: '⛏️', mobilelegends: '🗡️', catur: '♟️', blackjack: '🃏', ceme: '🎴', gaple: '🁢', ludo: '🎲', monopoli: '🎩', mafia: '🕶️', ninja: '🥷', esport: '🏆', kampus: '🎓', koboy: '🤠', canvas: '🖌️', ephoto: '🌈', jpm: '📣', gacha: '🎰', dam: '⚫', bajaklaut: '🏴‍☠️' }
const POOL = ['🍓', '🍡', '🍥', '🍰', '🧃', '🍧', '🌟', '🔔', '🧩', '🚀', '🎯', '🪄', '🧿', '🦋', '🌙', '🍀', '🎈', '🪐', '🍒', '🎁', '🧸', '🪁', '🐾', '🌼']
function iconFor(cat, taken = new Set()) {
  let meta = ''
  try { meta = require('./categories.js').known(cat) ? require('./categories.js').iconOf(cat) : '' } catch {}
  const key = String(cat).toLowerCase()
  let ic = meta || EXTRA[key] || EXTRA[Object.keys(EXTRA).find((k) => key.includes(k)) || ''] || ''
  if (!ic || taken.has(ic)) {
    let h = 0
    for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0
    ic = ''
    for (let i = 0; i < POOL.length; i++) {
      const c = POOL[(h + i) % POOL.length]
      if (!taken.has(c)) { ic = c; break }
    }
    ic = ic || '✨'
  }
  taken.add(ic)
  return ic
}

const ucapan = () => {
  const h = parseInt(new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta', hour: 'numeric', hour12: false }), 10)
  return h < 5 ? '🌙 Selamat Malam' : h < 11 ? '🌅 Selamat Pagi' : h < 15 ? '☀️ Selamat Siang' : h < 18 ? '🌤️ Selamat Sore' : '🌙 Selamat Malam'
}

const footer = () => `© ${global.botname || global.namaBot || 'Haimiya MD'} • by ${global.namaOwner || 'Owner'} • credit ${global.credit || 'KurezaMD'}`

module.exports = { iconFor, sc, header, section, categories, ucapan, footer }
