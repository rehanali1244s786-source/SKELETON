// cr: haimiya md saca
// lib/modernmenu.js — tampilan menu utama bergaya referensi: pesan gambar banner + INFO BOT / INFO KAMU + tombol,
// dan daftar "Pilih Menu" (single_select) dengan section MENU UTAMA & LAINNYA.
const fs = require('fs')
const path = require('path')
const uimode = require('./uimode.js')
const btn = {
  reply: (text, id) => ({ name: 'quick_reply', buttonParamsJson: JSON.stringify({ display_text: text, id }) })
}

const BANNER = path.join(__dirname, 'media', 'menu_banner.jpg')
let _banner = null
const banner = () => (_banner ??= fs.readFileSync(BANNER))

// label & emoji untuk tiap kategori plugin (kategori lain pakai default)
const CAT = {
  download: ['📥', 'Unduh video, musik & gambar', 'DOWNLOAD'],
  downloader: ['📥', 'Unduh video, musik & gambar', 'DOWNLOAD'],
  search: ['🔎', 'Cari lagu, video & info', 'SEARCH'],
  sticker: ['🎨', 'Brat, sticker & meme', 'STIKER'],
  maker: ['🛠️', 'Buat gambar & logo', 'MAKER'],
  tools: ['🧰', 'Alat bantu serbaguna', 'TOOLS'],
  game: ['🎮', 'Main game seru', 'GAME'],
  fun: ['🎉', 'Hiburan & random', 'FUN'],
  primbon: ['🔮', 'Ramalan & primbon', 'PRIMBON'],
  stalk: ['🕵️', 'Cek profil akun', 'STALK'],
  islami: ['🕌', "Doa, Al-Qur'an & jadwal", 'ISLAMI'],
  group: ['👥', 'Kelola grup', 'GRUP'],
  store: ['🛒', 'List produk & toko', 'STORE'],
  premium: ['💎', 'Fitur premium', 'PREMIUM'],
  owner: ['👑', 'Khusus owner', 'OWNER'],
  broadcast: ['📣', 'Broadcast & push', 'JPM'],
  channel: ['📢', 'Fitur channel', 'CHANNEL'],
  info: ['ℹ️', 'Info bot', 'INFO'],
  rich: ['🎴', 'Kartu & tampilan', 'RICH'],
  survival: ['🧟', 'Mode survival', 'SURVIVAL']
}
const MAIN_ORDER = ['download', 'downloader', 'search', 'sticker', 'maker', 'tools', 'game']
const catInfo = (id) => CAT[id] || ['📌', 'Kumpulan perintah', id.toUpperCase()]

// menu utama: banner + info + 4 tombol
async function sendMainMenu(sock, m, { isOwner, isPremium, name, greet, totalCmds, limitText, botVersion }) {
  const status = isOwner ? 'Owner' : isPremium ? 'Premium' : 'Free'
  const body = [
    '✦ HAIMIYA MD V1 ✦',
    `Halo *${name}*, selamat ${greet}.`,
    'Pilih menu di bawah, atau ketik perintah langsung ya.',
    '',
    '┌─ ✧ *INFO BOT*',
    `│ ◈ Bot    : Haimiya MD V1`,
    `│ ◈ Versi  : ${botVersion}`,
    `│ ◈ Mode   : Public`,
    `│ ◈ Fitur  : ${totalCmds} perintah`,
    `│ ◈ Owner  : Kureza`,
    '└──────────────',
    '',
    '┌─ ✧ *INFO KAMU*',
    `│ ◈ Nama   : ${name}`,
    `│ ◈ Status : ${status}`,
    `│ ◈ Limit  : ${limitText}`,
    '└──────────────'
  ].join('\n')
  const buttons = [
    btn.reply('☰ Menu', '.menu list'),
    btn.reply('📖 Semua Menu', '.menu all'),
    btn.reply('⚡ Ping', '.ping'),
    btn.reply('🔎 Script', '.script')
  ]
  // kirim langsung (tanpa ztstyle) supaya teks persis seperti desain: baris ◈ tanpa bullet & tanpa huruf kecil-kapital
  await sock.sendButtons(m.chat, {
    image: banner(),
    text: body,
    footer: '© Haimiya MD V1 • by Kureza',
    contextInfo: { mentionedJid: [] },
    buttons
  }, { quoted: m })
  return true
}

// daftar Pilih Menu
async function sendMenuList(sock, m, { categories, totalCmds }) {
  const ids = Object.keys(categories).filter((id) => (categories[id] || []).length)
  const main = MAIN_ORDER.filter((id) => ids.includes(id))
  const rest = ids.filter((id) => !main.includes(id))
  const row = (id) => {
    const [emo, desc, title] = catInfo(id)
    return { header: '', title: `${emo} ${title}`, description: `${desc} (${categories[id].length} perintah)`, id: `.menu ${id}` }
  }
  await sock.sendButtons(m.chat, {
    image: banner(),
    text: `Pilih menu yang mau kamu buka.\nTotal ${totalCmds} perintah.`,
    footer: '© Haimiya MD V1 • by Kureza',
    contextInfo: { mentionedJid: [] },
    buttons: [{
      title: '☰ Pilih Menu',
      sections: [
        { title: 'MENU UTAMA', rows: [{ header: '', title: '📖 SEMUA FITUR', description: `Seluruh daftar perintah (${totalCmds})`, id: '.menu all' }, ...main.map(row)] },
        ...(rest.length ? [{ title: 'LAINNYA', rows: rest.map(row) }] : [])
      ].map((sc) => ({ title: sc.title, rows: sc.rows.map((r) => ({ header: r.header, title: r.title, description: r.description, id: r.id })) })),
      icon: 'NONE'
    }]
  }, { quoted: m })
  return true
}

module.exports = { sendMainMenu, sendMenuList }
