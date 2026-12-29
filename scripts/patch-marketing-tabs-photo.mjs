// MARKETING-AI-TAB-PHOTO-001 (2026-12-29 최고관리자 지시, EKODI-DESIGN-TAB-PHOTO-001)
// 마케팅AI 첫 화면을 실사 사진 머리 + 탭 메뉴로 바꾼다. 기존 기능 화면(id·이벤트)은 그대로 두고 어느 탭에 보일지만 정한다.
import fs from 'node:fs';
import path from 'node:path';

const root=process.cwd();
const out=path.join(root,'dist','marketing-ai');
const file=path.join(out,'index.html');
if(!fs.existsSync(file))throw new Error('Marketing AI hub must exist before the tab and photo layer');
const photos=['hero-shop','content','schedule','homepage','insight'];
fs.mkdirSync(path.join(out,'photos'),{recursive:true});
for(const name of photos)fs.copyFileSync(path.join(root,'assets','marketing-ai',name+'.webp'),path.join(out,'photos',name+'.webp'));

let html=fs.readFileSync(file,'utf8');
html=html.replace(/<style data-marketing-tabs-photo>[\s\S]*?<\/style>/g,'').replace(/<script data-marketing-tabs-photo>[\s\S]*?<\/script>/g,'').replace(/<!-- mk-photo:start -->[\s\S]*?<!-- mk-photo:end -->/g,'');
for(const need of ['id="memberTrial"','id="freeTrialForm"','class="publication-ops"','class="channel-panel"','class="quota-panel"','id="tierShell"','id="pricing"','id="customDomainPanel"','id="memberPreview"','class="public-outcomes"'])if(!html.includes(need))throw new Error(`Tab layer target missing: ${need}`);
const authHref=html.match(/id="googleCustomerAuth" href="([^"]+)"/)?.[1];
if(!authHref)throw new Error('Google auth return URL could not be resolved');

const card=(photo,title,text,plan)=>`<article><img src="/photos/${photo}.webp" width="640" height="427" alt="" loading="lazy" decoding="async"><div><strong>${title}</strong><p>${text}</p><small>${plan}</small></div></article>`;
const head=`<!-- mk-photo:start --><section class="mk-hero"><img src="/photos/hero-shop.webp" width="900" height="675" alt="저녁 불이 켜진 동네 가게" decoding="async" fetchpriority="high"><div class="mk-hero-copy"><small>마케팅AI</small><h1 id="mkTitle">바쁜 사장님을 위한 마케팅 비서</h1><p id="mkLead">오늘 알릴 소식 하나, 여기서 바로 만드세요.</p><a class="mk-start" id="mkStart" href="${authHref}">Google로 무료 시작</a></div></section>
<nav class="mk-tabs" id="mkTabs" aria-label="마케팅AI 메뉴"><button type="button" aria-selected="true">소개</button><button type="button">만들 수 있는 글</button><button type="button">요금제</button></nav>
<section class="mk-features" data-mk="intro" aria-label="할 수 있는 일">${card('content','홍보글·쇼츠 만들기','짧은 문구, 게시글, 쇼츠 기획 초안을 만듭니다.','FREE부터')}${card('schedule','게시·예약','연결한 채널에 바로 올리거나 시간을 정해 올립니다.','FLEX · PLUS부터')}${card('homepage','가게 전용 홈페이지','가게 전용 공간과 내 도메인을 연결합니다.','PLUS · PRO부터')}${card('insight','성과 보고 개선','반응을 살펴 다음 홍보를 정합니다.','PRO부터')}</section><!-- mk-photo:end -->`;
if(!html.includes('<main>'))throw new Error('Marketing AI main region is missing');
html=html.replace('<main>','<main>'+head);
// 첫 그림부터 새 디자인으로 보이게 한다(옛 화면이 잠깐 비치며 밀리지 않도록).
html=html.replace(/<body([^>]*)>/,(all,attrs)=>/class="/.test(attrs)?`<body${attrs.replace('class="','class="mk2 ')}>`:`<body class="mk2"${attrs}>`);

const B='html body.mk2:not(#_):not(#_)';
const style=`<style data-marketing-tabs-photo>
${B}{--mk-ink:#1b1d1c;--mk-sub:#5a605c;--mk-line:#e3e0d8;--mk-accent:#17493a;--mk-soft:#eef3ef;margin:0!important;background:#f8f6f1!important;color:var(--mk-ink)!important;color-scheme:light!important;overflow-x:clip!important;font-size:15px!important;line-height:1.5!important;word-break:keep-all;overflow-wrap:anywhere}
${B}::before,${B}::after,${B} .shell::before,${B} .shell::after,${B} main::before,${B} main::after{display:none!important}
${B} .shell{width:100%!important;max-width:none!important;margin:0!important;padding:0!important;background:none!important}
${B} .top{position:sticky!important;top:0!important;z-index:30!important;box-sizing:border-box!important;display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:space-between!important;gap:6px 10px!important;width:100%!important;max-width:none!important;height:auto!important;min-height:52px!important;margin:0!important;padding:6px max(14px,calc((100vw - 1080px)/2))!important;background:#fff!important;border:0!important;border-bottom:1px solid var(--mk-line)!important;box-shadow:none!important}
${B} .top .product,${B} .top .product *{color:var(--mk-ink)!important}${B} .top .brand-mark{background:var(--mk-accent)!important;color:#fff!important;box-shadow:none!important}
${B} .top-actions{display:flex!important;flex-wrap:wrap!important;justify-content:flex-end!important;align-items:center!important;gap:6px!important;min-width:0!important;max-width:100%!important;margin:0 0 0 auto!important}
${B} .top-actions>*{box-sizing:border-box!important;max-width:min(230px,62vw)!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;color:var(--mk-ink)!important;font-size:13.5px!important}
${B} .top-actions .header-link{display:none!important}
${B} #googleCustomerAuth{display:inline-block!important;padding:9px 13px!important;border:1px solid var(--mk-line)!important;border-radius:999px!important;background:var(--mk-soft)!important;color:var(--mk-accent)!important;font-weight:700!important;box-shadow:none!important}
${B} main{box-sizing:border-box!important;display:block!important;width:min(1080px,100%)!important;min-height:0!important;margin:0 auto!important;padding:12px 14px 40px!important;background:none!important}
${B} .hero.hero-v2,${B} .hero-copy{display:block!important;width:100%!important;max-width:none!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;text-align:left!important;transform:none!important}
/* 사진 머리 */
${B} :is(.mk-hero,.mk-tabs){box-sizing:border-box!important;width:100%!important;max-width:none!important;margin-left:0!important;margin-right:0!important}
${B}:not([data-mk-tab]) main>:not(.mk-hero,.mk-tabs,.mk-features){display:none!important}
${B}:not([data-mk-tab]) .mk-features{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
${B} .mk-hero{position:relative;display:flex;align-items:flex-end;min-height:clamp(190px,34vw,330px);border-radius:16px;overflow:hidden;background:#20302a}
${B} .mk-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%}
${B} .mk-hero::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,18,15,.08) 20%,rgba(10,18,15,.82))}
${B} .mk-hero-copy{position:relative;z-index:1;padding:18px clamp(16px,4vw,34px);color:#fff}
${B} .mk-hero-copy small{color:#fff!important;opacity:1!important;font-size:13px;font-weight:700}${B} .mk-hero-copy h1{margin:2px 0;color:#fff;font-size:clamp(24px,5vw,40px);line-height:1.22;letter-spacing:-.04em;font-weight:800;text-wrap:balance}
${B} .mk-hero-copy p{margin:0;color:#fff!important;opacity:1!important;font-size:15px;line-height:1.5}
${B} .mk-start{display:inline-block;margin-top:11px;padding:11px 20px;border-radius:999px;background:#fff;color:var(--mk-accent);font-weight:800;text-decoration:none}
/* 탭 */
${B} .mk-tabs{position:sticky;top:52px;z-index:20;display:grid;grid-template-columns:repeat(var(--mk-count,3),minmax(0,1fr));gap:4px;margin:10px 0 12px;padding:4px;border:1px solid var(--mk-line);border-radius:13px;background:#fff}
${B} .mk-tabs button{min-height:44px;padding:4px 2px;border:0;border-radius:9px;background:none;color:var(--mk-sub);font:inherit;font-size:14.5px;font-weight:700;letter-spacing:-.04em;line-height:1.2;cursor:pointer}
${B} .mk-tabs button[aria-selected="true"]{background:var(--mk-accent);color:#fff}
${B} :is(button,a,input,select,summary):focus-visible{outline:3px solid #c79a3b!important;outline-offset:2px!important}
/* 탭에 따라 보일 것 */
${B} :where([data-mk]){display:none!important}
${['intro','preview','make','publish','channel','plan','domain'].map(t=>`${B}[data-mk-tab="${t}"] :where([data-mk~="${t}"]:not([data-mk-hide][hidden]))`).join(',')}{display:block!important}
${B} :is(.public-hero-grid,.public-value-strip,.hero-kicker,.product-preview,.feature-strip,.workflow-v2,.bottom-cta,#memberPricingIntro,.trial-lab-head,.workspace-head,.trial-disclosure,.pricing-philosophy,.public-secondary-head,#domainKicker){display:none!important}
${B} #memberTrial::before,${B} #memberTrial::after{display:none!important}
${B}:not(.member-session-mode) #tierShell{display:none!important}
/* 안쪽 화면: 옛 어두운 색을 지우고 한 가지 카드 모양으로 */
${B} [data-mk]:not(.mk-features) :not(img,svg,svg *){color:inherit!important;background:none!important;box-shadow:none!important;text-shadow:none!important;border-color:var(--mk-line)!important;-webkit-text-fill-color:currentColor!important;opacity:1!important}
${B} [data-mk]{box-sizing:border-box!important;width:100%!important;max-width:none!important;margin:0 0 10px!important;padding:0!important;border:0!important;background:none!important;color:var(--mk-ink)!important;box-shadow:none!important;transform:none!important}
${B} :is(.quota-panel,.channel-panel,.publish-card,.automation-step,.member-preview-card,.plan-card,.trial-form,.trial-result,.tier-status,.public-outcomes>div,.usage-item,.automation-card,.best-plan,.mk-fold,#customDomainPanel,.post-trial-guide){box-sizing:border-box!important;min-width:0!important;min-height:0!important;margin:0 0 9px!important;padding:14px 16px!important;border:1px solid var(--mk-line)!important;border-radius:14px!important;background:#fff!important}
${B} [data-mk] :is(h2,h3){margin:0 0 4px!important;font-size:18px!important;line-height:1.35!important;letter-spacing:-.03em!important}
${B} [data-mk] :is(p,li,label,span,strong,b,input,select,button,a,summary){font-size:14.5px!important;line-height:1.5!important;letter-spacing:-.02em!important}
${B} [data-mk] :is(small,.workspace-note,.publish-note){font-size:12.5px!important;line-height:1.45!important;color:var(--mk-sub)!important;letter-spacing:0!important}
${B} [data-mk] p{margin:3px 0 6px!important;color:var(--mk-sub)!important}
${B} [data-mk] :is(input,select){box-sizing:border-box!important;width:100%!important;min-height:44px!important;margin:3px 0 0!important;padding:8px 11px!important;border:1px solid #cfcbc0!important;border-radius:10px!important;background:#fff!important;color:var(--mk-ink)!important}
${B} [data-mk] :is(button,.pricing-cta,.member-preview-action a){min-height:44px!important;padding:10px 16px!important;border:1px solid var(--mk-line)!important;border-radius:999px!important;background:#fff!important;color:var(--mk-accent)!important;font-weight:750!important;text-decoration:none!important;cursor:pointer}
${B} [data-mk] :is(#trialSubmit,#publishNow,#openPlanGuide,.pricing-cta,.member-preview-action a,.publish-form button){background:var(--mk-accent)!important;border-color:var(--mk-accent)!important;color:#fff!important;text-align:center!important}
${B} [data-mk] button:disabled{background:#e9e7e0!important;border-color:#e9e7e0!important;color:#5c605d!important;cursor:not-allowed}
${B} [data-mk] [hidden]{display:none!important}
/* 소개 */
${B}[data-mk-tab="intro"] .mk-features{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}
${B} .mk-features article{overflow:hidden;border:1px solid var(--mk-line);border-radius:14px;background:#fff}${B} .mk-features img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover}
${B} .mk-features article div{padding:10px 13px 12px}${B} .mk-features strong{font-size:16px!important}${B} .mk-features small{color:var(--mk-accent)!important;font-weight:700}
${B}[data-mk-tab="intro"] .public-outcomes{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;border:0!important}
${B} .public-outcomes>div>*{display:block!important;margin:0!important}
${B}[data-mk-tab="preview"] .member-preview-grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important;border:0!important}${B} .member-preview-action{text-align:center!important;margin:6px 0!important}${B} .member-preview-action a{display:inline-block!important}
/* 글 만들기 */
${B} .member-workspace,${B} .workspace-grid{display:block!important;padding:0!important;border:0!important}
${B} .panel-title{display:flex!important;justify-content:space-between!important;gap:8px!important;margin:0 0 6px!important}
${B} .quota-list{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:7px!important}${B} .quota-list>div{display:block!important;margin:0!important;padding:8px 4px!important;border:0!important;border-radius:10px!important;background:var(--mk-soft)!important;text-align:center!important}${B} .quota-list :is(span,b){display:block!important}${B} .quota-list b{font-size:16px!important;color:var(--mk-accent)!important}
${B}[data-mk-tab="make"] .trial-form{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:10px 12px!important}${B} .trial-form label{display:block!important;margin:0!important;font-weight:700!important}${B} .trial-form button{grid-column:1/-1!important;width:100%!important}
${B} .trial-result p{color:var(--mk-ink)!important;white-space:pre-wrap!important}
/* 채널 · 게시 */
${B} .channel-grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:8px!important}${B} .channel-card{min-height:0!important;margin:0!important;padding:11px 12px!important;border:1px solid var(--mk-line)!important;border-radius:11px!important;background:#fbfaf7!important}${B} .channel-card.entitled{border-color:var(--mk-accent)!important;background:var(--mk-soft)!important}${B} .channel-card>*{display:block!important}${B} .channel-card span{font-size:13px!important;color:var(--mk-sub)!important}
${B}[data-mk-tab="channel"] .automation-ladder{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:8px!important}${B} .automation-step{margin:0!important}${B} .automation-step>*{display:block!important}${B} .automation-step.current{border:2px solid var(--mk-accent)!important}
${B} .publication-ops{padding:0!important}${B} .publication-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:0 0 8px!important}${B} .publication-head :is(small,p){display:none!important}
${B} :is(.publish-status,#publishPlanGate,#publishSubjectType,.domain-plan-badge){padding:4px 11px!important;border:0!important;border-radius:999px!important;background:var(--mk-soft)!important;color:var(--mk-accent)!important;font-size:13px!important;font-weight:700!important;white-space:nowrap!important}
${B} .publication-grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0 10px!important}${B} .publish-card-head{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;margin:0 0 6px!important}${B} .publish-card-head :is(small){display:none!important}${B} .publish-form,${B} .publish-queue-form{display:grid!important;gap:9px!important}${B} .publish-actions{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important}
/* 요금제 */
${B} .tier-shell{padding:0!important}${B} .tier-rail,${B} .tier-capabilities{display:none!important}${B} .tier-status{display:flex!important;justify-content:space-between!important;align-items:center!important;gap:12px!important;background:var(--mk-soft)!important}${B} .tier-status-side{text-align:right!important}${B} .tier-status-side>*{display:block!important}
${B} .pricing-head>small,${B} .plan-ribbon,${B} .plan-estimate,${B} .pricing-head p{display:none!important}
${B} .plan-grid{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:9px!important}${B} .plan-card{display:flex!important;flex-direction:column!important;margin:0!important;transform:none!important}${B} .plan-name{font-size:13px!important;font-weight:800!important;color:var(--mk-accent)!important}${B} .plan-price{font-size:19px!important;font-weight:800!important;line-height:1.35!important;letter-spacing:-.04em!important}${B} .plan-price span{font-size:13px!important;font-weight:500!important}${B} .plan-benefits{flex:1!important;margin:4px 0 10px!important;padding:0 0 0 16px!important;list-style:disc!important}${B} .plan-benefits li{padding:0!important;font-size:13.5px!important}${B} .plan-benefits li::before{display:none!important}
${B} .mk-fold{padding:0!important}${B} .mk-fold>summary{padding:13px 16px!important;font-weight:750!important;cursor:pointer;list-style-position:inside}${B} .mk-fold>:not(summary){display:block!important;margin:0!important;padding:0 16px 14px!important;border:0!important}${B} .mk-fold:not([open])>:not(summary){display:none!important}
${B} .usage-grid,${B} .automation-grid{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important;gap:8px!important}${B} :is(.usage-item,.automation-card){margin:0!important;padding:10px 12px!important}${B} .best-plan{display:flex!important;justify-content:space-between!important;gap:12px!important;margin-top:9px!important;background:var(--mk-soft)!important}${B} .best-plan>div>*{display:block!important}
@media(max-width:820px){${B}:not([data-mk-tab]) .mk-features{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}${B} main{padding:8px 10px 32px!important}${B}[data-mk-tab="intro"] .mk-features{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}${B}[data-mk-tab="intro"] .public-outcomes,${B}[data-mk-tab="preview"] .member-preview-grid,${B} .publication-grid,${B} .plan-grid{grid-template-columns:minmax(0,1fr)!important}${B}[data-mk-tab="intro"] .public-outcomes{gap:0!important}${B} .member-preview-grid{gap:0!important}${B} .plan-grid{gap:8px!important}${B} .plan-card{display:grid!important;grid-template-columns:1fr auto!important;align-items:center!important;gap:0 10px!important;padding:12px 14px!important}${B} .plan-card>*{grid-column:1!important}${B} .plan-card>.pricing-cta{grid-column:2!important;grid-row:1/4!important;padding:10px 14px!important;font-size:13.5px!important}${B} .plan-card>.plan-benefits{grid-column:1/-1!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:0 18px!important;margin:4px 0 0!important}${B} .channel-grid,${B}[data-mk-tab="channel"] .automation-ladder{grid-template-columns:repeat(2,minmax(0,1fr))!important}${B} .mk-tabs button{font-size:14px}}
@media(max-width:359px){${B} .mk-tabs button{font-size:12.5px}${B}[data-mk-tab="make"] .trial-form{grid-template-columns:minmax(0,1fr)!important}}
</style>`;

const script=`<script data-marketing-tabs-photo>(()=>{
const body=document.body,q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],auth=q('#googleCustomerAuth'),nav=q('#mkTabs');
const MAP=[['.public-outcomes','intro'],['#memberPreview','preview'],['#memberTrial','make publish channel plan'],['.member-workspace','make channel'],['.quota-panel','make'],['.channel-panel','channel'],['.automation-ladder','channel'],['#freeTrialForm','make'],['#trialResults','make',1],['#trialLimitMessage','make'],['#postTrialGuide','make',1],['.publication-ops','publish'],['#tierShell','plan'],['#pricing','plan'],['#customDomainPanel','domain'],['#smallbizPoc','make',1],['#smallbizPocTail','make',1]];
for(const [sel,tabs,keep] of MAP)for(const n of all(sel)){n.dataset.mk=tabs;if(keep)n.dataset.mkHide=''}
for(const [sel,label] of [['#usageEstimator','내 사용량으로 요금 비교'],['.automation-panel','자동화 단계'],['.customer-promises','이용 원칙']]){const n=q('#pricing '+sel);if(!n)continue;const d=document.createElement('details'),s=document.createElement('summary');d.className='mk-fold';s.textContent=label;n.before(d);d.append(s,n)}
const SETS={guest:[['intro','소개'],['preview','만들 수 있는 글'],['plan','요금제']],member:[['make','글 만들기'],['publish','게시·예약'],['channel','채널'],['plan','요금제'],['domain','도메인']]};
let mode='',tab='';
const member=()=>body.classList.contains('member-session-mode')||/✓|이용중/.test(auth?.textContent||'');
function show(next){if(!SETS[mode].some(x=>x[0]===next))return;tab=next;body.dataset.mkTab=next;for(const b of nav.children)b.setAttribute('aria-selected',String(b.dataset.tab===next))}
// 상인회 「내 가게AI」에서 누른 단추에 맞는 탭을 한 번만 연다(같은 ekodi.kr 저장소, 10분 안).
function asked(next){try{const key='ekodi-marketing-open-tab',v=JSON.parse(localStorage.getItem(key)||'null');if(!v||next!=='member')return '';localStorage.removeItem(key);return Date.now()-v.at<6e5&&SETS.member.some(x=>x[0]===v.tab)?v.tab:''}catch{return ''}}
const shopName=()=>{const text=(auth?.textContent||'').replace(/✓/g,'').trim();return text.includes(' · ')?text.split(' · ')[0].trim():''};
function prefill(){const name=shopName(),subject=q('#trialSubject'),type=q('#trialType');if(!name||!subject)return;if(!subject.value)subject.value=name;try{if(type&&!localStorage.getItem('ekodi-marketing-audience-type')){type.value='store';type.dispatchEvent(new Event('change'))}}catch{}}
function render(){
 const next=member()?'member':'guest';
 if(next!==mode){mode=next;nav.style.setProperty('--mk-count',SETS[mode].length);nav.setAttribute('role','tablist');nav.replaceChildren(...SETS[mode].map(([key,label])=>{const b=document.createElement('button');b.type='button';b.dataset.tab=key;b.textContent=label;b.setAttribute('role','tab');b.onclick=()=>{show(key);const y=nav.getBoundingClientRect().top;if(y<=56)window.scrollTo({top:Math.max(0,window.scrollY+y-56)})};return b}));
  if(next==='member')prefill();
  show(asked(next)||(location.hash==='#pricing'?'plan':location.hash==='#customDomainPanel'?'domain':SETS[mode].some(x=>x[0]===tab)?tab:SETS[mode][0][0]))}
 const start=q('#mkStart');start.hidden=mode==='member';start.style.display=start.hidden?'none':'';
 if(mode==='member'){const text=(auth?.textContent||'').replace(/✓/g,'').trim(),name=text.includes(' · ')?text.split(' · ')[0].trim():'';q('#mkTitle').textContent=name||'내 홍보 작업공간';q('#mkLead').textContent='오늘 알릴 소식 하나, 여기서 바로 만드세요.'}
}
// 다른 스크립트가 숨은 탭 안으로 이동하려 하면 그 탭을 먼저 연다.
const scroll=Element.prototype.scrollIntoView;
Element.prototype.scrollIntoView=function(...a){const owners=[];for(let n=this;n&&n!==body;n=n.parentElement)if(n.dataset?.mk)owners.push(n.dataset.mk.split(' '));const own=owners[0];if(own&&!own.includes(tab)){const t=own.find(x=>SETS[mode].some(y=>y[0]===x));if(t)show(t)}return scroll.apply(this,a)};
window.addEventListener('hashchange',()=>{if(location.hash==='#pricing')show('plan');if(location.hash==='#customDomainPanel')show('domain')});
body.classList.add('mk2');render();
new MutationObserver(render).observe(body,{attributes:true,attributeFilter:['class']});
if(auth)new MutationObserver(render).observe(auth,{childList:true,subtree:true,characterData:true});
})();</script>`;
// 개발 용어와 영어 머리말은 이용자에게 보이는 말로 바꾼다.
html=html.replaceAll('>CURRENT PLAN<','>마케팅AI 현재 상품<').replace(/인증이 끊기면 발행하지 않고 <(\w+)>credentials_required<\/\1> 상태로 멈춥니다/g,'인증이 끊기면 올리지 않고 멈추며, 다시 연결하라고 알려 드립니다').replace('만들고, 실제 채널에 뿌립니다','만든 글 올리기').replaceAll('먼저 위 콘텐츠 실습실에서','먼저 「글 만들기」 탭에서');
html=html.replace('</head>',`${style}</head>`).replace('</body>',`${script}</body>`);
for(const marker of ['data-marketing-tabs-photo','id="mkTabs"','/photos/hero-shop.webp','id="freeTrialForm"'])if(!html.includes(marker))throw new Error(`Tab and photo layer contract missing: ${marker}`);
fs.writeFileSync(file,html);
console.log('✅ Marketing AI hub uses a photo header and tab menu');
