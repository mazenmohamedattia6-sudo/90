(function(){
var OPEN=[82.41,110,146.83,196,246.94,329.63];
var CH={Am:[null,0,2,2,1,0],C:[null,3,2,0,1,0],G:[3,2,0,0,0,3],Em:[0,2,2,0,0,0]};
var SEQ=['Am','C','G','Em'];
var PH=['بحبك يا ملك','انتي حياتي كلها','يا قلب بابا','انتي أحلى حاجة في حياتي','يا كتكوتي','يا راس القنفذ','انتي كل حاجة','هعوضك عن أي حاجة','عايز عيال منك','يا أم ليلى','وعد السنة','يا عصفورتي الصغيرة','بحبك في كل حاجة','كل يوم أكتر ❤️'];
var NS='http://www.w3.org/2000/svg',chord='Am',pi=0,lastSay=0,ctx,master;
var svg=document.getElementById('gt'),strs=document.getElementById('strs'),words=document.getElementById('words');
var NY=62,BY=455;
function nx(i){return 124+i*10.4}function bx(i){return 112+i*15.2}
function sx(i,y){return nx(i)+(bx(i)-nx(i))*(y-NY)/(BY-NY)}
var lines=[];
for(var i=0;i<6;i++){var l=document.createElementNS(NS,'line');l.setAttribute('class','s');l.setAttribute('x1',nx(i));l.setAttribute('y1',NY);l.setAttribute('x2',bx(i));l.setAttribute('y2',BY);l.setAttribute('stroke-width',(1+i*-.1+1).toFixed(1));strs.appendChild(l);lines.push(l)}
function init(){if(!ctx){var A=window.AudioContext||window.webkitAudioContext;ctx=new A();master=ctx.createGain();master.gain.value=.5;var lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;master.connect(lp);lp.connect(ctx.destination)}if(ctx.state==='suspended')ctx.resume()}
function pluck(i){var off=CH[chord][i];if(off===null)return;init();
 var f=OPEN[i]*Math.pow(2,off/12),sr=ctx.sampleRate,N=Math.max(2,Math.round(sr/f)),len=Math.floor(sr*2.6),b=ctx.createBuffer(1,len,sr),d=b.getChannelData(0),k;
 for(k=0;k<N;k++)d[k]=Math.random()*2-1;
 for(k=N;k<len;k++)d[k]=(d[k-N]+d[k-N+1])*.4995;
 var s=ctx.createBufferSource();s.buffer=b;var g=ctx.createGain(),t=ctx.currentTime;g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+2.4);s.connect(g);g.connect(master);s.start();
 var el=lines[i];el.classList.remove('vib');void el.getBoundingClientRect();el.classList.add('vib');}
function say(){var n=performance.now();if(n-lastSay<380)return;lastSay=n;
 var w=document.createElement('div');w.className='w';w.textContent=PH[pi++%PH.length];w.style.left=(22+Math.random()*56)+'%';w.style.top=(30+Math.random()*25)+'%';words.appendChild(w);setTimeout(function(){w.remove()},3300)}
function strum(dir,gap){var o=[0,1,2,3,4,5];if(dir<0)o.reverse();init();o.forEach(function(i,j){setTimeout(function(){pluck(i)},j*(gap||45))});say()}
// pointer
var down=false,px=0,py=0;
function pt(e){var r=svg.getBoundingClientRect(),k=300/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]}
svg.addEventListener('pointerdown',function(e){init();down=true;svg.setPointerCapture(e.pointerId);var p=pt(e);px=p[0];py=p[1];
 if(py>NY&&py<BY){for(var i=0;i<6;i++){if(Math.abs(p[0]-sx(i,py))<6){pluck(i);say();break}}}});
svg.addEventListener('pointermove',function(e){if(!down)return;var p=pt(e),cx=p[0],cy=p[1];
 if(cy>NY&&cy<BY&&py>NY&&py<BY){for(var i=0;i<6;i++){var a=px-sx(i,py),b=cx-sx(i,cy);if((a<0&&b>=0)||(a>=0&&b<0)){pluck(i);say()}}}
 px=cx;py=cy});
['pointerup','pointercancel'].forEach(function(n){svg.addEventListener(n,function(){down=false})});
// chords
var row=document.getElementById('chords');
function setChord(c){chord=c;[].forEach.call(row.children,function(b){b.className=b.textContent===c?'on':''});
 lines.forEach(function(l,i){l.style.opacity=CH[c][i]===null?.3:1})}
SEQ.forEach(function(c){var b=document.createElement('button');b.textContent=c;b.onclick=function(){setChord(c);strum(1,40)};row.appendChild(b)});
setChord('Am');
// auto
var auto=document.getElementById('auto'),tm=null,step=0;
auto.onclick=function(){if(tm){clearInterval(tm);tm=null;auto.className='auto';auto.textContent='🎵 عزف تلقائي';return}
 init();auto.className='auto on';auto.textContent='⏸ إيقاف';step=0;
 var go=function(){if(step%4===0)setChord(SEQ[(step/4)%SEQ.length|0]);strum(step%2?-1:1,step%2?30:55);step++};go();tm=setInterval(go,1100)};
})();
