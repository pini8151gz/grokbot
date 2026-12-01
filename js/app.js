(()=>{document.documentElement.classList.add('js');const K='gbc-v2';let S;try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){S={}}S.d=S.d||{};S.x=S.x||{};
const sv=()=>{try{let F={};try{F=JSON.parse(localStorage.getItem(K))||{}}catch(e){}F.d=S.d;F.x=S.x;if(S.name!=null)F.name=S.name;if(S.last)F.last=S.last;localStorage.setItem(K,JSON.stringify(F))}catch(e){}},$=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,pad=i=>'lesson-'+String(i).padStart(2,'0')+'.html';
const nextUndone=()=>{for(let i=1;i<=N;i++)if(!S.d[i])return i;return 0};
// resume rule: last opened/completed lesson; if it is not done, go back to it, otherwise the next undone lesson after it (wrap to the first undone)
const resumeTo=()=>{const l=+S.last||0;if(!l)return nextUndone()||0;if(!S.d[l])return l;for(let i=l+1;i<=N;i++)if(!S.d[i])return i;return nextUndone()};
const hasProg=()=>Object.keys(S.d).length>0||(+S.last||0)>0;
{const dn=document.getElementById('done');if(dn){S.last=+dn.dataset.l;sv()}}
function toast(t){let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status');document.body.appendChild(e)}e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)}
function confetti(n){if(RM)return;const c=['#6d4aff','#ff7a59','#c04cf5','#16a36a','#ffb020'];for(let i=0;i<n;i++){const p=document.createElement('i');p.className='cf';p.style.left=Math.random()*100+'vw';p.style.background=c[i%5];p.style.animationDuration=(1.6+Math.random()*1.6)+'s';p.style.animationDelay=Math.random()*.4+'s';document.body.appendChild(p);setTimeout(()=>p.remove(),3800)}}
function ui(){const n=Object.keys(S.d).length,f=n/N;$('#pt')&&($('#pt').textContent=n+'/'+N);const mr=$('#mr');if(mr)mr.style.strokeDashoffset=94.2*(1-f);
$$('.side a[data-l]').forEach(a=>a.classList.toggle('dn',!!S.d[a.dataset.l]));const p=$('#pct');if(p)p.textContent=Math.round(100*f)+'%';
const nu=resumeTo(),href=nu?pad(nu):'certificate.html';$$('a[href$="#continue"],a[data-cont]').forEach(a=>a.href=href);
const c=$('#cont');if(c){c.href=href;if(hasProg())c.querySelector('span').textContent=nu?'המשך מאיפה שעצרת':'לתעודה 🎓'}const c2=$('#cont2');if(c2)c2.href=href;
const rs=$('#resume');if(rs){rs.hidden=!hasProg();if(hasProg()){const a=$('.side a[data-l="'+nu+'"]');if(nu&&a){$('#rtitle').textContent=nu+'. '+a.textContent.trim();$('#rgo').href=href;$('#rgo').textContent='להמשיך ←'}else{$('#rtitle').textContent='סיימת את כל השיעורים 🎉';$('#rgo').href='certificate.html';$('#rgo').textContent='לתעודה ←'}}}
$$('.ring').forEach(r=>{const ids=r.dataset.ch=='all'?Array.from({length:N},(_,i)=>String(i+1)):r.dataset.ch.split(','),k=ids.filter(i=>S.d[i]).length,ff=k/ids.length;r.querySelector('.rf').style.strokeDashoffset=113.1*(1-ff);const card=r.closest('.chc');if(card){card.querySelector('.rt').textContent=Math.round(ff*100)+'%';card.classList.toggle('full',ff==1);card.classList.toggle('cur',!!nu&&ids.includes(String(nu)))}});
const b=$('#done');if(b){const y=!!S.d[b.dataset.l];b.classList.toggle('y',y);b.querySelector('.dt').textContent=y?'השיעור הושלם · לחץ לביטול':'סיימתי את השיעור'}
$$('[data-did]').forEach(x=>{const y=!!S.x[x.dataset.did];x.classList.toggle('y',y);x.lastChild.textContent=y?' התרגיל בוצע':' עשיתי את התרגיל'});
if($('#cdone')){$('#cdone').textContent=n;$('#cert').hidden=n<N;$('#certlock').hidden=n>=N;$('#cdate').textContent=new Date().toLocaleDateString('he-IL');const cn=$('#cname');cn.value=S.name||'';cn.oninput=()=>{S.name=cn.value;sv()}}}
const b=$('#done');if(b)b.onclick=()=>{const l=b.dataset.l;S.last=+l;if(S.d[l]){delete S.d[l];sv();ui();return}S.d[l]=1;sv();ui();
if(Object.keys(S.d).length==N){confetti(140);toast('🎉 סיימת את כל הקורס! התעודה מחכה לך')}else if(b.dataset.last=='1'){confetti(90);toast('🏆 כל הכבוד! סיימת פרק')}else{confetti(30);toast('✓ השיעור נשמר. ממשיכים?')}const nx=$('.next');if(nx)setTimeout(()=>nx.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'}),400)};
$$('[data-did]').forEach(x=>x.onclick=()=>{const l=x.dataset.did;S.x[l]=!S.x[l];if(S.x[l]&&!S.d[l]){S.d[l]=1;toast('✓ מעולה! השיעור סומן כהושלם');confetti(24)}sv();ui()});
const r=$('#reset');if(r)r.onclick=()=>{if(confirm('לאפס את כל ההתקדמות?')){try{localStorage.removeItem(K)}catch(e){}location.reload()}};
const m=$('#menu'),tm=$('#tmenu'),sd=$('#side'),sc=$('#scrim');const tog=o=>{sd.classList.toggle('open',o);sc.classList.toggle('on',o);m&&m.setAttribute('aria-expanded',o)};
if(m)m.onclick=()=>tog(!sd.classList.contains('open'));if(tm)tm.onclick=()=>tog(true);if(sc)sc.onclick=()=>tog(false);if(m)m.style.display=matchMedia('(min-width:1100px)').matches?'none':'inline-flex';
const gs=$('#gs');if(gs){const f=()=>{const v=gs.value.trim().toLowerCase();let k=0;$$('.gl>div').forEach(d=>{const s=!v||d.textContent.toLowerCase().includes(v);d.hidden=!s;k+=s});$('#gcount').textContent=k+' מונחים'};gs.oninput=f;f()}
$$('.hs').forEach(h=>h.onclick=()=>{$$('.hs').forEach(x=>x.classList.remove('sel'));h.classList.add('sel');const mi=$('#mapinfo');mi.innerHTML='';const t=document.createElement('b');t.textContent=h.textContent+'. '+h.dataset.t;const d=document.createElement('p');d.textContent=h.dataset.d;const a=document.createElement('a');a.href=h.dataset.u;a.className='btn';a.textContent='לשיעור המתאים ←';mi.append(t,d,a)});
// animations: chat sims + flows play when visible
const play=el=>{el.classList.remove('play');void el.offsetWidth;el.classList.add('play')};
$$('[data-sim]').forEach(s=>{const n=s.querySelectorAll('.m:not(.typing)').length;const t=s.querySelector('.typing');if(t)t.style.setProperty('--n',n-.4);s.querySelector('.replay').onclick=()=>play(s)});
$$('[data-flow]').forEach(s=>s.querySelector('.replay').onclick=()=>play(s));
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.matches('[data-sim],[data-flow]'))play(e.target);io.unobserve(e.target)}}),{threshold:.15}):null;
$$('.rv,[data-sim],[data-flow]').forEach(e=>io?io.observe(e):(e.classList.add('in','play')));
// search
function openS(){if($('.sov'))return;const o=document.createElement('div');o.className='sov';o.innerHTML='<div class="sbox" role="dialog" aria-label="חיפוש"><input id="sq" type="search" placeholder="חפש שיעור או מונח…" aria-label="חיפוש"><div id="sr" role="listbox" aria-label="תוצאות"></div></div>';document.body.appendChild(o);const i=$('#sq'),rr=$('#sr');
const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let sel=-1;const PF=/^[והבלמשכ]{1,2}(?=[\u05d0-\u05ea]{2,})/;const hit=(h,w)=>h.includes(w)||(PF.test(w)&&h.includes(w.replace(PF,'')));
const go=()=>{const v=i.value.trim().toLowerCase();const ws=v.split(/\s+/).filter(Boolean);const res=(window.IDX||[]).filter(x=>{if(!ws.length)return true;const h=(x.t+' '+(x.k||'')+' '+x.x).toLowerCase();return ws.every(w=>hit(h,w))}).map((x,o)=>{const tk=(x.t+' '+(x.k||'')).toLowerCase();return [ws.length&&ws.every(w=>hit(tk,w))?0:1,o,x]}).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(r=>r[2]).slice(0,12);sel=-1;rr.innerHTML=res.map((x,j)=>`<a id="sr${j}" role="option" class="${j?'':'f'}" href="${x.u}">${esc(x.t)}<small>${esc(x.x.trim().slice(0,90))}…</small></a>`).join('')||'<p>אין תוצאות</p>'};i.oninput=go;go();i.focus();
const mark=()=>{const as=[...rr.querySelectorAll('a')];as.forEach((a,j)=>{a.classList.toggle('hl',j==sel);a.setAttribute('aria-selected',j==sel)});if(as[sel]){as[sel].scrollIntoView({block:'nearest'});i.setAttribute('aria-activedescendant',as[sel].id)}else i.removeAttribute('aria-activedescendant')};
o.onclick=e=>{if(e.target==o)o.remove()};i.onkeydown=e=>{const as=[...rr.querySelectorAll('a')];if(e.key=='ArrowDown'&&as.length){e.preventDefault();sel=(sel+1)%as.length;mark()}else if(e.key=='ArrowUp'&&as.length){e.preventDefault();sel=sel<=0?as.length-1:sel-1;mark()}else if(e.key=='Enter'){e.preventDefault();const a=as[sel]||as[0];if(a)location.href=a.href}if(e.key=='Escape')o.remove()}}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()=='k'){e.preventDefault();openS()}if(e.key=='Escape'){$('.sov')&&$('.sov').remove();sd&&tog(false)}});const sb=$('#sbtn');if(sb)sb.onclick=openS;
ui()})();

(()=>{const $$=q=>[...document.querySelectorAll(q)],K='gbc-v2';let S;const ld=()=>{try{S=JSON.parse(localStorage.getItem(K))||{}}catch(e){S={}}S.c=S.c||{};S.d=S.d||{}};const sv=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch(e){}};
$$('.cks').forEach(u=>{const n=+u.dataset.n,box=u.closest('.try'),tp=box.querySelector('.tp');const upd=()=>{const k=u.querySelectorAll('input:checked').length;tp.textContent=k?(k==n?'🎉 סימנת את כל השלבים. אפשר ללחוץ "סיימתי את השיעור".':`סימנת ${k} מתוך ${n} שלבים`):'';box.classList.toggle('all',k==n)};
u.querySelectorAll('input').forEach(c=>{ld();c.checked=!!S.c[c.dataset.ck];c.onchange=()=>{ld();if(c.checked)S.c[c.dataset.ck]=1;else delete S.c[c.dataset.ck];sv();upd()}});upd()});
// lightbox
let dlg,last;$$('.zoom').forEach(z=>z.onclick=()=>{last=z;if(!dlg){dlg=document.createElement('dialog');dlg.className='lb';dlg.setAttribute('aria-label','תמונה מוגדלת');document.body.appendChild(dlg);dlg.addEventListener('close',()=>last&&last.focus());dlg.addEventListener('click',e=>{if(e.target==dlg)dlg.close()})}
const cap=z.closest('figure').querySelector('figcaption');dlg.innerHTML='<button class="lbx" type="button" aria-label="סגירה">✕</button><div class="lbi" dir="ltr"></div><p class="lbc"></p>';[...z.childNodes].forEach(n=>dlg.querySelector('.lbi').appendChild(n.cloneNode(true)));dlg.querySelector('.lbc').textContent=cap?cap.textContent:'';dlg.querySelector('.lbx').onclick=()=>dlg.close();
if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');dlg.querySelector('.lbx').focus()});
// sim transcript announce on replay
$$('[data-sim] .replay').forEach(b=>b.addEventListener('click',()=>{const t=b.closest('[data-sim]').querySelector('.simt');if(t){const x=t.textContent;t.textContent='';setTimeout(()=>t.textContent=x,60)}}));
// skip link focus
const sk=document.querySelector('.skip');if(sk)sk.onclick=e=>{e.preventDefault();const m=document.getElementById('main');m.focus();m.scrollIntoView()};
})();
;(()=>{const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const t=document.querySelector('.pt-t');if(t){const s=t.dataset.type,box=t.closest('.pterm')||t;if(RM||!('IntersectionObserver' in window))t.textContent=s;else{let i=0,on=false,tm;const go=()=>{tm=null;if(!on)return;t.textContent=s.slice(0,++i);box.dataset.typed=i;if(i<s.length)tm=setTimeout(go,45);else tm=setTimeout(()=>{i=0;go()},2600)};new IntersectionObserver(es=>es.forEach(e=>{on=e.isIntersecting;box.classList.toggle('typing-on',on);if(on&&!tm)go()}),{threshold:.25}).observe(box)}}
function fb(txt){const a=document.createElement('textarea');a.value=txt;a.setAttribute('readonly','');a.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(a);a.select();a.setSelectionRange(0,txt.length);let ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();return ok}
async function copy(txt){if(navigator.clipboard&&window.isSecureContext){try{await navigator.clipboard.writeText(txt);return true}catch(e){}}return fb(txt)}
document.querySelectorAll('.pcopy').forEach(b=>b.addEventListener('click',async ev=>{const txt=document.getElementById(b.dataset.copy).textContent,st=b.parentNode.querySelector('.pst'),l=b.querySelector('span');const ok=await copy(txt);window.__lastCopy=txt;
if(!RM){const r=b.getBoundingClientRect(),z=document.createElement('i');z.className='prip';const d=Math.max(r.width,r.height);z.style.cssText=`width:${d}px;height:${d}px;left:${ev.clientX-r.left-d/2}px;top:${ev.clientY-r.top-d/2}px`;b.appendChild(z);setTimeout(()=>z.remove(),700);
const c=['#6d4aff','#ff7a59','#c04cf5','#16a36a','#ffb020'];for(let i=0;i<14;i++){const p=document.createElement('i');p.className='pspark';const a=i/14*6.283,R=50+Math.random()*40;p.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;background:${c[i%5]};--x:${Math.cos(a)*R}px;--y:${Math.sin(a)*R}px`;document.body.appendChild(p);setTimeout(()=>p.remove(),900)}}
if(ok){b.classList.add('ok');l.textContent='הועתק ✓';st.textContent='הפרומפט הועתק ללוח'}else{l.textContent='סמן והעתק ידנית';st.textContent='ההעתקה נכשלה. פתח את הפרומפט המלא וסמן אותו';const d=b.parentNode.querySelector('details');d.open=true;const s=getSelection(),rg=document.createRange();rg.selectNodeContents(document.getElementById(b.dataset.copy));s.removeAllRanges();s.addRange(rg)}
clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('ok');l.textContent='העתק פרומפט';st.textContent=''},2400)}))})();
;(()=>{const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)];
const openSearch=()=>{const b=$('#sbtn');if(b)b.click()};$$('.tsearch').forEach(b=>b.onclick=openSearch);
// resume card on home
/* resume card handled in ui() */
// back to top
const tt=$('#totop');if(tt){const f=()=>tt.classList.toggle('on',scrollY>700);addEventListener('scroll',f,{passive:true});f();tt.onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});const m=$('#main');m&&m.focus({preventScroll:true})}}
// close mobile menu after picking a link
$$('.side a').forEach(a=>a.addEventListener('click',()=>{const s=$('#side');if(s&&s.classList.contains('open')){s.classList.remove('open');const sc=$('#scrim');sc&&sc.classList.remove('on')}}));
})();
;/* scroll-triggered animations v3 */(()=>{const d=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,IO='IntersectionObserver' in window,$$=q=>[...d.querySelectorAll(q)];
const SEL='main .step,main figure,main .chc,main .pcard,main .ptip,main .nc,main .try,main .rb,main .ring,main .card,main .gl>div,main table,main .pfb,main h2,main .secth,main #cert,main .mapw,main .learn,main .goal,main blockquote';
let k=0;$$(SEL).forEach(e=>{if(e.closest('.rv,.sa'))return;e.classList.add('sa');e.style.setProperty('--sd',(k++%4)*70+'ms')});
const all=()=>$$('.rv,.sa,[data-sim],[data-flow],.pfb,.ctx,.seal');
if(RM||!IO){all().forEach(e=>e.classList.add('in'));$$('[data-sim],[data-flow]').forEach(e=>e.classList.add('play'));d.documentElement.classList.add('vis-all');return}
const play=el=>{el.classList.remove('play');void el.offsetWidth;el.classList.add('play')};
const once=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;t.classList.add('in');if(t.matches('[data-sim],[data-flow]')&&!t.classList.contains('play'))play(t);once.unobserve(t)}),{threshold:0,rootMargin:'0px 0px -12% 0px'});
all().forEach(e=>{if(!e.classList.contains('in'))once.observe(e)});
// looping effects: run only while visible
const LOOP='.blob,.pglow,.pcard,.pterm .pt-cur,.hs,.pulse,.hl-pane,.hl-rt,.typing,.pt-cur,.ptbox,.term,[data-sim],[data-flow]';
const loop=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vis',e.isIntersecting)),{threshold:.01});
$$(LOOP).forEach(e=>loop.observe(e));
// failsafe: nothing above the fold bottom stays hidden
const fs=()=>all().forEach(e=>{if(!e.classList.contains('in')&&e.getBoundingClientRect().top<innerHeight){e.classList.add('in');if(e.matches('[data-sim],[data-flow]'))play(e)}});
addEventListener('load',()=>setTimeout(fs,1200));addEventListener('hashchange',()=>setTimeout(fs,400));addEventListener('pageshow',ev=>{if(ev.persisted)fs()});
})();

/* כניסה: דלת לבית, הגעה רכה אחרי המעבר, וטעינת המעקב המקומי */
(()=>{const d=document,ss=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}};let u=null,p=null;try{u=JSON.parse(localStorage.getItem('gbc-user'));p=JSON.parse(localStorage.getItem('gbc-v2'))}catch(e){}
const home=/(^|\/)(index\.html)?$/.test(location.pathname),fresh=!(u&&u.name)&&!(p&&(Object.keys(p.d||{}).length||p.last));
if(home&&fresh&&!ss('gbc-skip')&&!/[?&]noenter\b/.test(location.search)){location.replace('enter.html');return}
if(ss('gbc-arrive')){try{sessionStorage.removeItem('gbc-arrive')}catch(e){}const o=d.createElement('div');o.className='arrive';o.setAttribute('aria-hidden','true');
 if(u&&u.name){const b=d.createElement('b');b.textContent='ברוך הבא, '+u.name;o.appendChild(b)}d.body.appendChild(o);requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('out')));setTimeout(()=>o.remove(),1600)}
const s=d.createElement('script');s.src='js/track.js';s.defer=true;d.head.appendChild(s)})();
