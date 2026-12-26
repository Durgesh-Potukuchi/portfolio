'use strict';
{
const GH='https://github.com/Durgesh-Potukuchi/';
/* scene, name, origin, text, tech, button, repo, what the drawing shows */
const NOW=[
['audit','Privacy Policy Auditor','In active development',"Reads a website's privacy policy, reports what it covers and what it never mentions, and flags dark patterns on shopping pages. A browser extension, FastAPI service and Streamlit app.",'Python, FastAPI, Docker, GitHub Actions','See how it reads a policy','privacy-policy-auditor','a policy is read line by line and a missing topic is reported'],
['clinic','Cyber Clinic','Ongoing research at VIT Bhopal University','The research behind the auditor. It compares models that classify privacy policy text, and checks that every quoted sentence really appears in the policy.','Python, scikit-learn, RoBERTa, PrivBERT','Step inside the research','cyber-clinic','policy sentences are sorted into categories and a quote is matched']];
const DONE=[
['retail','Smart Retail AI','Internship project, 2026','Four AI services behind one FastAPI backend. Every inference endpoint needs an API key, Pytest covers the API and security, and it ships as one Docker image.','Python, FastAPI, TensorFlow, OpenCV, Docker','Look inside the API','Smart-Retail-AI','a request without a key is refused, and one with a key reaches four services'],
['scan','Web Security Audit Toolkit','Web Security course project, 2026','Scans a website for missing security headers, SSL problems, open ports and unsafe cookies, then rates the risk. I built it as a command-line tool and a desktop app.','Python, Requests, BeautifulSoup, CustomTkinter','See what it scans for','Web-Secuirty-CLI-GUI-Tool','security headers are checked one by one, then a risk rating appears'],
['chain','Blockchain Messaging','Project Exhibition, team of five, 2024','An encrypted chat prototype. A threaded server stores RSA-encrypted messages in a tamper-evident, blockchain-style ledger.','Python, TCP sockets, RSA, multithreading','Trace an encrypted message','Decentralized-Messaging-Application-Using-Blockchain-','a message is encrypted and stored in a chain, and changing a block breaks the link after it'],
['feistel','Feistel Cipher','Applied Cryptography course project, 2024 to 2025','A 64-bit block cipher with 32 rounds and S-boxes generated for each one, plus basic tests of how well it scrambles data.','C++, cryptography, cryptanalysis','Open up the cipher','Feistel-Cipher','two halves of a block swap and scramble over 32 rounds'],
['churn','Customer Churn Prediction','Internship project, 2026','Predicts which telecom customers are likely to leave. A tuned Random Forest reached 80% accuracy and 0.86 ROC-AUC.','Python, scikit-learn, pandas, Jupyter','Find out why customers leave','Telco_Customer_Churn_Prediction','a group of customers, with some drifting away'],
['qr','Four-Colour QR Codes','Engineering Project in Community Service, team of six, 2025 to 2026','A QR-style code whose four colours let each square hold twice as much. I led the compression work, which shrank our text files to about a third of their size.','Python, bz2, NumPy, Reed-Solomon error correction','','','64 black and white squares become 32 coloured squares'],
['caesar','Python Cipher Lab','Practice project','Ten small programs for learning how encryption works, from classical ciphers to RC4 and random numbers.','Python standard library','Crack a Caesar cipher','python-cipher-lab','an alphabet slides three places and a coded word becomes HELLO']];
const ICON='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6 2.5 12 8 18M16 6l5.5 6L16 18M13.5 4l-3 16"/></svg>';
const html=([s,n,o,d,t,b,r,a])=>`<article class="card"><button class="scene" data-s="${s}" aria-label="Replay drawing: ${a}"><svg viewBox="0 0 440 190" aria-hidden="true"></svg></button><h3>${n}</h3><p class="from">${o}</p><p>${d}</p><p class="soft">${t}</p>${r&&b?`<p class="soft live" data-r="${r}" hidden></p><a class="go" href="${GH+r}">${ICON}${b}</a>`:''}</article>`;
document.getElementById('now').innerHTML=NOW.map(html).join('');
document.getElementById('done').innerHTML=DONE.map(html).join('');

/* drawing helpers: every scene is a function of time from 0 to 1 */
const K='#24211a',M='#c4beae',P='#e6e1d5';
const sg=(t,a,b)=>{const x=Math.max(0,Math.min(1,(t-a)/(b-a)));return x*x*(3-2*x)};
const mix=(a,b,x)=>a+(b-a)*x;
const R=(x,y,w,h,f='none',s='none',o=1,r=3,x2='')=>`<rect x="${x}" y="${y}" width="${Math.max(0,w)}" height="${h}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.3" opacity="${o}" ${x2}/>`;
const T=(x,y,s,z=16,w=400,o=1,a='start',f=K)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w>400?500:400}" fill="${f}" text-anchor="${a}" opacity="${o}">${s}</text>`;
const L=(x1,y1,x2,y2,s=K,o=1,w=1.3,e='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${s}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" ${e}/>`;
const C=(x,y,r,f=K,s='none',o=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s}" stroke-width="1.3" opacity="${o}"/>`;
const tick=(x,y,o)=>`<path d="M${x} ${y}l5 5 9-11" fill="none" stroke="#24211a" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const cross=(x,y,o)=>`<path d="M${x} ${y-5}l10 10M${x+10} ${y-5}l-10 10" stroke="#24211a" stroke-width="1.7" stroke-linecap="round" opacity="${o}"/>`;
const GLY='#7f$a9@c3%e&1d?b5*';
const noise=(i,n)=>GLY[(i*7+n*13+(i*n)%5)%GLY.length].replace('&','&amp;');

const S={
audit(t){const a=[['We collect your email.','Data collection'],['We share it with partners.','Third-party sharing'],['You can opt out at any time.','User choice']];let o='';
 a.forEach(([l,c],i)=>{const y=34+i*40,p=sg(t,.04+i*.2,.2+i*.2),q=sg(t,.18+i*.2,.24+i*.2);o+=R(2,y-19,212*p,27,P)+T(8,y,l,16)+tick(250,y-5,q)+T(274,y,c,16,600,q)});
 const q=sg(t,.72,.84);return o+L(8,152,214,152,M,1,1.3,'stroke-dasharray="2 7"')+cross(251,152,q)+T(274,151,'Data retention',16,700,q)+T(274,171,'not mentioned',15,400,q)},
clinic(t){const a=[['We store emails',0,'Collection'],['Shared with ads',1,'Sharing'],['Data encrypted',2,'Security']];let o='';
 a.forEach(([,i,c])=>{const x=2+i*148;o+=R(x,84,140,66,'none',M,1,6)+T(x+70,176,c,16,700,1,'middle')});
 a.forEach(([s,i],n)=>{const p=sg(t,.06+n*.22,.3+n*.22),v=n?sg(t,.02+n*.22,.06+n*.22):1,x=mix(148,0,p)+mix(0,i*148,p)+10,y=mix(14,100,p);o+=`<g opacity="${v}">${R(x,y,124,34,n===0&&t>.8?P:'#fff',K,1,4)}${T(x+62,y+22,s,15,600,1,'middle')}</g>`});
 const q=sg(t,.8,.92);return o+tick(72,34,q)+T(96,38,'Quote found word for word in the policy',15.5,600,q)},
retail(t){let o='';const g=150,sv=['Products','Faces','Reviews','Chatbot'];
 const open=sg(t,.5,.6);o+=L(g,22,g,mix(95,58,open))+L(g,168,g,mix(95,132,open))+T(g,14,'API key check',15,600,1,'middle');
 const a=t<.2?sg(t,.02,.2):1-sg(t,.2,.34),v=1-sg(t,.36,.42);o+=C(mix(16,g-13,a),95,9,'#fff',K,v)+T(8,140,'No key: 401',16,700,sg(t,.19,.24)*v);
 const b=sg(t,.46,.68),k=sg(t,.42,.46);o+=L(16,95,mix(16,216,b),95,K,k*.9);
 sv.forEach((s,i)=>{const y=32+i*43,p=sg(t,.66+i*.05,.8+i*.05);o+=`<path d="M216 95C262 95 262 ${y} 306 ${y}" fill="none" stroke="#24211a" stroke-width="1.3" pathLength="1" stroke-dasharray="${p} 2" opacity="${p?1:0}"/>`+R(308,y-16,124,32,p>.95?P:'none',p>.95?K:M)+T(370,y+6,s,16,600,1,'middle')});
 return o+C(mix(16,216,b),95,9,K,K,k)+T(8,140,'With key: 200',16,700,sg(t,.62,.7))},
scan(t){const a=[['Strict-Transport-Security',1],['X-Content-Type-Options',1],['Content-Security-Policy',0],['Permissions-Policy',0]];let o='';const y0=mix(6,166,sg(t,.04,.7));
 a.forEach(([s,k],i)=>{const y=30+i*40,q=sg(t,.1+i*.15,.18+i*.15);o+=T(8,y,s,16,k?400:700)+(k?tick(214,y-5,q):cross(215,y-6,q))+T(236,y,k?'present':'missing',15,400,q)});
 const q=sg(t,.76,.9);return o+L(2,y0,306,y0,K,1-sg(t,.7,.76),1.3)+R(328,34,108,108,q>0?P:'none',K,q)+T(382,80,'Risk',16,400,q,'middle')+T(382,108,'Moderate',20,700,q,'middle')},
chain(t){let o='';const w='Meet at 5',p=sg(t,.05,.3),m=sg(t,.3,.5),br=sg(t,.7,.8);
 const s=[...w].map((c,i)=>p>i/w.length&&p?noise(i,Math.min(9,Math.floor(t*30))):c).join('');
 const bx=[14,164,314];bx.forEach((x,i)=>{const ne=i<2?1:m,ch=i===1&&br>0;if(i)o+=i===2?L(x-38,130,mix(x-2,x-26,br),mix(130,118,br),K,ne)+L(mix(x-2,x-12,br),mix(130,142,br),x-2,130,K,br):L(x-38,130,x-2,130);
  o+=R(x,100,112,60,ch?K:(i===2?P:'#fff'),K,ne)+T(x+56,136,i<2?(ch?'changed':noise(i+2,3)+noise(i+5,4)+noise(i+9,2)+noise(i+4,7)+noise(i+1,5)):'',16,600,ne,'middle',ch?'#fff':K)});
 const x=mix(14,324,m),y=mix(20,113,m);o+=R(x,y,mix(120,92,m),34,'#fff',K)+T(x+mix(60,46,m),y+23,s,mix(17,15,m),600,1,'middle');
 return o+T(150,42,p<1?'Encrypting':'Encrypted',15.5,400,sg(t,.06,.12)*(1-m))+T(14,42,'One changed block breaks the chain.',16,600,br)},
feistel(t){const n=Math.min(32,Math.floor(sg(t,.12,.92)*32.99)),sw=t<.12?0:Math.min(1,(t-.12)/.8)*6,ph=sw%1,k=Math.floor(sw)%2,e=ph*ph*(3-2*ph);const hv=['KEEP','SAFE'];let o='';
 hv.forEach((h,i)=>{const side=(i+k)%2,x=mix(side?246:34,side?34:246,sw>=6?0:e),y=74+(side?-1:1)*Math.sin(Math.PI*(sw>=6?0:ph))*36;
  o+=R(x,y-30,160,60,i?P:'#fff',K);[...h].forEach((c,j)=>{o+=T(x+26+j*36,y+9,n>j+i*4?noise(j+i*4,n>30?9:n):c,25,700,1,'middle')})});
 return o+T(220,172,n?`Round ${n} of 32`:'Readable text',16.5,600,1,'middle')},
churn(t){let o='';const go=new Set([3,8,11,14,19,22,27,30,33,37,40,46,49,52,55,58]),p=sg(t,.3,.85);let j=0;
 for(let i=0;i<60;i++){const x=16+(i%10)*22,y=20+Math.floor(i/10)*23;if(go.has(i)){const u=sg(p,(j%8)*.04,.72+(j%8)*.04),tx=300+(j%4)*32,ty=32+Math.floor(j/4)*28;o+=C(mix(x,tx,u),mix(y,ty,u),5.5,t>.12?'#fff':K,K);j++}else o+=C(x,y,5.5)}
 return o+T(8,178,'Likely to stay',16,600,sg(t,.8,.9))+T(290,158,'Likely to leave',16,700,sg(t,.8,.9))+T(290,178,'monthly, short tenure',14,400,sg(t,.86,.96))},
qr(t){const b='1011001001110100110100101000111001011011100101100011100101101010';const cl={'00':'#d12f2f','01':'#0a7a4a','10':'#1f3fd0','11':'#fff'};let o='';
 for(let i=0;i<64;i++){const x=22+(i%8)*18,y=8+Math.floor(i/8)*18,done=sg(t,.1+Math.floor(i/2)*.022,.16+Math.floor(i/2)*.022);o+=`<rect x="${x}" y="${y}" width="18" height="18" fill="${b[i]==='1'?'#fff':K}" stroke="${M}" stroke-width=".7" opacity="${1-done*.72}"/>`}
 for(let i=0;i<32;i++){const s=.1+i*.022,p=sg(t,s,s+.1),tx=300+(i%4)*18,ty=8+Math.floor(i/4)*18,sx=22+(i%4)*36;if(p)o+=`<rect x="${mix(sx,tx,p)}" y="${ty}" width="${mix(36,18,p)}" height="18" fill="${cl[b[i*2]+b[i*2+1]]}" stroke="#24211a" stroke-width="1"/>`}
 return o+T(94,176,'64 squares',16,400,1,'middle')+T(336,176,'32 squares, same data',16,700,sg(t,.84,.94),'middle')},
caesar(t){const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let o='';const sh=3*sg(t,.08,.45);
 o+=`<svg x="0" y="0" width="422" height="84" overflow="hidden">`;
 for(let i=0;i<15;i++)o+=T(16+i*30,28,A[i],18,700,1,'middle');
 for(let i=0;i<19;i++)o+=T(16+(i-sh)*30,66,A[i],18,400,1,'middle',i-sh<-.3?'none':'#5c5747');
 o+='</svg>'+L(2,42,420,42,M);
 const c='KHOOR',d='HELLO';for(let i=0;i<5;i++){const q=t>.52+i*.08,x=108+i*46;o+=R(x,102,40,46,q?P:'#fff',K)+T(x+20,133,q?d[i]:c[i],25,700,1,'middle')}
 return o+T(220,178,t>.88?'Shift back by 3 to read it':'Coded message',16,600,1,'middle')}
};

/* Drawings play one at a time. Scrolling plays each one once.
   With a mouse, the project you point at starts at once and the previous drawing pauses.
   A paused drawing carries on from where it stopped when you point at it again or move away. */
const still=matchMedia('(prefers-reduced-motion:reduce)');
const LENGTH=4200;
const all=[...document.querySelectorAll('.scene')];
const spot=new Map(),seen=new Set(),vis=new Set();
let queue=[],active=null,hovered=null,frame=0;
const put=(b,t)=>{spot.set(b,t);b.firstElementChild.innerHTML=S[b.dataset.s](t)};
const pause=()=>{cancelAnimationFrame(frame);const b=active;active=null;return b};
const play=(b,from)=>{
 pause();queue=queue.filter(q=>q!==b);
 if(still.matches){put(b,1);return}
 active=b;let last=null,t=from;
 const step=now=>{
  t=Math.min(1,t+(last===null?0:Math.min(now-last,100))/LENGTH);last=now;
  if(!vis.has(b))t=1;
  put(b,t);
  if(t<1)frame=requestAnimationFrame(step);else{active=null;next()}
 };
 frame=requestAnimationFrame(step);
};
/* moves on to the next waiting drawing, but never while the mouse is on a project */
const next=()=>{
 if(active||hovered||document.hidden)return;
 while(queue.length){const b=queue.shift();if(vis.has(b)){play(b,spot.get(b)<1?spot.get(b):0);return}put(b,1)}
};
const point=b=>{
 hovered=b;seen.add(b);vis.add(b);
 if(active===b)return;
 const old=pause();if(old)queue.unshift(old);
 const t=spot.get(b);play(b,t<1?t:0);
};
all.forEach(b=>{
 put(b,still.matches?1:0);
 const card=b.parentElement;
 card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')point(b)});
 card.addEventListener('pointerleave',()=>{if(hovered===b){hovered=null;next()}});
 b.addEventListener('click',()=>{if(active===b)return;seen.add(b);vis.add(b);const old=pause();if(old)queue.unshift(old);play(b,0)});
});
const eye=new IntersectionObserver(es=>{for(const e of es){const b=e.target;if(e.isIntersecting){vis.add(b);if(!seen.has(b)){seen.add(b);queue.push(b)}}else if(hovered!==b)vis.delete(b)}next()},{threshold:.55});
all.forEach(b=>eye.observe(b));document.addEventListener('visibilitychange',next);
/* if the visitor turns on reduced motion while the page is open, stop and show every finished drawing */
still.addEventListener('change',()=>{if(!still.matches)return;pause();queue=[];all.forEach(b=>{seen.add(b);put(b,1)})});

/* degree timeline: follows today's date, so it never needs editing */
{const tl=document.getElementById('tl'),a=new Date(2023,6,1),z=new Date(2028,6,1),at=d=>Math.max(0,Math.min(1,(d-a)/(z-a))),n=new Date(),p=at(n),pc=x=>(x*100).toFixed(2)+'%';
 const yr=n.getFullYear()-2023+(n.getMonth()>5?1:0),txt=p<1?`Now, year ${yr} of 5`:'Graduated';
 tl.innerHTML='<i class="rail"></i>'+'<i class="done"></i>'+[0,1,2,3,4,5].map(i=>`<i class="yr" data-x="${pc(at(new Date(2023+i,6,1)))}"><span>${2023+i}</span></i>`).join('')
 +[[2025,6],[2026,6]].map(([y,m])=>{const x=at(new Date(y,m,1));return `<i class="pt" data-x="${pc(x)}" data-d="${(x*1.35).toFixed(2)}s"></i>`}).join('')+`<b class="pt now" data-x="${pc(p)}" data-d="1.4s"><span>${txt}</span></b>`;
 /* positions are set here, not as inline styles, so the strict security policy allows them */
 tl.querySelector('.done').style.transform=`scaleX(${p})`;tl.querySelectorAll('[data-x]').forEach(e=>{e.style.left=e.dataset.x;if(e.dataset.d)e.style.transitionDelay=e.dataset.d});
 tl.classList.toggle('late',p>.82);tl.setAttribute('aria-label',`Degree timeline, July 2023 to July 2028. ${txt}. Circles mark certificates from July 2025 and July 2026.`);
 if(!still.matches){tl.classList.add('wait');const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){tl.classList.remove('wait');o.disconnect()}},{threshold:1,rootMargin:'0px 0px -12% 0px'});o.observe(tl)}}

/* the line down the side follows the scroll */
const bar=document.querySelector('.line i'),mainEl=document.querySelector('main'),secs=[...document.querySelectorAll('.sec')];let tickd=0;
const track=()=>{tickd=0;const r=mainEl.getBoundingClientRect(),mid=innerHeight*.6,end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;bar.style.transform=`scaleY(${end?1:Math.max(0,Math.min(1,(mid-r.top)/r.height))})`;secs.forEach(s=>s.classList.toggle('on',end||s.getBoundingClientRect().top<mid-14))};
const ask=()=>{if(!tickd)tickd=requestAnimationFrame(track)};addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);track();

/* on a laptop or desktop, email links open the Gmail website in a new tab; phones keep their own mail app */
if(matchMedia('(hover:hover) and (pointer:fine)').matches)document.querySelectorAll('a[href^="mailto:"]').forEach(a=>{const m=new URL(a.href);a.href='https://mail.google.com/mail/?'+new URLSearchParams({view:'cm',fs:'1',to:m.pathname,su:m.searchParams.get('subject')||'Hello Durgesh'});a.target='_blank';a.rel='noopener'});

/* real "last updated" dates from GitHub for the two projects in progress */
document.querySelectorAll('#now .live').forEach(async p=>{try{const r=await fetch('https://api.github.com/repos/Durgesh-Potukuchi/'+p.dataset.r);if(!r.ok)return;const d=Math.floor((Date.now()-new Date((await r.json()).pushed_at))/864e5);if(!(d>=0))return;p.textContent='Last updated '+(d?new Intl.RelativeTimeFormat('en',{numeric:'auto'}).format(-d,'day'):'today')+' on GitHub';p.hidden=false}catch{}});
}
