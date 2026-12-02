import fs from'node:fs'
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'];
const X=e=>{throw e},T=v=>typeof v,Y=i=>X(E[i]);
const TR=/\s+|(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[a-z]\$?[1-9]\d{0,2})(?![\w.(])|([a-z_][\w.]*)|(<=|>=|<>|[=<>+*/^%&,():-])/yi;
const LV=['<=><>=','&','+-','*/','^'];
let K,J,U,Z;
const st=[];
const op=x=>J<K.length&&K[J][0]=='o'&&K[J][1]==x;
const tk=s=>{const t=[];let i=0,m,k;while(i<s.length){TR.lastIndex=i;m=TR.exec(s);if(!m)Y(5);i=TR.lastIndex;for(k=1;k<6&m[k]==null;k++);if(k<6)t.push(k==1?['n',+m[1]]:k==2?['s',m[2].replace(/""/g,'"')]:k==3?['r',m[3].replace(/\$/g,'').toUpperCase()]:k==4?['w',m[4].toUpperCase()]:['o',m[5]])}return t}
const pr=s=>(K=tk(s),J=0,lv(0));
const lv=l=>{if(l==5){let x=un();while(op('%'))J++,x=['p',x];return x}if(l==6)return pm();let x=lv(l+1);while(J<K.length&&K[J][0]=='o'&&LV[l].includes(K[J][1]))x=['o',K[J++][1],x,lv(l+1)];return x}
const un=()=>op('-')|op('+')?['u',K[J++][1],un()]:lv(6);
const pm=()=>{
const t=K[J++];
if(!t)Y(5);
if(t[0]=='n'|t[0]=='s')return t;
if(t[0]=='r'){if(!op(':'))return t;J++;const u=K[J++];if(!u|u[0]!='r')Y(5);const a=P(t[1]),b=P(u[1]);return a[0]*26+a[1]>b[0]*26+b[1]?['g',u[1],t[1]]:['g',t[1],u[1]]}
if(t[0]=='w'){
if(t[1]=='TRUE'|t[1]=='FALSE')return['b',t[1]=='TRUE'];
if(op('(')){J++;const a=[];while(!op(')'))a.push(lv(0)),op(',')&&J++;J++;return['c',t[1],a]}
return['w',t[1]];
}
if(t[0]=='o'&t[1]=='('){const x=lv(0);if(!op(')'))Y(5);J++;return x}
Y(5);
}
const P=r=>[+r.slice(1),r.charCodeAt(0)-65];
const Q=(r,c)=>String.fromCharCode(65+c)+r;
const R=g=>{const a=P(g[0]),b=P(g[1]),c=[];for(let r=a[0];r<=b[0];r++)for(let f=a[1];f<=b[1];f++)c.push(Q(r,f));return c}
const H=n=>{const a=P(n[1]),b=n[0]=='r'?a:P(n[2]);return[...a,...b]};
const L=n=>n[0]=='r'?[n[1]]:R([n[1],n[2]]);
const rf=x=>x[0]=='r'|x[0]=='g';
const it=v=>Math.trunc(N(v));
const ar=(a,x,y)=>{if(a.length<x||a.length>(y??x))Y(0)};
const N=v=>{if(T(v)=='number')return v;if(v==null)return 0;if(T(v)=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)Y(0);return+m[1]/(m[2]?100:1)}
const S=v=>{if(T(v)=='string')return v;if(v==null)return'';if(T(v)=='boolean')return v?'TRUE':'FALSE';return v==0?'0':''+(+v.toPrecision(15))}
const B=v=>{if(T(v)=='boolean')return v;if(v==null)return false;if(T(v)=='number')return v!=0;const s=v.toLowerCase();return{true:true,false:false}[s]??Y(0)}
const z=v=>[0,'',false][q(v)];
const q=v=>T(v)=='number'?0:T(v)=='string'?1:2;
const cp=(a,b)=>{a=a??z(b);b=b??z(a);const x=q(a),y=q(b);if(x-y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)}
const rd=r=>{
const c=U.get(r);
if(!c)return null;
if(c.t!='f')return c.v;
const m=Z.get(r);
if(m){if(m[0])X(m[1]);return m[1]}
if(st.includes(r)){for(const s of st)Z.set(s,[1,E[6]]);Y(6)}
st.push(r);let v;
try{v=ev(c.ast)}catch(e){Z.set(r,[1,e]);throw e}finally{st.pop()}
Z.set(r,[0,v]);return v;
}
const ev=n=>'nsb'.includes(n[0])?n[1]:n[0]=='r'?rd(n[1]):n[0]=='g'?Y(0):n[0]=='w'?Y(5):n[0]=='p'?N(ev(n[1]))/100:n[0]=='u'?n[1]=='-'?-N(ev(n[2])):ev(n[2]):n[0]=='o'?bn(n):cl(n[1],n[2]);
const bn=n=>{
const o=n[1],a=ev(n[2]);
if(o=='&')return S(a)+S(ev(n[3]));
const b=ev(n[3]);
if(LV[0].includes(o)){const c=cp(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}
const x=N(a),y=N(b);let r;
if(o=='/'){if(!y)Y(2);r=x/y}
else if(o=='^'){r=Math.pow(x,y);if(x==0&y<0)Y(2);if(r!=r|x==0&y==0)Y(1)}
else r={'+':x+y,'-':x-y,'*':x*y}[o];
if(!isFinite(r))Y(1);
return r;
}
const lk=(v,r,t)=>{
let b=-1;
for(let i=0;i<r.length;i++){
let x;try{x=rd(r[i])}catch(e){continue}
if(x==null|T(x)!=T(v))continue;
const c=cp(x,v);
if(!t&!c)return i;
if(t){if(t==1?c>0:c<0)break;b=i}
}
return b;
}
const cl=(w,a)=>{const G=i=>ev(a[i]);
if(w=='SUM'|w=='AVERAGE'|w=='MIN'|w=='MAX'){ar(a,1,99);const v=[];for(const x of a){if(rf(x))for(const r of L(x))T(rd(r))=='number'&&v.push(rd(r));else v.push(N(ev(x)))}if(w[0]=='M')return v.length?Math[w=='MIN'?'min':'max'](...v):0;if(w=='AVERAGE'&!v.length)Y(2);let s=0;for(const y of v)if(!isFinite(s+=y))Y(1);return w=='SUM'?s:s/v.length}
if(w=='COUNT'){ar(a,1,99);let k=0;for(const x of a){if(rf(x)){for(const r of L(x)){let y;try{y=rd(r)}catch(e){continue}if(T(y)=='number')k++}}else{let y;try{y=ev(x)}catch(e){continue}if(T(y)=='number'|T(y)=='boolean')k++;else if(T(y)=='string')try{N(y);k++}catch(e){}}}return k}
if(w=='IF'){ar(a,2,3);return B(G(0))?G(1):a.length==3?G(2):false}
if(w=='VLOOKUP'){ar(a,3,4);const v=G(0);if(v==null)Y(3);if(!rf(a[1]))Y(0);const c=it(G(2));const p=a.length==4?B(G(3)):true;if(c<1)Y(0);const[r1,c1,r2,c2]=H(a[1]);if(c>c2-c1+1)Y(4);const i=lk(v,R([Q(r1,c1),Q(r2,c1)]),p?1:0);if(i<0)Y(3);return rd(Q(r1+i,c1+c-1))}
if(w=='INDEX'){ar(a,2,3);if(!rf(a[0]))Y(0);const[r1,c1,r2,c2]=H(a[0]),h=r2-r1+1,ww=c2-c1+1,k=it(G(1));let r=k,c=1;if(a.length==2){if(h==1&ww>1){r=1;c=k}}else c=it(G(2));if(r<1||c<1)Y(0);if(r>h||c>ww)Y(4);return rd(Q(r1+r-1,c1+c-1))}
if(w=='MATCH'){ar(a,2,3);const v=G(0);if(v==null)Y(3);if(!rf(a[1]))Y(0);const t=a.length==3?Math.sign(it(G(2))):1;const[r1,c1,r2,c2]=H(a[1]);if(r2>r1&c2>c1)Y(3);const i=lk(v,L(a[1]),t);if(i<0)Y(3);return i+1}
if(w=='CONCAT'){ar(a,1,99);let s='';for(const x of a){if(rf(x))for(const r of L(x))s+=S(rd(r));else s+=S(ev(x))}return s}
if(w=='LEFT'|w=='RIGHT'){ar(a,1,2);const t=S(G(0)),k=a.length==2?it(G(1)):1;if(k<0)Y(0);return w=='LEFT'?t.slice(0,k):k?t.slice(-k):''}
if(w=='LEN'){ar(a,1);return S(G(0)).length}
if(w=='DATE'){ar(a,3);const y=it(G(0)),m=it(G(1)),d=it(G(2));if(y<1900||y>9999)Y(1);const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)Y(1);return s}
if(w=='YEAR'|w=='MONTH'|w=='DAY'){ar(a,1);const s=Math.floor(N(G(0)));if(s<61||s>2958465)Y(1);const qd=new Date(864e5*(s-25569));return w=='YEAR'?qd.getUTCFullYear():w=='MONTH'?qd.getUTCMonth()+1:qd.getUTCDate()}
Y(5);
}
const sv=w=>{
U=new Map();Z=new Map();const o=[];
for(const ln of w.split('\n')){if(!ln)continue;const i=ln.indexOf('\t');if(i<0)continue;const r=ln.slice(0,i),c=ln.slice(i+1);if(c[0]=='='){U.set(r,{t:'f',s:c.slice(1)});o.push(r)}else{let v=c,k='s';if(c[0]=="'")v=c.slice(1);else if(c=='TRUE'|c=='FALSE'){v=c=='TRUE';k='b'}else if(/^-?\d+(\.\d+)?$/.test(c)){v=+c;k='n'}U.set(r,{t:k,v})}}
for(const r of o){const c=U.get(r);try{c.ast=pr(c.s)}catch(e){c.ast=['w','']}}
let out='';
for(const r of o){let l,v;try{v=rd(r);l=v==null?'0':T(v)=='number'?''+v:T(v)=='string'?JSON.stringify(v):v?'TRUE':'FALSE'}catch(e){l=T(e)=='string'?e:E[0]}out+=r+'\t'+l+'\n'}
return out;
}
for(const id of fs.readdirSync(I).sort()){const p=I+'/'+id,q=O+'/'+id,o=sv(fs.readFileSync(p+'/workbook.txt','utf8'));fs.mkdirSync(q,{recursive:!0});fs.writeFileSync(q+'/values.txt',o)}
