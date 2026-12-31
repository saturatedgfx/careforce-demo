(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C=['Qualified','Scheduled','Clocked in','Note written','Authorized'];
function setRing(svg,s){$$('.seg',svg).forEach((e,i)=>e.setAttribute('class','seg '+s[i]));svg.classList.toggle('closed',s==='yyyyy');svg.classList.toggle('open',s.includes('x'));}
// theme
$('#theme').onclick=()=>{const d=document.documentElement.classList.toggle('dark');try{localStorage.setItem('cf-theme',d?'dark':'light')}catch(e){}};
// menus
const nav=$('#nav'),burger=$('#burger');
burger.onclick=()=>{const o=nav.classList.toggle('on');burger.setAttribute('aria-expanded',o)};
const mb=$$('.nav>div>button');const shut=x=>mb.forEach(b=>b!==x&&b.setAttribute('aria-expanded','false'));
mb.forEach(b=>b.onclick=()=>{shut(b);b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')});
document.addEventListener('click',e=>{if(!e.target.closest('.nav>div'))shut()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const o=mb.find(b=>b.getAttribute('aria-expanded')==='true');shut();if(o)o.focus();else if(nav.classList.contains('on')){burger.click();burger.focus()}}});
const cur=$('.trail [aria-current]');if(cur){const t=$('.trail');t.scrollLeft=cur.offsetLeft-t.clientWidth/2+cur.clientWidth/2}
// week board
const cells=$$('.cell');
const DN={Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday'};
const say=(w,d,s)=>s==='yyyyy'?[w+'’s '+DN[d]+' is ready to bill.','All five checks are done.']:s.includes('x')?[w+'’s '+DN[d]+' needs its shift note.','Ask Sam to write it. The other four checks are done.']:[w+'’s '+DN[d]+' is still open.',s[2]==='y'?'The shift is under way. The note comes at the end.':'The right person is booked for this evening.'];
cells.forEach(b=>b.onclick=()=>{cells.forEach(c=>c.setAttribute('aria-pressed',c===b));const d=b.dataset,[t,p]=say(d.who,d.day,d.s);
 $('#bd-title').textContent=t;$('#bd-text').textContent=p;$('#bd-checks').innerHTML=C.map((c,i)=>`<li class="${d.s[i]}">${c}</li>`).join('')});
// the one action: carry the address to the demo page in this tab only
$$('.book').forEach(f=>f.addEventListener('submit',()=>{try{sessionStorage.setItem('cf-email',$('input',f).value)}catch(e){}}));
const em=$('#demo-form #e');if(em)try{em.value=sessionStorage.getItem('cf-email')||'';sessionStorage.removeItem('cf-email')}catch(e){}
// billing toggle
const tg=$('#toggle');
if(tg){const W=['Her CPR card had run out that day. Upload the new one if she has it.','There is no shift on the schedule for that day.','Nobody clocked in. Ask the worker to confirm the hours.','The shift note is missing. Ask the worker to write it.','Daniel has no authorized hours left for this service.'];
 const bs=$$('button',tg);bs.forEach(b=>b.onclick=()=>{b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');const s=bs.map(x=>x.getAttribute('aria-pressed')==='true'?'y':'x').join('');setRing($('.ring',tg),s);const m=[...s].map((c,i)=>c==='x'?i:-1).filter(i=>i>=0);
 $('#tg-h').textContent=m.length?'Not ready':'Ready to bill';$('#tg-p').textContent=!m.length?'All five checks are done. It goes on the list for your biller.':m.length===1?W[m[0]]:m.length+' checks are missing: '+m.map(i=>C[i].toLowerCase()).join(', ').replace(/, ([^,]*)$/,' and $1')+'.'})}
// kinds of care
const kt=$$('.ktabs [role=tab]');
if(kt.length){const L={home:['/careforce-demo/maine/','For group homes and IDD services'],visit:['/careforce-demo/home-care/','For home care and personal care'],child:['/careforce-demo/foster-care/','For foster care']};
 const pick=b=>{kt.forEach(x=>{x.setAttribute('aria-selected',x===b);x.tabIndex=x===b?0:-1});$$('.kshow>div').forEach(d=>d.hidden=d.dataset.p!==b.dataset.k);const a=$('.klink a');a.href=L[b.dataset.k][0];a.textContent=L[b.dataset.k][1]};
 kt.forEach((b,i)=>{b.onclick=()=>pick(b);b.onkeydown=e=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();const n=kt[(i+d+kt.length)%kt.length];n.focus();pick(n)}}})}
// demo form: nothing leaves this page
const f=$('#demo-form');if(f)f.onsubmit=e=>{e.preventDefault();const s=$('#sent');s.hidden=false;s.focus()};
})();
