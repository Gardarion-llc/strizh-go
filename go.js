// Сразу на основной сайт; метки из ссылки (?utm_source=telegram&…) сохраняются, иначе – utm_source=go.
(function () {
  var q = location.search && location.search.length > 1 ? location.search : '?utm_source=go&utm_medium=share';
  location.replace('https://strizh.ru/' + q + location.hash);
})();
