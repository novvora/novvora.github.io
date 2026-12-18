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
 v.onerror=()=>{const a=document.createElement('a');a.href=file+'.mp4';a.textContent='باز کردن فایل ویدیو ↖';media.append(a)};
 media.replaceChildren(v);openBox(file==='intro'?'تیزر معرفی هنر گاوبازی':'راهنمای کتابخوان هنر گاوبازی · بدون صدا');v.play().catch(()=>{})
});
if($("#gallery"))$("#gallery").onclick=$("#show").onclick=()=>{
 $('.reels').hidden=false;
 openBox('تراپیست من · پخش در اینستاگرام')
};
document.querySelectorAll('.enlarge,.caseLogo,a[href="brand.png"]').forEach(el=>el.onclick=e=>{
 e.preventDefault();const pic=new Image();pic.src="brand.png";pic.alt="لوگوی نوورا";pic.style='display:block;max-width:100%;max-height:72vh;margin:auto';media.replaceChildren(pic);openBox("نوورا")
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
const sectors=['رستوران و کافه','فروشگاه و برند محصول','سالن زیبایی یا مطب','آموزشگاه و باشگاه','املاک و خدمات','شرکت و استارتاپ','هنر و تولید محتوا','سایر / ایده‌ی شخصی'];
const goals=[
 ['نام و هویت برند می‌خواهم','طراحی هویت برند',[
 ['هنوز نام ندارم','نام‌گذاری و طراحی لوگو','ابتدا چند نام را از نظر تلفظ و تناسب با مخاطب مقایسه کنیم. بعد نشان و رنگ‌های نام منتخب را طراحی کنیم.'],
 ['نام دارم و لوگو می‌خواهم','طراحی لوگوی اختصاصی','از یک نشان اصلی و نسخه‌ی ساده‌ی آن برای اندازه‌های کوچک شروع کنیم.'],
 ['برندم نیاز به بازطراحی دارد','بازطراحی هویت بصری','اول نمونه‌های فعلی را بررسی کنیم و ببینیم کدام بخش‌ها برای مخاطب آشناست و بهتر است حفظ شود.']]],
 ['سایت یا اپ می‌خواهم','توسعه‌ی محصول',[
 ["بهبود حضور سایت در گوگل", "سئو و بهینه‌سازی سایت", "ابتدا ایندکس و سرعت موبایل را بررسی کنیم، سپس صفحات خدمات را بر اساس جست‌وجوی مشتریان بهبود دهیم و کلیک‌ها را در سرچ کنسول بسنجیم."],
 ['معرفی خدمات و جذب مشتری','وب‌سایت معرفی خدمات','برای هر خدمت یک مسیر کوتاه از معرفی و نمونه‌کار تا درخواست مشاوره طراحی کنیم.'],
 ['فروش و ثبت سفارش','فروشگاه و مدیریت سفارش','انتخاب محصول، ثبت سفارش و پیگیری وضعیت را در یک مسیر قرار دهیم.'],
 ['پنل آنلاین برای اعضا','وب‌اپلیکیشن اختصاصی','ابتدا کارهای پرتکرار اعضا را در یک پنل قابل استفاده با مرورگر جمع کنیم.'],
 ['کار با گوشی بدون اینترنت','اپلیکیشن اندروید','ابتدا مشخص کنیم کدام اطلاعات باید روی گوشی ذخیره شوند و چه زمانی به‌روز شوند.']]],
 ['ویدیو یا محتوای تبلیغاتی می‌خواهم','تولید محتوا',[
 ['معرفی محصول یا کسب‌وکار','تیزر تبلیغاتی با هوش مصنوعی','یک ویژگی اصلی را انتخاب کنیم و پیش از ساخت ویدیو، یک قاب نمونه را با هویت برند تطبیق دهیم.'],
 ['ریلز آموزشی یا تبلیغاتی','تولید ریلز و کاور','با یک سؤال واقعی مخاطب شروع کنیم و برای ویدیوی عمودی، سناریو و زیرنویس آماده کنیم.'],
 ['داستان، موسیقی یا مناسبت','ویدیوی داستانی یا هنری','حال‌وهوای اثر را با چند قاب کلیدی مشخص کنیم و حرکت و تدوین را با ریتم صدا هماهنگ کنیم.'],
 ['برنامه‌ی منظم انتشار','برنامه‌ریزی محتوای دیجیتال','موضوع‌ها و قالب‌های محتوا را بر اساس هدف هر کانال در یک تقویم انتشار قرار دهیم.']]],
 ['می‌خواهم کارهای تکراری کمتر شوند','اتوماسیون',[
 ['پاسخ به پرسش‌های مشتریان','دستیار هوشمند','پاسخ‌ها را از منابع تأییدشده‌ی شما آماده کنیم و موارد پیچیده را به تیم ارجاع دهیم.'],
 ['رزرو و نوبت‌دهی','سامانه‌ی رزرو آنلاین','ظرفیت‌ها و زمان‌های آزاد را در یک تقویم نمایش دهیم و ثبت و تغییر نوبت را ساده کنیم.'],
 ['پیگیری مشتری و سفارش','مدیریت مشتریان و اتوماسیون','برای هر درخواست، وضعیت، مسئول و زمان پیگیری بعدی را مشخص کنیم.']]],
 ['گزارش دقیق‌تری از عملکرد می‌خواهم','تحلیل داده',[
 ['بررسی فروش و درآمد','داشبورد فروش','فروش را به تفکیک دوره، محصول و تعداد سفارش‌ها مقایسه کنیم.'],
 ['سنجش تبلیغات','تحلیل کمپین‌ها','برای هر کانال، بازدیدها و تعداد درخواست‌های مرتبط را کنار هم قرار دهیم.'],
 ['پراکندگی فایل‌ها و گزارش‌ها','یکپارچه‌سازی گزارش‌های مدیریتی','منابع موجود را فهرست و معیارهای مشترک را مشخص کنیم تا گزارش دوره‌ای قابل مقایسه باشد.']]]
];
const examples=['منوی آنلاین، رزرو میز یا معرفی یک غذای تازه','معرفی محصول، سفارش اینترنتی یا بررسی فروش','مدیریت نوبت‌ها یا معرفی خدمات','ثبت‌نام، برنامه‌ی کلاس یا محتوای آموزشی','معرفی فایل‌ها و خدمات یا پیگیری درخواست بازدید','هویت برند، معرفی محصول یا گزارش عملکرد تیم','موزیک‌ویدیو، ریلز یا نمایش نمونه‌کارها','انتخاب نام، ساخت محصول یا معرفی ایده'];
let stage=0,answers=[],draft='',deadline='';
const questions=['در چه حوزه‌ای فعالیت می‌کنید؟','اولویت فعلی شما چیست؟','کدام نیاز برایتان مهم‌تر است؟'];
const times=['هنوز مشخص نیست','در دو هفته‌ی آینده','تا یک ماه آینده','بیش از یک ماه دیگر'];
function draw(){
 const result=stage===3;
 $('#title').textContent=result?'پیشنهاد نوورا':'مشاور انتخاب خدمات · '+['۱','۲','۳'][stage]+' از ۳';
 const path=goals[answers[1]], choice=path?.[2][answers[2]];
 const bar='<div class="progress" aria-hidden="true">'+[0,1,2].map(n=>'<i class="'+(n<=stage?'done':'')+'"></i>').join('')+'</div>';
 const back='<button class="backStep">→ سؤال قبلی</button>';
 if(!result){
  const labels=stage===0?sectors:stage===1?goals.map(g=>g[0]):path[2].map(c=>c[0]);
  const hint=stage===0?'با انتخاب هر پاسخ، سؤال بعدی را می‌بینید.':stage===1?'مثلاً '+examples[answers[0]]+'؛ نزدیک‌ترین گزینه را انتخاب کنید.':sectors[answers[0]]+' · '+path[1];
  media.innerHTML=bar+'<h2 tabindex="-1">'+questions[stage]+'</h2><p>'+hint+'</p><div class="options">'+labels.map((t,i)=>'<button aria-pressed="'+(answers[stage]===i)+'">'+t+'</button>').join('')+'</div>'+(stage?back:'');
  media.querySelectorAll('.options button').forEach((b,i)=>b.onclick=()=>{
   if(answers[stage]!==i){answers.length=stage;answers.push(i);draft=''}
   stage++;draw()
  });
 }else{
  media.innerHTML=bar+`<h2 tabindex="-1">${choice[1]}</h2><p class="answer">${choice[2]}</p>
  <label>زمان مدنظر (اختیاری)<select>${times.map(t=>'<option>'+t+'</option>').join('')}</select></label>
  <div class="row"><label for="brief">متن پیام شما</label><button id="copyText">کپی متن</button></div>
  <textarea id="brief" maxlength="900" aria-describedby="instructions"></textarea>
  <p role="status" id="copyState"></p>
  <p class="note" id="instructions">متن را می‌توانید ویرایش کنید. با انتخاب واتس‌اپ یا ایمیل، متن آماده باز می‌شود و فقط کافی است «ارسال» را بزنید. اگر متن منتقل نشد، از «کپی متن» استفاده کنید.</p>
  <div class="send"><a class="primary pill" id="wa" target="_blank" rel="noopener noreferrer">واتس‌اپ ↖</a><a class="pill" id="mail">ایمیل ↖</a></div>
  <div class="row">${back}<button class="restart">شروع دوباره</button></div>`;
  const box=$('#brief'),select=$('.advisor select'),wa=$('#wa'),mail=$('#mail'),copy=$('#copyText'),status=$('#copyState');
  const prefix='زمان مدنظر: ';
  select.value=deadline||times[0];
  function sync(){
   draft=box.value;
   status.textContent='';
   copy.disabled=!draft.trim();
   if(copy.disabled){
    wa.removeAttribute('href');mail.removeAttribute('href');
    status.textContent='برای ادامه، متن پیام را بنویسید.';
    return
   }
   const body=encodeURIComponent(draft);
   wa.href='https://wa.me/31684223111?text='+body;
   mail.href='mailto:3pi@live.com?subject='+encodeURIComponent('مشورت درباره‌ی '+choice[1])+'&body='+body;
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
   box.value=['سلام نوورا، برای '+choice[1]+' نیاز به راهنمایی دارم.','حوزه‌ی فعالیت من: '+sectors[answers[0]],'نیاز اصلی: '+choice[0]].join('\n');
   updateTime()
  }
  box.oninput=sync;
  select.onchange=updateTime;
  copy.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(box.value);
    status.textContent='کپی شد. متن را در گفت‌وگو یا ایمیل جای‌گذاری کنید.';
   }catch{
    box.focus();box.select();box.setSelectionRange(0,box.value.length);
    status.textContent='متن انتخاب شد. از منوی دستگاه «کپی» را بزنید و متن را در پیام جای‌گذاری کنید.';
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
 if(!modal.open)openBox('مشاور انتخاب خدمات');
 draw()
}
modal.addEventListener('close',()=>{modal.classList.remove('advisor');answers=[];draft='';deadline=''});
document.querySelectorAll('.advisorStart').forEach(b=>b.onclick=start);
