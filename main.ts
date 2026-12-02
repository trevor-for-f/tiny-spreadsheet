const fs=require('fs'),e=process.env,IN=e.MAKEFUN_INPUT_DIR||'/input',OU=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>[3,c],Y='#VALUE!',Z='#N/A',Q='#REF!',U='#NUM!',D='#DIV/0!',K='#NAME?';
const tn=v=>{if(v[0]!=1)return v[0]==0?v[1]:v[0]==2?+v[1]:0;let s=v[1].trim();if(!/^[+-]?(\d*\.?\d+)([eE][+-]?\d+)?%?$/.test(s))throw E(Y);return +s.replace(/%$/,'')/(s.endsWith('%')?100:1)};
const tt=v=>v[0]==1?v[1]:v[0]==4?'':v[0]==2?(v[1]?'TRUE':'FALSE'):''+v[1].toPrecision(15)*1;
const tb=v=>{if(v[0]!=1)return v[0]==2?v[1]:v[0]==0?!!v[1]:false;let u=v[1].toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;throw E(Y)};
const ti=v=>Math.trunc(tn(v));
const cm=(a,b)=>{if(a[0]==4)a=[b[0],[0,'',!1][b[0]]];if(b[0]==4)b=[a[0],[0,'',!1][a[0]]];if(a[0]!=b[0])return a[0]<b[0]?-1:1;let x=a[0]==1?a[1].toLowerCase():a[1],y=b[0]==1?b[1].toLowerCase():b[1];return x<y?-1:x>y?1:0};
const op=(o,a,b)=>{if(o=='&')return[1,tt(a)+tt(b)];if('=< >'.includes(o[0])){let c=cm(a,b);return[2,{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]]}let x=tn(a),y=tn(b),r;if(o=='/'&&y==0)throw E(D);if(o=='^'&&x==0&&y<=0)throw E(y==0?U:D);r=o=='^'?x**y:{'+':x+y,'-':x-y,'*':x*y,'/':x/y}[o];if(!isFinite(r))throw E(U);return[0,r]};
const tk=s=>s.match(/"(?:""|[^"])*"|\$?[A-Za-z]\$?\d+|<>|<=|>=|[&+*/^%(),:=<>-]|[A-Za-z$][A-Za-z0-9$]*|(\d*\.?\d+)([eE][+-]?\d+)?/g).map(w=>w[0]=='"'?[1,w.slice(1,-1).replace(/""/g,'"')]:/^[\d.]/.test(w)?[0,+w]:/^\$?[A-Za-z]\$?\d+$/.test(w)?[3,w]:w[0]>='A'?[2,w.toUpperCase()]:[4,w]);
let T,P;
const pk=()=>T[P],pc=()=>T[P++];
const BP={'=':2,'<>':2,'<':2,'>':2,'<=':2,'>=':2,'&':3,'+':4,'-':4,'*':5,'/':5,'^':6};
function pr(b){let l=ps();while(pk()&&BP[pk()[1]]>b){let o=pc()[1];l=[6,o,l,pr(BP[o])]}return l}
function ps(){let n=0;while(pk()&&pk()[0]==4&&'-+'.includes(pk()[1]))n^=pc()[1]=='-';let l=pp();while(pk()&&pk()[1]=='%'){pc();l=[7,'%',l]}if(n%2)l=[7,'-',l];return l}
const R=t=>{t=t.replace(/\$/g,'').toUpperCase();return[t.charCodeAt(0)-65,+t.slice(1)]};
function pp(){let t=pc();if(t[0]<2)return[t[0],t[1]];if(t[0]==3){let[c,r]=R(t[1]);if(pk()&&pk()[1]==':'){pc();let[c2,r2]=R(pc()[1]);return[4,Math.min(c,c2),Math.min(r,r2),Math.abs(c-c2)+1,Math.abs(r-r2)+1]}return[3,c,r,1,1]}if(t[0]==4){if(t[1]=='('){let l=pr(1);if(pc()[1]!=')')throw E(Y);return l}return[8,t[1]]}let w=t[1];if(w=='TRUE'||w=='FALSE')return[2,w=='TRUE'];if(pk()&&pk()[1]=='('){let a=[];for(pc();pk()[1]!=')';a.push(pr(1)))if(pk()[1]==',')pc();pc();return[5,w,a]}return[8,w]}
const rf=(n,f)=>{if(n[0]==3||n[0]==4){for(let i=0;i<n[3]*n[4];i++)f(n[1]+i%n[3],n[2]+(i/n[3]|0))}else if(n[0]==5)n[2].forEach(x=>rf(x,f));else if(n[0]>5){rf(n[2],f);if(n[0]==6)rf(n[3],f)}};
let C={};
const cv=k=>{let e=C[k];if(!e)return[4];if(e.u!==undefined)return e.u;try{e.u=ev(e.a)}catch(x){e.u=x}return e.u};
const cl=k=>{let v=cv(k);if(v[0]==3)throw v;return v};
const cells=n=>{let o=[];for(let i=0;i<n[3]*n[4];i++)o.push(cv((n[1]+i%n[3])*1000+n[2]+(i/n[3]|0)));return o};
const lk=(v,n,y)=>{let L=cells(n),b=-1,i=-1;for(let u of L){i++;if(u[0]>2||u[0]!=v[0])continue;let c=cm(u,v);if(!c&&y==0)return i;if(y){if(y==1?c>0:c<0)break;b=i}}return b};
const ev=n=>{if(n[0]<3)return n;if(n[0]==3)return cl(n[1]*1000+n[2]);if(n[0]==4)throw E(Y);if(n[0]==5)return fn(n[1],n[2]);if(n[0]==6)return op(n[1],ev(n[2]),ev(n[3]));let v=ev(n[2]);return n[1]=='%'?[0,tn(v)/100]:n[1]=='-'?[0,-tn(v)]:v};
const TB=t=>{if(t[0]!=3&&t[0]!=4)throw E(Y);return[t[4],t[3]]};
const LU=a=>{let v=ev(a[0]);if(v[0]==4)throw E(Z);let t=a[1],[h,w]=TB(t);return[v,t,h,w]};
const lp=(a,f,g)=>{for(let x of a)if(x[0]>2&&x[0]<5){for(let v of cells(x))f(v)}else g(x)};
function fn(n,a){
if(n=='IF'){if(a.length<2||a.length>3)throw E(Y);return tb(ev(a[0]))?ev(a[1]):a.length==3?ev(a[2]):[2,false]}
if('SUM AVERAGE MIN MAX'.includes(n)){if(!a.length)throw E(Y);let s=0,k=0,mn=1/0,mx=-1/0,ad=v=>{s+=v;k++;if(v<mn)mn=v;if(v>mx)mx=v};lp(a,v=>{if(v[0]==3)throw v;if(v[0]==0)ad(v[1])},x=>ad(tn(ev(x))));if('SUM AVERAGE'.includes(n)){if(!isFinite(s))throw E(U);if(n=='SUM')return[0,s];if(!k)throw E(D);return[0,s/k]}return[0,k?(n=='MIN'?mn:mx):0]}
if(n=='COUNT'){if(!a.length)throw E(Y);let k=0;lp(a,v=>{if(v[0]==0)k++},x=>{try{let v=ev(x);if(v[0]==1)tn(v);if(v[0]!=4)k++}catch{}});return[0,k]}
if(n=='CONCAT'){let s='';lp(a,v=>{if(v[0]==3)throw v;s+=tt(v)},x=>{let v=ev(x);if(v[0]==3)throw v;s+=tt(v)});return[1,s]}
if(n=='VLOOKUP'){if(a.length<3||a.length>4)throw E(Y);let[v,t,h,w]=LU(a),col=ti(ev(a[2])),ap=a.length==4?tb(ev(a[3])):true;if(col<1)throw E(Y);if(col>w)throw E(Q);let i=lk(v,[4,t[1],t[2],1,h],ap?1:0);if(i<0)throw E(Z);return cl((t[1]+col-1)*1000+t[2]+i)}
if(n=='INDEX'){if(a.length<2||a.length>3)throw E(Y);let t=a[0],[h,w]=TB(t),x=ti(ev(a[1])),y=a.length==3?ti(ev(a[2])):1,r=x,c=y;if(h==1&&w>1&&a.length==2){r=1;c=x}if(r<1||c<1)throw E(Y);if(r>h||c>w)throw E(Q);return cl((t[1]+c-1)*1000+t[2]+r-1)}
if(n=='MATCH'){if(a.length<2||a.length>3)throw E(Y);let[v,t,h,w]=LU(a),y=a.length==3?Math.sign(ti(ev(a[2]))):1;if(h>1&&w>1)throw E(Z);let i=lk(v,t,y);if(i<0)throw E(Z);return[0,i+1]}
if('LEFT RIGHT'.includes(n)){if(a.length<1||a.length>2)throw E(Y);let s=tt(ev(a[0])),m=a.length==2?ti(ev(a[1])):1;if(m<0)throw E(Y);return[1,n=='LEFT'?s.slice(0,m):m==0?'':s.slice(-m)]}
if(n=='LEN'){if(a.length!=1)throw E(Y);return[0,tt(ev(a[0])).length]}
if(n=='DATE'){if(a.length!=3)throw E(Y);let y=ti(ev(a[0])),m=ti(ev(a[1])),d=ti(ev(a[2]));if(y<1900||y>9999)throw E(U);let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)throw E(U);return[0,s]}
if('YEAR MONTH DAY'.includes(n)){if(a.length!=1)throw E(Y);let s=tn(ev(a[0]))|0;if(s<61||s>2958465)throw E(U);let q=new Date((s-25569)*864e5);return[0,n=='YEAR'?q.getUTCFullYear():n=='MONTH'?q.getUTCMonth()+1:q.getUTCDate()]}
throw E(K)}
for(let id of fs.readdirSync(IN)){C={};let F=[];for(let ln of fs.readFileSync(IN+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[r,s]=ln.split('\t'),c=r.charCodeAt(0)-65,row=+r.slice(1),k=c*1000+row;if(s[0]=='='){T=tk(s.slice(1));P=0;C[k]={t:'f',a:pr(1),r};F.push(k)}else C[k]={t:'v',u:s[0]=="'"?[1,s.slice(1)]:s=='TRUE'||s=='FALSE'?[2,s=='TRUE']:/^-?\d+(\.\d+)?$/.test(s)?[0,+s]:[1,s]}}let ed={};for(let k of F){let s=new Set();rf(C[k].a,(c,r)=>{let q=c*1000+r;if(C[q]&&C[q].t=='f')s.add(q)});ed[k]=s}const dk=(o,k,s)=>{for(let t of ed[k])if(t==o)return 1;else if(!s.has(t)){s.add(t);if(dk(o,t,s))return 1}return 0};for(let k of F)if(dk(k,k,new Set([k])))C[k].u=E('#CIRC!');let v,out=F.map(k=>(v=cv(k),C[k].r+'\t'+[''+v[1],JSON.stringify(v[1]),v[1]?'TRUE':'FALSE',v[1],'0'][v[0]]));fs.mkdirSync(OU+'/'+id,{recursive:true});fs.writeFileSync(OU+'/'+id+'/values.txt',out.join('\n')+'\n')}
