// Cambiá este número por el WhatsApp del local (código país + área + número, sin + ni espacios)
const WHATSAPP = "5493810000000";
// Para agregar fotos: poné "img":"fotos/archivo.jpg" en la prenda
const PRODUCTS = [
 {name:"Remera Oversize Random",cat:"Remeras",price:"$25.000",desc:"Calce oversize con estampa frontal y espalda.",sizes:"S, M, L, XL",mat:"Algodón peinado 240 g",care:"Lavar del revés, agua fría"},
 {name:"Remera Boxy Negra",cat:"Remeras",price:"$22.000",desc:"Corte corto y ancho, cuello reforzado.",sizes:"S, M, L, XL",mat:"Algodón 220 g",care:"Lavar del revés, agua fría"},
 {name:"Buzo Hoodie Gris",cat:"Buzos",price:"$48.000",desc:"Capucha doble y bolsillo canguro.",sizes:"S, M, L, XL",mat:"Frisa 380 g",care:"Lavar a 30°, no usar secadora"},
 {name:"Buzo Crewneck",cat:"Buzos",price:"$42.000",desc:"Cuello redondo, bordado en el pecho.",sizes:"S, M, L, XL",mat:"Frisa 350 g",care:"Lavar a 30°, no usar secadora"},
 {name:"Pantalón Cargo",cat:"Pantalones",price:"$55.000",desc:"Seis bolsillos y cintura ajustable.",sizes:"38, 40, 42, 44",mat:"Gabardina elastizada",care:"Lavar a 30°"},
 {name:"Pantalón Jogger",cat:"Pantalones",price:"$40.000",desc:"Puño elástico y cordón.",sizes:"S, M, L, XL",mat:"Frisa liviana",care:"Lavar a 30°"},
 {name:"Campera Rompevientos",cat:"Camperas",price:"$68.000",desc:"Liviana, con capucha y cierre completo.",sizes:"S, M, L, XL",mat:"Nylon ripstop",care:"Lavar a mano"},
 {name:"Campera Puffer",cat:"Camperas",price:"$85.000",desc:"Relleno térmico, ideal para el invierno.",sizes:"S, M, L, XL",mat:"Poliéster con relleno térmico",care:"Lavar a mano"}
];
const cats=["Todas las categorías",...new Set(PRODUCTS.map(p=>p.cat))];
const $=id=>document.getElementById(id);
let cur=cats[0];
function wa(t){return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t)}`}
const PER=6;let page=1;
function render(){
 $("cats").innerHTML=cats.map(c=>`<button class="${c===cur?'on':''}" data-c="${c}">${c}</button>`).join("");
 const all=PRODUCTS.map((p,i)=>({p,i})).filter(({p})=>cur===cats[0]||p.cat===cur);
 const pages=Math.max(1,Math.ceil(all.length/PER));page=Math.min(page,pages);
 $("grid").innerHTML=all.slice((page-1)*PER,page*PER).map(({p,i},k)=>
  `<article class="card" style="--k:${k}" data-i="${i}" tabindex="0"><div class="ph" ${p.img?`style="background-image:url('${p.img}')"`:''}>${p.img?'':p.cat}</div><div class="meta"><h4>${p.name}</h4><span>${p.price}</span></div></article>`).join("");
 $("pager").innerHTML=pages>1?`<button data-d="-1" aria-label="Anterior" ${page===1?'disabled':''}>←</button><span>${page} de ${pages}</span><button data-d="1" aria-label="Siguiente" ${page===pages?'disabled':''}>→</button>`:"";
}
// Scroll suave y lento con efecto (en vez de saltar de una)
const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
function smoothTo(y,d=1500){
 if(reduce){scrollTo(0,y);return}
 const s=scrollY,dy=y-s,t0=performance.now(),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
 (function f(n){const t=Math.min(1,(n-t0)/d);scrollTo(0,s+dy*ease(t));if(t<1)requestAnimationFrame(f)})(t0);
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
 const id=a.getAttribute("href");if(id.length<2)return;
 a.addEventListener("click",e=>{e.preventDefault();const el=document.querySelector(id);if(el)smoothTo(el.getBoundingClientRect().top+scrollY-56)});
});
function open(i){
 const p=PRODUCTS[i];
 $("m-name").textContent=p.name;$("m-price").textContent=p.price;$("m-desc").textContent=p.desc;
 $("m-sizes").textContent=p.sizes;$("m-mat").textContent=p.mat;$("m-care").textContent=p.care;
 const ph=$("m-ph");ph.textContent=p.img?"":p.cat;ph.style.backgroundImage=p.img?`url('${p.img}')`:"";
 $("m-wa").href=wa(`Hola! Quiero consultar por: ${p.name} (${p.price})`);
 $("modal").hidden=false;
}
$("cats").onclick=e=>{if(e.target.dataset.c){cur=e.target.dataset.c;page=1;$("grid").classList.add("go");render()}};
$("pager").onclick=e=>{const d=e.target.dataset.d;if(d){page+=+d;$("grid").classList.add("go");// Botón de WhatsApp: se arrastra a cualquier lado; un toque simple abre el chat
const fab=$("wafab");let drag=null,moved=false;
fab.addEventListener("pointerdown",e=>{const r=fab.getBoundingClientRect();drag={dx:e.clientX-r.left,dy:e.clientY-r.top,x:e.clientX,y:e.clientY};moved=false;fab.setPointerCapture(e.pointerId)});
fab.addEventListener("pointermove",e=>{
 if(!drag)return;
 if(!moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
 moved=true;fab.classList.add("drag");const w=fab.offsetWidth;
 fab.style.left=Math.min(innerWidth-w,Math.max(0,e.clientX-drag.dx))+"px";
 fab.style.top=Math.min(innerHeight-w,Math.max(0,e.clientY-drag.dy))+"px";
 fab.style.right=fab.style.bottom="auto";
});
const endDrag=()=>{drag=null;fab.classList.remove("drag")};
fab.addEventListener("pointerup",endDrag);fab.addEventListener("pointercancel",endDrag);
fab.addEventListener("click",e=>{if(moved){e.preventDefault();moved=false}});
// Notificaciones chiquitas de prendas destacadas, una cada 15 segundos
const FEATURED=[0,2,4,7];let fi=0;
function toast(){
 const i=FEATURED[fi++%FEATURED.length],p=PRODUCTS[i],t=document.createElement("div");
 t.className="toast";
 t.innerHTML=`<div class="th" ${p.img?`style="background-image:url('${p.img}')"`:''}>${p.img?'':p.cat[0]}</div><div><small>Destacada</small><b>${p.name}</b><small>${p.price}</small></div>`;
 t.onclick=()=>{open(i);t.remove()};
 $("toasts").appendChild(t);
 setTimeout(()=>{t.classList.add("out");setTimeout(()=>t.remove(),500)},6000);
}
setTimeout(()=>{toast();setInterval(toast,15000)},4000);
render();smoothTo($("cats").getBoundingClientRect().top+scrollY-70,900)}};
$("grid").onclick=e=>{const c=e.target.closest(".card");if(c)open(c.dataset.i)};
$("grid").onkeydown=e=>{if(e.key==="Enter"){const c=e.target.closest(".card");if(c)open(c.dataset.i)}};
$("close").onclick=()=>$("modal").hidden=true;
$("modal").onclick=e=>{if(e.target.id==="modal")$("modal").hidden=true};
document.onkeydown=e=>{if(e.key==="Escape")$("modal").hidden=true};
document.querySelectorAll(".wa").forEach(a=>a.href=wa("Hola! Quiero hacer una consulta."));
// El video se va tapando: el contenido del hero se desvanece y el catálogo sube encima
const hi=document.querySelector(".hero-in");
addEventListener("scroll",()=>{hi.style.opacity=Math.max(0,1-scrollY/(innerHeight*.6))},{passive:true});
// iPhone (ahorro de batería) puede frenar el autoplay: se reintenta con el primer toque
const vid=document.querySelector(".bg");
const go=()=>vid.play().catch(()=>{});
go();["touchstart","click","scroll"].forEach(ev=>addEventListener(ev,go,{once:true,passive:true}));
// Fuera del inicio el video se oculta (ahorra batería y no se ve en el rebote al final)
const veil=$("veil");
addEventListener("scroll",()=>{vid.classList.toggle("off",scrollY>innerHeight+40);veil.style.opacity=Math.min(.85,scrollY/innerHeight)},{passive:true});
vid.addEventListener("canplay",go);document.addEventListener("visibilitychange",go);
// Aparición de los bloques al ir bajando
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll(".t-anton,.t-play,.t-bebas,.cats,.why>div,.nosotros p,.nosotros .btn").forEach((el,i)=>{el.classList.add("rv");io.observe(el)});
document.querySelectorAll(".why>div").forEach((el,i)=>el.style.transitionDelay=i*120+"ms");
const gio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("go");gio.disconnect()}}),{threshold:.1});
gio.observe($("grid"));
render();
