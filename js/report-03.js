(()=>{
const el=s=>document.querySelector(s);
document.body.insertAdjacentHTML('beforeend',`<button id="promo86" title="Само листается" aria-label="Само листается"><svg viewBox="0 0 32 32"><path fill="currentColor" d="M13 10.5L22 16l-9 5.5Z"/></svg><span class="promo-label18"><i>Само</i><i>листается</i></span></button>`);const btn=el('#promo86'),icon=btn.querySelector('path'),triangle=icon.getAttribute('d');
let run=0,playing=false;
const wait=ms=>new Promise(done=>{setTimeout(done,ms)});
function state(on){
 playing=on;btn.querySelector(".promo-label18").innerHTML=on?"<i>Остановить</i><i>показ</i>":"<i>Само</i><i>листается</i>";icon.setAttribute('d',on?'M11 11h10v10H11Z':triangle);
 btn.title=on?'Остановить показ':'Само листается';btn.setAttribute('aria-label',btn.title);btn.setAttribute('aria-pressed',String(on))
}
function stop(){
 if(!playing)return;
 run++;state(false);stopVoice();stop11();originalPulse.pause();closeToast13()
}
async function show(){
 if(playing)return stop();
 const id=++run;state(true);closeToast13();stopVoice();stop11();
 for(const a of [voiceIntro,talk11]){
 a.play().catch(()=>{});a.pause();a.currentTime=0
 }
 clearTimeout(ninjaTimer);ninjaForm=0;ninjaBusy=false;nbtn.classList.remove('busy');pose22(0);nhint.textContent=nbsp('Тапни по ниндзя — преврати его в духа');nbtn.setAttribute('aria-label',nhint.textContent);
 mascotTap=0;look19();hide87();
 const taps={0:voiceOrb,2:mascotButton,4:el('.playSound'),8:nbtn,15:slides[15].querySelector('.value'),21:say11};
 for(let i=0;i<total;i++){
 if(run!==id)return;
 go(i,true);if(!i)hide87();
 const delay=[1500,0,5500,0,1800,0,0,0,1900,0,0,0,0,0,0,1850,0,0,0,0,0,2700][i];
 if(delay){
 await wait(delay);if(run!==id)return;if(i!==4)tap22(i===21?ball11:taps[i]);taps[i].click();
 const audio=i===0?voiceIntro:i===21?talk11:null;
 if(audio){
 const start=performance.now();
 do{await wait(120);if(run!==id)return}while(!audio.ended&&performance.now()-start<Math.min(30000,1000*(audio.duration||9)+850));
 await wait(950);
 }else await wait(i===2?4100:i===4?1700:3000)
 }else await wait(i===14?4700:3800)
 }
 if(id===run)state(false)
}
function tap22(node){
 if(reduce.matches)return;
 node.animate([{scale:1},{scale:.955,offset:.45},{scale:1}],{duration:200,easing:'ease-out'});
 const r=node.getBoundingClientRect(),ring=document.createElement('i');ring.className='tap22';ring.style.left=r.left+r.width/2+'px';ring.style.top=r.top+r.height/2+'px';document.body.append(ring);
 ring.animate([{transform:'scale(.35)',opacity:.75},{transform:'scale(1.55)',opacity:0}],{duration:480,easing:'ease-out'}).onfinish=()=>ring.remove()
}
btn.onclick=()=>{tap22(icon.parentElement);show()};
const pulseBtn=el('.playSound');
let shine22;
originalPulse.addEventListener('playing',()=>{
 if(index!==4||reduce.matches)return;
 if(shine22)shine22.cancel();
 shine22=pulseBtn.animate([{borderColor:'#ffffff30',scale:1},{scale:.965,offset:.11,borderColor:'#d5e5ffb0'},{scale:1,offset:.37},{borderColor:'#ffffff30',scale:1}],{duration:(originalPulse.duration||.69)*1000,easing:'linear'});
});

for(const e of ['pointerdown','wheel','keydown'])window.addEventListener(e,event=>{
 if(!event.isTrusted||btn.contains(event.target)&&event.key!=='Escape')return;
 stop()
},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
})();