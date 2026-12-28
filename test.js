const assert = require('node:assert/strict');
const bank = require('./questions.js');
const {clock,score} = require('./quiz.js');
assert.equal(bank.length,20);
assert.equal(new Set(bank.map(q=>q[0])).size,20);
for(const [q,choices,key,why] of bank) {
  assert.equal(new Set(choices).size,4);
  assert.ok(q && choices[key] && why);
}
const key = [...'CADBCADBACBDCADBCABD'].map(c=>'ABCD'.indexOf(c));
assert.equal(score(bank,key),20);
assert.equal(score(bank,[]),0);
assert.equal(score(bank,key.slice(0,7)),7);
assert.equal(score(bank,key.map(x=>(x+1)%4)),0);
assert.deepEqual([1200,60,59.2,1,0,-1].map(clock),['20:00','01:00','01:00','00:01','00:00','00:00']);
console.log('Question, answer, scoring and timer tests passed.');
