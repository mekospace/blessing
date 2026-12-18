/* ==========================================================================
   HIGOGO 手机版 · Mobile-Native Interactive Blessing Engine
   ========================================================================== */

(() => {
  'use strict';

  const FESTIVALS = [
    { id: 'birthday',  emoji: '🎂', name: '生日惊喜' },
    { id: 'christmas', emoji: '🎄', name: '圣诞奇遇' },
    { id: 'newyear',   emoji: '🧧', name: '春节暴富' },
    { id: 'love',      emoji: '💘', name: '纪念日' },
    { id: 'milestone', emoji: '🎓', name: '升学升职' },
    { id: 'custom',    emoji: '✨', name: '自定义' }
  ];

  const CAST = [
    {
      id: 'moon', num: '01', name: '月球宇航员', sceneName: '月球生日会', badge: '宇宙顶配',
      theme: 'moon', img: 'assets/moon.jpg', emoji: '🌙', connectText: '月球连线中',
      magicBtn: '🕯️ 点亮月球大蜡烛', kicker: '★ 月球基地现场连线 ★', particleMode: 'stars'
    },
    {
      id: 'ocean', num: '02', name: '海底企鹅乐团', sceneName: '海底音乐会', badge: '浪漫交响',
      theme: 'ocean', img: 'assets/ocean.jpg', emoji: '🐧', connectText: '深海交响直连',
      magicBtn: '🎵 敲响海底交响乐', kicker: '★ 海洋乐团盛装集结 ★', particleMode: 'bubbles'
    },
    {
      id: 'santa', num: '03', name: '圣诞老人', sceneName: '圣诞秘密本', badge: '惊喜破防',
      theme: 'santa', img: 'assets/santa.jpg', emoji: '🎅', connectText: '北极村加密来电',
      magicBtn: '🎁 撒下圣诞星光雪', kicker: '★ 圣诞老人亲自点名 ★', particleMode: 'snow'
    },
    {
      id: 'caishen', num: '04', name: '财神爷', sceneName: '天降大元宝', badge: '爆笑暴富',
      theme: 'caishen', img: 'assets/caishen.jpg', emoji: '🧧', connectText: '天庭财库专线',
      magicBtn: '🧧 接住天降大元宝', kicker: '★ 财神爷暴富点名 ★', particleMode: 'coins'
    },
    {
      id: 'cat', num: '05', name: '奶茶代喝员', sceneName: '霸总橘猫秀', badge: '全网爆梗',
      theme: 'cat', img: 'assets/cat.jpg', emoji: '🧋', connectText: '猫界爵士舞台',
      magicBtn: '🧋 和本猫干一杯奶茶', kicker: '★ 热量承包官登场 ★', particleMode: 'sparkles'
    },
    {
      id: 'twin', num: '06', name: 'AI 本人分身', sceneName: '神秘嘉宾登台', badge: '高能黑科技',
      theme: 'twin', img: 'assets/twin.jpg', emoji: '🎭', connectText: 'AI 分身全息连线',
      magicBtn: '✨ 召唤分身全息欢呼', kicker: '★ 本人 AI 分身降临 ★', particleMode: 'stars'
    }
  ];

  const PRESETS = {
    moon_bday:   { festivalId: 'birthday',  castId: 'moon',    recipient: '阿梨',   sender: '你的宇宙合伙人', relation: '闺蜜死党', easterEgg: '一直念叨想去月球看星星',         tone: 'epic',   revealMode: 'mystery' },
    ocean_bday:  { festivalId: 'birthday',  castId: 'ocean',   recipient: '阿梨',   sender: '宠你的死党团',   relation: '闺蜜死党', easterEgg: '听说你一直想去海边听海',         tone: 'warm',   revealMode: 'mystery' },
    santa_xmas:  { festivalId: 'christmas', castId: 'santa',   recipient: '小宇',   sender: '神秘圣诞使者',   relation: '宝贝孩子', easterEgg: '最近刚换了两颗牙',               tone: 'warm',   revealMode: 'mystery' },
    caishen_cny: { festivalId: 'newyear',   castId: 'caishen', recipient: '王总',   sender: '全体战友',       relation: '老板客户', easterEgg: '今年订单接到手软、数钱数到失眠', tone: 'wealth', revealMode: 'public'  },
    cat_boba:    { festivalId: 'birthday',  castId: 'cat',     recipient: '李小美', sender: '你的奶茶搭子',   relation: '闺蜜死党', easterEgg: '每天离不开珍珠奶茶',             tone: 'funny',  revealMode: 'mystery' },
    ai_twin:     { festivalId: 'love',      castId: 'twin',    recipient: '林晚',   sender: '最想见你的人',   relation: '恋人伴侣', easterEgg: '哪怕相隔千里也要第一时间送祝福', tone: 'warm',   revealMode: 'public'  }
  };

  const state = {
    festivalId: 'birthday',
    customFestival: '',
    castId: 'moon',
    recipient: '阿梨',
    sender: '你的宇宙合伙人',
    relation: '闺蜜死党',
    easterEgg: '一直念叨想去月球看星星',
    tone: 'epic',
    message: '',
    revealMode: 'mystery',
    soundEnabled: true,
    twinPhotoDataUrl: '',
    variantIdx: 0
  };

  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));

  // Web Audio Synthesizer
  const SFX = (() => {
    let ctx = null;
    function getCtx() {
      if (!state.soundEnabled) return null;
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }
    function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      o.connect(g); g.connect(c.destination);
      o.start(now); o.stop(now + dur + 0.02);
    }
    return {
      click() { tone(680, 0.06, 'triangle', 0.05); },
      magic() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.22, 'sine', 0.06, i * 0.05)); },
      clap() {
        const c = getCtx();
        if (!c) return;
        const buf = c.createBuffer(1, c.sampleRate * 0.12, c.sampleRate);
        const d = buf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.02));
        const n = c.createBufferSource(); n.buffer = buf;
        const g = c.createGain(); g.gain.value = 0.3;
        n.connect(g); g.connect(c.destination); n.start();
        tone(175, 0.1, 'triangle', 0.1);
      },
      fanfare() { [[523.25, 0], [659.25, 0.1], [783.99, 0.2], [1046.5, 0.32]].forEach(([f, d]) => tone(f, 0.34, 'triangle', 0.08, d)); },
      pop() { tone(360 + Math.random() * 440, 0.12, 'sine', 0.06); }
    };
  })();

  function getFest() { return FESTIVALS.find(f => f.id === state.festivalId) || FESTIVALS[0]; }
  function getCast() { return CAST.find(c => c.id === state.castId) || CAST[0]; }
  function getFestName() {
    return state.festivalId === 'custom' ? ((state.customFestival || '').trim() || '特别的日子') : getFest().name;
  }
  function getWish() {
    const map = { birthday: '生日快乐', christmas: '圣诞快乐', newyear: '新年暴富、万事胜意', love: '纪念日快乐，永远热恋', milestone: '前程似锦、一路开挂' };
    if (map[state.festivalId]) return map[state.festivalId];
    const n = getFestName();
    return n.endsWith('快乐') ? n : `${n}快乐`;
  }

  function genScript() {
    const to = (state.recipient || '你').trim();
    const egg = (state.easterEgg || '').trim();
    const wish = getWish();
    const eggLine = egg ? `听说你${egg.replace(/^听说你?/, '')}，` : '';
    const bank = {
      moon: [
        `报告${to}！${eggLine}我直接把整颗月球做成草莓大蛋糕，外太空烟花已就位，祝你${wish}，点蜡烛！`,
        `${to}，${wish}！${eggLine}普通红包太敷衍，这次直接包下月球当舞台——下个节日连银河系一起包！`,
        `呼叫地球上的${to}！${eggLine}月球指挥部全员敬礼，祝你${wish}，愿望光速实现！`
      ],
      ocean: [
        `${to}，${eggLine}整个海洋交响乐团都为你盛装集结啦！企鹅指挥、鲸鱼伴唱，祝你${wish}！`,
        `深海三千米发来贺电：${to}，${eggLine}愿你${wish}，每天像海底星光一样自由璀璨！`,
        `${to}请查收海底音乐会！${eggLine}连大鲸鱼都专门游来为你鼓掌，祝你${wish}！`
      ],
      santa: [
        `${to}，${wish}！${eggLine}我都记在金色名册里了哦，今年的好运已经送到你家门口啦！`,
        `Ho Ho Ho～${to}！${eggLine}北极村全员加班为你准备头号好运，祝你${wish}！`,
        `亲爱的${to}，${wish}！${eggLine}圣诞老人把你列入今年最值得偏爱的VIP名单啦！`
      ],
      caishen: [
        `${to}！让我来！${eggLine}财神爷亲自点名：祝你${wish}，订单手软，数钱失眠！`,
        `恭喜${to}喜提财神偏爱！${eggLine}大元宝精准空投，祝你${wish}，财源挡都挡不住！`,
        `天庭财库发来特级急电：${to}，${wish}！${eggLine}今年钱包鼓到拉不上拉链！`
      ],
      cat: [
        `${to}，${wish}！${eggLine}本猫宣布：今天所有奶茶和蛋糕的热量，由本霸总橘猫全包啦！`,
        `墨镜一戴谁都不爱，除了主角${to}！${eggLine}本猫亲自敬你一杯，祝你${wish}！`,
        `喵～${to}，${wish}！${eggLine}本猫登台献唱，愿你吃嘛嘛香、躺着发大财！`
      ],
      twin: [
        `惊喜吗${to}？连我的AI分身都冲上舞台啦！${eggLine}无论多远，都要亲口祝你${wish}！`,
        `嘿${to}，${wish}！${eggLine}怕文字不够热烈，让我的全息分身亲自登台把满屏星光送给你！`,
        `${to}，${wish}！${eggLine}虽然不能替你上班，但我的AI分身可以24小时为你鼓掌加油！`
      ]
    };
    const toneIdx = { epic: 0, funny: 1, warm: 2, wealth: 0 }[state.tone] || 0;
    const list = bank[state.castId] || bank.moon;
    return list[(toneIdx + state.variantIdx) % list.length];
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = $('#mToast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 2400);
  }

  // Stage Particle Engine (clamped radius — zero IndexSizeError!)
  const StageParticles = (() => {
    const canvas = $('#stageParticles');
    const ctx = canvas.getContext('2d');
    let mode = 'stars', w = 1, h = 1, pts = [];

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.floor(r.width));
      h = canvas.height = Math.max(1, Math.floor(r.height));
    }
    function spawn(randY = true) {
      return {
        x: Math.random() * w,
        y: randY ? Math.random() * h : (mode === 'bubbles' ? h + 10 : -10),
        r: 1.2 + Math.random() * 2.8,
        vy: 0.3 + Math.random() * 0.8,
        alpha: 0.3 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
        hue: [45, 32, 330, 195, 270][Math.floor(Math.random() * 5)]
      };
    }
    function loop() {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.phase += 0.032;
        if (mode === 'bubbles') {
          p.y -= p.vy; p.x += Math.sin(p.phase) * 0.45;
          if (p.y < -12) Object.assign(p, spawn(false));
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.5, p.r * 1.5), 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(125,235,255,${p.alpha})`; ctx.lineWidth = 1.1; ctx.stroke();
        } else if (mode === 'snow') {
          p.y += p.vy * 0.85; p.x += Math.sin(p.phase) * 0.55;
          if (p.y > h + 12) Object.assign(p, spawn(false));
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.5, p.r), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,252,240,${p.alpha})`; ctx.fill();
        } else if (mode === 'coins') {
          p.y += p.vy * 1.25; p.x += Math.cos(p.phase) * 0.45;
          if (p.y > h + 12) Object.assign(p, spawn(false));
          ctx.save(); ctx.translate(p.x, p.y);
          ctx.scale(Math.abs(Math.cos(p.phase)) * 0.7 + 0.3, 1);
          ctx.beginPath(); ctx.arc(0, 0, Math.max(0.5, p.r * 1.5), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,212,66,${p.alpha})`; ctx.fill(); ctx.restore();
        } else {
          p.y -= p.vy * 0.3;
          if (p.y < -8) p.y = h + 8;
          const tw = 0.55 + 0.45 * Math.sin(p.phase * 1.8);
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(0.4, p.r * tw), 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue},95%,76%,${Math.max(0.05, p.alpha * tw)})`; ctx.fill();
        }
      }
      requestAnimationFrame(loop);
    }
    resize();
    pts = Array.from({ length: 28 }, () => spawn(true));
    window.addEventListener('resize', resize);
    requestAnimationFrame(loop);
    return { setMode(m) { mode = m; } };
  })();

  // In-Shell Fireworks Engine
  const TheaterFX = (() => {
    const canvas = $('#mFxCanvas');
    const ctx = canvas.getContext('2d');
    let sparks = [], running = false;

    function resize() {
      const r = $('#appShell').getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(r.width));
      canvas.height = Math.max(1, Math.floor(r.height));
    }
    function burst(x, y, power = 1) {
      const pal = {
        moon: ['#ffe066', '#ff6eb4', '#a78bfa', '#fff'],
        ocean: ['#38bdf8', '#22d3ee', '#ffe066', '#fff'],
        santa: ['#ff4d6d', '#34d399', '#ffe066', '#fff'],
        caishen: ['#ff3b30', '#ffd60a', '#ff9f0a', '#fff3b0'],
        cat: ['#fbbf24', '#f472b6', '#34d399', '#fff'],
        twin: ['#e879f9', '#ffe066', '#60a5fa', '#fff']
      }[getCast().theme] || ['#ffe066', '#ff6eb4', '#fff'];
      const n = Math.floor(42 * power);
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.35;
        const sp = (2 + Math.random() * 5.8) * power;
        sparks.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.4, g: 0.11,
          life: 1, decay: 0.015 + Math.random() * 0.015, size: 2 + Math.random() * 3.8,
          color: pal[i % pal.length], circle: Math.random() > 0.45
        });
      }
      SFX.pop();
    }
    function loop() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx; s.y += s.vy; s.vy += s.g; s.vx *= 0.985; s.life -= s.decay;
        if (s.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        if (s.circle) { ctx.beginPath(); ctx.arc(s.x, s.y, Math.max(0.5, s.size), 0, Math.PI * 2); ctx.fill(); }
        else ctx.fillRect(s.x - s.size, s.y - s.size * 0.5, s.size * 2, s.size);
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }
    return {
      start() { resize(); sparks = []; running = true; requestAnimationFrame(loop); },
      stop() { running = false; sparks = []; ctx.clearRect(0, 0, canvas.width, canvas.height); },
      burst,
      salvo() {
        const w = canvas.width, h = canvas.height;
        burst(w * 0.5, h * 0.34, 1.1);
        setTimeout(() => burst(w * 0.28, h * 0.28, 0.9), 260);
        setTimeout(() => burst(w * 0.72, h * 0.30, 0.95), 520);
      }
    };
  })();

  // Render Dynamic UI Lists
  function renderControls() {
    $('#mFestGrid').innerHTML = FESTIVALS.map(f => `
      <button type="button" class="m-fest-btn ${f.id === state.festivalId ? 'active' : ''}" data-fid="${f.id}">
        <span>${f.emoji}</span><span>${f.name}</span>
      </button>
    `).join('');

    $('#mCastCarousel').innerHTML = CAST.map(c => `
      <button type="button" class="m-cast-card ${c.id === state.castId ? 'active' : ''}" data-cid="${c.id}">
        <img src="${c.img}" alt="${c.name}" />
        <div class="m-cast-scrim"></div>
        <span class="m-cast-num">${c.num}</span>
        <span class="m-cast-check">✓</span>
        <div class="m-cast-meta"><b>${c.name}</b><span>${c.badge}</span></div>
      </button>
    `).join('');

    $('#mCastReel').innerHTML = CAST.map(c => `
      <button type="button" class="reel-item ${c.id === state.castId ? 'active' : ''}" data-cid="${c.id}" title="${c.name}">
        <img src="${c.img}" alt="${c.name}" />
      </button>
    `).join('');

    $$('.m-fest-btn').forEach(btn => btn.addEventListener('click', () => {
      SFX.click();
      state.festivalId = btn.dataset.fid;
      $('#mCustomFestWrap').classList.toggle('hidden', state.festivalId !== 'custom');
      state.message = genScript();
      $('#mInputMsg').value = state.message;
      syncUI();
    }));

    const onSelectCast = cid => {
      SFX.click();
      state.castId = cid;
      state.message = genScript();
      $('#mInputMsg').value = state.message;
      syncUI();
    };
    $$('.m-cast-card').forEach(c => c.addEventListener('click', () => onSelectCast(c.dataset.cid)));
    $$('.reel-item').forEach(c => c.addEventListener('click', () => onSelectCast(c.dataset.cid)));
  }

  function syncUI() {
    const cast = getCast(), fest = getFest(), festName = getFestName();
    document.body.setAttribute('data-theme', cast.theme);

    $$('.m-fest-btn').forEach(b => b.classList.toggle('active', b.dataset.fid === state.festivalId));
    $$('.m-cast-card').forEach(c => c.classList.toggle('active', c.dataset.cid === state.castId));
    $$('.reel-item').forEach(c => c.classList.toggle('active', c.dataset.cid === state.castId));
    $('#mTwinPanel').classList.toggle('hidden', state.castId !== 'twin');

    const img = $('#stageImg');
    if (img.getAttribute('src') !== cast.img) {
      img.style.opacity = '0.25';
      setTimeout(() => { img.src = cast.img; img.style.opacity = '1'; }, 120);
    }
    $('#mSceneNum').textContent = cast.num;
    $('#mSceneName').textContent = cast.sceneName;
    $('#mFestChip').textContent = `${fest.emoji} ${festName}`;
    $('#mConnectText').textContent = cast.connectText;
    $('#mToPreview').textContent = (state.recipient || '神秘主角').trim();
    $('#mLiveSubtitle').textContent = state.message || genScript();
    $('#mCharCount').textContent = `${($('#mInputMsg').value || '').length} / 120`;

    if (state.castId === 'twin' && state.twinPhotoDataUrl) {
      $('#mTwinPipImg').src = state.twinPhotoDataUrl;
      $('#mTwinPip').classList.remove('hidden');
    } else {
      $('#mTwinPip').classList.add('hidden');
    }

    StageParticles.setMode(cast.particleMode);
  }

  // Share Link (#gift=...) & Poster Download
  function buildShareUrl() {
    const payload = { f: state.festivalId, cf: state.customFestival, c: state.castId, to: state.recipient, fr: state.sender, r: state.relation, e: state.easterEgg, t: state.tone, m: state.message, rm: state.revealMode };
    const bytes = new TextEncoder().encode(JSON.stringify(payload));
    let bin = ''; bytes.forEach(b => (bin += String.fromCharCode(b)));
    const enc = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${window.location.href.split('#')[0]}#gift=${enc}`;
  }
  function loadFromHash() {
    const h = window.location.hash || '';
    if (!h.startsWith('#gift=')) return false;
    try {
      const bin = atob(h.slice(6).replace(/-/g, '+').replace(/_/g, '/'));
      const p = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0))));
      if (p.f) state.festivalId = p.f;
      if (p.cf) state.customFestival = p.cf;
      if (p.c) state.castId = p.c;
      if (p.to) state.recipient = p.to;
      if (p.fr) state.sender = p.fr;
      if (p.r) state.relation = p.r;
      if (p.e !== undefined) state.easterEgg = p.e;
      if (p.t) state.tone = p.t;
      if (p.m) state.message = p.m;
      if (p.rm) state.revealMode = p.rm;
      return true;
    } catch { return false; }
  }
  async function copyShareLink() {
    const url = buildShareUrl();
    try { await navigator.clipboard.writeText(url); showToast('🔗 惊喜链接已复制，发微信打开直接拆箱！'); }
    catch { window.prompt('复制以下手机惊喜链接发给好友：', url); }
  }

  function downloadPoster() {
    const cast = getCast(), fest = getFest(), festName = getFestName();
    const canvas = $('#mPosterCanvas'), ctx = canvas.getContext('2d'), W = 1080, H = 1920;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const sc = Math.max(W / img.width, H / img.height);
      ctx.drawImage(img, (W - img.width * sc) / 2, (H - img.height * sc) / 2, img.width * sc, img.height * sc);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, 'rgba(6,7,18,0.62)'); g.addColorStop(0.3, 'rgba(6,7,18,0.06)'); g.addColorStop(0.6, 'rgba(6,7,18,0.22)'); g.addColorStop(1, 'rgba(6,7,18,0.95)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = 'rgba(255,218,102,0.75)'; ctx.lineWidth = 6; ctx.strokeRect(36, 36, W - 72, H - 72);
      ctx.fillStyle = '#ffe066'; ctx.font = '900 42px "PingFang SC","Microsoft YaHei",sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('HIGOGO · AI 定制祝福纪念海报', 78, 118);
      ctx.fillStyle = '#fff'; ctx.font = '700 32px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText(`${fest.emoji} ${festName}  |  ${cast.num} ${cast.sceneName}`, 78, 174);

      const drawWrap = (text, y, maxW, lh, fill) => {
        const lines = []; let cur = '';
        for (const ch of Array.from(text)) {
          if (ctx.measureText(cur + ch).width > maxW && cur) { lines.push(cur); cur = ch; } else cur += ch;
        }
        if (cur) lines.push(cur);
        lines.forEach((ln, i) => {
          ctx.strokeStyle = '#160824'; ctx.lineWidth = 10; ctx.lineJoin = 'round';
          ctx.strokeText(ln, W / 2, y + i * lh);
          ctx.fillStyle = fill; ctx.fillText(ln, W / 2, y + i * lh);
        });
      };
      ctx.textAlign = 'center';
      ctx.font = '900 74px "PingFang SC","Microsoft YaHei",sans-serif';
      drawWrap(`${state.recipient}，${getWish()}！`, 1290, 920, 94, '#fff');
      ctx.font = '800 46px "PingFang SC","Microsoft YaHei",sans-serif';
      drawWrap((state.message || genScript()).trim(), 1440, 900, 66, '#ffe863');

      ctx.fillStyle = 'rgba(18,20,42,0.85)'; ctx.fillRect(110, 1720, W - 220, 116);
      ctx.strokeStyle = 'rgba(255,216,102,0.55)'; ctx.lineWidth = 3; ctx.strokeRect(110, 1720, W - 220, 116);
      ctx.fillStyle = '#fff'; ctx.font = '700 36px "PingFang SC","Microsoft YaHei",sans-serif';
      ctx.fillText(`TO: ${state.recipient}   ·   FROM: ${state.sender}`, W / 2, 1790);

      try {
        const a = document.createElement('a');
        a.download = `HIGOGO手机祝福海报_${state.recipient}_${festName}.png`;
        a.href = canvas.toDataURL('image/png');
        a.click();
        showToast('📸 竖屏高清纪念海报已保存！');
      } catch { showToast('请通过本地 HTTP 服务打开即可保存海报'); }
    };
    img.src = cast.img;
  }

  // Clapperboard & 4-Beat Full-Screen Premiere
  let timers = [];
  function clearTimers() { timers.forEach(t => clearTimeout(t)); timers = []; }

  function launchProduction() {
    if (!(state.recipient || '').trim()) { showToast('请先填写「送给谁」哦！'); switchTab('panePeople'); return; }
    if (!(state.sender || '').trim()) { showToast('请先填写「谁送的」哦！'); switchTab('panePeople'); return; }
    if (state.castId === 'twin' && !$('#mTwinAuth').checked) { showToast('请先确认本人照片与声音授权'); return; }

    const cast = getCast();
    $('#mClapScene').textContent = `${cast.num} ${cast.sceneName}`;
    $('#mClapTo').textContent = state.recipient.trim();
    $('#mClapFrom').textContent = state.sender.trim();
    $('#mRenderFill').style.width = '0%';
    $('#mRenderText').textContent = '🎬 正在锁定大咖机位与星光特效...';
    $('#mClapTop').classList.remove('snapped');
    $('#mFlash').classList.remove('flash');
    $('#mClapper').classList.remove('hidden');

    setTimeout(() => {
      $('#mClapTop').classList.add('snapped');
      $('#mFlash').classList.add('flash');
      SFX.clap();
      $('#mRenderFill').style.width = '42%';
      $('#mRenderText').textContent = `✨ ${cast.name} 已登台，正在注入专属彩蛋...`;
    }, 350);
    setTimeout(() => {
      $('#mRenderFill').style.width = '82%';
      $('#mRenderText').textContent = '🎆 正在合成 9:16 竖屏惊喜首映...';
    }, 1150);
    setTimeout(() => {
      $('#mRenderFill').style.width = '100%';
      $('#mRenderText').textContent = '🎉 首映就绪，准备尖叫！';
    }, 1850);
    setTimeout(() => {
      $('#mClapper').classList.add('hidden');
      openTheater(false);
    }, 2300);
  }

  function openTheater(fromLink) {
    const cast = getCast(), festName = getFestName();
    $('#mOrbEmoji').textContent = cast.emoji;
    $('#mUnboxTitle').textContent = `给 ${state.recipient} 的 ${festName} 宇宙惊喜`;
    $('#mUnboxSub').textContent = fromLink
      ? '好友特意为你包下了 HIGOGO 宇宙剧组，点击上方金色盲盒拆开今日份尖叫！'
      : '已切换为「收礼人手机拆箱视角」——点上方金色盲盒体验TA打开瞬间的惊艳！';
    $('#mUnboxFrom').textContent = state.revealMode === 'mystery'
      ? '🎁 神秘发送人将在片尾揭晓'
      : `💌 来自 ${state.sender} 的宇宙急件`;

    $('#mAct1').classList.remove('hidden');
    $('#mAct2').classList.add('hidden');
    $('#mTheater').classList.remove('hidden');
    TheaterFX.start();
    SFX.magic();
  }

  function playPremiere() {
    clearTimers();
    const cast = getCast(), festName = getFestName(), wish = getWish();
    const to = state.recipient.trim(), from = state.sender.trim(), egg = (state.easterEgg || '').trim();
    const msg = (state.message || genScript()).trim();

    $('#mAct1').classList.add('hidden');
    $('#mAct2').classList.remove('hidden');
    $('#mFinale').classList.add('hidden');
    $('#mBtnBurst').classList.remove('hidden');
    $('#mTapTip').classList.remove('hidden');

    $('#mCinemaImg').src = cast.img;
    $('#mCSceneNum').textContent = cast.num;
    $('#mCSceneName').textContent = cast.sceneName;
    $('#mCConnect').textContent = cast.connectText;
    $('#mBtnBurst').textContent = cast.magicBtn;
    $('#mEndTo').textContent = to;
    $('#mEndFrom').textContent = from;
    $('#mEndFest').textContent = festName;

    if (state.castId === 'twin' && state.twinPhotoDataUrl) {
      $('#mCinemaTwinImg').src = state.twinPhotoDataUrl;
      $('#mCinemaTwin').classList.remove('hidden');
    } else {
      $('#mCinemaTwin').classList.add('hidden');
    }

    const bars = $$('#mBeatBars .m-beat');
    bars.forEach(b => { b.classList.remove('done'); const s = b.querySelector('span'); s.style.transition = 'none'; s.style.width = '0%'; });

    const beats = [
      { dur: 2600, k: cast.kicker, big: `${to}，${wish}！`, sub: `叮咚！普通祝福已退场，${cast.name}为你承包今天的${festName}！`, fx: () => { SFX.fanfare(); TheaterFX.salvo(); } },
      { dur: 3200, k: '★ 专属秘密彩蛋触发 ★', big: egg ? `“${egg}”` : '为你包下的高光时刻', sub: egg ? `连你「${egg}」我都一清二楚哦——谁让有人偷偷把你宠上天了呢！` : '全剧组连夜排练，只为把全宇宙好运推到你面前！', fx: () => TheaterFX.salvo() },
      { dur: 4000, k: `★ ${cast.sceneName} · 独家献词 ★`, big: '', sub: msg, fx: () => TheaterFX.salvo() },
      {
        dur: 2400, k: state.revealMode === 'mystery' ? '🎁 神秘幕后金主揭晓！' : '✨ 宇宙级祝福送达 ✨',
        big: `来自 ${from}`, sub: `“${to}，下个节日我还为你包银河系！”`,
        fx: () => { SFX.fanfare(); TheaterFX.salvo(); $('#mBtnBurst').classList.add('hidden'); $('#mTapTip').classList.add('hidden'); $('#mFinale').classList.remove('hidden'); }
      }
    ];

    let elapsed = 0;
    beats.forEach((b, i) => {
      timers.push(setTimeout(() => {
        for (let j = 0; j < i; j++) bars[j].classList.add('done');
        const sp = bars[i].querySelector('span');
        void sp.offsetWidth;
        sp.style.transition = `width ${b.dur}ms linear`;
        sp.style.width = '100%';
        $('#mCKicker').textContent = b.k;
        $('#mCBig').textContent = b.big;
        const co = $('#mCallout');
        co.style.animation = 'none'; void co.offsetWidth; co.style.animation = 'mPop 0.55s cubic-bezier(0.18, 1.35, 0.32, 1)';
        $('#mCSub').textContent = b.sub;
        b.fx();
      }, elapsed));
      elapsed += b.dur;
    });
  }

  function closeTheater() {
    clearTimers();
    TheaterFX.stop();
    $('#mTheater').classList.add('hidden');
  }

  function switchTab(paneId) {
    SFX.click();
    $$('.s-tab').forEach(t => t.classList.toggle('active', t.dataset.pane === paneId));
    $$('.tab-pane').forEach(p => p.classList.toggle('active', p.id === paneId));
    $('#sheetBody').scrollTop = 0;
  }

  function applyPreset(key) {
    const p = PRESETS[key]; if (!p) return;
    SFX.magic();
    Object.assign(state, p);
    state.variantIdx = 0;
    state.message = genScript();
    $('#mInputTo').value = state.recipient;
    $('#mInputFrom').value = state.sender;
    $('#mInputEgg').value = state.easterEgg;
    $('#mInputMsg').value = state.message;
    $('#mCustomFestWrap').classList.toggle('hidden', state.festivalId !== 'custom');
    $$('#mRelChips .m-chip').forEach(c => c.classList.toggle('active', c.dataset.val === state.relation));
    $$('#mToneGrid .m-chip').forEach(c => c.classList.toggle('active', c.dataset.val === state.tone));
    $$('#mRevealSeg .m-seg-btn').forEach(b => b.classList.toggle('active', b.dataset.val === state.revealMode));
    syncUI();
    showToast(`✨ 已套用：${getCast().sceneName}`);
  }

  function bindEvents() {
    $$('.s-tab').forEach(t => t.addEventListener('click', () => switchTab(t.dataset.pane)));
    $$('[data-goto]').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.goto)));
    $$('.m-preset').forEach(b => b.addEventListener('click', () => applyPreset(b.dataset.preset)));

    // Touch swipe left/right on live stage to switch cast like Douyin filters!
    let touchStartX = 0;
    const stage = $('#liveStage');
    stage.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 52) {
        const curIdx = CAST.findIndex(c => c.id === state.castId);
        const nextIdx = (curIdx + (dx < 0 ? 1 : -1) + CAST.length) % CAST.length;
        SFX.click();
        state.castId = CAST[nextIdx].id;
        state.message = genScript();
        $('#mInputMsg').value = state.message;
        syncUI();
      }
    }, { passive: true });

    $('#mCustomFestInput').addEventListener('input', e => { state.customFestival = e.target.value; syncUI(); });
    $('#mInputTo').addEventListener('input', e => { state.recipient = e.target.value; state.message = genScript(); $('#mInputMsg').value = state.message; syncUI(); });
    $('#mInputFrom').addEventListener('input', e => { state.sender = e.target.value; syncUI(); });
    $('#mInputEgg').addEventListener('input', e => { state.easterEgg = e.target.value; state.message = genScript(); $('#mInputMsg').value = state.message; syncUI(); });
    $('#mInputMsg').addEventListener('input', e => { state.message = e.target.value; syncUI(); });

    $$('#mRelChips .m-chip').forEach(c => c.addEventListener('click', () => {
      SFX.click(); state.relation = c.dataset.val;
      $$('#mRelChips .m-chip').forEach(x => x.classList.toggle('active', x === c));
    }));
    $$('.m-egg-btn').forEach(b => b.addEventListener('click', () => {
      SFX.click(); state.easterEgg = b.dataset.egg; $('#mInputEgg').value = state.easterEgg;
      state.message = genScript(); $('#mInputMsg').value = state.message; syncUI();
    }));
    $$('#mToneGrid .m-chip').forEach(c => c.addEventListener('click', () => {
      SFX.click(); state.tone = c.dataset.val;
      $$('#mToneGrid .m-chip').forEach(x => x.classList.toggle('active', x === c));
      state.message = genScript(); $('#mInputMsg').value = state.message; syncUI();
    }));
    $('#mBtnRegen').addEventListener('click', () => {
      SFX.magic(); state.variantIdx = (state.variantIdx + 1) % 3;
      state.message = genScript(); $('#mInputMsg').value = state.message; syncUI();
      showToast('🪄 已为你换了一句高能台词！');
    });
    $$('#mRevealSeg .m-seg-btn').forEach(b => b.addEventListener('click', () => {
      SFX.click(); state.revealMode = b.dataset.val;
      $$('#mRevealSeg .m-seg-btn').forEach(x => x.classList.toggle('active', x === b));
    }));

    // AI Twin photo & voice
    $('#mTwinPhotoInput').addEventListener('change', e => {
      const f = e.target.files && e.target.files[0]; if (!f) return;
      const r = new FileReader();
      r.onload = ev => {
        state.twinPhotoDataUrl = ev.target.result;
        $('#mTwinPhotoPrev').src = state.twinPhotoDataUrl;
        $('#mTwinPhotoPrev').classList.remove('hidden');
        $('#mTwinPhotoHint').classList.add('hidden');
        syncUI();
        showToast('📸 照片已合成到预览舞台！');
      };
      r.readAsDataURL(f);
    });
    let recTimer = null;
    $('#mBtnRecVoice').addEventListener('click', () => {
      if (recTimer) return;
      SFX.click(); let left = 5;
      $('#mVoiceWave').classList.add('recording');
      $('#mVoiceTag').textContent = '采集中...';
      $('#mBtnRecVoice').textContent = `🎙️ 采集中 (${left}s)...`;
      recTimer = setInterval(() => {
        left--;
        if (left > 0) $('#mBtnRecVoice').textContent = `🎙️ 采集中 (${left}s)...`;
        else {
          clearInterval(recTimer); recTimer = null;
          $('#mVoiceWave').classList.remove('recording');
          $('#mVoiceTag').textContent = '已就绪 ✓'; $('#mVoiceTag').classList.add('ready');
          $('#mBtnRecVoice').textContent = '🔄 重新采集声纹';
          SFX.magic(); showToast('🎙️ 声纹采集完成！');
        }
      }, 1000);
    });

    // Sound toggle
    $('#mBtnSound').addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      $('#mBtnSound').textContent = state.soundEnabled ? '🔊' : '🔇';
      $('#mBtnSound').classList.toggle('active', state.soundEnabled);
    });

    // Dock & Theater
    $('#mBtnLaunch').addEventListener('click', launchProduction);
    $('#mBtnLink').addEventListener('click', copyShareLink);
    $('#mBtnPoster').addEventListener('click', downloadPoster);
    $('#mBtnOpenOrb').addEventListener('click', playPremiere);
    $('#mBtnCloseTheater').addEventListener('click', closeTheater);
    $('#mBtnReplay').addEventListener('click', playPremiere);
    $('#mBtnShareEnd').addEventListener('click', copyShareLink);
    $('#mBtnPosterEnd').addEventListener('click', downloadPoster);
    $('#mBtnEditEnd').addEventListener('click', closeTheater);
    $('#mBtnBurst').addEventListener('click', e => { e.stopPropagation(); TheaterFX.salvo(); });
    $('#mAct2').addEventListener('click', e => {
      if (e.target.closest('button')) return;
      const r = $('#appShell').getBoundingClientRect();
      TheaterFX.burst(e.clientX - r.left, e.clientY - r.top, 1.0);
    });

    // Samples Modal
    $('#mBtnSamples').addEventListener('click', () => {
      SFX.click(); $('#mSamplesModal').classList.remove('hidden'); $('#mVideoPlayer').play().catch(() => {});
    });
    const closeSamples = () => { $('#mVideoPlayer').pause(); $('#mSamplesModal').classList.add('hidden'); };
    $('#mCloseSamples').addEventListener('click', closeSamples);
    $$('.m-stab').forEach(t => t.addEventListener('click', () => {
      $$('.m-stab').forEach(x => x.classList.toggle('active', x === t));
      $('#mVideoPlayer').src = t.dataset.video;
      $('#mVideoPlayer').play().catch(() => {});
    }));
  }

  // Init
  const fromGift = loadFromHash();
  if (!state.message) state.message = genScript();
  renderControls();
  bindEvents();
  $('#mInputTo').value = state.recipient;
  $('#mInputFrom').value = state.sender;
  $('#mInputEgg').value = state.easterEgg;
  $('#mInputMsg').value = state.message;
  syncUI();
  if (fromGift) setTimeout(() => openTheater(true), 250);
})();
