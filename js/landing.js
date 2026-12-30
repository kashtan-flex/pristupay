const $=id=>document.getElementById(id)
let shown=false
function showLanding(){
 if(shown)return
 shown=true
 document.documentElement.classList.remove('landing-boot')
 document.documentElement.classList.add('landing-visible')
}
// Keep all layout and entrance animations invisible until styles and assets are ready.
async function revealLanding(){
 

 // Layout first: this makes the browser request the actual fonts used by the page.
 void $('home').offsetHeight;
 const loaded=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>window.addEventListener('load',resolve,{once:true}));
 const fonts=document.fonts?Promise.allSettled([
   document.fonts.load('700 48px Unbounded','Приступай'),
   document.fonts.load('700 48px UnboundedLocal','Приступай'),
   document.fonts.load('400 12px "JetBrains Mono"','Бесплатно. KASHTAN'),
   document.fonts.load('300 16px Unbounded','22 интерактивных экрана. Один HTML-файл.'),
   document.fonts.ready
 ]):Promise.resolve();
 const images=Promise.allSettled(Array.from(document.querySelectorAll('#home img'),img=>img.decode?img.decode():Promise.resolve()));
 await Promise.all([loaded,fonts,images]);
 if(document.fonts) await document.fonts.ready;
 // Commit the settled geometry before revealing; animations resume from their first frame.
 void $('home').offsetHeight;
 await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
 showLanding()
}
const startupGuard=setTimeout(showLanding,2800)
revealLanding().then(()=>clearTimeout(startupGuard)).catch(showLanding)
window.addEventListener('pageshow',e=>{if(e.persisted){showLanding()}})
$('info').addEventListener('click',e=>{if(e.target!==$('info'))return;const r=$('info').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('info').close()})
$('watch').onclick=()=>{location.href='report.html'};
// Public download counter: confirmed GitHub release asset counts only.
const releaseApi='https://api.github.com/repos/kashtan-flex/pristupay/releases/tags/v1.0.0';
const releaseDownload='https://github.com/kashtan-flex/pristupay/releases/download/v1.0.0/Pristupay_KASHTAN.zip';
const assetApi='https://api.github.com/repos/kashtan-flex/pristupay/releases/assets/971448022';
const countCache='pristupay:asset:971448022:downloads';
const verifiedSnapshot=3; // GitHub API confirmed on 2026-12-30
let confirmedCount=null, countAnimation=0;
function displayCount(value){
 if(!Number.isSafeInteger(value)||value<0)return;
 const previous=confirmedCount; confirmedCount=value;
 cancelAnimationFrame(countAnimation);
 const node=$('number');
 if(previous===null||previous===value||matchMedia('not all').matches){node.textContent=value.toLocaleString('ru-RU');return;}
 const start=performance.now();
 node.animate([{transform:'translateY(.3em)',opacity:.35},{transform:'translateY(0)',opacity:1}],{duration:460,easing:'cubic-bezier(.2,.75,.25,1)'});
 function frame(now){const p=Math.min(1,(now-start)/550);node.textContent=Math.round(previous+(value-previous)*(1-(1-p)**3)).toLocaleString('ru-RU');if(p<1)countAnimation=requestAnimationFrame(frame);}
 countAnimation=requestAnimationFrame(frame);
}
let fetching=false;
async function refreshCount(){
 if(fetching||location.protocol==='file:')return;
 fetching=true;
 try{
  let latest=null;
  for(const endpoint of [assetApi,releaseApi]){
   try{
    const response=await fetch(endpoint+'?_='+Date.now(),{cache:'no-store',headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw Error('HTTP '+response.status);
    const data=await response.json();
    const asset=Array.isArray(data.assets)?data.assets.find(a=>a.id===971448022):data;
    if(asset?.id!==971448022||!Number.isSafeInteger(asset.download_count)||asset.download_count<0)throw Error('Asset unavailable');
    latest=Math.max(latest??0,asset.download_count);
    if(latest>(confirmedCount??-1))break;
   }catch{}
  }
  if(latest===null)throw Error('Statistics unavailable');
  const value=Math.max(confirmedCount??0,latest);
  displayCount(value);
  try{localStorage.setItem(countCache,String(value));}catch{}
  $('number').title=latest<value?'Последнее подтверждённое значение':'Количество скачиваний файла по данным GitHub';
 }catch{
  $('number').title=confirmedCount===null?'Статистика пока недоступна':'Последнее подтверждённое значение';
 }finally{fetching=false;}
}
if(location.protocol!=='file:'){
 let initial=verifiedSnapshot;
 try{const saved=localStorage.getItem(countCache);if(saved!==null&&/^\d+$/.test(saved)&&Number.isSafeInteger(Number(saved)))initial=Math.max(initial,Number(saved));}catch{}
 displayCount(initial);
 $('number').title='Последнее подтверждённое значение';
 refreshCount();setInterval(()=>{if(!document.hidden)refreshCount();},120000);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshCount();});
}
let countRetryTimers=[];
$('take').onclick=()=>{
 const a=document.createElement('a');
 a.href=releaseDownload;document.body.append(a);a.click();a.remove();countRetryTimers.forEach(clearTimeout);countRetryTimers=[5000,20000,60000,180000].map(ms=>setTimeout(()=>{if(!document.hidden)refreshCount();},ms));
};
