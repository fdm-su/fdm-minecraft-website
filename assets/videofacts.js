(function () {
  'use strict';

  var DB_NAME = 'fdm_videofacts';
  var STORE = 'videos';

  var dbPromise = null;

  function openDB() {
    if (!dbPromise) {
      dbPromise = new Promise(function (resolve, reject) {
        if (!('indexedDB' in window)) {
          reject(new Error('браузер не поддерживает IndexedDB'));
          return;
        }
        var req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error || new Error('ошибка открытия хранилища')); };
      });
    }
    return dbPromise;
  }

  function getAllVideos() {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, 'readonly');
        var req = t.objectStore(STORE).getAll();
        req.onsuccess = function () { resolve(req.result || []); };
        req.onerror = function () { reject(req.error || new Error('ошибка чтения')); };
      });
    });
  }

  function saveVideo(rec) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, 'readwrite');
        var req = t.objectStore(STORE).put(rec);
        req.onerror = function () { reject(req.error || new Error('ошибка записи')); };
        t.oncomplete = function () { resolve(); };
        t.onerror = function () { reject(t.error || new Error('ошибка записи')); };
        t.onabort = function () { reject(t.error || new Error('транзакция прервана')); };
      });
    });
  }

  function removeVideo(id) {
    return openDB().then(function (db) {
      return new Promise(function (resolve, reject) {
        var t = db.transaction(STORE, 'readwrite');
        var req = t.objectStore(STORE).delete(id);
        req.onerror = function () { reject(req.error || new Error('ошибка удаления')); };
        t.oncomplete = function () { resolve(); };
        t.onerror = function () { reject(t.error || new Error('ошибка удаления')); };
        t.onabort = function () { reject(t.error || new Error('транзакция прервана')); };
      });
    });
  }

  function el(tag, className, text) {
    var n = document.createElement(tag);
    if (className) n.className = className;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function recKind(rec) {
    return rec && rec.kind === 'short' ? 'short' : 'video';
  }

  function formatSize(bytes) {
    if (bytes === undefined || bytes === null) return '';
    if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(2).replace('.', ',') + ' ГБ';
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' МБ';
    if (bytes >= 1024) return Math.round(bytes / 1024) + ' КБ';
    return bytes + ' Б';
  }

  function formatDate(ts) {
    if (!ts) return '';
    try {
      return new Date(ts).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
    } catch (e) {
      return '';
    }
  }

  function injectStyle() {
    if (document.getElementById('vf-style')) return;
    var st = document.createElement('style');
    st.id = 'vf-style';
    st.textContent = [
      '.vf-root{display:flex;flex-direction:column;gap:1.5rem;color:hsl(var(--foreground))}',
      '.vf-head{text-align:center;margin-bottom:.25rem}',
      '.vf-title{font-size:1.5rem;line-height:2rem;font-weight:700;margin:0 0 .6rem;background:linear-gradient(90deg,hsl(var(--primary)),hsl(var(--accent)));-webkit-background-clip:text;background-clip:text;color:transparent}',
      '.vf-sub{color:hsl(var(--muted-foreground));font-size:.9rem;margin:0}',
      '.vf-home-row{display:flex;justify-content:flex-start}',
      '.vf-home-btn{display:inline-flex;align-items:center;gap:.4rem;background:hsl(var(--muted));color:hsl(var(--foreground));border:1px solid hsl(var(--border));border-radius:.5rem;padding:.5rem 1rem;font-weight:600;font-size:.85rem;cursor:pointer;text-decoration:none;font-family:inherit;transition:filter .15s ease,border-color .15s ease}',
      '.vf-home-btn:hover{filter:brightness(1.12);border-color:hsl(var(--primary))}',
      '.vf-tabs{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap}',
      '.vf-subtab{background:hsl(var(--muted));color:hsl(var(--foreground));border:1px solid hsl(var(--border));border-radius:999px;padding:.55rem 1.2rem;font-weight:700;font-size:.9rem;cursor:pointer;font-family:inherit;transition:filter .15s ease,background .15s ease}',
      '.vf-subtab:hover{filter:brightness(1.12)}',
      '.vf-subtab--active{background:linear-gradient(90deg,hsl(var(--primary)),hsl(var(--accent)));color:#fff;border-color:transparent}',
      '.vf-form{background:hsl(var(--card));border:1px solid hsl(var(--border));border-radius:.75rem;padding:1.25rem;display:grid;grid-template-columns:1fr;gap:1rem}',
      '@media (min-width:640px){.vf-form{grid-template-columns:1fr 1fr}}',
      '.vf-field{display:flex;flex-direction:column;gap:.35rem;min-width:0}',
      '.vf-field--full{grid-column:1/-1}',
      '.vf-label{font-size:.8rem;font-weight:600;color:hsl(var(--muted-foreground))}',
      '.vf-input{background:hsl(var(--background));border:1px solid hsl(var(--border));border-radius:.5rem;padding:.65rem .8rem;color:hsl(var(--foreground));font-size:.95rem;width:100%;box-sizing:border-box;font-family:inherit}',
      '.vf-input:focus{outline:none;border-color:hsl(var(--primary))}',
      '.vf-input::placeholder{color:hsl(var(--muted-foreground));opacity:.8}',
      '.vf-actions{grid-column:1/-1;display:flex;align-items:center;gap:1rem;flex-wrap:wrap}',
      '.vf-btn{background:hsl(var(--primary));color:hsl(var(--primary-foreground));border:none;border-radius:.5rem;padding:.7rem 1.4rem;font-weight:700;cursor:pointer;font-size:.95rem;font-family:inherit;transition:filter .15s ease}',
      '.vf-btn:hover{filter:brightness(1.08)}',
      '.vf-btn:disabled{opacity:.6;cursor:wait}',
      '.vf-btn--ghost{background:hsl(var(--muted));color:hsl(var(--foreground))}',
      '.vf-btn--danger{background:hsl(var(--destructive));color:hsl(var(--destructive-foreground))}',
      '.vf-note{color:hsl(var(--muted-foreground));font-size:.8rem;line-height:1.35}',
      '.vf-msg{grid-column:1/-1;font-size:.85rem;min-height:1.1rem}',
      '.vf-msg--error{color:#f87171}',
      '.vf-msg--ok{color:hsl(var(--primary))}',
      '.vf-list{display:grid;grid-template-columns:1fr;gap:1.25rem}',
      '@media (min-width:768px){.vf-list{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '.vf-card{background:hsl(var(--card));border:1px solid hsl(var(--border));border-radius:.75rem;overflow:hidden;display:flex;flex-direction:column}',
      '.vf-video{width:100%;max-height:380px;background:#000;display:block}',
      '.vf-card-body{padding:1rem;display:flex;flex-direction:column;gap:.5rem}',
      '.vf-view{display:flex;flex-direction:column;gap:.4rem}',
      '.vf-card-title{font-weight:700;font-size:1.05rem;margin:0;word-break:break-word}',
      '.vf-card-author{color:hsl(var(--muted-foreground));font-size:.9rem;margin:0}',
      '.vf-card-meta{color:hsl(var(--muted-foreground));font-size:.75rem;opacity:.8;margin:0}',
      '.vf-card-actions{display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.35rem}',
      '.vf-card-actions .vf-btn{padding:.45rem .9rem;font-size:.8rem}',
      '.vf-edit{display:flex;flex-direction:column;gap:.5rem}',
      '.vf-edit-row{display:flex;gap:.5rem;flex-wrap:wrap}',
      '.vf-edit-row .vf-input{flex:1 1 140px;min-width:0}',
      '.vf-empty{text-align:center;color:hsl(var(--muted-foreground));padding:2rem 1rem;border:1px dashed hsl(var(--border));border-radius:.75rem}',
      '.vf-list--shorts{grid-template-columns:repeat(auto-fill,minmax(190px,1fr));align-items:start}',
      '.vf-video--short{aspect-ratio:9/16;max-height:none;object-fit:cover}',
      '.vf-badge{display:inline-block;align-self:flex-start;background:hsl(var(--accent));color:hsl(var(--accent-foreground));font-size:.68rem;font-weight:700;padding:.15rem .5rem;border-radius:999px;letter-spacing:.03em;text-transform:uppercase}'
    ].join('\n');
    document.head.appendChild(st);
  }

  function mount(root) {
    if (!root || root.dataset.vfMounted === '1') return;
    root.dataset.vfMounted = '1';
    injectStyle();
    root.classList.add('vf-root');

    var objectUrls = [];
    var records = [];
    var activeKind = 'video';

    function goHome() {
      var btns = document.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (root.contains(b)) continue;
        var t = (b.textContent || '').replace(/\s+/g, ' ').trim();
        if (t === 'На главную' || t === 'Главная') { b.click(); return true; }
      }
      return false;
    }

    var homeRow = el('div', 'vf-home-row');
    var homeLink = document.createElement('a');
    homeLink.className = 'vf-home-btn';
    homeLink.href = location.pathname.replace(/\/about\/?$/, '/');
    homeLink.textContent = '← В главное меню';
    homeLink.addEventListener('click', function (ev) {
      if (goHome()) ev.preventDefault();
    });
    homeRow.appendChild(homeLink);
    root.appendChild(homeRow);

    var head = el('div', 'vf-head');
    head.appendChild(el('h2', 'vf-title', '🎥 ВидеоФакты'));
    head.appendChild(el('p', 'vf-sub', 'Видеоролики и короткие Shorts о сервере: загружайте видео, указывайте название и автора.'));
    root.appendChild(head);

    // подвкладки: Видео / Shorts
    var tabsWrap = el('div', 'vf-tabs');
    var videoTab = el('button', 'vf-subtab vf-subtab--active', 'Видео (0)');
    videoTab.type = 'button';
    var shortsTab = el('button', 'vf-subtab', 'Shorts (0)');
    shortsTab.type = 'button';
    tabsWrap.appendChild(videoTab);
    tabsWrap.appendChild(shortsTab);
    root.appendChild(tabsWrap);

    var form = el('form', 'vf-form');
    form.noValidate = true;

    var fileWrap = el('div', 'vf-field vf-field--full');
    var fileLabel = el('label', 'vf-label', 'Видеофайл');
    fileLabel.setAttribute('for', 'vf-file');
    var fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'video/*';
    fileInput.id = 'vf-file';
    fileInput.className = 'vf-input';
    fileWrap.appendChild(fileLabel);
    fileWrap.appendChild(fileInput);

    var titleWrap = el('div', 'vf-field');
    var titleLabel = el('label', 'vf-label', 'Название');
    titleLabel.setAttribute('for', 'vf-title-input');
    var titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.id = 'vf-title-input';
    titleInput.className = 'vf-input';
    titleInput.placeholder = 'Например: Эпоха начал';
    titleInput.maxLength = 120;
    titleWrap.appendChild(titleLabel);
    titleWrap.appendChild(titleInput);

    var authorWrap = el('div', 'vf-field');
    var authorLabel = el('label', 'vf-label', 'Автор');
    authorLabel.setAttribute('for', 'vf-author-input');
    var authorInput = document.createElement('input');
    authorInput.type = 'text';
    authorInput.id = 'vf-author-input';
    authorInput.className = 'vf-input';
    authorInput.placeholder = 'Ник или имя автора';
    authorInput.maxLength = 80;
    authorWrap.appendChild(authorLabel);
    authorWrap.appendChild(authorInput);

    var kindWrap = el('div', 'vf-field');
    var kindLabel = el('label', 'vf-label', 'Тип видео');
    kindLabel.setAttribute('for', 'vf-kind');
    var kindSelect = document.createElement('select');
    kindSelect.id = 'vf-kind';
    kindSelect.className = 'vf-input';
    var optVideo = document.createElement('option');
    optVideo.value = 'video';
    optVideo.textContent = 'Обычное видео';
    var optShort = document.createElement('option');
    optShort.value = 'short';
    optShort.textContent = 'Shorts (вертикальное)';
    kindSelect.appendChild(optVideo);
    kindSelect.appendChild(optShort);
    kindWrap.appendChild(kindLabel);
    kindWrap.appendChild(kindSelect);

    var actions = el('div', 'vf-actions');
    var submitBtn = el('button', 'vf-btn', 'Загрузить видео');
    submitBtn.type = 'submit';
    var note = el('span', 'vf-note', 'Видео сохраняется локально в этом браузере и видно только на этом устройстве.');
    actions.appendChild(submitBtn);
    actions.appendChild(note);

    var msg = el('div', 'vf-msg');
    msg.setAttribute('role', 'status');

    form.appendChild(fileWrap);
    form.appendChild(titleWrap);
    form.appendChild(authorWrap);
    form.appendChild(kindWrap);
    form.appendChild(actions);
    form.appendChild(msg);
    root.appendChild(form);

    var listWrap = el('div', 'vf-list');
    root.appendChild(listWrap);
    var emptyEl = el('div', 'vf-empty', 'Пока нет видео. Загрузите первое видео о сервере!');
    root.appendChild(emptyEl);

    function setMsg(text, type) {
      msg.textContent = text || '';
      msg.className = 'vf-msg' + (type ? ' vf-msg--' + type : '');
    }

    function revokeAll() {
      objectUrls.forEach(function (u) {
        try { URL.revokeObjectURL(u); } catch (e) {}
      });
      objectUrls = [];
    }

    function buildCard(rec) {
      var isShort = recKind(rec) === 'short';
      var card = el('article', 'vf-card' + (isShort ? ' vf-card--short' : ''));
      var url = URL.createObjectURL(rec.blob);
      objectUrls.push(url);

      var video = document.createElement('video');
      video.className = 'vf-video' + (isShort ? ' vf-video--short' : '');
      video.controls = true;
      video.preload = 'metadata';
      video.src = url;
      card.appendChild(video);

      var body = el('div', 'vf-card-body');

      var view = el('div', 'vf-view');
      if (isShort) view.appendChild(el('span', 'vf-badge', 'Shorts'));
      var h3 = el('h3', 'vf-card-title', rec.title || '');
      var authorP = el('p', 'vf-card-author', 'Автор: ' + (rec.author || ''));
      var metaText = [];
      if (rec.createdAt) metaText.push(formatDate(rec.createdAt));
      if (rec.size) metaText.push(formatSize(rec.size));
      var meta = el('p', 'vf-card-meta', metaText.join(' · '));
      var actionsRow = el('div', 'vf-card-actions');
      var editBtn = el('button', 'vf-btn vf-btn--ghost', 'Редактировать');
      editBtn.type = 'button';
      var delBtn = el('button', 'vf-btn vf-btn--danger', 'Удалить');
      delBtn.type = 'button';
      actionsRow.appendChild(editBtn);
      actionsRow.appendChild(delBtn);
      view.appendChild(h3);
      view.appendChild(authorP);
      view.appendChild(meta);
      view.appendChild(actionsRow);

      var editForm = el('form', 'vf-edit');
      editForm.noValidate = true;
      editForm.style.display = 'none';
      var eRow = el('div', 'vf-edit-row');
      var eTitle = document.createElement('input');
      eTitle.type = 'text';
      eTitle.className = 'vf-input';
      eTitle.value = rec.title || '';
      eTitle.maxLength = 120;
      eTitle.placeholder = 'Название';
      var eAuthor = document.createElement('input');
      eAuthor.type = 'text';
      eAuthor.className = 'vf-input';
      eAuthor.value = rec.author || '';
      eAuthor.maxLength = 80;
      eAuthor.placeholder = 'Автор';
      eRow.appendChild(eTitle);
      eRow.appendChild(eAuthor);
      var eActions = el('div', 'vf-card-actions');
      var saveBtn = el('button', 'vf-btn', 'Сохранить');
      saveBtn.type = 'submit';
      var cancelBtn = el('button', 'vf-btn vf-btn--ghost', 'Отмена');
      cancelBtn.type = 'button';
      eActions.appendChild(saveBtn);
      eActions.appendChild(cancelBtn);
      editForm.appendChild(eRow);
      editForm.appendChild(eActions);

      body.appendChild(view);
      body.appendChild(editForm);
      card.appendChild(body);

      editBtn.addEventListener('click', function () {
        view.style.display = 'none';
        editForm.style.display = '';
        eTitle.focus();
      });

      cancelBtn.addEventListener('click', function () {
        editForm.style.display = 'none';
        view.style.display = '';
        eTitle.value = rec.title || '';
        eAuthor.value = rec.author || '';
      });

      editForm.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var nt = eTitle.value.trim();
        var na = eAuthor.value.trim();
        if (!nt) { setMsg('Укажите название видео', 'error'); eTitle.focus(); return; }
        if (!na) { setMsg('Укажите автора', 'error'); eAuthor.focus(); return; }
        var updated = Object.assign({}, rec, { title: nt, author: na });
        saveVideo(updated).then(function () {
          rec.title = nt;
          rec.author = na;
          h3.textContent = nt;
          authorP.textContent = 'Автор: ' + na;
          editForm.style.display = 'none';
          view.style.display = '';
          setMsg('Изменения сохранены', 'ok');
        }, function (err) {
          setMsg('Не удалось сохранить изменения: ' + (err && err.message ? err.message : 'ошибка'), 'error');
        });
      });

      delBtn.addEventListener('click', function () {
        if (!window.confirm('Удалить видео «' + (rec.title || '') + '»?')) return;
        removeVideo(rec.id).then(function () {
          records = records.filter(function (r) { return r.id !== rec.id; });
          render();
          setMsg('Видео удалено', 'ok');
        }, function (err) {
          setMsg('Не удалось удалить видео: ' + (err && err.message ? err.message : 'ошибка'), 'error');
        });
      });

      return card;
    }

    function updateTabs() {
      var vCount = 0, sCount = 0;
      records.forEach(function (r) { if (recKind(r) === 'short') sCount++; else vCount++; });
      videoTab.textContent = 'Видео (' + vCount + ')';
      shortsTab.textContent = 'Shorts (' + sCount + ')';
      videoTab.className = 'vf-subtab' + (activeKind === 'video' ? ' vf-subtab--active' : '');
      shortsTab.className = 'vf-subtab' + (activeKind === 'short' ? ' vf-subtab--active' : '');
      videoTab.setAttribute('aria-pressed', activeKind === 'video' ? 'true' : 'false');
      shortsTab.setAttribute('aria-pressed', activeKind === 'short' ? 'true' : 'false');
    }

    function render() {
      revokeAll();
      listWrap.innerHTML = '';
      updateTabs();
      if (!root.isConnected) return;
      var visible = records.filter(function (r) { return recKind(r) === activeKind; });
      listWrap.className = 'vf-list' + (activeKind === 'short' ? ' vf-list--shorts' : '');
      if (!visible.length) {
        emptyEl.textContent = activeKind === 'short'
          ? 'Пока нет Shorts. Загрузите первое вертикальное видео!'
          : 'Пока нет видео. Загрузите первое видео о сервере!';
        emptyEl.style.display = '';
        listWrap.style.display = 'none';
        return;
      }
      emptyEl.style.display = 'none';
      listWrap.style.display = '';
      visible.forEach(function (rec) {
        listWrap.appendChild(buildCard(rec));
      });
    }

    function setKind(kind) {
      activeKind = kind === 'short' ? 'short' : 'video';
      kindSelect.value = activeKind;
      render();
    }

    videoTab.addEventListener('click', function () { setKind('video'); });
    shortsTab.addEventListener('click', function () { setKind('short'); });
    kindSelect.addEventListener('change', function () { setKind(kindSelect.value); });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var file = fileInput.files && fileInput.files[0];
      var title = titleInput.value.trim();
      var author = authorInput.value.trim();
      var kind = kindSelect.value === 'short' ? 'short' : 'video';
      if (!file) { setMsg('Выберите видеофайл', 'error'); fileInput.focus(); return; }
      if (file.type && file.type.indexOf('video/') !== 0) {
        setMsg('Выбранный файл не является видео', 'error');
        return;
      }
      if (!title) { setMsg('Укажите название видео', 'error'); titleInput.focus(); return; }
      if (!author) { setMsg('Укажите автора', 'error'); authorInput.focus(); return; }

      setMsg('Сохранение видео…', '');
      submitBtn.disabled = true;

      var rec = {
        id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 8),
        kind: kind,
        title: title,
        author: author,
        fileName: file.name || 'video',
        type: file.type || 'video/mp4',
        size: file.size,
        createdAt: Date.now(),
        blob: file
      };

      saveVideo(rec).then(function () {
        records.unshift(rec);
        records.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
        activeKind = kind;
        form.reset();
        kindSelect.value = activeKind;
        render();
        submitBtn.disabled = false;
        setMsg((kind === 'short' ? 'Shorts «' : 'Видео «') + title + '» добавлено', 'ok');
      }, function (err) {
        submitBtn.disabled = false;
        setMsg('Не удалось сохранить видео: ' + (err && err.message ? err.message : 'ошибка браузера') + '. Возможно, недостаточно места в хранилище.', 'error');
      });
    });

    getAllVideos().then(function (list) {
      records = (list || []).slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
      render();
    }, function (err) {
      setMsg('Хранилище видео недоступно: ' + (err && err.message ? err.message : 'ошибка'), 'error');
      emptyEl.style.display = '';
    });
  }

  function check() {
    var root = document.getElementById('videofacts-app');
    if (root && root.dataset.vfMounted !== '1') {
      try { mount(root); } catch (e) { /* не ломаем страницу */ }
    }
  }

  function start() {
    if (!document.body) return;
    var obs = new MutationObserver(check);
    obs.observe(document.body, { childList: true, subtree: true });
    check();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
