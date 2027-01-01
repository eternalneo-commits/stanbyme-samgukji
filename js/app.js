/* =====================================================================
 * 삼국지: 지혜의 서(書) — 메인 게임 엔진
 * - 영토 쟁탈 3단계(성문 → 공성 → 일기토)
 * - 만화 스토리 & '내가 제갈량이라면?' 독해·논리 선택지
 * - 5+1 퀴즈 배틀(난이도 4단계, 타이머, 콤보, 제갈량 힌트)
 * - 캔버스 파티클(복숭아꽃잎 / 적벽 불씨)
 * - 스탠바이미 리모컨(방향키 / Enter / Back 461) 및 로컬 저장
 * ===================================================================== */

(function () {
  const SAVE_KEY = 'samgukji_wisdom_v1';
  const DATA = window.GAME_DATA;

  const DIFF_LABELS = {
    1: { name: '초급 · 어린이', short: '초급', time: 20 },
    2: { name: '중급 · 청소년', short: '중급', time: 16 },
    3: { name: '고급 · 성인', short: '고급', time: 13 },
    4: { name: '천재 · 도전', short: '천재', time: 10 }
  };

  const CAT_LABELS = {
    random: '랜덤(만능)',
    idiom: '사자성어',
    math: '수학',
    english: '영단어',
    trivia: '상식·역사',
    nonsense: '논센스'
  };

  const DEFAULT_STATE = {
    view: 'lobby',
    diff: 1,
    cat: 'random',
    artStyle: 'ink', // 'ink' | 'webtoon'
    ttsAuto: false,
    conquered: ['zhuoxian'],
    unlockedGenerals: ['liubei', 'guanyu', 'zhangfei'],
    activeGeneralId: 'guanyu',
    wis: 0,
    ben: 0,
    storiesDone: [],
    selectedRegionId: 'hulao'
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch {}
  }

  /* ---------- 아트 스타일 일괄 전환 (수묵·금박 ↔ 웹툰·만화) ---------- */
  function imgPath(p) {
    if (!p) return p;
    const base = p.replace(/^assets_webtoon\//, 'assets/');
    return state.artStyle === 'webtoon'
      ? base.replace(/^assets\//, 'assets_webtoon/')
      : base;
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
      const raw = storyBg.style.backgroundImage;
      storyBg.style.backgroundImage = isWt
        ? raw.replace(/assets\//g, 'assets_webtoon/')
        : raw.replace(/assets_webtoon\//g, 'assets/');
    }
  }

  /* ---------- 무료 음성 읽기 (브라우저 내장 Web Speech API · API 키 불필요) ---------- */
  function stopSpeak() {
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {}
  }

  function speakText(text, force = false) {
    if (!force && !state.ttsAuto) return;
    if (!('speechSynthesis' in window)) {
      if (force) toast('이 브라우저는 음성 읽기를 지원하지 않습니다.');
      return;
    }
    try {
      window.speechSynthesis.cancel();
      const cleaned = String(text || '').replace(/[“”‘’]/g, '').trim();
      if (!cleaned) return;
      const u = new SpeechSynthesisUtterance(cleaned);
      u.lang = 'ko-KR';
      u.rate = state.diff === 1 ? 0.92 : 1.0;
      u.pitch = 1.02;
      const voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      const ko = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko'));
      if (ko) u.voice = ko;
      window.speechSynthesis.speak(u);
    } catch {
      if (force) toast('음성을 재생할 수 없습니다.');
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

  function getGeneral(id) {
    return DATA.generals.find((g) => g.id === id) || DATA.generals[0];
  }

  function getRegion(id) {
    return DATA.regions.find((r) => r.id === id) || DATA.regions[0];
  }

  /* ---------- 파티클 캔버스 (복숭아꽃잎 / 불씨) ---------- */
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
    const count = mode === 'ember' ? 42 : 30;
    particles = Array.from({ length: count }, () => spawnParticle(true));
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
        if (p.y < -20 || p.x < -30 || p.x > canvas.width + 30) {
          particles[i] = spawnParticle(false);
        }
      } else {
        p.rot += p.vrot;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.hue;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        if (p.y > canvas.height + 24 || p.x < -40) {
          particles[i] = spawnParticle(false);
        }
      }
      ctx.restore();
    }
    requestAnimationFrame(tickParticles);
  }
  tickParticles();

  /* ---------- HUD & 로비 갱신 ---------- */
  function updateHUD() {
    const d = DIFF_LABELS[state.diff];
    $('lobby-diff-label').textContent = d.name;
    $('lobby-cat-label').textContent = CAT_LABELS[state.cat];
    $('lobby-art-label').textContent = state.artStyle === 'webtoon' ? '웹툰·만화' : '수묵·금박';
    $('lobby-gen-count').textContent = `${state.unlockedGenerals.length} / ${DATA.generals.length} 합류`;
    $('lobby-idiom-count').textContent = `${DATA.idioms.length}종 수록`;
    $('hud-conquered').textContent = `${state.conquered.length}/${DATA.regions.length}`;
    $('hud-wis').textContent = state.wis;
    $('hud-ben').textContent = state.ben;
    const soundIcon = window.audio.enabled ? '🔊' : '🔇';
    $('btn-sound').textContent = soundIcon;
    $('btn-lobby-sound').textContent = soundIcon;
  }

  /* ---------- 뷰 전환 ---------- */
  const VIEW_TITLES = {
    map: '사자성어 · 어휘 영토 쟁탈전',
    story: '내가 제갈량이라면? · 만화 서사',
    battle: '퀴즈 배틀 & 일기토',
    generals: '장수 열전',
    idioms: '사자성어 · 어휘 도감'
  };

  function showView(name) {
    stopTimer();
    stopSpeak();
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
        window.audio.startBGM('lobby');
      }
    }

    if (name === 'map') renderMap();
    if (name === 'story') renderStoryView();
    if (name === 'generals') renderGenerals();
    if (name === 'idioms') renderIdioms();
    applyArtStyle();
    updateHUD();
  }

  /* ---------- 2. 천하 영토 쟁탈 지도 ---------- */
  const MAP_EDGES = [
    ['zhuoxian', 'hulao'],
    ['hulao', 'luoyang'],
    ['luoyang', 'yungjung'],
    ['yungjung', 'changban'],
    ['changban', 'redcliff'],
    ['luoyang', 'wuzhang'],
    ['yungjung', 'hanzhong'],
    ['hanzhong', 'wuzhang'],
    ['hanzhong', 'changban']
  ];

  function renderMap() {
    const svg = $('map-lines');
    const nodes = $('map-nodes');
    svg.innerHTML = '';
    nodes.innerHTML = '';

    MAP_EDGES.forEach(([aId, bId]) => {
      const a = getRegion(aId);
      const b = getRegion(bId);
      const bothConquered = state.conquered.includes(aId) && state.conquered.includes(bId);
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', a.x);
      line.setAttribute('y1', a.y);
      line.setAttribute('x2', b.x);
      line.setAttribute('y2', b.y);
      line.setAttribute('stroke', bothConquered ? '#2c8f73' : '#5e4422');
      line.setAttribute('stroke-width', bothConquered ? '0.9' : '0.65');
      line.setAttribute('stroke-dasharray', bothConquered ? '' : '1.4 1.2');
      line.setAttribute('opacity', bothConquered ? '0.95' : '0.7');
      svg.appendChild(line);
    });

    DATA.regions.forEach((r) => {
      const owned = state.conquered.includes(r.id);
      const btn = document.createElement('button');
      btn.className = `map-node focusable ${state.selectedRegionId === r.id ? 'selected' : ''}`;
      btn.style.left = `${r.x}%`;
      btn.style.top = `${r.y}%`;
      const fClass = owned ? 'shu' : r.faction;
      const icon = owned ? '🚩' : (r.hasDuel ? '⚔️' : '🏯');
      btn.innerHTML = `
        <div class="node-pin ${fClass}">${icon}</div>
        <span class="node-label">${r.name}</span>
        <span class="node-idiom">${r.idiomShort}</span>
      `;
      btn.addEventListener('click', () => {
        window.audio.playClick();
        state.selectedRegionId = r.id;
        renderMap();
      });
      nodes.appendChild(btn);
    });

    updateRegionPanel();
  }

  function updateRegionPanel() {
    const r = getRegion(state.selectedRegionId);
    const owned = state.conquered.includes(r.id);
    const fTag = $('rp-faction');
    fTag.className = `faction-tag ${owned ? 'shu' : r.faction}`;
    fTag.textContent = owned ? '촉(蜀) · 점령 완료' : (r.faction === 'wei' ? '위(魏)' : r.faction === 'wu' ? '오(吳)' : '군웅');
    $('rp-diff').textContent = '★'.repeat(r.difficulty) + '☆'.repeat(4 - r.difficulty);
    $('rp-name').textContent = r.name;
    $('rp-idiom').textContent = r.idiom;
    $('rp-desc').textContent = r.desc;
    $('rp-enemy-img').src = imgPath(r.enemyImg);
    $('rp-enemy-name').textContent = r.enemyName;
    $('rp-buff').textContent = owned ? '복습 방어전 가능 (보상+)' : r.buff;

    const storyBtn = $('btn-region-story');
    if (r.storyId) {
      storyBtn.classList.remove('hidden');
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

    $('btn-region-attack').textContent = owned ? '🛡️ 복습 방어전 출진' : '⚔️ 성 점령 출진';
    $('btn-region-attack').onclick = () => {
      window.audio.gong();
      startBattle({ mode: 'region', region: r });
    };
  }

  /* ---------- 3. 만화 스토리 & '내가 제갈량이라면?' ---------- */
  let currentStoryId = DATA.stories[0].id;
  let sceneIdx = 0;
  let challengePhase = 'scenes'; // 'scenes' | 'clue' | 'choice' | 'result'
  let chosenResult = null;

  function renderStoryView() {
    const tabs = $('story-tabs');
    tabs.innerHTML = '';
    DATA.stories.forEach((s) => {
      const btn = document.createElement('button');
      btn.className = `story-tab focusable ${s.id === currentStoryId ? 'active' : ''}`;
      const done = state.storiesDone.includes(s.id) ? ' ✓' : '';
      btn.textContent = `${s.title.split(':')[0]}${done}`;
      btn.addEventListener('click', () => {
        window.audio.playClick();
        currentStoryId = s.id;
        sceneIdx = 0;
        challengePhase = 'scenes';
        chosenResult = null;
        renderStoryView();
      });
      tabs.appendChild(btn);
    });

    const story = DATA.stories.find((s) => s.id === currentStoryId) || DATA.stories[0];
    $('story-bg').style.backgroundImage = `url('${imgPath(story.bg)}')`;
    $('story-chapter').textContent = story.chapter;
    $('story-idiom').textContent = story.idiom;

    const totalScenes = story.scenes.length;
    const tipEl = $('story-history-tip');
    const chEl = $('story-challenge');
    const prevBtn = $('btn-story-prev');
    const nextBtn = $('btn-story-next');

    // 도트 표시
    const dots = $('story-dots');
    dots.innerHTML = '';
    for (let i = 0; i < totalScenes + 1; i++) {
      const d = document.createElement('span');
      const isActive = (challengePhase === 'scenes' && i === sceneIdx) || (challengePhase !== 'scenes' && i === totalScenes);
      d.className = `s-dot ${isActive ? 'active' : ''}`;
      dots.appendChild(d);
    }

    if (challengePhase === 'scenes') {
      const sc = story.scenes[sceneIdx];
      $('story-portrait').src = imgPath(sc.img);
      $('story-emotion').textContent = sc.emotion;
      $('story-speaker').textContent = sc.speaker;
      $('story-text').textContent = sc.text;
      $('btn-story-speak').onclick = () => speakText(`${sc.speaker}. ${sc.text}`, true);
      speakText(`${sc.speaker}. ${sc.text}`, false);
      chEl.classList.add('hidden');
      if (sceneIdx === totalScenes - 1) {
        tipEl.textContent = story.historyTip;
        tipEl.classList.remove('hidden');
      } else {
        tipEl.classList.add('hidden');
      }
      prevBtn.disabled = sceneIdx === 0;
      nextBtn.classList.remove('hidden');
      nextBtn.textContent = sceneIdx < totalScenes - 1 ? '다음 컷 ▶' : '내가 제갈량이라면? ▶';
    } else {
      const sc = story.scenes[totalScenes - 1];
      $('story-portrait').src = imgPath(sc.img);
      $('story-emotion').textContent = '전략 선택';
      $('story-speaker').textContent = story.title;
      $('story-text').textContent = '';
      $('btn-story-speak').onclick = () => speakText(story.challenge.prompt, true);
      tipEl.classList.add('hidden');
      chEl.classList.remove('hidden');
      prevBtn.disabled = false;
      nextBtn.classList.add('hidden');

      if (challengePhase === 'clue') {
        chEl.innerHTML = `
          <div class="ch-prompt">${story.challenge.prompt}</div>
          <div class="ch-subbox">
            <strong>1단계 · ${story.challenge.clueQ}</strong>
            <div id="clue-opts"></div>
          </div>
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
              setTimeout(() => {
                challengePhase = 'choice';
                renderStoryView();
              }, 700);
            } else {
              window.audio.playWrong();
              b.classList.add('wrong');
              toast('상황을 다시 한 번 천천히 읽어 보세요!');
            }
          };
          box.appendChild(b);
        });
      } else if (challengePhase === 'choice') {
        chEl.innerHTML = `
          <div class="ch-prompt">${story.challenge.prompt}</div>
          <div class="ch-subbox">
            <strong>2단계 · 당신의 전략을 선택하세요</strong>
            <div id="choice-opts"></div>
          </div>
        `;
        const box = $('choice-opts');
        story.challenge.choices.forEach((ch) => {
          const b = document.createElement('button');
          b.className = 'ch-btn focusable';
          b.textContent = ch.label;
          b.onclick = () => {
            window.audio.playVictory();
            chosenResult = ch;
            if (!state.storiesDone.includes(story.id)) {
              state.storiesDone.push(story.id);
              state.wis += 2;
              state.ben += 2;
              saveState();
              updateHUD();
            }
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
            <button id="btn-story-to-map" class="action-btn secondary focusable" style="flex:1;">🗺️ 천하 지도로 가기</button>
            <button id="btn-story-next-ep" class="action-btn primary focusable" style="flex:1;">📜 다음 명장면 보기</button>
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
      if (challengePhase !== 'scenes') {
        challengePhase = 'scenes';
        sceneIdx = totalScenes - 1;
      } else if (sceneIdx > 0) {
        sceneIdx--;
      }
      renderStoryView();
    };

    nextBtn.onclick = () => {
      window.audio.playClick();
      if (challengePhase === 'scenes') {
        if (sceneIdx < totalScenes - 1) {
          sceneIdx++;
        } else {
          challengePhase = 'clue';
        }
        renderStoryView();
      }
    };
  }

  /* ---------- 4. 퀴즈 배틀 & 일기토 엔진 ---------- */
  let battle = null;
  let timerId = null;

  function pickQuiz(preferredCat = null) {
    const cat = preferredCat || state.cat;
    const realCat = cat === 'random'
      ? ['idiom', 'math', 'english', 'trivia', 'nonsense'][Math.floor(Math.random() * 5)]
      : cat;

    if (realCat === 'math') {
      return { ...window.generateMathQuestion(state.diff), cat: 'math' };
    }
    const pool = DATA.quizzes[realCat] || DATA.quizzes.idiom;
    // 현재 난이도와 가장 가까운 문제 우선
    const exact = pool.filter((q) => q.d === state.diff);
    const near = pool.filter((q) => Math.abs(q.d - state.diff) <= 1);
    const list = exact.length ? exact : (near.length ? near : pool);
    const picked = list[Math.floor(Math.random() * list.length)];
    // 보기 섞기
    const indexed = picked.o.map((t, i) => ({ t, ok: i === picked.a }));
    indexed.sort(() => Math.random() - 0.5);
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
    const enemyName = isRegion ? region.enemyName : '천하 도전자 여포';
    const enemyImg = isRegion ? region.enemyImg : 'assets/gen_lubu.jpg';

    battle = {
      mode,
      region,
      ally,
      enemyName,
      enemyImg,
      allyHp: 100,
      enemyHp: 100,
      morale: 50,
      combo: 0,
      hintsLeft: state.unlockedGenerals.includes('zhugeliang') ? 3 : 2,
      round: 0,
      phase: isRegion ? 'gate' : 'quiz', // gate -> siege -> duel
      currentQ: null,
      locked: false,
      duelTactic: null,
      duelOutcome: null, // 'win' | 'draw' | 'lose'
      timeMax: DIFF_LABELS[state.diff].time,
      timeLeft: DIFF_LABELS[state.diff].time,
      answeredAt: 0
    };

    showView('battle');
    updateBattleHUD();
    nextBattleStep();
  }

  function updateBattleHUD() {
    if (!battle) return;
    $('ally-img').src = imgPath(battle.ally.img);
    $('ally-name').textContent = battle.ally.name;
    $('enemy-img').src = imgPath(battle.enemyImg);
    $('enemy-name').textContent = battle.enemyName;
    $('ally-hp-fill').style.width = `${Math.max(0, battle.allyHp)}%`;
    $('enemy-hp-fill').style.width = `${Math.max(0, battle.enemyHp)}%`;
    $('ally-hp-text').textContent = `${Math.max(0, Math.round(battle.allyHp))} / 100`;
    $('enemy-hp-text').textContent = `${Math.max(0, Math.round(battle.enemyHp))} / 100`;
    $('morale-text').textContent = Math.min(100, battle.morale);
    $('hint-count').textContent = battle.hintsLeft;
    $('btn-use-hint').disabled = battle.hintsLeft <= 0 || battle.locked;

    const cb = $('combo-badge');
    if (battle.combo >= 2) {
      cb.textContent = `${battle.combo} 콤보!`;
      cb.classList.remove('hidden');
    } else {
      cb.classList.add('hidden');
    }

    const stagePill = $('battle-stage-pill');
    if (battle.mode === 'region') {
      stagePill.textContent = battle.phase === 'gate'
        ? '1단계 · 성문 열기'
        : (battle.phase === 'duel' ? '3단계 · 일기토(一騎討)' : '2단계 · 공성 퀴즈전');
    } else {
      stagePill.textContent = battle.phase === 'duel' ? '일기토(一騎討)!' : `퀴즈 배틀 · ${battle.round + 1}합`;
    }
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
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
      const pct = Math.max(0, (battle.timeLeft / battle.timeMax) * 100);
      $('battle-timer-fill').style.width = `${pct}%`;
      $('battle-timer-num').textContent = `${Math.ceil(battle.timeLeft)}초`;
    }, 100);
  }

  function nextBattleStep() {
    if (!battle) return;
    if (battle.enemyHp <= 0) {
      finishBattle(true);
      return;
    }
    if (battle.allyHp <= 0) {
      finishBattle(false);
      return;
    }

    battle.locked = false;
    battle.duelTactic = null;
    battle.duelOutcome = null;
    $('quiz-feedback').classList.add('hidden');
    $('quiz-hint-text').classList.add('hidden');

    // 단계 전환
    if (battle.mode === 'region') {
      if (battle.round === 0) battle.phase = 'gate';
      else if (battle.region.hasDuel && battle.enemyHp <= 45) battle.phase = 'duel';
      else battle.phase = 'siege';
    } else {
      battle.phase = (battle.round > 0 && battle.round % 2 === 1) ? 'duel' : 'quiz';
    }

    updateBattleHUD();

    if (battle.phase === 'duel') {
      // 일기토 전술 선택 먼저
      $('duel-tactics').classList.remove('hidden');
      $('quiz-panel').classList.add('hidden');
      stopTimer();
      flashBanner('일기토!');
      window.audio.gong();
      qs('.tactic-btn').forEach((btn) => {
        btn.onclick = () => {
          window.audio.slash();
          const playerT = btn.dataset.tactic;
          const enemyChoices = ['heavy', 'parry', 'special'];
          const enemyT = enemyChoices[Math.floor(Math.random() * 3)];
          const beats = { heavy: 'parry', parry: 'special', special: 'heavy' };
          battle.duelTactic = playerT;
          battle.duelOutcome = playerT === enemyT ? 'draw' : (beats[playerT] === enemyT ? 'win' : 'lose');
          const tName = { heavy: '강공', parry: '흘리기', special: '필살' };
          const msg = battle.duelOutcome === 'win'
            ? `전술 우위! (${tName[playerT]} > ${tName[enemyT]})`
            : battle.duelOutcome === 'draw'
              ? `막상막하! (${tName[playerT]} = ${tName[enemyT]})`
              : `위기! (${tName[playerT]} < ${tName[enemyT]}) 퀴즈로 막아라!`;
          toast(msg);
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
    if (battle.mode === 'region' && battle.phase === 'gate') {
      const gq = battle.region.gateQuestion;
      const indexed = gq.options.map((t, i) => ({ t, ok: i === gq.answer }));
      indexed.sort(() => Math.random() - 0.5);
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

    $('btn-use-hint').disabled = battle.hintsLeft <= 0;
    $('btn-quiz-speak').onclick = () => speakText(q.q, true);
    speakText(q.q, false);
    startTimer();
  }

  function handleAnswer(idx) {
    if (!battle || battle.locked) return;
    battle.locked = true;
    stopTimer();

    const q = battle.currentQ;
    const ok = idx === q.a;
    const optBtns = qs('.opt-btn');
    optBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.a) b.classList.add('correct');
      else if (i === idx && !ok) b.classList.add('wrong');
    });

    const elapsed = (Date.now() - battle.answeredAt) / 1000;
    const allyCard = $('ally-card');
    const enemyCard = $('enemy-card');

    if (ok) {
      window.audio.playCorrect();
      setTimeout(() => window.audio.slash(), 120);
      battle.combo += 1;
      battle.morale = Math.min(100, battle.morale + 14);
      let dmg = 28 + (elapsed < 5 ? 10 : 0) + Math.min(12, battle.combo * 3);
      if (battle.phase === 'duel') {
        if (battle.duelOutcome === 'win') { dmg += 20; flashBanner('치명적 일격!'); }
        else if (battle.duelOutcome === 'draw') { dmg += 8; flashBanner('강력한 반격!'); }
        else { flashBanner('기적의 방어!'); dmg = 18; }
      } else if (battle.combo >= 3) {
        flashBanner('천하무쌍!');
      } else if (battle.phase === 'gate') {
        flashBanner('성문 돌파!');
      }

      battle.enemyHp = Math.max(0, battle.enemyHp - dmg);
      allyCard.classList.remove('lunge-right'); void allyCard.offsetWidth; allyCard.classList.add('lunge-right');
      enemyCard.classList.remove('shake'); void enemyCard.offsetWidth; enemyCard.classList.add('shake');

      state.wis += 1;
      saveState();
      $('fb-title').textContent = `정답! (-${dmg} 피해)`;
      $('fb-title').className = 'fb-title';
    } else {
      window.audio.playWrong();
      battle.combo = 0;
      const dmg = battle.phase === 'duel' && battle.duelOutcome === 'lose' ? 30 : 22;
      battle.allyHp = Math.max(0, battle.allyHp - dmg);
      enemyCard.classList.remove('lunge-left'); void enemyCard.offsetWidth; enemyCard.classList.add('lunge-left');
      allyCard.classList.remove('shake'); void allyCard.offsetWidth; allyCard.classList.add('shake');

      $('fb-title').textContent = idx === -1 ? `시간 초과! (-${dmg})` : `아쉽습니다! (-${dmg})`;
      $('fb-title').className = 'fb-title bad';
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
      let rewardLines = [];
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
        // 장수 해금 체크
        DATA.generals.forEach((g) => {
          if (g.unlockAt === r.id && !state.unlockedGenerals.includes(g.id)) {
            state.unlockedGenerals.push(g.id);
            rewardLines.push(`🎉 신규 장수 [${g.name}] 합류!`);
          }
        });
      } else {
        $('res-title').textContent = '퀴즈 · 일기토 대승리!';
        $('res-desc').textContent = `${battle.ally.name}의 지혜와 용기로 승리를 거두었습니다.`;
        state.wis += 3;
        state.ben += 2;
        rewardLines.push('지(智) +3 · 인(仁) +2');
      }
      saveState();
      updateHUD();
      $('res-reward').textContent = rewardLines.join('  |  ') || '명예 상승!';
      $('btn-res-retry').textContent = '다음 전장 도전';
      $('btn-res-retry').onclick = () => {
        modal.classList.add('hidden');
        if (battle.mode === 'region') {
          const next = DATA.regions.find((x) => !state.conquered.includes(x.id));
          if (next) state.selectedRegionId = next.id;
          showView('map');
        } else {
          startBattle({ mode: 'quick' });
        }
      };
    } else {
      window.audio.playWrong();
      $('res-icon').textContent = '🔥';
      $('res-title').textContent = '아쉬운 후퇴…';
      $('res-desc').textContent = '영웅은 실패 속에서도 배웁니다. 난이도를 낮추거나 제갈량의 힌트를 활용해 다시 도전해 보세요!';
      $('res-reward').textContent = '재도전 시 체력이 모두 회복됩니다.';
      $('btn-res-retry').textContent = '다시 도전하기';
      $('btn-res-retry').onclick = () => {
        modal.classList.add('hidden');
        startBattle({ mode: battle.mode, region: battle.region });
      };
    }

    $('btn-res-map').onclick = () => {
      modal.classList.add('hidden');
      showView('map');
    };
  }

  /* ---------- 5. 장수 열전 ---------- */
  function renderGenerals() {
    const grid = $('generals-grid');
    grid.innerHTML = '';
    DATA.generals.forEach((g) => {
      const unlocked = state.unlockedGenerals.includes(g.id);
      const isActive = state.activeGeneralId === g.id;
      const card = document.createElement('button');
      card.className = `gen-card focusable ${unlocked ? '' : 'locked'} ${isActive ? 'active-gen' : ''}`;
      card.innerHTML = `
        ${isActive ? '<span class="active-ribbon">출진 중</span>' : ''}
        <img src="${imgPath(g.img)}" alt="${g.name}" />
        <div class="gen-card-body">
          <div class="gen-card-top">
            <strong>${g.name}</strong>
            <span class="rarity-tag">${g.rarity}</span>
          </div>
          <small>${g.factionLabel} · ${g.role}</small>
          <small style="color:${unlocked ? '#f4d68c' : '#aaa'};margin-top:4px;">
            ${unlocked ? g.skillName : '해당 거점 점령 시 합류'}
          </small>
        </div>
      `;
      card.onclick = () => {
        window.audio.playClick();
        openGeneralModal(g, unlocked);
      };
      grid.appendChild(card);
    });
  }

  function openGeneralModal(g, unlocked) {
    $('mg-title').textContent = `${g.name} · ${g.courtesy}`;
    $('mg-img').src = imgPath(g.img);
    const fEl = $('mg-faction');
    fEl.className = `faction-tag ${g.faction}`;
    fEl.textContent = g.factionLabel;
    $('mg-rarity').textContent = g.rarity;
    $('mg-synergy').textContent = g.synergy;
    $('mg-quote').textContent = g.quote;
    $('mg-lore').textContent = g.lore;
    $('mg-skill-name').textContent = `고유 책략: ${g.skillName}`;
    $('mg-skill-desc').textContent = g.skillDesc;
    $('mg-stats').innerHTML = `
      <div class="mg-stat-item"><small>무력</small><strong>${g.stats.atk}</strong></div>
      <div class="mg-stat-item"><small>지력</small><strong>${g.stats.wis}</strong></div>
      <div class="mg-stat-item"><small>체력</small><strong>${g.stats.hp}</strong></div>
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

  /* ---------- 6. 사자성어 도감 ---------- */
  function renderIdioms() {
    const grid = $('idioms-grid');
    grid.innerHTML = '';
    DATA.idioms.forEach((it) => {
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
        <div class="idiom-card-footer">
          <p class="ic-ex">예) “${it.example}”</p>
          <button class="tts-mini-btn focusable" type="button">🔊 듣기</button>
        </div>
      `;
      card.querySelector('.tts-mini-btn').onclick = () => {
        speakText(`${it.kor}. ${it.literal}. ${it.meaning}. 유래: ${it.origin}`, true);
      };
      grid.appendChild(card);
    });
  }

  /* ---------- 설정 모달 ---------- */
  function openSettings() {
    window.audio.playClick();
    qs('#diff-grid .pick-btn').forEach((b) => {
      b.classList.toggle('active', Number(b.dataset.diff) === state.diff);
    });
    qs('#cat-grid .pick-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.cat === state.cat);
    });
    qs('#art-grid .pick-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.art === state.artStyle);
    });
    qs('#tts-grid .pick-btn').forEach((b) => {
      b.classList.toggle('active', (b.dataset.tts === 'on') === Boolean(state.ttsAuto));
    });
    $('modal-settings').classList.remove('hidden');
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

  qs('#tts-grid .pick-btn').forEach((b) => {
    b.onclick = () => {
      window.audio.playClick();
      state.ttsAuto = b.dataset.tts === 'on';
      qs('#tts-grid .pick-btn').forEach((x) => x.classList.toggle('active', x === b));
      if (state.ttsAuto) speakText('자동 음성 읽기가 켜졌습니다.', true);
      else stopSpeak();
    };
  });

  $('btn-apply-settings').onclick = () => {
    window.audio.playClick();
    saveState();
    applyArtStyle();
    updateHUD();
    $('modal-settings').classList.add('hidden');
    toast(`적용: ${DIFF_LABELS[state.diff].short} / ${CAT_LABELS[state.cat]} / ${state.artStyle === 'webtoon' ? '웹툰' : '수묵'}`);
  };
  $('btn-close-settings').onclick = () => $('modal-settings').classList.add('hidden');
  $('btn-reset-save').onclick = () => {
    localStorage.removeItem(SAVE_KEY);
    state = { ...DEFAULT_STATE };
    saveState();
    applyArtStyle();
    updateHUD();
    $('modal-settings').classList.add('hidden');
    toast('진행도가 초기화되었습니다.');
    showView('lobby');
  };

  /* ---------- 기본 이벤트 바인딩 ---------- */
  $('btn-home').onclick = () => { window.audio.playClick(); showView('lobby'); };
  $('btn-settings').onclick = openSettings;
  $('btn-lobby-config').onclick = openSettings;
  $('btn-sound').onclick = () => { window.audio.toggle(); updateHUD(); };
  $('btn-lobby-sound').onclick = () => { window.audio.toggle(); updateHUD(); };
  $('btn-close-gen').onclick = () => $('modal-general').classList.add('hidden');

  qs('.menu-card').forEach((btn) => {
    btn.onclick = () => {
      window.audio.ensure();
      window.audio.playClick();
      const nav = btn.dataset.nav;
      if (nav === 'quickbattle') startBattle({ mode: 'quick' });
      else showView(nav);
    };
  });

  $('btn-next-q').onclick = () => {
    window.audio.playClick();
    nextBattleStep();
  };

  $('btn-use-hint').onclick = () => {
    if (!battle || battle.locked || battle.hintsLeft <= 0 || !battle.currentQ) return;
    window.audio.playClick();
    battle.hintsLeft -= 1;
    $('quiz-hint-text').textContent = `🪭 제갈량의 조언: ${battle.currentQ.h}`;
    $('quiz-hint-text').classList.remove('hidden');
    // 오답 보기 2개 제거
    const wrongBtns = qs('.opt-btn').filter((_, i) => i !== battle.currentQ.a);
    wrongBtns.sort(() => Math.random() - 0.5).slice(0, 2).forEach((b) => b.classList.add('eliminated'));
    updateBattleHUD();
  };

  $('btn-switch-hero').onclick = () => {
    if (!battle) return;
    window.audio.playClick();
    const ids = state.unlockedGenerals;
    const nextIdx = (ids.indexOf(state.activeGeneralId) + 1) % ids.length;
    state.activeGeneralId = ids[nextIdx];
    battle.ally = getGeneral(state.activeGeneralId);
    saveState();
    updateBattleHUD();
    toast(`장수 교체! ${battle.ally.name} 출진!`);
  };

  /* ---------- 스탠바이미 매직 리모컨 / 키보드 지원 ---------- */
  document.addEventListener('keydown', (e) => {
    const code = e.keyCode || e.which;
    // Back (461 = LG webOS 리모컨 뒤로가기) / Escape
    if (code === 461 || e.key === 'Escape') {
      const openModal = document.querySelector('.modal:not(.hidden)');
      if (openModal) {
        openModal.classList.add('hidden');
      } else if (state.view !== 'lobby') {
        showView('lobby');
      }
      e.preventDefault();
      return;
    }

    // 전투 중 숫자키 1~4 즉시 정답 선택
    if (state.view === 'battle' && ['1', '2', '3', '4'].includes(e.key)) {
      const btn = qs('.opt-btn')[Number(e.key) - 1];
      if (btn && !btn.disabled && !btn.classList.contains('eliminated')) btn.click();
    }

    // Enter로 다음 문제 빠르게 넘기기
    if (state.view === 'battle' && e.key === 'Enter' && !$('quiz-feedback').classList.contains('hidden')) {
      $('btn-next-q').click();
    }
  });

  /* ---------- 첫 사용자 상호작용 시 BGM 자동 재생 시작 ---------- */
  document.addEventListener('pointerdown', function unlockAudio() {
    window.audio.ensure();
    if (!window.audio.bgmPlaying) window.audio.startBGM(state.view === 'battle' ? 'battle' : 'lobby');
    document.removeEventListener('pointerdown', unlockAudio);
  }, { once: true });

  /* ---------- 초기화 ---------- */
  updateHUD();
  showView('lobby');
})();
