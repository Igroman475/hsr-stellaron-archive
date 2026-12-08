/* === AAA HUB v3: ПОЛНАЯ ЧИСТАЯ ВЕРСИЯ С ОБЛАКОМ SUPABASE === */
(function () {
  const AAA_KEY = 'hsr_aaa_v3';
  const defaultState = {
    jade: 160,
    shards: 0,
    nick: 'Первопроходец',
    ava: 'ava_default',
    frame: 'frame_default',
    nickStyle: 'nick_default',
    bg: 'bg_default',
    commStyle: 'cs_default',
    owned: ['ava_default', 'frame_default', 'nick_default', 'bg_default', 'cs_default'],
    views: { faction: 0, kafka: 0, blade: 0, firefly: 0, sw: 0, elio: 0 },
    likes: { faction: 0, kafka: 0, blade: 0, firefly: 0, sw: 0, elio: 0 },
    likedByMe: {},
    comments: { faction: [], kafka: [], blade: [], firefly: [], sw: [], elio: [] }
  };

  let state = Object.assign({}, defaultState, JSON.parse(localStorage.getItem(AAA_KEY) || '{}'));
  function saveState() { localStorage.setItem(AAA_KEY, JSON.stringify(state)); updateWalletUI(); }
  const style = document.createElement('style');
  style.textContent = [
    ".aaa-bar{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px}",
    ".aaa-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:rgba(15,11,26,.88);border:1px solid var(--accent,#9d4edd);border-radius:20px;font-size:.82rem;font-weight:700;color:#fff;box-shadow:0 0 12px var(--glow,rgba(157,78,221,.3))}",
    ".aaa-plus{background:var(--accent,#9d4edd);color:#090612;border:none;border-radius:50%;width:18px;height:18px;font-weight:900;cursor:pointer;line-height:1}",
    ".aaa-btn{background:linear-gradient(135deg,var(--accent,#9d4edd),#3b82f6);color:#fff;border:none;border-radius:10px;padding:7px 14px;font-weight:700;font-size:.82rem;cursor:pointer;box-shadow:0 0 14px var(--glow,rgba(157,78,221,.45));transition:.2s}",
    ".aaa-btn:hover{transform:translateY(-1px);filter:brightness(1.15)}",
    "#aaa-drawer{position:fixed;top:0;right:-490px;width:470px;max-width:94vw;height:100vh;background:rgba(12,9,24,.97);border-left:2px solid var(--accent,#9d4edd);box-shadow:-12px 0 45px rgba(0,0,0,.9);z-index:9600;transition:right .35s cubic-bezier(.22,1,.36,1),background .4s ease;display:flex;flex-direction:column;color:#e2d9f3}",
    "#aaa-drawer.open{right:0}",
    ".aaa-dhead{padding:16px 18px;border-bottom:1px solid rgba(255,255,255,.12);display:flex;justify-content:space-between;align-items:center;background:rgba(8,5,18,.55);backdrop-filter:blur(6px)}",
    ".aaa-dbody{padding:16px 18px;overflow-y:auto;flex:1}",
    ".aaa-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:10px 18px;border-bottom:1px solid rgba(255,255,255,.1);background:rgba(8,5,18,.45)}",
    ".aaa-tab{background:rgba(255,255,255,.08);color:#cbd5e1;border:1px solid transparent;padding:6px 11px;border-radius:8px;cursor:pointer;font-weight:700;font-size:.78rem}",
    ".aaa-tab.active{background:var(--accent,#9d4edd);color:#090612}",
    ".aaa-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px}",
    ".aaa-card{background:rgba(12,9,24,.72);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.14);border-radius:10px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;gap:8px}"
  ].join('');
  document.head.appendChild(style);
  const style2 = document.createElement('style');
  style2.textContent = [
    ".ava-ring{position:relative;width:48px;height:48px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:#161124;font-size:1.35rem;overflow:visible}",
    ".ava-inner{width:100%;height:100%;border-radius:50%;overflow:hidden;display:flex;align-items:center;justify-content:center}",
    ".ava-inner img{width:100%;height:100%;object-fit:cover}",
    ".fr-default{border:2px solid #64748b}",
    ".fr-kafka{border:2px solid #d946ef;box-shadow:0 0 14px #a855f7,inset 0 0 10px #f0abfc}",
    ".fr-blade{border:2px solid #f43f5e;box-shadow:0 0 15px #e11d48,inset 0 0 10px #881337}",
    ".fr-mortenax{border:2px dashed #34d399;box-shadow:0 0 16px #f43f5e,0 0 22px #10b981}",
    ".fr-firefly{border:2px solid #6ee7b7;box-shadow:0 0 16px #10b981,0 0 22px #fde047}",
    ".fr-sw{border:2px solid #38bdf8;box-shadow:0 0 15px #0284c7,inset 0 0 10px #00f0ff}",
    ".fr-sw999{border:2px solid #fde047;box-shadow:0 0 18px #ec4899,0 0 26px #38bdf8}",
    ".nk-default{color:#f8fafc;font-weight:700}",
    ".nk-kafka{background:linear-gradient(90deg,#f0abfc,#c084fc);-webkit-background-clip:text;color:transparent;font-weight:800}",
    ".nk-blade{background:linear-gradient(90deg,#fecdd3,#f43f5e);-webkit-background-clip:text;color:transparent;font-weight:800}",
    ".nk-mortenax{background:linear-gradient(90deg,#6ee7b7,#f43f5e);-webkit-background-clip:text;color:transparent;font-weight:800}",
    ".nk-firefly{background:linear-gradient(90deg,#fef08a,#10b981);-webkit-background-clip:text;color:transparent;font-weight:800}",
    ".nk-sw{background:linear-gradient(90deg,#7dd3fc,#818cf8);-webkit-background-clip:text;color:transparent;font-weight:800}",
    ".nk-sw999{background:linear-gradient(90deg,#fde047,#f472b6,#38bdf8);-webkit-background-clip:text;color:transparent;font-weight:900}",
    ".aaa-citem{display:flex;gap:12px;padding:13px;border-radius:11px;margin-bottom:10px;transition:.25s}",
    ".cs-default{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}",
    ".aaa-social{margin-top:22px;background:rgba(12,9,22,.88);border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:16px}",
    ".aaa-shead{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:12px;border-bottom:1px solid rgba(255,255,255,.08)}",
    ".aaa-like{background:rgba(244,63,94,.15);border:1px solid #f43f5e;color:#fda4af;padding:6px 14px;border-radius:8px;cursor:pointer;font-weight:700}",
    ".aaa-like.active{background:#f43f5e;color:#fff;box-shadow:0 0 14px rgba(244,63,94,.6)}",
    ".aaa-cform{display:flex;flex-direction:column;gap:8px;margin:14px 0}",
    ".aaa-cinput{background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.18);border-radius:8px;padding:10px;color:#fff;font-family:inherit;resize:vertical;min-height:58px}",
    ".aaa-del{background:none;border:none;color:#94a3b8;cursor:pointer;font-size:.78rem;padding:2px 6px;border-radius:4px}",
    ".aaa-del:hover{color:#f43f5e;background:rgba(244,63,94,.15)}"
  ].join('');
  document.head.appendChild(style2);
  const header = document.querySelector('header');
  if (header) {
    const bar = document.createElement('div');
    bar.className = 'aaa-bar';
    bar.innerHTML =
      '<div class="aaa-pill">✦ Нефрит: <span id="aaa-jade">0</span> <button class="aaa-plus" onclick="window.openAAA()">+</button></div>' +
      '<div class="aaa-pill">💠 Сущности: <span id="aaa-shards">0</span> <button class="aaa-plus" onclick="window.openAAA()">+</button></div>' +
      '<button class="aaa-btn" onclick="window.openAAA()">👤 Профиль, Магазин и Паки</button>';
    header.appendChild(bar);
  }

  const drawer = document.createElement('aside');
  drawer.id = 'aaa-drawer';
  drawer.innerHTML =
    '<div class="aaa-dhead">' +
      '<div>' +
        '<strong style="font-size:1rem;color:var(--light,#e0aaff)">✦ ТЕРМИНАЛ ПОЛЬЗОВАТЕЛЯ</strong>' +
        '<div id="aaa-mwallet" style="display:flex;gap:12px;margin-top:4px;font-size:.8rem;font-weight:700"></div>' +
      '</div>' +
      '<button onclick="document.getElementById(\'aaa-drawer\').classList.remove(\'open\')" style="background:none;border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:6px;padding:4px 10px;cursor:pointer">✕</button>' +
    '</div>' +
    '<div class="aaa-tabs">' +
      '<button class="aaa-tab active" data-t="profile" onclick="window.renderAAATab(\'profile\')">👤 Профиль</button>' +
      '<button class="aaa-tab" style="opacity:.55;cursor:not-allowed" title="Раздел в активной разработке">🔒 Косметика (в активной разработке)</button>' +
      '<button class="aaa-tab" style="opacity:.55;cursor:not-allowed" title="Раздел в активной разработке">🔒 Паки карт (в активной разработке)</button>' +
      '<button class="aaa-tab" style="opacity:.55;cursor:not-allowed" title="Раздел в активной разработке">🔒 Донат (в активной разработке)</button>' +
    '</div>' +
    '<div id="aaa-body" class="aaa-dbody"></div>';
  document.body.appendChild(drawer);

  function updateWalletUI() {
    const j = document.getElementById('aaa-jade');
    const s = document.getElementById('aaa-shards');
    const mw = document.getElementById('aaa-mwallet');
    if (j) j.textContent = state.jade;
    if (s) s.textContent = state.shards;
    if (mw) mw.innerHTML = '<span>✦ Нефрит: <b style="color:#fde047">' + state.jade + '</b></span><span>💠 Сущности: <b style="color:#38bdf8">' + state.shards + '</b></span>';
  }
  updateWalletUI();
  if (typeof window.unlockAch === 'function') {
    const origUnlock = window.unlockAch;
    window.unlockAch = function (id) {
      const had = typeof unlocked !== 'undefined' && unlocked.has(id);
      origUnlock(id);
      if (!had && typeof unlocked !== 'undefined' && unlocked.has(id)) {
        state.jade += id === 'win_game' ? 25 : 10;
        saveState();
      }
    };
  }

  window.AAA_CATALOG = {
    avas: [
      { id: 'ava_default', name: 'Стандартный модуль', src: '👤', type: 'emoji' },
      { id: 'ava_star', name: 'Искра Стелларона', src: '✦', type: 'emoji' },
      { id: 'ava_cat', name: 'Око Наблюдателя', src: '🐈‍⬛', type: 'emoji' },
      { id: 'ava_neon', name: 'Кибер-визор 999', src: '👾', type: 'emoji' }
    ],
    frames: [
      { id: 'frame_default', cls: 'fr-default', name: 'Базовый контур' },
      { id: 'frame_kafka', cls: 'fr-kafka', name: 'Шёлковая сеть' },
      { id: 'frame_blade', cls: 'fr-blade', name: 'Закалённый осколок' },
      { id: 'frame_firefly', cls: 'fr-firefly', name: 'Крылья Сверхновой' },
      { id: 'frame_sw', cls: 'fr-sw', name: 'Редактирование эфира' }
    ],
    nicks: [
      { id: 'nick_default', cls: 'nk-default', name: 'Стандартный шрифт' },
      { id: 'nick_kafka', cls: 'nk-kafka', name: 'Гипнотический шёпот' },
      { id: 'nick_blade', cls: 'nk-blade', name: 'Печать бессмертия' },
      { id: 'nick_firefly', cls: 'nk-firefly', name: 'Пламя рассвета' },
      { id: 'nick_sw', cls: 'nk-sw', name: 'Системный взлом' }
    ],
    commStyles: [
      { id: 'cs_default', cls: 'cs-default', name: 'Обычная плашка' }
    ],
    bgs: [
      { id: 'bg_default', name: 'Стандартный тёмный терминал', css: 'rgba(12,9,24,.97)' },
      { id: 'bg_velvet', name: 'Обои: Пурпурная паутина', css: 'radial-gradient(circle at 20% 20%, #4c1d95 0%, #1e0b2e 50%, #090512 100%)' },
      { id: 'bg_blade', name: 'Обои: Багровый клинок', css: 'radial-gradient(circle at 80% 15%, #881337 0%, #2a0812 55%, #090408 100%)' }
    ]
  };

  const getItem = (list, id) => list.find(x => x.id === id) || list[0];
  const avaHtml = id => { const x = getItem(window.AAA_CATALOG.avas, id); return '<div class="ava-inner">' + x.src + '</div>'; };

  window.applyDrawerWallpaper = function () {
    const bgObj = getItem(window.AAA_CATALOG.bgs, state.bg);
    const drw = document.getElementById('aaa-drawer');
    if (!drw) return;
    drw.style.background = state.bg === 'bg_default' ? 'rgba(12, 9, 24, 0.97)' : bgObj.css;
  };
  window.applyDrawerWallpaper();
  /* === ОБЛАЧНАЯ БАЗА SUPABASE === */
  const SB_URL = 'https://gffakxphvqxvsizrpzdd' + '.supabase.co';
  const SB_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdmZmFreHBodnF4dnNpenJwemRkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NjMwNjIsImV4cCI6MjExMjIzOTA2Mn0.eCAOVDlX3I40hHC4LQoCg2mNU4inRHI8SdlURgeJSnY';
  const sbHeaders = {
    'apikey': SB_KEY,
    'Authorization': 'Bearer ' + SB_KEY,
    'Content-Type': 'application/json',
    'Prefer': 'return=representation'
  };



  async function sbFetch(path, opts = {}) {
    try {
      const res = await fetch(SB_URL + '/rest/v1/' + path, Object.assign({ headers: sbHeaders }, opts));
      if (!res.ok) return null;
      const txt = await res.text();
      return txt ? JSON.parse(txt) : [];
    } catch (e) { return null; }
  }

  window.renderSocialBlock = async function (heroKey) {
    const app = document.getElementById('app');
    if (!app || !heroKey) return;
    const old = document.getElementById('aaa-social-box');
    if (old) old.remove();

    const isAdmin = (JSON.parse(localStorage.getItem('hsr_aaa_auth_v1') || 'null')?.email === 'alekseevdanil437@gmail.com');
    const liked = !!state.likedByMe[heroKey];
    const frCls = getItem(window.AAA_CATALOG.frames, state.frame).cls;
    const nkCls = getItem(window.AAA_CATALOG.nicks, state.nickStyle).cls;

    const box = document.createElement('section');
    box.id = 'aaa-social-box';
    box.className = 'aaa-social';
    box.innerHTML =
      '<div class="aaa-shead">' +
        '<div style="display:flex;gap:16px;font-size:.86rem;color:#cbd5e1">' +
          '<span>👁 Просмотров: <b id="aaa-v-cnt" style="color:#fff">...</b></span>' +
          '<span>💬 Комментариев: <b id="aaa-c-cnt" style="color:#fff">...</b></span>' +
        '</div>' +
        '<button class="aaa-like ' + (liked ? 'active' : '') + '" id="aaa-like-btn">' +
          (liked ? '♥ Нравится' : '♡ Оценить досье') + ' (<span id="aaa-l-cnt">...</span>)' +
        '</button>' +
      '</div>' +
      '<div class="aaa-cform">' +
        '<div style="display:flex;align-items:center;gap:10px;font-size:.84rem">' +
          '<div class="ava-ring ' + frCls + '" style="width:36px;height:36px;font-size:1.05rem">' + avaHtml(state.ava) + '</div>' +
          '<span>Вы пишете как: <span class="' + nkCls + '">' + state.nick + '</span> ' + (isAdmin ? '<span style="background:#f59e0b;color:#000;padding:1px 6px;border-radius:4px;font-size:.7rem;font-weight:900">👑 АДМИН</span>' : '') + '</span>' +
        '</div>' +
        '<textarea id="aaa-ctxt" class="aaa-cinput" placeholder="Оставьте отзыв о досье, сборке или лоре персонажа..."></textarea>' +
        '<button class="aaa-btn" style="align-self:flex-start" id="aaa-csend">Отправить комментарий</button>' +
      '</div>' +
      '<div id="aaa-clist" style="font-size:.85rem;color:#94a3b8">Загрузка комментариев из архива...</div>';
    app.appendChild(box);
    const stRows = await sbFetch('stats?id=eq.' + encodeURIComponent(heroKey));
    let curViews = 1, curLikes = 0;
    if (stRows && stRows.length) {
      curViews = (stRows[0].views || 0) + 1;
      curLikes = stRows[0].likes || 0;
      sbFetch('stats?id=eq.' + encodeURIComponent(heroKey), { method: 'PATCH', body: JSON.stringify({ views: curViews }) });
    } else {
      sbFetch('stats', { method: 'POST', body: JSON.stringify({ id: heroKey, views: 1, likes: 0 }) });
    }
    const vEl = document.getElementById('aaa-v-cnt');
    const lEl = document.getElementById('aaa-l-cnt');
    if (vEl) vEl.textContent = curViews;
    if (lEl) lEl.textContent = curLikes;

    const rows = await sbFetch('comments?hero=eq.' + encodeURIComponent(heroKey) + '&order=created_at.desc');
    const list = Array.isArray(rows) ? rows : [];
    const cEl = document.getElementById('aaa-c-cnt');
    const listBox = document.getElementById('aaa-clist');
    if (cEl) cEl.textContent = list.length;

        if (listBox) {
      const likedComms = JSON.parse(localStorage.getItem('hsr_aaa_liked_comms') || '{}');
      listBox.innerHTML = list.length ? list.map(c => {
        const dt = new Date(c.created_at).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
        const badge = c.is_admin ? '<span style="background:#f59e0b;color:#000;padding:1px 6px;border-radius:4px;font-size:.68rem;font-weight:900">👑 АДМИН</span>' : '';
        const delBtn = isAdmin ? '<button class="aaa-del" onclick="window.delAAAComm(\'' + heroKey + '\', \'' + c.id + '\')">🗑 Удалить</button>' : '';
        const isCLiked = !!likedComms[c.id];
        const cLikes = c.likes || 0;
        const likeBtn = '<button class="aaa-del" style="color:' + (isCLiked ? '#f43f5e' : '#94a3b8') + ';font-weight:700" onclick="window.likeAAAComm(\'' + heroKey + '\', \'' + c.id + '\', ' + cLikes + ')">' + (isCLiked ? '♥' : '♡') + ' ' + cLikes + '</button>';
        return '<div class="aaa-citem cs-default">' +
          '<div class="ava-ring fr-default">' + (c.is_admin ? '👑' : '👤') + '</div>' +
          '<div style="flex:1">' +
            '<div style="display:flex;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:5px">' +
              '<span class="nk-default">' + c.author + '</span>' + badge +
              '<span style="font-size:.74rem;color:#94a3b8;margin-left:auto">' + dt + '</span>' + likeBtn + delBtn +
            '</div>' +
            '<div style="font-size:.88rem;line-height:1.45;color:#f1f5f9">' + c.text + '</div>' +
          '</div></div>';
      }).join('') : '<div style="padding:10px 0;color:#94a3b8">Пока нет комментариев. Станьте первым!</div>';
    }

    document.getElementById('aaa-like-btn').onclick = async () => {
      const nextLiked = !state.likedByMe[heroKey];
      state.likedByMe[heroKey] = nextLiked;
      saveState();
      curLikes = Math.max(0, curLikes + (nextLiked ? 1 : -1));
      await sbFetch('stats?id=eq.' + encodeURIComponent(heroKey), { method: 'PATCH', body: JSON.stringify({ likes: curLikes }) });
      window.renderSocialBlock(heroKey);
    };

    document.getElementById('aaa-csend').onclick = async () => {
      const inp = document.getElementById('aaa-ctxt');
      const btn = document.getElementById('aaa-csend');
      const txt = inp.value.trim();
      if (!txt) return;
      btn.disabled = true;
      btn.textContent = 'Отправка...';
      await sbFetch('comments', {
        method: 'POST',
        body: JSON.stringify({
          hero: heroKey,
          author: state.nick.replace(/</g, '&lt;'),
          text: txt.replace(/</g, '&lt;'),
          is_admin: isAdmin
        })
      });
      window.renderSocialBlock(heroKey);
    };
  };

    window.delAAAComm = async function (heroKey, id) {
    await sbFetch('comments?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
    window.renderSocialBlock(heroKey);
  };

  window.likeAAAComm = async function (heroKey, id, curLikes) {
    const likedComms = JSON.parse(localStorage.getItem('hsr_aaa_liked_comms') || '{}');
    const next = !likedComms[id];
    likedComms[id] = next;
    localStorage.setItem('hsr_aaa_liked_comms', JSON.stringify(likedComms));
    const updated = Math.max(0, (curLikes || 0) + (next ? 1 : -1));
    await sbFetch('comments?id=eq.' + encodeURIComponent(id), {
      method: 'PATCH',
      body: JSON.stringify({ likes: updated })
    });
    window.renderSocialBlock(heroKey);
  };

  if (typeof window.show === 'function') {
    const origShow = window.show;
    window.show = function (k, btn) { origShow(k, btn); window.renderSocialBlock(k); };
    window.renderSocialBlock(typeof currentHero !== 'undefined' ? currentHero : 'faction');

  }

  window.openAAA = function () {
    drawer.classList.add('open');
    window.renderAAATab('profile');
  };

  window.renderAAATab = function (tab) {
    document.querySelectorAll('.aaa-tab').forEach(b => b.classList.toggle('active', b.dataset.t === tab));
    const body = document.getElementById('aaa-body');
    if (body && tab === 'profile') renderProfile(body);
  };

  function renderProfile(body) {
    window.applyDrawerWallpaper();
    const frCls = getItem(window.AAA_CATALOG.frames, state.frame).cls;
    const nkCls = getItem(window.AAA_CATALOG.nicks, state.nickStyle).cls;

    body.innerHTML =
      '<div style="background:rgba(12,9,24,.65);border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:14px;margin-bottom:12px;display:flex;align-items:center;gap:12px">' +
        '<div class="ava-ring ' + frCls + '" style="width:58px;height:58px;font-size:1.6rem">' + avaHtml(state.ava) + '</div>' +
        '<div style="flex:1">' +
          '<div style="font-size:1.1rem" class="' + nkCls + '">' + state.nick + '</div>' +
          '<div style="font-size:.76rem;color:#cbd5e1">Статус: <b>Исследователь архива</b></div>' +
        '</div>' +
      '</div>' +
      '<div style="display:flex;gap:6px;margin-bottom:12px">' +
        '<input id="aaa-nick-in" value="' + state.nick + '" maxlength="20" style="flex:1;background:rgba(0,0,0,.5);border:1px solid rgba(255,255,255,.25);color:#fff;padding:7px 10px;border-radius:8px">' +
        '<button class="aaa-btn" id="aaa-nick-save">Сменить ник</button>' +
      '</div>';

    document.getElementById('aaa-nick-save').onclick = () => {
      const v = document.getElementById('aaa-nick-in').value.trim();
      if (v) { state.nick = v; saveState(); renderProfile(body); if (typeof currentHero !== 'undefined') window.renderSocialBlock(currentHero); }
    };
  }

  /* === ЖЕЛЕЗНАЯ АВТОРИЗАЦИЯ GOOGLE OAUTH === */
  const ADMIN_EMAIL = 'alekseevdanil437@gmail.com';
  const AUTH_STORE = 'hsr_aaa_auth_v1';
  const sbClient = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY) : null;

  // 1. Ловим токен Google прямо из URL при возврате с авторизации
  if (window.location.hash && window.location.hash.includes('access_token=')) {
    try {
      const params = new URLSearchParams(window.location.hash.substring(1));
      const token = params.get('access_token');
      if (token) {
        const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
        const payload = JSON.parse(decodeURIComponent(escape(atob(base64))));
        const email = (payload.email || '').toLowerCase();
        const fullName = payload.user_metadata?.full_name || email.split('@')[0] || 'Первопроходец';
        const savedAuth = { email: email, isAdmin: email === ADMIN_EMAIL };
        localStorage.setItem(AUTH_STORE, JSON.stringify(savedAuth));
        if (state.nick === 'Первопроходец') { state.nick = fullName.slice(0, 20); saveState(); }
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } catch (e) {}
  }

  let authData = JSON.parse(localStorage.getItem(AUTH_STORE) || 'null');
  if (authData && authData.email === ADMIN_EMAIL) { authData.isAdmin = true; localStorage.setItem(AUTH_STORE,  JSON.stringify(authData)); }
  document.querySelectorAll('#aaa-auth-btn, #aaa-logout-btn').forEach(el => el.remove());

  let authModal = document.getElementById('aaa-auth-modal');
  if (!authModal) {
    authModal = document.createElement('div');
    authModal.id = 'aaa-auth-modal';
    authModal.style.cssText = 'display:none;position:fixed;inset:0;background:rgba(5,3,14,.9);backdrop-filter:blur(8px);z-index:9700;align-items:center;justify-content:center;padding:15px';
    authModal.innerHTML =
      '<div style="width:100%;max-width:400px;background:#120d24;border:2px solid var(--accent,#9d4edd);border-radius:14px;padding:22px;color:#f4effa;box-shadow:0 0 35px rgba(0,0,0,.95);text-align:center">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">' +
          '<strong style="font-size:1rem;color:var(--light,#e0aaff)">✦ ВХОД В АРХИВ ОХОТНИКОВ</strong>' +
          '<button type="button" id="aaa-auth-close" style="background:none;border:1px solid rgba(255,255,255,.25);color:#fff;border-radius:6px;padding:3px 9px;cursor:pointer">✕</button>' +
        '</div>' +
        '<div style="font-size:.82rem;color:#cbd5e1;margin-bottom:16px">Авторизация через официальный аккаунт Google:</div>' +
        '<button type="button" id="aaa-google-login" style="width:100%;background:#fff;color:#111827;border:none;border-radius:10px;padding:12px;font-weight:800;font-size:.92rem;cursor:pointer">🌐 Войти через Google</button>' +
      '</div>';
    document.body.appendChild(authModal);

    document.getElementById('aaa-auth-close').onclick = () => { authModal.style.display = 'none'; };
    document.getElementById('aaa-google-login').onclick = async () => {
      if (!sbClient) { alert('Модуль авторизации загружается, обновите страницу'); return; }
      await sbClient.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: window.location.origin + window.location.pathname }
      });
    };
  }

  const topBar = document.querySelector('.aaa-bar');
  if (topBar) {
    const authBtn = document.createElement('button');
    authBtn.id = 'aaa-auth-btn';
    authBtn.className = 'aaa-btn';
    authBtn.textContent = '🔑 Войти';
    authBtn.style.cssText = 'background:linear-gradient(135deg,#10b981,#059669);color:#fff;padding:7px 14px;font-weight:700;cursor:pointer';
    authBtn.onclick = () => { authModal.style.display = 'flex'; };
    topBar.appendChild(authBtn);

    const logoutBtn = document.createElement('button');
    logoutBtn.id = 'aaa-logout-btn';
    logoutBtn.className = 'aaa-btn';
    logoutBtn.textContent = '🚪 Выйти';
    logoutBtn.style.cssText = 'background:rgba(244,63,94,.22);border:1px solid #f43f5e;color:#fda4af;padding:7px 14px;font-weight:700;cursor:pointer';
    logoutBtn.onclick = () => {
      localStorage.removeItem(AUTH_STORE);
      authData = null;
      syncAuthState();
    };
    topBar.appendChild(logoutBtn);
  }

  function syncAuthState() {
    const inBtn = document.getElementById('aaa-auth-btn');
    const outBtn = document.getElementById('aaa-logout-btn');
    if (inBtn) inBtn.style.setProperty('display', authData ? 'none' : 'inline-block', 'important');
    if (outBtn) outBtn.style.setProperty('display', authData ? 'inline-block' : 'none', 'important');
    window.renderSocialBlock(typeof currentHero !== 'undefined' ? currentHero : 'faction');
  }
  syncAuthState();
})();



