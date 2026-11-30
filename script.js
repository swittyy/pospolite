const toast=document.getElementById('toast');
let toastTimer;
function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
let cart=0;
document.querySelectorAll('.quick-add').forEach(button=>button.addEventListener('click',()=>{cart++;document.querySelector('.cart-count').textContent=cart;notify(button.dataset.product+' добавлен в корзину')}));
document.getElementById('cartBtn').addEventListener('click',()=>notify(cart?('В корзине '+cart+' '+(cart===1?'товар':cart<5?'товара':'товаров')):'Корзина пока пустая'));
document.getElementById('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('light');notify(document.body.classList.contains('light')?'Светлая тема':'Тёмная тема')});
const overlay=document.getElementById('searchOverlay'),input=document.getElementById('searchInput');
document.getElementById('searchBtn').addEventListener('click',()=>{overlay.classList.add('open');input.focus()});
document.getElementById('closeSearch').addEventListener('click',()=>overlay.classList.remove('open'));
overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.classList.remove('open')});
input.addEventListener('input',()=>{const q=input.value.toLowerCase();document.querySelectorAll('.product-card').forEach(card=>card.style.display=card.textContent.toLowerCase().includes(q)?'':'none')});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.product-card').forEach(card=>card.style.display=btn.dataset.filter==='all'||card.dataset.filter===btn.dataset.filter?'':'none')}));
document.querySelectorAll('.category-card').forEach(card=>card.addEventListener('click',()=>{const category=card.dataset.category;document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));const matching=document.querySelector('.filter[data-filter="'+category+'"]');if(matching)matching.classList.add('active');document.querySelectorAll('.product-card').forEach(p=>p.style.display=p.dataset.category===category?'':'none')}));
const menu=document.getElementById('menuBtn');menu.addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')overlay.classList.remove('open')});
