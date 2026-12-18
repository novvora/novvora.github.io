(()=>{
const c=document.querySelector('.glass canvas'),im=document.querySelector('.glass img'),g=c.getContext('2d',{alpha:false}),tau=2*Math.PI;
if(!g || !window.IntersectionObserver)return;
const size=c.width=Math.min(840,Math.ceil(im.parentElement.clientWidth*devicePixelRatio)),S=size/1254;c.height=size;
g.scale(S,S);
function glow(x,y,w,h,a,r=0){
 g.save();g.translate(x,y);g.rotate(r);g.scale(w,h);
 let q=g.createRadialGradient(0,0,0,0,0,1);
 q.addColorStop(0,'rgba(255,214,98,'+a+')');q.addColorStop(.23,'rgba(255,124,12,'+a*.68+')');q.addColorStop(.6,'rgba(255,55,0,'+a*.26+')');q.addColorStop(1,'rgba(230,34,0,0)');
 g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore();
}
function sparkle(x,y,r,k){
 glow(x,y,75,56,.57*k);glow(x,y,107,6,.92*k,r);glow(x,y,26,14,.97*k,r);glow(x,y,40,2,k,r);glow(x,y,18,1.6,k*.63,r+1.57)
}
function ray(x,y,X,Y,b,w,k){
 k*=.57;let d=Math.hypot(X-x,Y-y);g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x));
 for(let i=0;i<5;i++){
 let h=w*[1,.55,.22,.076,.019][i],q=g.createLinearGradient(0,0,d,0);
 q.addColorStop(0,'rgba(255,110,0,0)');q.addColorStop(.16,'rgba(255,108,12,'+k*.21+')');q.addColorStop(.68,'rgba(255,95,5,'+k*.32+')');q.addColorStop(.92,'rgba(255,150,29,'+k*.58+')');q.addColorStop(1,'rgba(255,135,12,0)');
 g.fillStyle=q;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(.32*d,b-h,.72*d,b-h*.4,d,0);g.bezierCurveTo(.72*d,b+h*.07,.32*d,b+h*.14,0,0);g.fill()
 }g.restore()
}
const paths=['M221 328 Q222 300 249 300 L471 300 Q487 300 506 316 L1029 758 Q1039 768 1037 791 L1037 926 Q1033 953 1008 953 L770 953 Q754 953 740 935 L223 503 Q216 497 220 473 Z','M707 384 L1015 212 Q1034 212 1034 240 L1035 680 Q1024 710 1002 690 L707 441 Q687 417 707 384','M216 588 Q222 553 244 571 L493 783 Q518 811 486 841 L240 960 Q214 965 214 930 Z'].map(s=>new Path2D(s));
function inside(i,f){g.save();g.clip(paths[i]);f();g.restore()}
function frame(t){
 let a=t*tau/13,s=Math.sin(a),p=.5+.5*s,u=.5+.5*Math.sin(a*2+.44),v=.5+.5*Math.cos(a+.36),z=.5+.5*Math.sin(a-1.4);
 g.globalCompositeOperation='source-over';g.drawImage(im,0,0,1254,1254);
 g.globalCompositeOperation='screen';
 inside(0,()=>{
 let x=295+660*p,y=324+578*p;
 glow(x,y,295,145,.34,.7);glow(950-621*p,807-437*p,176,92,.2,.73);
 ray(256,326,495+425*v,335+350*v,65*s,119,.46+.46*u);
 ray(305+401*p,455+319*p,1005,866-110*u,110-175*v,157,.81-.38*v);
 ray(480,315,410+355*z,580+287*z,75*Math.cos(a),80,.44);
 ray(257,476,741+215*u,893,36*s,72,.54);
 sparkle(253+506*p,481+421*p,.69,.88);
 sparkle(496+498*z,309+418*z,.698,.4+.43*u)
 });
 inside(1,()=>{
 let j=245+395*v;
 glow(979,j,115,176,.45);ray(717,409,1018,j,52*s,105,.98);
 ray(1010,240,956-169*p,604-146*p,-60*s,67,.66);
 ray(725,414,1012,652,86*v,82,.56);
 sparkle(727+270*u,388-143*u,-.488,.75);sparkle(1015,j,1.57,.91)
 });
 inside(2,()=>{
 let j=607+292*z;
 glow(261,j,94,133,.47);ray(481,797,231,j,44*s,89,.97);ray(238,919,274+163*u,610+154*u,77*s,90,.72);
 sparkle(240+228*v,920-119*v,-.48,.83);sparkle(239,j,1.57,.7)
 });
 sparkle(280+176*v,326,0,.22+.48*u);sparkle(791+206*u,912,0,.65);
 glow(323+600*p,1051,207,12,.49);glow(390+424*p,1064,260,58,.24);
 glow(832-520*z,1077,124,7,.46);glow(318+611*p,1104,105,88,.095);
}
let id,elapsed=0,prev=0,visible=true,paused=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),btn=document.querySelector('.glass button');
function tick(now){if(now-prev>=32){if(prev)elapsed+=(now-prev)/1000;prev=now;frame(elapsed)}id=requestAnimationFrame(tick)}
function sync(){cancelAnimationFrame(id);prev=0;if(!paused&&!reduced.matches&&!document.hidden&&visible)id=requestAnimationFrame(tick);if(reduced.matches)g.drawImage(im,0,0,1254,1254);btn.hidden=reduced.matches}
btn.onclick=()=>{paused=!paused;btn.textContent=paused?'▶':'Ⅱ';btn.setAttribute('aria-label',paused?btn.dataset.play:btn.dataset.pause);sync()};
im.decode().then(()=>{frame(0);c.hidden=false;sync();new IntersectionObserver(e=>{visible=e[0].isIntersecting;sync()}).observe(c);document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync)}).catch(()=>{c.hidden=btn.hidden=true})
})();
