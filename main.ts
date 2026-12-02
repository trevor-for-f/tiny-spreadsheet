import{readdirSync as D,readFileSync as H,mkdirSync as J,writeFileSync as W}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const V=[3,'#VALUE!'],Z=[3,'#NUM!'],A=[3,'#N/A'],X=[3,'#DIV/0!'],R=[3,'#REF!'],_=Math;
const N=v=>{if(v[0]!=1)return v[0]==0?v:v[0]==2?[0,v[1]?1:0]:v[0]==4?[0,0]:v;let s=v[1].trim(),m=/^([+-]?(\d+(\.\d+)?|\.\d+)(e[+-]?\d+)?)(%)?$/i.exec(s);if(!m)return V;return[0,m[5]?+m[1]/100:+m[1]];};
const T=v=>{if(v[0]==1||v[0]==3)return v;if(v[0]==4)return[1,''];if(v[0]==2)return[1,v[1]?'TRUE':'FALSE'];return[1,''+ +v[1].toPrecision(15)];};
const B=v=>{if(v[0]==2)return v;if(v[0]==0)return[2,v[1]!==0];if(v[0]==4)return[2,false];if(v[0]==3)return v;let s=v[1].toLowerCase();return s=='true'?[2,true]:s=='false'?[2,false]:V;};
const NT=v=>{v=N(v);if(v[0]==3)throw v;return v;};
const TT=v=>{v=T(v);if(v[0]==3)throw v;return v;};
const BT=v=>{v=B(v);if(v[0]==3)throw v;return v;};
const NV=x=>NT(EV(x))[1];
const IN=x=>_.trunc(NV(x));
const AL=(a,l,h)=>{if(a.length<l||h&&a.length>h)throw V;};
const C=(a,b)=>{if(a[0]==3)return a;if(b[0]==3)return b;if(a[0]==4){if(b[0]==4)return 0;a=[b[0],[0,'',false][b[0]]];}else if(b[0]==4)b=[a[0],[0,'',false][a[0]]];if(a[0]!=b[0])return a[0]<b[0]?-1:1;if(a[0]==0)return a[1]<b[1]?-1:a[1]>b[1]?1:0;if(a[0]==1){a=a[1].toLowerCase();b=b[1].toLowerCase();return a<b?-1:a>b?1:0;}return a[1]==b[1]?0:a[1]?1:-1;};
let G={},M={},FML=[];
const BD=n=>n[0]==6?[n[1],n[2],n[1],n[2]]:n[0]==5?[_.min(n[1],n[3]),_.min(n[2],n[4]),_.max(n[1],n[3]),_.max(n[2],n[4])]:null;
const CL=b=>{let o=[];for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=b[2];c++)o.push([c,r]);return o;};
const LK=(v,b,t,fc)=>{let l=-1,k=0;s:for(let r=b[1];r<=b[3];r++)for(let c=b[0];c<=(fc?b[0]:b[2]);c++,k++){const x=GV(c,r);if(x[0]==4||x[0]==3||x[0]!=v[0])continue;const d=C(x,v);if(!t){if(!d)return k;}else if(d*t>0)break s;else l=k;}return t?l:-1;};
function GV(c,r){const k=(r-1)*26+c,g=G[k];if(!g)return[4];if(g[0]!='F')return g;let v=M[k];if(v)return v;try{v=EV(g[1])}catch(e){v=e}return M[k]=v;}
const GT=(c,r)=>{const v=GV(c,r);if(v[0]==3)throw v;return v;};
const VE=n=>{try{return EV(n)}catch(e){return e}};
let K=[],i=0;
const Q={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const TK=s=>s.match(/"([^"]|"")*"|\d*\.?\d+|[a-z$][\w$]*|<=|>=|<>|[=<>+\-*/^%(),:&]/gi)||[];
const pk=()=>K[i],nx=()=>K[i++];
function P(m){let l=U();for(;;){let t=pk(),q=Q[t]||0;if(!q||q<m)break;nx();l=[t,l,P(q+1)];}return l;}
function U(){let t=pk();if(t=='+'||t=='-'){nx();return[t=='-'?'neg':'pos',U()];}let n=Y();while(pk()=='%'){nx();n=['%',n];}return n;}
const RC=t=>{let m=/^\$?([a-z])\$?(\d+)$/i.exec(t);return m&&[m[1].toUpperCase().charCodeAt(0)-65,+m[2]];};
function Y(){let t=nx();
if(t[0]=='"')return[1,t.slice(1,-1).replace(/""/g,'"')];
if(/^\d/.test(t)||t[0]=='.')return[0,+t];
if(t=='('){let e=P(0),q;if(pk()==':'&&e[0]==6){nx();q=RC(nx());e=[5,e[1],e[2],q[0],q[1]];}nx();return e;}
if(pk()=='('){nx();let a=[];while(pk()!=')'){a.push(P(0));if(pk()==',')nx();}nx();return['f',t.toLowerCase(),a];}
let p=RC(t);
if(p){if(pk()==':'){nx();let q=RC(nx());return[5,p[0],p[1],q[0],q[1]];}return[6,p[0],p[1]];}
let l=t.toLowerCase();return l=='true'?[2,true]:l=='false'?[2,false]:[3,'#NAME?'];}
function EV(n){switch(n[0]){
case 0:case 1:case 2:return n;
case 3:throw n;
case 6:return GT(n[1],n[2]);
case 5:throw V;
case 'neg':return[0,-NV(n[1])];
case 'pos':return EV(n[1]);
case '%':return[0,NV(n[1])/100];
case 'f':return FN(n[1],n[2]);
default:
if(n[0]=='&')return[1,TT(EV(n[1]))[1]+TT(EV(n[2]))[1]];
if(Q[n[0]]==1){let o=n[0],c=C(VE(n[1]),VE(n[2]));if(Array.isArray(c))throw c;return[2,o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0];}
return AR(n[0],EV(n[1]),EV(n[2]));}}
function AR(o,a,b){a=NT(a);b=NT(b);let x=a[1],y=b[1],r;
if(o=='+')r=x+y;else if(o=='-')r=x-y;else if(o=='*')r=x*y;
else if(o=='/'){if(y==0)throw X;r=x/y;}
else{if(x==0&&y==0)throw Z;if(x==0&&y<0)throw X;r=_.pow(x,y);if(isNaN(r))throw Z;}
if(!isFinite(r))throw Z;return[0,r];}
function FN(f,a){
if('sum average min max'.includes(f))return AG(f,a);
if(f=='count'){AL(a,1);let n=0;a.forEach(x=>{const b=BD(x);if(b){for(const[c,r]of CL(b))if(GV(c,r)[0]==0)n++;}else{const v=VE(x);if(v[0]==0||v[0]==2||v[0]==1&&N(v)[0]==0)n++;}});return[0,n];}
if(f=='if'){AL(a,2,3);return BT(EV(a[0]))[1]?EV(a[1]):a.length>2?EV(a[2]):[2,false];}
if(f=='vlookup'){AL(a,3,4);let v=VE(a[0]);if(v[0]==3)throw v;if(v[0]==4)throw A;let b=BD(a[1]);if(!b)throw V;let c=IN(a[2]);let p=true;if(a.length>3)p=BT(EV(a[3]))[1];if(c<1)throw V;if(c>b[2]-b[0]+1)throw R;let k=LK(v,b,p?1:0,1);if(k<0)throw A;return GT(b[0]+c-1,b[1]+k);}
if(f=='index'){AL(a,2,3);let b=BD(a[0]);if(!b)throw V;let h=b[3]-b[1]+1,w=b[2]-b[0]+1,p=IN(a[1]),r,q;if(a.length==2){if(h==1&&w>1){q=p;r=1;}else{r=p;q=1;}}else{r=p;q=IN(a[2]);}if(r<1||q<1)throw V;if(r>h||q>w)throw R;return GT(b[0]+q-1,b[1]+r-1);}
if(f=='match'){AL(a,2,3);let v=VE(a[0]);if(v[0]==3)throw v;if(v[0]==4)throw A;let b=BD(a[1]);if(!b)throw V;let t=1;if(a.length>2)t=_.sign(IN(a[2]));let h=b[3]-b[1]+1,w=b[2]-b[0]+1;if(h>1&&w>1)throw A;let k=LK(v,b,t,0);if(k<0)throw A;return[0,k+1];}
if(f=='concat'){AL(a,1);let s='';a.forEach(x=>{const b=BD(x);if(b){for(const[c,r]of CL(b)){const v=GV(c,r);if(v[0]==3)throw v;s+=T(v)[1];}}else s+=TT(EV(x))[1];});return[1,s];}
if(f=='left'||f=='right'){AL(a,1,2);let s=TT(EV(a[0]))[1];let n=1;if(a.length>1)n=IN(a[1]);if(n<0)throw V;return[1,f=='left'?s.slice(0,n):n==0?'':s.slice(-n)];}
if(f=='len'){AL(a,1,1);return[0,TT(EV(a[0]))[1].length];}
if(f=='date'){AL(a,3,3);let y=IN(a[0]),m=IN(a[1]),d=IN(a[2]);if(y<1900||y>9999)throw Z;let s=Date.UTC(y,m-1,d)/864e5+25569;if(!isFinite(s)||s<61||s>2958465)throw Z;return[0,s];}
if(f=='year'||f=='month'||f=='day'){AL(a,1,1);let s=_.floor(NV(a[0]));if(s<61||s>2958465)throw Z;let t=new Date((s-25569)*864e5);return[0,f=='year'?t.getUTCFullYear():f=='month'?t.getUTCMonth()+1:t.getUTCDate()];}
throw[3,'#NAME?'];}
function AG(f,a){AL(a,1);let s=0,n=0,mn=1/0,mx=-1/0;const u=v=>{if(v[0]==3)throw v;if(v[0]==0){s+=v[1];n++;if(v[1]<mn)mn=v[1];if(v[1]>mx)mx=v[1];}};a.forEach(x=>{const b=BD(x);if(b){for(const[c,r]of CL(b))u(GV(c,r));}else u(NT(EV(x)));});if(f=='average'&&!n)throw X;if((f=='sum'||f=='average')&&!isFinite(f=='sum'?s:s/n))throw Z;return[0,!n?0:f=='sum'?s:f=='average'?s/n:f=='min'?mn:mx];}
function RF(n,o){if(!Array.isArray(n))return;const k=n[0];if(k==6){o.push([n[1],n[2],n[1],n[2]]);return;}if(k==5){o.push([_.min(n[1],n[3]),_.min(n[2],n[4]),_.max(n[1],n[3]),_.max(n[2],n[4])]);return;}if(k=='f'){for(const a of n[2])RF(a,o);return;}for(let i=1;i<n.length;i++)RF(n[i],o);}
const FM=v=>[String(v[1]),JSON.stringify(v[1]),v[1]?'TRUE':'FALSE',v[1],'0'][v[0]];
for(const id of D(I)){const L=H(I+'/'+id+'/workbook.txt','utf8').split('\n').filter(x=>x);G={};M={};FML=[];
for(const ln of L){const t=ln.indexOf('\t'),rf=ln.slice(0,t),ct=ln.slice(t+1),col=rf.charCodeAt(0)-65,row=+rf.slice(1),k=(row-1)*26+col;
if(ct[0]=='='){K=TK(ct.slice(1));i=0;G[k]=['F',P(0)];FML.push(k);}
else G[k]=ct[0]=="'"?[1,ct.slice(1)]:ct=='TRUE'?[2,1]:ct=='FALSE'?[2,0]:/^-?\d+(\.\d+)?$/.test(ct)?[0,+ct]:[1,ct];}
const AD=new Map();
for(const k of FML){const rs=[];RF(G[k][1],rs);const s=new Set();for(const[a,b,c,d]of rs)for(let r=b;r<=d;r++)for(let cc=a;cc<=c;cc++){const j=r*26+cc-26;if(G[j]?.[0]=='F')s.add(j);}AD.set(k,[...s]);}
const DF=(x,t,s)=>{for(const y of AD.get(x)){if(y==t)return 1;if(!s.has(y)){s.add(y);if(DF(y,t,s))return 1;}}return 0;};
for(const k of FML)if(DF(k,k,new Set()))G[k]=[3,'#CIRC!'];
let o='';for(const k of FML){const v=GV(k%26,(k/26|0)+1);o+=String.fromCharCode(65+k%26)+((k/26|0)+1)+'\t'+FM(v)+'\n';}
J(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',o);}
