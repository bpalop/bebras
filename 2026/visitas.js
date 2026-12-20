(()=>{
 const id='G-76VD0ZSBVZ',key='bebras-analitica-v1',ucm='https://sites.google.com/ucm.es/retos-bebras-es/inicio';
 const box=document.createElement('aside');
 box.setAttribute('aria-label','Preferencias de analítica');
 box.style.cssText='padding:12px 4%;font:15px/1.45 system-ui;color:#183541;background:#edf5f4;text-align:center;position:relative;z-index:2';
 box.innerHTML='<a href="'+ucm+'" style="color:#005d59">Colección Bebras · UCM</a> · <button type="button" id="preferenciasGA">Cookies de análisis</button><div hidden><p style="margin:10px auto;max-width:760px">¿Aceptas cookies de Google Analytics para medir visitas, país y procedencia? Tu elección vale para todas las tareas. Puedes cambiarla al pie de página. <a style="color:#005d59" href="https://policies.google.com/technologies/partner-sites?hl=es" target="_blank" rel="noopener">Más información</a></p><button type="button">Aceptar</button> <button type="button">Rechazar</button></div>';
 const [pref,yes,no]=box.querySelectorAll('button'),panel=box.querySelector('div');
 for(const b of [pref,yes,no])b.style.cssText='font:inherit;background:white;color:#005d59;border:1px solid #00695e;border-radius:6px;padding:6px 12px;cursor:pointer';
 let val;try{val=localStorage.getItem(key)}catch{}
 const open=x=>{panel.hidden=!x;pref.setAttribute('aria-expanded',String(x))};
 let first=!val;try{first=first&&!sessionStorage.getItem(key);sessionStorage.setItem(key,'seen')}catch{}open(first);
 const foot=document.createElement('div');
 foot.style.cssText='padding:14px;text-align:center;font:14px system-ui;color:#254853';
 foot.append(box.querySelector('a'),' · ',pref);
 pref.style.cssText='padding:4px;background:transparent;color:#005d59;border:0;text-decoration:underline;cursor:pointer;font:inherit;min-height:0';
 document.body.append(foot);
 box.replaceChildren(panel);box.style.padding='0';panel.style.padding='8px 4% 12px';
 document.body.insertBefore(box,foot);
 pref.onclick=()=>{open(panel.hidden);if(!panel.hidden)yes.focus()};
 if(first)document.body.prepend(box);
 
 let loaded=false;
 function enable(){
 window['ga-disable-'+id]=false;
 if(loaded)return;
 loaded=true;
 window.dataLayer=window.dataLayer||[];
 function gtag(){window.dataLayer.push(arguments)}
 window.gtag=gtag;
 gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 gtag('js',new Date());
 gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_path:'/bebras/',cookie_domain:location.hostname});
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
 }
 function choose(v){try{localStorage.setItem(key,v)}catch{}open(false);document.body.insertBefore(box,foot);
 if(v==='yes')enable();else {window['ga-disable-'+id]=true;
 for(const k of ['_ga','_ga_'+id.slice(2)])document.cookie=k+'=; Max-Age=0; Path=/bebras/; Domain='+location.hostname+'; Secure';
 if(loaded)location.reload()}}
 yes.onclick=()=>choose('yes');no.onclick=()=>choose('no');if(val==='yes')enable();
})();
