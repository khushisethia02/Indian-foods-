// Demo menu data. Edit names, prices, descriptions and image URLs for your real café.
const products = [
 {id:1,name:"Masala Chai",category:"Chai & Coffee",price:35,desc:"Classic Indian tea with warming spices.",image:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=700"},
 {id:2,name:"Cold Coffee",category:"Chai & Coffee",price:110,desc:"Chilled, creamy coffee for a refreshing break.",image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700"},
 {id:3,name:"Filter Coffee",category:"Chai & Coffee",price:65,desc:"South Indian style coffee, rich and aromatic.",image:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700"},
 {id:4,name:"Samosa (2 pcs)",category:"Snacks",price:50,desc:"Crisp pastry with a spiced potato filling.",image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=700"},
 {id:5,name:"Paneer Sandwich",category:"Snacks",price:120,desc:"Toasted sandwich with paneer and fresh veggies.",image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700"},
 {id:6,name:"Dahi Puri",category:"Snacks",price:90,desc:"Crunchy puris with yoghurt and tangy chutneys.",image:"https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=700"},
 {id:7,name:"Veg Thali",category:"Meals",price:180,desc:"A comforting selection of Indian vegetarian dishes.",image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"},
 {id:8,name:"Paneer Rice Bowl",category:"Meals",price:160,desc:"Flavourful rice served with paneer curry.",image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=700"},
 {id:9,name:"Gulab Jamun",category:"Desserts",price:60,desc:"Soft, syrup-soaked Indian sweet.",image:"https://images.unsplash.com/photo-1666190092159-8d7f7c0d5f1b?w=700"},
 {id:10,name:"Chocolate Brownie",category:"Desserts",price:95,desc:"Rich chocolate treat for your sweet tooth.",image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=700"},
 {id:11,name:"Kulfi",category:"Desserts",price:70,desc:"Traditional Indian frozen dessert.",image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"},
 {id:12,name:"Masala Maggi",category:"Snacks",price:75,desc:"A café favourite with an Indian masala twist.",image:"https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700"}
];
let cart = [];
let activeCategory = "All";
const grid = document.getElementById("productGrid");
const search = document.getElementById("menuSearch");
const money = n => "₹" + n.toLocaleString("en-IN");

function renderProducts(){
 const term = search.value.trim().toLowerCase();
 const shown = products.filter(p => (activeCategory==="All" || p.category===activeCategory) && (p.name.toLowerCase().includes(term)||p.desc.toLowerCase().includes(term)));
 grid.innerHTML = shown.length ? shown.map(p=>`
  <article class="product-card">
   <img src="${p.image}" alt="${p.name}" loading="lazy">
   <div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p>
   <div class="product-bottom"><span class="price">${money(p.price)}</span><button class="add-btn" data-add="${p.id}" aria-label="Add ${p.name} to cart">+</button></div></div>
  </article>`).join("") : "<p>No dishes found. Try another search.</p>";
}
function renderCart(){
 document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
 document.getElementById("cartTotal").textContent=money(cart.reduce((s,i)=>s+i.price*i.qty,0));
 document.getElementById("cartItems").innerHTML=cart.length?cart.map(i=>`
  <div class="cart-line"><div><b>${i.name}</b><small>${money(i.price)} each</small></div>
  <div class="quantity"><button data-change="${i.id}" data-delta="-1" aria-label="Remove one">−</button><b>${i.qty}</b><button data-change="${i.id}" data-delta="1" aria-label="Add one">+</button></div></div>`).join(""):'<p class="empty-cart">Your cart is waiting for something delicious.</p>';
}
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1900)}
function openCart(open){document.getElementById("cartDrawer").classList.toggle("open",open);document.getElementById("cartOverlay").classList.toggle("show",open);document.getElementById("cartDrawer").setAttribute("aria-hidden",String(!open))}
grid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;const p=products.find(x=>x.id===Number(btn.dataset.add));const found=cart.find(x=>x.id===p.id);found?found.qty++:cart.push({...p,qty:1});renderCart();toast(p.name+" added to cart")});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(!b)return;const item=cart.find(x=>x.id===Number(b.dataset.change));item.qty+=Number(b.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x.id!==item.id);renderCart()});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
search.addEventListener("input",renderProducts);
document.getElementById("cartOpen").onclick=()=>openCart(true);
document.getElementById("cartClose").onclick=()=>openCart(false);
document.getElementById("cartOverlay").onclick=()=>openCart(false);
document.getElementById("checkout").onclick=()=>{
 if(!cart.length){toast("Please add an item first");return}
 // IMPORTANT: replace with your real WhatsApp number, including country code, digits only.
 const whatsappNumber="910000000000";
 const lines=cart.map(i=>`${i.name} x ${i.qty} = ${money(i.price*i.qty)}`).join("\n");
 const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
 const message=`Hello Masala & Chai Café! I'd like to place an order:\n${lines}\nTotal: ${money(total)}\n\nPlease confirm availability and pickup/delivery details.`;
 if(whatsappNumber==="910000000000"){toast("Set your real WhatsApp number in script.js first");return}
 window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener");
};
document.getElementById("menuToggle").onclick=()=>document.getElementById("mainNav").classList.toggle("show");
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("mainNav").classList.remove("show")));
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();