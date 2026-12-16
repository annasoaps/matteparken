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
  let student=null,record=null,stock={},placed=[],selected=null,movingId=null,busy=false,editable=false,loading=null;
  const action=document.getElementById("eastItemAction"), actionText=document.getElementById("eastItemActionText"), ghost=document.getElementById("eastPlacementGhost"), placement=document.getElementById("eastPlacementBanner");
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
  // Bildreferenser hämtade från startkartans befintliga sprite-definitioner.
  const sprites={
    winterSnowLantern:["assets/christmas/advent/winterSnowLantern.png"],
    winterSnowman:["assets/christmas/advent/winterSnowman.png"],
    winterLantern:["assets/christmas/advent/winterLantern.png"],
    winterKickSled:["assets/christmas/advent/winterKickSled.png"],
    winterGiftStack:["assets/christmas/advent/winterGiftStack.png"],
    winterStringLights:["assets/christmas/advent/winterStringLights.png"],
    winterGarland:["assets/christmas/advent/winterGarland.png"],
    winterIceFishing:["assets/christmas/advent/winterIceFishing.png"],
    winterFireBasket:["assets/christmas/advent/winterFireBasket.png"],
    winterMiniTree:["assets/christmas/advent/winterMiniTree.png"],
"daisy":["assets/asset_033_38b4b8d996e6b996.png"],"flowerShrub":["assets/asset_040_53abfc6fbece279e.png"],"bench":["assets/decor/bench_simple_test.png"],"birdbath":["assets/decor/birdbath_muted_simple.png"],"tulip":["assets/asset_034_209e84e5dd29a017.png"],"lavender":["assets/asset_035_e215739f8170bfba.png"],"sunflower":["assets/asset_036_79dcea4f0928db7c.png"],"poppy":["assets/asset_037_0a5d67a91e1db091.png"],"cornflower":["assets/asset_038_91aa1f206589acbf.png"],"marigold":["assets/asset_039_8903eadba99f3872.png"],"lantern":["assets/asset_084_c5c6b94fc8d8b56f.png"],"decorRock":["assets/decor/decor_rock_cool_v3.png"],"insectHotel":["assets/asset_076_83787b2cf30cc428.png"],"birdhouse":["assets/asset_077_68c74a47e42cac8e.png"],"flowerPot":["assets/asset_079_241df15f88b96072.png"],"mushroomBasket":["assets/mushroom_basket_96.png"],"birch":["assets/asset_056_43d5bdfd8182e3ed.png","assets/asset_057_5d3a55e26753703b.png","assets/asset_058_c2b3c97f7ea84d02.png","assets/asset_059_2d750bb7de8165d5.png"],"spruce":["assets/asset_049_2909364c0ec0e401.png","assets/asset_050_c60e10408c67b7ad.png","assets/asset_051_fb1c521950ecd068.png","assets/asset_052_53e70222c75cfbd0.png"],"pine":["assets/asset_053_46e1fa41cbf7d29e.png","assets/asset_053_46e1fa41cbf7d29e.png","assets/asset_054_4dfcae2dcb3e2310.png","assets/asset_055_f52d26681ccccd3e.png"],"oak":["assets/asset_060_1adf76dbaa9bf18a.png","assets/asset_061_797fec0be0dd6eee.png","assets/asset_062_e6fa1c4be76188c4.png","assets/asset_063_8c349935fd711418.png"],"fallenLog":["assets/asset_030_7ebde1048ac81ba2.png"],"fern":["assets/forest/fern.png"],"blueberryBush":["assets/forest/blueberry_bush.png"],"woodAnemone":["assets/forest/wood_anemone.png"],"orchid":["assets/forest/orchid.png"],"hepatica":["assets/forest/hepatica.png"],"stump":["assets/forest/stump_simple.png"],"mushroomCluster":["assets/forest/mushroom_cluster_simple.png"],"pineconePile":["assets/forest/pinecone_pile.svg"],"sunRock":["assets/asset_073_c8bad37a19858eaf.png"],"heather":["assets/asset_070_d1d1364c0dab66b6.png"],"rockThyme":["assets/asset_071_d6b9bc3c1eeb8c9f.png"],"mountainShrub":["assets/asset_072_0a00293c8e9dcb37.png"],"cairn":["assets/asset_074_b6a609cb32f147b1.png"],"cragRock":["assets/asset_075_b78782399b218a6f.png"],"trailMarker":["assets/asset_064_e0273ded43aae539.png","assets/asset_065_1e8e56fd8c54b286.png","assets/asset_066_f81bdfc3aa9ba192.png"],"miniJetty":["assets/asset_041_57f4c9ec838a704e.png"],"cattails":["assets/asset_024_84d58b6e230e5210.png"],"reeds":["assets/asset_023_8418d64f9780d63f.png"],"waterLily":["assets/asset_021_3c10b352fae7d198.png"],"shoreGrass":["assets/asset_042_5be3f3156daa36e1.png"],"shoreStones":["assets/asset_067_0864464128b0d870.png","assets/asset_068_0797de4eeda249dc.png","assets/asset_069_d0d574ad96252b20.png"],"driftwood":["assets/asset_043_7017dd1c4c41ec72.png"],"fishingChair":["assets/asset_044_bd359c4db667a2b7.png"],"fishingBucket":["assets/asset_045_555e04d5b3a5bc8c.png"],"fishingCooler":["assets/asset_046_fb7ffe2950c5070b.png"],"firePit":["assets/asset_047_c474e6261ef81111.png"],"lakeSign":["assets/asset_048_33bfb0fc02981eb6.png"],"autumnPot":["assets/autumn/autumn_pot.png"],"pumpkins":["assets/autumn/pumpkins.png"],"pumpkinLantern":["assets/autumn/jack_o_lantern.png"],"leafBasket":["assets/autumn/leaf_basket.png"],"appleBasket":["assets/autumn/apple_basket.png"],"hayBale":["assets/autumn/hay_bale.png"],"leafPile":["assets/autumn/leaf_pile.png"],"boletes":["assets/autumn/boletes_simple_test.png"],"parasolMushroom":["assets/autumn/parasol_mushroom_simple_test.png"],"halloweenBats":["assets/halloween/bats_wings_up.png"],"halloweenGhost":["assets/halloween/ghost_lagom.png"],"halloweenWeb":["assets/halloween/cobweb_lagom.png"],"halloweenCauldron":["assets/halloween/cauldron_lagom.png"],"halloweenTrailSign":["assets/halloween/spooktrail_sign_lagom.png"],"halloweenSkeleton":["assets/halloween/halloween_skeleton.png"],"halloweenGravestone":["assets/halloween/halloween_gravestone.png"],"halloweenCandyBucket":["assets/halloween/halloween_candy_bucket.png"],"halloweenWoodenGate":["assets/halloween/halloween_wooden_gate.png"]};
  function spriteFor(type,id){
    const choices=sprites[type];if(!choices?.length)return "";
    if(["birch","oak","pine","spruce"].includes(type)){
      const m=new Date().getMonth()+1;return choices[m>=3&&m<=5?0:m>=6&&m<=8?1:m>=9&&m<=11?2:3]||choices[0];
    }
    let hash=0;for(const ch of String(id||""))hash=(hash*31+ch.charCodeAt(0))>>>0;
    return choices[hash%choices.length];
  }
  function visual(type,id){
    const src=spriteFor(type,id),fallback=catalog[type][1];
    if(!src){const span=document.createElement("span");span.textContent=fallback;return span;}
    const img=document.createElement("img");img.className="east-item-sprite";img.alt="";img.draggable=false;
    img.addEventListener("error",()=>{const span=document.createElement("span");span.textContent=fallback;img.replaceWith(span);},{once:true});
    img.src=src;return img;
  }
  function render(){
    layer.replaceChildren();
    for(const item of placed){
      if(item.id===movingId||!catalog[item.type]||!Number.isFinite(item.x)||!Number.isFinite(item.y))continue;
      const el=document.createElement("button");el.type="button";el.className="east-decoration";
      el.style.left=item.x+"%";el.style.top=item.y+"%";el.appendChild(visual(item.type,item.id));el.dataset.type=item.type;el.style.zIndex=String(Math.round(item.y*10));
      el.title=item.type==="winterIceFishing"?"Pimpla eller flytta pimpelhålet":catalog[item.type][0]+" · klicka för att flytta";
      el.setAttribute("aria-label",el.title);
      el.addEventListener("click",async e=>{
        e.stopPropagation();
        if(!editable||busy||selected)return;
        if(item.type==="winterIceFishing"){
          const dialog=document.getElementById("iceChoice");
          dialog.querySelector("a").href="index.html?pimpla="+encodeURIComponent(item.id);
          dialog.querySelector("#iceMove").onclick=()=>{dialog.close();beginPlacement(item.type,item);};
          dialog.showModal();
          return;
        }
        beginPlacement(item.type,item,e);
      });
      layer.appendChild(el);
    }
  }
  function renderStock(){
    grid.replaceChildren();
    for(const [type,[name,icon]] of Object.entries(catalog)){
      const count=Number(stock[type])||0;
      if(count<=0)continue;
      const row=document.createElement("div");row.className="east-storage-row";
      const info=document.createElement("div");info.className="east-storage-item";
      const i=document.createElement("span");i.className="east-storage-icon";i.appendChild(visual(type));
      const words=document.createElement("div"),title=document.createElement("strong"),qty=document.createElement("span");
      title.textContent=name;qty.className="east-muted";qty.textContent=count+" i förrådet";
      words.append(title,document.createElement("br"),qty);info.append(i,words);
      const b=document.createElement("button");b.type="button";b.className="east-secondary";b.textContent=canPlace(type)?"Placera ("+count+")":"Startkartan";
      b.disabled=!editable||busy||!canPlace(type);
      b.addEventListener("click",e=>selectDecoration(type,e));
      row.append(info,b);grid.appendChild(row);
    }
    if(!grid.children.length){const p=document.createElement("p");p.textContent="Förrådet är tomt. Saker visas här först när du äger dem.";grid.appendChild(p);}
  }
  function selectDecoration(type,event){
    if(!editable||busy||!catalog[type]||!canPlace(type)||!(Number(stock[type])>0))return false;
    beginPlacement(type,null,event);return true;
  }
  function beginPlacement(type,item,event){
    selected=type;movingId=item?.id||null;panel.hidden=true;stage.classList.add("east-building");
    ghost.replaceChildren(visual(type,movingId));ghost.dataset.type=type;
    ghost.hidden=true;placement.hidden=!!item;action.hidden=!item;
    document.getElementById("eastPlacementText").textContent="Placera "+catalog[type][0]+" på sjön.";
    actionText.textContent="Flyttar "+catalog[type][0]+". Klicka på en ny plats.";
    button.textContent="✕ Avbryt placering";
    render();if(event)moveGhost(event);
    say("Klicka på sjön för att "+(item?"flytta ":"placera ")+catalog[type][0]+".");
  }
  function pointAt(e){
    const g=window.eastPlacementGeometry,r=canvas.getBoundingClientRect();
    if(!g||!r.width||!r.height)return null;
    const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    const blocked=[...canvas.querySelectorAll(".christmas-object")].some(target=>{
      const q=target.getBoundingClientRect();return q.width&&e.clientX>=q.left&&e.clientX<=q.right&&e.clientY>=q.top&&e.clientY<=q.bottom;
    });
    return {x:x*100,y:y*100,valid:!blocked&&inside(x*g.width,y*g.height,g.lake)};
  }
  function moveGhost(e){
    if(!selected||busy)return;
    const p=pointAt(e);if(!p)return;
    ghost.style.left=e.clientX+"px";ghost.style.top=e.clientY+"px";
    ghost.hidden=false;ghost.classList.toggle("invalid",!p.valid);
  }
  function cancel(){
    selected=null;movingId=null;ghost.hidden=true;placement.hidden=true;action.hidden=true;
    stage.classList.remove("east-building");button.textContent="📦 Parkförråd";render();
  }
  function abort(){if(busy)return;cancel();say("Placeringen avbröts.");}
  window.addEventListener("pointermove",moveGhost);
  document.getElementById("eastCancelPlacement").addEventListener("click",abort);
  document.getElementById("eastCancelAction").addEventListener("click",abort);
  document.getElementById("eastReturnItem").addEventListener("click",()=>{if(movingId&&selected&&!busy)void change(selected,null,movingId);});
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
    if(owner?.studentId!==student||owner.snapshotId!==record.id||!localMatches(owner)){editable=false;cancel();say("Parken har ändrats. Gå tillbaka till startkartan och synka först.");renderStock();return;}
    const nextStock={...parse(record.snapshot.values.inventory?.value,{})},nextPlaced=placed.map(x=>({...x}));
    if(point&&removeId){const item=nextPlaced.find(x=>x.id===removeId&&x.type===type);if(!item)return;item.x=point.x;item.y=point.y;}
    else if(point){if(!canPlace(type)||!(nextStock[type]>0))return;nextStock[type]--;nextPlaced.push({id:globalThis.crypto?.randomUUID?.()||("east-"+Date.now()+"-"+Math.random().toString(36).slice(2)),type,x:point.x,y:point.y});}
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
    void change(selected,{x:x*100,y:y*100},movingId);
  },true);
  button.addEventListener("click",async()=>{
    if(selected){abort();return;}
    panel.hidden=!panel.hidden;if(panel.hidden||busy)return;
    try{await load();}catch(e){console.warn(e);say("Förrådet kunde inte laddas.");}
  });
  close.addEventListener("click",()=>{panel.hidden=true;});
  window.addEventListener("keydown",e=>{if(e.key==="Escape"&&!busy){cancel();panel.hidden=true;}});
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