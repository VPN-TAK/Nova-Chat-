let T=sessionStorage.t,U,S,peer;const v=document.getElementById('v');
const api=async(p,b)=>{const r=await fetch('/api/'+p,{method:b?'POST':'GET',headers:{'Content-Type':'application/json',Authorization:T||''},body:b&&JSON.stringify(b)});const d=await r.json().catch(()=>({error:'تعداد درخواست زیاد است'}));if(!r.ok){alert(d.error);throw d}return d};
const el=(tag,text,on,cls)=>{const e=document.createElement(tag);e.textContent=text||'';if(on)e.onclick=on;if(cls)e.className=cls;return e};
const inp=(ph,type='text')=>{const e=el('input');e.placeholder=ph;e.type=type;return e};
const show=(...n)=>v.replaceChildren(...n),btn=(t,f)=>el('button',t,f);
const login=r=>{T=sessionStorage.t=r.token;start()};
function home(){show(el('div','NOVA CHAT',null,'cube'),btn('PRO ACCOUNT',()=>signin('لطفاً با شماره تلفن خود ثبت‌نام کنید. PRO پس از تأیید مالک فعال می‌شود.')),btn('GUEST ACCOUNT',guest),btn('REGISTER WITH PHONE NUMBER',register))}
function signin(note){const u=inp('نام کاربری'),p=inp('رمز','password');show(el('p',note),u,p,btn('ورود',async()=>login(await api('login',{username:u.value,password:p.value}))),btn('ثبت‌نام با شماره',register),btn('بازگشت',home))}
function guest(){const u=inp('نام کاربری مهمان');show(u,btn('ساخت حساب یک‌ساعته',async()=>login(await api('guest',{username:u.value}))),btn('بازگشت',home))}
function register(){const ph=inp('شماره ۱۱ رقمی'),u=inp('نام کاربری'),p=inp('رمز (حداقل ۸)','password'),id=inp('آیدی عددی تلگرام');
show(ph,u,p,id,btn('دریافت کد',async()=>{const {bot}=await api('register',{phone:ph.value,username:u.value,password:p.value,tgId:id.value});const a=el('a','باز کردن ربات و زدن Start');a.href=bot;a.target='_blank';a.style.color='#9cf';const c=inp('کد ۱۰ رقمی');show(a,c,btn('تأیید',async()=>login(await api('verify',{tgId:id.value,phone:ph.value,code:c.value}))))}),btn('بازگشت',home))}
async function start(){try{U=await api('me')}catch{T=sessionStorage.t='';return home()}S?.disconnect();S=io({auth:{token:T}});S.on('msg',m=>{if(peer&&[m.sender,m.receiver].includes(peer.id))add(m)});dash()}
async function dash(){peer=null;const s=inp('جستجوی نام کاربری یا شماره'),list=el('div'),fill=a=>list.replaceChildren(...a.map(x=>btn('@'+x.username,()=>chat(x))));
const hide=btn(U.hide?'شماره: مخفی':'شماره: قابل جستجو',async()=>{await api('privacy',{hide:!U.hide});U.hide=!U.hide;dash()});
const th=el('select');['#4d7cff آبی','#b8860b زرد','#d6335c قرمز',...(U.pro?['#059669 زمردی']:[])].forEach(t=>{const [c,n]=t.split(' '),o=el('option',n);o.value=c;th.append(o)});th.onchange=()=>document.documentElement.style.setProperty('--a',th.value);
const m=el('select');[1,2,3,0].forEach(n=>{const o=el('option',n?n+' ماهه':'نامحدود');o.value=n;m.append(o)});
show(el('h3','@'+U.username+(U.pro?' ⭐ PRO':'')),s,btn('جستجو',async()=>fill(await api('search?s='+encodeURIComponent(s.value)))),list,th,hide,...(U.role==='user'?[m,btn('درخواست PRO',async()=>{await api('pro',{months:m.value});alert('برای مالک ارسال شد')})]:[]),btn('خروج',()=>{T=sessionStorage.t='';S.disconnect();home()}));fill(await api('chats'))}
function add(m){const l=document.getElementById('log');l.append(el('div',m.body,null,'m'+(m.sender===U.id?' me':'')));l.scrollTop=l.scrollHeight}
async function chat(x){peer=x;const log=el('div'),i=inp('پیام…');log.id='log';const send=()=>S.emit('msg',{to:x.id,body:i.value},r=>r.error?alert(r.error):i.value='');i.onkeydown=e=>{if(e.key==='Enter')send()};show(btn('بازگشت',dash),el('h3','@'+x.username),log,i,btn('ارسال',send));(await api('messages/'+x.id)).forEach(add)}
T?start():home();
