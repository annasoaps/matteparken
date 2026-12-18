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
  const winterFlowers=window.matteparkenWinterFlowers||[];
  const catalog={
  ...Object.fromEntries(winterFlowers.map(f=>[f.type,[f.name,f.icon]])),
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
  "winterYuleGoat": ["Julbock","🐐"],
  "winterGingerHouse": ["Pepparkakshus","🏠"],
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
  const decorations=new Set(["flowerShrub","bench","lantern","birdbath","decorRock","insectHotel","birdhouse","flowerPot","birch","fallenLog","stump","mushroomCluster","pineconePile","sunRock","cairn","cragRock","trailMarker","shoreStones","driftwood","miniJetty","lakeSign","fishingChair","fishingBucket","fishingCooler","firePit","pumpkins","pumpkinLantern","leafBasket","autumnPot","appleBasket","hayBale","leafPile","boletes","parasolMushroom","halloweenBats","halloweenGhost","halloweenWeb","halloweenCauldron","halloweenTrailSign","halloweenSkeleton","halloweenGravestone","halloweenCandyBucket","halloweenWoodenGate","winterSnowman","winterSnowLantern","winterGiftStack","winterMiniTree","winterYuleGoat","winterGingerHouse","winterKickSled","winterLantern","winterStringLights","winterIceFishing","winterGarland","winterFireBasket",...winterFlowers.map(f=>f.type)]);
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
    ...Object.fromEntries(winterFlowers.map(f=>[f.type,[f.sprite]])),
    winterSnowLantern:["assets/christmas/advent/winterSnowLantern.png"],
    winterSnowman:["assets/christmas/advent/winterSnowman.png"],
    winterLantern:["assets/christmas/advent/winterLantern.png"],
    winterKickSled:["assets/christmas/advent/winterKickSled.png"],
    winterGiftStack:["assets/christmas/advent/winterGiftStack.png"],
    winterStringLights:["assets/christmas/advent/winterStringLights.png"],
    winterGarland:["assets/christmas/advent/winterGarland.png"],
    winterIceFishing:["assets/christmas/advent/winterIceFishing.png"],
    winterFireBasket:["assets/christmas/advent/winterFireBasket.png"],
    winterYuleGoat:["assets/christmas/julbock.png"],
    winterGingerHouse:["assets/christmas/pepparkakshus.png"],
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

  // Pimpelfisket körs i Öster med samma sparade fiskesamling som på startkartan.
  const startIce=(()=>{
    const modal=document.getElementById("fishingModal");
    const $=selector=>modal.querySelector(selector);
    const state={fishing:{}};
    const fishingKey="mzLakeTest0376_mattezooFishing_v1";
    function refreshLocks(){
      $("#fishCastBtn").disabled=busy||!editable||!!fishingQuestion||!!fishingWaitTimer||fishingCooldownActive();
      for(const b of modal.querySelectorAll("[data-trophy-first-yes],#closeFishingModal,#moveFishingJettyBtn"))b.disabled=busy||(!editable&&b.hasAttribute("data-trophy-first-yes"));
    }
    function matches(owner){
      return editable&&record&&owner?.studentId===student&&owner.snapshotId===record.id&&localMatches(owner)
        && equalValue(localStorage.getItem(fishingKey),record.snapshot.values.fishing?.value??null);
    }
    const storage={async saveFishing(){
      if(busy)return;
      const owner=readOwner();
      busy=true;refreshLocks();
      $("#iceSave").textContent="Sparar …";
      try{
        if(!matches(owner))throw Error("Parken har ändrats");
        const fishing={key:fishingKey,value:JSON.stringify(state.fishing)};
        const values={...record.snapshot.values,fishing};
        const snap={...record.snapshot,values,clientSavedAt:new Date().toISOString()};
        const r=await window.osterAdventClient.rpc("student_append_park_snapshot",{p_snapshot:snap,p_expected_latest_id:record.id});
        if(r.error||!r.data?.ok||!r.data.id)throw Error("Ingen bekräftelse");
        if(!matches(readOwner()))throw Error("Ny lokal park");
        localStorage.setItem(fishingKey,fishing.value);
        localStorage.setItem(ownerKey,JSON.stringify({studentId:student,snapshotId:r.data.id,savedValues:values}));
        record={id:r.data.id,snapshot:snap};
        $("#iceSave").textContent="✓ Fiskesamlingen är sparad.";
      }catch(error){
        editable=false;
        $("#iceSave").textContent="Kunde inte bekräfta sparningen. Gå tillbaka till startkartan och synka.";
        say($("#iceSave").textContent);
      }finally{busy=false;refreshLocks();}
    }};
let activeFishingJettyId = null;
  let fishingWaitTimer = null;
  let fishingDeadlineTimer = null;
  let fishingTicker = null;
  let fishingCooldownTicker = null;
  let fishingQuestion = null;
  let fishingQuestionBag = [];
  let lastFishingAnswer = null;
  let activeFieldGuideTab = "wildlife";
  let trophySelectionSlot = null;
  const fishingAnswerSeconds = 5;
  const fishingSessionLimit = 15;
  const fishingCooldownMs = 10 * 60 * 1000;
  const mysteryFishSprite = "assets/asset_008_ef0a5fe1dabc4bbf.svg";
  let iceFishing=false;
  const fishingSpecies = Object.freeze({
    smelt:{"id": "smelt", "name": "Nors", "ice": true, "chanceWeight": 21, "rarity": "Vanlig", "sprite": "assets/ice/smelt.webp", "minGrams": 10, "commonGrams": 45, "maxGrams": 120, "guideText": "En liten, silverblank stimfisk som kan lukta gurka.", "hint": "Pimpla genom hålet i isen. En liten, silverblank stimfisk som kan lukta gurka."},
    whitefish:{"id": "whitefish", "name": "Sik", "ice": true, "chanceWeight": 16, "rarity": "Vanlig", "sprite": "assets/ice/whitefish.webp", "minGrams": 150, "commonGrams": 800, "maxGrams": 3200, "guideText": "Siken har silverfärgade fjäll och en liten fettfena nära stjärten.", "hint": "Pimpla genom hålet i isen. Siken har silverfärgade fjäll och en liten fettfena nära stjärten."},
    trout:{"id": "trout", "name": "Öring", "ice": true, "chanceWeight": 11, "rarity": "Ganska vanlig", "sprite": "assets/ice/trout.webp", "minGrams": 180, "commonGrams": 1400, "maxGrams": 6000, "guideText": "Prickarna på öringens sidor bildar ett eget mönster hos varje fisk.", "hint": "Pimpla genom hålet i isen. Prickarna på öringens sidor bildar ett eget mönster hos varje fisk."},
    grayling:{"id": "grayling", "name": "Harr", "ice": true, "chanceWeight": 8, "rarity": "Ovanlig", "sprite": "assets/ice/grayling.webp", "minGrams": 120, "commonGrams": 650, "maxGrams": 1800, "guideText": "Den stora ryggfenan ser ut som ett färgglatt segel.", "hint": "Pimpla genom hålet i isen. Den stora ryggfenan ser ut som ett färgglatt segel."},
    char:{"id": "char", "name": "Röding", "ice": true, "chanceWeight": 4.5, "rarity": "Sällsynt", "sprite": "assets/ice/char.webp", "minGrams": 150, "commonGrams": 1100, "maxGrams": 4500, "guideText": "Rödingen trivs i kallt vatten. Fenorna har ljusa framkanter.", "hint": "Pimpla genom hålet i isen. Rödingen trivs i kallt vatten. Fenorna har ljusa framkanter."},
    aurora:{"id": "aurora", "name": "Norrskensfisk", "ice": true, "chanceWeight": 1, "rarity": "Mystisk", "sprite": "assets/ice/aurora.webp", "minGrams": 500, "commonGrams": 2400, "maxGrams": 9000, "guideText": "En sagofisk från Matteparken. När den vänder sig lyser hela vakens kant i grönt.", "hint": "Pimpla genom hålet i isen. En ovanlig glimt av norrsken väntar under isen."},

    ruffe:{"id": "ruffe", "name": "Gärs", "ice": true, "chanceWeight": 15, "rarity": "Vanlig", "sprite": "assets/ice/ruffe.webp", "minGrams": 10, "commonGrams": 55, "maxGrams": 180, "guideText": "En liten prickig släkting till abborren med taggig ryggfena.", "hint": "Pimpla genom hålet i isen. En liten prickig släkting till abborren med taggig ryggfena."},
    vendace:{"id": "vendace", "name": "Siklöja", "ice": true, "chanceWeight": 12, "rarity": "Ganska vanlig", "sprite": "assets/ice/vendace.webp", "minGrams": 15, "commonGrams": 85, "maxGrams": 300, "guideText": "En smal silverfisk med en underkäke som sticker fram.", "hint": "Pimpla genom hålet i isen. En smal silverfisk med en underkäke som sticker fram."},
    rainbow:{"id": "rainbow", "name": "Regnbåge", "ice": true, "chanceWeight": 5, "rarity": "Ovanlig", "sprite": "assets/ice/rainbow.webp", "minGrams": 250, "commonGrams": 1800, "maxGrams": 6500, "guideText": "Ett rosa band löper längs sidan och stjärten är full av mörka prickar.", "hint": "Pimpla genom hålet i isen. Ett rosa band löper längs sidan och stjärten är full av mörka prickar."},
    stickleback:{"id": "stickleback", "name": "Storspigg", "ice": true, "chanceWeight": 4, "rarity": "Ovanlig", "sprite": "assets/ice/stickleback.webp", "minGrams": 2, "commonGrams": 5, "maxGrams": 12, "guideText": "Tre vassa taggar sitter framför ryggfenan. Under leken blir hanen röd på strupen.", "hint": "Pimpla genom hålet i isen. Tre vassa taggar sitter framför ryggfenan. Under leken blir hanen röd på strupen."},
    sunKoi:{"id": "sunKoi", "name": "Solkoi", "ice": true, "chanceWeight": 2, "rarity": "Sällsynt", "sprite": "assets/ice/sunKoi.webp", "minGrams": 450, "commonGrams": 2400, "maxGrams": 8000, "guideText": "En sagokarp från Matteparken med fjäll som glimmar som vintersolen.", "hint": "Pimpla genom hålet i isen. En sagokarp från Matteparken med fjäll som glimmar som vintersolen."},
    crystal:{"id": "crystal", "name": "Kristallfisk", "ice": true, "chanceWeight": 0.5, "rarity": "Mystisk", "sprite": "assets/ice/crystal.webp", "minGrams": 120, "commonGrams": 1250, "maxGrams": 4400, "guideText": "En sagofisk med fenor av iskristall. Leta efter snöflingorna på sidan.", "hint": "Pimpla genom hålet i isen. En sagofisk med fenor av iskristall. Leta efter snöflingorna på sidan."},
    roach:{id:"roach",name:"Mört",chanceWeight:28,rarity:"Vanlig",sprite:"assets/asset_009_0acf7f453fafef11.png",minGrams:35,commonGrams:260,maxGrams:700,guideText:"En pigg liten stimfisk som gärna hugger snabbt nära strandkanten.",hint:"En vanlig fisk som ofta blir den första fångsten vid bryggan."},
    perch:{id:"perch",name:"Abborre",chanceWeight:20,rarity:"Vanlig",sprite:"assets/asset_010_4d934d32860a6f71.png",minGrams:60,commonGrams:650,maxGrams:2200,guideText:"Taggig rygg och vaksamma ögon – abborren gillar snabba napp.",hint:"Den här randiga jägaren dyker upp ganska ofta i sjön."},
    whitebream:{id:"whitebream",name:"Björkna",chanceWeight:14,rarity:"Ganska vanlig",sprite:"assets/asset_011_af68fed0e2a7b71f.png",minGrams:45,commonGrams:320,maxGrams:900,guideText:"Björknan är silverblank och lite försiktigare än de vanligaste fiskarna.",hint:"En silverblank fisk som dyker upp då och då vid bryggan."},
    rudd:{id:"rudd",name:"Sarv",chanceWeight:12,rarity:"Ganska vanlig",sprite:"assets/asset_012_f1f3ee8e3e1700c4.png",minGrams:50,commonGrams:380,maxGrams:1200,guideText:"Sarven känns igen på sin varma färgton och sina röda fenor.",hint:"Håll utkik efter en fisk med tydligt röda fenor."},
    crucian:{id:"crucian",name:"Ruda",chanceWeight:8,rarity:"Ovanlig",sprite:"assets/asset_013_6d6f6fe3eea5325b.png",minGrams:90,commonGrams:800,maxGrams:2400,guideText:"Rudan är rund och gyllene och håller sig gärna lite undan.",hint:"En gyllene, lite rundare fisk som inte nappar lika ofta."},
    bream:{id:"bream",name:"Braxen",chanceWeight:6,rarity:"Ovanlig",sprite:"assets/asset_014_dc2996f6647f44cb.png",minGrams:180,commonGrams:1900,maxGrams:6500,guideText:"En bred och blank sjöfisk som känns som en liten trofé när den väl hugger.",hint:"En lite större och mer ovanlig fisk som inte nappar lika ofta."},
    mirrorcarp:{id:"mirrorcarp",name:"Spegelkarp",chanceWeight:4,rarity:"Mycket ovanlig",sprite:"assets/asset_015_cf71d738f65487de.png",minGrams:700,commonGrams:5200,maxGrams:16000,guideText:"Spegelkarpen är kraftig, kopparfärgad och en ovanlig syn i sjön.",hint:"En kraftig karpfisk med varm kopparfärg. Den kräver lite tur."},
    tench:{id:"tench",name:"Sutare",chanceWeight:3,rarity:"Sällsynt",sprite:"assets/asset_016_b7e817f9f96a8ad7.png",minGrams:220,commonGrams:1800,maxGrams:5200,guideText:"Sutaren är skygg och lurig – precis en sådan fisk som man pratar om hela sommaren.",hint:"En seglivad favorit för tålmodiga fiskare. Den är svår att få."},
    burbot:{id:"burbot",name:"Lake",chanceWeight:2,rarity:"Sällsynt",sprite:"assets/asset_017_f10bd7a8643e09f4.png",minGrams:250,commonGrams:1600,maxGrams:5200,guideText:"Laken är en ovanlig bottenfisk med ett nästan urtida utseende.",hint:"En ovanlig bottenfisk. Den dyker inte upp särskilt ofta."},
    pike:{id:"pike",name:"Gädda",chanceWeight:2,rarity:"Sällsynt",sprite:"assets/asset_018_0b60142227813124.png",minGrams:350,commonGrams:4200,maxGrams:12500,guideText:"Sjöns rovfisk. Gäddan hugger plötsligt och känns alltid lite extra dramatisk.",hint:"En lång rovfisk som visar sig mer sällan än mört och abborre."},
    zander:{id:"zander",name:"Gös",chanceWeight:1.5,rarity:"Sällsynt",sprite:"assets/asset_019_0a8a2c88aeb0e255.png",minGrams:300,commonGrams:3000,maxGrams:9000,guideText:"Gösen är en rovfisk med stora ögon och tydlig ryggfena. En riktigt fin fångst från Matteparkens sjö.",hint:"En sällsynt rovfisk med stora ögon och taggig ryggfena. Den kräver lite tur."},
    eel:{id:"eel",name:"Ål",chanceWeight:0.7,rarity:"Mycket sällsynt",sprite:"assets/asset_020_67c1e4426066e9b4.png",minGrams:180,commonGrams:1000,maxGrams:3500,guideText:"Ålen är en riktig raritet i Matteparkens sjö. Att få en kräver både reflexer och rejält med tur.",hint:"En lång, slingrande fisk som är mycket svår att få på kroken."},
    mystery:{id:"mystery",name:"Mystisk fisk",chanceWeight:0.3,rarity:"Mystisk",sprite:mysteryFishSprite,minGrams:400,commonGrams:3500,maxGrams:14000,guideText:"Ingen vet riktigt vad det är för fisk. Några säger att den bara visar sig för extremt envisa matematiker.",hint:"En nästan mytisk fiskart. Den är ännu ovanligare än ålen."}
  });

  function chooseFishingSpecies(){
    const entries=Object.values(fishingSpecies).filter(fish=>Boolean(fish.ice)===iceFishing);
    const total=entries.reduce((sum,fish)=>sum+fish.chanceWeight,0);
    let roll=Math.random()*total;
    for(const fish of entries){
      roll-=fish.chanceWeight;
      if(roll<0) return fish;
    }
    return entries[0];
  }

  function rollFishingWeight(fish){
    const min=Math.max(1,Number(fish.minGrams)||100);
    const common=Math.max(min,Number(fish.commonGrams)||min);
    const max=Math.max(common,Number(fish.maxGrams)||common);
    let grams;
    if(max>common && Math.random()<0.12){
      // Trophy band: uncommon, and the very heaviest fish are rarer still.
      const trophy=Math.pow(Math.random(),2.35);
      grams=common+(max-common)*trophy;
    }else{
      // Most catches cluster naturally in the ordinary part of the range.
      const centered=(Math.random()+Math.random()+Math.random())/3;
      grams=min+(common-min)*centered;
    }
    const step=max<50?1:grams<1000?5:10;
    return Math.max(min,Math.min(max,Math.round(grams/step)*step));
  }

  function formatFishingWeight(grams){
    const value=Math.max(0,Number(grams)||0);
    if(value<1000) return `${Math.round(value)} g`;
    return `${(value/1000).toFixed(2).replace(".",",")} kg`;
  }

  function refillFishingQuestionBag(){
    const bag=[];
    for(let a=2;a<=10;a++){
      for(let b=a;b<=10;b++) bag.push({a,b});
    }
    for(let i=bag.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [bag[i],bag[j]]=[bag[j],bag[i]];
    }
    fishingQuestionBag=bag;
  }

  function nextFishingFact(){
    if(!fishingQuestionBag.length) refillFishingQuestionBag();
    let index=fishingQuestionBag.length-1;
    if(lastFishingAnswer !== null && fishingQuestionBag.length>1){
      const candidateIndex=fishingQuestionBag.findIndex((fact)=>fact.a*fact.b !== lastFishingAnswer);
      if(candidateIndex>=0) index=candidateIndex;
    }
    const fact=fishingQuestionBag.splice(index,1)[0];
    if(fact.a!==fact.b && Math.random()<0.5) [fact.a,fact.b]=[fact.b,fact.a];
    lastFishingAnswer=fact.a*fact.b;
    return fact;
  }

  function ensureFishingCooldownState(){
    const cooldownUntil=Math.max(0, Number(state.fishing?.cooldownUntil) || 0);
    if(cooldownUntil > 0 && Date.now() >= cooldownUntil){
      state.fishing.cooldownUntil = 0;
      state.fishing.cycleCatches = 0;
      return true;
    }
    return false;
  }

  function fishingSessionCatches(){
    ensureFishingCooldownState();
    return Math.max(0, Number(state.fishing?.cycleCatches) || 0);
  }

  function fishingCooldownRemainingMs(){
    ensureFishingCooldownState();
    return Math.max(0, (Number(state.fishing?.cooldownUntil) || 0) - Date.now());
  }

  function fishingCooldownActive(){
    return fishingCooldownRemainingMs() > 0;
  }

  function formatFishingCooldown(ms){
    const totalSeconds=Math.max(0, Math.ceil(ms / 1000));
    const minutes=Math.floor(totalSeconds / 60);
    const seconds=totalSeconds % 60;
    return `${minutes}:${String(seconds).padStart(2,"0")}`;
  }

  function startFishingCooldown(){
    state.fishing.cycleCatches = fishingSessionLimit;
    state.fishing.cooldownUntil = Date.now() + fishingCooldownMs;
    storage.saveFishing();
  }

  function fishingLimitReached(){
    return fishingCooldownActive();
  }


  function clearFishingTimers(){
    if(fishingWaitTimer){ clearTimeout(fishingWaitTimer); fishingWaitTimer=null; }
    if(fishingDeadlineTimer){ clearTimeout(fishingDeadlineTimer); fishingDeadlineTimer=null; }
    if(fishingTicker){ clearInterval(fishingTicker); fishingTicker=null; }
    if(fishingCooldownTicker){ clearInterval(fishingCooldownTicker); fishingCooldownTicker=null; }
  }

  function startFishingCooldownTicker(){
    if(!fishingCooldownActive()) return;
    if(fishingCooldownTicker){ clearInterval(fishingCooldownTicker); fishingCooldownTicker=null; }
    const tick=()=>{
      const remaining=fishingCooldownRemainingMs();
      if(remaining <= 0){
        if(fishingCooldownTicker){ clearInterval(fishingCooldownTicker); fishingCooldownTicker=null; }
        setFishingIdle(iceFishing?"Fiskarna är tillbaka. Sänk ner pirken!":"Fiskarna är tillbaka. Kasta ut linan!");
        return;
      }
      if($("#fishingHint")) $("#fishingHint").textContent=`Fiskarna nappar igen om ${formatFishingCooldown(remaining)}.`;
    };
    tick();
    fishingCooldownTicker=setInterval(tick,1000);
  }

  function updateFishingCatchUI(){
    ensureFishingCooldownState();
    if($("#fishingTotalCatchCount")) $("#fishingTotalCatchCount").textContent = String(state.fishing?.totalCatches || 0);
    if($("#fishingSessionCatchCount")) $("#fishingSessionCatchCount").textContent = String(fishingSessionCatches());
    if($("#fishingSessionCatchLimit")) $("#fishingSessionCatchLimit").textContent = String(fishingSessionLimit);
  }

  function setFishingIdle(message=iceFishing?"Sänk ner pirken och vänta på napp.":"Kasta ut linan och vänta på napp."){
    clearFishingTimers();
    fishingQuestion=null;
    const water=$(".fishing-water-card");
    water?.classList.remove("waiting","bite");
    $("#fishingQuestionPanel")?.classList.add("hidden");
    $("#fishingResult")?.classList.add("hidden");
    updateFishingCatchUI();
    if(fishingLimitReached()){
      if($("#fishingStatus")) $("#fishingStatus").textContent="Fiskarna har blivit skygga en stund.";
      if($("#fishingHint")) $("#fishingHint").textContent=`Fiskarna nappar igen om ${formatFishingCooldown(fishingCooldownRemainingMs())}.`;
      if($("#fishCastBtn")){ $("#fishCastBtn").disabled=true; $("#fishCastBtn").textContent="🎣 Fiskepaus"; }
      startFishingCooldownTicker();
    }else{
      if($("#fishingStatus")) $("#fishingStatus").textContent=message;
      if($("#fishingHint")) $("#fishingHint").textContent="När det nappar får du 5 sekunder på dig att svara.";
      if($("#fishCastBtn")){ $("#fishCastBtn").disabled=false; $("#fishCastBtn").textContent=iceFishing?"🎣 Sänk ner pirken":"🎣 Kasta ut"; }
    }
    if($("#fishingTimerFill")) $("#fishingTimerFill").style.width="100%";
    if($("#fishingTimeText")) $("#fishingTimeText").textContent="5,0 s";
    if($("#fishingAnswer")) $("#fishingAnswer").value="";
  }

  function closeFishing(){
    clearFishingTimers();
    fishingQuestion=null;
    activeFishingJettyId=null;
    modal.close();
  }

  function finishFishingRound(kind){
    if(!fishingQuestion) return;
    clearFishingTimers();
    const result=$("#fishingResult");
    const panel=$("#fishingQuestionPanel");
    panel?.classList.add("hidden");
    result?.classList.remove("hidden","good","bad");
    const water=$(".fishing-water-card");
    water?.classList.remove("waiting","bite");

    if(kind === "correct"){
      const fish=fishingQuestion.fish || fishingSpecies.roach;
      const previous=Math.max(0,Number(state.fishing.catches[fish.id]) || 0);
      const caughtWeight=rollFishingWeight(fish);
      const previousRecord=Math.max(0,Number(state.fishing.records?.[fish.id]) || 0);
      const newRecord=caughtWeight>previousRecord;
      state.fishing.catches[fish.id] = previous + 1;
      if(!state.fishing.records || typeof state.fishing.records!=="object") state.fishing.records={};
      if(newRecord) state.fishing.records[fish.id]=caughtWeight;
      state.fishing.totalCatches = Math.max(0, Number(state.fishing.totalCatches) || 0) + 1;
      state.fishing.cycleCatches = fishingSessionCatches() + 1;
      if(state.fishing.cycleCatches >= fishingSessionLimit){
        startFishingCooldown();
      }else{
        storage.saveFishing();
      }
      const firstCatch=previous === 0;
      const weightLabel=formatFishingWeight(caughtWeight);
      const recordLabel=formatFishingWeight(state.fishing.records[fish.id]);
      if(result){
        result.classList.add("good");
        const kicker=firstCatch ? "NY FISKART!" : newRecord ? "NYTT REKORD!" : "FÅNGST!";
        const recordText=newRecord ? "🏆 Nytt personligt rekord!" : `🏆 Ditt rekord: ${recordLabel}.`;
        const catchText=firstCatch ? `Första gången du fångar den här arten. ${fish.rarity}.` : `Fångst nummer ${state.fishing.catches[fish.id]} av arten. ${fish.rarity}.`;
        const firstCatchChoice=firstCatch ? `<div class="first-catch-trophy-choice" data-first-catch-choice><span>Vill du visa ${fish.name.toLowerCase()} på troféväggen?</span><div class="first-catch-trophy-actions"><button class="primary" type="button" data-trophy-first-yes>Ja, sätt upp den</button><button class="secondary" type="button" data-trophy-first-no>Inte nu</button></div></div>` : "";
        result.innerHTML=`<div class="fishing-result-kicker">${kicker}</div><img class="fishing-catch-sprite" src="${fish.sprite}" alt="" /><strong>${fish.name} · ${weightLabel}</strong><span>${recordText} ${catchText}</span>${firstCatchChoice}`;
        if(firstCatch){
          result.querySelector("[data-trophy-first-yes]")?.addEventListener("click",()=>{
            const choice=result.querySelector("[data-first-catch-choice]");
            const placed=addFirstCatchToTrophyWall(fish);
            if(choice){
              choice.innerHTML=placed.ok
                ? `<span>🏆 ${fish.name} visas nu på troféplats ${placed.slot+1}. Du kan byta senare genom att klicka på skylten i kontoret.</span>`
                : `<span>🏆 Troféväggen är full. Fisken finns sparad i Fältguiden. Klicka på en skylt i kontoret om du vill byta.</span>`;
            }
          });
          result.querySelector("[data-trophy-first-no]")?.addEventListener("click",()=>{
            const choice=result.querySelector("[data-first-catch-choice]");
            if(choice) choice.innerHTML=`<span>📗 Sparad i Fältguiden. Du kan välja ${fish.name.toLowerCase()} senare genom att klicka på en troféskylt.</span>`;
          });
        }
      }

      if($("#fishingStatus")) $("#fishingStatus").textContent="Du drog upp den!";
      if($("#fishingHint")) $("#fishingHint").textContent=fishingLimitReached() ? `Det var fisk nummer ${fishingSessionLimit}. Fiskarna nappar igen om ${formatFishingCooldown(fishingCooldownRemainingMs())}.` : "Vill du försöka få en till?";
    }else if(kind === "wrong"){
      if(result){ result.classList.add("bad"); result.innerHTML=`<div class="fishing-result-kicker">PLASK!</div><div class="fishing-catch-icon">💦</div><strong>Fisken smet</strong><span>Rätt svar var ${fishingQuestion.answer}.</span>`; }
      if($("#fishingStatus")) $("#fishingStatus").textContent="Plask! Där försvann den.";
      if($("#fishingHint")) $("#fishingHint").textContent="Ett fel svar räcker för att fisken ska komma undan.";
    }else{
      if(result){ result.classList.add("bad"); result.innerHTML=`<div class="fishing-result-kicker">FÖR SENT!</div><div class="fishing-catch-icon">⏱️</div><strong>Fisken släppte</strong><span>Rätt svar var ${fishingQuestion.answer}.</span>`; }
      if($("#fishingStatus")) $("#fishingStatus").textContent="Fisken hann släppa kroken.";
      if($("#fishingHint")) $("#fishingHint").textContent="Du behöver svaret nästan som en reflex.";
    }
    fishingQuestion=null;
    if($("#fishCastBtn")){
      $("#fishCastBtn").disabled=fishingLimitReached();
      $("#fishCastBtn").textContent=fishingLimitReached() ? "🎣 Fiskepaus" : iceFishing?"🎣 Pimpla igen":"🎣 Kasta igen";
    }
    updateFishingCatchUI();
    if(fishingLimitReached()) startFishingCooldownTicker();
    refreshLocks();
  }

  function submitFishingAnswer(){
    if(!fishingQuestion) return;
    const input=$("#fishingAnswer");
    const raw=(input?.value || "").trim();
    if(!raw) return;
    if(performance.now() >= fishingQuestion.deadline){ finishFishingRound("timeout"); return; }
    const value=Number(raw);
    finishFishingRound(value === fishingQuestion.answer ? "correct" : "wrong");
  }

  function triggerFishingBite(){
    fishingWaitTimer=null;
    const fact=nextFishingFact();
    const a=fact.a;
    const b=fact.b;
    const duration=fishingAnswerSeconds*1000;
    const fish=chooseFishingSpecies();
    fishingQuestion={a,b,answer:a*b,deadline:performance.now()+duration,fish};
    const water=$(".fishing-water-card");
    water?.classList.remove("waiting");
    water?.classList.add("bite");
    if($("#fishingStatus")) $("#fishingStatus").textContent="NAPP!";
    if($("#fishingHint")) $("#fishingHint").textContent="Svara innan fisken släpper kroken!";
    $("#fishingResult")?.classList.add("hidden");
    $("#fishingQuestionPanel")?.classList.remove("hidden");
    if($("#fishingMath")) $("#fishingMath").textContent=`${a} × ${b} = ?`;
    const input=$("#fishingAnswer");
    if(input){ input.value=""; setTimeout(()=>input.focus(),0); }
    if($("#fishCastBtn")) $("#fishCastBtn").disabled=true;

    const updateTimer=()=>{
      if(!fishingQuestion) return;
      const remaining=Math.max(0,fishingQuestion.deadline-performance.now());
      const ratio=remaining/duration;
      if($("#fishingTimerFill")) $("#fishingTimerFill").style.width=`${Math.max(0,Math.min(100,ratio*100))}%`;
      if($("#fishingTimeText")) $("#fishingTimeText").textContent=`${(remaining/1000).toFixed(1).replace(".",",")} s`;
    };
    updateTimer();
    fishingTicker=setInterval(updateTimer,50);
    fishingDeadlineTimer=setTimeout(()=>finishFishingRound("timeout"),duration+20);
  }

  function castFishingLine(){
    if(busy || !editable || fishingQuestion || fishingWaitTimer) return;
    if(fishingLimitReached()){
      setFishingIdle();
      return;
    }
    clearFishingTimers();
    $("#fishingQuestionPanel")?.classList.add("hidden");
    $("#fishingResult")?.classList.add("hidden");
    const water=$(".fishing-water-card");
    water?.classList.remove("bite");
    water?.classList.add("waiting");
    if($("#fishingStatus")) $("#fishingStatus").textContent=iceFishing?"Pirken glittrar under isen …":"Linan är ute...";
    if($("#fishingHint")) $("#fishingHint").textContent="Var beredd. Nappet kan komma när som helst.";
    if($("#fishCastBtn")){ $("#fishCastBtn").disabled=true; $("#fishCastBtn").textContent="Väntar på napp..."; }
    const wait=1500+Math.floor(Math.random()*2501);
    fishingWaitTimer=setTimeout(triggerFishingBite,wait);
  }

function fishingTrophySlots(){
    if(!Array.isArray(state.fishing.trophySlots)) state.fishing.trophySlots=[];
    while(state.fishing.trophySlots.length<6) state.fishing.trophySlots.push(null);
    state.fishing.trophySlots=state.fishing.trophySlots.slice(0,6).map((fishId)=>fishingSpecies[fishId] ? fishId : null);
    return state.fishing.trophySlots;
  }

function setFishOnTrophySlot(slotIndex,fishId){
    const slot=Math.max(0,Math.min(5,Number(slotIndex)||0));
    const fish=fishingSpecies[fishId];
    if(!fish || Math.max(0,Number(state.fishing.catches?.[fishId])||0)===0) return false;
    const slots=fishingTrophySlots();
    // En art visas bara en gång. Om den redan sitter uppe flyttas den hit.
    slots.forEach((existing,index)=>{ if(existing===fishId && index!==slot) slots[index]=null; });
    slots[slot]=fishId;
    state.fishing.trophySlots=slots;
    storage.saveFishing();

    return true;
  }

  function addFirstCatchToTrophyWall(fish){
    const slots=fishingTrophySlots();
    const existing=slots.indexOf(fish.id);
    if(existing>=0) return {ok:true,slot:existing,already:true};
    const empty=slots.findIndex((fishId)=>!fishId);
    if(empty<0) return {ok:false,full:true};
    setFishOnTrophySlot(empty,fish.id);
    return {ok:true,slot:empty,already:false};
  }


    $("#fishCastBtn").onclick=castFishingLine;
    $("#fishingAnswerBtn").onclick=submitFishingAnswer;
    $("#fishingAnswer").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();submitFishingAnswer();}};
    $("#closeFishingModal").onclick=$("#moveFishingJettyBtn").onclick=closeFishing;
    modal.oncancel=e=>{e.preventDefault();if(!busy)closeFishing();};
    return (item,choice)=>{
      const error=document.getElementById("iceError");
      try{
        if(busy||!matches(readOwner())||!placed.some(i=>i.type==="winterIceFishing"&&i.id===item.id)){
          error.textContent="Gå tillbaka till startkartan och synka parken innan du fiskar.";return;
        }
        const f=JSON.parse(record.snapshot.values.fishing?.value||"{}");
        f.catches??={};f.records??={};f.cycleCatches??=Number(f.catchesToday)||0;
        state.fishing=f;
        iceFishing=true;
        $("#fishingTitle").textContent="Pimpla genom isen";
        $(".field-guide-kicker").textContent="Vintersjön · Pimpelhålet";
        $("#moveFishingJettyBtn").textContent="Tillbaka till Öster";
        $("#iceSave").textContent="";
        setFishingIdle();
        choice.close();modal.showModal();modal.scrollTop=0;
      }catch(err){
        if(!choice.open)choice.showModal();
        error.textContent="Fisket kunde inte öppnas. Ladda om Öster och försök igen.";
        console.warn("Pimpelfiske",err);
      }
    };
  })();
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
        if(busy||selected)return;
        if(!editable){say("Gå tillbaka till startkartan och synka parken först.");return;}
        if(item.type==="winterIceFishing"){
          const dialog=document.getElementById("iceChoice");
          document.getElementById("iceError").textContent="";
          document.getElementById("iceStart").onclick=()=>startIce(item,dialog);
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