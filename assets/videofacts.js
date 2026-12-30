(function () {
  'use strict';

  var DB_NAME = 'fdm_videofacts';
  var STORE = 'videos';

  var BUILTIN_VIDEOS = [
    {
      id: 'builtin-cwU6g-nCRTI',
      builtin: true,
      kind: 'video',
      url: '/fdm-minecraft-website/assets/videofacts/videos/cwU6g-nCRTI.mp4',
      title: 'Сервер свободы: 50 фактов о Freedom',
      author: 'lopalopa',
      provider: 'Видео на сайте',
      embedUrl: '',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/cwU6g-nCRTI.jpg',
      direct: true
    },
    {
      id: 'builtin-rBpnjAd5Ec4',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/rBpnjAd5Ec4',
      title: 'Freedom',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/rBpnjAd5Ec4',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/rBpnjAd5Ec4.jpg',
      direct: false
    },
    {
      id: 'builtin-Fvt4Sd3zOTw',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/Fvt4Sd3zOTw',
      title: 'ТЦ - место встреч! #майнкрафт #ТЦ #Freedom',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/Fvt4Sd3zOTw',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/Fvt4Sd3zOTw.jpg',
      direct: false
    },
    {
      id: 'builtin-xXyfIABMchA',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/xXyfIABMchA',
      title: 'Ванильная эпоха и эпоха начал. #майнкрафт #Freedom #minecraft',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/xXyfIABMchA',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/xXyfIABMchA.jpg',
      direct: false
    },
    {
      id: 'builtin-Rlqtg2vd4hg',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/Rlqtg2vd4hg',
      title: 'Деревня новичков. #minecraft #майнкрафт #freedom',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/Rlqtg2vd4hg',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/Rlqtg2vd4hg.jpg',
      direct: false
    },
    {
      id: 'builtin-CDHs_youfuM',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/CDHs_youfuM',
      title: 'Восход - самая популярная база! #майнкрафт #minecraft #freedom',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/CDHs_youfuM',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/CDHs_youfuM.jpg',
      direct: false
    },
    {
      id: 'builtin-ggAFDu9qlRI',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/ggAFDu9qlRI',
      title: 'Нелегальные предметы! #freedom #майнкрафт #minecraft',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/ggAFDu9qlRI',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/ggAFDu9qlRI.jpg',
      direct: false
    },
    {
      id: 'builtin-fJ-QAgNNfNs',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/fJ-QAgNNfNs',
      title: 'БАН. #freedom #minecraft #майнкрафт',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/fJ-QAgNNfNs',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/fJ-QAgNNfNs.jpg',
      direct: false
    },
    {
      id: 'builtin-G09Ws2LbUyg',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/G09Ws2LbUyg',
      title: 'Граница мира. #freedom #майнкрафт #minecraft',
      author: 'lopalopa',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/G09Ws2LbUyg',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/G09Ws2LbUyg.jpg',
      direct: false
    },
    {
      id: 'builtin-Wn-TNYJVRuA',
      builtin: true,
      kind: 'video',
      url: 'https://www.youtube.com/watch?v=Wn-TNYJVRuA',
      title: 'Первое видео, Знакомство',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/Wn-TNYJVRuA',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/Wn-TNYJVRuA.jpg',
      direct: false
    },
    {
      id: 'builtin-_MSWI1r8tFk',
      builtin: true,
      kind: 'video',
      url: 'https://www.youtube.com/watch?v=_MSWI1r8tFk',
      title: 'Что такое ТЦ, и его особенности',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/_MSWI1r8tFk',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/_MSWI1r8tFk.jpg',
      direct: false
    },
    {
      id: 'builtin-Cg4TvUnQbsk',
      builtin: true,
      kind: 'video',
      url: 'https://www.youtube.com/watch?v=Cg4TvUnQbsk',
      title: 'ПОЗДРАВЛЕНИЕ С 2026!!!',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/Cg4TvUnQbsk',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/Cg4TvUnQbsk.jpg',
      direct: false
    },
    {
      id: 'builtin--9xJsxyQTa8',
      builtin: true,
      kind: 'video',
      url: 'https://www.youtube.com/watch?v=-9xJsxyQTa8',
      title: 'FREEDOM. История кланов',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/-9xJsxyQTa8',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/-9xJsxyQTa8.jpg',
      direct: false
    },
    {
      id: 'builtin-gji6UfsHyuc',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/gji6UfsHyuc',
      title: 'ТОП 3 КЛАНОВ СЕРВЕРА FREEEDOM #shorts #майнкрафт #minecraft #подпишись',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/gji6UfsHyuc',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/gji6UfsHyuc.jpg',
      direct: false
    },
    {
      id: 'builtin-o1KP2Ba8uR4',
      builtin: true,
      kind: 'short',
      url: 'https://www.youtube.com/shorts/o1KP2Ba8uR4',
      title: '#minecraft #мем #memes #майнкрафт #мемы',
      author: 'Kiman',
      provider: 'YouTube',
      embedUrl: 'https://www.youtube.com/embed/o1KP2Ba8uR4',
      thumbnail: '/fdm-minecraft-website/assets/videofacts/thumbs/o1KP2Ba8uR4.jpg',
      direct: false
    }
  ];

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

  function withBuiltins(stored) {
    var out = (stored || []).slice();
    var ids = {};
    out.forEach(function (r) { ids[r.id] = true; });
    for (var i = BUILTIN_VIDEOS.length - 1; i >= 0; i--) {
      var b = BUILTIN_VIDEOS[i];
      if (!ids[b.id]) out.push(Object.assign({}, b));
    }
    out.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
    return out;
  }

  function formatSize(bytes) {
    if (bytes === undefined || bytes === null) return '';
    if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(2).replace('.', ',') + ' ГБ';
    if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1).replace('.', ',') + ' МБ';
    if (bytes >= 1024) return Math.round(bytes / 1024) + ' КБ';
    return bytes + ' Б';
  }

  function normalizeUrl(raw) {
    var u = (raw || '').trim();
    if (!u) return null;
    if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
    try {
      var parsed = new URL(u);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
      return parsed;
    } catch (e) {
      return null;
    }
  }

  function parseVideo(parsedUrl) {
    var host = parsedUrl.hostname.toLowerCase().replace(/^www\./, '');
    var path = parsedUrl.pathname;
    var full = parsedUrl.href;
    var hostShort = host.replace(/^m\./, '').replace(/^music\./, '');

    // YouTube
    var ytId = '';
    var kindHint = '';
    if (host === 'youtu.be') {
      var seg = (path.split('/').filter(Boolean)[0] || '');
      if (/^[A-Za-z0-9_-]{11}$/.test(seg)) ytId = seg;
    } else if (hostShort === 'youtube.com' || hostShort === 'youtube-nocookie.com') {
      if (path === '/watch') {
        var v = parsedUrl.searchParams.get('v') || '';
        if (/^[A-Za-z0-9_-]{11}$/.test(v)) ytId = v;
      } else {
        var ytMatch = path.match(/^\/(shorts|embed|live|v)\/([A-Za-z0-9_-]{11})/);
        if (ytMatch) {
          ytId = ytMatch[2];
          if (ytMatch[1] === 'shorts') kindHint = 'short';
        }
      }
    }
    if (ytId) {
      return {
        provider: 'youtube',
        id: ytId,
        embedUrl: 'https://www.youtube.com/embed/' + ytId,
        thumbnail: 'https://i.ytimg.com/vi/' + ytId + '/hqdefault.jpg',
        canonical: 'https://www.youtube.com/watch?v=' + ytId,
        kindHint: kindHint,
        direct: false,
        titleFromUrl: ''
      };
    }

    // Vimeo
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      var vm = path.match(/(?:video\/)?(\d{4,})/);
      if (vm) {
        return {
          provider: 'vimeo',
          id: vm[1],
          embedUrl: 'https://player.vimeo.com/video/' + vm[1],
          thumbnail: '',
          canonical: 'https://vimeo.com/' + vm[1],
          kindHint: '',
          direct: false,
          titleFromUrl: ''
        };
      }
    }

    // RuTube
    if (host === 'rutube.ru') {
      var rt = path.match(/^\/(?:video|shorts|play\/embed)\/([A-Za-z0-9]+)/);
      if (rt) {
        return {
          provider: 'rutube',
          id: rt[1],
          embedUrl: 'https://rutube.ru/play/embed/' + rt[1],
          thumbnail: '',
          canonical: full,
          kindHint: /^\/shorts\//.test(path) ? 'short' : '',
          direct: false,
          titleFromUrl: ''
        };
      }
    }

    // VK Video
    if (host === 'vk.com' || host === 'vkvideo.ru' || host === 'vk.ru') {
      var vk = full.match(/video(-?\d+)_(\d+)/);
      if (vk) {
        var emb = 'https://vk.com/video_ext.php?oid=' + vk[1] + '&id=' + vk[2];
        var hash = parsedUrl.searchParams.get('hash');
        if (hash) emb += '&hash=' + encodeURIComponent(hash);
        return {
          provider: 'vk',
          id: vk[1] + '_' + vk[2],
          embedUrl: emb,
          thumbnail: '',
          canonical: full,
          kindHint: '',
          direct: false,
          titleFromUrl: ''
        };
      }
    }

    // Direct video file
    if (/\.(mp4|m4v|webm|ogg|ogv|mov)$/i.test(path)) {
      var fileName = '';
      try { fileName = decodeURIComponent(path.split('/').pop() || ''); } catch (e) { fileName = path.split('/').pop() || ''; }
      return {
        provider: 'file',
        id: '',
        embedUrl: '',
        thumbnail: '',
        canonical: full,
        kindHint: '',
        direct: true,
        titleFromUrl: fileName.replace(/\.[^.]+$/, '')
      };
    }

    return {
      provider: 'link',
      id: '',
      embedUrl: '',
      thumbnail: '',
      canonical: full,
      kindHint: '',
      direct: false,
      titleFromUrl: ''
    };
  }

  function fetchJson(url, ms) {
    var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, ms || 8000);
    return fetch(url, { credentials: 'omit', signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        clearTimeout(timer);
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      }, function (err) {
        clearTimeout(timer);
        throw err;
      });
  }

  function noembedLookup(embedUrl) {
    return fetchJson('https://noembed.com/embed?url=' + encodeURIComponent(embedUrl), 8000)
      .then(function (d) {
        if (!d || d.error || !d.title) throw new Error('нет данных');
        var html = d.html || '';
        var srcMatch = html.match(/src=["']([^"']+)["']/);
        return {
          title: d.title || '',
          author: d.author_name || '',
          thumbnail: d.thumbnail_url || '',
          provider: d.provider_name || '',
          embedUrl: srcMatch ? srcMatch[1] : '',
          kindHint: ''
        };
      });
  }

  function getMeta(p, parsedUrl) {
    if (p.provider === 'youtube') {
      return noembedLookup(p.canonical).then(function (m) {
        m.provider = 'YouTube';
        m.embedUrl = p.embedUrl;
        m.thumbnail = m.thumbnail || p.thumbnail;
        m.kindHint = p.kindHint;
        return m;
      }, function () {
        return { title: '', author: '', thumbnail: p.thumbnail, provider: 'YouTube', embedUrl: p.embedUrl, kindHint: p.kindHint };
      });
    }
    if (p.provider === 'vimeo') {
      return fetchJson('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(p.canonical), 8000)
        .then(function (d) {
          if (!d || !d.title) throw new Error('нет данных');
          return { title: d.title || '', author: d.author_name || '', thumbnail: d.thumbnail_url || '', provider: 'Vimeo', embedUrl: p.embedUrl, kindHint: p.kindHint };
        }, function () {
          return { title: '', author: '', thumbnail: '', provider: 'Vimeo', embedUrl: p.embedUrl, kindHint: p.kindHint };
        });
    }
    if (p.provider === 'rutube' || p.provider === 'vk') {
      var ep = p.provider === 'rutube'
        ? 'https://rutube.ru/api/oembed/?url=' + encodeURIComponent(p.canonical) + '&format=json'
        : 'https://vk.com/oembed?url=' + encodeURIComponent(p.canonical) + '&format=json';
      var prov = p.provider === 'rutube' ? 'RuTube' : 'VK Video';
      return fetchJson(ep, 5000).then(function (d) {
        if (!d || !d.title) throw new Error('нет данных');
        return { title: d.title || '', author: d.author_name || '', thumbnail: d.thumbnail_url || '', provider: prov, embedUrl: p.embedUrl, kindHint: p.kindHint };
      }, function () {
        return { title: '', author: '', thumbnail: '', provider: prov, embedUrl: p.embedUrl, kindHint: p.kindHint };
      });
    }
    if (p.provider === 'file') {
      return Promise.resolve({ title: p.titleFromUrl || '', author: '', thumbnail: '', provider: 'Видеофайл', embedUrl: '', kindHint: p.kindHint });
    }
    // прочие ссылки
    return noembedLookup(parsedUrl.href).then(function (m) {
      m.thumbnail = m.thumbnail || '';
      m.embedUrl = m.embedUrl || '';
      m.provider = m.provider || 'Ссылка';
      m.kindHint = p.kindHint;
      return m;
    }, function () {
      return { title: '', author: '', thumbnail: '', provider: 'Ссылка', embedUrl: '', kindHint: p.kindHint };
    });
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
      '.vf-prev{grid-column:1/-1;display:flex;gap:.75rem;align-items:center;background:hsl(var(--background));border:1px solid hsl(var(--border));border-radius:.5rem;padding:.6rem}',
      '.vf-prev img{width:120px;height:68px;object-fit:cover;border-radius:.35rem;flex:0 0 auto;background:#000}',
      '.vf-prev-info{font-size:.85rem;color:hsl(var(--muted-foreground));line-height:1.35;min-width:0;word-break:break-word}',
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
      '.vf-embed-wrap{position:relative;width:100%;aspect-ratio:16/9;background:#000;display:block}',
      '.vf-embed{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}',
      '.vf-play{position:absolute;inset:0;width:100%;height:100%;padding:0;margin:0;border:0;background:#000;cursor:pointer;display:block;overflow:hidden}',
      '.vf-poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}',
      '.vf-play-icon{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:56px;height:56px;border-radius:50%;background:rgba(0,0,0,.6);color:#fff;font-size:22px;line-height:56px;text-align:center;pointer-events:none;transition:transform .15s ease}',
      '.vf-play:hover .vf-play-icon{transform:translate(-50%,-50%) scale(1.1)}',
      '.vf-unavail{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;padding:1rem;text-align:center;background:#000;color:#fff;font-size:.85rem}',
      '.vf-unavail-text{margin:0;line-height:1.35}',
      '.vf-unavail-link{color:hsl(var(--primary));font-weight:700;text-decoration:none}',
      '.vf-unavail-link:hover{text-decoration:underline}',
      '.vf-linkbox{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;min-height:200px;padding:1rem;background:#000;color:#fff;text-decoration:none;font-weight:600;text-align:center}',
      '.vf-linkbox:hover{filter:brightness(1.12)}',
      '.vf-linkbox img{width:100%;max-height:260px;object-fit:cover;border-radius:.35rem;display:block}',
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
      '.vf-list--shorts .vf-embed-wrap{aspect-ratio:9/16}',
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
    var lastMetaResolved = null;
    var lookupTimer = null;
    var lookupSeq = 0;

    var head = el('div', 'vf-head');
    head.appendChild(el('h2', 'vf-title', '🎥 ВидеоФакты'));
    head.appendChild(el('p', 'vf-sub', 'Видеоролики и короткие Shorts о сервере: добавляйте видео по ссылке — название и автор подтянутся автоматически.'));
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

    var urlWrap = el('div', 'vf-field vf-field--full');
    var urlLabel = el('label', 'vf-label', 'Ссылка на видео');
    urlLabel.setAttribute('for', 'vf-url');
    var urlInput = document.createElement('input');
    urlInput.type = 'text';
    urlInput.id = 'vf-url';
    urlInput.className = 'vf-input';
    urlInput.placeholder = 'Вставьте ссылку на видео (YouTube, Vimeo, RuTube, VK или .mp4)';
    urlInput.autocomplete = 'off';
    urlWrap.appendChild(urlLabel);
    urlWrap.appendChild(urlInput);

    var titleWrap = el('div', 'vf-field');
    var titleLabel = el('label', 'vf-label', 'Название');
    titleLabel.setAttribute('for', 'vf-title-input');
    var titleInput = document.createElement('input');
    titleInput.type = 'text';
    titleInput.id = 'vf-title-input';
    titleInput.className = 'vf-input';
    titleInput.placeholder = 'Получится из ссылки';
    titleInput.maxLength = 200;
    titleWrap.appendChild(titleLabel);
    titleWrap.appendChild(titleInput);

    var authorWrap = el('div', 'vf-field');
    var authorLabel = el('label', 'vf-label', 'Автор');
    authorLabel.setAttribute('for', 'vf-author-input');
    var authorInput = document.createElement('input');
    authorInput.type = 'text';
    authorInput.id = 'vf-author-input';
    authorInput.className = 'vf-input';
    authorInput.placeholder = 'Получится из ссылки';
    authorInput.maxLength = 100;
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

    var prevBox = el('div', 'vf-prev');
    prevBox.style.display = 'none';
    var prevImg = document.createElement('img');
    prevImg.alt = '';
    prevImg.addEventListener('error', function () { prevImg.style.display = 'none'; });
    var prevInfo = el('div', 'vf-prev-info');
    prevBox.appendChild(prevImg);
    prevBox.appendChild(prevInfo);

    var actions = el('div', 'vf-actions');
    var submitBtn = el('button', 'vf-btn', 'Добавить видео');
    submitBtn.type = 'submit';
    var note = el('span', 'vf-note', 'Видео хранится в списке этого браузера как ссылка; название и автор берутся из ссылки.');
    actions.appendChild(submitBtn);
    actions.appendChild(note);

    var msg = el('div', 'vf-msg');
    msg.setAttribute('role', 'status');

    form.appendChild(urlWrap);
    form.appendChild(titleWrap);
    form.appendChild(authorWrap);
    form.appendChild(kindWrap);
    form.appendChild(prevBox);
    form.appendChild(actions);
    form.appendChild(msg);
    root.appendChild(form);

    var listWrap = el('div', 'vf-list');
    root.appendChild(listWrap);
    var emptyEl = el('div', 'vf-empty', 'Пока нет видео. Добавьте первое видео по ссылке!');
    root.appendChild(emptyEl);

    function setMsg(text, type) {
      msg.textContent = text || '';
      msg.className = 'vf-msg' + (type ? ' vf-msg--' + type : '');
    }

    function clearPreview() {
      prevBox.style.display = 'none';
      prevImg.removeAttribute('src');
      prevInfo.textContent = '';
    }

    function showPreview(meta) {
      if (!meta) { clearPreview(); return; }
      var parts = [];
      if (meta.provider) parts.push(meta.provider);
      if (meta.title) parts.push(meta.title);
      if (meta.author) parts.push(meta.author);
      if (!parts.length) { clearPreview(); return; }
      prevBox.style.display = '';
      if (meta.thumbnail) {
        prevImg.style.display = '';
        prevImg.src = meta.thumbnail;
      } else {
        prevImg.style.display = 'none';
        prevImg.removeAttribute('src');
      }
      prevInfo.textContent = parts.join(' · ');
    }

    function revokeAll() {
      objectUrls.forEach(function (u) {
        try { URL.revokeObjectURL(u); } catch (e) {}
      });
      objectUrls = [];
    }

    function buildMedia(rec, isShort) {
      if (rec.blob) {
        var url = URL.createObjectURL(rec.blob);
        objectUrls.push(url);
        var video = document.createElement('video');
        video.className = 'vf-video' + (isShort ? ' vf-video--short' : '');
        video.controls = true;
        video.preload = 'metadata';
        video.src = url;
        return video;
      }
      if (rec.direct && rec.url) {
        var v2 = document.createElement('video');
        v2.className = 'vf-video' + (isShort ? ' vf-video--short' : '');
        v2.controls = true;
        v2.preload = 'metadata';
        v2.src = rec.url;
        if (rec.thumbnail) v2.poster = rec.thumbnail;
        v2.setAttribute('playsinline', '');
        return v2;
      }
      if (rec.embedUrl) {
        var wrap = el('div', 'vf-embed-wrap');
        var play = document.createElement('button');
        play.type = 'button';
        play.className = 'vf-play';
        play.setAttribute('aria-label', 'Включить видео: ' + (rec.title || ''));
        if (rec.thumbnail) {
          var poster = document.createElement('img');
          poster.className = 'vf-poster';
          poster.src = rec.thumbnail;
          poster.alt = rec.title || '';
          poster.loading = 'lazy';
          poster.addEventListener('error', function () { poster.style.display = 'none'; });
          play.appendChild(poster);
        }
        play.appendChild(el('span', 'vf-play-icon', '▶'));
        play.addEventListener('click', function () {
          function loadIframe() {
            var iframe = document.createElement('iframe');
            iframe.className = 'vf-embed';
            iframe.src = rec.embedUrl;
            iframe.title = rec.title || 'Видео';
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
            iframe.setAttribute('allowfullscreen', '');
            wrap.innerHTML = '';
            wrap.appendChild(iframe);
          }
          function showUnavailable() {
            wrap.innerHTML = '';
            var box = el('div', 'vf-unavail');
            box.appendChild(el('p', 'vf-unavail-text', 'Плеер YouTube не загрузился — похоже, YouTube недоступен в вашей сети.'));
            var link = document.createElement('a');
            link.className = 'vf-unavail-link';
            link.href = rec.url || String(rec.embedUrl || '').replace('/embed/', '/watch?v=');
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = 'Открыть на YouTube ↗';
            box.appendChild(link);
            wrap.appendChild(box);
          }
          if ((rec.embedUrl || '').indexOf('youtube.com/embed/') === -1) { loadIframe(); return; }
          if (play.dataset.vfLoading === '1') return;
          play.dataset.vfLoading = '1';
          var icon = play.querySelector('.vf-play-icon');
          if (icon) icon.textContent = '…';
          var done = false;
          function finish(ok) {
            if (done) return;
            done = true;
            if (ok) loadIframe(); else showUnavailable();
          }
          var ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
          var timer = setTimeout(function () { if (ctrl) { try { ctrl.abort(); } catch (e) {} } finish(false); }, 4000);
          fetch(rec.embedUrl, { mode: 'no-cors', cache: 'no-store', signal: ctrl ? ctrl.signal : undefined })
            .then(function () { clearTimeout(timer); finish(true); })
            .catch(function () { clearTimeout(timer); finish(false); });
        });
        wrap.appendChild(play);
        return wrap;
      }
      var linkBox = document.createElement('a');
      linkBox.className = 'vf-linkbox';
      linkBox.href = rec.url || '#';
      linkBox.target = '_blank';
      linkBox.rel = 'noopener noreferrer';
      if (rec.thumbnail) {
        var img = document.createElement('img');
        img.src = rec.thumbnail;
        img.alt = rec.title || '';
        img.loading = 'lazy';
        linkBox.appendChild(img);
      }
      linkBox.appendChild(el('span', '', 'Открыть видео ↗'));
      return linkBox;
    }

    function buildCard(rec) {
      var isShort = recKind(rec) === 'short';
      var card = el('article', 'vf-card' + (isShort ? ' vf-card--short' : ''));

      card.appendChild(buildMedia(rec, isShort));

      var body = el('div', 'vf-card-body');

      var view = el('div', 'vf-view');
      if (isShort) view.appendChild(el('span', 'vf-badge', 'Shorts'));
      var h3 = el('h3', 'vf-card-title', rec.title || '');
      var authorP = el('p', 'vf-card-author', 'Автор: ' + (rec.author || ''));
      var metaText = [];
      if (rec.provider) metaText.push(rec.provider);
      if (rec.size) metaText.push(formatSize(rec.size));
      var meta = el('p', 'vf-card-meta', metaText.join(' · '));
      view.appendChild(h3);
      view.appendChild(authorP);
      view.appendChild(meta);
      var actionsRow, editBtn, delBtn;
      if (!rec.builtin) {
        actionsRow = el('div', 'vf-card-actions');
        editBtn = el('button', 'vf-btn vf-btn--ghost', 'Редактировать');
        editBtn.type = 'button';
        delBtn = el('button', 'vf-btn vf-btn--danger', 'Удалить');
        delBtn.type = 'button';
        actionsRow.appendChild(editBtn);
        actionsRow.appendChild(delBtn);
        view.appendChild(actionsRow);
      }

      body.appendChild(view);
      if (!rec.builtin) {
      var editForm = el('form', 'vf-edit');
      editForm.noValidate = true;
      editForm.style.display = 'none';
      var eRow = el('div', 'vf-edit-row');
      var eTitle = document.createElement('input');
      eTitle.type = 'text';
      eTitle.className = 'vf-input';
      eTitle.value = rec.title || '';
      eTitle.maxLength = 200;
      eTitle.placeholder = 'Название';
      var eAuthor = document.createElement('input');
      eAuthor.type = 'text';
      eAuthor.className = 'vf-input';
      eAuthor.value = rec.author || '';
      eAuthor.maxLength = 100;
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

      body.appendChild(editForm);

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
      }

      card.appendChild(body);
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
          ? 'Пока нет Shorts. Добавьте первое вертикальное видео по ссылке!'
          : 'Пока нет видео. Добавьте первое видео по ссылке!';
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

    function applyMetaToForm(meta) {
      if (!meta) return;
      if (meta.title) titleInput.value = meta.title;
      if (meta.author) authorInput.value = meta.author;
      if (meta.kindHint === 'short') kindSelect.value = 'short';
      showPreview(meta);
    }

    function lookupFromUrl() {
      var raw = urlInput.value.trim();
      if (!raw) {
        clearPreview();
        lastMetaResolved = null;
        setMsg('', '');
        return;
      }
      var parsedUrl = normalizeUrl(raw);
      if (!parsedUrl) return;
      var p = parseVideo(parsedUrl);
      var seq = ++lookupSeq;
      lastMetaResolved = null;
      setMsg('Получение данных из ссылки…', '');
      getMeta(p, parsedUrl).then(function (meta) {
        if (seq !== lookupSeq) return;
        lastMetaResolved = { url: parsedUrl.href, meta: meta };
        applyMetaToForm(meta);
        if (meta.title || meta.author) {
          setMsg('Название и автор получены из ссылки', 'ok');
        } else {
          setMsg('Не удалось получить название и автора — впишите их вручную', 'error');
        }
      }, function (err) {
        if (seq !== lookupSeq) return;
        lastMetaResolved = null;
        setMsg('Не удалось получить данные из ссылки — впишите название и автора вручную', 'error');
      });
    }

    urlInput.addEventListener('input', function () {
      clearTimeout(lookupTimer);
      lookupTimer = setTimeout(lookupFromUrl, 600);
    });
    urlInput.addEventListener('blur', function () {
      clearTimeout(lookupTimer);
      if (urlInput.value.trim() && !lastMetaResolved) lookupFromUrl();
    });

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var raw = urlInput.value.trim();
      var parsedUrl = normalizeUrl(raw);
      if (!parsedUrl) { setMsg('Укажите корректную ссылку на видео', 'error'); urlInput.focus(); return; }
      var p = parseVideo(parsedUrl);
      clearTimeout(lookupTimer);
      submitBtn.disabled = true;
      var task;
      if (lastMetaResolved && lastMetaResolved.url === parsedUrl.href) {
        task = Promise.resolve(lastMetaResolved.meta);
      } else {
        setMsg('Получение данных из ссылки…', '');
        var seq = ++lookupSeq;
        task = getMeta(p, parsedUrl).then(function (m) {
          if (seq === lookupSeq) { lastMetaResolved = { url: parsedUrl.href, meta: m }; applyMetaToForm(m); }
          return m;
        });
      }
      task.then(function (meta) {
        var title = titleInput.value.trim();
        var author = authorInput.value.trim();
        if (!title) {
          submitBtn.disabled = false;
          setMsg('Не удалось получить название из ссылки — впишите его вручную', 'error');
          titleInput.focus();
          return;
        }
        if (!author) {
          submitBtn.disabled = false;
          setMsg('Не удалось получить автора из ссылки — впишите его вручную', 'error');
          authorInput.focus();
          return;
        }
        var kind = kindSelect.value === 'short' ? 'short' : 'video';
        setMsg('Сохранение…', '');
        var rec = {
          id: String(Date.now()) + '-' + Math.random().toString(36).slice(2, 8),
          kind: kind,
          url: parsedUrl.href,
          title: title,
          author: author,
          provider: (meta && meta.provider) || '',
          embedUrl: (meta && meta.embedUrl) || p.embedUrl || '',
          thumbnail: (meta && meta.thumbnail) || p.thumbnail || '',
          direct: !!p.direct,
          createdAt: Date.now()
        };
        return saveVideo(rec).then(function () {
          records.unshift(rec);
          records.sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); });
          activeKind = kind;
          form.reset();
          kindSelect.value = activeKind;
          clearPreview();
          lastMetaResolved = null;
          lookupSeq++;
          render();
          submitBtn.disabled = false;
          setMsg((kind === 'short' ? 'Shorts «' : 'Видео «') + title + '» добавлено', 'ok');
        }, function (err) {
          submitBtn.disabled = false;
          setMsg('Не удалось сохранить видео: ' + (err && err.message ? err.message : 'ошибка браузера'), 'error');
        });
      }, function (err) {
        submitBtn.disabled = false;
        setMsg('Не удалось получить данные из ссылки: ' + (err && err.message ? err.message : 'ошибка'), 'error');
      });
    });

    getAllVideos().then(function (list) {
      records = withBuiltins(list);
      render();
    }, function (err) {
      records = withBuiltins([]);
      render();
      setMsg('Хранилище видео недоступно: ' + (err && err.message ? err.message : 'ошибка'), 'error');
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
