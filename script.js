const $ = (id) => document.getElementById(id);
const book = $("book"), cover = $("coverScreen"), invite = $("invitation");
function openInvite(){
  if(book.classList.contains("open")) return;
  book.classList.add("open");
  setTimeout(()=>{cover.classList.add("hidden");invite.classList.remove("hidden");window.scrollTo(0,0);},850);
  const audio=$("backgroundMusic"); if(audio && audio.getAttribute("src")) audio.play().catch(()=>{});
}
book.addEventListener("click",openInvite);
book.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openInvite();}});
const reveal=$("revealDate"), frame=$("dateFrame");
reveal.addEventListener("click",()=>{frame.classList.add("show");reveal.setAttribute("aria-expanded","true");reveal.innerHTML="✦ DATE REVEALED ✦";});
const weddingDate=new Date("2027-01-19T00:00:00+05:30").getTime();
function tick(){
 const diff=Math.max(0,weddingDate-Date.now());
 const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 $("days").textContent=d;$("hours").textContent=h;$("minutes").textContent=m;$("seconds").textContent=s;
}
tick();setInterval(tick,1000);
$("calendarBtn").addEventListener("click",()=>{
 const start="20270119",end="20270120";
 const url=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Wedding of Khushi & Abhisek")}&dates=${start}/${end}&location=${encodeURIComponent("Indore, Madhya Pradesh")}&details=${encodeURIComponent("Join us to celebrate Khushi & Abhisek.")}`;
 window.open(url,"_blank","noopener");
});
const events=[
 {icon:"🌼",name:"Haldi",desc:"A little sunshine, laughter and golden memories."},
 {icon:"🌿",name:"Mehendi",desc:"Intricate patterns, music and moments of joy."},
 {icon:"♫",name:"Sangeet",desc:"An evening filled with rhythm, dance and celebration."},
 {icon:"❦",name:"Wedding",desc:"The day two hearts begin their forever."}
];
let current=0;
function renderEvent(){
 const e=events[current];$("eventIcon").textContent=e.icon;$("eventTitle").textContent=e.name;$("eventDesc").textContent=e.desc;$("eventNumber").textContent=`0${current+1} / 0${events.length}`;
 [...$("eventDots").children].forEach((b,i)=>b.classList.toggle("active",i===current));
}
events.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label",`Show event ${i+1}`);b.addEventListener("click",()=>{current=i;renderEvent();});$("eventDots").appendChild(b);});
$("prevEvent").addEventListener("click",()=>{current=(current+events.length-1)%events.length;renderEvent();});
$("nextEvent").addEventListener("click",()=>{current=(current+1)%events.length;renderEvent();});
renderEvent();
let startX=0;$("eventCard").addEventListener("touchstart",e=>startX=e.changedTouches[0].screenX,{passive:true});
$("eventCard").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45){current=(current+(dx<0?1:events.length-1))%events.length;renderEvent();}},{passive:true});
$("copyAddress").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("Indore, Madhya Pradesh");$("copyAddress").textContent="Copied!";}catch{$("copyAddress").textContent="Please copy: Indore, Madhya Pradesh";}});
const audio=$("backgroundMusic"),musicBtn=$("musicToggle");
musicBtn.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();musicBtn.innerHTML="♫ <span>Music on</span>";}catch{musicBtn.innerHTML="♫ <span>Add song.mp3</span>";}}else{audio.pause();musicBtn.innerHTML="♫ <span>Music off</span>";}});
