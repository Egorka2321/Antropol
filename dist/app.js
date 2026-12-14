// Display letterforms on a 60 × 100 grid.
const glyphs={
'А':[62,'M0 100 9 0H53L62 100H35L34 82H28L27 100ZM29 62H33L31 23Z'],
'Н':[60,'M1 0H28V37H32V0H59V100H32V61H28V100H1Z'],
'Т':[58,'M0 0H58V24H42V100H16V24H0Z'],
'Р':[58,'M1 0H33Q57 0 57 25V42Q57 65 34 65H28V100H1ZM28 20V46H29Q33 46 33 41V25Q33 20 29 20Z'],
'О':[62,'M31 -1Q61 -1 61 33V67Q61 101 31 101Q1 101 1 67V33Q1 -1 31 -1ZM31 21Q29 21 29 24V76Q29 79 31 79Q33 79 33 76V24Q33 21 31 21Z'],
'П':[60,'M1 0H59V100H32V23H28V100H1Z'],
'Л':[63,'M0 100V75Q7 75 7 66L10 0H62V100H35V23H32L30 71Q29 100 9 100Z'],
'Е':[48,'M1 0H47V22H27V38H45V60H27V78H47V100H1Z'],
'С':[60,'M31 -1Q59 -1 59 32V42H33V24Q33 21 31 21Q29 21 29 24V76Q29 79 31 79Q33 79 33 76V55H59V68Q59 101 31 101Q1 101 1 68V32Q1 -1 31 -1Z'],
'И':[62,'M1 0H26V48L35 0H61V100H36V52L27 100H1Z'],
'Д':[69,'M0 78H4Q9 59 9 0H62V78H68V115H46V100H22V115H0ZM29 78H36V22H33Q33 58 29 78Z'],
'В':[60,'M1 0H35Q57 0 57 23V32Q57 43 47 47Q59 50 59 66V77Q59 100 36 100H1ZM27 20V39H29Q33 39 33 34V25Q33 20 29 20ZM27 58V80H29Q33 80 33 75V63Q33 58 29 58Z'],
'Ь':[58,'M1 0H27V34H35Q57 34 57 57V76Q57 100 33 100H1ZM27 54V80H29Q33 80 33 75V59Q33 54 29 54Z'],
'Я':[60,'M59 0V100H32V63H30L26 100H0L7 55Q1 51 1 38V23Q1 0 24 0ZM32 20H30Q26 20 26 25V38Q26 43 30 43H32Z'],
'К':[62,'M1 0H28V38L35 0H62L49 47L63 100H35L28 58V100H1Z'],
'М':[77,'M1 0H31L38 44L45 0H76V100H53V51L46 100H30L23 51V100H1Z'],
'Г':[48,'M1 0H47V23H28V100H1Z'],
'Й':[62,'M1 0H26V48L35 0H61V100H36V52L27 100H1ZM12 -23H25Q31 -15 37 -23H50Q48 -6 31 -6Q14 -6 12 -23Z'],
'Б':[59,'M1 0H53V22H27V35H36Q58 35 58 59V76Q58 100 34 100H1ZM27 55V80H29Q33 80 33 75V60Q33 55 29 55Z'],
'Ю':[88,'M1 0H26V38H30V32Q30 -1 58 -1Q87 -1 87 32V68Q87 101 58 101Q30 101 30 68V60H26V100H1ZM58 21Q56 21 56 24V76Q56 79 58 79Q60 79 60 76V24Q60 21 58 21Z'],
'•':[70,'M35 32A18 18 0 1 0 35 68A18 18 0 1 0 35 32'],
' ':[19,'']
};
function lettering(str){
 let x=0,paths='';
 for(const ch of str){let [w,d]=glyphs[ch];if(d)paths+='<path transform="translate('+x+')" d="'+d+'"/>';x+=w}
 return '<svg class="letters" aria-hidden="true" viewBox="0 0 '+x+' 100" fill="currentColor" fill-rule="evenodd">'+paths+'</svg>';
}

const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
glyphs['З']=[59,'M1 34V27Q1 -1 29 -1Q57 -1 57 23V32Q57 44 48 48Q58 51 58 65V75Q58 101 29 101Q1 101 1 74V63H26V77Q26 81 29 81Q32 81 32 77V63Q32 57 26 57H17V39H26Q31 39 31 34V23Q31 19 29 19Q26 19 26 23V34Z'];
glyphs['Ч']=[60,'M1 0H27V36Q27 42 32 41V0H59V100H32V61Q1 66 1 39Z'];
glyphs['У']=[59,'M0 0H26L31 46L35 0H59L45 79Q42 100 19 100H4V78H14Q21 78 19 72Z'];
glyphs['Ы']=[84,'M1 0H27V34H35Q57 34 57 57V76Q57 100 33 100H1ZM27 54V80H29Q33 80 33 75V59Q33 54 29 54ZM59 0H83V100H59Z'];
glyphs['Э']=[60,'M1 34Q0 -1 30 -1Q59 -1 59 32V68Q59 101 30 101Q0 101 1 66H27V76Q30 84 33 76V59H14V40H33V24Q30 16 27 24V34Z'];
glyphs['Ц']=[67,'M1 0H27V78H33V0H59V78H66V115H46V100H1Z'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const arrow='<svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M4 16 16 4M5 4H16V15"/></svg>';
const title=(el,txt,spoken)=>{el.innerHTML='<span class="sr">'+(spoken||txt)+'</span>'+lettering(txt)};
all('[data-title]').forEach(h=>title(h,h.dataset.title,h.textContent));
const strip=[
 ['about','АНТРОПОЛЕ',''],
 ['case','ПОЧЕМУ РЕЙС ПУСТ','Пример<br>исследования'],
 ['method','ЛЕС И ДЕРЕВЬЯ',''],
 ['diary','ПОЛЕВОЙ ДНЕВНИК','Из экспедиции<br>на Север'],
 ['about','АНТРОПОЛЕ',''],
 ['report','СЕВЕР В КАДРЕ','Полевой<br>фоторепортаж'],
 ['method','ЛЕС И ДЕРЕВЬЯ',''],
 ['hiring','КАК НАЙТИ СОТРУДНИКОВ','Пример<br>для бизнеса'],
 ['about','АНТРОПОЛЕ',''],
 ['team','КОМАНДА','Знакомьтесь<br>с отрядом'],
 ['method','ЛЕС И ДЕРЕВЬЯ',''],
 ['expeditions','ЭКСПЕДИЦИИ','Как мы<br>работаем']
];
const thumb={expeditions:'0% 9%',case:'0% 91%',hiring:'100% 9%',diary:'100% 91%',report:'0% 9%'};
function printPhoto(key){
 
 return '<span class="print'+(key==='team'?' group':'')+'" aria-hidden="true" style="background-position:'+(thumb[key]||'center')+'"></span>';
}
const tape=strip.map(([key,label,tag])=>'<a href="#'+key+'" aria-label="'+label.toLowerCase()+(tag?', '+tag.replace('<br>',' '):'')+'">'+(tag?printPhoto(key)+'<span class="label">'+tag+'</span>':'')+lettering(label)+(tag?'<span class="jump">'+arrow+'</span>':'')+'</a><i class="dot" aria-hidden="true"></i>').join('');
$('.rail').innerHTML='<div class="run">'+tape+'</div><div class="run" aria-hidden="true">'+tape+'</div>';
all('.print').forEach(el=>{el.style.backgroundImage='url("'+$(el.classList.contains('group')?'#portrait':'#photos').getAttribute('src')+'")'});
all('.run[aria-hidden] a').forEach(el=>el.tabIndex=-1);
let paused=reduced.matches;
function pause(){
 $('.ticker').classList.toggle('paused',paused);
 const text=paused?'Запустить строку':'Остановить строку';
 $('.pause').setAttribute('aria-label',text);$('.pause').title=text;
}
pause();if(paused&&$('.rail').getAnimations()[0])$('.rail').getAnimations()[0].currentTime=0;$('.pause').onclick=()=>{paused=!paused;pause()};
let touchStart=null,dragged=false;
const belt=$('.rail'),tapeBox=$('.tape');
tapeBox.addEventListener('pointerdown',e=>{dragged=false;if(e.pointerType==='mouse')return;const anim=belt.getAnimations()[0];if(!anim)return;touchStart={x:e.clientX,y:e.clientY,t:anim.currentTime,anim};});
tapeBox.addEventListener('pointermove',e=>{
 if(!touchStart)return;
 const dx=e.clientX-touchStart.x,dy=e.clientY-touchStart.y;
 if(!dragged&&(Math.abs(dx)<9||Math.abs(dx)<Math.abs(dy)))return;
 dragged=true;tapeBox.setPointerCapture(e.pointerId);const {anim,t}=touchStart;
 const dur=anim.effect.getTiming().duration,period=belt.scrollWidth/2;
 $('.ticker').classList.add('dragging');anim.currentTime=((t-dx*dur/period)%dur+dur)%dur;
});
function endDrag(){$('.ticker').classList.remove('dragging');touchStart=null}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
tapeBox.addEventListener('click',e=>{if(dragged&&e.detail){e.preventDefault();dragged=false}},true);
tapeBox.addEventListener('focusin',e=>{
 if(!e.target.matches('a:focus-visible'))return;
 const anim=belt.getAnimations()[0];if(!anim)return;
 const duration=anim.effect.getTiming().duration,period=belt.scrollWidth/2;
 const rect=e.target.getBoundingClientRect(),box=tapeBox.getBoundingClientRect();
 const delta=rect.left-box.left-9;
 if(rect.left<box.left||rect.right>box.right){anim.currentTime=Math.max(0,anim.currentTime+delta*duration/period);tapeBox.scrollLeft=0}
});
function animate(el,frames,duration=360){
 if(reduced.matches)return;
 el.getAnimations().forEach(a=>a.cancel());
 el.animate(frames,{duration,easing:'cubic-bezier(.22,.7,.22,1)'});
}
function reveal(el){animate(el,[{opacity:.12,transform:'translateX(15px)'},{opacity:1,transform:'translateX(0)'}],310)}
const people={
 1:['Анна','«Там смена до восьми. А садик до шести»','В соседнем городе Анне предложили зарплату выше. Но после смены она бы не успевала за дочкой в сад. Дома её выручает отец, а в выходные Анна сама помогает родителям.'],
 2:['Павел','«Я вернулся домой, а работа осталась прежней»','Когда в родном городе появился быстрый интернет, Павел договорился работать из дома и вернулся к семье. Он по-прежнему работает на компанию из другого города и местную работу пока не ищет.'],
 3:['Марина','«Если бы могла, я бы переехала»','Марина хочет жить поближе к сестре. Даже если продать квартиру в родном городе, этих денег не хватит на жильё рядом с ней. Поэтому на ближайшие три года её ответ тоже «останусь».']
};
const decisions={
 business:'<p class="decision-title">Кто сможет выйти на смену?</p><p>Завод собирается повысить зарплату, чтобы нанять людей. Анне предложили больше на другом предприятии, но с таким графиком она не успевала бы за дочкой в сад.</p><p>Завод может выяснить, скольким кандидатам мешает график, и для начала сдвинуть смену в одном цехе.</p>',
 town:'<p class="decision-title">Сколько мест понадобится в школах?</p><p>Город оценивает, сколько семей останется через три года. История Марины показывает, как легко ошибиться в прогнозе. Она планирует остаться, пока не может купить жильё рядом с сестрой.</p><p>Если спросить семьи с детьми, при каких условиях они переедут, город сможет рассчитать несколько вариантов нагрузки на школы.</p>'
};
let person='1',client='business',last='',teamId='0',frame=0;
const order=['about','method','forest','trees','together','value'];
const nextLabels=['Как мы работаем','К примеру','Разглядеть деревья','Сопоставить ответы','Что это даёт заказчику','Типовые проекты'];
function choice(attr,id){all('['+attr+']').forEach(el=>el.setAttribute('aria-pressed',String(el.getAttribute(attr)===id)))}
// Reserve the longest example on desktop. On mobile, the picture sits above the changing text.
function reserveText(el,alternatives){
 const live=document.createElement('div');
 live.setAttribute('aria-live','polite');
 el.removeAttribute('aria-live');
 el.append(live);
 for(const html of alternatives){
  const copy=document.createElement('div');
  copy.className='measure';copy.inert=true;copy.setAttribute('aria-hidden','true');
  copy.innerHTML=html;el.append(copy);
 }
 return live;
}
const storyMarkup=([,q,body])=>'<p class="quote">'+q+'</p><p>'+body+'</p>';
const accountText=reserveText($('#account'),Object.values(people).map(storyMarkup));
const decisionText=reserveText($('#decision'),Object.values(decisions));
function setPerson(n,transition=true){
 person=n;choice('data-person',n);accountText.innerHTML=storyMarkup(people[n]);
 if(transition)reveal(accountText);
}
function setClient(k,transition=true){
 client=k;$('#homeScene').dataset.clientView=k;
 choice('data-client',k);decisionText.innerHTML=decisions[k];
 if(transition)reveal(decisionText);
}
const mobileTitles={about:['О НАС'],method:['ЛЕС И','ДЕРЕВЬЯ'],forest:['ЛЕС'],trees:['ДЕРЕВЬЯ'],together:['ВМЕСТЕ'],value:['ДЛЯ ЗАКАЗЧИКА']};
function sceneArt(id){
 const home=$('#homeScene');home.dataset.pick=id==='trees'?person:id;
 if(home.dataset.chapter!==id){
  home.dataset.chapter=id;
  $('.mobile-title').innerHTML=mobileTitles[id].map(lettering).join('');
  if(!reduced.matches)animate($('.mobile-title'),[{opacity:0},{opacity:1}],290);
 }
 $('.art').setAttribute('aria-label',id==='together'?'Синий пунктир объединяет весь лес':id==='value'?'Выберите дома или фабрику на гравюре':'Лес и деревья');
 const intro=id==='about',tag=intro?'Наш подход':id==='method'?'К опросу':'Анна';
 $('.tag').innerHTML=tag+arrow;
 all('.art [data-person]').forEach(el=>{
  const n=el.dataset.person,desc=intro?'Как мы работаем':id==='method'?'Перейти к примеру':'История '+['','Анны','Павла','Марины'][+n];
  el.title=desc;el.setAttribute('aria-label',desc);
  if(id==='trees')el.setAttribute('aria-pressed',String(person===n));else el.removeAttribute('aria-pressed');
 });
}
function home(id){
 const index=order.indexOf(id),old=order.indexOf(last),dir=old>index?-1:1;
 const incoming=$('[data-pane="'+id+'"]'),outgoing=$('.slides .selected');
 const previousTop=outgoing.getBoundingClientRect().top,oldMove=$('.move').getBoundingClientRect();
 all('[data-pane]').forEach(p=>{p.getAnimations().forEach(a=>a.cancel());p.classList.toggle('selected',p===incoming);p.inert=p!==incoming;p.setAttribute('aria-hidden',String(p!==incoming))});
 $('.chapters').hidden=index===0;$('#homeScene').classList.toggle('intro',!index);
 all('.chapters a').forEach(a=>{let on=a.hash==='#'+id;a.classList.toggle('current',on);if(on)a.setAttribute('aria-current','step');else a.removeAttribute('aria-current')});
 $('.prev').hidden=index===0;$('.prev').href='#'+order[Math.max(0,index-1)];
 $('.next').href='#'+(order[index+1]||'projects');$('.next span').textContent=nextLabels[index];
 const side=$('.side-path');side.hidden=!['about','method'].includes(id);side.href=id==='about'?'#expeditions':'#fieldwork';side.textContent=id==='about'?'Экспедиции':'Этапы работы';
 sceneArt(id);
 if(incoming!==outgoing&&old>=0&&!reduced.matches){
  const settings={duration:535,easing:'cubic-bezier(.58,.05,.22,1)'};
  const dy=previousTop-outgoing.getBoundingClientRect().top;
  outgoing.animate([{visibility:'visible',transform:'translate(0,'+dy+'px)'},{visibility:'visible',transform:'translate('+(-dir*104)+'%,0)'}],settings);
  incoming.animate([{transform:'translateX('+(dir*104)+'%)'},{transform:'translateX(0)'}],settings);
  const move=$('.move');
  for(const el of [move,$('.chapters')])el.getAnimations().forEach(a=>a.cancel());
  const m=move.getBoundingClientRect();
  if(Math.abs(oldMove.top-m.top)>1)move.animate([{transform:'translateY('+(oldMove.top-m.top)+'px)'},{transform:'none'}],settings);
  if(!old)$('.chapters').animate([{opacity:0},{opacity:0,offset:.49},{opacity:1}],{duration:535});
 }
}
let displayMode='question', selectedProject=0, journalGroup='Все';
const two=n=>String(n).padStart(2,'0');
const compact=matchMedia('(max-width:760px)');
const lookup=(arr,key,prefix)=>arr.findIndex(x=>prefix+x.slug===key);
const link=(href,label,cls='under')=>'<a class="'+cls+'" href="#'+href+'">'+label+'</a>';
const actions=(...a)=>'<div class="pager">'+a.join('')+'</div>';
function slideIn(el){
 if(reduced.matches)return;
 el.getAnimations().forEach(a=>a.cancel());
 el.animate([{opacity:0,transform:'translateX(10%)'},{opacity:1,transform:'translateX(0)'}],{duration:380,easing:'cubic-bezier(.2,.72,.24,1)'});
}
function engraving(i){
 const index=[0,7,8].indexOf(i);
 if(index>=0)return '<div class="engraving landscape" aria-hidden="true" style="--row:'+index*50+'%"></div>';
 return '<div class="engraving" aria-hidden="true" style="--col:'+(i%3)*50+'%;--row:'+Math.floor(i/3)*50+'%"></div>';
}
function pairs(rows){return '<dl class="details">'+rows.map(([t,v])=>'<dt>'+t+'</dt><dd>'+v+'</dd>').join('')+'</dl>'}
function showMember(n){
 teamId=String(n);let full=teamId==='0';
 $('.plate').dataset.memberView=teamId;$('.faces').hidden=!full;$('.unzoom').hidden=full;$('.plate-foot button').hidden=full;
 $('.plate-foot span').textContent=full?'На снимке вымышленные люди':'Демонстрационный портрет '+two(n);
}
function directory(i){
 const full=i<0,box=$('#dossier');
 $('#teamScene').classList.toggle('individual',!full);$('.plate').hidden=!full;box.hidden=full;
 $('.roster').innerHTML=staff.map((p,n)=>'<a href="#team/'+p.slug+'" '+(n===i?'aria-current="page"':'')+'><span class="num">'+two(n+1)+'</span><span><b>'+p.name+'</b><em>'+p.role+'</em></span>'+arrow+'</a>').join('');
 showMember('0');
 if(full)return;
 const p=staff[i],next=staff[(i+1)%staff.length];
 const entries=(items,empty)=>items.length?items.map(item=>'<a class="under" href="'+item.url+'">'+item.label+'</a>').join('<br>'):empty;
 box.innerHTML='<div class="plate-head"><span>Антрополе &nbsp; / &nbsp; Команда</span><span>'+two(i+1)+' / 06</span></div><h2>'+p.name+'</h2><p class="role">'+p.role+'</p>'+
 pairs([['Биография',p.bio||'Краткая биография появится позже.'],['Экспедиции',entries(p.trips,'Список экспедиций пока не опубликован.')],['Публикации',entries(p.publications,'Список публикаций пока не опубликован.')]])+
 actions(link('team','Вся команда'),link('team/'+next.slug,'Далее · '+next.name));
 slideIn(box);
}
function projectList(i){
 choice('data-mode',displayMode);
 $('.contents').innerHTML=projects.map((p,n)=>'<a href="#projects/'+p.slug+'" '+(n===i?'aria-current="page"':'')+'>'+engraving(n)+'<span class="num">'+two(n+1)+'</span><span class="project-title">'+(displayMode==='name'?p.name:p.q)+'</span>'+arrow+'</a>').join('');
}
function catalog(key){
 const details=key.endsWith('/methods'),custom=key==='custom',index=lookup(projects,key.replace('/methods',''),'projects/');
 if(index>=0)selectedProject=index;
 const i=selectedProject,p=projects[i],base='projects/'+p.slug,box=$('#sheet');
 $('#catalogScene').classList.toggle('reading',key!=='projects');
 projectList(custom?-1:i);
 $('.own').toggleAttribute('data-current',custom);
 const head='<div class="plate-head"><span>Антрополе &nbsp; / &nbsp; Типовые проекты</span><span>'+two(i+1)+' / 09</span></div>';
 const next=projects[(i+1)%projects.length],prev=projects[(i+projects.length-1)%projects.length];
 const related={work:['hiring','Пример с наймом сотрудников'],city:['case','Пример с автобусным маршрутом'],survey:['forest','Пример опроса'],territory:['expeditions','О наших экспедициях']};
 const rel=related[p.slug];
 const fee='<div class="price"><span>Стоимость</span><b>'+p.price+'</b></div>';
 if(custom){
  box.innerHTML='<div class="plate-head"><span>Антрополе</span><span>Индивидуальный проект</span></div><div class="note-photo custom-photo"></div><h2>Нестандартные задачи — наш конёк</h2><p>Если ваш запрос не укладывается в типовые проекты, напишите нам. Мы проведём консультацию и предложим, как решить вашу задачу.</p>'+actions(link('contact','Обсудить задачу','primary'));
 }else if(details){
  box.innerHTML=head+'<h2>'+p.name+'</h2>'+pairs([['Задача',p.task+'.'],['Как собираем материал',p.field+'.'],['Как анализируем',p.analysis+'.'],['На какие подходы опираемся',p.lens+'.'],['Чем полезно заказчику',p.benefit+'.']])+fee+
   actions(link(base,'К описанию'),link('contact/'+p.slug,'Обсудить проект','primary'))+(rel?'<p class="related">'+link(...rel)+'</p>':'');
 }else{
  box.innerHTML=head+engraving(i)+'<h2>'+p.name+'</h2><p>'+p.lead+'</p>'+fee+
   actions(link(base+'/methods','Задача и методы','primary'),link('contact/'+p.slug,'Обсудить проект'));
 }
 if(!custom){
  box.insertAdjacentHTML('beforeend','<div class="project-turn"><a href="#projects/'+prev.slug+'" aria-label="Предыдущий проект">←</a><span>'+two(i+1)+' / '+two(projects.length)+'</span><a href="#projects/'+next.slug+'" aria-label="Следующий проект">→</a></div>');
 }
 slideIn(box);
}
const publications=[
 ['case','Почему пустует утренний автобус?','Как интервью меняют решение перевозчика','Исследования'],
 ['hiring','Кого не видно в списке кандидатов?','Что выяснилось в беседах с родителями','Исследования'],
 ['diary','День на другом берегу','Записи из экспедиции','Экспедиции'],
 ['report','Русский Север в четырёх кадрах','Фоторепортаж','Экспедиции'],
 ['expeditions','Зачем мы едем в поле','О традиции российских социологических экспедиций','Экспедиции'],
 ['podcasts','Подкасты об исследованиях','О работе в поле и открытиях исследователей','Подкасты']
];
function journal(){
 const groups=['Все','Исследования','Экспедиции','Подкасты'];
 $('#storybody').innerHTML='<div class="choices filters" role="group" aria-label="Материалы блога">'+groups.map(g=>'<button data-group="'+g+'" aria-pressed="'+(journalGroup===g)+'">'+g+'</button>').join('')+'</div>'+list(publications.filter(p=>journalGroup==='Все'||p[3]===journalGroup));
 $('#disclosure').textContent='Примеры проектов, дневник, фоторепортаж и изображения созданы для макета.';
 $('#storynav').innerHTML=link('team','Познакомиться с командой');
 photo(journalGroup==='Исследования'?2:journalGroup==='Экспедиции'?0:3,journalGroup==='Исследования'?'Остановка у посёлка':journalGroup==='Экспедиции'?'Вид с реки':'Полевой блокнот');
}
function tradition(){
 $('#storybody').innerHTML='<h2>Зачем мы едем в поле</h2>'+
 '<p>Нам близка традиция российских социологических экспедиций Симона Кордонского и Юрия Плюснина. Вместе с коллегами они ездили по малым городам и сёлам и изучали, как люди зарабатывают на жизнь, ведут хозяйство и решают общие дела.</p>'+
 '<h3>Что можно увидеть на месте</h3><p>Представьте посёлок, из которого каждый день ходит автобус в райцентр. Судя по расписанию, добраться до врача просто. Но стоит проехать этот путь вместе с жителями, и выясняется, что обратный автобус уходит раньше, чем заканчивается приём.</p>'+
 '<p>Поэтому в «Антрополе» мы просим людей показать свои обычные маршруты, вспоминаем вместе с ними конкретные случаи и сопоставляем рассказы с тем, что видим сами. Иногда одной такой подробности достаточно, чтобы у заказчика появился новый вариант решения.</p>'+
 '<details class="reading"><summary>Подробнее об этой традиции</summary><p>В статье «Российская провинция и ее обитатели» Симон Кордонский, Юрий Плюснин и их соавторы описали результаты поездок по России в 2006–2010 годах.</p><p><a class="under" target="_blank" rel="noopener noreferrer" href="https://mirros.hse.ru/ru/article/view/5069">Статья в журнале «Мир России»</a></p><p><a class="under" target="_blank" rel="noopener noreferrer" href="https://fp7.hse.ru/news/edu/24626034.html">Юрий Плюснин о начале экспедиций</a></p></details>';
 $('#storynav').innerHTML=link('diary','Полевой дневник')+link('report','Фоторепортаж')+link('method','Как мы работаем');
 $('#disclosure').textContent='Ситуация с автобусом приведена для примера. Изображение создано для макета.';
}
function podcasts(){
 $('#storybody').innerHTML='<h2>Как рождается исследование</h2><p>Здесь будут разговоры с исследователями о поездках, встречах и наблюдениях, которые меняют первоначальный вопрос.</p><p>Выпусков пока нет. О том, как проходит день в поле, можно прочитать в дневнике.</p>';
 $('#storynav').innerHTML=link('diary','Полевой дневник')+link('journal','Все материалы');
 $('#disclosure').textContent='Иллюстрация к макету.';
}
function fieldwork(){
 $('#storybody').innerHTML='<h2>От вопроса до решения</h2>'+pairs([
 ['Что предстоит решить','Обсуждаем с заказчиком, между какими вариантами он выбирает, что уже известно и какие сведения могут изменить решение.'],
 ['С кем поговорить','Ищем людей с разным опытом. Если вопрос касается ухода клиентов, важно услышать и тех, кто уже перестал пользоваться услугой.'],
 ['Что проверить на месте','Наблюдаем, как люди действуют в привычной обстановке. Записываем конкретные случаи и сопоставляем разные объяснения.'],
 ['Как оценить масштаб','Когда нужно узнать, насколько часто встречается обнаруженная ситуация, обращаемся к статистике или проводим опрос.'],
 ['Что получает заказчик','Показываем, на каких наблюдениях основаны выводы, для каких групп они важны, какие решения стоит проверить и какие вопросы остаются открытыми.']]);
 $('#storynav').innerHTML=link('projects','Типовые проекты')+link('expeditions','О наших экспедициях')+link('method','Лес и деревья');
 $('#disclosure').textContent='Иллюстрация к макету.';
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.dataset.mode){displayMode=b.dataset.mode;projectList(last==='custom'?-1:selectedProject);reveal($('.contents'))}
 if(b.dataset.group){journalGroup=b.dataset.group;journal();$('.filters [aria-pressed=true]').focus({preventScroll:true});reveal($('#storybody .index'))}
});

const stories={
 expeditions:['ЭКСПЕДИЦИИ','О нас / Исследовательская традиция','',0,'Северная река'],
 fieldwork:['В ПОЛЕ','Как мы работаем','',1,'Беседа с жительницей'],
 podcasts:['ПОДКАСТЫ','Блог / Разговоры об исследованиях','',3,'Полевые записи'],
 hiring:['НАБОР В СМЕНУ','Для бизнеса · условный пример','Кого не видно в списке кандидатов',1,'Разговор с жительницей города'],
 case:['ПУСТОЙ АВТОБУС','Разбор исследования · условный пример','Как один рейс меняет весь маршрут',2,'Остановка у посёлка'],
 diary:['ДНЕВНИК','Записи из экспедиции','День на другом берегу',3,'Полевой блокнот'],
 report:['СЕВЕР В КАДРЕ','Фоторепортаж','Один день в экспедиции',0,''],

 journal:['БЛОГ','Из полевого архива','Исследования, заметки и фоторепортажи',3,'Вечерние записи']
};
const captions=[
 ['Переправа','Утром мы смотрим на посёлок с воды. Отсюда хорошо видно, как близко друг к другу стоят дома по обе стороны реки. Сколько времени занимает дорога между ними, с этого берега не угадаешь.'],
 ['Разговор на кухне','Просим хозяйку вспомнить последнюю поездку в районный центр. Она начинает с того, кому накануне звонила и с кем договаривалась ехать обратно.'],
 ['На остановке','Сверяем расписание с рассказами жителей. На бумаге утренний рейс выглядит удобным. Чтобы понять, кому он подходит, нужно выяснить, как люди возвращаются домой.'],
 ['После полевого дня','За вечерним чаем наносим на карту места, которые сегодня упоминали жители. На завтра оставляем вопрос о тех, кого мы не встретили на остановке.']
];
const paragraphs={
 hiring:[
 ['Задача','Предприятие открывает новую смену. На вакансии мало откликов. Руководитель хочет понять, поможет ли прибавка к зарплате.'],
 ['В поле','Мы поговорили и с теми, кто даже не подал заявку. Несколько родителей показали нам свой вечерний маршрут. От проходной до детского сада полчаса, а смена заканчивается за десять минут до закрытия сада.'],
 ['Что получил заказчик','Мы предложили два варианта расписания и рассчитали вместе с родителями, при каком из них они успевали бы за детьми. Теперь предприятие может проверить спрос на раннюю смену и сравнить, сколько человек действительно выйдет на работу при каждом графике.']
 ],
 case:[
 ['Задача','Перевозчик собирался отменить утренний рейс. Пассажиров было мало, хотя в опросе жители регулярно жаловались на нехватку транспорта.'],
 ['В поле','Мы проехали по маршруту и попросили жителей вспомнить свои последние поездки. Выяснилось, что на утреннем автобусе удобно добираться до поликлиники, но обратный уходит раньше, чем заканчивается приём. Поэтому люди сразу договариваются с соседями и едут на машине в обе стороны.'],
 ['Решение','Вместе с перевозчиком сдвинули обратный рейс на час. В этом условном примере за четыре недели среднее число пассажиров утреннего рейса выросло с 8 до 15. Прежде чем закрепить расписание, стоит проверить, сохраняется ли рост и кому стало менее удобно.']
 ],
 diary:[
 ['08:10 · У причала','На карте до соседнего посёлка меньше километра. Спрашиваем, далеко ли до него. «Это смотря в какой день», — отвечает мужчина на причале. Записываю фразу на полях.'],
 ['13:40 · Разговор за чаем','За обедом хозяйка объясняет, кто по каким дням ходит через реку на лодке, кому можно позвонить и в какую погоду проще сразу ехать в объезд. Рядом с картой в блокноте постепенно появляется расписание.'],
 ['20:15 · Вечерние записи','Меняем завтрашний вопрос. Спросим, как человек в последний раз добирался на другой берег, сколько ждал, с кем договаривался. И когда в последний раз ему пришлось отменить поездку.']
 ]
};
function list(items){return '<div class="index">'+items.map(([id,n,t],j)=>'<a href="#'+id+'"><span class="num">0'+(j+1)+'</span><span><b>'+n+'</b><em>'+t+'</em></span>'+arrow+'</a>').join('')+'</div>'}
function photo(n,caption,no=''){
 const im=$('#photos');im.style.setProperty('--px',n%2?'-50.35%':'-.15%');im.style.setProperty('--py',n>1?'-55.8%':'-5.7%');im.alt=caption;
 $('#caption').textContent=caption;$('#photo-index').textContent=no;$('#plate-no').textContent='ЛИСТ 0'+(n+1);
}
function report(n){
 frame=(n+4)%4;const [label,body]=captions[frame];photo(frame,label,'0'+(frame+1)+' / 04');
 $('#storybody').innerHTML='<h2>'+label+'</h2><p>'+body+'</p>';reveal($('#storybody'));
}
function archive(id){
 const [heading,category,sub,im,cap]=stories[id];$('#archiveScene').dataset.article=id;
 $('#category').textContent=category;title($('#archiveTitle'),heading);$('#archiveTitle').classList.toggle('long',heading.length>9);
 $('#photo-head').textContent='АНТРОПОЛЕ / ПОЛЕВОЙ АРХИВ';
 const body=$('#storybody'),pager=$('#storynav');
 photo(im,cap);$('#disclosure').textContent='Демонстрационный материал. Сюжет и иллюстрации созданы для макета.';
 pager.innerHTML='<a class="under" href="#journal">← Все материалы</a>';
 if(id==='expeditions')tradition();
 else if(id==='podcasts')podcasts();
 else if(id==='fieldwork')fieldwork();
 else if(id==='report'){
  report(0);pager.innerHTML='<button class="under" data-frame="-1">← Назад</button><button class="under" data-frame="1">Следующий кадр →</button><a class="under" href="#journal">Все материалы</a>';
 }else if(id==='case'||id==='hiring'||id==='diary'){
  $('#disclosure').textContent=id!=='diary'?'Вымышленный пример оформления проекта. Все цифры условны.':'Образец полевой заметки. События и персонажи вымышлены.';
  body.innerHTML='<h2>'+sub+'</h2>'+paragraphs[id].map(([l,p])=>'<p><b>'+l+'.</b> '+p+'</p>').join('');
  pager.innerHTML+='<a class="under" href="#'+(id!=='diary'?'method':'report')+'">'+(id!=='diary'?'Наш подход':'Фоторепортаж')+' →</a>';
  if(id!=='diary')pager.innerHTML+=link(id==='hiring'?'projects/work':'projects/city','Похожий проект');
 }else if(id==='journal')journal();
}
function menu(open){$('#nav').classList.toggle('show',open);$('.menu').setAttribute('aria-expanded',String(open))}
$('.menu').onclick=()=>menu(!$('#nav').classList.contains('show'));
let projectScroll=0;
function route(){
 let key=location.hash.slice(1);
 const staffIndex=lookup(staff,key,'team/'),contactIndex=lookup(projects,key,'contact/'),prIndex=lookup(projects,key.replace(/\/methods$/,''),'projects/');
 let scene='archiveScene',active='journal';
 if(staffIndex>=0||key==='team'){scene='teamScene';active='team'}
 else if(key==='projects'||key==='custom'||prIndex>=0){scene='catalogScene';active='projects'}
 else if(key==='contact'||contactIndex>=0){scene='contactScene';active='contact'}
 else if(Object.hasOwn(stories,key)){active=key==='expeditions'?'about':key==='fieldwork'?'method':'journal'}
 else{if(!order.includes(key))key='about';scene='homeScene';active=key==='about'?'about':'method'}
 const was=$('main>section:not([hidden])'),current=$('#'+scene);
 if(last==='projects'&&scene==='catalogScene'&&key!=='projects')projectScroll=window.scrollY;
 all('main>section').forEach(el=>el.hidden=el!==current);
 if(scene==='homeScene')home(key);
 else if(scene==='teamScene')directory(staffIndex);
 else if(scene==='catalogScene')catalog(key);
 else if(scene==='archiveScene')archive(key);
 else $('#enquiry').textContent=contactIndex<0?'Обсудить исследование':projects[contactIndex].name;
 if(was!==current)reveal(current);
 all('nav#nav a').forEach(a=>{let on=a.hash==='#'+active;a.classList.toggle('current',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 menu(false);
 let heading=scene==='homeScene'?$('.selected h1'):current.querySelector('h1');
 if(staffIndex>=0)heading=$('#dossier h2');
 if(scene==='catalogScene'&&key!=='projects')heading=$('#sheet h2');
 const label=(heading.querySelector('.sr')||heading).textContent;
 document.title=label+' — Антрополе';$('#announce').textContent=label;
 if(last){
  heading.tabIndex=-1;heading.focus({preventScroll:true});
  const sameSeries=scene==='homeScene'&&order.indexOf(last)>0&&order.indexOf(key)>0;
  const keepPanel=was===current&&!compact.matches&&['catalogScene','teamScene'].includes(scene);
  const returning=compact.matches&&key==='projects'&&(last==='custom'||last.startsWith('projects/'));
  if(returning){
   window.scrollTo(0,projectScroll);
   const item=last==='custom'?$('.own'):$('.contents a[aria-current]');
   item?.focus({preventScroll:true});
   const r=item?.getBoundingClientRect();
   if(r&&(r.bottom<0||r.top>innerHeight))item.scrollIntoView({block:'center'});
  }else if(sameSeries&&compact.matches){
   // Keep the forest still while its crown is visible. On short screens bring
   // the chapter links back if the reader scrolled past them to continue.
   const y=$('.chapters').getBoundingClientRect().top;
   if(y<0)window.scrollBy(0,y);
  }else if(!sameSeries&&!keepPanel)window.scrollTo(0,0);
 }
 last=key;
}
function go(k){if(location.hash==='#'+k)route();else location.hash=k}
window.addEventListener('hashchange',route);
document.addEventListener('click',e=>{
 const el=e.target.closest('button,a');if(!el)return;
 if(el.matches('a')&&el.hash===location.hash){menu(false);if(el.hash==='#team')showMember(0);window.scrollTo(0,0)}
 if(el.dataset.person){
  if(el.closest('.art')&&['about','method'].includes(last)){go(last==='about'?'method':'forest');return}
  setPerson(el.dataset.person);if(last!=='trees')go('trees');else sceneArt(last);
  if(innerWidth<=760&&el.closest('.art')&&$('.people').getBoundingClientRect().top<0)window.scrollTo(0,0)
 }
 if(el.dataset.client)setClient(el.dataset.client);
 if(el.dataset.member!==undefined){
  showMember(el.dataset.member);$('#announce').textContent=teamId==='0'?'Общий снимок':'Демонстрационный портрет '+teamId;
  (teamId==='0'?$('.faces button'):$('.unzoom')).focus({preventScroll:true});
  if(innerWidth<=760&&$('.portrait-frame').getBoundingClientRect().top<0)window.scrollTo(0,0)
 }
 if(el.dataset.frame)report(frame+Number(el.dataset.frame));
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  if($('#nav').classList.contains('show'))menu(false);
  else if(last==='team'&&teamId!=='0')showMember(0);
  else if(last.startsWith('team/'))go('team');
  else if(last.endsWith('/methods'))go(last.replace('/methods',''));
  else if(last.startsWith('projects/')||last==='custom')go('projects');
  else if(order.indexOf(last)>0)go(order[order.indexOf(last)-1]);
  else if(last!=='about')go('about');
 }
 if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
 const d=e.key==='ArrowRight'?1:-1,choices=e.target.closest('.choices');
 if(choices){e.preventDefault();const bs=[...choices.querySelectorAll('button')],b=bs[(bs.indexOf(e.target)+d+bs.length)%bs.length];b.focus();b.click();return}
 if(last==='report'){report(frame+d);e.preventDefault()}
 else if(last.startsWith('team/')){go('team/'+staff[(lookup(staff,last,'team/')+d+staff.length)%staff.length].slug);e.preventDefault()}
 else if(last==='projects'||last.startsWith('projects/')){go('projects/'+projects[(selectedProject+d+projects.length)%projects.length].slug);e.preventDefault()}
 else if(last==='team'){showMember((+teamId+d+4)%4);e.preventDefault()}
 else if(order.includes(last)&&order[order.indexOf(last)+d]){e.preventDefault();go(order[order.indexOf(last)+d])}
});
let start=null;
$('main').addEventListener('touchstart',e=>{start=e.touches.length===1?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
$('main').addEventListener('touchend',e=>{
 if(!start)return;const x=e.changedTouches[0].clientX-start[0],y=e.changedTouches[0].clientY-start[1];start=null;
 if(Math.abs(x)<65||Math.abs(x)<Math.abs(y)*1.8)return;
 const d=x<0?1:-1;
 if(last.startsWith('projects/'))go('projects/'+projects[(selectedProject+d+projects.length)%projects.length].slug);else if(last.startsWith('team/'))go('team/'+staff[(lookup(staff,last,'team/')+d+staff.length)%staff.length].slug);else if(last==='team')showMember((+teamId+d+4)%4);else if(last==='report')report(frame+d);else if(order.includes(last)&&order[order.indexOf(last)+d])go(order[order.indexOf(last)+d]);
},{passive:true});
setPerson('1',false);setClient('business',false);route();
