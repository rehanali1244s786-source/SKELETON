// cr: haimiya md saca
// .audiosticker2 / .as2 — Audio Sticker V2: video -> stiker bersuara, atau audio + gambar/stiker -> stiker bersuara.
// Kompresi menjaga fps (lihat lib/audiosticker2.js). Kirim ke saluran: .as2ch
'use strict'
const { execute } = require('../../lib/audiosticker2')

module.exports = {
  name: 'audiosticker2',
  command: ['audiosticker2', 'as2', 'stikaudio2'],
  category: 'sticker',
  emoji: '🔊',
  desc: 'Audio sticker V2 (video / audio + gambar), fps dijaga',
  usage: 'reply video + .as2 [detik] [-full|-square|-circle] [-avatar] | reply audio lalu reply gambar/stiker + .as2',
  selfReact: true,
  run: async (ctx) => execute({ ...ctx, jid: ctx.from })
}
