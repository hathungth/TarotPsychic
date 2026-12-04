document.addEventListener('DOMContentLoaded',()=>{
 const links=document.querySelectorAll('[data-nav]');
 const page=location.pathname.split('/').pop();
 const active=page==='index.html'||page===''?'home':page.replace('.html','');
 links.forEach(a=>{if(a.dataset.nav===active)a.classList.add('active')});
 const cards=window.TAROT_CARDS||[];
 const day=Math.floor(Date.now()/86400000);
 if(cards.length&&document.getElementById('daily-name')){
  const card=cards[day%cards.length];
  document.getElementById('daily-name').textContent=card.name;
  document.getElementById('daily-image').src=card.image;
  document.getElementById('daily-image').alt=card.name;
  document.getElementById('daily-message').textContent=`${card.keywords.join(' · ')}. Let this card be a gentle prompt: where might these themes be appearing in your life today?`;
 }
});
