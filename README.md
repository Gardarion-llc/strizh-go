# strizh-go

Ссылка для мессенджеров на сайт платёжного сервиса «Стриж»: **https://go.strizh.ru/**.

Бот превью Telegram не может достучаться до сервера strizh.ru в России, поэтому у ссылки `https://strizh.ru/` в Telegram нет карточки. Эта страница на GitHub Pages отдаёт превью (заголовок, описание, картинка 1200×630) и сразу перенаправляет посетителя на https://strizh.ru/.

- Метки из ссылки сохраняются: `https://go.strizh.ru/?utm_source=telegram&utm_campaign=…` → `https://strizh.ru/?utm_source=telegram&utm_campaign=…`. Без меток – `utm_source=go&utm_medium=share`.
- Персональных данных и форм нет; страница закрыта от индексации метатегом `noindex` (без `robots.txt`: боты превью не должны получать запрет).
- Картинка превью – копия `public/og-image.png` из репозитория `Gardarion-llc/strizh-site`; при её замене обновить и здесь.
- Домен: `CNAME` → `go.strizh.ru`; в DNS strizh.ru запись `go CNAME gardarion-llc.github.io.`

Изменения – через PR, вливает владелец.
