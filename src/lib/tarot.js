const major = [
['the-fool','바보','The Fool','새로운 시작과 가능성의 문이 열려 있어요. 완벽한 준비보다 작은 첫걸음이 중요한 때예요.','충동적인 선택이나 준비 부족을 조심하세요. 두려움 때문에 기회를 놓치고 있지는 않은지도 돌아보세요.'],
['the-magician','마법사','The Magician','이미 필요한 도구와 능력을 갖추고 있어요. 생각을 행동으로 옮기면 기회를 현실로 만들 수 있어요.','능력을 흩뜨리거나 말만 앞세우지 마세요. 목표를 분명히 하고 집중력을 되찾아야 해요.'],
['high-priestess','여사제','The High Priestess','서두르기보다 조용히 관찰하고 직감을 살펴보세요. 아직 드러나지 않은 정보가 있을 수 있어요.','불안과 직감을 혼동하지 마세요. 중요한 사실을 외면하거나 속마음을 지나치게 감추지 않는 것이 좋아요.'],
['the-empress','여황제','The Empress','풍요와 돌봄, 창의성이 자라나는 흐름이에요. 관계와 계획에 정성을 들이면 좋은 결실을 기대할 수 있어요.','자신이나 주변을 돌보는 일이 소홀해졌을 수 있어요. 지나친 의존이나 과소비도 점검해 보세요.'],
['the-emperor','황제','The Emperor','질서와 책임감이 힘을 발휘하는 시기예요. 계획을 세우고 기준을 지키면 안정적으로 나아갈 수 있어요.','고집이나 통제하려는 태도가 흐름을 막을 수 있어요. 유연하게 의견을 듣는 자세가 필요해요.'],
['hierophant','교황','The Hierophant','경험 있는 사람의 조언과 검증된 방법이 도움이 돼요. 기본기를 다지고 배움의 기회를 잡아보세요.','남의 기준만 따르거나 형식에 얽매이지 마세요. 자신에게 맞는 방식을 찾을 필요가 있어요.'],
['the-lovers','연인','The Lovers','마음이 통하는 관계와 중요한 선택을 상징해요. 무엇이 진짜 소중한지 생각하고 솔직하게 소통하세요.','관계의 불균형이나 가치관의 충돌을 살펴보세요. 외로움만으로 선택하지 않는 것이 좋아요.'],
['the-chariot','전차','The Chariot','목표를 향해 나아갈 추진력이 생기는 흐름이에요. 방향을 정하고 꾸준히 움직이면 성취에 가까워져요.','의욕이 앞서 방향을 잃거나 무리하고 있지는 않나요? 속도를 조절하고 우선순위를 정하세요.'],
['strength','힘','Strength','부드러운 용기와 인내가 큰 힘을 발휘해요. 감정을 다스리고 꾸준히 노력하면 어려움을 넘을 수 있어요.','자신감이 흔들리거나 감정을 억누르고 있을 수 있어요. 자신을 몰아붙이기보다 회복할 시간을 주세요.'],
['the-hermit','은둔자','The Hermit','잠시 멈춰 내면의 목소리를 듣는 시간이 필요해요. 혼자 생각을 정리하면 중요한 답을 찾을 수 있어요.','혼자 모든 것을 해결하려다 고립되지 않도록 하세요. 필요할 때 주변에 도움을 요청해도 괜찮아요.'],
['wheel-of-fortune','운명의 수레바퀴','Wheel of Fortune','변화와 전환점의 기운이에요. 예상하지 못한 기회가 찾아오면 열린 마음으로 흐름을 살펴보세요.','변화를 거부하거나 통제할 수 없는 일에 매달리지 마세요. 지금 할 수 있는 선택에 집중하세요.'],
['justice','정의','Justice','균형과 공정함이 중요한 시기예요. 사실을 차분히 확인하고 책임 있는 선택을 하면 신뢰를 얻을 수 있어요.','한쪽으로 치우친 판단이나 책임 회피를 경계하세요. 감정보다 사실을 먼저 확인하는 것이 좋아요.'],
['the-hanged-man','매달린 사람','The Hanged Man','잠시 멈추면 다른 관점이 보여요. 당장 결론을 내리기보다 기다림과 관점의 전환이 도움이 돼요.','불필요하게 미루거나 희생을 반복하고 있지는 않나요? 멈춤의 이유를 확인하고 작은 행동을 시작하세요.'],
['death','죽음','Death','끝맺음은 새로운 시작의 자리이기도 해요. 오래된 방식을 내려놓으면 다음 단계로 나아갈 공간이 생겨요.','변화를 두려워해 끝난 일을 붙잡고 있을 수 있어요. 정리할 것과 지킬 것을 구분해 보세요.'],
['temperance','절제','Temperance','서로 다른 요소를 조화롭게 섞는 균형의 카드예요. 서두르지 말고 꾸준한 조율을 이어가세요.','극단적인 선택이나 조급함을 피하세요. 생활 리듬과 감정의 균형을 회복하는 것이 먼저예요.'],
['the-devil','악마','The Devil','유혹과 집착을 알아차릴 때 선택의 자유가 커져요. 나를 묶고 있는 습관이 무엇인지 살펴보세요.','불건강한 의존이나 반복되는 습관에서 벗어날 기회예요. 작은 경계를 세우고 도움을 구해도 좋아요.'],
['the-tower','탑','The Tower','갑작스러운 변화가 낡은 틀을 흔들 수 있어요. 불편한 진실을 인정하면 더 단단한 기반을 만들 수 있어요.','변화를 무조건 막으려 하지 마세요. 당황스러운 상황에서도 사실을 확인하고 안전한 순서로 대응하세요.'],
['the-star','별','The Star','희망과 회복, 영감의 카드예요. 당장 큰 결과가 없어도 자신을 믿고 작은 가능성을 키워보세요.','희망을 잃거나 자신을 과소평가하지 마세요. 회복을 위한 현실적인 계획부터 세우는 것이 좋아요.'],
['the-moon','달','The Moon','불확실한 상황에서 감정과 상상이 커질 수 있어요. 섣불리 단정하지 말고 정보를 차분히 확인하세요.','막연한 두려움이 걷히고 진실이 드러나는 흐름이에요. 혼란을 키우는 오해를 풀어보세요.'],
['the-sun','태양','The Sun','기쁨과 자신감, 명료함을 상징해요. 성과를 나누고 밝은 태도로 기회를 맞이해 보세요.','잠시 흐린 날일 뿐 가능성이 사라진 것은 아니에요. 기대를 조정하고 작은 즐거움을 회복하세요.'],
['judgement','심판','Judgement','지난 경험을 돌아보고 새로운 결정을 내릴 때예요. 미뤄둔 목표에 다시 응답해 보세요.','과거의 후회나 타인의 평가에 갇히지 마세요. 자신을 용서하고 다음 행동을 정하는 것이 중요해요.'],
['the-world','세계','The World','한 주기의 완성과 성취를 상징해요. 지금까지의 노력을 인정하고 다음 목표를 준비하세요.','마무리가 조금 더 필요할 수 있어요. 마지막 점검을 하고 미완성된 일을 정리해 보세요.']
];
const ranks = [
['에이스','Ace', '시작의 씨앗이 놓였어요. 새로운 기회와 가능성을 발견하고 작게 실행해 보세요.','시작할 에너지가 막혀 있어요. 준비를 단순하게 하고 첫 단계를 작게 나눠보세요.'],
['2','Two','선택과 균형이 중요해요. 두 가지 가능성을 비교하고 우선순위를 정하세요.','결정을 미루거나 균형을 잃기 쉬워요. 선택 기준을 분명히 해보세요.'],
['3','Three','협력과 확장이 이루어지는 흐름이에요. 주변과 성과를 나누고 다음 단계를 계획하세요.','협업의 엇박자나 계획의 지연을 점검하세요. 역할과 기대를 다시 맞춰보세요.'],
['4','Four','안정과 기반을 다지는 때예요. 지금 가진 것을 정리하고 휴식도 챙기세요.','정체되거나 지나치게 움켜쥐고 있을 수 있어요. 작은 변화와 유연함을 더해보세요.'],
['5','Five','도전과 갈등이 성장의 계기가 될 수 있어요. 감정적으로 반응하기보다 배울 점을 찾으세요.','갈등이 잦아들거나 회복의 실마리가 보여요. 타협할 부분과 지킬 기준을 구분하세요.'],
['6','Six','나눔과 회복, 인정의 흐름이에요. 도움을 주고받으며 관계의 온기를 키워보세요.','과거에 머물거나 인정에 매달리지 않도록 하세요. 지금의 필요에 집중하세요.'],
['7','Seven','점검과 인내가 필요해요. 여러 선택지 중 현실적인 방향을 고르고 꾸준히 지켜보세요.','망설임이나 방어적인 태도가 기회를 좁힐 수 있어요. 불필요한 걱정을 내려놓으세요.'],
['8','Eight','움직임과 숙련의 시기예요. 반복과 연습이 실력을 만들고 진행 속도를 높여줄 거예요.','진행이 늦어지거나 방향이 흐려질 수 있어요. 방해 요소를 줄이고 계획을 다시 세우세요.'],
['9','Nine','결실이 가까워지고 있어요. 지금까지의 노력을 인정하고 마지막까지 페이스를 유지하세요.','피로가 쌓였거나 지나친 경계심이 생겼을 수 있어요. 회복과 도움 요청을 미루지 마세요.'],
['10','Ten','하나의 과정이 정점에 이르렀어요. 성과를 정리하고 책임을 나누며 다음 주기를 준비하세요.','부담을 혼자 떠안지 마세요. 덜어낼 일을 정하고 우선순위를 조정할 때예요.'],
['페이지','Page','호기심과 배움의 메시지가 찾아와요. 새로운 정보를 열린 마음으로 받아들이세요.','산만함이나 미숙한 대응을 조심하세요. 확인한 뒤 약속하고 차근차근 익히세요.'],
['기사','Knight','행동력과 추진력이 필요한 때예요. 목표를 정하고 적극적으로 움직이되 속도를 조절하세요.','성급함이나 방향 없는 돌진을 경계하세요. 행동 전에 목적과 영향을 점검하세요.'],
['여왕','Queen','성숙한 감각과 돌봄이 빛나요. 자신의 강점을 믿고 주변과 따뜻하게 소통하세요.','자기 돌봄이 부족하거나 감정이 흔들릴 수 있어요. 경계를 세우고 에너지를 회복하세요.'],
['왕','King','책임감과 숙련된 판단이 힘을 발휘해요. 큰 그림을 보고 안정적으로 이끌어 보세요.','권위적 태도나 통제 욕구를 조심하세요. 유연하게 듣고 책임을 나누는 것이 좋아요.']
];
const suits = [
['wands','완드','Wands','열정과 행동','새로운 의욕과 도전, 창의적인 추진력에 관한 메시지예요.'],
['cups','컵','Cups','감정과 관계','마음의 교류와 감정, 관계의 흐름에 관한 메시지예요.'],
['swords','소드','Swords','생각과 판단','생각과 대화, 결정과 갈등을 다루는 메시지예요.'],
['pentacles','펜타클','Pentacles','현실과 물질','돈과 일상, 공부와 실질적인 성과에 관한 메시지예요.']
];
const cards = major.map((c,i)=>({id:c[0],ko:c[1],name:c[2],arcana:'major',image:`https://cdn.tarostarot.com/cards/${String(i).padStart(2,'0')}-${['TheFool','TheMagician','TheHighPriestess','TheEmpress','TheEmperor','TheHierophant','TheLovers','TheChariot','Strength','TheHermit','WheelOfFortune','Justice','TheHangedMan','Death','Temperance','TheDevil','TheTower','TheStar','TheMoon','TheSun','Judgement','TheWorld'][i]}.webp`,upright:c[3],reversed:c[4],keywords:c[3].split(/[,. ]+/).filter(Boolean).slice(0,4)}));
for (const [suitId,suitKo,suitEn,theme,context] of suits) {
  ranks.forEach((r,i)=>{
    const n=i+1, fileNum=String(n).padStart(2,'0');
    cards.push({id:`${suitId}-${fileNum}`,ko:`${suitKo} ${r[0]}`,name:`${r[1]} of ${suitEn}`,arcana:'minor',suit:suitId,image:`https://cdn.tarostarot.com/cards/${suitEn}${fileNum}.webp`,upright:`${r[2]} ${context}`,reversed:`${r[3]} ${context}`,keywords:[theme,r[1]]});
  });
}
export const TAROT_CARDS = cards;
export const TAROT_CREDIT = '타로 카드 데이터: Taro’s Tarot (CC BY 4.0). 원본 1909 Rider–Waite–Smith 카드 이미지: 퍼블릭 도메인.';

const categories = {
  romance:{name:'연애운',icon:'♡',focus:['cups','the-lovers','the-empress','the-star'],intro:'마음의 흐름과 관계의 가능성을 살펴봅니다.',advice:'상대의 마음을 단정하기보다 솔직한 대화와 존중을 우선해 보세요.'},
  money:{name:'금전운',icon:'◇',focus:['pentacles','the-emperor','wheel-of-fortune','the-magician'],intro:'돈과 소비, 현실적인 기회에 관한 상징을 읽습니다.',advice:'큰 결정보다는 지출을 점검하고 현실적인 계획을 세우는 것이 좋아요.'},
  study:{name:'학업운',icon:'✧',focus:['swords','pentacles','the-hermit','the-magician'],intro:'배움과 집중, 목표를 향한 흐름을 살펴봅니다.',advice:'작은 목표를 세우고 반복해서 실천하는 것이 가장 큰 도움이 됩니다.'},
  relationship:{name:'대인관계운',icon:'❀',focus:['cups','the-lovers','temperance','justice'],intro:'주변 사람들과의 소통과 협력에 관한 메시지입니다.',advice:'상대의 입장을 듣되 자신의 경계와 생각도 분명히 표현해 보세요.'},
  overall:{name:'오늘의 종합운',icon:'☼',focus:['the-sun','the-world','wheel-of-fortune','the-star'],intro:'오늘의 전반적인 흐름과 기억할 조언을 살펴봅니다.',advice:'결과를 서두르기보다 지금 할 수 있는 한 가지 행동에 집중해 보세요.'}
};
export const TAROT_CATEGORIES = categories;

// 각 카드의 핵심 정·역방향 의미를 카테고리와 스프레드 위치에 맞게 풀어내는 해석 규칙입니다.
// 카드 선택 알고리즘과는 독립되어 있으며, 동일 카드 조합의 선택 결과에는 영향을 주지 않습니다.
export const TAROT_POSITIONS = [
  { id: 'current', label: '현재의 흐름' },
  { id: 'coming', label: '다가오는 가능성' },
  { id: 'advice', label: '나에게 필요한 조언' }
];

const categoryLens = {
  romance: {
    subject: '호감의 표현, 서로의 기대, 관계의 속도와 감정적 경계',
    current: '상대와 나 사이의 감정 교류와 현재 관계에서 반복되는 모습을 살펴보세요.',
    coming: '새로운 만남이나 관계의 변화가 생긴다면 말보다 꾸준한 태도와 상호 존중을 기준으로 살펴보세요.',
    advice: '마음을 솔직하게 전하되 상대의 선택도 존중하고, 나의 감정적 경계 역시 지켜주세요.'
  },
  money: {
    subject: '수입과 지출의 균형, 소비 습관, 일과 사업에서 현실적으로 만들 수 있는 기회',
    current: '현재의 소비 패턴과 자원 배분, 일에서 얻는 보상 사이의 균형을 점검해 보세요.',
    coming: '새로운 수입원이나 지출 변화의 가능성을 살피되 조건과 위험을 충분히 확인하세요.',
    advice: '큰 결정을 서두르지 말고 예산과 우선순위를 먼저 정한 뒤 작은 행동부터 실행하세요.'
  },
  study: {
    subject: '학습 계획, 집중력, 반복 연습과 성취를 쌓는 방식',
    current: '현재 공부 습관과 이해가 잘 되는 부분, 막히는 부분을 구체적으로 구분해 보세요.',
    coming: '새로운 과제나 평가에서 배운 것을 활용할 기회가 생길 수 있으니 꾸준한 복습을 이어가세요.',
    advice: '목표를 작게 나누고 매일 실천할 분량을 정해 반복하는 것이 도움이 됩니다.'
  },
  relationship: {
    subject: '대화의 방식, 신뢰, 협력과 서로 존중하는 경계',
    current: '주변 사람들과 주고받는 말과 행동, 관계에서 느끼는 부담의 균형을 살펴보세요.',
    coming: '협력하거나 오해를 풀 기회가 생기면 먼저 듣고 사실을 확인하는 태도가 중요해요.',
    advice: '상대의 입장을 존중하면서도 자신의 생각과 가능한 범위를 분명하게 표현하세요.'
  },
  overall: {
    subject: '일상의 우선순위, 에너지 배분, 주변 상황과 선택의 균형',
    current: '요즘 가장 많은 에너지를 쓰는 일과 실제로 중요한 일을 비교해 보세요.',
    coming: '일상에 작은 변화가 생기면 유연하게 대응하고 새롭게 열린 선택지를 살펴보세요.',
    advice: '모든 일을 한 번에 해결하려 하지 말고 지금 할 수 있는 한 가지에 집중하세요.'
  }
};

const positionLead = {
  current: (categoryName, subject, base, detail) => `${categoryName}의 현재 흐름은 ${subject}와 관련해 이렇게 나타나요. ${base} ${detail}`,
  coming: (categoryName, subject, base, detail) => `${categoryName}에서 다가오는 가능성은 ${subject}를 통해 살펴볼 수 있어요. ${base} ${detail}`,
  advice: (categoryName, subject, base, detail) => `${categoryName}에서 지금 필요한 조언은 ${subject}를 다루는 태도예요. ${base} ${detail}`
};

const interpretationMap = new Map();
for (const card of cards) {
  for (const [categoryId, category] of Object.entries(categories)) {
    const lens = categoryLens[categoryId];
    for (const reversed of [false, true]) {
      const orientation = reversed ? 'reversed' : 'upright';
      const core = reversed ? card.reversed : card.upright;
      for (const position of TAROT_POSITIONS) {
        const detail = lens[position.id];
        const meaning = positionLead[position.id](category.name, lens.subject, core, detail);
        interpretationMap.set(`${card.id}|${categoryId}|${orientation}|${position.id}`, meaning);
      }
    }
  }
}

export const TAROT_INTERPRETATION_COUNT = interpretationMap.size;
export function getTarotInterpretation(cardId, categoryId, reversed, positionId) {
  const category = categories[categoryId] ? categoryId : 'overall';
  const orientation = reversed ? 'reversed' : 'upright';
  const position = TAROT_POSITIONS.some(item => item.id === positionId) ? positionId : 'current';
  return interpretationMap.get(`${cardId}|${category}|${orientation}|${position}`) || '';
}

function hashSeed(text){let h=2166136261;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function random(seed){let x=seed>>>0;return()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};}
export function drawTarot(metrics,categoryId){
  const category=categories[categoryId]||categories.overall;
  const signature=['face_ratio','left_eye_open','right_eye_open','left_eye_angle','right_eye_angle','nose_width','mouth_width'].map(k=>Number(metrics[k]||0).toFixed(4)).join('|');
  // 같은 얼굴 특징값과 같은 운세 분야는 언제나 같은 카드 조합을 반환합니다.
  const seed=hashSeed(`${signature}|${categoryId}`),rand=random(seed);
  const pool=[...cards];
  const chosen=[];
  for(let slot=0;slot<3;slot++){
    const weights=pool.map(card=>{
      const focused=category.focus.some(x=>x===card.id||x===card.suit);
      const majorBoost=card.arcana==='major'?(slot===2?1.2:0.65):1;
      return (focused?2.7:1)*majorBoost*(0.75+rand()*0.5);
    });
    const total=weights.reduce((a,b)=>a+b,0);let pick=rand()*total,index=0;
    for(;index<weights.length-1;index++){pick-=weights[index];if(pick<=0)break;}
    const [card]=pool.splice(index,1);const isReversed=rand()<0.28;const position=TAROT_POSITIONS[slot];chosen.push({...card,reversed:isReversed,meaning:getTarotInterpretation(card.id,categoryId,isReversed,position.id),position:position.label,positionId:position.id});
  }
  const upright=chosen.filter(c=>!c.reversed).length;
  const score=Math.max(55,Math.min(98,68+upright*7+Math.round(rand()*9)));
  const focusCards=chosen.map(c=>`${c.ko}${c.reversed?' 역방향':' 정방향'}`).join(' · ');
  const summary=`${category.name}에서는 ${chosen[0].ko} 카드가 보여주는 현재의 흐름을 이해하고, ${chosen[1].ko} 카드가 상징하는 가능성을 살펴보는 것이 중요해요. 마지막 ${chosen[2].ko} 카드는 지금 실천할 조언을 전합니다. 세 장의 메시지는 ${upright>=2?'움직임과 가능성을 살리는 방향':'속도를 조절하고 상황을 차분히 살피는 방향'}으로 읽을 수 있어요.`;
  return {category,chosen,score,summary,advice:category.advice,focusCards,signature};
}
