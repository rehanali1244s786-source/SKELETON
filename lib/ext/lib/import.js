// cr: haimiya md saca
'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __hmExports = {};
// Shim Haimiya MD: buttons-send.js milik Haimiya MD meng-import '../import.js' (import global Haimiya MD yang berat).
// Di Haimiya MD cukup menyediakan global yang dipakai helper pengirim.
const polls = {}
if (typeof global.getPollCommands !== 'function') global.getPollCommands = () => polls



Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__hmExports));
