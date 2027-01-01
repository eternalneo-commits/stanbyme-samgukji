/* =====================================================================
 * 삼국지: 지혜의 서(書) — 1~11장 통합 캠페인 엔진 (js/campaign_engine.js)
 *  - 조건 대사(requires), 3회 선택(지/인/무 +3), 전술 효과 반영
 *  - 3단계 고정 체력 전투 (1단계 10% / 2단계 15% / 3단계 20% 오답 피해)
 *  - 보기 가림 패턴, 일기토 교대, 11장 오답 노트 연동, 재도전 해금
 *  - 멀티 엔딩 4종 (지략의 와룡 / 덕망의 현덕 / 무쌍의 호걸 / 균형의 대왕)
 * ===================================================================== */

(function () {
  let api = null;
  let run = null;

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

  function buildStepList(ch, userChoices) {
    const out = [];
    (ch.introLines || []).forEach((ln) => out.push({ type: 'line', ...ln }));
    if (ch.tutorialQuiz) out.push({ type: 'tutorial', ...ch.tutorialQuiz });
    (ch.steps || []).forEach((st) => {
      if (st.requires && !userChoices[st.requires]) return;
      out.push(st);
    });
    return out;
  }

  function buildAfterList(ch, userChoices) {
    return (ch.linesAfter || []).filter((ln) => !ln.requires || Boolean(userChoices[ln.requires]));
  }

  function pickQuiz() {
    const ch = run.ch;
    const st = ch.stages[run.stageIdx];
    // 11장 일기토: 오답 노트 우선 출제
    if (st && st.useWrongNote) {
      const wrongs = api.getWrongNote();
      if (wrongs && wrongs.length) {
        const w = wrongs[Math.floor(Math.random() * wrongs.length)];
        const pool = ch.quizzes.filter((q) => q.q !== w.q);
        const others = pool.slice(0, 3).map((x) => x.o[x.a]);
        while (others.length < 3) others.push(`보기 ${others.length + 1}`);
        const indexed = [w.a, ...others].map((t, i) => ({ t, ok: i === 0 })).sort(() => Math.random() - 0.5);
        return { cat: w.cat || '복습', q: `[오답 노트] ${w.q}`, o: indexed.map((x) => x.t), a: indexed.findIndex((x) => x.ok), e: w.e || '복습 성공!' };
      }
    }
    const localPool = ch.quizzes || [];
    const avail = localPool.filter((q) => !run.usedQ.has(q.q));
    if (avail.length > 0) {
      const raw = avail[Math.floor(Math.random() * avail.length)];
      run.usedQ.add(raw.q);
      const indexed = raw.o.map((t, i) => ({ t, ok: i === raw.a })).sort(() => Math.random() - 0.5);
      return { cat: raw.cat, q: raw.q, o: indexed.map((x) => x.t), a: indexed.findIndex((x) => x.ok), e: raw.e };
    }
    // 장 전용 5문항을 모두 풀었으면 사자성어 100선 생성기 활용
    if (typeof window.generateIdiomQuiz === 'function') {
      const iq = window.generateIdiomQuiz(Math.min(4, Math.ceil(ch.num / 3)), run.usedIdiom);
      return { cat: 'idiom', q: iq.q, o: iq.o, a: iq.a, e: iq.e };
    }
    const fallback = localPool[Math.floor(Math.random() * localPool.length)];
    const indexed = fallback.o.map((t, i) => ({ t, ok: i === fallback.a })).sort(() => Math.random() - 0.5);
    return { cat: fallback.cat, q: fallback.q, o: indexed.map((x) => x.t), a: indexed.findIndex((x) => x.ok), e: fallback.e };
  }

  function openByRegionId(regionId, bridge) {
    const ch = (window.CAMPAIGN_CHAPTERS || []).find((c) => c.regionId === regionId);
    if (!ch) return false;
    api = bridge;
    const uState = api.getState();
    const isRetry = uState.conquered.includes(regionId);

    // 5장(서서)·11장(강유) 진입 즉시 합류
    api.onChapterStart(ch);

    const existingChoices = {};
    Object.values(uState.choiceFlags || {}).forEach((id) => { existingChoices[id] = true; });

    run = {
      ch,
      isRetry,
      mode: 'steps', // 'steps' | 'reply' | 'battle' | 'after' | 'reward' | 'ending'
      steps: buildStepList(ch, existingChoices),
      afterLines: buildAfterList(ch, existingChoices),
      stepIdx: 0,
      afterIdx: 0,
      replyObj: null,
      choices: { ...existingChoices },
      newChoiceIds: {},
      traits: { wis: 0, ben: 0, might: 0 },
      lastChoiceTrait: 'wis',
      tacticEffect: null,
      stageIdx: 0,
      allyMaxHp: 120,
      allyHp: 120,
      enemyMaxHp: 200,
      enemyHp: 200,
      energy: 0,
      heroName: '유비',
      heroImg: 'assets/gen_liubei.jpg',
      swapped: false,
      qCount: 0,
      correctTotal: 0,
      firstDone: false,
      usedQ: new Set(),
      usedIdiom: new Set(),
      locked: false,
      currentQ: null,
      hideTimer: null,
      stageMsg: '',
      rewardSummary: null,
      endingKey: null
    };

    const root = $('view-ch1');
    if (root) root.classList.add('active');
    api.onEnterView(ch);
    render();
    return true;
  }

  function close() {
    if (run && run.hideTimer) clearTimeout(run.hideTimer);
    run = null;
    const root = $('view-ch1');
    if (root) root.classList.remove('active');
  }

  function startStage(idx) {
    if (window.audio) window.audio.startBGM('battle');
    const st = run.ch.stages[idx];
    run.stageIdx = idx;
    run.mode = 'battle';
    run.allyMaxHp = run.tacticEffect === 'hpUp' ? 138 : 120;
    run.allyHp = run.allyMaxHp;
    run.enemyMaxHp = (idx === 0 && run.tacticEffect === 'gateCut') ? Math.round(st.hp * 0.85) : st.hp;
    run.enemyHp = run.enemyMaxHp;
    run.energy = (idx === 0 && run.tacticEffect === 'energyUp') ? 50 : Math.min(100, run.energy);
    run.qCount = 0;
    run.swapped = false;
    const leadId = st.heroA || (run.ch.num >= 9 ? 'zhugeliang' : 'guanyu');
    const leadGen = api.getGeneral(leadId);
    run.heroName = leadGen ? leadGen.name : '관우';
    run.heroImg = leadGen ? leadGen.img : 'assets/gen_guanyu.jpg';
    run.currentQ = pickQuiz();
    run.locked = false;
    run.stageMsg = (idx === 0 && run.tacticEffect === 'gateCut')
      ? '지혜 작전 발동! 첫 단계 적 체력 -15%!'
      : (idx === 0 && run.tacticEffect === 'hpUp')
        ? '인의 작전 발동! 아군 체력 +15%!'
        : (idx === 0 && run.tacticEffect === 'energyUp')
          ? '무용 작전 발동! 필살기 기력 50% 시작!'
          : '';
    render();
  }

  function computeEnding(uState) {
    const w = uState.wis || 0;
    const b = uState.ben || 0;
    const m = uState.might || 0;
    const arr = [{ k: 'wis', v: w }, { k: 'ben', v: b }, { k: 'might', v: m }].sort((a, z) => z.v - a.v);
    if (arr[0].v - arr[2].v <= 10) return 'balance';
    if (arr[0].v === arr[1].v) return run.lastChoiceTrait || arr[0].k;
    return arr[0].k;
  }

  function render() {
    const host = $('ch1-content');
    if (!host || !run) return;
    const ch = run.ch;
    const imgP = (p) => api.imgPath(p);
    const pName = api.getPlayerName();

    if (run.mode === 'steps') {
      const st = run.steps[run.stepIdx];
      if (!st) { startStage(0); return; }

      if (st.type === 'line') {
        host.innerHTML = `
          <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
          <div class="ch1-overlay"></div>
          <div class="ch1-card">
            <div class="ch1-top"><span class="ch1-tag">${ch.title}</span><span class="ch1-sub">권장 Lv.${ch.recLv} · ${ch.idiom} (${run.stepIdx + 1}/${run.steps.length})</span></div>
            <div class="ch1-dialog">
              <img class="ch1-portrait" src="${imgP(st.img)}" alt="${st.speaker}" />
              <div class="ch1-text-box">
                <div class="ch1-badge">${st.badge || '이야기'}</div>
                <h2>${st.speaker === '해설' ? `${pName}의 기록` : st.speaker}</h2>
                <p>${st.text}</p>
                <div class="ch1-actions"><button id="cp-next" class="action-btn primary focusable">다음 ▶</button></div>
              </div>
            </div>
          </div>`;
        $('cp-next').onclick = () => {
          window.audio.playClick();
          run.stepIdx += 1;
          render();
        };
        return;
      }

      if (st.type === 'tutorial') {
        host.innerHTML = `
          <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
          <div class="ch1-overlay"></div>
          <div class="ch1-card">
            <div class="ch1-top"><span class="ch1-tag">글방울 튜토리얼</span><span class="ch1-sub">글자를 되살려라!</span></div>
            <h2 class="ch1-choice-prompt">${st.q}</h2>
            <div class="ch1-opts">${st.o.map((t, i) => `<button class="opt-btn focusable" data-i="${i}"><span class="opt-num">${i + 1}</span><span>${t}</span></button>`).join('')}</div>
            <div id="cp-tut-fb" class="ch1-fb hidden"></div>
          </div>`;
        host.querySelectorAll('.opt-btn').forEach((btn) => {
          btn.onclick = () => {
            if (Number(btn.dataset.i) === st.a) {
              window.audio.playVictory();
              btn.classList.add('correct');
              const fb = $('cp-tut-fb');
              fb.classList.remove('hidden');
              fb.innerHTML = `<strong>${st.after}</strong><button id="cp-tut-go" class="action-btn primary focusable">계속 ▶</button>`;
              $('cp-tut-go').onclick = () => { run.stepIdx += 1; render(); };
            } else {
              window.audio.playWrong();
              btn.classList.add('wrong');
              api.toast('글방울: 괜찮아! 다시 골라 봐!');
            }
          };
        });
        return;
      }

      if (st.type === 'choice') {
        const traitKor = { wis: '지 +3', ben: '인 +3', might: '무 +3' };
        host.innerHTML = `
          <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
          <div class="ch1-overlay"></div>
          <div class="ch1-card">
            <div class="ch1-top"><span class="ch1-tag">서생(${pName})의 선택</span><span class="ch1-sub">${ch.title}</span></div>
            <h2 class="ch1-choice-prompt">${st.prompt}</h2>
            <div class="ch1-choice-list">
              ${st.options.map((op, i) => `
                <button class="ch1-choice-btn focusable" data-i="${i}">
                  <strong>${op.label}</strong>
                  <span>${traitKor[op.trait] || ''}${op.effect ? ' · 전투 효과' : ''}</span>
                </button>`).join('')}
            </div>
          </div>`;
        host.querySelectorAll('.ch1-choice-btn').forEach((btn) => {
          btn.onclick = () => {
            window.audio.playCorrect();
            const op = st.options[Number(btn.dataset.i)];
            run.choices[op.id] = true;
            run.newChoiceIds[op.id] = true;
            run.traits[op.trait] = (run.traits[op.trait] || 0) + 3;
            if (st.isFinalChoice) run.lastChoiceTrait = op.trait;
            if (op.effect) run.tacticEffect = op.effect;
            // 조건 대사 재평가
            run.afterLines = buildAfterList(ch, run.choices);
            run.replyObj = op;
            run.mode = 'reply';
            render();
          };
        });
        return;
      }
    }

    if (run.mode === 'reply' && run.replyObj) {
      const op = run.replyObj;
      const traitKor = { wis: '지 +3', ben: '인 +3', might: '무 +3' };
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card">
          <div class="ch1-top"><span class="ch1-tag">선택 결과 · ${traitKor[op.trait]}</span><span class="ch1-sub">이 선택은 뒤 장에서 기억됩니다!</span></div>
          <div class="ch1-dialog">
            <img class="ch1-portrait" src="${imgP(op.img)}" alt="${op.sp}" />
            <div class="ch1-text-box">
              <div class="ch1-badge">${traitKor[op.trait]}</div>
              <h2>${op.sp}</h2>
              <p>${op.reply}</p>
              <div class="ch1-actions"><button id="cp-rep-next" class="action-btn primary focusable">${run.stepIdx < run.steps.length - 1 ? '다음 ▶' : '3단계 전투 시작! ⚔️'}</button></div>
            </div>
          </div>
        </div>`;
      $('cp-rep-next').onclick = () => {
        window.audio.playClick();
        run.stepIdx += 1;
        if (run.stepIdx < run.steps.length) { run.mode = 'steps'; render(); }
        else startStage(0);
      };
      return;
    }

    if (run.mode === 'battle') {
      const st = ch.stages[run.stageIdx];
      const wrongPcts = [0.10, 0.15, 0.20];
      const wrongPct = wrongPcts[run.stageIdx] || 0.15;
      const aPct = Math.max(0, (run.allyHp / run.allyMaxHp) * 100);
      const ePct = Math.max(0, (run.enemyHp / run.enemyMaxHp) * 100);
      const q = run.currentQ;
      const hideOn = st.hideEvery && run.qCount > 0 && run.qCount % st.hideEvery === 0;
      const hideIdx = hideOn ? ((q.a + 1) % 4) : -1;
      const enemyTitle = run.swapped && st.swapName ? st.swapName : st.name;

      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_battle.jpg')}')"></div>
        <div class="ch1-overlay dark"></div>
        <div class="ch1-battle-wrap">
          <div class="ch1-top">
            <span class="ch1-tag">${run.stageIdx + 1}단계 · ${enemyTitle}</span>
            <span class="ch1-sub">${st.pattern} (오답 -${Math.round(wrongPct * 100)}%)</span>
          </div>
          ${run.stageMsg ? `<div class="ch1-notice">${run.stageMsg}</div>` : ''}
          <div class="ch1-arena">
            <div class="ch1-unit ally">
              <img src="${imgP(run.heroImg)}" alt="${run.heroName}" />
              <div><strong>${run.heroName}</strong><div class="hp-bar"><div class="hp-fill ally-fill" style="width:${aPct}%"></div></div><small>HP ${Math.round(run.allyHp)} / ${run.allyMaxHp} · 기력 ${run.energy}%</small></div>
            </div>
            <button id="cp-ult-btn" class="ch1-ult-btn focusable" ${run.energy >= 100 && !run.locked ? '' : 'disabled'}>🔥 필살기<br /><small>${run.energy >= 100 ? '발동!' : `${run.energy}%`}</small></button>
            <div class="ch1-unit enemy">
              <div><strong>${enemyTitle}</strong><div class="hp-bar"><div class="hp-fill enemy-fill" style="width:${ePct}%"></div></div><small>HP ${Math.round(run.enemyHp)} / ${run.enemyMaxHp}</small></div>
              <img src="${imgP(st.img)}" alt="${enemyTitle}" />
            </div>
          </div>
          <div class="ch1-quiz-card">
            <div class="ch1-q-cat">${String(q.cat || 'QUIZ').toUpperCase()} · ${hideOn ? `⚠️ ${st.hideLabel || '방해'} 발동 (2초 후 공개!)` : '문제를 맞혀 부적을 깨세요!'}</div>
            <h3>${q.q}</h3>
            <div class="ch1-opts">
              ${q.o.map((t, i) => `<button class="opt-btn focusable ${i === hideIdx ? 'talisman-hide' : ''}" data-i="${i}"><span class="opt-num">${i + 1}</span><span>${i === hideIdx ? `${st.hideLabel || '가림'}!` : t}</span></button>`).join('')}
            </div>
            <div id="cp-b-fb" class="ch1-fb hidden"></div>
          </div>
        </div>`;

      if (hideOn && hideIdx >= 0) {
        if (run.hideTimer) clearTimeout(run.hideTimer);
        run.hideTimer = setTimeout(() => {
          const btn = host.querySelector(`.opt-btn[data-i="${hideIdx}"]`);
          if (btn) {
            btn.classList.remove('talisman-hide');
            btn.innerHTML = `<span class="opt-num">${hideIdx + 1}</span><span>${q.o[hideIdx]}</span>`;
          }
        }, 2000);
      }

      const afterDmg = () => {
        if (run.stageIdx === 2 && !run.swapped && run.enemyHp <= run.enemyMaxHp / 2 && run.enemyHp > 0 && st.heroB) {
          run.swapped = true;
          const bGen = api.getGeneral(st.heroB);
          if (bGen) { run.heroName = bGen.name; run.heroImg = bGen.img; }
          run.stageMsg = `⚔️ 교대 연출! ${run.heroName} 출진!`;
          window.audio.gong();
        }
        if (run.enemyHp <= 0) {
          window.audio.playVictory();
          if (run.stageIdx < ch.stages.length - 1) startStage(run.stageIdx + 1);
          else {
            run.mode = 'after';
            run.afterIdx = 0;
            if (window.audio) window.audio.startBGM(`story_${ch.num}`);
            render();
          }
        } else if (run.allyHp <= 0) {
          window.audio.playWrong();
          api.toast('체력이 다했습니다! 이 단계부터 다시 시작합니다. (보상 손실 없음)');
          startStage(run.stageIdx);
        } else render();
      };

      const ultBtn = $('cp-ult-btn');
      if (ultBtn) ultBtn.onclick = () => {
        if (run.locked || run.energy < 100) return;
        run.energy = 0;
        window.audio.gong();
        run.enemyHp = Math.max(0, run.enemyHp - 95);
        run.stageMsg = `${(ch.battleQuotes && ch.battleQuotes.ult) || '필살기 폭발!'} (-95)`;
        afterDmg();
      };

      host.querySelectorAll('.opt-btn').forEach((btn) => {
        btn.onclick = () => {
          if (run.locked) return;
          run.locked = true;
          const idx = Number(btn.dataset.i);
          const ok = idx === q.a;
          host.querySelectorAll('.opt-btn').forEach((b, i) => {
            b.disabled = true;
            if (i === q.a) b.classList.add('correct');
            else if (i === idx && !ok) b.classList.add('wrong');
          });
          run.qCount += 1;
          const fb = $('cp-b-fb');
          fb.classList.remove('hidden');
          if (ok) {
            window.audio.playCorrect();
            run.correctTotal += 1;
            run.energy = Math.min(100, run.energy + 34);
            const dmg = Math.max(68, Math.round(run.enemyMaxHp / 4));
            run.enemyHp = Math.max(0, run.enemyHp - dmg);
            const msg = !run.firstDone ? ((ch.battleQuotes && ch.battleQuotes.first) || q.e) : (run.enemyHp <= 0 && run.stageIdx === 2 ? ((ch.battleQuotes && ch.battleQuotes.win) || q.e) : q.e);
            run.firstDone = true;
            fb.innerHTML = `<strong>정답! (-${dmg} 피해)</strong><p>${msg}</p><button id="cp-q-next" class="action-btn primary focusable">다음 ▶</button>`;
          } else {
            window.audio.playWrong();
            const dmg = Math.round(run.allyMaxHp * wrongPct);
            run.allyHp = Math.max(0, run.allyHp - dmg);
            api.addWrongNote(q);
            fb.innerHTML = `<strong style="color:#ff9b8c;">오답! (-${dmg} 피해 · 오답 노트 저장)</strong><p>${(ch.battleQuotes && ch.battleQuotes.wrong) || ''} / ${q.e}</p><button id="cp-q-next" class="action-btn primary focusable">다음 ▶</button>`;
          }
          $('cp-q-next').onclick = () => {
            if (run.enemyHp <= 0 || run.allyHp <= 0) afterDmg();
            else {
              if (run.stageIdx === 2 && !run.swapped && run.enemyHp <= run.enemyMaxHp / 2 && st.heroB) {
                run.swapped = true;
                const bGen = api.getGeneral(st.heroB);
                if (bGen) { run.heroName = bGen.name; run.heroImg = bGen.img; }
                run.stageMsg = `⚔️ 교대 연출! ${run.heroName} 출진!`;
                window.audio.gong();
              } else run.stageMsg = '';
              run.currentQ = pickQuiz();
              run.locked = false;
              render();
            }
          };
        };
      });
      return;
    }

    if (run.mode === 'after') {
      const ln = run.afterLines[run.afterIdx];
      if (!ln) { finishChapter(); return; }
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card">
          <div class="ch1-top"><span class="ch1-tag">${ch.title} · 승리</span><span class="ch1-sub">(${run.afterIdx + 1}/${run.afterLines.length})</span></div>
          <div class="ch1-dialog">
            <img class="ch1-portrait" src="${imgP(ln.img)}" alt="${ln.speaker}" />
            <div class="ch1-text-box">
              <div class="ch1-badge">${ln.badge || '승리'}</div>
              <h2>${ln.speaker === '해설' ? `${pName}의 기록` : ln.speaker}</h2>
              <p>${ln.text}</p>
              <div class="ch1-actions"><button id="cp-aft-next" class="action-btn primary focusable">${run.afterIdx < run.afterLines.length - 1 ? '다음 ▶' : '보상 확인 🏆'}</button></div>
            </div>
          </div>
        </div>`;
      $('cp-aft-next').onclick = () => {
        window.audio.playClick();
        if (run.afterIdx < run.afterLines.length - 1) { run.afterIdx += 1; render(); }
        else finishChapter();
      };
      return;
    }

    if (run.mode === 'reward' && run.rewardSummary) {
      const r = run.rewardSummary;
      const cardsText = r.newCards.length ? `인물 카드 ${r.newCards.length}장 오픈!` : '모든 인물 카드 해금 완료';
      const extraText = r.retryUnlocked ? ` · 재도전 동료 [${r.retryUnlocked}] 합류!` : '';
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP(ch.bg)}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card reward">
          <div class="ch1-top"><span class="ch1-tag">🎉 ${ch.title} 완료!</span><span class="ch1-sub">${run.isRetry ? '재도전 승리' : '첫 클리어'}</span></div>
          <h2 class="ch1-choice-prompt">${r.isFinale ? '「지혜의 서」가 모두 완성되었습니다!' : '책장 한 장이 지혜의 서에 돌아왔습니다!'}</h2>
          <div class="ch1-reward-grid">
            <div class="ch1-rbox"><strong>선봉 EXP (100%)</strong><span>+${r.leadExp} (Lv.${r.lead.oldLv}→Lv.${r.lead.newLv} · ${r.lead.rank})</span></div>
            <div class="ch1-rbox"><strong>파티 EXP (70%)</strong><span>동료 +${r.subExp}</span></div>
            <div class="ch1-rbox"><strong>보물 · 재화</strong><span>${r.lootText || '기본 보상 획득'}${extraText}</span></div>
            <div class="ch1-rbox"><strong>인물 카드 · 성향</strong><span>${cardsText} · 지+${run.traits.wis} 인+${run.traits.ben} 무+${run.traits.might}</span></div>
          </div>
          <div class="ch1-actions" style="justify-content:center;gap:12px;">
            ${r.isFinale ? `<button id="cp-go-ending" class="action-btn primary focusable">🌟 엔딩 보기</button>` : `<button id="cp-go-map" class="action-btn primary focusable">🗺️ 다음 거점으로</button>`}
          </div>
        </div>`;
      if (r.isFinale && $('cp-go-ending')) {
        $('cp-go-ending').onclick = () => {
          run.endingKey = computeEnding(api.getState());
          run.mode = 'ending';
          render();
        };
      } else if ($('cp-go-map')) {
        $('cp-go-map').onclick = () => { close(); api.goView('map'); };
      }
      return;
    }

    if (run.mode === 'ending') {
      const ed = (window.ENDINGS && window.ENDINGS[run.endingKey]) || window.ENDINGS.balance;
      const u = api.getState();
      host.innerHTML = `
        <div class="ch1-bg" style="background-image:url('${imgP('assets/bg_main.jpg')}')"></div>
        <div class="ch1-overlay"></div>
        <div class="ch1-card reward" style="text-align:center;">
          <div class="ch1-top"><span class="ch1-tag">완결 · ${ed.badge}</span><span class="ch1-sub">「삼국지: 지혜의 서(書)」</span></div>
          <h2 class="ch1-choice-prompt" style="font-size:38px;">🏆 ${ed.title}</h2>
          <p style="font-family:var(--font-serif);font-size:22px;line-height:1.6;margin:14px 0 22px;">${ed.desc}</p>
          <div class="ch1-rbox" style="margin-bottom:18px;">
            <strong>최종 성향 (${pName})</strong>
            <span>지(智) ${u.wis || 0} · 인(仁) ${u.ben || 0} · 무(武) ${u.might || 0}</span>
          </div>
          <div class="ch1-actions" style="justify-content:center;gap:12px;">
            <button id="cp-ed-heroes" class="action-btn secondary focusable">🛡️ 천하 인물전</button>
            <button id="cp-ed-lobby" class="action-btn primary focusable">메인 로비로</button>
          </div>
        </div>`;
      $('cp-ed-heroes').onclick = () => { close(); api.goView('generals'); };
      $('cp-ed-lobby').onclick = () => { close(); api.goView('lobby'); };
    }
  }

  function finishChapter() {
    const leadExp = 120 + 180 + 60 + run.correctTotal * 15;
    const subExp = Math.round(leadExp * 0.7);
    run.rewardSummary = api.grantChapterReward({
      ch: run.ch,
      isRetry: run.isRetry,
      leadExp,
      subExp,
      traits: run.traits,
      newChoiceIds: run.newChoiceIds,
      applyExp
    });
    run.mode = 'reward';
    window.audio.playVictory();
    render();
  }

  window.CampaignEngine = {
    openByRegionId,
    close,
    isOpen: () => Boolean(run)
  };
})();
