const notes=['Your smile can turn an ordinary day into a tiny festival.','You make people feel seen, safe, and celebrated.','The world feels softer and brighter because you are in it.','You deserve surprises that feel like sunshine wrapped in glitter.','You are loved in the loud ways, the quiet ways, and every way between.'];
const memories=['The first laugh that became a core memory','The random talks that fixed heavy days','The tiny wins we celebrated like fireworks','The future adventures still waiting for us'];
const reasons=['You listen with your whole heart.','You carry kindness like magic.','You laugh like joy has a soundtrack.','You make simple moments unforgettable.','You are brave, thoughtful, and beautifully you.','You turn care into an art form.','You make friendship feel like home.','Your dreams deserve standing ovations.','You bring sparkle without even trying.'];
const $=s=>document.querySelector(s), $$=s=>document.querySelectorAll(s);
$('.floating').innerHTML=Array.from({length:26},(_,i)=>`<span style="--i:${i}">♥</span>`).join('');
$('#love').innerHTML=notes.map((n,i)=>`<article class="note-card"><div class="heart">♥</div><h3>Love Note ${i+1}</h3><p>${n}</p></article>`).join('');
$('#memories').innerHTML=memories.map((m,i)=>`<div class="memory"><span>${String(i+1).padStart(2,'0')}</span><p>${m}</p></div>`).join('');
$('#reasons').innerHTML=reasons.map(r=>`<button><span class="star">★</span> ${r}</button>`).join('');
function burst(){ $('.confetti').innerHTML=Array.from({length:70},(_,i)=>`<i style="--i:${i}"></i>`).join(''); setTimeout(()=>$('.confetti').innerHTML='',1600); }
function show(page){ $$('.page').forEach(p=>p.classList.toggle('active',p.id===page)); $$('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===page)); }
$$('[data-page]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.page))); $$('[data-go]').forEach(b=>b.addEventListener('click',()=>show(b.dataset.go)));
$('#gift').addEventListener('click',()=>{burst(); $('#gift-title').textContent='Surprise unlocked! 💖'; $('#gift-copy').textContent='Today is officially brighter because you are here. Wander through every page for tiny reminders of how loved you are.';});
$('#sprinkle').addEventListener('click',burst); $('#reasons').addEventListener('click',e=>{if(e.target.closest('button')) burst();});
$('#release').addEventListener('click',()=>{const wish=$('#wish-text').value.trim()||'happiness, peace, and all the love'; $('#sent').hidden=false; $('#sent').textContent=`Your wish is floating upward. May it find you soon: “${wish}”.`; burst();});
let i=0; setInterval(()=>{$('#rotating-note').textContent=`“${notes[++i%notes.length]}”`;},4200);
