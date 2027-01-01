/* =====================================================================
 * 삼국지: 지혜의 서(書) — 전체 시나리오 데이터 (1~11장) & 인물 39명
 *  - 동료 19명 (기존 8명 + 신규 11명)
 *  - 인물 카드 20명 (능력치 없는 수집 카드, 해당 장 첫 클리어 시 오픈)
 *  - 조건 대사(requires: 'c1_1b' 등), 3회 선택(지/인/무 +3), 3단계 전투
 *  - 멀티 엔딩 4종 (지략의 와룡 / 덕망의 현덕 / 무쌍의 호걸 / 균형의 대왕)
 * ===================================================================== */

window.EXTRA_GENERALS = [
  { id: 'yuanshu', name: '원소', courtesy: '본초(本初)', faction: 'other', factionLabel: '군웅', role: '군주 · 보병', rarity: 'SR', unlockCh: 2, img: 'assets/gen_yuanshao.jpg', color: '#8c6a32', stats: { atk: 76, wis: 74, hp: 112 }, skillName: '명문가의 깃발', skillDesc: '아군 사기와 방어력을 높여 줌', synergy: '연합군', quote: '“명문가의 이름으로 천하의 제후를 모으겠소.”', lore: '동탁 토벌 연합군의 대장으로 18로 제후를 이끌었던 북방의 큰 세력입니다.' },
  { id: 'sunquan', name: '손권', courtesy: '중모(仲謀)', faction: 'wu', factionLabel: '오(吳)', role: '군주 · 수군', rarity: 'UR', unlockCh: 7, retryOnly: true, img: 'assets/gen_sunquan.jpg', color: '#c44536', stats: { atk: 84, wis: 90, hp: 118 }, skillName: '강동의 결단', skillDesc: '위기 상황에서 아군 체력과 기력을 함께 회복', synergy: '강동의 호랑이', quote: '“강동도 그대들과 함께하겠소.”', lore: '형과 아버지의 뒤를 이어 젊은 나이에 오나라를 세우고 적벽의 승리를 이끈 군주입니다.' },
  { id: 'xushu', name: '서서', courtesy: '원직(元直)', faction: 'shu', factionLabel: '촉(蜀)', role: '책사 · 군사', rarity: 'SR', unlockCh: 5, onStart: true, img: 'assets/gen_xushu.jpg', color: '#2c7d85', stats: { atk: 70, wis: 89, hp: 96 }, skillName: '밝은 눈의 추천', skillDesc: '초반 힌트와 정답 보너스 강화', synergy: '와룡의 인연', quote: '“융중에 누운 용, 와룡을 직접 찾아가셔야 합니다.”', lore: '유비의 첫 책사로, 어머니를 모시러 떠나면서 제갈량을 추천해 큰 물줄기를 열었습니다.' },
  { id: 'simayi', name: '사마의', courtesy: '중달(仲達)', faction: 'wei', factionLabel: '위(魏)', role: '책사 · 군사', rarity: 'UR', unlockCh: 11, retryOnly: true, img: 'assets/gen_simayi.jpg', color: '#3a4a7a', stats: { atk: 82, wis: 98, hp: 110 }, skillName: '때를 기다리는 자', skillDesc: '오래 버틸수록 방어력과 반격 피해 상승', synergy: '최후의 맞수', quote: '“이번에는 같은 편에서 천하를 지켜보지.”', lore: '오장원에서 제갈량과 치열한 지략 대결을 벌인 침착하고 끈기 있는 책사입니다.' },
  { id: 'diaochan', name: '초선', courtesy: '절세의 지혜', faction: 'other', factionLabel: '후한', role: '책사 · 지원', rarity: 'SSR', unlockCh: 3, img: 'assets/gen_diaochan.jpg', color: '#a84a7a', stats: { atk: 72, wis: 92, hp: 100 }, skillName: '달빛의 지혜', skillDesc: '상대의 기세를 낮추고 아군 기력 충전', synergy: '용기 있는 결심', quote: '“칼이 없어도 할 수 있는 일이 있어요.”', lore: '욕심 많은 권력자들 사이에서 지혜와 용기로 난세를 바꾼 《삼국지연의》 속 인물입니다.' },
  { id: 'sunshangxiang', name: '손상향', courtesy: '궁요희', faction: 'wu', factionLabel: '오(吳)', role: '무장 · 궁병', rarity: 'SR', unlockCh: 7, img: 'assets/gen_sunshangxiang.jpg', color: '#c44536', stats: { atk: 86, wis: 78, hp: 102 }, skillName: '바람의 화살', skillDesc: '빠른 정답 시 연속 화살 추가 피해', synergy: '강동의 호랑이', quote: '“활 대신 문제로 겨뤄 볼래?”', lore: '손권의 누이로 씩씩하고 시원한 성격을 지닌 활솜씨 뛰어난 여장부입니다.' },
  { id: 'huangzhong', name: '황충', courtesy: '한승(漢升)', faction: 'shu', factionLabel: '촉(蜀)', role: '무장 · 궁병', rarity: 'SSR', unlockCh: 8, img: 'assets/gen_huangzhong.jpg', color: '#1f7a53', stats: { atk: 93, wis: 76, hp: 108 }, skillName: '백발백중', skillDesc: '연속 정답 시 치명타 피해 크게 증가', synergy: '오호대장군', quote: '“내 나이가 많다고 빼지 마시오!”', lore: '정군산 전투에서 놀라운 활솜씨로 승리를 이끈 노익장의 명장입니다.' },
  { id: 'machao', name: '마초', courtesy: '맹기(孟起)', faction: 'shu', factionLabel: '촉(蜀)', role: '무장 · 기병', rarity: 'SSR', unlockCh: 8, img: 'assets/gen_machao.jpg', color: '#2e6f8c', stats: { atk: 94, wis: 72, hp: 112 }, skillName: '비단 갑옷의 돌격', skillDesc: '첫 공격 및 일기토 강공 피해 증가', synergy: '오호대장군', quote: '“서쪽에서 온 기병, 한중의 길은 내가 압니다.”', lore: '비단 갑옷과 용맹한 기마전으로 이름 높았던 서량의 영웅입니다.' },
  { id: 'menghuo', name: '맹획', courtesy: '남만왕', faction: 'other', factionLabel: '남만', role: '군주 · 보병', rarity: 'SR', unlockCh: 10, img: 'assets/gen_menghuo.jpg', color: '#8f5b28', stats: { atk: 88, wis: 66, hp: 128 }, skillName: '일곱 번의 오뚝이', skillDesc: '체력이 낮아져도 쉽게 쓰러지지 않고 버팀', synergy: '남만의 동반자', quote: '“이제 우리는 진정한 친구요.”', lore: '일곱 번 사로잡혔다가도 끝까지 존중해 준 제갈량에게 진심으로 마음을 연 남만의 지도자입니다.' },
  { id: 'zhurong', name: '축융 부인', courtesy: '불의 여걸', faction: 'other', factionLabel: '남만', role: '무장 · 보병', rarity: 'SR', unlockCh: 10, img: 'assets/gen_zhurong.jpg', color: '#b54236', stats: { atk: 87, wis: 72, hp: 114 }, skillName: '불꽃 비도', skillDesc: '콤보 중 불꽃 추가 피해 발생', synergy: '남만의 동반자', quote: '“다음엔 우리가 앞장서겠어!”', lore: '남편 맹획과 함께 당당하게 맞섰던 남만의 용감한 여장부입니다.' },
  { id: 'jiangwei', name: '강유', courtesy: '백약(伯約)', faction: 'shu', factionLabel: '촉(蜀)', role: '책사 · 기병', rarity: 'SSR', unlockCh: 11, onStart: true, img: 'assets/gen_jiangwei.jpg', color: '#2c7d85', stats: { atk: 89, wis: 92, hp: 110 }, skillName: '이어받은 뜻', skillDesc: '제갈량과 함께 편성 시 기력 충전 +15%', synergy: '스승과 제자', quote: '“승상께 배운 것을 전장에서 보이겠습니다.”', lore: '제갈량의 병법과 뜻을 물려받아 끝까지 약속을 지켜낸 성실한 후계자입니다.' }
];

window.COLLECTIBLE_CARDS = [
  { id: 'c_pangtong', faction: '촉', name: '방통', ch: 7, img: 'assets/card_pangtong.jpg', intro: '제갈량과 이름을 나란히 한 책사', keyword: '봉추(어린 봉황)' },
  { id: 'c_weiyan', faction: '촉', name: '위연', ch: 8, img: 'assets/card_weiyan.jpg', intro: '용감하고 고집 센 장수', keyword: '맨 앞에 서는 돌격대장' },
  { id: 'c_huangyueying', faction: '촉', name: '황월영', ch: 5, img: 'assets/card_huangyueying.jpg', intro: '제갈량의 아내, 지혜로운 발명가로 전해짐', keyword: '나무로 만든 일꾼 이야기' },
  { id: 'c_dianwei', faction: '위', name: '전위', ch: 3, img: 'assets/card_dianwei.jpg', intro: '조조를 곁에서 지킨 장사', keyword: '쌍철극' },
  { id: 'c_guojia', faction: '위', name: '곽가', ch: 3, img: 'assets/card_guojia.jpg', intro: '조조가 아낀 젊은 책사', keyword: '앞일을 잘 내다봄' },
  { id: 'c_xiahoudun', faction: '위', name: '하후돈', ch: 3, img: 'assets/card_xiahoudun.jpg', intro: '조조가 가장 믿은 친척 장수', keyword: '늘 앞장서는 용기' },
  { id: 'c_xunyu', faction: '위', name: '순욱', ch: 4, img: 'assets/card_xunyu.jpg', intro: '조조의 살림을 맡은 참모', keyword: '좋은 인재를 추천함' },
  { id: 'c_xuzhu', faction: '위', name: '허저', ch: 4, img: 'assets/card_xuzhu.jpg', intro: '힘이 센 호위 장수', keyword: '별명 호치(바보 호랑이)' },
  { id: 'c_zhangliao', faction: '위', name: '장료', ch: 4, img: 'assets/card_zhangliao.jpg', intro: '관우와 서로를 알아본 장수', keyword: '합비에서 적은 군사로 대군을 막음' },
  { id: 'c_xiahouyuan', faction: '위', name: '하후연', ch: 8, img: 'assets/card_xiahouyuan.jpg', intro: '행군이 빠르기로 이름난 장수', keyword: '번개 같은 이동' },
  { id: 'c_sunjian', faction: '오', name: '손견', ch: 3, img: 'assets/card_sunjian.jpg', intro: '손책과 손권의 아버지', keyword: '강동의 호랑이' },
  { id: 'c_sunce', faction: '오', name: '손책', ch: 6, img: 'assets/card_sunce.jpg', intro: '강동의 터전을 연 젊은 영웅', keyword: '소패왕' },
  { id: 'c_lusu', faction: '오', name: '노숙', ch: 7, img: 'assets/card_lusu.jpg', intro: '손권과 유비의 동맹을 이은 사람', keyword: '너그러운 중재자' },
  { id: 'c_huanggai', faction: '오', name: '황개', ch: 7, img: 'assets/card_huanggai.jpg', intro: '적벽에서 꾀를 맡은 노장', keyword: '고육지계' },
  { id: 'c_ganning', faction: '오', name: '감녕', ch: 7, img: 'assets/card_ganning.jpg', intro: '날쌘 수군 장수', keyword: '방울 소리' },
  { id: 'c_taishici', faction: '오', name: '태사자', ch: 7, img: 'assets/card_taishici.jpg', intro: '약속을 꼭 지킨 장수', keyword: '신의' },
  { id: 'c_lumeng', faction: '오', name: '여몽', ch: 9, img: 'assets/card_lumeng.jpg', intro: '뒤늦게 공부해 크게 성장한 장수', keyword: '괄목상대' },
  { id: 'c_luxun', faction: '오', name: '육손', ch: 9, img: 'assets/card_luxun.jpg', intro: '이릉에서 불 작전을 쓴 젊은 대장', keyword: '기다릴 줄 아는 지혜' },
  { id: 'c_dongzhuo', faction: '군웅', name: '동탁', ch: 2, img: 'assets/card_dongzhuo.jpg', intro: '황제를 쥐고 휘두른 권력자', keyword: '연합군이 맞선 상대' },
  { id: 'c_huatuo', faction: '후한', name: '화타', ch: 8, img: 'assets/card_huatuo.jpg', intro: '병을 잘 고친 이름난 의원', keyword: '명의' },
  { id: 'c_zhangshiping', faction: '후한', name: '장세평', ch: 1, img: 'assets/card_zhangshiping.jpg', intro: '유비 삼형제의 뜻을 보고 말과 황금을 보탠 상인', keyword: '첫 의용군의 든든한 후원자', isExtra: true },
  { id: 'c_masu', faction: '촉', name: '마속', ch: 10, img: 'assets/card_masu.jpg', intro: '머리가 비상해 제갈량의 신뢰를 받은 참모', keyword: '읍참마속과 공심전략', isExtra: true },
  { id: 'c_dengai', faction: '위', name: '등애', ch: 11, img: 'assets/card_dengai.jpg', intro: '험한 산길을 끝까지 개척한 위나라 명장', keyword: '끈기와 돌파의 전략가', isExtra: true }
];

window.CHOICE_LABELS = {
  c1_1a: '1장 · 수수께끼로 겨루기 (5장에서 다시 등장)',
  c1_1b: '1장 · 같이 밥 먹기 (4장에서 관우가 기억)',
  c1_1c: '1장 · 팔씨름 심판 (2장에서 장비가 기억)',
  c1_2a: '1장 · 장부 만들기 (7장에서 장세평 군량 지원)',
  c1_2b: '1장 · 마을 지키기 (6장에서 탁현 사람들 안내)',
  c1_2c: '1장 · 선봉에 서기 (8장에서 첫 일기토 보너스)',
  c2_1b: '2장 · 따뜻한 차 권하기 (4장에서 관우가 기억)',
  c3_2b: '3장 · 백성의 옥새 (11장에서 회상)',
  c4_1b: '4장 · 감사의 편지 (7장 화용도에서 조조가 기억)',
  c5_2b: '5장 · 조용히 마당 쓸기 (11장에서 제갈량이 기억)',
  c6_1b: '6장 · 어르신·아이 돕기 (10장에서 길잡이 등장)',
  c7_2b: '7장 · 황개 치료 약속 (8장에서 감사 편지 도착)',
  c8_2b: '8장 · 다친 적군 돌려보내기 (9장에서 마을 배 지원)',
  c9_1b: '9장 · 도원의 추억 나누기 (11장 엔딩 회상)',
  c10_1b: '10장 · 마음으로 따르기 (11장에서 맹획 식량 지원)'
};

window.ENDINGS = {
  wis: { title: '지략의 와룡', badge: '지(智) 엔딩', desc: '서생은 큰 서고를 열고 「지혜의 서」를 풀이해 온 세대에 지혜를 전했습니다.' },
  ben: { title: '덕망의 현덕', badge: '인(仁) 엔딩', desc: '서생은 장터에 글방을 열고 아이들에게 글과 따뜻한 마음을 가르쳤습니다.' },
  might: { title: '무쌍의 호걸', badge: '무(武) 엔딩', desc: '서생은 강유와 함께 성문을 지키며 백성들의 평화를 수호했습니다.' },
  balance: { title: '균형의 대왕', badge: '조화 엔딩', desc: '복숭아밭에 모두가 다시 모여 웃음꽃 피는 평화의 잔치를 열었습니다!' }
};

window.CAMPAIGN_CHAPTERS = [
  /* ── 1장 ── */
  {
    num: 1, regionId: 'zhuoxian', storyId: 'peach_garden', recLv: 1,
    title: '1장. 탁현 「도원결의」', idiom: '도원결의(桃園結義)', bg: 'assets/bg_main.jpg',
    reward: { gold: 100, stones: 1, treasure: '쌍고검', unlock: ['liubei', 'guanyu', 'zhangfei'] },
    introLines: [
      { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '장터', text: '황건적의 검은 부적 때문에 「지혜의 서」에서 글자가 사라졌습니다. 문제를 맞히면 글자가 되살아나 성문의 부적을 깨뜨립니다.' },
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '책령', text: '큰일이야! 글자가 또 도망갔어. 네가 되살려 줘!' }
    ],
    tutorialQuiz: {
      q: '[튜토리얼] 백성을 괴롭히는 황건적을 막기 위해 스스로 모인 군대는?',
      o: ['의용군', '유람선', '시장', '주막'], a: 0,
      after: '✨ 글자가 황금빛으로 떠올랐습니다! “황건적을 막을 의용군을 모집함.”'
    },
    steps: [
      { type: 'line', speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '긴 한숨', text: '나라가 어지러운데, 돗자리 장수인 내가 무엇을 할 수 있을까.' },
      { type: 'line', speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '호탕함', text: '사내가 나서지는 않고 한숨만 쉬오! 주막으로 갑시다!' },
      { type: 'line', speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '묵직함', text: '주인장, 밥 한 그릇 빨리 주시오. 의용군에 가는 길이오.' },
      { type: 'choice', prompt: '선택 1. 장비와 관우가 탁자를 사이에 두고 노려본다.', options: [
        { id: 'c1_1a', label: '“팔씨름 전에 수수께끼로 겨뤄요.”', trait: 'wis', reply: '장비가 끙끙대고 관우가 처음으로 웃음 짓습니다!', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c1_1b', label: '“먼저 같이 밥부터 먹어요.”', trait: 'ben', reply: '관우가 고향을 떠난 사연을 조용히 털어놓았습니다.', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c1_1c', label: '“좋아요, 제가 심판 볼게요!”', trait: 'might', reply: '콰앙— 탁자가 부서지고 둘이 서로의 힘을 인정했습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'line', speaker: '장세평', img: 'assets/card_zhangshiping.jpg', badge: '상인', text: '말 50필을 드리면, 여러분은 무엇을 지키겠소?' },
      { type: 'choice', prompt: '선택 2. 서생이 대신 대답한다.', options: [
        { id: 'c1_2a', label: '“장부를 만들어 한 필도 헛되이 쓰지 않겠어요.”', trait: 'wis', reply: '상인이 감탄하며 철까지 보태 주었습니다!', sp: '장세평', img: 'assets/card_zhangshiping.jpg' },
        { id: 'c1_2b', label: '“마을 사람들이 안심하고 자게 하겠어요.”', trait: 'ben', reply: '마을 사람들이 주먹밥을 싸 들고 찾아왔습니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c1_2c', label: '“맨 앞에서 달려 적을 물리치겠어요.”', trait: 'might', reply: '장비가 신나서 선봉 깃발을 멋지게 만들었습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'line', speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '도원결의', text: '성은 달라도 오늘부터 우리는 형제요. 어려울 때 등을 돌리지 않겠소!' },
      { type: 'line', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '인연 발동!', text: '지혜의 서가 빛나! 인연 「도원결의」 발동, 3인 파티가 열렸어!' },
      { type: 'choice', isTactic: true, prompt: '선택 3. 황건적이 온다! 작전을 정한다.', options: [
        { id: 'c1_3a', label: '“좁은 골짜기로 끌어들여요.”', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c1_3b', label: '“피난 길부터 지켜요.”', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c1_3c', label: '“기세를 몰아 정면 돌파!”', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '황건 목책', img: 'assets/npc_yellow_turban.jpg', hp: 200, pattern: '연습 단계' },
      { key: 'siege', name: '황건 본진', img: 'assets/npc_yellow_turban.jpg', hp: 260, pattern: '3문제마다 검은 부적으로 보기 1개 2초 가림', hideEvery: 3, hideLabel: '검은 부적' },
      { key: 'duel', name: '등무 → 정원지', img: 'assets/npc_yellow_turban.jpg', hp: 340, pattern: '절반 체력에서 장비 → 관우 교대', heroA: 'zhangfei', heroB: 'guanyu', swapName: '대장 정원지' }
    ],
    quizzes: [
      { cat: 'math', q: '말 50필 중 28필을 나눠 주면 몇 필이 남을까?', o: ['22필', '20필', '24필', '18필'], a: 0, e: '50 - 28 = 22필입니다.' },
      { cat: 'math', q: '의용군 500명을 25명씩 나누면 몇 조일까?', o: ['20조', '15조', '25조', '18조'], a: 0, e: '500 ÷ 25 = 20조입니다.' },
      { cat: 'idiom', q: '한마음 한 몸처럼 굳게 뭉친다는 말은?', o: ['일심동체', '작심삼일', '동문서답', '설상가상'], a: 0, e: '일심동체(一心同體)입니다.' },
      { cat: 'idiom', q: '미리 준비해 두면 걱정이 없다는 말은?', o: ['유비무환', '오리무중', '자업자득', '백발백중'], a: 0, e: '유비무환(有備無患)입니다.' },
      { cat: 'english', q: '세 형제가 맹세한 밭의 ‘복숭아’는 영어로?', o: ['peach', 'apple', 'grape', 'orange'], a: 0, e: 'peach = 복숭아입니다.' }
    ],
    linesAfter: [
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '첫 장 귀환', text: '첫 장을 찾았어! 그런데 나머지는 낙양 쪽으로 날아갔어.' },
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '다음 장', text: '가세. 다음 장 「호뢰관」이 우리를 기다리네.' }
    ],
    battleQuotes: { first: '유비: “글자가 돌아왔소. 길이 열리오!”', wrong: '글방울: “괜찮아, 한 번 더 보면 기억날 거야.”', ult: '장비: “형님들, 비키시오!”', win: '관우: “물러가라. 다시는 백성을 괴롭히지 마라.”' }
  },

  /* ── 2장 ── */
  {
    num: 2, regionId: 'hulao', storyId: 'hulao_gate', recLv: 3,
    title: '2장. 호뢰관 「일당백」', idiom: '일당백(一當百)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 110, stones: 1, treasure: '장팔사모', unlock: ['yuanshu'], retryUnlock: 'lubu', retryTreasure: '방천화극' },
    introLines: [
      { speaker: '원소', img: 'assets/gen_yuanshao.jpg', badge: '연합군', text: '화웅을 상대할 장수가 정말 아무도 없소?' },
      { speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '자원', text: '제가 가겠습니다. (차 한 잔 식기 전에 돌아오겠습니다.)' }
    ],
    steps: [
      { type: 'choice', prompt: '선택 1. 막사 사람들이 관우를 비웃는다.', options: [
        { id: 'c2_1a', label: '“이 장수의 지난 공을 하나씩 말씀드릴게요.”', trait: 'wis', reply: '원소가 고개를 끄덕이며 지도를 내주었습니다.', sp: '원소', img: 'assets/gen_yuanshao.jpg' },
        { id: 'c2_1b', label: '“따뜻한 차 한 잔 드시고 가세요.”', trait: 'ben', reply: '관우가 “식기 전에 돌아오겠다”고 약속합니다!', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c2_1c', label: '“북은 제가 칠게요!”', trait: 'might', reply: '웅장한 북소리에 병사들의 사기가 치솟습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'line', speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '식지 않은 차', text: '하하! 봤느냐, 우리 둘째 형이다! 찻잔에서 아직 김이 난다!' },
      { type: 'line', requires: 'c1_1c', speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '기억된 선택', text: '심판 잘 보던 서생! 이번에도 선봉 심판을 맡아라!' },
      { type: 'line', speaker: '여포', img: 'assets/gen_lubu.jpg', badge: '맞수 등장', text: '내 방천화극을 받아 볼 자가 누구냐!' },
      { type: 'choice', prompt: '선택 2. 겁먹은 병사들이 뒷걸음친다.', options: [
        { id: 'c2_2a', label: '“여포가 지치도록 번갈아 나서요.”', trait: 'wis', reply: '완벽한 교대 순서표가 만들어졌습니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c2_2b', label: '“다친 병사부터 뒤로 옮겨요.”', trait: 'ben', reply: '병사들이 서로 도우며 다시 용기를 냅니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c2_2c', label: '“내가 앞장설게요. 따라오세요!”', trait: 'might', reply: '병사들이 우레 같은 함성을 질렀습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 호뢰관 작전을 정한다.', options: [
        { id: 'c2_3a', label: '관문의 약한 곳을 살핀다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c2_3b', label: '서로를 지키며 나아간다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c2_3c', label: '한꺼번에 돌격한다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '호뢰관 문지기', img: 'assets/card_dongzhuo.jpg', hp: 220, pattern: '연습 단계' },
      { key: 'siege', name: '화웅', img: 'assets/card_dongzhuo.jpg', hp: 270, pattern: '3문제마다 긴장 압박', hideEvery: 3, hideLabel: '화웅의 기세' },
      { key: 'duel', name: '여포 봉선', img: 'assets/gen_lubu.jpg', hp: 340, pattern: '절반 체력에서 삼형제 교대', heroA: 'guanyu', heroB: 'zhangfei', swapName: '천하무쌍 여포' }
    ],
    quizzes: [
      { cat: 'idiom', q: '한 사람이 백 사람을 당해 낸다는 말은?', o: ['일당백', '동문서답', '작심삼일', '백발백중'], a: 0, e: '일당백(一當百)입니다.' },
      { cat: 'idiom', q: '힘을 합쳐 하나가 된 마음은?', o: ['일치단결', '오리무중', '설상가상', '자업자득'], a: 0, e: '일치단결(一致團結)입니다.' },
      { cat: 'math', q: '제후 18명이 병사 300명씩 데려오면 모두 몇 명?', o: ['5,400명', '4,800명', '5,000명', '6,400명'], a: 0, e: '18 × 300 = 5,400명입니다.' },
      { cat: 'english', q: '‘말(타는 동물)’은 영어로?', o: ['horse', 'house', 'river', 'star'], a: 0, e: 'horse = 말입니다.' },
      { cat: 'trivia', q: '세 사람이 함께 여포와 싸운 곳은?', o: ['호뢰관', '장판파', '적벽', '오장원'], a: 0, e: '호뢰관 삼영전여포입니다.' }
    ],
    linesAfter: [
      { speaker: '여포', img: 'assets/gen_lubu.jpg', badge: '후퇴', text: '오늘은 물러가지만, 다시 만날 것이다!' },
      { speaker: '원소', img: 'assets/gen_yuanshao.jpg', badge: '합류', text: '그대들을 얕본 것을 사과하오. 필요할 때 내 깃발을 빌려주겠소.' }
    ],
    battleQuotes: { first: '여포: “겁 없이 왔구나!”', wrong: '글방울: “조금만 더 집중해 보자!”', ult: '장비: “형님, 이번엔 내 차례요!”', win: '유비: “함께였기에 이겼소.”' }
  },

  /* ── 3장 ── */
  {
    num: 3, regionId: 'luoyang', storyId: 'luoyang_fire', recLv: 5,
    title: '3장. 낙양 「군웅할거」', idiom: '군웅할거(群雄割據)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 110, stones: 1, treasure: '청룡언월도', unlock: ['diaochan'], retryUnlock: 'caocao' },
    introLines: [
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '불타는 도성', text: '책들이 타고 있어! 글자가 연기처럼 날아가!' },
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '인품', text: '성보다 사람이 먼저요.' }
    ],
    steps: [
      { type: 'choice', prompt: '선택 1. 불길 앞에서 무엇부터 할까?', options: [
        { id: 'c3_1a', label: '“바람 방향을 보고 길을 정해요.”', trait: 'wis', reply: '연기를 피해 안전한 길을 찾았습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c3_1b', label: '“갇힌 사람부터 도와요.”', trait: 'ben', reply: '구한 글 선생님이 소중한 책 목록을 건넸습니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c3_1c', label: '“무너진 문을 밀어 길을 열어요.”', trait: 'might', reply: '장비와 힘겨루기하듯 문을 활짝 열었습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'line', speaker: '손견', img: 'assets/card_sunjian.jpg', badge: '우물 속 도장', text: '이것은 옥새… 잠시 내가 맡아 두겠소.' },
      { type: 'choice', prompt: '선택 2. 서생은 옥새를 보았다.', options: [
        { id: 'c3_2a', label: '“새겨진 글자를 먼저 읽어 봐요.”', trait: 'wis', reply: '글방울이 옥새의 오래된 전설을 알려 주었습니다.', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c3_2b', label: '“백성에게 돌아가야 할 물건이에요.”', trait: 'ben', reply: '유비가 서생의 말을 마음 깊이 새겼습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c3_2c', label: '“함부로 가져가면 안 돼요!”', trait: 'might', reply: '손견이 서생의 당당한 용기를 칭찬했습니다.', sp: '손견', img: 'assets/card_sunjian.jpg' }
      ]},
      { type: 'line', speaker: '조조', img: 'assets/gen_caocao.jpg', badge: '추격 주장', text: '지금 쫓지 않으면 동탁을 놓치오!' },
      { type: 'choice', isTactic: true, prompt: '선택 3. 추격 작전을 정한다.', options: [
        { id: 'c3_3a', label: '매복이 있을 곳을 살핀다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c3_3b', label: '뒤처진 병사를 챙긴다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c3_3c', label: '빠르게 뒤쫓는다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '불타는 성문', img: 'assets/gen_caocao.jpg', hp: 220, pattern: '연습 단계' },
      { key: 'siege', name: '동탁군 후위', img: 'assets/card_dongzhuo.jpg', hp: 260, pattern: '연기가 보기 1개를 2초 가림', hideEvery: 3, hideLabel: '연기' },
      { key: 'duel', name: '서영', img: 'assets/gen_caocao.jpg', hp: 300, pattern: '매복 기습 결전', heroA: 'guanyu', heroB: 'liubei', swapName: '매복장 서영' }
    ],
    quizzes: [
      { cat: 'idiom', q: '여러 영웅이 땅을 나눠 차지하고 맞서는 것은?', o: ['군웅할거', '일석이조', '만사형통', '화룡점정'], a: 0, e: '군웅할거(群雄割據)입니다.' },
      { cat: 'idiom', q: '같은 침상에서 다른 꿈을 꾼다는 말은?', o: ['동상이몽', '수어지교', '도원결의', '일심동체'], a: 0, e: '동상이몽(同床異夢)입니다.' },
      { cat: 'math', q: '책 240권을 수레 8대에 똑같이 실으면 한 대에 몇 권?', o: ['30권', '28권', '32권', '24권'], a: 0, e: '240 ÷ 8 = 30권입니다.' },
      { cat: 'english', q: '‘불’은 영어로?', o: ['fire', 'water', 'wind', 'snow'], a: 0, e: 'fire = 불입니다.' },
      { cat: 'trivia', q: '황제의 도장을 무엇이라 할까?', o: ['옥새', '목검', '병법서', '깃발'], a: 0, e: '옥새는 황제의 권위를 상징하는 도장입니다.' }
    ],
    linesAfter: [
      { speaker: '초선', img: 'assets/gen_diaochan.jpg', badge: '동료 합류', text: '칼이 없어도 할 수 있는 일이 있어요. 글을 되찾는 길이라면 저도 함께하겠어요.' }
    ],
    battleQuotes: { first: '관우: “연기 속에서도 길은 있소.”', wrong: '글방울: “콜록! 다시 천천히 읽어 봐.”', ult: '장비: “도망치지 말고 서라!”', win: '유비: “모두가 땅을 다툴 때, 우리는 사람을 얻읍시다.”' }
  },

  /* ── 4장 ── */
  {
    num: 4, regionId: 'five_passes', storyId: 'five_passes', recLv: 6,
    title: '4장. 오관참장 「천리주단기」', idiom: '천리주단기(千里走單騎)', bg: 'assets/bg_main.jpg',
    reward: { gold: 120, stones: 2, unlock: ['zhaoyun'] },
    introLines: [
      { speaker: '조조', img: 'assets/gen_caocao.jpg', badge: '이별', text: '좋은 옷도, 붉은 말도 주었소. 그래도 가겠소?' },
      { speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '의리', text: '은혜는 잊지 않겠습니다. 그러나 형님이 계신 곳이 제 집입니다.' }
    ],
    steps: [
      { type: 'line', requires: 'c1_1b', speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '기억된 선택', text: '너에게만 말하마. 처음 같이 먹은 밥을 잊은 적이 없다.' },
      { type: 'line', requires: 'c2_1b', speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '기억된 선택', text: '그때의 따뜻한 차도 기억한다.' },
      { type: 'choice', prompt: '선택 1. 떠나기 전 무엇을 할까?', options: [
        { id: 'c4_1a', label: '“지도에 다섯 관문을 표시해요.”', trait: 'wis', reply: '지름길 하나를 미리 발견했습니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c4_1b', label: '“감사의 편지를 남겨요.”', trait: 'ben', reply: '조조가 감동해 통행을 눈감아 주었습니다.', sp: '조조', img: 'assets/gen_caocao.jpg' },
        { id: 'c4_1c', label: '“수레는 제가 지킬게요!”', trait: 'might', reply: '관우가 든든한 작은 목검을 건넸습니다.', sp: '관우', img: 'assets/gen_guanyu.jpg' }
      ]},
      { type: 'line', speaker: '문지기', img: 'assets/card_xiahouyuan.jpg', badge: '닫힌 관문', text: '통행증 없이는 못 지나간다!' },
      { type: 'choice', prompt: '선택 2. 지친 가족 일행이 쉬어 가자고 한다.', options: [
        { id: 'c4_2a', label: '“해 지기 전 거리를 계산해 볼게요.”', trait: 'wis', reply: '가장 알맞은 쉼터를 찾아냈습니다.', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c4_2b', label: '“잠시 쉬어요. 모두 함께 가야 해요.”', trait: 'ben', reply: '마을 노인이 안전한 길을 알려 주었습니다.', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c4_2c', label: '“제가 앞에서 길을 살필게요.”', trait: 'might', reply: '앞쪽의 매복을 먼저 발견했습니다!', sp: '관우', img: 'assets/gen_guanyu.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 관문 돌파 작전을 정한다.', options: [
        { id: 'c4_3a', label: '통행 규칙을 읽고 설득한다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c4_3b', label: '일행을 가운데 두고 지킨다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '관우', img: 'assets/gen_guanyu.jpg' },
        { id: 'c4_3c', label: '말을 몰아 돌파한다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '관우', img: 'assets/gen_guanyu.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '다섯 관문', img: 'assets/gen_caocao.jpg', hp: 200, pattern: '5관문 글자 자물쇠' },
      { key: 'siege', name: '관문지기 연합', img: 'assets/gen_caocao.jpg', hp: 240, pattern: '3문제마다 보기 1개 2초 가림', hideEvery: 3, hideLabel: '관문 봉쇄' },
      { key: 'duel', name: '채양', img: 'assets/gen_lubu.jpg', hp: 300, pattern: '북소리 세 번의 승부', heroA: 'guanyu', heroB: 'guanyu', swapName: '추격장 채양' }
    ],
    quizzes: [
      { cat: 'idiom', q: '말 한 필로 홀로 천 리를 달린다는 말은?', o: ['천리주단기', '오리무중', '작심삼일', '금상첨화'], a: 0, e: '천리주단기(千里走單騎)입니다.' },
      { cat: 'idiom', q: '어려움 끝에 즐거움이 온다는 말은?', o: ['고진감래', '설상가상', '동문서답', '자업자득'], a: 0, e: '고진감래(苦盡甘來)입니다.' },
      { cat: 'math', q: '천 리 길을 하루 200리씩 가면 며칠?', o: ['5일', '4일', '6일', '10일'], a: 0, e: '1,000 ÷ 200 = 5일입니다.' },
      { cat: 'english', q: '‘문’은 영어로?', o: ['gate', 'river', 'cloud', 'book'], a: 0, e: 'gate = 문, 관문입니다.' },
      { cat: 'trivia', q: '관우가 다섯 관문을 지나 찾아간 사람은?', o: ['유비', '원소', '동탁', '손권'], a: 0, e: '관우는 의형제 유비에게 돌아갔습니다.' }
    ],
    linesAfter: [
      { speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '화해', text: '형님, 내가 잘못했소! 역시 우리 형님이오!' },
      { speaker: '조운', img: 'assets/gen_zhaoyun.jpg', badge: '조운 합류!', text: '조자룡입니다. 저도 함께하게 해 주십시오!' }
    ],
    battleQuotes: { first: '관우: “길을 열어 주시오.”', wrong: '글방울: “관문 자물쇠를 다시 살펴보자!”', ult: '관우: “형님께 가는 길이다!”', win: '장비: “역시 우리 형님이오!”' }
  },

  /* ── 5장 ── */
  {
    num: 5, regionId: 'yungjung', storyId: 'three_visits', recLv: 7,
    title: '5장. 융중 「삼고초려」', idiom: '삼고초려(三顧草廬)', bg: 'assets/bg_main.jpg',
    reward: { gold: 130, stones: 1, treasure: '학우선', unlock: ['xushu', 'zhugeliang'] },
    introLines: [
      { speaker: '서서', img: 'assets/gen_xushu.jpg', badge: '서서 합류!', text: '어머니를 모시러 가야 합니다. 융중에 누운 용, 와룡 제갈량을 직접 찾아가셔야 합니다.' },
      { speaker: '동자', img: 'assets/npc_narrator.jpg', badge: '첫 방문', text: '선생님은 아침에 나가셨어요.' }
    ],
    steps: [
      { type: 'choice', prompt: '선택 1. 빈손으로 돌아가야 한다.', options: [
        { id: 'c5_1a', label: '“다음에 오실 날을 여쭤봐요.”', trait: 'wis', reply: '동자가 고맙다며 힌트 두루마리를 주었습니다.', sp: '동자', img: 'assets/npc_narrator.jpg' },
        { id: 'c5_1b', label: '“정성 담은 편지를 남겨요.”', trait: 'ben', reply: '유비가 정성스럽게 편지를 함께 적었습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c5_1c', label: '“내일 새벽에 다시 와요!”', trait: 'might', reply: '장비가 씩씩하게 새벽 당번을 맡았습니다.', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'line', requires: 'c1_1a', speaker: '관우', img: 'assets/gen_guanyu.jpg', badge: '기억된 선택', text: '예전의 그 수수께끼를 내 보자꾸나! (동자가 깔깔 웃으며 서재를 열어 주었습니다.)' },
      { type: 'line', speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '세 번째 방문', text: '또 주무시는 거요? 내가 가서 깨워 올까?' },
      { type: 'choice', prompt: '선택 2. 제갈량이 낮잠에서 깰 때까지 어떻게 기다릴까?', options: [
        { id: 'c5_2a', label: '“기다리며 서재의 지도를 공부해요.”', trait: 'wis', reply: '깬 제갈량이 서생의 눈빛을 눈여겨보았습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c5_2b', label: '“조용히 마당을 쓸어요.”', trait: 'ben', reply: '제갈량이 미소 지으며 따뜻한 차를 내왔습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c5_2c', label: '“장비 아저씨를 붙잡고 있을게요.”', trait: 'might', reply: '한바탕 힘겨루기 끝에 모두 조용해졌습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 제갈량의 지혜 시험을 앞둔 각오는?', options: [
        { id: 'c5_3a', label: '천하의 형세를 그려 보인다', trait: 'wis', effect: 'gateCut', reply: '첫 단계 상대 체력이 15% 줄어듭니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c5_3b', label: '백성 이야기를 들려준다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c5_3c', label: '지키겠다는 각오를 말한다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '닫힌 사립문', img: 'assets/gen_zhugeliang.jpg', hp: 200, pattern: '연습 단계' },
      { key: 'siege', name: '눈길', img: 'assets/gen_zhugeliang.jpg', hp: 240, pattern: '눈보라가 보기 1개를 2초 가림', hideEvery: 3, hideLabel: '눈보라' },
      { key: 'duel', name: '제갈량의 시험', img: 'assets/gen_zhugeliang.jpg', hp: 280, pattern: '지혜 대결', heroA: 'liubei', heroB: 'guanyu', swapName: '와룡 제갈량' }
    ],
    quizzes: [
      { cat: 'idiom', q: '인재를 얻으려 세 번 찾아간다는 말은?', o: ['삼고초려', '도원결의', '계륵', '칠종칠금'], a: 0, e: '삼고초려(三顧草廬)입니다.' },
      { cat: 'idiom', q: '물고기가 물을 만난 듯한 사이는?', o: ['수어지교', '동상이몽', '설상가상', '오리무중'], a: 0, e: '수어지교(水魚之交)입니다.' },
      { cat: 'math', q: '한 번 가는 데 40리일 때 세 번 왕복하면 몇 리?', o: ['240리', '120리', '160리', '200리'], a: 0, e: '왕복 80리 × 3번 = 240리입니다.' },
      { cat: 'english', q: '‘눈(하늘에서 내리는)’은 영어로?', o: ['snow', 'rain', 'wind', 'star'], a: 0, e: 'snow = 눈입니다.' },
      { cat: 'trivia', q: '제갈량의 별명은?', o: ['와룡', '봉추', '호치', '소패왕'], a: 0, e: '누워 있는 용, 와룡(臥龍)입니다.' }
    ],
    linesAfter: [
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '제갈량 합류!', text: '세 번이나 오셨군요. 제 지혜를 보태겠습니다.' },
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '책장 귀환', text: '와, 책장이 한꺼번에 돌아왔어!' }
    ],
    battleQuotes: { first: '제갈량: “천천히 답해 보시지요.”', wrong: '제갈량: “틀림도 배움의 한 걸음입니다.”', ult: '유비: “물고기가 물을 만난 기분이오!”', win: '유비: “선생과 함께라면 두려울 것이 없소.”' }
  },

  /* ── 6장 ── */
  {
    num: 6, regionId: 'changban', storyId: 'changban', recLv: 8,
    title: '6장. 장판파 「단기필마」', idiom: '단기필마(單騎匹馬)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 140, stones: 1, treasure: '적로' },
    introLines: [
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '위기', text: '이대로면 조조군에 따라잡힙니다.' },
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '인의', text: '나를 믿고 온 사람들을 버릴 수는 없소.' }
    ],
    steps: [
      { type: 'line', requires: 'c1_2b', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '탁현에서 온 사람들이 산길을 안내해 주었어!' },
      { type: 'choice', prompt: '선택 1. 긴 피난 행렬을 어떻게 도울까?', options: [
        { id: 'c6_1a', label: '“조를 나눠 번호를 붙여요.”', trait: 'wis', reply: '길 잃는 사람이 한 명도 없어졌습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c6_1b', label: '“아이와 어르신을 수레에 태워요.”', trait: 'ben', reply: '백성들이 서로 식량을 나누며 힘냈습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c6_1c', label: '“뒤쪽은 제가 살필게요!”', trait: 'might', reply: '조운이 서생과 함께 뒤를 든든히 맡았습니다.', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]},
      { type: 'line', speaker: '조운', img: 'assets/gen_zhaoyun.jpg', badge: '충성', text: '아기가 보이지 않습니다. 제가 다녀오겠습니다.' },
      { type: 'choice', prompt: '선택 2. 떠나는 조운에게 무엇을 건넬까?', options: [
        { id: 'c6_2a', label: '“마지막으로 본 곳을 표시한 지도요.”', trait: 'wis', reply: '찾는 길이 훨씬 짧아졌습니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' },
        { id: 'c6_2b', label: '“아기를 감쌀 포대기요.”', trait: 'ben', reply: '따뜻한 포대기 안에서 아두가 울지 않았습니다.', sp: '조운', img: 'assets/gen_zhaoyun.jpg' },
        { id: 'c6_2c', label: '“저도 함성으로 길을 알릴게요.”', trait: 'might', reply: '조운이 큰 힘을 얻어 적진을 뚫었습니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 장판교를 지킬 작전을 정한다.', options: [
        { id: 'c6_3a', label: '나뭇가지로 먼지를 일으킨다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' },
        { id: 'c6_3b', label: '백성이 먼저 건너게 한다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c6_3c', label: '다리 위에 우뚝 선다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '추격대', img: 'assets/gen_caocao.jpg', hp: 240, pattern: '연습 단계' },
      { key: 'siege', name: '겹겹의 포위', img: 'assets/gen_caocao.jpg', hp: 280, pattern: '보기 가림 포위 공격', hideEvery: 3, hideLabel: '포위망' },
      { key: 'duel', name: '하후은', img: 'assets/card_xiahoudun.jpg', hp: 320, pattern: '절반 체력에서 조운 → 장비 교대', heroA: 'zhaoyun', heroB: 'zhangfei', swapName: '추격장 하후은' }
    ],
    quizzes: [
      { cat: 'idiom', q: '혼자서 한 필의 말을 타고 싸움에 나서는 것은?', o: ['단기필마', '삼고초려', '금상첨화', '유비무환'], a: 0, e: '단기필마(單騎匹馬)입니다.' },
      { cat: 'idiom', q: '위험을 무릅쓰고 살아날 가망이 거의 없는 상황은?', o: ['구사일생', '백발백중', '만사형통', '일석이조'], a: 0, e: '구사일생(九死一生)입니다.' },
      { cat: 'math', q: '백성 360명이 30명씩 다리를 건너면 몇 번?', o: ['12번', '10번', '14번', '15번'], a: 0, e: '360 ÷ 30 = 12번입니다.' },
      { cat: 'english', q: '‘다리(강을 건너는)’는 영어로?', o: ['bridge', 'gate', 'mountain', 'fire'], a: 0, e: 'bridge = 다리입니다.' },
      { cat: 'trivia', q: '장판교에서 우레 같은 목소리로 호통친 장수는?', o: ['장비', '주유', '황충', '마초'], a: 0, e: '장비(장익덕)입니다.' }
    ],
    linesAfter: [
      { speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '호통', text: '내가 장익덕이다! 덤빌 자 누구냐!' },
      { speaker: '조운', img: 'assets/gen_zhaoyun.jpg', badge: '감동', text: '주공, 아기는 무사합니다.' }
    ],
    battleQuotes: { first: '조운: “한 사람도 두고 가지 않겠습니다.”', wrong: '글방울: “다시 길을 찾아보자!”', ult: '장비: “여기는 아무도 못 지나간다!”', win: '유비: “자룡, 그대가 무사해서 다행이오.”' }
  },

  /* ── 7장 ── */
  {
    num: 7, regionId: 'redcliff', storyId: 'red_cliffs', recLv: 9,
    title: '7장. 적벽 「고육지계」', idiom: '고육지계(苦肉之計)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 160, stones: 2, treasure: '손자병법', unlock: ['zhouyu', 'sunshangxiang'], retryUnlock: 'sunquan' },
    introLines: [
      { speaker: '주유', img: 'assets/gen_zhouyu.jpg', badge: '동맹', text: '열흘 안에 화살 10만 개를 만들 수 있겠소?' },
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '확신', text: '사흘이면 됩니다.' }
    ],
    steps: [
      { type: 'line', requires: 'c1_2a', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '장세평이 장부를 믿고 군량을 보내 왔어!' },
      { type: 'choice', prompt: '선택 1. 안개 낀 강에서 무엇을 할까?', options: [
        { id: 'c7_1a', label: '“짚단을 몇 개 실을지 계산할게요.”', trait: 'wis', reply: '화살을 예상보다 더 많이 모았습니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c7_1b', label: '“뱃사공들에게 따뜻한 국을 드려요.”', trait: 'ben', reply: '사공들이 힘껏 노를 저어 무사히 돌아왔습니다.', sp: '주유', img: 'assets/gen_zhouyu.jpg' },
        { id: 'c7_1c', label: '“북을 크게 칠게요!”', trait: 'might', reply: '조조군이 놀라 화살을 빗발처럼 쏘았습니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' }
      ]},
      { type: 'line', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '고육지계', text: '노장 황개가 제 몸을 아프게 해서 상대를 속이는 ‘고육지계’를 쓰려 해!' },
      { type: 'choice', prompt: '선택 2. 서생은 황개가 걱정된다.', options: [
        { id: 'c7_2a', label: '“들키지 않게 편지 문장을 다듬어요.”', trait: 'wis', reply: '조조가 거짓 항복 편지를 깜빡 속았습니다.', sp: '주유', img: 'assets/gen_zhouyu.jpg' },
        { id: 'c7_2b', label: '“끝나면 꼭 치료해 드릴게요.”', trait: 'ben', reply: '황개가 호쾌하게 웃으며 고마워했습니다.', sp: '황개', img: 'assets/card_huanggai.jpg' },
        { id: 'c7_2c', label: '“배를 함께 몰겠어요!”', trait: 'might', reply: '선봉 불배에 힘찬 깃발이 올랐습니다!', sp: '황개', img: 'assets/card_huanggai.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 화공 작전을 정한다.', options: [
        { id: 'c7_3a', label: '동남풍이 불 때를 기다린다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c7_3b', label: '피할 배를 미리 준비한다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '주유', img: 'assets/gen_zhouyu.jpg' },
        { id: 'c7_3c', label: '불배를 앞세워 돌진한다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '주유', img: 'assets/gen_zhouyu.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '수군 진영', img: 'assets/gen_caocao.jpg', hp: 260, pattern: '안개가 보기 1개를 2초 가림', hideEvery: 3, hideLabel: '안개' },
      { key: 'siege', name: '쇠사슬 함대', img: 'assets/gen_caocao.jpg', hp: 300, pattern: '연속 정답으로 불길이 번짐', hideEvery: 4, hideLabel: '연기' },
      { key: 'duel', name: '조조의 본선', img: 'assets/gen_caocao.jpg', hp: 340, pattern: '적벽 최종 화공', heroA: 'zhugeliang', heroB: 'zhouyu', swapName: '조조 함대' }
    ],
    quizzes: [
      { cat: 'idiom', q: '제 몸을 괴롭혀 상대를 속이는 꾀는?', o: ['고육지계', '도원결의', '계륵', '백제탁고'], a: 0, e: '고육지계(苦肉之計)입니다.' },
      { cat: 'idiom', q: '원수끼리 한배를 탄 상황은?', o: ['오월동주', '수어지교', '괄목상대', '역지사지'], a: 0, e: '오월동주(吳越同舟)입니다.' },
      { cat: 'math', q: '배 20척이 화살을 5,000개씩 받으면 모두 몇 개?', o: ['100,000개', '50,000개', '10,000개', '25,000개'], a: 0, e: '20 × 5,000 = 100,000개입니다!' },
      { cat: 'english', q: '‘바람’은 영어로?', o: ['wind', 'snow', 'fire', 'star'], a: 0, e: 'wind = 바람입니다.' },
      { cat: 'trivia', q: '적벽에서 불 작전을 도운 바람의 방향은?', o: ['동남풍', '북서풍', '북풍', '서풍'], a: 0, e: '동남풍이 불어 화공이 대성공했습니다.' }
    ],
    linesAfter: [
      { requires: 'c4_1b', speaker: '조조', img: 'assets/gen_caocao.jpg', badge: '기억된 선택', text: '화용도에서 운장, 그때 남긴 편지를 아직 간직하고 있소.' },
      { speaker: '손상향', img: 'assets/gen_sunshangxiang.jpg', badge: '손상향 합류!', text: '활 대신 문제로 겨뤘는데 졌네! 재미있으니 나도 따라갈게!' }
    ],
    battleQuotes: { first: '주유: “바람만 불면 우리가 이긴다.”', wrong: '글방울: “안개가 곧 걷힐 거야!”', ult: '제갈량: “동남풍이여, 지금이오!”', win: '황개: “이 정도 상처는 아무것도 아니오!”' }
  },

  /* ── 8장 ── */
  {
    num: 8, regionId: 'hanzhong', storyId: 'hanzhong', recLv: 10,
    title: '8장. 한중 「계륵」', idiom: '계륵(雞肋)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 160, stones: 3, unlock: ['huangzhong', 'machao'] },
    introLines: [
      { speaker: '마초', img: 'assets/gen_machao.jpg', badge: '서량 기병', text: '몇 해 전부터 이 깃발 아래 있었소. 한중의 길은 내가 압니다.' },
      { speaker: '황충', img: 'assets/gen_huangzhong.jpg', badge: '노장', text: '내 나이가 많다고 빼지 마시오!' }
    ],
    steps: [
      { type: 'line', requires: 'c1_2c', speaker: '장비', img: 'assets/gen_zhangfei.jpg', badge: '기억된 선택', text: '예전의 선봉 깃발을 꺼냈소! 힘이 솟는군!' },
      { type: 'line', requires: 'c7_2b', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '황개 장군에게서 감사 편지가 도착했어!' },
      { type: 'choice', prompt: '선택 1. 노장 황충을 어떻게 도울까?', options: [
        { id: 'c8_1a', label: '“높은 산의 위치를 조사해요.”', trait: 'wis', reply: '정군산의 유리한 봉우리를 찾았습니다.', sp: '황충', img: 'assets/gen_huangzhong.jpg' },
        { id: 'c8_1b', label: '“따뜻한 갑옷을 챙겨 드려요.”', trait: 'ben', reply: '황충이 환하게 웃으며 고마워했습니다.', sp: '황충', img: 'assets/gen_huangzhong.jpg' },
        { id: 'c8_1c', label: '“활쏘기 연습 상대가 될게요.”', trait: 'might', reply: '황충의 활솜씨가 더욱 날카로워졌습니다!', sp: '황충', img: 'assets/gen_huangzhong.jpg' }
      ]},
      { type: 'line', speaker: '조조', img: 'assets/gen_caocao.jpg', badge: '암호', text: '오늘 밤 암호는… 계륵.' },
      { type: 'choice', prompt: '선택 2. 암호의 뜻을 알아냈다!', options: [
        { id: 'c8_2a', label: '“퇴각할 길을 예상해요.”', trait: 'wis', reply: '제갈량이 서생에게 지도를 맡겼습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c8_2b', label: '“다친 적군은 돌려보내요.”', trait: 'ben', reply: '마을 사람들이 유비의 따뜻함에 감동했습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c8_2c', label: '“지금 북을 울려요!”', trait: 'might', reply: '적이 깜짝 놀라 서둘러 물러났습니다!', sp: '장비', img: 'assets/gen_zhangfei.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 정군산 작전을 정한다.', options: [
        { id: 'c8_3a', label: '높은 곳에서 때를 기다린다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c8_3b', label: '쉬어 가며 번갈아 지킨다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c8_3c', label: '산 아래로 내달린다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '마초', img: 'assets/gen_machao.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '산 아래 진지', img: 'assets/gen_caocao.jpg', hp: 260, pattern: '연습 단계' },
      { key: 'siege', name: '정군산', img: 'assets/gen_caocao.jpg', hp: 300, pattern: '암호 방해 (보기 1개 2초 가림)', hideEvery: 3, hideLabel: '계륵 암호' },
      { key: 'duel', name: '하후연', img: 'assets/card_xiahouyuan.jpg', hp: 340, pattern: '정군산 결전', heroA: 'huangzhong', heroB: 'machao', swapName: '장수 하후연' }
    ],
    quizzes: [
      { cat: 'idiom', q: '나이가 들어도 기운이 넘친다는 말은?', o: ['노익장', '작심삼일', '오리무중', '동상이몽'], a: 0, e: '노익장(老益壯): 황충을 대표하는 말입니다.' },
      { cat: 'trivia', q: '버리기는 아깝고 쓰기는 애매한 것을 이르는 말은?', o: ['계륵', '옥새', '학우선', '도원'], a: 0, e: '계륵(雞肋)입니다.' },
      { cat: 'math', q: '화살 72발을 9발씩 묶으면 몇 묶음?', o: ['8묶음', '7묶음', '9묶음', '6묶음'], a: 0, e: '72 ÷ 9 = 8묶음입니다.' },
      { cat: 'english', q: '‘산’은 영어로?', o: ['mountain', 'river', 'bridge', 'star'], a: 0, e: 'mountain = 산입니다.' },
      { cat: 'trivia', q: '정군산에서 활약한 노장은?', o: ['황충', '주유', '맹획', '사마의'], a: 0, e: '황충입니다!' }
    ],
    linesAfter: [
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '한중왕', text: '이 자리는 함께 싸운 모두의 것이오.' },
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '합류', text: '황충, 마초 장군이 합류하고 책장이 거의 다 모였어!' }
    ],
    battleQuotes: { first: '황충: “늙은 활이 어떤지 보여 주마.”', wrong: '글방울: “암호를 다시 천천히 읽어 봐!”', ult: '마초: “비단 갑옷의 돌격이다!”', win: '황충: “하하, 아직 쓸 만하지?”' }
  },

  /* ── 9장 ── */
  {
    num: 9, regionId: 'yiling', storyId: 'yiling', recLv: 11,
    title: '9장. 이릉(백제성) 「백제탁고」', idiom: '백제탁고(白帝託孤)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 170, stones: 2, title: '약속의 수호자' },
    introLines: [
      { speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '도원의 기억', text: '관우와 장비가 차례로 돌아오지 못했습니다. 하지만 도원의 기억은 파티와 함께 끝까지 싸웁니다.' },
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '빈자리', text: '아우들이… 돌아오지 못한다는구나.' }
    ],
    steps: [
      { type: 'choice', prompt: '선택 1. 슬픔에 잠긴 유비에게 무슨 말을 할까?', options: [
        { id: 'c9_1a', label: '“지금 군사를 움직이면 위험해요.”', trait: 'wis', reply: '유비가 깊은 숨을 쉬며 지도를 다시 펼쳤습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c9_1b', label: '“함께 아우들 이야기를 해요.”', trait: 'ben', reply: '유비가 복숭아밭의 따뜻한 추억을 들려주었습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c9_1c', label: '“제가 곁에서 지킬게요.”', trait: 'might', reply: '유비가 쌍고검을 조용히 쓰다듬었습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' }
      ]},
      { type: 'line', speaker: '육손', img: 'assets/card_luxun.jpg', badge: '불타는 숲', text: '더위에 지친 지금이 때다.' },
      { type: 'line', requires: 'c8_2b', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '전에 돌려보낸 사람들이 고마웠다며 강가에 배를 내어 주었어!' },
      { type: 'choice', prompt: '선택 2. 퇴각할 때 무엇을 챙길까?', options: [
        { id: 'c9_2a', label: '“물길 지도요.”', trait: 'wis', reply: '가장 안전한 나루를 찾아냈습니다.', sp: '조운', img: 'assets/gen_zhaoyun.jpg' },
        { id: 'c9_2b', label: '“다친 병사들이요.”', trait: 'ben', reply: '병사들이 서로 부축하며 모두 함께 물러났습니다.', sp: '유비', img: 'assets/gen_liubei.jpg' },
        { id: 'c9_2c', label: '“마지막까지 지킬 깃발이요.”', trait: 'might', reply: '흩어진 병사들이 깃발을 보고 다시 모였습니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 퇴각전 작전을 정한다.', options: [
        { id: 'c9_3a', label: '불이 번지지 않는 길로 간다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c9_3b', label: '한 사람도 뒤처지지 않게 한다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' },
        { id: 'c9_3c', label: '뒤에서 추격을 막는다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '불타는 진영', img: 'assets/card_luxun.jpg', hp: 260, pattern: '연기가 보기 1개를 2초 가림', hideEvery: 3, hideLabel: '연기' },
      { key: 'siege', name: '숲길 포위', img: 'assets/card_luxun.jpg', hp: 280, pattern: '연속 정답으로 탈출!', hideEvery: 3, hideLabel: '불길' },
      { key: 'duel', name: '육손의 추격 (탈출 거리)', img: 'assets/card_luxun.jpg', hp: 340, pattern: '이기는 것이 아닌 지켜 내는 퇴각전', heroA: 'zhaoyun', heroB: 'zhugeliang', swapName: '육손의 추격군' }
    ],
    quizzes: [
      { cat: 'idiom', q: '임금이 떠나며 어린 자식을 믿을 신하에게 맡기는 일은?', o: ['백제탁고', '도원결의', '계륵', '일당백'], a: 0, e: '백제탁고(白帝託孤)입니다.' },
      { cat: 'idiom', q: '몹시 분해 이를 갈고 속을 썩인다는 말은?', o: ['절치부심', '금상첨화', '만사형통', '동상이몽'], a: 0, e: '절치부심(切齒腐心)입니다.' },
      { cat: 'math', q: '병사 150명이 배 6척에 똑같이 타면 한 척에 몇 명?', o: ['25명', '20명', '30명', '24명'], a: 0, e: '150 ÷ 6 = 25명입니다.' },
      { cat: 'english', q: '‘약속’은 영어로?', o: ['promise', 'bridge', 'gate', 'snow'], a: 0, e: 'promise = 약속입니다.' },
      { cat: 'trivia', q: '유비가 백제성에서 뒤를 맡긴 사람은?', o: ['제갈량', '여포', '원소', '동탁'], a: 0, e: '제갈량에게 아들과 백성을 맡겼습니다.' }
    ],
    linesAfter: [
      { speaker: '유비', img: 'assets/gen_liubei.jpg', badge: '백제성 부탁', text: '승상, 내 아들과 백성을 부탁하오. 서생아, 너는 글을 지켜라.' },
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '승계', text: '몸과 마음을 다하겠습니다.' }
    ],
    battleQuotes: { first: '조운: “길은 제가 열겠습니다.”', wrong: '글방울: “울어도 괜찮아. 천천히 하자.”', ult: '조운: “끝까지 지키겠습니다!”', win: '유비: “살아 준 것만으로 고맙소.”' }
  },

  /* ── 10장 ── */
  {
    num: 10, regionId: 'nanman', storyId: 'nanman', recLv: 12,
    title: '10장. 남만 「칠종칠금」', idiom: '칠종칠금(七縱七擒)', bg: 'assets/bg_main.jpg',
    reward: { gold: 180, stones: 3, unlock: ['menghuo', 'zhurong'] },
    introLines: [
      { speaker: '맹획', img: 'assets/gen_menghuo.jpg', badge: '첫 만남', text: '길을 몰라 잡혔을 뿐이다!' },
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '포용', text: '그럼 돌아가서 다시 오시오.' }
    ],
    steps: [
      { type: 'line', requires: 'c6_1b', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '장판파에서 도왔던 어르신의 가족이 남만 길을 안내해 주었어!' },
      { type: 'choice', prompt: '선택 1. 위연이 “또 놓아줘요?”라고 묻는다.', options: [
        { id: 'c10_1a', label: '“왜 졌는지 스스로 알게 해야 해요.”', trait: 'wis', reply: '제갈량이 흐뭇하게 웃으며 부채를 잠시 맡겼습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c10_1b', label: '“마음으로 따라야 오래가요.”', trait: 'ben', reply: '맹획의 병사들마저 감동해 미소 지었습니다.', sp: '맹획', img: 'assets/gen_menghuo.jpg' },
        { id: 'c10_1c', label: '“또 와도 또 이기면 돼요!”', trait: 'might', reply: '위연이 껄껄 웃으며 고개를 끄덕였습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' }
      ]},
      { type: 'line', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '독 안개의 샘', text: '이 샘물은 마시면 말을 못 하게 돼!' },
      { type: 'choice', prompt: '선택 2. 어떻게 건널까?', options: [
        { id: 'c10_2a', label: '“오래된 책에서 해독초를 찾아요.”', trait: 'wis', reply: '책 속 지혜로 해독초를 찾아냈습니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c10_2b', label: '“마을 사람에게 정중히 여쭤요.”', trait: 'ben', reply: '마을 사람이 맑은 샘을 기꺼이 알려 주었습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c10_2c', label: '“제가 먼저 길을 뚫을게요.”', trait: 'might', reply: '안전한 우회로를 빠르게 열어 냈습니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]},
      { type: 'choice', isTactic: true, prompt: '선택 3. 일곱 번째 작전을 정한다.', options: [
        { id: 'c10_3a', label: '지형을 이용해 에워싼다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c10_3b', label: '아무도 다치지 않게 한다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c10_3c', label: '맹획과 당당히 겨룬다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '조운', img: 'assets/gen_zhaoyun.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '밀림 목책', img: 'assets/gen_menghuo.jpg', hp: 260, pattern: '연습 단계' },
      { key: 'siege', name: '코끼리 부대', img: 'assets/gen_menghuo.jpg', hp: 280, pattern: '쿵쿵 진동 압박', hideEvery: 3, hideLabel: '안개' },
      { key: 'duel', name: '맹획 (7회 승부)', img: 'assets/gen_menghuo.jpg', hp: 340, pattern: '사로잡기 → 놓아주기 결전', heroA: 'zhugeliang', heroB: 'zhaoyun', swapName: '남만왕 맹획' }
    ],
    quizzes: [
      { cat: 'idiom', q: '일곱 번 놓아주고 일곱 번 잡는다는 말은?', o: ['칠종칠금', '백제탁고', '도원결의', '계륵'], a: 0, e: '칠종칠금(七縱七擒)입니다.' },
      { cat: 'idiom', q: '처지를 바꾸어 생각한다는 말은?', o: ['역지사지', '동상이몽', '작심삼일', '설상가상'], a: 0, e: '역지사지(易地思之)입니다.' },
      { cat: 'math', q: '만두 49개를 7명이 똑같이 나누면 몇 개씩?', o: ['7개', '6개', '8개', '9개'], a: 0, e: '49 ÷ 7 = 7개입니다.' },
      { cat: 'english', q: '‘친구’는 영어로?', o: ['friend', 'wind', 'star', 'fire'], a: 0, e: 'friend = 친구입니다.' },
      { cat: 'trivia', q: '부채를 든 촉나라의 승상은?', o: ['제갈량', '여포', '조조', '원소'], a: 0, e: '제갈량입니다.' }
    ],
    linesAfter: [
      { speaker: '맹획', img: 'assets/gen_menghuo.jpg', badge: '동료 합류!', text: '일곱 번이나 놓아주다니… 이제 마음으로 따르겠소. 이제 우리는 친구요!' },
      { speaker: '축융 부인', img: 'assets/gen_zhurong.jpg', badge: '동료 합류!', text: '남편이 졌으면 나도 졌지. 대신 다음엔 우리가 앞장서겠어!' }
    ],
    battleQuotes: { first: '맹획: “이번엔 다를 것이다!”', wrong: '글방울: “마음을 얻는 길은 천천히!”', ult: '제갈량: “지혜로 평화를 이루리라.”', win: '맹획: “이제 우리는 친구요.”' }
  },

  /* ── 11장 ── */
  {
    num: 11, regionId: 'wuzhang', storyId: 'wuzhang', recLv: 13,
    title: '11장. 오장원 「국궁진췌」', idiom: '국궁진췌(鞠躬盡瘁)', bg: 'assets/bg_battle.jpg',
    reward: { gold: 250, stones: 3, treasure: '전국옥새', unlock: ['jiangwei'], retryUnlock: 'simayi', isFinale: true },
    introLines: [
      { speaker: '강유', img: 'assets/gen_jiangwei.jpg', badge: '강유 합류!', text: '승상께 배운 것을 전장에서 보이겠습니다.' },
      { speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '미소', text: '좋은 제자를 얻어 마음이 놓이는구나.' }
    ],
    steps: [
      { type: 'line', requires: 'c5_2b', speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '기억된 선택', text: '처음 만난 날, 네가 조용히 마당을 쓸던 것이 생각난다.' },
      { type: 'choice', prompt: '선택 1. 밤늦도록 등불을 켠 제갈량에게 무엇을 할까?', options: [
        { id: 'c11_1a', label: '“할 일을 나눠 적어 드릴게요.”', trait: 'wis', reply: '강유와 함께 일을 나누어 정리했습니다.', sp: '강유', img: 'assets/gen_jiangwei.jpg' },
        { id: 'c11_1b', label: '“오늘은 푹 주무세요.”', trait: 'ben', reply: '제갈량이 따뜻하게 미소 지었습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c11_1c', label: '“보초는 제가 설게요.”', trait: 'might', reply: '진영의 사기가 힘차게 올랐습니다.', sp: '강유', img: 'assets/gen_jiangwei.jpg' }
      ]},
      { type: 'line', requires: 'c10_1b', speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '기억된 선택', text: '맹획이 보낸 식량 수레가 도착했어!' },
      { type: 'choice', isTactic: true, prompt: '선택 2. 사마의에 맞선 마지막 작전을 정한다.', options: [
        { id: 'c11_2a', label: '농사를 지으며 오래 버틴다', trait: 'wis', effect: 'gateCut', reply: '성문 단계 적 체력이 15% 줄어듭니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c11_2b', label: '마을에 피해가 없게 진을 친다', trait: 'ben', effect: 'hpUp', reply: '아군 최대 체력이 15% 늘어납니다!', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c11_2c', label: '앞장서 도전장을 보낸다', trait: 'might', effect: 'energyUp', reply: '필살기 기력이 50%로 시작합니다!', sp: '강유', img: 'assets/gen_jiangwei.jpg' }
      ]},
      { type: 'line', speaker: '제갈량', img: 'assets/gen_zhugeliang.jpg', badge: '부탁', text: '강유, 병법을 맡기마. 서생아, 「지혜의 서」는 네 것이다.' },
      { type: 'choice', isFinalChoice: true, prompt: '선택 3. 서생의 마지막 대답.', options: [
        { id: 'c11_3a', label: '“배운 것을 책으로 남길게요.”', trait: 'wis', reply: '지혜의 서의 마지막 빈 쪽에 황금빛 글자가 새겨졌습니다!', sp: '글방울', img: 'assets/npc_geulbangul.jpg' },
        { id: 'c11_3b', label: '“사람들에게 글을 가르칠게요.”', trait: 'ben', reply: '장터 아이들이 기쁘게 모여들었습니다.', sp: '제갈량', img: 'assets/gen_zhugeliang.jpg' },
        { id: 'c11_3c', label: '“끝까지 지켜 낼게요.”', trait: 'might', reply: '강유와 굳게 손을 맞잡았습니다.', sp: '강유', img: 'assets/gen_jiangwei.jpg' }
      ]}
    ],
    stages: [
      { key: 'gate', name: '위수의 진지', img: 'assets/gen_caocao.jpg', hp: 280, pattern: '연습 단계' },
      { key: 'siege', name: '굳게 닫힌 본진', img: 'assets/gen_caocao.jpg', hp: 320, pattern: '철벽 방패 (보기 가림)', hideEvery: 2, hideLabel: '철벽 방패' },
      { key: 'duel', name: '사마의', img: 'assets/gen_simayi.jpg', hp: 340, pattern: '오답 노트 연동 최종 결전', heroA: 'zhugeliang', heroB: 'jiangwei', swapName: '책사 사마의', useWrongNote: true }
    ],
    quizzes: [
      { cat: 'idiom', q: '몸을 굽혀 온 힘을 다한다는 말은?', o: ['국궁진췌', '도원결의', '계륵', '일석이조'], a: 0, e: '국궁진췌(鞠躬盡瘁)입니다.' },
      { cat: 'idiom', q: '처음 먹은 마음을 끝까지 지킨다는 말은?', o: ['초지일관', '작심삼일', '동문서답', '오리무중'], a: 0, e: '초지일관(初志一貫)입니다.' },
      { cat: 'math', q: '11장의 이야기에서 선택을 3번씩 하면 모두 몇 번?', o: ['33번', '30번', '27번', '36번'], a: 0, e: '11 × 3 = 33번입니다!' },
      { cat: 'english', q: '‘별’은 영어로?', o: ['star', 'snow', 'wind', 'fire'], a: 0, e: 'star = 별입니다.' },
      { cat: 'trivia', q: '제갈량이 마지막으로 진을 친 곳은?', o: ['오장원', '적벽', '호뢰관', '탁현'], a: 0, e: '오장원입니다.' }
    ],
    linesAfter: [
      { speaker: '글방울', img: 'assets/npc_geulbangul.jpg', badge: '완성!', text: '마지막 장이야. 「지혜의 서」가 완성됐어!' },
      { requires: 'c9_1b', speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '도원의 추억', text: '복숭아밭에 선 삼형제의 모습이 책 속에 따뜻하게 떠오릅니다.' },
      { requires: 'c3_2b', speaker: '해설', img: 'assets/npc_narrator.jpg', badge: '기억된 선택', text: '전국옥새를 받으며 “백성에게 돌아가야 할 물건”이라던 유비의 말이 울려 퍼집니다.' }
    ],
    battleQuotes: { first: '제갈량: “약속을 지키러 왔소.”', wrong: '글방울: “마지막까지 포기하지 마!”', ult: '강유: “승상의 뜻을 잇겠습니다!”', win: '사마의: “과연 천하의 인재로다.”' }
  }
];
