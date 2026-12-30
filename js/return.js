(()=>{const $=id=>document.getElementById(id);
let backCollapseTimer=0, touchCollapsed=false;
const reportHash=()=>{const m=location.hash.match(/^#screen-(\d{1,2})$/);const n=m?Number(m[1]):0;return n>=1&&n<=22?n:null};
function writeReportHash(n,push=false){const u=location.href.split('#')[0]+(n?'#screen-'+String(n).padStart(2,'0'):'');if(u!==location.href)history[push?'pushState':'replaceState'](null,'',u)}
function hideBackControl(){clearTimeout(backCollapseTimer);const back=$('back');back.hidden=true;back.setAttribute('aria-hidden','true');back.classList.remove('is-visible','is-collapsed')}
function scheduleBackCollapse(delay=4000){clearTimeout(backCollapseTimer);backCollapseTimer=setTimeout(()=>{const b=$('back');if(!b.hidden&&!b.matches(':focus-visible')&&!(matchMedia('(hover:hover)').matches&&b.matches(':hover')))b.classList.add('is-collapsed')},delay)}
function expandBackControl(){const back=$('back');if(back.hidden)return;back.classList.remove('is-collapsed');scheduleBackCollapse()}
function revealBackControl(){const back=$('back');if(!back.hidden)return;back.hidden=false;back.setAttribute('aria-hidden','false');back.classList.remove('is-collapsed');requestAnimationFrame(()=>{if(!back.hidden)back.classList.add('is-visible')});scheduleBackCollapse()}
$('back').addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')expandBackControl()});
$('back').addEventListener('pointerleave',()=>scheduleBackCollapse());
$('back').addEventListener('focus',()=>{if($('back').matches(':focus-visible'))expandBackControl()});
$('back').addEventListener('blur',()=>scheduleBackCollapse());
$('back').addEventListener('pointerdown',e=>{touchCollapsed=e.pointerType!=='mouse'&&$('back').classList.contains('is-collapsed')});

function closeReport(){location.replace('index.html')}
const dial=document.querySelector('.dial'),opening=document.querySelector('.op87'),promo=document.querySelector('#promo86'),menu=document.querySelector('#menuitems');
// Keep the return label centered in the free space between the active content and visible page numbers.
// Only this overlay is repositioned; the report layout and animations remain untouched.
let observedContent=null, observedNumber=null, geometryObserver=null;
const pos=()=>{
 const view=$('view'),back=$('back'),content=document.querySelector('#track>.slide.active .content');
 const number=dial.querySelector('[data-go][aria-current="true"] span');
 if(geometryObserver&&observedContent!==content){if(observedContent)geometryObserver.unobserve(observedContent);observedContent=content;if(content)geometryObserver.observe(content)}
 if(geometryObserver&&observedNumber!==number){if(observedNumber)geometryObserver.unobserve(observedNumber);observedNumber=number;if(number)geometryObserver.observe(number)}
 if(!content||!number)return;
 const v=view.getBoundingClientRect(),c=content.getBoundingClientRect(),n=number.getBoundingClientRect();
 if(!v.height||!c.height||!n.height)return;
 const gap=n.top-c.bottom,preferred=matchMedia('(max-width:760px)').matches?30:32;
 const line=parseFloat(getComputedStyle(back).lineHeight)||12;
 if(gap<line+4){back.style.visibility='hidden';return}
 back.style.visibility='';
 const height=Math.min(preferred,gap-4);
 back.style.minHeight='0px';back.style.height=height+'px';
 view.style.setProperty('--return-bottom',(v.bottom-(c.bottom+n.top)/2-height/2)+'px');
};
const sync=()=>{const active=dial.querySelector('[data-go][aria-current="true"]');if(active)writeReportHash(Number(active.dataset.go)+1);const dialog=!!document.querySelector('dialog[open]');$('view').classList.toggle('report-dialog-open',dialog);const blocked=document.documentElement.classList.contains('pre88')||opening?.classList.contains('run87')||promo?.getAttribute('aria-pressed')==='true'||dialog;if(blocked)hideBackControl();else revealBackControl();pos()};
const obs=new MutationObserver(sync);obs.observe(document.documentElement,{attributes:true,attributeFilter:['class']});if(opening)obs.observe(opening,{attributes:true,attributeFilter:['class']});if(promo)obs.observe(promo,{attributes:true,attributeFilter:['aria-pressed']});obs.observe(dial,{subtree:true,attributes:true,attributeFilter:['aria-current']});for(const dialog of document.querySelectorAll('dialog'))obs.observe(dialog,{attributes:true,attributeFilter:['open']});
if(typeof ResizeObserver==='function'){geometryObserver=new ResizeObserver(pos);geometryObserver.observe(dial);geometryObserver.observe($('view'))}window.addEventListener('resize',pos);
if(window.visualViewport)window.visualViewport.addEventListener('resize',pos);
if(document.fonts)document.fonts.ready.then(pos);
// Recheck after the existing entrance/transition, never run a per-frame layout loop.
for(const event of ['animationend','transitionend'])document.getElementById('track').addEventListener(event,e=>{if(e.target.matches('.slide.active,.slide.active .content'))pos()});
dial.addEventListener('transitionend',pos);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))closeReport()});
if(menu&&!menu.querySelector('.landing-return16')){const b=document.createElement('button');b.className='landing-return16';b.textContent='← Вернуться к раздаче';b.onclick=()=>closeReport();menu.prepend(b)}
$('back').onclick=e=>{if(touchCollapsed&&$('back').classList.contains('is-collapsed')){touchCollapsed=false;e.preventDefault();expandBackControl();return}touchCollapsed=false;closeReport()};
function syncRoute(){const screen=reportHash();if(screen===null)return;const active=dial.querySelector('[aria-current="true"]');if(active&&Number(active.dataset.go)!==screen-1&&typeof go==='function')go(screen-1,true)}
window.addEventListener('popstate',syncRoute);window.addEventListener('hashchange',syncRoute);sync();

})();