// ============ helpers ============
function rand(n){return Math.floor(Math.random()*n)}   // random whole number from 0 to n-1
var dark=document.body.id=='basement';                 // true only on the dark page


// ============  homepage gate for sound or no osund ============
function enter(sound){
  document.getElementById('gate').remove();
  if(sound){document.getElementById('snd').play()}     
}


// ============  fake visitor counter  ============
var c=document.getElementById('count');
if(c){c.textContent=10000+rand(90000)}


// ============  mouse trail ============
document.onmousemove=function(e){
  var s=document.createElement('span');
  s.className='sp';
  s.textContent=dark?'👁':'✨';
  s.style.left=e.clientX+'px';
  s.style.top=e.clientY+'px';
  document.body.appendChild(s);
  setTimeout(function(){s.remove()},1000);
};

// ============  random popups  ============
var msgs=['You WON a FREE MEOWL!!!','☠ ☠ ☠','Your computer has 3 VIRUSES!! Click OK to fix','Hot singles in your walls!!','Download more WIFI?','DONT PRESS OK','This site is under surveillance by a cat somewhere in Albania','GALLERY<img src="redtriangle.PNG" width="50" >','You are a specil costume are','find me in the gallery','This site is under surveillance by a cat somewhere in Mexico','This site is under surveillance by a cat somewhere in Poland','Press OK for more green in your life','You agree to the TOS by pressing OK'];
var dmsgs=['it knows your name','triangle','THE BIGCHICKEN is watching','your location has been pinged','the flesh walls are hungry','please do not look behind you, it hates eye contact','you can still leave<br><a href="index.html">Exit</a>'];
function popup(){
  var list=dark?dmsgs:msgs;
  var d=document.createElement('div');
  d.className='popup';
  d.innerHTML='<div class="bar"><b>ALERT!</b><button onclick="closePopup(this)">X</button></div><p>'+list[rand(list.length)]+'</p><button onclick="closePopup(this)">OK</button>';
  d.style.left=rand(Math.max(1,innerWidth-240))+'px';
  d.style.top=rand(Math.max(1,innerHeight-150))+'px';
  document.body.appendChild(d);
}
function closePopup(btn){
  btn.closest('.popup').remove();
  if(rand(10)<4){popup()}                              // sometimes closing one opens another
}

function loop(){
  var max=innerWidth<700?2:5;                          // fewer popups on phones
  if(document.querySelectorAll('.popup').length<max){popup()}
  setTimeout(loop,3000+rand(4000));
}
setTimeout(loop,2000);

// ========== random abstract shapes for journal ============
function art(box,n){
  box.innerHTML='';
  for(var i=0;i<n;i++){
    var s=document.createElement('div'),size=20+rand(110);
    s.className='shape';
    s.style.width=size+'px';
    s.style.height=size+'px';
    s.style.left=rand(100)+'%';
    s.style.top=rand(100)+'%';
    s.style.background='hsl('+rand(360)+',100%,50%)';
    s.style.transform='rotate('+rand(360)+'deg)';
    s.style.borderRadius=['50%','0','40% 0 60% 10%'][rand(3)];
    box.appendChild(s);
  }
}
if(document.getElementById('art')){art(document.getElementById('art'),45)}
if(document.getElementById('artbg')){art(document.getElementById('artbg'),35)}



//MOST OF THE JAVASCRIPT WAS WITH HELP OF SEARCHING UP THINGS ON GOOGLE AND HAVING GOOGLE GEMINI ANSWER.