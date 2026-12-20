
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],say=t=>one('#msg').textContent=t;
let selected=-1,rows=[-1,-1,-1];
const choices=all('[data-opt]'),slots=all('[data-slot]');
function paint(){
 choices.forEach((b,i)=>{b.setAttribute('aria-pressed',selected===i);if(slots.length)b.disabled=rows.includes(i)});
 slots.forEach((b,i)=>{let r=rows[i];b.innerHTML=r<0?'Fila '+(5+i):choices[r].innerHTML;b.setAttribute('aria-label','Fila '+(5+i)+(r<0?' vacía':', pieza '+(r+1)+'. Pulsar para retirar'))})
}
function place(i,r){
 if(r>=0&&choices[r]&&!rows.includes(r))rows[i]=r;else rows[i]=-1;
 selected=-1;say('');paint()
}
choices.forEach((b,i)=>{
 b.onclick=()=>{selected=i;say('');paint()};
 b.ondragstart=e=>{selected=i;e.dataTransfer.setData('text/plain',String(i));paint()}
});
slots.forEach((b,i)=>{
 b.onclick=()=>place(i,selected);
 b.ondragover=e=>e.preventDefault();
 b.ondrop=e=>{e.preventDefault();if(selected>=0)place(i,selected)}
});
one('#check').onclick=()=>{
 const answer=slots.length?rows.join(''):String(selected);
 say(answer.includes('-')?'Completa tu respuesta antes de comprobarla.':answer===document.body.dataset.key?'¡Respuesta correcta!':'Revisa tu respuesta e inténtalo de nuevo.')
};
one('#reset').onclick=()=>{selected=-1;rows.fill(-1);say('');paint();all('details').forEach(b=>b.open=false)};
paint();
