// cr: haimiya md saca
// Stiker balasan (owner): simpan stiker sekali, lalu kirim ke pesan mana pun dengan .stikerbalas.
// Sengaja TIDAK mengulang kirim atau menghapus jejak; stiker dikirim sekali sebagai balasan biasa.
const fs = require('fs')
const path = require('path')
const { getMedia } = require('../../lib/utils')

const FILE = path.join(__dirname, '..', '..', 'database', 'stiker-balas.webp')

function quotedOf(msg) {
  const ci = msg?.message?.extendedTextMessage?.contextInfo
    || msg?.message?.imageMessage?.contextInfo
    || msg?.message?.stickerMessage?.contextInfo
    || msg?.message?.videoMessage?.contextInfo
  if (!ci?.quotedMessage || !ci.stanzaId) return null
  return {
    key: { remoteJid: ci.remoteJid || undefined, id: ci.stanzaId, participant: ci.participant, fromMe: false },
    message: ci.quotedMessage
  }
}

module.exports = {
  name: 'stikerbalas',
  command: ['stikerbalas', 'setstikerbalas', 'delstikerbalas'],
  category: 'owner',
  desc: 'Simpan stiker lalu kirim sekali sebagai balasan ke pesan (owner)',
  usage: 'reply stiker: .setstikerbalas | reply pesan: .stikerbalas | .delstikerbalas',
  owner: true,
  run: async ({ sock, msg, from, command, reply }) => {
    try {
      if (command === 'delstikerbalas') {
        if (!fs.existsSync(FILE)) return reply('Belum ada stiker balasan yang disimpan.')
        fs.rmSync(FILE, { force: true })
        return reply('✅ Stiker balasan dihapus.')
      }

      if (command === 'setstikerbalas') {
        const st = await getMedia(sock, msg, ['stickerMessage']).catch(() => null)
        if (!st?.buffer) return reply('Reply sebuah stiker, lalu ketik *.setstikerbalas*.')
        fs.mkdirSync(path.dirname(FILE), { recursive: true })
        fs.writeFileSync(FILE, st.buffer)
        return reply('✅ Stiker balasan disimpan. Reply pesan mana pun lalu ketik *.stikerbalas* untuk mengirimnya.')
      }

      // stikerbalas
      if (!fs.existsSync(FILE)) return reply('Belum ada stiker balasan. Simpan dulu dengan *.setstikerbalas* (reply stiker).')
      const target = quotedOf(msg)
      if (!target) return reply('Reply pesan yang mau dibalas dengan stiker, lalu ketik *.stikerbalas*.')
      await sock.sendMessage(from, { sticker: fs.readFileSync(FILE) }, { quoted: target })
    } catch (e) {
      console.log('[STIKERBALAS] error:', e && e.stack || e)
      return reply(`❌ Gagal: ${String(e && e.message || e).slice(0, 160)}`)
    }
  }
}
