const t=require('node:test'),a=require('node:assert'),F=require('./logic.js');
const h=(c,bust)=>({cards:c.split(' ').filter(Boolean),bust});
t('Summe, x2 vor Bonus, Flip 7',()=>{
  a.equal(F.score(h('3 5 7 9')).total,24);
  a.equal(F.score(h('3 5 7 9 x2 +10')).total,58);
  a.equal(F.score(h('0 1 2 3 4 5 6')).total,36);
  a.equal(F.score(h('3 11 5 7 10 9 4 x2 +4')).total,117);
});
t('Verzockt, nur Boni, Aktionen',()=>{
  a.equal(F.score(h('12 x2 +10',true)).total,0);
  a.equal(F.score(h('x2 +4 +6')).total,10);
  a.equal(F.score(h('8 freeze chance')).total,8);
});
t('Kartenlimits',()=>{
  a.ok(F.validate({a:h('1'),b:h('1')}).length);
  a.ok(F.validate({a:h('5 5')}).length);
  a.equal(F.validate({a:h('12 x2'),b:h('12')}).length,0);
});
t('Gewinner, Gleichstand, Korrektur',()=>{
  const p=[{id:'a'},{id:'b'}],big=h('12 11 10 9 8 7 6 x2 +10');
  const r=[{hands:{a:big,b:h('2')}}];
  a.equal(F.winner(p,r),null);
  r.push({hands:{a:h('12'),b:h('2')}});
  a.equal(F.winner(p,[r[0],r[0]]).id,'a');
  a.deepEqual(F.winner(p,[{hands:{a:big,b:big}},{hands:{a:big,b:big}}]),{tie:true});
  r.pop();a.deepEqual(F.totals(p,r),[151,2]);
});
t('Erweiterte Regeln',()=>{
  a.equal(F.score(h('5 x2 x2 +10 +10')).total,40);
  const hs={a:h('1 2 3 4 5 6 7 chance chance'),b:h('1 2 3 4 5 6 7')};
  a.ok(F.validate(hs).length);a.equal(F.validate(hs,true).length,0);
});
t('Erweitert: mehr als 7 Zahlen',()=>{
  const x=h('0 1 2 3 4 5 6 7 8');
  a.equal(F.validate({a:x},true).length,0);
  a.ok(F.validate({a:x}).length);
  a.equal(F.score(x).total,51);
});
