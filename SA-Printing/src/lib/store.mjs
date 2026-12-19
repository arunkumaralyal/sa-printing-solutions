export function storefront(data,page,offline=false){
 const {settings:s,categories, gallery, reviews,offers}=data
 const products=data.products.filter(p=>p.visible)
 const esc=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const enc=encodeURIComponent
 const url=(p='')=>offline?(p||'index')+'.html':'/'+p
 const media=offline?'media/':'/media/'
 const phone=v=>String(v).replace(/\D/g,'').replace(/^0?(\d{10})$/,'91$1')
 const wa=msg=>'https://wa.me/'+phone(s.whatsapp||s.phone1)+'?text='+enc(msg)
 const paths={
   arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',menu:'M3 6h18M3 12h18M3 18h18',
   search:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
   heart:'M12 21 3 12C-3 4 7 0 12 7c5-7 15-3 9 5Z',
   pin:'M12 22S4 14 4 10a8 8 0 0 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
   chat:'M3 17a10 10 0 1 1 4 4l-5 1z M8 7q-2 1 1 6t7 4l1-2-3-2-1 1q-2-1-3-3l1-1-2-3z',
   close:'M5 5l14 14M19 5 5 19',up:'M5 19 19 5M6 5h13v13'
 }
 const icon=k=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`
 const photo=p=>{
   let src=p?.images?.[0]||'/media/hero.webp'
   if(typeof src!=="string")src="/media/hero.webp"
   if(src.includes('images.unsplash.com'))src=data.defaults?.find(x=>x.id===p.id)?.images[0]||'/media/hero.webp'
   return esc(src.replace(/^\/media\//,media))
 }
 const nav={'':'Home',products:'Products',services:'Services',gallery:'Gallery',about:'About Us',contact:'Contact'}
 const links=Object.entries(nav).map(([k,v])=>`<a href="${url(k)}" ${page===k?'aria-current="page"':''}>${v}</a>`).join('')
 const logo=`<a class="brand" href="${url()}" aria-label="SA Printing Solutions home"><img src="${s.logo?esc(s.logo):(offline?'':'/')+'icon.svg'}" alt="">Printing<br>Solutions</a>`
 const quote=(label='Get a Quote')=>`<button class="btn" data-quote="${label.includes('bulk')?'Bulk orders':''}">${label} ${icon('up')}</button>`
 const header=`<header><div class="wrap bar">${logo}<nav id="nav">${links}</nav><div class="tools">
 <a class="ico" href="${url('products')}?search=1" aria-label="Search products">${icon('search')}</a>
 <a class="ico" href="${url('products')}?saved=1" aria-label="Saved products">${icon('heart')}<small id="count"></small></a>
 <a class="btn" aria-label="WhatsApp" href="${wa('Hi! I’d like to ask about custom printing.')}" target="_blank" rel="noopener">${icon('chat')} WhatsApp</a>
 <button class="ico menu" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav">${icon('menu')}</button></div></div></header>`
 const footer=`<footer><div class="wrap">${logo}<div>${links}</div><div><a href="${url('privacy')}">Privacy</a><a href="${url('terms')}">Terms</a></div></div></footer>
 <dialog aria-label="Custom printing enquiry"><button class="ico close" aria-label="Close">${icon('close')}</button><div id="detail"></div></dialog>`
 const cats=categories.map(c=>{
   const p=products.find(x=>x.category===c.slug)
   const img=c.slug==='bulk'?media+'9.webp':photo(p)
   const attr=p?'href="'+url('products')+'?category='+enc(c.slug)+'"':'data-quote="'+esc(c.name)+'"'
   const tag=p?'a':'button'
   return `<${tag} ${attr}><div class="frame"><img src="${img}" alt=""></div>${esc(c.name)}</${tag}>`
 }).join('')
 const steps=`<section class="wrap"><h2>How to order</h2><div class="steps">${[
 ['Choose a product','Pick a product and quantity, or ask us for a bulk quote.'],
 ['Share your design','Send your photo, name or logo in the WhatsApp chat. Include your size and any deadline.'],
 ['Confirm your order','Check the design, price and pickup or delivery details with us before printing.']
 ].map(([h,p],i)=>`<article><b>0${i+1}</b><h3>${h}</h3><p>${p}</p></article>`).join('')}</div></section>`
 const contact=`<section class="wrap split"><div><h2>Visit our shop</h2><p>${esc(s.address)}</p>
 <a class="line" href="https://www.google.com/maps/search/?api=1&query=${enc(s.address)}" target="_blank" rel="noopener">Open in Google Maps ${icon('up')}</a>
 <h3>Opening hours</h3>${Object.entries(s.businessHours).map(([day,h])=>`<p>${esc(day[0].toUpperCase()+day.slice(1))} · ${esc(h)}</p>`).join('')}</div>
 <div><h2>Get in touch</h2>${[s.phone1,s.phone2].filter(Boolean).map(n=>`<p><a href="tel:+${phone(n)}">+${phone(n)}</a></p>`).join('')}
 <p><a href="mailto:${esc(s.email)}">${esc(s.email)}</a></p><p><a href="https://instagram.com/${enc(s.instagram)}">@${esc(s.instagram)}</a></p>${quote()}</div></section>`
 const promo=`<section class="wrap promo"><img src="${media}9.webp" alt="Stacks of printed shirts"><div><h2>Printing for a team?</h2><p>Get a custom quote for college events, company gifts or team uniforms.</p>${quote('Request a bulk quote')}</div></section>`
 const cards=list=>list.map(p=>`<article class="card"><button data-item="${esc(p.id)}"><div class="frame"><img loading="lazy" alt="" src="${photo(p)}"></div><h3>${esc(p.name)}</h3>${p.stock>0?'₹'+esc(p.price):'Currently unavailable'}</button>
 <button class="ico fav" data-save="${esc(p.id)}" aria-label="Save ${esc(p.name)}">${icon('heart')}</button></article>`).join('')||'<p class="empty">No matching products. Try another category or search.</p>'
 const activeOffers=offers.filter(o=>o.enabled&&(!o.expiryDate||Date.parse(o.expiryDate)>Date.now()))
 const feedback=reviews.filter(r=>r.approved)
 const home=`<div class="hero"><div class="wrap"><div class="copy">
 <div class="place">${icon('pin')} Muddebihal, Karnataka</div>
 <h1>You dream it.<br>We <span>print it.<svg viewBox="0 0 300 25" preserveAspectRatio="none" aria-hidden="true"><path fill="#ec4823" d="M0 19 Q105 -11 297 10 Q305 14 292 15 Q145 7 7 24Z"/></svg></span></h1>
 <p>Custom T-shirts, photo mugs and personalised gifts for every occasion. Made in Muddebihal.</p>
 <div class="actions"><a class="btn" href="${url('products')}">Explore Products ${icon('arrow')}</a>${quote()}</div></div>
 <img class="heroImg" fetchpriority="high" src="${media}hero.webp" alt="Matching mountain print T-shirt, bottle, mug and cap"></div></div>
 <section class="wrap"><div class="row"><h2>Shop by category</h2><div class="controls"><button class="ico" aria-label="Previous categories">${icon('back')}</button><button class="ico" aria-label="Next categories">${icon('arrow')}</button></div></div><div class="rail">${cats}</div></section>
 ${activeOffers.map(o=>`<div class="wrap note">${esc(o.title)} · ${esc(o.description)} <b>${esc(o.code)}</b></div>`).join('')}
 <section class="wrap"><div class="row"><h2>Featured products</h2><a class="line" href="${url('products')}">View all ${icon('arrow')}</a></div><div class="grid">${cards([...products].sort((a,b)=>Number(b.featured)-Number(a.featured)).slice(0,4))}</div></section>
 ${promo}${steps}${feedback.length?`<section class="wrap"><h2>Customer reviews</h2>${feedback.map(r=>`<p>${esc(r.comment)} — ${esc(r.name)}, ${esc(r.rating)}/5</p>`).join('')}</section>`:''}`
 const catalog=`<section class="wrap"><div class="filters"><input type="search" placeholder="Search products" aria-label="Search products"><select aria-label="Category"><option value="">All categories</option>${categories.filter(c=>products.some(p=>p.category===c.slug)).map(c=>`<option value="${esc(c.slug)}">${esc(c.name)}</option>`).join('')}</select><select aria-label="Sort"><option value="0">Featured first</option><option value="1">Price low to high</option><option value="-1">Price high to low</option></select><button class="btn" aria-pressed="false" id="saved">${icon('heart')} Saved</button></div><div class="grid" id="results">${cards(products)}</div></section>${promo}`
 const pages={products:catalog,contact,services:`<section class="wrap"><div class="grid">${categories.map(c=>`<article><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p><button class="line" data-quote="${esc(c.name)}">Enquire ${icon('up')}</button></article>`).join('')}</div></section>${steps}${promo}`,
 about:`<section class="wrap split"><img src="${media}hero.webp" alt="Coordinated printed gifts"><div><h2>SA Printing Solutions</h2><p>Our shop is near the bus stand at Basaveshwar Circle in Muddebihal. We print everything from a single photo mug to matching T-shirts for a college festival.</p><p>Bring your artwork to the shop or send it on WhatsApp. We’ll help you choose a product and print method that suits the design.</p>${quote()}</div></section>${contact}`,
 gallery:`<section class="wrap"><p>Sample designs for inspiration. Select a product to customise it.</p><div class="grid">${cards(gallery.map(g=>products.find(p=>p.id===g.productId)).filter(Boolean))}</div></section>`,
 privacy:`<section class="wrap legal"><h2>Customer information</h2><p>We use the contact details and artwork you share to prepare quotes, print your order and arrange delivery. We do not sell customer details. Only share artwork you have permission to print.</p><h3>Saved products and messaging</h3><p>Your saved list stays in this browser. Continuing to WhatsApp opens a draft with your enquiry details. WhatsApp’s own privacy policy applies there.</p><p>For privacy questions, contact ${esc(s.email)}.</p></section>`,
 terms:`<section class="wrap legal"><h2>Orders and payment</h2><p>Confirm your artwork and payment on WhatsApp before production. Bulk orders require an advance deposit. Screen colours and print alignment may vary slightly in production (up to ±5%).</p><h3>Returns and cancellations</h3><p>Personalised items cannot be cancelled or returned after printing except for damage on delivery. Contact us with photos of any damage.</p><h3>Artwork rights</h3><p>You are responsible for the rights to any photos, logos or designs you submit. We decline infringing or hateful content.</p></section>`}
 const html=header+'<main>'+(page?`<div class="title"><h1 class="wrap">${nav[page]|| (page==='terms'?'Terms of service':'Privacy policy')}</h1></div>${pages[page]}`:home)+'</main>'+footer
 function bind(root){
  const $=q=>root.querySelector(q)
  const args=new URLSearchParams(location.search)
  const modal=$('dialog')
  let saved=[]
  try{saved=JSON.parse(localStorage.getItem('sa_wishlist')||'[]').filter(id=>products.some(p=>p.id===id))}catch{}
  function sync(){
   $('#count').textContent=saved.length||''
   root.querySelectorAll('[data-save]').forEach(el=>el.setAttribute('aria-pressed',String(saved.includes(el.dataset.save))))
  }
  function show(p,label){
   const name=p?.name||label||'Custom printing'
   $('#detail').innerHTML=`${p?`<img src="${photo(p)}" alt="${esc(name)}">`:''}<div><h2>${esc(name)}</h2>
   ${p?`<p>${esc(p.description)}</p><strong>${p.stock>0?'₹'+esc(p.price)+' per item':'Currently unavailable'}</strong>`:''}
   <form><label>Quantity<input type="number" name="qty" min="1" max="99999" required value="1"></label>
   <label>Design details<textarea maxlength="600" placeholder="Product, size, colours or deadline" name="notes" rows="3"></textarea></label>
   <p>Attach your artwork in WhatsApp. We’ll confirm availability and the final price there.</p>
   <button class="btn">${icon('chat')} Continue to WhatsApp</button></form></div>`
   $('form').onsubmit=e=>{
    e.preventDefault()
    const f=new FormData(e.currentTarget)
    window.open(wa(`Hi ${s.name}! Please quote for ${name} (quantity: ${f.get('qty')}).\n${f.get('notes')}`),'_blank','noopener')
   }
   modal.showModal()
  }
  root.onclick=e=>{
   const t=e.target.closest('button')
   if(e.target===modal||t?.matches('.close'))modal.close()
   if(!t)return
   if(t.matches('.menu'))t.setAttribute('aria-expanded',String($('#nav').classList.toggle('open')))
   if(t.hasAttribute('data-item'))show(products.find(p=>p.id===t.dataset.item))
   if(t.hasAttribute('data-quote'))show(null,t.dataset.quote)
   if(t.hasAttribute('data-save')){
    const id=t.dataset.save
    saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id]
    try{localStorage.setItem('sa_wishlist',JSON.stringify(saved))}catch{}
    sync()
    if($('#saved')?.getAttribute('aria-pressed')==='true')filter()
   }
  }
  const rail=$('.rail')
  if(rail){
   const [prev,next]=root.querySelectorAll('.controls button')
   const update=()=>{prev.disabled=rail.scrollLeft<1;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-1}
   prev.onclick=()=>rail.scrollBy({left:-rail.clientWidth,behavior:'smooth'})
   next.onclick=()=>rail.scrollBy({left:rail.clientWidth,behavior:'smooth'})
   rail.onscroll=update
   const observer=new ResizeObserver(update)
   observer.observe(rail)
   root.clean=()=>observer.disconnect()
   update()
  }
  const search=$('[type=search]'),category=$('[aria-label=Category]'),sort=$('[aria-label=Sort]'),toggle=$('#saved')
  function filter(){
   const only=toggle.getAttribute('aria-pressed')==='true'
   const list=products.filter(p=>(!only||saved.includes(p.id))&&(!category.value||p.category===category.value)&&
    (p.name+' '+p.description).toLowerCase().includes(search.value.trim().toLowerCase()))
   list.sort((a,b)=>+sort.value?(a.price-b.price)*Number(sort.value):Number(b.featured)-Number(a.featured))
   $('#results').innerHTML=only&&!saved.length?'<p class="empty">No saved products yet. Turn off Saved and select a heart to add one.</p>':cards(list)
   sync()
  }
  if(search){
   category.value=args.get('category')||''
   toggle.setAttribute('aria-pressed',String(args.has('saved')))
   toggle.onclick=()=>{toggle.setAttribute('aria-pressed',String(toggle.getAttribute('aria-pressed')!=='true'));filter()}
   search.oninput=category.onchange=sort.onchange=filter
   filter()
   if(args.has('search'))search.focus()
   const p=products.find(p=>p.id===args.get('id'))
   if(p)show(p)
  }
  sync()
  return ()=>{root.onclick=null;root.clean?.()}
 }
 return {html,bind}
}
