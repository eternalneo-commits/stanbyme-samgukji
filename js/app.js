/* =====================================================================
 * 삼국지: 지혜의 서(書) — 메인 게임 엔진 v2.0
 * - 진짜 게임형 SKILL 사이드바(필살기/철벽 방어/책사 계책/복숭아 회복)
 * - 영웅 실제 대결 애니메이션 & 동적 상태 변화(기세·위기·방패·넉백·컷인)
 * - 사자성어 100선 중복 방지 출제 큐 + 8편 긴 서사 다중 분기
 * - 수묵·금박 ↔ 웹툰·만화 실시간 전환
 * - LG StanbyME / webOS Back(461) 캡처 + STANBYME_EXIT 완벽 지원
 * ===================================================================== */

(function () {
  const LEGACY_SAVE_KEY = 'samgukji_wisdom_v2';
  const PROFILES_KEY = 'samgukji_profiles_v3';
  const MAX_USERS = 5;
  const DATA = window.GAME_DATA;

  const DIFF_LABELS = {
    1: { name: '초급 · 어린이', short: '초급', time: 20 },
    2: { name: '중급 · 청소년', short: '중급', time: 16 },
    3: { name: '고급 · 성인', short: '고급', time: 13 },
    4: { name: '천재 · 도전', short: '천재', time: 10 }
  };

  const CAT_LABELS = {
    random: '랜덤(만능)',
    idiom: '사자성어 100',
    math: '수학',
    english: '영단어',
    trivia: '상식·역사',
    nonsense: '논센스'
  };

  function makeDefaultUserState(idx) {
    return {
      name: `플레이어 ${idx + 1}`,
      view: 'lobby',
      diff: 1,
      cat: 'random',
      artStyle: 'ink',
      conquered: [],
      unlockedGenerals: ['liubei', 'guanyu', 'zhangfei'],
      activeGeneralId: 'guanyu',
      wis: 0,
      ben: 0,
      might: 0,
      gold: 0,
      stones: 0,
      inventory: [],
      unlockedCards: [],
      titles: [],
      choiceFlags: {},
      generals: {},
      wrongNote: [],
      storiesDone: [],
      selectedRegionId: 'zhuoxian'
    };
  }

  const DEFAULT_STATE = makeDefaultUserState(0);

  function loadStore() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const users = Array.from({ length: MAX_USERS }, (_, i) => ({
          ...makeDefaultUserState(i),
          ...(parsed.users && parsed.users[i] ? parsed.users[i] : {})
        }));
        const activeUser = Math.min(MAX_USERS - 1, Math.max(0, Number(parsed.activeUser) || 0));
        return { activeUser, users };
      }
      // 기존 단일 세이브 자동 이관
      const legacyRaw = localStorage.getItem(LEGACY_SAVE_KEY);
      const users = Array.from({ length: MAX_USERS }, (_, i) => makeDefaultUserState(i));
      if (legacyRaw) {
        users[0] = { ...users[0], ...JSON.parse(legacyRaw), name: '플레이어 1' };
      }
      return { activeUser: 0, users };
    } catch {
      return { activeUser: 0, users: Array.from({ length: MAX_USERS }, (_, i) => makeDefaultUserState(i)) };
    }
  }

  let store = loadStore();
  let state = store.users[store.activeUser];
  let usedQuizKeys = new Set(); // 세션 내 중복 방지
  let usedIdiomKeys = new Set(); // 사자성어 100선 3유형 중복 방지
  let idiomFilterLv = 0;

  function saveState() {
    try {
      store.users[store.activeUser] = state;
      localStorage.setItem(PROFILES_KEY, JSON.stringify(store));
    } catch {}
  }

  function switchUser(slotIdx) {
    saveState();
    store.activeUser = slotIdx;
    state = store.users[slotIdx];
    usedQuizKeys.clear();
    usedIdiomKeys.clear();
    saveState();
    applyArtStyle();
    updateHUD();
    renderUserSlots();
    if (state.view === 'map') renderMap();
    if (state.view === 'story') renderStoryView();
    if (state.view === 'generals') renderGenerals();
    toast(`👤 [${state.name}] 님으로 전환했습니다!`);
  }

  /* ---------- 아트 스타일 일괄 전환 ---------- */
  function imgPath(p) {
    if (!p) return p;
    const base = p.replace(/^assets_webtoon\//, 'assets/');
    return state.artStyle === 'webtoon' ? base.replace(/^assets\//, 'assets_webtoon/') : base;
  }

  function applyArtStyle() {
    const isWt = state.artStyle === 'webtoon';
    document.body.classList.toggle('theme-webtoon', isWt);
    qs('img').forEach((img) => {
      const src = img.getAttribute('src');
      if (src && (src.startsWith('assets/') || src.startsWith('assets_webtoon/'))) {
        const next = imgPath(src);
        if (src !== next) img.setAttribute('src', next);
      }
    });
    const storyBg = $('story-bg');
    if (storyBg && storyBg.style.backgroundImage) {
      storyBg.style.backgroundImage = isWt
        ? storyBg.style.backgroundImage.replace(/assets\//g, 'assets_webtoon/')
        : storyBg.style.backgroundImage.replace(/assets_webtoon\//g, 'assets/');
    }
  }

  /* ---------- 유틸 ---------- */
  const $ = (id) => document.getElementById(id);
  const qs = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function flashBanner(text) {
    const wrap = $('battle-flash');
    const txt = $('battle-flash-text');
    txt.textContent = text;
    txt.style.animation = 'none';
    void txt.offsetWidth;
    txt.style.animation = 'flashZoom 0.85s ease forwards';
    wrap.classList.remove('hidden');
    setTimeout(() => wrap.classList.add('hidden'), 880);
  }

  function showSkillCutin(heroImg, heroName, skillName) {
    const el = $('skill-cutin');
    $('cutin-img').src = imgPath(heroImg);
    $('cutin-hero').textContent = heroName;
    $('cutin-skill').textContent = `${skillName}!`;
    el.style.animation = 'none';
    el.classList.remove('hidden');
    void el.offsetWidth;
    el.style.animation = 'cutinSlide 1.05s cubic-bezier(0.2, 0.9, 0.2, 1) forwards';
    setTimeout(() => el.classList.add('hidden'), 1080);
  }

  function spawnFX(type, side, text = '') {
    const layer = $('fx-layer');
    if (!layer) return;
    if (type === 'slash') {
      const s = document.createElement('div');
      s.className = 'fx-slash';
      s.style.left = side === 'enemy' ? '66%' : '18%';
      s.style.top = '42%';
      layer.appendChild(s);
      setTimeout(() => s.remove(), 500);
    }
    if (text) {
      const d = document.createElement('div');
      d.className = `fx-dmg ${type === 'heal' ? 'heal' : (type === 'block' ? 'block' : '')}`;
      d.textContent = text;
      d.style.left = side === 'enemy' ? '76%' : '24%';
      d.style.top = '36%';
      layer.appendChild(d);
      setTimeout(() => d.remove(), 950);
    }
  }

  function getGeneral(id) {
    return DATA.generals.find((g) => g.id === id) || DATA.generals[0];
  }

  function getRegion(id) {
    return DATA.regions.find((r) => r.id === id) || DATA.regions[0];
  }

  /* ---------- webOS 뒤로가기(461) 통합 처리 (webos-back-button 스킬 적용) ---------- */
  function requestAppExit() {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'STANBYME_EXIT' }, '*');
        return;
      }
    } catch {}
    try {
      if (window.webOSSystem && typeof window.webOSSystem.platformBack === 'function') {
        window.webOSSystem.platformBack();
        return;
      }
      if (window.PalmSystem && typeof window.PalmSystem.platformBack === 'function') {
        window.PalmSystem.platformBack();
        return;
      }
    } catch {}
    try { window.close(); } catch {}
  }

  function handleBack() {
    const openModal = document.querySelector('.modal:not(.hidden)');
    if (openModal) {
      openModal.classList.add('hidden');
      return;
    }
    if (window.CampaignEngine && window.CampaignEngine.isOpen()) {
      window.CampaignEngine.close();
      showView('map');
      return;
    }
    if (window.Chapter1 && window.Chapter1.isOpen()) {
      window.Chapter1.close();
      showView('lobby');
      return;
    }
    if (state.view === 'battle' && battle && battle.mode === 'region') {
      showView('map');
      return;
    }
    if (state.view !== 'lobby') {
      showView('lobby');
      return;
    }
    requestAppExit();
  }

  /* ---------- 파티클 캔버스 ---------- */
  const canvas = $('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let particleMode = 'petal';

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function spawnParticle(init = false) {
    const w = canvas.width;
    const h = canvas.height;
    if (particleMode === 'ember') {
      return {
        x: Math.random() * w,
        y: init ? Math.random() * h : h + 15,
        vx: (Math.random() - 0.35) * 1.4,
        vy: -(1.2 + Math.random() * 2.2),
        r: 2 + Math.random() * 3.8,
        a: 0.45 + Math.random() * 0.5,
        hue: Math.random() < 0.5 ? '#ff9f43' : '#ff6b4a'
      };
    }
    return {
      x: Math.random() * (w + 120),
      y: init ? Math.random() * h : -20,
      vx: -(0.5 + Math.random() * 1.1),
      vy: 0.65 + Math.random() * 1.25,
      r: 4 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.04,
      a: 0.35 + Math.random() * 0.45,
      hue: Math.random() < 0.7 ? '#f7b2c4' : '#ffe3ec'
    };
  }

  function resetParticles(mode) {
    particleMode = mode;
    particles = Array.from({ length: mode === 'ember' ? 42 : 30 }, () => spawnParticle(true));
  }
  resetParticles('petal');

  function tickParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      ctx.save();
      ctx.globalAlpha = p.a;
      if (particleMode === 'ember') {
        ctx.fillStyle = p.hue;
        ctx.shadowColor = p.hue;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y < -20 || p.x < -30 || p.x > canvas.width + 30) particles[i] = spawnParticle(false);
      } else {
        p.rot += p.vrot;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        if (p.y > canvas.height + 24 || p.x < -40) particles[i] = spawnParticle(false);
      }
      ctx.restore();
    }
    requestAnimationFrame(tickParticles);
  }
  tickParticles();

  /* ---------- HUD & 뷰 전환 ---------- */
  function updateHUD() {
    const d = DIFF_LABELS[state.diff];
    const uname = state.name || `플레이어 ${store.activeUser + 1}`;
    if ($('lobby-user-name')) $('lobby-user-name').textContent = uname;
    if ($('hud-user-name')) $('hud-user-name').textContent = uname;
    $('lobby-diff-label').textContent = d.name;
    $('lobby-cat-label').textContent = CAT_LABELS[state.cat];
    $('lobby-art-label').textContent = state.artStyle === 'webtoon' ? '웹툰·만화' : '수묵·금박';
    const totalCards = (window.COLLECTIBLE_CARDS || []).length;
    const ownedCards = (state.unlockedCards || []).length;
    $('lobby-gen-count').textContent = `${state.unlockedGenerals.length + ownedCards}/${DATA.generals.length + totalCards} 인물 합류`;
    $('lobby-idiom-count').textContent = `사자성어 ${DATA.idioms.length}선 · 선택/오답`;
    $('hud-conquered').textContent = `${state.conquered.length}/${DATA.regions.length}`;
    $('hud-wis').textContent = state.wis;
    $('hud-ben').textContent = state.ben;
    const icon = window.audio.enabled ? '🔊' : '🔇';
    $('btn-sound').textContent = icon;
    $('btn-lobby-sound').textContent = icon;
  }

  const VIEW_TITLES = {
    map: '모험 · 천하 대장정',
    story: '모험 · 이야기와 선택지',
    battle: '자유 배틀 · 일기토',
    generals: '천하 인물전',
    idioms: '지혜의 서(書) · 도감과 기록'
  };

  function showView(name) {
    stopTimer();
    state.view = name;
    qs('.view').forEach((v) => v.classList.remove('active'));
    const target = $('view-' + name);
    if (target) target.classList.add('active');

    const hud = $('top-hud');
    if (name === 'lobby') {
      hud.classList.add('hidden');
      resetParticles('petal');
      window.audio.startBGM('lobby');
    } else {
      hud.classList.remove('hidden');
      $('hud-title').textContent = VIEW_TITLES[name] || '삼국지: 지혜의 서(書)';
      if (name === 'battle') {
        resetParticles('ember');
        window.audio.startBGM('battle');
      } else {
        resetParticles('petal');
        const bgmByView = {
          map: 'map',
          story: 'story',
          generals: 'generals',
          idioms: 'idioms'
        };
        window.audio.startBGM(bgmByView[name] || 'lobby');
      }
      try { history.pushState({ view: name }, ''); } catch {}
    }

    if (name === 'map') {
      const ch1Done = state.storiesDone.includes('peach_garden') || state.conquered.includes('zhuoxian') || Object.keys(state.choiceFlags || {}).length > 0;
      if (!ch1Done && !state.selectedByUser) state.selectedRegionId = 'zhuoxian';
      if (!DATA.regions.some((r) => r.id === state.selectedRegionId)) state.selectedRegionId = 'zhuoxian';
      renderMap();
    }
    if (name === 'story') renderStoryView();
    if (name === 'generals') renderGenerals();
    if (name === 'idioms') renderIdioms();
    applyArtStyle();
    updateHUD();
  }

  /* ---------- 2. 모험 · 천하 대장정 지도 (1→11 단일 순서 경로) ---------- */
  function renderMap() {
    const svg = $('map-lines');
    const nodes = $('map-nodes');
    svg.innerHTML = '';
    nodes.innerHTML = '';

    const ordered = [...DATA.regions].sort((a, b) => (a.order || 0) - (b.order || 0));
    const nextIdx = ordered.findIndex((r) => !state.conquered.includes(r.id));
    const nextRegion = nextIdx >= 0 ? ordered[nextIdx] : null;

    const CURVED_LEGS = {
      'changban->redcliff': (a, b) => `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2 + 2} ${a.y - 9} ${b.x} ${b.y}`,
      'redcliff->hanzhong': (a, b) => `M ${a.x} ${a.y} C 68 88, 36 86, ${b.x} ${b.y}`
    };

    for (let i = 0; i < ordered.length - 1; i++) {
      const a = ordered[i];
      const b = ordered[i + 1];
      const aDone = state.conquered.includes(a.id);
      const bDone = state.conquered.includes(b.id);
      const isNextLeg = nextIdx === i + 1 || (nextIdx === 0 && i === 0);

      const key = `${a.id}->${b.id}`;
      const d = CURVED_LEGS[key] ? CURVED_LEGS[key](a, b) : `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');
      if (aDone && bDone) {
        path.setAttribute('stroke', '#2c8f73');
        path.setAttribute('stroke-width', '0.95');
        path.setAttribute('opacity', '0.95');
      } else if (isNextLeg) {
        path.setAttribute('stroke', '#f4d68c');
        path.setAttribute('stroke-width', '1.15');
        path.setAttribute('opacity', '1');
        path.setAttribute('class', 'next-route-line');
      } else {
        path.setAttribute('stroke', '#5e4422');
        path.setAttribute('stroke-width', '0.6');
        path.setAttribute('stroke-dasharray', '1.3 1.2');
        path.setAttribute('opacity', '0.48');
      }
      svg.appendChild(path);
    }

    ordered.forEach((r, idx) => {
      const owned = state.conquered.includes(r.id);
      const isNext = nextRegion && nextRegion.id === r.id;
      const btn = document.createElement('button');
      btn.className = `map-node focusable ${state.selectedRegionId === r.id ? 'selected' : ''} ${isNext ? 'is-next' : ''}`;
      btn.style.left = `${r.x}%`;
      btn.style.top = `${r.y}%`;
      btn.innerHTML = `
        <span class="node-order ${owned ? 'done' : (isNext ? 'next' : '')}">${r.order || idx + 1}</span>
        <div class="node-pin ${owned ? 'shu' : r.faction}">${owned ? '🚩' : (isNext ? '⭐' : (r.hasDuel ? '⚔️' : '🏯'))}</div>
        <span class="node-label">${r.name}</span>
        <span class="node-idiom">${r.idiomShort}</span>
      `;
      btn.onclick = () => {
        window.audio.playClick();
        state.selectedRegionId = r.id;
        state.selectedByUser = true;
        saveState();
        renderMap();
      };
      nodes.appendChild(btn);
    });
    updateRegionPanel();
  }

  function updateRegionPanel() {
    const r = getRegion(state.selectedRegionId);
    const owned = state.conquered.includes(r.id);
    const ch = (window.CAMPAIGN_CHAPTERS || []).find((c) => c.regionId === r.id);
    const fTag = $('rp-faction');
    fTag.className = `faction-tag ${owned ? 'shu' : r.faction}`;
    fTag.textContent = owned ? '촉(蜀) · 점령 완료' : (r.faction === 'wei' ? '위(魏)' : r.faction === 'wu' ? '오(吳)' : '군웅');
    $('rp-diff').innerHTML = `${'★'.repeat(r.difficulty)}${'☆'.repeat(4 - r.difficulty)}${ch ? `<span class="rp-reclv">권장 Lv.${ch.recLv}</span>` : ''}`;
    $('rp-name').textContent = ch ? `${ch.num}. ${r.name}` : r.name;
    $('rp-idiom').textContent = r.idiom;
    $('rp-desc').textContent = r.desc;
    $('rp-enemy-img').src = imgPath(r.enemyImg);
    $('rp-enemy-name').textContent = r.enemyName;
    const retryNote = ch && ch.reward && ch.reward.retryUnlock
      ? `재도전 승리 시 특별 합류 해금!`
      : '복습 방어전 가능 (EXP·금화+)';
    $('rp-buff').textContent = owned ? retryNote : r.buff;

    const storyBtn = $('btn-region-story');
    if (ch && window.CampaignEngine) {
      storyBtn.classList.remove('hidden');
      storyBtn.textContent = `📖 ${ch.num}장 이야기 시작 (스토리→전투)`;
      storyBtn.onclick = () => {
        window.audio.playClick();
        launchCampaignChapter(r.id);
      };
    } else if (r.storyId && DATA.stories.some((s) => s.id === r.storyId)) {
      storyBtn.classList.remove('hidden');
      storyBtn.textContent = '📜 이야기 · 선택지 보기';
      storyBtn.onclick = () => {
        window.audio.playClick();
        currentStoryId = r.storyId;
        sceneIdx = 0;
        challengePhase = 'scenes';
        showView('story');
      };
    } else {
      storyBtn.classList.add('hidden');
    }

    $('btn-region-attack').textContent = owned ? '🛡️ 복습 재도전 (EXP·금화)' : '⚔️ 전투만 출진';
    $('btn-region-attack').onclick = () => {
      window.audio.gong();
      startBattle({ mode: 'region', region: r });
    };
  }

  /* ---------- 3. 긴 서사 만화 스토리 & 연속 다중 선택지 ---------- */
  let currentStoryId = DATA.stories[0].id;
  let sceneIdx = 0;
  let challengePhase = 'scenes'; // 'scenes' | 'clue' | 'choice' | 'choice2' | 'result'
  let chosenResult = null;
  let chosenBranch = null;

  function renderStoryView() {
    const tabs = $('story-tabs');
    tabs.innerHTML = '';
    DATA.stories.forEach((s) => {
      const btn = document.createElement('button');
      btn.className = `story-tab focusable ${s.id === currentStoryId ? 'active' : ''}`;
      btn.textContent = `${s.title.split(':')[0]}${state.storiesDone.includes(s.id) ? ' ✓' : ''}`;
      btn.onclick = () => {
        window.audio.playClick();
        currentStoryId = s.id;
        sceneIdx = 0;
        challengePhase = 'scenes';
        chosenResult = null;
        chosenBranch = null;
        renderStoryView();
      };
      tabs.appendChild(btn);
    });

    const story = DATA.stories.find((s) => s.id === currentStoryId) || DATA.stories[0];
    $('story-bg').style.backgroundImage = `url('${imgPath(story.bg)}')`;
    $('story-chapter').textContent = story.chapter;
    $('story-idiom').textContent = story.idiom;

    const total = story.scenes.length;
    const tipEl = $('story-history-tip');
    const chEl = $('story-challenge');
    const prevBtn = $('btn-story-prev');
    const nextBtn = $('btn-story-next');

    const dots = $('story-dots');
    dots.innerHTML = '';
    for (let i = 0; i < total + 1; i++) {
      const d = document.createElement('span');
      const active = (challengePhase === 'scenes' && i === sceneIdx) || (challengePhase !== 'scenes' && i === total);
      d.className = `s-dot ${active ? 'active' : ''}`;
      dots.appendChild(d);
    }

    if (challengePhase === 'scenes') {
      const sc = story.scenes[sceneIdx];
      $('story-portrait').src = imgPath(sc.img);
      $('story-emotion').textContent = sc.emotion;
      $('story-speaker').textContent = sc.speaker;
      $('story-text').textContent = sc.text;
      chEl.classList.add('hidden');
      if (sceneIdx === total - 1) {
        tipEl.textContent = story.historyTip;
        tipEl.classList.remove('hidden');
      } else {
        tipEl.classList.add('hidden');
      }
      prevBtn.disabled = sceneIdx === 0;
      nextBtn.classList.remove('hidden');
      nextBtn.textContent = sceneIdx < total - 1 ? `다음 컷 (${sceneIdx + 1}/${total}) ▶` : '전략 선택 시작 ▶';
    } else {
      const sc = story.scenes[total - 1];
      $('story-portrait').src = imgPath(sc.img);
      $('story-emotion').textContent = '전략 선택';
      $('story-speaker').textContent = story.title;
      $('story-text').textContent = '';
      tipEl.classList.add('hidden');
      chEl.classList.remove('hidden');
      prevBtn.disabled = false;
      nextBtn.classList.add('hidden');

      if (challengePhase === 'clue') {
        chEl.innerHTML = `
          <div class="ch-prompt">${story.challenge.prompt}</div>
          <div class="ch-subbox"><strong>1단계 · ${story.challenge.clueQ}</strong><div id="clue-opts"></div></div>
        `;
        const box = $('clue-opts');
        story.challenge.clueOptions.forEach((opt, idx) => {
          const b = document.createElement('button');
          b.className = 'ch-btn focusable';
          b.textContent = opt;
          b.onclick = () => {
            if (idx === story.challenge.clueAnswer) {
              window.audio.playCorrect();
              b.classList.add('correct');
              state.wis += 1;
              saveState();
              updateHUD();
              toast('정확한 독해! 지(智) +1');
              setTimeout(() => { challengePhase = 'choice'; renderStoryView(); }, 550);
            } else {
              window.audio.playWrong();
              b.classList.add('wrong');
              toast('상황을 한 번 더 살펴 보세요!');
            }
          };
          box.appendChild(b);
        });
      } else if (challengePhase === 'choice') {
        chEl.innerHTML = `
          <div class="ch-prompt">${story.challenge.prompt}</div>
          <div class="ch-subbox"><strong>2단계 · 당신의 전략을 선택하세요</strong><div id="choice-opts"></div></div>
        `;
        const box = $('choice-opts');
        story.challenge.choices.forEach((ch) => {
          const b = document.createElement('button');
          b.className = 'ch-btn focusable';
          b.textContent = ch.label;
          b.onclick = () => {
            chosenBranch = ch;
            if (Array.isArray(ch.nextChoices) && ch.nextChoices.length) {
              window.audio.playClick();
              challengePhase = 'choice2';
              renderStoryView();
            } else {
              window.audio.playVictory();
              chosenResult = ch;
              completeStory(story.id);
              challengePhase = 'result';
              renderStoryView();
            }
          };
          box.appendChild(b);
        });
      } else if (challengePhase === 'choice2' && chosenBranch) {
        chEl.innerHTML = `
          <div class="ch-prompt">${chosenBranch.nextPrompt}</div>
          <div class="ch-subbox"><strong>3단계 · 이어지는 결단!</strong><div id="choice2-opts"></div></div>
        `;
        const box = $('choice2-opts');
        chosenBranch.nextChoices.forEach((sub) => {
          const b = document.createElement('button');
          b.className = 'ch-btn focusable';
          b.textContent = sub.label;
          b.onclick = () => {
            window.audio.playVictory();
            chosenResult = sub;
            completeStory(story.id);
            challengePhase = 'result';
            renderStoryView();
          };
          box.appendChild(b);
        });
      } else if (challengePhase === 'result' && chosenResult) {
        chEl.innerHTML = `
          <div class="ch-result-card">
            <span class="badge">${chosenResult.type}</span>
            <p style="font-size:18px;font-weight:800;margin-bottom:6px;">${chosenResult.result}</p>
            <p class="logic"><strong>💡 논리 해설:</strong> ${chosenResult.logic}</p>
          </div>
          <div style="display:flex;gap:10px;margin-top:8px;">
            <button id="btn-story-to-map" class="action-btn secondary focusable" style="flex:1;">🗺️ 천하 지도</button>
            <button id="btn-story-next-ep" class="action-btn primary focusable" style="flex:1;">📜 다음 에피소드</button>
          </div>
        `;
        $('btn-story-to-map').onclick = () => { window.audio.playClick(); showView('map'); };
        $('btn-story-next-ep').onclick = () => {
          window.audio.playClick();
          const idx = DATA.stories.findIndex((s) => s.id === currentStoryId);
          currentStoryId = DATA.stories[(idx + 1) % DATA.stories.length].id;
          sceneIdx = 0;
          challengePhase = 'scenes';
          renderStoryView();
        };
      }
    }

    prevBtn.onclick = () => {
      window.audio.playClick();
      if (challengePhase !== 'scenes') { challengePhase = 'scenes'; sceneIdx = total - 1; }
      else if (sceneIdx > 0) sceneIdx--;
      renderStoryView();
    };
    nextBtn.onclick = () => {
      window.audio.playClick();
      if (challengePhase === 'scenes') {
        if (sceneIdx < total - 1) sceneIdx++;
        else challengePhase = 'clue';
        renderStoryView();
      }
    };
  }

  function completeStory(storyId) {
    if (!state.storiesDone.includes(storyId)) {
      state.storiesDone.push(storyId);
      state.wis += 2;
      state.ben += 2;
      saveState();
      updateHUD();
    }
  }

  /* ---------- 4. 진짜 게임형 스킬 · 애니메이션 퀴즈 배틀 & 일기토 ---------- */
  let battle = null;
  let timerId = null;

  function pickQuiz() {
    const cat = state.cat;
    const realCat = cat === 'random'
      ? ['idiom', 'idiom', 'math', 'english', 'trivia', 'nonsense'][Math.floor(Math.random() * 6)]
      : cat;

    if (realCat === 'math') return { ...window.generateMathQuestion(state.diff), cat: 'math' };
    if (realCat === 'idiom' && typeof window.generateIdiomQuiz === 'function') {
      return window.generateIdiomQuiz(state.diff, usedIdiomKeys);
    }

    const pool = DATA.quizzes[realCat] || DATA.quizzes.trivia;
    let avail = pool.filter((q) => !usedQuizKeys.has(`${realCat}_${q.q}`));
    if (avail.length === 0) {
      pool.forEach((q) => usedQuizKeys.delete(`${realCat}_${q.q}`));
      avail = pool;
    }
    const near = avail.filter((q) => Math.abs(q.d - state.diff) <= 1);
    const list = near.length ? near : avail;
    const picked = list[Math.floor(Math.random() * list.length)];
    usedQuizKeys.add(`${realCat}_${picked.q}`);

    const indexed = picked.o.map((t, i) => ({ t, ok: i === picked.a })).sort(() => Math.random() - 0.5);
    return {
      cat: realCat,
      d: picked.d,
      q: picked.q,
      o: indexed.map((x) => x.t),
      a: indexed.findIndex((x) => x.ok),
      h: picked.h,
      e: picked.e
    };
  }

  function startBattle({ mode, region = null }) {
    const ally = getGeneral(state.activeGeneralId);
    const isRegion = mode === 'region' && region;
    const regionHpMap = { 1: 200, 2: 240, 3: 280, 4: 340 };
    const enemyMaxHp = isRegion ? (regionHpMap[region.difficulty] || 220) : 160;
    battle = {
      mode,
      region,
      ally,
      enemyName: isRegion ? region.enemyName : '천하 도전자 여포',
      enemyImg: isRegion ? region.enemyImg : 'assets/gen_lubu.jpg',
      allyMaxHp: 120,
      allyHp: 120,
      enemyMaxHp,
      enemyHp: enemyMaxHp,
      bossEnraged: false,
      energy: 40, // 스킬 필살기 게이지 (0~100)
      shieldActive: false,
      shieldLeft: 2,
      hintsLeft: state.unlockedGenerals.includes('zhugeliang') ? 3 : 2,
      healLeft: 2,
      combo: 0,
      round: 0,
      phase: isRegion ? 'gate' : 'quiz',
      currentQ: null,
      locked: false,
      duelTactic: null,
      duelOutcome: null,
      timeMax: DIFF_LABELS[state.diff].time,
      timeLeft: DIFF_LABELS[state.diff].time,
      answeredAt: 0
    };
    showView('battle');
    updateBattleHUD();
    nextBattleStep();
  }

  function updateUnitMood(el, moodEl, hpPct, isAlly, combo, shieldActive) {
    el.classList.remove('state-powered', 'state-hurt', 'state-danger', 'state-ko');
    if (hpPct <= 0) {
      el.classList.add('state-ko');
      moodEl.textContent = '💫 쓰러짐!';
    } else if (hpPct <= 30) {
      el.classList.add('state-danger');
      moodEl.textContent = isAlly ? '💦 위기! 스킬 사용!' : '😰 빈틈 노출!';
    } else if (isAlly && shieldActive) {
      el.classList.add('state-powered');
      moodEl.textContent = '🛡️ 철벽 방어 중';
    } else if (isAlly && combo >= 2) {
      el.classList.add('state-powered');
      moodEl.textContent = '🔥 기세 등등!';
    } else if (hpPct <= 60) {
      el.classList.add('state-hurt');
      moodEl.textContent = isAlly ? '💪 분발 중' : '😠 분노!';
    } else {
      moodEl.textContent = isAlly ? '✨ 기세 양호' : '⚔️ 전투 태세';
    }
  }

  function updateBattleHUD() {
    if (!battle) return;
    $('ally-img').src = imgPath(battle.ally.img);
    $('ally-name').textContent = battle.ally.name;
    $('enemy-img').src = imgPath(battle.enemyImg);
    $('enemy-name').textContent = battle.enemyName;

    const allyPct = Math.max(0, (battle.allyHp / battle.allyMaxHp) * 100);
    const enemyPct = Math.max(0, (battle.enemyHp / battle.enemyMaxHp) * 100);

    $('ally-hp-fill').style.width = `${allyPct}%`;
    $('enemy-hp-fill').style.width = `${enemyPct}%`;
    $('ally-hp-text').textContent = `${Math.max(0, Math.round(battle.allyHp))} / ${battle.allyMaxHp}`;
    $('enemy-hp-text').textContent = `${Math.max(0, Math.round(battle.enemyHp))} / ${battle.enemyMaxHp}`;
    $('energy-text').textContent = Math.round(battle.energy);
    $('energy-fill').style.width = `${Math.min(100, battle.energy)}%`;

    $('ally-shield-aura').classList.toggle('hidden', !battle.shieldActive);

    updateUnitMood($('ally-card'), $('ally-mood'), allyPct, true, battle.combo, battle.shieldActive);
    updateUnitMood($('enemy-card'), $('enemy-mood'), enemyPct, false, 0, false);

    // SKILL 버튼 상태
    const ultBtn = $('btn-skill-ult');
    const ultReady = battle.energy >= 100 && !battle.locked;
    ultBtn.disabled = !ultReady;
    ultBtn.classList.toggle('ready', ultReady);
    $('sk-ult-name').textContent = battle.ally.skillName;
    $('sk-ult-cost').textContent = battle.energy >= 100 ? '지금 발동!' : `기력 ${Math.round(battle.energy)}%`;
    $('sk-ult-fill').style.width = `${Math.min(100, battle.energy)}%`;

    $('btn-skill-shield').disabled = battle.shieldLeft <= 0 || battle.shieldActive;
    $('sk-shield-count').textContent = battle.shieldActive ? '방패 활성 중' : `남음 ${battle.shieldLeft}회`;

    $('btn-skill-hint').disabled = battle.hintsLeft <= 0 || battle.locked || !battle.currentQ;
    $('sk-hint-count').textContent = `남음 ${battle.hintsLeft}회`;

    $('btn-skill-heal').disabled = battle.healLeft <= 0 || battle.allyHp >= battle.allyMaxHp;
    $('sk-heal-count').textContent = `남음 ${battle.healLeft}회`;

    const cb = $('combo-badge');
    if (battle.combo >= 2) { cb.textContent = `${battle.combo} 콤보!`; cb.classList.remove('hidden'); }
    else cb.classList.add('hidden');

    const stagePill = $('battle-stage-pill');
    const siegeSteps = $('siege-steps');
    if (battle.mode === 'region') {
      if (siegeSteps) siegeSteps.classList.remove('hidden');
      stagePill.textContent = battle.phase === 'gate'
        ? '1단계 · 성문 열기'
        : (battle.phase === 'duel' ? '3단계 · 일기토(一騎討)' : '2단계 · 성벽 공성전');
      const order = { gate: 0, siege: 1, duel: 2 };
      const curIdx = order[battle.phase] ?? 0;
      qs('#siege-steps .s-step').forEach((sp, i) => {
        sp.classList.toggle('done', i < curIdx);
        sp.classList.toggle('active', i === curIdx);
      });
    } else {
      if (siegeSteps) siegeSteps.classList.add('hidden');
      stagePill.textContent = battle.phase === 'duel' ? '일기토(一騎討)!' : `배틀 · ${battle.round + 1}합`;
    }

    const remain = Math.max(0, 300 - usedIdiomKeys.size);
    $('quiz-deck-info').textContent = state.cat === 'idiom' ? `남은 사자성어 ${remain}` : `중복 방지 ON`;
  }

  function animateAttack(attackerSide, dmg, fxType = 'slash') {
    const allyCard = $('ally-card');
    const enemyCard = $('enemy-card');
    if (attackerSide === 'ally') {
      allyCard.classList.remove('dash-attack-r'); void allyCard.offsetWidth; allyCard.classList.add('dash-attack-r');
      setTimeout(() => {
        spawnFX(fxType, 'enemy', `-${dmg}`);
        enemyCard.classList.remove('knockback-r'); void enemyCard.offsetWidth; enemyCard.classList.add('knockback-r');
        window.audio.slash();
      }, 170);
    } else {
      enemyCard.classList.remove('dash-attack-l'); void enemyCard.offsetWidth; enemyCard.classList.add('dash-attack-l');
      setTimeout(() => {
        if (fxType === 'block') {
          spawnFX('block', 'ally', '방어!');
        } else {
          spawnFX('slash', 'ally', `-${dmg}`);
          allyCard.classList.remove('knockback-l'); void allyCard.offsetWidth; allyCard.classList.add('knockback-l');
        }
        window.audio.slash();
      }, 170);
    }
  }

  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function startTimer() {
    stopTimer();
    battle.timeMax = DIFF_LABELS[state.diff].time;
    battle.timeLeft = battle.timeMax;
    battle.answeredAt = Date.now();
    $('battle-timer-num').textContent = `${Math.ceil(battle.timeLeft)}초`;
    $('battle-timer-fill').style.width = '100%';

    timerId = setInterval(() => {
      if (!battle || battle.locked) return;
      battle.timeLeft -= 0.1;
      if (battle.timeLeft <= 0) {
        battle.timeLeft = 0;
        stopTimer();
        handleAnswer(-1);
      }
      $('battle-timer-fill').style.width = `${Math.max(0, (battle.timeLeft / battle.timeMax) * 100)}%`;
      $('battle-timer-num').textContent = `${Math.ceil(battle.timeLeft)}초`;
    }, 100);
  }

  function nextBattleStep() {
    if (!battle) return;
    if (battle.enemyHp <= 0) { finishBattle(true); return; }
    if (battle.allyHp <= 0) { finishBattle(false); return; }

    battle.locked = false;
    battle.duelTactic = null;
    battle.duelOutcome = null;
    $('quiz-feedback').classList.add('hidden');
    $('quiz-hint-text').classList.add('hidden');

    if (battle.mode === 'region') {
      const ePct = (battle.enemyHp / battle.enemyMaxHp) * 100;
      if (ePct > 72) {
        battle.phase = 'gate';
      } else if (ePct <= 36 && battle.region.hasDuel) {
        battle.phase = 'duel';
      } else if (ePct <= 36 && battle.round % 2 === 1) {
        battle.phase = 'duel';
      } else {
        battle.phase = 'siege';
        if (!battle.bossEnraged && ePct <= 58) {
          battle.bossEnraged = true;
          flashBanner('적장 분노!');
          toast(`${battle.enemyName}이(가) 정예 수비대를 투입했습니다!`);
          window.audio.gong();
        }
      }
    } else {
      battle.phase = (battle.round > 0 && battle.round % 2 === 1) ? 'duel' : 'quiz';
    }

    updateBattleHUD();

    if (battle.phase === 'duel') {
      $('duel-tactics').classList.remove('hidden');
      $('quiz-panel').classList.add('hidden');
      stopTimer();
      flashBanner('일기토!');
      window.audio.gong();
      qs('.tactic-btn').forEach((btn) => {
        btn.onclick = () => {
          window.audio.slash();
          const p = btn.dataset.tactic;
          const e = ['heavy', 'parry', 'special'][Math.floor(Math.random() * 3)];
          const beats = { heavy: 'parry', parry: 'special', special: 'heavy' };
          battle.duelTactic = p;
          battle.duelOutcome = p === e ? 'draw' : (beats[p] === e ? 'win' : 'lose');
          const tn = { heavy: '강공', parry: '흘리기', special: '필살' };
          toast(battle.duelOutcome === 'win' ? `전술 우위! (${tn[p]} > ${tn[e]})` : battle.duelOutcome === 'draw' ? `막상막하! (${tn[p]})` : `위기! (${tn[p]} < ${tn[e]})`);
          $('duel-tactics').classList.add('hidden');
          $('quiz-panel').classList.remove('hidden');
          showQuestion();
        };
      });
    } else {
      $('duel-tactics').classList.add('hidden');
      $('quiz-panel').classList.remove('hidden');
      showQuestion();
    }
  }

  function showQuestion() {
    let q;
    if (battle.mode === 'region' && battle.phase === 'gate' && battle.round === 0) {
      const gq = battle.region.gateQuestion;
      const indexed = gq.options.map((t, i) => ({ t, ok: i === gq.answer })).sort(() => Math.random() - 0.5);
      q = {
        cat: 'idiom',
        d: battle.region.difficulty,
        q: `[${battle.region.name} 성문] ${gq.q}`,
        o: indexed.map((x) => x.t),
        a: indexed.findIndex((x) => x.ok),
        h: `이 성의 핵심 고사성어는 ‘${battle.region.idiomShort}’입니다.`,
        e: gq.explain
      };
    } else {
      q = pickQuiz();
    }
    battle.currentQ = q;
    $('quiz-cat-tag').textContent = CAT_LABELS[q.cat] || '퀴즈';
    $('quiz-diff-tag').textContent = DIFF_LABELS[state.diff].short;
    $('quiz-question').textContent = q.q;

    const opts = $('quiz-options');
    opts.innerHTML = '';
    q.o.forEach((text, i) => {
      const btn = document.createElement('button');
      btn.className = 'opt-btn focusable';
      btn.innerHTML = `<span class="opt-num">${i + 1}</span><span>${text}</span>`;
      btn.onclick = () => handleAnswer(i);
      opts.appendChild(btn);
    });
    updateBattleHUD();
    startTimer();
  }

  function handleAnswer(idx) {
    if (!battle || battle.locked) return;
    battle.locked = true;
    stopTimer();

    const q = battle.currentQ;
    const ok = idx === q.a;
    qs('.opt-btn').forEach((b, i) => {
      b.disabled = true;
      if (i === q.a) b.classList.add('correct');
      else if (i === idx && !ok) b.classList.add('wrong');
    });

    const elapsed = (Date.now() - battle.answeredAt) / 1000;
    if (ok) {
      window.audio.playCorrect();
      battle.combo += 1;
      battle.energy = Math.min(100, battle.energy + (elapsed < 5 ? 32 : 22));
      let dmg = 22 + (elapsed < 5 ? 6 : 0) + Math.min(10, battle.combo * 2);
      if (battle.phase === 'duel') {
        if (battle.duelOutcome === 'win') { dmg += 14; flashBanner('치명적 일격!'); }
        else if (battle.duelOutcome === 'draw') { dmg += 6; flashBanner('강력한 반격!'); }
        else { dmg = 14; flashBanner('기적의 방어!'); }
      } else if (battle.combo >= 3) flashBanner('천하무쌍!');
      else if (battle.phase === 'gate' && battle.round === 0) flashBanner('성문 공격!');

      battle.enemyHp = Math.max(0, battle.enemyHp - dmg);
      animateAttack('ally', dmg, 'slash');
      state.wis += 1;
      saveState();
      $('fb-title').textContent = `정답! (-${dmg} 피해)`;
      $('fb-title').className = 'fb-title';
    } else {
      window.audio.playWrong();
      battle.combo = 0;
      battle.energy = Math.min(100, battle.energy + 10);
      if (battle.shieldActive) {
        battle.shieldActive = false;
        animateAttack('enemy', 0, 'block');
        $('fb-title').textContent = '철벽 방어 성공! (피해 0)';
        $('fb-title').className = 'fb-title';
      } else {
        const dmg = battle.phase === 'duel' && battle.duelOutcome === 'lose' ? 28 : 20;
        battle.allyHp = Math.max(0, battle.allyHp - dmg);
        animateAttack('enemy', dmg, 'slash');
        $('fb-title').textContent = idx === -1 ? `시간 초과! (-${dmg})` : `아쉽습니다! (-${dmg})`;
        $('fb-title').className = 'fb-title bad';
      }
    }

    battle.round += 1;
    $('fb-explain').textContent = q.e;
    $('quiz-feedback').classList.remove('hidden');
    updateBattleHUD();
    updateHUD();
  }

  function finishBattle(win) {
    stopTimer();
    const modal = $('modal-result');
    modal.classList.remove('hidden');

    if (win) {
      window.audio.playVictory();
      $('res-icon').textContent = '🏆';
      const rewardLines = [];
      if (battle.mode === 'region' && battle.region) {
        const r = battle.region;
        $('res-title').textContent = `${r.name} 점령 성공!`;
        $('res-desc').textContent = `‘${r.idiom}’의 지혜를 증명하고 ${r.enemyName}을(를) 물리쳤습니다.`;
        if (!state.conquered.includes(r.id)) {
          state.conquered.push(r.id);
          state.wis += 5;
          state.ben += 3;
          rewardLines.push(`영토 확장 +1 (${state.conquered.length}/${DATA.regions.length})`);
        } else {
          state.wis += 2;
          rewardLines.push('복습 방어 성공 · 지(智) +2');
        }
        DATA.generals.forEach((g) => {
          if (g.unlockAt === r.id && !state.unlockedGenerals.includes(g.id)) {
            state.unlockedGenerals.push(g.id);
            rewardLines.push(`🎉 신규 장수 [${g.name}] 합류!`);
          }
        });
      } else {
        $('res-title').textContent = '스킬 · 일기토 대승리!';
        $('res-desc').textContent = `${battle.ally.name}의 지혜와 필살기로 승리를 거두었습니다.`;
        state.wis += 3;
        state.ben += 2;
        rewardLines.push('지(智) +3 · 인(仁) +2');
      }
      saveState();
      updateHUD();
      $('res-reward').textContent = rewardLines.join('  |  ');
      $('btn-res-retry').textContent = '다음 전장 도전';
      $('btn-res-retry').onclick = () => {
        modal.classList.add('hidden');
        if (battle.mode === 'region') {
          const next = DATA.regions.find((x) => !state.conquered.includes(x.id));
          if (next) state.selectedRegionId = next.id;
          showView('map');
        } else startBattle({ mode: 'quick' });
      };
    } else {
      window.audio.playWrong();
      $('res-icon').textContent = '🔥';
      $('res-title').textContent = '아쉬운 후퇴…';
      $('res-desc').textContent = '스킬(철벽 방어·복숭아 회복·책사 계책)을 활용해 다시 도전해 보세요!';
      $('res-reward').textContent = '재도전 시 체력과 스킬이 모두 회복됩니다.';
      $('btn-res-retry').textContent = '다시 도전하기';
      $('btn-res-retry').onclick = () => {
        modal.classList.add('hidden');
        startBattle({ mode: battle.mode, region: battle.region });
      };
    }
    $('btn-res-map').onclick = () => { modal.classList.add('hidden'); showView('map'); };
  }

  /* ---------- 전용 SKILL 버튼 핸들러 ---------- */
  $('btn-skill-ult').onclick = () => {
    if (!battle || battle.locked || battle.energy < 100) return;
    battle.energy = 0;
    window.audio.gong();
    showSkillCutin(battle.ally.img, battle.ally.name, battle.ally.skillName);
    const dmg = 45;
    setTimeout(() => {
      battle.enemyHp = Math.max(0, battle.enemyHp - dmg);
      animateAttack('ally', dmg, 'slash');
      updateBattleHUD();
      if (battle.enemyHp <= 0) setTimeout(() => finishBattle(true), 650);
    }, 520);
  };

  $('btn-skill-shield').onclick = () => {
    if (!battle || battle.shieldLeft <= 0 || battle.shieldActive) return;
    battle.shieldLeft -= 1;
    battle.shieldActive = true;
    window.audio.playCorrect();
    spawnFX('block', 'ally', '철벽!');
    toast('다음 오답 피해를 0으로 막아 줍니다!');
    updateBattleHUD();
  };

  $('btn-skill-hint').onclick = () => {
    if (!battle || battle.locked || battle.hintsLeft <= 0 || !battle.currentQ) return;
    battle.hintsLeft -= 1;
    battle.timeLeft = Math.min(battle.timeMax, battle.timeLeft + 5);
    window.audio.playClick();
    $('quiz-hint-text').textContent = `🪭 책사 계책: ${battle.currentQ.h} (+5초!)`;
    $('quiz-hint-text').classList.remove('hidden');
    const wrongs = qs('.opt-btn').filter((_, i) => i !== battle.currentQ.a && !_.classList.contains('eliminated'));
    wrongs.sort(() => Math.random() - 0.5).slice(0, 2).forEach((b) => b.classList.add('eliminated'));
    updateBattleHUD();
  };

  $('btn-skill-heal').onclick = () => {
    if (!battle || battle.healLeft <= 0 || battle.allyHp >= battle.allyMaxHp) return;
    battle.healLeft -= 1;
    const add = Math.min(40, battle.allyMaxHp - battle.allyHp);
    battle.allyHp += add;
    window.audio.playCorrect();
    spawnFX('heal', 'ally', `+${add} HP`);
    toast(`도원결의 복숭아로 체력 +${add} 회복!`);
    updateBattleHUD();
  };

  /* ---------- 5. 천하 인물전 (동료 19명 + 인물 카드 23명 = 42명 통합) ---------- */
  function getGenProgress(gid) {
    const g = (state.generals && state.generals[gid]) || { lv: 1, exp: 0, rank: '의용병' };
    return g;
  }

  function openCardModal(c, owned) {
    const facMap = { '촉': 'shu', '위': 'wei', '오': 'wu', '군웅': 'other', '후한': 'other' };
    $('mg-title').textContent = `${c.name} · 인물 카드 (${c.ch}장)`;
    $('mg-img').src = imgPath(c.img || 'assets/gen_liubei.jpg');
    const fEl = $('mg-faction');
    fEl.className = `faction-tag ${facMap[c.faction] || 'other'}`;
    fEl.textContent = c.faction;
    $('mg-rarity').textContent = '인물';
    $('mg-synergy').textContent = `${c.ch}장 등장`;
    $('mg-quote').textContent = owned ? `“${c.keyword}”` : '“해당 장을 처음 완료하면 열립니다.”';
    $('mg-lore').textContent = owned ? c.intro : `${c.ch}장 이야기를 처음 완료하면 이 인물의 소개와 키워드가 기록됩니다.`;
    $('mg-skill-name').textContent = owned ? `기억 키워드: ${c.keyword}` : '미해금 인물 카드';
    $('mg-skill-desc').textContent = owned ? '이야기 속에서 만나는 소중한 인연입니다.' : `${c.ch}장 클리어 시 오픈됩니다.`;
    $('mg-stats').innerHTML = '';
    const btn = $('btn-select-active-gen');
    btn.disabled = true;
    btn.textContent = owned ? '수집 완료 인물 카드' : `${c.ch}장 클리어 시 오픈`;
    $('modal-general').classList.remove('hidden');
  }

  function renderGenerals() {
    const grid = $('generals-grid');
    grid.innerHTML = '';
    const inv = Array.isArray(state.inventory) ? state.inventory : [];
    const unlockedCards = Array.isArray(state.unlockedCards) ? state.unlockedCards : [];
    const allCards = Array.isArray(window.COLLECTIBLE_CARDS) ? window.COLLECTIBLE_CARDS : [];
    const totalOwned = state.unlockedGenerals.length + unlockedCards.length;
    const totalCount = DATA.generals.length + allCards.length;
    const intro = document.querySelector('#view-generals .page-intro');
    if (intro) {
      let bar = intro.querySelector('.inv-pill-bar');
      if (!bar) {
        bar = document.createElement('div');
        bar.className = 'inv-pill-bar';
        intro.appendChild(bar);
      }
      bar.innerHTML = `
        <span class="inv-pill">👥 전체 ${totalOwned}/${totalCount}</span>
        <span class="inv-pill">💰 금화 ${state.gold || 0}</span>
        <span class="inv-pill">💎 제련석 ${state.stones || 0}</span>
        <span class="inv-pill">⚔️ 무(武) ${state.might || 0}</span>
        ${inv.map((t) => `<span class="inv-pill">🏺 ${t}</span>`).join('')}
      `;
    }

    // 동료(출진 가능) 19명
    DATA.generals.forEach((g) => {
      const unlocked = state.unlockedGenerals.includes(g.id);
      const isActive = state.activeGeneralId === g.id;
      const prog = getGenProgress(g.id);
      const card = document.createElement('button');
      card.className = `gen-card focusable ${unlocked ? '' : 'locked'} ${isActive ? 'active-gen' : ''}`;
      const hint = g.retryOnly
        ? `${g.unlockCh}장 재도전 승리 시 합류`
        : (g.onStart
          ? `${g.unlockCh}장 시작 시 합류`
          : (g.unlockCh ? `${g.unlockCh}장 클리어 시 합류` : '해당 거점 점령 시 합류'));
      card.innerHTML = `
        ${isActive ? '<span class="active-ribbon">선봉 출진</span>' : ''}
        ${unlocked ? `<span class="gen-lv-pill">Lv.${prog.lv} · ${prog.rank}</span>` : ''}
        <img src="${imgPath(g.img)}" alt="${g.name}" loading="lazy" />
        <div class="gen-card-body">
          <div class="gen-card-top"><strong>${g.name}</strong><span class="rarity-tag">${g.rarity}</span></div>
          <small>${g.factionLabel} · ${g.role}</small>
          <small style="color:${unlocked ? '#f4d68c' : '#aaa'};margin-top:4px;">${unlocked ? g.skillName : hint}</small>
        </div>
      `;
      card.onclick = () => { window.audio.playClick(); openGeneralModal(g, unlocked); };
      grid.appendChild(card);
    });

    // 인물 카드(수집형) 23명 — 같은 그리드에 통합 표시
    allCards.forEach((c) => {
      const owned = unlockedCards.includes(c.id);
      const card = document.createElement('button');
      card.className = `gen-card focusable ${owned ? '' : 'locked'}`;
      card.innerHTML = `
        ${owned ? `<span class="gen-lv-pill">✓ ${c.ch}장</span>` : ''}
        ${c.img ? `<img src="${imgPath(c.img)}" alt="${c.name}" loading="lazy" />` : ''}
        <div class="gen-card-body">
          <div class="gen-card-top"><strong>${c.name}</strong><span class="rarity-tag card-tag">인물</span></div>
          <small>${c.faction} · ${owned ? c.keyword : `${c.ch}장 등장`}</small>
          <small style="color:${owned ? '#f4d68c' : '#aaa'};margin-top:4px;">${owned ? c.intro : `🔒 ${c.ch}장 클리어 시 오픈`}</small>
        </div>
      `;
      card.onclick = () => { window.audio.playClick(); openCardModal(c, owned); };
      grid.appendChild(card);
    });
  }

  function openGeneralModal(g, unlocked) {
    const prog = getGenProgress(g.id);
    $('mg-title').textContent = `${g.name} · ${g.courtesy} (Lv.${prog.lv} ${prog.rank})`;
    $('mg-img').src = imgPath(g.img);
    const fEl = $('mg-faction');
    fEl.className = `faction-tag ${g.faction}`;
    fEl.textContent = g.factionLabel;
    $('mg-rarity').textContent = g.rarity;
    $('mg-synergy').textContent = g.synergy;
    $('mg-quote').textContent = g.quote;
    $('mg-lore').textContent = g.lore;
    $('mg-skill-name').textContent = `고유 필살기: ${g.skillName}`;
    $('mg-skill-desc').textContent = g.skillDesc;
    $('mg-stats').innerHTML = `
      <div class="mg-stat-item"><small>무력</small><strong>${g.stats.atk + (prog.lv - 1) * 3}</strong></div>
      <div class="mg-stat-item"><small>지력</small><strong>${g.stats.wis + (prog.lv - 1) * 3}</strong></div>
      <div class="mg-stat-item"><small>체력</small><strong>${g.stats.hp + (prog.lv - 1) * 12}</strong></div>
    `;
    const btn = $('btn-select-active-gen');
    if (unlocked) {
      btn.disabled = false;
      btn.textContent = state.activeGeneralId === g.id ? '현재 출진 중인 장수입니다' : `${g.name}(으)로 출진하기`;
      btn.onclick = () => {
        window.audio.playCorrect();
        state.activeGeneralId = g.id;
        saveState();
        $('modal-general').classList.add('hidden');
        renderGenerals();
        toast(`${g.name}이(가) 대표 장수로 출진 준비를 마쳤습니다!`);
      };
    } else {
      btn.disabled = true;
      btn.textContent = '해당 거점을 점령하면 합류합니다';
    }
    $('modal-general').classList.remove('hidden');
  }

  /* ---------- 6. 지혜의 서 (사자성어 100선 · 기억된 선택 · 오답 노트) ---------- */
  let bookTab = 'idioms';
  const CHOICE_DESC = {
    riddle: { title: '수수께끼로 겨루기 (주막)', desc: '삼고초려에서 관우가 이 수수께끼를 꺼내 문지기를 통과합니다.' },
    meal: { title: '같이 밥 먹기 (주막)', desc: '관도에서 관우가 떠날 때 서생에게만 속마음을 말합니다.' },
    arm: { title: '팔씨름 심판 (주막)', desc: '호뢰관에서 장비가 서생을 선봉 심판으로 부릅니다.' },
    ledger: { title: '장부 만들기 (장세평)', desc: '적벽에서 장세평이 군량을 보내 줍니다.' },
    village: { title: '마을 지키기 (장세평)', desc: '장판파에서 탁현 사람들이 길을 안내합니다.' },
    vanguard: { title: '선봉에 서기 (장세평)', desc: '한중에서 첫 일기토 보너스를 얻습니다.' },
    gorge: { title: '좁은 골짜기 작전 (1장 전투)', desc: '성문 단계 황건 목책 체력을 15% 줄인 채 시작했습니다.' },
    refuge: { title: '피난 길 수호 (1장 전투)', desc: '아군 최대 체력을 15% 높여 싸웠습니다.' },
    charge: { title: '정면 돌파 (1장 전투)', desc: '필살기 기력을 50% 채우고 출발했습니다.' }
  };

  function renderIdioms() {
    const grid = $('idioms-grid');
    const filters = $('idiom-filters');
    const extra = $('book-extra-panel');
    if (bookTab === 'idioms') {
      filters.classList.remove('hidden');
      grid.classList.remove('hidden');
      extra.classList.add('hidden');
      grid.innerHTML = '';
      const list = idiomFilterLv === 0 ? DATA.idioms : DATA.idioms.filter((it) => it.level === idiomFilterLv);
      list.forEach((it) => {
        const card = document.createElement('article');
        card.className = 'idiom-card';
        card.innerHTML = `
          <div class="ic-top">
            <span class="ic-tag">${it.tag}</span>
            <span class="ic-lv">${DIFF_LABELS[it.level]?.short || '중급'}</span>
          </div>
          <div class="ic-hanja">${it.hanja}</div>
          <div class="ic-kor">${it.kor} — ${it.literal}</div>
          <p class="ic-meaning">${it.meaning}</p>
          <p class="ic-origin"><strong>유래:</strong> ${it.origin}</p>
          <p class="ic-ex">예) “${it.example}”</p>
        `;
        grid.appendChild(card);
      });
    } else if (bookTab === 'choices') {
      filters.classList.add('hidden');
      grid.classList.add('hidden');
      extra.classList.remove('hidden');
      const keys = Object.values(state.choiceFlags || {});
      if (!keys.length) {
        extra.innerHTML = `<div class="record-empty">아직 기록된 선택이 없습니다.<br /><strong>모험 · 천하 대장정 → 탁현 (1장 도원결의)</strong>을 플레이하면 여기에 새겨집니다!</div>`;
      } else {
        extra.innerHTML = keys.map((k) => {
          const label = window.CHOICE_LABELS && window.CHOICE_LABELS[k];
          const info = label
            ? { title: label.split(' (')[0], desc: label }
            : (CHOICE_DESC[k] || { title: k, desc: '뒤의 장에서 다시 돌아올 선택입니다.' });
          return `<div class="record-card"><span class="rc-tag">기억됨</span><strong>${info.title}</strong><p>${info.desc}</p></div>`;
        }).join('');
      }
    } else {
      filters.classList.add('hidden');
      grid.classList.add('hidden');
      extra.classList.remove('hidden');
      const wrongs = Array.isArray(state.wrongNote) ? state.wrongNote : [];
      if (!wrongs.length) {
        extra.innerHTML = `<div class="record-empty">아직 틀린 문제가 없습니다. 정말 대단해요! 🎉</div>`;
      } else {
        extra.innerHTML = wrongs.map((w) => `
          <div class="record-card">
            <span class="rc-tag warn">${(w.cat || '복습').toUpperCase()}</span>
            <strong>${w.q}</strong>
            <p><strong>정답:</strong> ${w.a}</p>
            <p>${w.e || ''}</p>
          </div>
        `).join('');
      }
    }
  }

  qs('#book-tabs .story-tab').forEach((btn) => {
    btn.onclick = () => {
      window.audio.playClick();
      bookTab = btn.dataset.btab;
      qs('#book-tabs .story-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderIdioms();
    };
  });

  qs('#idiom-filters .story-tab').forEach((btn) => {
    btn.onclick = () => {
      window.audio.playClick();
      idiomFilterLv = Number(btn.dataset.lv);
      qs('#idiom-filters .story-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderIdioms();
    };
  });

  /* ---------- 설정 모달 & 최대 5명 멀티 플레이어 ---------- */
  function renderUserSlots() {
    const box = $('user-slots');
    if (!box) return;
    box.innerHTML = '';
    store.users.forEach((u, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `user-slot-btn focusable ${idx === store.activeUser ? 'active' : ''}`;
      btn.innerHTML = `
        <strong>${u.name || `플레이어 ${idx + 1}`}</strong>
        <span>영토 ${u.conquered.length}/${DATA.regions.length} · 智${u.wis}</span>
      `;
      btn.onclick = () => {
        window.audio.playClick();
        switchUser(idx);
      };
      box.appendChild(btn);
    });
    if ($('input-user-name')) {
      $('input-user-name').value = state.name || `플레이어 ${store.activeUser + 1}`;
    }
  }

  function openSettings() {
    window.audio.playClick();
    renderUserSlots();
    qs('#diff-grid .pick-btn').forEach((b) => b.classList.toggle('active', Number(b.dataset.diff) === state.diff));
    qs('#cat-grid .pick-btn').forEach((b) => b.classList.toggle('active', b.dataset.cat === state.cat));
    qs('#art-grid .pick-btn').forEach((b) => b.classList.toggle('active', b.dataset.art === state.artStyle));
    $('modal-settings').classList.remove('hidden');
  }

  if ($('btn-rename-user')) {
    $('btn-rename-user').onclick = () => {
      const val = ($('input-user-name').value || '').trim();
      if (!val) { toast('이름을 입력해 주세요!'); return; }
      window.audio.playCorrect();
      state.name = val.slice(0, 10);
      saveState();
      renderUserSlots();
      updateHUD();
      toast(`이름이 [${state.name}](으)로 저장되었습니다!`);
    };
  }

  qs('#diff-grid .pick-btn').forEach((b) => {
    b.onclick = () => {
      window.audio.playClick();
      state.diff = Number(b.dataset.diff);
      qs('#diff-grid .pick-btn').forEach((x) => x.classList.toggle('active', x === b));
    };
  });
  qs('#cat-grid .pick-btn').forEach((b) => {
    b.onclick = () => {
      window.audio.playClick();
      state.cat = b.dataset.cat;
      qs('#cat-grid .pick-btn').forEach((x) => x.classList.toggle('active', x === b));
    };
  });
  qs('#art-grid .pick-btn').forEach((b) => {
    b.onclick = () => {
      window.audio.playClick();
      state.artStyle = b.dataset.art;
      qs('#art-grid .pick-btn').forEach((x) => x.classList.toggle('active', x === b));
      applyArtStyle();
      updateHUD();
    };
  });

  $('btn-apply-settings').onclick = () => {
    window.audio.playClick();
    saveState();
    applyArtStyle();
    updateHUD();
    $('modal-settings').classList.add('hidden');
    toast(`적용: [${state.name}] ${DIFF_LABELS[state.diff].short} / ${CAT_LABELS[state.cat]} / ${state.artStyle === 'webtoon' ? '웹툰' : '수묵'}`);
  };
  $('btn-close-settings').onclick = () => $('modal-settings').classList.add('hidden');
  $('btn-reset-save').onclick = () => {
    const keepName = state.name || `플레이어 ${store.activeUser + 1}`;
    usedQuizKeys.clear();
    usedIdiomKeys.clear();
    state = { ...makeDefaultUserState(store.activeUser), name: keepName };
    store.users[store.activeUser] = state;
    saveState();
    applyArtStyle();
    renderUserSlots();
    updateHUD();
    $('modal-settings').classList.add('hidden');
    toast(`[${keepName}] 진행도만 초기화되었습니다. (다른 플레이어 유지)`);
    showView('lobby');
  };

  /* ---------- 기본 이벤트 ---------- */
  $('btn-home').onclick = () => { window.audio.playClick(); handleBack(); };
  $('btn-settings').onclick = openSettings;
  $('btn-lobby-config').onclick = openSettings;
  if ($('btn-lobby-user')) $('btn-lobby-user').onclick = openSettings;
  $('btn-sound').onclick = () => { window.audio.toggle(); updateHUD(); };
  $('btn-lobby-sound').onclick = () => { window.audio.toggle(); updateHUD(); };
  $('btn-close-gen').onclick = () => $('modal-general').classList.add('hidden');

  function launchCampaignChapter(regionId) {
    if (!window.CampaignEngine) return;
    window.CampaignEngine.openByRegionId(regionId, {
      imgPath,
      toast,
      getState: () => state,
      getGeneral,
      getPlayerName: () => state.name || `플레이어 ${store.activeUser + 1}`,
      getWrongNote: () => (Array.isArray(state.wrongNote) ? state.wrongNote : []),
      onChapterStart: (ch) => {
        DATA.generals.forEach((g) => {
          if (g.unlockCh === ch.num && g.onStart && !state.unlockedGenerals.includes(g.id)) {
            state.unlockedGenerals.push(g.id);
            saveState();
            updateHUD();
            toast(`🎉 신규 동료 [${g.name}]이(가) ${ch.num}장 시작과 함께 합류했습니다!`);
          }
        });
      },
      onEnterView: (ch) => {
        qs('.view').forEach((v) => v.classList.remove('active'));
        $('view-ch1').classList.add('active');
        $('top-hud').classList.remove('hidden');
        $('hud-title').textContent = ch.title;
        state.view = 'ch1';
        resetParticles(ch.num === 7 || ch.num === 9 ? 'ember' : 'petal');
        window.audio.startBGM(`story_${ch.num}`);
      },
      goView: (v) => showView(v),
      addWrongNote: (q) => {
        if (!Array.isArray(state.wrongNote)) state.wrongNote = [];
        if (!state.wrongNote.some((x) => x.q === q.q)) {
          state.wrongNote.push({ q: q.q, a: q.o[q.a], e: q.e, cat: q.cat });
          saveState();
        }
      },
      grantChapterReward: ({ ch, isRetry, leadExp, subExp, traits, newChoiceIds, applyExp }) => {
        state.wis = (state.wis || 0) + (traits.wis || 0);
        state.ben = (state.ben || 0) + (traits.ben || 0);
        state.might = (state.might || 0) + (traits.might || 0);
        if (!Array.isArray(state.inventory)) state.inventory = [];
        if (!Array.isArray(state.unlockedCards)) state.unlockedCards = [];
        if (!state.choiceFlags) state.choiceFlags = {};

        Object.keys(newChoiceIds || {}).forEach((id) => {
          state.choiceFlags[id] = id;
        });

        const lootParts = [];
        const rw = ch.reward || {};
        let retryUnlocked = null;

        if (!isRetry) {
          if (rw.gold) { state.gold = (state.gold || 0) + rw.gold; lootParts.push(`금화 +${rw.gold}`); }
          if (rw.stones) { state.stones = (state.stones || 0) + rw.stones; lootParts.push(`제련석 +${rw.stones}`); }
          if (rw.treasure && !state.inventory.includes(rw.treasure)) {
            state.inventory.push(rw.treasure);
            lootParts.push(`보물 [${rw.treasure}]`);
          }
          (rw.unlock || []).forEach((gid) => {
            if (!state.unlockedGenerals.includes(gid)) {
              state.unlockedGenerals.push(gid);
              const g = getGeneral(gid);
              lootParts.push(`동료 [${g ? g.name : gid}] 합류`);
            }
          });
        } else {
          const retryGold = Math.round((rw.gold || 100) * 0.5);
          state.gold = (state.gold || 0) + retryGold;
          lootParts.push(`복습 금화 +${retryGold}`);
          if (rw.retryUnlock && !state.unlockedGenerals.includes(rw.retryUnlock)) {
            state.unlockedGenerals.push(rw.retryUnlock);
            const g = getGeneral(rw.retryUnlock);
            retryUnlocked = g ? g.name : rw.retryUnlock;
          }
          if (rw.retryTreasure && !state.inventory.includes(rw.retryTreasure)) {
            state.inventory.push(rw.retryTreasure);
            lootParts.push(`보물 [${rw.retryTreasure}]`);
          }
        }

        const newCards = [];
        (window.COLLECTIBLE_CARDS || []).forEach((c) => {
          if (c.ch === ch.num && !state.unlockedCards.includes(c.id)) {
            state.unlockedCards.push(c.id);
            newCards.push(c);
          }
        });

        if (ch.storyId && !state.storiesDone.includes(ch.storyId)) state.storiesDone.push(ch.storyId);
        if (!state.conquered.includes(ch.regionId)) state.conquered.push(ch.regionId);

        const leadId = state.activeGeneralId || 'guanyu';
        const lead = applyExp(state, leadId, leadExp);
        state.unlockedGenerals.forEach((gid) => {
          if (gid !== leadId) applyExp(state, gid, subExp);
        });

        const ordered = [...DATA.regions].sort((a, b) => (a.order || 0) - (b.order || 0));
        const nextRegion = ordered.find((x) => !state.conquered.includes(x.id));
        if (nextRegion) state.selectedRegionId = nextRegion.id;

        saveState();
        updateHUD();
        return {
          leadExp,
          subExp,
          lead,
          lootText: lootParts.join(' · ') || '경험치 획득',
          newCards,
          retryUnlocked,
          isFinale: Boolean(rw.isFinale)
        };
      }
    });
  }

  qs('.menu-card').forEach((btn) => {
    btn.onclick = () => {
      window.audio.ensure();
      window.audio.playClick();
      const nav = btn.dataset.nav;
      if (nav === 'ch1') launchCampaignChapter('zhuoxian');
      else if (nav === 'quickbattle') startBattle({ mode: 'quick' });
      else showView(nav);
    };
  });

  $('btn-next-q').onclick = () => { window.audio.playClick(); nextBattleStep(); };

  $('btn-switch-hero').onclick = () => {
    if (!battle) return;
    window.audio.playClick();
    const ids = state.unlockedGenerals;
    state.activeGeneralId = ids[(ids.indexOf(state.activeGeneralId) + 1) % ids.length];
    battle.ally = getGeneral(state.activeGeneralId);
    saveState();
    updateBattleHUD();
    toast(`장수 교체! ${battle.ally.name} 출진!`);
  };

  /* ---------- 캡처 단계 리모컨 / Back(461) / 숫자키 지원 ---------- */
  window.addEventListener('keydown', (e) => {
    const code = e.keyCode || e.which;
    const key = e.key || '';
    const isBack = (
      code === 461 || code === 27 ||
      key === 'GoBack' || key === 'BrowserBack' || key === 'XF86Back' || key === 'Escape'
    );
    if (isBack) {
      e.preventDefault();
      e.stopPropagation();
      handleBack();
      return;
    }

    if (state.view === 'battle' && ['1', '2', '3', '4'].includes(key)) {
      const btn = qs('.opt-btn')[Number(key) - 1];
      if (btn && !btn.disabled && !btn.classList.contains('eliminated')) btn.click();
    }
    if (state.view === 'battle' && key === 'Enter' && !$('quiz-feedback').classList.contains('hidden')) {
      $('btn-next-q').click();
    }
  }, true);

  window.addEventListener('popstate', () => {
    if (state.view !== 'lobby') handleBack();
  });

  function unlockAudio() {
    window.audio.unlock();
    if (window.audio.ctx && window.audio.ctx.state === 'running') {
      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => {
        document.removeEventListener(ev, unlockAudio, true);
      });
    }
  }
  ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((ev) => {
    document.addEventListener(ev, unlockAudio, true);
  });

  applyArtStyle();
  updateHUD();
  showView('lobby');
})();
