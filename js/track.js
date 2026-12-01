/* זהות מקומית (שם בלבד, בלי סיסמה) + סנכרון התקדמות לשרת המקומי.
   הסנכרון פועל רק כשהאתר רץ מ-localhost. בכל מקום אחר לא נשלח כלום, והכול נשאר בדפדפן. */
(()=>{if(window.GBT)return;const UK='gbc-user',PK='gbc-v2',SK='gbc-sess',N=27;
const LOCAL=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const rid=()=>{try{if(crypto.randomUUID)return crypto.randomUUID()}catch(e){}const a=new Uint8Array(16);crypto.getRandomValues(a);return [...a].map(b=>b.toString(16).padStart(2,'0')).join('')};
const user=()=>{const u=get(UK);return u&&u.id&&u.name?u:null};
const prog=()=>{const S=get(PK)||{};const done=Object.keys(S.d||{}).map(Number).filter(n=>n>=1&&n<=N).sort((a,b)=>a-b);return{done,last:+S.last||0}};
const mobile=()=>matchMedia('(max-width:760px)').matches;
function send(path,extra){const u=user();if(!LOCAL||!u)return;const body=JSON.stringify(Object.assign({id:u.id,name:u.name,progress:prog(),mobile:mobile()},extra||{}));
 try{fetch(path,{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true}).catch(()=>{})}catch(e){}}
function visit(){let fresh=false;try{fresh=!sessionStorage.getItem(SK);sessionStorage.setItem(SK,'1')}catch(e){}send('/api/visit',{newSession:fresh})}
function login(name){name=String(name||'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().slice(0,40);if(!name)return null;
 let u=user()||get(UK)||{};const old=u.name;if(!u.id)u.id=rid();u.name=name;u.since=u.since||new Date().toISOString();put(UK,u);
 const S=get(PK)||{};if(!S.name||S.name===old){S.name=name;put(PK,S)}/* שם לתעודה, רק אם לא נבחר שם אחר */
 visit();return u}
window.GBT={user,prog,login,visit,send,local:LOCAL};
if(user()&&!document.body?.classList.contains('en'))visit();
document.addEventListener('click',e=>{if(e.target.closest('#done,[data-did],#reset'))setTimeout(()=>send('/api/progress'),60)},true);
addEventListener('pageshow',ev=>{if(ev.persisted&&user())send('/api/progress')});
})();
