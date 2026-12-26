const assert=require('assert'),L=require('../logica.js');
const D=JSON.parse(require('fs').readFileSync(__dirname+'/../datos.js','utf8').slice(12,-1)),S=D.s;
assert.equal(L.sp(S,[['200012',0]]),90);
assert.equal(L.sp(S,[['200011',0]]),200);      // ◎ incluye ○
assert.equal(L.sp(S,[['200014',0]]),220);      // dorada incluye ○
assert.equal(L.sp(S,[['200014',0],['200012',0]]),220); // sin cobro doble
assert.equal(L.sp(S,[['200012',5]],true),45);
assert(!L.compatible(S['200012'],{giro:2})&&L.compatible(S['200012'],{giro:1}));
assert(D.u.every(u=>u[3].length===10));
assert(D.c.length&&D.k.length&&D.ev.length);
assert(D.k.every(k=>k[3].every(i=>S[i])));
const f={6:0},x=[0,'',1,100,'z',1,[['track_id==10006&season==1','',0,[]]]];
assert(L.compatible(x,{pista:10006,estacion:1})&&!L.compatible(x,{pista:10005}));
assert.deepEqual(L.elegir(S,[],[['200012',1,0],['200332',0.1,0]],100),['200012']);
console.log('Lógica y datos: OK');
