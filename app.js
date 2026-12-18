/* ==========================================================================
   HIGOGO · AI 定制祝福片场 — Interactive Studio & Surprise Premiere Engine
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. CATALOG DATA: FESTIVALS, GLOBAL CAST, AND VIRAL PRESETS
  // --------------------------------------------------------------------------
  const FESTIVALS = [
    { id: 'birthday',   emoji: '🎂', name: '生日惊喜',   sub: '包下月球点蜡烛',     defaultCast: 'moon' },
    { id: 'christmas',  emoji: '🎄', name: '圣诞奇遇',   sub: '圣诞老人揭秘彩蛋',   defaultCast: 'santa' },
    { id: 'newyear',    emoji: '🧧', name: '春节 / 暴富', sub: '财神爷亲自点名',     defaultCast: 'caishen' },
    { id: 'love',       emoji: '💘', name: '恋爱 / 纪念日', sub: '为你承包银河系',   defaultCast: 'ocean' },
    { id: 'milestone',  emoji: '🎓', name: '升学 / 升职', sub: '高光加冕全员喝彩',   defaultCast: 'cat' },
    { id: 'custom',     emoji: '✨', name: '自定义节日', sub: '随时整活 / 任意纪念', defaultCast: 'twin' }
  ];

  const CAST = [
    {
      id: 'moon',
      num: '01',
      name: '月球宇航员',
      sceneName: '月球生日会',
      tagline: '把整个月球做成草莓大蛋糕，外太空点蜡烛',
      badge: '宇宙级顶配',
      theme: 'moon',
      img: 'assets/moon.jpg',
      emoji: '🌙',
      connectText: '月球连线中',
      magicBtn: '🕯️ 点亮月球大蜡烛',
      kicker: '★ 宇宙级急件 · 月球基地现场连线 ★',
      particleMode: 'stars'
    },
    {
      id: 'ocean',
      num: '02',
      name: '海底企鹅乐团',
      sceneName: '海底音乐会',
      tagline: '企鹅指挥官率领章鱼鲸鱼乐团深海奏响祝福',
      badge: '浪漫交响',
      theme: 'ocean',
      img: 'assets/ocean.jpg',
      emoji: '🐧',
      connectText: '深海交响直连',
      magicBtn: '🎵 敲响海底交响乐',
      kicker: '★ 整个海洋乐团已为你盛装集结 ★',
      particleMode: 'bubbles'
    },
    {
      id: 'santa',
      num: '03',
      name: '圣诞老人',
      sceneName: '圣诞秘密本',
      tagline: '壁炉星光下翻开金色名册，念出TA的小秘密',
      badge: '惊喜破防',
      theme: 'santa',
      img: 'assets/santa.jpg',
      emoji: '🎅',
      connectText: '北极村加密来电',
      magicBtn: '🎁 撒下圣诞星光雪',
      kicker: '★ 全球海选一号 · 圣诞老人亲自点名 ★',
      particleMode: 'snow'
    },
    {
      id: 'caishen',
      num: '04',
      name: '财神爷',
      sceneName: '天降大元宝',
      tagline: '大红龙袍狂撒金币，祝你订单手软数钱失眠',
      badge: '爆笑暴富',
      theme: 'caishen',
      img: 'assets/caishen.jpg',
      emoji: '🧧',
      connectText: '天庭财库专线',
      magicBtn: '🧧 接住天降大元宝',
      kicker: '★ 财神爷亲临 · 暴富好运已锁定 ★',
      particleMode: 'coins'
    },
    {
      id: 'cat',
      num: '05',
      name: '奶茶代喝员',
      sceneName: '霸总橘猫秀',
      tagline: '西装墨镜霸总橘猫登台：今天奶茶热量本猫全包',
      badge: '全网爆梗',
      theme: 'cat',
      img: 'assets/cat.jpg',
      emoji: '🧋',
      connectText: '猫界爵士舞台',
      magicBtn: '🧋 和本猫干一杯奶茶',
      kicker: '★ 猫界顶流 · 热量承包官震撼登场 ★',
      particleMode: 'sparkles'
    },
    {
      id: 'twin',
      num: '06',
      name: 'AI 本人分身',
      sceneName: '神秘嘉宾登台',
      tagline: '上传本人照片与声音，你的AI分身替你聚光灯献唱',
      badge: '高能黑科技',
      theme: 'twin',
      img: 'assets/twin.jpg',
      emoji: '🎭',
      connectText: 'AI 分身全息连线',
      magicBtn: '✨ 召唤分身全息欢呼',
      kicker: '★ 压轴神秘嘉宾 · 本人 AI 分身降临 ★',
      particleMode: 'stars'
    }
  ];

  const PRESETS = {
    moon_bday: {
      festivalId: 'birthday', castId: 'moon', recipient: '阿梨', sender: '你的宇宙合伙人',
      relation: '闺蜜死党', easterEgg: '一直念叨想去月球看星星', tone: 'epic', revealMode: 'mystery'
    },
    ocean_bday: {
      festivalId: 'birthday', castId: 'ocean', recipient: '阿梨', sender: '宠你的死党团',
      relation: '闺蜜死党', easterEgg: '听说你一直想去海边听海', tone: 'warm', revealMode: 'mystery'
    },
    santa_xmas: {
      festivalId: 'christmas', castId: 'santa', recipient: '小宇', sender: '神秘圣诞使者',
      relation: '宝贝孩子', easterEgg: '最近刚换了两颗牙', tone: 'warm', revealMode: 'mystery'
    },
    caishen_cny: {
      festivalId: 'newyear', castId: 'caishen', recipient: '王总', sender: '全体战友',
      relation: '老板客户', easterEgg: '今年订单接到手软、数钱数到失眠', tone: 'wealth', revealMode: 'public'
    },
    cat_boba: {
      festivalId: 'birthday', castId: 'cat', recipient: '李小美', sender: '你的奶茶搭子',
      relation: '闺蜜死党', easterEgg: '每天离不开珍珠奶茶', tone: 'funny', revealMode: 'mystery'
    },
    ai_twin: {
      festivalId: 'love', castId: 'twin', recipient: '林晚', sender: '最想见你的人',
      relation: '恋人伴侣', easterEgg: '哪怕相隔千里也要第一时间送祝福', tone: 'warm', revealMode: 'public'
    }
  };

  // --------------------------------------------------------------------------
  // 2. APPLICATION STATE
  // --------------------------------------------------------------------------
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
    fxIntensity: 'max',
    soundEnabled: true,
    twinPhotoDataUrl: '',
    voiceReady: false,
    scriptVariantIdx: 0
  };

  // --------------------------------------------------------------------------
  // 3. WEB AUDIO SYNTHESIZER (Zero External Assets, Always Works Offline)
  // --------------------------------------------------------------------------
  const SFX = (() => {
    let ctx = null;
    function getCtx() {
      if (!state.soundEnabled) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(freq, dur, type = 'sine', vol = 0.08, delay = 0) {
      const c = getCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    return {
      click() {
        tone(680, 0.07, 'triangle', 0.05);
      },
      magic() {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.24, 'sine', 0.06, i * 0.055));
      },
      clap() {
        const c = getCtx();
        if (!c) return;
        const bufferSize = c.sampleRate * 0.14;
        const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.022));
        }
        const noise = c.createBufferSource();
        noise.buffer = buffer;
        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1400;
        const gain = c.createGain();
        gain.gain.value = 0.35;
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(c.destination);
        noise.start();
        tone(180, 0.12, 'triangle', 0.12);
      },
      fanfare() {
        const notes = [
          [523.25, 0.0], [659.25, 0.11], [783.99, 0.22],
          [1046.5, 0.34], [987.77, 0.48], [1046.5, 0.62]
        ];
        notes.forEach(([f, d]) => tone(f, 0.36, 'triangle', 0.08, d));
      },
      pop() {
        tone(320 + Math.random() * 480, 0.14, 'sine', 0.065);
        tone(760 + Math.random() * 520, 0.18, 'triangle', 0.045, 0.04);
      }
    };
  })();

  // --------------------------------------------------------------------------
  // 4. SMART SCRIPT GENERATOR (HIGOGO Video Tone & Personal Easter Eggs)
  // --------------------------------------------------------------------------
  function getFestivalName() {
    if (state.festivalId === 'custom') {
      return (state.customFestival || '').trim() || '特别的日子';
    }
    const f = FESTIVALS.find(x => x.id === state.festivalId);
    return f ? f.name : '生日惊喜';
  }

  function getFestivalWish() {
    switch (state.festivalId) {
      case 'birthday':  return '生日快乐';
      case 'christmas': return '圣诞快乐';
      case 'newyear':   return '新年暴富、万事胜意';
      case 'love':      return '纪念日快乐，永远热恋';
      case 'milestone': return '前程似锦、一路开挂';
      default: {
        const n = getFestivalName();
        return n.endsWith('快乐') ? n : `${n}快乐`;
      }
    }
  }

  function generateScript(variantOffset = 0) {
    const to = (state.recipient || '你').trim();
    const egg = (state.easterEgg || '').trim();
    const wish = getFestivalWish();
    const eggLine = egg ? `听说你${egg.replace(/^听说你?/, '')}，` : '';

    const bank = {
      moon: [
        `报告${to}！${eggLine}我直接把整颗月球做成草莓大蛋糕，外太空烟花已就位，祝你${wish}，点蜡烛！`,
        `${to}，${wish}！${eggLine}普通红包太敷衍，这次直接包下月球当舞台——下个节日连银河系一起包！`,
        `呼叫地球上的${to}！${eggLine}月球指挥部全员敬礼，祝你${wish}，愿望统统光速实现！`
      ],
      ocean: [
        `${to}，${eggLine}整个海洋交响乐团都为你盛装集结啦！企鹅指挥、鲸鱼伴唱，祝你${wish}！`,
        `深海三千米发来特级贺电：${to}，${eggLine}愿你${wish}，每一天都像海底星光一样自由璀璨！`,
        `${to}请查收海底专属音乐会！${eggLine}连大鲸鱼都专门游过来为你鼓掌，祝你${wish}！`
      ],
      santa: [
        `${to}，${wish}！${eggLine}我都记在金色名册里了哦，今年的好运和惊喜已经送到你家门口啦！`,
        `Ho Ho Ho～${to}！${eggLine}北极村全员加班为你准备了头号好运，祝你${wish}，开心一整年！`,
        `亲爱的${to}，${wish}！${eggLine}圣诞老人已经把你列入今年最值得被偏爱的VIP名单啦！`
      ],
      caishen: [
        `${to}！让我来！${eggLine}财神爷亲自点名：祝你${wish}，订单接到手软，数钱数到失眠！`,
        `恭喜${to}喜提财神爷头号偏爱！${eggLine}大元宝已精准空投，祝你${wish}，财源挡都挡不住！`,
        `天庭财库发来特级急电：${to}，${wish}！${eggLine}今年好运翻倍、钱包鼓到拉不上拉链！`
      ],
      cat: [
        `${to}，${wish}！${eggLine}本猫宣布：今天所有奶茶和蛋糕的热量，由本霸总橘猫全包啦！`,
        `墨镜一戴，谁都不爱，除了主角${to}！${eggLine}本猫亲自端杯敬你，祝你${wish}，永远没烦恼！`,
        `喵～${to}，${wish}！${eggLine}本猫直接登台献唱，愿你吃嘛嘛香、躺着也能发大财！`
      ],
      twin: [
        `惊喜吗${to}？连我的AI分身都冲上聚光灯舞台啦！${eggLine}无论相隔多远，都要亲口祝你${wish}！`,
        `嘿${to}，${wish}！${eggLine}怕文字不够热烈，干脆让我的全息分身亲自登台，把满屏星光送给你！`,
        `${to}，${wish}！${eggLine}虽然不能替你上班，但我的AI分身可以24小时替我为你鼓掌加油！`
      ]
    };

    const toneBoost = {
      epic: 0,
      funny: 1,
      warm: 2,
      wealth: 0
    };

    const list = bank[state.castId] || bank.moon;
    const idx = (toneBoost[state.tone] + state.scriptVariantIdx + variantOffset) % list.length;
    return list[idx];
  }

  // --------------------------------------------------------------------------
  // 5. DOM REFERENCES
  // --------------------------------------------------------------------------
  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  const dom = {
    festivalGrid: $('#festivalGrid'),
    customFestivalWrap: $('#customFestivalWrap'),
    inputCustomFestival: $('#inputCustomFestival'),
    castingGrid: $('#castingGrid'),
    aiTwinDrawer: $('#aiTwinDrawer'),
    twinPhotoInput: $('#twinPhotoInput'),
    twinPhotoPreview: $('#twinPhotoPreview'),
    photoPlaceholder: $('#photoPlaceholder'),
    voiceWave: $('#voiceWave'),
    voiceStatusTag: $('#voiceStatusTag'),
    btnRecordVoice: $('#btnRecordVoice'),
    inputRecipient: $('#inputRecipient'),
    inputSender: $('#inputSender'),
    inputEasterEgg: $('#inputEasterEgg'),
    inputMessage: $('#inputMessage'),
    msgCharCount: $('#msgCharCount'),
    btnRegenScript: $('#btnRegenScript'),
    btnLaunch: $('#btnLaunch'),
    btnQuickDemo: $('#btnQuickDemo'),
    btnSound: $('#btnSound'),
    soundIco: $('#soundIco'),
    soundLabel: $('#soundLabel'),
    btnSamples: $('#btnSamples'),
    samplesModal: $('#samplesModal'),
    btnCloseSamples: $('#btnCloseSamples'),
    sampleVideoPlayer: $('#sampleVideoPlayer'),

    // Preview Phone Monitor
    previewBgImg: $('#previewBgImg'),
    previewSceneNum: $('#previewSceneNum'),
    previewSceneName: $('#previewSceneName'),
    previewFestivalTag: $('#previewFestivalTag'),
    previewConnectText: $('#previewConnectText'),
    previewSubtitle: $('#previewSubtitle'),
    previewToName: $('#previewToName'),
    previewFromName: $('#previewFromName'),
    previewTwinBadge: $('#previewTwinBadge'),
    previewTwinImg: $('#previewTwinImg'),
    metaRecipient: $('#metaRecipient'),
    metaFestival: $('#metaFestival'),
    metaCast: $('#metaCast'),
    btnCopyShareEarly: $('#btnCopyShareEarly'),
    btnPosterEarly: $('#btnPosterEarly'),

    // Clapperboard
    clapperOverlay: $('#clapperOverlay'),
    clapperFlash: $('#clapperFlash'),
    clapperTop: $('#clapperTop'),
    clapScene: $('#clapScene'),
    clapTo: $('#clapTo'),
    clapFrom: $('#clapFrom'),
    renderStatus: $('#renderStatus'),
    renderFill: $('#renderFill'),

    // Full-Screen Theater
    theaterOverlay: $('#theaterOverlay'),
    theaterFxCanvas: $('#theaterFxCanvas'),
    btnExitTheater: $('#btnExitTheater'),
    theaterAct1: $('#theaterAct1'),
    theaterAct2: $('#theaterAct2'),
    unboxEmoji: $('#unboxEmoji'),
    unboxTitle: $('#unboxTitle'),
    unboxDesc: $('#unboxDesc'),
    unboxFromPill: $('#unboxFromPill'),
    btnOpenGift: $('#btnOpenGift'),
    cinemaFrame: $('#cinemaFrame'),
    cinemaBgImg: $('#cinemaBgImg'),
    cinemaSceneNum: $('#cinemaSceneNum'),
    cinemaSceneName: $('#cinemaSceneName'),
    cinemaTwinCard: $('#cinemaTwinCard'),
    cinemaTwinImg: $('#cinemaTwinImg'),
    cinemaCallout: $('#cinemaCallout'),
    calloutKicker: $('#calloutKicker'),
    calloutBig: $('#calloutBig'),
    cinemaConnectText: $('#cinemaConnectText'),
    cinemaSubtitle: $('#cinemaSubtitle'),
    btnMagicBurst: $('#btnMagicBurst'),
    cinemaEndActions: $('#cinemaEndActions'),
    endTo: $('#endTo'),
    endFrom: $('#endFrom'),
    endFest: $('#endFest'),
    btnReplay: $('#btnReplay'),
    btnShareLink: $('#btnShareLink'),
    btnSavePoster: $('#btnSavePoster'),
    btnMakeMyOwn: $('#btnMakeMyOwn'),
    toast: $('#toast'),
    posterCanvas: $('#posterCanvas')
  };

  // --------------------------------------------------------------------------
  // 6. TOAST HELPER
  // --------------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => dom.toast.classList.add('hidden'), 2600);
  }

  // --------------------------------------------------------------------------
  // 7. RENDER CONTROLS & SYNC LIVE MONITOR
  // --------------------------------------------------------------------------
  function renderFestivals() {
    dom.festivalGrid.innerHTML = FESTIVALS.map(f => `
      <button type="button" class="festival-btn ${f.id === state.festivalId ? 'active' : ''}" data-fid="${f.id}">
        <span class="f-emoji">${f.emoji}</span>
        <span>
          <span class="f-name">${f.name}</span>
          <span class="f-sub">${f.sub}</span>
        </span>
      </button>
    `).join('');

    $$('.festival-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        state.festivalId = btn.dataset.fid;
        dom.customFestivalWrap.classList.toggle('hidden', state.festivalId !== 'custom');
        $$('.festival-btn').forEach(b => b.classList.toggle('active', b === btn));
        // Auto-refresh script when festival changes
        state.message = generateScript();
        dom.inputMessage.value = state.message;
        syncUI();
      });
    });
  }

  function renderCasting() {
    dom.castingGrid.innerHTML = CAST.map(c => `
      <button type="button" class="cast-card ${c.id === state.castId ? 'active' : ''}" data-cid="${c.id}">
        <img src="${c.img}" alt="${c.name}" loading="eager" />
        <div class="cast-scrim"></div>
        <span class="cast-num">${c.num}</span>
        <span class="cast-check">✓</span>
        <div class="cast-info">
          <div class="cast-title">${c.name}</div>
          <div class="cast-tagline">${c.tagline}</div>
          <span class="cast-badge">${c.badge}</span>
        </div>
      </button>
    `).join('');

    $$('.cast-card').forEach(card => {
      card.addEventListener('click', () => {
        SFX.click();
        state.castId = card.dataset.cid;
        $$('.cast-card').forEach(c => c.classList.toggle('active', c === card));
        state.message = generateScript();
        dom.inputMessage.value = state.message;
        syncUI();
      });

      // Subtle 3D tilt on hover
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -9;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
        card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  function getActiveCast() {
    return CAST.find(c => c.id === state.castId) || CAST[0];
  }

  function getActiveFestival() {
    return FESTIVALS.find(f => f.id === state.festivalId) || FESTIVALS[0];
  }

  function syncUI() {
    const cast = getActiveCast();
    const fest = getActiveFestival();
    const festName = getFestivalName();
    const toName = (state.recipient || '神秘主角').trim();
    const fromName = (state.sender || '神秘好友').trim();

    // Global theme morph
    document.body.setAttribute('data-theme', cast.theme);

    // AI Twin Drawer visibility
    dom.aiTwinDrawer.classList.toggle('hidden', state.castId !== 'twin');

    // Live Director Monitor Updates
    if (dom.previewBgImg.getAttribute('src') !== cast.img) {
      dom.previewBgImg.style.opacity = '0.2';
      setTimeout(() => {
        dom.previewBgImg.src = cast.img;
        dom.previewBgImg.style.opacity = '1';
      }, 140);
    }
    dom.previewSceneNum.textContent = cast.num;
    dom.previewSceneName.textContent = cast.sceneName;
    dom.previewFestivalTag.textContent = `${fest.emoji} ${festName} · 专属定制`;
    dom.previewConnectText.textContent = cast.connectText;
    dom.previewSubtitle.textContent = state.message || generateScript();
    dom.previewToName.textContent = toName;
    dom.previewFromName.textContent = state.revealMode === 'mystery' ? '神秘人(片尾揭晓)' : fromName;

    // Twin photo preview badge on monitor
    if (state.castId === 'twin' && state.twinPhotoDataUrl) {
      dom.previewTwinImg.src = state.twinPhotoDataUrl;
      dom.previewTwinBadge.classList.remove('hidden');
    } else {
      dom.previewTwinBadge.classList.add('hidden');
    }

    // Meta Strip
    dom.metaRecipient.textContent = toName;
    dom.metaFestival.textContent = festName;
    dom.metaCast.textContent = cast.name;
    dom.msgCharCount.textContent = (dom.inputMessage.value || '').length;

    // Update particle engines mode
    bgParticleEngine.setMode(cast.particleMode);
    previewParticleEngine.setMode(cast.particleMode);
  }

  // --------------------------------------------------------------------------
  // 8. PARTICLE ENGINE (Ambient Cosmic Background + Monitor Stage Particles)
  // --------------------------------------------------------------------------
  function createParticleEngine(canvas, count) {
    const ctx = canvas.getContext('2d');
    let mode = 'stars';
    let particles = [];
    let w = 0, h = 0;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      w = canvas.width = Math.max(1, Math.floor(rect.width));
      h = canvas.height = Math.max(1, Math.floor(rect.height));
    }

    function spawn(randomY = true) {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : (mode === 'bubbles' ? h + 12 : -12),
        r: 1.2 + Math.random() * 3.4,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 0.25 + Math.random() * 0.85,
        alpha: 0.25 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
        hue: [45, 32, 330, 195, 270][Math.floor(Math.random() * 5)]
      };
    }

    function init() {
      resize();
      particles = Array.from({ length: count }, () => spawn(true));
    }

    function tick() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.phase += 0.03;
        if (mode === 'bubbles') {
          p.y -= p.vy * 1.1;
          p.x += Math.sin(p.phase) * 0.5;
          if (p.y < -15) Object.assign(p, spawn(false));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(125, 235, 255, ${p.alpha})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        } else if (mode === 'snow') {
          p.y += p.vy * 0.9;
          p.x += Math.sin(p.phase) * 0.6;
          if (p.y > h + 15) Object.assign(p, spawn(false));
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 252, 240, ${p.alpha})`;
          ctx.fill();
        } else if (mode === 'coins') {
          p.y += p.vy * 1.35;
          p.x += Math.cos(p.phase) * 0.5;
          if (p.y > h + 15) Object.assign(p, spawn(false));
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.scale(Math.abs(Math.cos(p.phase)) * 0.7 + 0.3, 1);
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 1.7, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 212, 66, ${p.alpha})`;
          ctx.fill();
          ctx.restore();
        } else {
          // stars & sparkles
          p.y -= p.vy * 0.35;
          p.x += p.vx * 0.4;
          if (p.y < -10) p.y = h + 10;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          const tw = 0.55 + 0.45 * Math.sin(p.phase * 1.8);
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.r * tw), 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, 95%, 76%, ${Math.max(0.05, p.alpha * tw)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }

    init();
    window.addEventListener('resize', resize);
    requestAnimationFrame(tick);
    return {
      setMode(m) { mode = m; }
    };
  }

  const bgParticleEngine = createParticleEngine($('#bgParticles'), 64);
  const previewParticleEngine = createParticleEngine($('#previewCanvas'), 32);

  // --------------------------------------------------------------------------
  // 9. THEATER FIREWORKS & CONFETTI BURST ENGINE
  // --------------------------------------------------------------------------
  const TheaterFX = (() => {
    const canvas = dom.theaterFxCanvas;
    const ctx = canvas.getContext('2d');
    let sparks = [];
    let running = false;

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function burst(x, y, power = 1) {
      const cast = getActiveCast();
      const palettes = {
        moon:    ['#ffe066', '#ff6eb4', '#a78bfa', '#ffffff'],
        ocean:   ['#38bdf8', '#22d3ee', '#ffe066', '#ffffff'],
        santa:   ['#ff4d6d', '#34d399', '#ffe066', '#ffffff'],
        caishen: ['#ff3b30', '#ffd60a', '#ff9f0a', '#fff3b0'],
        cat:     ['#fbbf24', '#f472b6', '#34d399', '#ffffff'],
        twin:    ['#e879f9', '#ffe066', '#60a5fa', '#ffffff']
      };
      const colors = palettes[cast.theme] || palettes.moon;
      const qty = Math.floor((state.fxIntensity === 'max' ? 56 : 28) * power);
      for (let i = 0; i < qty; i++) {
        const ang = (Math.PI * 2 * i) / qty + (Math.random() - 0.5) * 0.35;
        const spd = (2.2 + Math.random() * 6.8) * power;
        sparks.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 1.5,
          g: 0.11,
          life: 1,
          decay: 0.013 + Math.random() * 0.014,
          size: 2.5 + Math.random() * 4.5,
          color: colors[i % colors.length],
          shape: Math.random() > 0.45 ? 'circle' : 'rect',
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.25
        });
      }
      SFX.pop();
    }

    function loop() {
      if (!running) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += s.g;
        s.vx *= 0.985;
        s.life -= s.decay;
        s.rot += s.vrot;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.translate(s.x, s.y);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.color;
        if (s.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, s.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-s.size, -s.size * 0.5, s.size * 2, s.size);
        }
        ctx.restore();
      }
      requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize);
    return {
      start() {
        resize();
        sparks = [];
        running = true;
        requestAnimationFrame(loop);
      },
      stop() {
        running = false;
        sparks = [];
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      },
      burst,
      celebrationSalvo() {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight * 0.36;
        burst(cx, cy, 1.2);
        setTimeout(() => burst(cx - 140, cy - 60, 0.95), 280);
        setTimeout(() => burst(cx + 150, cy - 40, 1.0), 560);
      }
    };
  })();

  // --------------------------------------------------------------------------
  // 10. CLAPPERBOARD LAUNCH & 4-BEAT SURPRISE PREMIERE STORYBOARD
  // --------------------------------------------------------------------------
  let beatTimers = [];

  function clearBeats() {
    beatTimers.forEach(t => clearTimeout(t));
    beatTimers = [];
  }

  function launchProduction(skipClapper = false) {
    const to = (state.recipient || '').trim();
    const from = (state.sender || '').trim();
    if (!to) {
      showToast('请先填写「送给谁（被祝福人）」哦！');
      dom.inputRecipient.focus();
      return;
    }
    if (!from) {
      showToast('请先填写「谁送的（祝福人）」哦！');
      dom.inputSender.focus();
      return;
    }
    if (state.castId === 'twin' && !$('#twinAuthCheck').checked) {
      showToast('使用 AI 分身前，请先勾选本人或合法授权确认框');
      return;
    }

    if (skipClapper) {
      openSurpriseTheater(true);
      return;
    }

    const cast = getActiveCast();
    dom.clapScene.textContent = `${cast.num} ${cast.sceneName}`;
    dom.clapTo.textContent = to;
    dom.clapFrom.textContent = from;
    dom.renderFill.style.width = '0%';
    dom.renderStatus.textContent = '🎬 正在锁定全球海选大咖与宇宙片场机位...';
    dom.clapperTop.classList.remove('snapped');
    dom.clapperFlash.classList.remove('flash');
    dom.clapperOverlay.classList.remove('hidden');

    // Step 1: Snap Clapperboard!
    setTimeout(() => {
      dom.clapperTop.classList.add('snapped');
      dom.clapperFlash.classList.add('flash');
      SFX.clap();
      dom.renderFill.style.width = '36%';
      dom.renderStatus.textContent = `✨ ${cast.name} 已就位，正在注入专属彩蛋剧本...`;
    }, 380);

    setTimeout(() => {
      dom.renderFill.style.width = '74%';
      dom.renderStatus.textContent = '🎆 正在渲染宇宙级烟花特效与声纹光影...';
    }, 1250);

    setTimeout(() => {
      dom.renderFill.style.width = '100%';
      dom.renderStatus.textContent = '🎉 专属惊喜首映已就绪！准备尖叫...';
    }, 2050);

    setTimeout(() => {
      dom.clapperOverlay.classList.add('hidden');
      openSurpriseTheater(false);
    }, 2550);
  }

  function openSurpriseTheater(isRecipientLink) {
    const cast = getActiveCast();
    const fest = getActiveFestival();
    const festName = getFestivalName();
    const to = (state.recipient || '你').trim();
    const from = (state.sender || '神秘好友').trim();

    dom.unboxEmoji.textContent = cast.emoji;
    dom.unboxTitle.textContent = `给 ${to} 的 ${festName} 宇宙惊喜`;
    dom.unboxDesc.textContent = isRecipientLink
      ? `你的好友特意为你包下了 HIGOGO 专属剧组，请点击上方金色盲盒开启今日份尖叫！`
      : `已为你生成「收礼人拆箱视角」——现在点击上方金色盲盒，体验TA打开瞬间的惊艳！`;
    dom.unboxFromPill.textContent = state.revealMode === 'mystery'
      ? '🎁 神秘发送人将在片尾高能揭晓'
      : `💌 来自 ${from} 的特级宇宙急件`;

    dom.theaterAct1.classList.remove('hidden');
    dom.theaterAct2.classList.add('hidden');
    dom.theaterOverlay.classList.remove('hidden');
    TheaterFX.start();
    SFX.magic();
  }

  function startCinemaStoryboard() {
    clearBeats();
    const cast = getActiveCast();
    const festName = getFestivalName();
    const wish = getFestivalWish();
    const to = (state.recipient || '你').trim();
    const from = (state.sender || '神秘好友').trim();
    const egg = (state.easterEgg || '').trim();
    const customMsg = (state.message || generateScript()).trim();

    dom.theaterAct1.classList.add('hidden');
    dom.theaterAct2.classList.remove('hidden');
    dom.cinemaEndActions.classList.add('hidden');
    dom.btnMagicBurst.classList.remove('hidden');

    dom.cinemaBgImg.src = cast.img;
    dom.cinemaSceneNum.textContent = cast.num;
    dom.cinemaSceneName.textContent = cast.sceneName;
    dom.cinemaConnectText.textContent = cast.connectText;
    dom.btnMagicBurst.textContent = cast.magicBtn;

    if (state.castId === 'twin' && state.twinPhotoDataUrl) {
      dom.cinemaTwinImg.src = state.twinPhotoDataUrl;
      dom.cinemaTwinCard.classList.remove('hidden');
    } else {
      dom.cinemaTwinCard.classList.add('hidden');
    }

    dom.endTo.textContent = to;
    dom.endFrom.textContent = from;
    dom.endFest.textContent = festName;

    const bars = $$('#beatBars .beat-bar');
    bars.forEach(b => {
      b.classList.remove('done');
      b.querySelector('span').style.transition = 'none';
      b.querySelector('span').style.width = '0%';
    });

    // 4 Choreographed Cinema Beats
    const beats = [
      {
        dur: 2800,
        kicker: cast.kicker,
        big: `${to}，${wish}！`,
        sub: `叮咚！普通祝福已退场，${cast.name}为你承包了今天的${festName}！`,
        fx: () => { SFX.fanfare(); TheaterFX.celebrationSalvo(); }
      },
      {
        dur: 3400,
        kicker: '★ 专属秘密彩蛋触发 ★',
        big: egg ? `“${egg}”` : `为你定制的专属高光`,
        sub: egg
          ? `连你「${egg}」我都一清二楚哦——谁让有人偷偷把你宠上天了呢！`
          : `全剧组连夜排练，只为在这一刻把全宇宙的好运都推到你面前！`,
        fx: () => TheaterFX.burst(window.innerWidth * 0.5, window.innerHeight * 0.34, 1.05)
      },
      {
        dur: 4200,
        kicker: `★ ${cast.sceneName} · 独家献词 ★`,
        big: '',
        sub: customMsg,
        fx: () => TheaterFX.celebrationSalvo()
      },
      {
        dur: 2600,
        kicker: state.revealMode === 'mystery' ? '🎁 神秘幕后金主揭晓！' : '✨ 宇宙级祝福送达 ✨',
        big: `来自 ${from}`,
        sub: `“${to}，下个节日我还为你包银河系！”`,
        fx: () => {
          SFX.fanfare();
          TheaterFX.celebrationSalvo();
          dom.btnMagicBurst.classList.add('hidden');
          dom.cinemaEndActions.classList.remove('hidden');
        }
      }
    ];

    let elapsed = 0;
    beats.forEach((beat, idx) => {
      const t = setTimeout(() => {
        // Mark previous bars done
        for (let j = 0; j < idx; j++) bars[j].classList.add('done');
        const span = bars[idx].querySelector('span');
        void span.offsetWidth;
        span.style.transition = `width ${beat.dur}ms linear`;
        span.style.width = '100%';

        // Animate callout
        dom.calloutKicker.textContent = beat.kicker;
        dom.calloutBig.textContent = beat.big;
        dom.cinemaCallout.style.display = (beat.big || beat.kicker) ? 'block' : 'none';
        dom.cinemaCallout.style.animation = 'none';
        void dom.cinemaCallout.offsetWidth;
        dom.cinemaCallout.style.animation = 'popBounce 0.55s cubic-bezier(0.18, 1.35, 0.32, 1)';

        // Kinetic subtitle
        dom.cinemaSubtitle.textContent = beat.sub;
        if (beat.fx) beat.fx();
      }, elapsed);
      beatTimers.push(t);
      elapsed += beat.dur;
    });
  }

  function closeTheater() {
    clearBeats();
    TheaterFX.stop();
    dom.theaterOverlay.classList.add('hidden');
  }

  // --------------------------------------------------------------------------
  // 11. SHAREABLE URL HASH ENCODING (#gift=...)
  // --------------------------------------------------------------------------
  function buildShareUrl() {
    const payload = {
      f: state.festivalId,
      cf: state.customFestival,
      c: state.castId,
      to: state.recipient,
      fr: state.sender,
      r: state.relation,
      e: state.easterEgg,
      t: state.tone,
      m: state.message,
      rm: state.revealMode
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach(b => (bin += String.fromCharCode(b)));
    const encoded = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const base = window.location.href.split('#')[0];
    return `${base}#gift=${encoded}`;
  }

  function tryLoadFromHash() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#gift=')) return false;
    try {
      const b64 = hash.slice(6).replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
      const payload = JSON.parse(new TextDecoder().decode(bytes));
      if (payload.f) state.festivalId = payload.f;
      if (payload.cf) state.customFestival = payload.cf;
      if (payload.c) state.castId = payload.c;
      if (payload.to) state.recipient = payload.to;
      if (payload.fr) state.sender = payload.fr;
      if (payload.r) state.relation = payload.r;
      if (payload.e !== undefined) state.easterEgg = payload.e;
      if (payload.t) state.tone = payload.t;
      if (payload.m) state.message = payload.m;
      if (payload.rm) state.revealMode = payload.rm;
      return true;
    } catch {
      return false;
    }
  }

  async function copyShareLink() {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      showToast('🔗 专属惊喜链接已复制！发给TA打开即可直接拆箱');
    } catch {
      // Fallback for file:// where clipboard API may require prompt
      window.prompt('复制以下专属惊喜链接发送给好友：', url);
    }
  }

  // --------------------------------------------------------------------------
  // 12. HIGH-RES 1080×1920 COMMEMORATIVE POSTER GENERATOR (HTML5 Canvas)
  // --------------------------------------------------------------------------
  function drawWrappedText(ctx, text, x, y, maxW, lineH, strokeColor, fillColor) {
    const chars = Array.from(text);
    const lines = [];
    let cur = '';
    for (const ch of chars) {
      const test = cur + ch;
      if (ctx.measureText(test).width > maxW && cur.length > 0) {
        lines.push(cur);
        cur = ch;
      } else {
        cur = test;
      }
    }
    if (cur) lines.push(cur);
    lines.forEach((ln, i) => {
      const ly = y + i * lineH;
      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 10;
        ctx.lineJoin = 'round';
        ctx.strokeText(ln, x, ly);
      }
      ctx.fillStyle = fillColor;
      ctx.fillText(ln, x, ly);
    });
    return lines.length * lineH;
  }

  function downloadPoster() {
    const cast = getActiveCast();
    const fest = getActiveFestival();
    const festName = getFestivalName();
    const canvas = dom.posterCanvas;
    const ctx = canvas.getContext('2d');
    const W = 1080, H = 1920;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      // Cover-fit image
      const scale = Math.max(W / img.width, H / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);

      // Cinematic dark gradient
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, 'rgba(6,7,18,0.62)');
      grad.addColorStop(0.28, 'rgba(6,7,18,0.06)');
      grad.addColorStop(0.58, 'rgba(6,7,18,0.22)');
      grad.addColorStop(1, 'rgba(6,7,18,0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Golden frame border
      ctx.strokeStyle = 'rgba(255, 218, 102, 0.72)';
      ctx.lineWidth = 6;
      ctx.strokeRect(36, 36, W - 72, H - 72);

      // Top Header
      ctx.fillStyle = '#ffe066';
      ctx.font = '900 42px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('HIGOGO · AI 定制祝福纪念海报', 78, 118);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 32px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(`${fest.emoji} ${festName}  |  ${cast.num} ${cast.sceneName}`, 78, 174);

      // Big Headline
      ctx.textAlign = 'center';
      ctx.font = '900 76px "PingFang SC", "Microsoft YaHei", sans-serif';
      drawWrappedText(ctx, `${state.recipient}，${getFestivalWish()}！`, W / 2, 1290, 920, 96, '#180a29', '#ffffff');

      // Blessing Message
      ctx.font = '800 46px "PingFang SC", "Microsoft YaHei", sans-serif';
      const msg = (state.message || generateScript()).trim();
      drawWrappedText(ctx, msg, W / 2, 1440, 900, 68, '#160824', '#ffe863');

      // Footer Signature Pill
      ctx.fillStyle = 'rgba(18, 20, 42, 0.84)';
      ctx.fillRect(110, 1720, W - 220, 116);
      ctx.strokeStyle = 'rgba(255, 216, 102, 0.55)';
      ctx.lineWidth = 3;
      ctx.strokeRect(110, 1720, W - 220, 116);

      ctx.fillStyle = '#f8f9ff';
      ctx.font = '700 36px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(`TO: ${state.recipient}   ·   FROM: ${state.sender}`, W / 2, 1790);

      try {
        const link = document.createElement('a');
        link.download = `HIGOGO祝福海报_${state.recipient}_${festName}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        showToast('📸 高清纪念海报已生成并开始下载！');
      } catch {
        showToast('💡 请通过本地 HTTP 服务打开页面即可一键保存高清海报');
      }
    };
    img.onerror = () => showToast('海报生成失败，请检查场景图片路径');
    img.src = cast.img;
  }

  // --------------------------------------------------------------------------
  // 13. EVENT WIRING
  // --------------------------------------------------------------------------
  function applyPreset(key) {
    const p = PRESETS[key];
    if (!p) return;
    SFX.magic();
    Object.assign(state, p);
    state.scriptVariantIdx = 0;
    state.message = generateScript();

    // Sync all form inputs
    dom.inputRecipient.value = state.recipient;
    dom.inputSender.value = state.sender;
    dom.inputEasterEgg.value = state.easterEgg;
    dom.inputMessage.value = state.message;
    dom.customFestivalWrap.classList.toggle('hidden', state.festivalId !== 'custom');

    $$('.festival-btn').forEach(b => b.classList.toggle('active', b.dataset.fid === state.festivalId));
    $$('.cast-card').forEach(c => c.classList.toggle('active', c.dataset.cid === state.castId));
    $$('#relationChips .mini-chip').forEach(c => c.classList.toggle('active', c.dataset.val === state.relation));
    $$('#toneChips .mini-chip').forEach(c => c.classList.toggle('active', c.dataset.val === state.tone));
    $$('#revealModeGroup .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.val === state.revealMode));

    syncUI();
    showToast(`✨ 已切换爆款剧本：${getActiveCast().sceneName}`);
  }

  function bindEvents() {
    // Viral Preset Chips
    $$('.preset-chip').forEach(btn => {
      btn.addEventListener('click', () => applyPreset(btn.dataset.preset));
    });

    // Form Inputs live sync
    dom.inputCustomFestival.addEventListener('input', e => {
      state.customFestival = e.target.value;
      syncUI();
    });
    dom.inputRecipient.addEventListener('input', e => {
      state.recipient = e.target.value;
      state.message = generateScript();
      dom.inputMessage.value = state.message;
      syncUI();
    });
    dom.inputSender.addEventListener('input', e => {
      state.sender = e.target.value;
      syncUI();
    });
    dom.inputEasterEgg.addEventListener('input', e => {
      state.easterEgg = e.target.value;
      state.message = generateScript();
      dom.inputMessage.value = state.message;
      syncUI();
    });
    dom.inputMessage.addEventListener('input', e => {
      state.message = e.target.value;
      syncUI();
    });

    // Easter egg quick pills
    $$('.egg-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        SFX.click();
        state.easterEgg = pill.dataset.egg;
        dom.inputEasterEgg.value = state.easterEgg;
        state.message = generateScript();
        dom.inputMessage.value = state.message;
        syncUI();
      });
    });

    // Relation chips
    $$('#relationChips .mini-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        SFX.click();
        state.relation = chip.dataset.val;
        $$('#relationChips .mini-chip').forEach(c => c.classList.toggle('active', c === chip));
      });
    });

    // Tone chips
    $$('#toneChips .mini-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        SFX.click();
        state.tone = chip.dataset.val;
        $$('#toneChips .mini-chip').forEach(c => c.classList.toggle('active', c === chip));
        state.message = generateScript();
        dom.inputMessage.value = state.message;
        syncUI();
      });
    });

    // AI Magic Script Regenerate
    dom.btnRegenScript.addEventListener('click', () => {
      SFX.magic();
      state.scriptVariantIdx = (state.scriptVariantIdx + 1) % 3;
      state.message = generateScript();
      dom.inputMessage.value = state.message;
      syncUI();
      showToast('🪄 已为你换了一句高能大咖台词！');
    });

    // Segmented Toggles
    $$('#revealModeGroup .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        state.revealMode = btn.dataset.val;
        $$('#revealModeGroup .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
        syncUI();
      });
    });
    $$('#fxIntensityGroup .seg-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        SFX.click();
        state.fxIntensity = btn.dataset.val;
        $$('#fxIntensityGroup .seg-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    // AI Twin Photo Upload
    dom.twinPhotoInput.addEventListener('change', e => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = ev => {
        state.twinPhotoDataUrl = ev.target.result;
        dom.twinPhotoPreview.src = state.twinPhotoDataUrl;
        dom.twinPhotoPreview.classList.remove('hidden');
        dom.photoPlaceholder.classList.add('hidden');
        syncUI();
        showToast('📸 出镜照片已合成到右侧监视器！');
      };
      reader.readAsDataURL(file);
    });

    // AI Twin Voice Sample Recorder (Simulated 5s Interactive Waveform)
    let recTimer = null;
    dom.btnRecordVoice.addEventListener('click', () => {
      if (recTimer) return;
      SFX.click();
      let left = 5;
      dom.voiceWave.classList.add('recording');
      dom.voiceStatusTag.textContent = '录制中...';
      dom.voiceStatusTag.classList.remove('ready');
      dom.btnRecordVoice.textContent = `🎙️ 正在采集声纹 (${left}s)...`;
      recTimer = setInterval(() => {
        left--;
        if (left > 0) {
          dom.btnRecordVoice.textContent = `🎙️ 正在采集声纹 (${left}s)...`;
        } else {
          clearInterval(recTimer);
          recTimer = null;
          state.voiceReady = true;
          dom.voiceWave.classList.remove('recording');
          dom.voiceStatusTag.textContent = '声纹已就绪 ✓';
          dom.voiceStatusTag.classList.add('ready');
          dom.btnRecordVoice.textContent = '🔄 重新录制 5 秒声纹示例';
          SFX.magic();
          showToast('🎙️ AI 分身声纹采样完成！');
        }
      }, 1000);
    });

    // Sound Toggle
    dom.btnSound.addEventListener('click', () => {
      state.soundEnabled = !state.soundEnabled;
      dom.btnSound.classList.toggle('active', state.soundEnabled);
      dom.soundIco.textContent = state.soundEnabled ? '🔊' : '🔇';
      dom.soundLabel.textContent = state.soundEnabled ? '音效已开' : '已静音';
      if (state.soundEnabled) SFX.click();
    });

    // Launch Production & Quick Demo
    dom.btnLaunch.addEventListener('click', () => launchProduction(false));
    dom.btnQuickDemo.addEventListener('click', () => launchProduction(false));
    dom.btnCopyShareEarly.addEventListener('click', copyShareLink);
    dom.btnPosterEarly.addEventListener('click', downloadPoster);

    // Theater Actions
    dom.btnOpenGift.addEventListener('click', () => startCinemaStoryboard());
    dom.btnExitTheater.addEventListener('click', closeTheater);
    dom.btnMakeMyOwn.addEventListener('click', closeTheater);
    dom.btnReplay.addEventListener('click', () => startCinemaStoryboard());
    dom.btnShareLink.addEventListener('click', copyShareLink);
    dom.btnSavePoster.addEventListener('click', downloadPoster);

    dom.btnMagicBurst.addEventListener('click', e => {
      e.stopPropagation();
      TheaterFX.celebrationSalvo();
    });

    dom.cinemaFrame.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      TheaterFX.burst(e.clientX, e.clientY, 1.0);
    });

    // Reference Samples Modal
    dom.btnSamples.addEventListener('click', () => {
      SFX.click();
      dom.samplesModal.classList.remove('hidden');
      dom.sampleVideoPlayer.play().catch(() => {});
    });
    function closeSamples() {
      dom.sampleVideoPlayer.pause();
      dom.samplesModal.classList.add('hidden');
    }
    dom.btnCloseSamples.addEventListener('click', closeSamples);
    dom.samplesModal.addEventListener('click', e => {
      if (e.target === dom.samplesModal) closeSamples();
    });
    $$('.sample-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        $$('.sample-tab').forEach(t => t.classList.toggle('active', t === tab));
        dom.sampleVideoPlayer.src = tab.dataset.video;
        dom.sampleVideoPlayer.play().catch(() => {});
      });
    });

    // ESC closes modals
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (!dom.samplesModal.classList.contains('hidden')) closeSamples();
        else if (!dom.theaterOverlay.classList.contains('hidden')) closeTheater();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 14. INITIALIZE
  // --------------------------------------------------------------------------
  const loadedFromGift = tryLoadFromHash();
  if (!state.message) {
    state.message = generateScript();
  }
  renderFestivals();
  renderCasting();
  bindEvents();

  dom.inputRecipient.value = state.recipient;
  dom.inputSender.value = state.sender;
  dom.inputEasterEgg.value = state.easterEgg;
  dom.inputMessage.value = state.message;
  if (state.festivalId === 'custom') {
    dom.customFestivalWrap.classList.remove('hidden');
    dom.inputCustomFestival.value = state.customFestival;
  }
  syncUI();

  if (loadedFromGift) {
    // Direct Recipient Unboxing Experience!
    setTimeout(() => openSurpriseTheater(true), 250);
  }
})();
