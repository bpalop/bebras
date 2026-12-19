'use strict';
const q=s=>document.querySelector(s),main=q('main'),page=+document.body.dataset.page,
levels=['Todas','3.º–4.º Prim.','5.º–6.º Prim.','1.º–2.º ESO','3.º–4.º ESO','Bachillerato'],
files=['index','primaria34','primaria56','eso12','eso34','bachillerato'],
names=['Todas las tareas','3.º y 4.º de Primaria','5.º y 6.º de Primaria','1.º y 2.º de ESO','3.º y 4.º de ESO','1.º y 2.º de Bachillerato'],
diff={e:'Fácil',m:'Media',h:'Difícil'},pad=n=>String(n).padStart(2,'0'),ready=n=>n<=4||n===31,
url=(n,l)=>encodeURIComponent(pad(n)+'-'+tasks[n-1][2]+' '+tasks[n-1][1]+'.html')+(n===31?'':'?nivel='+l),
pic=(k,alt,c='figure')=>'<img class="'+c+'" src="'+art[k]+'" alt="'+alt+'">',
norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),
subset=l=>tasks.filter(t=>!l||diff[t[3][l-1]]);
if(page<6)catalog(page);else task(page-5);
function catalog(l){
 const rows=subset(l),cols=l?[l]:[1,2,3,4,5],count=rows.filter(t=>ready(t[0])).length;
 main.innerHTML='<div class="head"><div><h1>'+names[l]+'</h1><small>'+rows.length+' tareas del reto · '+count+' disponibles para resolver</small></div>'+pic(l<3?'crane':'deer','','')+'</div><div class="tabs">'+levels.map((x,i)=>'<a '+(i===l?'class="active" aria-current="page"':'')+' href="'+files[i]+'.html">'+x+'</a>').join('')+'</div><div class="bar"><input id="find" type="search" aria-label="Buscar por título o código" placeholder="Buscar por título o código"><select id="difficulty" aria-label="Dificultad"><option value="">Todas las dificultades</option><option value="e">Fácil</option><option value="m">Media</option><option value="h">Difícil</option></select><label><input id="available" type="checkbox"> Solo disponibles</label><select aria-label="Ordenar" id="sort"><option value="id">Orden del reto</option><option value="title">Título A–Z</option>'+(l?'<option value="diff">Dificultad</option>':'')+'</select></div><p id="results" role="status"></p><div class="list"><table><thead><tr><th>N.º</th><th>Tarea</th>'+cols.map(i=>'<th>'+(l?'Dificultad':levels[i])+'</th>').join('')+'<th>Acceso</th></tr></thead><tbody></tbody></table></div>';
 function render(){
 let list=rows.filter(([n,t,id,s])=>norm(t+' '+id+' '+pad(n)).includes(norm(q('#find').value.trim()))&&(!q('#available').checked||ready(n))&&(!q('#difficulty').value||cols.some(i=>s[i-1]===q('#difficulty').value)));
 if(q('#sort').value==='title')list.sort((a,b)=>a[1].localeCompare(b[1],'es'));
 if(q('#sort').value==='diff')list.sort((a,b)=>'emh'.indexOf(a[3][l-1])-'emh'.indexOf(b[3][l-1]));
 q('#results').textContent=list.length?(list.length===rows.length?'':list.length+' de '+rows.length+' tareas'):'No hay tareas con esos filtros.';
 q('tbody').innerHTML=list.map(([n,t,id,s])=>'<tr><td>'+pad(n)+'</td><td>'+(ready(n)?'<a href="'+url(n,l)+'">'+t+'</a>':t)+'<small>'+id+'</small></td>'+cols.map(i=>diff[s[i-1]]?'<td><span class="tag '+s[i-1]+'">'+diff[s[i-1]]+'</span></td>':'<td>—</td>').join('')+'<td>'+(ready(n)?'<a class="primary" aria-label="Abrir '+t+'" href="'+url(n,l)+'">Abrir</a>':'<small>En preparación</small>')+'</td></tr>').join('')
 }
 q('.bar').oninput=render;render()
}
function task(n){
 let l=Number(new URLSearchParams(location.search).get('nivel'));if(l!==1)l=0;
 const [num,title,id]=tasks[n-1],animals=['perro','ciervo','gallina'],icons=['dog','deer','chicken'];
 const opts=n===1?['5','4','10','8']:['Sólo la llave de la caja 1','Cualquiera de las seis llaves','Cualquiera de las llaves de las cajas 1, 5 o 6','Cualquiera de las llaves de las cajas 1, 3 o 6'];
 const choice=opts.map((a,i)=>'<button class="choice" aria-pressed="false" data-i="'+i+'">'+a+'</button>').join('');
 const left=[null,pic('crane','Grúa de juguete con botones de subida y bajada')+'<p>Esta grúa de juguete tiene dos botones para mover la caja completamente hacia arriba o hacia abajo.</p>Al comienzo del día, la caja está abajo.',
 '<p>El castor Bob estaba caminando por el bosque luego de haber nevado y observó las huellas de los siguientes animales en la nieve:</p>'+animals.map((a,i)=>'<div class="ref">'+pic(icons[i],'','')+'<span>Huellas de'+(i===2?' la':'l')+' '+a+'</span>'+pic(icons[i]+'track','Huella de '+a,'')+'</div>').join(''),
 '<p>Ana tiene seis cajas y en una de ellas esconde su receta secreta de galletas. En las cinco restantes coloca una llave que abre otra caja.</p>'+'<div class="boxes">'+pic('boxes','Las cajas 1, 2 y 3 contienen la receta y las llaves 4 y 6, respectivamente.','')+'</div><div class="boxes second">'+pic('boxes','Las cajas 4, 5 y 6 contienen las llaves 5, 2 y 1, respectivamente.','')+'</div>'+'Ana cierra con llave las seis cajas usando una llave maestra.',
 '<p>Una araña se ha escondido en este hormiguero. Cuando entra en una sala, la araña teje una telaraña invisible para atrapar hormigas. Las hormigas han observado que solo teje telarañas en las salas con tres o más túneles.</p>'];
 const right=[null,'Un castor pulsó los siguientes botones al azar:'+pic('sequence','↑ ↓ ↑ ↑ ↓ ↓ ↑ ↓ ↑ ↑ ↑ ↓ ↓ ↑ ↓','line')+'<h2>¿Cuántas veces subió la caja?</h2>'+choice,
 'Estas son las huellas que vio:'+pic('body','Huellas superpuestas de los tres animales')+'<h2>¿En qué orden pasaron los animales por el bosque?</h2><p>Arrastra y suelta los animales en el orden correcto en la línea de tiempo.</p><small>También puedes pulsarlos en orden. Pulsa una posición para vaciarla.</small><div class="head">Antes <span>→</span> Después</div><div id="slots" class="animals"></div><br><div class="animals" id="pool"></div>',
 '<p>Ana quiere compartir su receta con su amiga Su.</p><h2>¿Qué llave(s) puede darle Ana a Su?</h2>'+choice,
 '<h2>Selecciona los túneles que una hormiga exploradora '+pic('explorer','','inline')+' puede atravesar para llegar sana y salva hasta la reina '+pic('queen','','inline')+' sin encontrar telarañas.</h2><p>Haz clic en los túneles para hacer una ruta segura.</p><div id="map"></div>'];
 const sol=['','5 veces','Ciervo → perro → gallina','Cualquiera de las llaves de las cajas 1, 3 o 6','El camino superior que bordea el hormiguero por la derecha.'];
 const why=['','La caja solo sube si está abajo. Si ya está arriba, volver a pulsar la flecha hacia arriba no la mueve. Las subidas se producen al pulsar los botones 1, 3, 7, 9 y 14. Por eso contamos cinco subidas aunque hay ocho flechas hacia arriba.',
 'En la parte derecha, una huella de perro tapa parte de una huella de ciervo. El ciervo pasó antes. En el centro, una huella de gallina se superpone a una de perro. Así sabemos que la gallina pasó después del perro.',
 'La receta está en la caja 1. La llave 1 permite abrirla directamente. En la caja 6 está la llave 1 y en la caja 3 está la llave 6. Las otras tres llaves forman un ciclo. Si abres la caja 2, puedes abrir la 4, después la 5 y vuelves a la 2.',
 'Descarta las salas con tres o más túneles. La entrada de la izquierda lleva a una sala segura, pero después obliga a pasar por una con cuatro túneles. La entrada central lleva directamente a una sala peligrosa. Por la derecha puedes pasar por las dos salas superiores y la de abajo a la derecha. Cada una tiene solo dos túneles.'];
 const credits=['','Jiří Vaníček, Belén Palop, Valentina Dagiene y Susanne Thut','Yasemin Gülbahar Güven, Öykü Ersöz, Jiří Vaníček, Javier Bilbao, Mette Eis-Hansen y Alex Parry','Christine Vender','Mario Ureña y Maria Cepeda'];
 const nav='<nav><a href="'+files[l]+'.html">← '+levels[l]+'</a><div class="bar">'+(n>1?'<a href="'+url(n-1,l)+'">Anterior</a>':'')+(n<4?'<a href="'+url(n+1,l)+'">Siguiente →</a>':'')+'</div></nav>';
 main.innerHTML=nav+'<h1>'+pad(n)+' · '+title+'</h1><small>'+id+' · 3.º y 4.º de Primaria</small><div class="grid"><section class="panel">'+left[n]+'</section><section class="panel">'+right[n]+'<div class="actions"><button id="check" class="primary">Comprobar</button><button id="reset">Reiniciar</button></div><div id="msg" role="status"></div></section></div><details><summary>Solución</summary><p>'+sol[n]+'</p><div id="route"></div></details><details><summary>Explicación</summary><p>'+why[n]+'</p></details><small>Créditos · '+credits[n]+'</small>';
 let selected=-1,order=[null,null,null],edges=new Set(),drag=null;
 const msg=t=>q('#msg').textContent=t;
 const choices=[...document.querySelectorAll('.choice')];
 function select(i){selected=i;msg('');choices.forEach((b,j)=>{b.classList.toggle('chosen',i===j);b.setAttribute('aria-pressed',i===j)})}
 choices.forEach((b,i)=>b.onclick=()=>select(i));
 function arrange(){
  for(const [container,items] of [['slots',order],['pool',[0,1,2]]]){
   const slots=container==='slots',el=q('#'+container);el.replaceChildren();
   items.forEach((v,i)=>{
    const b=document.createElement('button');b.className=slots?'slot':'';b.draggable=v!==null;
    b.innerHTML=v===null?String(i+1):pic(icons[v],'','')+animals[v];if(v!==null)b.querySelector('img').draggable=false;b.disabled=!slots&&order.includes(v);
    b.onclick=()=>{if(slots)order[i]=null;else if(order.includes(null))order[order.indexOf(null)]=v;msg('');arrange();q('#'+container).children[i].focus()};
    b.ondragstart=e=>{drag=v;e.dataTransfer.setData('text/plain',String(v))};b.ondragend=()=>drag=null;
    if(slots){b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();if(drag===null)return;const j=order.indexOf(drag);if(j>=0)order[j]=order[i];order[i]=drag;drag=null;msg('');arrange()}}
    el.append(b)
   })
  }
 }
 if(n===2)arrange();
 const labels=['Entrada a sala superior izquierda','Entre salas superiores','Superior derecha a inferior derecha','Inferior derecha a reina','Entrada a sala lateral izquierda','Lateral izquierda a inferior izquierda','Entrada a centro izquierda','Centro izquierda a inferior izquierda','Entre salas centrales','Centro derecha a inferior izquierda','Centro derecha a reina','Inferior izquierda a reina'];
 function draw(answer=false){
  const host=q(answer?'#route':'#map');
  const xml=new DOMParser().parseFromString(atob(art.question.split(',')[1]),'image/svg+xml');
  const svg=document.importNode(xml.documentElement,true);
  svg.removeAttribute('height');svg.removeAttribute('width');svg.classList.add('map');
  const ids=['17','18','19','20','41','24','16','21','24-6','22','23','55'];
  ids.forEach((id,i)=>{
   const p=svg.querySelector('#path'+id);
   const paint=on=>{p.style.fill=on?'#171c23':'#c68953';p.setAttribute('aria-pressed',String(on))};
   paint(answer&&i<4);
   if(answer)return;
   p.style.cursor='pointer';p.style.pointerEvents='visiblePainted';p.setAttribute('tabindex','0');p.setAttribute('role','button');p.setAttribute('aria-label',labels[i]);
   p.onclick=()=>{if(edges.has(i))edges.delete(i);else edges.add(i);paint(edges.has(i));msg('')};
   p.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(!e.repeat)p.onclick()}};
   p.onfocus=()=>{if(p.matches(':focus-visible'))p.style.stroke='#fff'};
   p.onblur=()=>p.style.stroke='none'
  });
  svg.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));svg.removeAttribute('id');
  host.replaceChildren(svg);
 }
 if(n===4){draw();draw(true);q('#map').insertAdjacentHTML('afterend','<small>Pulsa de nuevo un túnel para desmarcarlo.</small>')}
 q('#check').onclick=()=>{
 const valid=n===2?!order.includes(null):n===4?edges.size>0:selected>=0;
 const correct=n===2?order.join()==='1,0,2':n===4?edges.size===4&&[0,1,2,3].every(i=>edges.has(i)):selected===(n===1?0:3);
 msg(!valid?'Completa tu respuesta antes de comprobarla.':correct?'¡Respuesta correcta!':'Revisa tu respuesta e inténtalo de nuevo.')
 };
 q('#reset').onclick=()=>{select(-1);order.fill(null);edges.clear();if(n===2)arrange();if(n===4)draw();document.querySelectorAll('details').forEach(d=>d.open=false)}
}
