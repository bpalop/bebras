if(['n4','n8','n18','n24','n29','n30'].includes(document.querySelector('article').id)){
for(const a of document.querySelectorAll('article')){
 const initial=a.innerHTML;
 let selected=null;
 const all=s=>[...a.querySelectorAll(s)],say=t=>a.querySelector('output').textContent=t;
 function select(b){if(selected)selected.ariaPressed='false';selected=b;if(b)b.ariaPressed='true'}
 function move(zone){if(!selected||!zone)return;
 const old=selected.parentElement,cap=zone.matches('.narrow')?1:3;
 if(old!==zone&&zone.matches('.zone')&&zone.children.length>=cap){let other=zone.querySelector('.fish');if(!other)return;old.append(other)}
 zone.append(selected);select(null);say('')}
 a.ondragstart=e=>{let b=e.target.closest('.fish');if(!b)return e.preventDefault();select(b);e.dataTransfer.setData('text/plain',b.dataset.target)};
 a.ondragover=e=>{if(e.target.closest('[data-zone]'))e.preventDefault()};
 a.ondrop=e=>{e.preventDefault();move(e.target.closest('[data-zone]'))};
 a.onkeydown=e=>{if(e.target.matches('[data-zone]')&&['Enter',' '].includes(e.key)){e.preventDefault();move(e.target)}};
 a.onclick=e=>{
 const b=e.target.closest('button');
 if(!b){move(e.target.closest('[data-zone]'));return}
 say('');
 if(b.matches('.reset')){selected=null;a.innerHTML=initial;return}
 if(b.matches('.fish')){if(selected===b&&!b.closest('.tray'))move(a.querySelector('.tray'));else if(selected&&selected!==b)move(b.parentElement);else select(selected===b?null:b);return}
 if(b.matches('.board button')){if(+b.textContent>5)b.ariaPressed=String(b.ariaPressed!=='true');return}
 if(b.matches('[data-correct]')){select(b);return}
 if(b.matches('.check')){
 let ok;
 if(a.id==='n4')ok=all('.board [aria-pressed=true]').map(b=>b.textContent).join()==='1,2,4,6,7,8,10,11,13,14';
 else if(a.id==='n8')ok=all('.fish').every(x=>x.dataset.target===x.parentElement.dataset.zone);
 else {if(!selected)return say('Selecciona una opción.');ok=selected.dataset.correct==='1'}
 say(ok?'¡Correcto!':'Revisa tu respuesta e inténtalo de nuevo.')
 }
 }
}
}else{const a=document.querySelector('article'), n=+a.id.slice(1), one=s=>a.querySelector(s),all=s=>[...a.querySelectorAll(s)],say=x=>one('output').textContent=x;
const places=all('.places [data-to]'),bank=one('.bank'),order=()=>places.map(p=>p.firstElementChild?.dataset.id??'-').join('');
let pick,lo=0,hi=14,count=0,found=false,history25=[],solved=false;
function select(b){if(pick)pick.ariaPressed='false';pick=b;if(b)b.ariaPressed='true'}
function drop(p){
 if(!pick||!p)return;
 let b=pick,old=b.parentElement;select(null);say('');
 if(p===old)return;
 if(one('.repeat')&&old===bank)b=b.cloneNode(true);
 if(p===bank&&one('.repeat'))b.remove();
 else{
 if(p!==bank&&p.firstElementChild&&n!==14){
 const prev=p.firstElementChild;
 if(one('.repeat')&&old===bank)prev.remove();else old.append(prev);
 }
 p.append(b)
 }
 if(n===26)faces()
 if(n===33){
 const ops=places.map(p=>p.firstElementChild?.textContent).filter(Boolean);
 let v=[2,5,6];for(const m of ops)v[m[2]-1]^=v[m[0]-1];
 one('.trace').textContent=v.map(x=>x.toString(2).padStart(3,'0').replaceAll('0','C').replaceAll('1','A')).join(' · ');
 solved=v.join()==='6,5,2'&&ops.length===3&&!order().slice(0,3).includes('-')
 }
}
function perms(s){return s.length?[...s].flatMap(c=>perms(s.replace(c,'')).map(r=>c+r)):['']}
let pool=n===26?perms('012345'):[],known={};
function weight(r,x,y){
 const u=+r[x],v=+r[y],d=Math.abs(u-v);
 return d===1||d===5?0:([5].includes(u)||v===5||u+v===4&&u*v===3)?2:1
}
function faces(){
 const s=order(),sad=new Set;
 for(let j=0;j<6;j++){
 const k=(j+1)%6,x=s[j],y=s[k];if(x==='-'||y==='-')continue;
 const key=[x,y].sort().join('');
 if(!(key in known)){
 let max=-1,best;
 for(const r of pool){
 let w=weight(r,x,y);for(const q of Object.keys(known))w+=weight(r,q[0],q[1]);
 if(w>max){best=r;max=w}
 }
 known[key]=weight(best,x,y)!==1;
 pool=pool.filter(r=>(weight(r,x,y)!==1)===known[key])
 }
 if(!known[key]){sad.add(j);sad.add(k)}
 }
 all('[data-id]').forEach(b=>b.textContent='ABCDEF'[b.dataset.id]);
 places.forEach((p,j)=>{if(p.firstChild)p.firstChild.textContent+=sad.has(j)?' 😞':' 🙂'});
 solved=!sad.size&&!s.includes('-')
}
function kite(b){
 if(found||b.disabled)return;
 const k=+b.dataset.k;count++;b.disabled=true;
 const on=lo===hi&&lo===k;
 const right=k<lo||k<=hi&&(hi-k>k-lo||hi-k===k-lo&&Math.random()<.5);
 if(on){found=true;b.className='prize';b.innerHTML=one('template').innerHTML;b.ariaLabel='Cometa, columna '+(k+1)}
 else{
 if(right)lo=Math.max(lo,k+1);else hi=Math.min(hi,k-1);
 b.innerHTML='';b.ariaLabel='Columna '+(k+1)+', '+(right?3:2)+' cruces'
 }
 if(found)all('#kite button').forEach(el=>{el.disabled=true;if(el!==b)el.innerHTML=''})
 const end=40*lo+20;
 const wave=(x,y,to,amp)=>{let r='',dir=Math.sign(to-x);for(let j=0;Math.abs(to-x)>0.01;j++){let dx=dir*Math.min(40,Math.abs(to-x)),a=(j%2?-1:1)*amp;r+=' c'+dx/3+' '+a+' '+2*dx/3+' '+a+' '+dx+' 0';x+=dx}return r}
 one('#cord').innerHTML='<path fill="none" stroke="#674123" stroke-linecap="round" stroke-width="3.3" d="M1 22'+wave(1,22,580,13)+' C604 22 604 60 580 60'+wave(580,60,20,-12)+' C-4 60 -4 96 20 96'+wave(20,96,end,10)+' L'+end+' 86"/>'
 one('.trace').textContent=(found?'¡Encontrada! · ':'')+'Columnas abiertas · '+count
}
function command(c){
 if(c==='Deshacer'||c==='-')history25.pop();
 else{
 if(c==='Esperar'){const t=+one('input').value;if(!Number.isInteger(t)||t<1||t>120)return say('Indica de 1 a 120 minutos.');c=t}
 history25.push(c)
 }
 let trace=history25.join(' · '),bad=false;solved=false;
 if(n===17){
 let x=1,y=4,d=0;
 for(const m of history25){
 if(m==='L')d=(d+3)%4;
 const u=x+[0,1,0,-1][d],v=y+[-1,0,1,0][d];
 if(u<0||u>4||v<0||v>4||['1,0,2,0','2,2,3,2','2,1,2,2','4,2,4,3','1,3,2,3','2,4,3,4'].includes([Math.min(u,x),Math.min(y,v),Math.max(u,x),Math.max(y,v)].join())){bad=true;break}
 x=u;y=v
 }
 if(!bad){let el=one('#lefty span');el.style.left=(x*20+10)+'%';el.style.top=(y*20+10)+'%';el.textContent='↑→↓←'[d];trace+=' · '+history25.length+' pasos';solved=x===3&&y===4&&history25.length===16;if(x===3&&y===4&&!solved)say('Has llegado. ¿Puedes acortar la ruta?')}
 }else if(n===31){
 let pos=-1,t=0;const up=j=>Math.floor(t/[3,5,8,4][j])%2;
 for(let m of history25){
 if(pos===4){bad=true;break}
 if(typeof m==='number'){t+=m;continue}
 let next=['A','B','C','D','Tesoro'].indexOf(m);
 if(next<=pos){bad=true;break}
 for(let j=Math.max(pos,0);j<=Math.min(3,next);j++)if(!up(j))bad=true;
 pos=next
 }
 solved=t===12&&pos===4&&history25.length===4;
 trace+=' · Minuto '+t+' · '+[0,1,2,3].map(j=>'ABCD'[j]+(up(j)?' ↑':' ↓')).join(' ')
 }else{
 let v=[2,5,6];for(let m of history25)v[m[2]-1]^=v[m[0]-1];
 trace+=' · '+v.map(x=>x.toString(2).padStart(3,'0').replaceAll('0','C').replaceAll('1','A')).join(' · ');
 solved=v.join()==='6,5,2'&&history25.length===3
 }
 if(bad){history25.pop();say('Ese movimiento no está permitido.');return}
 one('.trace').textContent=trace
}
a.ondragstart=e=>{let b=e.target.closest('[data-id]');if(!b)return e.preventDefault();select(b);e.dataTransfer.setData('text/plain',b.dataset.id)};
a.ondragover=e=>{if(e.target.closest('[data-to]'))e.preventDefault()};
a.ondrop=e=>{e.preventDefault();drop(e.target.closest('[data-to]'))};
a.onkeydown=e=>{if(e.target.matches('[data-to]')&&['Enter',' '].includes(e.key)){e.preventDefault();drop(e.target)}};
a.onclick=e=>{
 const b=e.target.closest('button');
 if(!b){drop(e.target.closest('[data-to]'));return}
 say('');
 if(b.matches('.reset')){location.reload();return}
 if(b.matches('[data-id]')){if(pick===b&&b.parentElement!==bank)drop(bank);else if(pick&&pick!==b&&b.parentElement!==bank)drop(b.parentElement);else select(b===pick?null:b);return}
 if(b.matches('[data-note]')){let j=b.dataset.note=(+b.dataset.note+1)%3;b.textContent=b.textContent.slice(0,2)+' · '+['?','✓','×'][j];return}
 if(b.matches('[data-cmd]'))return command(b.dataset.cmd);
 if(b.matches('[data-k]'))return kite(b);
 if(b.matches('.photos button,.candles button,.pipes button')){b.ariaPressed=String(b.ariaPressed!=='true');return}
 if(b.matches('[data-correct]')){select(b);return}
 if(!b.matches('.check'))return;
 let ok=solved;
 const pressed=s=>all(s+' button').map((x,i)=>x.ariaPressed==='true'?i:-1).filter(x=>x>=0).join();
 if(one('.opts'))ok=pick?.dataset.correct==='1';
 if(one('[data-answer]'))ok=one('input').value.toUpperCase().replace(/\s/g,'')===one('input').dataset.answer;
 if(one('.sort')&&![26,14,33].includes(n))ok=order()===one('.sort').dataset.ans;
 if(n===12)ok=["204135","214035","241053"].includes(order());
 if(n===7)ok=pressed('.photos')==='1,4';
 if(n===32)ok=pressed('.pipes')==='1,3,4,5,7,10,12';
 if(n===14)ok=!bank.children.length&&places.filter(p=>p.children.length).length===2&&places.every((p,j)=>[...p.children].reduce((s,b)=>s+parseInt(b.textContent),0)<=[10,15,20,5][j]);
 if(n===20){let m=all('.candles div').map(p=>[...p.querySelectorAll('button')].map(b=>+(b.ariaPressed==='true')));ok=m.every((r,j)=>r.reduce((x,y)=>x+y)===j+1&&m.reduce((s,v)=>s+v[j],0)===3)}
 if(n===23)ok=/^23(01|10)$/.test(order());
 say(ok?'¡Correcto!':'Revisa tu respuesta e inténtalo de nuevo.')
}
}{
const root=document.querySelector('article');
let active=null,ghost=null,suppress=false;
function end(){
 if(ghost)ghost.remove();ghost=null;active=null
}
root.addEventListener('pointerdown',e=>{
 suppress=false;
 const el=e.target.closest('.fish,[data-id]');
 if(e.pointerType==='mouse'||!el)return;
 active={el,x:e.clientX,y:e.clientY,id:e.pointerId};
 el.setPointerCapture(e.pointerId)
});
root.addEventListener('pointermove',e=>{
 if(!active||active.id!==e.pointerId)return;
 if(!ghost&&Math.hypot(active.x-e.clientX,active.y-e.clientY)<6)return;
 if(!ghost){
  ghost=active.el.cloneNode(true);
  const r=active.el.getBoundingClientRect();
  ghost.style.cssText='position:fixed;pointer-events:none;z-index:200;opacity:.85;width:'+r.width+'px;height:'+r.height+'px;transform:translate(-50%,-50%);padding:0';
  ghost.querySelectorAll('img').forEach(im=>im.style.cssText='width:100%;height:100%;object-fit:contain');
  document.body.append(ghost)
 }
 ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px'
});
root.addEventListener('pointercancel',end);
root.addEventListener('pointerup',e=>{
 if(!active||active.id!==e.pointerId)return;
 if(ghost){
  const dst=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-to],[data-zone]');
  if(dst){
   const b=active.el;
   if(b.ariaPressed!=='true'){
    const selected=root.querySelector('.fish[aria-pressed=true],[data-id][aria-pressed=true]');
    if(selected)selected.ariaPressed='false';
    b.dispatchEvent(new DragEvent('dragstart',{bubbles:true,dataTransfer:new DataTransfer()}))
   }
   dst.click()
  }
  suppress=true
 }
 end()
});
root.addEventListener('click',e=>{if(suppress){e.preventDefault();e.stopImmediatePropagation();suppress=false}},true);
root.querySelectorAll('.fish,[data-id]').forEach(x=>x.querySelectorAll('img').forEach(im=>im.draggable=false))
}
