const countButton=document.getElementById("countButton");
const resetButton=document.getElementById("resetButton");
const targetButton=document.getElementById("targetButton");
const installButton=document.getElementById("installButton");
let count=0;
let target=33;
function renderCount(){countButton.textContent=String(count);countButton.setAttribute("aria-label","Zikir sayısı "+count);targetButton.textContent="Hedef: "+target}
countButton.addEventListener("click",()=>{count+=1;renderCount();if(count===target&&"vibrate"in navigator)navigator.vibrate(80)});
resetButton.addEventListener("click",()=>{count=0;renderCount()});
targetButton.addEventListener("click",()=>{target=target===33?99:target===99?100:33;renderCount()});
renderCount();
if("serviceWorker"in navigator){window.addEventListener("load",()=>{navigator.serviceWorker.register("./service-worker.js").catch(error=>console.info("Çevrimdışı kullanım kurulamadı:",error))})}
let installPrompt;
window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPrompt=event;installButton.hidden=false});
installButton.addEventListener("click",async()=>{if(!installPrompt)return;installPrompt.prompt();await installPrompt.userChoice;installPrompt=null;installButton.hidden=true});