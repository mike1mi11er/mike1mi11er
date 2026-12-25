const sky=$('canvas'),sin=Math.sin,cos=Math.cos,clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
let weather='晴天',season='自动',hour=()=>new Date().getHours(),mode=()=>season==='自动'?(hour()<5||hour()>=20?'夜晚':hour()<9?'清晨':hour()<16?'白天':'黄昏'):season
const colors={
夜晚:['#101337','#46378f','#fc83a0','#433575','#272554','#191934','#fffad0'],
黄昏:['#4c409c','#ef789f','#ffcf85','#99537e','#513774','#271f4e','#fff3ac'],
清晨:['#7581df','#ffabc0','#ffecbe','#a681ad','#645a93','#3b3863','#fffcdf'],
白天:['#3674d4','#77cdff','#ffe6bc','#8797ca','#4f68a1','#293966','#fffdd7']}
function disc(x,y,R,col){for(let j=-R;j<=R;j++){let w=Math.round(Math.sqrt(R*R-j*j));rect(x-w,y+j,2*w+1,1,col)}}
function line(x,y,u,v,col){let n=Math.max(Math.abs(u-x),Math.abs(v-y));for(let i=0;i<=n;i++)rect(x+(u-x)*i/n,y+(v-y)*i/n,1,1,col)}
function city(t){
 seed=130;let m=mode(),night=m==='夜晚', [a,b,d,e,f,g,l]=colors[m],H=sky.height
 let grad=c.createLinearGradient(0,0,0,188);[a,b,d].forEach((v,i)=>grad.addColorStop(i/2,v));rect(0,0,480,H,grad)
 for(let i=0;i<105;i++){let x=r()*480,y=r()*120;c.globalAlpha=(night?1:.46)*(.6+.4*sin(i+t*3));rect(x,y,1,1,l);if(i%13===0){rect(x-1,y,3,1,l);rect(x,y-2,1,5,l)}}c.globalAlpha=1
 let ratio=clamp((innerHeight-45)*480/(innerWidth*288),.75,3.8)
 function roundAt(x,y,z=1){c.save();c.translate(x,y);c.scale(ratio*z,z);c.translate(-x,-y)}
 let sun=innerWidth<701?355:378;roundAt(sun,65,Math.min(1,2.6/ratio));for(let j=4;j>0;j--){c.globalAlpha=.07;disc(sun,65,22+7*j,l)}c.globalAlpha=1;disc(sun,65,21,l)
 if(night)disc(sun-7,58,18,a);c.restore()
 for(let i=0;i<10;i++){let x=(r()*620+t*(1+i%3))%620-120,y=22+r()*105;c.globalAlpha=night?.15:.46
 for(let j=0;j<9;j++){let h=2+(r()*10|0);rect(x+j*7,y-h,19,h,l)}rect(x-8,y+3,42,1,l)}c.globalAlpha=1
 for(let i=0;i<6;i++){let x=(t*9+i*11)%550-36,y=62+i*3+sin(t+i)*3;for(let k of [-1,1])line(x,y,x+k*3,y+Math.round(sin(t*6+i)*2)-1,g)}
 if(night&&t%12<2){let x=450-t%12*89;for(let i=0;i<30;i++){c.globalAlpha=1-i/30;rect(x+i*2,5+t%12*50-i,2,1,l)}c.globalAlpha=1}
 for(let i=0;i<60;i++){let x=i*9,h=20+r()*65;rect(x,191-h,12,h+2,e);rect(x+2,188-h,5,4,e);for(let k=0;k<7;k++)if(r()<.52)rect(x+3,194-h+k*6,3,2,d)}
 // Ferris wheel over the river
 let x=innerWidth<701?104:84,y=innerWidth<701?93:126;roundAt(x,y,Math.min(1,1.8/ratio))
 for(let i=0;i<360;i++){let a=i*Math.PI/180;for(let rad of [41,43])rect(x+cos(a)*rad,y+sin(a)*rad,2,2,f)}
 for(let j of [-1,1])for(let z=0;z<3;z++)line(x+z,y,x+j*23+z,187,g)
 for(let i=0;i<14;i++){let a=t*.11+i*Math.PI/7,u=x+42*cos(a),v=y+42*sin(a);line(x,y,u,v,f);rect(u-3,v,7,6,g);rect(u-2,v+1,5,3,i%2?'#ffbb68':'#ff87af')}
 disc(x,y,5,g);disc(x,y,3,l);c.restore()
 for(let i=0;i<28;i++){let x=i*17+2,q=+days[i][1],y=162-7*q-(r()*16|0)
 rect(x,y,16,194-y,f);rect(x,y,3,194-y,g);rect(x+3,y-3,8,3,f);rect(x+1,y,14,1,d)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++)rect(x+4+k*4,y+4+j*6,2,4,j<q?'#ffdf79':g)
 }
 for(let i=0;i<4;i++){let x=[8,57,399,452][i],y=[119,145,101,129][i];rect(x,y,28,95,g);rect(x+4,y-5,18,6,g);rect(x+7,y-17,1,14,g);rect(x+7,y-18,1,2,'#ff6678')
 for(let j=0;j<12;j++)for(let k=0;k<4;k++)rect(x+3+k*6,y+4+j*7,4,4,r()>.6?(night?'#ffd279':'#ffbf98'):f)}
 rect(0,188,480,100,g);rect(0,190,480,38,f)
 for(let i=0;i<260;i++){let x=r()*480,y=r()*34;rect(x+sin(t*2+i)*2,191+y,1+r()*9,1,i%8?g:d)}
 for(let x=0;x<500;x+=60){rect(x,208,4,42,g);rect(x,208,40,1,g);line(x,214,x+11,208,g)}
 rect(0,211,480,1,g)
 let tx=t*32%650-170
 for(let i=0;i<3;i++){let x=tx+i*53;rect(x,222,52,19,g);rect(x+1,221,50,17,'#ef596b');rect(x+1,223,50,11,'#ffe5be');rect(x+4,219,42,2,f);for(let j=0;j<7;j++){rect(x+3+j*7,224,5,7,g);rect(x+3+j*7,225,4,5,j%3?'#ffb865':'#fff49c')}rect(x+1,235,50,1,l)}
 rect(tx+156,233,3,2,l);rect(0,241,480,7,g);rect(0,242,480,2,e)
 for(let i=0;i<90;i++)rect(i*6,246,3,2,d)
 rect(0,249,480,45,f);for(let i=0;i<6;i++){rect(0,250+i*6,480,1,g);for(let j=0;j<22;j++)rect(j*24+i%2*12,250+i*6,1,6,g)}
 for(let x of [36,433]){rect(x,202,3,54,g);rect(x-5,196,13,13,g);rect(x-3,197,9,9,l);rect(x-7,194,17,2,g);disc(x+1,193,3,g);c.globalAlpha=.15;disc(x+1,201,16,l);c.globalAlpha=1}
 if(weather!=='晴天')for(let i=0;i<130;i++){let rain=weather==='下雨',x=(r()*480+t*(rain?-23:4)+sin(i+t)*5+48000)%480,y=(r()*288+t*(rain?129:15))%288
 if(rain)line(x,y,x-2,y+8,'#a7d6fc');else rect(x,y,weather==='下雪'?2:3,2,weather==='下雪'?'white':'#ffabce')}
}
let drag=null,perch=false,walk=0,sayUntil=0,phrase='',idle=0,prev=performance.now(),nextIdea=40000
function say(text,duration=2600){phrase=text;sayUntil=performance.now()+duration}
pet.onpointerdown=e=>{pet.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,dx:e.clientX-pet.offsetLeft,dy:e.clientY-pet.offsetTop};perch=false}
function place(x,y){pet.style.left=clamp(x,0,innerWidth-108)+'px';pet.style.top=clamp(y,0,innerHeight-165)+'px'}
pet.onpointermove=e=>{if(drag){place(e.clientX-drag.dx,e.clientY-drag.dy);drag.moved=Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6}}
pet.onpointerup=e=>{if(!drag)return
 let box=win.getBoundingClientRect()
 if(!drag.moved)say(['摸摸头 ♡','试试输入 bloom','去花园看看？'][Math.floor(Math.random()*3)])
 else if(!win.hidden&&e.clientX>box.left&&e.clientX<box.right&&Math.abs(e.clientY-box.top)<115){perch=true;say('这里风景真好')}
 else{walk=5000*clamp((e.clientX/innerWidth-.24)/.56,0,1);say('落地！',800)}
 drag=null}
pet.onpointercancel=()=>drag=null
function mira(ms,now){
 let t=ms%20000,back=t>=8000&&t<13000,moving=t<5000||back,u=t<5000?t/5000:t<8000?1:back?(13000-t)/5000:0
 let sleep=t>=15500&&t<18500,seat=t>=13000&&t<15500,chase=t<5000
 if(win.hidden)perch=false
 if(perch){let box=win.getBoundingClientRect();place(box.left+box.width*.68-54,box.top-114)}
 else if(!drag){pet.style.top='';pet.style.left='calc('+(24+u*56)+'% - 54px)'}
 if(drag||perch||now<sayUntil){sleep=chase=moving=false;seat=perch}
 pet.className=sleep?'sleep':seat?'seat':''
 let row=drag?5:sleep?5:seat?0:now<sayUntil?4:moving?back?2:1:0
 pet.style.backgroundPosition=(-108*(sleep?2:Math.floor(now/130)%(row===4?4:row===5?5:8)))+'px '+(-117*row)+'px'
 let msg=drag?'起飞啦！':now<sayUntil?phrase:sleep?'Z z z …':seat?'休息一下':moving?'':'发呆中…'
 $('#pet span').hidden=!msg;$('#pet span').textContent=msg;butterfly.hidden=!chase
 if(chase){butterfly.style.left=(Math.min(innerWidth-32,pet.offsetLeft+82+sin(t/220)*7))+'px';butterfly.style.top=(pet.offsetTop+52+sin(t/300)*17)+'px'}
}
function tick(now){
 if(now-prev>=40){let dt=Math.min(80,now-prev);prev=now
 if(!drag&&!perch&&now>sayUntil)walk+=dt
 city(now/1000);mira(walk,now)
 if(now>nextIdea&&!drag&&!perch&&now-idle>24000&&(win.hidden||active===0)&&!document.hidden){openApp(1);say('我翻到了卷耳兔！',4000);nextIdea=now+85000}
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
let lastSpark=0
onpointermove=e=>{idle=performance.now();if(idle-lastSpark<65||drag||e.pointerType==='touch')return;lastSpark=idle
 const s=document.createElement('i');s.className='spark';s.textContent='✦';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);s.animate([{transform:'scale(1)'},{transform:'translateY(20px) scale(0)',opacity:0}],500).onfinish=()=>s.remove()}
addEventListener('pointerdown',()=>idle=performance.now())

