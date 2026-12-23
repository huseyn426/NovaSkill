const BOT_TOKEN = "ВСТАВЬ_СЮДА_ТОКЕН";
const SHEET_NAME = "Задача 2";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (!data.message || !data.message.text) return;

    const chatId = data.message.chat.id;
    const text = data.message.text.trim();
    const user = data.message.from.username
      ? "@" + data.message.from.username
      : (data.message.from.first_name || "Без имени");

    if (text === "/start") {
      sendMessage(chatId, "Привет! Отправь мне любой email, и я сразу запишу его в Google Таблицу.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(text)) {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME);
      sheet.appendRow([new Date(), user, text]);
      sendMessage(chatId, "✅ Готово! Email «" + text + "» сохранён в таблицу.");
    } else {
      sendMessage(chatId, "Похоже, это не email. Пришли адрес в формате name@example.com");
    }
  } catch (err) {
    // Игнорируем случайные системные апдейты
  }
}

function sendMessage(chatId, text) {
  const url = "https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage";
  UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ chat_id: chatId, text: text })
  });
}