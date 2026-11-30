// cr: haimiya md saca
'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __hmExports = {};
// Dipakai plugin qwa hanya kalau sock.store ada (Haimiya MD tidak memakainya), jadi cukup passthrough.
async function serialize(sock, msg) { return msg }
const __hmDefault = serialize

Object.defineProperty(__hmExports, "serialize", { enumerable: true, get: () => serialize });
Object.defineProperty(__hmExports, "default", { enumerable: true, get: () => __hmDefault });
Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__hmExports));
