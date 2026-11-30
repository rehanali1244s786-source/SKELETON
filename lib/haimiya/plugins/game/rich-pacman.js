// cr: haimiya md saca
/**
 * © Kureza MD — Haimiya MD V1
 * Game rich: Pac-Man (HTML interaktif di chat WhatsApp)
 * Sumber game: Hitoshi MD. HTML ada di lib/richgames/pacman.html
 */
const { makeGame } = require('../../lib/richgames/send.cjs')

module.exports = makeGame({
  id: "pacman",
  title: "Pac-Man",
  emoji: "🟡",
  command: ["pacman", "pac"],
  help: ["pacman"]
})
