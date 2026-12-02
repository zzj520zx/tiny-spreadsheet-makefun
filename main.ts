import fs from 'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const F=Math.floor,E=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'];
const X=e=>{throw e;};
const TR=/\s+|(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[a-z]\$?[1-9]\d{0,2})(?![a-z0-9_.(])|([a-z_][a-z0-9_.]*)|(<=|>=|<>|[=<>+\-*/^%&,():])/yi;
const LV=['<=><>=','&','+-','*/','^'];
let K,J,U,Z;
const st=[];
const op=x=>J<K.length&&K[J][0]=='o'&&K[J][1]==x;
function tk(s){const t=[];let i=0,m,k;while(i<s.length){TR.lastIndex=i;m=TR.exec(s);if(!m)X(E[5]);i=TR.lastIndex;for(k=1;k<6&&m[k]===undefined;k++);if(k<6)t.push(k==1?['n',+m[1]]:k==2?['s',m[2].replace(/""/g,'"')]:k==3?['r',m[3].replace(/\$/g,'').toUpperCase()]:k==4?['w',m[4].toUpperCase()]:['o',m[5]]);}return t;}
function pr(s){K=tk(s);J=0;return lv(0);}
function lv(l){if(l==5){let x=un();while(op('%')){J++;x=['p',x];}return x;}if(l==6)return pm();let x=lv(l+1);while(J<K.length&&K[J][0]=='o'&&LV[l].includes(K[J][1]))x=['o',K[J++][1],x,lv(l+1)];return x;}
function un(){if(op('-')||op('+'))return['u',K[J++][1],un()];return lv(6);}
function pm(){
  const t=K[J++];
  if(!t)X(E[5]);
  if(t[0]=='n'||t[0]=='s')return t;
  if(t[0]=='r'){if(!op(':'))return t;J++;const u=K[J++];if(!u||u[0]!='r')X(E[5]);const a=P(t[1]),b=P(u[1]);return a[0]>b[0]||a[0]==b[0]&&a[1]>b[1]?['g',u[1],t[1]]:['g',t[1],u[1]];}
  if(t[0]=='w'){
    if(t[1]=='TRUE'||t[1]=='FALSE')return['b',t[1]=='TRUE'];
    if(op('(')){J++;const a=[];while(!op(')')){a.push(lv(0));if(op(','))J++;}J++;return['c',t[1],a];}
    return['w',t[1]];
  }
  if(t[0]=='o'&&t[1]=='('){const x=lv(0);if(!op(')'))X(E[5]);J++;return x;}
  X(E[5]);
}
const P=r=>[+r.slice(1),r.charCodeAt(0)-65];
const Q=(r,c)=>String.fromCharCode(65+c)+r;
function R(g){const a=P(g[0]),b=P(g[1]),c=[];for(let r=a[0];r<=b[0];r++)for(let f=a[1];f<=b[1];f++)c.push(Q(r,f));return c;}
const H=n=>{const a=P(n[1]),b=n[0]=='r'?a:P(n[2]);return[a[0],a[1],b[0],b[1]];};
const L=n=>n[0]=='r'?[n[1]]:R([n[1],n[2]]);
const rf=x=>x[0]=='r'||x[0]=='g';
const it=v=>Math.trunc(N(v));
const ar=(a,x,y)=>{if(a.length<x||a.length>(y??x))X(E[0]);};
function N(v){if(typeof v=='number')return v;if(v===null)return 0;if(typeof v=='boolean')return v?1:0;const m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);if(!m)X(E[0]);let x=+m[1];if(m[2])x/=100;return x;}
function S(v){if(typeof v=='string')return v;if(v===null)return'';if(typeof v=='boolean')return v?'TRUE':'FALSE';return v==0?'0':''+(+v.toPrecision(15));}
function B(v){if(typeof v=='boolean')return v;if(v===null)return false;if(typeof v=='number')return v!=0;const s=v.toLowerCase();if(s=='true')return true;if(s=='false')return false;X(E[0]);}
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const q=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cp(a,b){if(a===null)a=b===null?null:z(b);if(b===null)b=z(a);if(a===null)return 0;const x=q(a),y=q(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;}
function rd(r){
  const c=U.get(r);
  if(!c)return null;
  if(c.t!='f')return c.v;
  if(Z.has(r)){const m=Z.get(r);if(m[0])X(m[1]);return m[1];}
  const i=st.indexOf(r);
  if(i>=0){for(let k=i;k<st.length;k++)Z.set(st[k],[1,E[6]]);X(E[6]);}
  st.push(r);let v,x=null;
  try{v=ev(c.ast);}catch(e){x=e;}
  st.pop();
  if(x!==null){Z.set(r,[1,x]);throw x;}
  Z.set(r,[0,v]);return v;
}
function ev(n){
  switch(n[0]){
    case 'n':case 's':case 'b':return n[1];
    case 'r':return rd(n[1]);
    case 'g':X(E[0]);
    case 'w':X(E[5]);
    case 'p':return N(ev(n[1]))/100;
    case 'u':return n[1]=='-'?-N(ev(n[2])):ev(n[2]);
    case 'o':return bn(n);
    case 'c':return cl(n[1],n[2]);
  }
}
function bn(n){
  const o=n[1],a=ev(n[2]);
  if(o=='&')return S(a)+S(ev(n[3]));
  const b=ev(n[3]);
  if(o=='='||o=='<>'||o=='<'||o=='>'||o=='<='||o=='>='){const c=cp(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;}
  const x=N(a),y=N(b);let r;
  if(o=='/'){if(y==0)X(E[2]);r=x/y;}
  else if(o=='^'){if(x==0&&y==0)X(E[1]);if(x==0&&y<0)X(E[2]);r=Math.pow(x,y);if(r!=r)X(E[1]);}
  else r={'+':x+y,'-':x-y,'*':x*y}[o];
  if(!isFinite(r))X(E[1]);
  return r;
}
function lk(v,r,t){
  let b=-1;
  for(let i=0;i<r.length;i++){
    let x;try{x=rd(r[i]);}catch(e){continue;}
    if(x===null||typeof x!=typeof v)continue;
    const c=cp(x,v);
    if(t==0){if(c==0)return i;}
    else if(t==1){if(c>0)break;b=i;}
    else{if(c<0)break;b=i;}
  }
  return b;
}
function cl(w,a){
  if(w=='SUM'||w=='AVERAGE'||w=='MIN'||w=='MAX'){ar(a,1,99);const v=[];for(const x of a){if(rf(x))for(const r of L(x)){const y=rd(r);if(typeof y=='number')v.push(y);}else v.push(N(ev(x)));}if(w[0]=='M')return v.length?Math[w=='MIN'?'min':'max'](...v):0;if(w=='AVERAGE'&&!v.length)X(E[2]);let s=0;for(const y of v){s+=y;if(!isFinite(s))X(E[1]);}return w=='SUM'?s:s/v.length;}
  if(w=='COUNT'){ar(a,1,99);let k=0;for(const x of a){if(rf(x)){for(const r of L(x)){let y;try{y=rd(r);}catch(e){continue;}if(typeof y=='number')k++;}}else{let y;try{y=ev(x);}catch(e){continue;}if(typeof y=='number'||typeof y=='boolean')k++;else if(typeof y=='string')try{N(y);k++;}catch(e){}}}return k;}
  if(w=='IF'){ar(a,2,3);return B(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):false;}
  if(w=='VLOOKUP'){ar(a,3,4);const v=ev(a[0]);if(v===null)X(E[3]);if(!rf(a[1]))X(E[0]);const c=it(ev(a[2]));let p=true;if(a.length==4)p=B(ev(a[3]));if(c<1)X(E[0]);const[r1,c1,r2,c2]=H(a[1]);if(c>c2-c1+1)X(E[4]);const i=lk(v,R([Q(r1,c1),Q(r2,c1)]),p?1:0);if(i<0)X(E[3]);return rd(Q(r1+i,c1+c-1));}
  if(w=='INDEX'){ar(a,2,3);if(!rf(a[0]))X(E[0]);const[r1,c1,r2,c2]=H(a[0]),h=r2-r1+1,ww=c2-c1+1,k=it(ev(a[1]));let r,c;if(a.length==2){if(h==1&&ww>1){r=1;c=k;}else{r=k;c=1;}}else{r=k;c=it(ev(a[2]));}if(r<1||c<1)X(E[0]);if(r>h||c>ww)X(E[4]);return rd(Q(r1+r-1,c1+c-1));}
  if(w=='MATCH'){ar(a,2,3);const v=ev(a[0]);if(v===null)X(E[3]);if(!rf(a[1]))X(E[0]);let t=1;if(a.length==3)t=Math.sign(it(ev(a[2])));const[r1,c1,r2,c2]=H(a[1]);if(r2-r1+1>1&&c2-c1+1>1)X(E[3]);const i=lk(v,L(a[1]),t);if(i<0)X(E[3]);return i+1;}
  if(w=='CONCAT'){ar(a,1,99);let s='';for(const x of a){if(rf(x))for(const r of L(x))s+=S(rd(r));else s+=S(ev(x));}return s;}
  if(w=='LEFT'||w=='RIGHT'){ar(a,1,2);const t=S(ev(a[0])),k=a.length==2?it(ev(a[1])):1;if(k<0)X(E[0]);return w=='LEFT'?t.slice(0,k):t.slice(Math.max(0,t.length-k));}
  if(w=='LEN'){ar(a,1);return S(ev(a[0])).length;}
  if(w=='DATE'){ar(a,3);const y=it(ev(a[0])),m=it(ev(a[1])),d=it(ev(a[2]));if(y<1900||y>9999)X(E[1]);const s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))X(E[1]);return s;}
  if(w=='YEAR'||w=='MONTH'||w=='DAY'){ar(a,1);const s=F(N(ev(a[0])));if(!(s>=61&&s<=2958465))X(E[1]);const qd=new Date(864e5*(s-25569));return w=='YEAR'?qd.getUTCFullYear():w=='MONTH'?qd.getUTCMonth()+1:qd.getUTCDate();}
  X(E[5]);
}
function sv(w){
  U=new Map();Z=new Map();const o=[];
  for(const ln of w.split('\n')){if(!ln)continue;const i=ln.indexOf('\t');if(i<0)continue;const r=ln.slice(0,i),c=ln.slice(i+1);if(c[0]=='='){U.set(r,{t:'f',s:c.slice(1)});o.push(r);continue;}let v=c,k='s';if(c[0]=="'")v=c.slice(1);else if(c=='TRUE'){v=true;k='b';}else if(c=='FALSE'){v=false;k='b';}else if(/^-?\d+(\.\d+)?$/.test(c)){v=+c;k='n';}U.set(r,{t:k,v});}
  for(const r of o){const c=U.get(r);try{c.ast=pr(c.s);}catch(e){c.ast=['w',''];}}
  let out='';
  for(const r of o){let l,v;try{v=rd(r);l=v===null?'0':typeof v=='number'?''+v:typeof v=='string'?JSON.stringify(v):v?'TRUE':'FALSE';}catch(e){l=typeof e=='string'?e:E[0];}out+=r+'\t'+l+'\n';}
  return out;
}
for(const id of fs.readdirSync(I).sort()){const o=sv(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8'));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o);}
