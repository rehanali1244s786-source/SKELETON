// cr: haimiya md saca
/**
 * © Kureza MD — Haimiya MD V1
 * Created by Kureza
 */

/*
 * Viu Premium (.viupremium, .viuprem, .viu) — khusus Premium / Owner
 */

const axios = require('axios');
const crypto = require('crypto');

const UA = 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36';
const VIU_API = 'https://viu.interflazz.my.id/?action=account';
const TIMEOUT_MS = 20000;

const generateDeviceId = (seed = null) =>
    seed ? crypto.createHash('md5').update(String(seed)).digest('hex') : crypto.randomBytes(16).toString('hex');

async function fetchViuAccount(deviceId) {
    let res;
    try {
        res = await axios.post(VIU_API, { device_id: deviceId }, {
            headers: {
                'User-Agent': UA,
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Origin: 'https://viu.interflazz.my.id',
                Referer: 'https://viu.interflazz.my.id/'
            },
            timeout: TIMEOUT_MS,
            validateStatus: () => true
        });
    } catch (err) {
        if (err.code === 'ECONNABORTED') throw new Error(`Request timeout setelah ${TIMEOUT_MS}ms`);
        throw new Error(`Koneksi gagal: ${err.message}`);
    }
    if (res.status < 200 || res.status >= 300) throw new Error(`HTTP ${res.status}: ${res.statusText || 'error'}`);
    const data = res.data;
    if (!data || typeof data !== 'object') throw new Error('Response server bukan JSON valid.');
    if (!data.success) throw new Error(data.message || 'Gagal mengambil akun VIU.');
    return {
        message: data.message ?? 'OK',
        is_new: Boolean(data.is_new),
        device_id: data.device_id ?? deviceId,
        account: { email: data.account?.email ?? null, password: data.account?.password ?? null },
        fetched_at: new Date().toISOString()
    };
}

const resultText = (r, deviceId) => {
    const acc = r.account || {};
    const status = r.is_new ? '🆕 *AKUN BARU*' : '♻️ *AKUN EXISTING*';
    return `✅ *VIU PREMIUM ACCOUNT* 🎬✨

╭┈┈⬡「 🔐 *KREDENSIAL* 」
┃ 📧 *Email:* ${acc.email || '-'}
┃ 🔑 *Password:* ${acc.password || '-'}
┃ 🆔 *Device ID:* ${r.device_id || deviceId}
┃ 🏷️ *Status:* ${status}
┃ 🌐 *Server:* ${r.message || 'OK'}
┃ 🕒 *Diambil:* ${new Date(r.fetched_at).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}
╰┈┈┈┈┈┈┈┈⬡

> 🔒 *Simpan device_id kamu!* Pakai device_id yang sama untuk login ulang ke akun yang sama.
> 📱 Login di: https://viu.com — pilih "Login via email"
> ⚠️ Jangan ganti password, biar bisa dipake bareng-bareng.

Semangat nonton, jangan lupa istirahat ya~ 🌸💖`;
};

const helpText = (p) => `🎬 *VIU PREMIUM ACCOUNT* 🔐

> Ambil akun VIU premium dari server publik.
> Akun terikat dengan *device_id* — pakai ID yang sama biar dapet akun yang sama.

╭┈┈⬡「 📖 *PENGGUNAAN* 」
┃ • ${p}viupremium
┃   → Generate akun baru (device_id random)
┃
┃ • ${p}viupremium --device <id>
┃   → Login pakai device_id tertentu
┃
┃ • ${p}viupremium <id>
┃   → Sama seperti di atas (shortcut)
╰┈┈┈┈┈┈┈┈⬡

Contoh:
> ${p}viupremium
> ${p}viupremium 0123456789abcdef0123456789abcdef
> ${p}viupremium --device 0123456789abcdef0123456789abcdef

_Bisa juga reply pesan yang berisi device_id._`;

let handler = async (m, { KUREZA, text, isCreator, isPremium, Reply, checkLimit, addLimit, prefix }) => {
    if (!isCreator && !isPremium) {
        return Reply(
`\`⌜ ᴀᴋsᴇs ᴅɪᴛᴏʟᴀᴋ ⌟\`
> ◦ ᴀᴋsᴇs : *Khusus Premium / Owner*
> ◦ ᴘᴇsᴀɴ : *Fitur ini khusus untuk pengguna Premium & Owner!*`);
    }

    const raw = String(text || m.quoted?.text || m.quoted?.body || '').trim();
    if (/^(help|\?|-h|--help)$/i.test(raw)) return Reply(helpText(prefix));

    if (typeof checkLimit === 'function' && checkLimit(m.sender, isPremium, isCreator)) {
        return Reply(global.mess?.limit || '❌ Limit harian kamu habis!');
    }

    let deviceId = '';
    const flag = raw.match(/(?:--device|-d)\s+([a-f0-9]{32})/i);
    if (flag) deviceId = flag[1].toLowerCase();
    else {
        const id = raw.match(/\b([a-f0-9]{32})\b/i);
        if (id) deviceId = id[1].toLowerCase();
    }
    if (!deviceId && raw) deviceId = generateDeviceId(raw);
    if (!deviceId) deviceId = generateDeviceId();

    const react = (e) => KUREZA.sendMessage(m.chat, { react: { text: e, key: m.key } }).catch(() => {});
    await react('⏳');
    try {
        const result = await fetchViuAccount(deviceId);
        if (typeof addLimit === 'function') addLimit(m.sender, isPremium, isCreator);
        await Reply(resultText(result, deviceId));
        await react('✅');
    } catch (err) {
        console.error('[VIU ERROR]', err.message);
        await react('❌');
        return Reply(
`❌ *Gagal mengambil akun VIU*

╭┈┈⬡「 🧾 *DETAIL ERROR* 」
┃ ${err.message}
┃ 🆔 Device ID: ${deviceId}
╰┈┈┈┈┈┈┈┈⬡

> Coba lagi beberapa saat, atau gunakan device_id yang berbeda.
> Kalau terus gagal, kemungkinan server sedang down ya~ 🌸`);
    }
};

handler.command = ['viupremium', 'viuprem', 'viu'];
handler.help = ['viupremium [device_id]', 'viupremium --device <id>', 'viupremium help'];
handler.tags = ['premium'];
handler.premium = true;
handler.limit = true;

module.exports = handler;
