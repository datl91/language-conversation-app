/* The class as an animated video. The voice stays the class player's (index.html); this file draws what is seen while it speaks:
   Frau Weber at her board for the rule, the people of the scene in their place, a picture for the words that are heard,
   and subtitles in which the spoken word is marked. The drawings are in scenes.js, the grammar pictures in visuals.js.

   One line of the class = one shot (vShot). The player calls
     vOpen()        a class was opened            vShow(i)         line i is the current one
     vStart(ms)     the voice began the line      vHeard(ms)       the voice says how far it is (Claude's voice)
     vChar(c,text)  the voice is at a letter (device voice)        vState(playing)  play or pause
   Where the voice is between two reports is estimated from the length of the words. */
const V={on:true,i:-1,shot:null,words:[],caps:[],cap:-1,w:-1,len:0,ms:0,t:0,live:false,playing:false,keys:{},forms:new Set(),heard:0,scale:1,timer:null,full:false,cue:null};
const vSvg=(id,cls="")=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true">${VID_THINGS[id]}</svg>`;
const vNorm=t=>String(t).toLowerCase().replace(/[^\p{L}\p{N}₂-]/gu,"");
const vThing=w=>{ const n=vNorm(w); if(n.length<2) return null; const f=VID_WORDS.find(([,re,noun])=>re.test(n)&&(!noun||/^\P{L}*\p{Lu}/u.test(w))); return f?f[0]:null; };
const vWhere=t=>{ const f=VID_WHERE.find(([,re])=>re.test(t)); return f?f[0]:null; };
const vDe=x=>Array.isArray(x)?x[0]:x||"";

/* ---- When is which word spoken? ---- */
// Words of a line with their start in seconds at the voice's own pace.
function vWords(text){
  const out=[]; let t=0; const re=/\S+/g; let m;
  while((m=re.exec(text))){
    const w=m[0], n=spoken(w).length; out.push({w,at:m.index,t,d:(n+1)/CPS});
    t+=(n+1)/CPS; if(/[.!?…]["“”»')]*$/.test(w)&&!/^(Dr|\d+)\.$/.test(w)){ out[out.length-1].end=1; t+=SENT_REST; } else if(/[,;:]$/.test(w)) t+=.12;
  }
  return out;
}
// Subtitles: one sentence at a time; a long one is cut at a comma or before "und", "aber", "dass" …
function vCaps(words){
  const caps=[]; let a=0, len=0;
  const cut=b=>{ if(b>a){ caps.push([a,b]); a=b; len=0; } };
  words.forEach((x,k)=>{ len+=x.w.length+1; const next=words[k+1];
    if(x.end) cut(k+1);
    else if(next&&len>44&&(/[,;:]$/.test(x.w)||/^(und|aber|oder|dass|weil|wenn|denn)$/.test(next.w))) cut(k+1);
    else if(len>78&&words.length-k>3) cut(k+1); });
  cut(words.length); return caps;
}
function vNow(){ return V.ms+(V.live&&V.playing?performance.now()-V.t:0); }
function vAnchor(ms){ V.ms=ms; V.t=performance.now(); V.live=true; }
const vPace=()=>AC.rate*BASE;
// A line is over: how long it really took corrects the estimate for the next ones.
function vLearn(){
  const x=V.words, t=V.heard/1000*vPace(), n=x.reduce((s,w)=>s+(w.end?1:0),0)-1, len=x.reduce((s,w)=>s+w.w.length+1,0); V.heard=0;
  if(len>60&&t>2) CPS=Math.max(9,Math.min(20,(CPS+len/Math.max(1,t-Math.max(0,n)*SENT_REST))/2));
}
function vStart(ms){ vAnchor(ms||0); vTick(); }
function vHeard(ms){ V.heard=ms; if(Math.abs(vNow()-ms)>150||!V.live) vAnchor(ms); }
function vChar(c,text){
  const x=c/Math.max(1,text.length)*(AC.sc.lines[AC.i]||{text:""}).text.length; let k=0; while(k<V.words.length-1&&V.words[k+1].at<=x+1) k++;
  if(V.words[k]) vAnchor(V.words[k].t/vPace()*1000);
}
function vTick(){
  if(!V.shot) return;
  const s=vNow()/1000*vPace()*V.scale; let k=0; while(k<V.words.length-1&&V.words[k+1].t<=s) k++;
  const x=V.words[k], talk=V.live&&V.playing&&x&&s<x.t+x.d; $("vStage").classList.toggle("talking",!!talk);
  if(V.live&&k!==V.w) vWord(k);
}
// The voice is at word k: subtitle, picture for the word, and whatever the board shows for it.
function vWord(k,quiet){
  const from=k<V.w||V.w<0?0:V.w+1; V.w=k;
  const c=V.caps.findIndex(([a,b])=>k>=a&&k<b); if(c!==V.cap) vCaption(c);
  [...$("vSub").children].forEach((e,j)=>{ const n=V.caps[c][0]+j; e.className=(V.words[n].form?"form ":"")+(n<k?"said":n===k&&!quiet?"now":""); });
  for(let j=from;j<=k;j++){ const cue=V.shot.cues.find(q=>q.w===j); if(cue) vCue(cue); }
  if(V.shot.at) V.shot.at(k,quiet);
}
function vCaption(c){
  V.cap=c; const [a,b]=V.caps[c]||[0,0]; if(V.cue&&c>0&&V.cue.w<V.caps[c-1][0]) vCue(null); // a picture stays for its own subtitle and the next
  $("vSub").replaceChildren(...V.words.slice(a,b).map(x=>el("span","",x.w)));
  $("vSub").querySelectorAll("span+span").forEach(e=>e.before(" "));
}

/* ---- The stage: layers that are only drawn anew when they change ---- */
function vLayer(name,key,draw){ if(V.keys[name]===key) return false; V.keys[name]=key; draw($("v"+name)); return true; }
function vPlace(id){
  vLayer("Bg",id,e=>{ const old=e.lastElementChild, n=el("div","v-bg"); n.innerHTML=`<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${(VID_PLACES[id]||VID_PLACES.wohn)()}</svg>`;
    e.append(n); while(e.children.length>2) e.firstElementChild.remove(); if(old){ old.classList.add("off"); setTimeout(()=>old.remove(),600); } });
}
// cast: [{id, look, pos, name}]; talks: the id of the one who speaks
function vCast(cast,talks){
  vLayer("Cast",cast.map(p=>p.id+p.pos+(p.look.phone||"")).join("|"),e=>{ e.replaceChildren(...cast.map(p=>{
    const d=el("div",`v-p ${p.pos}${p.look.kind?" kind":""}`); d.dataset.who=p.id; d.innerHTML=vidPerson(p.look); if(p.name) d.append(el("span","v-name",p.name,"de")); return d; })); });
  [...$("vCast").children].forEach(d=>{ d.classList.toggle("talk",d.dataset.who===talks); d.classList.toggle("wait",!!talks&&d.dataset.who!==talks); });
}
function vBoard(key,make,cls=""){
  vLayer("Board",key,e=>{ const b=key?make():null; e.className="v-board "+cls+(b?" on":""); e.replaceChildren(...(b?[b]:[])); if(b) vFit(); });
}
// Board content keeps its shape and is scaled to the board.
function vFit(){
  const e=$("vBoard"), b=e.firstElementChild; if(!b||!e.clientWidth) return;
  const cs=getComputedStyle(e), W=e.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight), H=e.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom);
  let s=Math.min(2,Math.max(1.1,W/420)); b.style.transformOrigin="0 0";
  for(;s>.42;s-=.04){ b.style.width=W/s+"px"; if(b.offsetHeight*s<=H&&b.scrollWidth<=b.clientWidth+1&&![...b.querySelectorAll(".vw")].some(w=>w.scrollWidth>w.clientWidth+1)) break; }
  b.style.transform=`translate(${0}px,${Math.max(0,(H-b.offsetHeight*s)/2)}px) scale(${s})`;
}
function vCue(q){
  if(q===V.cue) return; V.cue=q; const e=$("vThing"); if(!q||V.shot.nothing){ e.className="v-thing"; return; }
  if(q.place) vPlace(q.place);
  e.className="v-thing "+(V.shot.thing||""); e.innerHTML=vSvg(q.id); void e.offsetWidth; e.classList.add("on");
}
const vCues=words=>{ const out=[]; words.forEach((x,w)=>{ const id=vThing(x.w); if(id&&(!out.length||out[out.length-1].id!==id)) out.push({w,id}); }); return out; };

/* ---- What a line looks like ---- */
const vWeber={id:"weber",look:vidLook("weber")};
const vYou={id:"du",look:vidLook("du")};
// Everything on the board that can light up when its word is spoken.
function vHits(box){
  return [...box.querySelectorAll(".vb,mark,td,th,.vc b,.vr p,.v-line")].map(e=>({e,strong:e.matches("mark,.hl,b")||!!e.querySelector("mark"),words:new Set(e.textContent.split(/\s+/).map(vNorm).filter(Boolean)),n:e.textContent.trim().split(/\s+/).length})).filter(h=>h.n<4);
}
function vRows(fig){ // the parts of a grammar picture, in the order in which they appear
  const rows=[];
  fig.querySelectorAll(".v-satz").forEach(g=>{ const by={}; [...g.children].forEach(x=>{ if(x.className==="vh") return; const r=Math.floor((parseInt(x.style.gridRowStart)||2)/2); (by[r]=by[r]||[]).push(x); }); rows.push(...Object.values(by)); });
  fig.querySelectorAll(".v-tab tr:not(:first-child)").forEach(x=>rows.push([x]));
  fig.querySelectorAll(".v-bau>.vr,.v-zeit>.vr,.v-skala>.vr,.vc").forEach(x=>rows.push([x]));
  return rows;
}
function vMark(text){ // a sentence with the forms of this class marked
  const e=el("span"); String(text).split(/(\s+)/).forEach(w=>{ if(V.forms.has(vNorm(w))) e.append(el("mark","",w)); else e.append(w); }); return e;
}
function vTeach(i,l){
  const c=AC.c, L=AC.sc.lines, p=c.points[l.v.p], ex=l.v.k==="ex"; let a=i, b=i;
  const same=x=>x&&x.v&&x.v.p===l.v.p&&(x.v.k==="head"||x.v.k==="say"); while(same(L[a-1])) a--; if(!ex) while(same(L[b+1])) b++;
  const pic=!ex&&(p.pic||acPics(c)[l.v.p]), all=L.slice(a,b+1).reduce((s,x)=>s+x.text.length,0), before=L.slice(a,i).reduce((s,x)=>s+x.text.length,0);
  let rows=[], hits=[], exWords=[];
  const key=`t${l.v.p}${pic?"p":"e"}`;
  const make=()=>{
    const d=el("div","v-sheet"); if(p.title) d.append(el("h3","",p.title,"de"));
    const v=pic&&visEl(pic);
    if(v){ v.querySelector("figcaption button").remove(); d.append(v); vRows(v).forEach((r,k)=>r.forEach(x=>{ x.classList.add("rv"); x.dataset.r=k; })); const f=v.querySelector("figcaption"); if(!f.textContent) f.remove(); else { f.classList.add("rv"); f.dataset.r="z"; } }
    else p.ex.forEach(([de],k)=>{ const r=el("div","v-line rv",null,"de"); r.dataset.r=k; r.append(vMark(de)); d.append(r); });
    return d;
  };
  return {key,place:"klasse",cast:[{...vWeber,pos:"desk"}],talks:"weber",board:make,thing:"corner",
    ready(){ const B=$("vBoard"); rows=[]; B.querySelectorAll(".rv").forEach(x=>{ const r=x.dataset.r==="z"?999:+x.dataset.r; (rows[r]=rows[r]||[]).push(x); }); hits=vHits(B);
      if(ex){ let n=0; exWords=p.ex.map(([de])=>{ const a=n; n+=de.split(/\s+/).length; return [a,n]; }); } },
    at(k,quiet){
      const done=(before+(V.words[k]||{at:0}).at)/Math.max(1,all), list=rows.filter((r,n)=>r&&n<999), show=(r,on)=>r.forEach(x=>x.classList.toggle("in",on));
      if(ex){ list.forEach((r,n)=>{ const [a,b]=exWords[n]||[0,0]; show(r,true); r.forEach(x=>x.classList.toggle("now",!quiet&&k>=a&&k<b)); }); return; }
      const upto=quiet&&l.v.k==="head"&&!k?-1:Math.floor(done/.72*list.length); list.forEach((r,n)=>show(r,n<=upto||r.some(x=>x.classList.contains("hitrow")&&n<=upto+2)));
      if(rows[999]) show(rows[999],done>.72);
      if(quiet) return; const w=vNorm((V.words[k]||{w:""}).w); if(!w) return;
      hits.forEach(h=>{ if(h.words.has(w)&&(h.strong||w.length>3)){ const row=h.e.closest(".rv"); if(row&&!row.classList.contains("in")) row.classList.add("in","hitrow"); h.e.classList.remove("hit"); void h.e.offsetWidth; h.e.classList.add("hit"); } });
    }};
}
// Two or three people in the place of the scene; the second time, their stories come to life behind them.
function vTalk(l,again){
  const c=AC.c, ids=Object.keys(c.speakers), pos=ids.length>2?["l3","m3","r3"]:ids.length>1?["l","r"]:["m"], place=vSetting(c), phone=place==="telefon";
  const cast=ids.map((k,n)=>({id:k,pos:pos[n]||"r",name:c.speakers[k],look:{...vidLook(c.speakers[k],n,c.id),phone:phone&&n<2}}));
  const away=again&&vWhere(l.text), said=ids.includes(l.who)?l.who:null;
  if(away&&away!==place&&VID_PLACES[away]&&said) return {place:away,cast:[{...cast.find(p=>p.id===said),id:said+"!",pos:"solo"}],talks:said+"!",thing:"story"};
  return {place,cast,talks:said,thing:"talk "+(said?pos[ids.indexOf(said)]:"")};
}
function vSetting(c){ return VID_SETTING[c.id]||vWhere(vDe(c.scene)+" ")||vWhere(c.title+" "+(c.topic||""))||"wohn"; }
// "Situation. Sie sagen: Satz." → what happens, then what one says, in a speech bubble.
function vUse(l){
  const m=/^(.*?):\s+(?!.*:\s)(.+)$/s.exec(l.text), say=m?m[2]:"", w0=m?m[1].split(/\s+/).length:0;
  return {place:vWhere(m?m[1]:l.text)||vWhere(l.text)||"strasse",cast:[{...vYou,pos:"solo"}],talks:"du",thing:"story",bubble:say&&{key:l.text,text:say,from:w0}};
}
function vCard(i,l){
  const [word,mean,ex]=l.v.v, g=/^(der|die|das)\s/.exec(word), id=word.split(/\s+/).map(vThing).find(Boolean), n1=l.text.indexOf(mean)>0?l.text.slice(0,l.text.indexOf(mean)).trim().split(/\s+/).length:1, n2=ex?l.text.trim().split(/\s+/).length-String(ex).trim().split(/\s+/).length:1e9;
  return {key:"w"+i,place:"klasse",cast:id?[]:[{...vWeber,pos:"solo"}],talks:"weber",nothing:!!id,thing:"story",cls:"word "+(id?"":"plain ")+(g?"g-"+{der:"m",die:"f",das:"n"}[g[1]]:""),
    board(){ const d=el("div","v-card"); if(id) d.insertAdjacentHTML("beforeend",vSvg(id,"big")); const t=el("div","v-ct",null,"de"), h=el("b","v-w"); if(g) h.append(el("i","",g[1]+" "),word.slice(g[0].length)); else h.textContent=word;
      t.append(h,el("p","rv",mean)); if(ex){ const x=el("p","rv v-ex"); x.append(vMark(ex)); t.append(x); } d.append(t); return d; },
    at(k){ const r=$("vBoard").querySelectorAll(".rv"); if(r[0]) r[0].classList.toggle("in",k>=n1); if(r[1]) r[1].classList.toggle("in",k>=n2); }};
}
function vNote(l){
  const c=AC.c, q=l.v.q, core=t=>vNorm(t.replace(/\s/g,"")), d=c.dialogue.find(x=>core(x[1]).includes(core(q)))||c.dialogue[0], s=vTalk({who:d[0],text:""});
  return {...s,cast:s.cast.filter(p=>p.id===d[0]).map(p=>({...p,pos:"solo"})),thing:"story",nothing:true,bubble:{key:q,text:q,from:0,keep:true}};
}
function vShot(i){
  const l=AC.sc.lines[i], c=AC.c, S=AC.sc.sections, last=S.length-1, k=l.v&&l.v.k;
  if(k==="head"||k==="say"||k==="ex") return vTeach(i,l);
  if(k==="use") return l.text.startsWith("Und so benutzen")?{place:"strasse",cast:[{...vYou,pos:"solo"}],nothing:true}:vUse(l);
  if(k==="word") return vCard(i,l);
  if(k==="note") return vNote(l);
  if(/^[ABC]$/.test(l.who)) return vTalk(l,S[l.s]==="Noch einmal hören");
  if(S[l.s]==="Hören"||S[l.s]==="Noch einmal hören"){ const s=vTalk(l); s.talks=null; s.nothing=true; return s; }
  const teacher={place:"klasse",cast:[{...vWeber,pos:"desk"}],talks:"weber",thing:"corner"};
  if(l.s===last&&c.points.length) return {...teacher,key:"end",nothing:true,board(){ const d=el("div","v-sheet"); d.append(el("h3","","Das können Sie jetzt","de")); c.points.forEach(p=>{ if(p.title){ const r=el("div","v-line rv tick",p.title,"de"); d.append(r); } }); return d; },
    at(){ const r=[...$("vBoard").querySelectorAll(".rv")], first=AC.sc.lines.findIndex(x=>x.s===last), done=(i-first+(V.w+1)/Math.max(1,V.words.length))/Math.max(1,AC.sc.lines.length-first); r.forEach((x,n)=>x.classList.toggle("in",done>=(n+.5)/r.length*.6)); }};
  return {...teacher,key:"title",board(){ const d=el("div","v-title"); d.append(el("small","",c.level),el("b","",c.title,"de")); return d; }};
}

/* ---- Called by the class player ---- */
function vOpen(){
  V.i=-1; V.keys={}; ["vBg","vCast","vBoard","vBubble","vThing"].forEach(k=>$(k).replaceChildren()); V.cue=null;
  // The forms this class is about: every word with a marked part in its grammar pictures.
  V.forms=new Set(); AC.c.points.forEach((p,i)=>{ const v=p.pic||acPics(AC.c)[i]; if(v) Object.keys(v).filter(k=>VIS_KINDS[k]).forEach(k=>v[k].forEach(r=>{ if(typeof r==="string"&&!r.startsWith("nein|")) r.split("|").forEach(cell=>(cell.match(/[^\s*]*\*[^*\s]+\*[^\s*]*/g)||[]).forEach(w=>{ w=vNorm(w); if(w.length>1) V.forms.add(w); })); })); });
}
function vShow(i){
  const l=AC.sc&&AC.sc.lines[i]; if(!l||!V.on) return; V.i=i;
  const s=V.shot=vShot(i); V.words=vWords(l.text); V.caps=vCaps(V.words); V.cap=-1; V.w=-1; V.live=false; V.ms=0;
  const x=V.words[V.words.length-1]; V.len=x?x.t+x.d:1; V.scale=1;
  const role=l.v&&l.v.k; if(/^[ABC]$/.test(l.who)||role==="use"||role==="ex") V.words.forEach(w=>{ w.form=V.forms.has(vNorm(w.w)); });
  s.cues=s.nothing?[]:vCues(V.words).filter(q=>s.thing!=="corner"||!/^(frage|sprechen|schule|deutsch)$/.test(q.id)); // words about the lesson itself need no picture
  const st=$("vStage"); st.className=st.className.replace(/ ?shot-\S+/g,"")+" shot-"+(s.board?s.cls?"word":"board":"scene");
  vCue(null); vPlace(s.place); vCast(s.cast,s.talks); vBoard(s.key||"",s.board,s.cls||"");
  const b=s.bubble; vLayer("Bubble",b?b.key:"",e=>{ e.className="v-bubble"+(b&&b.text.length>75?" long":""); e.replaceChildren(...(b?[vMark(b.text)]:[])); });
  if(b){ const at=s.at, e=$("vBubble"); s.at=(k,q)=>{ e.classList.toggle("on",k>=b.from); at&&at(k,q); }; }
  if(s.ready) s.ready();
  $("vWho").textContent=/^[ABC]$/.test(l.who)?AC.c.speakers[l.who]||"":""; $("vEn").textContent=l.en||"";
  vCaption(0); vWord(0,true);
}
function vSilent(sec){ V.scale=V.len/vPace()/Math.max(1,sec-.6); vStart(0); } // no voice at all: the words follow the reading pace
function vState(playing){
  if(playing!==V.playing){ V.ms=vNow(); V.t=performance.now(); V.playing=playing; }
  const st=$("vStage"); st.classList.toggle("on",playing); if(!playing) st.classList.remove("talking");
  clearInterval(V.timer); V.timer=playing&&V.on?setInterval(vTick,60):null;
}
function vMode(on){
  V.on=on; LS.set("ac_view",on?"video":"text"); $("vWrap").hidden=!on; $("acText").hidden=on; if(!on) vFull(false);
  $("acModes").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.acMode==="video")===on));
  if(!AC.sc) return; if(on){ vShow(AC.i); vFit(); } vState(AC.state==="playing"); if(!on) acMark(AC.i);
}
function vFull(on){
  if(V.full===on) return; V.full=on; document.body.classList.toggle("vfull",on); $("vFullBtn").setAttribute("aria-label",on?"Leave full screen":"Full screen");
  const d=document.documentElement; try{ if(on&&d.requestFullscreen) d.requestFullscreen().catch(()=>{}); else if(!on&&document.fullscreenElement) document.exitFullscreen().catch(()=>{}); }catch(e){}
  vFit();
}
document.addEventListener("fullscreenchange",()=>{ if(!document.fullscreenElement) vFull(false); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape"&&V.full&&!document.querySelector("dialog[open]")) vFull(false); });
if(typeof ResizeObserver!=="undefined"){ const vSize=new ResizeObserver(vFit); document.addEventListener("DOMContentLoaded",()=>vSize.observe($("vPic"))); }
document.addEventListener("DOMContentLoaded",()=>{
  $("vPic").onclick=e=>{ if(!e.target.closest("button")||e.target.closest("#vPlay")) acToggle(); };
  $("vFullBtn").onclick=()=>vFull(!V.full);
  $("acModes").onclick=e=>{ const b=e.target.closest("[data-ac-mode]"); if(b) vMode(b.dataset.acMode==="video"); };
});
