const flight=require('./orbit'),assert=require('node:assert/strict');
const crash=flight(()=>0);
for(let i=0;i<240;i++)crash.tick();
assert.ok(crash.dead);assert.equal(crash.score,0);
const state=JSON.stringify(crash);crash.swap();crash.tick();assert.equal(JSON.stringify(crash),state);
let n=0;
const run=flight(()=>n++%2);
for(let i=0;i<12000&&!run.dead;i++){
 const next=run.gates[0];
 if(next&&next.r===run.target)run.swap();
 run.tick();assert.ok(run.r>=136&&run.r<=210);
}
assert.ok(!run.dead&&run.score>100);
console.log('Collision, terminal state and',run.score,'alternating gates passed');
