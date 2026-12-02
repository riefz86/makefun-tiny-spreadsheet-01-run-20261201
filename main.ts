const fs=require('fs'),{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const VE='\0#VALUE!',DE='\0#DIV/0!',RE='\0#REF!',NE='\0#NAME?',AE='\0#N/A',UE='\0#NUM!',CE='\0#CIRC!';
let s,i,G,T,M,F,ED,CY;
const e=x=>x&&x[0]=='\0';
const NR=/^\s*([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=x=>{if(x==null)return 0;if(typeof x!='string')return+x;if(e(x))throw x;const y=NR.exec(x);if(!y)throw VE;return+y[1]/(y[5]?100:1)};
const W=x=>{if(e(x))throw x;return x==null?'':typeof x=='string'?x:typeof x=='boolean'?x?'TRUE':'FALSE':''+ +x.toPrecision(15)};
const B=x=>{if(e(x))throw x;return typeof x=='boolean'?x:x==null?false:typeof x=='number'?x!=0:(x=x.toUpperCase())=='TRUE'?true:x=='FALSE'?false:N('')};
const Z=x=>Math.trunc(N(x));
const R=x=>'nsb'.indexOf((typeof x)[0]);
const D=(x,y)=>x==null?(y==null?0:[0,'',false][R(y)]):x;
const Q=(a,b)=>typeof a=='string'?(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0):a<b?-1:a>b?1:0;
const K=(a,b,o)=>{a=a();b=b();if(e(a))throw a;if(e(b))throw b;a=D(a,b);b=D(b,a);const t=R(a),u=R(b),r=t!=u?t<u?-1:1:Q(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]};
const P=(a,b,o)=>{a=N(a());b=N(b());if(o=='/'&&!b)throw DE;if(o=='^'&&!a&&b<=0)throw b?DE:UE;const r={'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':a**b}[o];if(!isFinite(r))throw UE;return r};
const sp=r=>{r=r.replace(/\$/g,'');return[r.charCodeAt(0)-64,+r.slice(1)]};
const cn=c=>String.fromCharCode(64+c);
const val=r=>{if(r in M)return M[r];if(CY[r])return CE;if(r in T){try{M[r]=T[r]()}catch(y){M[r]=y}}else if(r in G){const c=G[r];M[r]=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c}else return null;return M[r]};
const RR=(a,b,f)=>{const A=sp(a),B=sp(b);for(let r=Math.min(A[1],B[1]);r<=Math.max(A[1],B[1]);r++)for(let c=Math.min(A[0],B[0]);c<=Math.max(A[0],B[0]);c++)f(c,r)};
const RC=(a,b)=>{const A=sp(a),B=sp(b),o=[];RR(a,b,(c,r)=>o.push(val(cn(c)+r)));o.c=Math.abs(A[0]-B[0])+1;o.h=Math.abs(A[1]-B[1])+1;return o};
const EG=(a,b)=>RR(a,b,(c,r)=>{const g=cn(c)+r;if(g in G&&G[g][0]=='=')ED.add(g)});
const LK=(l,v,t)=>{let f=-1;for(let x=0;x<l.length;x++){const c=l[x];if(c==null||e(c)||typeof c!=typeof v)continue;const q=Q(c,v);if(!t){if(!q)return x}else{if(q*t>0)break;if(q*t<=0)f=x}}return f};
const TB=t=>{let v;try{v=t()}catch{throw VE}if(!Array.isArray(v))throw VE;return v};
const UR=x=>x.replace(/\$/g,'').toUpperCase();
const WS=()=>{while(s[i]==' ')i++};
const MX=r=>{r.lastIndex=i;const x=r.exec(s);if(x){i+=x[0].length;return x}};
const NM=/\d+(\.\d+)?/y,ST=/"(([^"]|"")*)"/y,WD=/[A-Za-z$][A-Za-z0-9$]*/y;
const RF=u=>/^[A-Z][1-9]\d{0,2}$/.test(u);
const OP={'=':1,'<':1,'>':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const E=p=>{let l;WS();if('+-'.includes(s[i])){const o=s[i++];l=E(7);const u=l;l=o=='-'?()=>-N(u()):u}else l=PR();for(;;){WS();if(s[i]=='%'&&6>=p){i++;const u=l;l=()=>N(u())/100;continue}let o=s[i]+s[i+1],q;if('<><=>='.includes(o))q=1;else{o=s[i];q=OP[o]}if(!q||q<p)break;i+=o.length;const r=E(q+1),u=l;l=o=='&'?()=>W(u())+W(r()):q==1?()=>K(u,r,o):()=>P(u,r,o)}return l};
const PR=()=>{WS();const c=s[i];if(c=='('){i++;const v=E(1);WS();if(s[i]==')')i++;return v}let x=MX(NM);if(x)return ()=>+x[0];if(c=='"'){x=MX(ST);return ()=>x[1].replace(/""/g,'"')}x=MX(WD);if(!x)return ()=>NE;const u=UR(x[0]);WS();if(s[i]=='('){i++;return CL(u)}if(RF(u)){if(s[i]==':'){i++;const y=MX(WD);if(y){const v=UR(y[0]);if(RF(v)){EG(u,v);return ()=>VE}}}EG(u,u);return ()=>val(u)}return ()=>({TRUE:true,FALSE:false}[u]??NE)};
const RP=(n,k)=>',SUM,AVERAGE,MIN,MAX,COUNT,CONCAT,'.includes(','+n+',')||n=='VLOOKUP'&&k==1||n=='INDEX'&&k==0||n=='MATCH'&&k==1;
const CL=n=>{const a=[];WS();if(s[i]==')')i++;else for(;;){a.push(RP(n,a.length)?RA():E(1));WS();if(s[i]==')'){i++;break}if(s[i]!=',')break;i++}return ()=>FN(n,a)};
const RA=()=>{const x=/^\s*([A-Za-z$][A-Za-z0-9$]*)(\s*:\s*([A-Za-z$][A-Za-z0-9$]*))?\s*(?=[,)])/.exec(s.slice(i));if(!x)return E(1);const u=UR(x[1]),v=UR(x[3]||x[1]);if(!RF(u)||x[3]&&!RF(v))return E(1);i+=x[0].length;EG(u,v);return ()=>RC(u,v)};
const FN=(n,a)=>{
const L=a.length;
if(n=='IF'){const v=B(a[0]());return v?a[1]():L>2?a[2]():false}
if(n=='SUM'||n=='AVERAGE'||n=='MIN'||n=='MAX'){let t=0,c=0,u=n=='MIN'?1/0:-1/0;const A=y=>{t+=y;c++;if(n=='MIN'?y<u:y>u)u=y};for(const x of a){const v=x();if(Array.isArray(v))for(const y of v){if(e(y))throw y;if(typeof y=='number')A(y)}else A(N(v))}if(n=='SUM'||n=='AVERAGE'){if(!isFinite(t))throw UE;if(n=='SUM')return t;if(!c)throw DE;return t/c}if(!c)return 0;return u}
if(n=='COUNT'){let t=0;for(const x of a){let v;try{v=x()}catch{continue}if(Array.isArray(v)){for(const y of v)if(typeof y=='number')t++}else if(v!=null){try{N(v);t++}catch{}}}return t}
if(n=='CONCAT'){let t='';for(const x of a){const v=x();if(Array.isArray(v))for(const y of v)t+=W(y);else t+=W(v)}return t}
if(n=='LEFT'||n=='RIGHT'){const t=W(a[0]());let k=1;if(L>1)k=Z(a[1]());if(k<0)throw VE;return n=='LEFT'?t.slice(0,k):k?t.slice(-k):''}
if(n=='LEN')return W(a[0]()).length;
if(n=='DATE'){const y=Z(a[0]());if(y<1900||y>9999)throw UE;const mo=Z(a[1]()),d=Z(a[2]()),t=Date.UTC(y,mo-1,d)/864e5+25569;if(t<61||t>2958465)throw UE;return t}
if(n=='YEAR'||n=='MONTH'||n=='DAY'){const t=Math.floor(N(a[0]()));if(t<61||t>2958465)throw UE;const D=new Date((t-25569)*864e5);return n=='YEAR'?D.getUTCFullYear():n=='MONTH'?D.getUTCMonth()+1:D.getUTCDate()}
if(n=='VLOOKUP'){const v=a[0]();if(e(v))throw v;if(v==null)throw AE;const g=TB(a[1]);const k=Z(a[2]());let ap=true;if(L>3)ap=B(a[3]());if(k<1)throw VE;if(k>g.c)throw RE;const t=g.filter((_,x)=>x%g.c==0);const r=LK(t,v,ap?1:0);if(r<0)throw AE;return g[r*g.c+k-1]}
if(n=='INDEX'){const g=TB(a[0]);let r=Z(a[1]()),c=1;if(L>2)c=Z(a[2]());else if(g.h==1&&g.c>1){c=r;r=1}if(r<1||c<1)throw VE;if(r>g.h||c>g.c)throw RE;return g[(r-1)*g.c+c-1]}
if(n=='MATCH'){const v=a[0]();if(e(v))throw v;if(v==null)throw AE;const g=TB(a[1]);let y=1;if(L>2)y=Z(a[2]());y=y<0?-1:y>0?1:0;if(g.h>1&&g.c>1)throw AE;const r=LK(g,v,y);if(r<0)throw AE;return r+1}
throw NE};
const FM=v=>v==null?'0':e(v)?v.slice(1):typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+v;
for(const id of fs.readdirSync(I)){
const w=fs.readFileSync(I+'/'+id+'/workbook.txt','utf8');
G={};T={};M={};F=[];CY={};
for(const ln of w.split('\n')){const p=ln.split('\t');if(p[1]==null)continue;G[p[0]]=p[1];if(p[1][0]=='=')F.push(p[0])}
const E2={};
for(const f of F){s=G[f].slice(1);i=0;ED=new Set();T[f]=E(1);E2[f]=ED}
for(const f of F){const V={},Q=[...E2[f]];while(Q.length){const u=Q.pop();if(u==f){CY[f]=1;break}if(!V[u]){V[u]=1;Q.push(...E2[u])}}}
let o='';
for(const f of F)o+=f+'\t'+FM(val(f))+'\n';
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
