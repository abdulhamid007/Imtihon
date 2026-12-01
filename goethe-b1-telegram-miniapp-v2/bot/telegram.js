const { Bot, InlineKeyboard } = require('grammy');

function initTelegramBot(botToken, webappUrl) {
  if (!botToken || botToken.includes('8816906357:AAEOuj-k8t5pdk68RpWP2hKBJeAy9sq0AkE')) {
    console.log('⚠️ BOT_TOKEN kiritilmagan (.env). Server faqat Web App rejimida ishlaydi.');
    return null;
  }

  const bot = new Bot(botToken);

  bot.command('start', async (ctx) => {
    const kb = new InlineKeyboard()
      .webApp('🎓 Goethe B1 Imtihonni Boshlash', webappUrl)
      .row()
      .webApp('📖 Lesen (1–30)', `${webappUrl}?tab=lesen`)
      .webApp('🎧 Hören (1–30)', `${webappUrl}?tab=hoeren`)
      .row()
      .webApp('✍️ Schreiben', `${webappUrl}?tab=schreiben`)
      .webApp('🗣️ Sprechen (Folie 1–5)', `${webappUrl}?tab=sprechen`)
      .row()
      .webApp('📚 Lug‘at & Qoidalar', `${webappUrl}?tab=vocab`);

    await ctx.reply(
      `Assalomu alaykum, *${ctx.from?.first_name || 'Talaba'}*! 🇩🇪\n\n` +
      `*Goethe-Zertifikat B1 Online Platformasi* (_Module B1 Testbuch_ — 12 ta Modelltest) tayyor!\n\n` +
      `Kerakli bo‘limni tanlang:`,
      { parse_mode: 'Markdown', reply_markup: kb }
    );
  });

  bot.command('hoeren', async (ctx) => {
    const kb = new InlineKeyboard().webApp('🎧 Hören Bo‘limini Ochish', `${webappUrl}?tab=hoeren`);
    await ctx.reply('🎧 *Hören (Teil 1–4, 30 ta savol)* bo‘limiga o‘tish:', { parse_mode: 'Markdown', reply_markup: kb });
  });

  bot.command('sprechen', async (ctx) => {
    const kb = new InlineKeyboard().webApp('🗣️ Sprechen & Mavzu Generator', `${webappUrl}?tab=sprechen`);
    await ctx.reply('🗣️ *Sprechen (Teil 1–3 + Mavzu Generator)* bo‘limiga o‘tish:', { parse_mode: 'Markdown', reply_markup: kb });
  });

  bot.command('admin', async (ctx) => {
    const kb = new InlineKeyboard().webApp('⚙️ Admin Audio Panel', `${webappUrl}?tab=admin`);
    await ctx.reply('⚙️ *Admin Panel* (Hören bo‘limiga audio/musiqa yuklash):', { parse_mode: 'Markdown', reply_markup: kb });
  });

  bot.catch((err) => {
    console.error('Telegram Bot xatosi:', err);
  });

  bot.start();
  console.log('🤖 Telegram Bot muvaffaqiyatli ishga tushdi!');
  return bot;
}

module.exports = { initTelegramBot };
