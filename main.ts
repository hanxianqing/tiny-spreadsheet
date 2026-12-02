import*as f from'node:fs'
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output'
const[Y,D,R,N,A,U,C]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}))
const isE=v=>v?.e
const T=e=>{throw e}
const AC=(a,l,h)=>{if(a.length<l||a.length>h)T(Y)}
const EM=Date.UTC(1899,11,30)
function parse(s){const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const t=[],rf=[];let m;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m);let i=0
const op=v=>t[i]?.[5]==v
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[t[i++][5],a,n()];return a}
const prim=()=>{const x=t[i++];if(x[1])return+x[1];if(x[2])return x[2].slice(1,-1).replaceAll('""','"');if(x[3]){const p=x[3].replaceAll('$','').split(':'),a=at(p[0]),b=at(p[1]||p[0]),z=p.length<2?['r',a[0],a[1],a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];rf.push(z);return z}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++}i++;return['f',w,a]}return w=='TRUE'?true:w=='FALSE'?false:['m',w]}const v=cmp();i++;return v}
const at=q=>[q.charCodeAt()-64,+q.slice(1)]
const pc=()=>{let a=op('-')||op('+')?['n',t[i++][5],pc()]:prim();while(op('%')){i++;a=['p',a]}return a}
let cmp=pc;for(const o of[['^'],['*','/'],['+','-'],['&'],['=','<>','<','>','<=','>=']])cmp=bin(cmp,o)
return[cmp(),rf]}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return+v;const m=NT.exec(v);if(!m)T(Y);return m[2]=='%'?+m[1]/100:+m[1]}
const tt=v=>{if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v===0?'0':+v.toPrecision(15)+''}
const tb=v=>{if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!==0;return{TRUE:true,FALSE:false}[v.toUpperCase()]??T(Y)}
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2
const zb=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v
const ord=(a,b)=>{a=zb(a,b);b=zb(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const fin=x=>isFinite(x)?x:T(U)
function wb(text){
const cells={},fo=[]
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),x={ref,c:ref.charCodeAt()-64,r:+ref.slice(1)}
if(s[0]=='='){const t=parse(s.slice(1));x.a=t[0];x.rf=t[1];fo.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cells[x.r*32+x.c]=x}
const F=fo
for(const f of F){const out=new Set();for(const n of f.rf){if(n[0]=='r'){const g=cells[n[2]*32+n[1]];if(g&&g.rf)out.add(g)}else for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])out.add(g)}f.dp=[...out]}
const circ=new Set(),cyc=f=>{const s=new Set(),q=[...f.dp];while(q.length){const w=q.pop();if(w===f)return 1;if(s.has(w))continue;s.add(w);q.push(...w.dp)}return 0}
for(const f of F)if(cyc(f))circ.add(f)
const cv=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(x.a===undefined)return x.v;if(circ.has(x))return C;if(x.v===undefined){try{x.v=ev(x.a)}catch(e){x.v=e}if(x.v===null)x.v=0}return x.v}
const gv=(c,r)=>{const v=cv(c,r);return isE(v)?T(v):v}
const rc=n=>typeof n=='object'&&(n[0]=='r'||n[0]=='g')?n.slice(1):null
const co=(q,g)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const nums=a=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of co(q,gv))if(typeof v=='number')o.push(v)}else o.push(tn(ev(n)))}return o}
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function bn(o,a,b){
if(o=='&')return tt(a)+tt(b)
if(o[0]=='='||o[0]=='<'||o[0]=='>'){const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=tn(a),y=tn(b)
if(o=='+'||o=='-'||o=='*')return fin(o=='+'?x+y:o=='-'?x-y:x*y)
if(o=='/')return y==0?T(D):fin(x/y)
if(x==0)(y==0?T(U):y<0?T(D):0)
const p=x**y;return p!==p?T(U):fin(p)}
const W=n=>Math.trunc(tn(ev(n)))
function side(a,l){AC(a,1,2);const t=tt(ev(a[0]));const n=a.length==2?W(a[1]):1;if(n<0)T(Y);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function part(a,k){AC(a,1,1);const n=W(a[0]);if(n<61||n>2958465)T(U);const t=new Date(EM+n*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const sm=a=>{const x=nums(a);return[x.reduce((s,v)=>s+v,0),x.length]}
const ex=(a,h)=>{const x=nums(a);return x.length?(h?Math.max(...x):Math.min(...x)):0}
const FN={
SUM:a=>fin(sm(a)[0]),
AVERAGE:a=>{const y=sm(a);if(!y[1])T(D);return fin(y[0]/y[1])},
MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q,cv))if(typeof v=='number')n++;continue}let v;try{v=ev(x)}catch{v=null}if(typeof v=='number')n++;else if(typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++}return n},
IF:a=>{AC(a,2,3);if(tb(ev(a[0])))return ev(a[1]);return a.length==3?ev(a[2]):false},
VLOOKUP:a=>{AC(a,3,4);const v=ev(a[0]);if(v===null)T(A);const q=rc(a[1]);if(!q)T(Y);const col=W(a[2]);const ap=a.length==4?tb(ev(a[3])):true;if(col<1||col>q[2]-q[0]+1)T(col<1?Y:R);const k=lk(v,co([q[0],q[1],q[0],q[3]],cv),ap?1:0);if(k<0)T(A);return gv(q[0]+col-1,q[1]+k)},
INDEX:a=>{AC(a,2,3);const q=rc(a[0]);if(!q)T(Y);let row=W(a[1]);let col=1;if(a.length==3){col=W(a[2])}else if(q[1]==q[3]&&q[2]>q[0]){col=row;row=1}if(row<1||col<1||row>q[3]-q[1]+1||col>q[2]-q[0]+1)T(row<1||col<1?Y:R);return gv(q[0]+col-1,q[1]+row-1)},
MATCH:a=>{AC(a,2,3);const v=ev(a[0]);if(v===null)T(A);const q=rc(a[1]);if(!q)T(Y);let t=1;if(a.length==3){t=W(a[2]);t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])T(A);const k=lk(v,co(q,cv),t);if(k<0)T(A);return k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?co(q,gv):[ev(x)])s+=tt(v)}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{AC(a,1,1);return tt(ev(a[0])).length},
DATE:a=>{AC(a,3,3);const p=a.map(W);if(p[0]<1900||p[0]>9999)T(U);const s=(Date.UTC(p[0],p[1]-1,p[2])-EM)/864e5;if(!(s>=61&&s<=2958465))T(U);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)}
function ev(n){if(typeof n!=='object')return n;switch(n[0]){
case'r':return gv(n[1],n[2])
case'g':T(Y)
case'm':T(N)
case'n':{const v=ev(n[2]);if(n[1]=='+')return v;const x=tn(v);return x==0?0:-x}
case'p':return tn(ev(n[1]))/100
case'f':{const fn=FN[n[1]];if(!fn)T(N);return fn(n[2])}
default:return bn(n[0],ev(n[1]),ev(n[2]))}}
const fv=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+(v||0)
return fo.map(x=>x.ref+'\t'+fv(cv(x.c,x.r))+'\n').join('')}
for(const id of f.readdirSync(I)){
f.mkdirSync(O+'/'+id,{recursive:true})
f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
