(()=>{const $=q=>document.querySelector(q),RM=matchMedia('(prefers-reduced-motion: reduce)'),N=27;
const f=$('#f'),nm=$('#nm'),hint=$('#hint'),back=$('#back'),card=$('#card');
const HINT='';let busy=false;
function setHint(msg){if(!hint)return;if(msg){hint.hidden=false;hint.textContent=msg;hint.classList.add('err')}else{hint.textContent='';hint.classList.remove('err');hint.hidden=true}}
try{sessionStorage.setItem('gbc-skip','1')}catch(e){}/* לא להחזיר לכאן שוב באותה גלישה */
function showBack(u){const p=window.GBT.prog();$('#bn').textContent=u.name;
 $('#bp').textContent=p.done.length?('השלמת '+p.done.length+' מתוך '+N+' שיעורים'):'עוד לא התחלנו. זה הזמן.';f.hidden=true;back.hidden=false;$('#cont').focus({preventScroll:true})}
function showForm(v){back.hidden=true;f.hidden=false;nm.value=v||'';setTimeout(()=>{nm.focus();nm.select()},30)}
function go(u){if(busy)return;busy=true;$('#wel').textContent='יוצאים לדרך, '+u.name;
 try{sessionStorage.setItem('gbc-arrive','1')}catch(e){}
 if(window.SKY)window.SKY.warp();document.body.classList.add('warp');
 setTimeout(()=>location.href='index.html',RM.matches?800:2150)}
f.addEventListener('submit',e=>{e.preventDefault();const v=nm.value;const u=window.GBT.login(v);
 if(!u){setHint('כתוב שם, אפילו כינוי 🙂');card.classList.remove('shake');void card.offsetWidth;if(!RM.matches)card.classList.add('shake');nm.focus();return}go(u)});
nm.addEventListener('input',()=>{if(hint.classList.contains('err'))setHint('')});
$('#cont').onclick=()=>{const u=window.GBT.user();if(u)go(window.GBT.login(u.name))};
$('#swap').onclick=()=>{const u=window.GBT.user();showForm(u?u.name:'')};
const u=window.GBT.user();if(u)showBack(u);else nm.focus({preventScroll:true});
addEventListener('pageshow',ev=>{if(ev.persisted){busy=false;document.body.classList.remove('warp');if(window.SKY)window.SKY.calm()}});
/* שמיים: כוכבים שנעים לאט קדימה; במעבר הם נמתחים לקווים */
const c=$('#sky'),x=c.getContext('2d');let W,H,D,S=[],sp=.0009,tgt=.0009,raf;
const col=getComputedStyle(document.documentElement).getPropertyValue('--st').trim()||'255,255,255';
function size(){D=Math.min(devicePixelRatio||1,2);W=c.width=innerWidth*D;H=c.height=innerHeight*D;const n=Math.min(420,Math.round(innerWidth*innerHeight/3200));S=Array.from({length:n},mk)}
function mk(){return{x:(Math.random()*2-1),y:(Math.random()*2-1),z:Math.random()*.95+.05,t:Math.random()*6.28}}
function frame(){x.clearRect(0,0,W,H);sp+=(tgt-sp)*.045;const cx=W/2,cy=H/2,F=Math.max(W,H)*.55;
 for(const s of S){const pz=s.z;s.z-=sp;s.t+=.02;if(s.z<=.02){Object.assign(s,mk(),{z:1});continue}
  const X=cx+s.x/s.z*F,Y=cy+s.y/s.z*F;if(X<-50||X>W+50||Y<-50||Y>H+50){Object.assign(s,mk(),{z:1});continue}
  const a=Math.min(1,(1-s.z)*1.3)*(.55+.45*Math.sin(s.t)),r=Math.max(.4,(1-s.z)*1.8)*D;
  if(sp>.004){const X0=cx+s.x/pz*F,Y0=cy+s.y/pz*F;x.strokeStyle='rgba('+col+','+a+')';x.lineWidth=r;x.beginPath();x.moveTo(X0,Y0);x.lineTo(X,Y);x.stroke()}
  else{x.fillStyle='rgba('+col+','+a+')';x.beginPath();x.arc(X,Y,r,0,6.283);x.fill()}}
 raf=requestAnimationFrame(frame)}
function still(){size();x.clearRect(0,0,W,H);const cx=W/2,cy=H/2,F=Math.max(W,H)*.55;for(const s of S){const X=cx+s.x/s.z*F,Y=cy+s.y/s.z*F;x.fillStyle='rgba('+col+','+(1-s.z)*.8+')';x.beginPath();x.arc(X,Y,Math.max(.4,(1-s.z)*1.6)*D,0,6.283);x.fill()}}
function start(){cancelAnimationFrame(raf);if(RM.matches){still();return}size();frame()}
window.SKY={warp(){tgt=.06},calm(){tgt=sp=.0009}};
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(start,150)});RM.addEventListener?.('change',start);start();
})();
