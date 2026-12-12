// Короткая ссылка СТРИЖ: переход через счетчик сайта, куда вести – решает сайт. Файл выкладывает сервер сайта.
(function () {
  var site = "https://strizh.ru";
  var p = location.pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/i, '').toLowerCase();
  var ok = /^[a-z0-9][a-z0-9-]{1,30}[a-z0-9]$/.test(p) && p.indexOf('--') < 0;
  location.replace(ok ? site + '/go/' + p : site + '/');
})();
