const API_URL = 'https://chatbot-copa-do-mundo-ug1c.onrender.com';
const $ = id => document.getElementById(id);
const questions = ['🏆 Qual seleção possui mais títulos mundiais?', '🇧🇷 Quais Copas do Mundo o Brasil venceu?', '⚽ Quem é o maior artilheiro da história das Copas?', '🌎 Onde aconteceu a primeira Copa do Mundo?', '📊 Quais são os maiores recordes da competição?', '📅 Como funciona o formato da Copa do Mundo de 2026?'];
let history = [], busy = false;
try { const saved = JSON.parse(localStorage.getItem('mundial-history') || '[]'); if(Array.isArray(saved)) history = saved.filter(x => x && ['user','assistant'].includes(x.role) && typeof x.content === 'string').slice(-40); } catch {}
function save(){try{localStorage.setItem('mundial-history',JSON.stringify(history.slice(-40)));}catch{}}
function scroll(){ $('chat').scrollTop=$('chat').scrollHeight; }
function render(role, content){
  const box=document.createElement('article'); box.className='message '+role;
  const who=document.createElement('span'); who.className='who'; who.textContent=role==='user'?'VOCÊ':'MUNDIAL AI'; box.append(who);
  const body=document.createElement('div');
  if(role==='assistant' && window.marked && window.DOMPurify){body.innerHTML=DOMPurify.sanitize(marked.parse(content),{ALLOWED_TAGS:['p','strong','em','ul','ol','li','h1','h2','h3','h4','blockquote','pre','code','table','thead','tbody','tr','th','td','br','hr'],ALLOWED_ATTR:[]});}else body.textContent=content;
  box.append(body);
  if(role==='assistant'){const copy=document.createElement('button');copy.className='copy';copy.textContent='Copiar resposta';copy.onclick=async()=>{try{await navigator.clipboard.writeText(content);copy.textContent='Copiado!';}catch{copy.textContent='Não foi possível copiar';}};box.append(copy);}
  $('messages').append(box);scroll();return box;
}
function refresh(){ $('welcome').hidden=history.length>0; $('messages').replaceChildren();history.forEach(x=>render(x.role,x.content)); }
async function health(){try{const r=await fetch(API_URL+'/health',{signal:AbortSignal.timeout(8000)});$('status').textContent=r.ok?'● API online':'● API indisponível';}catch{$('status').textContent='● API indisponível';}}
async function send(value){const message=value.trim();if(!message||busy||message.length>2000)return;busy=true;$('send').disabled=true;$('new').disabled=true;$('question').value='';const recent=history.slice(-10).map(x=>({role:x.role,content:x.content.slice(0,4000)}));history.push({role:'user',content:message});save();$('welcome').hidden=true;render('user',message);const pending=document.createElement('div');pending.className='message';pending.textContent='⚽ Mundial AI está pensando…';$('messages').append(pending);scroll();try{const r=await fetch(API_URL+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message,history:recent}),signal:AbortSignal.timeout(50000)});const data=await r.json();if(!r.ok||!data.ok||typeof data.reply!=='string')throw new Error(typeof data.error==='string'?data.error:'Serviço indisponível.');pending.remove();history.push({role:'assistant',content:data.reply});save();render('assistant',data.reply);}catch(e){pending.classList.add('error');pending.textContent=e.name==='TimeoutError'?'Tempo de espera excedido. Tente novamente.':e instanceof TypeError?'Falha de conexão. Verifique a API.':e.message;scroll();}finally{busy=false;$('send').disabled=false;$('new').disabled=false;$('question').focus();health();}}
const cards = [ ['trophy','Campeões mundiais','Conheça as seleções mais vitoriosas'], ['flag','Brasil nas Copas','Relembre as conquistas brasileiras'], ['ball','Lendas do futebol','Descubra os maiores artilheiros'], ['globe','Origens do Mundial','Viaje até a primeira edição'], ['chart','Recordes históricos','Explore números impressionantes'], ['calendar','Mundial 2026','Entenda o formato da competição'] ];
questions.forEach((q,i)=>{const b=document.createElement('button'); b.className='topic-card'; const img=document.createElement('img'); img.src='assets/'+cards[i][0]+'.svg'; img.alt=''; const text=document.createElement('span'); const title=document.createElement('strong'); title.textContent=cards[i][1]; const desc=document.createElement('small'); desc.textContent=cards[i][2]; text.append(title,desc); b.append(img,text); b.onclick=()=>send(q); $('suggestions').append(b);});
const mobile=matchMedia('(max-width: 760px)');
function menu(open){document.body.classList.toggle('menu-open',open); $('menu').setAttribute('aria-expanded',String(open)); $('overlay').hidden=!open; $('sidebar').inert=mobile.matches&&!open; if(open) $('new').focus();}
$('menu').onclick=()=>menu(!document.body.classList.contains('menu-open'));
$('overlay').onclick=()=>{menu(false);$('menu').focus();};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('menu-open')){menu(false);$('menu').focus();}});
mobile.addEventListener('change',()=>menu(false));menu(false);
$('form').addEventListener('submit',e=>{e.preventDefault();send($('question').value);});
$('question').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();send(e.target.value);}});
$('new').onclick=()=>{if(!busy){history=[];save();refresh();menu(false);$('question').focus();}};
refresh();health();setInterval(health,60000);
