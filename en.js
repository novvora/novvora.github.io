const $=s=>document.querySelector(s), nav=$('nav'),menu=$('#menu'),modal=$('dialog'),media=$('#media');
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function active(){
 let current;
 for(const a of nav.children)if(a.getAttribute("href").startsWith("#") && $(a.hash)?.getBoundingClientRect().top<140)current=a;
 for(const a of nav.children)a.classList.toggle('active',a===current)
}
active();addEventListener('scroll',active,{passive:true});
function openBox(title){$('#title').textContent=title;modal.showModal()}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{media.querySelector('video')?.pause();media.replaceChildren();$('.reels').hidden=true};
document.querySelectorAll('[data-film]').forEach(el=>el.onclick=()=>{
 const file=el.dataset.film,v=document.createElement('video');
 v.controls=true;v.playsInline=true;v.poster=file+'.jpg';v.src=file+'.mp4';
 v.onerror=()=>{const a=document.createElement('a');a.href=file+'.mp4';a.textContent='Open video ↗';media.append(a)};
 media.replaceChildren(v);openBox(file==='intro'?'Gavbazi book trailer · Persian':'Gavbazi reader walkthrough · Silent');v.play().catch(()=>{})
});
if($("#gallery"))$("#gallery").onclick=$("#show").onclick=()=>{
 $('.reels').hidden=false;
 openBox('My Therapist · Watch on Instagram')
};
document.querySelectorAll('.enlarge,.caseLogo,a[href="brand.png"]').forEach(el=>el.onclick=e=>{
 e.preventDefault();const pic=new Image();pic.src="brand.png";pic.alt="NOVORA logo";pic.style='display:block;max-width:100%;max-height:72vh;margin:auto';media.replaceChildren(pic);openBox("NOVORA")
})

const toggleServices=$('#serviceToggle'), list=$('#serviceList');
if(list){
 function reveal(open){
  list.hidden=!open;
  toggleServices.setAttribute('aria-expanded',String(open));
 }
 toggleServices.onclick=()=>reveal(list.hidden);
 toggleServices.onkeydown=e=>{
  if(e.key==='ArrowDown'){e.preventDefault();reveal(true);list.firstElementChild.focus()}
 };
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!list.hidden){reveal(false);toggleServices.focus()}
 });
 document.addEventListener('click',e=>{
  if(!toggleServices.contains(e.target))reveal(false)
 });
 document.addEventListener('focusin',e=>{
  if(!e.target.closest('.chooser'))reveal(false)
 });
 list.onclick=e=>{
  const a=e.target.closest('a');
  if(a?.hash){
   e.preventDefault();
   const target=$(a.hash);
   target.open=true;
   target.querySelector('summary').focus({preventScroll:true});
   target.scrollIntoView({block:'start'})
  }
 };
}

// All answers stay in this tab. Only the explicit WhatsApp action opens a message.
const sectors=['Restaurant or café','Retail or product brand','Salon or clinic','School or gym','Real estate or services','Company or startup','Arts and media','Other / personal project'];
const goals=[
 ['I need a name or identity','Brand identity',[
 ['I need a name','Brand naming and logo design','Compare names for pronunciation and audience fit. Then design a mark and color palette for the strongest choice.'],
 ['I have a name and need a logo','Custom logo design','Start with a full logo and a simplified mark for small screens.'],
 ['My brand needs a refresh','Visual identity refresh','Review your existing materials and identify the features customers already recognize.']]],
 ['I need a website or app','Digital products',[
 ["Improve visibility in Google Search", "Search engine optimization (SEO)", "Check indexing and mobile performance, then match service pages to customer searches and track clicks in Search Console."],
 ['Showcase services and attract clients','Service website','Give each service a clear description, a relevant project and a direct contact option.'],
 ['Sell products and manage orders','Online store','Connect product selection, checkout and order tracking in one flow.'],
 ['Offer a member portal','Custom web app','Bring the tasks members repeat most often into one browser dashboard.'],
 ['Work offline on a phone','Android app','Decide what stays on the device and when it should sync.']]],
 ['I need video or social content','Content production',[
 ['Introduce a product or business','AI promotional video','Choose one selling point and approve a sample frame before production.'],
 ['Make educational or promotional reels','Reels and covers','Open with a real audience question and write a vertical video script with captions.'],
 ['Tell a story or promote music','Short film or music video','Set the mood with key frames and time the edits to your soundtrack.'],
 ['Publish consistently','Content planning','Map topics and formats to a calendar for each channel.']]],
 ['I want to reduce repetitive tasks','Automation',[
 ['Answer customer questions','AI assistant','Use approved sources for common answers and pass complex questions to your team.'],
 ['Manage appointments','Online booking','Show availability and let customers book or reschedule in one calendar.'],
 ['Follow up on orders and inquiries','Customer management and automation','Give each inquiry a status, an owner and a follow-up date.']]],
 ['I need clearer reports','Analytics',[
 ['Track sales and revenue','Sales dashboard','Compare revenue and order volumes by product and period.'],
 ['Measure advertising results','Campaign analytics','Compare traffic and qualified inquiries by channel.'],
 ['Bring scattered reports together','Management reporting','List your data sources and agree on shared metrics for consistent reporting.']]]
];
const examples=['a menu, table reservations or a new dish','a product launch, online orders or sales reports','appointment booking or a service profile','registration, class schedules or tutorials','listings or viewing requests','brand identity, a launch or team reports','a music video, reels or a portfolio','naming, a prototype or a pitch'];
let stage=0,answers=[],draft='',deadline='';
const questions=['What field are you in?','What is your priority?','What would help most?'];
const times=['Not sure yet','Within two weeks','Within a month','More than a month from now'];
function draw(){
 const result=stage===3;
 $('#title').textContent=result?'Our recommendation':'Service finder · '+['1','2','3'][stage]+' of 3';
 const path=goals[answers[1]], choice=path?.[2][answers[2]];
 const bar='<div class="progress" aria-hidden="true">'+[0,1,2].map(n=>'<i class="'+(n<=stage?'done':'')+'"></i>').join('')+'</div>';
 const back='<button class="backStep">← Back</button>';
 if(!result){
  const labels=stage===0?sectors:stage===1?goals.map(g=>g[0]):path[2].map(c=>c[0]);
  const hint=stage===0?'Choose an answer to continue.':stage===1?'For example, '+examples[answers[0]]+'. Choose the closest match.':sectors[answers[0]]+' · '+path[1];
  media.innerHTML=bar+'<h2 tabindex="-1">'+questions[stage]+'</h2><p>'+hint+'</p><div class="options">'+labels.map((t,i)=>'<button aria-pressed="'+(answers[stage]===i)+'">'+t+'</button>').join('')+'</div>'+(stage?back:'');
  media.querySelectorAll('.options button').forEach((b,i)=>b.onclick=()=>{
   if(answers[stage]!==i){answers.length=stage;answers.push(i);draft=''}
   stage++;draw()
  });
 }else{
  media.innerHTML=bar+`<h2 tabindex="-1">${choice[1]}</h2><p class="answer">${choice[2]}</p>
  <label>Preferred timeline (optional)<select>${times.map(t=>'<option>'+t+'</option>').join('')}</select></label>
  <div class="row"><label for="brief">Your message</label><button id="copyText">Copy text</button></div>
  <textarea id="brief" maxlength="900" aria-describedby="instructions"></textarea>
  <p role="status" id="copyState"></p>
  <p class="note" id="instructions">Edit your message if you like. Open WhatsApp or email, then press Send. If the draft is missing, use Copy text and paste it into the app.</p>
  <div class="send"><a class="primary pill" id="wa" target="_blank" rel="noopener noreferrer">WhatsApp ↗</a><a class="pill" id="mail">Email ↗</a></div>
  <div class="row">${back}<button class="restart">Start over</button></div>`;
  const box=$('#brief'),select=$('.advisor select'),wa=$('#wa'),mail=$('#mail'),copy=$('#copyText'),status=$('#copyState');
  const prefix='Timeline: ';
  select.value=deadline||times[0];
  function sync(){
   draft=box.value;
   status.textContent='';
   copy.disabled=!draft.trim();
   if(copy.disabled){
    wa.removeAttribute('href');mail.removeAttribute('href');
    status.textContent='Write a message to continue.';
    return
   }
   const body=encodeURIComponent(draft);
   wa.href='https://wa.me/31684223111?text='+body;
   mail.href='mailto:3pi@live.com?subject='+encodeURIComponent('Project inquiry about '+choice[1])+'&body='+body;
  }
  function updateTime(){
   deadline=select.value;
   const lines=box.value.split('\n');
   const idx=lines.findIndex(line=>line.startsWith(prefix));
   const line=prefix+deadline;
   if(idx>=0)lines[idx]=line;
   else if(box.value.trim())lines.push(line);
   box.value=lines.join('\n');
   sync();
   box.scrollTop=box.scrollHeight;
  }
  if(draft){box.value=draft;sync()}
  else{
   box.value=['Hi NOVORA, could we discuss '+choice[1]+' for my project?','My field: '+sectors[answers[0]],'My priority: '+choice[0]].join('\n');
   updateTime()
  }
  box.oninput=sync;
  select.onchange=updateTime;
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(box.value);
    status.textContent='Copied. Paste the text into your chat or email.';
   }catch{
    box.focus();box.select();box.setSelectionRange(0,box.value.length);
    status.textContent='Message selected. Choose Copy on your device, then paste it into your message.';
   }
  };
  $('.restart').onclick=start;
 }
 if(stage)$('.backStep').onclick=()=>{stage--;draw()};
 modal.scrollTop=0;
 media.querySelector('h2').focus({preventScroll:true});
}
function start(){
 stage=0;answers=[];draft='';deadline='';
 modal.classList.add('advisor');
 if(!modal.open)openBox('Service finder');
 draw()
}
modal.addEventListener('close',()=>{modal.classList.remove('advisor');answers=[];draft='';deadline=''});
document.querySelectorAll('.advisorStart').forEach(b=>b.onclick=start);
