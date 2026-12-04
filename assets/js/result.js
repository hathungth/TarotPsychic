document.addEventListener('DOMContentLoaded',()=>{
 const reading=TarotStorage.current(),grid=document.getElementById('result-grid');
 if(!reading||!reading.cards||!reading.cards.length){grid.innerHTML='<div class="empty-state">No reading found yet. <a href="reading.html">Begin a reading</a>.</div>';return}
 document.getElementById('result-question').textContent=reading.question;
 document.getElementById('reading-date').textContent=new Date(reading.createdAt).toLocaleString();
 const meanings={
  'Major Arcana':'This card points to a larger life theme, an important lesson, or a meaningful turning point.',
  'Wands':'This card speaks to energy, creativity, motivation, and the way you pursue what inspires you.',
  'Cups':'This card invites reflection on emotions, relationships, intuition, and what nourishes your heart.',
  'Swords':'This card brings attention to thoughts, communication, truth, and the choices that shape your perspective.',
  'Pentacles':'This card focuses on practical matters, resources, stability, work, and the steady growth of something valuable.'
 };
 reading.cards.forEach(c=>{const card=document.createElement('article');card.className='result-card';const img=document.createElement('img');img.src=c.image;img.alt=c.name+(c.reversed?' reversed':'');if(c.reversed)img.classList.add('reversed');const pos=document.createElement('div');pos.className='position';pos.textContent=c.position||'Your card';const h=document.createElement('h3');h.textContent=c.name;const orientation=document.createElement('div');orientation.className='helper';orientation.textContent=c.reversed?'Reversed':'Upright';const p=document.createElement('p');p.textContent=(c.reversed?'In its reversed position, consider where this theme may feel blocked, internalized, or ready for a different approach. ':'')+(meanings[c.suit]||meanings['Major Arcana']);card.append(pos,img,h,orientation,p);grid.append(card)});
 document.getElementById('copy-reading').addEventListener('click',async()=>{const text=`My Tarot Psychic reading\nQuestion: ${reading.question}\n${reading.cards.map(c=>`${c.position}: ${c.name} (${c.reversed?'Reversed':'Upright'})`).join('\n')}\n\nFor reflection only — take what resonates.`;try{await navigator.clipboard.writeText(text);document.getElementById('copy-reading').textContent='Copied ✓'}catch(e){alert(text)}});
});