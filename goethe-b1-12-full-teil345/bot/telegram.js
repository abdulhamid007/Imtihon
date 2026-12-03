const { Bot, InlineKeyboard } = require('grammy');

function initTelegramBot(botToken, webappUrl) {
  if (!botToken || botToken.includes('SIZNING_BOT_TOKENINGIZ')) {
    console.log('BOT_TOKEN kiritilmagan.');
    return null;
  }
  const bot = new Bot(botToken);
  bot.command('start', async (ctx) => {
    const kb = new InlineKeyboard()
      .webApp('🎓 Goethe B1 Imtihon (Einheit 1–12)', webappUrl)
      .row()
      .webApp('📖 Lesen', `${webappUrl}?tab=lesen`)
      .webApp('🎧 Hören', `${webappUrl}?tab=hoeren`)
      .row()
      .webApp('✍️ Schreiben', `${webappUrl}?tab=schreiben`)
      .webApp('🗣️ Sprechen', `${webappUrl}?tab=sprechen`)
      .row()
      .webApp('📚 Lug‘at & Admin', `${webappUrl}?tab=vocab`);
    await ctx.reply('Goethe-Zertifikat B1 (Einheit 1–12) tayyor!', { reply_markup: kb });
  });
  bot.catch((err) => console.error('Bot xatosi:', err.error || err));
  bot.start();
  return bot;
}
module.exports = { initTelegramBot };
