"use strict";
const el=id=>document.getElementById(id);
const esc=v=>String(v??"").replace(/[&<>"']/g,k=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[k]));
const storeKey="echo-ridge-nmap-field-station-v1",max=missions.length*5,media=matchMedia("(prefers-reduced-motion: reduce)");
function fresh(){return {done:0,drafts:{},motion:!media.matches,note:""};}
function load(){try{const s=JSON.parse(localStorage.getItem(storeKey));if(s&&Number.isInteger(s.done)&&s.done>=0&&s.done<=max&&s.drafts&&typeof s.drafts==="object")return {...fresh(),...s};}catch{}return fresh();}
const state=load();
let pos=0,view="map",beat=0,playing=true,clock=0,last=0,raf=0,frameAge=0;
const scene=()=>Math.floor(pos/5),task=()=>pos%5,mission=()=>missions[scene()],signed=()=>pos<state.done;
const draft=()=>state.drafts[pos] ||= {};
function save(){try{localStorage.setItem(storeKey,JSON.stringify(state));}catch{el("progress").title="Storage unavailable. Keep this tab open to retain progress.";}}
const panel=(name,body)=>'<details><summary>'+esc(name)+'</summary><pre>'+esc(body)+'</pre></details>';
function board(){
 el("progress").textContent=Math.floor(state.done/5)+" of "+missions.length+" dispatches filed";
 el("start").textContent=state.done===max?"Open completed field report":state.done?"Resume my dispatch":"Open the first dispatch";
 el("dispatches").innerHTML=missions.map((m,i)=>{const open=i*5<=state.done,done=(i+1)*5<=state.done;return '<button class="dispatch" data-mission="'+i+'" '+(open?'':'disabled')+'><span class="disc">'+String(i+1).padStart(2,"0")+'</span><span><small>'+esc(m.section)+'</small><strong>'+esc(m.title)+'</strong></span><span class="status">'+(done?"Filed":open?"Open":"Locked")+'</span></button>';}).join("");
}
function mapPage(){view="map";el("map").hidden=false;el("workspace").hidden=true;el("reward").hidden=true;board();window.scrollTo(0,0);refreshMotion();}
function finish(){mapPage();view="reward";el("map").hidden=true;el("reward").hidden=false;el("name").focus();refreshMotion();}
function selectField(i,label,values,value,disabled){
 return '<label class="field"><span>'+label+'</span><select data-field="'+i+'" '+(disabled?'disabled':'')+'>'+values.map(v=>'<option '+(v===value?'selected':'')+'>'+esc(v)+'</option>').join("")+'</select></label>';
}
function setup(){return draft().setup ||= ["Weather web","TCP connect","443","Staff","Morning"];}
function ticketUI(){
 const d=draft(),v=setup(),t=tickets[scene()],lock=signed(),discovery=v[1]==="Discovery";
 return '<div class="ticket-card"><strong>Work order</strong><p>'+esc(t[0])+'</p><small>'+esc([t[4]+" desk",t[5]+" snapshot",t[2]].join(" · "))+'</small></div>'+
 '<div class="settings">'+selectField(0,"Host",Object.keys(hosts),v[0],lock)+selectField(1,"Method",Object.keys(methods),v[1],lock)+selectField(2,"Port list",discovery?["—"]:portSets,discovery?"—":v[2],lock||discovery)+selectField(3,"Observer",["Staff","Guest"],v[3],lock)+selectField(4,"Snapshot",["Morning","Maintenance","After maintenance","Complaint"],v[4],lock)+'</div>'+
 '<button id="run" '+(lock?'disabled':'')+'>Run local simulation</button><pre class="terminal" id="terminal">'+esc(d.output||"Waiting for a simulated run.")+'</pre>'+
 '<label class="field"><span>'+esc(t[6])+'</span><input id="typed" maxlength="75" autocomplete="off" spellcheck="false" value="'+esc(d.text)+'" '+(lock?'readonly':'')+'></label>'+
 (scene()===missions.length-1?'<label class="field"><span>Write the note you would send the bulletin owner. Include the observed page error and a specific next check (at least eight words).</span><textarea id="note" rows="3" maxlength="1300" '+(lock?'readonly':'')+'>'+esc(state.note)+'</textarea></label>':"");
}
function questionUI(q){
 const d=draft();if(q.kind==="text")return '<label class="field"><span>Your answer</span><input id="typed" maxlength="75" spellcheck="false" autocomplete="off" value="'+esc(d.text)+'" '+(signed()?'readonly':'')+'></label>';
 return '<div class="options">'+q.options.map((s,k)=>{const rank=(d.picks||[]).indexOf(k);return '<button data-opt="'+k+'" class="'+(rank>=0?'chosen':'')+'" aria-pressed="'+(rank>=0)+'" '+(signed()?'disabled':'')+'><i>'+ (rank>=0?(q.kind==="order"?rank+1:"✓"):q.kind==="choice"?"○":"·")+'</i>'+esc(s)+'</button>';}).join("")+'</div>';
}
function show(posWanted){
 pos=Math.max(0,Math.min(posWanted,state.done,max-1));view="desk";
 const m=mission(),j=task(),isTicket=j===4,q=m.qs[j];
 el("map").hidden=true;el("reward").hidden=true;el("workspace").hidden=false;
 el("location").textContent="Dispatch "+(scene()+1)+" of "+missions.length;el("previous").hidden=pos===0;
 el("category").textContent=m.section;el("heading").textContent=m.title;el("lesson").textContent=m.learn;
 el("sheets").innerHTML=m.sheets.map(([n,b])=>panel(n,b)).join("");
 el("sheets").querySelector("details").open=true;
 el("type").textContent=isTicket?"Field test · Scan console":"Question "+(j+1)+" of 4";
 el("segments").innerHTML=Array.from({length:5},(_,k)=>'<i class="'+(k<=j?'active':'')+'"></i>').join("");
 el("question").textContent=isTicket?"File the scan ticket":q.q;
 el("direction").textContent=isTicket?"Set the controls to match the work order, run it, then read the result.":({choice:"Choose one answer.",pair:"Choose two answers. Select a tile again to remove it.",order:"Select the tiles in order. Select a numbered tile again to remove it.",text:"Type the short answer from the station records."})[q.kind];
 el("answer").innerHTML=isTicket?ticketUI():questionUI(q);
 el("help").open=false;el("hint").textContent=isTicket?"Match these settings in order: "+tickets[scene()].slice(1,6).join(" · ")+". Find the requested value in the output.":q.hint;
 el("feedback").textContent="";el("feedback").className="";
 el("check").hidden=signed();el("next").hidden=!signed();el("next").textContent=pos===max-1?"Issue certificate":j===4?"Open next dispatch":j===3?"Open scan console":"Next question";
 if(signed())message(isTicket?"Ticket filed with its original simulated output.":q.why,true);
 beat=0;clock=0;frameAge=0;playing=state.motion;updateFrame();refreshMotion();
 el("heading").focus({preventScroll:true});window.scrollTo(0,0);
}
function message(s,good=false){el("feedback").textContent=s;el("feedback").className=good?"good":"retry";}
function pick(k){
 if(signed())return;const q=mission().qs[task()],d=draft(),a=d.picks||[];
 if(q.kind==="choice")d.picks=[k];else if(a.includes(k))d.picks=a.filter(v=>v!==k);else if(q.kind==="pair"&&a.length===2){message("Two tiles are selected. Select one again to replace it.");return;}else d.picks=[...a,k];
 save();el("feedback").textContent="";el("answer").innerHTML=questionUI(q);el("answer").querySelector('[data-opt="'+k+'"]').focus({preventScroll:true});
}
function validate(){
 const d=draft(),j=task(),t=tickets[scene()];
 if(j===4){
  if(!d.output)return "Run the local simulation with the work order settings first.";
  const bad=t.slice(1,6).findIndex((v,k)=>v!==d.setup[k]);
  if(bad>=0)return "Compare the "+["host","method","port list","observer","snapshot"][bad]+" with the work order. Open the hint for the exact setting.";
  if((d.text||"").trim().toLowerCase()!==t[7].toLowerCase())return "Read the simulated output once more. "+t[6];
  if(pos===max-1&&state.note.trim().split(/\s+/).length<8)return "Write a short handover with the page error and your next check. Your instructor reviews its reasoning.";
  return "";
 }
 const q=mission().qs[j];let match=false;
 if(q.kind==="text"){
  const a=(d.text||"").trim(),key=q.key[0];match=key.startsWith("-")?a===key:a.toLowerCase()===key.toLowerCase();
 }else {const a=[...(d.picks||[])],b=[...q.key];if(q.kind==="pair"){a.sort();b.sort();}match=a.join()===b.join();}
 return match?"":"Take another look. "+q.hint;
}
function check(){
 if(signed())return;const err=validate();if(err){message(err);return;}
 state.done++;save();el("answer").querySelectorAll("input,select,button,textarea").forEach(n=>n.disabled=true);message(task()===4?"Ticket filed. Your field report includes this output.":mission().qs[task()].why,true);
 el("check").hidden=true;el("next").hidden=false;el("next").focus({preventScroll:true});board();
}
el("answer").addEventListener("click",e=>{
 const b=e.target.closest("button");if(!b||signed())return;
 if(b.dataset.opt!==undefined){pick(Number(b.dataset.opt));return;}
 if(b.id==="run"){draft().output=readConsole(setup());el("terminal").textContent=draft().output;el("feedback").textContent="";beat=0;frameAge=0;clock=0;playing=state.motion;updateFrame();refreshMotion();save();}
});
el("answer").addEventListener("change",e=>{if(e.target.dataset.field===undefined||signed())return;const k=Number(e.target.dataset.field),v=setup();v[k]=e.target.value;if(k===1)v[2]=v[1]==="Discovery"?"—":v[2]==="—"?"443":v[2];draft().output="";draft().text="";save();el("answer").innerHTML=ticketUI();el("feedback").textContent="";el("answer").querySelector('[data-field="'+k+'"]').focus({preventScroll:true});});
el("answer").addEventListener("input",e=>{if(signed())return;if(e.target.id==="typed")draft().text=e.target.value;if(e.target.id==="note")state.note=e.target.value;save();});
function updateFrame(){const j=task(),i=scene(),m=mission();const words=j===4?["Read work order","Build local preview","Inspect saved result"]:m.qs[j].movie.split("|");
 el("frame").textContent="Frame "+(beat+1)+" / 3";el("caption").textContent=words[beat]+" · "+(j===4?tickets[i][0]:observations[i][j][beat]);
 el("screen").setAttribute("aria-label",words.join(", ")+". "+(j===4?tickets[i][0]:observations[i][j].join(", ")));
 el("rewind").disabled=beat===0;el("forward").disabled=beat===2;el("play").textContent=!state.motion?"Step replay":playing?"Pause replay":"Play replay";
}
function draw(){
 if(view==="map")panorama(el("landscape"),clock);
 if(view==="desk")drawTheatre(el("screen"),scene(),task(),beat,clock);
}
function tick(now){const dt=last?Math.min(.12,(now-last)/1000):0;last=now;clock+=dt;frameAge+=dt;if(view==="desk"&&frameAge>=3.4){frameAge=0;beat=(beat+1)%3;updateFrame();}draw();raf=requestAnimationFrame(tick);}
function refreshMotion(){document.documentElement.classList.toggle("still",!state.motion);cancelAnimationFrame(raf);last=0;draw();el("motion").textContent=state.motion?"Pause motion":"Enable motion";el("motion").setAttribute("aria-pressed",String(!state.motion));if(!document.hidden&&state.motion&&(view==="map"||(view==="desk"&&playing)))raf=requestAnimationFrame(tick);}
function step(k){beat=Math.max(0,Math.min(2,k));playing=false;frameAge=0;clock=.8;updateFrame();refreshMotion();}
el("rewind").onclick=()=>step(beat-1);el("forward").onclick=()=>step(beat+1);el("play").onclick=()=>{if(!state.motion){step((beat+1)%3);return;}playing=!playing;frameAge=0;updateFrame();refreshMotion();};
function motion(v){state.motion=v;playing=v;save();if(view==="desk")updateFrame();refreshMotion();}
el("motion").onclick=()=>motion(!state.motion);media.addEventListener("change",e=>motion(!e.matches));document.addEventListener("visibilitychange",refreshMotion);
el("dispatches").onclick=e=>{const b=e.target.closest("[data-mission]");if(b&&!b.disabled){const n=Number(b.dataset.mission)*5;show(state.done>=n+5?n:state.done);}};
el("map-button").onclick=el("home").onclick=mapPage;el("start").onclick=()=>state.done===max?finish():show(state.done);
el("previous").onclick=()=>show(pos-1);el("check").onclick=check;el("next").onclick=()=>pos===max-1?finish():show(pos+1);
el("guide").onclick=()=>el("manual").showModal();el("close").onclick=()=>el("manual").close();
function download(blob,name){const a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);}
el("export").onclick=()=>{if(state.done!==max)return;const lines=["ECHO RIDGE  /  OPERATOR FIELD REPORT"];missions.forEach((m,i)=>lines.push("\n"+m.title+"\n"+(state.drafts[i*5+4]?.output||"")));lines.push("\nHANDOVER\n"+state.note);download(new Blob([lines.join("\n")],{type:"text/plain;charset=utf-8"}),"Echo-Ridge-Field-Report.txt");};
el("certificate").onclick=()=>{if(state.done!==max)return;const name=el("name").value.trim();if(!name){el("download-msg").textContent="Enter your name to issue the certificate.";el("name").focus();return;}
 const cv=document.createElement("canvas");cv.width=1400;cv.height=900;const c=cv.getContext("2d");c.fillStyle="#f6f4ee";c.fillRect(0,0,1400,900);c.drawImage(el("landscape"),44,44,1312,345);c.fillStyle="#292c40";c.textAlign="center";
 function words(s,y,font){c.font=font;c.fillText(s,700,y,1240);}words("ECHO RIDGE OBSERVATORY",458,"bold 25px monospace");words("Certificate of Completion",550,"bold 68px Georgia");words(name,660,"italic 74px Georgia");words("Nmap Field Station",744,"bold 42px Georgia");words("Network discovery, packet interpretation and service inventory",808,"27px sans-serif");
 cv.toBlob(b=>{if(b){download(b,"Echo-Ridge-Certificate.png");el("download-msg").textContent="Certificate download started.";}},"image/png");};
el("landscape").width=1100;el("landscape").height=430;el("screen").width=650;el("screen").height=204;mapPage();

// The bench repeats one recorded SYN observation with physical-style patch controls.
let benchDesk="Staff",benchPort="443";
const readings=[
 ["Staff","22","closed","The probe reached the host. The host returned RST."],
 ["Staff","80","filtered","The boundary log records a deny. No server reply was observed."],
 ["Staff","443","open","The server returned SYN/ACK. A listener answered."],
 ["Guest","443","filtered","The boundary log records a guest-policy deny. The server state is unresolved from this desk."]
];
function patchDesk(desk,port){
 benchDesk=desk;benchPort=desk==="Guest"?"443":port;
 document.querySelectorAll("[data-desk]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.desk===desk)));
 document.querySelectorAll("[data-port]").forEach(b=>{b.disabled=desk==="Guest"&&b.dataset.port!=="443";b.setAttribute("aria-pressed",String(b.dataset.port===benchPort));});
 el("line-view").className="line-view";el("bench-result").textContent=desk+" desk connected to jack "+benchPort+". Send a pulse to trace this route.";
}
el("bench").onclick=()=>el("bench-dialog").showModal();el("close-bench").onclick=()=>el("bench-dialog").close();
el("benches").onclick=e=>{if(e.target.dataset.desk)patchDesk(e.target.dataset.desk,benchPort);};
el("ports").onclick=e=>{if(e.target.dataset.port)patchDesk(benchDesk,e.target.dataset.port);};
el("pulse").onclick=()=>{const [,port,result,why]=readings.find(r=>r[0]===benchDesk&&r[1]===benchPort);
 const line=el("line-view");line.className="line-view";void line.offsetWidth;line.classList.add(result);
 const reading=benchDesk+" · "+port+"/tcp · "+result;el("bench-result").textContent=reading+". "+why;
 const item=document.createElement("li");item.textContent=reading;el("readings").prepend(item);while(el("readings").children.length>5)el("readings").lastElementChild.remove();
};
el("wipe").onclick=()=>{el("readings").replaceChildren();patchDesk(benchDesk,benchPort);};

