import*as Z from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
let G,F,M,Y,R,T,P,Q;const $='VALUE!',q='NUM!',_='DIV/0!',U='TRUE',V='FALSE';const{trunc:u,min:b,max:c,floor:y,sign:g}=Math;
const E=c=>{throw[3,'#'+c]};const l=v=>{if(v[0]==3)throw v;return v};
const N=v=>{l(v);return v[0]?v[0]-2?v[0]-4?(()=>{let s=v[1].trim(),n=parseFloat(s);if(!/^[+-]?(\d*\.?\d+|\d+\.)(e[+-]?\d+)?%?$/i.test(s))E($);return /%$/.test(s)?n/100:n})():0:+v[1]:v[1]};
const X=v=>{l(v);return v[0]-1?v[0]-4?v[0]-2?''+ +v[1].toPrecision(15):v[1]?U:V:'':v[1]};
const L=v=>{l(v);return v[0]-2?v[0]?v[0]-4?({true:1,false:0}[v[1].toLowerCase()]??E($)):0:v[1]!=0:v[1]};
const H=a=>u(N(v(a)));
function A(o,a,b){let x=N(a),y=N(b);if(o=='/'&&!y)E(_);if(o=='^'&&!x&&y<=0)E(y<0?_:q);let r=o=='^'?x**y:eval(x+o+'('+y+')');if(!isFinite(r))E(q);return[0,r]}
function o(a,b){if(a[0]==1){let x=a[1].toLowerCase(),y=b[1].toLowerCase();return(x>y)-(x<y)}return a[0]-b[0]||g(a[1]-b[1])}
function C(B,a,b){if(a[0]==4)a=[b[0],b[0]==1?'':0];if(b[0]==4)b=[a[0],a[0]==1?'':0];if(a[0]==4)return[2,B[0]=='='||B[1]=='='];let d=o(a,b);return[2,eval('d'+({'=':'==','<>':'!='}[B]||B)+'0')]}
const D=([k,a,b2,c2,d2])=>k-3?[b(a,c2),b(b2,d2),c(a,c2),c(b2,d2)]:[a,b2,a,b2];
function J([a,b,c2,d2]){let o=[];for(let r=b;r<=d2;r++)for(let c=a;c<=c2;c++)o.push(x(c,r));return o}
function i(a){return a[0]-3?a[0]-4?0:J(D(a)):[x(a[1],a[2])]}
function x(c,r){let k=c*1e3+r;if(!F.has(k))return G.get(k)||[4];if(Y.has(k))return[3,'#CIRC!'];if(M.has(k))return M.get(k);let e;try{e=v(G.get(k))}catch(t){e=t}return M.set(k,e),e}
function v(n){let k=n[0];if(k<3)return n;if(k==3)return l(x(n[1],n[2]));if(k==4|k==8)E(k-4?$:'NAME?');if(k==6){let u=v(n[2]);if(n[1]=='+')return u;let r=N(u);r=n[1]=='%'?r/100:-r;if(!isFinite(r))E(q);return[0,r||0]}if(k==7){let a=v(n[2]),b=v(n[3]),o=n[1];if(o=='&')return[1,X(a)+X(b)];return o<':'||o=='^'?A(o,a,b):C(o,a,b)}return l(f(n[1],n[2]))}
function h(w,a){if(!a.length)E($);let s=[],t=0;for(let x of a){let q=i(x);if(q){for(let v of q){l(v);if(!v[0])s.push(v[1])}}else s.push(N(v(x)))}for(let n of s)t+=n;if(!isFinite(t))E(q);return[0,w=='SUM'?t:w=='AVERAGE'?s.length?t/s.length:E(_):s.length?w=='MIN'?b(...s):c(...s):0]}
function k(w,a){if(!a.length)E($);let n=0;for(let x of a){let q=i(x);if(q){for(let v of q)if(!v[0])n++}else{let e=v(x);if(e[0]==0||e[0]==2)n++;else if(e[0]==1)try{N(e);n++}catch{}}}return[0,n]}
function lk(v,l,y){let b=-1,i=0;for(let u of l){if(u[0]>2||u[0]!=v[0]){i++;continue}let d=o(u,v);if(y){if(d*y<=0)b=i;else break}else if(!d)return i;i++}return b}
function p(a,i,n,m){if(a.length<n||a.length>m)E($);let t=a[i];if(t[0]<3||t[0]>4)E($);return t}
function j(w,a){let e=v(a[0]);if(e[0]==4)E('N/A');let t=p(a,1,3,4);let c=H(a[2]),b=a.length-4?1:L(v(a[3]));if(c<1)E($);let d=D(t);if(c>d[2]-d[0]+1)E('REF!');let l=J([d[0],d[1],d[0],d[3]]);let i=lk(e,l,b);if(i<0)E('N/A');return x(d[0]+c-1,d[1]+i)}
function e(w,a){let t=p(a,0,2,3);let d=D(t),r,q;if(a.length-2){r=H(a[1]);q=H(a[2])}else{let x=H(a[1]);d[3]==d[1]&&d[2]>d[0]?(q=x,r=1):(r=x,q=1)}if(r<1||q<1)E($);if(r>d[3]-d[1]+1||q>d[2]-d[0]+1)E('REF!');return x(d[0]+q-1,d[1]+r-1)}
function m(w,a){let e=v(a[0]);if(e[0]==4)E('N/A');let t=p(a,1,2,3);let y=a.length-3?1:g(H(a[2])),d=D(t);if(d[3]>d[1]&&d[2]>d[0])E('N/A');let l=J(d);let i=lk(e,l,y);if(i<0)E('N/A');return[0,i+1]}
function s(w,a){if(a.length<1||a.length>2)E($);let s=X(v(a[0])),n=a.length-2?1:H(a[1]);if(n<0)E($);if(w[0]=='L')return[1,s.slice(0,n)];return[1,s.slice(-n||9e9)]}
function d(w,a){if(a.length-3)E($);let y=H(a[0]),m=H(a[1]),d=H(a[2]);if(y<1900||y>9999)E(q);let s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)E(q);return[0,s]}
function f(w,a){if(w=='IF'){if(a.length<2||a.length>3)E($);return L(v(a[0]))?v(a[1]):a.length-3?[2,0]:v(a[2])}if(w=='CONCAT'){if(!a.length)E($);let s='';for(let x of a){let q=i(x);if(q){for(let v of q)s+=X(v)}else s+=X(v(x))}return[1,s]}if(w=='LEN'){if(a.length-1)E($);return[0,X(v(a[0])).length]}if(w[0]=='Y'||w=='MONTH'||w=='DAY'){if(a.length-1)E($);let s=y(N(v(a[0])));if(s<61||s>2958465)E(q);let d=new Date((s-25569)*864e5);return[0,d['getUTC'+{YEAR:'FullYear',MONTH:'Month',DAY:'Date'}[w]]()+(w[1]=='O')]}let f={SUM:h,AVERAGE:h,MIN:h,MAX:h,COUNT:k,VLOOKUP:j,INDEX:e,MATCH:m,LEFT:s,RIGHT:s,DATE:d}[w];if(f)return f(w,a);E('NAME?')}
function t(s){let o=[];for(let m of s.match(/"([^"]|"")*"|\$?[A-Za-z]\$?\d+|[A-Za-z]+|\d*\.?\d+|<=|>=|<>|./g)){if(m[0]=='"')o.push([1,m.slice(1,-1).replace(/""/g,'"')]);else if(!m.trim());else if(/^[\d.]/.test(m))o.push([0,+m]);else if(/\d/.test(m)){let q=m.replace(/\$/g,'');o.push([3,q.charCodeAt(0)-65,+q.slice(1)])}else if(/^[A-Za-z]/.test(m))o.push([5,m.toUpperCase()]);else o.push([6,m])}return o}
const S=o=>'<=<>='.includes(o)?1:[2,3,3,4,4,5]['&+-*/^'.indexOf(o)]||0;
function n(m){let l=a();for(;;){let t=T[P];if(t?.[0]!=6)break;let p=S(t[1]);if(!(p>=m))break;P++;l=[7,t[1],l,n(p+1)]}return l}
function a(){let t=T[P];if(t?.[0]==6&&'+-'.includes(t[1])){P++;return[6,t[1],a()]}return w()}
function w(){let e=r();while(T[P]?.[1]=='%'){P++;e=[6,'%',e]}return e}
function r(){let t=T[P++];if(t[0]<2)return t;if(t[0]==3){if(T[P]?.[1]==':'){P++;let u=T[P++],n=[4,t[1],t[2],u[1],u[2]];Q.push(n);return n}Q.push(t);return t}if(t[0]==5){let w=t[1];if(w==U)return[2,1];if(w==V)return[2,0];if(T[P]?.[1]=='('){P++;let a=[];while(T[P][1]!=')'){a.push(n(1));if(T[P][1]==',')P++}P++;return[5,w,a]}}else if(t[0]==6&&t[1]=='('){let e=n(1);P++;return e}return[8]}
for(const z of Z.readdirSync(I).sort()){let e=Z.readFileSync(I+'/'+z+'/workbook.txt','utf8').split('\n');G=new Map();F=new Set();M=new Map();Y=new Set();R=new Map();let fs=[];for(let L of e){if(!L)continue;let[H,C]=L.split('\t'),c=H.charCodeAt(0)-65,r=+H.slice(1),k=c*1e3+r;if(C[0]=='='){T=t(C.slice(1));P=0;Q=[];let a=n(1);G.set(k,a);R.set(k,Q);F.add(k);fs.push([H,k])}else G.set(k,C[0]=="'"?[1,C.slice(1)]:{TRUE:[2,1],FALSE:[2,0]}[C]||(/^-?\d+(\.\d+)?$/.test(C)?[0,+C]:[1,C]))}let A=new Map();for(let k of F){let w=new Set();for(let n of R.get(k)){if(n[0]==3){let q=n[1]*1e3+n[2];if(F.has(q))w.add(q)}else{let d=D(n);for(let q of F){let c=q/1e3|0,r=q%1000;if(c>=d[0]&&c<=d[2]&&r>=d[1]&&r<=d[3])w.add(q)}}}A.set(k,[...w])}for(let k of F){let s=new Set([k]),S=[...A.get(k)];while(S.length){let x=S.pop();if(x==k){Y.add(k);break}if(s.has(x))continue;s.add(x);S.push(...A.get(x))}}let o='',d=O+'/'+z;for(let[H,k]of fs){let v=x(k/1e3|0,k%1000);o+=H+'\t'+([(v[1]||0)+'',JSON.stringify(v[1]),v[1]?U:V,v[1],'0'][v[0]]??'0')+'\n'}Z.mkdirSync(d,{recursive:true});Z.writeFileSync(d+'/values.txt',o)}
