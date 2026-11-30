// cr: haimiya md saca
'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __hmExports = {};
// Pengganti haimiya-logger asli (tanpa chalk/gradient): semua metode (info/success/error/warn/...) mencetak ke konsol bot.
const out = (lvl) => (tag, ...a) => {
  if (lvl === 'debug' && !process.env.HAIMIYA_DEBUG) return
  try { console.log(`[Haimiya MD:${tag}]`, ...a) } catch {}
}
const logger = new Proxy({}, { get: (_t, k) => (typeof k === 'string' ? out(k) : undefined) })
const __hmDefault = logger

Object.defineProperty(__hmExports, "logger", { enumerable: true, get: () => logger });
Object.defineProperty(__hmExports, "default", { enumerable: true, get: () => __hmDefault });
Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__hmExports));
