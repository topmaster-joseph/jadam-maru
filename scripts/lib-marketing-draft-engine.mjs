// 홍보글 초안 문장 틀(외부 AI 호출·비용 없음). 마케팅AI 화면에 그대로 심는다(백틱·역슬래시 자유).
// 매장용 말투·주제는 상인회 「내 가게AI」(ekodi-platform prototypes/cgma-my.js DRAFT_TONES·DRAFT_TOPICS)와 같다. 한쪽을 바꾸면 다른 쪽도 맞춘다.
export function createDraftEngine(){
// say: 본문 첫 문장(주제에 어울리는 마무리는 DRAFT_TOPICS 의 line), hook: 쇼츠 첫 3초.
const TONES=Object.freeze({
  warm:{label:'친근하게',say:(n,f)=>`${n}에서 ${f} 소식을 전합니다. 편하게 들러 주세요. 😊`,hook:(n,f)=>`우리 동네 ${n}, ${f} 소식 들으셨어요?`},
  clean:{label:'깔끔하게',say:(n,f)=>`${n} · ${f}. 핵심만 간단히 전합니다.`,hook:(n,f)=>`${n} · ${f}`},
  energetic:{label:'활기차게',say:(n,f)=>`지금 확인하세요! ${n}의 ${f} 소식입니다. 함께 만나보세요!`,hook:(n,f)=>`3초만 집중! ${n}의 ${f}`},
  polite:{label:'정중하게',say:(n,f)=>`안녕하십니까, ${n}입니다. ${f} 소식을 정중히 말씀드립니다.`,hook:(n,f)=>`${n}에서 ${f} 소식을 말씀드립니다`},
  emotional:{label:'감성적으로',say:(n,f)=>`오늘 하루도 수고 많으셨어요. ${n}에서 준비한 ${f} 소식이 작은 쉼이 되면 좋겠습니다.`,hook:(n,f)=>`수고한 오늘, ${n}에서 쉬어 가세요`},
  witty:{label:'재치 있게',say:(n,f)=>`소문내려다 참았는데 못 참겠어요. ${n}의 ${f} 소식, 먼저 알려 드립니다! 😆`,hook:(n,f)=>`이 소식, 나만 알기엔 아까운데… ${n} ${f}`},
  student:{label:'대학생 눈높이로',say:(n,f)=>`수업 끝나고 뭐 하지? 고민될 땐 ${n}! ${f} 소식 챙겨 가세요 🙌`,hook:(n,f)=>`수업 끝! 오늘은 ${n} 어때요?`},
  regular:{label:'단골에게 인사하듯',say:(n,f)=>`늘 찾아 주시는 손님 덕분에 힘이 납니다. ${n}의 ${f} 소식을 가장 먼저 전해 드려요.`,hook:(n,f)=>`단골손님께 먼저 알려 드려요, ${n} ${f}`},
  trust:{label:'믿음직하게',say:(n,f)=>`${n}입니다. ${f} 소식을 꼼꼼히 준비했습니다. 궁금한 점은 편하게 물어봐 주세요.`,hook:(n,f)=>`${n}, ${f} 이렇게 준비했습니다`},
  story:{label:'이야기하듯',say:(n,f)=>`며칠 전부터 준비하던 일이 있었어요. 바로 ${n}의 ${f} 소식입니다. 이제 이야기해 드릴게요.`,hook:(n,f)=>`${n}에서 준비해 온 이야기, ${f}`},
});
// line: 주제에 맞는 마무리 문장, scene: 쇼츠 핵심 장면, hint: 자세한 내용 예시. 가격·기간은 지어내지 않고 가게가 직접 적는다.
const STORE_TOPICS=Object.freeze([
  {group:'메뉴·상품',items:[
    {key:'new-menu',label:'신메뉴 출시',hint:'매콤 양념치킨',line:'새로 준비한 메뉴를 만나보세요.',scene:'새 메뉴가 완성되어 나오는 순간'},
    {key:'today',label:'오늘의 추천',hint:'따끈한 국밥',line:'오늘 뭐 먹을지 고민된다면 골라 보세요.',scene:'추천 메뉴를 가까이에서 보여주기'},
    {key:'set-menu',label:'세트메뉴 안내',hint:'2인 세트',line:'함께 즐기기 좋게 구성했습니다.',scene:'세트 구성을 한 상에 펼쳐 보여주기'},
    {key:'season',label:'계절 메뉴·상품',word:'계절 메뉴',hint:'겨울 한정 음료',line:'이 계절에 어울리는 메뉴로 준비했습니다.',scene:'계절이 느껴지는 메뉴와 가게 풍경'},
    {key:'restock',label:'재입고·재료 소식',word:'재입고',hint:'딸기',line:'기다리신 분들께 반가운 소식이길 바랍니다.',scene:'새로 들어온 재료나 상품을 보여주기'}]},
  {group:'할인·행사',items:[
    {key:'discount',label:'할인 이벤트',hint:'겨울방학',line:'자세한 조건은 아래 내용을 확인해 주세요.',scene:'할인 대상 메뉴와 안내문 보여주기'},
    {key:'coupon',label:'쿠폰·적립 안내',word:'쿠폰 안내',hint:'방문 도장 10개',line:'방문하실 때 잊지 말고 챙기세요.',scene:'쿠폰이나 적립 화면을 쓰는 모습'},
    {key:'review',label:'후기 이벤트',hint:'사진 후기',line:'여러분의 솔직한 이야기를 기다립니다.',scene:'손님이 남긴 사진 자리와 참여 방법'},
    {key:'festival',label:'축제·지역행사 참여',word:'행사 참여',hint:'청계 골목축제',line:'행사장에서도 반갑게 인사드리겠습니다.',scene:'행사 준비 모습과 참여 안내'}]},
  {group:'학교·시즌',items:[
    {key:'semester',label:'개강·종강 맞이',word:'학교 앞 응원',hint:'새 학기',line:'학교 앞에서 여러분을 응원합니다.',scene:'학교 앞 길에서 가게로 들어오는 장면'},
    {key:'exam',label:'시험기간 응원',hint:'든든한 야식',line:'끝까지 힘내세요, 응원합니다.',scene:'공부하다 들러 쉬어 가는 모습'},
    {key:'holiday',label:'명절·기념일 인사',word:'인사',hint:'새해',line:'소중한 분들과 따뜻한 시간 보내세요.',scene:'가게 식구들이 함께 인사하는 모습'}]},
  {group:'이용 안내',items:[
    {key:'hours',label:'영업시간 변경 안내',hint:'1월부터',line:'방문 전에 시간을 확인해 주세요.',scene:'바뀐 영업시간 안내문 보여주기'},
    {key:'closed',label:'휴무 안내',hint:'1월 1일',line:'이용에 불편 없으시도록 미리 알려 드립니다.',scene:'휴무일 안내문과 인사'},
    {key:'group',label:'단체·예약 안내',word:'예약 안내',hint:'동아리 모임',line:'인원과 시간을 미리 알려 주시면 준비하겠습니다.',scene:'단체석과 준비된 상차림'},
    {key:'delivery',label:'포장·배달 안내',hint:'점심시간',line:'집에서도 편하게 즐겨 보세요.',scene:'정성껏 포장하는 모습'}]},
  {group:'가게 이야기',items:[
    {key:'open',label:'새 단장·개업 인사',word:'새 단장',hint:'새로워진 매장',line:'새로운 모습으로 정성껏 맞이하겠습니다.',scene:'가게 입구부터 안쪽까지 한 번에 보여주기'},
    {key:'thanks',label:'감사 인사',hint:'올 한 해',line:'늘 찾아 주셔서 진심으로 감사드립니다.',scene:'사장님이 직접 건네는 한마디'},
    {key:'behind',label:'가게 뒷이야기',hint:'아침 준비',line:'보이지 않는 곳에서도 정성을 다하고 있습니다.',scene:'문 열기 전 준비하는 손길'},
    {key:'hiring',label:'함께 일할 분 모집',hint:'주말 근무',line:'관심 있는 분은 편하게 연락 주세요.',scene:'즐겁게 일하는 가게 분위기'}]},
]);
// 매장이 아닌 사용자(개인·기관·학교·단체)는 방문·손님 말을 뺀 문장을 쓴다. 말투 이름은 매장용과 같다.
const GENERAL_SAY=Object.freeze({
  warm:(n,f)=>`${n}에서 ${f} 소식을 전합니다. 편하게 살펴봐 주세요. 😊`,
  student:(n,f)=>`요즘 뭐 재밌는 거 없나? 할 때 ${n}! ${f} 소식 챙겨 가세요 🙌`,
  regular:(n,f)=>`늘 함께해 주시는 분들 덕분에 힘이 납니다. ${n}의 ${f} 소식을 가장 먼저 전해 드려요.`,
});
const GENERAL_HOOK=Object.freeze({
  warm:(n,f)=>`${n}, ${f} 소식 들으셨어요?`,
  emotional:(n,f)=>`수고한 오늘, ${n}에서 전하는 ${f}`,
  student:(n,f)=>`잠깐! ${n} ${f} 보고 가세요`,
  regular:(n,f)=>`함께해 주신 분들께 먼저 알려 드려요, ${n} ${f}`,
});
const GENERAL_LABEL=Object.freeze({student:'또래에게 말하듯',regular:'오랜 이웃에게 인사하듯'});
const GENERAL_TOPICS=Object.freeze([
  {group:'행사·모집',items:[
    {key:'event',label:'행사·모임 안내',word:'행사 안내',hint:'연말 나눔 모임',line:'함께하는 자리에 초대합니다.',scene:'행사 준비 모습과 참여 방법'},
    {key:'recruit',label:'참가자 모집',hint:'여름캠프',line:'관심 있는 분은 편하게 신청해 주세요.',scene:'지난 활동 모습과 신청 방법'},
    {key:'class',label:'강좌·교육 안내',word:'교육 안내',hint:'스마트폰 기초',line:'처음이신 분도 편하게 참여하실 수 있도록 준비하겠습니다.',scene:'배우는 모습과 교육 내용 한 가지'},
    {key:'member',label:'함께할 분 모집',hint:'자원봉사',line:'함께해 주실 분을 기다립니다.',scene:'함께 활동하는 분위기'}]},
  {group:'소식·안내',items:[
    {key:'news',label:'새 소식',hint:'누리집 새 단장',line:'달라진 모습을 확인해 보세요.',scene:'새로워진 점 한 가지를 가까이에서 보여주기'},
    {key:'launch',label:'새 상품·서비스 소개',word:'새 서비스 소개',hint:'온라인 상담',line:'궁금한 점은 편하게 물어봐 주세요.',scene:'사용하는 모습을 짧게 보여주기'},
    {key:'change',label:'일정·운영 변경 안내',word:'일정 변경 안내',hint:'1월 정기모임',line:'이용에 불편 없으시도록 미리 알려 드립니다.',scene:'바뀐 일정이 적힌 안내문'},
    {key:'support',label:'지원·신청 안내',word:'신청 안내',hint:'장학금',line:'대상과 기간을 확인하고 신청해 주세요.',scene:'신청 순서를 차례로 보여주기'}]},
  {group:'이야기·인사',items:[
    {key:'activity',label:'활동 후기',hint:'지난 주말 봉사',line:'함께해 주신 모든 분께 감사드립니다.',scene:'활동 사진 여러 장을 이어 보여주기'},
    {key:'behind',label:'준비하는 이야기',hint:'행사 전날',line:'보이지 않는 곳에서도 정성을 다하고 있습니다.',scene:'준비하는 손길'},
    {key:'thanks',label:'감사 인사',hint:'올 한 해',line:'늘 함께해 주셔서 진심으로 감사드립니다.',scene:'대표가 직접 건네는 한마디'},
    {key:'holiday',label:'명절·기념일 인사',word:'인사',hint:'새해',line:'소중한 분들과 따뜻한 시간 보내세요.',scene:'함께 인사하는 모습'}]},
]);
const topicsFor=type=>type==='store'?STORE_TOPICS:GENERAL_TOPICS;
const findTopic=(type,key)=>topicsFor(type).flatMap(g=>g.items).find(t=>t.key===key);
const clean=v=>String(v||'').trim().split(/\s+/).filter(Boolean).join(' ');
const tonesFor=type=>Object.entries(TONES).map(([key,t])=>[key,type!=='store'&&GENERAL_LABEL[key]||t.label]);
function focusText(type,key,detail){const text=clean(detail),topic=findTopic(type,key),word=topic?.word||topic?.label;return topic?(text&&!text.includes(word)?`${text} ${word}`:text||word):text}
const smooth=text=>text.replace(/소식 소식/g,'소식').replace(/(인사|안내|이야기|소개|후기) 소식(을|이|은)?/g,(_,w,p)=>w+({을:'를',이:'가',은:'는'}[p]||''));
function build({type,kind,name,detail,topic:topicKey,tone,toneText}){
  const focus=focusText(type,topicKey,detail),topic=findTopic(type,topicKey),own=tone==='custom'?clean(toneText):'';
  const key=TONES[tone]?tone:'warm',general=type!=='store';
  const say=own?(n,f)=>`${own}\n${n}에서 ${f} 소식을 전합니다.`:general&&GENERAL_SAY[key]||TONES[key].say;
  const hook=own?(n,f)=>`${own} (${n} · ${f})`:general&&GENERAL_HOOK[key]||TONES[key].hook;
  const tag=v=>'#'+String(v).replace(/[^0-9A-Za-z가-힣]+/g,'');
  const tags=[tag(name),tag(focus),...(kind==='shorts'?['#쇼츠','#Shorts']:['#오늘의소식',general?'#함께해요':'#동네가게'])].filter((x,i,a)=>x.length>1&&a.indexOf(x)===i);
  const base=smooth(say(name,focus))+(topic?'\n'+topic.line:''),opening=smooth(hook(name,focus));
  if(kind==='shorts')return {label:'쇼츠 기획',body:`1) 첫 3초: ${opening}\n2) 핵심 장면: ${topic?topic.scene:`${name}에서 가장 보여주고 싶은 한 가지`}\n3) 마무리: ${topic?topic.line:'지금 확인하거나 참여해 주세요.'}`,hook:opening,tags};
  if(kind==='post')return {label:'게시글',body:`${base}\n\n· 언제: \n· 어디서: ${general?'':name}\n· 문의: `,hook:'',tags};
  return {label:'짧은 문구',body:base,hook:'',tags};
}
return {topicsFor,tonesFor,findTopic,build,clean};
}
