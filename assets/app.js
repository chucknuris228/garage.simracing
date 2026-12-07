var WA="77076385701",S=SND,cur="car",eng=null;
window.ambient=function(A,out){/* garage hum + engine idle */
 var n=A.createBufferSource();n.buffer=S.noiseBuf(3);n.loop=true;var f=A.createBiquadFilter();f.type="lowpass";f.frequency.value=200;var g=A.createGain();g.gain.value=.05;n.connect(f);f.connect(g);g.connect(out);n.start();
 var o=A.createOscillator(),o2=A.createOscillator(),ef=A.createBiquadFilter(),eg=A.createGain();o.type="sawtooth";o2.type="square";o.frequency.value=38;o2.frequency.value=76.4;ef.type="lowpass";ef.frequency.value=500;ef.Q.value=5;eg.gain.value=.05;o.connect(ef);o2.connect(ef);ef.connect(eg);eg.connect(out);o.start();o2.start();eng={o:o,o2:o2,f:ef,g:eg}};
/* shutter rolls up with scroll */
var sh=$("#shutter"),gate=$(".gate"),opened=false;
function roll(){var r=gate.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(gate.offsetHeight-innerHeight)*1.15));sh.style.transform="translateY("+(-p*100)+"%)";
 if(p>.05&&!opened){opened=true;if(S.on){S.noise(1.6,"bandpass",420,.18,2);S.noise(1.6,"highpass",3000,.04)}}if(p<.02)opened=false}
addEventListener("scroll",roll,{passive:true});roll();
/* bays */
$$("#tabs button").forEach(function(b){b.onclick=function(){$$("#tabs button").forEach(function(x){x.classList.remove("on")});b.classList.add("on");$$(".bay").forEach(function(x){x.classList.remove("on")});$("#b-"+b.dataset.b).classList.add("on");cur=b.dataset.b;
 if(cur=="plane"&&S.on){S.noise(1.5,"bandpass",900,.1,.5)}if(cur=="tank"&&S.on){S.tone(60,.8,"sawtooth",.08)}S.tone(500,.06,"square",.04)}});
/* car: hold gas */
var gas=false,rpm=0,arc=$("#tArc");function g(on){gas=on}
["pointerdown","touchstart"].forEach(function(e){$("#gas").addEventListener(e,function(ev){ev.preventDefault();g(true)})});["pointerup","pointerleave","touchend"].forEach(function(e){$("#gas").addEventListener(e,function(){g(false)})});
(function lp(){rpm+=gas?(9-rpm)*.04:(0.9-rpm)*.03;rpm=Math.max(.9,rpm);arc.setAttribute("stroke-dashoffset",252-252*(rpm/9));$("#rpmN").textContent=rpm.toFixed(1);
 if(eng&&S.on){var t=S.ctx.currentTime,f=30+rpm*22;eng.o.frequency.setTargetAtTime(f,t,.05);eng.o2.frequency.setTargetAtTime(f*2.01,t,.05);eng.f.frequency.setTargetAtTime(300+rpm*260,t,.05);eng.g.gain.setTargetAtTime(cur=="car"?.04+rpm*.012:.02,t,.1)}
 if(rpm>8.6&&gas&&Math.random()<.08)S.noise(.08,"bandpass",2500,.1);requestAnimationFrame(lp)})();
/* plane: horizon follows pointer / tilt */
var hz=$("#horizon"),sky=$("#sky"),alt=1200;
function tilt(x,y){sky.style.transform="rotate("+(x*28)+"deg) translateY("+(y*24)+"%)";alt=Math.max(0,Math.round(1200-y*900));$("#alt").textContent=alt}
hz.addEventListener("pointermove",function(e){var r=hz.getBoundingClientRect();tilt((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)});
addEventListener("deviceorientation",function(e){if(cur=="plane"&&e.gamma!=null)tilt(Math.max(-1,Math.min(1,e.gamma/45)),Math.max(-1,Math.min(1,(e.beta-45)/45)))});
/* tank: scope + fire */
var sc=$("#scope");sc.addEventListener("pointermove",function(e){var r=sc.getBoundingClientRect();sc.style.setProperty("--cx",((e.clientX-r.left)/r.width*100)+"%");sc.style.setProperty("--cy",((e.clientY-r.top)/r.height*100)+"%")});
$("#fire").onclick=function(){sc.classList.remove("boom");void sc.offsetWidth;sc.classList.add("boom");if(S.on){S.tone(70,.9,"sawtooth",.25,0,30);S.noise(1.2,"lowpass",600,.5)}if(navigator.vibrate)navigator.vibrate(120);toast(T("Заряжающий, снаряд! 💥","Оқтаушы, снаряд! 💥"))};
/* package checklist */
$$("#pk li").forEach(function(li,i){li.onclick=function(){li.classList.toggle("ok");S.tone(520+i*60,.12,"triangle",.07);if($$("#pk li.ok").length==$$("#pk li").length){toast(T("Всё это — в одном «Пакете ПЛЮС» 🎉","Мұның бәрі — бір «ПЛЮС» пакетінде 🎉"));[0,4,7,12].forEach(function(n,k){S.tone(523*Math.pow(2,n/12),.4,"triangle",.08,k*.1)})}}});
/* booking */
$$("#what button").forEach(function(b){b.onclick=function(){$$("#what button").forEach(function(x){x.classList.remove("on")});b.classList.add("on")}});$("#d").valueAsDate=new Date();
$("#go").onclick=function(){book(WA,["Здравствуйте! Хочу забронировать Garage SimRacing 🏁","Что: "+$("#what .on").dataset.v,"Человек: "+$("#n").value,"Дата: "+($("#d").value||"—")]);toast(T("Сообщение скопировано — открываю WhatsApp","Хабарлама көшірілді"))};
