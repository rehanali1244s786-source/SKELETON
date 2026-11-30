// cr: haimiya md saca
/**
 * © Kureza MD — Haimiya MD V1
 * Created by Kureza
 */

const { handleSambungKata } = require('../../lib/sambungkata.js');

module.exports = async (m, { KUREZA, command, args }) => {
    await handleSambungKata(KUREZA, m, command, args);
};

module.exports.command = ['sambungkata2', 'sk'];
