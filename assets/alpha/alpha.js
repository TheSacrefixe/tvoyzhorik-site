/* alpha-2712: ЄДИНЕ місце для кнопки Telegram і ціни. Поки tg.on = false, кнопка схована на всіх сторінках, посилання в розмітці немає.
   Увімкнути кнопку: tg.on = true (лише коли бот приймає повідомлення). Ціна — тут, усіма 5 мовами; сховати: price.on = false. */
(function () {
  'use strict';
  var CFG = {
    tg: { on: false, url: 'https://t.me/TvoyJorik_bot?start=site' },
    price: { on: true, text: {
      uk: 'Запуск — 9 000 ₴, далі — 5 000 ₴ на місяць. Це ціна зі знижкою для альфа-клієнтів, і вона за вами залишається. Для наступних клієнтів буде дорожче. Починаємо з власників. Співробітників підключаємо за запитом: ще 2 000 ₴ на місяць за кожного.',
      en: 'Launch — 9,000 ₴, then 5,000 ₴ a month. This is a discounted price for alpha clients, and you keep it. Later clients will pay more. We start with owners. Employees are connected on request: another 2,000 ₴ a month each.',
      de: 'Start – 9.000 ₴, danach 5.000 ₴ im Monat. Das ist ein ermäßigter Preis für Alpha-Kunden, und er bleibt Ihnen erhalten. Für spätere Kunden wird es teurer. Wir beginnen mit den Inhabern. Mitarbeitende binden wir auf Anfrage an: je weitere 2.000 ₴ im Monat.',
      es: 'Puesta en marcha: 9.000 ₴; después, 5.000 ₴ al mes. Es un precio con descuento para los clientes de la alfa y usted lo conserva. Para los siguientes clientes será más caro. Empezamos con los propietarios. A los empleados los conectamos a petición: otros 2.000 ₴ al mes por cada uno.',
      ru: 'Запуск — 9 000 ₴, дальше — 5 000 ₴ в месяц. Это цена со скидкой для альфа-клиентов, и она за вами остаётся. Для следующих клиентов будет дороже. Начинаем с владельцев. Сотрудников подключаем по запросу: ещё 2 000 ₴ в месяц за каждого.'
    } }
  };
  var d = document, lang = d.documentElement.lang;
  if (CFG.tg.on && /^https:\/\/t\.me\/\w+/.test(CFG.tg.url)) {
    [].forEach.call(d.querySelectorAll('[data-alpha-tg]'), function (b) { b.querySelector('a').href = CFG.tg.url; b.hidden = false; });
  }
  var price = CFG.price.on && CFG.price.text[lang];
  if (price) {
    [].forEach.call(d.querySelectorAll('[data-alpha-price]'), function (b) { b.querySelector('p').textContent = price; b.hidden = false; });
  }
})();
