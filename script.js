const PRODUCTS=[{"id": "phone1", "name": "Nova X Pro 5G", "category": "Smartphones", "price": 699, "desc": "Premium 5G smartphone with immersive display, advanced camera system, and all-day battery.", "type": "phone", "accent": "#2563eb", "image": "assets/products/phone1.svg"}, {"id": "phone2", "name": "Pulse Lite 5G", "category": "Smartphones", "price": 459, "desc": "Balanced performance, fast connectivity, and a clean modern design for everyday use.", "type": "phone", "accent": "#7c3aed", "image": "assets/products/phone2.svg"}, {"id": "phone3", "name": "Core Max 5G", "category": "Smartphones", "price": 549, "desc": "Large display, strong battery life, dual-camera setup, and reliable performance.", "type": "phone", "accent": "#0f766e", "image": "assets/products/phone3.svg"}, {"id": "tablet1", "name": "Tab M10 Air", "category": "Tablets", "price": 329, "desc": "Slim tablet for work, study, streaming, reading, and everyday productivity.", "type": "tablet", "accent": "#0891b2", "image": "assets/products/tablet1.svg"}, {"id": "watch1", "name": "Smartwatch S2", "category": "Wearables", "price": 149, "desc": "Fitness tracking, notifications, music control, and a comfortable everyday design.", "type": "watch", "accent": "#059669", "image": "assets/products/watch1.svg"}, {"id": "buds1", "name": "Air Buds Pro", "category": "Audio", "price": 89, "desc": "Wireless earbuds with clear sound, touch controls, and a compact charging case.", "type": "buds", "accent": "#ca8a04", "image": "assets/products/buds1.svg"}, {"id": "head1", "name": "Studio Wireless", "category": "Audio", "price": 129, "desc": "Over-ear wireless headphones with immersive sound and cushioned comfort.", "type": "headphones", "accent": "#dc2626", "image": "assets/products/head1.svg"}, {"id": "case1", "name": "Shield Case Pro", "category": "Accessories", "price": 24, "desc": "Protective case with reinforced corners, slim profile, and premium finish.", "type": "case", "accent": "#db2777", "image": "assets/products/case1.svg"}, {"id": "charger1", "name": "Fast Charger 30W", "category": "Charging", "price": 35, "desc": "Compact fast charger designed for modern USB-C smartphones and tablets.", "type": "charger", "accent": "#0284c7", "image": "assets/products/charger1.svg"}, {"id": "power1", "name": "Power Bank 10K", "category": "Charging", "price": 49, "desc": "Portable 10,000mAh power bank with dual output and travel-friendly size.", "type": "power", "accent": "#ea580c", "image": "assets/products/power1.svg"}, {"id": "cable1", "name": "USB-C Premium Cable", "category": "Accessories", "price": 18, "desc": "Durable braided USB-C charging cable with reinforced connectors.", "type": "cable", "accent": "#475569", "image": "assets/products/cable1.svg"}, {"id": "stand1", "name": "Desk Charge Stand", "category": "Accessories", "price": 42, "desc": "Minimal desktop stand for charging and displaying your phone comfortably.", "type": "stand", "accent": "#16a34a", "image": "assets/products/stand1.svg"}];
let currentFilter="All", currentSearch="", currentSort="featured", modalProductId=null;
let cart=JSON.parse(localStorage.getItem("mailslothuuCart")||"{}");
const $=id=>document.getElementById(id);
const money=n=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);

function renderProducts(){
  let list=PRODUCTS.filter(p=>(currentFilter==="All"||p.category===currentFilter)&&(p.name.toLowerCase().includes(currentSearch)||p.category.toLowerCase().includes(currentSearch)));
  if(currentSort==="low")list.sort((a,b)=>a.price-b.price);
  if(currentSort==="high")list.sort((a,b)=>b.price-a.price);
  if(currentSort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  $("productGrid").innerHTML=list.map(p=>`<article class="product-card">
    <div class="product-image"><img src="${p.image}" alt="${p.name}"><button class="quick-view" data-quick="${p.id}">Quick View</button></div>
    <div class="product-info"><div class="product-top"><h3>${p.name}</h3><b>${money(p.price)}</b></div><div class="category">${p.category}</div><button class="add-btn" data-add="${p.id}">Add to Cart</button></div>
  </article>`).join("");
  $("emptyState").style.display=list.length?"none":"block";
}

function saveCart(){localStorage.setItem("mailslothuuCart",JSON.stringify(cart));}
function showToast(text){$("toast").textContent=text;$("toast").classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>$("toast").classList.remove("show"),1500);}
function addToCart(id,qty=1){cart[id]=(cart[id]||0)+qty;saveCart();renderCart();showToast("Added to cart");}
function changeQty(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];saveCart();renderCart();}
function removeItem(id){delete cart[id];saveCart();renderCart();}

function renderCart(){
 const entries=Object.entries(cart).filter(([,q])=>q>0);
 const count=entries.reduce((s,[,q])=>s+q,0);
 const subtotal=entries.reduce((s,[id,q])=>{const p=PRODUCTS.find(x=>x.id===id);return s+(p?p.price*q:0)},0);
 $("cartCount").textContent=count;
 $("drawerCount").textContent=count+(count===1?" item":" items");
 $("subtotal").textContent=money(subtotal);
 $("cartEmpty").style.display=entries.length?"none":"block";
 $("cartSummary").style.display=entries.length?"block":"none";
 $("cartItems").innerHTML=entries.map(([id,q])=>{const p=PRODUCTS.find(x=>x.id===id);return `<div class="cart-item">
 <img src="${p.image}" alt="${p.name}"><div><h4>${p.name}</h4><div class="meta">${p.category} · ${money(p.price)}</div>
 <div class="qty"><button data-minus="${id}">−</button><span>${q}</span><button data-plus="${id}">+</button></div></div>
 <button class="remove" data-remove="${id}">Remove</button></div>`}).join("");
}

function openCart(){closeModal();$("cartDrawer").classList.add("open");$("overlay").classList.add("show");document.body.classList.add("lock");}
function closeCart(){$("cartDrawer").classList.remove("open");$("overlay").classList.remove("show");document.body.classList.remove("lock");}
function openModal(id){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;modalProductId=id;$("modalImage").src=p.image;$("modalImage").alt=p.name;$("modalCategory").textContent=p.category;$("modalName").textContent=p.name;$("modalPrice").textContent=money(p.price);$("modalDesc").textContent=p.desc;$("productModal").classList.add("open");$("overlay").classList.add("show");document.body.classList.add("lock");}
function closeModal(){$("productModal").classList.remove("open");if(!$("cartDrawer").classList.contains("open")){$("overlay").classList.remove("show");document.body.classList.remove("lock");}}

document.addEventListener("click",e=>{
 let x=e.target.closest("[data-add]");if(x)addToCart(x.dataset.add);
 x=e.target.closest("[data-quick]");if(x)openModal(x.dataset.quick);
 x=e.target.closest("[data-plus]");if(x)changeQty(x.dataset.plus,1);
 x=e.target.closest("[data-minus]");if(x)changeQty(x.dataset.minus,-1);
 x=e.target.closest("[data-remove]");if(x)removeItem(x.dataset.remove);
});
document.querySelectorAll(".filter").forEach(btn=>btn.onclick=()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));btn.classList.add("active");currentFilter=btn.dataset.filter;renderProducts();});
$("sortSelect").onchange=e=>{currentSort=e.target.value;renderProducts();};
$("searchBtn").onclick=()=>{$("searchPanel").classList.add("open");$("searchInput").focus();};
$("closeSearch").onclick=()=>$("searchPanel").classList.remove("open");
$("searchInput").oninput=e=>{currentSearch=e.target.value.trim().toLowerCase();renderProducts();};
$("cartBtn").onclick=openCart;$("closeCart").onclick=closeCart;
$("modalClose").onclick=closeModal;
$("modalAdd").onclick=()=>{if(modalProductId){addToCart(modalProductId);closeModal();openCart();}};
$("overlay").onclick=()=>{closeModal();closeCart();};
$("checkoutBtn").onclick=()=>alert("Demo checkout only. Connect a real payment provider before accepting orders.");
$("menuBtn").onclick=()=>$("navMenu").classList.toggle("open");

renderProducts();renderCart();