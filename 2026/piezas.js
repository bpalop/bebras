(()=>{
'use strict';
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],n=Number(document.currentScript.dataset.task);
const say=t=>q('#msg').textContent=t,judge=b=>say(b?'¡Respuesta correcta!':'Revisa tu respuesta e inténtalo de nuevo.');
const trace=q('#trace34'),repeat=[20,27,29,34].includes(n),elastic=n===15||n===34,sort=n===24;
const [src,dest]=({2:['#pool button','#slots button'],6:['[data-opt]','[data-slot]'],15:['[data-site]','#route15 button'],20:['[data-j]','[data-i]'],24:['#orden26 button','#orden26 button'],27:['[data-opt]','[data-slot]'],28:['[data-opt]','[data-slot]'],29:['[data-opt]','[data-slot]'],34:['[data-opt]','[data-slot]']})[n]||['[data-item]','[data-place]'];
const bank=all(src),slots=all(dest),zone=n===15?q('#route15'):n===34?q('.slots34'):null;
const stock=bank.map((b,i)=>({html:b.innerHTML,title:b.textContent.trim()||[...b.querySelectorAll('img')].map(x=>x.alt).join(', ')||'Pieza '+(i+1),key:b.dataset.j||b.dataset.id||b.dataset.opt||String(i)}));
const initial=sort?stock.map(x=>x.key):elastic?[]:slots.map(()=>''),a=initial.slice(),labels=slots.map(b=>b.innerHTML),name=k=>stock.find(x=>x.key===k);
let from=null,gesture=null,ghost=null,target=null,scrollFrame=0;
if(n===2)q('#slots').closest('section').querySelector('small')?.remove();
const help=document.createElement('p');help.className='moveHint';
help.textContent=sort?'Arrastra un paso para cambiarlo de posición o pulsa dos pasos para intercambiarlos.':'Arrastra o pulsa una pieza para colocarla. Para intercambiar dos, pulsa una y luego la otra. Para devolverla, arrástrala a la lista o púlsala dos veces.';
const tray=document.createElement('button');tray.type='button';tray.className='returnPiece';tray.textContent='↩ Devolver a la lista';
const actions=q('#check').parentNode;actions.before(help);if(!sort)actions.before(tray);
const pool=sort?null:n===16?bank[0].closest('.bells'):bank[0].parentNode;
if(pool)pool.classList.add('piecePool');
function init(b){b.draggable=false;b.classList.add('movable');b.ondragstart=b.ondragend=b.ondrop=b.ondragover=b.onclick=null;b.addEventListener('click',()=>activate(b))}
function slot(b){init(b);b.classList.add('moveSlot')}
if(!sort)bank.forEach(init);slots.forEach(slot);
function paint(){
 say('');if(trace)trace.innerHTML='';
 if(elastic){
  const count=a.length+(n===15&&a.length===bank.length?0:1);
  while(slots.length>count)slots.pop().remove();
  while(slots.length<count){let b=document.createElement('button');b.type='button';slot(b);slots.push(b);zone.append(b)}
 }
 if(!sort)bank.forEach((b,i)=>{const used=!repeat&&a.includes(stock[i].key);b.disabled=false;b.classList.toggle('usedPiece',used);b.setAttribute('aria-pressed',String(b===from));b.setAttribute('aria-label',stock[i].title+(used?' · ya colocada':''))});
 slots.forEach((b,i)=>{
  const piece=name(a[i]);let content=piece?piece.html:elastic?'＋':labels[i];
  if(b.innerHTML!==content)b.innerHTML=content;
  b.classList.toggle('filled',!!piece);b.setAttribute('aria-pressed',String(from===b));
  b.setAttribute('aria-label',(n===20?'Línea '+b.dataset.i:'Posición '+(i+1))+', '+(piece?piece.title:elastic?'añadir':'libre'));
  if(n===20)b.dataset.v=a[i];if(sort)b.dataset.id=a[i];
 });
 if(!sort)tray.classList.toggle('ready',slots.includes(from));
}
function source(b){let i=slots.indexOf(b);if(i>=0)return a[i]?b:null;
 const k=stock[bank.indexOf(b)]?.key;
 return !repeat&&a.includes(k)?slots[a.indexOf(k)]:b}
function commit(b,to,drag=false){
 let i=slots.indexOf(b),j=slots.indexOf(to),v=i>=0?a[i]:stock[bank.indexOf(b)]?.key;
 if(!v)return;
 if(j<0){if(i>=0&&!sort){if(elastic)a.splice(i,1);else a[i]=''}}
 else if(i!==j){
  if(sort&&drag){a.splice(i,1);a.splice(j,0,v)}
  else if(elastic&&j===a.length){if(i>=0)a.splice(i,1);a.push(v)}
  else {if(i>=0)a[i]=a[j];a[j]=v}
 }
 from=null;paint()
}
function activate(b){
 if(slots.includes(b)){
  if(!from){from=b;paint();return}
  if(from===b){if(!sort&&a[slots.indexOf(b)])commit(b,tray);else{from=null;paint()}return}
  if(!source(from)){if(source(b))commit(b,from);else{from=b;paint()}return}
  commit(from,b);return
 }
 const x=source(b);
 if(slots.includes(from)&&!source(from)){commit(x,from);return}
 if(slots.includes(x)){from=x;paint();return}
 if(elastic){commit(b,slots.at(-1));return}
 if([2,27,28,29].includes(n)&&!from&&a.includes('')){commit(b,slots[a.indexOf('')]);return}
 from=from===b?null:b;paint()
}
tray.onclick=()=>{if(slots.includes(from))commit(from,tray);else say('Selecciona primero una pieza colocada.')};
function stop(){
 cancelAnimationFrame(scrollFrame);target?.classList.remove('landing');target=null;ghost?.remove();ghost=null;
 gesture?.b.classList.remove('moving');gesture=null;
}
function hover(){
 if(!gesture||!ghost)return;
 let {x,y}=gesture;ghost.style.transform='translate('+(x-ghost.offsetWidth/2)+'px,'+(y-ghost.offsetHeight/2)+'px)';
 let el=document.elementFromPoint(x,y),t=el?.closest('.moveSlot');
 if(!t&&!sort&&el&&(tray.contains(el)||pool.contains(el)))t=tray;
 if(!t&&elastic&&el&&zone.contains(el))t=slots.at(-1);
 if(t!==target){target?.classList.remove('landing');target=t;target?.classList.add('landing')}
}
function scroll(){if(!gesture||!ghost)return;let y=gesture.y,dy=y<55?-10:y>innerHeight-55?10:0;if(dy){window.scrollBy(0,dy);hover()}scrollFrame=requestAnimationFrame(scroll)}
document.addEventListener('pointerdown',e=>{
 let b=e.target.closest('.movable');if(!b||!e.isPrimary||e.button!==0||gesture||source(b)!==b)return;
 gesture={b,id:e.pointerId,x:e.clientX,y:e.clientY};b.setPointerCapture(e.pointerId)
});
document.addEventListener('pointermove',e=>{
 let g=gesture;if(!g||e.pointerId!==g.id)return;
 if(!ghost){
  if(Math.hypot(e.clientX-g.x,e.clientY-g.y)<6)return;
  ghost=g.b.cloneNode(true);ghost.removeAttribute('id');ghost.setAttribute('aria-hidden','true');ghost.classList.add('pieceGhost');
  ghost.style.width=g.b.getBoundingClientRect().width+'px';document.body.append(ghost);g.b.classList.add('moving');scroll()
 }
 g.x=e.clientX;g.y=e.clientY;hover()
});
document.addEventListener('pointerup',e=>{
 if(!gesture||e.pointerId!==gesture.id)return;
 if(!ghost){stop();return}
 gesture.x=e.clientX;gesture.y=e.clientY;hover();let b=gesture.b,t=target;stop();
 const block=ev=>{if(ev.detail!==0){ev.preventDefault();ev.stopImmediatePropagation()}document.removeEventListener('click',block,true)};
 document.addEventListener('click',block,true);setTimeout(()=>document.removeEventListener('click',block,true),300);
 if(t)commit(b,t,true);else{from=null;paint()}
});
for(const event of ['pointercancel','lostpointercapture'])document.addEventListener(event,e=>{if(gesture?.id===e.pointerId)stop()});
window.addEventListener('blur',stop);document.addEventListener('keydown',e=>{if(e.key==='Escape'){stop();from=null;paint()}});
q('#reset').onclick=()=>{stop();from=null;a.splice(0,a.length,...initial);paint();all('details').forEach(x=>x.open=false)};
q('#check').onclick=()=>{
 from=null;paint();if(!a.length||a.includes(''))return say('Completa tu respuesta antes de comprobarla.');
 if(n===2)return judge(a.join()==='1,0,2');
 if(n===15)return judge(a.map(i=>['-|-|','|---','-||---','-|--','|--|','--|','---'][i]).join('')==='--||--||----|-|');
 if(n===24)return judge(a.join('')==='35210746');
  if(n===20){let go={};for(let b of slots){if(!b.dataset.v)return say('Completa todos los saltos.');go[b.dataset.i]=+b.dataset.v}
for(let a=0;a<=4;a++)for(let b=0;b<=4;b++){let x=a,y=b,i=1,seen=new Set(),err='';while(i!==11){const state=[i,x,y].join();if(seen.has(state)){err='el robot entra en un bucle sin fin';break}seen.add(state);
if(i===1)i=x?2:3;else if(i===4)i=y?5:6;else if(i===7){if(!x||a-x!==b-y){err='no puede mover una piedra ahora';break}x--;i++}else if(i===9){if(!y||a-x!==b-y+1){err='no puede mover un tronco ahora';break}y--;i++}else i=go[i]}
if(!err&&(a-x!==b-y||Math.min(x,y)))err='el robot se detiene sin completar todas las parejas posibles';if(err)return say('Prueba con '+a+' piedra(s) y '+b+' tronco(s). En ese caso, '+err+'.')}judge(true);return}
 if(n===27){if(a.includes(''))return say('Completa todas las posiciones.');let t=[0,0,0],h=[[],[],[]],T={C:[3,5,5],P:[5,3,5],V:[2,11,11]};for(let k of a){let ids=[0,1,2].filter(i=>t[i]<10);if(!ids.length)ids=[0,1,2];let i=ids.sort((i,j)=>T[k][i]-T[k][j]||t[i]-t[j]||i-j)[0];t[i]+=T[k][i];h[i].push(name(k).textContent)}trace.innerHTML=t.map((v,i)=>'<p><b>'+['Ana','Ben','Cam'][i]+' · '+v+' min</b> '+h[i].join(', ')+'</p>').join('');let m=Math.max(...t);say(m+' min. '+(m>15?'¡Comida gratis!':'El pedido debe superar los 15 minutos.'));return}
 if(n===28){if(a.includes(''))return say('Completa todas las posiciones.');let x=20;for(let v of a){let y=+v-1;if(Math.abs(x%5-y%5)*Math.abs(Math.floor(x/5)-Math.floor(y/5))!==2)return say('Revisa el salto de '+(x+1)+' a '+v+'.');x=y}judge(true);return}
 if(n===29){if(a.includes(''))return say('Completa todas las posiciones.');let m=Array.from({length:3},()=>['','','']);a.forEach((v,i)=>{let c=i%2?2:0,r=2;while(r&&m[r][c])r--;m[r][c]=v;m=m.map((row,y)=>row.map((_,x)=>i%2?m[x][2-y]:m[2-x][y]));for(let j=0;j<3;j++){let col=m.map(row=>row[j]).filter(Boolean);for(let y=2;y>=0;y--)m[y][j]=col.pop()||''}});trace.innerHTML='<p>Tu tablero tras los nueve giros</p><div class="board34">'+m.flat().map(k=>name(k).innerHTML).join('')+'</div>';judge(m.flat().join('')==='KOBPRPKBK');return}
 if(n===34){if(a.includes(''))return say('Completa todas las posiciones.');let s=new Set([1,2,3,4]);for(let k of a){s.delete(+k);s=new Set([...s].flatMap(x=>[x-1,x+1]).filter(x=>x>=1&&x<=4))}say(s.size?'Sergio aún podría escapar. Revisa la secuencia.':a.length===4?'¡Respuesta correcta!':'Funciona, pero puedes garantizarlo en menos revisiones.');return}

 judge(document.body.dataset.key.split('|').includes(a.join(n===6?'':',')))
};
paint();
})();
