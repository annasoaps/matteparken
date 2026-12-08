/* Volymverkstan: kub, rätblock och prismor för Matteparken, högstadiet. */
(() => {
  "use strict";
  const MZ = window.Mattezoo;
  if (!MZ?.math || !MZ?.storage) return;
  const $ = id => document.getElementById(id);
  const ID = "geometryVolume";
  const VIEW = "geometryVolumeView";
  const ROUND_SIZE = 4;
  const names = {cube:"Kub",cuboid:"Rätblock",triangle:"Triangelprisma",base:"Prisma med given basyta"};
  const hiddenViews = ["officeHome","gameShelfDrawer","rewardShelfDrawer","fieldGuideView",
    "seedQuestView","dailyQuestView","multiplicationView","equationsView","pow10View",
    "fractionDecimalView","fractionArithmeticView","mgnView","percentConvertView",
    "sharePartView","prefixMatchView","unitConvertView","statisticsView",
    "scientificNotationView","percentChangeView","wholeView","percentPartView",
    "interestView","geometryPerimeterView","geometryAreaView","activityView"];
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  let current = null;

  function newQuestion(shape) {
    const unit = pick(["cm","cm","dm","m"]);
    const q = {shape,unit};
    if(shape === "cube") {
      q.a=pick([3,4,5,6,7,8,9]);
      q.answer=q.a ** 3;
      q.story="En kubformad odlingslåda har lika långa kanter.";
    } else if(shape === "cuboid") {
      q.length=pick([5,6,7,8,9,10,12]);
      q.width=pick([2,3,4,5,6]);
      q.height=pick([3,4,5,6,7,8]);
      q.answer=q.length*q.width*q.height;
      q.story="Parkens förråd har fått en låda som är formad som ett rätblock.";
    } else if(shape === "triangle") {
      q.base=pick([4,6,8,10,12]);
      q.triangleHeight=pick([3,4,5,6,7,8]);
      q.length=pick([3,4,5,6,7,8]);
      q.answer=q.base*q.triangleHeight/2*q.length;
      q.story="Ett litet växthus har formen av ett triangelprisma. Triangelns bas, triangelns höjd och prismats höjd (avståndet mellan trianglarna) är markerade.";
    } else {
      q.baseArea=pick([12,16,18,20,24,30,36,40,48]);
      q.height=pick([3,4,5,6,8,10]);
      q.answer=q.baseArea*q.height;
      q.story="Ett sexkantigt torn ska byggas i parken. Basytans area är redan uträknad.";
    }
    return q;
  }
  function newRound(){
    return ["cube","cuboid","triangle","base"].map(newQuestion);
  }
  function number(value){
    const raw=String(value??"").trim().replace(/[\s\u00a0\u202f]/g,"").replace(",",".");
    if(!/^\d+(?:\.\d+)?$/.test(raw))return NaN;
    return Number(raw);
  }
  function label(x,y,t,anchor="middle"){
    return '<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'" class="vol-label">'+t+'</text>';
  }
  function polygon(points,kind){
    return '<polygon class="vol-'+kind+'" points="'+points+'"/>';
  }
  function illustration(q) {
    const u=q.unit;
    let art="";
    if(q.shape==="cube" || q.shape==="cuboid"){
      const a=q.shape==="cube" ? q.a : q.length;
      const b=q.shape==="cube" ? q.a : q.width;
      const h=q.shape==="cube" ? q.a : q.height;
      art+=polygon("86,101 221,101 266,67 131,67","top");
      art+=polygon("221,101 266,67 266,188 221,222","side");
      art+='<rect class="vol-front" x="86" y="101" width="135" height="121"/>';
      art+=label(153,248,(q.shape==="cube"?"a = ":"l = ")+a+" "+u);
      art+=label(54,159,(q.shape==="cube"?"a = ":"h = ")+h+" "+u);
      art+=label(278,70,(q.shape==="cube"?"a = ":"b = ")+b+" "+u,"start");
    } else if(q.shape==="triangle"){
      art+=polygon("145,173 280,173 212,57","back");
      art+=polygon("70,209 137,93 212,57 145,173","top");
      art+=polygon("205,209 280,173 212,57 137,93","side");
      art+=polygon("70,209 205,209 137,93","front");
      art+='<line x1="137" y1="93" x2="137" y2="209" class="vol-dash"/>';
      art+='<path d="M137 198h11v11" class="vol-angle"/>';
      art+=label(132,240,"b = "+q.base+" "+u);
      art+=label(157,171,"hₜ = "+q.triangleHeight+" "+u,"start");
      art+=label(260,105,"h = "+q.length+" "+u,"start");
    } else {
      art+=polygon("152,85 214,55 260,81 260,138 214,164 152,138","back");
      art+=polygon("106,115 168,89 214,55 152,85","top");
      art+=polygon("218,115 260,81 260,138 218,170","side");
      art+=polygon("106,115 168,89 218,115 218,170 168,196 106,170","front");
      art+=label(164,140,"B = "+q.baseArea+" "+u+"²");
      art+=label(164,159,"(basyta)");
      art+=label(263,62,"h = "+q.height+" "+u,"start");
    }
    return '<svg class="vol-svg" viewBox="0 0 390 260" role="img" aria-label="'+names[q.shape]+' med angivna mått">'
      +'<rect class="vol-paper" x="2" y="2" width="386" height="256" rx="18"/>'
      +art+'</svg>';
  }
  function calculation(q){
    const u=q.unit+"³";
    if(q.shape==="cube")return "B = "+q.a+" × "+q.a+" = "+q.a*q.a+" "+q.unit+"². V = B × h = "+q.a*q.a+" × "+q.a+" = "+q.answer+" "+u;
    if(q.shape==="cuboid")return "B = "+q.length+" × "+q.width+" = "+q.length*q.width+" "+q.unit+"². V = B × h = "+q.length*q.width+" × "+q.height+" = "+q.answer+" "+u;
    if(q.shape==="triangle")return "B = "+q.base+" × "+q.triangleHeight+" ÷ 2 = "+(q.base*q.triangleHeight/2)+" "+q.unit+"². V = B × h = "+(q.base*q.triangleHeight/2)+" × "+q.length+" = "+q.answer+" "+u;
    return "V = B × h = "+q.baseArea+" × "+q.height+" = "+q.answer+" "+u;
  }
  function hintText(q){
    if(q.shape==="cube")return "Börja med den kvadratiska basytan: B = sida × sida. Multiplicera sedan basytans area med kubens höjd.";
    if(q.shape==="cuboid")return "Räkna basytan: längd × bredd. Multiplicera sedan med höjden.";
    if(q.shape==="triangle")return "Börja med triangelns area: bas × triangelns höjd ÷ 2. Multiplicera sedan med prismats höjd, alltså avståndet mellan trianglarna.";
    return "Basyta B är redan uträknad. Använd V = B × h.";
  }
  function updateCones(){
    const node=$(VIEW)?.querySelector(".vol-cones");
    if(node)node.textContent=MZ.storage.getNaturePoints();
  }
  function init(){
    const anchor=$("statisticsView");
    if(!anchor || $(VIEW))return;
    const node=document.createElement("div");
    node.id=VIEW;
    node.className="hidden vol-game";
    anchor.parentNode.insertBefore(node,anchor);

    const card=document.createElement("button");
    card.id="openGeometryVolume";
    card.type="button";
    card.className="game-card";
    card.innerHTML='<span class="shelf-cover" aria-hidden="true"><span class="shelf-volume">18</span>'
      +'<span class="shelf-symbol">V = B × h</span><span class="shelf-cover-rule"></span></span>'
      +'<strong>Volymverkstan</strong><span class="shelf-description">'
      +'Beräkna volymen av kuber, rätblock och prismor. Fyra uppgifter ger 10 kottar.'
      +'</span><span class="shelf-play" aria-hidden="true">Spela <span>↗</span></span>';
    const after=$("openGeometryArea") || $("openGeometryPerimeter") || $("openInterest");
    if(after)after.insertAdjacentElement("afterend",card);
    else $("gameShelfDrawer")?.append(card);
    card.addEventListener("click",open);
  }
  function open(){
    hiddenViews.forEach(id=>$(id)?.classList.add("hidden"));
    current={questions:newRound(),index:0,solved:false,completed:false,reward:0,rewarded:false};
    $(VIEW)?.classList.remove("hidden");
    render();
  }
  function back(){
    $(VIEW)?.classList.add("hidden");
    $("officeHome")?.classList.remove("hidden");
    current=null;
  }
  function showHint(){
    if(!current || current.solved)return;
    const q=current.questions[current.index];
    const hint=$(VIEW).querySelector(".vol-hint");
    hint.textContent="💡 "+hintText(q);
    hint.classList.remove("hidden");
  }
  function check(event){
    event.preventDefault();
    if(!current || current.solved)return;
    const q=current.questions[current.index];
    const view=$(VIEW), field=view.querySelector(".vol-answer");
    const guess=number(field.value);
    const feedback=view.querySelector(".vol-feedback");
    if(!Number.isFinite(guess)){
      feedback.textContent="Skriv ett tal. Använd komma eller punkt om du behöver decimaler.";
      feedback.className="vol-feedback vol-error";
      field.focus();
      return;
    }
    if(Math.abs(guess-q.answer)>0.000001){
      feedback.textContent="Inte riktigt ännu. Kontrollera basytan och höjden. Du kan använda ledtråden!";
      feedback.className="vol-feedback vol-error";
      field.classList.add("vol-wrong");
      return;
    }
    current.solved=true;
    field.disabled=true;
    field.classList.remove("vol-wrong");
    MZ.math.recordQuestion({gameId:ID,shape:q.shape,part:current.index+1});
    feedback.textContent="✅ Rätt! Bra räknat.";
    feedback.className="vol-feedback vol-success";
    view.querySelector(".vol-solution").textContent="En möjlig uträkning: "+calculation(q);
    view.querySelector(".vol-solution").classList.remove("hidden");
    view.querySelector(".vol-check").classList.add("hidden");
    view.querySelector(".vol-hint-btn").classList.add("hidden");
    const next=view.querySelector(".vol-next");
    next.classList.remove("hidden");
    if(current.index===ROUND_SIZE-1 && !current.completed){
      current.completed=true;
      try{
        const result=MZ.math.completeActivity({gameId:ID,type:"four-volume-round",questions:ROUND_SIZE});
        current.rewarded=Boolean(result?.rewarded);
        current.reward=Math.max(0,Number(result?.rewardNP)||0);
      }catch(error){
        console.error("Volymverkstans kottbelöning kunde inte registreras.",error);
      }
      updateCones();
      if(!current.rewarded){
        feedback.textContent="✅ Alla fyra rätt! Kottbelöningen kunde inte registreras. Be läraren kontrollera.";
      }
    }
    next.focus();
  }
  function finish(){
    if(!current?.completed)return;
    const view=$(VIEW);
    view.innerHTML='<div class="trainer-head"><div><button class="secondary vol-back" type="button">← Till parkkontoret</button>'
      +'<h2>📦 Volymverkstan</h2></div><div class="pill">🌰 <span class="vol-cones">'+MZ.storage.getNaturePoints()+'</span> kottar</div></div>'
      +'<div class="trainer-panel vol-panel vol-finish"><div class="vol-trophy">🏆 🌲</div><h3>Fyra figurer klara!</h3>'
      +'<p>Du har beräknat volym på kuber, rätblock och prismor. Kom ihåg: volym = basyta × höjd.</p>'
      +'<p class="vol-reward">'+(current.rewarded?"+ "+current.reward+" kottar 🌰":"Ingen kottbelöning registrerades")+'</p>'
      +'<div class="vol-actions"><button class="primary vol-again" type="button">Fyra nya uppgifter</button>'
      +'<button class="secondary vol-exit" type="button">Till parkkontoret</button></div></div>';
    view.querySelector(".vol-back").addEventListener("click",back);
    view.querySelector(".vol-exit").addEventListener("click",back);
    view.querySelector(".vol-again").addEventListener("click",open);
  }
  function render(){
    if(!current)return;
    const q=current.questions[current.index],view=$(VIEW);
    view.innerHTML='<div class="trainer-head"><div><button class="secondary vol-back" type="button">← Till parkkontoret</button>'
      +'<h2>📦 Volymverkstan</h2><p class="muted">Fyra uppgifter · 10 kottar när alla är rätt</p></div>'
      +'<div class="pill">🌰 <span class="vol-cones">'+MZ.storage.getNaturePoints()+'</span> kottar</div></div>'
      +'<div class="trainer-panel vol-panel"><div class="vol-progress"><strong>Uppgift '+(current.index+1)+' av '+ROUND_SIZE+'</strong>'
      +'<span>'+names[q.shape]+'</span></div><div class="vol-track"><div style="width:'+(current.index/ROUND_SIZE*100)+'%"></div></div>'
      +'<p class="vol-story">'+q.story+'</p><h3>Hur stor är figurens volym?</h3>'
      +'<div class="vol-figure">'+illustration(q)+'</div>'
      +'<p class="vol-note">Figuren är inte alltid skalenlig. Svara i '+q.unit+'³. Tänk på skillnaden mellan area ('+q.unit+'²) och volym ('+q.unit+'³).</p>'
      +'<div class="vol-reminder">📄 <strong>Formel:</strong> '
      +(q.shape==="triangle"?"V = B × h. B = triangelns bas × hₜ ÷ 2. hₜ är triangelns höjd och h är avståndet mellan prismats basytor.":"V = B × h. B betyder basytans area och h betyder prismats höjd.")+'</div>'
      +'<form class="vol-form"><label for="volAnswer">Volym</label><div class="vol-input-row">'
      +'<input id="volAnswer" class="vol-answer" type="text" inputmode="decimal" autocomplete="off" placeholder="Skriv talet" aria-label="Volym i '+q.unit+'³">'
      +'<strong>'+q.unit+'³</strong></div><div class="vol-actions"><button class="primary vol-check" type="submit">Kontrollera</button>'
      +'<button class="secondary vol-hint-btn" type="button">💡 Ledtråd</button>'
      +'<button class="primary vol-next hidden" type="button">'+(current.index===ROUND_SIZE-1?"Se resultatet →":"Nästa figur →")+'</button></div></form>'
      +'<div class="vol-feedback" role="status" aria-live="polite"></div><div class="vol-hint hidden"></div>'
      +'<div class="vol-solution hidden"></div><p class="vol-footnote">Skriv bara talet. Du kan prova igen om det blir fel.</p></div>';
    view.querySelector(".vol-back").addEventListener("click",back);
    view.querySelector(".vol-form").addEventListener("submit",check);
    view.querySelector(".vol-hint-btn").addEventListener("click",showHint);
    view.querySelector(".vol-answer").addEventListener("input",e=>e.target.classList.remove("vol-wrong"));
    view.querySelector(".vol-next").addEventListener("click",()=>{
      if(!current?.solved)return;
      if(current.index===ROUND_SIZE-1)finish();
      else {current.index++;current.solved=false;render();}
    });
    view.querySelector(".vol-answer").focus({preventScroll:true});
  }
  MZ.math.registerGame({id:ID,title:"Volymverkstan",description:"Räkna volym av kuber, rätblock, triangelprismor och prismor med given basyta."});
  MZ.games=MZ.games||{};
  MZ.games[ID]={init,open};
  MZ.events.addEventListener("npchange",updateCones);
})();