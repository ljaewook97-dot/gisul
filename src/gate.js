/* ---------- 접속 승인 (github.io 주소에서만 작동, 법령 뷰어와 같은 승인 서버, 구분 [기술사]) ---------- */
const URL0="https://script.google.com/macros/s/AKfycbz0L4xw4vzUfsn_TgFKn1h41ANo-Iyy6owntaMn6CWlG_FGMw8nzdK82XwF-_tjNC2H/exec",PRE='[기술사]';
function jp(p,ok,bad){const cb='cb'+Math.random().toString(36).slice(2),s=document.createElement('script');const end=()=>{clearTimeout(t);delete window[cb];s.remove()};const t=setTimeout(()=>{end();bad&&bad()},15000);window[cb]=r=>{end();ok(r)};s.onerror=()=>{end();bad&&bad()};s.src=URL0+'?'+new URLSearchParams({...p,cb});document.head.appendChild(s)}
let did=store.get('accIdGs');if(!did){did=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');store.set('accIdGs',did)}
const DEV=['핸드폰','태블릿','노트북','PC','기타'],guessDev=()=>/iPad|Tablet/i.test(navigator.userAgent)?'태블릿':/Mobi|Android|iPhone/i.test(navigator.userAgent)?'핸드폰':'PC';
function gate(msg){const g=$('gate');g.hidden=false;const w=JSON.parse(store.get('accWhoGs')||'{}');
 g.innerHTML=`<div><b style="font-size:20px" id="gtt">기술사 공부방</b><p class="gsub">처음 쓰는 기기는 관리자 승인이 필요합니다. 소속과 이름을 적고 요청해 주세요.</p>
 <input id="go" maxlength="22" placeholder="소속 (예: 선진엔지니어링)" value="${esc(w.o||'')}"><input id="gn" maxlength="20" placeholder="이름" value="${esc(w.n||'')}">
 <select id="gd">${DEV.map(d=>`<option ${d==(w.d||guessDev())?'selected':''}>${d}</option>`).join('')}</select>
 <button class="on" id="gb">승인 요청</button><div class="gmsg" id="gm">${msg||'승인이 안 되면 관리자(이재욱)에게 문의해 주세요.'}</div></div>`;
 $('gb').onclick=()=>{const o=$('go').value.trim(),n=$('gn').value.trim(),d=$('gd').value;if(!o||!n)return $('gm').textContent='소속과 이름을 적어주세요';store.set('accWhoGs',JSON.stringify({o,n,d}));$('gm').textContent='요청 보내는 중…';
  jp({a:'req',id:did,o:PRE+' '+o,n:n+' · '+d},r=>{if(r.e)$('gm').textContent='요청을 받을 수 없습니다 (관리자 문의)';else check()},()=>$('gm').textContent='연결하지 못했습니다. 잠시 뒤 다시 눌러주세요.')};
 let gt=0,gtt;$('gtt').onclick=()=>{gt++;clearTimeout(gtt);gtt=setTimeout(()=>gt=0,1500);if(gt>=5){gt=0;openAdmin()}}}
let ctm,admOk=false;function check(){jp({a:'st',id:did},r=>{clearTimeout(ctm);if(admOk){$('gate').hidden=true;return}if(r.s=='ok'){store.set('accOkGs',Date.now());$('gate').hidden=true}else{store.set('accOkGs','');if($('gate').hidden||!$('gm'))gate();
 if(r.s=='p'){$('gm').textContent='승인 대기 중입니다. 승인되면 자동으로 열립니다.';ctm=setTimeout(check,4000)}else if(r.s=='no')$('gm').textContent='승인되지 않았습니다. 관리자(이재욱)에게 문의해 주세요.'}},()=>{if(!store.get('accOkGs')&&!admOk)gate('승인 서버에 연결하지 못했습니다.')})}
/* 관리자 */
const adm=()=>store.get('accAdm');let AL=null,aF='all',cf=null,atm;
function adminLogin(k,cb){if(!k)return cb&&cb(false);jp({a:'chk',k},d=>{if(d.ok){admOk=true;store.set('accAdm',k);$('gate').hidden=true;openAdmin();adminBadge();cb&&cb(true)}else cb&&cb(false)},()=>cb&&cb(false))}
const ago=t=>{if(!t)return'';const m=Math.floor((Date.now()-t)/6e4);return m<5?'방금':m<60?m+'분 전':m<1440?Math.floor(m/60)+'시간 전':Math.floor(m/1440)+'일 전'};
const when=t=>{const d=new Date(+t);return(d.getMonth()+1)+'/'+d.getDate()+' '+String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const mine=x=>String(x.o||'').startsWith(PRE);
const sp=x=>{const p=String(x.n||'').split(' · ');return{nm:(p[0]||'이름 없음').trim(),dv:(p[1]||'').trim(),org:String(x.o||'').slice(PRE.length).trim()}};
const last=x=>+(x.ls||x.t2||x.t||0);
function loadAdm(cb){jp({a:'list',k:adm()},d=>{if(d.e=='auth'||!d.list){store.set('accAdm','');AL=null;drawAdm('관리자 키가 더 이상 맞지 않습니다');return}AL=d.list.filter(mine);adminBadgeSet();cb&&cb()},()=>drawAdm('서버에 연결하지 못했습니다'))}
function openAdmin(){$('adm').hidden=false;document.body.style.overflow='hidden';if(!adm())return drawAdm();drawAdm('불러오는 중…');loadAdm(()=>drawAdm());clearInterval(atm);atm=setInterval(()=>{if(!$('adm').hidden&&!document.hidden&&!cf)loadAdm(()=>drawAdm())},30000)}
function closeAdmin(){$('adm').hidden=true;document.body.style.overflow='';clearInterval(atm);cf=null}
function drawAdm(msg){const A=$('adm');let h=`<div class="abox"><div class="ahd"><b>접속 관리</b><button id="ax">닫기</button></div>`;
 if(!adm()){A.innerHTML=h+`<p class="gsub">관리자 키를 입력하면 승인 요청을 여기서 처리할 수 있습니다.</p><input id="ak" type="password" placeholder="관리자 키"><button class="on" id="ag" style="margin-top:8px;width:100%">확인</button><p class="gmsg" id="am">${esc(msg||'')}</p></div>`;
  $('ax').onclick=closeAdmin;$('ag').onclick=()=>adminLogin($('ak').value.trim(),ok=>{if(!ok)$('am').textContent='관리자 키가 맞지 않거나 연결하지 못했습니다'});return}
 if(!AL){A.innerHTML=h+`<p class="gsub">${esc(msg||'')}</p><button id="arf" style="width:100%">다시 불러오기</button></div>`;$('ax').onclick=closeAdmin;$('arf').onclick=()=>loadAdm(()=>drawAdm());return}
 const cnt={all:AL.length,p:AL.filter(x=>x.s=='p').length,ok:AL.filter(x=>x.s=='ok').length,no:AL.filter(x=>x.s=='no').length};
 const vis=AL.filter(x=>aF=='all'||x.s==aF),GR=new Map();
 vis.forEach(x=>{const s=sp(x),k=s.nm.replace(/\s+/g,'');if(!GR.has(k))GR.set(k,{k,nm:s.nm,orgs:[],it:[]});const G=GR.get(k);if(s.org&&!G.orgs.includes(s.org))G.orgs.push(s.org);G.it.push(x)});
 const gl=[...GR.values()];gl.forEach(G=>G.it.sort((a,b)=>last(b)-last(a)));gl.sort((a,b)=>(b.it.some(x=>x.s=='p')-a.it.some(x=>x.s=='p'))||last(b.it[0])-last(a.it[0]));
 const people=new Set(AL.map(x=>sp(x).nm.replace(/\s+/g,''))).size;
 h+=`<div class="asum"><div><b>${cnt.p}</b><span>승인 대기</span></div><div><b>${people}</b><span>사람</span></div><div><b>${cnt.ok}</b><span>승인된 기기</span></div></div>
 <div class="af">${[['all','전체'],['p','대기'],['ok','승인'],['no','차단']].map(f=>`<button class="${aF==f[0]?'on':''}" data-af="${f[0]}">${f[1]} ${cnt[f[0]]}</button>`).join('')}</div>${msg?`<p class="gsub">${esc(msg)}</p>`:''}`;
 if(!gl.length)h+='<p class="gsub" style="text-align:center;padding:20px 0">해당하는 기기가 없습니다</p>';
 const NOW=Date.now();
 gl.forEach((G,gi)=>{const okN=G.it.filter(x=>x.s=='ok').length,pN=G.it.filter(x=>x.s=='p').length,gc=cf&&cf.g==G.k;
  h+=`<div class="ag"><div class="agh"><div class="av">${esc(G.nm.slice(0,1))}</div><div class="agt"><b>${esc(G.nm)}</b><small>${esc(G.orgs.join(' / ')||'소속 없음')} · 기기 ${G.it.length}대${pN?` · <em class="wt">대기 ${pN}</em>`:''}</small></div>
  ${G.it.length>1&&!gc?`<button class="gm" data-ga="del" data-gi="${gi}">모두 삭제</button>`:''}</div>
  ${gc?`<div class="cf"><b>「${esc(G.nm)}」 기기 ${G.it.length}대를 모두 삭제할까요?</b><div><button class="danger" data-gcf="${gi}">삭제</button><button data-cfn>취소</button></div></div>`:''}`;
  G.it.forEach(x=>{const s=sp(x),st=x.s=='p'?'대기':x.s=='ok'?'승인':'차단',stale=x.s=='ok'&&NOW-last(x)>30*864e5;
   const lt=x.s=='p'?`요청 ${ago(x.t)} · ${when(x.t)}`:x.ls?`마지막 접속 <b>${ago(x.ls)}</b> · ${when(x.ls)}`:`접속 기록 없음 · 승인 ${ago(x.t2||x.t)}`;
   const c=cf&&cf.i==x.id;
   h+=`<div class="dv s${x.s}${stale?' old':''}"><div class="dvt"><div class="dvn"><span class="dtag">${esc(s.dv||'기기')}</span><span class="st st${x.s}">${st}</span>${x.id==did?'<span class="me">이 기기</span>':''}</div>
   <div class="dvl">${lt}${stale?' · 30일 넘게 안 씀':''}</div></div>
   ${c?'':`<div class="dvb">${x.s!='ok'?`<button class="on" data-a="ok" data-i="${esc(x.id)}">승인</button>`:''}${x.s=='p'?`<button data-a="no" data-i="${esc(x.id)}">거절</button>`:''}${x.s=='ok'?`<button data-a="no" data-i="${esc(x.id)}">차단</button>`:''}<button data-a="del" data-i="${esc(x.id)}">삭제</button></div>`}
   ${c?`<div class="cf"><b>「${esc(s.nm)} · ${esc(s.dv||'기기')}」를 ${cf.a=='del'?'삭제':x.s=='p'?'거절':'차단'}할까요?</b>${x.id==did?' (지금 쓰는 기기)':''}<div><button class="danger" data-cfy>${cf.a=='del'?'삭제':x.s=='p'?'거절':'차단'}</button><button data-cfn>취소</button></div></div>`:''}</div>`});
  h+='</div>'});
 h+=`<div class="afoot"><button id="arf">새로고침</button><button id="aout">관리자 해제</button></div></div>`;
 A.innerHTML=h;$('ax').onclick=closeAdmin;$('arf').onclick=()=>{drawAdm('불러오는 중…');loadAdm(()=>drawAdm())};$('aout').onclick=()=>{store.set('accAdm','');closeAdmin();adminBadge()};
 A.querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{aF=b.dataset.af;cf=null;drawAdm()});
 A.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{if(b.dataset.a=='ok'){b.disabled=true;setS(b.dataset.i,'ok');return}cf={i:b.dataset.i,a:b.dataset.a};drawAdm()});
 A.querySelectorAll('[data-cfn]').forEach(b=>b.onclick=()=>{cf=null;drawAdm()});
 A.querySelectorAll('[data-cfy]').forEach(b=>b.onclick=()=>{const q=cf;cf=null;b.disabled=true;setS(q.i,q.a)});
 A.querySelectorAll('[data-ga]').forEach(b=>b.onclick=()=>{cf={g:gl[+b.dataset.gi].k,a:'del'};drawAdm()});
 A.querySelectorAll('[data-gcf]').forEach(b=>b.onclick=()=>{const ids=gl[+b.dataset.gcf].it.map(x=>x.id);cf=null;b.disabled=true;const nx=()=>{if(!ids.length)return loadAdm(()=>drawAdm());jp({a:'set',k:adm(),id:ids.shift(),s:'del'},nx,nx)};nx()})}
function setS(id,s){jp({a:'set',k:adm(),id,s},()=>loadAdm(()=>drawAdm()),()=>drawAdm('처리하지 못했습니다. 다시 시도해 주세요.'))}
function adminBadgeSet(){const n=adm()&&AL?AL.filter(x=>x.s=='p').length:0;$('ver').classList.toggle('pend',n>0)}
function adminBadge(){adminBadgeSet();if(adm())loadAdm()}
if(/\.github\.io$/.test(location.hostname)){
 if(!store.get('accOkGs'))gate();check();
 let lp=Date.now();const ping=()=>{if(document.hidden||Date.now()-lp<3e5)return;lp=Date.now();jp({a:'st',id:did},r=>{if(r.s&&r.s!='ok'){store.set('accOkGs','');check()}})};document.addEventListener('visibilitychange',ping);setInterval(ping,3e5+1e3);
 let n=0,tt;$('ver').onclick=()=>{n++;clearTimeout(tt);tt=setTimeout(()=>n=0,1500);if(n>=5){n=0;openAdmin()}};
 if(adm()){jp({a:'chk',k:adm()},d=>{if(d.ok){admOk=true;clearTimeout(ctm);$('gate').hidden=true}else{store.set('accAdm','');adminBadge()}});adminBadge();setInterval(()=>{if(!document.hidden&&$('adm').hidden)loadAdm()},60000)}}

/* ---------- PC·폰 기록 연동 (승인 서버의 저장 공간 사용, 이름별) ---------- */
const jpP=q=>new Promise((ok,bad)=>jp({...q,id:did,k:adm()||''},ok,()=>bad(new Error('승인 서버에 연결하지 못했습니다'))));
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const synName=()=>{const w=JSON.parse(store.get('accWhoGs')||'{}');return (store.get('synName')||w.n||'').replace(/\s+/g,'')};
async function getObj(h){for(let t=0;t<3;t++){const m=await jpP({a:'fm',h});if(m.e)throw new Error(m.e);if(!m.n)return null;let acc='',stale=false;
 for(let i=0;i<m.n;i++){const d=await jpP({a:'fg',h,w:m.w,i});if(d.e==='stale'){stale=true;break}if(d.e||d.d==null)throw new Error(d.e||'read');acc+=d.d}
 if(!stale)return JSON.parse(decodeURIComponent(escape(atob(acc.replace(/-/g,'+').replace(/_/g,'/')))))}throw new Error('busy')}
async function putObj(h,o){const t=btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),parts=[];for(let i=0;i<t.length;i+=1400)parts.push(t.slice(i,i+1400));
 if(parts.length>58)throw new Error('too big');const w=Math.random().toString(36).slice(2,10);for(let i=0;i<parts.length;i++){const d=await jpP({a:'fp',h,w,i,n:parts.length,d:parts[i]});if(d.e)throw new Error(d.e)}}
let syBusy=false,syT=0;
async function syncNow(){const nm=synName();if(!nm||syBusy)return;syBusy=true;const st=$('synSt');
 try{const h=await sha('gisul-rec:'+nm),rem=(await getObj(h))||{R:{}},L=JSON.parse(store.get('gisulR')||'{}'),M={...rem.R};let ch=false,chL=false;
  for(const k in L){if(!M[k]||(L[k].ts||0)>(M[k].ts||0)){M[k]=L[k];ch=true}}for(const k in M){if(!L[k]||(M[k].ts||0)>(L[k].ts||0))chL=true}
  if(ch||!rem.ts)await putObj(h,{ts:Date.now(),R:M});
  store.set('gisulR',JSON.stringify(M));R=M;store.set('synLast',Date.now());if(chL&&view.t=='home')home();
  if(st)st.textContent=`"${nm}" 이름으로 연동 중 · 방금 맞춤`}
 catch(e){if(st)st.textContent='연동하지 못했습니다: '+(String(e.message)=='auth'?'이 기기가 아직 승인되지 않았습니다':String(e.message)=='arg'?'승인 서버를 새 버전으로 배포해야 합니다':'잠시 뒤 다시 시도됩니다')}
 finally{syBusy=false}}
window.onRate=()=>{if(!/\.github\.io$/.test(location.hostname))return;clearTimeout(syT);syT=setTimeout(syncNow,1500)};
window.onSheet=()=>{const on=/\.github\.io$/.test(location.hostname);$('syn').hidden=!on;if(!on)return;const nm=synName(),l=+store.get('synLast')||0;
 $('synNm').value=store.get('synName')||JSON.parse(store.get('accWhoGs')||'{}').n||'';
 $('synSt').textContent=nm?`"${nm}" 이름으로 연동 중${l?' · 마지막 '+ago(l):''}. PC와 폰에서 같은 이름을 쓰면 기록이 합쳐집니다.`:'이름을 넣으면 PC와 폰의 모름·애매·외움 기록이 합쳐집니다.';
 $('synGo').onclick=()=>{const v=$('synNm').value.trim();if(!v)return;store.set('synName',v);$('synSt').textContent='맞추는 중…';syncNow()}};
if(/\.github\.io$/.test(location.hostname)){setTimeout(syncNow,2500);document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()})}
