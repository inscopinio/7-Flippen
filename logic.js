// Reine Spiellogik, unabhängig von der Oberfläche
(function(g){
const DECK={};for(let i=0;i<=12;i++)DECK[i]=i||1;
Object.assign(DECK,{'+2':1,'+4':1,'+6':1,'+8':1,'+10':1,'x2':1,freeze:3,flip3:3,chance:3});
const isNum=c=>/^\d+$/.test(c);
function score(h){
  const nums=h.cards.filter(isNum).map(Number);
  const sum=nums.reduce((a,b)=>a+b,0);
  const f=2**h.cards.filter(c=>c==='x2').length;
  const plus=h.cards.filter(c=>c[0]==='+').reduce((a,c)=>a+Number(c),0);
  const flip7=!h.bust&&new Set(nums).size>=7;
  const total=h.bust?0:sum*f+plus+(flip7?15:0);
  return {sum,f,plus,flip7,total};
}
function validate(hands,ext){
  const e=[],used={};let f=0;
  for(const h of Object.values(hands)){
    const n=h.cards.filter(isNum);
    if((!ext&&n.length>7)||new Set(n).size!==n.length)e.push('Höchstens 7 verschiedene Zahlen pro Spieler.');
    if(h.cards.filter(c=>c==='chance').length>1&&!ext)e.push('Nur eine Second Chance pro Spieler.');
    if(score(h).flip7)f++;
    h.cards.forEach(c=>used[c]=(used[c]||0)+1);
  }
  if(f>1&&!ext)e.push('Nur ein Spieler kann pro Runde Flip 7 schaffen.');
  if(!ext)for(const c in used)if(used[c]>DECK[c])e.push('Karte '+c+' öfter gewählt, als im Spiel ist.');
  return e;
}
const totals=(ps,rs)=>ps.map(p=>rs.reduce((a,r)=>a+(r.hands[p.id]?score(r.hands[p.id]).total:0),0));
function winner(ps,rs){
  const t=totals(ps,rs),m=Math.max(0,...t);
  if(m<200)return null;
  const w=ps.filter((p,i)=>t[i]===m);
  return w.length===1?{id:w[0].id}:{tie:true};
}
const api={DECK,score,validate,totals,winner,isNum};
typeof module!=='undefined'?module.exports=api:g.F7=api;
})(this);
