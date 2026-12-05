# Источники картинок для первого экрана (muza)

Оригиналы лежат в `raw/`. Все итоговые файлы — PNG с альфа-каналом, обрезаны по предмету. Фон убран через rembg (модель isnet-general-use), кроссовок уже был с прозрачным фоном. Тень в файлы не запечена: её лучше давать через CSS `filter: drop-shadow(...)`. Сжатие: libimagequant (палитра 256 цветов), у headphones-2 — полноцветный RGBA, у spotlight-2 — оттенки серого с альфой (LA).

| Файл | Источник | Автор | Лицензия | Что сделано |
|---|---|---|---|---|
| pointe.png | https://commons.wikimedia.org/wiki/File:Pointe_shoes.jpg | Keitei | CC BY 2.5 (https://creativecommons.org/licenses/by/2.5) — **нужна атрибуция** | Убран фон (тёмная ткань), удалено тёмное пятно тени под лентой, обрезано, уменьшено до 1000 px |
| spotlight.png | https://pixabay.com/photos/par-64-dj-lighting-led-lighting-860621/ | JonKline (Pixabay) | Pixabay Content License | Убран белый фон, обрезано |
| spotlight-2.png (вариант) | https://pixabay.com/photos/headlights-light-lighting-1041094/ | fsHH (Pixabay) | Pixabay Content License | Убран белый фон, стойка внизу растворена градиентом прозрачности, обрезано (чёрно-белое фото) |
| sneaker.png | https://pixabay.com/photos/shoe-platform-shoe-sole-high-2769335/ | Alexas_Fotos (Pixabay) | Pixabay Content License | У автора уже прозрачный PNG; обрезано, уменьшено до 1000 px |
| metronome.png | https://commons.wikimedia.org/wiki/File:Metronome_(pendulum_swinging).jpg | AndonicO | CC BY 2.5 (https://creativecommons.org/licenses/by/2.5) — **нужна атрибуция** | Убран фон, заполнены «дыры» в маске внутри корпуса, ретушью убраны логотип-ромб и надпись бренда (Wittner) внизу шкалы, обрезано, уменьшено до 1000 px. Темповые цифры на шкале оставлены (это часть предмета, при показе на сайте не читаются) |
| headphones.png | https://pixabay.com/photos/headphones-senheiser-music-1503828/ | hayabuzo (Pixabay) | Pixabay Content License | Убран белый фон, обрезано. Логотипа на видимой стороне нет |
| headphones-2.png (вариант) | https://pixabay.com/photos/headphone-audio-music-sound-4576092/ | GormaKuma (Pixabay) | Pixabay Content License | Убран белый фон, обрезано |

## Подпись в подвале сайта (для CC BY)

> Фото: «Pointe shoes» — Keitei, CC BY 2.5; «Metronome (pendulum swinging)» — AndonicO, CC BY 2.5 (Wikimedia Commons), изменено: убран фон и логотип. Остальные фото — Pixabay.

Pixabay Content License: https://pixabay.com/service/license-summary/ — атрибуция не обязательна, коммерческое использование разрешено. Нельзя продавать или распространять файлы как самостоятельные изображения.

## Что лежит в sites/muza/img/hero/ (2026-12-05)

- pointe.png — из pointe.png (Keitei, CC BY 2.5), уменьшено до 900 px.
- metronome.png — из metronome.png (AndonicO, CC BY 2.5), уменьшено до 900 px.
- headphones.png — из headphones.png (hayabuzo, Pixabay), уменьшено до 900 px.
- spotlight.png — из **spotlight-2.png** (fsHH, Pixabay, https://pixabay.com/photos/headlights-light-lighting-1041094/): чёрный PAR из spotlight.png терялся на тёмном верхе градиента.
- sneaker.png — из sneaker.png (Alexas_Fotos, Pixabay, https://pixabay.com/photos/shoe-platform-shoe-sole-high-2769335/), **обесцвечено в графит**: синий спорил с красным градиентом, перекрашенные варианты 2769336/42/47 (зелёный/розовый/красный) смотрелись хуже. Уменьшено до 900 px.

## WebP v2 в sites/muza/img/hero/ (2026-12-05): цветокоррекция

pointe.webp, metronome.webp, headphones.webp, spotlight.webp (исходник spotlight-2, fsHH) и sneaker.webp (Alexas_Fotos) сделаны заново из полноцветных вырезок rembg, без палитрового сжатия. Источники, авторы и лицензии те же, что выше. Что сделано:
- повторены прежние правки: убрано пятно тени под лентой пуант, у метронома убраны логотип и надпись бренда, шкала восстановлена;
- **цветокоррекция**: уровни по гистограмме предмета, лёгкая S-кривая, насыщенность +12–18% (пуанты, метроном), умеренная нерезкая маска (unsharp mask); у наушников и прожектора подняты тени и блики, добавлен светлый контур, чтобы они читались на тёмном фоне; кроссовок обесцвечен и тонирован в тёмный графит;
- внизу вшита мягкая тень;
- длинная сторона 1290–1550 px; увеличение не больше 1.3×; WebP с альфой, quality 90–92, method 6.

В подписи для CC BY: «изменено: убран фон и логотип, цветокоррекция».
