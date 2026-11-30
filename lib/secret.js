// cr: haimiya md saca
// lib/secret.js — enkripsi/dekripsi nilai rahasia (API key) di settings.js. AES-256-GCM, format: enc:v1:<iv>:<tag>:<data> (base64url)
// Passphrase diambil dari env HM_SECRET. Kalau env kosong, dipakai passphrase bawaan (HANYA menyamarkan; siapa pun yang punya kodenya bisa membuka).
// Paling aman: set HM_SECRET di Environment/Startup panel (tidak ikut zip), lalu enkripsi kuncinya dengan: node scripts/encrypt-key.js <kunci>
'use strict'
const crypto = require('crypto')

const FALLBACK = 'haimiya-md-v1-fallback-passphrase'
const keyOf = () => crypto.scryptSync(process.env.HM_SECRET || FALLBACK, 'haimiya-md-salt', 32)
const b64 = (b) => Buffer.from(b).toString('base64url')

function encrypt(plain) {
  const iv = crypto.randomBytes(12)
  const c = crypto.createCipheriv('aes-256-gcm', keyOf(), iv)
  const data = Buffer.concat([c.update(String(plain), 'utf8'), c.final()])
  return `enc:v1:${b64(iv)}:${b64(c.getAuthTag())}:${b64(data)}`
}

// nilai tanpa awalan "enc:v1:" dikembalikan apa adanya; gagal dekripsi -> '' (fitur membalas "butuh apikey", bot tidak crash)
function decrypt(value) {
  const s = String(value || '')
  if (!s.startsWith('enc:v1:')) return s
  try {
    const [, , iv, tag, data] = s.split(':')
    const d = crypto.createDecipheriv('aes-256-gcm', keyOf(), Buffer.from(iv, 'base64url'))
    d.setAuthTag(Buffer.from(tag, 'base64url'))
    return Buffer.concat([d.update(Buffer.from(data, 'base64url')), d.final()]).toString('utf8')
  } catch {
    console.log('[SECRET] gagal dekripsi (HM_SECRET salah?)')
    return ''
  }
}

module.exports = { encrypt, decrypt }
