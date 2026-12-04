/* Matteparken: geometri med formelblad, omkrets och area. */
(() => {
  "use strict";
  const MZ = window.Mattezoo;
  if (!MZ?.math || !MZ?.storage) return;
  const $ = id => document.getElementById(id);
  const PI = 3.14, ROUND_SIZE = 8;
  const names = {triangle:"Triangel",rectangle:"Rektangel",trapezoid:"Parallelltrapets",circle:"Cirkel"};
  const specs = {
    geometryPerimeter:{view:"geometryPerimeterView",button:"openGeometryPerimeter",title:"Omkretsjakten",icon:"📏",kind:"perimeter",number:"16",symbol:"O = ?",unit:""},
    geometryArea:{view:"geometryAreaView",button:"openGeometryArea",title:"Areautmaningen",icon:"🟩",kind:"area",number:"17",symbol:"A = ?",unit:"²"}
  };
  const hideIds = ["officeHome","gameShelfDrawer","rewardShelfDrawer","fieldGuideView","seedQuestView",
    "dailyQuestView","multiplicationView","equationsView","pow10View","fractionDecimalView",
    "fractionArithmeticView","mgnView","percentConvertView","sharePartView","prefixMatchView",
    "unitConvertView","statisticsView","scientificNotationView","percentChangeView","wholeView",
    "percentPartView","interestView","activityView","geometryPerimeterView","geometryAreaView"];
  const triangles = [
    {base:6,side:5,height:4},{base:10,side:13,height:12},
    {base:16,side:10,height:6},{base:12,side:10,height:8},
    {base:18,side:15,height:12}
  ];
  const trapezoids = [
    {top:6,bottom:12,height:4,side:5},{top:8,bottom:14,height:4,side:5},
    {top:10,bottom:16,height:4,side:5},{top:4,bottom:10,height:4,side:5},
    {top:6,bottom:16,height:12,side:13},{top:8,bottom:18,height:12,side:13}
  ];
  const rectangles = [{w:5,h:3},{w:8,h:4},{w:7,h:6},{w:12,h:5},{w:9,h:7},{w:14,h:8}];
  const radii = [2,3,4,5,6,7,8,9,10,12];
  const choose = list => list[Math.floor(Math.random()*list.length)];
  function shuffle(list) {
    const a = [...list];
    for (let i=a.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    return a;
  }
  const format = x => new Intl.NumberFormat("sv-SE",{maximumFractionDigits:2}).format(x);
  const round = x => Math.round((x+Number.EPSILON)*100)/100;
  const numeric = input => {
    const value=String(input??"").trim().replace(/[\s\u00a0\u202f]/g,"").replace(",",".");
    return /^\d+(?:\.\d+)?$/.test(value) ? Number(value) : NaN;
  };
  let active=null;

  function newProblem(shape,kind,circleOccurrence) {
    const unit=choose(["cm","cm","m"]);
    const q={shape,kind,unit};
    if(shape==="triangle") Object.assign(q,choose(triangles));
    if(shape==="trapezoid") Object.assign(q,choose(trapezoids));
    if(shape==="rectangle") Object.assign(q,choose(rectangles));
    if(shape==="circle") {
      q.radius=choose(radii);
      q.showDiameter=circleOccurrence%2===1;
      q.diameter=q.radius*2;
    }
    if(kind==="perimeter") {
      q.answer=shape==="triangle" ? q.base+2*q.side :
        shape==="rectangle" ? 2*(q.w+q.h) :
        shape==="trapezoid" ? q.top+q.bottom+2*q.side : round(PI*2*q.radius);
    } else {
      q.answer=shape==="triangle" ? q.base*q.height/2 :
        shape==="rectangle" ? q.w*q.h :
        shape==="trapezoid" ? (q.top+q.bottom)*q.height/2 : round(PI*q.radius*q.radius);
    }
    return q;
  }
  function newRound(kind) {
    const order=shuffle(Object.keys(names)).concat(shuffle(Object.keys(names)));
    let circles=0;
    return order.map(shape=>newProblem(shape,kind,shape==="circle"?circles++:0));
  }
  function svgLabel(x,y,label) {
    return '<text class="geo-label" x="'+x+'" y="'+y+'" text-anchor="middle">'+label+'</text>';
  }
  function svgLine(x1,y1,x2,y2,klass) {
    return '<line class="'+(klass||"geo-height")+'" x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'"/>';
  }
  function illustration(q) {
    const u=q.unit, p=q.kind==="perimeter";
    let body="";
    if(q.shape==="triangle") {
      const s=Math.min(180/q.base,118/q.height),xl=160-q.base*s/2,xr=160+q.base*s/2,yt=184-q.height*s;
      body='<polygon class="geo-shape" points="'+xl+',184 '+xr+',184 160,'+yt+'"/>';
      body+=svgLabel(160,206,q.base+" "+u);
      if(p) {
        body+=svgLabel((xl+160)/2-18,(yt+184)/2-5,q.side+" "+u);
        body+=svgLabel((xr+160)/2+18,(yt+184)/2-5,q.side+" "+u);
      } else {
        body+=svgLine(160,yt,160,184);
        body+='<path class="geo-angle" d="M160 173h11v11"/>';
        body+=svgLabel(183,(yt+184)/2,q.height+" "+u);
      }
    } else if(q.shape==="rectangle") {
      const s=Math.min(178/q.w,118/q.h),ww=q.w*s,hh=q.h*s,x=160-ww/2,y=128-hh/2;
      body='<rect class="geo-shape" x="'+x+'" y="'+y+'" width="'+ww+'" height="'+hh+'"/>';
      body+=svgLabel(160,y+hh+23,q.w+" "+u);
      body+=svgLabel(x+ww+30,128,q.h+" "+u);
    } else if(q.shape==="trapezoid") {
      const s=Math.min(192/q.bottom,112/q.height),xl=160-q.bottom*s/2,xr=160+q.bottom*s/2,
        xtl=160-q.top*s/2,xtr=160+q.top*s/2,yt=183-q.height*s;
      body='<polygon class="geo-shape" points="'+xl+',183 '+xr+',183 '+xtr+','+yt+' '+xtl+','+yt+'"/>';
      body+=svgLabel(160,yt-12,q.top+" "+u)+svgLabel(160,207,q.bottom+" "+u);
      if(p) {
        body+=svgLabel((xl+xtl)/2-29,(183+yt)/2,q.side+" "+u);
        body+=svgLabel((xr+xtr)/2+29,(183+yt)/2,q.side+" "+u);
      } else {
        const hx=153;
        body+=svgLine(hx,yt,hx,183);
        body+='<path class="geo-angle" d="M153 172h11v11"/>';
        body+=svgLabel(181,(yt+183)/2,q.height+" "+u);
      }
    } else {
      body='<circle class="geo-shape" cx="160" cy="122" r="73"/>';
      if(q.showDiameter) {
        body+=svgLine(87,122,233,122,"geo-measure");
        body+=svgLabel(160,109,"d = "+q.diameter+" "+u);
      } else {
        body+='<circle class="geo-center" cx="160" cy="122" r="3"/>';
        body+=svgLine(160,122,233,122,"geo-measure");
        body+=svgLabel(197,109,"r = "+q.radius+" "+u);
      }
    }
    return '<svg class="geo-illustration" viewBox="0 0 320 232" role="img" aria-label="'+names[q.shape]+' med mått i '+u+'">'
      +'<rect class="geo-paper-bg" x="2" y="2" width="316" height="228" rx="18"/>'
      +body+'</svg>';
  }
  function calculation(q) {
    const u=q.unit+(q.kind==="area"?"²":"");
    let line="";
    if(q.kind==="perimeter") {
      if(q.shape==="triangle") line=q.side+" + "+q.base+" + "+q.side;
      if(q.shape==="rectangle") line="2 × ("+q.w+" + "+q.h+")";
      if(q.shape==="trapezoid") line=q.top+" + "+q.bottom+" + "+q.side+" + "+q.side;
      if(q.shape==="circle") line=q.showDiameter
        ? "3,14 × "+q.diameter : "2 × 3,14 × "+q.radius;
    } else {
      if(q.shape==="triangle") line=q.base+" × "+q.height+" ÷ 2";
      if(q.shape==="rectangle") line=q.w+" × "+q.h;
      if(q.shape==="trapezoid") line="("+q.top+" + "+q.bottom+") × "+q.height+" ÷ 2";
      if(q.shape==="circle") line=q.showDiameter
        ? "3,14 × ("+q.diameter+" ÷ 2)²" : "3,14 × "+q.radius+"²";
    }
    return line+" = "+format(q.answer)+" "+u;
  }
  function updateCones() {
    Object.values(specs).forEach(spec=>{
      const el=$(spec.view)?.querySelector(".geo-cones");
      if(el)el.textContent=MZ.storage.getNaturePoints();
    });
  }
  function initGame(id) {
    const spec=specs[id],anchor=$("statisticsView"),shelf=$("openInterest")||$("openPercentPart");
    if(!anchor||!shelf||$(spec.view))return;
    const node=document.createElement("div");
    node.id=spec.view;
    node.className="hidden geo-game";
    anchor.parentNode.insertBefore(node,anchor);
    const card=document.createElement("button");
    card.id=spec.button;card.className="game-card";card.type="button";
    card.innerHTML='<span class="shelf-cover" aria-hidden="true"><span class="shelf-volume">'+spec.number+'</span>'
      +'<span class="shelf-symbol">'+spec.symbol+'</span><span class="shelf-cover-rule"></span></span>'
      +'<strong>'+spec.title+'</strong><span class="shelf-description">'
      +(id==="geometryPerimeter"?"Räkna runt trianglar, rektanglar, parallelltrapetser och cirklar. Använd ditt formelblad.":
        "Beräkna ytan hos fyra olika figurer. Använd ditt formelblad.")
      +' Åtta rätt ger 10 kottar.</span><span class="shelf-play" aria-hidden="true">Spela <span>↗</span></span>';
    const previous=$("openGeometryPerimeter")||shelf;
    previous.insertAdjacentElement("afterend",card);
    card.addEventListener("click",()=>open(id));
  }
  function open(id) {
    hideIds.forEach(name=>$(name)?.classList.add("hidden"));
    active={id,questions:newRound(specs[id].kind),index:0,solved:false,completed:false,reward:0,rewarded:false};
    $(specs[id].view)?.classList.remove("hidden");
    render();
  }
  function back() {
    if(!active)return;
    $(specs[active.id].view)?.classList.add("hidden");
    $("officeHome")?.classList.remove("hidden");
    active=null;
  }
  function hint() {
    if(!active||active.solved)return;
    const q=active.questions[active.index],perimeter=q.kind==="perimeter";
    const hints=perimeter
      ? {triangle:"Alla tre sidlängder behövs.",rectangle:"Glöm inte de två sidor som inte har egna mått angivna.",trapezoid:"Alla fyra sidlängder behövs. Använd inte höjden som sidlängd.",circle:"Kontrollera om figuren visar radien eller diametern."}
      : {triangle:"Den streckade linjen visar den vinkelräta höjden.",rectangle:"Använd längden och bredden.",trapezoid:"Använd längden av de två parallella sidorna och den vinkelräta höjden.",circle:"Om du får diametern behöver du först hitta radien."};
    const box=$(specs[active.id].view).querySelector(".geo-hint");
    box.textContent="💡 "+hints[q.shape]+" Leta upp rätt formel på ditt formelblad.";
    box.classList.remove("hidden");
  }
  function check(event) {
    event.preventDefault();
    if(!active||active.solved)return;
    const host=$(specs[active.id].view),q=active.questions[active.index],
      field=host.querySelector(".geo-answer"),reply=numeric(field.value),
      tolerance=q.shape==="circle" ? 0.015 : 0.001;
    if(!Number.isFinite(reply)||Math.abs(reply-q.answer)>tolerance) {
      field.classList.add("geo-wrong");
      const feedback=host.querySelector(".geo-feedback");
      feedback.textContent="Inte riktigt. Kontrollera måtten, använd ditt formelblad och försök igen.";
      feedback.className="geo-feedback geo-error";
      return;
    }
    active.solved=true;
    field.disabled=true;field.classList.remove("geo-wrong");
    MZ.math.recordQuestion({gameId:active.id,shape:q.shape,part:active.index+1});
    host.querySelector(".geo-check").classList.add("hidden");
    host.querySelector(".geo-hint-btn").classList.add("hidden");
    const next=host.querySelector(".geo-next");
    next.classList.remove("hidden");
    const feedback=host.querySelector(".geo-feedback");
    feedback.textContent="✅ Rätt! Kontrollera gärna hur du skrev upp beräkningen.";
    feedback.className="geo-feedback geo-success";
    const solution=host.querySelector(".geo-solution");
    solution.textContent="En möjlig uträkning: "+calculation(q);
    solution.classList.remove("hidden");
    if(active.index===ROUND_SIZE-1 && !active.completed) {
      active.completed=true;
      try {
        const result=MZ.math.completeActivity({gameId:active.id,type:"eight-geometry-round",questions:ROUND_SIZE});
        active.reward=Math.max(0,Number(result?.rewardNP)||0);
        active.rewarded=Boolean(result?.rewarded);
      } catch(error) {
        console.error("Geometribelöning kunde inte registreras.",error);
        active.rewarded=false;
      }
      updateCones();
      if(!active.rewarded) {
        feedback.textContent="✅ Alla åtta uppgifter är rätt! Kottbelöningen kunde inte registreras. Be läraren kontrollera.";
      }
    }
    next.focus();
  }
  function finish() {
    if(!active||!active.completed)return;
    const spec=specs[active.id],view=$(spec.view);
    view.innerHTML='<div class="trainer-head"><div><button class="secondary geo-back" type="button">← Till parkkontoret</button>'
      +'<h2>'+spec.icon+' '+spec.title+'</h2></div><div class="pill">🌰 <span class="geo-cones">'
      +MZ.storage.getNaturePoints()+'</span> kottar</div></div>'
      +'<div class="trainer-panel geo-finish"><div class="geo-trophy">🏆 🌲</div><h3>Åtta uppgifter klara!</h3>'
      +'<p>Du har räknat på trianglar, rektanglar, parallelltrapetser och cirklar med hjälp av ditt formelblad.</p>'
      +'<p class="geo-reward">'+(active.rewarded?"+ "+active.reward+" kottar 🌰":"Ingen kottbelöning registrerades")+'</p>'
      +'<div class="geo-buttons"><button class="primary geo-again" type="button">Spela åtta nya</button>'
      +'<button class="secondary geo-exit" type="button">Till parkkontoret</button></div></div>';
    view.querySelector(".geo-back").addEventListener("click",back);
    view.querySelector(".geo-exit").addEventListener("click",back);
    view.querySelector(".geo-again").addEventListener("click",()=>open(active.id));
  }
  function render() {
    if(!active)return;
    const spec=specs[active.id],view=$(spec.view),q=active.questions[active.index],
      resultUnit=q.unit+(q.kind==="area"?"²":"");
    const instruction=q.kind==="perimeter"?"Beräkna figurens omkrets.":"Beräkna figurens area.";
    view.innerHTML='<div class="trainer-head"><div><button class="secondary geo-back" type="button">← Till parkkontoret</button>'
      +'<h2>'+spec.icon+' '+spec.title+'</h2><p class="muted">Åtta uppgifter · 10 kottar för ett färdigt varv</p></div>'
      +'<div class="pill">🌰 <span class="geo-cones">'+MZ.storage.getNaturePoints()+'</span> kottar</div></div>'
      +'<div class="trainer-panel geo-panel"><div class="geo-progress"><strong>Uppgift '+(active.index+1)+' av '+ROUND_SIZE+'</strong>'
      +'<span>'+names[q.shape]+'</span></div><div class="geo-track"><div style="width:'+(active.index/ROUND_SIZE*100)+'%"></div></div>'
      +'<div class="geo-formula-note">📄 <strong>Ta fram ditt formelblad!</strong> Leta upp formeln för '+names[q.shape].toLowerCase()
      +' och skriv gärna uträkningen i ditt räknehäfte.</div>'
      +'<h3 class="geo-task">'+instruction+'</h3><div class="geo-drawing">'+illustration(q)+'</div>'
      +'<p class="geo-guidance">Använd de markerade måtten. Figuren är inte alltid skalenlig.'
      +(q.shape==="circle"?" Räkna med π ≈ 3,14 och svara med två decimaler.":"")+'</p>'
      +'<form class="geo-form"><label for="geoAnswerInput">Ditt svar</label><div class="geo-answer-row">'
      +'<input id="geoAnswerInput" class="geo-answer" type="text" inputmode="decimal" autocomplete="off" placeholder="Skriv talet" aria-label="Ditt svar i '+resultUnit+'">'
      +'<strong>'+resultUnit+'</strong></div><div class="geo-buttons"><button class="primary geo-check" type="submit">Kontrollera svar</button>'
      +'<button class="secondary geo-hint-btn" type="button">💡 Ledtråd</button>'
      +'<button class="primary geo-next hidden" type="button">'+(active.index===ROUND_SIZE-1?"Se resultatet →":"Nästa figur →")+'</button></div></form>'
      +'<div class="geo-feedback" role="status" aria-live="polite"></div><div class="geo-hint hidden"></div>'
      +'<div class="geo-solution hidden"></div><p class="geo-footnote">Skriv bara talet. Decimaler kan skrivas med komma eller punkt.</p></div>';
    view.querySelector(".geo-back").addEventListener("click",back);
    view.querySelector(".geo-form").addEventListener("submit",check);
    view.querySelector(".geo-hint-btn").addEventListener("click",hint);
    view.querySelector(".geo-answer").addEventListener("input",e=>e.target.classList.remove("geo-wrong"));
    view.querySelector(".geo-next").addEventListener("click",()=>{
      if(!active?.solved)return;
      if(active.index===ROUND_SIZE-1)finish();
      else {active.index++;active.solved=false;render();}
    });
    view.querySelector(".geo-answer").focus({preventScroll:true});
  }
  Object.entries(specs).forEach(([id,spec])=>{
    MZ.math.registerGame({id,title:spec.title,description:"Geometri med formelblad: "+(spec.kind==="area"?"area":"omkrets")+". Åtta uppgifter."});
    MZ.games=MZ.games||{};
    MZ.games[id]={init:()=>initGame(id),open:()=>open(id)};
  });
  MZ.events.addEventListener("npchange",updateCones);
})();