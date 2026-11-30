// cr: haimiya md saca
/**
 * © Kureza MD — Haimiya MD V1
 * Game rich: Speedy Dash (HTML interaktif di chat WhatsApp)
 * Sumber game: Hitoshi MD. HTML ada di lib/richgames/speedydash.html
 */
const { makeGame } = require('../../lib/richgames/send.cjs')

module.exports = makeGame({
  id: "speedydash",
  title: "Speedy Dash",
  emoji: "⚡",
  command: ["speedydash", "speedydashgame"],
  help: ["speedydash"]
})
