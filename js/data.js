/* =====================================================================
 * 삼국지: 지혜의 서(書) — 핵심 데이터 (장수 · 영토 · 스토리 · 사자성어 · 퀴즈)
 * ===================================================================== */

window.GAME_DATA = {
  generals: [
    {
      id: 'liubei',
      name: '유비',
      courtesy: '현덕(玄德)',
      faction: 'shu',
      factionLabel: '촉(蜀)',
      role: '군주 · 보병',
      rarity: 'SSR',
      unlocked: true,
      img: 'assets/gen_liubei.jpg',
      color: '#2e8b6f',
      stats: { atk: 78, wis: 84, hp: 120 },
      skillName: '인의의 맹세',
      skillDesc: '전투 중 아군 사기 +15 및 체력 소량 회복',
      synergy: '도원결의',
      quote: '“작은 선이라도 행하고, 작은 악이라도 하지 마라.”',
      lore: '짚신을 짜며 살던 청년이었지만, 사람을 아끼는 따뜻한 마음 하나로 난세의 수많은 영웅을 곁에 모았다. 백제성에서 마지막 숨을 거둘 때까지도 백성과 벗을 먼저 생각했다.'
    },
    {
      id: 'guanyu',
      name: '관우',
      courtesy: '운장(雲長)',
      faction: 'shu',
      factionLabel: '촉(蜀)',
      role: '무장 · 기병',
      rarity: 'UR',
      unlocked: true,
      img: 'assets/gen_guanyu.jpg',
      color: '#1f7a53',
      stats: { atk: 96, wis: 80, hp: 115 },
      skillName: '청룡언월도',
      skillDesc: '정답 콤보 시 공격력 1.35배 상승',
      synergy: '도원결의',
      quote: '“의리는 산보다 무겁고, 약속은 목숨보다 귀하다.”',
      lore: '조조의 극진한 대우와 황금, 적토마를 마다하고 오직 형님 유비를 찾아 천 리 길을 달린 의리의 상징. 그의 이름은 천 년이 지나도 신의의 대명사로 남았다.'
    },
    {
      id: 'zhangfei',
      name: '장비',
      courtesy: '익덕(翼德)',
      faction: 'shu',
      factionLabel: '촉(蜀)',
      role: '무장 · 보병',
      rarity: 'SSR',
      unlocked: true,
      img: 'assets/gen_zhangfei.jpg',
      color: '#b04a2b',
      stats: { atk: 94, wis: 62, hp: 125 },
      skillName: '장판파의 포효',
      skillDesc: '일기토 강공(强攻) 승리 시 추가 피해',
      synergy: '도원결의',
      quote: '“연인 장비가 여기 있다! 누가 나와 겨루겠느냐!”',
      lore: '불같은 성격에 굵은 눈썹을 지녔지만, 누구보다 형제를 사랑하고 약한 사람을 먼저 감쌌다. 장판교 위에서 단신으로 대군을 멈춰 세운 호탕한 영웅이다.'
    },
    {
      id: 'zhugeliang',
      name: '제갈량',
      courtesy: '공명(孔明)',
      faction: 'shu',
      factionLabel: '촉(蜀)',
      role: '책사 · 군사',
      rarity: 'UR',
      unlocked: false,
      unlockAt: 'yungjung',
      img: 'assets/gen_zhugeliang.jpg',
      color: '#2c7d85',
      stats: { atk: 68, wis: 100, hp: 95 },
      skillName: '와룡의 힌트',
      skillDesc: '퀴즈 보기 2개 제거(무료 충전 1회 추가)',
      synergy: '와룡봉추',
      quote: '“뜻이 조용해야 멀리 갈 수 있고, 배움이 깊어야 천하를 본다.”',
      lore: '유비의 세 번의 방문(삼고초려)에 마음을 열어 초가집을 나선 천재 책사. 오장원에 별이 지는 마지막 밤까지 《출사표》의 다짐을 지킨 충절의 화신이다.'
    },
    {
      id: 'zhaoyun',
      name: '조운',
      courtesy: '자룡(子龍)',
      faction: 'shu',
      factionLabel: '촉(蜀)',
      role: '무장 · 기병',
      rarity: 'SSR',
      unlocked: false,
      unlockAt: 'changban',
      img: 'assets/gen_zhaoyun.jpg',
      color: '#3f6f99',
      stats: { atk: 92, wis: 82, hp: 112 },
      skillName: '백은의 창',
      skillDesc: '오답 피격 1회 방어(전투당 1회)',
      synergy: '오호대장군',
      quote: '“아기를 품은 이 몸, 단 한 걸음도 물러서지 않겠습니다.”',
      lore: '장판파에서 수만 적진 속으로 홀로 뛰어들어 유비의 어린 아들 아두를 품에 안고 무사히 빠져나온 영웅. 언제나 흔들림 없는 충성과 절제의 표본이다.'
    },
    {
      id: 'zhouyu',
      name: '주유',
      courtesy: '공근(公瑾)',
      faction: 'wu',
      factionLabel: '오(吳)',
      role: '책사 · 도독',
      rarity: 'SSR',
      unlocked: false,
      unlockAt: 'redcliff',
      img: 'assets/gen_zhouyu.jpg',
      color: '#c44536',
      stats: { atk: 82, wis: 95, hp: 100 },
      skillName: '적벽의 화계',
      skillDesc: '빠른 정답(5초 이내) 시 화염 추가 피해',
      synergy: '강동의 호랑이',
      quote: '“바람이 불고 음악이 흐르면, 적벽의 하늘도 우리의 것이다.”',
      lore: '음악을 사랑하고 품격이 뛰어났던 오나라의 젊은 명장. 수적 열세에도 흔들리지 않고 적벽에서 조조의 대군을 물리쳐 천하의 균형을 지켜냈다.'
    },
    {
      id: 'caocao',
      name: '조조',
      courtesy: '맹덕(孟德)',
      faction: 'wei',
      factionLabel: '위(魏)',
      role: '군주 · 책사',
      rarity: 'UR',
      unlocked: false,
      unlockAt: 'hanzhong',
      img: 'assets/gen_caocao.jpg',
      color: '#3a4a7a',
      stats: { atk: 86, wis: 96, hp: 118 },
      skillName: '난세의 간웅',
      skillDesc: '사자성어 정답 시 제한시간 +2초 회복',
      synergy: '위나라 개국',
      quote: '“인재만 있다면 출신도, 과거의 허물도 묻지 않겠다.”',
      lore: '시인이자 전략가이자 현실주의 정치가. 수백 번의 실패에도 다시 일어나 북방을 통일하고, 뛰어난 인재를 알아보는 눈으로 시대를 이끌었다.'
    },
    {
      id: 'lubu',
      name: '여포',
      courtesy: '봉선(奉先)',
      faction: 'other',
      factionLabel: '군웅',
      role: '무장 · 기병',
      rarity: 'UR',
      unlocked: false,
      unlockAt: 'hulao',
      img: 'assets/gen_lubu.jpg',
      color: '#8f2d36',
      stats: { atk: 100, wis: 52, hp: 120 },
      skillName: '천하무쌍',
      skillDesc: '일기토 필살기 피해 대폭 상승',
      synergy: '방천화극',
      quote: '“사람 중엔 여포, 말 중엔 적토!”',
      lore: '호뢰관 앞에서 유비·관우·장비 세 영웅이 함께 맞서 싸워야 했던 삼국지 최강의 무장. 압도적인 무예는 지금도 일기토의 전설로 회자된다.'
    }
  ],

  regions: [
    {
      id: 'zhuoxian',
      name: '탁현 · 누상촌',
      idiom: '도원결의(桃園結義)',
      idiomShort: '도원결의',
      x: 78, y: 18,
      faction: 'shu',
      difficulty: 1,
      enemyName: '황건적 두령 장각',
      enemyId: 'zhangfei',
      enemyImg: 'assets/gen_lubu.jpg',
      buff: '초기 아군 거점',
      storyId: 'peach_garden',
      desc: '복숭아꽃이 흐드러지게 핀 정원에서 유비·관우·장비가 의형제를 맺은 출발점입니다.',
      conqueredDefault: true,
      hasDuel: false,
      gateQuestion: {
        q: '“도원결의(桃園結義)”의 참뜻으로 가장 알맞은 것은?',
        options: [
          '복숭아밭에서 서로 다른 사람들이 의형제를 맺고 뜻을 같이함',
          '전쟁에서 이기기 위해 성을 높이 쌓는 전술',
          '맛있는 과일을 많이 수확해 백성에게 나눔',
          '오랜 세월을 기다리며 조용히 힘을 기름'
        ],
        answer: 0,
        explain: '도원결의는 유비·관우·장비가 복숭아나무 아래에서 나라를 구하고 생사를 함께하겠다고 맹세한 이야기에서 유래했습니다.'
      }
    },
    {
      id: 'hulao',
      name: '호뢰관',
      idiom: '일당백(一當百)',
      idiomShort: '일당백',
      x: 68, y: 39,
      faction: 'other',
      difficulty: 1,
      enemyName: '여포 봉선',
      enemyId: 'lubu',
      enemyImg: 'assets/gen_lubu.jpg',
      buff: '승리 시 여포 등용!',
      storyId: 'hulao_pass',
      desc: '난공불락의 관문. 최강의 무장 여포와의 첫 일기토가 기다립니다.',
      conqueredDefault: false,
      hasDuel: true,
      gateQuestion: {
        q: '여포처럼 혼자서 백 명을 상대할 만큼 용맹함을 뜻하는 사자성어는?',
        options: ['일당백(一當百)', '우공이산(愚公移山)', '동문서답(東問西答)', '백발백중(百發百中)'],
        answer: 0,
        explain: '일당백(一當百)은 한 사람이 백 사람을 당해 낸다는 뜻으로, 아주 뛰어난 용맹과 실력을 가리킵니다.'
      }
    },
    {
      id: 'luoyang',
      name: '낙양',
      idiom: '군웅할거(群雄割據)',
      idiomShort: '군웅할거',
      x: 49, y: 26,
      faction: 'wei',
      difficulty: 2,
      enemyName: '조조 맹덕',
      enemyId: 'caocao',
      enemyImg: 'assets/gen_caocao.jpg',
      buff: '지혜(힌트) +1',
      storyId: null,
      desc: '오랜 수도이자 수많은 영웅이 천하를 두고 경쟁하던 중심지입니다.',
      conqueredDefault: false,
      hasDuel: false,
      gateQuestion: {
        q: '여러 영웅이 각자 땅을 차지하고 서로 겨루는 혼란한 시대를 뜻하는 말은?',
        options: ['군웅할거(群雄割據)', '만사형통(萬事亨通)', '자업자득(自業自得)', '온고지신(溫故知新)'],
        answer: 0,
        explain: '군웅할거는 많은 영웅(群雄)이 지역을 나누어(割據) 다투는 형세를 말합니다.'
      }
    },
    {
      id: 'yungjung',
      name: '융중 (초가집)',
      idiom: '삼고초려(三顧草廬)',
      idiomShort: '삼고초려',
      x: 42, y: 54,
      faction: 'other',
      difficulty: 2,
      enemyName: '제갈량의 시험',
      enemyId: 'zhugeliang',
      enemyImg: 'assets/gen_zhugeliang.jpg',
      buff: '승리 시 제갈량 합류!',
      storyId: 'three_visits',
      desc: '눈보라를 뚫고 세 번 찾아간 끝에 천하의 지혜, 와룡 제갈량을 만나는 곳입니다.',
      conqueredDefault: false,
      hasDuel: false,
      gateQuestion: {
        q: '“삼고초려(三顧草廬)”가 오늘날 우리에게 주는 교훈은?',
        options: [
          '훌륭한 인재를 얻기 위해 정성과 예의를 다한다',
          '집을 지을 때는 꼭 세 번 설계도를 바꾼다',
          '친구의 집에 갈 때는 빈손으로 가야 한다',
          '세 번 실수하면 다시는 기회를 주지 않는다'
        ],
        answer: 0,
        explain: '유비가 제갈량의 초가집을 세 번이나 찾아간 일화에서 유래해, 인재를 정성스럽게 모시는 태도를 뜻합니다.'
      }
    },
    {
      id: 'changban',
      name: '장판파',
      idiom: '단기필마(單騎匹馬)',
      idiomShort: '단기필마',
      x: 56, y: 74,
      faction: 'wei',
      difficulty: 2,
      enemyName: '하후돈 · 추격군',
      enemyId: 'caocao',
      enemyImg: 'assets/gen_caocao.jpg',
      buff: '승리 시 조운 합류!',
      storyId: 'changban_zhaoyun',
      desc: '조운이 어린 아두를 품에 안고 홀로 적진을 돌파한 감동의 전장입니다.',
      conqueredDefault: false,
      hasDuel: true,
      gateQuestion: {
        q: '조운처럼 도움 없이 홀로 한 필의 말을 타고 적진에 뛰어든다는 뜻은?',
        options: ['단기필마(單騎匹馬)', '오리무중(五里霧中)', '설상가상(雪上加霜)', '화룡점정(畫龍點睛)'],
        answer: 0,
        explain: '단기필마는 혼자서 말 한 필만 타고 당당하게 나아가는 모습을 표현하는 사자성어입니다.'
      }
    },
    {
      id: 'redcliff',
      name: '적벽',
      idiom: '고육지계(苦肉之計)',
      idiomShort: '고육지계',
      x: 78, y: 69,
      faction: 'wu',
      difficulty: 3,
      enemyName: '주유 공근',
      enemyId: 'zhouyu',
      enemyImg: 'assets/gen_zhouyu.jpg',
      buff: '승리 시 주유 합류!',
      storyId: 'red_cliff',
      desc: '거대한 장강 위 붉은 불꽃이 역사의 물줄기를 바꾼 삼국지 최고의 명장면!',
      conqueredDefault: false,
      hasDuel: true,
      gateQuestion: {
        q: '상대를 속이기 위해 자기 몸의 고통까지 감수하는 계책을 뜻하는 말은?',
        options: ['고육지계(苦肉之計)', '금상첨화(錦上添花)', '일석이조(一石二鳥)', '청출어람(靑出於藍)'],
        answer: 0,
        explain: '적벽대전에서 황개가 일부러 매를 맞아 조조를 속이고 화공에 성공한 이야기에서 유래했습니다.'
      }
    },
    {
      id: 'hanzhong',
      name: '한중',
      idiom: '계륵(雞肋)',
      idiomShort: '계륵',
      x: 24, y: 66,
      faction: 'wei',
      difficulty: 3,
      enemyName: '조조 본군',
      enemyId: 'caocao',
      enemyImg: 'assets/gen_caocao.jpg',
      buff: '승리 시 조조 합류!',
      storyId: null,
      desc: '버리기는 아깝고 먹자니 살이 없는 닭갈비처럼, 조조의 깊은 고민이 담긴 땅입니다.',
      conqueredDefault: false,
      hasDuel: true,
      gateQuestion: {
        q: '“계륵(雞肋)”이 비유하는 상황에 가장 가까운 것은?',
        options: [
          '버리기엔 아깝고, 가지자니 쓸모가 적은 애매한 상태',
          '매우 귀하고 비싸서 아무나 구할 수 없는 보물',
          '작은 실수가 큰 사고로 번지는 위험한 상황',
          '서로 마음을 터놓고 깊이 의지하는 우정'
        ],
        answer: 0,
        explain: '한중 공방전 때 조조가 암호로 “계륵”이라 적자, 양수가 철수 명령임을 알아챈 유명한 고사입니다.'
      }
    },
    {
      id: 'wuzhang',
      name: '오장원',
      idiom: '국궁진췌(鞠躬盡瘁)',
      idiomShort: '국궁진췌',
      x: 21, y: 31,
      faction: 'wei',
      difficulty: 4,
      enemyName: '사마의 · 최종 결전',
      enemyId: 'caocao',
      enemyImg: 'assets/gen_caocao.jpg',
      buff: '천하통일 대장정 완결!',
      storyId: 'wuzhang_star',
      desc: '가을밤 유성처럼 빛났던 제갈량의 마지막 북벌. 몸을 굽혀 힘을 다한 감동의 결전.',
      conqueredDefault: false,
      hasDuel: true,
      gateQuestion: {
        q: '제갈량의 《출사표》에 나오는 “국궁진췌(鞠躬盡瘁)”의 뜻은?',
        options: [
          '몸을 굽혀 온 힘을 다하고 죽을 때까지 최선을 다함',
          '적을 피해 조용히 뒷산으로 물러남',
          '전쟁 대신 상업을 키워 재산을 모음',
          '모든 결정을 하늘의 운에만 맡김'
        ],
        answer: 0,
        explain: '제갈량이 나라와 약속을 위해 마지막 숨까지 바치겠다는 마음을 담은 눈물겨운 명구입니다.'
      }
    }
  ],

  stories: [
    {
      id: 'peach_garden',
      chapter: '제1장 · 복숭아밭의 맹세',
      title: '도원결의: 세 사내의 약속',
      idiom: '도원결의(桃園結義)',
      bg: 'assets/bg_main.jpg',
      scenes: [
        {
          speaker: '유비',
          img: 'assets/gen_liubei.jpg',
          emotion: '결연함',
          text: '백성들이 전쟁과 굶주림에 지쳐 쓰러지고 있습니다. 저 혼자 힘은 작지만, 뜻을 모은다면 세상을 구할 수 있을 것입니다.'
        },
        {
          speaker: '장비',
          img: 'assets/gen_zhangfei.jpg',
          emotion: '호탕함',
          text: '하하! 마침 우리 집 뒤에 복숭아꽃이 만발했소! 셋이서 잔을 들고 하늘에 맹세합시다. 의형제가 되어 끝까지 함께하자고요!'
        },
        {
          speaker: '관우',
          img: 'assets/gen_guanyu.jpg',
          emotion: '묵직한 의리',
          text: '태어난 날은 달라도, 한날한시에 함께 세상을 구할 뜻을 세우는 것… 좋습니다. 이 맹세, 평생 잊지 않겠습니다.'
        }
      ],
      historyTip: '【역사 한 스푼】 실제 정사(《삼국지》)에는 복숭아밭 의식 기록은 없지만, 세 사람이 한 이불을 덮고 잘 만큼 친밀했고 생사를 함께했다는 기록은 뚜렷이 남아 있습니다.',
      challenge: {
        prompt: '【내가 유비라면?】 갓 모인 세 사람, 아직 병사도 돈도 거의 없습니다. 가장 먼저 무엇을 해야 할까요?',
        clueQ: '독해 체크: 지금 세 사람에게 가장 부족하면서도 중요한 출발점은?',
        clueOptions: ['백성들의 믿음과 함께할 명분(뜻)', '화려한 궁궐과 비단 옷', '적의 성을 바로 공격할 공성탑'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 백성의 안전을 지키는 의용군을 모은다',
            type: '인의 · 역사 루트',
            result: '백성들이 스스로 모여들어 의용군의 첫 깃발이 올랐습니다! 유비의 이름은 “백성을 아끼는 사람”으로 퍼져 나갑니다.',
            logic: '힘이 약할 때는 무리한 공격보다 “왜 싸우는가”라는 명분과 민심(신뢰)을 먼저 얻는 것이 장기적으로 가장 강력한 전략입니다.'
          },
          {
            label: 'B. 장사꾼과 부호들을 설득해 군량을 먼저 확보한다',
            type: '논리 · 실리 루트',
            result: '장세평 등 상인들이 세 사람의 진심을 보고 말과 황금을 보내 주었습니다! 든든한 준비로 첫 전투가 훨씬 수월해집니다.',
            logic: '현실적으로 군대가 움직이려면 식량과 장비(보급)가 필수입니다. 진심 어린 설득은 돈보다 큰 신뢰를 만듭니다.'
          },
          {
            label: 'C. 당장 황건적의 본진으로 셋이서 쳐들어간다',
            type: '무용 · 도전 루트',
            result: '장비는 신났지만 관우와 유비가 급히 말렸습니다! 무모한 돌격 대신 정찰부터 하자는 교훈을 얻었습니다.',
            logic: '용기는 소중하지만, 적의 수와 지형을 모른 채 덤비면 큰 피해를 입습니다. 전략은 정보 파악에서 시작됩니다.'
          }
        ]
      }
    },
    {
      id: 'three_visits',
      chapter: '제4장 · 초가집의 세 번 방문',
      title: '삼고초려: 눈 속의 기다림',
      idiom: '삼고초려(三顧草廬)',
      bg: 'assets/bg_main.jpg',
      scenes: [
        {
          speaker: '장비',
          img: 'assets/gen_zhangfei.jpg',
          emotion: '투덜거림',
          text: '형님! 벌써 세 번째입니다! 눈이 이렇게 오는데 저 젊은 선비 하나 보려고 또 밖에서 기다립니까? 제가 밧줄로 묶어 올까요?'
        },
        {
          speaker: '유비',
          img: 'assets/gen_liubei.jpg',
          emotion: '온화한 미소',
          text: '아우야, 참거라. 물고기가 물을 얻듯, 백성을 위해 지혜를 빌리려면 내 자존심쯤은 눈 아래 내려놓아야 한다.'
        },
        {
          speaker: '제갈량',
          img: 'assets/gen_zhugeliang.jpg',
          emotion: '깊은 감동',
          text: '장군께서 이 작은 초가집을 세 번이나 찾아 주시다니… 그 진심에 제 평생의 지혜를 바치겠습니다.'
        }
      ],
      historyTip: '【역사 한 스푼】 정사에도 “선주(유비)가 제갈량을 세 번 방문했다(凡三往, 乃見)”는 기록이 분명히 남아 있습니다. 당시 유비는 47세, 제갈량은 27세였습니다.',
      challenge: {
        prompt: '【내가 제갈량이라면?】 유비의 첫 질문: “천하가 어지럽습니다. 어디로 나아가야 할까요?”',
        clueQ: '독해 체크: 조조(북방)는 매우 강하고, 손권(남동)은 강동을 굳건히 지키고 있습니다. 유비에게 필요한 전략은?',
        clueOptions: ['형주·익주를 얻고 손권과 힘을 합치는 균형(천하삼분지계)', '즉시 조조에게 단독으로 정면 승부를 건다', '군대를 해산하고 평생 산속에 숨는다'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 손권과 동맹하고 형주·익주에 근거지를 세운다 (천하삼분지계)',
            type: '논리 · 역사 루트',
            result: '유비는 무릎을 치며 감탄했습니다! 훗날 적벽대전과 촉한 건국의 청사진이 이 순간 완성되었습니다.',
            logic: '강한 적(조조)과 혼자 싸우는 대신, 중간 세력(손권)과 손잡고 자신만의 기반(형주·익주)을 다지는 완벽한 인과 추론입니다.'
          },
          {
            label: 'B. 당장의 승부보다 백성들의 마음을 얻어 인재를 모은다',
            type: '인의 · 덕치 루트',
            result: '유비의 신념과 완벽히 맞닿아 아군 사기가 크게 올랐습니다. “제갈량은 진정 사람의 마음을 안다”는 평가가 퍼집니다.',
            logic: '전쟁은 땅을 빼앗는 일이지만, 정치는 사람의 마음을 얻는 일입니다. 백성이 따르는 곳엔 반드시 인재가 모입니다.'
          }
        ]
      }
    },
    {
      id: 'red_cliff',
      chapter: '제5장 · 붉은 절벽의 바람',
      title: '적벽대전: 내가 제갈량이라면?',
      idiom: '고육지계(苦肉之計)',
      bg: 'assets/bg_battle.jpg',
      scenes: [
        {
          speaker: '주유',
          img: 'assets/gen_zhouyu.jpg',
          emotion: '긴장감',
          text: '조조의 함대는 수십만, 우리는 겨우 오만… 바람마저 북서풍으로 불면 불화살도 소용없습니다. 정말 묘수가 있습니까?'
        },
        {
          speaker: '제갈량',
          img: 'assets/gen_zhugeliang.jpg',
          emotion: '침착한 확신',
          text: '도독, 하늘의 별과 강의 습기를 살폈습니다. 머지않아 동남풍이 불어올 것입니다. 그 한 번의 기회를 놓치지 마십시오.'
        },
        {
          speaker: '조조',
          img: 'assets/gen_caocao.jpg',
          emotion: '자만과 놀람',
          text: '배를 쇠사슬로 모두 묶었으니 파도에도 흔들리지 않으리라… 어? 저쪽에서 불붙은 배가 다가온다! 동남풍이다!'
        }
      ],
      historyTip: '【역사 한 스푼】 제갈량이 마술로 바람을 부른 것은 연의의 극적인 연출입니다. 실제 역사에서는 계절이 바뀌는 시기(겨울 초입) 장강에서 가끔 부는 동남풍과 주유의 뛰어난 화공이 맞물려 승리했습니다.',
      challenge: {
        prompt: '【내가 제갈량이라면?】 적의 배가 쇠사슬로 촘촘히 묶여 있고 강 위에는 안개가 짙습니다. 어떤 조건을 먼저 활용해야 할까요?',
        clueQ: '독해 체크: “쇠사슬로 묶인 배”의 가장 큰 약점은 무엇일까요?',
        clueOptions: ['불이 한 배에 붙으면 떼어내지 못해 모두 번진다', '배가 너무 빨라 쫓아갈 수 없다', '물고기들이 배를 밀어준다'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 동남풍이 부는 날 기름 실은 배로 화공을 펼친다',
            type: '논리 · 역사 루트',
            result: '거센 불길이 붉은 절벽(적벽)을 환하게 밝혔습니다! 소수의 연합군이 수십만 대군을 물리친 기적이 일어났습니다.',
            logic: '적의 장점(흔들리지 않게 묶음)을 관찰해 역으로 치명적인 약점(불이 번짐)으로 바꾼 최고의 전략적 사고입니다.'
          },
          {
            label: 'B. 짙은 안개를 틈타 적의 화살을 모으는 기만 작전을 먼저 쓴다',
            type: '지혜 · 초선차전',
            result: '허수아비를 실은 배로 하룻밤에 화살 십만 발을 얻었습니다! 군수품 걱정 없이 결전에 임합니다.',
            logic: '자원이 부족할 때는 적의 자원을 역이용하는 발상의 전환이 큰 힘을 발휘합니다.'
          }
        ]
      }
    },
    {
      id: 'wuzhang_star',
      chapter: '제9장 · 오장원의 별',
      title: '출사표: 끝까지 지킨 약속',
      idiom: '국궁진췌(鞠躬盡瘁)',
      bg: 'assets/bg_battle.jpg',
      scenes: [
        {
          speaker: '제갈량',
          img: 'assets/gen_zhugeliang.jpg',
          emotion: '깊은 여운',
          text: '“신은 몸을 굽혀 온 힘을 다하고, 죽은 뒤에야 멈추겠습니다.” 폐하께 올린 출사표의 그 한 줄을 오늘도 마음에 새깁니다.'
        },
        {
          speaker: '조운',
          img: 'assets/gen_zhaoyun.jpg',
          emotion: '눈물 어린 존경',
          text: '승상, 밤바람이 차갑습니다. 제발 건강을 돌보십시오. 백성과 장수들 모두 승상을 믿고 따르고 있습니다.'
        },
        {
          speaker: '제갈량',
          img: 'assets/gen_zhugeliang.jpg',
          emotion: '평온한 미소',
          text: '고맙네, 자룡. 사람이 살다 보면 뜻을 다 이루지 못해도… 진심으로 걸어간 길은 별빛처럼 오래 남아 다음 사람을 비추는 법이지.'
        }
      ],
      historyTip: '【감동 한 스푼】 《출사표》를 읽고 눈물 흘리지 않으면 충신이 아니라는 말이 전해질 만큼, 제갈량의 글에는 선대 군주(유비)와의 약속과 백성을 향한 진심이 고스란히 담겨 있습니다.',
      challenge: {
        prompt: '【마지막 질문】 이길 확률이 낮아도 약속을 위해 최선을 다했던 제갈량의 태도는 오늘날 우리에게 어떤 의미를 줄까요?',
        clueQ: '독해 체크: “국궁진췌, 사이후이(鞠躬盡瘁, 死而後已)”에서 가장 돋보이는 가치는?',
        clueOptions: ['결과가 어떻든 끝까지 책임을 다하는 진심과 성실함', '쉽게 포기하고 다른 편에 붙는 약삭빠름', '자기 이익만 챙기는 이기심'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 결과만큼이나 “끝까지 최선을 다한 과정”이 사람을 감동시킨다',
            type: '인의 · 감동 엔딩',
            result: '오장원의 밤하늘에 밝은 별 하나가 떠올랐습니다. 삼국지의 영웅들은 떠났지만, 지혜와 의리의 이야기는 영원히 남습니다.',
            logic: '역사는 승자만 기억하는 듯하지만, 실제로 사람들의 마음을 울리는 것은 진심으로 최선을 다한 사람의 흔적입니다.'
          },
          {
            label: 'B. 다음 세대(후배)에게 꿈과 기록을 잘 물려주는 것이 진짜 승리다',
            type: '지혜 · 계승 엔딩',
            result: '제갈량은 떠난 뒤에도 병법과 청렴한 삶의 기록을 남겼습니다. 지혜는 세대를 넘어 계속 이어집니다.',
            logic: '한 사람의 힘엔 한계가 있지만, 배움과 기록은 시간을 뛰어넘어 다음 세대를 성장시킵니다.'
          }
        ]
      }
    },
    {
      id: 'hulao_pass',
      chapter: '제2장 · 난세의 관문',
      title: '호뢰관: 셋이 함께 맞서다',
      idiom: '일당백(一當百)',
      bg: 'assets/bg_battle.jpg',
      scenes: [
        {
          speaker: '여포',
          img: 'assets/gen_lubu.jpg',
          emotion: '압도적 기세',
          text: '“사람 중엔 여포, 말 중엔 적토!” 호뢰관을 지나가고 싶다면, 먼저 내 방천화극을 이겨 보아라!'
        },
        {
          speaker: '장비',
          img: 'assets/gen_zhangfei.jpg',
          emotion: '불타는 투지',
          text: '좋다! 삼국지 최강이라고? 내 장팔사모 맛 좀 봐라! 형님들, 뒤를 맡겨 주시오!'
        },
        {
          speaker: '관우',
          img: 'assets/gen_guanyu.jpg',
          emotion: '침착한 협공',
          text: '장비 혼자선 버겁다. 유비 형님, 함께 힘을 합칩시다! 혼자선 막혀도 셋이 모이면 천하도 열립니다.'
        }
      ],
      historyTip: '【역사 한 스푼】 실제 정사에서는 여포를 물리친 주역이 손견군으로 기록되어 있습니다. 소설 《삼국지연의》는 도원결의 삼형제의 우정을 극적으로 보여 주기 위해 “삼영전여포” 명장면을 탄생시켰습니다.',
      challenge: {
        prompt: '【내가 유비라면?】 여포는 혼자서 백 명을 당해내는 천하 최강 무장입니다. 가장 현명한 대응은?',
        clueQ: '독해 체크: 1대1로 이기기 어려운 강한 상대를 만났을 때 우리가 쓸 수 있는 힘은?',
        clueOptions: ['서로의 장점을 모으는 협력과 팀워크', '혼자 자존심을 세우며 끝까지 버티기', '아무 준비 없이 도망치다 혼란에 빠지기'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 장비·관우와 삼각 협공으로 여포의 빈틈을 공략한다',
            type: '논리 · 역사 루트',
            result: '세 영웅의 완벽한 호흡에 천하무쌍 여포도 끝내 말머리를 돌렸습니다! “삼영전여포”의 전설이 탄생했습니다.',
            logic: '개인의 한계는 협동으로 극복할 수 있습니다. 각자의 역할(공격·방어·지원)이 어우러질 때 시너지가 폭발합니다.'
          },
          {
            label: 'B. 아군 병사들의 사기를 먼저 끌어올리며 진영을 지킨다',
            type: '인의 · 리더십 루트',
            result: '겁먹었던 병사들이 유비의 침착한 모습에 용기를 되찾았습니다! 호뢰관 앞에서 연합군의 중심이 바로 섰습니다.',
            logic: '위기 때 리더가 흔들리지 않으면 팀 전체가 안정됩니다. 감정 조절과 격려는 전략만큼 중요한 힘입니다.'
          }
        ]
      }
    },
    {
      id: 'changban_zhaoyun',
      chapter: '제5장 · 눈물의 돌파',
      title: '장판파: 조운의 충성',
      idiom: '단기필마(單騎匹馬)',
      bg: 'assets/bg_battle.jpg',
      scenes: [
        {
          speaker: '조운',
          img: 'assets/gen_zhaoyun.jpg',
          emotion: '굳건한 결의',
          text: '주공의 어린 아들 아두를 반드시 찾아야 합니다. 적진이 수만이라도 단 한 걸음도 물러서지 않겠습니다.'
        },
        {
          speaker: '조조',
          img: 'assets/gen_caocao.jpg',
          emotion: '감탄과 존중',
          text: '어허! 저 백은 갑옷의 장수는 정말 대단하구나. 활을 쏘지 말고 산 채로 데려와라. 저런 영웅은 잃기 아깝다!'
        },
        {
          speaker: '유비',
          img: 'assets/gen_liubei.jpg',
          emotion: '뜨거운 우정',
          text: '자룡아! 그 어린 아기 하나 때문에 하마터면 내 최고의 벗이자 명장을 잃을 뻔했구나. 무사해 주어 정말 고맙다!'
        }
      ],
      historyTip: '【감동 한 스푼】 정사에도 조운이 난전 속에서 아두(후선)와 감부인을 직접 구해 유비에게 데려온 사실이 기록되어 있습니다. 덕분에 조운은 평생 “신뢰의 아이콘”으로 사랑받았습니다.',
      challenge: {
        prompt: '【내가 조운이라면?】 아기를 품에 안고 적진에 둘러싸였습니다. 무리하게 싸울지, 안전하게 빠져나갈지 선택하세요.',
        clueQ: '독해 체크: 지금 조운에게 주어진 가장 중요한 목표(임무)는 무엇일까요?',
        clueOptions: ['아기를 안전하게 유비 곁으로 데려가는 것', '적 장수의 투구를 최대한 많이 빼앗는 것', '적군과 끝없이 말싸움을 벌이는 것'],
        clueAnswer: 0,
        choices: [
          {
            label: 'A. 싸움을 최소화하고 가장 빠른 돌파 경로를 찾아 빠져나간다',
            type: '논리 · 임무 완수 루트',
            result: '조운은 침착한 판단으로 포위망을 뚫고 아두를 무사히 유비에게 안겨 주었습니다! 모두가 눈물로 환영했습니다.',
            logic: '목표가 “아기 보호”라면 쓸데없는 자존심 대결을 피하고 성공 확률을 높이는 경로를 고르는 것이 진정한 프로의 판단입니다.'
          },
          {
            label: 'B. 아기를 갑옷 안에 단단히 품고 백성들과 함께 천천히 이동한다',
            type: '인의 · 배려 루트',
            result: '어려운 순간에도 이웃을 챙긴 조운의 인품에 감동해 모두가 서로를 도와 무사히 다리를 건넜습니다.',
            logic: '속도가 조금 늦어져도 서로 손을 잡으면 누구도 혼자 남지 않습니다. 함께 가는 힘도 위대한 전략입니다.'
          }
        ]
      }
    }
  ],

  idioms: [
    { hanja: '桃園結義', kor: '도원결의', literal: '복숭아밭에서 의를 맺음', meaning: '서로 다른 사람들이 뜻을 같이하여 의형제처럼 굳게 맹세함', origin: '유비·관우·장비가 복숭아나무 아래서 나라를 구하자고 맹세한 이야기', example: '우리 셋은 끝까지 서로 돕기로 도원결의를 맺었어.', level: 1, tag: '의리' },
    { hanja: '三顧草廬', kor: '삼고초려', literal: '초가집을 세 번 돌아봄', meaning: '훌륭한 인재를 얻기 위해 정성과 예의를 다함', origin: '유비가 제갈량을 만나기 위해 눈 속에서 세 번이나 찾아간 일화', example: '감독님은 에이스를 영입하기 위해 삼고초려를 마다하지 않았다.', level: 1, tag: '정성' },
    { hanja: '一當百', kor: '일당백', literal: '하나가 백을 당해냄', meaning: '혼자서 백 명을 맞설 만큼 용맹하고 실력이 뛰어남', origin: '호뢰관 앞의 여포와 장판파의 조운 같은 영웅의 활약', example: '오늘 발표에서 민지는 일당백의 활약을 펼쳤다.', level: 1, tag: '용기' },
    { hanja: '水魚之交', kor: '수어지교', literal: '물과 물고기의 사귐', meaning: '결코 떨어질 수 없는 매우 친밀한 사이', origin: '유비가 제갈량을 얻은 기쁨을 “물고기가 물을 만난 듯하다”고 표현함', example: '두 친구는 서로에게 힘이 되는 수어지교의 관계다.', level: 2, tag: '우정' },
    { hanja: '苦肉之計', kor: '고육지계', literal: '몸을 괴롭히는 계책', meaning: '적을 속이기 위해 자기 희생과 고통까지 감수하는 전략', origin: '적벽대전에서 황개가 거짓 항복을 위해 스스로 매를 맞은 일화', example: '고육지계 끝에 상대의 빈틈을 찾아낼 수 있었다.', level: 2, tag: '지혜' },
    { hanja: '雞肋', kor: '계륵', literal: '닭의 갈비뼈', meaning: '버리기는 아깝고 먹자니 먹을 것이 없는 애매한 상황', origin: '한중 전투에서 조조가 진퇴를 고민하며 내린 암호', example: '오래된 노트북이 고장 나서 계륵 같은 존재가 되었다.', level: 2, tag: '판단' },
    { hanja: '刮目相對', kor: '괄목상대', literal: '눈을 비비고 다시 봄', meaning: '다른 사람의 학식이나 실력이 놀랍게 성장함', origin: '공부에 힘쓴 여몽을 보고 노숙이 깜짝 놀란 고사', example: '방학 동안 영어 실력이 늘어 모두 괄목상대했다.', level: 2, tag: '성장' },
    { hanja: '七縱七擒', kor: '칠종칠금', literal: '일곱 번 놓아주고 일곱 번 잡음', meaning: '상대가 진심으로 승복할 때까지 너그럽게 기다리며 설득함', origin: '제갈량이 남만의 맹획을 일곱 번 사로잡고도 모두 풀어주어 마음을 얻음', example: '진정한 리더십은 억지로 누르는 것이 아니라 칠종칠금의 포용에서 나온다.', level: 3, tag: '포용' },
    { hanja: '泣斬馬謖', kor: '읍참마속', literal: '울면서 마속을 벰', meaning: '사사로운 정을 끊고 공정한 원칙과 법을 지킴', origin: '제갈량이 아끼던 제자 마속의 명령 위반을 눈물로 처벌한 이야기', example: '모두를 위한 규칙이라면 읍참마속의 마음이 필요할 때가 있다.', level: 3, tag: '원칙' },
    { hanja: '單騎匹馬', kor: '단기필마', literal: '홀로 한 필의 말', meaning: '아무런 도움 없이 혼자서 당당하게 적진이나 난관에 맞섬', origin: '장판파에서 조운이 혼자 적진에 뛰어들어 아두를 구한 장면', example: '조운처럼 단기필마로 어려운 도전에 맞섰다.', level: 2, tag: '충성' },
    { hanja: '群雄割據', kor: '군웅할거', literal: '영웅들이 나누어 차지함', meaning: '여러 영웅이 각 지역을 차지해 서로 경쟁하는 시대', origin: '후한 말기 조조·유비·손권·원소 등이 천하를 다툰 시기', example: '요즘 전기차 시장은 마치 군웅할거 시대 같다.', level: 3, tag: '역사' },
    { hanja: '鞠躬盡瘁', kor: '국궁진췌', literal: '몸을 굽혀 힘을 다함', meaning: '맡은 일과 나라를 위해 끝까지 온 힘을 다해 헌신함', origin: '제갈량의 《후출사표》에 담긴 불멸의 다짐', example: '선생님은 제자들을 위해 국궁진췌의 마음으로 가르치셨다.', level: 4, tag: '감동' },
    { hanja: '臥薪嘗膽', kor: '와신상담', literal: '장작 위에서 자고 쓸개를 맛봄', meaning: '목표를 이루기 위해 온갖 어려움과 고통을 참고 견딤', origin: '오왕 부차와 월왕 구천의 고사에서 유래한 인내의 상징', example: '실패를 딛고 와신상담의 각오로 다시 연습에 몰두했다.', level: 2, tag: '인내' },
    { hanja: '畫龍點睛', kor: '화룡점정', literal: '용을 그리고 눈동자를 찍음', meaning: '가장 중요한 마지막 부분을 완성해 전체를 살아나게 함', origin: '장승요가 용 그림에 눈동자를 그리자 하늘로 날아올랐다는 전설', example: '마지막 대사 한 줄이 연극의 화룡점정이었다.', level: 2, tag: '완성' },
    { hanja: '靑出於藍', kor: '청출어람', literal: '푸른빛이 쪽에서 나옴', meaning: '제자나 후배가 스승이나 선배보다 더 훌륭하게 성장함', origin: '쪽풀에서 뽑은 물감이 원래 풀보다 더 푸르다는 《순자》의 비유', example: '이제 제자가 스승을 뛰어넘었으니 정말 청출어람이다.', level: 2, tag: '배움' },
    { hanja: '有備無患', kor: '유비무환', literal: '준비가 있으면 근심이 없음', meaning: '미리 대비해 두면 어려운 일이 닥쳐도 걱정할 필요가 없음', origin: '《서경》에서 강조한 지혜로운 준비의 자세', example: '우산을 미리 챙겨 둔 덕분에 유비무환이었다.', level: 1, tag: '준비' },
    { hanja: '易地思之', kor: '역지사지', literal: '처지를 바꾸어 생각함', meaning: '상대방의 입장에 서서 그 사람의 마음과 상황을 이해함', origin: '맹자의 가르침에서 유래해 공감의 핵심으로 쓰이는 말', example: '다투기 전에 먼저 역지사지의 마음으로 이야기해 보자.', level: 1, tag: '공감' },
    { hanja: '轉禍爲福', kor: '전화위복', literal: '재앙이 바뀌어 복이 됨', meaning: '좋지 않은 일이나 위기를 잘 극복해 오히려 좋은 기회로 만듦', origin: '전국시대 소진의 지혜에서 비롯된 희망의 사자성어', example: '부상 기간에 전략을 깊이 공부해 전화위복의 계기로 삼았다.', level: 2, tag: '희망' },
    { hanja: '溫故知新', kor: '온고지신', literal: '옛것을 익혀 새것을 앎', meaning: '옛 역사와 지혜를 공부해 오늘날의 새로운 해답을 찾아냄', origin: '《논어》에 실린 공자의 명언으로 삼국지를 읽는 이유와도 통함', example: '삼국지에서 배운 지혜를 삶에 쓰는 것이 바로 온고지신이다.', level: 3, tag: '지혜' },
    { hanja: '百戰百勝', kor: '백전백승', literal: '백 번 싸워 백 번 이김', meaning: '철저한 준비와 지혜로 언제나 좋은 결과를 이끌어 냄', origin: '《손자병법》의 “지피지기 백전불태”와 함께 널리 쓰이는 표현', example: '상대를 잘 알고 나를 알면 백전백승에 가까워진다.', level: 1, tag: '전략' }
  ],

  /* 퀴즈 은행 (난이도 1=어린이/초급, 2=청소년/중급, 3=성인/고급, 4=천재/도전) */
  quizzes: {
    idiom: [
      { d: 1, q: '“도원결의”는 어떤 꽃이 핀 정원에서 맺은 약속일까요?', o: ['복숭아꽃', '장미꽃', '해바라기', '민들레'], a: 0, h: '도(桃)는 복숭아를 뜻해요!', e: '유비·관우·장비가 복숭아꽃 핀 정원에서 의형제를 맺었습니다.' },
      { d: 1, q: '유비가 제갈량을 만나기 위해 초가집을 몇 번 찾아갔나요?', o: ['세 번', '한 번', '다섯 번', '열 번'], a: 0, h: '사자성어 첫 글자가 “삼(三)”이에요.', e: '삼고초려(三顧草廬): 정성과 예의를 다해 세 번 찾아갔습니다.' },
      { d: 1, q: '혼자서 백 명을 맞설 만큼 용감한 사람을 뜻하는 사자성어는?', o: ['일당백', '동문서답', '작심삼일', '백발백중'], a: 0, h: '하나(一)가 백(百)을 당해낸다는 뜻!', e: '일당백(一當百)은 매우 뛰어난 용맹과 실력을 뜻합니다.' },
      { d: 1, q: '“미리 준비해 두면 걱정이 없다”를 뜻하는 사자성어는?', o: ['유비무환', '금상첨화', '동문서답', '작심삼일'], a: 0, h: '준비할 비(備), 없을 무(無), 근심 환(患)!', e: '유비무환(有備無患)은 미리 대비하는 지혜를 말합니다.' },
      { d: 1, q: '상대방의 입장에 서서 생각해 본다는 뜻의 사자성어는?', o: ['역지사지', '일석이조', '백발백중', '유비무환'], a: 0, h: '처지(地)를 바꾸어(易) 생각(思)해요!', e: '역지사지(易地思之)는 배려와 공감의 핵심입니다.' },
      { d: 2, q: '물과 물고기처럼 뗄 수 없는 아주 가까운 사이를 뜻하는 말은?', o: ['수어지교', '오리무중', '설상가상', '금상첨화'], a: 0, h: '물 수(水) + 물고기 어(魚)!', e: '유비가 제갈량을 얻은 기쁨을 물고기가 물을 만난 것에 비유했습니다.' },
      { d: 2, q: '상대의 실력이 몰라보게 발전해 “눈을 비비고 다시 본다”는 뜻은?', o: ['괄목상대', '고육지계', '청출어람', '자업자득'], a: 0, h: '여몽이 공부해 달라지자 노숙이 외친 말이에요.', e: '괄목상대(刮目相對)는 큰 성장에 놀라 다시 본다는 뜻입니다.' },
      { d: 2, q: '“버리기엔 아깝고 가지자니 쓸모가 적은 상태”를 닭의 부위에 비유한 말은?', o: ['계륵', '계란', '용미', '호피'], a: 0, h: '조조가 한중 전투에서 남긴 암호예요.', e: '계륵(雞肋)은 닭의 갈비뼈에서 유래한 사자성어입니다.' },
      { d: 2, q: '위기나 불행이 오히려 좋은 기회로 바뀌는 것을 뜻하는 말은?', o: ['전화위복', '설상가상', '오리무중', '자업자득'], a: 0, h: '화(禍)가 바뀌어 복(福)이 된다!', e: '전화위복(轉禍爲福)은 희망과 극복을 상징하는 사자성어입니다.' },
      { d: 2, q: '제자가 스승보다 더 뛰어나게 성장함을 뜻하는 사자성어는?', o: ['청출어람', '화룡점정', '괄목상대', '수어지교'], a: 0, h: '푸른색(靑)이 쪽(藍)에서 나온다!', e: '청출어람(靑出於藍)은 배움과 발전의 기쁨을 표현합니다.' },
      { d: 3, q: '원칙과 공정함을 지키기 위해 아끼는 사람을 눈물로 벌하는 고사성어는?', o: ['읍참마속', '칠종칠금', '와신상담', '파죽지세'], a: 0, h: '제갈량과 제자 마속의 눈물겨운 이야기예요.', e: '읍참마속(泣斬馬謖)은 사사로운 정보다 원칙을 앞세움을 뜻합니다.' },
      { d: 3, q: '일곱 번 잡아도 일곱 번 놓아주어 상대의 마음을 얻었다는 말은?', o: ['칠종칠금', '사면초가', '토사구팽', '어부지리'], a: 0, h: '남만의 맹획을 설득한 제갈량의 포용력!', e: '칠종칠금(七縱七擒)은 진심으로 승복할 때까지 기다리는 포용을 뜻합니다.' },
      { d: 3, q: '옛것을 깊이 익혀 오늘의 새로운 지혜를 얻는다는 《논어》의 말은?', o: ['온고지신', '와신상담', '백전백승', '화룡점정'], a: 0, h: '옛 고(故)를 익혀 새 신(新)을 알아요.', e: '온고지신(溫故知新)은 역사를 배우는 가장 좋은 이유입니다.' },
      { d: 4, q: '제갈량의 《후출사표》에서 “온 힘을 다하고 죽은 뒤에야 멈춘다”와 짝을 이루는 사자성어는?', o: ['국궁진췌', '명약관화', '교언영색', '구밀복검'], a: 0, h: '몸을 굽혀 정성을 다한다는 뜻이에요.', e: '국궁진췌 사이후이(鞠躬盡瘁 死而後已)는 헌신의 대표 명구입니다.' },
      { d: 4, q: '위·촉·오처럼 여러 영웅이 각 지역을 차지하고 대립하는 형세를 가리키는 말은?', o: ['군웅할거', '일망타진', '각골난망', '과유불급'], a: 0, h: '영웅 무리(群雄)가 땅을 나눈다(割據).', e: '후한 말기의 혼란한 정세를 대표하는 표현입니다.' }
    ],
    english: [
      { d: 1, q: '영어 단어 “friend”의 뜻은?', o: ['친구', '왕', '지도', '사과'], a: 0, h: '유비·관우·장비 사이 같은 단어예요.', e: 'friend = 친구, friendship = 우정!' },
      { d: 1, q: '“brave”는 어떤 사람을 설명하는 단어일까요?', o: ['용감한', '졸린', '차가운', '조용한'], a: 0, h: '장판파의 조운을 떠올려 보세요!', e: 'brave = 용감한, courage = 용기입니다.' },
      { d: 1, q: '“king”과 “peace”를 바르게 짝지은 것은?', o: ['왕 · 평화', '말 · 바람', '강 · 불', '산 · 구름'], a: 0, h: '전쟁이 끝나고 모두가 바라는 것!', e: 'king = 왕, peace = 평화입니다.' },
      { d: 1, q: '“river”는 적벽대전이 벌어진 곳과 관련이 깊어요. 뜻은?', o: ['강', '나무', '별', '모래'], a: 0, h: '장강(Yangtze River)!', e: 'river = 강, mountain = 산입니다.' },
      { d: 1, q: '“smile”은 유비처럼 따뜻하게 인사할 때 짓는 이것입니다.', o: ['미소', '눈물', '방패', '구름'], a: 0, h: '웃는 얼굴을 떠올려 보세요!', e: 'smile = 미소, happy = 행복한.' },
      { d: 2, q: '“wisdom”의 뜻으로 알맞은 것은?', o: ['지혜', '무기', '성벽', '폭풍'], a: 0, h: '제갈량을 상징하는 단어예요.', e: 'wisdom = 지혜, wise = 지혜로운.' },
      { d: 2, q: '“loyalty”는 관우와 조운을 대표하는 덕목입니다. 뜻은?', o: ['충성 · 의리', '속도', '행운', '재미'], a: 0, h: '약속을 끝까지 지키는 마음!', e: 'loyalty = 충성심, 의리.' },
      { d: 2, q: '“strategy”는 전쟁에서 제갈량이 가장 잘 쓰는 이것입니다. 뜻은?', o: ['전략 · 계책', '식량', '갑옷', '깃발'], a: 0, h: '적벽대전의 화공처럼 미리 세우는 계획!', e: 'strategy = 전략, strategist = 전략가.' },
      { d: 2, q: '“promise”의 뜻으로 알맞은 것은?', o: ['약속', '비밀', '실수', '여행'], a: 0, h: '도원결의는 세 영웅의 굳은 promise!', e: 'promise = 약속, 약속하다.' },
      { d: 3, q: '“alliance”의 뜻으로 알맞은 것은?', o: ['동맹 · 연합', '항복', '추격', '후퇴'], a: 0, h: '적벽대전에서 유비와 손권이 맺은 것!', e: 'alliance = 동맹, ally = 동맹국/아군.' },
      { d: 3, q: '“compassion”의 뜻으로 가장 가까운 것은?', o: ['연민 · 따뜻한 공감', '분노', '질투', '침묵'], a: 0, h: '유비가 백성을 아끼던 마음과 닮았어요.', e: 'compassion = 타인의 아픔을 이해하는 따뜻한 마음.' },
      { d: 3, q: '“courage”와 가장 비슷한 뜻을 가진 단어는?', o: ['bravery(용기)', 'silence(침묵)', 'shadow(그림자)', 'wealth(부)'], a: 0, h: '두려움 앞에서도 앞으로 나아가는 힘!', e: 'courage = 용기, bravery = 용감함.' },
      { d: 4, q: '“resilience”의 뜻으로 가장 알맞은 것은?', o: ['회복탄력성 · 다시 일어서는 힘', '완벽함', '우연', '명령'], a: 0, h: '수많은 실패에도 다시 일어난 영웅들의 힘!', e: 'resilience = 시련을 딛고 다시 일어서는 회복력.' },
      { d: 4, q: '“integrity”가 뜻하는 핵심 가치는?', o: ['정직과 높은 도덕성(일관됨)', '화려한 웅변술', '빠른 결단', '철저한 비밀'], a: 0, h: '겉과 속이 같고 원칙을 지키는 품격.', e: 'integrity = 진실함, 청렴, 일관된 신념.' }
    ],
    trivia: [
      { d: 1, q: '삼국지 이야기에서 세 나라의 이름이 바르게 묶인 것은?', o: ['위 · 촉 · 오', '고구려 · 백제 · 신라', '진 · 한 · 당', '한 · 중 · 일'], a: 0, h: '조조·유비·손권이 세운 나라들이에요.', e: '삼국지는 위(魏)·촉(蜀)·오(吳) 세 나라의 대서사시입니다.' },
      { d: 1, q: '제갈량이 손에 항상 들고 다니며 지혜의 상징이 된 부채는?', o: ['학우선(깃털 부채)', '철부채', '종이 부채', '대나무 빗'], a: 0, h: '하얀 새 깃털로 만든 부채예요.', e: '학우선(羽扇)은 여유롭고 침착한 책사의 상징이 되었습니다.' },
      { d: 1, q: '관우가 탔던 하루에 천 리를 달린다는 전설의 붉은 명마는?', o: ['적토마', '백룡마', '흑풍마', '황금마'], a: 0, h: '붉을 적(赤) + 토끼 토(兔)!', e: '“사람 중엔 여포, 말 중엔 적토”라는 말이 유명합니다.' },
      { d: 1, q: '지구의 겉면을 가장 넓게 덮고 있는 것은 무엇일까요?', o: ['바다(물)', '사막', '숲', '빙하'], a: 0, h: '지구 표면의 약 70%를 차지해요!', e: '지구 표면의 약 71%가 바다로 덮여 있습니다.' },
      { d: 2, q: '적벽대전은 중국의 어느 큰 강을 배경으로 펼쳐졌나요?', o: ['장강(양쯔강)', '황하', '압록강', '한강'], a: 0, h: '중국 남쪽을 가로지르는 가장 긴 강!', e: '적벽대전은 장강(양쯔강) 중류에서 벌어졌습니다.' },
      { d: 2, q: '제갈량이 유비의 은혜에 보답하며 북벌을 떠나기 전 올린 감동의 글은?', o: ['출사표', '목민심서', '난중일기', '삼국사기'], a: 0, h: '“출사표”를 읽고 울지 않으면 충신이 아니다!', e: '《출사표》는 충절과 진심이 담긴 세계적 명문입니다.' },
      { d: 2, q: '우리나라 역사에서 고구려·백제·신라와 달리 중국 삼국지를 지은 역사가의 책 이름은?', o: ['진수의 《삼국지》', '사마천의 《사기》', '헤로도토스의 《역사》', '공자의 《논어》'], a: 0, h: '나관중의 《삼국지연의》보다 먼저 쓰인 정사!', e: '정사는 진수의 《삼국지》, 소설은 나관중의 《삼국지연의》입니다.' },
      { d: 2, q: '나침반의 바늘(N극)이 항상 가리키는 방향은?', o: ['북쪽', '남쪽', '동쪽', '서쪽'], a: 0, h: '제갈량의 지남거처럼 방향을 찾을 때 써요.', e: '지구 자기장 덕분에 나침반의 N극은 북쪽을 가리킵니다.' },
      { d: 3, q: '유비·관우·장비와 함께 촉나라를 대표하는 ‘오호대장군’에 포함되지 않는 인물은?', o: ['제갈량', '조운', '마초', '황충'], a: 0, h: '책사(군사)는 대장군 5명 목록에서 제외됩니다.', e: '오호대장군은 관우·장비·조운·마초·황충입니다.' },
      { d: 3, q: '지구에서 태양이 가장 높이 뜨고 낮의 길이가 가장 긴 절기는?', o: ['하지', '동지', '춘분', '추분'], a: 0, h: '여름(夏)에 이른 날!', e: '하지(夏至)는 1년 중 낮이 가장 긴 날입니다.' },
      { d: 4, q: '정사 《삼국지》에서 적벽대전 화공을 실제로 건의하고 지휘한 핵심 장수는?', o: ['황개와 주유', '관우와 장비', '마초와 강유', '하후돈과 허저'], a: 0, h: '오나라의 도독과 노장이 중심이었어요.', e: '정사에서는 주유의 지휘와 황개의 화공 제안이 결정적이었습니다.' },
      { d: 4, q: '소설 《삼국지연의》가 완성된 시기로 알려진 중국의 왕조는?', o: ['원말 명초', '당나라 초기', '한나라 중기', '청나라 말기'], a: 0, h: '나관중이 활동하던 14세기 무렵이에요.', e: '나관중이 원말 명초에 민간 설화와 정사를 결합해 집필했습니다.' }
    ],
    nonsense: [
      { d: 1, q: '관우가 가장 좋아하는 과일은?', o: ['청룡… 아니, 청포도!', '수박', '바나나', '딸기'], a: 0, h: '초록빛에 “청”으로 시작해요! (웃고 가세요!)', e: '초록색 청룡언월도와 찰떡궁합인 청포도 개그입니다 😄' },
      { d: 1, q: '세상에서 가장 뜨거운 복숭아는?', o: ['천도복숭아(천 도!)', '황도복숭아', '백도복숭아', '딱딱이복숭아'], a: 0, h: '온도가 1,000도라니!', e: '도원결의 복숭아도 놀랄 1,000도(천도) 복숭아입니다!' },
      { d: 1, q: '아몬드가 죽으면 뭐가 될까요?', o: ['다이아몬드', '피스타치오', '땅콩', '호두'], a: 0, h: 'Die + 아몬드!', e: '국민 넌센스 정답, 다이아몬드(Die-amond)!' },
      { d: 1, q: '세상에서 가장 가난한 왕은?', o: ['최저임금', '세종대왕', '유비왕', '조조왕'], a: 0, h: '“임금”이라는 말이 두 가지 뜻!', e: '하하! 가족 모두가 웃고 가는 말장난 퀴즈입니다.' },
      { d: 2, q: '왕이 넘어지면 뭐가 될까요?', o: ['킹콩', '퀸콩', '잭콩', '땅콩'], a: 0, h: 'King이 쿵! 하고 넘어졌어요.', e: '킹(King) + 쿵 = 킹콩!' },
      { d: 2, q: '소금이 죽으면 무엇이 될까요?', o: ['죽염', '천일염', '꽃소금', '맛소금'], a: 0, h: '죽을 죽(竹)이 아니라 죽을 사(死) 느낌!', e: '웃으며 머리 식히는 죽염 퀴즈입니다!' },
      { d: 2, q: '제갈량이 비 오는 날 가장 싫어하는 나라는?', o: ['오(吳)나라… 아니, “오(雨)”는 날!', '위나라', '촉나라', '한나라'], a: 0, h: '말장난이지만 비가 오면 학우선이 젖어요!', e: '비가 오면 제갈량의 흰 깃털 부채가 눅눅해지겠죠? 😄' },
      { d: 2, q: '차도가 없는 나라는?', o: ['인도', '위나라', '촉나라', '오나라'], a: 0, h: '차도(차길) 말고 인도(사람길)!', e: '사람이 걷는 인도(India)! 유쾌한 지리 넌센스입니다.' },
      { d: 3, q: '세상에서 가장 착한 사자는?', o: ['자원봉사자', '사자성어', '동물의 왕 사자', '불사자'], a: 0, h: '사람을 돕는 “~사자”!', e: '유비 같은 마음을 가진 자원봉사자입니다.' },
      { d: 3, q: '컴퓨터가 가장 좋아하는 음식은?', o: ['칩(감자칩)', '라면', '피자', '떡볶이'], a: 0, h: '반도체에도 들어가는 이름이에요.', e: 'CPU도 먹고 나도 먹는 칩(Chip)!' },
      { d: 4, q: '어른과 아이 모두가 웃을 때, “빵 터졌다”를 영어로 직역하면 나오는 넌센스는?', o: ['브레드(Bread) 폭발!', '케이크 런치', '토스트 댄스', '쿠키 스톱'], a: 0, h: '빵 = Bread!', e: '가족이 함께 웃고 잠시 쉬어 가는 넌센스 문제였습니다.' }
    ]
  }
};

/* 동적 수학 문제 생성기 (난이도 1~4) */
window.generateMathQuestion = function (diff) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  let q, ans, hint, explain;

  if (diff <= 1) {
    const a = rand(3, 19);
    const b = rand(2, 15);
    const op = Math.random() < 0.6 ? '+' : '-';
    if (op === '+') {
      ans = a + b;
      q = `군량미가 ${a}가마 있었는데 ${b}가마가 더 도착했습니다. 모두 몇 가마일까요?`;
      hint = `${a}에 ${b}를 더해 보세요!`;
      explain = `${a} + ${b} = ${ans}가마입니다.`;
    } else {
      const hi = Math.max(a, b) + 4;
      const lo = Math.min(a, b);
      ans = hi - lo;
      q = `화살 ${hi}발 중 ${lo}발을 쏘았습니다. 남은 화살은 몇 발일까요?`;
      hint = `${hi}에서 ${lo}를 빼 보세요!`;
      explain = `${hi} - ${lo} = ${ans}발입니다.`;
    }
  } else if (diff === 2) {
    if (Math.random() < 0.5) {
      const a = rand(4, 12);
      const b = rand(3, 9);
      ans = a * b;
      q = `기병대가 ${a}줄로, 한 줄에 ${b}명씩 섰습니다. 전체 기병은 몇 명일까요?`;
      hint = `${a} × ${b}를 계산해 보세요.`;
      explain = `${a} × ${b} = ${ans}명입니다.`;
    } else {
      const unit = rand(5, 12);
      const groups = rand(3, 7);
      const total = unit * groups;
      ans = unit;
      q = `말 ${total}필을 ${groups}개 부대에 똑같이 나누면 한 부대에 몇 필씩 갈까요?`;
      hint = `${total} ÷ ${groups}를 계산해 보세요.`;
      explain = `${total} ÷ ${groups} = ${ans}필입니다.`;
    }
  } else if (diff === 3) {
    const a = rand(12, 24);
    const b = rand(4, 9);
    const c = rand(5, 25);
    ans = a * b + c;
    q = `본진 병력 ${a}명씩 ${b}부대에 예비대 ${c}명이 합류했습니다. 총 병력은?`;
    hint = `먼저 ${a}×${b}를 구한 뒤 ${c}를 더하세요.`;
    explain = `(${a} × ${b}) + ${c} = ${a * b} + ${c} = ${ans}명입니다.`;
  } else {
    const rate = rand(12, 18);
    const hours = rand(3, 6);
    const dist = rate * hours;
    ans = Math.round(dist / 3) * 3;
    const targetSpeed = rand(4, 6) * 3;
    const totalDist = targetSpeed * rand(4, 7);
    ans = totalDist / targetSpeed;
    q = `성문까지 ${totalDist}리 거리입니다. 기병이 한 시진에 ${targetSpeed}리씩 달린다면 몇 시진이 걸릴까요?`;
    hint = `시간 = 거리 ÷ 속력 (${totalDist} ÷ ${targetSpeed})`;
    explain = `${totalDist} ÷ ${targetSpeed} = ${ans}시진이 걸립니다.`;
  }

  const opts = new Set([ans]);
  while (opts.size < 4) {
    const delta = diff <= 2 ? rand(-6, 6) : rand(-14, 14);
    if (delta !== 0 && ans + delta > 0) opts.add(ans + delta);
  }
  const arr = Array.from(opts).sort(() => Math.random() - 0.5);
  return {
    d: diff,
    q,
    o: arr.map(String),
    a: arr.indexOf(ans),
    h: hint,
    e: explain
  };
};

/* ---------- 사자성어 100선 & 확장 시나리오 8편 병합 ---------- */
if (Array.isArray(window.IDIOMS_100) && window.IDIOMS_100.length >= 50) {
  window.GAME_DATA.idioms = window.IDIOMS_100;
}
if (Array.isArray(window.STORIES_EXT) && window.STORIES_EXT.length >= 6) {
  window.GAME_DATA.stories = window.STORIES_EXT;
}

/* ---------- 중복 없는 사자성어 100선 3유형 퀴즈 생성기 ---------- */
window.generateIdiomQuiz = function (diff, usedKeys) {
  const all = window.GAME_DATA.idioms || [];
  const near = all.filter((it) => Math.abs(it.level - diff) <= 1);
  const pool = near.length >= 12 ? near : all;

  // 3유형: meaning(뜻 맞추기), word(사자성어 맞추기), origin(유래/속뜻)
  const types = ['meaning', 'word', 'origin'];
  let candidates = [];
  pool.forEach((it) => {
    types.forEach((t) => {
      const key = `id_${it.kor}_${t}`;
      if (!usedKeys || !usedKeys.has(key)) candidates.push({ it, t, key });
    });
  });

  if (candidates.length === 0) {
    if (usedKeys) usedKeys.clear();
    pool.forEach((it) => candidates.push({ it, t: 'meaning', key: `id_${it.kor}_meaning` }));
  }

  const pick = candidates[Math.floor(Math.random() * candidates.length)];
  if (usedKeys) usedKeys.add(pick.key);

  const it = pick.it;
  const others = all.filter((x) => x.kor !== it.kor).sort(() => Math.random() - 0.5).slice(0, 3);

  if (pick.t === 'meaning') {
    const rawOpts = [it.meaning, ...others.map((x) => x.meaning)];
    const indexed = rawOpts.map((txt, i) => ({ txt, ok: i === 0 })).sort(() => Math.random() - 0.5);
    return {
      cat: 'idiom',
      d: it.level,
      q: `“${it.kor}(${it.hanja})”의 뜻으로 가장 알맞은 것은?`,
      o: indexed.map((x) => x.txt),
      a: indexed.findIndex((x) => x.ok),
      h: `겉뜻 힌트: ‘${it.literal}’`,
      e: `${it.kor}(${it.hanja}) — ${it.meaning}. (${it.origin})`
    };
  }

  if (pick.t === 'word') {
    const rawOpts = [`${it.kor}(${it.hanja})`, ...others.map((x) => `${x.kor}(${x.hanja})`)];
    const indexed = rawOpts.map((txt, i) => ({ txt, ok: i === 0 })).sort(() => Math.random() - 0.5);
    return {
      cat: 'idiom',
      d: it.level,
      q: `“${it.meaning}”을(를) 뜻하는 사자성어는 무엇일까요?`,
      o: indexed.map((x) => x.txt),
      a: indexed.findIndex((x) => x.ok),
      h: `겉뜻은 ‘${it.literal}’ · 주제: ${it.tag}`,
      e: `정답: ${it.kor}(${it.hanja}) — 예) “${it.example}”`
    };
  }

  const rawOpts = [it.kor, ...others.map((x) => x.kor)];
  const indexed = rawOpts.map((txt, i) => ({ txt, ok: i === 0 })).sort(() => Math.random() - 0.5);
  return {
    cat: 'idiom',
    d: it.level,
    q: `[유래 · 겉뜻 퀴즈] “${it.literal}”에서 비롯되었으며, ${it.origin}와 관련된 사자성어는?`,
    o: indexed.map((x) => x.txt),
    a: indexed.findIndex((x) => x.ok),
    h: `한자 힌트: ${it.hanja}`,
    e: `${it.kor}(${it.hanja}): ${it.meaning}`
  };
};

