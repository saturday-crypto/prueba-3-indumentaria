// Datos compartidos entre la tienda (index.html) y el panel (admin.html). Se guardan en el navegador (localStorage).
const LS={p:"random_products",s:"random_sales",c:"random_config"};
const DEFAULT_PRODUCTS=[
 {id:1,name:"Remera Oversize Random",cat:"Remeras",price:25000,stock:25,active:true,dest:true,img:"",desc:"Calce oversize con estampa frontal y espalda.",sizes:"S, M, L, XL",mat:"Algodón peinado 240 g",care:"Lavar del revés, agua fría"},
 {id:2,name:"Remera Boxy Negra",cat:"Remeras",price:22000,stock:30,active:true,dest:false,img:"",desc:"Corte corto y ancho, cuello reforzado.",sizes:"S, M, L, XL",mat:"Algodón 220 g",care:"Lavar del revés, agua fría"},
 {id:3,name:"Buzo Hoodie Gris",cat:"Buzos",price:48000,stock:18,active:true,dest:true,img:"",desc:"Capucha doble y bolsillo canguro.",sizes:"S, M, L, XL",mat:"Frisa 380 g",care:"Lavar a 30°, no usar secadora"},
 {id:4,name:"Buzo Crewneck",cat:"Buzos",price:42000,stock:20,active:true,dest:false,img:"",desc:"Cuello redondo, bordado en el pecho.",sizes:"S, M, L, XL",mat:"Frisa 350 g",care:"Lavar a 30°, no usar secadora"},
 {id:5,name:"Pantalón Cargo",cat:"Pantalones",price:55000,stock:15,active:true,dest:true,img:"",desc:"Seis bolsillos y cintura ajustable.",sizes:"38, 40, 42, 44",mat:"Gabardina elastizada",care:"Lavar a 30°"},
 {id:6,name:"Pantalón Jogger",cat:"Pantalones",price:40000,stock:22,active:true,dest:false,img:"",desc:"Puño elástico y cordón.",sizes:"S, M, L, XL",mat:"Frisa liviana",care:"Lavar a 30°"},
 {id:7,name:"Campera Rompevientos",cat:"Camperas",price:68000,stock:12,active:true,dest:false,img:"",desc:"Liviana, con capucha y cierre completo.",sizes:"S, M, L, XL",mat:"Nylon ripstop",care:"Lavar a mano"},
 {id:8,name:"Campera Puffer",cat:"Camperas",price:85000,stock:10,active:true,dest:true,img:"",desc:"Relleno térmico, ideal para el invierno.",sizes:"S, M, L, XL",mat:"Poliéster con relleno térmico",care:"Lavar a mano"}
];
function rd(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function wr(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const getProducts=()=>rd(LS.p,DEFAULT_PRODUCTS);
const getCfg=()=>Object.assign({whatsapp:"5493810000000",pass:"random2026"},rd(LS.c,{}));
const fmt=n=>"$"+Number(n).toLocaleString("es-AR");
