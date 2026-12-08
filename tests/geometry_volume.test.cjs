/* Node built-in regression test: node tests/geometry_volume.test.cjs */
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");

const root=path.join(__dirname,"..");
let source=fs.readFileSync(path.join(root,"geometry_volume.js"),"utf8");
assert.match(source,/\}\)\(\);\s*$/);
source=source.replace(/\}\)\(\);\s*$/,"window.__test={newRound,number,illustration,calculation};})();");
const registered=[];
const window={
  Mattezoo:{
    math:{registerGame:g=>registered.push(g)},
    storage:{getNaturePoints:()=>0},
    events:{addEventListener:()=>{}}
  }
};
vm.runInNewContext(source,{window,document:{}});
assert.equal(registered[0].id,"geometryVolume");
const t=window.__test;
let count=0;
for(let i=0;i<200;i++){
  const round=t.newRound();
  assert.equal(round.length,4);
  assert.deepEqual(Array.from(round,q=>q.shape),["cube","cuboid","triangle","base"]);
  for(const q of round){
    const value=q.shape==="cube" ? q.a**3 :
      q.shape==="cuboid" ? q.length*q.width*q.height :
      q.shape==="triangle" ? q.base*q.triangleHeight*q.length/2 :
      q.baseArea*q.height;
    assert.equal(q.answer,value);
    assert.ok(t.calculation(q).includes(q.answer+" "+q.unit+"³"));
    assert.ok(t.illustration(q).includes("<svg"));
    count++;
  }
}
assert.equal(t.number("12,5"),12.5);
assert.equal(t.number(" 120 "),120);
assert.ok(Number.isNaN(t.number("12abc")));

const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
for(const snippet of ['geometry_volume.css','geometry_volume.js','geometryVolume.init()',
  'geometryVolume:["Volymverkstan"','activity.gameId === "geometryVolume"']){
  assert.ok(html.includes(snippet),"Missing integration: "+snippet);
}
console.log("Volymverkstan OK: "+count+" slumpade uppgifter och integrationen kontrollerade.");
