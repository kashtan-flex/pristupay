
(()=>{
const guide=document.createElement('details');
guide.id='guide831';
guide.innerHTML='<summary>Как сделать свои итоги?</summary><p>Прикрепи этот HTML в новом чате с нейросетью и напиши одно слово — <b>Приступай</b>.</p><p>Ответь на вопросы и согласуй сценарий. Для готовой презентации выбери чат, который умеет читать, редактировать и возвращать файлы.</p><p>Если интервью не началось, скопируй задание в тот же чат.</p><button type="button">Скопировать инструкцию</button><details><summary style="margin-top:12px">Посмотреть текст</summary><textarea readonly aria-label="Задание для нейросети"></textarea></details>';
const field=guide.querySelector('textarea'),btn=guide.querySelector('button');
field.value=document.getElementById('brief831').textContent.trim();
btn.onclick=async()=>{try{await navigator.clipboard.writeText(field.value);btn.textContent='Инструкция скопирована'}catch{guide.querySelector('details').open=true;field.focus();field.select();btn.textContent=document.execCommand('copy')?'Инструкция скопирована':'Скопируй выделенный текст'}};
document.getElementById('menuitems').prepend(guide);
})();
