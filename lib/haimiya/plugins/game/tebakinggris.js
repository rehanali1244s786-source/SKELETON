// cr: haimiya md saca
/**
 * © Kureza MD — Haimiya MD V1
 * Created by Kureza
 */

const { startGame } = require('../../lib/game.js');

module.exports = async (m, { KUREZA, Reply, isRegistered, isCreator }) => {
    await startGame('tebakinggris', m, KUREZA, Reply, isRegistered, isCreator);
};

module.exports.command = ['tebakinggris'];
