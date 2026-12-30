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
const pos=()=>{const r=dial.getBoundingClientRect(),h=$('view').getBoundingClientRect().height;if(r.height>0)$('view').style.setProperty('--return-bottom',Math.max(0,h-r.top+5)+'px')};
const sync=()=>{const active=dial.querySelector('[data-go][aria-current="true"]');if(active)writeReportHash(Number(active.dataset.go)+1);const dialog=!!document.querySelector('dialog[open]');$('view').classList.toggle('report-dialog-open',dialog);const blocked=document.documentElement.classList.contains('pre88')||opening?.classList.contains('run87')||promo?.getAttribute('aria-pressed')==='true'||dialog;if(blocked)hideBackControl();else revealBackControl();pos()};
const obs=new MutationObserver(sync);obs.observe(document.documentElement,{attributes:true,attributeFilter:['class']});if(opening)obs.observe(opening,{attributes:true,attributeFilter:['class']});if(promo)obs.observe(promo,{attributes:true,attributeFilter:['aria-pressed']});obs.observe(dial,{subtree:true,attributes:true,attributeFilter:['aria-current']});for(const dialog of document.querySelectorAll('dialog'))obs.observe(dialog,{attributes:true,attributeFilter:['open']});
if(typeof ResizeObserver==='function'){const ro=new ResizeObserver(pos);ro.observe(dial);ro.observe($('view'))}window.addEventListener('resize',pos);
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))closeReport()});
if(menu&&!menu.querySelector('.landing-return16')){const b=document.createElement('button');b.className='landing-return16';b.textContent='← Вернуться к раздаче';b.onclick=()=>closeReport();menu.prepend(b)}
$('back').onclick=e=>{if(touchCollapsed&&$('back').classList.contains('is-collapsed')){touchCollapsed=false;e.preventDefault();expandBackControl();return}touchCollapsed=false;closeReport()};
function syncRoute(){const screen=reportHash();if(screen===null)return;const active=dial.querySelector('[aria-current="true"]');if(active&&Number(active.dataset.go)!==screen-1&&typeof go==='function')go(screen-1,true)}
window.addEventListener('popstate',syncRoute);window.addEventListener('hashchange',syncRoute);sync();

})();