/* Happy New Year 2027 — المنطق والحركة (JavaScript) */
/* ===== غيّري أي حاجة من هنا ===== */
const C={
  pass:"nosa",
  start:"2026-11-21T00:00:00",              // تاريخ بداية العدّاد
  photos:["p1.heic","p2.heic","p3.heic",],   // الصور الكبيرة (صفحة الذكريات والإطار)
  thumbs:["t1.heic","t2.jpeg","t3.jpeg","t4.heic"],   // الصور المربعة الصغيرة (الشجرة والقلب)
  song:"song.mp3",
  letter:[
    "بصي يا نوسا انتي عارفه اني بحبك وان ماليش غيرك وانك غاليه اوي اوي عليا واني بجد بجد بحبك وانا عارف اني مقصر اوي اوي واني وحش اوي في حقك بس انتي شايفه كل ما الخرج من حاجه ادخل في حاجه بس صدقيني انتي احلا حاجه طلعت بيها السنادي وانك غاليه اوي اوي عليا بجد انا بحبك اوي وانا عارف اني وحش بس حقك عليا انا هتغير علشانك وانتي عارفه ازاي بحبك وبحبك قد ايه ربنا يخليكي ليا يانور عيني🌎❤️❤️"],
  caps:["زي النهارده السنه الي فاتت كانت اول سنه جديده لينا سوا","كانت ابتسامتك بتخليني طفل من جديد","فاكره اليوم ده؟",""],
  dates:[["اول مره شوفتك فيها","20 ٢٠٢٦"],["اول خروجه لينا سوا","٢١ ديسمبر٢٠٢٦"],[" اول مره مسكت ايدك و كنت طاير ","٢٠ نوفمبر ٢٠٢٦"]],
  tags:[["بحبك",""],["مبسوط بيكي حتي واحنا مش سوا","🌿"],["يارب كل السنين مبسوطه ","⭐"],["merry christmas",""],["love you all!!","🌿"]],
  handle:"made by the most human love you ever"
};
/* ================================= */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const G=[["#e8c9a0","#a8764a"],["#9fb38a","#4d6b3a"],["#f3b27a","#6b4a6e"],["#c9b79c","#5b4a3a"],["#d9a066","#3a2a2a"]];
const ph=i=>{const[a,b]=G[i%5];return"data:image/svg+xml;utf8,"+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 380'><defs><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='300' height='380' fill='url(#g)'/><g fill='#2b1a14' opacity='.75'><circle cx='115' cy='170' r='20'/><path d='M90 195h50l10 150h-70z'/><circle cx='185' cy='182' r='18'/><path d='M160 205h50l-6 140h-38z'/><path d='M140 235l25 6' stroke='#2b1a14' stroke-width='8'/></g></svg>`)};
const P=i=>C.photos[i]||ph(i),TH=i=>C.thumbs[i]||P(i);

/* hanging ornaments */
$('#hang').innerHTML=["❄️","🎄","🔴","⛄","🎁","🍀","🏠","❄️"].map((e,i)=>`<div class="h" style="--l:${[26,40,52,36,60,30,44,22][i]}px;animation-delay:${i*.3}s"><i></i><span>${e}</span></div>`).join("");

/* lock screen */
const HP="M60 112C22 82 14 58 14 44 14 28 26 20 38 20c9 0 17 5 22 13 5-8 13-13 22-13 12 0 24 8 24 24 0 14-8 38-46 68z";
function heart(){$('#hrt').innerHTML=`<svg class="heart" viewBox="0 0 120 135"><line x1="60" y1="0" x2="60" y2="12" stroke="#d7a64a" stroke-width="2"/><circle cx="60" cy="12" r="4" fill="#d7a64a"/><path d="${HP}" fill="#c4161c" stroke="#c4161c" stroke-width="16" stroke-linejoin="round"/><clipPath id="hc"><path d="${HP}"/></clipPath><image href="${TH(0)}" x="10" y="14" width="100" height="110" preserveAspectRatio="xMidYMid slice" clip-path="url(#hc)"/><path d="${HP}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="1 9" stroke-linecap="round" transform="translate(0 0)"/><path d="M60 22C40 2 26 14 38 26c10 6 20 0 22-4 2 4 12 10 22 4 12-12-2-24-22-4z" fill="#d62828"/><circle cx="60" cy="23" r="5" fill="#a31212"/></svg>`}
heart();

function go(n){$$('.scr').forEach((s,i)=>{s.style.display=i==n?'flex':'none';s.classList.toggle('on',i==n)});$('#app').classList.toggle('pg',n==4);scrollTo(0,0);if(n==1)type();if(n==4)reveal()}
function unlock(){if($('#pass').value.trim()==C.pass)go(1);else{const p=$('#pw');p.classList.remove('bad');void p.offsetWidth;p.classList.add('bad')}}
$('#unlock').onclick=unlock;$('#pass').addEventListener('keydown',e=>{if(e.key==='Enter')unlock()});

/* letter typewriter */
let tm;
function type(){const t=C.letter.join("\n"),el=$('#lt');let i=0;clearInterval(tm);el.textContent="";
  const end=()=>{clearInterval(tm);el.textContent=t;$('#nx1').classList.add('on')};
  tm=setInterval(()=>{el.textContent=t.slice(0,++i);$('#paper').scrollTop=1e5;if(i>=t.length)end()},32);$('#paper').onclick=end}
$('#nx1').onclick=()=>go(2);

/* tree */
const SL=[[50,34],[35,54],[65,56],[50,78]];
$('#tree').innerHTML=`<svg viewBox="0 0 200 260"><rect x="88" y="205" width="24" height="22" fill="#6b3b1d"/><path d="M100 120 L190 215 H10Z" fill="#2f8f3a" stroke="#2f8f3a" stroke-width="16" stroke-linejoin="round"/><path d="M100 70 L172 148 H28Z" fill="#37a044" stroke="#37a044" stroke-width="16" stroke-linejoin="round"/><path d="M100 24 L156 92 H44Z" fill="#40b04d" stroke="#40b04d" stroke-width="16" stroke-linejoin="round"/><path d="M52 90Q100 110 148 90M34 148Q100 172 166 148M14 212Q100 238 186 212" fill="none" stroke="#ffd86b" stroke-width="5" stroke-dasharray="1 10" stroke-linecap="round"/><path d="M60 98Q100 114 140 98M44 156Q100 176 156 156M24 220Q100 242 176 220" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-dasharray="1 14" stroke-linecap="round"/><path d="M72 42Q84 0 116 2Q108 18 128 42Z" fill="#d62828"/><rect x="68" y="38" width="64" height="9" rx="4.5" fill="#fff"/><circle cx="118" cy="3" r="7" fill="#fff"/><rect x="62" y="222" width="76" height="14" rx="7" fill="#e0b04a"/><path d="M68 232h64l-6 26H74z" fill="#c0272d"/></svg>`+SL.map(p=>`<div class="slot" style="left:${p[0]}%;top:${p[1]}%"></div>`).join("");
$('#orns').innerHTML=[0,1,2,3].map(i=>`<button class="orn" style="background-image:url('${TH(i)}');animation-delay:${i*.25}s"></button>`).join("");
let placed=0;
$$('.orn').forEach(b=>b.onclick=()=>{if(b.dataset.u)return;b.dataset.u=1;const s=$$('.slot')[placed++],r=b.getBoundingClientRect(),t=s.getBoundingClientRect(),c=b.cloneNode();
  c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;margin:0;z-index:50;pointer-events:none;animation:none`;document.body.append(c);b.style.visibility='hidden';
  c.animate([{transform:'none'},{transform:`translate(${t.left+t.width/2-r.left-r.width/2}px,${t.top+t.height/2-r.top-r.height/2}px) scale(${t.width/r.width})`}],{duration:700,easing:'cubic-bezier(.3,1.2,.5,1)',fill:'forwards'}).onfinish=()=>{c.remove();s.style.backgroundImage=b.style.backgroundImage;s.classList.add('on');if(placed==4){$('#hint').style.display='none';$('#nx2').classList.add('on')}}});
$('#nx2').onclick=()=>go(4);
$('#nxf').onclick=()=>go(3);
$('#fimg').src=P(2);
$('#orst').innerHTML=[0,1,2,3].map(i=>`<div class="orn2" style="background-image:url('${TH(i)}')"></div>`).join("");

/* memories page */
const R=["-2deg","2deg","-1.5deg","1.5deg"];
const pols=i=>`<figure class="pol rv ${i%2?'':'sn'}" style="--r:${R[i]}"><img data-i="${i}" src="${P(i)}" alt="" title="دوسي لتغيير الصورة"><figcaption>${C.caps[i]}</figcaption></figure>`;
$('#s3').innerHTML=[0,1,2,3].map(pols).join("")+
`<div class="h3 rv">بقالنا سوا</div>
<div class="wood sn rv"><i style="left:16%"></i><i style="right:16%"></i>${["يوم","ساعة","دقيقة","ثانية"].map(l=>`<div class="cd"><b>٠</b><small>${l}</small></div>`).join("")}</div>
<div class="cap2 rv">وكل ثانيه بتعدي بتضيف أكتر </div>
<div class="h3 rv" style="margin-top:44px">تواريخ مش هننساها</div>
<div class="tl">${C.dates.map(d=>`<div class="ti sn rv"><b>${d[0]}</b><small>${d[1]}</small><i>❄</i></div>`).join("")}</div>
<div class="rope rv">${C.tags.slice(0,3).map((t,i)=>`<div class="tag" style="--r:${[-1,1.5,-1.5][i]}deg">${t[0]}<em>${t[1]}</em></div>`).join("")}</div>
<div class="rope rv">${C.tags.slice(3).map((t,i)=>`<div class="tag" style="--r:${[1.5,-1][i]}deg">${t[0]}<em>${t[1]}</em></div>`).join("")}</div>
<button class="story" id="story">story</button><div class="hd">${C.handle}</div>`;
$('#story').onclick=()=>{scrollTo({top:0,behavior:'smooth'})};
function reveal(){const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.15});$$('.rv').forEach(e=>o.observe(e))}

/* change a photo by tapping it */
let cur=null;
document.addEventListener('click',e=>{const im=e.target.closest('.pol img');if(im){cur=+im.dataset.i;$('#file').click()}});
$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{C.photos[cur]=C.thumbs[cur]=r.result;$$('.pol img')[cur].src=r.result;if(cur==2)$('#fimg').src=r.result;$$('.orn2')[cur].style.backgroundImage=`url('${r.result}')`;$$('.orn')[cur].style.backgroundImage=`url('${r.result}')`;if(cur==0)heart()};r.readAsDataURL(f);e.target.value=""};

/* counter */
const T=new Date(C.start),ar=n=>n.toLocaleString('ar-EG',{useGrouping:false});
function tick(){const s=Math.max(0,Math.floor((Date.now()-T)/1000)),v=[Math.floor(s/86400),Math.floor(s%86400/3600),Math.floor(s%3600/60),s%60];$$('.cd b').forEach((e,i)=>e.textContent=ar(v[i]))}
tick();setInterval(tick,1000);

/* snow */
const cv=$('#snow'),x=cv.getContext('2d');let W,H;const F=[];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();onresize=rs;
for(let i=0;i<70;i++)F.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*2.5+.8,v:Math.random()*.8+.3,d:Math.random()*6});
(function f(){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.85)';F.forEach(p=>{p.y+=p.v;p.d+=.02;p.x+=Math.sin(p.d)*.4;if(p.y>H){p.y=-5;p.x=Math.random()*W}x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})();

/* music: الأغنية الحقيقية */
const bgm=new Audio(C.song);bgm.loop=true;bgm.preload='auto';
const setMus=on=>{$('#mus').classList.toggle('on',on);on?bgm.play().catch(()=>$('#mus').classList.remove('on')):bgm.pause()};
$('#mus').onclick=()=>setMus(bgm.paused);
$('#unlock').addEventListener('click',()=>{if($('#pass').value.trim()==C.pass&&bgm.paused)setMus(true)});   // بتشتغل أول ما الباسورد يتفتح
$('#pass').addEventListener('keydown',e=>{if(e.key==='Enter'&&$('#pass').value.trim()==C.pass&&bgm.paused)setMus(true)});
