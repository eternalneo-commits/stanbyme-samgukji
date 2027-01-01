/* =====================================================================
 * 삼국지: 지혜의 서(書) — 제1장 「도원결의」 플레이어블 RPG 시나리오
 * Phase 1 검증용:
 *  - 주인공: 서생(플레이어 이름) + 책령 '글방울'
 *  - 선택 1·2·3: 지/인/무 +3, 즉각 대사 반응, choiceFlags 영구 저장, 전투 효과 반영
 *  - 3단계 고정 체력 전투 (성문 200 / 공성 260 / 일기토 340)
 *    · 공성: 3문제마다 '검은 부적'으로 보기 1개를 2초 가림
 *    · 일기토: 체력 절반에서 장비 → 관우 교대 연출
 *    · 실패 시 해당 단계만 재도전 + 오답 노트 자동 저장
 *  - 보상: 선봉 100% / 파티 70% EXP → 첫 클리어 교위(Lv.4) 승급, 쌍고검, 금화 100, 제련석 1
 * ===================================================================== */

(function () {
  const CH1_QUIZZES = [
    { cat: 'math', q: '상인 장세평이 준 말 50필 중 28필을 의용군에게 나눠 주면 몇 필이 남을까?', o: ['22필', '20필', '24필', '18필'], a: 0, e: '50 - 28 = 22필입니다. 장부를 꼼꼼히 적으면 실수가 없어요!' },
    { cat: 'math', q: '의용군 500명을 25명씩 한 조로 나누면 모두 몇 조가 될까?', o: ['20조', '15조', '25조', '18조'], a: 0, e: '500 ÷ 25 = 20조입니다!' },
    { cat: 'idiom', q: '유비·관우·장비처럼 한마음 한 몸처럼 굳게 뭉친다는 사자성어는?', o: ['일심동체', '작심삼일', '동문서답', '설상가상'], a: 0, e: '일심동체(一心同體): 한마음 한 몸처럼 뭉친다는 뜻입니다.' },
    { cat: 'idiom', q: '미리 준비해 두면 어려운 일이 와도 걱정이 없다는 사자성어는?', o: ['유비무환', '오리무중', '자업자득', '백발백중'], a: 0, e: '유비무환(有備無患): 미리 대비하는 지혜를 말합니다.' },
    { cat: 'english', q: '세 형제가 맹세한 복숭아밭의 ‘복숭아’는 영어로 무엇일까?', o: ['peach', 'apple', 'grape', 'orange'], a: 0, e: 'peach = 복숭아! 도원결의는 Peach Garden Oath라고도 해요.' },
    { cat: 'idiom', q: '복숭아밭에서 의형제를 맺고 뜻을 같이했다는 사자성어는?', o: ['도원결의', '삼고초려', '계륵', '괄목상대'], a: 0, e: '도원결의(桃園結義)는 제1장의 상징 사자성어입니다.' },
    { cat: 'trivia', q: '도원결의에서 셋 중 맏형이며 돗자리를 팔던 인물은?', o: ['유비', '관우', '장비', '정원지'], a: 0, e: '유비는 따뜻한 마음으로 백성을 아낀 맏형입니다.' },
    { cat: 'english', q: '“함께 힘을 합치는 친구”를 뜻하는 영어 단어는?', o: ['friend', 'winter', 'castle', 'sword'], a: 0, e: 'friend = 친구, friendship = 우정!' },
    { cat: 'math', q: '주막에서 밥값으로 12냥씩 4그릇을 냈다. 모두 몇 냥일까?', o: ['48냥', '44냥', '52냥', '36냥'], a: 0, e: '12 × 4 = 48냥입니다.' },
    { cat: 'idiom', q: '혼자서 백 명을 맞설 만큼 용맹하다는 뜻의 사자성어는?', o: ['일당백', '과유불급', '새옹지마', '조삼모사'], a: 0, e: '일당백(一當百): 관우와 장비의 용맹을 떠올려 보세요!' },
    { cat: 'idiom', q: '어려운 일과 기쁜 일을 서로 나누며 함께 지낸다는 말은?', o: ['동고동락', '등하불명', '풍전등화', '소탐대실'], a: 0, e: '동고동락(同苦同樂): 세 형제의 평생 약속입니다.' },
    { cat: 'english', q: '용감한 무사(관우·장비)를 설명하는 영어 단어는?', o: ['brave', 'sleepy', 'quiet', 'cold'], a: 0, e: 'brave = 용감한!' }
  ];

  const STAGE_DEFS = [
    {
      key: 'gate',
      label: '1단계 · 성문 (황건 목책)',
      enemyName: '황건 목책',
      enemyImg: 'assets/gen_zhangfei.jpg',
      enemyMaxHp: 200,
      wrongPct: 0.10,
      pattern: '연습 단계 · 검은 부적 없음'
    },
    {
      key: 'siege',
      label: '2단계 · 공성 (황건 본진)',
      enemyName: '황건 본진',
      enemyImg: 'assets/gen_lubu.jpg',
      enemyMaxHp: 260,
      wrongPct: 0.15,
      pattern: '3문제마다 검은 부적이 보기 1개를 2초 가림!'
    },
    {
      key: 'duel',
      label: '3단계 · 일기토 (등무 → 정원지)',
      enemyName: '부장 등무',
      enemyImg: 'assets/gen_lubu.jpg',
      enemyMaxHp: 340,
      wrongPct: 0.20,
      pattern: '체력 절반에서 장비 → 관우 교대 연출!'
    }
  ];

  const SCENES = [
    {
      id: 's1',
      title: '장면 1. 글자가 사라진 방문',
      bg: 'assets/bg_main.jpg',
      lines: [
        { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '장터', text: '황건적의 검은 부적 때문에 「지혜의 서」에서 글자가 사라졌습니다. 사람들은 방문도 읽지 못하고 셈도 하지 못합니다.' },
        { speaker: '글방울 (책령)', img: 'assets/npc_geulbangul.jpg', badge: '책령', text: '큰일이야! 글자가 또 도망갔어. 문제를 맞히면 글자가 되살아나고, 그 빛이 부적을 깨뜨릴 거야. 네가 도와줘!' }
      ],
      tutorialQuiz: {
        q: '[튜토리얼] 글자를 되살리세요! “백성을 괴롭히는 황건적을 막기 위해 스스로 모인 군대”는?',
        o: ['의용군', '유람선', '시장', '주막'],
        a: 0,
        afterText: '✨ 글자가 황금빛으로 떠올랐습니다! “황건적을 막을 의용군을 모집함.”',
        afterLines: [
          { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '긴 한숨', text: '나라가 어지러운데… 돗자리 장수인 내가 무엇을 할 수 있을까.' },
          { speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '호탕함', text: '사내가 나서지는 않고 한숨만 쉬오! 이리 오시오, 주막으로 갑시다!' }
        ]
      }
    },
    {
      id: 's2',
      title: '장면 2. 주막의 긴 수염',
      bg: 'assets/bg_main.jpg',
      lines: [
        { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '주막', text: '장비가 유비와 서생을 주막으로 데려갑니다. 문이 열리며 긴 수염의 무사, 관우가 들어섭니다.' },
        { speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '묵직함', text: '주인장, 밥 한 그릇 빨리 주시오. 의용군에 가는 길이오.' },
        { speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '도전', text: '오, 힘 좀 쓰게 생겼는데? 나랑 팔씨름 한판 합시다!' }
      ],
      choice: {
        id: 'ch1_tavern',
        prompt: '선택 1. 두 사람이 탁자를 사이에 두고 노려봅니다. 서생의 한마디는?',
        options: [
          { key: 'riddle', label: '“팔씨름 전에 수수께끼로 겨뤄요.”', trait: 'wis', delta: 3, traitLabel: '지 +3', replySpeaker: '관우', replyImg: 'assets/gen_guanyu.jpg', reply: '하하… 장수 둘이 수수께끼라. 재미있군. (장비가 머리를 긁적이며 끙끙대고, 관우가 처음으로 미소 짓습니다.)' },
          { key: 'meal', label: '“먼저 같이 밥부터 먹어요.”', trait: 'ben', delta: 3, traitLabel: '인 +3', replySpeaker: '관우', replyImg: 'assets/gen_guanyu.jpg', reply: '고맙소, 작은 서생. 사실 나는 억울한 일을 겪고 고향을 떠나왔소… (관우가 처음으로 속마음을 털어놓습니다.)' },
          { key: 'arm', label: '“좋아요, 제가 심판 볼게요!”', trait: 'might', delta: 3, traitLabel: '무 +3', replySpeaker: '장비', replyImg: 'assets/gen_zhangfei.jpg', reply: '와하하! 콰앙— 탁자가 두 동강 났다! 둘 다 힘이 장사구먼! 서로를 인정했다!' }
        ]
      }
    },
    {
      id: 's3',
      title: '장면 3. 의용군의 살림',
      bg: 'assets/bg_main.jpg',
      lines: [
        { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '탁현 광장', text: '장정들이 모였지만 말도 무기도 모자랍니다. 그때 상인 장세평이 말 50필을 끌고 나타납니다.' },
        { speaker: '장세평', img: 'assets/card_zhangshiping.jpg', badge: '상인', text: '이 말을 드리면, 여러분은 무엇을 지키겠소?' }
      ],
      choice: {
        id: 'ch1_merchant',
        prompt: '선택 2. 서생이 일행을 대신해 대답합니다.',
        options: [
          { key: 'ledger', label: '“장부를 만들어 한 필도 헛되이 쓰지 않겠어요.”', trait: 'wis', delta: 3, traitLabel: '지 +3', replySpeaker: '장세평', replyImg: 'assets/gen_caocao.jpg', reply: '허허, 어린 책사가 똑부러지는구나! 이 철(鐵)까지 보태 주마. 좋은 무기를 만들어라!' },
          { key: 'village', label: '“마을 사람들이 안심하고 자게 하겠어요.”', trait: 'ben', delta: 3, traitLabel: '인 +3', replySpeaker: '유비', replyImg: 'assets/gen_liubei.jpg', reply: '바로 그 말이오! (이야기를 들은 마을 사람들이 주먹밥을 한 가득 싸 들고 찾아옵니다.)' },
          { key: 'vanguard', label: '“맨 앞에서 달려 적을 물리치겠어요.”', trait: 'might', delta: 3, traitLabel: '무 +3', replySpeaker: '장비', replyImg: 'assets/gen_zhangfei.jpg', reply: '옳거니! 내가 선봉 깃발을 멋지게 만들어 주마! 펄럭펄럭!' }
        ]
      }
    },
    {
      id: 's4',
      title: '장면 4. 복숭아밭의 맹세',
      bg: 'assets/bg_main.jpg',
      lines: [
        { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '복숭아밭', text: '장비의 집 뒤뜰. 따뜻한 바람을 타고 복숭아꽃이 눈처럼 흩날립니다.' },
        { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '맹세', text: '성은 달라도 오늘부터 우리는 형제요.' },
        { speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '의리', text: '어려울 때 등을 돌리지 않겠소.' },
        { speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '호탕함', text: '한날한시에 태어나진 못했어도, 끝까지 함께합시다!' },
        { speaker: '글방울 (책령)', img: 'assets/npc_geulbangul.jpg', badge: '인연 발동!', text: '지혜의 서가 빛나! 세 사람의 이름이 새겨지고 있어. 인연 「도원결의」 발동, 3인 파티가 열렸어!' }
      ],
      unlockBond: true
    },
    {
      id: 's5',
      title: '장면 5. 황건적이 온다',
      bg: 'assets/bg_battle.jpg',
      lines: [
        { speaker: '정원지 (황건적)', img: 'assets/npc_yellow_turban.jpg', badge: '거만함', text: '글도 못 읽는 것들이 감히 길을 막느냐! 검은 부적의 맛을 보여 주마!' }
      ],
      choice: {
        id: 'ch1_tactic',
        prompt: '선택 3. 첫 전투의 작전을 정합니다. (이번 전투에 바로 적용!)',
        options: [
          { key: 'gorge', label: '“좁은 골짜기로 끌어들여요.”', trait: 'wis', delta: 3, traitLabel: '지 +3 · 성문 적 HP -15%', replySpeaker: '글방울 (책령)', replyImg: 'assets/gen_zhugeliang.jpg', reply: '좋은 작전이야! 적들이 골짜기에 갇혀 성문 체력이 15% 줄어든 채로 시작해!' },
          { key: 'refuge', label: '“피난 길부터 지켜요.”', trait: 'ben', delta: 3, traitLabel: '인 +3 · 아군 HP +15%', replySpeaker: '유비', replyImg: 'assets/gen_liubei.jpg', reply: '백성들이 무사하니 모두가 힘이 솟는구나! 아군 최대 체력이 15% 올랐네!' },
          { key: 'charge', label: '“기세를 몰아 정면 돌파!”', trait: 'might', delta: 3, traitLabel: '무 +3 · 필살기 기력 50%', replySpeaker: '장비', replyImg: 'assets/gen_zhangfei.jpg', reply: '좋아! 시작부터 기력 50% 가득 채워서 달리자!' }
        ]
      }
    }
  ];

  const ENDING_LINES = [
    { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '빛의 귀환', text: '검은 부적이 재가 되어 흩어지고, 황금빛 책장 한 장이 하늘에서 내려옵니다.' },
    { speaker: '글방울 (책령)', img: 'assets/npc_geulbangul.jpg', badge: '기쁨', text: '첫 장을 찾았어! 그런데… 나머지 책장은 낙양 쪽으로 날아갔어.' },
    { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '다음 여정', text: '가세. 글을 잃은 이들이 거기에도 있을 테니. 다음 장 「호뢰관」에서 다시 만나자!' }
  ];

  let api = null;
  let ch = null;

  const $ = (id) => document.getElementById(id);

  function rankOf(lv) {
    if (lv >= 15) return '승상/무신';
    if (lv >= 11) return '대장군';
    if (lv >= 7) return '편장군';
    if (lv >= 4) return '교위';
    return '의용병';
  }

  function applyExp(user, gid, amount) {
    if (!user.generals) user.generals = {};
    if (!user.generals[gid]) user.generals[gid] = { lv: 1, exp: 0, rank: '의용병' };
    const g = user.generals[gid];
    const oldLv = g.lv;
    g.exp += amount;
    while (g.lv < 20) {
      const need = 80 + (g.lv - 1) * 45;
      if (g.exp >= need) {
        g.exp -= need;
        g.lv += 1;
        g.rank = rankOf(g.lv);
      } else break;
    }
    return { gid, oldLv, newLv: g.lv, rank: g.rank, gained: amount };
  }

  function pickCh1Quiz() {
    const pool = CH1_QUIZZES.filter((q) => !ch.usedQ.has(q.q));
    if (pool.length === 0) ch.usedQ.clear();
    const list = pool.length ? pool : CH1_QUIZZES;
    const raw = list[Math.floor(Math.random() * list.length)];
    ch.usedQ.add(raw.q);
    const indexed = raw.o.map((t, i) => ({ t, ok: i === raw.a })).sort(() => Math.random() - 0.5);
    return {
      cat: raw.cat,
      q: raw.q,
      o: indexed.map((x) => x.t),
      a: indexed.findIndex((x) => x.ok),
      e: raw.e
    };
  }

  function openChapter1(bridge) {
    api = bridge;
    ch = {
      mode: 'scene', // 'scene' | 'tutorial' | 'reply' | 'battle' | 'ending' | 'reward'
      sceneIdx: 0,
      lineIdx: 0,
      replyObj: null,
      choices: {},
      traits: { wis: 0, ben: 0, might: 0 },
      stageIdx: 0,
      allyMaxHp: 120,
      allyHp: 120,
      enemyMaxHp: 200,
      enemyHp: 200,
      energy: 0,
      heroName: '유비',
      heroImg: 'assets/gen_liubei.jpg',
      swappedToGuan: false,
      qCountInStage: 0,
      correctTotal: 0,
      firstCorrectShown: false,
      usedQ: new Set(),
      locked: false,
      currentQ: null,
      talismanTimer: null
    };
    const root = $('view-ch1');
    if (root) root.classList.add('active');
    api.onEnterCh1();
    render();
  }

  function closeChapter1() {
    if (ch && ch.talismanTimer) clearTimeout(ch.talismanTimer);
    ch = null;
    const root = $('view-ch1');
    if (root) root.classList.remove('active');
  }

  function startStage(idx) {
    const def = STAGE_DEFS[idx];
    const tac = ch.choices.ch1_tactic;
    ch.stageIdx = idx;
    ch.mode = 'battle';
    ch.allyMaxHp = tac === 'refuge' ? 138 : 120;
    ch.allyHp = ch.allyMaxHp;
    ch.enemyMaxHp = (idx === 0 && tac === 'gorge') ? Math.round(def.enemyMaxHp * 0.85) : def.enemyMaxHp;
    ch.enemyHp = ch.enemyMaxHp;
    ch.energy = (idx === 0 && tac === 'charge') ? 50 : Math.min(100, ch.energy);
    ch.qCountInStage = 0;
    ch.swappedToGuan = false;
    ch.heroName = idx === 2 ? '장비' : (idx === 1 ? '관우' : '유비');
    ch.heroImg = idx === 2 ? 'assets/gen_zhangfei.jpg' : (idx === 1 ? 'assets/gen_guanyu.jpg' : 'assets/gen_liubei.jpg');
    ch.currentQ = pickCh1Quiz();
    ch.locked = false;
    ch.stageMsg = idx === 0 && tac === 'gorge' ? '좁은 골짜기 작전 발동! 목책 체력 15% 감소!' : (idx === 0 && tac === 'refuge' ? '피난 길 수호! 아군 체력 +15%!' : (idx === 0 && tac === 'charge' ? '정면 돌파! 기력 50% 시작!' : ''));
    render();
  }

  function render() {
    const host = $('ch1-content');
    if (!host || !ch) return;
    const imgP = (p) => (api && api.imgPath ? api.imgPath(p) : p);
    const playerName = (api && api.getPlayerName ? api.getPlayerName() : '서생');

    if (ch.mode === 'scene') {
      const sc = SCENES[ch.sceneIdx];
      const atChoice = ch.lineIdx >= sc.lines.length;
      if (!atChoice) {
        const ln = sc.lines[ch.lineIdx];
        host.innerHTML = `
          <div class="ch1-bg" style="background-image:url('${imgP(sc.bg)}')"></div>
          <div class="ch1-overlay"></div>
          <div class="ch1-card">
            <div class="ch1-top"><span class="ch1-tag">제1장 · 도원결의</span><span class="ch1-sub">${sc.title} (${ch.lineIdx + 1}/${sc.lines.length})</span></div>
            <div class="ch1-dialog">
              <img class="ch1-portrait" src="${imgP(ln.img)}" alt="${ln.speaker}" />
              <div class="ch1-text-box">
                <div class="ch1-badge">${ln.badge}</div>
                <h2>${ln.speaker === '해설' ? `${playerName}의 기록` : ln.speaker}</h2>
                <p>${ln.text}</p>
                <div class="ch1-actions">
                  <button id="ch1-next-line" class="action-btn primary focusable">다음 ▶</button>
                </div>
              </div>
            </div>
          </div>
        `;
        $('ch1-next-line').onclick = () => {
          window.audio.playClick();
          if (ch.lineIdx < sc.lines.length - 1) {
            ch.lineIdx += 1;
            render();
          } else if (sc.tutorialQuiz) {
            ch.mode = 'tutorial';
            render();
          } else if (sc.choice) {
            ch.lineIdx = sc.lines.length;
            render();
          } else if (ch.sceneIdx < SCENES.length - 1) {
            if (sc.unlockBond && api) api.toast('🎉 인연 [도원결의] 발동! 3인 파티 개방!');
            ch.sceneIdx += 1;
            ch.lineIdx = 0;
            render();
          } else {
            startStage(0);
          }
        };
      } else if (sc.choice) {
        host.innerHTML = `
          <div class="ch1-bg" style="background-image:url('${imgP(sc.bg)}')"></div>
          <div class="ch1-overlay"></div>
          <div class="ch1-card">
            <div class="ch1-top"><span class="ch1-tag">서생(${playerName})의 선택</span><span class="ch1-sub">${sc.title}</span></div>
            <h2 class="ch1-choice-prompt">${sc.choice.prompt}</h2>
            <div class="ch1-choice-list">
              ${sc.choice.options.map((op, i) => `
                <button class="ch1-choice-btn focusable" data-i="${i}">
                  <strong>${op.label}</strong>
                  <span>${op.traitLabel}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `;
        host.querySelectorAll('.ch1-choice-btn').forEach((btn) => {
          btn.onclick = () => {
            window.audio.playCorrect();
            const op = sc.choice.options[Number(btn.dataset.i)];
            ch.choices[sc.choice.id] = op.key;
            ch.traits[op.trait] += op.delta;
            ch.replyObj = op;
            ch.mode = 'reply';
            render();
          };
        });
      }
      return;
    }

    if (ch.mode === 'tutorial') {
      const tq = SCENES[0].tutorialQuiz;
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_main.jpg')}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card">
          <div class="ch1-top"><span class="ch1-tag">글방울 튜토리얼</span><span class="ch1-sub">글자를 되살려라!</span></div>
          <h2 class="ch1-choice-prompt">${tq.q}</h2>
          <div class="ch1-opts">
            ${tq.o.map((txt, i) => `<button class="opt-btn focusable" data-i="${i}"><span class="opt-num">${i + 1}</span><span>${txt}</span></button>`).join('')}
          </div>
          <div id="ch1-tut-fb" class="ch1-fb hidden"></div>
        </div>
      `;
      host.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          const i = Number(btn.dataset.i);
          if (i === tq.a) {
            window.audio.playVictory();
            btn.classList.add('correct');
            const fb = $('ch1-tut-fb');
            fb.classList.remove('hidden');
            fb.innerHTML = `<strong>${tq.afterText}</strong><p>유비: “나라가 어지러운데 돗자리 장수인 내가 무엇을 할 수 있을까…” / 장비: “주막으로 갑시다!”</p><button id="ch1-tut-go" class="action-btn primary focusable">장면 2로 ▶</button>`;
            $('ch1-tut-go').onclick = () => {
              ch.sceneIdx = 1;
              ch.lineIdx = 0;
              ch.mode = 'scene';
              render();
            };
          } else {
            window.audio.playWrong();
            btn.classList.add('wrong');
            if (api) api.toast('글방울: 괜찮아! 다시 한 번 골라 봐!');
          }
        };
      });
      return;
    }

    if (ch.mode === 'reply' && ch.replyObj) {
      const sc = SCENES[ch.sceneIdx];
      const op = ch.replyObj;
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP(sc.bg)}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card">
          <div class="ch1-top"><span class="ch1-tag">선택의 결과 · ${op.traitLabel}</span><span class="ch1-sub">이 선택은 이후 장에서 다시 돌아옵니다!</span></div>
          <div class="ch1-dialog">
            <img class="ch1-portrait" src="${imgP(op.replyImg)}" alt="${op.replySpeaker}" />
            <div class="ch1-text-box">
              <div class="ch1-badge">${op.traitLabel}</div>
              <h2>${op.replySpeaker}</h2>
              <p>${op.reply}</p>
              <div class="ch1-actions">
                <button id="ch1-reply-next" class="action-btn primary focusable">${ch.sceneIdx < SCENES.length - 1 ? '다음 장면 ▶' : '황건적과 전투 시작! ⚔️'}</button>
              </div>
            </div>
          </div>
        </div>
      `;
      $('ch1-reply-next').onclick = () => {
        window.audio.playClick();
        if (ch.sceneIdx < SCENES.length - 1) {
          ch.sceneIdx += 1;
          ch.lineIdx = 0;
          ch.mode = 'scene';
          render();
        } else {
          startStage(0);
        }
      };
      return;
    }

    if (ch.mode === 'battle') {
      const def = STAGE_DEFS[ch.stageIdx];
      const aPct = Math.max(0, (ch.allyHp / ch.allyMaxHp) * 100);
      const ePct = Math.max(0, (ch.enemyHp / ch.enemyMaxHp) * 100);
      const q = ch.currentQ;
      const enemyTitle = (ch.stageIdx === 2 && ch.swappedToGuan) ? '대장 정원지' : def.enemyName;
      const talismanActive = ch.stageIdx === 1 && ch.qCountInStage > 0 && ch.qCountInStage % 3 === 0;
      const hideIdx = talismanActive ? ((q.a + 1) % 4) : -1;

      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_battle.jpg')}')"></div>
        <div class="ch1-overlay dark"></div>
        <div class="ch1-battle-wrap">
          <div class="ch1-top">
            <span class="ch1-tag">${def.label}</span>
            <span class="ch1-sub">${def.pattern}</span>
          </div>
          ${ch.stageMsg ? `<div class="ch1-notice">${ch.stageMsg}</div>` : ''}
          <div class="ch1-arena">
            <div class="ch1-unit ally" id="ch1-ally-unit">
              <img src="${imgP(ch.heroImg)}" alt="${ch.heroName}" />
              <div>
                <strong>${ch.heroName}</strong>
                <div class="hp-bar"><div class="hp-fill ally-fill" style="width:${aPct}%"></div></div>
                <small>HP ${Math.round(ch.allyHp)} / ${ch.allyMaxHp} · 기력 ${ch.energy}%</small>
              </div>
            </div>
            <button id="ch1-ult-btn" class="ch1-ult-btn focusable" ${ch.energy >= 100 && !ch.locked ? '' : 'disabled'}>
              🔥 필살기<br /><small>${ch.energy >= 100 ? '발동!' : `${ch.energy}%`}</small>
            </button>
            <div class="ch1-unit enemy" id="ch1-enemy-unit">
              <div>
                <strong>${enemyTitle}</strong>
                <div class="hp-bar"><div class="hp-fill enemy-fill" style="width:${ePct}%"></div></div>
                <small>HP ${Math.round(ch.enemyHp)} / ${ch.enemyMaxHp}</small>
              </div>
              <img src="${imgP(def.enemyImg)}" alt="${enemyTitle}" />
            </div>
          </div>
          <div class="ch1-quiz-card">
            <div class="ch1-q-cat">${q.cat.toUpperCase()} · ${talismanActive ? '⚠️ 검은 부적 발동 (2초 후 공개!)' : '문제를 맞혀 부적을 깨세요!'}</div>
            <h3>${q.q}</h3>
            <div class="ch1-opts">
              ${q.o.map((t, i) => `<button class="opt-btn focusable ${i === hideIdx ? 'talisman-hide' : ''}" data-i="${i}"><span class="opt-num">${i + 1}</span><span>${i === hideIdx ? '검은 부적 가림' : t}</span></button>`).join('')}
            </div>
            <div id="ch1-b-fb" class="ch1-fb hidden"></div>
          </div>
        </div>
      `;

      if (talismanActive && hideIdx >= 0) {
        if (ch.talismanTimer) clearTimeout(ch.talismanTimer);
        ch.talismanTimer = setTimeout(() => {
          const btn = host.querySelector(`.opt-btn[data-i="${hideIdx}"]`);
          if (btn) {
            btn.classList.remove('talisman-hide');
            btn.innerHTML = `<span class="opt-num">${hideIdx + 1}</span><span>${q.o[hideIdx]}</span>`;
          }
        }, 2000);
      }

      const ultBtn = $('ch1-ult-btn');
      if (ultBtn) {
        ultBtn.onclick = () => {
          if (ch.locked || ch.energy < 100) return;
          ch.energy = 0;
          window.audio.gong();
          const dmg = 95;
          ch.enemyHp = Math.max(0, ch.enemyHp - dmg);
          ch.stageMsg = '장비: “형님들, 비키시오!” 🔥 필살기 -95!';
          afterDamage();
        };
      }

      function afterDamage() {
        // 일기토 절반에서 장비 → 관우 교대 연출
        if (ch.stageIdx === 2 && !ch.swappedToGuan && ch.enemyHp <= ch.enemyMaxHp / 2 && ch.enemyHp > 0) {
          ch.swappedToGuan = true;
          ch.heroName = '관우';
          ch.heroImg = 'assets/gen_guanyu.jpg';
          ch.stageMsg = '⚔️ 교대 연출! 장비 → 관우 출진! 대장 정원지가 나타났다!';
          window.audio.gong();
        }
        if (ch.enemyHp <= 0) {
          window.audio.playVictory();
          if (ch.stageIdx < STAGE_DEFS.length - 1) {
            ch.stageIdx += 1;
            startStage(ch.stageIdx);
          } else {
            ch.mode = 'ending';
            ch.lineIdx = 0;
            render();
          }
        } else if (ch.allyHp <= 0) {
          window.audio.playWrong();
          if (api) api.toast('체력이 다했습니다! 이 단계부터 바로 다시 도전합니다. (보상 손실 없음)');
          startStage(ch.stageIdx);
        } else {
          render();
        }
      }

      host.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          if (ch.locked) return;
          ch.locked = true;
          const idx = Number(btn.dataset.i);
          const ok = idx === q.a;
          host.querySelectorAll('.opt-btn').forEach((b, i) => {
            b.disabled = true;
            if (i === q.a) b.classList.add('correct');
            else if (i === idx && !ok) b.classList.add('wrong');
          });
          ch.qCountInStage += 1;
          const fb = $('ch1-b-fb');
          fb.classList.remove('hidden');

          if (ok) {
            window.audio.playCorrect();
            ch.correctTotal += 1;
            ch.energy = Math.min(100, ch.energy + 34);
            const dmg = 68;
            ch.enemyHp = Math.max(0, ch.enemyHp - dmg);
            const line = !ch.firstCorrectShown
              ? '유비: “글자가 돌아왔소. 길이 열리오!”'
              : (ch.enemyHp <= 0 && ch.stageIdx === 2 ? '관우: “물러가라. 다시는 백성을 괴롭히지 마라.”' : q.e);
            ch.firstCorrectShown = true;
            fb.innerHTML = `<strong>정답! (-${dmg} 피해)</strong><p>${line}</p><button id="ch1-q-next" class="action-btn primary focusable">다음 ▶</button>`;
          } else {
            window.audio.playWrong();
            const dmg = Math.round(ch.allyMaxHp * def.wrongPct);
            ch.allyHp = Math.max(0, ch.allyHp - dmg);
            if (api && api.addWrongNote) api.addWrongNote(q);
            fb.innerHTML = `<strong style="color:#ff9b8c;">오답! (-${dmg} 피해) · 오답 노트 저장</strong><p>글방울: “괜찮아, 한 번 더 보면 기억날 거야.” / ${q.e}</p><button id="ch1-q-next" class="action-btn primary focusable">다음 ▶</button>`;
          }
          $('ch1-q-next').onclick = () => {
            if (ch.enemyHp <= 0 || ch.allyHp <= 0) {
              afterDamage();
            } else {
              // 일기토 교대 체크
              if (ch.stageIdx === 2 && !ch.swappedToGuan && ch.enemyHp <= ch.enemyMaxHp / 2) {
                ch.swappedToGuan = true;
                ch.heroName = '관우';
                ch.heroImg = 'assets/gen_guanyu.jpg';
                ch.stageMsg = '⚔️ 교대 연출! 장비 → 관우 출진! 대장 정원지가 나타났다!';
                window.audio.gong();
              } else {
                ch.stageMsg = '';
              }
              ch.currentQ = pickCh1Quiz();
              ch.locked = false;
              render();
            }
          };
        };
      });
      return;
    }

    if (ch.mode === 'ending') {
      const ln = ENDING_LINES[ch.lineIdx];
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_main.jpg')}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card">
          <div class="ch1-top"><span class="ch1-tag">장면 6 · 첫 장이 돌아오다</span><span class="ch1-sub">(${ch.lineIdx + 1}/${ENDING_LINES.length})</span></div>
          <div class="ch1-dialog">
            <img class="ch1-portrait" src="${imgP(ln.img)}" alt="${ln.speaker}" />
            <div class="ch1-text-box">
              <div class="ch1-badge">${ln.badge}</div>
              <h2>${ln.speaker === '해설' ? `${playerName}의 기록` : ln.speaker}</h2>
              <p>${ln.text}</p>
              <div class="ch1-actions">
                <button id="ch1-end-next" class="action-btn primary focusable">${ch.lineIdx < ENDING_LINES.length - 1 ? '다음 ▶' : '보상 & 승급 확인 🏆'}</button>
              </div>
            </div>
          </div>
        </div>
      `;
      $('ch1-end-next').onclick = () => {
        window.audio.playClick();
        if (ch.lineIdx < ENDING_LINES.length - 1) {
          ch.lineIdx += 1;
          render();
        } else {
          // 보상 정산 (선봉 100% / 나머지 70%)
          const leadExp = 120 + 180 + 60 + ch.correctTotal * 15;
          const subExp = Math.round(leadExp * 0.7);
          const rewardSummary = api.grantChapter1Reward({
            leadExp,
            subExp,
            gold: 100,
            stones: 1,
            treasure: '쌍고검',
            traits: ch.traits,
            choices: ch.choices,
            applyExp
          });
          ch.rewardSummary = rewardSummary;
          ch.mode = 'reward';
          window.audio.playVictory();
          render();
        }
      };
      return;
    }

    if (ch.mode === 'reward' && ch.rewardSummary) {
      const r = ch.rewardSummary;
      const choiceLabels = {
        riddle: '수수께끼로 겨루기 → 삼고초려에서 다시 등장!',
        meal: '같이 밥 먹기 → 관도에서 다시 등장!',
        arm: '팔씨름 심판 → 호뢰관에서 다시 등장!',
        ledger: '장부 만들기 → 적벽에서 장세평 지원!',
        village: '마을 지키기 → 장판파에서 주민 길 안내!',
        vanguard: '선봉에 서기 → 한중 첫 일기토 보너스!'
      };
      const remembered = Object.values(ch.choices).map((k) => choiceLabels[k]).filter(Boolean);

      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_main.jpg')}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card reward">
          <div class="ch1-top"><span class="ch1-tag">🎉 제1장 도원결의 완료!</span><span class="ch1-sub">다음 장 「호뢰관」 예고</span></div>
          <h2 class="ch1-choice-prompt">지혜의 서 첫 장을 되찾았습니다!</h2>
          <div class="ch1-reward-grid">
            <div class="ch1-rbox"><strong>선봉 EXP</strong><span>+${r.leadExp} (Lv.${r.lead.oldLv} → Lv.${r.lead.newLv} · ${r.lead.rank})</span></div>
            <div class="ch1-rbox"><strong>파티 EXP (70%)</strong><span>유비·장비 +${r.subExp}</span></div>
            <div class="ch1-rbox"><strong>보물 · 재화</strong><span>쌍고검 · 금화 +100 · 제련석 +1</span></div>
            <div class="ch1-rbox"><strong>성향 변화</strong><span>지 +${ch.traits.wis} · 인 +${ch.traits.ben} · 무 +${ch.traits.might}</span></div>
          </div>
          <div class="ch1-memory">
            <strong>📌 기억된 선택 (뒤의 장에서 다시 돌아옵니다)</strong>
            <ul>${remembered.map((t) => `<li>${t}</li>`).join('')}</ul>
          </div>
          <div class="ch1-actions" style="justify-content:center;gap:12px;">
            <button id="ch1-go-map" class="action-btn secondary focusable">🗺️ 천하 지도로</button>
            <button id="ch1-go-lobby" class="action-btn primary focusable">메인 로비로</button>
          </div>
        </div>
      `;
      $('ch1-go-map').onclick = () => { closeChapter1(); api.goView('map'); };
      $('ch1-go-lobby').onclick = () => { closeChapter1(); api.goView('lobby'); };
    }
  }

  window.Chapter1 = { open: openChapter1, close: closeChapter1, isOpen: () => Boolean(ch) };
})();
