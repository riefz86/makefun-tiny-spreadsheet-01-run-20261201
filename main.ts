import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const K=x=>({e:x}),X=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',N=x=>Number.isFinite(x)?x:K('#NUM!'),V='#VALUE!';
const DT=(y,m,d)=>Math.round((Date.UTC(y,m-1,d)+25569*864e5)/864e5);
const PD=n=>{const t=new Date(864e5*(n-25569));return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const Y=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function P(src){src=src.trim();const t=[],S=[],W2=[];R.lastIndex=0;
while(R.lastIndex<src.length){const m=R.exec(src);if(!m)break;t.push(m)}
let i=0;
const o=v=>t[i]?.[5]===v;
const g=(n,e)=>()=>{let a=n();while(e.includes(t[i]?.[5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{const e=t[i++];
if(e[1]!=null)return['l',+e[1]];
if(e[2]!=null)return['l',e[2].slice(1,-1).replace(/""/g,'"')];
if(e[3]!=null){const s=e[3].replace(/\$/g,'').split(':').map(Y),u=s[0],w=s[1]||u,n=s[1]?['g',Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])]:['r',u[0],u[1]];(s[1]?W2:S).push(n);return n}
if(e[4]!=null){const w=e[4].toUpperCase();if(o('(')){i++;const s=[];if(!o(')')){s.push(C());while(o(',')){i++;s.push(C())}}i++;return['f',w,s]}
if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];return['n',w]}
const s=C();i++;return s};
const u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:r());
const p=()=>{let a=u();while(o('%')){i++;a=['p',a]}return a};
const C=g(g(g(g(g(p,'^'),'*/'),'+-'),'&'),['=','<>','<','>','<=','>=']);
const W=C();W.s=S;W.q=W2;return W}
function wb(text){
const M=new Map();
for(const line of text.split('\n')){
if(!line)continue;
const[f,s]=line.split('\t'),[c,r]=Y(f),x={c,r,ref:f};
if(s[0]==='=')x.a=P(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const L=[...M.values()].filter(x=>x.a),S=new Map();
for(const f of L){const s=f.a.s,q=f.a.q,o=new Set();
for(const n of s){const g=M.get(n[2]*32+n[1]);if(g&&g.a)o.add(g)}
for(const n of q)for(const g of L)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.add(g);
S.set(f,o)}
const Z=new Set();
for(const f of L){const e=[f],w=[...S.get(f)];
while(w.length){const v=w.pop();if(v===f){Z.add(f);break}if(!e.includes(v)){e.push(v);w.push(...S.get(v))}}}
const G=(c,r)=>{const x=M.get(r*32+c);return!x?null:!x.a?x.v:Z.has(x)?K('#CIRC!'):x.v===undefined?x.v=rs(ev(x.a)):x.v};
const rs=v=>v===null?0:v===undefined?K(V):v;
const tn=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(X(v))return v;if(typeof v=='boolean')return v?1:0;
let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();
return s===''||/[^\d.eE+-]/.test(s)||+s!==+s?K(V):+s/(p?100:1)};
const tt=v=>typeof v=='string'?v:v===null?'':X(v)?v:typeof v=='boolean'?String(v).toUpperCase():String(+v.toPrecision(15));
const tb=v=>typeof v=='boolean'?v:X(v)?v:v===null?false:typeof v=='number'?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:K(V);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const od=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(G(c,r));return o};
const nm=a=>{const o=[];
for(const x of a){const q=rc(x);
if(q!==null){for(const v of co(q)){if(X(v))return v;if(typeof v=='number')o.push(v)}}
else{const v=tn(ev(x));if(X(v))return v;o.push(v)}}
return o};
const lk=(v,l,t)=>{let f=-1;
for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||X(x)||X(v)||rk(x)!==rk(v))continue;const o=od(x,v);
if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}
return f};
const wh=v=>X(v)?v:Math.trunc(v);
const wn=a=>wh(tn(ev(a)));
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sm=(a,d)=>{const x=nm(a);if(X(x))return x;const s=x.reduce((a,b)=>a+b,0);return d?x.length?N(s/x.length):K('#DIV/0!'):N(s)};
const ex=(a,f)=>{const x=nm(a);if(X(x))return x;return x.length?f(...x):0};
const rq=(a,i)=>rc(a[i])??K(V);
const FN={
SUM:a=>sm(a),AVERAGE:a=>sm(a,1),MIN:a=>ex(a,Math.min),MAX:a=>ex(a,Math.max),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q!==null){for(const v of co(q))if(typeof v=='number')n++;continue}
const v=ev(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&!X(tn(v)))n++}return n},
IF:a=>{if(!cn(a,2,3))return K(V);const c=tb(ev(a[0]));if(X(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(!cn(a,3,4))return K(V);const v=ev(a[0]);if(X(v))return v;if(v===null)return K('#N/A');
const q=rq(a,1);if(X(q))return q;const c=wn(a[2]);if(X(c))return c;
const p=a.length===4?tb(ev(a[3])):true;if(X(p))return p;
if(c<1)return K(V);if(c>q[3]-q[1]+1)return K('#REF!');
const k=lk(v,co([0,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return K('#N/A');
return G(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return K(V);const q=rq(a,0);if(X(q))return q;
let r=wn(a[1]);if(X(r))return r;let c=1;
if(a.length===3){c=wn(a[2]);if(X(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}
if(r<1||c<1)return K(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return K('#REF!');
return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(!cn(a,2,3))return K(V);const v=ev(a[0]);if(X(v))return v;if(v===null)return K('#N/A');
const q=rq(a,1);if(X(q))return q;let t=1;
if(a.length===3){t=wn(a[2]);if(X(t))return t;t=Math.sign(t)}
if(q[2]!==q[4]&&q[1]!==q[3])return K('#N/A');
const k=lk(v,co(q),t);return k<0?K('#N/A'):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)]){const t=tt(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(!cn(a,1,1))return K(V);const t=tt(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(!cn(a,3,3))return K(V);const v=a.map(wn);for(const z of v)if(X(z))return z;const[y,m,d]=v;
if(y<1900||y>9999)return K('#NUM!');const s=DT(y,m,d);if(!(s>=61&&s<=2958465))return K('#NUM!');return s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function sd(a,l){if(!cn(a,1,2))return K(V);const t=tt(ev(a[0]));if(X(t))return t;
const n=a.length===2?wn(a[1]):1;if(X(n))return n;if(n<0)return K(V);
return l?t.slice(0,n):n===0?'':t.slice(-n)}
function pt(a,k){if(!cn(a,1,1))return K(V);let n=tn(ev(a[0]));if(X(n))return n;n=Math.floor(n);
if(n<61||n>2958465)return K('#NUM!');return PD(n)[k]}
function ev(n){switch(n[0]){
case'l':return n[1];
case'r':return G(n[1],n[2]);
case'g':return K(V);
case'n':return K('#NAME?');
case'u':{const v=ev(n[2]);if(n[1]==='+')return v;const x=tn(v);return X(x)?x:-x}
case'p':{const x=tn(ev(n[1]));return X(x)?x:x/100}
case'f':{const f=FN[n[1]];return f?f(n[2]):K('#NAME?')}
case'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=tt(a);if(X(s))return s;const t=tt(b);return X(t)?t:s+t}
if('<=>'.includes(op[0])){if(X(a))return a;if(X(b))return b;
const o=od(a,b);return op==='='?o===0:op==='<>'?o!==0:op==='<'?o<0:op==='>'?o>0:op==='<='?o<=0:o>=0}
const x=tn(a);if(X(x))return x;const y=tn(b);if(X(y))return y;
if(op==='/')return y===0?K('#DIV/0!'):N(x/y);
if(op==='^'){if(x===0&&y===0)return K('#NUM!');if(x===0&&y<0)return K('#DIV/0!');const p=Math.pow(x,y);return Number.isNaN(p)?K('#NUM!'):N(p)}
return N(op==='+'?x+y:op==='-'?x-y:x*y)}}}
const fm=v=>X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v);
return L.map(f=>f.ref+'\t'+fm(G(f.c,f.r))+'\n').join('')}
for(const id of B(I)){A(O+'/'+id,{recursive:true});D(O+'/'+id+'/values.txt',wb(C(I+'/'+id+'/workbook.txt','utf8')))}
