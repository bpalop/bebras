(()=>{
 const q=s=>document.querySelector(s),buttons=[...document.querySelectorAll('[data-item]')],slots=[...document.querySelectorAll('[data-place]')],multi=document.body.dataset.mode==='multi';
 const chosen=new Set(),order=slots.map(()=>-1),names=buttons.map(b=>b.textContent.trim()),empty=slots.map(s=>s.textContent);
 const say=t=>q('#msg').textContent=t;
 function paint(){
 buttons.forEach((b,i)=>{b.setAttribute('aria-pressed',String(chosen.has(i)));b.disabled=order.includes(i)});
 slots.forEach((b,i)=>{const j=order[i];b.innerHTML=j<0?empty[i]:buttons[j].innerHTML;b.setAttribute('aria-label',empty[i]+(j<0?', vacío':', '+names[j]+'. Pulsar para retirar'));b.classList.toggle('filled',j>=0)});
 }
 function select(i){say('');if(chosen.has(i))chosen.delete(i);else{if(!multi)chosen.clear();chosen.add(i)}paint()}
 function put(i,j){if(j>=0&&buttons[j]&&!order.includes(j))order[i]=j;else if(j===undefined)order[i]=-1;chosen.clear();say('');paint()}
 buttons.forEach((b,i)=>{b.onclick=()=>select(i);if(slots.length)b.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(i));chosen.clear();chosen.add(i);paint()}});
 slots.forEach((b,i)=>{b.onclick=()=>put(i,[...chosen][0]);b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();if(chosen.size)put(i,[...chosen][0])}});
 q('#check').onclick=()=>{const a=slots.length?order:[...chosen].sort((a,b)=>a-b);say(!a.length||a.includes(-1)?'Completa tu respuesta antes de comprobarla.':document.body.dataset.key.split('|').includes(a.join(','))?'¡Respuesta correcta!':'Revisa tu respuesta e inténtalo de nuevo.')};
 q('#reset').onclick=()=>{chosen.clear();order.fill(-1);say('');document.querySelectorAll('details').forEach(d=>d.open=false);paint()};
 paint()
})();
