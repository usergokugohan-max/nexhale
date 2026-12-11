document.addEventListener("DOMContentLoaded",()=>{
  const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav-links");
  if(toggle&&nav){toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close menu":"Open menu");toggle.textContent=open?"×":"☰"});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.textContent="☰"}))}
  const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");reveal.unobserve(e.target)}}),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>reveal.observe(el));
  const top=document.querySelector(".back-top");if(top){window.addEventListener("scroll",()=>top.classList.toggle("show",window.scrollY>500));top.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}))}
  document.querySelectorAll(".faq-question").forEach(btn=>btn.addEventListener("click",()=>{const item=btn.closest(".faq-item");item.classList.toggle("open");btn.setAttribute("aria-expanded",String(item.classList.contains("open")))}));
  document.querySelectorAll(".service-card").forEach(card=>card.addEventListener("click",()=>card.classList.toggle("open")));
  const cookie=document.querySelector(".cookie");if(cookie&&!localStorage.getItem("nexhale-cookie-ok"))cookie.style.display="block";
  const accept=document.querySelector("[data-cookie-accept]");if(accept)accept.addEventListener("click",()=>{localStorage.setItem("nexhale-cookie-ok","1");cookie.style.display="none"});

  // Focus Ritual: a front-end demo timer. It runs only while this page is open.
  const focusTime=document.querySelector("#focus-time"),focusStart=document.querySelector("#focus-start"),focusReset=document.querySelector("#focus-reset");
  if(focusTime&&focusStart&&focusReset){
    let total=25*60,left=total,timer=null,sessions=0;
    const state=document.querySelector("#focus-state"),done=document.querySelector("#focus-complete");
    const render=()=>{focusTime.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");};
    document.querySelectorAll(".preset").forEach(b=>b.addEventListener("click",()=>{if(timer)return;document.querySelectorAll(".preset").forEach(x=>x.classList.remove("active"));b.classList.add("active");total=Number(b.dataset.minutes)*60;left=total;state.textContent="READY WHEN YOU ARE";render()}));
    const stop=()=>{clearInterval(timer);timer=null;focusStart.textContent="Resume focus ↗"};
    focusStart.addEventListener("click",()=>{if(timer){stop();state.textContent="PAUSED";return}if(left<=0){left=total;render()}state.textContent="IN THE ZONE";focusStart.textContent="Pause session";timer=setInterval(()=>{left--;render();if(left<=0){stop();state.textContent="SESSION COMPLETE";focusStart.textContent="Start again ↗";sessions++;done.textContent=sessions+" session"+(sessions===1?"":"s")+" today";}},1000)});
    focusReset.addEventListener("click",()=>{stop();left=total;state.textContent="READY WHEN YOU ARE";focusStart.textContent="Start focus ↗";render()});
    render();
  }
  // Mindful Pause: guided 4-second inhale / 4-second exhale cycles for one minute.
  const breathStart=document.querySelector("#breath-start"),breathReset=document.querySelector("#breath-reset");
  if(breathStart&&breathReset){
    let remaining=60,breathTimer=null,phaseTimer=null,phase="inhale";
    const word=document.querySelector("#breath-word"),instruction=document.querySelector("#breath-instruction"),time=document.querySelector("#breath-time"),core=document.querySelector("#breath-core");
    const updateTime=()=>time.textContent="00:"+String(remaining).padStart(2,"0")+" · ONE MINUTE FOR YOU";
    const setPhase=p=>{phase=p;word.textContent=p.toUpperCase();instruction.textContent=p==="inhale"?"Breathe in slowly. Make a little room.":"Breathe out gently. Let the tension go.";core.classList.toggle("inhale",p==="inhale");core.classList.toggle("exhale",p==="exhale")};
    const stop=()=>{clearInterval(breathTimer);clearInterval(phaseTimer);breathTimer=null;phaseTimer=null};
    breathStart.addEventListener("click",()=>{if(breathTimer){stop();breathStart.textContent="Continue pause ↗";word.textContent="PAUSED";instruction.textContent="Take your time. Resume when you are ready.";return}if(remaining<=0)remaining=60;setPhase("inhale");breathStart.textContent="Pause session";breathTimer=setInterval(()=>{remaining--;updateTime();if(remaining<=0){stop();word.textContent="WELL DONE";instruction.textContent="Notice how you feel. Return to your day when ready.";breathStart.textContent="Begin again ↗";core.classList.remove("inhale","exhale")}},1000);phaseTimer=setInterval(()=>setPhase(phase==="inhale"?"exhale":"inhale"),4000)});
    breathReset.addEventListener("click",()=>{stop();remaining=60;updateTime();word.textContent="READY";instruction.textContent="Find a comfortable position. Let your shoulders soften.";breathStart.textContent="Begin pause ↗";core.classList.remove("inhale","exhale")});
    updateTime();
  }

  const form=document.querySelector("#contact-form");if(form)form.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const status=form.querySelector(".form-status");status.textContent="Your message is ready. Connect a form service (such as Formspree) or backend to receive submissions; this static demo does not send messages.";status.setAttribute("role","status")});
});
