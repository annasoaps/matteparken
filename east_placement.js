// Öster: gemensamt förråd, separat placering, atomisk molnsparning via befintlig CAS-RPC.
(() => {
  "use strict";
  const stage=document.getElementById("stage"), canvas=document.getElementById("eastMapCanvas");
  const layer=document.getElementById("eastPlacedItems"), panel=document.getElementById("eastInventoryPanel");
  const status=document.getElementById("eastInventoryStatus"), grid=document.getElementById("eastInventoryItems");
  const button=document.getElementById("eastInventoryButton"), close=document.getElementById("eastInventoryClose");
  const inventoryKey="mzLakeTest0376_mattezooInventory_v1", eastKey="matteparken-east-park-items-v1";
  const ownerKey="matteparken-park-sync-owner-v1";
  // Samma föremålsdefinitioner som startkartans förråd.
  const catalog={
  "daisy": [
    "Prästkrage",
    "🌼"
  ],
  "flowerShrub": [
    "Buske",
    "🌿"
  ],
  "bench": [
    "Parkbänk",
    "🪑"
  ],
  "birdbath": [
    "Fågelbad",
    "⛲"
  ],
  "tulip": [
    "Tulpan",
    "🌷"
  ],
  "lavender": [
    "Lavendel",
    "🪻"
  ],
  "sunflower": [
    "Solros",
    "🌻"
  ],
  "poppy": [
    "Vallmo",
    "🌺"
  ],
  "cornflower": [
    "Blåklint",
    "💠"
  ],
  "marigold": [
    "Ringblomma",
    "🌼"
  ],
  "lantern": [
    "Parklykta",
    "🏮"
  ],
  "decorRock": [
    "Mossig sten",
    "🪨"
  ],
  "insectHotel": [
    "Insektshotell",
    "🐝"
  ],
  "birdhouse": [
    "Fågelholk",
    "🪺"
  ],
  "flowerPot": [
    "Blomkruka",
    "🪴"
  ],
  "mushroomBasket": [
    "Svampkorg",
    "🧺"
  ],
  "birch": [
    "Björk",
    "🌳"
  ],
  "spruce": [
    "Gran",
    "🌲"
  ],
  "pine": [
    "Tall",
    "🌲"
  ],
  "oak": [
    "Ek",
    "🌳"
  ],
  "fallenLog": [
    "Fallen stock",
    "🪵"
  ],
  "fern": [
    "Ormbunke",
    "🌿"
  ],
  "blueberryBush": [
    "Blåbärsris",
    "🫐"
  ],
  "woodAnemone": [
    "Vitsippa",
    "🌼"
  ],
  "orchid": [
    "Skogsorkidé",
    "🌸"
  ],
  "hepatica": [
    "Blåsippa",
    "🌸"
  ],
  "stump": [
    "Gammal stubbe",
    "🪵"
  ],
  "mushroomCluster": [
    "Svampklunga",
    "🍄"
  ],
  "pineconePile": [
    "Kotthög",
    "🌰"
  ],
  "sunRock": [
    "Solvarm sten",
    "🪨"
  ],
  "heather": [
    "Ljung",
    "🌸"
  ],
  "rockThyme": [
    "Backtimjan",
    "🌺"
  ],
  "mountainShrub": [
    "Bergsbuske",
    "🌿"
  ],
  "cairn": [
    "Stenröse",
    "🪨"
  ],
  "cragRock": [
    "Klippblock",
    "⛰️"
  ],
  "trailMarker": [
    "Ledmarkering",
    "🪧"
  ],
  "miniJetty": [
    "Liten brygga",
    "🛶"
  ],
  "cattails": [
    "Kaveldun",
    "🌾"
  ],
  "reeds": [
    "Vass",
    "🌾"
  ],
  "waterLily": [
    "Näckros",
    "🪷"
  ],
  "shoreGrass": [
    "Strandgräs",
    "🌱"
  ],
  "shoreStones": [
    "Strandstenar",
    "🪨"
  ],
  "driftwood": [
    "Drivved",
    "🪵"
  ],
  "fishingChair": [
    "Fiskestol",
    "🪑"
  ],
  "fishingBucket": [
    "Fiskehink med spön",
    "🪣"
  ],
  "fishingCooler": [
    "Kylbox med spön",
    "🧊"
  ],
  "firePit": [
    "Liten eldstad",
    "🔥"
  ],
  "lakeSign": [
    "Sjöns skylt",
    "🪧"
  ],
  "autumnPot": [
    "Höstblomma",
    "🪴"
  ],
  "pumpkins": [
    "Pumpor",
    "🎃"
  ],
  "pumpkinLantern": [
    "Pumpalykta",
    "🎃"
  ],
  "leafBasket": [
    "Lövkorg",
    "🍂"
  ],
  "appleBasket": [
    "Äppelkorg",
    "🍎"
  ],
  "hayBale": [
    "Höbal",
    "🌾"
  ],
  "leafPile": [
    "Lövhög",
    "🍂"
  ],
  "boletes": [
    "Soppar",
    "🍄"
  ],
  "parasolMushroom": [
    "Stolt fjällskivling",
    "🍄"
  ],
  "winterSnowman": [
    "Snögubbe",
    "⛄"
  ],
  "winterSnowLantern": [
    "Snölykta",
    "🕯️"
  ],
  "winterGiftStack": [
    "Julklappar",
    "🎁"
  ],
  "winterMiniTree": [
    "Dekorerad liten gran",
    "🎄"
  ],
  "winterKickSled": [
    "Spark",
    "🛷"
  ],
  "winterLantern": [
    "Vinterlykta",
    "🏮"
  ],
  "winterStringLights": [
    "Ljusslinga mellan stolpar",
    "✨"
  ],
  "winterIceFishing": [
    "Isborr och pimpelhål",
    "🎣"
  ],
  "winterGarland": [
    "Julgirlang med rosetter",
    "🎀"
  ],
  "winterFireBasket": [
    "Liten eldkorg",
    "🔥"
  ],
  "halloweenBats": [
    "Sovande fladdermöss",
    "🦇"
  ],
  "halloweenGhost": [
    "Svävande spöke",
    "👻"
  ],
  "halloweenWeb": [
    "Spindelnät",
    "🕸️"
  ],
  "halloweenCauldron": [
    "Häxkittel",
    "🧙"
  ],
  "halloweenTrailSign": [
    "Skylt mot Spökstigen",
    "🪧"
  ],
  "halloweenSkeleton": [
    "Hängande skelett",
    "💀"
  ],
  "halloweenGravestone": [
    "Gravsten",
    "🪦"
  ],
  "halloweenCandyBucket": [
    "Godishink",
    "🍬"
  ],
  "halloweenWoodenGate": [
    "Happy Halloween-port",
    "🎃"
  ]
};
  const decorations=new Set(["flowerShrub","bench","lantern","birdbath","decorRock","insectHotel","birdhouse","flowerPot","birch","fallenLog","stump","mushroomCluster","pineconePile","sunRock","cairn","cragRock","trailMarker","shoreStones","driftwood","miniJetty","lakeSign","fishingChair","fishingBucket","fishingCooler","firePit","pumpkins","pumpkinLantern","leafBasket","autumnPot","appleBasket","hayBale","leafPile","boletes","parasolMushroom","halloweenBats","halloweenGhost","halloweenWeb","halloweenCauldron","halloweenTrailSign","halloweenSkeleton","halloweenGravestone","halloweenCandyBucket","halloweenWoodenGate","winterSnowman","winterSnowLantern","winterGiftStack","winterMiniTree","winterKickSled","winterLantern","winterStringLights","winterIceFishing","winterGarland","winterFireBasket"]);
  const canPlace=type=>decorations.has(type);
  let student=null,record=null,stock={},placed=[],selected=null,busy=false,editable=false,loading=null;
  const say=t=>{status.textContent=t;document.getElementById("detailTitle").textContent=t;};
  const parse=(v,f)=>{try{return JSON.parse(v??"null")??f;}catch{return f;}};
  const readOwner=()=>parse(localStorage.getItem(ownerKey),null);
  const equalValue=(a,b)=>{
    if(a===b)return true;
    try{
      const canonical=v=>Array.isArray(v)?v.map(canonical):v&&typeof v==="object"?Object.fromEntries(Object.keys(v).sort().map(k=>[k,canonical(v[k])])):v;
      return JSON.stringify(canonical(JSON.parse(a)))===JSON.stringify(canonical(JSON.parse(b)));
    }catch{return false;}
  };
  function localMatches(owner){
    if(!owner?.savedValues)return false;
    for(const [name,entry] of Object.entries(owner.savedValues)){
      if(name==="parkDay"||name==="lastVisitDate")continue;
      const actual=localStorage.getItem(entry.key);
      // Startkartans molnsparning lägger till virtuella standardvärden även
      // innan parkItems/onboarding har skrivits till localStorage.
      if(actual===null&&((name==="parkItems"&&equalValue(entry.value,"[]"))||(name==="onboarding"&&equalValue(entry.value,"{}"))))continue;
      if(!equalValue(actual,entry.value))return false;
    }
    for(const [name,key] of [["inventory",inventoryKey],["eastParkItems",eastKey]]){
      if(!owner.savedValues[name]&&localStorage.getItem(key)!==null&&!equalValue(localStorage.getItem(key),name==="inventory"?"{}":"[]"))return false;
    }
    return true;
  }
  async function load(){
    if(loading)return loading;
    loading=loadActual();try{return await loading;}finally{loading=null;}
  }
  async function loadActual(){
    editable=false;renderStock();
    await window.osterAdventReady;
    const client=window.osterAdventClient;
    if(!client){say("Logga in på startkartan för att använda förrådet.");return;}
    const r=await client.from("students").select("id").maybeSingle();
    if(r.error||!r.data){say("Elevkontot kunde inte verifieras.");return;}
    student=r.data.id;
    const result=await client.from("student_park_snapshots").select("id,snapshot").eq("student_id",student).order("saved_at",{ascending:false}).order("id",{ascending:false}).limit(1).maybeSingle();
    if(result.error)throw result.error;
    record=result.data;
    await deliverPending(client);
    const v=record?.snapshot?.values||{};
    const owner=readOwner();
    const local=localStorage.getItem(inventoryKey);
    // Läs samma lokala förråd som startkartan när ägaren är verifierad.
    // Molnkopian används på andra enheter eller om lokalt ägarskap saknas.
    stock=owner?.studentId===student&&local!==null?parse(local,{}):parse(v.inventory?.value,{});
    placed=parse(v.eastParkItems?.value,[]);
    if(!Array.isArray(placed))placed=[];
    render();
    editable=Boolean(record&&owner?.studentId===student&&owner.snapshotId===record.id&&localMatches(owner));
    const reason=!record?"Ingen molnsparad park finns ännu.":owner?.studentId!==student?"Parken på denna dator är inte kopplad till ditt elevkonto.":owner.snapshotId!==record.id?"En nyare molnkopia finns.":!localMatches(owner)?"Lokala ändringar är ännu inte sparade.":"";
    say(editable?"Välj en dekoration att placera på sjön.":reason+" Gå tillbaka till startkartan och synka.");
    renderStock();
  }
  // Samma atomiska utdelnings-RPC som startkartan. Ingen separat gåvolista.
  async function deliverPending(client){
    const owner=readOwner();
    if(!record||owner?.studentId!==student||owner.snapshotId!==record.id||!localMatches(owner))return;
    const check=await client.rpc("student_advent_2026",{p_day:null});
    if(check.error||!check.data?.ok||!check.data.claims?.some(x=>!x.delivered&&x.reward_type!=="cones"))return;
    if(!localMatches(owner)||readOwner()?.snapshotId!==owner.snapshotId)return;
    const r=await client.rpc("student_advent_deliver_2026",{p_snapshot:record.snapshot,p_expected_latest_id:record.id});
    if(r.error||!r.data?.ok)throw Error(r.error?.message||r.data?.reason||"Adventsgåvan väntar på synkning");
    if(!r.data.delivered)return;
    const snap=r.data.snapshot;
    if(!snap?.values?.inventory||!r.data.id)throw Error("Ogiltigt utdelningssvar");
    if(localMatches(owner)&&readOwner()?.snapshotId===owner.snapshotId){
      localStorage.setItem(inventoryKey,snap.values.inventory.value);
      localStorage.setItem(ownerKey,JSON.stringify({studentId:student,snapshotId:r.data.id,savedValues:snap.values}));
    }
    record={id:r.data.id,snapshot:snap};
  }
  window.eastRefreshInventory=async()=>{
    if(busy)return false;
    try{await load();return editable;}catch(error){console.warn("Advent/förråd",error);say("Gåvan är sparad på elevkontot och hämtas vid nästa synkning.");return false;}
  };
  function render(){
    layer.replaceChildren();
    for(const item of placed){
      if(!catalog[item.type]||!Number.isFinite(item.x)||!Number.isFinite(item.y))continue;
      const el=document.createElement("button");el.type="button";el.className="east-decoration";
      el.style.left=item.x+"%";el.style.top=item.y+"%";el.textContent=catalog[item.type][1];
      el.title=catalog[item.type][0]+" · klicka för att återföra till förrådet";
      el.setAttribute("aria-label",el.title);
      el.addEventListener("click",async e=>{
        e.stopPropagation();
        if(!editable||busy||selected)return;
        if(!window.confirm("Lägg tillbaka "+catalog[item.type][0]+" i förrådet?"))return;
        await change(item.type,null,item.id);
      });
      layer.appendChild(el);
    }
  }
  function renderStock(){
    grid.replaceChildren();
    for(const [type,[name,icon]] of Object.entries(catalog)){
      const count=Number(stock[type])||0;
      if(count<=0)continue;
      const b=document.createElement("button");b.type="button";b.className="east-stock-item";
      const i=document.createElement("span");i.textContent=icon;b.append(i,document.createTextNode(name+" × "+count));
      b.disabled=!editable||busy||!canPlace(type);
      if(!canPlace(type)){b.title="Finns i ditt gemensamma förråd. Placeras tills vidare på startkartan.";b.append(document.createElement("br"),document.createTextNode("Startkartan"));}
      b.addEventListener("click",()=>selectDecoration(type));
      grid.appendChild(b);
    }
    if(!grid.children.length){const p=document.createElement("p");p.textContent="Förrådet är tomt. Saker visas här först när du äger dem.";grid.appendChild(p);}
  }
  function selectDecoration(type){
    if(!editable||busy||!catalog[type]||!canPlace(type)||!(Number(stock[type])>0))return false;
    selected=type;panel.hidden=true;stage.classList.add("east-building");
    button.textContent="✕ Avbryt placering";
    say("Klicka på sjön för att placera "+catalog[type][0]+".");
    return true;
  }
  function cancel(){selected=null;stage.classList.remove("east-building");button.textContent="📦 Parkförråd";}
  function inside(x,y,poly){
    let hit=false;
    for(let i=0,j=poly.length-1;i<poly.length;j=i++){
      const [a,b]=poly[i],[c,d]=poly[j];
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
    }return hit;
  }
  async function change(type,point,removeId){
    if(busy||!editable||!record)return;
    const owner=readOwner();
    if(owner?.studentId!==student||owner.snapshotId!==record.id||!localMatches(owner)){editable=false;say("Parken har ändrats. Gå tillbaka till startkartan och synka först.");renderStock();return;}
    const nextStock={...parse(record.snapshot.values.inventory?.value,{})},nextPlaced=placed.map(x=>({...x}));
    if(point){if(!canPlace(type)||!(nextStock[type]>0))return;nextStock[type]--;nextPlaced.push({id:globalThis.crypto?.randomUUID?.()||("east-"+Date.now()+"-"+Math.random().toString(36).slice(2)),type,x:point.x,y:point.y});}
    else{const i=nextPlaced.findIndex(x=>x.id===removeId&&x.type===type);if(i<0)return;nextPlaced.splice(i,1);nextStock[type]=(Number(nextStock[type])||0)+1;}
    const values={...record.snapshot.values,inventory:{key:inventoryKey,value:JSON.stringify(nextStock)},eastParkItems:{key:eastKey,value:JSON.stringify(nextPlaced)}};
    const snap={...record.snapshot,clientSavedAt:new Date().toISOString(),values};
    busy=true;renderStock();say("☁️ Sparar dekorationen …");
    try{
      const r=await window.osterAdventClient.rpc("student_append_park_snapshot",{p_snapshot:snap,p_expected_latest_id:record.id});
      if(r.error||!r.data?.ok||!r.data.id)throw Error(r.error?.message||r.data?.reason||"save failed");
      // Molnet är sparat först. Lämna lokal park orörd om den ändrats under anropet.
      if(localMatches(owner)&&readOwner()?.snapshotId===owner.snapshotId){
        localStorage.setItem(inventoryKey,values.inventory.value);
        localStorage.setItem(eastKey,values.eastParkItems.value);
        localStorage.setItem(ownerKey,JSON.stringify({studentId:student,snapshotId:r.data.id,savedValues:values}));
      }else editable=false;
      record={id:r.data.id,snapshot:snap};stock=nextStock;placed=nextPlaced;render();cancel();say(point?"✓ Dekorationen är placerad och sparad!":"✓ Dekorationen är tillbaka i förrådet.");
    }catch(error){console.warn("Öster placering",error);editable=false;cancel();say("Placeringen kunde inte bekräftas. Gå tillbaka till startkartan och synka innan du försöker igen.");}
    finally{busy=false;renderStock();}
  }
  canvas.addEventListener("click",e=>{
    if(!selected||busy)return;
    e.stopPropagation();e.preventDefault();
    const g=window.eastPlacementGeometry,r=canvas.getBoundingClientRect();
    if(!g||!r.width||!r.height){say("Kartan laddas fortfarande. Försök igen.");return;}
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(!inside(x*g.width,y*g.height,g.lake)){say("Du kan bara placera dekorationer i det upplåsta sjöområdet.");return;}
    for(const target of canvas.querySelectorAll(".christmas-object")){
      const rect=target.getBoundingClientRect();
      if(rect.width&&e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){say("Välj en ledig plats på sjön.");return;}
    }
    void change(selected,{x:x*100,y:y*100});
  },true);
  button.addEventListener("click",async()=>{
    if(selected){cancel();say("Placeringen avbröts.");return;}
    panel.hidden=!panel.hidden;if(panel.hidden||busy)return;
    try{await load();}catch(e){console.warn(e);say("Förrådet kunde inte laddas.");}
  });
  close.addEventListener("click",()=>{panel.hidden=true;});
  window.addEventListener("keydown",e=>{if(e.key==="Escape"){cancel();panel.hidden=true;}});
  load().then(()=>{
    const url=new URL(location.href),type=url.searchParams.get("place");
    if(!type)return;
    url.searchParams.delete("place");history.replaceState(null,"",url);
    if(!selectDecoration(type)){
      panel.hidden=false;
      if(editable)say("Det valda föremålet kan inte placeras här ännu. Välj en dekoration.");
    }
  }).catch(e=>{console.warn("Öster förråd",e);say("Förrådet kunde inte laddas.");});
})();