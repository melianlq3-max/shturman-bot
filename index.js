const TelegramBot = require('node-telegram-bot-api');

const token = '8999724190:AAG-EAkARJk18YKhEZfDhl1aUASWufAJi54'

const bot = new TelegramBot(token, {
  polling: true
});

bot.onText(/\/start/, (msg) => {

  bot.sendMessage(
    msg.chat.id,
    '🚗 Штурман работает!',
    {
      reply_markup: {
        keyboard: [
          ['🗺️ Маршруты', '⛽ АЗС'],
          ['⚠️ Штрафы', '💸 Расходы'],
          ['🚨 Помощь', '🎙️ AI'],
          ['⭐ PRO']
        ],
        resize_keyboard: true
      }
    }
  );

});

console.log('🚗 Бот запущен');