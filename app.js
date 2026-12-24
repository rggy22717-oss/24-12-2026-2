'use strict';
const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
if(menuButton&&nav){
 menuButton.addEventListener('click',()=>{
  const open=menuButton.getAttribute('aria-expanded')==='true';
  menuButton.setAttribute('aria-expanded',String(!open));
  nav.classList.toggle('open',!open);
 });
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
 }));
}
const boxes=[...document.querySelectorAll('.checklist input[type="checkbox"]')];
function updateProgress(){
 const done=boxes.filter(x=>x.checked).length,total=boxes.length;
 const count=document.querySelector('#count'),bar=document.querySelector('#progress'),result=document.querySelector('#result');
 if(count)count.textContent=`${done} / ${total}`;
 if(bar)bar.style.width=`${total?done/total*100:0}%`;
 if(result)result.textContent=done===total?'Все пункты отмечены. Убедитесь, что проверки выполнены фактически.':`Выполнено ${done} из ${total}. Отмечайте пункты после проверки.`;
}
boxes.forEach(x=>x.addEventListener('change',updateProgress));updateProgress();
const toast=document.querySelector('#toast');let toastTimer;
function notify(message){if(!toast)return;toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),1800)}
document.querySelectorAll('[data-copy]').forEach(button=>button.addEventListener('click',async()=>{
 const command=button.getAttribute('data-copy');
 try{
  if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(command);
  else{const field=document.createElement('textarea');field.value=command;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('copy failed')}
  notify('Команда скопирована');
 }catch(error){notify('Скопировать не удалось. Выделите команду вручную.')}
}));