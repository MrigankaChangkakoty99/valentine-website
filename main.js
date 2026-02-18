let userName="Love";

/* START */
function start(){
 let input=document.getElementById("nameInput").value.trim();
 let text=document.getElementById("loadingText");

 if(input.toLowerCase()!=="love"){
   text.innerText="❌ Invalid name!";
   text.style.color="black";
   return;
 }

 userName="love";
 let c=1;

 let t=setInterval(()=>{
   text.innerText=`Loading ${c}...`;
   c++;
   if(c==6){
     clearInterval(t);
     text.innerText="Here we go ❤️";
     setTimeout(()=>{
       welcome.style.display="none";
       proposal.style.display="flex";
       question.innerText=
       `Will you be my Valentine, ${userName}? ❤️`;
     },1000);
   }
 },700);
}

/* NO BUTTON */
noBtn.onmouseover=()=>{
 noBtn.style.left=Math.random()*80+"%";
 noBtn.style.top=Math.random()*80+"%";
};

/* YES */
yesBtn.onclick=()=>{
 proposal.style.display="none";
 celebration.style.display="flex";
 loveMsg.innerText=`I love you ${userName} ❤️`;
 startFireworks();
 startConfetti();
 startLoveFloat();
};

/* LETTER RESTORED */
const msg=n=>`My dear ${n},

You are the most beautiful part of my life.
Your smile is the only sunrise I need to
light up my entire world
amidst these chaos.

Sorry for the times I've hurt you.
And I made you cry.
You mean everything to me.

I don't exist without you.

I love you forever ❤️`;

function openLetter(){
 letterPopup.style.display="flex";
 let el=letterText;
 el.innerHTML="Typing...";
 setTimeout(()=>typeWriter(msg(userName),el),600);
}

function closeLetter(){
 letterPopup.style.display="none";
 letterText.innerHTML="";
}

function typeWriter(text,el){
 el.innerHTML="";
 let i=0;
 let t=setInterval(()=>{
   let ch=text[i];
   el.innerHTML+=(ch=="\n")?"<br>":ch;
   i++;
   if(i>=text.length)clearInterval(t);
 },40);
}

/* MEMORIES */
function openMemories(){memoriesPopup.style.display="flex";}
function closeMemories(){memoriesPopup.style.display="none";}

/* FIREWORKS */
const c=fireworks;
const x=c.getContext("2d");
c.width=innerWidth;c.height=innerHeight;
let p=[];

function burst(){
 let bx=Math.random()*c.width;
 let by=Math.random()*c.height/2;
 for(let i=0;i<60;i++)
  p.push({x:bx,y:by,dx:(Math.random()-.5)*8,
  dy:(Math.random()-.5)*8,l:80});
}

function startFireworks(){setInterval(burst,400);}

(function anim(){
 requestAnimationFrame(anim);
 x.clearRect(0,0,c.width,c.height);
 p.forEach((a,i)=>{
  a.x+=a.dx;a.y+=a.dy;a.l--;
  x.fillStyle=`hsl(${Math.random()*360},100%,60%)`;
  x.beginPath();x.arc(a.x,a.y,4,0,6.28);x.fill();
  if(a.l<=0)p.splice(i,1);
 });
})();

/* CONFETTI */
function startConfetti(){
 setInterval(()=>{
  let s=document.createElement("span");
  s.style.left=Math.random()*100+"vw";
  s.style.background=`hsl(${Math.random()*360},100%,60%)`;
  s.style.animationDuration="3s";
  confetti.appendChild(s);
  setTimeout(()=>s.remove(),4000);
 },120);
}

/* FLOATING TEXT */
function startLoveFloat(){
 setInterval(()=>{
  let d=document.createElement("div");
  d.className="loveText";
  d.innerText="I Love You ❤️";
  d.style.left=Math.random()*90+"vw";
  d.style.bottom="0";
  loveFloat.appendChild(d);
  setTimeout(()=>d.remove(),4000);
 },800);
}

