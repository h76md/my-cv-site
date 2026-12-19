(()=>{
'use strict';
const q=s=>document.querySelector(s);
const root=document.documentElement;
const theme=q('#mode'),themeColor=q('meta[name="theme-color"]');
function reflectTheme(){
 const dark=root.dataset.theme==='dark';
 const message=dark?'Switch to light mode':'Switch to dark mode';
 theme.title=message;
 theme.setAttribute('aria-label', message);
 themeColor.content=dark?'#0b1e17':'#fafcf7';
}
reflectTheme();
theme.onclick=()=>{
 const next=root.dataset.theme==='dark'?'light':'dark';
 root.classList.add('switching');
 root.dataset.theme=next;
 requestAnimationFrame(()=>requestAnimationFrame(()=>root.classList.remove('switching')));
 try{localStorage.setItem('mh-theme',next)}catch{}
 reflectTheme();
};
const nav=q('#navigation'),menu=q('#menu'),bar=q('#top');
function displayMenu(open){
 menu.setAttribute('aria-expanded',String(open));
 menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
 nav.classList.toggle('open',open);
}
menu.onclick=()=>displayMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{
 if(nav.classList.contains('open')&&!menu.contains(e.target))displayMenu(false);
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&nav.classList.contains('open')){displayMenu(false);menu.focus()}
});
bar.addEventListener('focusout',e=>{
 if(e.relatedTarget&&!bar.contains(e.relatedTarget))displayMenu(false);
});
const links=[...nav.querySelectorAll('a')], sections=links.map(a=>q(a.hash));
let pending=false,seen;
function highlight(){
 pending=false;
 let active=0;
 const line=bar.offsetHeight+Math.min(innerHeight*.2,140);
 for(let i=0;i<sections.length;i++)if(sections[i].getBoundingClientRect().top<=line)active=i;
 if(scrollY+innerHeight>=root.scrollHeight-3)active=sections.length-1;
 if(active!==seen){
   links.forEach((link,i)=>i===active?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
   seen=active;
 }
}
function onScroll(){if(!pending){pending=true;requestAnimationFrame(highlight)}}
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{if(!menu.offsetWidth)displayMenu(false);onScroll()});
addEventListener('pageshow',onScroll);
highlight();
const methods=[...q('#methods').querySelectorAll('button')], server=q('#server'), lab=q('.lab');
let verb='GET',online=true;
function simulate(){
 methods.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===verb)));
 server.setAttribute('aria-checked',String(online));server.querySelector('span').textContent=online?'Online':'Offline';
 lab.classList.toggle('offline',!online);
 let result;
 if(verb==='POST'){
   result=['blocked','405 Method Not Allowed',online?'HEIM blocks POST before it reaches the server.':'HEIM still blocks POST, even with the server offline.'];
 }else if(!online){
   result=['unavailable','502 Bad Gateway','HEIM permits '+verb+', but the server is offline.'];
 }else if(verb==='HEAD'){
   result=['allowed','200 OK','The server returns headers only, without a response body.'];
 }else{
   result=['allowed','200 OK','HEIM forwards GET and the server returns the page.'];
 }
 lab.dataset.state=result[0];q('#code').textContent=result[1];q('#explain').textContent=result[2];
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&typeof lab.animate==='function'){
   lab.querySelectorAll('.wire').forEach((line,j)=>{
    if(j===1&&verb==='POST')return;
    line.animate([{backgroundPositionX:'0px'},{backgroundPositionX:'40px'}],{duration:450,delay:j*220,easing:'linear'});
   });
 }
}
methods.forEach(b=>b.onclick=()=>{verb=b.textContent;simulate()});
server.onclick=()=>{online=!online;simulate()};
let timer;
const copy=q('#copy'),addr=q('#address'),toast=q('.receipt');
copy.onclick=async()=>{
 clearTimeout(timer);let copied=false;
 const select=()=>{const range=document.createRange();range.selectNodeContents(addr);const s=window.getSelection();s.removeAllRanges();s.addRange(range);return s};
 try{await navigator.clipboard.writeText(addr.textContent);copied=true}
 catch{
   const selection=select();
   try{copied=document.execCommand('copy')}catch{}
   if(copied)selection.removeAllRanges();
 }
 copy.classList.toggle('copied',copied);
 toast.textContent=copied?'Email copied':'Email selected. Use Copy to save it.';
 timer=setTimeout(()=>{toast.textContent='';copy.classList.remove('copied')},3000);
};
// The self-contained preview includes the same PDF bytes as the site.
const download=q('a[download]');
if(download.protocol==='data:'&&window.URL&&window.File){
 try{
  const bytes=Uint8Array.from(atob(download.href.split(',')[1]),c=>c.charCodeAt(0));
  download.href=URL.createObjectURL(new File([bytes],download.download,{type:'application/pdf'}));
 }catch{}
}
})();
