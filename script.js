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
function render(){
 $("cats").innerHTML=cats.map(c=>`<button class="${c===cur?'on':''}" data-c="${c}">${c}</button>`).join("");
 $("grid").innerHTML=PRODUCTS.map((p,i)=>({p,i})).filter(({p})=>cur===cats[0]||p.cat===cur).map(({p,i})=>
  `<article class="card" data-i="${i}" tabindex="0"><div class="ph" ${p.img?`style="background-image:url('${p.img}')"`:''}>${p.img?'':p.cat}</div><div class="meta"><h4>${p.name}</h4><span>${p.price}</span></div></article>`).join("");
}
function open(i){
 const p=PRODUCTS[i];
 $("m-name").textContent=p.name;$("m-price").textContent=p.price;$("m-desc").textContent=p.desc;
 $("m-sizes").textContent=p.sizes;$("m-mat").textContent=p.mat;$("m-care").textContent=p.care;
 const ph=$("m-ph");ph.textContent=p.img?"":p.cat;ph.style.backgroundImage=p.img?`url('${p.img}')`:"";
 $("m-wa").href=wa(`Hola! Quiero consultar por: ${p.name} (${p.price})`);
 $("modal").hidden=false;
}
$("cats").onclick=e=>{if(e.target.dataset.c){cur=e.target.dataset.c;render()}};
$("grid").onclick=e=>{const c=e.target.closest(".card");if(c)open(c.dataset.i)};
$("grid").onkeydown=e=>{if(e.key==="Enter"){const c=e.target.closest(".card");if(c)open(c.dataset.i)}};
$("close").onclick=()=>$("modal").hidden=true;
$("modal").onclick=e=>{if(e.target.id==="modal")$("modal").hidden=true};
document.onkeydown=e=>{if(e.key==="Escape")$("modal").hidden=true};
document.querySelectorAll(".wa").forEach(a=>a.href=wa("Hola! Quiero hacer una consulta."));
// El video se va tapando: el contenido del hero se desvanece y el catálogo sube encima
const hi=document.querySelector(".hero-in");
addEventListener("scroll",()=>{hi.style.opacity=Math.max(0,1-scrollY/(innerHeight*.6))},{passive:true});
render();
