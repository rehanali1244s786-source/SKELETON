// cr: haimiya md — .repeat command
// Usage: .repeat <count> <message>
// Max count: 1000, interval: 1000ms (anti-flood safe)

module.exports = {
  name: 'repeat',
  command: ['repeat'],
  category: 'fun',
  desc: 'Repeat a message up to 1000 times. Usage: .repeat <count> <message>',
  usage: '.repeat 5 Hello World',
  run: async ({ reply, args, sock, from, msg }) => {
    const rawCount = parseInt(args[0])
    if (!args[0] || isNaN(rawCount) || rawCount < 1) {
      return reply('⚠️ Usage: *.repeat <count> <message>*\nExample: `.repeat 5 Hello World`')
    }

    const count = Math.min(rawCount, 1000)
    const text = args.slice(1).join(' ').trim()
    if (!text) return reply('⚠️ You must provide a message to repeat.')

    for (let i = 0; i < count; i++) {
      let sent = false
      let attempts = 0

      while (!sent && attempts < 3) {
        try {
          await sock.sendMessage(from, { text }, { quoted: msg })
          sent = true
        } catch (err) {
          attempts++
          // Wait longer before retry on failure
          await new Promise(r => setTimeout(r, 2000 * attempts))
        }
      }

      // Anti-flood delay between messages
      await new Promise(r => setTimeout(r, 1000))
    }
  }
}=