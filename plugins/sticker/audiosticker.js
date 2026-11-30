// cr: haimiya md saca
// .audiosticker / .asticker / .stikaudio — sekarang memakai Audio Sticker V2 (lib/audiosticker2.js).
// Fps dijaga, mendukung video atau audio + gambar/stiker, opsi -full|-square|-circle|-avatar.
// Perintah V2 langsung tetap ada: .audiosticker2 / .as2 (plugins/sticker/audiosticker2.js), kirim ke saluran: .as2ch
'use strict'
const { execute } = require('../../lib/audiosticker2')

module.exports = {
  name: 'audiosticker',
  command: ['audiosticker', 'asticker', 'stikaudio'],
  category: 'sticker',
  emoji: '🔊',
  desc: 'Audio sticker (V2): video / audio + gambar, fps dijaga',
  usage: 'reply video + .audiosticker [detik 1-50] [-full|-square|-circle] [-avatar] | reply audio lalu reply gambar/stiker + .audiosticker',
  selfReact: true,
  run: async (ctx) => execute({ ...ctx, jid: ctx.from })
}
