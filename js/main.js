/* Муза — демо-концепт. Ванильный порт поведения эталона: pinned-hero, барабан, вкладки, FAQ, форма без сервера. */
(function () {
  'use strict';
  var clamp = function (v, min, max) { min = min == null ? 0 : min; max = max == null ? 1 : max; return Math.max(min, Math.min(max, v)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var pad = function (n) { return String(n).padStart(2, '0'); };

  /* ---------- HERO ---------- */
  (function hero() {
    var sec = $('#top'), title = $('#heroTitle'), slogan = $('#heroSlogan'), line = $('#heroProgress'), cap = $('#capsuleText');
    var objs = Array.prototype.map.call(document.querySelectorAll('.stage .obj'), function (el) {
      return { m: el.querySelector('.mover'), x: +el.dataset.x, y: +el.dataset.y, r: +el.dataset.r, o: +el.dataset.o };
    });
    var raf = 0;
    function apply(p) {
      title.style.transform = 'translateY(calc(-50% - ' + (p * 30).toFixed(3) + 'svh)) scale(' + (1 - p * 0.34).toFixed(4) + ')';
      var fade = 1 - clamp((p - 0.45) / 0.35);
      objs.forEach(function (o) {
        o.m.style.transform = 'translate3d(' + (o.x * p * 130).toFixed(3) + 'vw,' + (o.y * p * 75).toFixed(3) + 'vh,0) scale(' + (1 + p * 3.5).toFixed(4) + ') rotate(' + (o.r + p * 12).toFixed(2) + 'deg)';
        o.m.style.opacity = (o.o * fade).toFixed(3);
      });
      var r = clamp((p - 0.4) / 0.35);
      slogan.style.opacity = r.toFixed(3);
      slogan.style.transform = 'translateY(' + ((1 - r) * 40).toFixed(2) + 'px)';
      slogan.style.visibility = r === 0 ? 'hidden' : 'visible';
      line.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      var t = p >= 0.5 ? 'Выберите направление' : 'Листайте. Танцуйте.';
      if (cap.textContent !== t) cap.textContent = t;
    }
    function update() {
      raf = 0;
      if (reduce.matches) {
        objs.forEach(function (o) { o.m.style.transform = 'rotate(' + o.r + 'deg)'; o.m.style.opacity = (o.o * 0.3).toFixed(2); });
        slogan.style.visibility = 'visible';
        cap.textContent = 'Листайте. Танцуйте.';
        return;
      }
      var rect = sec.getBoundingClientRect();
      apply(clamp(-rect.top / Math.max(1, rect.height - window.innerHeight)));
    }
    function req() { if (!raf) raf = requestAnimationFrame(update); }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    if (reduce.addEventListener) reduce.addEventListener('change', function () { title.style.transform = ''; slogan.removeAttribute('style'); update(); });
    update();
  })();

  /* ---------- КАТАЛОГ ---------- */
  var SRC_VIDEO = 'Описание — из видео студии в 2ГИС';
  var CATS = [
    { id: 'choreo', name: 'Хореография', title: 'Хореография · choreo', items: [
      { short: 'choreo с Элиной', name: 'Хореография с Элиной', img: 'img/choreo-elina-2.jpg', photo: true,
        desc: 'У Элины много работы с музыкальностью, качеством движения, амплитудой, текстурами и разными техниками. Каждая хореография — новое настроение, новая музыка и новый способ двигаться.', src: SRC_VIDEO },
      { short: 'choreo с Каролиной', name: 'Хореография с Каролиной', img: 'img/choreo-karolina.jpg', photo: true,
        desc: 'Хореографии в экспериментальном направлении. Ученики в отзывах пишут об интересных и техничных связках, которые Каролина доступно объясняет.', src: 'Описание — из видео студии и отзыва в 2ГИС' }
    ] },
    { id: 'styles', name: 'Стили', title: 'Афро и хип-хоп', items: [
      { short: 'afro vibe / fusion', name: 'afro vibe / afro fusion', img: 'img/fx/headphones.svg',
        desc: 'Изучение афро-стилей и популярных степов. Хореографии ставят под музыку разных жанров — джаз, соул, хип-хоп, R&B и другие.', src: SRC_VIDEO },
      { short: 'Хип-хоп', name: 'Хип-хоп', img: 'img/hiphop.jpg', photo: true,
        desc: 'Уличный стиль, появившийся в 70-х в Нью-Йорке. Главное в нём — грув, когда тело мягко качается в такт биту, и свободные объёмные движения.', src: SRC_VIDEO }
    ] },
    { id: 'kids', name: 'Дети и подростки', title: 'Группы и команды', items: [
      { short: 'Открытые группы', name: 'Открытые группы', img: 'img/fx/ribbon.svg',
        desc: 'Группы разного возраста ведёт Анжелика. По отзывам родителей, занятия включают не только танцы, но и физподготовку и растяжку.', src: 'По отзывам в 2ГИС. Возраст и расписание — по телефону' },
      { short: 'Команды', name: 'Команды и творческий состав Nova', img: 'img/fx/spotlight.svg',
        desc: 'Закрытые команды, среди них творческий состав Nova. Выступают на танцевальных чемпионатах и городских мероприятиях.', src: 'По отзывам в 2ГИС' }
    ] },
    { id: 'passes', name: 'Абонементы', title: 'Абонементы · цены 2ГИС', items: [
      { short: 'Пробное занятие', name: 'Первое пробное занятие', img: 'img/fx/sneaker.svg', price: '400–900 ₽', unit: 'за первое занятие' },
      { short: 'Разовое занятие', name: 'Разовое занятие', img: 'img/fx/headphones.svg', price: '700–1 500 ₽', unit: 'за занятие' },
      { short: '4 занятия', name: 'Абонемент на 4 занятия', img: 'img/fx/metronome.svg', price: '2 400–4 000 ₽', unit: 'за абонемент' },
      { short: '8 занятий', name: 'Абонемент на 8 занятий', img: 'img/fx/spotlight.svg', price: '4 100–7 000 ₽', unit: 'за абонемент' }
    ] }
  ];
  CATS[3].items.forEach(function (it) { it.desc = 'Цена указана диапазоном в карточке студии в 2ГИС. Сколько стоит ваше направление и группа, уточняйте по телефону.'; it.src = 'Прайс 2ГИС, обновлён 28 августа 2026'; });

  var tabsEl = $('#tabs'), optsEl = $('#opts'), dialRot = $('#dialRot'), wheel = $('#wheel'), host = $('#cardHost');
  var wUp = $('#wUp'), wDown = $('#wDown'), wCount = $('#wCount'), wHint = $('#wHint'), panel = $('#catPanel');
  var cat = 0, sel = 0;

  // деления: 72 штуки через 5°, каждое третье длинное
  (function ticks() {
    var f = document.createDocumentFragment();
    for (var i = 0; i < 72; i++) { var t = document.createElement('span'); t.className = 'tick' + (i % 3 === 0 ? ' long' : ''); t.style.transform = 'rotate(' + (i * 5) + 'deg)'; f.appendChild(t); }
    dialRot.appendChild(f);
  })();

  CATS.forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.id = 'tab-' + c.id; b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'catPanel');
    b.innerHTML = '<span class="n">' + pad(i + 1) + '</span>' + c.name + '<sup>' + c.items.length + '</sup>';
    b.addEventListener('click', function () { setCat(i, false); });
    tabsEl.appendChild(b);
  });
  tabsEl.addEventListener('keydown', function (e) {
    var n = CATS.length, k = e.key, i = cat;
    if (k === 'ArrowRight') i = (cat + 1) % n; else if (k === 'ArrowLeft') i = (cat - 1 + n) % n; else if (k === 'Home') i = 0; else if (k === 'End') i = n - 1; else return;
    e.preventDefault(); setCat(i, true);
  });

  function setCat(i, focus) {
    cat = i; sel = 0;
    Array.prototype.forEach.call(tabsEl.children, function (b, j) {
      b.setAttribute('aria-selected', j === i ? 'true' : 'false'); b.tabIndex = j === i ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', 'tab-' + CATS[i].id);
    if (focus) { tabsEl.children[i].focus(); tabsEl.children[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    buildOpts(); render(true);
  }
  function buildOpts() {
    optsEl.innerHTML = '';
    CATS[cat].items.forEach(function (it, j) {
      var li = document.createElement('li');
      li.className = 'opt'; li.id = 'opt-' + j; li.setAttribute('role', 'option');
      li.innerHTML = '<span class="i">' + pad(j + 1) + '</span><span>' + it.short + '</span><svg class="ico arr" aria-hidden="true"><use href="#i-aur"/></svg>';
      li.addEventListener('click', function () { if (suppressClick) return; select(j); });
      optsEl.appendChild(li);
    });
  }
  function render(newCard) {
    var items = CATS[cat].items, n = items.length;
    Array.prototype.forEach.call(optsEl.children, function (li, j) {
      var off = j - sel, a = Math.abs(off);
      li.style.transform = 'translate3d(' + (-a * 28) + 'px, calc(' + (off * 92) + 'px - 50%), 0) rotate(' + (off * 4) + 'deg)';
      li.style.opacity = a > 2 ? 0 : a === 2 ? 0.38 : 1;
      li.style.visibility = a > 2 ? 'hidden' : 'visible';
      li.classList.toggle('on', off === 0);
      li.setAttribute('aria-selected', off === 0 ? 'true' : 'false');
    });
    optsEl.setAttribute('aria-activedescendant', 'opt-' + sel);
    wheel.setAttribute('aria-activedescendant', 'opt-' + sel);
    dialRot.style.transform = 'rotate(' + (-sel * 24) + 'deg)';
    wUp.disabled = sel === 0; wDown.disabled = sel === n - 1;
    wCount.textContent = pad(sel + 1) + ' / ' + pad(n);
    wHint.textContent = n > 1 ? 'Прокрутите, чтобы выбрать' : 'Один пункт в категории';
    if (newCard) card();
  }
  function card() {
    var c = CATS[cat], it = c.items[sel];
    var media = it.photo
      ? '<img class="photo" src="' + it.img + '" alt="' + it.name + ' — кадр из видео студии в 2ГИС" width="656" height="340"><span class="media-src">Кадр из видео студии в 2ГИС</span>'
      : '<img class="obj-img svc-float" src="' + it.img + '" alt="" aria-hidden="true">';
    var price = it.price
      ? '<span class="price">' + it.price + '</span><span class="unit">' + it.unit + '<br>по данным 2ГИС</span>'
      : '<span class="price ask">Стоимость — уточняйте по телефону</span><a class="unit" href="tel:+79869674888" style="text-decoration:underline">+7 986 967-48-88</a>';
    var el = document.createElement('article');
    el.className = 'card' + (reduce.matches ? '' : ' enter');
    el.setAttribute('aria-live', 'polite'); el.setAttribute('aria-atomic', 'true');
    el.innerHTML = '<div class="media">' + media + '<span class="media-cap">Муза / ' + pad(cat + 1) + '.' + pad(sel + 1) + '</span></div>' +
      '<div class="card-meta"><span>' + c.title + '</span><span>' + pad(sel + 1) + ' — ' + pad(c.items.length) + '</span></div>' +
      '<h3>' + it.name + '</h3><p class="desc">' + it.desc + '</p>' + (it.src ? '<p class="src">' + it.src + '</p>' : '') +
      '<div class="price-gap"></div><div class="price-row">' + price + '</div>';
    host.innerHTML = ''; host.appendChild(el);
  }
  function select(j) {
    var n = CATS[cat].items.length; j = clamp(j, 0, n - 1);
    if (j === sel) return false;
    sel = j; render(true); return true;
  }
  wUp.addEventListener('click', function () { select(sel - 1); });
  wDown.addEventListener('click', function () { select(sel + 1); });

  // колёсико: накопление |deltaY| > 36, пауза 320ms, на краях — отдаём прокрутку странице
  var acc = 0, lock = 0;
  wheel.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    var dir = e.deltaY > 0 ? 1 : -1, n = CATS[cat].items.length;
    if ((dir < 0 && sel === 0) || (dir > 0 && sel === n - 1)) { acc = 0; return; }
    e.preventDefault();
    var now = performance.now();
    if (now < lock) return;
    acc += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
    if (acc > 36) { acc = 0; lock = now + 320; select(sel + dir); }
  }, { passive: false });

  // свайп: |dy| > 32 — один шаг; после свайпа гасим случайный click
  var py = null, suppressClick = false;
  wheel.addEventListener('pointerdown', function (e) { py = e.clientY; });
  wheel.addEventListener('pointerup', function (e) {
    if (py == null) return;
    var dy = e.clientY - py; py = null;
    if (Math.abs(dy) > 32) { select(sel + (dy < 0 ? 1 : -1)); suppressClick = true; setTimeout(function () { suppressClick = false; }, 0); }
  });
  wheel.addEventListener('pointercancel', function () { py = null; });

  wheel.addEventListener('keydown', function (e) {
    var n = CATS[cat].items.length, k = e.key;
    if (k === 'ArrowDown') select(sel + 1); else if (k === 'ArrowUp') select(sel - 1); else if (k === 'Home') select(0); else if (k === 'End') select(n - 1); else return;
    e.preventDefault();
  });

  setCat(0, false);

  /* ---------- ОТЗЫВЫ: лента листов ---------- */
  (function lane() {
    var el = $('#lane'), prevB = $('#lPrev'), nextB = $('#lNext'), cnt = $('#lCount');
    if (!el) return;
    var sheets = Array.prototype.slice.call(el.children), n = sheets.length, raf = 0;
    function step() { return sheets.length > 1 ? sheets[1].offsetLeft - sheets[0].offsetLeft : el.clientWidth; }
    function idx() { return clamp(Math.round(el.scrollLeft / step()), 0, n - 1); }
    function upd() {
      raf = 0;
      var i = idx(), max = el.scrollWidth - el.clientWidth - 2;
      cnt.textContent = pad(i + 1) + ' / ' + pad(n);
      prevB.disabled = el.scrollLeft <= 2; nextB.disabled = el.scrollLeft >= max;
    }
    function go(d) { el.scrollBy({ left: d * step(), behavior: reduce.matches ? 'auto' : 'smooth' }); }
    prevB.addEventListener('click', function () { go(-1); });
    nextB.addEventListener('click', function () { go(1); });
    el.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); }
    });
    window.addEventListener('resize', upd);
    upd();
  })();

  /* ---------- FAQ: один открыт, первый открыт по умолчанию ---------- */
  var qs = Array.prototype.slice.call(document.querySelectorAll('#faqList .q button'));
  qs.forEach(function (b) {
    b.addEventListener('click', function () {
      var wasOpen = b.getAttribute('aria-expanded') === 'true';
      qs.forEach(function (o) {
        o.setAttribute('aria-expanded', 'false');
        document.getElementById(o.getAttribute('aria-controls')).hidden = true;
        o.querySelector('use').setAttribute('href', '#i-plus');
      });
      if (!wasOpen) {
        b.setAttribute('aria-expanded', 'true');
        document.getElementById(b.getAttribute('aria-controls')).hidden = false;
        b.querySelector('use').setAttribute('href', '#i-minus');
      }
    });
  });

  /* ---------- ФОРМА: только готовит текст ---------- */
  var form = $('#suForm'), dirSel = $('#fDir'), status = $('#suStatus'), prev = $('#suPreview');
  CATS.forEach(function (c) {
    var g = document.createElement('optgroup'); g.label = c.name;
    c.items.forEach(function (it) { var o = document.createElement('option'); o.value = it.name; o.textContent = it.name; g.appendChild(o); });
    dirSel.appendChild(g);
  });
  var TG = 'https://t.me/+79869674888', WA = 'https://wa.me/79869674888';
  var lastAct = 'tg';
  form.querySelectorAll('button[data-act]').forEach(function (b) { b.addEventListener('click', function () { lastAct = b.dataset.act; }); });

  function setErr(input, id, msg) {
    $('#' + id).textContent = msg || '';
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
    return Promise.resolve(fallback());
    function fallback() {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(t); return ok;
    }
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var act = (e.submitter && e.submitter.dataset.act) || lastAct;
    var nI = $('#fName'), pI = $('#fPhone');
    var name = nI.value.trim(), digits = pI.value.replace(/\D/g, ''), first = null;
    if (name.length < 2) { setErr(nI, 'eName', 'Укажите имя — не меньше двух букв'); first = first || nI; } else setErr(nI, 'eName');
    if (!(digits.length === 11 && /^[78]/.test(digits))) { setErr(pI, 'ePhone', 'Введите телефон в формате +7 (999) 123-45-67'); first = first || pI; } else setErr(pI, 'ePhone');
    if (first) { first.focus(); status.textContent = ''; return; }
    var phone = '+7 ' + digits.slice(1, 4) + ' ' + digits.slice(4, 7) + '-' + digits.slice(7, 9) + '-' + digits.slice(9);
    var lines = ['Здравствуйте! Хочу записаться в «Музу».', 'Имя: ' + name, 'Телефон: ' + phone, 'Направление: ' + (dirSel.value || 'пока не знаю, нужна консультация')];
    var com = $('#fCom').value.trim(); if (com) lines.push('Комментарий: ' + com);
    var text = lines.join('\n');
    prev.textContent = text; prev.hidden = false;
    if (act === 'wa') {
      window.open(WA + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
      status.textContent = 'Открываем WhatsApp с готовым текстом. Отправьте сообщение сами.';
      return;
    }
    copy(text).then(function (ok) {
      if (act === 'tg') {
        window.open(TG, '_blank', 'noopener');
        status.textContent = ok ? 'Текст скопирован. В открывшемся чате Telegram вставьте его и отправьте.' : 'Не удалось скопировать автоматически — скопируйте текст ниже и вставьте в Telegram.';
      } else {
        status.textContent = ok ? 'Текст скопирован — вставьте его в любой мессенджер.' : 'Скопируйте текст ниже вручную.';
      }
    });
  });
})();
