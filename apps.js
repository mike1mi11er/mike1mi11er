function read(k,f){try{return JSON.parse(localStorage.getItem(k))??f}catch{return f}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
let beds=read('beds',{}),best=read('best',0),gameId=0,kind=0
const flowers=['🌷','🌻','🌼','🌸','🍄'],skies=['自动','清晨','白天','黄昏','夜晚'],effects=['晴天','下雨','下雪','樱花']
function extra(i){
 task.textContent=$('header b').textContent=titles[i]
 if(i===5){
 main.innerHTML='<small>POCKET GARDEN　 /　 点击草块种花</small><div class="options">'+flowers.concat('铲子').map((v,j)=>'<button class="'+(kind===j?'down':'')+'" onclick="kind='+j+';extra(5)">'+v+'</button>').join('')+'</div><div class="field"></div>'
 for(let j=0;j<18;j++){let el=document.createElement('button');el.ariaLabel='花圃 '+(j+1);el.textContent=beds[j]||'';el.onclick=()=>{el.textContent=beds[j]=flowers[kind]||'';save('beds',beds);el.animate([{scale:'.7'},{scale:'1.2'},{scale:'1'}],360);if(kind!==5)say('送你一朵 '+beds[j])};$('.field').append(el)}
 }
 if(i===6){
 main.innerHTML='<small>STAR CATCHER　 /　 20 秒接星星</small><canvas id="game" width="320" height="145"></canvas><div class="options"><button id="play">开始</button><span id="score"></span></div>鼠标、手指或方向键移动。接住星星 +1，碰到陨石 −2。'
 arcade()
 }
 if(i===7){
 main.innerHTML='<form id="shell"><div id="log">MIKEL / CITY 2.0\n输入 help 查看命令。\n</div>› <input aria-label="指令" autocomplete="off" maxlength="40" autofocus></form>'
 let input=$('#shell input');input.focus()
 $('#shell').onsubmit=e=>{e.preventDefault();let cmd=input.value.trim().toLowerCase(),out='未知指令，输入 help 试试。';input.value=''
 if(cmd==='help')out='garden · play · lights · rain · snow · clear · mira\n隐藏指令提示：花开、午夜（英文）'
 if(cmd==='mira'){say('你在找我吗？');out='Mira.exe is awake!'}
 if(cmd==='midnight'){season='夜晚';weather='晴天';out='城市已入夜。等一颗流星吧。'}
 if(cmd==='bloom'){weather='樱花';season='黄昏';say('春天来了！');out='樱花已解锁 ✿'}
 if(['rain','snow','clear'].includes(cmd)){weather={rain:'下雨',snow:'下雪',clear:'晴天'}[cmd];out=weather}
 if(['garden','play','lights'].includes(cmd))return openApp({garden:5,play:6,lights:9}[cmd])
 let log=$('#log');log.textContent=(log.textContent+'› '+cmd+'\n'+out+'\n').split('\n').slice(-8).join('\n');main.scrollTop=main.scrollHeight}
 }
 if(i===8){
 let buttons=(list,val)=>'<div class="options">'+list.map(v=>'<button class="'+(v===val?'down':'')+'">'+v+'</button>').join('')+'</div>'
 main.innerHTML='<section><small>TIME　 /　 '+mode()+'</small>'+buttons(skies,season)+'<small>WEATHER　 /　 '+weather+'</small>'+buttons(effects,weather)+'<p>自动模式按你设备上的时间切换天色。</p></section>'
 main.querySelectorAll('button').forEach(el=>el.onclick=()=>{let v=el.textContent;if(skies.includes(v))season=v;else weather=v;extra(8)})
 }
 if(i===9){
 main.innerHTML='<small>CONTRIBUTION CITY　 /　 28 DAYS</small><p>从左到右，一天一栋楼。GitHub 贡献等级越高，亮起的楼层越多。</p><div class="lights"></div><p id="date"></p><a href="'+base.slice(0,-1)+'" target="_blank">GitHub 公开贡献日历快照 ↗</a>'
 days.forEach(([day,q],j)=>{let el=document.createElement('button');el.textContent=day.slice(-2);el.style.background='linear-gradient(to top,#b26358 '+q*25+'%,#363265 0)';el.onclick=()=>$('#date').textContent=day+'　亮灯 '+q+' / 4 层';$('.lights').append(el);if(j===27)el.click()})
 }
}
let arrow=0
addEventListener('keydown',e=>{if(active===6&&!win.hidden&&['ArrowLeft','ArrowRight'].includes(e.key)){arrow=e.key==='ArrowLeft'?-1:1;e.preventDefault()}})
addEventListener('keyup',()=>arrow=0)
function arcade(){
 let canvas=$('#game'),ctx=canvas.getContext('2d'),btn=$('#play'),score=$('#score'),x=160,points=0,drops=[],id=++gameId,remaining=20,prev=0,until=.1
 canvas.onpointermove=canvas.onpointerdown=e=>{let box=canvas.getBoundingClientRect();x=clamp(320*(e.clientX-box.left)/box.width,14,306)}
 function draw(){
 ctx.fillStyle='#16183d';ctx.fillRect(0,0,320,145);ctx.fillStyle='#8486da';for(let i=0;i<56;i++)ctx.fillRect(i*113%320,i*i%139,1,1)
 for(let o of drops){ctx.fillStyle=o.rock?'#ff7b72':'#ffdc63';ctx.font='bold 15px Arial';ctx.fillText(o.rock?'●':'★',o.x-7,o.y+5)}
 ctx.fillStyle='#6be9f3';ctx.fillRect(x-14,122,28,5);ctx.fillRect(x-10,127,20,4);ctx.fillStyle='#ff83ba';ctx.fillRect(x-5,131,10,3)
 score.textContent='得分 '+points+'　最佳 '+best+'　'+Math.ceil(remaining)+'s'}
 function step(now){if(id!==gameId||!canvas.isConnected)return
 let dt=Math.min(.05,(now-prev)/1000);prev=now
 if(win.hidden||document.hidden)return requestAnimationFrame(step)
 remaining=Math.max(0,remaining-dt);until-=dt;x=clamp(x+arrow*dt*210,14,306)
 if(until<0){drops.push({x:12+Math.random()*296,y:0,rock:Math.random()<.23});until=.53}
 for(let o of drops){o.y+=dt*(86+(20-remaining)*3);if(o.y>=118&&o.y<129&&Math.abs(o.x-x)<18){points+=o.rock?-2:1;o.y=160}}
 drops=drops.filter(o=>o.y<148)
 if(remaining<=0){best=Math.max(points,best);save('best',best);btn.disabled=false;btn.textContent='再玩一次';say('接星结束！ '+points+' 分')}else requestAnimationFrame(step)
 draw()}
 btn.onclick=()=>{btn.disabled=true;points=0;remaining=20;drops=[];prev=performance.now();requestAnimationFrame(step)}
 draw()
}
