const { Bot, InlineKeyboard } = require('grammy');

function initTelegramBot(botToken, webappUrl) {
  if (!botToken || botToken.includes('8816906357:AAEOuj-k8t5pdk68RpWP2hKBJeAy9sq0AkE')) {
    console.log('BOT_TOKEN kiritilmagan. Server faqat Web App rejimida ishlaydi.');
    return null;
  }

  const bot = new Bot(botToken);

  bot.command('start', async (ctx) => {
    const kb = new InlineKeyboard()
      .webApp('🎓 Goethe B1 Imtihon (Einheit 1–12)', webappUrl)
      .row()
      .webApp('📖 Lesen (1–30)', `${webappUrl}?tab=lesen`)
      .webApp('🎧 Hören (1–30)', `${webappUrl}?tab=hoeren`)
      .row()
      .webApp('✍️ Schreiben', `${webappUrl}?tab=schreiben`)
      .webApp('🗣️ Sprechen', `${webappUrl}?tab=sprechen`)
      .row()
      .webApp('📚 Lug‘at & Admin', `${webappUrl}?tab=vocab`);

    const text =
      `Assalomu alaykum, *${ctx.from?.first_name || 'Talaba'}*! 🇩🇪\n\n` +
      `*Goethe-Zertifikat B1 Online Platformasi* (Nicolas Vlachos — _Module B1 Testbuch_, Einheit 1–12) to‘liq tayyor!`;

    await ctx.reply(text, { parse_mode: 'Markdown', reply_markup: kb });
  });

  bot.catch((err) => {
    console.error('Bot xatosi:', err.error || err);
  });

  bot.start();
  console.log('Telegram Bot ishga tushdi!');
  return bot;
}

module.exports = { initTelegramBot };
