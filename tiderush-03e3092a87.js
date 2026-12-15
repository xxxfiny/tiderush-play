/*!
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
(()=>{var Gt=(s,e)=>e*9+s,hs=s=>[s%9,Math.floor(s/9)],wl=[[0,-1],[1,0],[0,1],[-1,0]],Xn={ivory:"\u8D1D\u767D\u7816",cedar:"\u871C\u7CD6\u6728",rose:"\u8537\u8587\u7816",aqua:"\u6D77\u84DD\u7816",wall:"\u73CD\u73E0\u5899",window:"\u5706\u8237\u7A97",arch:"\u62F1\u95E8",rail:"\u5EAD\u9662\u680F"},Nn=["ivory","cedar","rose","aqua"],Fg=[["stool","\u6D77\u661F\u8F6F\u51F3",8,0,1,1,"\u8D77\u5C45"],["chair","\u6247\u8D1D\u6276\u6905",16,0,1,1,"\u8D77\u5C45"],["tea","\u73CD\u73E0\u8336\u684C",20,0,1,1,"\u8D77\u5C45"],["sofa","\u73CA\u745A\u7ED2\u6C99\u53D1",42,2,2,1,"\u8D77\u5C45"],["shelf","\u6C89\u8239\u4E66\u67B6",50,2,2,1,"\u8D77\u5C45"],["piano","\u6F6E\u97F3\u94A2\u7434",126,9,2,1,"\u8D77\u5C45"],["lamp","\u6D77\u6708\u706F",12,0,1,1,"\u5367\u5BA4"],["mirror","\u91D1\u8D1D\u7A7F\u8863\u955C",22,1,1,1,"\u5367\u5BA4"],["vanity","\u4EBA\u9C7C\u68B3\u5986\u53F0",42,2,2,1,"\u5367\u5BA4"],["wardrobe","\u6D77\u84DD\u8863\u67DC",45,3,1,1,"\u5367\u5BA4"],["bed","\u73CD\u73E0\u8D1D\u5E8A",72,4,2,2,"\u5367\u5BA4"],["canopy","\u661F\u7EB1\u5E37\u5E54\u5E8A",142,10,2,2,"\u5367\u5BA4"],["vase","\u7C89\u73CA\u745A\u74F6",10,0,1,1,"\u6446\u4EF6"],["chest","\u6C89\u8239\u5B9D\u7BB1",25,1,1,1,"\u6446\u4EF6"],["globe","\u5C0F\u4E11\u9C7C\u7F38",34,2,1,1,"\u6446\u4EF6"],["jelly","\u6C34\u6BCD\u843D\u5730\u706F",48,3,1,1,"\u6446\u4EF6"],["harp","\u6708\u7259\u7AD6\u7434",66,5,1,1,"\u6446\u4EF6"],["crown","\u6D77\u795E\u738B\u5EA7",168,12,2,2,"\u6446\u4EF6"],["kelp","\u6D77\u8349\u76C6\u683D",6,0,1,1,"\u5EAD\u9662"],["garden","\u6D77\u8475\u82B1\u5703",18,0,1,1,"\u5EAD\u9662"],["beacon","\u5EAD\u9662\u8DEF\u706F",25,1,1,1,"\u5EAD\u9662"],["pink","\u6A31\u73CA\u745A\u6811",52,3,1,1,"\u5EAD\u9662"],["swing","\u53CC\u4EBA\u79CB\u5343",68,4,2,1,"\u5EAD\u9662"],["fountain","\u73CD\u73E0\u55B7\u6CC9",118,8,2,2,"\u5EAD\u9662"]],ii=Fg.map(([s,e,t,n,i,r,o])=>({id:s,name:e,p:t,s:n,w:i,h:r,group:o})),Wt=Object.fromEntries(ii.map(s=>[s.id,s])),Ur=["\u78A7\u6D77","\u73CA\u745A","\u661F\u591C"];function Tl(){return{tiles:{},edges:[],items:[]}}function sp(){let s=Tl();for(let t=2;t<=6;t++)for(let n=2;n<=5;n++)s.tiles[Gt(t,n)]=t===2||t===6||n===2||n===5?"ivory":"cedar";for(let t=2;t<=6;t++)s.edges.push({k:Gt(t,2),r:0,id:t%2?"window":"wall"});for(let t=2;t<=5;t++)s.edges.push({k:Gt(2,t),r:3,id:t===3?"window":t===5?"arch":"wall"});for(let t=3;t<=5;t++)s.tiles[Gt(t,6)]="aqua";for(let t of[2,6])s.edges.push({k:Gt(t,5),r:2,id:"rail"});s.edges.push({k:Gt(6,5),r:1,id:"rail"},{k:Gt(6,2),r:1,id:"window"});for(let t of[3,4])s.edges.push({k:Gt(6,t),r:1,id:t===3?"wall":"window"});for(let t of[3,4,5])s.edges.push({k:Gt(t,5),r:2,id:t===4?"arch":"window"});s.items=[{id:"bed",k:Gt(2,2),r:0},{id:"lamp",k:Gt(4,2),r:0},{id:"sofa",k:Gt(5,2),r:0},{id:"mirror",k:Gt(2,4),r:3},{id:"tea",k:Gt(5,4),r:0},{id:"kelp",k:Gt(2,5),r:0},{id:"pink",k:Gt(7,4),r:3}];let e={stool:1,vase:1,kelp:1};for(let{id:t}of s.items)e[t]=(e[t]||0)+1;return{p:32,s:2,owned:e,plan:s,night:!1,roof:0,found:0,day:Al(),version:1}}var Al=()=>new Date().toLocaleDateString("sv-SE");function El(s,e=Al()){return s.day===e?!1:(s.day=e,s.found=0,!0)}function Mi(s,e){return(s.owned[e]||0)-s.plan.items.filter(t=>t.id===e).length}function rp(s,e){let t=Wt[e];return!t||!ii.includes(t)||t.p>s.p||t.s>s.s||(s.owned[e]||0)>=81?!1:(s.p-=t.p,s.s-=t.s,s.owned[e]=(s.owned[e]||0)+1,!0)}var zs=[[5,0],[0,1],[5,0],[0,1]];function op(s,e){return!Number.isInteger(e)||!zs[e]||s.found&1<<e?!1:(s.found|=1<<e,s.p+=zs[e][0],s.s+=zs[e][1],!0)}var mu=s=>s?[25,3]:[10,1];function ap(s,e,t){if(e==="pearl")s.p++;else if(e==="shell")s.s++;else if(e==="finish"){let[n,i]=mu(t);s.p+=n,s.s+=i,s.found=0}else return!1;return!0}function Fr(s,e){let{w:t=1,h:n=1}=Wt[s]||{};return e%2?[n,t]:[t,n]}function ks({k:s,id:e,r:t}){let[n,i]=hs(s),[r,o]=Fr(e,t),a=[];if(!Number.isInteger(s)||s<0||n+r>9||i+o>9)return a;for(let l=0;l<r;l++)for(let c=0;c<o;c++)a.push(Gt(n+l,i+c));return a}var gu={sofa:.527,chair:.445,stool:.58,crown:.445,bed:.593};function Vs(s){return Object.hasOwn(gu,s)?"sit":s==="mirror"||s==="vanity"?"mirror":s==="wardrobe"?"dress":["lamp","beacon","jelly"].includes(s)?"light":""}function lp(s,e=Gt(4,4)){let t=new Set(s.items.flatMap(ks)),[n,i]=hs(e),r=-1,o=1/0;for(let a of Object.keys(s.tiles)){let l=Number(a);if(t.has(l))continue;let[c,u]=hs(l),h=(n-c)**2+(i-u)**2;h<o&&(r=l,o=h)}return r}function cp({k:s,r:e}){let[t,n]=hs(s),[i,r]=wl[e];return t+i<0||t+i>=9||n+r<0||n+r>=9?-1:Gt(t+i,n+r)}function Og(s,e){return s.k===e.k&&s.r===e.r||cp(s)===e.k&&(s.r+2)%4===e.r}var ip=(s,e)=>s.includes(e.k)&&s.includes(cp(e));function xu(s,e,t=-1){let{plan:n}=s,{id:i,k:r,r:o}=e;if(typeof i!="string"||!Number.isInteger(o)||o<0||o>3||!Number.isInteger(r)||r<0||r>=81)return"\u8BF7\u9009\u62E9\u5730\u5757\u5185\u7684\u4F4D\u7F6E";if(Nn.includes(i))return!n.tiles[r]&&n.items.some(c=>ks(c).length>1&&ks(c).includes(r))?"\u8BF7\u5148\u79FB\u5F00\u4E0A\u65B9\u7684\u5BB6\u5177":"";if(Object.hasOwn(Xn,i))return n.tiles[r]?n.items.some(c=>ip(ks(c),e))?"\u8FD9\u9053\u5899\u4F1A\u7A7F\u8FC7\u5BB6\u5177":"":"\u5148\u5728\u8FD9\u91CC\u94FA\u5730\u677F";let a=Wt[i];if(!a||!ii.includes(a))return"\u672A\u77E5\u5BB6\u5177";if(t>=0?n.items[t]?.id!==i:Mi(s,i)<=0)return"\u4ED3\u5E93\u91CC\u6CA1\u6709\u8FD9\u4EF6\u5BB6\u5177";let l=ks(e);return l.length?a.group!=="\u5EAD\u9662"&&l.some(c=>!n.tiles[c])?"\u5BA4\u5185\u5BB6\u5177\u9700\u8981\u5B8C\u6574\u5730\u677F":l.some(c=>!!n.tiles[c]!=!!n.tiles[r])?"\u8BF7\u9009\u62E9\u540C\u4E00\u9AD8\u5EA6\u7684\u5730\u9762":n.edges.some(c=>ip(l,c))?"\u5BB6\u5177\u4E0D\u80FD\u7A7F\u5899":n.items.some((c,u)=>u!==t&&ks(c).some(h=>l.includes(h)))?"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u5BB6\u5177\u4E86":"":"\u8FD9\u91CC\u8D85\u51FA\u5730\u5757\u4E86"}function cs(s,e,t=-1){let n=xu(s,e,t);if(n)return n;let{plan:i}=s,{k:r,id:o}=e;return Nn.includes(o)?i.tiles[r]=o:Object.hasOwn(Xn,o)?(i.edges=i.edges.filter(a=>!Og(a,e)),i.edges.push({...e})):t>=0?i.items[t]={...e}:i.items.push({...e}),""}function Rl(s,e,t){let{plan:n}=s;if(e==="tiles"){if(!n.tiles[t])return"\u8FD9\u91CC\u662F\u7A7A\u5730";if(n.items.some(i=>ks(i).includes(t)))return"\u8BF7\u5148\u6536\u8D77\u4E0A\u65B9\u7684\u5BB6\u5177";if(n.edges.some(i=>i.k===t))return"\u8BF7\u5148\u62C6\u6389\u8FD9\u5757\u5730\u677F\u4E0A\u7684\u5899\u6216\u95E8\u7A97";delete n.tiles[t]}else if((e==="edges"||e==="items")&&n[e][t])n[e].splice(t,1);else return"\u8BF7\u70B9\u9009\u8981\u6536\u8D77\u7684\u7269\u4EF6";return""}function _u(s){let e=i=>Number.isSafeInteger(i)&&i>=0,t=i=>!!i&&typeof i=="object"&&!Array.isArray(i),n=i=>t(i)&&typeof i.id=="string"&&Object.keys(i).every(r=>["id","k","r"].includes(r));try{if(!t(s)||!t(s.owned)||!t(s.plan)||!t(s.plan.tiles)||s.version!==1||![s.p,s.s,s.found,s.roof].every(e)||s.found>15||s.roof>=Ur.length||typeof s.night!="boolean"||typeof s.day!="string"||!Object.entries(s.owned).every(([l,c])=>Object.hasOwn(Wt,l)&&e(c)&&c<=81))return!1;let i={...s,plan:Tl()},{tiles:r,edges:o,items:a}=s.plan;if(!Array.isArray(o)||!Array.isArray(a)||o.length>180||a.length>81)return!1;for(let[l,c]of Object.entries(r))if(!Nn.includes(c)||String(+l)!==l||cs(i,{k:+l,id:c,r:0}))return!1;for(let l of o)if(!n(l)||!Object.hasOwn(Xn,l.id)||Nn.includes(l.id)||cs(i,l))return!1;if(i.plan.edges.length!==o.length)return!1;for(let l of a)if(!n(l)||!Object.hasOwn(Wt,l.id)||cs(i,l))return!1;return!0}catch{return!1}}var e0=0,hf=1,t0=2;var uf=1,n0=2,Ni=3,On=0,nn=1,Et=2,ts=0,Js=1,ci=2,ff=3,df=4,i0=5,xs=100,s0=101,r0=102,o0=103,a0=104,l0=200,c0=201,h0=202,u0=203,oc=204,ac=205,f0=206,d0=207,p0=208,m0=209,g0=210,x0=211,_0=212,y0=213,v0=214,Pc=0,Lc=1,Dc=2,js=3,Nc=4,Uc=5,Fc=6,Oc=7,Bc=0,M0=1,b0=2,ns=0,S0=1,w0=2,T0=3,A0=4,E0=5,R0=6,C0=7,Ju="attached",I0="detached",pf=300,mr=301,gr=302,kc=303,zc=304,za=306,wi=1e3,bi=1001,no=1002,Qt=1003,Vc=1004;var xr=1005;var en=1006,xo=1007;var zn=1008;var hi=1009,mf=1010,gf=1011,_o=1012,Hc=1013,ws=1014,jn=1015,yo=1016,Gc=1017,Wc=1018,vo=1020,xf=35902,_f=35899,yf=1021,vf=1022,Vn=1023,io=1026,Mo=1027,bo=1028,Xc=1029,Mf=1030,qc=1031;var Yc=1033,Va=33776,Ha=33777,Ga=33778,Wa=33779,Zc=35840,Kc=35841,Jc=35842,jc=35843,$c=36196,Qc=37492,eh=37496,th=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,lh=37815,ch=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,yh=36284,vh=36285,Mh=36286,P0=2200,L0=2201,D0=2202,$s=2300,Qs=2301,rc=2302,Ys=2400,Zs=2401,ia=2402,bh=2500,N0=2501,bf=0,Xa=1,So=2,U0=3200,F0=3201;var Sh=0,O0=1,is="",Ut="srgb",tn="srgb-linear",sa="linear",yt="srgb";var qs=7680;var ju=519,B0=512,k0=513,z0=514,Sf=515,V0=516,H0=517,G0=518,W0=519,lc=35044;var wf="300 es",li=2e3,ra=2001;var Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=1234567,Qo=Math.PI/180,er=180/Math.PI;function Zn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function tt(s,e,t){return Math.max(e,Math.min(t,s))}function Tf(s,e){return(s%e+e)%e}function Bg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function kg(s,e,t){return s!==e?(t-s)/(e-s):0}function ea(s,e,t){return(1-t)*s+t*e}function zg(s,e,t,n){return ea(s,e,1-Math.exp(-t*n))}function Vg(s,e=1){return e-Math.abs(Tf(s,e*2)-e)}function Hg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Xg(s,e){return s+Math.random()*(e-s)}function qg(s){return s*(.5-Math.random())}function Yg(s){s!==void 0&&(hp=s);let e=hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zg(s){return s*Qo}function Kg(s){return s*er}function Jg(s){return(s&s-1)===0&&s!==0}function jg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function $g(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qg(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*d,a*c);break;case"YXY":s.set(l*d,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ai(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function _t(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ts={DEG2RAD:Qo,RAD2DEG:er,generateUUID:Zn,clamp:tt,euclideanModulo:Tf,mapLinear:Bg,inverseLerp:kg,lerp:ea,damp:zg,pingpong:Vg,smoothstep:Hg,smootherstep:Gg,randInt:Wg,randFloat:Xg,randFloatSpread:qg,seededRandom:Yg,degToRad:Zg,radToDeg:Kg,isPowerOfTwo:Jg,ceilPowerOfTwo:jg,floorPowerOfTwo:$g,setQuaternionFromProperEuler:Qg,normalize:_t,denormalize:ai},le=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==d||u!==g){let m=1-a,p=l*f+c*d+u*g+h*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,p*S);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let _=a*S;if(l=l*m+f*_,c=c*m+d*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*d-c*f,e[t+1]=l*g+u*f+c*h-a*d,e[t+2]=c*g+u*d+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),f=l(n/2),d=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(o-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(i+o)/d,this._z=(r+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-c)/d,this._x=(i+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-i)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*i+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new L,up=new Vt,je=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],x=i[0],m=i[3],p=i[6],S=i[1],y=i[4],_=i[7],w=i[2],E=i[5],v=i[8];return r[0]=o*x+a*S+l*w,r[3]=o*m+a*y+l*E,r[6]=o*p+a*_+l*v,r[1]=c*x+u*S+h*w,r[4]=c*m+u*y+h*E,r[7]=c*p+u*_+h*v,r[2]=f*x+d*S+g*w,r[5]=f*m+d*y+g*E,r[8]=f*p+d*_+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*r,d=c*r-o*l,g=t*h+n*f+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=f*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vu.makeScale(e,t)),this}rotate(e){return this.premultiply(vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vu=new je;function Af(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function so(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function X0(){let s=so("canvas");return s.style.display="block",s}var fp={};function ro(s){s in fp||(fp[s]=!0,console.warn(s))}function q0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dp=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ex(){let s={enabled:!0,workingColorSpace:tn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===yt&&(i.r=Yi(i.r),i.g=Yi(i.g),i.b=Yi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===yt&&(i.r=to(i.r),i.g=to(i.g),i.b=to(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?sa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[tn]:{primaries:e,whitePoint:n,transfer:sa,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:yt,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),s}var ot=ex();function Yi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function to(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Or,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=so("canvas")),Or.width=e.width,Or.height=e.height;let i=Or.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=so("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Yi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yi(t[n]/255)*255):t[n]=Yi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tx=0,oo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Mu(i[o].image)):r.push(Mu(i[o]))}else r=Mu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Mu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var nx=0,bu=new L,Xt=class s extends Ti{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=bi,i=bi,r=en,o=zn,a=Vn,l=hi,c=s.DEFAULT_ANISOTROPY,u=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Zn(),this.name="",this.source=new oo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case bi:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case bi:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=pf;Xt.DEFAULT_ANISOTROPY=1;var at=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(p+1)/2,E=(u+f)/4,v=(h+x)/4,A=(g+m)/4;return y>_&&y>w?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=E/n,r=v/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=A/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=v/r,i=A/r),this.set(n,i,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(h-x)/S,this.z=(f-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends Ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new Xt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends Xt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Qt,this.minFilter=Qt,this.wrapR=bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cl.copy(n.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Vo),Il.subVectors(this.max,Vo),Br.subVectors(e.a,Vo),kr.subVectors(e.b,Vo),zr.subVectors(e.c,Vo),us.subVectors(kr,Br),fs.subVectors(zr,kr),Hs.subVectors(Br,zr);let t=[0,-us.z,us.y,0,-fs.z,fs.y,0,-Hs.z,Hs.y,us.z,0,-us.x,fs.z,0,-fs.x,Hs.z,0,-Hs.x,-us.y,us.x,0,-fs.y,fs.x,0,-Hs.y,Hs.x,0];return!Su(t,Br,kr,zr,Il)||(t=[1,0,0,0,1,0,0,0,1],!Su(t,Br,kr,zr,Il))?!1:(Pl.crossVectors(us,fs),t=[Pl.x,Pl.y,Pl.z],Su(t,Br,kr,zr,Il))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new L,new L,new L,new L,new L,new L,new L,new L],si=new L,Cl=new Bn,Br=new L,kr=new L,zr=new L,us=new L,fs=new L,Hs=new L,Vo=new L,Il=new L,Pl=new L,Gs=new L;function Su(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Gs.fromArray(s,r);let a=i.x*Math.abs(Gs.x)+i.y*Math.abs(Gs.y)+i.z*Math.abs(Gs.z),l=e.dot(Gs),c=t.dot(Gs),u=n.dot(Gs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var ix=new Bn,Ho=new L,wu=new L,bn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ix.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ho.subVectors(e,this.center);let t=Ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ho,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ho.copy(e.center).add(wu)),this.expandByPoint(Ho.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vi=new L,Tu=new L,Ll=new L,ds=new L,Au=new L,Dl=new L,Eu=new L,_s=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tu.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),ds.copy(this.origin).sub(Tu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ll),a=ds.dot(this.direction),l=-ds.dot(Ll),c=ds.lengthSq(),u=Math.abs(1-o*o),h,f,d,g;if(u>0)if(h=o*l-a,f=o*a-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tu).addScaledVector(Ll,f),d}intersectSphere(e,t){Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),i=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,i,r){Au.subVectors(t,e),Dl.subVectors(n,e),Eu.crossVectors(Au,Dl);let o=this.direction.dot(Eu),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ds.subVectors(this.origin,e);let l=a*this.direction.dot(Dl.crossVectors(ds,Dl));if(l<0)return null;let c=a*this.direction.dot(Au.cross(ds));if(c<0||l+c>o)return null;let u=-a*ds.dot(Eu);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ye=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m)}set(e,t,n,i,r,o,a,l,c,u,h,f,d,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-g,t[2]=g*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sx,e,rx)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ps.crossVectors(n,Un),ps.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ps.crossVectors(n,Un)),ps.normalize(),Nl.crossVectors(Un,ps),i[0]=ps.x,i[4]=Nl.x,i[8]=Un.x,i[1]=ps.y,i[5]=Nl.y,i[9]=Un.y,i[2]=ps.z,i[6]=Nl.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],_=n[11],w=n[15],E=i[0],v=i[4],A=i[8],M=i[12],b=i[1],I=i[5],P=i[9],U=i[13],z=i[2],F=i[6],O=i[10],V=i[14],G=i[3],$=i[7],Q=i[11],oe=i[15];return r[0]=o*E+a*b+l*z+c*G,r[4]=o*v+a*I+l*F+c*$,r[8]=o*A+a*P+l*O+c*Q,r[12]=o*M+a*U+l*V+c*oe,r[1]=u*E+h*b+f*z+d*G,r[5]=u*v+h*I+f*F+d*$,r[9]=u*A+h*P+f*O+d*Q,r[13]=u*M+h*U+f*V+d*oe,r[2]=g*E+x*b+m*z+p*G,r[6]=g*v+x*I+m*F+p*$,r[10]=g*A+x*P+m*O+p*Q,r[14]=g*M+x*U+m*V+p*oe,r[3]=S*E+y*b+_*z+w*G,r[7]=S*v+y*I+_*F+w*$,r[11]=S*A+y*P+_*O+w*Q,r[15]=S*M+y*U+_*V+w*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*f+n*c*f+i*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-i*o*d+i*c*u-r*l*u)+m*(+t*c*h-t*a*d-r*o*h+n*o*d+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*f+i*o*h-n*o*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],g=e[12],x=e[13],m=e[14],p=e[15],S=h*m*c-x*f*c+x*l*d-a*m*d-h*l*p+a*f*p,y=g*f*c-u*m*c-g*l*d+o*m*d+u*l*p-o*f*p,_=u*x*c-g*h*c+g*a*d-o*x*d-u*a*p+o*h*p,w=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,E=t*S+n*y+i*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/E;return e[0]=S*v,e[1]=(x*f*r-h*m*r-x*i*d+n*m*d+h*i*p-n*f*p)*v,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*v,e[3]=(h*l*r-a*f*r-h*i*c+n*f*c+a*i*d-n*l*d)*v,e[4]=y*v,e[5]=(u*m*r-g*f*r+g*i*d-t*m*d-u*i*p+t*f*p)*v,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*v,e[7]=(o*f*r-u*l*r+u*i*c-t*f*c-o*i*d+t*l*d)*v,e[8]=_*v,e[9]=(g*h*r-u*x*r-g*n*d+t*x*d+u*n*p-t*h*p)*v,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*v,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*d-t*a*d)*v,e[12]=w*v,e[13]=(u*x*i-g*h*i+g*n*f-t*x*f-u*n*m+t*h*m)*v,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*v,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*f+t*a*f)*v,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,f=r*c,d=r*u,g=r*h,x=o*u,m=o*h,p=a*h,S=l*c,y=l*u,_=l*h,w=n.x,E=n.y,v=n.z;return i[0]=(1-(x+p))*w,i[1]=(d+_)*w,i[2]=(g-y)*w,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(f+p))*E,i[6]=(m+S)*E,i[7]=0,i[8]=(g+y)*v,i[9]=(m-S)*v,i[10]=(1-(f+x))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Vr.set(i[0],i[1],i[2]).length(),o=Vr.set(i[4],i[5],i[6]).length(),a=Vr.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ri.copy(this);let c=1/r,u=1/o,h=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(n-i),f=(t+e)/(t-e),d=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===li)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===ra)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=li,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-i),f=-(t+e)/(t-e),d=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===li)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===ra)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new L,ri=new Ye,sx=new L(0,0,0),rx=new L(1,1,1),ps=new L,Nl=new L,Un=new L,mp=new Ye,gp=new Vt,Sn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(t){case"XYZ":this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-tt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gp.setFromEuler(this),this.setFromQuaternion(gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var ao=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ox=0,xp=new L,Hr=new Vt,Hi=new Ye,Ul=new L,Go=new L,ax=new L,lx=new Vt,_p=new L(1,0,0),yp=new L(0,1,0),vp=new L(0,0,1),Mp={type:"added"},cx={type:"removed"},Gr={type:"childadded",child:null},Ru={type:"childremoved",child:null},wt=class s extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new Sn,n=new Vt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ye},normalMatrix:{value:new je}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ao,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(_p,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(vp,e)}translateOnAxis(e,t){return xp.copy(e).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_p,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(vp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ul.copy(e):Ul.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Go,Ul,this.up):Hi.lookAt(Ul,Go,this.up),this.quaternion.setFromRotationMatrix(Hi),i&&(Hi.extractRotation(i.matrixWorld),Hr.setFromRotationMatrix(Hi),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mp),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cx),Ru.child=e,this.dispatchEvent(Ru),Ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mp),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,e,ax),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Go,lx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};wt.DEFAULT_UP=new L(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=new L,Gi=new L,Cu=new L,Wi=new L,Wr=new L,Xr=new L,bp=new L,Iu=new L,Pu=new L,Lu=new L,Du=new at,Nu=new at,Uu=new at,qi=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),oi.subVectors(e,t),i.cross(oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){oi.subVectors(i,t),Gi.subVectors(n,t),Cu.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Gi),l=oi.dot(Cu),c=Gi.dot(Gi),u=Gi.dot(Cu),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,g=(o*u-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Wi)===null?!1:Wi.x>=0&&Wi.y>=0&&Wi.x+Wi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Wi.x),l.addScaledVector(o,Wi.y),l.addScaledVector(a,Wi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Du.setScalar(0),Nu.setScalar(0),Uu.setScalar(0),Du.fromBufferAttribute(e,t),Nu.fromBufferAttribute(e,n),Uu.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Du,r.x),o.addScaledVector(Nu,r.y),o.addScaledVector(Uu,r.z),o}static isFrontFacing(e,t,n,i){return oi.subVectors(n,t),Gi.subVectors(e,t),oi.cross(Gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),oi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Wr.subVectors(i,n),Xr.subVectors(r,n),Iu.subVectors(e,n);let l=Wr.dot(Iu),c=Xr.dot(Iu);if(l<=0&&c<=0)return t.copy(n);Pu.subVectors(e,i);let u=Wr.dot(Pu),h=Xr.dot(Pu);if(u>=0&&h<=u)return t.copy(i);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Wr,o);Lu.subVectors(e,r);let d=Wr.dot(Lu),g=Xr.dot(Lu);if(g>=0&&d<=g)return t.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Xr,a);let m=u*g-d*h;if(m<=0&&h-u>=0&&d-g>=0)return bp.subVectors(r,i),a=(h-u)/(h-u+(d-g)),t.copy(i).addScaledVector(bp,a);let p=1/(m+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Y0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Fu(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Tf(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fu(o,r,e+1/3),this.g=Fu(o,r,e),this.b=Fu(o,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Y0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return ot.workingToColorSpace(hn.copy(this),e),Math.round(tt(hn.r*255,0,255))*65536+Math.round(tt(hn.g*255,0,255))*256+Math.round(tt(hn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Ut){ot.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(ms),this.setHSL(ms.h+e,ms.s+t,ms.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ms),e.getHSL(Fl);let n=ea(ms.h,Fl.h,t),i=ea(ms.s,Fl.s,t),r=ea(ms.l,Fl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ae;Ae.NAMES=Y0;var hx=0,un=class extends Ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=Js,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qs,this.stencilZFail=qs,this.stencilZPass=qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==On&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==js&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ju&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},qt=class extends un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new L,Ol=new le,ux=0,Ht=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var tr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var aa=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},fx=0,qn=new Ye,Ou=new wt,qr=new L,Fn=new Bn,Wo=new Bn,Kt=new L,ft=class s extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?aa:tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(Kt.addVectors(Fn.min,Wo.min),Fn.expandByPoint(Kt),Kt.addVectors(Fn.max,Wo.max),Fn.expandByPoint(Kt)):(Fn.expandByPoint(Wo.min),Fn.expandByPoint(Wo.max))}Fn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Kt.fromBufferAttribute(a,c),l&&(qr.fromBufferAttribute(e,c),Kt.add(qr)),i=Math.max(i,n.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ht(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new L,l[A]=new L;let c=new L,u=new L,h=new L,f=new le,d=new le,g=new le,x=new L,m=new L;function p(A,M,b){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),u.sub(c),h.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(I),m.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(I),a[A].add(x),a[M].add(x),a[b].add(x),l[A].add(m),l[M].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,M=S.length;A<M;++A){let b=S[A],I=b.start,P=b.count;for(let U=I,z=I+P;U<z;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let y=new L,_=new L,w=new L,E=new L;function v(A){w.fromBufferAttribute(i,A),E.copy(w);let M=a[A];y.copy(M),y.sub(w.multiplyScalar(w.dot(M))).normalize(),_.crossVectors(E,M);let I=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,M=S.length;A<M;++A){let b=S[A],I=b.start,P=b.count;for(let U=I,z=I+P;U<z;U+=3)v(e.getX(U+0)),v(e.getX(U+1)),v(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Kt.fromBufferAttribute(e,t),Kt.normalize(),e.setXYZ(t,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let p=0;p<u;p++)f[g++]=c[d++]}return new Ht(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sp=new Ye,Ws=new _s,Bl=new bn,wp=new L,kl=new L,zl=new L,Vl=new L,Bu=new L,Hl=new L,Tp=new L,Gl=new L,lt=class extends wt{constructor(e=new ft,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Bu.fromBufferAttribute(h,e),o?Hl.addScaledVector(Bu,u):Hl.addScaledVector(Bu.sub(t),u))}t.add(Hl)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(r),Ws.copy(e.ray).recast(e.near),!(Bl.containsPoint(Ws.origin)===!1&&(Ws.intersectSphere(Bl,wp)===null||Ws.origin.distanceToSquared(wp)>(e.far-e.near)**2))&&(Sp.copy(r).invert(),Ws.copy(e.ray).applyMatrix4(Sp),!(n.boundingBox!==null&&Ws.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ws)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,w=y;_<w;_+=3){let E=a.getX(_),v=a.getX(_+1),A=a.getX(_+2);i=Wl(this,p,e,n,c,u,h,E,v,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);i=Wl(this,o,e,n,c,u,h,S,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,w=y;_<w;_+=3){let E=_,v=_+1,A=_+2;i=Wl(this,p,e,n,c,u,h,E,v,A),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,_=m+2;i=Wl(this,o,e,n,c,u,h,S,y,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function dx(s,e,t,n,i,r,o,a){let l;if(e.side===nn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===On,a),l===null)return null;Gl.copy(a),Gl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Gl);return c<t.near||c>t.far?null:{distance:c,point:Gl.clone(),object:s}}function Wl(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,kl),s.getVertexPosition(l,zl),s.getVertexPosition(c,Vl);let u=dx(s,e,t,n,kl,zl,Vl,Tp);if(u){let h=new L;qi.getBarycoord(Tp,kl,zl,Vl,h),i&&(u.uv=qi.getInterpolatedAttribute(i,a,l,c,h,new le)),r&&(u.uv1=qi.getInterpolatedAttribute(r,a,l,c,h,new le)),o&&(u.normal=qi.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new L,materialIndex:0};qi.getNormal(kl,zl,Vl,f.normal),u.face=f,u.barycoord=h}return u}var Ai=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function g(x,m,p,S,y,_,w,E,v,A,M){let b=_/v,I=w/A,P=_/2,U=w/2,z=E/2,F=v+1,O=A+1,V=0,G=0,$=new L;for(let Q=0;Q<O;Q++){let oe=Q*I-U;for(let Ee=0;Ee<F;Ee++){let Ve=Ee*b-P;$[x]=Ve*S,$[m]=oe*y,$[p]=z,c.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=E>0?1:-1,u.push($.x,$.y,$.z),h.push(Ee/v),h.push(1-Q/A),V+=1}}for(let Q=0;Q<A;Q++)for(let oe=0;oe<v;oe++){let Ee=f+oe+F*Q,Ve=f+oe+F*(Q+1),Je=f+(oe+1)+F*(Q+1),Be=f+(oe+1)+F*Q;l.push(Ee,Ve,Be),l.push(Ve,Je,Be),G+=6}a.addGroup(d,G,M),d+=G,f+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _r(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function fn(s){let e={};for(let t=0;t<s.length;t++){let n=_r(s[t]);for(let i in n)e[i]=n[i]}return e}function px(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ef(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Z0={clone:_r,merge:fn},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ct=class extends un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},la=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gs=new L,Ap=new le,Ep=new le,zt=class extends la{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return er*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,Ap,Ep),t.subVectors(Ep,Ap)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yr=-90,Zr=1,fc=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(Yr,Zr,e,t);i.layers=this.layers,this.add(i);let r=new zt(Yr,Zr,e,t);r.layers=this.layers,this.add(r);let o=new zt(Yr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new zt(Yr,Zr,e,t);a.layers=this.layers,this.add(a);let l=new zt(Yr,Zr,e,t);l.layers=this.layers,this.add(l);let c=new zt(Yr,Zr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ca=class extends Xt{constructor(e=[],t=mr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends Kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Ai(5,5,5),r=new Ct({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:ts});r.uniforms.tEquirect.value=t;let o=new lt(i,r),a=t.minFilter;return t.minFilter===zn&&(t.minFilter=en),new fc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},gn=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},xx={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ys=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},mn=new L,vs=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ai(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ai(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ai(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ai(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ai(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Ht(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ei=class extends un{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,Xo=new L,Jr=new L,jr=new L,$r=new le,qo=new le,K0=new Ye,Xl=new L,Yo=new L,ql=new L,Rp=new le,ku=new le,Cp=new le,Zi=class extends wt{constructor(e=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Kr===void 0){Kr=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nr(t,5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute("position",new vs(n,3,0,!1)),Kr.setAttribute("uv",new vs(n,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),K0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-jr.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Yl(Xl.set(-.5,-.5,0),jr,o,Jr,i,r),Yl(Yo.set(.5,-.5,0),jr,o,Jr,i,r),Yl(ql.set(.5,.5,0),jr,o,Jr,i,r),Rp.set(0,0),ku.set(1,0),Cp.set(1,1);let a=e.ray.intersectTriangle(Xl,Yo,ql,!1,Xo);if(a===null&&(Yl(Yo.set(-.5,.5,0),jr,o,Jr,i,r),ku.set(0,1),a=e.ray.intersectTriangle(Xl,ql,Yo,!1,Xo),a===null))return;let l=e.ray.origin.distanceTo(Xo);l<e.near||l>e.far||t.push({distance:l,point:Xo.clone(),uv:qi.getInterpolation(Xo,Xl,Yo,ql,Rp,ku,Cp,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Yl(s,e,t,n,i,r){$r.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(qo.x=r*$r.x-i*$r.y,qo.y=i*$r.x+r*$r.y):qo.copy($r),s.copy(e),s.x+=qo.x,s.y+=qo.y,s.applyMatrix4(K0)}var Ip=new L,Pp=new at,Lp=new at,_x=new L,Dp=new Ye,Zl=new L,zu=new bn,Np=new Ye,Vu=new _s,ir=class extends lt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ju,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zl),this.boundingBox.expandByPoint(Zl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zl),this.boundingSphere.expandByPoint(Zl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zu.copy(this.boundingSphere),zu.applyMatrix4(i),e.ray.intersectsSphere(zu)!==!1&&(Np.copy(i).invert(),Vu.copy(e.ray).applyMatrix4(Np),!(this.boundingBox!==null&&Vu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Vu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ju?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===I0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Pp.fromBufferAttribute(i.attributes.skinIndex,e),Lp.fromBufferAttribute(i.attributes.skinWeight,e),Ip.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Lp.getComponent(r);if(o!==0){let a=Pp.getComponent(r);Dp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(_x.copy(Ip).applyMatrix4(Dp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},co=class extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends Xt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Qt,u=Qt,h,f){super(null,o,a,l,c,u,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Up=new Ye,yx=new Ye,ha=class s{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yx;Up.multiplyMatrices(a,t[r]),Up.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new sr(t,e,e,Vn,jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new co),this.bones.push(o),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ms=class extends Ht{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Ye,Fp=new Ye,Kl=[],Op=new Bn,vx=new Ye,Zo=new lt,Ko=new bn,rr=class extends lt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Op.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(Op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Ko.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Ko)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),e.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Qr),Fp.multiplyMatrices(n,Qr),Zo.matrixWorld=Fp,Zo.raycast(e,Kl);for(let o=0,a=Kl.length;o<a;o++){let l=Kl[o];l.instanceId=r,l.object=this,t.push(l)}Kl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(i*this.count),i,this.count,bo,jn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hu=new L,Mx=new L,bx=new je,Yn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Hu.subVectors(n,t).cross(Mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hu),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bx.getNormalMatrix(e),i=this.coplanarPoint(Hu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xs=new bn,Sx=new le(.5,.5),Jl=new L,ho=class{constructor(e=new Yn,t=new Yn,n=new Yn,i=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],y=r[13],_=r[14],w=r[15];if(i[0].setComponents(c-o,d-u,p-g,w-S).normalize(),i[1].setComponents(c+o,d+u,p+g,w+S).normalize(),i[2].setComponents(c+a,d+h,p+x,w+y).normalize(),i[3].setComponents(c-a,d-h,p-x,w-y).normalize(),n)i[4].setComponents(l,f,m,_).normalize(),i[5].setComponents(c-l,d-f,p-m,w-_).normalize();else if(i[4].setComponents(c-l,d-f,p-m,w-_).normalize(),t===li)i[5].setComponents(c+l,d+f,p+m,w+_).normalize();else if(t===ra)i[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){Xs.center.set(0,0,0);let t=Sx.distanceTo(e.center);return Xs.radius=.7071067811865476+t,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Jl.x=i.normal.x>0?e.max.x:e.min.x,Jl.y=i.normal.y>0?e.max.y:e.min.y,Jl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var or=class extends un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new L,mc=new L,Bp=new Ye,Jo=new _s,jl=new bn,Gu=new L,kp=new L,ar=class extends wt{constructor(e=new ft,t=new or){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)pc.fromBufferAttribute(t,i-1),mc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jl.copy(n.boundingSphere),jl.applyMatrix4(i),jl.radius+=r,e.ray.intersectsSphere(jl)===!1)return;Bp.copy(i).invert(),Jo.copy(e.ray).applyMatrix4(Bp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=u.getX(x),S=u.getX(x+1),y=$l(this,e,Jo,l,p,S,x);y&&t.push(y)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(d),p=$l(this,e,Jo,l,x,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=c){let p=$l(this,e,Jo,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=$l(this,e,Jo,l,g-1,d,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $l(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(pc.fromBufferAttribute(a,i),mc.fromBufferAttribute(a,r),t.distanceSqToSegment(pc,mc,Gu,kp)>n)return;Gu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Gu);if(!(c<e.near||c>e.far))return{distance:c,point:kp.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var zp=new L,Vp=new L,uo=class extends ar{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)zp.fromBufferAttribute(t,i),Vp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+zp.distanceTo(Vp);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ua=class extends ar{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},bs=class extends un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new Ye,$u=new _s,Ql=new bn,ec=new L,Ki=class extends wt{constructor(e=new ft,t=new bs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(i),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;Hp.copy(i).invert(),$u.copy(e.ray).applyMatrix4(Hp);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);ec.fromBufferAttribute(h,m),Gp(ec,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let g=f,x=d;g<x;g++)ec.fromBufferAttribute(h,g),Gp(ec,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gp(s,e,t,n,i,r,o){let a=$u.distanceSqToPoint(s);if(a<t){let l=new L;$u.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ji=class extends Xt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fa=class extends Xt{constructor(e,t,n=ws,i,r,o,a=Qt,l=Qt,c,u=io,h=1){if(u!==io&&u!==Mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},da=class extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var lr=class s extends ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new L,u=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=n+h/t*i;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},cr=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(f,3)),this.setAttribute("uv",new Xe(d,2));function S(){let _=new L,w=new L,E=0,v=(t-e)/n;for(let A=0;A<=r;A++){let M=[],b=A/r,I=b*(t-e)+e;for(let P=0;P<=i;P++){let U=P/i,z=U*l+a,F=Math.sin(z),O=Math.cos(z);w.x=I*F,w.y=-b*n+m,w.z=I*O,h.push(w.x,w.y,w.z),_.set(F,v,O).normalize(),f.push(_.x,_.y,_.z),d.push(U,1-b),M.push(g++)}x.push(M)}for(let A=0;A<i;A++)for(let M=0;M<r;M++){let b=x[M][A],I=x[M+1][A],P=x[M+1][A+1],U=x[M][A+1];(e>0||M!==0)&&(u.push(b,I,U),E+=3),(t>0||M!==r-1)&&(u.push(I,P,U),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){let w=g,E=new le,v=new L,A=0,M=_===!0?e:t,b=_===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let I=g;for(let P=0;P<=i;P++){let z=P/i*l+a,F=Math.cos(z),O=Math.sin(z);v.x=M*O,v.y=m*b,v.z=M*F,h.push(v.x,v.y,v.z),f.push(0,b,0),E.x=F*.5+.5,E.y=O*.5*b+.5,d.push(E.x,E.y),g++}for(let P=0;P<i;P++){let U=w+P,z=I+P;_===!0?u.push(z,z+1,U):u.push(z+1,z,U),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pa=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new L,_=new L,w=new L;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],_),d(t[E+2],w),l(y,_,w,S)}function l(S,y,_,w){let E=w+1,v=[];for(let A=0;A<=E;A++){v[A]=[];let M=S.clone().lerp(_,A/E),b=y.clone().lerp(_,A/E),I=E-A;for(let P=0;P<=I;P++)P===0&&A===E?v[A][P]=M:v[A][P]=M.clone().lerp(b,P/I)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){let b=Math.floor(M/2);M%2===0?(f(v[A][b+1]),f(v[A+1][b]),f(v[A][b])):(f(v[A][b+1]),f(v[A+1][b+1]),f(v[A+1][b]))}}function c(S){let y=new L;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(S),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function u(){let S=new L;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let _=m(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(_,1-w)}g(),h()}function h(){for(let S=0;S<o.length;S+=6){let y=o[S+0],_=o[S+2],w=o[S+4],E=Math.max(y,_,w),v=Math.min(y,_,w);E>.9&&v<.1&&(y<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){let _=S*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function g(){let S=new L,y=new L,_=new L,w=new L,E=new le,v=new le,A=new le;for(let M=0,b=0;M<r.length;M+=9,b+=6){S.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),v.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),w.copy(S).add(y).add(_).divideScalar(3);let I=m(w);x(E,b+0,S,I),x(v,b+2,y,I),x(A,b+4,_,I)}}function x(S,y,_,w){w<0&&S.x===1&&(o[y]=S.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],f=n[i+1]-u,d=(o-u)/f;return(i+d)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new le:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],o=[],a=new L,l=new Ye;for(let d=0;d<=e;d++){let g=d/e;i[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(i[d],r[d])}if(t===!0){let d=Math.acos(tt(r[0].dot(r[e]),-1,1));d/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],d*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fo=class extends kn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends fo{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Rf(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,i(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var tc=new L,Wu=new Rf,Xu=new Rf,qu=new Rf,Ri=class extends kn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(tc.subVectors(i[0],i[1]).add(i[0]),c=tc);let h=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(tc.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=tc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Wu.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,x,m),Xu.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,x,m),qu.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Wu.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Xu.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),qu.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(Wu.calc(l),Xu.calc(l),qu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wp(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function wx(s,e){let t=1-s;return t*t*e}function Tx(s,e){return 2*(1-s)*s*e}function Ax(s,e){return s*s*e}function ta(s,e,t,n){return wx(s,e)+Tx(s,t)+Ax(s,n)}function Ex(s,e){let t=1-s;return t*t*t*e}function Rx(s,e){let t=1-s;return 3*t*t*s*e}function Cx(s,e){return 3*(1-s)*s*s*e}function Ix(s,e){return s*s*s*e}function na(s,e,t,n,i){return Ex(s,e)+Rx(s,t)+Cx(s,n)+Ix(s,i)}var ma=class extends kn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,i.x,r.x,o.x,a.x),na(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends kn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,i.x,r.x,o.x,a.x),na(e,i.y,r.y,o.y,a.y),na(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends kn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends kn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends kn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,i.x,r.x,o.x),ta(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends kn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,i.x,r.x,o.x),ta(e,i.y,r.y,o.y),ta(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Wp(a,l.x,c.x,u.x,h.x),Wp(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Qu=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:Ri,CubicBezierCurve:ma,CubicBezierCurve3:xc,EllipseCurve:fo,LineCurve:ga,LineCurve3:_c,QuadraticBezierCurve:xa,QuadraticBezierCurve3:yc,SplineCurve:_a}),vc=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Qu[i.type]().fromJSON(i))}return this}},ya=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new xa(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ma(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new fo(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},po=class extends ya{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ya().fromJSON(i))}return this}};function Px(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=J0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fx(s,e,r,t)),s.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<i;f+=t){let d=s[f],g=s[f+1];d<a&&(a=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return va(r,o,t,a,l,c,0),o}function J0(s,e,t,n,i){let r;if(i===Yx(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Xp(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Xp(o/n|0,s[o],s[o+1],r);return r&&mo(r,r.next)&&(ba(r),r=r.next),r}function hr(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(mo(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ba(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Vx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Dx(s,n,i,r):Lx(s)){e.push(l.i,s.i,c.i),ba(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Nx(hr(s),e),va(s,e,t,n,i,r,2)):o===2&&Ux(s,e,t,n,i,r):va(hr(s),e,t,n,i,r,1);break}}}function Lx(s){let e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),h=Math.min(a,l,c),f=Math.max(i,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&$o(i,a,r,l,o,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Dt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),p=ef(d,g,e,t,n),S=ef(x,m,e,t,n),y=s.prevZ,_=s.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$o(a,u,l,h,c,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&$o(a,u,l,h,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&$o(a,u,l,h,c,f,y.x,y.y)&&Dt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&$o(a,u,l,h,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Nx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!mo(n,i)&&$0(n,t,t.next,i)&&Ma(n,i)&&Ma(i,n)&&(e.push(n.i,t.i,i.i),ba(t),ba(t.next),t=s=i),t=t.next}while(t!==s);return hr(t)}function Ux(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wx(o,a)){let l=Q0(o,a);o=hr(o,o.next),l=hr(l,l.next),va(o,e,t,n,i,r,0),va(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Fx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=J0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Gx(c))}i.sort(Ox);for(let r=0;r<i.length;r++)t=Bx(i[r],t);return t}function Ox(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function Bx(s,e){let t=kx(s,e);if(!t)return e;let n=Q0(t,s);return hr(n,n.next),hr(t,t.next)}function kx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(mo(s,t))return t;do{if(mo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let h=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&j0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let h=Math.abs(i-t.y)/(n-t.x);Ma(t,s)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&zx(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function zx(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function Vx(s,e,t,n){let i=s;do i.z===0&&(i.z=ef(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Hx(i)}function Hx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function ef(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Gx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function j0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function $o(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&j0(s,e,t,n,i,r,o,a)}function Wx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Xx(s,e)&&(Ma(s,e)&&Ma(e,s)&&qx(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||mo(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function mo(s,e){return s.x===e.x&&s.y===e.y}function $0(s,e,t,n){let i=ic(Dt(s,e,t)),r=ic(Dt(s,e,n)),o=ic(Dt(t,n,s)),a=ic(Dt(t,n,e));return!!(i!==r&&o!==a||i===0&&nc(s,t,e)||r===0&&nc(s,n,e)||o===0&&nc(t,s,n)||a===0&&nc(t,e,n))}function nc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function ic(s){return s>0?1:s<0?-1:0}function Xx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&$0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ma(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function qx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Q0(s,e){let t=tf(s.i,s.x,s.y),n=tf(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xp(s,e,t,n){let i=tf(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ba(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function tf(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yx(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var nf=class{static triangulate(e,t,n=2){return Px(e,t,n)}},Ks=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];qp(e),Yp(n,e);let o=e.length;t.forEach(qp);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Yp(n,t[l]);let a=nf.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Yp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var Sa=class s extends ft{constructor(e=new po([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Xe(i,3)),this.setAttribute("uv",new Xe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Zx,y,_=!1,w,E,v,A;p&&(y=p.getSpacedPoints(u),_=!0,f=!1,w=p.computeFrenetFrames(u,!1),E=new L,v=new L,A=new L),f||(m=0,d=0,g=0,x=0);let M=a.extractPoints(c),b=M.shape,I=M.holes;if(!Ks.isClockWise(b)){b=b.reverse();for(let re=0,ie=I.length;re<ie;re++){let ee=I[re];Ks.isClockWise(ee)&&(I[re]=ee.reverse())}}function U(re){let ee=10000000000000001e-36,te=re[0];for(let N=1;N<=re.length;N++){let k=N%re.length,K=re[k],xe=K.x-te.x,fe=K.y-te.y,C=xe*xe+fe*fe,T=Math.max(Math.abs(K.x),Math.abs(K.y),Math.abs(te.x),Math.abs(te.y)),H=ee*T*T;if(C<=H){re.splice(k,1),N--;continue}te=K}}U(b),I.forEach(U);let z=I.length,F=b;for(let re=0;re<z;re++){let ie=I[re];b=b.concat(ie)}function O(re,ie,ee){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ie,ee)}let V=b.length;function G(re,ie,ee){let te,N,k,K=re.x-ie.x,xe=re.y-ie.y,fe=ee.x-re.x,C=ee.y-re.y,T=K*K+xe*xe,H=K*C-xe*fe;if(Math.abs(H)>Number.EPSILON){let Y=Math.sqrt(T),ae=Math.sqrt(fe*fe+C*C),J=ie.x-xe/Y,De=ie.y+K/Y,pe=ee.x-C/ae,Ie=ee.y+fe/ae,Pe=((pe-J)*C-(Ie-De)*fe)/(K*C-xe*fe);te=J+K*Pe-re.x,N=De+xe*Pe-re.y;let ce=te*te+N*N;if(ce<=2)return new le(te,N);k=Math.sqrt(ce/2)}else{let Y=!1;K>Number.EPSILON?fe>Number.EPSILON&&(Y=!0):K<-Number.EPSILON?fe<-Number.EPSILON&&(Y=!0):Math.sign(xe)===Math.sign(C)&&(Y=!0),Y?(te=-xe,N=K,k=Math.sqrt(T)):(te=K,N=xe,k=Math.sqrt(T/2))}return new le(te/k,N/k)}let $=[];for(let re=0,ie=F.length,ee=ie-1,te=re+1;re<ie;re++,ee++,te++)ee===ie&&(ee=0),te===ie&&(te=0),$[re]=G(F[re],F[ee],F[te]);let Q=[],oe,Ee=$.concat();for(let re=0,ie=z;re<ie;re++){let ee=I[re];oe=[];for(let te=0,N=ee.length,k=N-1,K=te+1;te<N;te++,k++,K++)k===N&&(k=0),K===N&&(K=0),oe[te]=G(ee[te],ee[k],ee[K]);Q.push(oe),Ee=Ee.concat(oe)}let Ve;if(m===0)Ve=Ks.triangulateShape(F,I);else{let re=[],ie=[];for(let ee=0;ee<m;ee++){let te=ee/m,N=d*Math.cos(te*Math.PI/2),k=g*Math.sin(te*Math.PI/2)+x;for(let K=0,xe=F.length;K<xe;K++){let fe=O(F[K],$[K],k);Ce(fe.x,fe.y,-N),te===0&&re.push(fe)}for(let K=0,xe=z;K<xe;K++){let fe=I[K];oe=Q[K];let C=[];for(let T=0,H=fe.length;T<H;T++){let Y=O(fe[T],oe[T],k);Ce(Y.x,Y.y,-N),te===0&&C.push(Y)}te===0&&ie.push(C)}}Ve=Ks.triangulateShape(re,ie)}let Je=Ve.length,Be=g+x;for(let re=0;re<V;re++){let ie=f?O(b[re],Ee[re],Be):b[re];_?(v.copy(w.normals[0]).multiplyScalar(ie.x),E.copy(w.binormals[0]).multiplyScalar(ie.y),A.copy(y[0]).add(v).add(E),Ce(A.x,A.y,A.z)):Ce(ie.x,ie.y,0)}for(let re=1;re<=u;re++)for(let ie=0;ie<V;ie++){let ee=f?O(b[ie],Ee[ie],Be):b[ie];_?(v.copy(w.normals[re]).multiplyScalar(ee.x),E.copy(w.binormals[re]).multiplyScalar(ee.y),A.copy(y[re]).add(v).add(E),Ce(A.x,A.y,A.z)):Ce(ee.x,ee.y,h/u*re)}for(let re=m-1;re>=0;re--){let ie=re/m,ee=d*Math.cos(ie*Math.PI/2),te=g*Math.sin(ie*Math.PI/2)+x;for(let N=0,k=F.length;N<k;N++){let K=O(F[N],$[N],te);Ce(K.x,K.y,h+ee)}for(let N=0,k=I.length;N<k;N++){let K=I[N];oe=Q[N];for(let xe=0,fe=K.length;xe<fe;xe++){let C=O(K[xe],oe[xe],te);_?Ce(C.x,C.y+y[u-1].y,y[u-1].x+ee):Ce(C.x,C.y,h+ee)}}}j(),ne();function j(){let re=i.length/3;if(f){let ie=0,ee=V*ie;for(let te=0;te<Je;te++){let N=Ve[te];Se(N[2]+ee,N[1]+ee,N[0]+ee)}ie=u+m*2,ee=V*ie;for(let te=0;te<Je;te++){let N=Ve[te];Se(N[0]+ee,N[1]+ee,N[2]+ee)}}else{for(let ie=0;ie<Je;ie++){let ee=Ve[ie];Se(ee[2],ee[1],ee[0])}for(let ie=0;ie<Je;ie++){let ee=Ve[ie];Se(ee[0]+V*u,ee[1]+V*u,ee[2]+V*u)}}n.addGroup(re,i.length/3-re,0)}function ne(){let re=i.length/3,ie=0;me(F,ie),ie+=F.length;for(let ee=0,te=I.length;ee<te;ee++){let N=I[ee];me(N,ie),ie+=N.length}n.addGroup(re,i.length/3-re,1)}function me(re,ie){let ee=re.length;for(;--ee>=0;){let te=ee,N=ee-1;N<0&&(N=re.length-1);for(let k=0,K=u+m*2;k<K;k++){let xe=V*k,fe=V*(k+1),C=ie+te+xe,T=ie+N+xe,H=ie+N+fe,Y=ie+te+fe;Ke(C,T,H,Y)}}}function Ce(re,ie,ee){l.push(re),l.push(ie),l.push(ee)}function Se(re,ie,ee){ct(re),ct(ie),ct(ee);let te=i.length/3,N=S.generateTopUV(n,i,te-3,te-2,te-1);D(N[0]),D(N[1]),D(N[2])}function Ke(re,ie,ee,te){ct(re),ct(ie),ct(te),ct(ie),ct(ee),ct(te);let N=i.length/3,k=S.generateSideWallUV(n,i,N-6,N-3,N-2,N-1);D(k[0]),D(k[1]),D(k[3]),D(k[1]),D(k[2]),D(k[3])}function ct(re){i.push(l[re*3+0]),i.push(l[re*3+1]),i.push(l[re*3+2])}function D(re){r.push(re.x),r.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Qu[i.type]().fromJSON(i)),new s(n,e.options)}},Zx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new le(r,o),new le(a,l),new le(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[i*3],d=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-h),new le(f,1-g),new le(x,1-p)]:[new le(a,1-l),new le(u,1-h),new le(d,1-g),new le(m,1-p)]}};function Kx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wa=class s extends pa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Ta=class s extends pa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Ci=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,f=t/l,d=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let S=p*f-o;for(let y=0;y<c;y++){let _=y*h-r;g.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,_=S+c*(p+1),w=S+1+c*(p+1),E=S+1+c*p;d.push(y,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Aa=class s extends ft{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/i,d=new L,g=new le;for(let x=0;x<=i;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=h*Math.cos(p),d.y=h*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<i;x++){let m=x*(n+1);for(let p=0;p<n;p++){let S=p+m,y=S,_=S+n+1,w=S+n+2,E=S+1;a.push(y,_,E),a.push(_,w,E)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ur=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new L,f=new L,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(i+E*r)*Math.sin(o+y*a),h.y=e*Math.cos(o+y*a),h.z=e*Math.sin(i+E*r)*Math.sin(o+y*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(E+_,1-y),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=u[p][S+1],_=u[p][S],w=u[p+1][S],E=u[p+1][S+1];(p!==0||o>0)&&d.push(y,_,E),(p!==n-1||l<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ea=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new L,h=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=i;g++){let x=g/i*r,m=d/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=i;g++){let x=(i+1)*d+g-1,m=(i+1)*(d-1)+g-1,p=(i+1)*(d-1)+g,S=(i+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fr=class extends un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wn=class extends fr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ra=class extends un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ae(16777215),this.specular=new Ae(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mc=class extends un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sc(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Jx(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function jx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Zp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function em(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var ji=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends ji{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ys,endingEnd:Ys}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zs:r=e,a=2*t-n;break;case ia:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zs:o=e,l=2*n-t;break;case ia:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+S*o[c+w]+y*o[l+w]+_*o[h+w];return r}},Ca=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*h+o[l+f]*u;return r}},wc=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sc(t,this.TimeBufferType),this.values=sc(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sc(e.times,Array),values:sc(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case Qs:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return Qs;case this.InterpolantFactoryMethodSmooth:return rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Jx(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,f=h-n,d=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Qs;var $i=class extends Tn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=$s;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};Ia.prototype.ValueTypeName="color";var Ii=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};Ii.prototype.ValueTypeName="number";var Tc=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Vt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Pi=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=$s;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Tn{constructor(e,t,n,i){super(e,t,n,i)}};Li.prototype.ValueTypeName="vector";var dr=class{constructor(e="",t=-1,n=[],i=bh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Qx(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Tn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=jx(l);l=Zp(l,1,u),c=Zp(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ii(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],f=i[h];f||(i[h]=f=[]),f.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,d,g,x){if(d.length!==0){let m=[],p=[];em(d,m,p,g),m.length!==0&&x.push(new h(f,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let f=c[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let x=0;x<f[g].morphTargets.length;x++)d[f[g].morphTargets[x]]=-1;for(let x in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let y=f[g];m.push(y.time),p.push(y.morphTarget===x?1:0)}i.push(new Ii(".morphTargetInfluence["+x+"]",m,p))}l=d.length*o}else{let d=".bones["+t[h].name+"]";n(Li,d+".position",f,"pos",i),n(Pi,d+".quaternion",f,"rot",i),n(Li,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $x(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ii;case"vector":case"vector2":case"vector3":case"vector4":return Li;case"color":return Ia;case"quaternion":return Pi;case"bool":case"boolean":return $i;case"string":return Qi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Qx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$x(s.type);if(s.times===void 0){let t=[],n=[];em(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Si={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Ac=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tm=new Ac,Di=class{constructor(e){this.manager=e!==void 0?e:tm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Di.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi={},sf=class extends Error{constructor(e,t){super(e),this.response=t}},go=class extends Di{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Xi[e]!==void 0){Xi[e].push({onLoad:t,onProgress:n,onError:i});return}Xi[e]=[],Xi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=Xi[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,x=0,m=new ReadableStream({start(p){S();function S(){h.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:d});for(let E=0,v=u.length;E<v;E++){let A=u[E];A.onProgress&&A.onProgress(w)}p.enqueue(_),S()}},y=>{p.error(y)})}}});return new Response(m)}else throw new sf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{Si.add(`file:${e}`,c);let u=Xi[e];delete Xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onLoad&&d.onLoad(c)}}).catch(c=>{let u=Xi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Xi[e];for(let h=0,f=u.length;h<f;h++){let d=u[h];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var eo=new WeakMap,Ec=class extends Di{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Si.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=eo.get(o);h===void 0&&(h=[],eo.set(o,h)),h.push({onLoad:t,onError:i})}return o}let a=so("img");function l(){u(),t&&t(this);let h=eo.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onLoad&&d.onLoad(this)}eo.delete(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),Si.remove(`image:${e}`);let f=eo.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(h)}eo.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Pa=class extends Di{constructor(e){super(e)}load(e,t,n,i){let r=new Xt,o=new Ec(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},pr=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},La=class extends pr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new Ye,Kp=new L,Jp=new L,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Kp),Jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jp),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rf=class extends Da{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=er*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Na=class extends pr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},jp=new Ye,jo=new L,Zu=new L,of=class extends Da{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),jo.setFromMatrixPosition(e.matrixWorld),n.position.copy(jo),Zu.copy(n.position),Zu.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zu),n.updateMatrixWorld(),i.makeTranslation(-jo.x,-jo.y,-jo.z),jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp,n.coordinateSystem,n.reversedDepth)}},Ua=class extends pr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jn=class extends la{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},af=class extends Da{constructor(){super(new Jn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new af}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var es=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ku=new WeakMap,Fa=class extends Di{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Si.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ku.has(o)===!0)i&&i(Ku.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Si.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ku.set(l,c),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Rc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){Vt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let o=this._workIndex*r;Vt.multiplyQuaternionsFlat(e,o,e,t,e,n),Vt.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){let o=1-i;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*i}}},Cf="\\[\\]\\.:\\/",e1=new RegExp("["+Cf+"]","g"),If="[^"+Cf+"]",t1="[^"+Cf.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",If),i1=/(WCOD+)?/.source.replace("WCOD",t1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",If),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",If),o1=new RegExp("^"+n1+i1+s1+r1+"$"),a1=["material","materials","bones","map"],lf=class{constructor(e,t,n){let i=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e1,"")}static parseTrackName(e){let t=o1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);a1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=lf;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ic=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ys,endingEnd:Ys};for(let c=0;c!==o;++c){let u=r[c].createInterpolant(null);a[c]=u,u.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=L0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case N0:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulateAdditive(a);break;case bh:default:for(let u=0,h=l.length;u!==h;++u)l[u].evaluate(o),c[u].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,o=n===D0;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===P0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){let a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=Zs,i.endingEnd=Zs):(e?i.endingStart=this.zeroSlopeAtStart?Zs:Ys:i.endingStart=ia,t?i.endingEnd=this.zeroSlopeAtEnd?Zs:Ys:i.endingEnd=ia)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},l1=new Float32Array(1),Oa=class extends Ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,u=c[l];u===void 0&&(u={},c[l]=u);for(let h=0;h!==r;++h){let f=i[h],d=f.name,g=u[d];if(g!==void 0)++g.referenceCount,o[h]=g;else{if(g=o[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let x=t&&t._propertyBindings[h].binding.parsedPath;g=new Cc(xt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],u=e._byClipCacheIndex;c._byClipCacheIndex=u,l[u]=c,l.pop(),e._byClipCacheIndex=null;let h=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete h[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ca(new Float32Array(2),new Float32Array(2),1,l1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,o=typeof e=="string"?dr.findByName(i,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=bh),l!==void 0){let h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let u=new Ic(this,o,t,n);return this._bindAction(u,c),this._addInactiveAction(u,a,r),u}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?dr.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let u=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var $p=new Ye,Ba=class{constructor(e,t,n=0,i=1/0){this.ray=new _s(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ao,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return $p.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($p),this}intersectObject(e,t=!0,n=[]){return cf(e,this,n,t),n.sort(Qp),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)cf(e[i],this,n,t);return n.sort(Qp),n}};function Qp(s,e){return s.distance-e.distance}function cf(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)cf(r[o],e,t,!0)}}var ka=class extends uo{constructor(e=10,t=10,n=4473924,i=8947848){n=new Ae(n),i=new Ae(i);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let u=new ft;u.setAttribute("position",new Xe(l,3)),u.setAttribute("color",new Xe(c,3));let h=new or({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function Pf(s,e,t,n){let i=c1(n);switch(t){case yf:return s*e;case bo:return s*e/i.components*i.byteLength;case Xc:return s*e/i.components*i.byteLength;case Mf:return s*e*2/i.components*i.byteLength;case qc:return s*e*2/i.components*i.byteLength;case vf:return s*e*3/i.components*i.byteLength;case Vn:return s*e*4/i.components*i.byteLength;case Yc:return s*e*4/i.components*i.byteLength;case Va:case Ha:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ga:case Wa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Kc:case jc:return Math.max(s,16)*Math.max(e,8)/4;case Zc:case Jc:return Math.max(s,8)*Math.max(e,8)/2;case $c:case Qc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case th:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case nh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ih:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case sh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case rh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case oh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ah:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case lh:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ch:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case uh:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case fh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case dh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ph:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case mh:case gh:case xh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case _h:case yh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vh:case Mh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c1(s){switch(s){case hi:case mf:return{byteLength:1,components:1};case _o:case gf:case yo:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case ws:case Hc:case jn:return{byteLength:4,components:1};case xf:case _f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tm(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function u1(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){let g=h[f],x=h[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){let x=h[d];s.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,p1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,y1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,T1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,A1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,U1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,F1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,O1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,K1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,s_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,r_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,u_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,M_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,U_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Q_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,oy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,uy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_y=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,by=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ty=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ay=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ry=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Ly=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Dy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ny=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,By=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ky=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,et={alphahash_fragment:f1,alphahash_pars_fragment:d1,alphamap_fragment:p1,alphamap_pars_fragment:m1,alphatest_fragment:g1,alphatest_pars_fragment:x1,aomap_fragment:_1,aomap_pars_fragment:y1,batching_pars_vertex:v1,batching_vertex:M1,begin_vertex:b1,beginnormal_vertex:S1,bsdfs:w1,iridescence_fragment:T1,bumpmap_pars_fragment:A1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:R1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:I1,color_fragment:P1,color_pars_fragment:L1,color_pars_vertex:D1,color_vertex:N1,common:U1,cube_uv_reflection_fragment:F1,defaultnormal_vertex:O1,displacementmap_pars_vertex:B1,displacementmap_vertex:k1,emissivemap_fragment:z1,emissivemap_pars_fragment:V1,colorspace_fragment:H1,colorspace_pars_fragment:G1,envmap_fragment:W1,envmap_common_pars_fragment:X1,envmap_pars_fragment:q1,envmap_pars_vertex:Y1,envmap_physical_pars_fragment:s_,envmap_vertex:Z1,fog_vertex:K1,fog_pars_vertex:J1,fog_fragment:j1,fog_pars_fragment:$1,gradientmap_pars_fragment:Q1,lightmap_pars_fragment:e_,lights_lambert_fragment:t_,lights_lambert_pars_fragment:n_,lights_pars_begin:i_,lights_toon_fragment:r_,lights_toon_pars_fragment:o_,lights_phong_fragment:a_,lights_phong_pars_fragment:l_,lights_physical_fragment:c_,lights_physical_pars_fragment:h_,lights_fragment_begin:u_,lights_fragment_maps:f_,lights_fragment_end:d_,logdepthbuf_fragment:p_,logdepthbuf_pars_fragment:m_,logdepthbuf_pars_vertex:g_,logdepthbuf_vertex:x_,map_fragment:__,map_pars_fragment:y_,map_particle_fragment:v_,map_particle_pars_fragment:M_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:S_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:E_,morphtarget_vertex:R_,normal_fragment_begin:C_,normal_fragment_maps:I_,normal_pars_fragment:P_,normal_pars_vertex:L_,normal_vertex:D_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:U_,clearcoat_normal_fragment_maps:F_,clearcoat_pars_fragment:O_,iridescence_pars_fragment:B_,opaque_fragment:k_,packing:z_,premultiplied_alpha_fragment:V_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:W_,roughnessmap_fragment:X_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:Z_,shadowmap_vertex:K_,shadowmask_pars_fragment:J_,skinbase_vertex:j_,skinning_pars_vertex:$_,skinning_vertex:Q_,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:oy,uv_pars_fragment:ay,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:hy,background_vert:uy,background_frag:fy,backgroundCube_vert:dy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:xy,depth_frag:_y,distanceRGBA_vert:yy,distanceRGBA_frag:vy,equirect_vert:My,equirect_frag:by,linedashed_vert:Sy,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ay,meshlambert_vert:Ey,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Vy,shadow_frag:Hy,sprite_vert:Gy,sprite_frag:Wy},_e={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ui={basic:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ae(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:fn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:fn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:fn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Ae(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:fn([_e.points,_e.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:fn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:fn([_e.common,_e.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:fn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:fn([_e.sprite,_e.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:fn([_e.common,_e.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:fn([_e.lights,_e.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Ui.physical={uniforms:fn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var wh={r:0,b:0,g:0},yr=new Sn,Xy=new Ye;function qy(s,e,t,n,i,r,o){let a=new Ae(0),l=r===!0?0:1,c,u,h=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,w=g(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,_){let w=g(_);w&&(w.isCubeTexture||w.mapping===za)?(u===void 0&&(u=new lt(new Ai(1,1,1),new Ct({name:"BackgroundCubeMaterial",uniforms:_r(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,v,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),yr.copy(_.backgroundRotation),yr.x*=-1,yr.y*=-1,yr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(yr.y*=-1,yr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(yr)),u.material.toneMapped=ot.getTransfer(w.colorSpace)!==yt,(h!==w||f!==w.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new lt(new Ci(2,2),new Ct({name:"BackgroundMaterial",uniforms:_r(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ot.getTransfer(w.colorSpace)!==yt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||f!==w.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,f=w.version,d=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(wh,Ef(s)),n.buffers.color.setClear(wh.r,wh.g,wh.b,_,o)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:m,dispose:S}}function Yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(b,I,P,U,z){let F=!1,O=h(U,P,I);r!==O&&(r=O,c(r.object)),F=d(b,U,P,z),F&&g(b,U,P,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,_(b,I,P,U),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(b){return s.bindVertexArray(b)}function u(b){return s.deleteVertexArray(b)}function h(b,I,P){let U=P.wireframe===!0,z=n[b.id];z===void 0&&(z={},n[b.id]=z);let F=z[I.id];F===void 0&&(F={},z[I.id]=F);let O=F[U];return O===void 0&&(O=f(l()),F[U]=O),O}function f(b){let I=[],P=[],U=[];for(let z=0;z<t;z++)I[z]=0,P[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:b,attributes:{},index:null}}function d(b,I,P,U){let z=r.attributes,F=I.attributes,O=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let Q=z[G],oe=F[G];if(oe===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function g(b,I,P,U){let z={},F=I.attributes,O=0,V=P.getAttributes();for(let G in V)if(V[G].location>=0){let Q=F[G];Q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor));let oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),z[G]=oe,O++}r.attributes=z,r.attributesNum=O,r.index=U}function x(){let b=r.newAttributes;for(let I=0,P=b.length;I<P;I++)b[I]=0}function m(b){p(b,0)}function p(b,I){let P=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;P[b]=1,U[b]===0&&(s.enableVertexAttribArray(b),U[b]=1),z[b]!==I&&(s.vertexAttribDivisor(b,I),z[b]=I)}function S(){let b=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==b[P]&&(s.disableVertexAttribArray(P),I[P]=0)}function y(b,I,P,U,z,F,O){O===!0?s.vertexAttribIPointer(b,I,P,z,F):s.vertexAttribPointer(b,I,P,U,z,F)}function _(b,I,P,U){x();let z=U.attributes,F=P.getAttributes(),O=I.defaultAttributeValues;for(let V in F){let G=F[V];if(G.location>=0){let $=z[V];if($===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&($=b.instanceColor)),$!==void 0){let Q=$.normalized,oe=$.itemSize,Ee=e.get($);if(Ee===void 0)continue;let Ve=Ee.buffer,Je=Ee.type,Be=Ee.bytesPerElement,j=Je===s.INT||Je===s.UNSIGNED_INT||$.gpuType===Hc;if($.isInterleavedBufferAttribute){let ne=$.data,me=ne.stride,Ce=$.offset;if(ne.isInstancedInterleavedBuffer){for(let Se=0;Se<G.locationSize;Se++)p(G.location+Se,ne.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let Se=0;Se<G.locationSize;Se++)m(G.location+Se);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let Se=0;Se<G.locationSize;Se++)y(G.location+Se,oe/G.locationSize,Je,Q,me*Be,(Ce+oe/G.locationSize*Se)*Be,j)}else{if($.isInstancedBufferAttribute){for(let ne=0;ne<G.locationSize;ne++)p(G.location+ne,$.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ne=0;ne<G.locationSize;ne++)m(G.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Ve);for(let ne=0;ne<G.locationSize;ne++)y(G.location+ne,oe/G.locationSize,Je,Q,oe*Be,oe/G.locationSize*ne*Be,j)}}else if(O!==void 0){let Q=O[V];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(G.location,Q);break;case 3:s.vertexAttrib3fv(G.location,Q);break;case 4:s.vertexAttrib4fv(G.location,Q);break;default:s.vertexAttrib1fv(G.location,Q)}}}}S()}function w(){A();for(let b in n){let I=n[b];for(let P in I){let U=I[P];for(let z in U)u(U[z].object),delete U[z];delete I[P]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let P in I){let U=I[P];for(let z in U)u(U[z].object),delete U[z];delete I[P]}delete n[b.id]}function v(b){for(let I in n){let P=n[I];if(P[b.id]===void 0)continue;let U=P[b.id];for(let z in U)u(U[z].object),delete U[z];delete P[b.id]}}function A(){M(),o=!0,r!==i&&(r=i,c(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Zy(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];t.update(d,n,1)}function l(c,u,h,f){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ky(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Vn&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let A=v===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==jn&&!A)}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function Jy(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Yn,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let S=r?0:n,y=S*4,_=p.clippingState||null;l.value=_,_=u(g,f,y,d);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(h[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jy(s){let e=new WeakMap;function t(o,a){return a===kc?o.mapping=mr:a===zc&&(o.mapping=gr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===kc||a===zc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new dc(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var To=4,nm=[.125,.215,.35,.446,.526,.582],br=20,Lf=new Jn,im=new Ae,Df=null,Nf=0,Uf=0,Ff=!1,Mr=(1+Math.sqrt(5))/2,wo=1/Mr,sm=[new L(-Mr,wo,0),new L(Mr,wo,0),new L(-wo,0,Mr),new L(wo,0,Mr),new L(0,Mr,-wo),new L(0,Mr,wo),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],$y=new L,Eh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=$y}=r;Df=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=om(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Df,Nf,Uf),this._renderer.xr.enabled=Ff,e.scissorTest=!1,Th(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mr||e.mapping===gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Df=this._renderer.getRenderTarget(),Nf=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Ff=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:yo,format:Vn,colorSpace:tn,depthBuffer:!1},i=rm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(r)),this._blurMaterial=ev(r,e,t)}return i}_compileMaterial(e){let t=new lt(this._lodPlanes[0],e);this._renderer.compile(t,Lf)}_sceneToCubeUV(e,t,n,i,r){let l=new zt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(im),h.toneMapping=ns,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let x=new qt({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),m=new lt(new Ai,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(im),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[y]));let w=this._cubeSize;Th(i,_*w,y>2?w:0,w,w),h.setRenderTarget(i),p&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===mr||e.mapping===gr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=am()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=om());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new lt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Th(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Lf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sm[(i-r-1)%sm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new lt(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*br-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):br;m>br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${br}`);let p=[],S=0;for(let v=0;v<br;++v){let A=v/x,M=Math.exp(-A*A/2);p.push(M),v===0?S+=M:v<m&&(S+=2*M)}for(let v=0;v<p.length;v++)p[v]=p[v]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[i],w=3*_*(i>y-To?i-y+To:0),E=4*(this._cubeSize-_);Th(t,w,E,3*_,2*_),l.setRenderTarget(t),l.render(h,Lf)}};function Qy(s){let e=[],t=[],n=[],i=s,r=s-To+1+nm.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-To?l=nm[o-s+To-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let E=0;E<d;E++){let v=E%3*2/3-1,A=E>2?0:-1,M=[v,A,0,v+2/3,A,0,v+2/3,A+1,0,v,A,0,v+2/3,A+1,0,v,A+1,0];S.set(M,x*g*E),y.set(f,m*g*E);let b=[E,E,E,E,E,E];_.set(b,p*g*E)}let w=new ft;w.setAttribute("position",new Ht(S,x)),w.setAttribute("uv",new Ht(y,m)),w.setAttribute("faceIndex",new Ht(_,p)),e.push(w),i>To&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rm(s,e,t){let n=new Kn(s,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Th(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function ev(s,e,t){let n=new Float32Array(br),i=new L(0,1,0);return new Ct({name:"SphericalGaussianBlur",defines:{n:br,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function om(){return new Ct({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function am(){return new Ct({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function qf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function tv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===kc||l===zc,u=l===mr||l===gr;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Eh(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&i(d)?(t===null&&(t=new Eh(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function nv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function iv(s,e,t,n){let i={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete i[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let d in f)e.update(f[d],s.ARRAY_BUFFER)}function c(h){let f=[],d=h.index,g=h.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let y=0,_=S.length;y<_;y+=3){let w=S[y+0],E=S[y+1],v=S[y+2];f.push(w,E,E,v,v,w)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let w=y+0,E=y+1,v=y+2;f.push(w,E,E,v,v,w)}}else return;let m=new(Af(f)?aa:tr)(f,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let f=r.get(h);if(f){let d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function sv(s,e,t){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(s.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function h(f,d,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function rv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ov(s,e,t){let n=new WeakMap,i=new at;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let M=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*h),v=new oa(E,_,w,h);v.type=jn,v.needsUpdate=!0;let A=y*4;for(let b=0;b<h;b++){let I=m[b],P=p[b],U=S[b],z=_*w*4*b;for(let F=0;F<I.count;F++){let O=F*A;d===!0&&(i.fromBufferAttribute(I,F),E[z+O+0]=i.x,E[z+O+1]=i.y,E[z+O+2]=i.z,E[z+O+3]=0),g===!0&&(i.fromBufferAttribute(P,F),E[z+O+4]=i.x,E[z+O+5]=i.y,E[z+O+6]=i.z,E[z+O+7]=0),x===!0&&(i.fromBufferAttribute(U,F),E[z+O+8]=i.x,E[z+O+9]=i.y,E[z+O+10]=i.z,E[z+O+11]=U.itemSize===4?i.w:1)}}f={count:h,texture:v,size:new le(_,w)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function av(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Am=new Xt,lm=new fa(1,1),Em=new oa,Rm=new uc,Cm=new ca,cm=[],hm=[],um=new Float32Array(16),fm=new Float32Array(9),dm=new Float32Array(4);function Eo(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=cm[i];if(r===void 0&&(r=new Float32Array(i),cm[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Yt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Zt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ch(s,e){let t=hm[e];t===void 0&&(t=new Int32Array(e),hm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function lv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2fv(this.addr,e),Zt(t,e)}}function hv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;s.uniform3fv(this.addr,e),Zt(t,e)}}function uv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4fv(this.addr,e),Zt(t,e)}}function fv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;dm.set(n),s.uniformMatrix2fv(this.addr,!1,dm),Zt(t,n)}}function dv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;fm.set(n),s.uniformMatrix3fv(this.addr,!1,fm),Zt(t,n)}}function pv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;um.set(n),s.uniformMatrix4fv(this.addr,!1,um),Zt(t,n)}}function mv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2iv(this.addr,e),Zt(t,e)}}function xv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3iv(this.addr,e),Zt(t,e)}}function _v(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4iv(this.addr,e),Zt(t,e)}}function yv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;s.uniform2uiv(this.addr,e),Zt(t,e)}}function Mv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;s.uniform3uiv(this.addr,e),Zt(t,e)}}function bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;s.uniform4uiv(this.addr,e),Zt(t,e)}}function Sv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lm.compareFunction=Sf,r=lm):r=Am,t.setTexture2D(e||r,i)}function wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Rm,i)}function Tv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Cm,i)}function Av(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Em,i)}function Ev(s){switch(s){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return vv;case 36295:return Mv;case 36296:return bv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return Av}}function Rv(s,e){s.uniform1fv(this.addr,e)}function Cv(s,e){let t=Eo(e,this.size,2);s.uniform2fv(this.addr,t)}function Iv(s,e){let t=Eo(e,this.size,3);s.uniform3fv(this.addr,t)}function Pv(s,e){let t=Eo(e,this.size,4);s.uniform4fv(this.addr,t)}function Lv(s,e){let t=Eo(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Dv(s,e){let t=Eo(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Nv(s,e){let t=Eo(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Uv(s,e){s.uniform1iv(this.addr,e)}function Fv(s,e){s.uniform2iv(this.addr,e)}function Ov(s,e){s.uniform3iv(this.addr,e)}function Bv(s,e){s.uniform4iv(this.addr,e)}function kv(s,e){s.uniform1uiv(this.addr,e)}function zv(s,e){s.uniform2uiv(this.addr,e)}function Vv(s,e){s.uniform3uiv(this.addr,e)}function Hv(s,e){s.uniform4uiv(this.addr,e)}function Gv(s,e,t){let n=this.cache,i=e.length,r=Ch(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Am,r[o])}function Wv(s,e,t){let n=this.cache,i=e.length,r=Ch(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Rm,r[o])}function Xv(s,e,t){let n=this.cache,i=e.length,r=Ch(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Cm,r[o])}function qv(s,e,t){let n=this.cache,i=e.length,r=Ch(t,i);Yt(n,r)||(s.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Em,r[o])}function Yv(s){switch(s){case 5126:return Rv;case 35664:return Cv;case 35665:return Iv;case 35666:return Pv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return kv;case 36294:return zv;case 36295:return Vv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var Bf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ev(t.type)}},kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}},zf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function pm(s,e){s.seq.push(e),s.map[e.id]=e}function Zv(s,e,t){let n=s.name,i=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){pm(t,c===void 0?new Bf(a,s,e):new kf(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new zf(a),pm(t,h)),t=h}}}var Ao=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Zv(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function mm(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Kv=37297,Jv=0;function jv(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gm=new je;function $v(s){ot._getMatrix(gm,ot.workingColorSpace,s);let e=`mat3( ${gm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case sa:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+jv(s.getShaderSource(e),a)}else return r}function Qv(s,e){let t=$v(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function eM(s,e){let t;switch(e){case S0:t="Linear";break;case w0:t="Reinhard";break;case T0:t="Cineon";break;case A0:t="ACESFilmic";break;case R0:t="AgX";break;case C0:t="Neutral";break;case E0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ah=new L;function tM(){ot.getLuminanceCoefficients(Ah);let s=Ah.x.toFixed(4),e=Ah.y.toFixed(4),t=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qa).join(`
`)}function iM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function sM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function qa(s){return s!==""}function _m(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ym(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(s){return s.replace(rM,aM)}var oM=new Map;function aM(s,e){let t=et[e];if(t===void 0){let n=oM.get(e);if(n!==void 0)t=et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Vf(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vm(s){return s.replace(lM,cM)}function cM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Mm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hM(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===n0?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Ni&&(e="SHADOWMAP_TYPE_VSM"),e}function uM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case mr:case gr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function fM(s){let e="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===gr&&(e="ENVMAP_MODE_REFRACTION"),e}function dM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Bc:e="ENVMAP_BLENDING_MULTIPLY";break;case M0:e="ENVMAP_BLENDING_MIX";break;case b0:e="ENVMAP_BLENDING_ADD";break}return e}function pM(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function mM(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=hM(t),c=uM(t),u=fM(t),h=dM(t),f=pM(t),d=nM(t),g=iM(r),x=i.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qa).join(`
`),p.length>0&&(p+=`
`)):(m=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qa).join(`
`),p=[Mm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?et.tonemapping_pars_fragment:"",t.toneMapping!==ns?eM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,Qv("linearToOutputTexel",t.outputColorSpace),tM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qa).join(`
`)),o=Vf(o),o=_m(o,t),o=ym(o,t),a=Vf(a),a=_m(a,t),a=ym(a,t),o=vm(o),a=vm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,_=S+p+a,w=mm(i,i.VERTEX_SHADER,y),E=mm(i,i.FRAGMENT_SHADER,_);i.attachShader(x,w),i.attachShader(x,E),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function v(I){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(x)||"",U=i.getShaderInfoLog(w)||"",z=i.getShaderInfoLog(E)||"",F=P.trim(),O=U.trim(),V=z.trim(),G=!0,$=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(G=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,w,E);else{let Q=xm(i,w,"vertex"),oe=xm(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+Q+`
`+oe)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||V==="")&&($=!1);$&&(I.diagnostics={runnable:G,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(w),i.deleteShader(E),A=new Ao(i,x),M=sM(i,x)}let A;this.getUniforms=function(){return A===void 0&&v(this),A};let M;this.getAttributes=function(){return M===void 0&&v(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(x,Kv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var gM=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Gf(e),t.set(e,n)),n}},Gf=class{constructor(e){this.id=gM++,this.code=e,this.usedTimes=0}};function xM(s,e,t,n,i,r,o){let a=new ao,l=new Hf,c=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,d=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,b,I,P,U){let z=P.fog,F=U.geometry,O=M.isMeshStandardMaterial?P.environment:null,V=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),G=V&&V.mapping===za?V.image.height:null,$=g[M.type];M.precision!==null&&(d=i.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,oe=Q!==void 0?Q.length:0,Ee=0;F.morphAttributes.position!==void 0&&(Ee=1),F.morphAttributes.normal!==void 0&&(Ee=2),F.morphAttributes.color!==void 0&&(Ee=3);let Ve,Je,Be,j;if($){let gt=Ui[$];Ve=gt.vertexShader,Je=gt.fragmentShader}else Ve=M.vertexShader,Je=M.fragmentShader,l.update(M),Be=l.getVertexShaderID(M),j=l.getFragmentShaderID(M);let ne=s.getRenderTarget(),me=s.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,Se=U.isBatchedMesh===!0,Ke=!!M.map,ct=!!M.matcap,D=!!V,re=!!M.aoMap,ie=!!M.lightMap,ee=!!M.bumpMap,te=!!M.normalMap,N=!!M.displacementMap,k=!!M.emissiveMap,K=!!M.metalnessMap,xe=!!M.roughnessMap,fe=M.anisotropy>0,C=M.clearcoat>0,T=M.dispersion>0,H=M.iridescence>0,Y=M.sheen>0,ae=M.transmission>0,J=fe&&!!M.anisotropyMap,De=C&&!!M.clearcoatMap,pe=C&&!!M.clearcoatNormalMap,Ie=C&&!!M.clearcoatRoughnessMap,Pe=H&&!!M.iridescenceMap,ce=H&&!!M.iridescenceThicknessMap,be=Y&&!!M.sheenColorMap,Ge=Y&&!!M.sheenRoughnessMap,Ne=!!M.specularMap,ye=!!M.specularColorMap,Qe=!!M.specularIntensityMap,B=ae&&!!M.transmissionMap,de=ae&&!!M.thicknessMap,ge=!!M.gradientMap,Te=!!M.alphaMap,he=M.alphaTest>0,se=!!M.alphaHash,Le=!!M.extensions,$e=ns;M.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&($e=s.toneMapping);let At={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:Ve,fragmentShader:Je,defines:M.defines,customVertexShaderID:Be,customFragmentShaderID:j,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Se,batchingColor:Se&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:tn,alphaToCoverage:!!M.alphaToCoverage,map:Ke,matcap:ct,envMap:D,envMapMode:D&&V.mapping,envMapCubeUVHeight:G,aoMap:re,lightMap:ie,bumpMap:ee,normalMap:te,displacementMap:f&&N,emissiveMap:k,normalMapObjectSpace:te&&M.normalMapType===O0,normalMapTangentSpace:te&&M.normalMapType===Sh,metalnessMap:K,roughnessMap:xe,anisotropy:fe,anisotropyMap:J,clearcoat:C,clearcoatMap:De,clearcoatNormalMap:pe,clearcoatRoughnessMap:Ie,dispersion:T,iridescence:H,iridescenceMap:Pe,iridescenceThicknessMap:ce,sheen:Y,sheenColorMap:be,sheenRoughnessMap:Ge,specularMap:Ne,specularColorMap:ye,specularIntensityMap:Qe,transmission:ae,transmissionMap:B,thicknessMap:de,gradientMap:ge,opaque:M.transparent===!1&&M.blending===Js&&M.alphaToCoverage===!1,alphaMap:Te,alphaTest:he,alphaHash:se,combine:M.combine,mapUv:Ke&&x(M.map.channel),aoMapUv:re&&x(M.aoMap.channel),lightMapUv:ie&&x(M.lightMap.channel),bumpMapUv:ee&&x(M.bumpMap.channel),normalMapUv:te&&x(M.normalMap.channel),displacementMapUv:N&&x(M.displacementMap.channel),emissiveMapUv:k&&x(M.emissiveMap.channel),metalnessMapUv:K&&x(M.metalnessMap.channel),roughnessMapUv:xe&&x(M.roughnessMap.channel),anisotropyMapUv:J&&x(M.anisotropyMap.channel),clearcoatMapUv:De&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:be&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(M.sheenRoughnessMap.channel),specularMapUv:Ne&&x(M.specularMap.channel),specularColorMapUv:ye&&x(M.specularColorMap.channel),specularIntensityMapUv:Qe&&x(M.specularIntensityMap.channel),transmissionMapUv:B&&x(M.transmissionMap.channel),thicknessMapUv:de&&x(M.thicknessMap.channel),alphaMapUv:Te&&x(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(te||fe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!F.attributes.uv&&(Ke||Te),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:U.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:Ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:Ke&&M.map.isVideoTexture===!0&&ot.getTransfer(M.map.colorSpace)===yt,decodeVideoTextureEmissive:k&&M.emissiveMap.isVideoTexture===!0&&ot.getTransfer(M.emissiveMap.colorSpace)===yt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Et,flipSided:M.side===nn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Le&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&M.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function p(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)b.push(I),b.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(S(b,M),y(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function _(M){let b=g[M.type],I;if(b){let P=Ui[b];I=Z0.clone(P.uniforms)}else I=M.uniforms;return I}function w(M,b){let I;for(let P=0,U=u.length;P<U;P++){let z=u[P];if(z.cacheKey===b){I=z,++I.usedTimes;break}}return I===void 0&&(I=new mM(s,b,M,r),u.push(I)),I}function E(M){if(--M.usedTimes===0){let b=u.indexOf(M);u[b]=u[u.length-1],u.pop(),M.destroy()}}function v(M){l.remove(M)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:v,programs:u,dispose:A}}function _M(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function yM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Sm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,f,d,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):t.push(p)}function l(h,f,d,g,x,m){let p=o(h,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||yM),n.length>1&&n.sort(f||bm),i.length>1&&i.sort(f||bm)}function u(){for(let h=e,f=s.length;h<f;h++){let d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function vM(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Sm,s.set(n,[o])):i>=r.length?(o=new Sm,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function MM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ae};break;case"SpotLight":t={position:new L,direction:new L,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function bM(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var SM=0;function wM(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function TM(s){let e=new MM,t=bM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Ye,o=new Ye;function a(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,y=0,_=0,w=0,E=0,v=0;c.sort(wM);for(let M=0,b=c.length;M<b;M++){let I=c[M],P=I.color,U=I.intensity,z=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=P.r*U,h+=P.g*U,f+=P.b*U;else if(I.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(I.sh.coefficients[O],U);v++}else if(I.isDirectionalLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,G=t.get(I);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=O,d++}else if(I.isSpotLight){let O=e.get(I);O.position.setFromMatrixPosition(I.matrixWorld),O.color.copy(P).multiplyScalar(U),O.distance=z,O.coneCos=Math.cos(I.angle),O.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),O.decay=I.decay,n.spot[x]=O;let V=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,V.updateMatrices(I),I.castShadow&&E++),n.spotLightMatrix[x]=V.matrix,I.castShadow){let G=t.get(I);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=F,_++}x++}else if(I.isRectAreaLight){let O=e.get(I);O.color.copy(P).multiplyScalar(U),O.halfWidth.set(I.width*.5,0,0),O.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=O,m++}else if(I.isPointLight){let O=e.get(I);if(O.color.copy(I.color).multiplyScalar(I.intensity),O.distance=I.distance,O.decay=I.decay,I.castShadow){let V=I.shadow,G=t.get(I);G.shadowIntensity=V.intensity,G.shadowBias=V.bias,G.shadowNormalBias=V.normalBias,G.shadowRadius=V.radius,G.shadowMapSize=V.mapSize,G.shadowCameraNear=V.camera.near,G.shadowCameraFar=V.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=O,g++}else if(I.isHemisphereLight){let O=e.get(I);O.skyColor.copy(I.color).multiplyScalar(U),O.groundColor.copy(I.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==v)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=v,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=v,n.version=SM++)}function l(c,u){let h=0,f=0,d=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),h++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function wm(s){let e=new TM(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function AM(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new wm(s),e.set(i,[a])):r>=o.length?(a=new wm(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var EM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function CM(s,e,t){let n=new ho,i=new le,r=new le,o=new at,a=new Mc({depthPacking:F0}),l=new bc,c={},u=t.maxTextureSize,h={[On]:nn,[nn]:On,[Et]:Et},f=new Ct({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:EM,fragmentShader:RM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new lt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uf;let p=this.type;this.render=function(E,v,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),b=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),P=s.state;P.setBlending(ts),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==Ni&&this.type===Ni,z=p===Ni&&this.type!==Ni;for(let F=0,O=E.length;F<O;F++){let V=E[F],G=V.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let $=G.getFrameExtents();if(i.multiply($),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/$.x),i.x=r.x*$.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/$.y),i.y=r.y*$.y,G.mapSize.y=r.y)),G.map===null||U===!0||z===!0){let oe=this.type!==Ni?{minFilter:Qt,magFilter:Qt}:{};G.map!==null&&G.map.dispose(),G.map=new Kn(i.x,i.y,oe),G.map.texture.name=V.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let Q=G.getViewportCount();for(let oe=0;oe<Q;oe++){let Ee=G.getViewport(oe);o.set(r.x*Ee.x,r.y*Ee.y,r.x*Ee.z,r.y*Ee.w),P.viewport(o),G.updateMatrices(V,oe),n=G.getFrustum(),_(v,A,G.camera,V,this.type)}G.isPointLightShadow!==!0&&this.type===Ni&&S(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,b,I)};function S(E,v){let A=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kn(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(v,null,A,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(v,null,A,d,x,null)}function y(E,v,A,M){let b=null,I=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)b=I;else if(b=A.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=b.uuid,U=v.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let F=z[U];F===void 0&&(F=b.clone(),z[U]=F,v.addEventListener("dispose",w)),b=F}if(b.visible=v.visible,b.wireframe=v.wireframe,M===Ni?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:h[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=s.properties.get(b);P.light=A}return b}function _(E,v,A,M,b){if(E.visible===!1)return;if(E.layers.test(v.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ni)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let U=e.update(E),z=E.material;if(Array.isArray(z)){let F=U.groups;for(let O=0,V=F.length;O<V;O++){let G=F[O],$=z[G.materialIndex];if($&&$.visible){let Q=y(E,$,M,b);E.onBeforeShadow(s,E,v,A,U,Q,G),s.renderBufferDirect(A,null,U,Q,E,G),E.onAfterShadow(s,E,v,A,U,Q,G)}}}else if(z.visible){let F=y(E,z,M,b);E.onBeforeShadow(s,E,v,A,U,F,null),s.renderBufferDirect(A,null,U,F,E,null),E.onAfterShadow(s,E,v,A,U,F,null)}}let P=E.children;for(let U=0,z=P.length;U<z;U++)_(P[U],v,A,M,b)}function w(E){E.target.removeEventListener("dispose",w);for(let A in c){let M=c[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var IM={[Pc]:Lc,[Dc]:Fc,[Nc]:Oc,[js]:Uc,[Lc]:Pc,[Fc]:Dc,[Oc]:Nc,[Uc]:js};function PM(s,e){function t(){let B=!1,de=new at,ge=null,Te=new at(0,0,0,0);return{setMask:function(he){ge!==he&&!B&&(s.colorMask(he,he,he,he),ge=he)},setLocked:function(he){B=he},setClear:function(he,se,Le,$e,At){At===!0&&(he*=$e,se*=$e,Le*=$e),de.set(he,se,Le,$e),Te.equals(de)===!1&&(s.clearColor(he,se,Le,$e),Te.copy(de))},reset:function(){B=!1,ge=null,Te.set(-1,0,0,0)}}}function n(){let B=!1,de=!1,ge=null,Te=null,he=null;return{setReversed:function(se){if(de!==se){let Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),de=se;let $e=he;he=null,this.setClear($e)}},getReversed:function(){return de},setTest:function(se){se?ne(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(se){ge!==se&&!B&&(s.depthMask(se),ge=se)},setFunc:function(se){if(de&&(se=IM[se]),Te!==se){switch(se){case Pc:s.depthFunc(s.NEVER);break;case Lc:s.depthFunc(s.ALWAYS);break;case Dc:s.depthFunc(s.LESS);break;case js:s.depthFunc(s.LEQUAL);break;case Nc:s.depthFunc(s.EQUAL);break;case Uc:s.depthFunc(s.GEQUAL);break;case Fc:s.depthFunc(s.GREATER);break;case Oc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Te=se}},setLocked:function(se){B=se},setClear:function(se){he!==se&&(de&&(se=1-se),s.clearDepth(se),he=se)},reset:function(){B=!1,ge=null,Te=null,he=null,de=!1}}}function i(){let B=!1,de=null,ge=null,Te=null,he=null,se=null,Le=null,$e=null,At=null;return{setTest:function(gt){B||(gt?ne(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(gt){de!==gt&&!B&&(s.stencilMask(gt),de=gt)},setFunc:function(gt,ki,vi){(ge!==gt||Te!==ki||he!==vi)&&(s.stencilFunc(gt,ki,vi),ge=gt,Te=ki,he=vi)},setOp:function(gt,ki,vi){(se!==gt||Le!==ki||$e!==vi)&&(s.stencilOp(gt,ki,vi),se=gt,Le=ki,$e=vi)},setLocked:function(gt){B=gt},setClear:function(gt){At!==gt&&(s.clearStencil(gt),At=gt)},reset:function(){B=!1,de=null,ge=null,Te=null,he=null,se=null,Le=null,$e=null,At=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,w=null,E=null,v=new Ae(0,0,0),A=0,M=!1,b=null,I=null,P=null,U=null,z=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=V>=1):G.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=V>=2);let $=null,Q={},oe=s.getParameter(s.SCISSOR_BOX),Ee=s.getParameter(s.VIEWPORT),Ve=new at().fromArray(oe),Je=new at().fromArray(Ee);function Be(B,de,ge,Te){let he=new Uint8Array(4),se=s.createTexture();s.bindTexture(B,se),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Le=0;Le<ge;Le++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Te,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(de+Le,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return se}let j={};j[s.TEXTURE_2D]=Be(s.TEXTURE_2D,s.TEXTURE_2D,1),j[s.TEXTURE_CUBE_MAP]=Be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[s.TEXTURE_2D_ARRAY]=Be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),j[s.TEXTURE_3D]=Be(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(s.DEPTH_TEST),o.setFunc(js),ee(!1),te(hf),ne(s.CULL_FACE),re(ts);function ne(B){u[B]!==!0&&(s.enable(B),u[B]=!0)}function me(B){u[B]!==!1&&(s.disable(B),u[B]=!1)}function Ce(B,de){return h[B]!==de?(s.bindFramebuffer(B,de),h[B]=de,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function Se(B,de){let ge=d,Te=!1;if(B){ge=f.get(de),ge===void 0&&(ge=[],f.set(de,ge));let he=B.textures;if(ge.length!==he.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let se=0,Le=he.length;se<Le;se++)ge[se]=s.COLOR_ATTACHMENT0+se;ge.length=he.length,Te=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,Te=!0);Te&&s.drawBuffers(ge)}function Ke(B){return g!==B?(s.useProgram(B),g=B,!0):!1}let ct={[xs]:s.FUNC_ADD,[s0]:s.FUNC_SUBTRACT,[r0]:s.FUNC_REVERSE_SUBTRACT};ct[o0]=s.MIN,ct[a0]=s.MAX;let D={[l0]:s.ZERO,[c0]:s.ONE,[h0]:s.SRC_COLOR,[oc]:s.SRC_ALPHA,[g0]:s.SRC_ALPHA_SATURATE,[p0]:s.DST_COLOR,[f0]:s.DST_ALPHA,[u0]:s.ONE_MINUS_SRC_COLOR,[ac]:s.ONE_MINUS_SRC_ALPHA,[m0]:s.ONE_MINUS_DST_COLOR,[d0]:s.ONE_MINUS_DST_ALPHA,[x0]:s.CONSTANT_COLOR,[_0]:s.ONE_MINUS_CONSTANT_COLOR,[y0]:s.CONSTANT_ALPHA,[v0]:s.ONE_MINUS_CONSTANT_ALPHA};function re(B,de,ge,Te,he,se,Le,$e,At,gt){if(B===ts){x===!0&&(me(s.BLEND),x=!1);return}if(x===!1&&(ne(s.BLEND),x=!0),B!==i0){if(B!==m||gt!==M){if((p!==xs||_!==xs)&&(s.blendEquation(s.FUNC_ADD),p=xs,_=xs),gt)switch(B){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ci:s.blendFunc(s.ONE,s.ONE);break;case ff:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case df:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ff:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case df:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}S=null,y=null,w=null,E=null,v.set(0,0,0),A=0,m=B,M=gt}return}he=he||de,se=se||ge,Le=Le||Te,(de!==p||he!==_)&&(s.blendEquationSeparate(ct[de],ct[he]),p=de,_=he),(ge!==S||Te!==y||se!==w||Le!==E)&&(s.blendFuncSeparate(D[ge],D[Te],D[se],D[Le]),S=ge,y=Te,w=se,E=Le),($e.equals(v)===!1||At!==A)&&(s.blendColor($e.r,$e.g,$e.b,At),v.copy($e),A=At),m=B,M=!1}function ie(B,de){B.side===Et?me(s.CULL_FACE):ne(s.CULL_FACE);let ge=B.side===nn;de&&(ge=!ge),ee(ge),B.blending===Js&&B.transparent===!1?re(ts):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Te=B.stencilWrite;a.setTest(Te),Te&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),k(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){b!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),b=B)}function te(B){B!==e0?(ne(s.CULL_FACE),B!==I&&(B===hf?s.cullFace(s.BACK):B===t0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),I=B}function N(B){B!==P&&(O&&s.lineWidth(B),P=B)}function k(B,de,ge){B?(ne(s.POLYGON_OFFSET_FILL),(U!==de||z!==ge)&&(s.polygonOffset(de,ge),U=de,z=ge)):me(s.POLYGON_OFFSET_FILL)}function K(B){B?ne(s.SCISSOR_TEST):me(s.SCISSOR_TEST)}function xe(B){B===void 0&&(B=s.TEXTURE0+F-1),$!==B&&(s.activeTexture(B),$=B)}function fe(B,de,ge){ge===void 0&&($===null?ge=s.TEXTURE0+F-1:ge=$);let Te=Q[ge];Te===void 0&&(Te={type:void 0,texture:void 0},Q[ge]=Te),(Te.type!==B||Te.texture!==de)&&($!==ge&&(s.activeTexture(ge),$=ge),s.bindTexture(B,de||j[B]),Te.type=B,Te.texture=de)}function C(){let B=Q[$];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function T(){try{s.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{s.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{s.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ae(){try{s.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function J(){try{s.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{s.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function pe(){try{s.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{s.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pe(){try{s.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{s.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(B){Ve.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Ve.copy(B))}function Ge(B){Je.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),Je.copy(B))}function Ne(B,de){let ge=c.get(de);ge===void 0&&(ge=new WeakMap,c.set(de,ge));let Te=ge.get(B);Te===void 0&&(Te=s.getUniformBlockIndex(de,B.name),ge.set(B,Te))}function ye(B,de){let Te=c.get(de).get(B);l.get(de)!==Te&&(s.uniformBlockBinding(de,Te,B.__bindingPointIndex),l.set(de,Te))}function Qe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},$=null,Q={},h={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,w=null,E=null,v=new Ae(0,0,0),A=0,M=!1,b=null,I=null,P=null,U=null,z=null,Ve.set(0,0,s.canvas.width,s.canvas.height),Je.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ne,disable:me,bindFramebuffer:Ce,drawBuffers:Se,useProgram:Ke,setBlending:re,setMaterial:ie,setFlipSided:ee,setCullFace:te,setLineWidth:N,setPolygonOffset:k,setScissorTest:K,activeTexture:xe,bindTexture:fe,unbindTexture:C,compressedTexImage2D:T,compressedTexImage3D:H,texImage2D:Pe,texImage3D:ce,updateUBOMapping:Ne,uniformBlockBinding:ye,texStorage2D:pe,texStorage3D:Ie,texSubImage2D:Y,texSubImage3D:ae,compressedTexSubImage2D:J,compressedTexSubImage3D:De,scissor:be,viewport:Ge,reset:Qe}}function LM(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,u=new WeakMap,h,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return d?new OffscreenCanvas(C,T):so("canvas")}function x(C,T,H){let Y=1,ae=fe(C);if((ae.width>H||ae.height>H)&&(Y=H/Math.max(ae.width,ae.height)),Y<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(Y*ae.width),De=Math.floor(Y*ae.height);h===void 0&&(h=g(J,De));let pe=T?g(J,De):h;return pe.width=J,pe.height=De,pe.getContext("2d").drawImage(C,0,0,J,De),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+J+"x"+De+")."),pe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,T,H,Y,ae=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=T;if(T===s.RED&&(H===s.FLOAT&&(J=s.R32F),H===s.HALF_FLOAT&&(J=s.R16F),H===s.UNSIGNED_BYTE&&(J=s.R8)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.R8UI),H===s.UNSIGNED_SHORT&&(J=s.R16UI),H===s.UNSIGNED_INT&&(J=s.R32UI),H===s.BYTE&&(J=s.R8I),H===s.SHORT&&(J=s.R16I),H===s.INT&&(J=s.R32I)),T===s.RG&&(H===s.FLOAT&&(J=s.RG32F),H===s.HALF_FLOAT&&(J=s.RG16F),H===s.UNSIGNED_BYTE&&(J=s.RG8)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RG8UI),H===s.UNSIGNED_SHORT&&(J=s.RG16UI),H===s.UNSIGNED_INT&&(J=s.RG32UI),H===s.BYTE&&(J=s.RG8I),H===s.SHORT&&(J=s.RG16I),H===s.INT&&(J=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGB8UI),H===s.UNSIGNED_SHORT&&(J=s.RGB16UI),H===s.UNSIGNED_INT&&(J=s.RGB32UI),H===s.BYTE&&(J=s.RGB8I),H===s.SHORT&&(J=s.RGB16I),H===s.INT&&(J=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),H===s.UNSIGNED_INT&&(J=s.RGBA32UI),H===s.BYTE&&(J=s.RGBA8I),H===s.SHORT&&(J=s.RGBA16I),H===s.INT&&(J=s.RGBA32I)),T===s.RGB&&(H===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(J=s.R11F_G11F_B10F)),T===s.RGBA){let De=ae?sa:ot.getTransfer(Y);H===s.FLOAT&&(J=s.RGBA32F),H===s.HALF_FLOAT&&(J=s.RGBA16F),H===s.UNSIGNED_BYTE&&(J=De===yt?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(C,T){let H;return C?T===null||T===ws||T===vo?H=s.DEPTH24_STENCIL8:T===jn?H=s.DEPTH32F_STENCIL8:T===_o&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ws||T===vo?H=s.DEPTH_COMPONENT24:T===jn?H=s.DEPTH_COMPONENT32F:T===_o&&(H=s.DEPTH_COMPONENT16),H}function w(C,T){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qt&&C.minFilter!==en?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function E(C){let T=C.target;T.removeEventListener("dispose",E),A(T),T.isVideoTexture&&u.delete(T)}function v(C){let T=C.target;T.removeEventListener("dispose",v),b(T)}function A(C){let T=n.get(C);if(T.__webglInit===void 0)return;let H=C.source,Y=f.get(H);if(Y){let ae=Y[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&M(C),Object.keys(Y).length===0&&f.delete(H)}n.remove(C)}function M(C){let T=n.get(C);s.deleteTexture(T.__webglTexture);let H=C.source,Y=f.get(H);delete Y[T.__cacheKey],o.memory.textures--}function b(C){let T=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(T.__webglFramebuffer[Y]))for(let ae=0;ae<T.__webglFramebuffer[Y].length;ae++)s.deleteFramebuffer(T.__webglFramebuffer[Y][ae]);else s.deleteFramebuffer(T.__webglFramebuffer[Y]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[Y])}else{if(Array.isArray(T.__webglFramebuffer))for(let Y=0;Y<T.__webglFramebuffer.length;Y++)s.deleteFramebuffer(T.__webglFramebuffer[Y]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let Y=0;Y<T.__webglColorRenderbuffer.length;Y++)T.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[Y]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let H=C.textures;for(let Y=0,ae=H.length;Y<ae;Y++){let J=n.get(H[Y]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(H[Y])}n.remove(C)}let I=0;function P(){I=0}function U(){let C=I;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),I+=1,C}function z(C){let T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function F(C,T){let H=n.get(C);if(C.isVideoTexture&&K(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let Y=C.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,C,T);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function O(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){j(H,C,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function V(C,T){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){j(H,C,T);return}t.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function G(C,T){let H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}let $={[wi]:s.REPEAT,[bi]:s.CLAMP_TO_EDGE,[no]:s.MIRRORED_REPEAT},Q={[Qt]:s.NEAREST,[Vc]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[en]:s.LINEAR,[xo]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},oe={[B0]:s.NEVER,[W0]:s.ALWAYS,[k0]:s.LESS,[Sf]:s.LEQUAL,[z0]:s.EQUAL,[G0]:s.GEQUAL,[V0]:s.GREATER,[H0]:s.NOTEQUAL};function Ee(C,T){if(T.type===jn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===en||T.magFilter===xo||T.magFilter===xr||T.magFilter===zn||T.minFilter===en||T.minFilter===xo||T.minFilter===xr||T.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,$[T.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,$[T.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,$[T.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Q[T.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Q[T.minFilter]),T.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,oe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Qt||T.minFilter!==xr&&T.minFilter!==zn||T.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ve(C,T){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",E));let Y=T.source,ae=f.get(Y);ae===void 0&&(ae={},f.set(Y,ae));let J=z(T);if(J!==C.__cacheKey){ae[J]===void 0&&(ae[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ae[J].usedTimes++;let De=ae[C.__cacheKey];De!==void 0&&(ae[C.__cacheKey].usedTimes--,De.usedTimes===0&&M(T)),C.__cacheKey=J,C.__webglTexture=ae[J].texture}return H}function Je(C,T,H){return Math.floor(Math.floor(C/H)/T)}function Be(C,T,H,Y){let J=C.updateRanges;if(J.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,H,Y,T.data);else{J.sort((ce,be)=>ce.start-be.start);let De=0;for(let ce=1;ce<J.length;ce++){let be=J[De],Ge=J[ce],Ne=be.start+be.count,ye=Je(Ge.start,T.width,4),Qe=Je(be.start,T.width,4);Ge.start<=Ne+1&&ye===Qe&&Je(Ge.start+Ge.count-1,T.width,4)===ye?be.count=Math.max(be.count,Ge.start+Ge.count-be.start):(++De,J[De]=Ge)}J.length=De+1;let pe=s.getParameter(s.UNPACK_ROW_LENGTH),Ie=s.getParameter(s.UNPACK_SKIP_PIXELS),Pe=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let ce=0,be=J.length;ce<be;ce++){let Ge=J[ce],Ne=Math.floor(Ge.start/4),ye=Math.ceil(Ge.count/4),Qe=Ne%T.width,B=Math.floor(Ne/T.width),de=ye,ge=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Qe),s.pixelStorei(s.UNPACK_SKIP_ROWS,B),t.texSubImage2D(s.TEXTURE_2D,0,Qe,B,de,ge,H,Y,T.data)}C.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,pe),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Ie),s.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function j(C,T,H){let Y=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Y=s.TEXTURE_3D);let ae=Ve(C,T),J=T.source;t.bindTexture(Y,C.__webglTexture,s.TEXTURE0+H);let De=n.get(J);if(J.version!==De.__version||ae===!0){t.activeTexture(s.TEXTURE0+H);let pe=ot.getPrimaries(ot.workingColorSpace),Ie=T.colorSpace===is?null:ot.getPrimaries(T.colorSpace),Pe=T.colorSpace===is||pe===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);let ce=x(T.image,!1,i.maxTextureSize);ce=xe(T,ce);let be=r.convert(T.format,T.colorSpace),Ge=r.convert(T.type),Ne=y(T.internalFormat,be,Ge,T.colorSpace,T.isVideoTexture);Ee(Y,T);let ye,Qe=T.mipmaps,B=T.isVideoTexture!==!0,de=De.__version===void 0||ae===!0,ge=J.dataReady,Te=w(T,ce);if(T.isDepthTexture)Ne=_(T.format===Mo,T.type),de&&(B?t.texStorage2D(s.TEXTURE_2D,1,Ne,ce.width,ce.height):t.texImage2D(s.TEXTURE_2D,0,Ne,ce.width,ce.height,0,be,Ge,null));else if(T.isDataTexture)if(Qe.length>0){B&&de&&t.texStorage2D(s.TEXTURE_2D,Te,Ne,Qe[0].width,Qe[0].height);for(let he=0,se=Qe.length;he<se;he++)ye=Qe[he],B?ge&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ye.width,ye.height,be,Ge,ye.data):t.texImage2D(s.TEXTURE_2D,he,Ne,ye.width,ye.height,0,be,Ge,ye.data);T.generateMipmaps=!1}else B?(de&&t.texStorage2D(s.TEXTURE_2D,Te,Ne,ce.width,ce.height),ge&&Be(T,ce,be,Ge)):t.texImage2D(s.TEXTURE_2D,0,Ne,ce.width,ce.height,0,be,Ge,ce.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){B&&de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Ne,Qe[0].width,Qe[0].height,ce.depth);for(let he=0,se=Qe.length;he<se;he++)if(ye=Qe[he],T.format!==Vn)if(be!==null)if(B){if(ge)if(T.layerUpdates.size>0){let Le=Pf(ye.width,ye.height,T.format,T.type);for(let $e of T.layerUpdates){let At=ye.data.subarray($e*Le/ye.data.BYTES_PER_ELEMENT,($e+1)*Le/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,$e,ye.width,ye.height,1,be,At)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,ce.depth,be,ye.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,Ne,ye.width,ye.height,ce.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?ge&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,ye.width,ye.height,ce.depth,be,Ge,ye.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,Ne,ye.width,ye.height,ce.depth,0,be,Ge,ye.data)}else{B&&de&&t.texStorage2D(s.TEXTURE_2D,Te,Ne,Qe[0].width,Qe[0].height);for(let he=0,se=Qe.length;he<se;he++)ye=Qe[he],T.format!==Vn?be!==null?B?ge&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,ye.width,ye.height,be,ye.data):t.compressedTexImage2D(s.TEXTURE_2D,he,Ne,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?ge&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,ye.width,ye.height,be,Ge,ye.data):t.texImage2D(s.TEXTURE_2D,he,Ne,ye.width,ye.height,0,be,Ge,ye.data)}else if(T.isDataArrayTexture)if(B){if(de&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Ne,ce.width,ce.height,ce.depth),ge)if(T.layerUpdates.size>0){let he=Pf(ce.width,ce.height,T.format,T.type);for(let se of T.layerUpdates){let Le=ce.data.subarray(se*he/ce.data.BYTES_PER_ELEMENT,(se+1)*he/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,ce.width,ce.height,1,be,Ge,Le)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,be,Ge,ce.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ne,ce.width,ce.height,ce.depth,0,be,Ge,ce.data);else if(T.isData3DTexture)B?(de&&t.texStorage3D(s.TEXTURE_3D,Te,Ne,ce.width,ce.height,ce.depth),ge&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,be,Ge,ce.data)):t.texImage3D(s.TEXTURE_3D,0,Ne,ce.width,ce.height,ce.depth,0,be,Ge,ce.data);else if(T.isFramebufferTexture){if(de)if(B)t.texStorage2D(s.TEXTURE_2D,Te,Ne,ce.width,ce.height);else{let he=ce.width,se=ce.height;for(let Le=0;Le<Te;Le++)t.texImage2D(s.TEXTURE_2D,Le,Ne,he,se,0,be,Ge,null),he>>=1,se>>=1}}else if(Qe.length>0){if(B&&de){let he=fe(Qe[0]);t.texStorage2D(s.TEXTURE_2D,Te,Ne,he.width,he.height)}for(let he=0,se=Qe.length;he<se;he++)ye=Qe[he],B?ge&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,be,Ge,ye):t.texImage2D(s.TEXTURE_2D,he,Ne,be,Ge,ye);T.generateMipmaps=!1}else if(B){if(de){let he=fe(ce);t.texStorage2D(s.TEXTURE_2D,Te,Ne,he.width,he.height)}ge&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be,Ge,ce)}else t.texImage2D(s.TEXTURE_2D,0,Ne,be,Ge,ce);m(T)&&p(Y),De.__version=J.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ne(C,T,H){if(T.image.length!==6)return;let Y=Ve(C,T),ae=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let J=n.get(ae);if(ae.version!==J.__version||Y===!0){t.activeTexture(s.TEXTURE0+H);let De=ot.getPrimaries(ot.workingColorSpace),pe=T.colorSpace===is?null:ot.getPrimaries(T.colorSpace),Ie=T.colorSpace===is||De===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Pe=T.isCompressedTexture||T.image[0].isCompressedTexture,ce=T.image[0]&&T.image[0].isDataTexture,be=[];for(let se=0;se<6;se++)!Pe&&!ce?be[se]=x(T.image[se],!0,i.maxCubemapSize):be[se]=ce?T.image[se].image:T.image[se],be[se]=xe(T,be[se]);let Ge=be[0],Ne=r.convert(T.format,T.colorSpace),ye=r.convert(T.type),Qe=y(T.internalFormat,Ne,ye,T.colorSpace),B=T.isVideoTexture!==!0,de=J.__version===void 0||Y===!0,ge=ae.dataReady,Te=w(T,Ge);Ee(s.TEXTURE_CUBE_MAP,T);let he;if(Pe){B&&de&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Qe,Ge.width,Ge.height);for(let se=0;se<6;se++){he=be[se].mipmaps;for(let Le=0;Le<he.length;Le++){let $e=he[Le];T.format!==Vn?Ne!==null?B?ge&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,$e.width,$e.height,Ne,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Qe,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,0,0,$e.width,$e.height,Ne,ye,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le,Qe,$e.width,$e.height,0,Ne,ye,$e.data)}}}else{if(he=T.mipmaps,B&&de){he.length>0&&Te++;let se=fe(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Te,Qe,se.width,se.height)}for(let se=0;se<6;se++)if(ce){B?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,be[se].width,be[se].height,Ne,ye,be[se].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,be[se].width,be[se].height,0,Ne,ye,be[se].data);for(let Le=0;Le<he.length;Le++){let At=he[Le].image[se].image;B?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,At.width,At.height,Ne,ye,At.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Qe,At.width,At.height,0,Ne,ye,At.data)}}else{B?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ne,ye,be[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,Qe,Ne,ye,be[se]);for(let Le=0;Le<he.length;Le++){let $e=he[Le];B?ge&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,0,0,Ne,ye,$e.image[se]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+se,Le+1,Qe,Ne,ye,$e.image[se])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),J.__version=ae.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function me(C,T,H,Y,ae,J){let De=r.convert(H.format,H.colorSpace),pe=r.convert(H.type),Ie=y(H.internalFormat,De,pe,H.colorSpace),Pe=n.get(T),ce=n.get(H);if(ce.__renderTarget=T,!Pe.__hasExternalTextures){let be=Math.max(1,T.width>>J),Ge=Math.max(1,T.height>>J);ae===s.TEXTURE_3D||ae===s.TEXTURE_2D_ARRAY?t.texImage3D(ae,J,Ie,be,Ge,T.depth,0,De,pe,null):t.texImage2D(ae,J,Ie,be,Ge,0,De,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,C),k(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,ae,ce.__webglTexture,0,N(T)):(ae===s.TEXTURE_2D||ae>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,ae,ce.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(C,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),T.depthBuffer){let Y=T.depthTexture,ae=Y&&Y.isDepthTexture?Y.type:null,J=_(T.stencilBuffer,ae),De=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=N(T);k(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,pe,J,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,pe,J,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,J,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,De,s.RENDERBUFFER,C)}else{let Y=T.textures;for(let ae=0;ae<Y.length;ae++){let J=Y[ae],De=r.convert(J.format,J.colorSpace),pe=r.convert(J.type),Ie=y(J.internalFormat,De,pe,J.colorSpace),Pe=N(T);H&&k(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Pe,Ie,T.width,T.height):k(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Pe,Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(T.depthTexture);Y.__renderTarget=T,(!Y.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);let ae=Y.__webglTexture,J=N(T);if(T.depthTexture.format===io)k(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ae,0);else if(T.depthTexture.format===Mo)k(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Ke(C){let T=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){let Y=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Y){let ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Y.removeEventListener("dispose",ae)};Y.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=Y}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let Y=C.texture.mipmaps;Y&&Y.length>0?Se(T.__webglFramebuffer[0],C):Se(T.__webglFramebuffer,C)}else if(H){T.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[Y]),T.__webglDepthbuffer[Y]===void 0)T.__webglDepthbuffer[Y]=s.createRenderbuffer(),Ce(T.__webglDepthbuffer[Y],C,!1);else{let ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,J)}}else{let Y=C.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Ce(T.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,ae,s.RENDERBUFFER,J)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(C,T,H){let Y=n.get(C);T!==void 0&&me(Y.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Ke(C)}function D(C){let T=C.texture,H=n.get(C),Y=n.get(T);C.addEventListener("dispose",v);let ae=C.textures,J=C.isWebGLCubeRenderTarget===!0,De=ae.length>1;if(De||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=T.version,o.memory.textures++),J){H.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[pe]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)H.__webglFramebuffer[pe][Ie]=s.createFramebuffer()}else H.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let pe=0;pe<T.mipmaps.length;pe++)H.__webglFramebuffer[pe]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(De)for(let pe=0,Ie=ae.length;pe<Ie;pe++){let Pe=n.get(ae[pe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&k(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let Ie=ae[pe];H.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[pe]);let Pe=r.convert(Ie.format,Ie.colorSpace),ce=r.convert(Ie.type),be=y(Ie.internalFormat,Pe,ce,Ie.colorSpace,C.isXRRenderTarget===!0),Ge=N(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,be,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,H.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ce(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Ee(s.TEXTURE_CUBE_MAP,T);for(let pe=0;pe<6;pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)me(H.__webglFramebuffer[pe][Ie],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Ie);else me(H.__webglFramebuffer[pe],C,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(De){for(let pe=0,Ie=ae.length;pe<Ie;pe++){let Pe=ae[pe],ce=n.get(Pe),be=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,ce.__webglTexture),Ee(be,Pe),me(H.__webglFramebuffer,C,Pe,s.COLOR_ATTACHMENT0+pe,be,0),m(Pe)&&p(be)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(pe=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Y.__webglTexture),Ee(pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)me(H.__webglFramebuffer[Ie],C,T,s.COLOR_ATTACHMENT0,pe,Ie);else me(H.__webglFramebuffer,C,T,s.COLOR_ATTACHMENT0,pe,0);m(T)&&p(pe),t.unbindTexture()}C.depthBuffer&&Ke(C)}function re(C){let T=C.textures;for(let H=0,Y=T.length;H<Y;H++){let ae=T[H];if(m(ae)){let J=S(C),De=n.get(ae).__webglTexture;t.bindTexture(J,De),p(J),t.unbindTexture()}}}let ie=[],ee=[];function te(C){if(C.samples>0){if(k(C)===!1){let T=C.textures,H=C.width,Y=C.height,ae=s.COLOR_BUFFER_BIT,J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,De=n.get(C),pe=T.length>1;if(pe)for(let Pe=0;Pe<T.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer);let Ie=C.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Pe=0;Pe<T.length;Pe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ae|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ae|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ce=n.get(T[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ce,0)}s.blitFramebuffer(0,0,H,Y,0,0,H,Y,ae,s.NEAREST),l===!0&&(ie.length=0,ee.length=0,ie.push(s.COLOR_ATTACHMENT0+Pe),C.depthBuffer&&C.resolveDepthBuffer===!1&&(ie.push(J),ee.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,ee)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Pe=0;Pe<T.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,De.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,De.__webglColorRenderbuffer[Pe]);let ce=n.get(T[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,De.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,ce,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let T=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function N(C){return Math.min(i.maxSamples,C.samples)}function k(C){let T=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function K(C){let T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function xe(C,T){let H=C.colorSpace,Y=C.format,ae=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==tn&&H!==is&&(ot.getTransfer(H)===yt?(Y!==Vn||ae!==hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function fe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=ct,this.setupRenderTarget=D,this.updateRenderTargetMipmap=re,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=me,this.useMultisampledRTT=k}function DM(s,e){function t(n,i=is){let r,o=ot.getTransfer(i);if(n===hi)return s.UNSIGNED_BYTE;if(n===Gc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===xf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===_f)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===mf)return s.BYTE;if(n===gf)return s.SHORT;if(n===_o)return s.UNSIGNED_SHORT;if(n===Hc)return s.INT;if(n===ws)return s.UNSIGNED_INT;if(n===jn)return s.FLOAT;if(n===yo)return s.HALF_FLOAT;if(n===yf)return s.ALPHA;if(n===vf)return s.RGB;if(n===Vn)return s.RGBA;if(n===io)return s.DEPTH_COMPONENT;if(n===Mo)return s.DEPTH_STENCIL;if(n===bo)return s.RED;if(n===Xc)return s.RED_INTEGER;if(n===Mf)return s.RG;if(n===qc)return s.RG_INTEGER;if(n===Yc)return s.RGBA_INTEGER;if(n===Va||n===Ha||n===Ga||n===Wa)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===Kc||n===Jc||n===jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$c||n===Qc||n===eh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$c||n===Qc)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===th||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ih)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ch)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dh)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ph)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mh||n===gh||n===xh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===mh)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_h||n===yh||n===vh||n===Mh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var NM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Wf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ct({vertexShader:NM,fragmentShader:UM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lt(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xf=class extends Ti{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Wf,p={},S=t.getContextAttributes(),y=null,_=null,w=[],E=[],v=new le,A=null,M=new zt;M.viewport=new at;let b=new zt;b.viewport=new at;let I=[M,b],P=new Rc,U=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=w[j];return ne===void 0&&(ne=new lo,w[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=w[j];return ne===void 0&&(ne=new lo,w[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=w[j];return ne===void 0&&(ne=new lo,w[j]=ne),ne.getHandSpace()};function F(j){let ne=E.indexOf(j.inputSource);if(ne===-1)return;let me=w[ne];me!==void 0&&(me.update(j.inputSource,j.frame,c||o),me.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",V);for(let j=0;j<w.length;j++){let ne=E[j];ne!==null&&(E[j]=null,w[j].disconnect(ne))}U=null,z=null,m.reset();for(let j in p)delete p[j];e.setRenderTarget(y),d=null,f=null,h=null,i=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",O),i.addEventListener("inputsourceschange",V),S.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Ce=null,Se=null;S.depth&&(Se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=S.stencil?Mo:io,Ce=S.stencil?vo:ws);let Ke={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ke),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Kn(f.textureWidth,f.textureHeight,{format:Vn,type:hi,depthTexture:new fa(f.textureWidth,f.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let me={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,t,me),i.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(j){for(let ne=0;ne<j.removed.length;ne++){let me=j.removed[ne],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,w[Ce].disconnect(me))}for(let ne=0;ne<j.added.length;ne++){let me=j.added[ne],Ce=E.indexOf(me);if(Ce===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=E.length){E.push(me),Ce=Ke;break}else if(E[Ke]===null){E[Ke]=me,Ce=Ke;break}if(Ce===-1)break}let Se=w[Ce];Se&&Se.connect(me)}}let G=new L,$=new L;function Q(j,ne,me){G.setFromMatrixPosition(ne.matrixWorld),$.setFromMatrixPosition(me.matrixWorld);let Ce=G.distanceTo($),Se=ne.projectionMatrix.elements,Ke=me.projectionMatrix.elements,ct=Se[14]/(Se[10]-1),D=Se[14]/(Se[10]+1),re=(Se[9]+1)/Se[5],ie=(Se[9]-1)/Se[5],ee=(Se[8]-1)/Se[0],te=(Ke[8]+1)/Ke[0],N=ct*ee,k=ct*te,K=Ce/(-ee+te),xe=K*-ee;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(xe),j.translateZ(K),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Se[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let fe=ct+K,C=D+K,T=N-xe,H=k+(Ce-xe),Y=re*D/C*fe,ae=ie*D/C*fe;j.projectionMatrix.makePerspective(T,H,Y,ae,fe,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ne=j.near,me=j.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(me=m.depthFar)),P.near=b.near=M.near=ne,P.far=b.far=M.far=me,(U!==P.near||z!==P.far)&&(i.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,z=P.far),P.layers.mask=j.layers.mask|6,M.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Ce=j.parent,Se=P.cameras;oe(P,Ce);for(let Ke=0;Ke<Se.length;Ke++)oe(Se[Ke],Ce);Se.length===2?Q(P,M,b):P.projectionMatrix.copy(M.projectionMatrix),Ee(j,P,Ce)};function Ee(j,ne,me){me===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(me.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=er*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(j){return p[j]};let Ve=null;function Je(j,ne){if(u=ne.getViewerPose(c||o),g=ne,u!==null){let me=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ce=!1;me.length!==P.cameras.length&&(P.cameras.length=0,Ce=!0);for(let D=0;D<me.length;D++){let re=me[D],ie=null;if(d!==null)ie=d.getViewport(re);else{let te=h.getViewSubImage(f,re);ie=te.viewport,D===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let ee=I[D];ee===void 0&&(ee=new zt,ee.layers.enable(D),ee.viewport=new at,I[D]=ee),ee.matrix.fromArray(re.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(re.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(ie.x,ie.y,ie.width,ie.height),D===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ce===!0&&P.cameras.push(ee)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let D=h.getDepthInformation(me[0]);D&&D.isValid&&D.texture&&m.init(D,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let D=0;D<me.length;D++){let re=me[D].camera;if(re){let ie=p[re];ie||(ie=new da,p[re]=ie);let ee=h.getCameraImage(re);ie.sourceTexture=ee}}}}for(let me=0;me<w.length;me++){let Ce=E[me],Se=w[me];Ce!==null&&Se!==void 0&&Se.update(Ce,ne,c||o)}Ve&&Ve(j,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let Be=new Tm;Be.setAnimationLoop(Je),this.setAnimationLoop=function(j){Ve=j},this.dispose=function(){}}},vr=new Sn,FM=new Ye;function OM(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ef(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===nn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===nn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,vr.copy(_),vr.x*=-1,vr.y*=-1,vr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),m.envMapRotation.value.setFromMatrix4(FM.makeRotationFromEuler(vr)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function BM(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=i[S.id];_===void 0&&(g(S),_=u(S),i[S.id]=_,S.addEventListener("dispose",m));let w=y.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function u(S){let y=h();S.__bindingPointIndex=y;let _=s.createBuffer(),w=S.__size,E=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,_),_}function h(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=i[S.id],_=S.uniforms,w=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,v=_.length;E<v;E++){let A=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,b=A.length;M<b;M++){let I=A[M];if(d(I,E,M,w)===!0){let P=I.__offset,U=Array.isArray(I.value)?I.value:[I.value],z=0;for(let F=0;F<U.length;F++){let O=U[F],V=x(O);typeof O=="number"||typeof O=="boolean"?(I.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,P+z,I.__data)):O.isMatrix3?(I.__data[0]=O.elements[0],I.__data[1]=O.elements[1],I.__data[2]=O.elements[2],I.__data[3]=0,I.__data[4]=O.elements[3],I.__data[5]=O.elements[4],I.__data[6]=O.elements[5],I.__data[7]=0,I.__data[8]=O.elements[6],I.__data[9]=O.elements[7],I.__data[10]=O.elements[8],I.__data[11]=0):(O.toArray(I.__data,z),z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(S,y,_,w){let E=S.value,v=y+"_"+_;if(w[v]===void 0)return typeof E=="number"||typeof E=="boolean"?w[v]=E:w[v]=E.clone(),!0;{let A=w[v];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return w[v]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(S){let y=S.uniforms,_=0,w=16;for(let v=0,A=y.length;v<A;v++){let M=Array.isArray(y[v])?y[v]:[y[v]];for(let b=0,I=M.length;b<I;b++){let P=M[b],U=Array.isArray(P.value)?P.value:[P.value];for(let z=0,F=U.length;z<F;z++){let O=U[z],V=x(O),G=_%w,$=G%V.boundary,Q=G+$;_+=$,Q!==0&&w-Q<V.storage&&(_+=w-Q),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=V.storage}}}let E=_%w;return E>0&&(_+=w-E),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(let S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Rh=class{constructor(e={}){let{canvas:t=X0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Ut;let E=0,v=0,A=null,M=-1,b=null,I=new at,P=new at,U=null,z=new Ae(0),F=0,O=t.width,V=t.height,G=1,$=null,Q=null,oe=new at(0,0,O,V),Ee=new at(0,0,O,V),Ve=!1,Je=new ho,Be=!1,j=!1,ne=new Ye,me=new L,Ce=new at,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function ct(){return A===null?G:1}let D=n;function re(R,W){return t.getContext(R,W)}try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",he,!1),D===null){let W="webgl2";if(D=re(W,R),D===null)throw re(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ie,ee,te,N,k,K,xe,fe,C,T,H,Y,ae,J,De,pe,Ie,Pe,ce,be,Ge,Ne,ye,Qe;function B(){ie=new nv(D),ie.init(),Ne=new DM(D,ie),ee=new Ky(D,ie,e,Ne),te=new PM(D,ie),ee.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),N=new rv(D),k=new _M,K=new LM(D,ie,te,k,ee,Ne,N),xe=new jy(_),fe=new tv(_),C=new u1(D),ye=new Yy(D,C),T=new iv(D,C,N,ye),H=new av(D,T,C,N),ce=new ov(D,ee,K),pe=new Jy(k),Y=new xM(_,xe,fe,ie,ee,ye,pe),ae=new OM(_,k),J=new vM,De=new AM(ie),Pe=new qy(_,xe,fe,te,H,d,l),Ie=new CM(_,H,ee),Qe=new BM(D,N,ee,te),be=new Zy(D,ie,N),Ge=new sv(D,ie,N),N.programs=Y.programs,_.capabilities=ee,_.extensions=ie,_.properties=k,_.renderLists=J,_.shadowMap=Ie,_.state=te,_.info=N}B();let de=new Xf(_,D);this.xr=de,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(R){R!==void 0&&(G=R,this.setSize(O,V,!1))},this.getSize=function(R){return R.set(O,V)},this.setSize=function(R,W,q=!0){if(de.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,V=W,t.width=Math.floor(R*G),t.height=Math.floor(W*G),q===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(O*G,V*G).floor()},this.setDrawingBufferSize=function(R,W,q){O=R,V=W,G=q,t.width=Math.floor(R*q),t.height=Math.floor(W*q),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(oe)},this.setViewport=function(R,W,q,Z){R.isVector4?oe.set(R.x,R.y,R.z,R.w):oe.set(R,W,q,Z),te.viewport(I.copy(oe).multiplyScalar(G).round())},this.getScissor=function(R){return R.copy(Ee)},this.setScissor=function(R,W,q,Z){R.isVector4?Ee.set(R.x,R.y,R.z,R.w):Ee.set(R,W,q,Z),te.scissor(P.copy(Ee).multiplyScalar(G).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(R){te.setScissorTest(Ve=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){Q=R},this.getClearColor=function(R){return R.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(R=!0,W=!0,q=!0){let Z=0;if(R){let X=!1;if(A!==null){let ue=A.texture.format;X=ue===Yc||ue===qc||ue===Xc}if(X){let ue=A.texture.type,ve=ue===hi||ue===ws||ue===_o||ue===vo||ue===Gc||ue===Wc,Re=Pe.getClearColor(),we=Pe.getClearAlpha(),He=Re.r,We=Re.g,Oe=Re.b;ve?(g[0]=He,g[1]=We,g[2]=Oe,g[3]=we,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=He,x[1]=We,x[2]=Oe,x[3]=we,D.clearBufferiv(D.COLOR,0,x))}else Z|=D.COLOR_BUFFER_BIT}W&&(Z|=D.DEPTH_BUFFER_BIT),q&&(Z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Pe.dispose(),J.dispose(),De.dispose(),k.dispose(),xe.dispose(),fe.dispose(),H.dispose(),ye.dispose(),Qe.dispose(),Y.dispose(),de.dispose(),de.removeEventListener("sessionstart",vi),de.removeEventListener("sessionend",jd),Os.stop()};function ge(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=N.autoReset,W=Ie.enabled,q=Ie.autoUpdate,Z=Ie.needsUpdate,X=Ie.type;B(),N.autoReset=R,Ie.enabled=W,Ie.autoUpdate=q,Ie.needsUpdate=Z,Ie.type=X}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let W=R.target;W.removeEventListener("dispose",se),Le(W)}function Le(R){$e(R),k.remove(R)}function $e(R){let W=k.get(R).programs;W!==void 0&&(W.forEach(function(q){Y.releaseProgram(q)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,q,Z,X,ue){W===null&&(W=Se);let ve=X.isMesh&&X.matrixWorld.determinant()<0,Re=Ig(R,W,q,Z,X);te.setMaterial(Z,ve);let we=q.index,He=1;if(Z.wireframe===!0){if(we=T.getWireframeAttribute(q),we===void 0)return;He=2}let We=q.drawRange,Oe=q.attributes.position,rt=We.start*He,Mt=(We.start+We.count)*He;ue!==null&&(rt=Math.max(rt,ue.start*He),Mt=Math.min(Mt,(ue.start+ue.count)*He)),we!==null?(rt=Math.max(rt,0),Mt=Math.min(Mt,we.count)):Oe!=null&&(rt=Math.max(rt,0),Mt=Math.min(Mt,Oe.count));let Nt=Mt-rt;if(Nt<0||Nt===1/0)return;ye.setup(X,Z,Re,q,we);let Rt,St=be;if(we!==null&&(Rt=C.get(we),St=Ge,St.setIndex(Rt)),X.isMesh)Z.wireframe===!0?(te.setLineWidth(Z.wireframeLinewidth*ct()),St.setMode(D.LINES)):St.setMode(D.TRIANGLES);else if(X.isLine){let ze=Z.linewidth;ze===void 0&&(ze=1),te.setLineWidth(ze*ct()),X.isLineSegments?St.setMode(D.LINES):X.isLineLoop?St.setMode(D.LINE_LOOP):St.setMode(D.LINE_STRIP)}else X.isPoints?St.setMode(D.POINTS):X.isSprite&&St.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))St.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,Pt=X._multiDrawCounts,ut=X._multiDrawCount,Ln=we?C.get(we).bytesPerElement:1,Nr=k.get(Z).currentProgram.getUniforms();for(let Dn=0;Dn<ut;Dn++)Nr.setValue(D,"_gl_DrawID",Dn),St.render(ze[Dn]/Ln,Pt[Dn])}else if(X.isInstancedMesh)St.renderInstances(rt,Nt,X.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pt=Math.min(q.instanceCount,ze);St.renderInstances(rt,Nt,Pt)}else St.render(rt,Nt)};function At(R,W,q){R.transparent===!0&&R.side===Et&&R.forceSinglePass===!1?(R.side=nn,R.needsUpdate=!0,Sl(R,W,q),R.side=On,R.needsUpdate=!0,Sl(R,W,q),R.side=Et):Sl(R,W,q)}this.compile=function(R,W,q=null){q===null&&(q=R),p=De.get(q),p.init(W),y.push(p),q.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),R!==q&&R.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();let Z=new Set;return R.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ue=X.material;if(ue)if(Array.isArray(ue))for(let ve=0;ve<ue.length;ve++){let Re=ue[ve];At(Re,q,X),Z.add(Re)}else At(ue,q,X),Z.add(ue)}),p=y.pop(),Z},this.compileAsync=function(R,W,q=null){let Z=this.compile(R,W,q);return new Promise(X=>{function ue(){if(Z.forEach(function(ve){k.get(ve).currentProgram.isReady()&&Z.delete(ve)}),Z.size===0){X(R);return}setTimeout(ue,10)}ie.get("KHR_parallel_shader_compile")!==null?ue():setTimeout(ue,10)})};let gt=null;function ki(R){gt&&gt(R)}function vi(){Os.stop()}function jd(){Os.start()}let Os=new Tm;Os.setAnimationLoop(ki),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(R){gt=R,de.setAnimationLoop(R),R===null?Os.stop():Os.start()},de.addEventListener("sessionstart",vi),de.addEventListener("sessionend",jd),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(de.cameraAutoUpdate===!0&&de.updateCamera(W),W=de.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,W,A),p=De.get(R,y.length),p.init(W),y.push(p),ne.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Je.setFromProjectionMatrix(ne,li,W.reversedDepth),j=this.localClippingEnabled,Be=pe.init(this.clippingPlanes,j),m=J.get(R,S.length),m.init(),S.push(m),de.enabled===!0&&de.isPresenting===!0){let ue=_.xr.getDepthSensingMesh();ue!==null&&du(ue,W,-1/0,_.sortObjects)}du(R,W,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort($,Q),Ke=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Ke&&Pe.addToRenderList(m,R),this.info.render.frame++,Be===!0&&pe.beginShadows();let q=p.state.shadowsArray;Ie.render(q,R,W),Be===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){let ue=W.cameras;if(X.length>0)for(let ve=0,Re=ue.length;ve<Re;ve++){let we=ue[ve];Qd(Z,X,R,we)}Ke&&Pe.render(R);for(let ve=0,Re=ue.length;ve<Re;ve++){let we=ue[ve];$d(m,R,we,we.viewport)}}else X.length>0&&Qd(Z,X,R,W),Ke&&Pe.render(R),$d(m,R,W);A!==null&&v===0&&(K.updateMultisampleRenderTarget(A),K.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,W),ye.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Be===!0&&pe.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function du(R,W,q,Z){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Je.intersectsSprite(R)){Z&&Ce.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ne);let ve=H.update(R),Re=R.material;Re.visible&&m.push(R,ve,Re,q,Ce.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Je.intersectsObject(R))){let ve=H.update(R),Re=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ce.copy(R.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Ce.copy(ve.boundingSphere.center)),Ce.applyMatrix4(R.matrixWorld).applyMatrix4(ne)),Array.isArray(Re)){let we=ve.groups;for(let He=0,We=we.length;He<We;He++){let Oe=we[He],rt=Re[Oe.materialIndex];rt&&rt.visible&&m.push(R,ve,rt,q,Ce.z,Oe)}}else Re.visible&&m.push(R,ve,Re,q,Ce.z,null)}}let ue=R.children;for(let ve=0,Re=ue.length;ve<Re;ve++)du(ue[ve],W,q,Z)}function $d(R,W,q,Z){let X=R.opaque,ue=R.transmissive,ve=R.transparent;p.setupLightsView(q),Be===!0&&pe.setGlobalState(_.clippingPlanes,q),Z&&te.viewport(I.copy(Z)),X.length>0&&bl(X,W,q),ue.length>0&&bl(ue,W,q),ve.length>0&&bl(ve,W,q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Qd(R,W,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new Kn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?yo:hi,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));let ue=p.state.transmissionRenderTarget[Z.id],ve=Z.viewport||I;ue.setSize(ve.z*_.transmissionResolutionScale,ve.w*_.transmissionResolutionScale);let Re=_.getRenderTarget(),we=_.getActiveCubeFace(),He=_.getActiveMipmapLevel();_.setRenderTarget(ue),_.getClearColor(z),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Ke&&Pe.render(q);let We=_.toneMapping;_.toneMapping=ns;let Oe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),Be===!0&&pe.setGlobalState(_.clippingPlanes,Z),bl(R,q,Z),K.updateMultisampleRenderTarget(ue),K.updateRenderTargetMipmap(ue),ie.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let Mt=0,Nt=W.length;Mt<Nt;Mt++){let Rt=W[Mt],St=Rt.object,ze=Rt.geometry,Pt=Rt.material,ut=Rt.group;if(Pt.side===Et&&St.layers.test(Z.layers)){let Ln=Pt.side;Pt.side=nn,Pt.needsUpdate=!0,ep(St,q,Z,ze,Pt,ut),Pt.side=Ln,Pt.needsUpdate=!0,rt=!0}}rt===!0&&(K.updateMultisampleRenderTarget(ue),K.updateRenderTargetMipmap(ue))}_.setRenderTarget(Re,we,He),_.setClearColor(z,F),Oe!==void 0&&(Z.viewport=Oe),_.toneMapping=We}function bl(R,W,q){let Z=W.isScene===!0?W.overrideMaterial:null;for(let X=0,ue=R.length;X<ue;X++){let ve=R[X],Re=ve.object,we=ve.geometry,He=ve.group,We=ve.material;We.allowOverride===!0&&Z!==null&&(We=Z),Re.layers.test(q.layers)&&ep(Re,W,q,we,We,He)}}function ep(R,W,q,Z,X,ue){R.onBeforeRender(_,W,q,Z,X,ue),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),X.onBeforeRender(_,W,q,Z,R,ue),X.transparent===!0&&X.side===Et&&X.forceSinglePass===!1?(X.side=nn,X.needsUpdate=!0,_.renderBufferDirect(q,W,Z,X,R,ue),X.side=On,X.needsUpdate=!0,_.renderBufferDirect(q,W,Z,X,R,ue),X.side=Et):_.renderBufferDirect(q,W,Z,X,R,ue),R.onAfterRender(_,W,q,Z,X,ue)}function Sl(R,W,q){W.isScene!==!0&&(W=Se);let Z=k.get(R),X=p.state.lights,ue=p.state.shadowsArray,ve=X.state.version,Re=Y.getParameters(R,X.state,ue,W,q),we=Y.getProgramCacheKey(Re),He=Z.programs;Z.environment=R.isMeshStandardMaterial?W.environment:null,Z.fog=W.fog,Z.envMap=(R.isMeshStandardMaterial?fe:xe).get(R.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",se),He=new Map,Z.programs=He);let We=He.get(we);if(We!==void 0){if(Z.currentProgram===We&&Z.lightsStateVersion===ve)return np(R,Re),We}else Re.uniforms=Y.getUniforms(R),R.onBeforeCompile(Re,_),We=Y.acquireProgram(Re,we),He.set(we,We),Z.uniforms=Re.uniforms;let Oe=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Oe.clippingPlanes=pe.uniform),np(R,Re),Z.needsLights=Lg(R),Z.lightsStateVersion=ve,Z.needsLights&&(Oe.ambientLightColor.value=X.state.ambient,Oe.lightProbe.value=X.state.probe,Oe.directionalLights.value=X.state.directional,Oe.directionalLightShadows.value=X.state.directionalShadow,Oe.spotLights.value=X.state.spot,Oe.spotLightShadows.value=X.state.spotShadow,Oe.rectAreaLights.value=X.state.rectArea,Oe.ltc_1.value=X.state.rectAreaLTC1,Oe.ltc_2.value=X.state.rectAreaLTC2,Oe.pointLights.value=X.state.point,Oe.pointLightShadows.value=X.state.pointShadow,Oe.hemisphereLights.value=X.state.hemi,Oe.directionalShadowMap.value=X.state.directionalShadowMap,Oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Oe.spotShadowMap.value=X.state.spotShadowMap,Oe.spotLightMatrix.value=X.state.spotLightMatrix,Oe.spotLightMap.value=X.state.spotLightMap,Oe.pointShadowMap.value=X.state.pointShadowMap,Oe.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=We,Z.uniformsList=null,We}function tp(R){if(R.uniformsList===null){let W=R.currentProgram.getUniforms();R.uniformsList=Ao.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function np(R,W){let q=k.get(R);q.outputColorSpace=W.outputColorSpace,q.batching=W.batching,q.batchingColor=W.batchingColor,q.instancing=W.instancing,q.instancingColor=W.instancingColor,q.instancingMorph=W.instancingMorph,q.skinning=W.skinning,q.morphTargets=W.morphTargets,q.morphNormals=W.morphNormals,q.morphColors=W.morphColors,q.morphTargetsCount=W.morphTargetsCount,q.numClippingPlanes=W.numClippingPlanes,q.numIntersection=W.numClipIntersection,q.vertexAlphas=W.vertexAlphas,q.vertexTangents=W.vertexTangents,q.toneMapping=W.toneMapping}function Ig(R,W,q,Z,X){W.isScene!==!0&&(W=Se),K.resetTextureUnits();let ue=W.fog,ve=Z.isMeshStandardMaterial?W.environment:null,Re=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:tn,we=(Z.isMeshStandardMaterial?fe:xe).get(Z.envMap||ve),He=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,We=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Oe=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,Mt=!!q.morphAttributes.color,Nt=ns;Z.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Nt=_.toneMapping);let Rt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=Rt!==void 0?Rt.length:0,ze=k.get(Z),Pt=p.state.lights;if(Be===!0&&(j===!0||R!==b)){let pn=R===b&&Z.id===M;pe.setState(Z,R,pn)}let ut=!1;Z.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Pt.state.version||ze.outputColorSpace!==Re||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==we||Z.fog===!0&&ze.fog!==ue||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==pe.numPlanes||ze.numIntersection!==pe.numIntersection)||ze.vertexAlphas!==He||ze.vertexTangents!==We||ze.morphTargets!==Oe||ze.morphNormals!==rt||ze.morphColors!==Mt||ze.toneMapping!==Nt||ze.morphTargetsCount!==St)&&(ut=!0):(ut=!0,ze.__version=Z.version);let Ln=ze.currentProgram;ut===!0&&(Ln=Sl(Z,W,X));let Nr=!1,Dn=!1,zo=!1,Lt=Ln.getUniforms(),Gn=ze.uniforms;if(te.useProgram(Ln.program)&&(Nr=!0,Dn=!0,zo=!0),Z.id!==M&&(M=Z.id,Dn=!0),Nr||b!==R){te.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",R.projectionMatrix),Lt.setValue(D,"viewMatrix",R.matrixWorldInverse);let Mn=Lt.map.cameraPosition;Mn!==void 0&&Mn.setValue(D,me.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Dn=!0,zo=!0)}if(X.isSkinnedMesh){Lt.setOptional(D,X,"bindMatrix"),Lt.setOptional(D,X,"bindMatrixInverse");let pn=X.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Lt.setValue(D,"boneTexture",pn.boneTexture,K))}X.isBatchedMesh&&(Lt.setOptional(D,X,"batchingTexture"),Lt.setValue(D,"batchingTexture",X._matricesTexture,K),Lt.setOptional(D,X,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",X._indirectTexture,K),Lt.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",X._colorsTexture,K));let Wn=q.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&ce.update(X,q,Ln),(Dn||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,Lt.setValue(D,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Gn.envMap.value=we,Gn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&W.environment!==null&&(Gn.envMapIntensity.value=W.environmentIntensity),Dn&&(Lt.setValue(D,"toneMappingExposure",_.toneMappingExposure),ze.needsLights&&Pg(Gn,zo),ue&&Z.fog===!0&&ae.refreshFogUniforms(Gn,ue),ae.refreshMaterialUniforms(Gn,Z,G,V,p.state.transmissionRenderTarget[R.id]),Ao.upload(D,tp(ze),Gn,K)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Ao.upload(D,tp(ze),Gn,K),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(D,"center",X.center),Lt.setValue(D,"modelViewMatrix",X.modelViewMatrix),Lt.setValue(D,"normalMatrix",X.normalMatrix),Lt.setValue(D,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let pn=Z.uniformsGroups;for(let Mn=0,pu=pn.length;Mn<pu;Mn++){let Bs=pn[Mn];Qe.update(Bs,Ln),Qe.bind(Bs,Ln)}}return Ln}function Pg(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function Lg(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,W,q){let Z=k.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),k.get(R.texture).__webglTexture=W,k.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,W){let q=k.get(R);q.__webglFramebuffer=W,q.__useDefaultFramebuffer=W===void 0};let Dg=D.createFramebuffer();this.setRenderTarget=function(R,W=0,q=0){A=R,E=W,v=q;let Z=!0,X=null,ue=!1,ve=!1;if(R){let we=k.get(R);if(we.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(D.FRAMEBUFFER,null),Z=!1;else if(we.__webglFramebuffer===void 0)K.setupRenderTarget(R);else if(we.__hasExternalTextures)K.rebindTextures(R,k.get(R.texture).__webglTexture,k.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Oe=R.depthTexture;if(we.__boundDepthTexture!==Oe){if(Oe!==null&&k.has(Oe)&&(R.width!==Oe.image.width||R.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(R)}}let He=R.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(ve=!0);let We=k.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[W])?X=We[W][q]:X=We[W],ue=!0):R.samples>0&&K.useMultisampledRTT(R)===!1?X=k.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[q]:X=We,I.copy(R.viewport),P.copy(R.scissor),U=R.scissorTest}else I.copy(oe).multiplyScalar(G).floor(),P.copy(Ee).multiplyScalar(G).floor(),U=Ve;if(q!==0&&(X=Dg),te.bindFramebuffer(D.FRAMEBUFFER,X)&&Z&&te.drawBuffers(R,X),te.viewport(I),te.scissor(P),te.setScissorTest(U),ue){let we=k.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+W,we.__webglTexture,q)}else if(ve){let we=W;for(let He=0;He<R.textures.length;He++){let We=k.get(R.textures[He]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+He,We.__webglTexture,q,we)}}else if(R!==null&&q!==0){let we=k.get(R.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,we.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(R,W,q,Z,X,ue,ve,Re=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we){te.bindFramebuffer(D.FRAMEBUFFER,we);try{let He=R.textures[Re],We=He.format,Oe=He.type;if(!ee.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-Z&&q>=0&&q<=R.height-X&&(R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(W,q,Z,X,Ne.convert(We),Ne.convert(Oe),ue))}finally{let He=A!==null?k.get(A).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,W,q,Z,X,ue,ve,Re=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=k.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ve!==void 0&&(we=we[ve]),we)if(W>=0&&W<=R.width-Z&&q>=0&&q<=R.height-X){te.bindFramebuffer(D.FRAMEBUFFER,we);let He=R.textures[Re],We=He.format,Oe=He.type;if(!ee.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.bufferData(D.PIXEL_PACK_BUFFER,ue.byteLength,D.STREAM_READ),R.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Re),D.readPixels(W,q,Z,X,Ne.convert(We),Ne.convert(Oe),0);let Mt=A!==null?k.get(A).__webglFramebuffer:null;te.bindFramebuffer(D.FRAMEBUFFER,Mt);let Nt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await q0(D,Nt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,rt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ue),D.deleteBuffer(rt),D.deleteSync(Nt),ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,W=null,q=0){let Z=Math.pow(2,-q),X=Math.floor(R.image.width*Z),ue=Math.floor(R.image.height*Z),ve=W!==null?W.x:0,Re=W!==null?W.y:0;K.setTexture2D(R,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,ve,Re,X,ue),te.unbindTexture()};let Ng=D.createFramebuffer(),Ug=D.createFramebuffer();this.copyTextureToTexture=function(R,W,q=null,Z=null,X=0,ue=null){ue===null&&(X!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ue=X,X=0):ue=0);let ve,Re,we,He,We,Oe,rt,Mt,Nt,Rt=R.isCompressedTexture?R.mipmaps[ue]:R.image;if(q!==null)ve=q.max.x-q.min.x,Re=q.max.y-q.min.y,we=q.isBox3?q.max.z-q.min.z:1,He=q.min.x,We=q.min.y,Oe=q.isBox3?q.min.z:0;else{let Wn=Math.pow(2,-X);ve=Math.floor(Rt.width*Wn),Re=Math.floor(Rt.height*Wn),R.isDataArrayTexture?we=Rt.depth:R.isData3DTexture?we=Math.floor(Rt.depth*Wn):we=1,He=0,We=0,Oe=0}Z!==null?(rt=Z.x,Mt=Z.y,Nt=Z.z):(rt=0,Mt=0,Nt=0);let St=Ne.convert(W.format),ze=Ne.convert(W.type),Pt;W.isData3DTexture?(K.setTexture3D(W,0),Pt=D.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(K.setTexture2DArray(W,0),Pt=D.TEXTURE_2D_ARRAY):(K.setTexture2D(W,0),Pt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,W.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,W.unpackAlignment);let ut=D.getParameter(D.UNPACK_ROW_LENGTH),Ln=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Nr=D.getParameter(D.UNPACK_SKIP_PIXELS),Dn=D.getParameter(D.UNPACK_SKIP_ROWS),zo=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,He),D.pixelStorei(D.UNPACK_SKIP_ROWS,We),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Oe);let Lt=R.isDataArrayTexture||R.isData3DTexture,Gn=W.isDataArrayTexture||W.isData3DTexture;if(R.isDepthTexture){let Wn=k.get(R),pn=k.get(W),Mn=k.get(Wn.__renderTarget),pu=k.get(pn.__renderTarget);te.bindFramebuffer(D.READ_FRAMEBUFFER,Mn.__webglFramebuffer),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,pu.__webglFramebuffer);for(let Bs=0;Bs<we;Bs++)Lt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,k.get(R).__webglTexture,X,Oe+Bs),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,k.get(W).__webglTexture,ue,Nt+Bs)),D.blitFramebuffer(He,We,ve,Re,rt,Mt,ve,Re,D.DEPTH_BUFFER_BIT,D.NEAREST);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||R.isRenderTargetTexture||k.has(R)){let Wn=k.get(R),pn=k.get(W);te.bindFramebuffer(D.READ_FRAMEBUFFER,Ng),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Ug);for(let Mn=0;Mn<we;Mn++)Lt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wn.__webglTexture,X,Oe+Mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wn.__webglTexture,X),Gn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,pn.__webglTexture,ue,Nt+Mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,pn.__webglTexture,ue),X!==0?D.blitFramebuffer(He,We,ve,Re,rt,Mt,ve,Re,D.COLOR_BUFFER_BIT,D.NEAREST):Gn?D.copyTexSubImage3D(Pt,ue,rt,Mt,Nt+Mn,He,We,ve,Re):D.copyTexSubImage2D(Pt,ue,rt,Mt,He,We,ve,Re);te.bindFramebuffer(D.READ_FRAMEBUFFER,null),te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gn?R.isDataTexture||R.isData3DTexture?D.texSubImage3D(Pt,ue,rt,Mt,Nt,ve,Re,we,St,ze,Rt.data):W.isCompressedArrayTexture?D.compressedTexSubImage3D(Pt,ue,rt,Mt,Nt,ve,Re,we,St,Rt.data):D.texSubImage3D(Pt,ue,rt,Mt,Nt,ve,Re,we,St,ze,Rt):R.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ue,rt,Mt,ve,Re,St,ze,Rt.data):R.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ue,rt,Mt,Rt.width,Rt.height,St,Rt.data):D.texSubImage2D(D.TEXTURE_2D,ue,rt,Mt,ve,Re,St,ze,Rt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ut),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ln),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Nr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Dn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zo),ue===0&&W.generateMipmaps&&D.generateMipmap(Pt),te.unbindTexture()},this.initRenderTarget=function(R){k.get(R).__webglFramebuffer===void 0&&K.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?K.setTextureCube(R,0):R.isData3DTexture?K.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?K.setTexture2DArray(R,0):K.setTexture2D(R,0),te.unbindTexture()},this.resetState=function(){E=0,v=0,A=null,te.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Ya=new L;function $n(s,e,t,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ya.copy(e),Ya[n]=0,Ya.normalize();let c=.5*o/(o+a),u=1-Ya.angleTo(s)/l;return Math.sign(Ya[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Ih=class s extends Ai{constructor(e=1,t=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new L,c=new L,u=new L(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=h.length/6,x=new L,m=.5/o;for(let p=0,S=0;p<h.length;p+=3,S+=2)switch(l.fromArray(h,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[p+0]=u.x*Math.sign(l.x)+c.x*r,h[p+1]=u.y*Math.sign(l.y)+c.y*r,h[p+2]=u.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[S+0]=$n(x,c,"z","y",r,n),d[S+1]=1-$n(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[S+0]=1-$n(x,c,"z","y",r,n),d[S+1]=1-$n(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[S+0]=1-$n(x,c,"x","z",r,e),d[S+1]=$n(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-$n(x,c,"x","z",r,e),d[S+1]=1-$n(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-$n(x,c,"x","y",r,e),d[S+1]=1-$n(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[S+0]=$n(x,c,"x","y",r,e),d[S+1]=1-$n(x,c,"y","x",r,t);break}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.segments,e.radius)}};var Jt=Math.PI,os=Jt*2,{cos:En,sin:rn}=Math,sn=16773074,Qn=16775397,Ze=16492852,An=16772234,xn=2078130,As=7534300,Ro=1652831,Co=1791616,Za=16733553,ui=16751787,Sr=11829501,Ph=7684263,wr=10440511,rs=14914387,kM=new Ai,zM=new Ih(1,1,1,1,.13),VM=new ur(.5,14,10),HM=new wa(.5,1),GM=new cr(.5,.5,1,20),WM=new cr(.06,.5,1,14),XM=new cr(.5,.34,1,16),qM=new L(0,1,0),Io=(...s)=>new L(...s),YM=new Ra({vertexColors:!0,shininess:28,specular:3420985,side:Et}),Yf=new Map,Es=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}shape(e,t,n,i,r,o,a,l,c=0,u=0,h=0){let f=c.isQuaternion?c:new Vt().setFromEuler(new Sn(c,u,h,"YXZ")),d=new Ye().compose(Io(n,i,r),f,Io(o,a,l)),g=new je().getNormalMatrix(d),x=new Ae(t),m=Io(),p=Io(),S=this.p.length/3,{position:y,normal:_}=e.attributes;for(let w=0;w<y.count;w++){m.fromBufferAttribute(y,w).applyMatrix4(d),p.fromBufferAttribute(_,w).applyNormalMatrix(g),this.p.push(m.x,m.y,m.z),this.n.push(p.x,p.y,p.z);let E=.9+.1*p.y;this.c.push(x.r*E,x.g*E,x.b*E)}if(e.index)for(let w of e.index.array)this.i.push(S+w);else for(let w=0;w<y.count;w++)this.i.push(S+w)}box(...e){this.shape(zM,...e)}slab(...e){this.shape(kM,...e)}ball(e,t,n,i,r,o=r,a=r,...l){this.shape(VM,e,t,n,i,r,o,a,...l)}stone(...e){this.shape(HM,...e)}disk(e,t,n,i,r,o,a=r,...l){this.shape(GM,e,t,n,i,r,o,a,...l)}taper(...e){this.shape(WM,...e)}planter(...e){this.shape(XM,...e)}beam(e,t,n,i){let r=Io(...t),o=Io(...n),a=r.clone().lerp(o,.5),l=new Vt().setFromUnitVectors(qM,o.clone().sub(r).normalize());this.disk(e,a.x,a.y,a.z,i,r.distanceTo(o),i,l)}hoop(e,t,n,i,r,o,a=.04,l=0,c=0,u=os,h=0){this.shape(new Ea(.5,a/Math.max(r,o),7,28,u),e,t,n,i,r,o,Math.max(r,o),l,c,h)}star(e,t,n,i,r,o=0,a=0){let l=new po;for(let c=0;c<10;c++){let u=Jt/2+c*os/10,h=c%2?.24:.51;l[c?"lineTo":"moveTo"](h*En(u),h*rn(u))}l.closePath(),this.shape(new Sa(l,{depth:.11,bevelThickness:.05,bevelSize:.036,bevelSegments:1}),e,t,n,i,r,r,r,o,0,a)}geo(){let e=new ft;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new Xe(n,3));return e.setIndex(this.i),e.computeBoundingBox(),e.computeBoundingSphere(),e}mesh(){return new lt(this.geo(),YM)}};function Zf(s,e,t,n,i,r){for(let o=0;o<6;o++){let a=o*os/6;s.ball(r,e+En(a)*i*.42,t+rn(a)*i*.38,n,i*.72,i*.45,i*.32,0,0,a)}s.ball(An,e,t,n+i*.11,i*.55)}function Im(s,e,t,n,i,r=ui){for(let o=-4;o<=4;o++){let a=o*.303;s.ball(o%2?r:16767706,e+i*.41*rn(a),t+i*.41*En(a),n+i*.025*Math.abs(o),i*.32,i*(.96-.02*Math.abs(o)),i*.21,0,0,-a),s.ball(sn,e+i*.79*rn(a),t+i*(.83-.01*Math.abs(o))*En(a),n+i*(.094+.025*Math.abs(o)),i*.078)}s.ball(Ze,e,t,n+i*.07,i*.38,i*.24,i*.14),s.ball(Qn,e,t,n+i*.15,i*.18)}function Dh(s,e,t,n,i,r){let o=(a,l,c,u,h)=>{let f=[e+a*i,t+l*i,n+Math.sin(11*a)*i*.12],d=[e+c*i,t+u*i,n+Math.sin(11*c)*i*.12],g=(h*.024+.036)*i;s.beam(r,f,d,g),s.stone(h?r:16761774,...d,g*1.12,g*1.24,g*1.12),h&&(o(c,u,c+(c-a)*.64+.042,u+.12+h*.028,h-1),o(c,u,c-(c>=0?1:-1)*(.062+h*.038),u+.088+h*.027,h-1))};o(0,0,.01,.34,3),o(0,.1,-.24,.3,2),o(0,.09,.26,.26,2)}function Lh(s,e,t,n,i,r=xn){for(let o=0;o<9;o++){let a=o*2.4,l=(.57+.27*En(o*8))*i,c=.18*i;s.ball(o%2?r:9628319,e+i*.19*rn(a),t+l*.4,n+i*.19*En(a),c,l,i*.088,.63,a,0)}}function ZM(s){let e=new Es,t=[-1,1];function n(o,a,l,c=wr){for(let u of t)for(let h of t)e.taper(c,u*o*.39,l/2,h*a*.37,.115,l,.115,Jt),e.disk(Ze,u*o*.39,.035,h*a*.37,.105,.07)}function i(o=1){e.disk(Ro,0,.045,0,.44,.09),e.disk(Ze,0,.1,0,.35,.054),e.disk(rs,0,o/2,0,.088,o),e.ball(Ze,0,o*.83,0,.17)}function r(){e.planter(sn,0,.19,0,.53,.36,.53),e.disk(Ze,0,.34,0,.56,.07),e.disk(Co,0,.383,0,.45,.035),e.disk(xn,0,.09,0,.42,.075)}if(Nn.includes(s)){let o={ivory:16772549,cedar:15178855,rose:16758203,aqua:7658456}[s];if(e.box(9658963,0,-.015,0,.996,.19,.996),s==="cedar")for(let a=-1;a<=1;a++)e.box(a===0?16565644:o,0,.083,a*.33,.987,.074,.32);else{e.box(o,0,.078,0,.987,.081,.987);for(let a of t)for(let l of t)e.slab(s==="ivory"?15381097:sn,a*.412,.12,l*.412,.105,.007,.105,0,.785)}}else if(["wall","arch","window","rail"].includes(s)){let o=s==="rail"?.55:1.62;for(let a of t)e.box(sn,.45*a,o/2,0,.1,o,.16),e.box(Ze,.45*a,o-.03,0,.124,.12,.195),e.ball(Qn,.45*a,o+.07,0,.128);if(s==="arch"){e.hoop(sn,0,1.04,0,.88,1.02,.075,0,0,Jt);for(let a of t)e.hoop(Ze,0,1.04,a*.07,.84,1,.025,0,0,Jt);e.star(Ze,0,1.53,.08,.25)}else if(e.box(xn,0,o,0,1,.12,.205),e.box(Ze,0,o-.072,0,1,.032,.173),e.box(Co,0,.096,0,1,.19,.158),e.box(Ze,0,.19,0,1,.04,.17),s==="rail")for(let a=-2;a<=2;a++)e.disk(sn,a*.16,.34,0,.07,.34);else{e.box(s==="window"?8510418:16771266,0,o*.5,0,.915,o-.13,.09),e.box(xn,0,.38,0,.92,.34,.105),e.slab(Ze,0,.55,0,.92,.037,.134);for(let a of t)if(s==="window")e.disk(Co,0,1.035,a*.064,.7,.056,.7,Jt/2),e.disk(5363957,0,1.035,a*.092,.604,.035,.604,Jt/2),e.hoop(Ze,0,1.035,a*.099,.67,.67,.041),e.slab(sn,0,1.035,a*.121,.037,.58,.035),e.slab(sn,0,1.035,a*.121,.58,.037,.035,0);else{for(let l=-1;l<=1;l++)e.box(16774104,l*.269,1,a*.054,.24,.78,.018);e.hoop(rs,0,1.02,a*.073,.43,.43,.017),e.star(Ze,0,1.02,a*.078,.3,a<0?Jt:0)}}}else if(s==="bed"||s==="canopy"){let o=s==="bed";n(1.86,1.75,.19),e.box(Ze,0,.205,0,1.87,.18,1.82),e.box(Qn,0,.36,0,1.86,.265,1.82),e.box(o?16417179:7436004,0,.475,.247,1.85,.235,1.31),e.box(o?ui:Sr,0,.56,-.23,1.82,.135,.225);for(let a of t)e.box(sn,a*.424,.548,-.59,.75,.186,.41,-.19,0,a*.035),e.box(An,a*.81,.597,.266,.04,.01,1.16);if(o)Im(e,0,.41,-.82,.98);else{e.box(Ph,0,.77,-.827,1.76,.74,.113);for(let a of t)for(let l of t)e.disk(Ze,a*.846,.95,l*.82,.055,1.87),e.ball(An,a*.846,1.9,l*.82,.144),e.ball(16763869,a*.81,1.14,l*.8,.208,1.45,.208);e.box(Sr,0,1.81,0,1.87,.137,1.82);for(let a=-2;a<=2;a++)e.ball(Ph,a*.36,1.766,.86,.39,.283,.108)}e.star(An,0,.606,.3,.41,-Jt/2,.23)}else if(s==="chair"||s==="sofa"||s==="crown"){let o=s==="chair",a=s==="crown",l=o?.93:1.85,c=a?Ph:Za;if(n(l,.88,.19,Ze),e.box(Ze,0,.19,0,l,.171,.84),e.box(c,0,.31,.03,l,.27,.85),o||a)Im(e,0,.35,-.328,o?.52:1,a?Sr:ui);else{e.box(Za,0,.58,-.31,l,.77,.214,-.15);for(let u of t)e.box(ui,u*.37,.44,.06,.72,.174,.57),e.box(u===1?An:sn,u*.563,.657,-.017,.36,.364,.154,-.28,0,u*.23)}for(let u of t)e.box(a?Ze:ui,u*(l/2-.085),.486,.019,.186,.37,.804),e.ball(sn,u*(l/2-.085),.526,.411,.115);if(a){e.disk(Ze,0,.1,0,1.85,.2),e.disk(Ph,0,.15,0,1.74,.1);for(let u=-2;u<=2;u++){let h=1.74-.18*Math.abs(u);e.taper(Ze,.34*u,h*.5,-.55,.26,h,.26),e.ball(u===0?As:An,.34*u,h,-.55,.182)}e.star(Ze,0,1.435,-.34,.41)}}else if(s==="stool"||s==="tea")if(n(.75,.75,.35),e.disk(Ze,0,.333,0,.812,.087),e.disk(s==="stool"?xn:rs,0,.41,0,.85,.124),s==="stool")e.ball(As,0,.48,0,.85,.194,.85),e.star(sn,0,.588,0,.55,-Jt/2,.33);else{e.disk(sn,0,.48,0,.775,.03),e.ball(xn,-.12,.59,0,.26,.212,.26),e.disk(Ze,-.12,.705,0,.133,.043),e.hoop(Ze,-.257,.62,0,.12,.12,.024),e.beam(xn,[-.06,.6,0],[.097,.696,0],.072);for(let o of t)e.disk(ui,.138,.516,o*.14,.19,.03),e.planter(xn,.138,.57,o*.14,.119,.082,.119)}else if(s==="shelf"||s==="wardrobe"||s==="piano"||s==="vanity"){let o=s==="wardrobe",a=s==="piano",l=s==="vanity",c=o?.91:1.86,u=l?.63:a?1.08:1.48,h=a?Ro:o?Co:l?sn:wr;if(n(c,.68,.24),e.box(h,0,u/2+.116,-.08,c,u,.55),e.box(Ze,0,u+.13,-.08,c+.045,.086,.61),e.box(o?xn:h,0,u+.216,-.08,c+.048,.12,.66),o){for(let f of t)e.box(xn,f*.208,.91,.219,.38,1.25,.08),e.box(Co,f*.208,.91,.262,.291,1.129,.02),e.ball(Ze,f*.085,.865,.298,.08);e.star(An,0,1.48,.28,.226)}else if(a){e.box(Ze,0,.603,.26,1.786,.198,.33),e.box(Ro,0,.708,.28,1.784,.084,.33);for(let f=0;f<17;f++)e.slab(Qn,(f-8)*.099,.76,.285,.09,.05,.29),![2,6].includes(f%7)&&f<16&&e.slab(Ro,(f-7.5)*.099,.806,.224,.05,.06,.144);e.box(sn,0,.96,.248,.59,.32,.04,-.18);for(let f=0;f<4;f++)e.slab(wr,0,.876+f*.048,.279,.48,.01,.013)}else if(l){e.hoop(Ze,0,1.193,-.2,.91,.91,.057),e.disk(10287102,0,1.193,-.2,.84,.05,.84,Jt/2);for(let f of t)e.box(ui,.44*f,.485,.235,.85,.338,.087),e.ball(Ze,.44*f,.485,.291,.109),e.ball(Sr,.68*f,.956,-.02,.179,.24,.179),e.disk(Ze,.68*f,1.091,-.02,.092,.072)}else for(let f=0;f<3;f++){e.box(Ro,0,.452+f*.428,.187,1.69,.426,.057),e.box(rs,0,.228+f*.428,.15,1.78,.067,.37);for(let d=0;d<10;d++){let g=.26+.096*Math.abs(rn(d*8+f)),x=(d-4.5)*.153,m=.264+.428*f;e.box([xn,ui,Qn,Sr,rs][(d+2*f)%5],x,m+g/2,.251,.137,g,.14),e.slab(Ze,x,m+.068,.331,.112,.021,.012)}}}else if(s==="lamp"||s==="beacon"||s==="jelly"){let o=s!=="lamp",a=o?1.3:.65;if(i(a),s==="beacon"){e.disk(Co,0,a-.1,0,.54,.096),e.ball(An,0,a+.11,0,.392,.5,.392);for(let l=0;l<5;l++)e.disk(Ze,.22*En(l*os/5),a+.13,.22*rn(l*os/5),.032,.5);e.taper(xn,0,a+.526,0,.66,.395,.66),e.ball(Ze,0,a+.749,0,.13)}else if(s==="jelly"){e.ball(Sr,0,a,0,.85,.54,.85),e.ball(16767476,0,a+.09,0,.692,.46,.692);for(let l=0;l<10;l++){let c=.317*En(l*os/10),u=.317*rn(l*os/10),h=.41+.16*rn(4*l);e.ball(ui,c,a-.12,u,.249,.214,.249),e.disk(As,c,a-.14-h/2,u,.028,h),e.ball(Qn,c,a-.14-h,u,.081)}}else e.disk(Ze,0,.567,0,.46,.055),e.ball(Qn,0,.798,0,.524,.524,.524),e.hoop(Ze,0,.804,0,.696,.696,.027,0,0,os),e.star(An,0,1.154,0,.2)}else if(s==="mirror"){i(.47),e.hoop(Ze,0,.98,0,.804,1.237,.057),e.disk(10413557,0,.98,0,.756,.084,1.18,Jt/2);for(let o of t)for(let a=1;a<9;a++){let l=a*Jt/9;e.ball(a%3?Qn:As,o*.401*rn(l),.98+.619*En(l),.046,a%3?.036:.06)}e.star(Ze,0,1.596,.045,.227),e.ball(As,0,1.596,.077,.069)}else if(s==="vase"||s==="kelp"||s==="pink")if(r(),s==="kelp")Lh(e,0,.36,0,.795);else if(s==="vase")for(let o=-1;o<=1;o++){let a=o*.247,l=.83-.15*Math.abs(o);e.beam(xn,[0,.38,0],[a,l,0],.042),Zf(e,a,l,0,.183,o===0?Za:ui)}else Dh(e,0,.331,0,1.47,Za);else if(s==="garden"){e.box(rs,0,.16,0,.926,.31,.863),e.box(wr,0,.325,0,.867,.064,.767),Lh(e,0,.331,0,.608);for(let o=0;o<6;o++)Zf(e,.296*En(o*Jt/3),.494+.112*rn(o*6),.287*rn(o*Jt/3),.175,[Za,An,Sr][o%3])}else if(s==="chest"){e.box(wr,0,.285,0,.898,.501,.608),e.box(rs,0,.571,-.227,.91,.235,.6,-.96);for(let o of t)e.box(Ze,.317*o,.266,0,.076,.542,.62),e.box(Ze,.317*o,.576,-.227,.075,.242,.605,-.96);e.box(Ze,0,.335,.319,.173,.184,.076);for(let o=0;o<9;o++)e.ball([An,Qn,As][o%3],.3*En(o*2.4),.534+.056*rn(o*3),.134*rn(o*2.4),.167)}else if(s==="globe")i(.53),e.disk(Ze,0,.428,0,.58,.061),e.ball(3657181,0,.777,0,.853,.759,.853),e.hoop(Ze,0,1.061,0,.59,.59,.039,Jt/2),e.ball(16741669,.037,.793,.389,.353,.229,.136),e.ball(Qn,.013,.793,.407,.08,.219,.156),e.taper(16746799,-.194,.793,.385,.21,.137,.09,0,0,-Jt/2),e.ball(Ro,.136,.824,.447,.044),e.ball(Qn,.155,.948,.36,.067);else if(s==="harp"){e.box(wr,0,.116,0,.867,.191,.532),e.beam(Ze,[-.356,.151,0],[-.327,1.366,0],.129),e.beam(rs,[-.319,.21,0],[.372,1.11,0],.148);for(let o=0;o<6;o++){let a=-.21+o*.089;e.beam(An,[a,.286+o*.116,0],[a,1.23-o*.034,0],.021)}e.beam(Ze,[-.336,1.293,0],[.385,1.066,0],.121),e.star(An,-.33,1.389,0,.227)}else if(s==="swing"){for(let o of t){for(let a of t)e.beam(wr,[.875*o,0,.405*a],[.813*o,1.658,0],.114);e.disk(Ze,.606*o,1,0,.039,1.215),Zf(e,.811*o,1.574,.06,.159,ui)}e.box(rs,0,1.64,0,1.948,.118,.144),e.box(xn,0,.419,0,1.412,.131,.602),e.box(As,0,.546,0,1.158,.164,.514),e.box(xn,0,.711,-.26,1.325,.493,.102,-.16)}else if(s==="fountain"){for(let[o,a]of[[.16,1.915],[.734,1.122],[1.209,.64]])e.planter(sn,0,o,0,a,.276,a),e.hoop(Ze,0,o+.13,0,a,a,.043,Jt/2),e.disk(As,0,o+.144,0,a*.96,.031),e.disk(sn,0,o+.216,0,a*.273,.542);e.ball(An,0,1.604,0,.393);for(let o=0;o<8;o++){let a=o*os/8;e.beam(7399678,[.53*En(a),.872,.53*rn(a)],[.704*En(a),.31,.704*rn(a)],.044),e.ball(Qn,.71*En(a),.36,.71*rn(a),.124)}}else throw Error("Missing design: "+s);return e.mesh()}function Ka(s){return Yf.has(s)||Yf.set(s,ZM(s)),Yf.get(s).clone()}function Kf(s,e,t,n=!1){let i=e===0?21:s*e<0?24:n?9:13;return e+(s-e)*Math.exp(-i*t)}function Pm(s,e,t,n){let i=e-s.x,r=t-s.y,o=Math.hypot(i,r);o>n&&(s.x=e-i/o*n,s.y=t-r/o*n);let a=i/Math.max(n,o),l=r/Math.max(n,o),c=u=>{let h=Math.max(0,(Math.abs(u)-.08)/.92);return Math.sign(u)*h*(.68+.32*h)};return{x:a,y:l,ax:c(a),ay:-c(l)}}var fi=1800,Uh=["\u73CA\u745A\u82B1\u56ED","\u6708\u5149\u6C34\u6BCD\u6E7E","\u6C89\u661F\u795E\u6BBF"],dt=(s,e=0,t=1)=>Math.min(t,Math.max(e,s)),Tt=(s,e,t)=>s+(e-s)*t,Ft=(s,e,t)=>{let n=dt((t-s)/(e-s));return n*n*(3-2*n)};function Rn(s){return()=>(s=Math.imul(1664525,s)+1013904223>>>0,s/4294967296)}function Ot(s){return 14*Math.sin(.016*s)+6*Math.sin(.041*s+.5)+18*Math.sin(.009*s-1.3)}function Cn(s){return 2.35*Math.sin(s*.028+1.4)+1.7*Math.cos(s*.047)+1.3*Math.sin(s*.015)}function Rs(s){let e=Math.floor(s*100),t=n=>String(n).padStart(2,"0");return t(Math.floor(e/6e3))+":"+t(Math.floor(e/100)%60)+"."+t(e%100)}var Jf=28,ja=1.5,$a=2.5,Fh=.94,jf=2.22,$f=.6,Ja=.82,Qf=.26,KM=[[0,0],[3.4,1.2],[-2.4,.2],[-4.2,-1.8],[2.2,2.35],[4.1,-1.45],[-2.8,-.6],[-4.2,2.45],[2.8,.5],[.3,-2.3],[-4,1.7],[3.5,-1.1],[1.2,-2.4],[-3.9,2.55],[3.8,1.1],[-2.7,-1.9],[3.9,2.6],[4.4,-2.4],[-3.7,.1],[1.5,2.65],[4.25,-1.9],[-4.15,2.5],[3.75,-1.4],[-3.8,-.6],[3.95,2.55],[-4,-2.35],[3.45,1.6],[-4.25,1.1],[3.8,-2.35],[0,0]],JM=[[0,0],[3,.8],[-2,.15],[-4,-1.7],[1,1.8],[4,.7],[0,-1.4],[-4,1.4],[-2,-1.2],[3,1.6],[4,-1.65],[-2.5,1.8],[1,.45],[-4,-1.9],[-1,1.6],[4,.5],[2,-1.5],[-3,1.85],[-4,-.6],[2,-1.35],[3,1.5],[-3,-1.65],[0,1.9],[4,-.45],[-2,1.55],[-4,-1.3],[2,-1.85],[4,1.9],[-2,1.25],[0,0]];function Lm(s,e){let t=[{d:0,x:0,y:0}],n=[],i=[];for(let a=0;a<s.length;a++){let[l,c]=s[a],u=a*60+47+(e&&a>2&&a<29?[4,-4,0,2][a%4]:0),h={x:l,y:c,d:u,kind:"ring"};i.push(h),t.push(h),n.push(h)}let r=s.length*4;function o(a){let l=1;for(;l<t.length-1&&t[l].d<a;)l++;let c=t[l-1],u=t[l],h=Ft(c.d+4,u.d-9,a);return[Tt(c.x,u.x,h),Tt(c.y,u.y,h)]}for(let a=0;a<i.length;a++){let l=i[a];for(let c=4;c>0;c--){let u=l.d-c*8.1,[h,f]=o(u);n.push({d:u,x:h,y:f,kind:"pearl"})}if(a%3===1){let c=l.d+8,[u,h]=o(c);n.push({d:c,x:u,y:h,kind:"shell"})}if(a){if(e){for(let c of a<8?[24]:[30,11]){let u=l.d-c,[h,f]=o(u),d=a<10?3.35:a<20?3.05:2.8,g=Math.abs(h)>1.5?-Math.sign(h):a%2?-1:1,x=a>=10&&c===30?[g,-g]:[g];for(let m of x){let p=h+m*d;Math.abs(p)<=6.1&&n.push({d:u,x:p,y:f,kind:"mine"})}}continue}for(let c=0;c<(a>9?2:1);c++){let u=l.d-(c?10:31),[h,f]=o(u),d=h>1?-1:h<-1||(a+c)%2?1:-1,g=dt(h+d*(a%3===1?3.35:4.2),-5.9,5.9),x=dt(f+[0,.9,-1][(a+c)%3],-2.1,2.1);n.push({d:u,x:g,y:x,kind:"mine"}),a>6&&a%2===0&&!c&&Math.abs(h)<3.4&&n.push({d:u,x:h-d*3.9,y:-f*.65,kind:"mine"})}}}return n.sort((a,l)=>a.d-l.d),{gates:i,items:n,pearls:r,guide:o,timed:e}}var Tr=Lm(JM,!1),Qa=Lm(KM,!0),{gates:_w,items:yw,pearls:vw,guide:Mw}=Tr;function Oh(s,e,t){if(!s)return null;let n=s.samples,i=n.length-1;if(e===0&&t>n[i][0])return null;let r=0,o=i;if(e===0)for(;o-r>1;){let u=r+o>>1;n[u][0]>t?o=u:r=u}else r=dt(Math.floor(t/3),0,i-1),o=r+1;let a=n[r],l=n[o],c=dt(e===0?(t-a[0])/(l[0]-a[0]):t/3-r);return{d:(r+c)*3,time:Tt(a[0],l[0],c),x:Tt(a[1],l[1],c),y:Tt(a[2],l[2],c)}}var Nh=class{constructor(e,t=Tr){this.course=t,this.event=e,this.reset()}reset(){Object.assign(this,{d:0,x:0,y:0,vx:0,vy:0,time:0,speed:0,count:0,shells:0,rings:0,chain:0,perfect:0,longest:0,deadline:this.course.timed?Jf:1/0,expired:!1,taken:new Set,boostBuffer:0,gold:0,section:0,energy:40,jet:0,drift:0,driftCooldown:0,surge:0,hit:0,combo:0,cursor:0,done:!1,samples:[[0,0,0]],hits:0})}get remaining(){return Math.max(0,this.deadline-this.time)}boost(){if(!(this.done||this.surge>0)){if(this.energy<99.99){this.energy>=88?this.boostBuffer=.22:this.event("empty");return}this.boostBuffer=0,this.energy=0,this.surge=2.85,this.hit=0,this.event("boost")}}tick(e,t,n,i){if(this.done)return;let{items:r,timed:o}=this.course;e=Math.min(e,this.remaining);let a=m=>Math.max(0,m-e);this.surge=a(this.surge),this.jet=a(this.jet),this.hit=a(this.hit),this.driftCooldown=a(this.driftCooldown),this.gold=a(this.gold);let l=this.energy;if(i&&!this.driftCooldown){if(Math.abs(t)>.25&&Math.abs(this.x)<6.45&&this.speed>10){let m=this.drift;this.drift=Math.min(1,this.drift+e*1.75*Math.abs(t)),m<Ja&&this.drift>=Ja&&(this.gold=Qf)}}else this.drift>0&&(this.drift>=$f&&(this.jet=Math.max(this.jet,this.gold?1.95:.65+this.drift*.65),this.energy+=this.gold?26:18*this.drift,this.driftCooldown=1.3,this.event("drift")),this.drift=this.gold=0);let c=this.hit>.55?8.5:18.6+(this.jet>0?6.8:0)+(this.surge>0?12:0);this.speed=Tt(this.speed,c,1-Math.exp(-e*(this.speed<c?3.3:6)));let u=this.d,h=this.x,f=this.y,d=Math.min(e,(fi-this.d)/this.speed);this.time+=d,this.d+=d*this.speed;let g=this.surge?1.23:1;for(this.vx=Kf(this.vx,t*g*(this.drift?10.6:8.8),e,this.drift>0),this.vy=Kf(this.vy,n*g*6.1,e),this.x=dt(this.x+this.vx*d,-6.5,6.5),this.y=dt(this.y+this.vy*d,-3,3.6),Math.abs(this.x)>=6.5&&(this.vx=0),(this.y===3.6||this.y===-3)&&(this.vy=0),this.energy+=e*.85;this.cursor<r.length&&this.d>=r[this.cursor].d-.4;){let m=r[this.cursor++],p=Math.hypot(m.x-this.x,m.y-this.y);if(m.kind==="ring")if(p<jf){let S=p<Fh;S&&this.perfect++,o&&(this.deadline+=S?$a:ja),this.jet=Math.max(this.jet,1.75),this.chain++,this.longest=Math.max(this.longest,this.chain),this.rings++,this.energy+=12,this.taken.add(m),this.event(S?"perfect":"ring",m)}else this.chain=0,o&&this.event("miss");else if(m.kind==="shell")p<1.55&&(this.shells++,this.taken.add(m),this.event("shell",m));else if(m.kind==="pearl")p<1.4?(this.energy+=8,this.count++,this.combo++,this.taken.add(m),this.event("pearl",m)):this.combo=0;else if(p<1.43&&!this.hit){if(this.taken.add(m),this.surge){this.event("shield",m);continue}this.hit=1.5,this.jet=0,this.hits++,this.chain=0,this.vx=this.x<m.x?-6:6,this.event("hit",m)}}this.energy=dt(this.energy,0,100),this.boostBuffer>0?this.energy>=100?this.boost():(this.boostBuffer=a(this.boostBuffer),this.boostBuffer||this.event("empty")):l<100&&this.energy>=100&&this.event("ready");let x=Math.min(2,Math.floor(this.d/600));if(x!==this.section&&(this.section=x,this.event("section")),this.d>=fi-1e-6?(this.d=fi,this.done=!0):this.remaining<=1e-8&&(this.time=this.deadline,this.expired=this.done=!0),this.d>=this.samples.length*3){let m=dt((this.samples.length*3-u)/(this.d-u));this.samples.push([+(this.time-d+d*m).toFixed(4),+Tt(h,this.x,m).toFixed(3),+Tt(f,this.y,m).toFixed(3)])}this.done&&this.event(this.expired?"timeout":"finish")}};function ed(s,e){if(e===bf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===So||e===Xa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===So)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Bh=class extends Di{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ad(t)}),this.register(function(t){return new ld(t)}),this.register(function(t){return new xd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new yd(t)}),this.register(function(t){return new hd(t)}),this.register(function(t){return new ud(t)}),this.register(function(t){return new fd(t)}),this.register(function(t){return new dd(t)}),this.register(function(t){return new od(t)}),this.register(function(t){return new pd(t)}),this.register(function(t){return new cd(t)}),this.register(function(t){return new gd(t)}),this.register(function(t){return new md(t)}),this.register(function(t){return new sd(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Md(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=es.extractUrlBase(e);o=es.resolveURL(c,this.path)}else o=es.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new go(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Om){try{o[it.KHR_BINARY_GLTF]=new bd(e)}catch(h){i&&i(h);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Cd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case it.KHR_MATERIALS_UNLIT:o[h]=new rd;break;case it.KHR_DRACO_MESH_COMPRESSION:o[h]=new Sd(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[h]=new wd;break;case it.KHR_MESH_QUANTIZATION:o[h]=new Td;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function jM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},sd=class{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new Ae(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],tn);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ua(u),c.distance=h;break;case"spot":c=new Na(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Fi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},rd=class{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return qt}extendParams(e,t,n){let i=[];e.color=new Ae(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],tn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Ut))}return Promise.all(i)}},od=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ad=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}},ld=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},cd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},hd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Ae(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],tn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ut)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ud=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},fd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ae().setRGB(a[0],a[1],a[2],tn),Promise.all(r)}},dd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},pd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ae().setRGB(a[0],a[1],a[2],tn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ut)),Promise.all(r)}},md=class{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},gd=class{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:wn}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},xd=class{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},_d=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},yd=class{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},vd=class{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}},Md=class{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==ei.TRIANGLES&&c.mode!==ei.TRIANGLE_STRIP&&c.mode!==ei.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],f=c[0].count,d=[];for(let g of h){let x=new Ye,m=new L,p=new Vt,S=new L(1,1,1),y=new rr(g.geometry,g.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&S.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(m,p,S));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];y.instanceColor=new Ms(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);wt.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),d.push(y)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},Om="glTF",el=12,Dm={JSON:1313821514,BIN:5130562},bd=class{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,el),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Om)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-el,r=new DataView(e,el),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Dm.JSON){let c=new Uint8Array(e,el+o,a);this.content=n.decode(c)}else if(l===Dm.BIN){let c=el+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Sd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Ed[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Ed[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],d=Po[f.componentType];c[h]=d.name,l[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(let g in d.attributes){let x=d.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(d)},a,c,tn,f)})})}},wd=class{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Td=class{constructor(){this.name=it.KHR_MESH_QUANTIZATION}},kh=class extends ji{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,f=h*h,d=f*h,g=e*c,x=g-c,m=-2*d+3*f,p=d-f,S=1-m,y=p-f+h;for(let _=0;_!==a;_++){let w=o[x+_+a],E=o[x+_+l]*u,v=o[g+_+a],A=o[g+_]*u;r[_]=S*w+y*E+m*v+p*A}return r}},$M=new Vt,Ad=class extends kh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return $M.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Po={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Nm={9728:Qt,9729:en,9984:Vc,9985:xo,9986:xr,9987:zn},Um={33071:bi,33648:no,10497:wi},td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ed={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Cs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},QM={CUBICSPLINE:void 0,LINEAR:Qs,STEP:$s},nd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function eb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new fr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:On})),s.DefaultMaterial}function Ar(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Fi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function tb(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(f)}if(i){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],f=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function nb(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ib(s){let e,t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+id(t.attributes):e=s.indices+":"+id(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+id(s.targets[n]);return e}function id(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Rd(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function sb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var rb=new Ye,Cd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new jM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Pa(this.options.manager):this.textureLoader=new Fa(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new go(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ar(r,a,i),Fi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(es.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=td[i.type],a=Po[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Ht(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=td[i.type],c=Po[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(d&&d!==h){let p=Math.floor(f/d),S="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,y=t.cache.get(S);y||(x=new c(a,p*d,i.count*d/u),y=new nr(x,d/u),t.cache.add(S,y)),m=new vs(y,l,f%d/u,g)}else a===null?x=new c(i.count*l):x=new c(a,f,i.count*l),m=new Ht(x,l,g);if(i.sparse!==void 0){let p=td.SCALAR,S=Po[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new S(o[1],y,i.sparse.count*p),E=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new Ht(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,A=w.length;v<A;v++){let M=w[v];if(m.setX(M,E[v*l]),l>=2&&m.setY(M,E[v*l+1]),l>=3&&m.setZ(M,E[v*l+2]),l>=4&&m.setW(M,E[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=Nm[f.magFilter]||en,u.minFilter=Nm[f.minFilter]||zn,u.wrapS=Um[f.wrapS]||wi,u.wrapT=Um[f.wrapT]||wi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Qt&&u.minFilter!==en,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let f=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Xt(x);m.needsUpdate=!0,f(m)}),t.load(es.resolveURL(h,r.path),g,void 0,d)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Fi(h,o),h.userData.mimeType=o.mimeType||sb(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bs,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new or,un.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return fr}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[it.KHR_MATERIALS_UNLIT]){let h=i[it.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new Ae(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],tn),a.opacity=f[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,Ut)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Et);let u=r.alphaMode||nd.OPAQUE;if(u===nd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===nd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==qt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==qt){let h=r.emissiveFactor;a.emissive=new Ae().setRGB(h[0],h[1],h[2],tn)}return r.emissiveTexture!==void 0&&o!==qt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ut)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Fi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ar(i,h,r),h})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fm(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=ib(c),h=i[u];if(h)o.push(h.promise);else{let f;c.extensions&&c.extensions[it.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Fm(new ft,c,t),i[u]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?eb(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let d=0,g=u.length;d<g;d++){let x=u[d],m=o[d],p,S=c[d];if(m.mode===ei.TRIANGLES||m.mode===ei.TRIANGLE_STRIP||m.mode===ei.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ir(x,S):new lt(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ei.TRIANGLE_STRIP?p.geometry=ed(p.geometry,Xa):m.mode===ei.TRIANGLE_FAN&&(p.geometry=ed(p.geometry,So));else if(m.mode===ei.LINES)p=new uo(x,S);else if(m.mode===ei.LINE_STRIP)p=new ar(x,S);else if(m.mode===ei.LINE_LOOP)p=new ua(x,S);else if(m.mode===ei.POINTS)p=new Ki(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&nb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Fi(p,r),m.extensions&&Ar(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let d=0,g=h.length;d<g;d++)t.associations.set(h[d],{meshes:e,primitives:d});if(h.length===1)return r.extensions&&Ar(i,h[0],r),h[0];let f=new gn;r.extensions&&Ar(i,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=h.length;d<g;d++)f.add(h[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Ts.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Jn(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Fi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let f=new Ye;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new ha(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){let d=i.channels[h],g=i.samplers[d.sampler],x=d.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,S=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let f=h[0],d=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,_=f.length;y<_;y++){let w=f[y],E=d[y],v=g[y],A=x[y],M=m[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,E,v,A,M);if(b)for(let I=0;I<b.length;I++)p.push(b[I])}let S=new dr(r,void 0,p);return Fi(S,i),S})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],f=c[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,rb)});for(let d=0,g=h.length;d<g;d++)u.add(h[d]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new co:c.length>1?u=new gn:c.length===1?u=c[0]:u=new wt,u!==c[0])for(let h=0,f=c.length;h<f;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Fi(u,r),r.extensions&&Ar(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!i.associations.has(u))i.associations.set(u,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(u);i.associations.set(u,{...h})}return i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new gn;n.name&&(r.name=i.createUniqueName(n.name)),Fi(r,n),n.extensions&&Ar(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[f,d]of i.associations)(f instanceof un||f instanceof Xt)&&h.set(f,d);return u.traverse(f=>{let d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Cs[r.path]===Cs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Cs[r.path]){case Cs.weights:c=Ii;break;case Cs.rotation:c=Pi;break;case Cs.translation:case Cs.scale:c=Li;break;default:n.itemSize===1?c=Ii:c=Li;break}let u=i.interpolation!==void 0?QM[i.interpolation]:Qs,h=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Cs[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Rd(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Pi?Ad:kh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ob(s,e,t){let n=e.attributes,i=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let u=Rd(Po[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let x=Rd(Po[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new bn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fm(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Ed[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Fi(s,e),ob(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?tb(s,e.targets,t):s})}function Bm(s){let e=new Map,t=new Map,n=s.clone();return km(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function km(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)km(s.children[n],e.children[n],t)}var tl=["\u6674\u6D77","\u971C\u6708","\u591C\u6F9C","\u7425\u73C0","\u7D2B\u85E4","\u6C50\u6A31"],zh=["\u6D41\u4E91","\u6708\u7259","\u9AD8\u675F","\u6D77\u5377","\u53CC\u9AFB","\u82B1\u9AFB"],Id=["\u6F84\u6F88","\u661F\u8292","\u91D1\u7802","\u6C34\u5149"],Pd=["\u67D4\u5F27","\u5E73\u7709","\u626C\u7709","\u67F3\u53F6"],zm=[[0,-.36,.23,-.21,.06,.48,.32],[1,.15,-.46,.02,.11,-.32,.06],[2,-.46,.36,-.36,-.16,.75,.31],[3,.26,-.12,.13,-.09,.26,.14],[2,.32,-.34,.12,.18,-.38,-.1],[0,-.12,.02,-.12,-.05,.35,.03]],Lo=[["\u539F\u8272",null],["\u6708\u5149\u94F6","#dbebff"],["\u6D77\u76D0\u84DD","#68badb"],["\u4E01\u9999\u7D2B","#ac8eee"],["\u6A31\u82B1\u7C89","#f6a9bc"],["\u871C\u91D1","#efc079"],["\u7EA2\u8336\u68D5","#ac5c44"],["\u58A8\u84DD","#273250"]],Do=[["\u539F\u8272",null],["\u6D77\u84DD","#3c94ff"],["\u7FE1\u7FE0","#31c89a"],["\u7425\u73C0","#ffae35"],["\u66AE\u7D2B","#a176fb"],["\u8537\u8587","#f26899"],["\u82CD\u9752","#48d6e5"],["\u8336\u8910","#9d5c42"]],Vh={width:"\u8138\u5BBD",chin:"\u4E0B\u5DF4\u957F\u5EA6",eyes:"\u773C\u775B\u5927\u5C0F",gap:"\u773C\u8DDD",tilt:"\u773C\u5C3E\u4E0A\u626C",brows:"\u7709\u6BDB\u9AD8\u4F4E",nose:"\u9F3B\u5C16\u9AD8\u5EA6",mouth:"\u5634\u5507\u5BBD\u5EA6",smile:"\u5634\u89D2\u5F27\u5EA6",shoulder:"\u80A9\u5BBD",waist:"\u8170\u8EAB",tail:"\u9C7C\u5C3E\u7C97\u7EC6",fin:"\u5C3E\u9CCD\u5927\u5C0F",length:"\u53D1\u68A2\u957F\u5EA6"},ab={face:tl.length,hair:zh.length,hairColor:Lo.length,irisColor:Do.length,eyeStyle:Id.length+1,browStyle:Pd.length+1};function as(s){let e={};for(let[t,n]of Object.entries(ab)){let i=s?.[t];e[t]=Number.isInteger(i)&&i>=0&&i<n?i:0}for(let t of Object.keys(Vh)){let n=s?.[t];e[t]=Number.isFinite(n)?Math.min(100,Math.max(-100,Math.round(n))):0}return e}var lb=[["\u6674\u6D77",{}],["\u971C\u6708",{face:1,hair:1,chin:-14,fin:18}],["\u591C\u6F9C",{face:2,hair:2,eyes:8,tilt:24,length:12}],["\u7425\u73C0",{face:3,hair:3,smile:18,waist:12}],["\u7D2B\u85E4",{face:0,hair:2,hairColor:3,irisColor:6,eyeStyle:2,width:-24,tilt:35,fin:54,waist:-18}],["\u6C50\u6A31",{face:1,hair:0,eyeStyle:4,hairColor:4,irisColor:2,smile:34,chin:-28,eyes:25,length:38}]].map(([s,e])=>({name:s,look:as(e)})),cb=[{},{fin:14,waist:-12,mouth:-16,smile:17},{fin:37,length:21,waist:-13,smile:-14,browStyle:3},{smile:46,length:11,waist:9,fin:-15},{eyeStyle:1,smile:13,fin:54,shoulder:-16,length:9},{eyeStyle:4,smile:25,mouth:18,fin:11}],No=tl.map((s,e)=>({name:s,look:as({face:e,hair:e,...cb[e]})}));function Vm(s){let e=as(s);if(s?.version===2)return e;let t=lb.findIndex(n=>Object.keys(e).every(i=>n.look[i]===e[i]));return t<0?e:as(No[t].look)}var Wm=[[9536461,14999294,8183021,238809,16420317,16760146,247007],[1324407,1141911,8060897,6684660,5736191,12775167,5565135],[2036543,4337775,13912458,16400484,10178790,16561236,16746807],[9516876,15757897,16764019,16743216,16336997,16767619,1685135],[5256347,10052065,15897833,10354175,11813882,16238079,6008831],[14049154,16755629,16768946,16270714,16756360,16765820,9597673]].map(s=>s.map(e=>new Ae(e))),{PI:In,sin:vt,cos:bt,max:Ld,min:nl,pow:hb}=Math,Pn=(s,e,t)=>new L(s,e,t),di=Pn(0,0,1),_n=[-1,1],Dd=new Map,Hh=0,ub=1,pi=2,Hm=3,Nd=4,fb=5,Gh=6;function db(s){let e=[],t=[],n=[],i=[],r=[],o=[],a=0;function l(v,A,M,b,I,P,U){e.push(v.x,v.y,v.z),n.push(A,M),i.push(b,I,P);let z=U?Ld(0,nl(4,(.988-v.y)/.161)):0,F=nl(3,Math.floor(z)),O=z-F,V=Ts.smoothstep(v.z,-.08,.13);r.push(F===0?9:13+F,14+F,F===0?9:9+F,10+F),o.push((1-O)*(1-V),O*(1-V),(1-O)*V,O*V)}function c(v,A,M){let b=e.length/3;for(let I=0;I<=v;I++)for(let P=0;P<=A;P++)if(M(I/v,P/A),I&&P){let U=b+I*(A+1)+P;t.push(U-A-2,U-A-1,U,U-A-2,U,U-1)}}function u(v,A,M=.45,b=0,I=di,P=Hh,U=!0,z=16){let F=new Ri(v.map($=>Pn(...$))),O=++a*.61803399%1,V=Array.isArray(A)?A:null;P===Hh&&(z=Ld(z,6*(v.length-1)));let G;c(z,P===pi?6:10,($,Q)=>{if(Q===0){let Ve=F.getPoint($),Je=F.getTangent($),Be=Pn().crossVectors(I,Je);Be.lengthSq()<1e-4&&(Be=Pn().crossVectors(Pn(0,1,0),Je)),Be.normalize(),G&&Be.dot(G.side)<0&&Be.negate();let j=Pn().crossVectors(Je,Be),ne=V?$*(V.length-1):0,me=Math.floor(ne),Ce=V?Ts.lerp(V[me],V[nl(V.length-1,me+1)],ne-me):A;G={center:Ve,side:Be,out:j,radius:Ce}}let oe=Q*2*In,Ee=G.center.clone().addScaledVector(G.side,G.radius*bt(oe)).addScaledVector(G.out,G.radius*M*vt(oe));l(Ee,.5+.5*bt(oe),$,P,b,O,U)})}let h=(v,A=.004)=>u(v,A,1,0,di,pi,!1,Math.max(6,v.length*3));function f(v,A,M,b,I=b,P=b,U=Hm,z=0,F=0){let O=U===Nd;c(O?4:8,O?8:10,(V,G)=>{let $=(V-.5)*In,Q=2*In*G,oe=bt($),Ee=b*oe*bt(Q),Ve=I*vt($);l(Pn(v+bt(z)*Ee-vt(z)*Ve,A+vt(z)*Ee+bt(z)*Ve,M+P*oe*vt(Q)),G,V,U,F,0,!1)})}function d(v,A,M,b,I=0){function P(U,z,F){c(4,8,(O,V)=>{let G=[0,.48,1,.54,0][Math.round(O*4)],$=V*2*In,Q=b*U*G*bt($),oe=b*U*(O-.5)*3.21;l(Pn(v+bt(I)*Q-vt(I)*oe,A+vt(I)*Q+bt(I)*oe,M+z+G*b*.64*vt($)),V,O,F,0,0,!1)})}P(1.12,0,pi),P(.834,.292*b,Nd)}let g=(v,A)=>A.map(([M,b,I])=>[v*M,b,I]),x=(v,A,M,b=.5,I=0,P=di)=>u(g(v,A),M,b,I,P);c(24,64,(v,A)=>{let M=(A-.5)*In*2,b=1.74-.55*bt(M)+.1*(1-bt(M))-.1*hb(Ld(bt(M),0),4),I=v*b,P=vt(I)*(1+.013*bt(23*M+2.2*I));l(Pn(.268*vt(M)*P,1.084+.347*bt(I),-.092+.309*bt(M)*P),A,v,ub,0,0,!1)});function m(v,A,M,b=!1){let I=b?15:17;for(let P=0;P<I;P++){let U=P/(I-1),z=1.03+U*(2*In-2.06),F=vt(z),O=bt(z),V=vt(P*7.3),G=.028*V,$=b?.703+.046*vt(P*3.68)-.06*F*F:nl(.698,v+.086*vt(8*U+.2)+.05*bt(9*P)+.072*F*F),Q=A*(.95+.1*V),oe=[[.13*F,1.362,-.084+.14*O],[.247*F,1.225,-.086+.264*O],[.273*F,1.057,-.099+.294*O],[(b?.268:.29)*F,.876,-.13+.28*O],[Q*F+M*.38,.82+($-.82)*.34,-.171+.29*O+G],[(Q+.035*V)*F+M*.9,.82+($-.82)*.76,-.226+.289*O+G],[(Q+.054)*F+M+.047*V,$,-.23+.262*O+.067*V]];b?oe.splice(3,4,[.289*F,.919,-.124+.29*O],[.283*F,.813,-.132+.279*O],[.259*F,.745+$*.03,-.138+.246*O],[.204*F-.026,$,-.125+.194*O]):v>.5&&(oe[4]=[Q*F,.796,-.125+.28*O],oe[5]=[Q*.9*F,.738,-.137+.262*O],oe[6]=[Q*.78*F+.03*V,$,-.114+.23*O]),u(oe,[.024,.059,.081,.081,.068,.042,.001],.63,V*.4,Pn(F*.65,0,O),Hh,!0,24)}}function p(v,A=.005,M=0){let b=(I,P,U,z)=>x(v,I.map(([F,O,V],G)=>[F+(G<2?A:0),O+(G<3?M:0),V]),P,U,z);b([[-.074,1.348,.078],[.014,1.36,.135],[.12,1.294,.196],[.219,1.204,.137],[.284,1.151,.026],[.316,1.167,-.025]],[.04,.074,.082,.062,.025,.001],.52,.15),b([[-.071,1.312,.124],[-.012,1.29,.194],[.09,1.208,.222],[.202,1.149,.163],[.266,1.144,.08]],[.037,.065,.05,.029,.001],.49,.3),b([[-.057,1.286,.168],[.014,1.212,.217],[.091,1.162,.212],[.154,1.142,.179]],[.031,.034,.015,.001],.4,.58),b([[-.071,1.31,.131],[-.133,1.3,.164],[-.205,1.224,.149],[-.239,1.12,.102],[-.212,1.036,.125]],[.045,.072,.056,.03,.001],.56,.32),b([[-.067,1.3,.162],[-.114,1.235,.207],[-.163,1.167,.185],[-.183,1.109,.147]],[.018,.031,.015,.001],.45,.78),b([[-.048,1.323,.164],[-.012,1.287,.24],[.093,1.228,.254],[.212,1.193,.192],[.29,1.202,.079]],[.004,.012,.009,.006,4e-4],.7,.93)}function S(v,A,M){x(v,[[.169,1.302,.108],[.239,1.162,.125],[.237,1.011,.102],[.259,.891,.117],[.309,.79,.148],[.276,.744+(A-.744)*.5,.182],[.234,A,.194]],[.026,.059,.044,.033,.039,.022,.001],.58,M),x(v,[[.22,1.176,.167],[.206,1.065,.152],[.219,.955,.137],[.267,.881,.168],[.273,.799,.194]],[.007,.015,.012,.008,.001],.53,M+.46)}if(s===0){m(.164,.37,.091),p(1),x(1,[[-.066,1.292,.167],[-.053,1.235,.229],[-.026,1.158,.236],[.015,1.104,.217],[.044,1.1,.204]],[.014,.015,.008,.004,4e-4],.49,.7),x(1,[[-.094,1.278,.187],[-.119,1.221,.214],[-.16,1.155,.194],[-.186,1.092,.164],[-.171,1.069,.145]],[.011,.016,.007,.004,4e-4],.58,.85);for(let v of _n)S(v,.574+v*.036,.26),x(v,[[.222,1.214,.122],[.251,1.096,.153],[.219,.984,.16],[.238,.877,.177],[.268,.812,.186],[.263,.726,.202],[.219,.681,.189]],[.02,.017,.012,.009,.006,.004,4e-4],.44,.98),x(v,[[.242,1.211,.034],[.276,1.102,.004],[.301,.921,-.054],[.387,.762,-.046],[.401,.617,-.11],[.369,.43,-.142],[.403,.312,-.121]],[.037,.034,.021,.022,.017,.014,4e-4],.54,.36),x(v,[[.176,1.356,-.014],[.25,1.25,.061],[.292,1.096,-.027],[.342,.945,-.11],[.364,.815,-.087],[.326,.655,-.069],[.383,.434,-.12],[.473,.393,-.185]],[.025,.058,.064,.057,.054,.049,.031,.001],.64,.15)}else if(s===1){m(.687,.271,-.054,!0),p(-1,-.06,.016),u([[.132,1.311,.134],[.113,1.237,.225],[.064,1.175,.236],[-.064,1.125,.231],[-.177,1.085,.143]],[.017,.024,.016,.006,3e-4],.52,.77);for(let v of _n){let A=v<0?.665:.867;x(v,[[.15,1.326,.121],[.238,1.228,.131],[.267,1.097,.108],[.26,.959,.115],[.204,A,.143]],[.013,.057,.066,.046,.001],.58,.48),x(v,[[.221,1.223,.122],[.215,1.131,.16],[.219,1.019,.149],[.188,A+.068,.147]],[.008,.026,.018,.001],.4,.8)}}else if(s===2){for(let v=-3;v<=3;v++){let A=v/3;u([[.01,1.32,-.218],[-.06+.086*A,1.451,-.264],[-.21+.1*A,1.389,-.34],[-.305+.105*A,1.161,-.378],[-.346+.097*A,.84,-.368],[-.244+.108*A,.57,-.48],[-.084+.113*A,.348,-.505],[.057+.183*A,.213+.213*A+.02*vt(4*v),-.551+.124*A]],[.044,.087,.094,.106,.099,.089,.043,.001],.77,.47*A,Pn(0,0,-1),Hh,!0,28)}f(-.048,1.376,-.23,.119,.065,.112,pi,.38);for(let v of _n)u([[.072*v,1.387,-.207],[-.057+.104*v,1.47,-.297],[-.251+.159*v,1.32,-.306],[-.365+.151*v,1.067,-.293],[-.368+.141*v,.796,-.341],[-.206+.142*v,.561,-.397],[.015+.123*v,.472-.146*v,-.451],[.174+.112*v,.434-.156*v,-.522]],[.022,.031,.039,.039,.034,.03,.013,2e-4],.55,.63);for(let v=-4;v<=4;v++){let A=.045*v;u([[.45*A,1.41,0],[.78*A,1.338,.142],[A,1.226,.227-1.71*A*A],[A*.95-.008,1.135,.225-1.43*A*A],[A*.9-.018,1.099+.021*vt(v*1.4),.21-1.5*A*A]],[.021,.042,.036,.028,8e-4],.55,.31*vt(7*v))}for(let v of _n)x(v,[[.122,1.344,.091],[.211,1.246,.148],[.243,1.114,.128],[.235,.93,.131],[.222,.716,.125],[.256,.589,.147]],[.026,.065,.066,.049,.029,.001],.51,.29),x(v,[[.213,1.281,.13],[.235,1.104,.177],[.215,.922,.173],[.19,.864,.165]],[.014,.031,.015,.001],.53,.64)}else if(s===3){m(.6,.299,-.02),p(-1,.034,.01),u([[.038,1.314,.134],[.023,1.234,.205],[.011,1.167,.234],[-.025,1.125,.219],[-.073,1.134,.203],[-.066,1.149,.207]],[.013,.022,.012,.008,.006,3e-4],.54,.8);for(let v of _n){for(let A=0;A<3;A++){let M=A*.036;x(v,[[.137,1.353,.046-M],[.271+M*.39,1.245,.039-M],[.261+M*.5,1.021,.001-M],[.315+M*.46,.904,-.023-M],[.312-M*.23,.779,.038-M],[.225+M*.48,.679,.013-M],[.296+M*.4,.559+M*.86,.085-M],[.357+M*.14,.617+M*.8,.107-M],[.31,.656+M*.79,.141-M]],[.03,.063,.057,.051,.056,.048,.04,.023,.001],.74,A*.19)}S(v,.632+v*.055,.19),x(v,[[.265,1.102,.09],[.296,.889,.094],[.291,.807,.105],[.219,.659,.102],[.28,.526,.139],[.384,.595,.146],[.332,.667,.159]],[.014,.015,.014,.012,.007,.005,3e-4],.54,.72)}}else if(s===4){m(.582,.227,.018);for(let v of _n){for(let A=0;A<5;A++){let M=(A-2)/2;x(v,[[.176,1.285,-.157],[.294+.045*M,1.315,-.246],[.327+.045*M,1.154,-.278],[.293+.063*M,.943,-.236],[.384+.064*M,.669,-.163],[.429+.075*M,.438,-.127],[.37+.061*M,.247,-.237],[.279+.042*M,.176+M*.124,-.28]],[.02,.065,.072,.068,.07,.074,.04,.001],.75,M*.6);let b=In*M*.48;x(v,[[.164,1.275,-.087],[.247,1.438+.026*bt(b),-.083+.09*vt(b)],[.361+.032*bt(b),1.385,-.078+.116*vt(b)],[.35,1.278,-.06+.075*vt(b)],[.253,1.233,-.113]],[.038,.055,.068,.051,.012],.85,.15*M)}x(v,[[.015,1.349,.099],[.102,1.3,.199],[.184,1.196,.181],[.235,1.084,.112],[.22,.966,.141],[.171,.877,.134]],[.052,.079,.071,.049,.023,.001],.57,.28),x(v,[[.017,1.282,.168],[.067,1.222,.233],[.145,1.148,.206],[.185,1.059,.162]],[.026,.042,.028,.001],.48,.45),S(v,.524,.22)}u([[0,1.301,.183],[.02,1.224,.231],[.008,1.146,.226],[-.026,1.088,.209]],[.034,.029,.012,6e-4],.5,.38)}else{p(1,.052,-.009),u([[-.013,1.35,.112],[.02,1.291,.183],[.029,1.215,.225],[.095,1.138,.217],[.17,1.119,.188]],[.026,.055,.047,.021,3e-4],.58,.35),u([[-.03,1.316,.157],[-.021,1.245,.221],[-.043,1.154,.227],[-.106,1.106,.187],[-.153,1.103,.158]],[.021,.046,.029,.014,3e-4],.49,.44),u([[-.026,1.316,.179],[.003,1.251,.247],[.011,1.181,.249],[.033,1.115,.228],[.073,1.081,.195]],[.014,.016,.011,.006,3e-4],.59,.82);for(let v=0;v<8;v++){let A=v*In/4;u([[.073,1.207,-.248],[.258+.11*vt(A),1.377+.052*bt(A),-.224],[.266+.152*vt(A),1.265+.094*bt(A),-.282],[.198+.116*vt(A),1.173+.045*bt(A),-.333],[.112,1.123,-.26]],[.036,.101,.095,.091,.028],.8,bt(A)*.28)}for(let v of _n)S(v,.72-.086*v,.14),x(v,[[.107,1.384,-.089],[.249,1.265,.063],[.258,1.125,.042],[.235,1.044,-.071],[.275,.878,-.164],[.192,.73,-.196],[.226,.563,-.193]],[.039,.068,.064,.053,.036,.023,.001],.69,.22)}let y=[[[.204,.201],[.194,.087],[.154,.011],[.093,-.046]],[[.158,.19],[.18,.062],[.131,-.023],[.068,-.067]],[[.236,.139],[.192,.04],[.103,-.036]],[[.154,.132],[.185,.062],[.175,-.016],[.127,-.076],[.064,-.084]],[[.204,.162],[.18,.021],[.113,-.061]],[[.138,.193],[.166,.108],[.148,.025],[.08,-.057]]][s];for(let v of _n){let M=function(z,F,O=0){let[V,G]=y[z],[$,Q]=y[nl(z+1,y.length-1)],oe=vt(In*O),Ee=F*(1-oe*.16*F),Ve=Ee*(V+($-V)*O);return[v*(.246+Ve),.962+Ee*(G+(Q-G)*O)-.019*vt(In*F)+.021*(1-(z+O)/(y.length-1)),.151-1.31*Ve*F+.017*oe*F+.014*vt(In*F)]};for(let z=0;z<y.length;z++){z<y.length-1&&c(8,8,(O,V)=>l(Pn(...M(z,O,V)),V,O,fb,z,0,!1));let F=[0,.25,.55,.81,1].map(O=>M(z,O));u(F,z===0?[.01,.008,.006,.003,2e-4]:[.007,.004,.003,.002,2e-4],.84,0,di,z===0?pi:Hm,!1,9)}let b=v*(.246+.012),I=.964,P=.178;f(b,I,P,.023,.024,.013,pi),f(b,I,P+.009,.017);let U=[.138,.207,.109,.082,.171,.123][s];h([[b,I,P],[b+.011*v,I-.03,.185],[b+.014*v,I-U,.215]],.0028),d(b+.014*v,I-U,.217,s===1?.022:.017),s!==3&&(h([[b,I,P],[b+.039*v,I-.008,.178],[b+.043*v,I-U*.58,.19]],.002),f(b+.043*v,I-U*.58,.19,.01))}function _(v,A,M,b,I=5,P=.22){for(let U=0;U<I;U++){let z=P+2*In*U/I,F=(O,V)=>[v+b*O*bt(z),A+b*O*vt(z),M+b*V];u([F(0,0),F(.4,.12),F(.78,.23),F(1,.34)],[.11*b,.276*b,.307*b,.015*b],.38,U/I,di,Gh,!1,8)}f(v,A,M+.24*b,.3*b,.3*b,.205*b,pi),f(v,A,M+.409*b,.175*b)}if(s===0){for(let v of _n)h(g(v,[[0,1.16,.264],[.079,1.24,.278],[.15,1.273,.256],[.201,1.311,.221],[.251,1.355,.13]]),.0065),h(g(v,[[.008,1.212,.283],[.049,1.288,.277],[.093,1.318,.231],[.112,1.379,.169]]),.0042),h(g(v,[[.049,1.287,.277],[.103,1.266,.279],[.154,1.275,.252]]),.0042),f(.099*v,1.265,.279,.011),f(.11*v,1.377,.168,.009),d(.191*v,1.309,.224,.019,-v*.56),u(g(v,[[.19,1.307,.219],[.214,1.333,.184],[.247,1.389,.124],[.255,1.42,.058]]),[.002,.017,.011,2e-4],.52,.2,di,pi,!1),h(g(v,[[.198,1.304,.215],[.252,1.266,.168],[.29,1.169,.108]]),.003);d(0,1.213,.28,.043),f(0,1.132,.268,.009),f(-.011,1.226,.312,.005)}else if(s===1){let v=[];for(let A=0;A<=12;A++){let M=.98+A*4.52/12;v.push([.21+.074*bt(M),1.24+.078*vt(M),.205-.042*bt(M)])}u(v,[4e-4,.014,.022,.019,.01,4e-4],.54,.3,di,pi,!1,28),d(.222,1.244,.208,.022);for(let A=0;A<4;A++){let M=.252+A*.023;u([[.204,1.18,.178],[M,1.213,.16],[M+.033,1.315-A*.039,.074]],[.002,.015,4e-4],.49,.5,di,Gh,!1)}for(let A=0;A<7;A++)f(.225+.009*A,1.168-.023*A,.2-.006*A,A%2?.006:.011)}else if(s===2){for(let v=0;v<3;v++)u([[.186,1.17,.199],[.235,1.225,.182],[.328+v*.043,1.424-v*.088,.015]],[.003,.022,4e-4],.61,.3,di,pi,!1),u([[.186,1.17,.212],[.234,1.225,.201],[.322+v*.041,1.407-v*.086,.027]],[.003,.014,4e-4],.57,.1,di,Nd,!1);d(.207,1.199,.217,.034,-.53);for(let v=0;v<4;v++)f(.196+.019*v,1.167-.028*v,.204-v*.01,.009);h([[-.173,1.207,.215],[-.23,1.194,.189],[-.294,1.177,.119]],.005),h([[-.179,1.164,.216],[-.23,1.148,.189],[-.289,1.132,.117]],.004)}else if(s===3)for(let v of _n){let A=(...M)=>h(g(v,M),.006);A([.217,1.182,.154],[.285,1.258,.133],[.312,1.349,.046],[.301,1.407,-.008]),A([.281,1.251,.136],[.337,1.291,.124],[.37,1.366,.046]),A([.308,1.331,.058],[.275,1.355,.049],[.261,1.395,.018]);for(let[M,b,I]of[[.37,1.366,.046],[.301,1.407,-.008],[.261,1.395,.018]])f(v*M,b,I,.012);_(v*.236,1.191,.194,v>0?.089:.066,7),_(v*.302,1.134,.148,.042),f(v*.262,1.086,.162,.013)}else if(s===4)for(let v of _n){for(let b of _n)u(g(v,[[.283,1.292,.066],[.283+.069,1.292+b*.044,.088],[.283+.109,1.292+b*.105,.074],[.283+.153,1.292+b*.153,.045]]),[.002,.058,b===1?.044:.018,2e-4],.32,0,di,Gh,!1),h(g(v,[[.283,1.292,.103],[.283+.069,1.292+b*.044,.112],[.283+.109,1.292+b*.105,.088],[.283+.153,1.292+b*.153,.045]]),.003);d(v*.283,1.292,.121,.032,v*.17),h(g(v,[[.28,1.286,.14],[.291,1.169,.137],[.345,1.102,.052],[.389,1.159,-.047]]),.003);for(let b=0;b<4;b++)f(v*(.289+.008*b),1.191-.021*b,.156-.011*b,.009)}else{_(.236,1.263,.204,.107),_(.343,1.351,.082,.061,6),_(.287,1.134,.154,.058),_(-.213,1.196,.198,.045);let v=[[-.221,1.193,.186],[-.117,1.301,.229],[.03,1.347,.202],[.157,1.313,.204],[.254,1.25,.141]];h(v,.0035);let A=new Ri(v.map(M=>Pn(...M)));for(let M=0;M<12;M++)f(...A.getPointAt(M/12).toArray(),M%3===0?.015:.008);for(let M=0;M<7;M++)f(.293+.011*bt(M),1.174-M*.035,.12-.009*M,.01);d(.305,.891,.171,.016)}function w(v,A,M){h(v,.0037);let b=new Ri(v.map(I=>Pn(...I)));for(let I=1;I<A;I++){let P=b.getPointAt(I/A);f(P.x,P.y,P.z,I%M===0?.0114:.006)}}if(s===0){for(let v of _n)w(g(v,[[.236,1.317,.035],[.293,1.226,-.16],[.223,1.157,-.355],[.102,1.132,-.441],[0,1.166,-.458]]),14,3),h(g(v,[[0,1.154,-.458],[.044,1.098,-.46],[.139,1.122,-.426],[.238,1.206,-.313]]),.004),d(v*.11,1.111,-.455,.014);d(0,1.128,-.477,.037),f(0,1.049,-.487,.012)}else if(s===1)w([[.248,1.209,.084],[.308,1.143,-.129],[.247,1.08,-.316],[.136,1.057,-.428],[.046,1.115,-.452],[-.016,1.236,-.406]],15,3),f(.045,1.104,-.457,.019);else if(s===2){for(let v=0;v<2;v++){let A=1.284-.038*v;h([[-.452,A,-.338],[-.377,A-.019,-.442],[-.259,A-.013,-.485],[-.143,A+.038,-.433],[-.104,A+.127,-.366]],v?.006:.01)}d(-.316,1.247,-.493,.032,.36)}else if(s===3){for(let v of _n)w(g(v,[[.244,1.224,.017],[.36,1.158,-.134],[.214,1.112,-.372],[0,1.117,-.461]]),13,3),f(.046*v,1.118,-.464,.017);f(0,1.106,-.464,.026,.034,.029,pi)}else if(s===4)for(let v of _n)w(g(v,[[.372,1.276,-.105],[.416,1.208,-.24],[.353,1.176,-.355],[.26,1.196,-.334],[.215,1.236,-.25]]),12,3),d(.349*v,1.177,-.368,.026);else{w([[-.223,1.191,.04],[-.254,1.169,-.237],[-.138,1.123,-.381],[.023,1.132,-.412],[.18,1.236,-.442],[.316,1.375,-.313]],20,2);for(let v=0;v<6;v++){let A=v*In/3;f(.241+.038*bt(A),1.255+.039*vt(A),-.432,.024,.032,.019,Gh,A+In*.5)}f(.241,1.255,-.45,.019)}let E=new ft;for(let[v,A,M]of[["position",e,3],["uv",n,2],["design",i,3],["skinWeight",o,4]])E.setAttribute(v,new Xe(A,M));return E.setAttribute("skinIndex",new tr(r,4)),E.setIndex(t),E.computeVertexNormals(),E}var pb=`
#include <common>
#include <skinning_pars_vertex>
attribute vec3 design;
varying vec3 mat,rest,N,viewDir;
varying vec2 st;
uniform vec2 detail;
void main(){
 mat=design;rest=position;st=uv;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 if(design.x<.5)transformed.y-=max(0.,.994-position.y)*detail.y*.27;
 #include <skinning_vertex>
 vec4 mv=modelViewMatrix*vec4(transformed,1.);
 viewDir=-mv.xyz;
 N=transformedNormal;
 gl_Position=projectionMatrix*mv;
}
`,mb=`
uniform vec3 rootColor,midColor,tipColor,gemColor,wingColor,metal;
uniform float moonlight,opacity,power,ghost,damage;
varying vec3 mat,rest,N,viewDir;
varying vec2 st;
void main(){
 vec3 v=normalize(viewDir),n=normalize(N);
 if(dot(n,v)<0.)n=-n;
 vec3 light=normalize(vec3(-.49,.74,.56));
 float nl=dot(light,n),l=smoothstep(-.63,.82,nl);
 float rim=pow(clamp(1.-abs(dot(n,v)),0.,1.),2.7);
 float spec=max(0.,dot(n,normalize(v+light)));
 vec3 col;
 if(mat.x<1.5){
    float seed=mat.z;
    float u=st.x,y=rest.y;
    float a=mat.x>.5?u*15.:u;
    float line=a+.024*sin(13.*st.y+seed*4.);
    float grain=sin(70.*line+seed)+.59*sin(129.*line+13.*seed)+.3*sin(221.*line);
    float gloss=pow(max(sin(34.*line+7.*seed),0.),11.);
    float filterWidth=1.-smoothstep(.012,.06,fwidth(line));
    grain*=filterWidth; gloss*=filterWidth;
    float edge=mat.x>.5?0.:smoothstep(.32,.505,abs(u-.5));
    float low=max(1.-smoothstep(.39,1.12,y),mat.x>.5?0.:smoothstep(.74,1.,st.y)*.49);
    vec3 dye=mix(rootColor,midColor,clamp(.61+mat.y*.31+.13*l+.042*grain-.32*edge,0.,1.));
    dye=mix(dye,tipColor,low*.87);
    col=dye*mix(vec3(.46,.33,.68),vec3(1.12,1.055,1.12),l);
    col*=1.-.39*edge;
    float band=y-.043*cos(11.*rest.x)-.022*seed-.006*grain;
    float shine=1.-smoothstep(.0,.031,abs(band-1.217));
    col+=mix(midColor,vec3(1.),.52)*(.022*gloss+.31*shine*(.31+.69*l)+.141*pow(spec,34.));
    col+=vec3(.34,.61,.9)*rim*.16;
 }else if(mat.x<2.5){
    col=metal*(.28+.78*l)*mix(vec3(.88,.59,.24),vec3(1.),l);
    col+=vec3(1.,.91,.66)*(.97*pow(spec,12.)+.35*rim+.28*smoothstep(.63,.73,l));
 }else if(mat.x<3.5){
    col=mix(vec3(.44,.35,.66),vec3(1.,.97,.89),l)+.34*rim+pow(spec,24.);
 }else if(mat.x<4.5){
    col=gemColor*(.19+1.09*l)+.31*rim+pow(spec,14.);
    col+=gemColor*.7*(1.-st.y);
 }else{
    col=mix(gemColor,wingColor,st.y);
    if(mat.x<5.5){
       col=mix(col,vec3(.12,.32,.65),.38*(1.-st.y));
       col*=.68+.32*sin(3.14159*st.x);
    }
    col=mix(col,vec3(.98,.86,1.),.29*st.y+.4*pow(abs(st.x-.5)*2.,3.));
    col*=.67+.44*l;
    col+=.33*rim+.14*pow(spec,12.);
 }
 col=mix(col,vec3(1.,.07,.05),damage*.59);
 col+=vec3(.18,.66,.87)*power*(.022+.12*rim);
 col=mix(col,col*vec3(.76,.8,.97)+vec3(.08,.13,.21)*rim,moonlight);
 if(ghost>.5)col=mix(vec3(.023,.69,1.),vec3(1.),rim);
 gl_FragColor=vec4(col,opacity*(ghost>.5?.35+.48*rim:1.));
 #include <colorspace_fragment>
}
`;function Gm(s){return Dd.has(s)||Dd.set(s,db(s)),Dd.get(s)}function Xm(s,e,t){let n={...e};for(let o of["rootColor","midColor","tipColor","gemColor","wingColor","metal"])n[o]={value:new Ae};let i=new Ct({name:"TidalSilk",uniforms:n,vertexShader:pb,fragmentShader:mb,side:Et,transparent:t,depthWrite:!t}),r=new ir(Gm(0),i);return r.name="Siren_Hair",r.frustumCulled=!1,r.bind(s.skeleton,s.bindMatrix),s.parent.add(r),{model:r,style(o,a){r.geometry=Gm(o);let[l,c,u,h,f,d]=Wm[o];if(n.rootColor.value.copy(l),n.midColor.value.copy(c),n.tipColor.value.copy(u),n.gemColor.value.copy(h),n.wingColor.value.copy(f),n.metal.value.copy(d),a){let g=n.midColor.value.set(a);n.rootColor.value.copy(g).multiplyScalar(.33).lerp(l,.15),n.tipColor.value.copy(g).lerp(u,.44)}}}}function qm(s){return Wm[s][6]}var Oi=[{name:"\u7409\u7483\u6674\u6D77",en:"AZURE TIDE",desc:"\u78A7\u84DD\u6E10\u53D8\u9CDE\u7247 \xB7 \u53CC\u7FFC\u957F\u9CCD",base:[1380424,2376130,1695999,6568130],wing:[4534487,113897,9699322,16752346],gems:3079167,light:"#75faff"},{name:"\u7EEF\u91D1\u9526\u9CA4",en:"GILDED KOI",desc:"\u8D64\u91D1\u6591\u7EB9\u9CDE\u7247 \xB7 \u7EEF\u971E\u957F\u9CCD",base:[8851281,16134709,16750393,16726363],wing:[15471165,16742205,16764503,16775385],gems:16737329,light:"#ffb248"},{name:"\u661F\u591C\u8776\u68A6",en:"NIGHTFALL",desc:"\u661F\u7D2B\u5E7B\u5F69\u9CDE\u7247 \xB7 \u7C89\u7D2B\u957F\u9CCD",base:[2820461,8398318,16734157,7480813],wing:[4199092,10964479,16545496,9371391],gems:16738799,light:"#f795ff"}],Rr=[{name:"\u6DF1\u6D77\u938F\u91D1",mesh:"Look_Sapphire",desc:"\u6302\u9888\u91D1\u8FB9 \xB7 \u84DD\u5B9D\u77F3\u80F8\u9488",light:"#70dfff"},{name:"\u73CD\u73E0\u82B1\u6F6E",mesh:"Look_Seafoam",desc:"\u8D1D\u58F3\u77ED\u4E0A\u8863 \xB7 \u73CD\u73E0\u94FE",light:"#62ffe0"},{name:"\u7C89\u6A31\u793C\u670D",mesh:"Look_Peony",desc:"\u7C89\u8272\u9886\u7ED3 \xB7 \u8377\u53F6\u8896\u53E3",light:"#ffbddc"}],Wh;async function Ym(s){if(Wh)return;let e=new Bh,t=u=>{let h=atob(u),f=new Uint8Array(h.length);for(let d=0;d<h.length;d++)f[d]=h.charCodeAt(d);return e.parseAsync(f.buffer,"")},n=[0,0],[i,r]=await Promise.all(["./swimmer-e7174e1e67.glb","./parts-dafe094838.glb"].map((u,h)=>e.loadAsync(u,f=>{n[h]=f.loaded,s?.(Math.min(100,Math.floor((n[0]+n[1])*100/9655600)))})));if(!i.animations.length)throw new Error("Missing swim cycle");let o=i.scene.getObjectByProperty("isSkinnedMesh",!0),a=i.scene.getObjectByName("Rubin"),l=u=>i.scene.getObjectByName(xt.sanitizeNodeName(u));l("04 | Victoria").userData.faceIndex=0;for(let u of["05 | Blush","06 | Sea star"])l(u)?.removeFromParent();l("02 | Details").children.find(u=>u.material?.name==="V4_Bun")?.removeFromParent();for(let u of[...r.scene.children])u.userData.faceIndex!=null&&(u.traverse(h=>{if(h.isSkinnedMesh){if(h.skeleton.bones.some((f,d)=>f.name!==o.skeleton.bones[d]?.name))throw new Error("Incompatible face rig");h.bind(o.skeleton,o.bindMatrix)}}),a.add(u));Wh=i}var gb=`
#include <common>
#include <skinning_pars_vertex>
#include <morphtarget_pars_vertex>
varying vec2 st;
varying vec3 normalV, eyeV;
varying vec3 rest;
uniform vec4 outline,expression,shape;
uniform vec2 detail;
uniform float part,feature;
// Work in bind space. All eyelid layers, the blink morph and the skin
// move together, before the original swimming or fitting pose is applied.
vec3 sculpt(vec3 p) {
 float x=abs(p.x), y=p.y;
 if (part==5.) {
   float front=smoothstep(-.05,.085,p.z);
   float jaw=front*(1.-smoothstep(.82,.95,y));
   float side=sign(p.x);
   float eye=front*smoothstep(.004,.042,x)*(1.-smoothstep(.165,.245,x))*
     (1.-smoothstep(.054,.103,abs(y-.995)));
   vec2 local=vec2(x-.099,y-.995);
   p.x+=side*eye*(outline.z*.15*local.x+.013*outline.w);
   p.y+=eye*(outline.z*.17*local.y+.16*local.x*expression.x);
   if(feature==2.) p.y+=expression.y*.017;
   float nose=front*(1.-smoothstep(.006,.059,length(vec2(p.x,y-.913))));
   p.z+=nose*.019*expression.z;
   float lips=front*(1.-smoothstep(.041,.095,length(vec2(x*.83,(y-.864)*1.66))));
   p.x+=p.x*.24*lips*expression.w;
   p.y+=lips*smoothstep(.007,.045,x)*detail.x*.012;
   p.y-=jaw*.026*outline.y;
   p.x*=1.+outline.x*.099*front*(1.-smoothstep(.96,1.19,y));
 }else {
   // Apply to garments as well as skin. The waist and tail share a boundary.
   float shoulders=smoothstep(.27,.50,y)*(1.-smoothstep(.61,.76,y));
   float waist=1.-smoothstep(.03,.39,abs(y-.07));
   float tail=smoothstep(.02,.45,-y)*(1.-smoothstep(1.35,2.45,-y));
   float width=(.13*shape.x*shoulders+.18*shape.y*waist)*(1.-smoothstep(.39,.95,x));
   float fins=smoothstep(2.02,2.68,-y);
   p.x*=1.+width+.24*shape.z*tail+.23*shape.w*fins;
   p.z*=1.+.52*width+.15*shape.z*tail;
   p.y+=min(y+2.42,0.)*.19*shape.w;
 }
 return p;
}
void main(){
 st=uv;rest=position;
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <defaultnormal_vertex>
 #include <begin_vertex>
 #include <morphtarget_vertex>
 transformed=sculpt(transformed);
 #include <skinning_vertex>
 vec4 mv=modelViewMatrix*vec4(transformed,1.);
 eyeV=-mv.xyz;
 normalV=transformedNormal;
 gl_Position=projectionMatrix*mv;
}
`,xb=`
varying vec2 st;
varying vec3 normalV,eyeV,rest;
uniform vec3 ink;
uniform vec3 irisTint;
uniform float faceStyle;
uniform float feature;
uniform float alphaMode,glazed,part,clock,suit,ghost,opacity,damage,power,moonlight;
uniform sampler2D atlas;
void main(){
 vec3 n=normalize(normalV),V=normalize(eyeV);
 if(dot(n,V)<0.)n=-n;
 vec3 L=normalize(vec3(-.46,.79,.42));
 float l=smoothstep(-.74,.94,dot(n,L));
 float rim=pow(clamp(1.-dot(n,V),0.,1.),2.9);
 float shine=max(dot(n,normalize(L+V)),0.);
 vec3 cold=vec3(.48,.89,1.);
 vec4 texel=glazed>.5?texture2D(atlas,st):vec4(1.);
 if(alphaMode>.5&&texel.a<(alphaMode>1.5?.02:.5))discard;
 vec3 base=texel.rgb*ink;
 if(feature==1.){
    // Layer the original iris painting with a dark limbal ring, a jewel
    // gradient and two small catchlights that move with the eyeball.
    vec2 p=vec2((abs(rest.x)-.098)*sign(rest.x),rest.y-.996)/vec2(.039,.043);
    float r=length(p),v=max(max(texel.r,texel.g),texel.b);
    float sky=smoothstep(-.91,.49,p.y);
    vec3 deep=vec3(.046,.024,.115)+.125*irisTint;
    vec3 sea=irisTint*1.09+vec3(.073,.057,.098);
    vec3 iris=mix(sea,deep,sky*.94);
    float ring=smoothstep(.76,.954,r);
    float pupil=1.-smoothstep(.22,.385,length(p*vec2(1.17,.92)));
    float lower=1.-smoothstep(.052,.235,abs(r-.658));
    iris+=lower*(1.-sky)*(.14+.24*irisTint);
    iris*=.9+.1*sin(39.*atan(p.y,p.x));
    base=mix(iris*(.29+.91*v),vec3(.019,.011,.048),max(.91*ring,pupil*.92));
    base=mix(base,vec3(1.),smoothstep(.53,.96,min(texel.r,min(texel.g,texel.b))));
    base+=vec3(.96,1.,1.)*(1.-smoothstep(.108,.201,length(p-vec2(-.31,.25))));
    base+=vec3(.73,.91,1.)*(1.-smoothstep(.041,.125,length(p-vec2(.35,-.49))));
 }else if(feature==2.){
    base=mix(vec3(.096,.038,.09),base*vec3(.68,.46,.68),.51);
 }else if(feature==3.){
    base=min(base*.81,vec3(.109,.047,.076));
 }else if(feature==4. && rest.z>.011){
    vec2 p=vec2(abs(rest.x),rest.y);
    vec2 lip=vec2(p.x,(p.y-.852-.003*smoothstep(.018,.044,p.x))*3.4);
    float tint=1.-smoothstep(.009,.059,length(lip));
    float cheek=1.-smoothstep(.008,.082,length((p-vec2(.142,.928))*vec2(1.,1.59)));
    float shade=smoothstep(.171,.258,p.x)+.62*smoothstep(1.03,1.21,p.y);
    base*=vec3(1.)-vec3(.13,.24,.17)*shade;
    base=mix(base,base*vec3(1.04,.62,.7),cheek*.37);
    base=mix(base,base*vec3(.91,.24,.33),tint*.68);
    float dot1=1.-smoothstep(.002,.005,length(p-vec2(.145,.937)));
    float dot2=1.-smoothstep(.001,.004,length(p-vec2(.163,.944)));
    float dot3=1.-smoothstep(.001,.004,length(p-vec2(.156,.928)));
    if(faceStyle==3.)base=mix(base,vec3(.57,.192,.098),.78*(dot1+dot2+dot3));
    else if(faceStyle==0.||faceStyle==4.)base=mix(base,vec3(1.,.986,.88),dot1+dot2+dot3);
 }
 bool tail=part==1.||part==2.;
 if(tail&&suit>.5){
  float q=dot(base,vec3(.25,.63,.12));
  vec3 c;
  if(suit<1.5){
    float mark=sin(46.*rest.x+sin(rest.y*24.)*2.)+cos(16.*rest.y-6.*rest.x);
    c=mix(vec3(.24,.001,.021),vec3(1.,.097,.014),smoothstep(.012,.32,q));
    c=mix(c,vec3(1.,.95,.61),smoothstep(.25,1.,q));
    if(part==1.)c=mix(c,vec3(.61+.52*q,.49+.65*q,.41+.71*q),smoothstep(.87,1.4,mark));
  }else{
    c=mix(vec3(.085,.018,.29),vec3(.76,.112,1.),smoothstep(.02,.52,q));
    c=mix(c,vec3(.98,.86,.97),smoothstep(.32,.96,q));
    c+=vec3(.03,.15,.18)*base.bgr;
  }
  base=mix(base,c,part==1.?.93:.88);
 }
 vec3 col=base*mix(vec3(.57,.46,.69),vec3(1.06,1.02,1.04),l);
 col+=.115*cold*rim;
 if(tail){
   float bands=sin(15.*rest.y+1.6*sin(rest.x*9.)-clock*2.2);
   col+=(.05*pow(max(0.,bands),8.)+.132*pow(shine,24.)+.16*rim)*cold;
 }else if(part==3.){
   col+=vec3(1.,.76,.4)*(.53*pow(shine,9.)+.7*pow(shine,41.)+.23*rim);
 }else if(part==8.){
   float metal = smoothstep(.15,.52,base.r-base.b*.56)*smoothstep(.12,.35,base.g);
   col=base*mix(vec3(.59,.54,.82),vec3(1.11,1.05,1.06),l);
   col+=base*.22*rim+.021*cold*rim+.08*pow(shine,16.);
   col+=metal*vec3(1.,.73,.38)*(.46*pow(shine,16.)+.14*rim);
   float warm=smoothstep(.86,.98,base.r)*smoothstep(.53,.65,base.b);
   col=mix(col,base*mix(vec3(.74,.63,.83),vec3(1.,.99,1.01),l)+.046*rim*cold,warm);
 }else if(part==7.){
   col=base*mix(vec3(.75,.65,.89),vec3(1.,1.,1.02),l);
   col+=.05*rim*cold;
 }else if(part==4.){
   col*=mix(vec3(.77,.68,.89),vec3(1.04,1.,1.012),l);
   col+=vec3(1.,.91,.99)*.096*pow(shine,23.);
 }else if(part==5.)col=mix(col,base,.92);
 else col+=.045*pow(shine,9.);
 col=mix(col,vec3(1.,.07,.05),damage*.59);
 col+=vec3(.18,.66,.87)*power*(.022+.12*rim);
 col=mix(col,col*vec3(.76,.8,.97)+vec3(.08,.13,.21)*rim,moonlight);
 if(ghost>.5)col=mix(vec3(.023,.69,1.),vec3(1.),rim);
 gl_FragColor=vec4(col,(alphaMode>1.5?texel.a:1.)*opacity*(ghost>.5?.35+.48*rim:1.));
 #include <colorspace_fragment>
}
`,_b={Azure:1,Dorsal:1,Fins:2,Sun:3,Light:3,Lagoon:3,Sapphire:8,Seafoam:8,BlueGem:3,Surf:4,Mist:4,Iris:4,Icing:4,Coral:4,V4_Peony:7,V4_Hands:7,Pearl:4},Er=class{constructor(e=!1){this.mesh=new gn,this.uniform={clock:{value:0},suit:{value:0},opacity:{value:1},ghost:{value:e?1:0},power:{value:0},damage:{value:0},moonlight:{value:0},outline:{value:new at},expression:{value:new at},detail:{value:new le},shape:{value:new at},faceStyle:{value:0},irisTint:{value:new Ae}};let t=this.rig=Bm(Wh.scene),n=new Map;this.looks=Rr.map(({mesh:i})=>{let r=t.getObjectByName(i);if(!r)throw new Error("Missing garment "+i);return r}),this.dress(0,0),this.mesh.add(t),this.bones={},this.eyes=[],this.faceGroups=[],this.faces=[],t.traverse(i=>{if(i.isBone&&(this.bones[i.name]=i),i.userData.faceIndex!=null&&(this.faceGroups.push([i,i.userData.faceIndex]),this.faces[i.userData.faceIndex]=new Map),!i.isMesh)return;i.frustumCulled=!1;let r=i.material;i.morphTargetDictionary?.Blink!==void 0&&this.eyes.push([i,i.morphTargetDictionary.Blink]);let o=r.name.startsWith("V4_");r.transparent&&(i.renderOrder=r.name==="V4_EyeGlow"?4:r.name==="V4_Brows"?3:2),n.has(r)||(r.map&&(r.map.anisotropy=4),n.set(r,new Ct({name:r.name,vertexShader:gb,fragmentShader:xb,side:e?On:o?r.side:Et,transparent:e||r.transparent,depthWrite:!e&&!r.transparent,uniforms:{...this.uniform,atlas:{value:r.map||null},ink:{value:r.color},glazed:{value:r.map?1:0},part:{value:_b[r.name]||(o?5:0)},feature:{value:{V4_Iris:1,V4_Brows:2,V4_Lashes:3,V4_Eyeliner:3,V4_Cheeks:4}[r.name]||0},alphaMode:{value:r.transparent?2:r.alphaTest>0?1:0}}}))),i.material=n.get(r);let a=i.parent.userData.faceIndex??i.userData.faceIndex;a!=null&&this.faces[a].set(r.name,[i,i.material])}),this.hair=Xm(t.getObjectByProperty("isSkinnedMesh",!0),this.uniform,e),this.customize(as()),this.rest=Object.values(this.bones).map(i=>{let r=i.getWorldQuaternion(new Vt).invert();return{b:i,q:i.quaternion.clone(),last:i.quaternion.clone(),x:new L(1,0,0).applyQuaternion(r),y:new L(0,1,0).applyQuaternion(r),z:new L(0,0,1).applyQuaternion(r)}}),this.fitting=!1,t.rotation.y=Math.PI,this.bends=Object.values(this.bones).filter(i=>/^(Tail|Hair)/.test(i.name)).map(i=>[i,i.quaternion.clone()]),this.mixer=new Oa(t),this.action=this.mixer.clipAction(Wh.animations[0]).play()}customize(e){let[t,n,i,r,o,a,l]=zm[e.face];for(let[u,h]of this.faceGroups)u.visible=h===t;this.hair.style(e.hair,Lo[e.hairColor][1]);for(let[u,h]of[["eyeStyle",["V4_Iris","V4_EyeGlow","V4_Lashes","V4_Eyeliner","V4_Sclera","V4_EyeInner"]],["browStyle",["V4_Brows"]]]){let f=this.faces[e[u]?e[u]-1:t];for(let d of h)this.faces[t].get(d)[0].material=f.get(d)[1]}t===1&&(this.faces[1].get("V4_Cheeks")[0].material=this.faces[0].get("V4_Cheeks")[1]);let c=this.uniform;c.outline.value.set(n+e.width/100,i+e.chin/100,r+e.eyes/100,o+e.gap/100),c.expression.value.set(a+e.tilt/100,l+e.brows/100,e.nose/100,e.mouth/100),c.detail.value.set(e.smile/100,e.length/100),c.shape.value.set(e.shoulder/100,e.waist/100,e.tail/100,e.fin/100),c.faceStyle.value=e.face,c.irisTint.value.set(Do[e.irisColor][1]||qm(e.face))}dress(e,t=0,n){n&&this.customize(n),this.uniform.suit.value=e;for(let i=0;i<this.looks.length;i++)this.looks[i].visible=i===t}fit(e,t=null){let{seat:n=0,glass:i=0,inside:r=1}=t||{};this.fitting=!0;let o=Math.sin(e*1.6);for(let{b:a,q:l,last:c,x:u,y:h,z:f}of this.rest){c.copy(a.quaternion),a.quaternion.copy(l);let d=a.name,g=d.endsWith("_L")?1:-1;if(d.startsWith("Arm_"))t&&a.rotateOnAxis(u,-.12-n*.18),a.rotateOnAxis(f,-g*(1.07+.037*o+n*.35+i*.28)),t||a.rotateOnAxis(u,-.094);else if(d.startsWith("Cuff_")){let x=i*(g>0?1:0);a.rotateOnAxis(f,-g*(.142+.043*Math.cos(e*1.6)+n*.38+.29*x)),a.rotateOnAxis(h,-g*((t?.28:-.132)+n*.73+x*(1.81+.13*o)))}else if(d.startsWith("Palm_"))a.rotateOnAxis(f,g*.12);else if(d==="Spine")a.rotateOnAxis(u,.026+.024*o);else if(d==="Head")a.rotateOnAxis(u,-.029+.018*Math.cos(e*1.6)),a.rotateOnAxis(f,.052+.037*o),a.rotateOnAxis(h,.065*Math.sin(.96*e)+.11*n-.17*i);else if(d.startsWith("Hair"))a.rotateOnAxis(f,.027*Math.sin(2.43*e-.91*Number(d.slice(-1)))),a.rotateOnAxis(u,.045);else if(t&&d.startsWith("Tail")){let x=Number(d.slice(-1)),m=[-.1,-.13,-.22,-.49,-.49,-.38][x],p=[-1.5,.21,.65,.03,-.61,-.61][x],S=i*[.06,.76,.76,.46,.17,.08][x];a.rotateOnAxis(h,(x===0?.99-n*.73:.068)*(1-1.23*i)),a.rotateOnAxis(u,Ts.lerp(m*(1-i)+S,p,n)-(x>1?.057:.012)*Math.sin(e*1.88-x*.67)),a.rotateOnAxis(f,.035*Math.cos(e+x*.33))}else t&&d.startsWith("Blade")?a.rotateOnAxis(u,-.23+.14*Math.sin(1.78*e)):d.startsWith("Tail")?(a.rotateOnAxis(u,-.11-.058*Math.sin(e*1.88-Number(d.slice(-1))*.67)),a.rotateOnAxis(f,.07*Math.cos(e+Number(d.slice(-1))*.33))):d.startsWith("Skirt")&&a.rotateOnAxis(f,.04*g*o);r<1&&a.quaternion.slerp(c,1-r)}}pose(e,t,n,i,r=0){if(this.fitting){for(let{b:c,last:u}of this.rest)c.quaternion.copy(u);this.fitting=!1}let o=this.uniform;o.clock.value=e,o.damage.value=r,o.power.value=i;for(let[c,u]of this.bends)c.quaternion.copy(u);this.mixer.setTime(t/(Math.PI*2)%1+1/60);for(let[c,u]of this.bends)u.copy(c.quaternion);let a=(e+1.18)%4.76,l=a<.073?a/.073:a<.185?1-(a-.073)/.112:0;for(let[c,u]of this.eyes)c.morphTargetInfluences[u]=l*l*(3-2*l);for(let c=0;c<6;c++)this.bones["Tail"+c].rotation.z+=n*.062;for(let c=0;c<3;c++)for(let u=0;u<4;u++){let h=this.bones["Hair"+c+"_"+u];h.rotation.z+=(c===0?.24:1)*n*(.021+.006*c)+(c===0?.005:.021)*Math.sin(2.81*e-u*.84+c*.45)}}};var{sin:Uo,cos:Xh,PI:il}=Math,sl=(s,e,t)=>new L(s,e,t),yb=(s,e,t)=>s+Math.atan2(Uo(e-s),Xh(e-s))*t,vb=sl(0,1,0),Ud=class{constructor(e){let t=new Kn(384,512);this.target=t,this.camera=new Jn(-1,1,1,-1,.001,8),this.camera.layers.set(1),e.mesh.traverse(o=>o.layers.enable(1));let n=new lr(1,64),i=n.attributes.uv;for(let o=0;o<i.count;o++)i.setX(o,1-i.getX(o));let r=new Ct({uniforms:{portrait:{value:t.texture},night:{value:0},time:{value:0}},vertexShader:`varying vec2 st;
        void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        uniform sampler2D portrait;
        uniform float night, time;
        varying vec2 st;
        void main(){
          vec4 face=texture2D(portrait,st);
          float r=length(st-.5)*2.;
          float sweep=st.x+.45*st.y+.031*sin(time*.64);
          float streak=smoothstep(.78,1.,cos(sweep*12.));
          vec3 glass=mix(vec3(.016,.205,.39),vec3(.35,.89,.9),st.y);
          glass=mix(glass,glass*vec3(.58,.44,.79),night);
          vec3 color=mix(glass,face.rgb,.97*face.a);
          color+=vec3(.27,.74,1.)*(.34*pow(r,12.)+.094*streak*(1.-face.a*.85));
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`});this.disc=new lt(n,r)}draw(e,t,n,i){let{disc:r,camera:o,target:a}=this,l=t.userData.id==="vanity";r.material.uniforms.night.value=+e.state.night,r.material.uniforms.time.value=e.u.clock.value;let c=l?.415:.374,u=l?.415:.586;r.position.set(0,l?1.193:.98,l?-.171:.045),r.scale.set(c,u,1),r.parent!==t&&t.add(r),o.position.copy(r.position).applyQuaternion(t.quaternion).add(t.position),o.rotation.y=t.rotation.y+il,o.left=-c,o.right=c,o.top=u,o.bottom=-u,o.updateProjectionMatrix();let h=i-t.rotation.y,f=o.projectionMatrix;f.elements[8]=Math.tan(h)/c,f.elements[9]=-Math.tan(n)/(u*Xh(h)),o.projectionMatrixInverse.copy(f).invert();let d=e.renderer,g=d.getRenderTarget(),x=d.getClearAlpha();try{d.setRenderTarget(a),d.setClearAlpha(0),d.render(e.scene,o)}finally{d.setRenderTarget(g),d.setClearAlpha(x)}}};function Mb(s,e){if(s==="swim"){let[a,l]=hs(e);return{pos:sl(a-4,1.15,l-4),center:sl(a-4,1.03,l-4),facing:.16,angle:.53,tilt:.22,height:2.13,width:1.75}}let{position:t,rotation:n,userData:{id:i}}=e,r=(a,l,c)=>sl(a,l,c).applyAxisAngle(vb,n.y).add(t);if(s==="sit"){let a=gu[i]+.118,l=i==="bed"?.57:i==="stool"?.04:.11;return{pos:r(0,a,l),center:r(.22,a+.1,l+.34),facing:n.y,angle:n.y-.41,tilt:.23,height:1.89,width:2.05}}let o=i==="vanity";return{pos:r(-.394,o?.71:.54,o?.54:.675),center:r(-.185,o?1.122:.94,.18),facing:n.y+il-.48,angle:n.y+.585,tilt:.072,height:1.63,width:1.585}}var qh=class{constructor(e){this.swimmer=e,this.action="",this.index=-1,this.progress=1,this.current=null,this.turn=0,this.zoom=1}set(e="",t=-1,n=!1){this.action=e,this.index=t,this.turn=0,this.zoom=1,this.from=this.current,this.progress=n||!this.from?1:0,this.glass?.disc.removeFromParent()}rotate(e){this.turn=this.action==="mirror"?dt(e,-.21,.2):e}frame(e,t,n,i,r){let{action:o,index:a}=this,l=o==="sit",c=o==="mirror",u=t*.204+.29,h=o==="swim"?a:e.furniture[a],f=o?Mb(o,h):{...r,facing:u+il/2,pos:sl(Uo(u)*4.45,1.02+.24*Xh(t*1.27),Xh(u)*4.45)};o&&(f.angle+=this.turn,f.span=Math.max(f.width/i.width,f.height/i.height)/this.zoom,l||(f.pos.y+=.032*Uo(1.72*t)));let d=this.from?.inside&&o?.76:1.04;this.progress=Math.min(1,this.progress+n/d);let g=Ft(0,1,this.progress),x=this.from,m={...f,center:f.center.clone(),inside:+!!o,seat:+l,glass:+c},p=0;if(g<1){for(let v of["inside","seat","glass","tilt"])m[v]=Tt(x[v],m[v],g);for(let v of["angle","facing"])m[v]=yb(x[v],f[v],g);m.span=Math.exp(Tt(Math.log(x.span),Math.log(f.span),g)),m.center.lerp(x.center,1-g),m.pos=f.pos.clone().lerp(x.pos,1-g);let y=f.pos.x-x.pos.x,_=f.pos.z-x.pos.z,w=Math.hypot(y,_);p=Uo(g*il)*Math.min(1,w*.78);let E=p*Math.min(.78,.22*w+.13);m.pos.y+=E,m.center.y+=E*.89,m.span*=1+.19*p,m.facing+=p*.64*Uo(Math.atan2(y,_)-m.facing)}this.current=m;let S=this.swimmer;return S.mesh.position.copy(m.pos),S.mesh.scale.setScalar(Tt(.68,.54,m.inside)),S.mesh.rotation.set(-.143*(1-m.inside)-.23*p*m.inside,m.facing+il,.125*Uo(t*.96)*(1-m.inside),"YXZ"),S.pose(t,t*2.5,.16,0),m.inside>0&&S.fit(t,m),c&&g>.88&&(this.glass||(this.glass=new Ud(S)),this.glass.draw(e,h,m.tilt,m.angle)),m}};var mi=Math.PI,Fd=mi*2,{sin:yn,cos:Bi}=Math,Cr=(...s)=>new L(...s),bb=Cr(0,1,0),Zm=s=>{let[e,t]=hs(s);return[e-4,t-4]},Sb=new Set(["lamp","jelly","fountain","beacon"]);function Km(s){let e=new La(16775935,16757422,1.64),t=new Ss(16773072,2.08),n=new Ss(7989247,1.4);return t.position.set(-4,8,5),n.position.set(4,3,-6),s.add(e,t,n),{sky:e,sun:t,fill:n}}function wb(s){let e=new ys,t=new Jn(-1,1,1,-1,.01,30);Km(e),e.background=new Ae(1068136);let n=s.getSize(new le),i=s.getPixelRatio(),r={};s.setPixelRatio(1),s.setSize(172,152,!1);let o=document.createElement("canvas");o.width=172,o.height=152;let a=o.getContext("2d");try{for(let l of[...Object.keys(Xn),...ii.map(c=>c.id)]){let c=Ka(l),u=c.geometry.boundingBox,h=u.getCenter(Cr()),f=u.getSize(Cr()),g=Math.max(f.x*.92+f.z*.38,f.y*.94+(f.z*.85+f.x*.36)*.5)*.574;t.left=-g*1.13,t.right=g*1.13,t.top=g,t.bottom=-g,t.position.copy(h).add(Cr(2.2,Nn.includes(l)?6.4:3.1,5.2)),t.lookAt(h),t.updateProjectionMatrix(),e.add(c),s.render(e,t),a.drawImage(s.domElement,0,0),r[l]=o.toDataURL("image/png"),c.removeFromParent()}}finally{s.setPixelRatio(i),s.setSize(n.x,n.y,!1)}return r}function Tb(){let s=document.createElement("canvas");s.width=s.height=96;let e=s.getContext("2d"),t=e.createRadialGradient(48,48,1,48,48,47);return t.addColorStop(0,"white"),t.addColorStop(.37,"#ffffff8a"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Ji(s)}function Ab(s,e){let t=Ka("ivory").material.clone();return t.shininess=42,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{ripples:s.u.tile}),n.vertexShader=`varying vec3 place;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 place = (modelMatrix * vec4(position,1.)).xyz;`),n.fragmentShader=`
      varying vec3 place;
      uniform float night, clock, closeUp;
      uniform vec3 swimmer;
      uniform sampler2D ripples;
    `+n.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 coord = (place.xz + place.y * vec2(.46,-.32)) * .235;
      vec2 current = clock * vec2(.014,.009);
      float a = texture2D(ripples,coord+current).r;
      float b = texture2D(ripples,coord.yx*1.34-current*.72).r;
      float net = min(1., .67*a + .41*b + .75*min(a,b));
      float shafts = .5+.5*sin(3.7*place.x-1.33*place.z+place.y*1.66+clock*.22);
      float wave = (net*net+.21*net) * (.38+.62*shafts);
      float foot = length(swimmer.xz-place.xz);
      float contact = .34 * exp(-foot*foot*4.) * (1.-smoothstep(.08,.8,place.y));
      vec3 ambient = mix(vec3(.59,.71,.83),vec3(.89,1.,1.03),smoothstep(.03,1.2,place.y));
      ambient += vec3(.09,.08,.05) * shafts;
      outgoingLight *= mix(vec3(1.),ambient,closeUp) * (1.-contact*closeUp);
      outgoingLight += vec3(.12,.235,.26) * wave * mix(.51,1.,closeUp) * (1.-.66*night);
      float haze = smoothstep(24.3,29.,vViewPosition.z)*closeUp;
      outgoingLight = mix(outgoingLight, mix(vec3(.08,.48,.57),vec3(.04,.12,.29),night), .51*haze);
      #include <opaque_fragment>
    `)},t}function Eb(s,e){let t=new lt(new Ci(2,2),new Ct({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
   void main(){
     float q=st.x-.29*st.y;
     float k=q+.006*sin(7.*q+clock*.27);
     float rays=pow(.5+.5*sin(k*29.+cos(k*73.)),4.)*.15+pow(.5+.5*cos(61.*k+clock*.13),9.)*.076;
     float f=st.y*(1.-.54*abs(st.x-.44));
     vec3 day=mix(vec3(.008,.105,.25),vec3(.09,.775,.81),f)+vec3(.3,.8,.72)*f*rays;
     vec3 moon=mix(vec3(.02,.025,.13),vec3(.12,.24,.5),f)+vec3(.15,.29,.45)*f*rays;
     gl_FragColor=vec4(mix(day,moon,night),1.);
   }`}));t.frustumCulled=!1,t.renderOrder=-20,s.add(t)}function Rb(s,e){let t=new Es,n=Rn(227),i=15185269;t.disk(1200753,0,-1.24,0,12,1.42),t.disk(2524805,0,-.825,0,12.57,.73),t.disk(i,0,-.42,0,12.92,.54);for(let h=0;h<78;h++){let f=h*Fd/78,d=6.27+n()*.32,g=Bi(f)*d,x=yn(f)*d;if(t.stone([3371145,4290704,5085604,7708316][h%4],g,-.76-n()*.17,x,.75+n()*.6,1+n()*.9,.88+n()*.38),t.stone(h%2?16764564:16301176,Bi(f)*6.15,-.323,yn(f)*6.15,.85,.48,.87),h%2===0){let m=.54+n()*.85;h%6===0?Dh(t,g,-.22,x,m*1.24,h%4?16745375:16736572):Lh(t,g,-.19,x,m,h%4?10842347:2942885)}h%7===0&&t.star(h%2?16739640:15684468,g*.851,-.072,x*.851,.3+n()*.32,-mi/2,f)}for(let h=0;h<148;h++){let f=n()*Fd,d=5.03+n()*.995,g=.05+n()*.153;t.stone(h%3?16775638:16031831,Bi(f)*d,-.088,yn(f)*d,g,g*.76,g*.81)}for(let h=0;h<35;h++){let f=n()*Fd,d=9.9+n()*3,g=Bi(f)*d,x=yn(f)*d;t.stone(h%3?1339787:1137018,g,-4.15,x,3.09,4.9+n()*1.68,2.84),h%2===0&&Dh(t,g,-1.3,x,1.65,3700900)}s.add(t.mesh());let r=new Ct({uniforms:e,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
 void main(){
  vec2 p=st*.91;float t=clock*.27;
  float q=sin(p.x*4.+sin(2.1*p.y+t))+cos(p.y*4.7+cos(2.9*p.x-t))+.53*sin(dot(p,vec2(6.,2.))+t);
  float l=pow(1.-min(1.,abs(q)*.67),5.);
  float f=smoothstep(4.2,6.4,length(st));
  vec3 sun=mix(vec3(1.,.866,.648),vec3(.83,.630,.42),f)+l*vec3(.108,.122,.154)+.019*sin(p.x*6.+p.y*14.);
  gl_FragColor=vec4(mix(sun,sun*vec3(.30,.48,.75),night),1.);
 }`}),o=new lt(new lr(6.23,80),r);o.rotation.x=-mi/2,o.position.y=-.101,s.add(o);let a=[];for(let h=0;h<17;h++){let f=new Es,d=[16755506,16739465,8254964,16770704][h%4];f.ball(d,0,0,0,.19,.293,.558),f.ball(16776155,0,0,.03,.196,.298,.105),f.taper(d,0,0,.31,.24,.22,.095,-mi/2,0,mi/2);for(let x of[-1,1])f.ball(12363,x*.073,.035,-.14,.046);let g=f.mesh();g.scale.setScalar(.67+n()*.68),s.add(g),a.push(g)}let l=[];for(let h=0;h<295;h++)l.push((n()-.5)*24,n()*13-4,(n()-.5)*24);let c=new ft;c.setAttribute("position",new Xe(l,3));let u=new Ki(c,new bs({size:2.4,sizeAttenuation:!1,color:13697023,transparent:!0,opacity:.53,depthWrite:!1}));return s.add(u),h=>{for(let d=0;d<a.length;d++){let g=a[d],x=d*1.273+.155*h,m=7.45+.34*yn(d*1.13);g.position.set(yn(x)*m,.19+yn(d*3)*1.04+.17*yn(h*2.51+d),Bi(x)*m),g.rotation.y=x-mi/2+.14*yn(h*6+d)}let f=c.attributes.position;for(let d=0;d<f.count;d++)f.setY(d,(l[d*3+1]+4+h*(.19+.04*(d%7)))%13-4);f.needsUpdate=!0}}function Cb(s,e){let t=new Set(Object.keys(s.tiles).map(Number)),n=new Es,[i,r]=[[293260,2872003],[11484004,16743557],[3422347,9800951]][e];for(let o of t){let[a,l]=Zm(o),c=1,u=1;for(;a+c<=4&&t.has(o+c);)c++;for(;l+u<=4&&Array.from({length:c},(m,p)=>t.has(o+u*9+p)).every(Boolean);)u++;for(let m=0;m<c;m++)for(let p=0;p<u;p++)t.delete(o+p*9+m);let h=a+(c-1)/2,f=l+(u-1)/2,d=Math.min(1,u*.242),g=Math.hypot(u/2,d),x=Math.atan2(d,u/2);for(let m of[-1,1]){let p=1.87+d/2,S=f+m*u/4;n.box(i,h,p,S,c+.17,.15,g+.18,m*x);for(let y=0;y<u;y++){let _=(y+.5)/u;n.box(y%2?r:i,h,1.97+(1-_)*d,f+m*u*_/2,c+.18,.121,g/u+.048,m*x)}for(let y=0;y<=c*2;y++)n.box(y===0||y===c*2?16762468:r,a-.5+y*.5,p+.16,S,.058,.058,g+.18,m*x);n.box(16763750,h,1.92,f+m*(u/2+.094),c+.23,.096,.1);for(let y of[-1,1]){let _=h+y*(c*.5-.052),w=f+m*(u*.5-.052);n.disk(16773309,_,.97,w,.132,1.831),n.disk(15642698,_,.22,w,.19,.25)}for(let y=0;y<Math.ceil(10*d);y++)n.slab(16768945,h+m*(c/2-.042),1.793+y*.1,f,.091,.13,u*(1-y*.1/d));n.ball(16767605,h+m*c/2,2.14+d,f,.218)}n.box(16763240,h,2.06+d,f,c+.35,.14,.19)}return n.p.length?n.mesh():null}function Od(s,e,t){let{id:n,k:i,r}=t,[o,a]=Zm(i),[l,c]=Fr(n,r);if(s.rotation.y=-r*mi/2,Nn.includes(n))s.position.set(o,0,a);else if(Wt[n])s.position.set(o+(l-1)/2,e.tiles[i]?.12:-.095,a+(c-1)/2);else{let[u,h]=wl[r];s.position.set(o+u*.5,.12,a+h*.5)}}var Yh=class{constructor(e){this.renderer=e.renderer,this.thumbs=wb(this.renderer),this.scene=new ys,this.cam=new Jn(-8,8,6,-6,.1,110),this.light=Km(this.scene),this.u={night:{value:0},clock:{value:0},closeUp:{value:0},swimmer:{value:Cr()}},this.paint=Ab(e,this.u),Eb(this.scene,this.u),this.move=Rb(this.scene,this.u),this.house=new gn,this.scene.add(this.house),this.angle=.58,this.zoom=1,this.pan=Cr(),this.edit=!1,this.cover=!1,this.glow=Tb(),this.glowMats=new Map,this.ray=new Ba,this.ground=new Yn(bb,0),this.ghostMat=new qt({color:4194268,transparent:!0,opacity:.62,depthWrite:!1,side:Et}),this.shadowMat=new qt({map:this.glow,color:3481666,transparent:!0,opacity:.46,depthWrite:!1}),this.shadowGeo=new Ci(1,1),this.ring=new lt(new Aa(.42,.5,40),new qt({color:16772720,side:Et})),this.ring.rotation.x=-mi/2,this.scene.add(this.ring),this.grid=new ka(9,9,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.pets=new Er,this.room=new qh(this.pets),this.scene.add(this.pets.mesh),this.treasures=zs.map(([t],n)=>{let i=new Es,r=.32+n*mi/2;if(t)i.ball(16760621,0,0,0,.42),i.ball(16776161,-.06,.078,.123,.171),i.hoop(16768641,0,0,0,.567,.567,.029);else{for(let a=-3;a<=3;a++)i.ball(a%2?16730505:16751549,.21*yn(a*.39),-.16+.22*Bi(a*.39),0,.157,.49,.164,0,0,-a*.39);i.ball(16773825,0,-.169,.079,.183)}let o=i.mesh();return o.position.set(5.38*Bi(r),.35,5.38*yn(r)),o.userData.find=n,o.add(this.flare(t?16763698:16733831,1.38)),this.scene.add(o),o})}flare(e,t){this.glowMats.has(e)||this.glowMats.set(e,new Ei({map:this.glow,color:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:ci}));let n=new Zi(this.glowMats.get(e));return n.scale.set(t,t,1),n}rebuild(e){this.state=e;let{tiles:t,items:n,edges:i}=e.plan;this.house.clear(),this.targets=[],this.furniture=[],this.walls=[],this.clearGhost(),this.roof&&this.roof.geometry.dispose(),this.roof=this.cover?Cb(e.plan,e.roof):null,this.roof&&this.house.add(this.roof);for(let[r,o]of Object.entries(t))this.add({k:+r,id:o,r:0},"tiles",+r);i.forEach((r,o)=>this.add(r,"edges",o)),n.forEach((r,o)=>this.add(r,"items",o)),this.treasures.forEach((r,o)=>r.visible=!(e.found&1<<o)&&!this.edit&&!this.room.action),this.grid.visible=this.edit&&!this.cover,this.grid.material.color.set(e.night?16777215:1397873),this.pets.mesh.visible=!this.edit,this.pets.uniform.moonlight.value=+e.night,this.u.night.value=+e.night,this.light.sky.color.set(e.night?10009343:16775935),this.light.sun.color.set(e.night?12298238:16773072),this.light.sun.intensity=e.night?.88:2.08,this.light.fill.intensity=e.night?1:1.4,this.ring.visible=!1}add(e,t,n){let i=Ka(e.id);if(i.material=this.paint,Od(i,this.state.plan,e),i.userData={type:t,index:n,...e},this.house.add(i),this.targets.push(i),t==="edges"&&this.walls.push(i),t==="items"){this.furniture[n]=i;let[r,o]=Fr(e.id,e.r),a=new lt(this.shadowGeo,this.shadowMat);if(a.rotation.x=-mi/2,a.scale.set(r*1.65,o*1.65,1),a.position.copy(i.position),a.position.y+=.013,this.house.add(a),i.shadow=a,Sb.has(e.id)){let l=this.flare(e.id==="jelly"?16626687:16767585,this.state.night?1.94:1.03);l.position.set(0,i.geometry.boundingBox.max.y*.79,.162),this.room.action&&l.scale.multiplyScalar(.66),i.add(l)}}}clearGhost(){this.ghost&&this.ghost.removeFromParent(),this.ghost=null}preview(e,t){if(!e){this.clearGhost();return}this.ghost?.name!==e.id&&(this.clearGhost(),this.ghost=Ka(e.id),this.ghost.name=e.id,this.ghost.material=this.ghostMat,this.scene.add(this.ghost)),Od(this.ghost,this.state.plan,e),this.ghost.position.y+=.025,this.ghostMat.color.set(xu(this.state,e,t)?16728927:2555850)}hit(e,t){this.ray.setFromCamera({x:e/innerWidth*2-1,y:1-t/innerHeight*2},this.cam);let n=this.ray.ray.intersectPlane(this.ground,Cr()),i=n&&Math.max(Math.abs(n.x),Math.abs(n.z))<4.5?Math.round(n.x)+4+(Math.round(n.z)+4)*9:-1,r=l=>this.ray.intersectObjects(l,!1).find(c=>c.object.visible)?.object,o=r(this.treasures);if(o&&!this.edit)return{k:i,spot:o.userData.find};if(!this.edit)for(let l of this.treasures){let c=l.position.clone().project(this.cam);if(l.visible&&Math.hypot((c.x+1)*innerWidth*.5-e,(1-c.y)*innerHeight*.5-t)<19)return{k:i,spot:l.userData.find}}let a=r(this.targets);return a?.userData.type==="tiles"&&(i=a.userData.index),{k:i,object:a?.userData}}select(e){let t=this.state?.plan.items[e];if(this.ring.visible=!!t,t){Od(this.ring,this.state.plan,t),this.ring.rotation.set(-mi/2,0,0),this.ring.position.y+=.027;let[n,i]=Fr(t.id,t.r);this.ring.scale.set(1.18*n,1.18*i,1)}}frame(e,t,n){let i=innerWidth,r=innerHeight,o=this.cam,a=Math.max((this.edit?13.8:11.25)/t.width,(this.edit?10.6:7.94)/t.height)/this.zoom,l={angle:this.angle,tilt:this.edit?.884:.668,span:a,center:this.pan},{angle:c,tilt:u,span:h,center:f,inside:d}=this.edit?l:this.room.frame(this,e,n,t,l),g=yn(c),x=Bi(c);this.u.closeUp.value=d||0,this.u.swimmer.value.copy(this.pets.mesh.position),this.light.sun.intensity=(this.state.night?.88:2.08)*(1-.12*this.u.closeUp.value);let m=t.left+t.width/2,p=t.top+t.height/2;o.left=-m*h,o.right=(i-m)*h,o.top=p*h,o.bottom=(p-r)*h,o.near=d>.6?20.55:.1,o.position.set(g*Bi(u)*24,yn(u)*24,x*Bi(u)*24).add(f),o.lookAt(f),o.updateProjectionMatrix();let S=this.cover;this.roof&&(this.roof.visible=S);for(let y of this.walls){let[_,w]=wl[y.userData.r],E=d>.45,v=E?(y.position.x-f.x)*g+(y.position.z-f.z)*x>.08:_*g+w*x>.12;y.scale.y=!S&&v&&(E||y.userData.id!=="rail")?E?.025:.18:1}for(let y of this.furniture){let _=y.position.x-f.x,w=y.position.z-f.z,E=_*g+w*x,v=this.room.action!=="swim"&&y.userData.index===this.room.index,[A,M]=Fr(y.userData.id,y.userData.r),b=this.room.action==="mirror"?1.02:.39,I=E>.12&&Math.abs(_*x-w*g)<b+.45*(A*Math.abs(x)+M*Math.abs(g))&&y.position.y+y.geometry.boundingBox.max.y-E*Math.tan(u)>f.y-.52;y.visible=y.shadow.visible=!(d>.48&&!v&&I)}this.move(e),this.u.clock.value=e;for(let y=0;y<this.treasures.length;y++){let _=this.treasures[y];_.position.y=.42+.135*yn(e*2+y),_.rotation.y=c+.31*yn(e*1.7+y)}this.renderer.render(this.scene,o)}};var{PI:Jm,cos:jm,sin:$m}=Math,Me=s=>document.getElementById(s),ol=s=>'<svg aria-hidden="true"><use href="#'+s+'"/></svg>',Bd=(s,e)=>'<span><i class="ball"></i>'+s+"</span><span>"+ol("shellIcon")+e+"</span>",kd="tiderush.1.haven",Zh=s=>JSON.parse(JSON.stringify(s)),Qm=["\u5168\u90E8","\u8D77\u5C45","\u5367\u5BA4","\u6446\u4EF6","\u5EAD\u9662"];function eg({exit:s,go:e,ui:t,tip:n,closet:i,clearWarning:r}){let o=sp(),a=!1,l="",c=()=>{try{let N=localStorage.getItem(kd);if(!N||N===l)return!1;let k=JSON.parse(N);if(!_u(k))throw Error("Unknown plan");return o=k,l=N,!0}catch{return a=!0,!1}};c();let u=()=>{if(!a)try{let N=JSON.stringify(o);localStorage.setItem(kd,N),l=N}catch{a=!0,n("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u5728\u5BB6\u56ED\u5E2E\u52A9\u91CC\u5BFC\u51FA\u5B58\u6863\u3002")}},h,f=!1,d="view",g="",x=0,m=-1,p=-1,S=[],y=[],_=null,w="",E=0,v="chair",A,M=0,b=-1;function I(){Me("funds").innerHTML=Me("storeMoney").innerHTML=Bd(o.p,o.s),Me("homeEntry").title="\u6D77\u5E95\u5BB6\u56ED \xB7 "+o.p+" \u73CD\u73E0 \xB7 "+o.s+" \u5F69\u8D1D"}function P(){m=p=-1,g="",x=0,b=-1,h?.clearGhost(),h?.select(-1)}function U(){!a&&c()&&(_=null,S=[],y=[],f&&(h.room.set("",-1,!0),P(),V(),w==="shop"&&ne()))}window.addEventListener("storage",N=>{N.key===kd&&N.newValue&&!a&&(U(),I())});function z(N,k){ap(o,N,k)&&u()}function F(){f&&(A=Me("lot").getBoundingClientRect())}function O(){let N=ii.reduce((k,K)=>k+Mi(o,K.id),0);Me("enterBag").innerHTML=ol("boxIcon")+"\u4ED3\u5E93"+(N?'<b class="bagCount">'+N+"</b>":"")}function V(){h.edit=d!=="view";let{action:N,index:k}=h.room,K=!!N;if(Me("haven").dataset.mode=K?"room":d,Me("haven").dataset.activity=N,Me("haven").dataset.roof=String(h.cover),Me("viewNav").hidden=h.edit||K,Me("roomNav").hidden=!K,Me("homeTitle").textContent=K?"\u8D1D\u58F3\u5C0F\u5C4B":"\u6D77\u5E95\u5BB6\u56ED",Me("exitBay").title=K?"\u8FD4\u56DE\u5C0F\u5C9B\u5168\u666F":"\u8FD4\u56DE\u4E3B\u83DC\u5355",Me("exitBay").setAttribute("aria-label",Me("exitBay").title),Me("workbench").hidden=!h.edit,Me("toggleRoof").setAttribute("aria-pressed",String(h.cover)),Me("toggleRoof").innerHTML=ol("homeicon")+"\u5C4B\u9876",Me("toggleRoof").title=h.cover?"\u9690\u85CF\u5C4B\u9876\uFF0C\u67E5\u770B\u5BA4\u5185":"\u663E\u793A\u5C4B\u9876",Me("toggleRoof").setAttribute("aria-label",Me("toggleRoof").title),Me("daylight").setAttribute("aria-pressed",String(o.night)),Me("daylight").innerHTML=ol("moonIcon")+"\u591C\u666F",Me("daylight").title=o.night?"\u5207\u6362\u4E3A\u767D\u663C\u5149\u7167":"\u5207\u6362\u4E3A\u591C\u666F\u5149\u7167",Me("daylight").setAttribute("aria-label",Me("daylight").title),O(),Me("homeSave").textContent=K?(o.night?"\u661F\u591C":"\u767D\u663C")+" \xB7 "+(N==="swim"?"\u5BA4\u5185\u6F2B\u6E38":Wt[o.plan.items[k].id].name):a?"\u672C\u6B21\u4E34\u65F6\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58 \xB7 \u672C\u673A",K){for(let xe of["Swim","Sit","Mirror"])Me("room"+xe).setAttribute("aria-pressed",String(N===xe.toLowerCase()));for(let[xe,fe,C,T]of[["roomSit","sit","\u5750\u4E0B","\u6DFB\u5EA7"],["roomMirror","mirror","\u7167\u955C","\u6DFB\u955C"]]){let H=o.plan.items.some(Y=>Vs(Y.id)===fe);Me(xe).querySelector("span").textContent=H?C:T}Me("roomHint").textContent=N==="swim"?"\u70B9\u5730\u677F\u6E38\u52A8 \xB7 \u62D6\u52A8\u73AF\u987E\u56DB\u5468":N==="sit"?"\u70B9\u5730\u677F\u8D77\u8EAB \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":"\u62D6\u52A8\u8C03\u6574\u89D2\u5EA6 \xB7 \u70B9\u6362\u88C5\u8BD5\u7A7F"}Me("undoHome").disabled=!S.length,Me("redoHome").disabled=!y.length,Me("viewHint").textContent=o.found!==15?"\u70B9\u53D1\u5149\u7684\u73CD\u73E0\u548C\u5F69\u8D1D\u6536\u96C6 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":"\u4ECA\u65E5\u62FE\u8D1D\u5B8C\u6210 \xB7 \u5B8C\u8D5B\u540E\u53EF\u4EE5\u518D\u62FE\u4E00\u6B21",I(),h.rebuild(o),h.select(m),G(),F()}function G(){if(d==="view")return;let N=o.plan.items[m],k=d==="build";Me("chooseBuild").setAttribute("aria-pressed",String(k)),Me("chooseStuff").setAttribute("aria-pressed",String(!k)),Me("scrap").setAttribute("aria-pressed",String(g==="erase")),Me("roofs").hidden=!k,Me("roofs").textContent=Ur[o.roof]+"\u74E6",Me("roofs").setAttribute("aria-pressed",String(h.cover)),Me("rotateItem").disabled=!(N||Wt[g]||Xn[g]&&!Nn.includes(g));let K=k?Object.keys(Xn):ii.filter(fe=>o.owned[fe.id]).sort((fe,C)=>+(Mi(o,C.id)>0)-+(Mi(o,fe.id)>0)).map(fe=>fe.id),xe=Me("tray").scrollLeft;if(Me("tray").innerHTML=K.map(fe=>{let C=Mi(o,fe),T=!k&&!C,H=Xn[fe]||Wt[fe].name,Y=g===fe||T&&N?.id===fe;return'<button data-tool="'+fe+'" aria-pressed="'+Y+'"'+(T?' data-placed="true" title="\u5DF2\u5168\u90E8\u6446\u653E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u573A\u666F\u4E2D\u7684\u5BB6\u5177"':"")+'><img alt="" src="'+h.thumbs[fe]+'"><span>'+H+"</span>"+(k?"":"<b>"+(C?"\xD7"+C:"\u5DF2\u6446")+"</b>")+"</button>"}).join("")+'<button data-open="shop" class="buyMore">'+ol("shopIcon")+"\u53BB\u5546\u57CE</button>",Me("tray").scrollLeft=xe,Me("selection").hidden=!N||p>=0,N){Me("selName").textContent=Wt[N.id].name;let fe=Vs(N.id);Me("useItem").hidden=!fe,Me("useItem").textContent={sit:"\u5750\u4E0B",mirror:"\u7167\u955C",dress:"\u6362\u88C5",light:"\u5F00\u5173\u706F"}[fe]||""}Me("helpTool").textContent=h.cover?"\u9884\u89C8"+Ur[o.roof]+"\u74E6\u5C4B\u9876 \xB7 \u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\uFF0C\u6216\u9009\u5EFA\u6750\u8FD4\u56DE\u642D\u5EFA":g==="erase"?"\u70B9\u9009\u8981\u62C6\u7684\u90E8\u4EF6\uFF0C\u5BB6\u5177\u4F1A\u653E\u56DE\u4ED3\u5E93":p>=0?"\u70B9\u7A7A\u5730\u653E\u4E0B\uFF0C\u6216\u53D6\u6D88\u79FB\u52A8":Xn[g]?Xn[g]+(Nn.includes(g)?" \xB7 \u70B9\u51FB\u94FA\u8BBE\uFF0C\u62D6\u52A8\u53EF\u8FDE\u94FA":" \xB7 \u70B9\u5730\u677F\u5B89\u88C5\uFF0C\u65CB\u8F6C\u5207\u6362\u8FB9\u7F18"):g?Wt[g].name+" \xB7 \u70B9\u7A7A\u4F4D\u6446\u653E\uFF0C\u53EF\u65CB\u8F6C":N?"":"\u70B9\u51FB\u5DF2\u6446\u653E\u7684\u5BB6\u5177\u53EF\u79FB\u52A8\u6216\u6536\u8D77",Me("cancelTool").hidden=!g&&m<0&&!h.cover,h.select(m)}function $(N){h.room.set("",-1,!0),P(),d=N,h.cover=!1,h.zoom=1,h.pan.set(0,0,0),N==="build"&&(g="ivory"),Me("tray").scrollLeft=0,V()}function Q(N,k=-1){if(r(),N==="dress")return Ke.roomDress();if(N==="light")return Ke.daylight();if(N==="swim"){if(k=lp(o.plan,k<0?void 0:k),k<0)return n("\u8BF7\u5148\u7559\u4E00\u683C\u7A7A\u5730\u677F\uFF0C\u8BA9\u4EBA\u9C7C\u80FD\u6E38\u8FDB\u5C4B\u5185")}else if(N&&k<0){let K=o.plan.items.map((fe,C)=>Vs(fe.id)===N?C:-1).filter(fe=>fe>=0);if(N==="sit"&&K.sort((fe,C)=>+(o.plan.items[fe].id==="bed")-+(o.plan.items[C].id==="bed")),!K.length){let fe=ii.find(C=>Vs(C.id)===N&&Mi(o,C.id));fe?($("items"),Je(fe.id),n("\u5148\u6446\u597D"+fe.name+"\uFF0C\u518D\u8FDB\u5C4B\u4E92\u52A8")):(E=0,v=N==="sit"?"chair":"mirror",me("shop"),Me("shopGoods").querySelector('[data-id="'+v+'"]')?.scrollIntoView({block:"nearest"}));return}let xe=h.room.action===N?K.indexOf(h.room.index):-1;k=K[(xe+1)%K.length]}_=null,P(),d="view",h.cover=!1,h.room.set(N,k),V()}function oe(N){let k=h.room.action?h.room:h;k.zoom=k===h?dt(k.zoom*N,.76,1.95):dt(k.zoom*N,.64,1.8)}function Ee(N){JSON.stringify(N)!==JSON.stringify(o.plan)&&(S.push(N),S.length>45&&S.shift(),y=[],u(),V())}function Ve(N,k){N.length&&(k.push(o.plan),o.plan=N.pop(),P(),u(),V())}function Je(N){let k=h.cover;if(N&&Wt[N]&&!Mi(o,N)){let K=[];if(o.plan.items.forEach((fe,C)=>{fe.id===N&&K.push(C)}),!K.length)return;let xe=K[(K.indexOf(m)+1)%K.length];P(),m=xe,k?(h.cover=!1,V()):G(),n("\u5DF2\u9009\u4E2D\u573A\u666F\u4E2D\u7684"+Wt[N].name+"\uFF0C\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u6216\u6536\u56DE");return}P(),g=N,k?(h.cover=!1,V()):G()}function Be(){if(m>=0&&p<0){let N=o.plan.items[m],k=Zh(o.plan),K=cs(o,{...N,r:(N.r+1)%4},m);if(K)return n(K);Ee(k);return}Me("rotateItem").disabled||(x=(x+1)%4,b>=0&&h.preview({id:g,r:x,k:b},p),n((Xn[g]?"\u5B89\u88C5\u8FB9\u7F18 \xB7 ":"\u671D\u5411 \xB7 ")+["\u5317","\u4E1C","\u5357","\u897F"][x]))}function j(N){let{object:k,k:K,spot:xe}=N;if(h.room.action){if(k?.type==="items"){let H=Vs(k.id);H?Q(H,k.index):n(Wt[k.id].name+" \xB7 \u5728\u5168\u666F\u4E2D\u70B9\u51FB\u53EF\u5E03\u7F6E")}else o.plan.tiles[K]&&Q("swim",K);return}if(d==="view"){if(xe!==void 0&&op(o,xe)){let[H,Y]=zs[xe];u(),V(),n(H?"\u73CD\u73E0 +"+H:"\u5F69\u8D1D +"+Y),t("ready")}else!h.cover&&k?.type==="items"&&($("items"),m=k.index,G());return}if(h.cover){h.cover=!1,V();return}let fe=Zh(o.plan);if(g==="erase"){let H=k?Rl(o,k.type,k.index):Rl(o,"tiles",K);if(H)return n(H);Ee(fe),t("ui");return}if(!g){m=k?.type==="items"?k.index:-1,G();return}if(K<0)return n("\u8BF7\u9009\u62E9\u7F51\u683C\u5185\u7684\u5730\u9762");let C=o.plan.items[p];if(C?.k===K&&C.r===x)return;let T=cs(o,{k:K,id:g,r:x},p);if(T)return n(T);Wt[g]&&(p>=0||!Mi(o,g))&&P(),Ee(fe),t("ui")}function ne(){let N=ii.filter(C=>!E||Qm[E]===C.group);N.some(C=>C.id===v)||(v=N[0].id);let k=Wt[v];Me("shopTabs").innerHTML=Qm.map((C,T)=>'<button data-tab="'+T+'" aria-pressed="'+(E===T)+'">'+C+"</button>").join("");let K=Me("shopGoods").scrollTop;Me("shopGoods").innerHTML=N.map(C=>'<button data-id="'+C.id+'" aria-pressed="'+(C.id===v)+'"><img src="'+h.thumbs[C.id]+'" alt=""><strong>'+C.name+'</strong><span class="cost">'+Bd(C.p,C.s)+"</span>"+(o.owned[C.id]?"<small>\u5DF2\u62E5\u6709 "+o.owned[C.id]+"</small>":"")+"</button>").join(""),Me("shopGoods").scrollTop=K,Me("itemPhoto").src=h.thumbs[k.id],Me("itemName").textContent=k.name,Me("itemDesc").textContent=k.w+" \xD7 "+k.h+" \u683C \xB7 "+(k.group==="\u5EAD\u9662"?"\u5BA4\u5185\u5916\u901A\u7528":"\u653E\u5728\u5730\u677F\u4E0A")+" \xB7 \u5E93\u5B58 "+Mi(o,k.id);let xe=[];o.p<k.p&&xe.push(k.p-o.p+" \u9897\u73CD\u73E0"),o.s<k.s&&xe.push(k.s-o.s+" \u679A\u5F69\u8D1D");let fe=o.owned[k.id]>=81;Me("purchase").disabled=Me("buyPlace").disabled=!!xe.length||fe,Me("shopBill").innerHTML=fe?"\u4ED3\u5E93\u5DF2\u6EE1":xe.length?"\u8FD8\u5DEE "+xe.join("\u3001"):Bd(k.p,k.s),Me("ownedCount").textContent=Object.keys(o.owned).length+" / "+ii.length+" \u6B3E"}function me(N=""){w=N,Me("homeModal").hidden=!N;for(let k of["shop","manual","clean","restore"])Me(k+"Sheet").hidden=k!==N;Me("bayMain").inert=!!N,N==="shop"&&ne(),N&&Me("closeSheet").focus()}function Ce(N){let k=v;if(!rp(o,k))return n("\u4F59\u989D\u4E0D\u8DB3\u6216\u5E93\u5B58\u5DF2\u6EE1");u(),I(),t("perfect"),N?(me(),$("items"),Je(k),Me("tray").querySelector('[data-tool="'+k+'"]')?.scrollIntoView({block:"nearest",inline:"center"}),n("\u5DF2\u5151\u6362\uFF0C\u70B9\u51FB\u5730\u9762\u6446\u653E")):(O(),ne(),G(),n(Wt[k].name+" \u5DF2\u653E\u5165\u4ED3\u5E93"))}let Se=null,Ke={exitBay:()=>{if(h.room.action)return Q("");ee(),s()},sail:()=>{ee(),e()},enterRoom:()=>Q("swim"),leaveRoom:()=>Q(""),roomSwim:()=>Q("swim"),roomSit:()=>Q("sit"),roomMirror:()=>Q("mirror"),roomDress:()=>{_=null,i()},useItem:()=>Q(Vs(o.plan.items[m].id),m),enterBuild:()=>$("build"),enterBag:()=>$("items"),finishBuild:()=>$("view"),chooseBuild:()=>$("build"),chooseStuff:()=>$("items"),lookLeft:()=>{if(h.room.action)return h.room.rotate(h.room.turn-.54);h.angle-=Jm/2},lookRight:()=>{if(h.room.action)return h.room.rotate(h.room.turn+.54);h.angle+=Jm/2},zoomIn:()=>oe(1.23),zoomOut:()=>oe(1/1.23),centerView:()=>{if(h.room.action){h.room.zoom=1,h.room.turn=0;return}h.angle=.58,h.zoom=1,h.pan.set(0,0,0)},daylight:()=>{o.night=!o.night,u(),V()},toggleRoof:()=>{h.cover=!h.cover,h.cover&&h.edit&&P(),V()},roofs:()=>{o.roof=(o.roof+1)%Ur.length,u(),P(),h.cover=!0,V(),n("\u5DF2\u6362\u4E0A"+Ur[o.roof]+"\u74E6\uFF0C\u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\u6216\u9009\u5EFA\u6750\u7EE7\u7EED\u642D\u5EFA")},undoHome:()=>Ve(S,y),redoHome:()=>Ve(y,S),scrap:()=>Je(g==="erase"?"":"erase"),rotateItem:Be,cancelTool:()=>Je(""),closeSheet:()=>me(),neverMind:()=>me(),moveItem:()=>{let N=o.plan.items[m];p=m,g=N.id,x=N.r,G()},takeItem:()=>{let N=Zh(o.plan);Rl(o,"items",m),P(),Ee(N),n("\u5DF2\u6536\u56DE\u4ED3\u5E93")},clearAll:()=>{let N=o.plan;o.plan=Tl(),P(),me(),Ee(N),n("\u5DF2\u817E\u7A7A\u5730\u5757\uFF0C\u53EF\u6309\u64A4\u9500\u6062\u590D")},purchase:()=>Ce(!1),buyPlace:()=>Ce(!0),backup:()=>{let N=document.createElement("a");N.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),N.download="\u9010\u6F6E\u5BB6\u56ED-"+Al()+".json",N.click(),setTimeout(()=>URL.revokeObjectURL(N.href),5e3)},importPlan:()=>Me("saveFile").click(),applyPlan:()=>{Se&&(o=Se,El(o),Se=null,S=[],y=[],a=!1,u(),me(),$("view"),n("\u5BB6\u56ED\u5B58\u6863\u5DF2\u6062\u590D"))}};Me("saveFile").onchange=async N=>{let k=N.target.files[0];if(N.target.value="",!!k)try{if(k.size>1e5)throw Error();let K=JSON.parse(await k.text());if(!_u(K))throw Error();Se=K,me("restore")}catch{n("\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u62E9\u9010\u6F6E\u5BB6\u56ED\u5BFC\u51FA\u7684 JSON \u5B58\u6863")}},Me("haven").addEventListener("click",N=>{let k=N.target.closest("button");if(!k)return;let{tool:K,id:xe,tab:fe,open:C}=k.dataset;t("ui"),K?Je(K):xe?(v=xe,ne()):fe!==void 0?(E=+fe,Me("shopGoods").scrollTop=0,ne()):C?me(C):Ke[k.id]?.()});let ct=Me("lot"),D=N=>h.hit(N.clientX,N.clientY);ct.onpointerdown=N=>{if(_||N.button!==0)return;ct.setPointerCapture(N.pointerId);let k=D(N);_={id:N.pointerId,x:N.clientX,y:N.clientY,angle:h.angle,turn:h.room.turn,pan:h.pan.clone(),start:k,paint:Nn.includes(g)&&k.k>=0,prev:Zh(o.plan),moved:!1}},ct.onpointermove=N=>{if(!f)return;if(!_){g&&g!=="erase"&&(b=D(N).k,h.preview(b<0?null:{id:g,k:b,r:x},p));return}if(N.pointerId!==_.id)return;let k=N.clientX-_.x,K=N.clientY-_.y;if(!(!_.moved&&Math.hypot(k,K)<7)){if(_.paint){let xe=D(N).k;_.moved||cs(o,{k:_.start.k,id:g,r:0}),xe>=0&&o.plan.tiles[xe]!==g?(cs(o,{k:xe,id:g,r:0}),h.rebuild(o)):_.moved||h.rebuild(o)}else if(h.room.action)h.room.rotate(_.turn-k*.009);else if(h.zoom>1.01){let xe=h.angle,fe=(h.cam.right-h.cam.left)/innerWidth;h.pan.x=dt(_.pan.x-(jm(xe)*k+$m(xe)*K)*fe,-4,4),h.pan.z=dt(_.pan.z+($m(xe)*k-jm(xe)*K)*fe,-4,4)}else h.angle=_.angle-k*.009;_.moved=!0}},ct.onpointerup=N=>{if(!_||_.id!==N.pointerId)return;let k=_;_=null,k.moved?k.paint&&Ee(k.prev):j(k.start)},ct.onpointercancel=()=>{_?.paint&&(o.plan=_.prev,V()),_=null},ct.onpointerleave=()=>{b=-1,h?.clearGhost()},ct.onwheel=N=>{N.preventDefault(),oe(Math.exp(-N.deltaY*.0015))};function re(N){N.code==="Escape"?w?me():h.edit&&h.cover?(h.cover=!1,V()):g||m>=0?Je(""):h.edit?$("view"):Ke.exitBay():w||(N.code==="KeyR"&&h.edit&&Be(),N.code==="KeyZ"&&h.edit&&Ke.undoHome(),N.code==="ArrowLeft"&&Ke.lookLeft(),N.code==="ArrowRight"&&Ke.lookRight())}function ie(N){window.history.replaceState(null,"",location.pathname+location.search+N)}function ee(){if(location.hash==="#haven")try{ie("")}catch{}f=!1,_=null,me()}function te(N,k,K,xe){if(h||(h=new Yh(N)),a||U(),location.protocol!=="file:"&&location.hash!=="#haven")try{ie("#haven")}catch{}El(o),a||u(),a&&n("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u4E34\u65F6\u4FDD\u7559\u3002\u53EF\u5728\u5E2E\u52A9\u4E2D\u5BFC\u51FA\u3002"),h.pets.dress(k,K,xe),f=!0,_=null,$("view"),Ke.centerView()}return{enter:te,returnDressed(N,k,K){h.pets.dress(N,k,K),F()},reward:z,bounds:F,money:I,keyboard:re,frame(N){f&&(Math.floor(M/10)!==Math.floor((M+N)/10)&&!_&&El(o)&&(u(),V()),M+=N,A?.width&&A.height&&h.frame(M,A,N))}}}var pt=Math.PI*2;function Fo(s){return typeof s=="number"?[(s>>16)/255,(s>>8&255)/255,(s&255)/255]:s}function ti(s,e,t){return s=Fo(s),e=Fo(e),[Tt(s[0],e[0],t),Tt(s[1],e[1],t),Tt(s[2],e[2],t)]}function Ir(s,e){return s=Fo(s),[s[0]*e,s[1]*e,s[2]*e]}function al(s,e){let t=dt(e)*(s.length-1),n=Math.min(Math.floor(t),s.length-2);return ti(s[n],s[n+1],t-n)}var gi=(...s)=>new L(...s),jt=class{constructor(){this.p=[],this.cols=[],this.uv=[],this.tag=[],this.ind=[]}point(e,t,n,i,r,o,a){let l=Fo(i);this.cols.push(l[0],l[1],l[2]),this.p.push(e,t,n),this.uv.push(r,o),this.tag.push(a)}grid(e,t,n,i=0,r=!1){let o=this.p.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){let c=l/e,u=a/t,h=n(c,u,l,a);if(this.point(h[0],h[1],h[2],h[3],c,u,i),l<e&&a<t){let f=o+a*(e+1)+l,d=f+e+1;r?this.ind.push(f,d,f+1,f+1,d,d+1):this.ind.push(f,f+1,d,f+1,d+1,d)}}}oval(e,t,n,i,r,o,a,l=0,c=12,u=8){this.grid(c,u,(h,f)=>{let d=h*pt,g=(f-.5)*Math.PI,x=Math.cos(g);return[e+Math.cos(d)*i*x,t+Math.sin(g)*r,n-Math.sin(d)*o*x,typeof a=="function"?a(h,f):a]},l)}tube(e,t,n,i=0,r=8,o=12,a=1,l){let c=e.map(g=>gi(...g)),u=new Ri(c),h=l||gi(0,1,0),f=u.getPoint(0),d=[];for(let g=0;g<=o;g++){let x=g/o,m=u.getPoint(x),p=u.getPoint(Math.min(1,x+.003)).sub(f).normalize();f=u.getPoint(Math.max(0,x-.003)),Math.abs(h.dot(p))>.999&&(h=gi(1,0,0));let S=h.clone().cross(p).normalize();h=p.clone().cross(S).normalize();let y=x*(t.length-1),_=Math.floor(y),w=typeof t=="number"?t:Tt(t[_],t[Math.min(t.length-1,_+1)],y-_);d.push([m,S.multiplyScalar(w),h.clone().multiplyScalar(w*a)])}this.grid(r,o,(g,x,m,p)=>{let[S,y,_]=d[p],w=Math.cos(pt*g),E=Math.sin(pt*g);return[S.x+y.x*w+_.x*E,S.y+y.y*w+_.y*E,S.z+y.z*w+_.z*E,typeof n=="function"?n(g,x):n]},i)}ring(e,t,n,i,r,o,a=0,l=56,c=6,u=pt,h=0){this.grid(l,c,(f,d)=>{let g=f*u+h,x=i+r*Math.cos(d*pt);return[e+x*Math.cos(g),t+x*Math.sin(g),n+r*Math.sin(d*pt),typeof o=="function"?o(f,d):o]},a)}geo(){let e=new ft;for(let[t,n,i]of[["position",this.p,3],["color",this.cols,3],["uv",this.uv,2],["kind",this.tag,1]])e.setAttribute(t,new Xe(n,i));return e.setIndex(this.ind),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function ll(s,e,t={},n={}){return new Ct({vertexShader:s,fragmentShader:e,vertexColors:!0,side:Et,uniforms:t,...n})}function Ib(){let e=new Uint8Array(262144),t=Rn(427),n=Array.from({length:64},()=>[t()*.82+.09,t()*.82+.09]);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=o*pt/512,l=r*pt/512,c=o*8/512+Math.sin(l*4+Math.sin(a*3))*.17+Math.cos(a+l*6)*.064,u=r*8/512+.21*Math.cos(3*a+Math.sin(l*4))+.066*Math.cos(6*a+2*l),h=10,f=10;for(let g=-1;g<=1;g++)for(let x=-1;x<=1;x++){let m=Math.floor(c)+x,p=Math.floor(u)+g,[S,y]=n[(m+8)%8+(p+8)%8*8],_=(m+S-c)**2+(p+y-u)**2;_<h?(f=h,h=_):_<f&&(f=_)}let d=Math.sqrt(f)-Math.sqrt(h);e[o+512*r]=Math.floor(255*(.7*Math.exp(-20*d)+.3*Math.exp(-5*d)))}let i=new sr(e,512,512,bo);return i.magFilter=en,i.minFilter=zn,i.wrapS=i.wrapT=wi,i.generateMipmaps=!0,i.needsUpdate=!0,i}var tg=`
uniform float tm,dusk,temple;
uniform sampler2D tile;
float shafts(vec3 d){
  float k=d.x/(.93-d.y)+.43*d.y+.018*sin(tm*.28);
  float a=sin(k*38.+.15*tm)*.33+sin(61.*k-.054*tm)*.28+sin(93.*k+.235*tm)*.16;
  float b=pow(.5+.5*sin(76.*k+sin(26.*k)),6.)*.18+.06*sin(214.*k);
  return max(0.,.23+a+b)*smoothstep(-.43,.37,d.y);
}
vec3 water(vec3 d){
  float u=smoothstep(-.43,.42,d.y);
  vec3 low=mix(vec3(.008,.136,.33),vec3(.095,.298,.33),temple);
  vec3 high=mix(vec3(.03,.745,.952),vec3(.44,.956,.769),temple);
  vec3 color=mix(mix(low,high,u),mix(vec3(.029,.03,.18),vec3(.26,.36,.82),u),dusk);
  float glow=smoothstep(-.1,.58,d.y)*(.5+.5*max(0.,1.-length(d.xy-vec2(-.15,.38))));
  color+=glow*mix(vec3(.6,.34,.24)+vec3(.25,.13,-.06)*temple,vec3(.14,.06,.24),dusk);
  color+=shafts(d)*mix(vec3(.18,.23,.19),vec3(.074,.11,.22),dusk);
  return color;
}
float lightNet(vec2 p) {
  vec2 t=tm*vec2(.024,.011);
  float a=texture2D(tile,p+t).r;float b=texture2D(tile,p.yx*1.37-t*.74).r;
  return min(1.,a*.63+b*.52+min(a,b)*.83);
}
`,Pb=`
attribute float kind;
uniform float tm;
varying vec3 pos,N,col;
varying float id;
varying vec2 st;
void main(){
  vec3 p=position,n=normal;
  mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
    M=modelMatrix*instanceMatrix;
  #endif
  float seed=M[3].z+M[3].x;
  if(kind>1.9&&kind<2.1){
    p.x+=uv.y*.29*sin(tm*1.67+p.y*1.6+seed+p.x);
    p.z+=uv.y*.19*cos(tm*1.1+p.x);
  }else if(kind>3.9&&kind<4.1){
    p.z+=.18*sin(p.x*5.+tm*7.+seed)*p.x;
  }else if(kind>4.9&&kind<5.1){
    p.xz*=1.+sin(tm*2.5+seed+p.y*1.56)*.09;
    p.x+=max(0.,-p.y)*sin(3.*p.y+tm*2.+seed)*.093;
  }
  N=normalize(mat3(M)*n);id=kind;
  pos=(M*vec4(p,1.)).xyz;col=color;st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);
}`,Lb=tg+`
varying vec3 pos,N,col;
varying float id;
varying vec2 st;
void main(){
  vec3 n=normalize(N);
  vec3 delta=pos-cameraPosition;
  float dist=length(delta);
  vec3 dir=normalize(delta);
  if(dot(n,dir)>0.)n=-n;
  vec3 L=normalize(vec3(-.43,.85,.29));
  float sun=clamp(dot(n,L),0.,1.);
  float rim=pow(1.-abs(dot(n,dir)),3.);
  float net=lightNet((pos.xz+pos.y*vec2(.47,-.29))*.088);
  float caustic=net*net+net*.36;
  float zone=.44+.56*smoothstep(-.64,.61,sin(pos.x*.41+pos.z*.22+pos.y*.27)+.37*cos(.5*pos.z));
  vec3 c=col*mix(vec3(.23,.37,.63),vec3(1.05,1.045,1.10),.24+sun*.72);
  c*=mix(.6,1.1,zone)*mix(vec3(1.),vec3(.61,.5,.98),dusk);
  c+=vec3(.28,.43,.43)*caustic*sun*zone*(1.-dusk*.68);
  c+=vec3(.035,.14,.19)*rim;
  if(id<.5){
    float ripple=sin(pos.z*7.+sin(pos.x*1.25+sin(pos.z*.75))*1.4+pos.x*1.47)*.028;
    c+=ripple*zone;
    c=mix(c,c*vec3(.45,.73,.91)+vec3(.015,.09,.14),.72);
  }else if(id>2.95&&id<3.05){
    c+=col*.24+vec3(.032,.008,.0)+.15*caustic;
  }else if(id>3.95&&id<4.05){
    c+=col*.23;
  }else if(id>4.9&&id<5.1){
    c=col*(.62+.21*sin(tm*3.+pos.y))+.53*rim+vec3(.066,.165,.29);
    c+=pow(.5+.5*sin(st.x*87.96),13.)*.22;
  }else if(id>5.9&&id<6.1){
    c=col*(.88+.12*sin(pos.z+tm*3.));
  }else if(id>6.9&&id<7.1){
    c=col*(.6+.57*sun)+pow(max(dot(n,normalize(L-dir)),0.),24.)*.6+.15*rim;
  }else if(id>7.9&&id<8.1){
    c=col*(.68+.37*sun)+vec3(.73,.15,.06)*rim;
  }else if(id>8.9){
    c=col*(.75+sun*.42)+pow(max(0.,dot(n,normalize(L-dir))),16.)*.73+.38*rim;
  }
  vec3 fog=water(dir);
  float density=smoothstep(1.,110.,dist);
  float f=1.-exp(-.021*max(0.,dist-6.)*(1.+dusk*.18));
  float t=clamp(.7*f+.74*density,0.,1.);
  if(id>4.9)t*=.44+.56*smoothstep(30.,105.,dist);
  c=mix(c,fog,t);
  c+=vec3(.47,.79,.85)*shafts(dir)*.19*smoothstep(6.,27.,dist);
  gl_FragColor=vec4(c,1.);
}`;function ng(s){let e={tm:{value:0},tile:{value:Ib()},dusk:{value:0},temple:{value:0}},t=ll(Pb,Lb,e),n=new Ct({uniforms:e,depthWrite:!1,side:nn,vertexShader:`varying vec3 d;
    void main(){
      d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:tg+`
    varying vec3 d;
    void main(){
      vec3 dir=normalize(d);
      vec3 c=water(dir);
      if(dir.y>.01){
        vec2 uv=dir.xz/(.05+dir.y)*.7;
        float n=lightNet(uv+.052*vec2(sin(uv.y*27.+tm),sin(uv.x*23.-tm*.6)));
        float s=lightNet(uv*.44);
        vec3 surf=mix(vec3(.01,.47,.74),vec3(.095,.11,.4),dusk);
        surf=mix(surf,vec3(.12,.71,.69),temple);
        surf+=mix(vec3(.91,.73,.48),vec3(.185,.19,.38),dusk)*(s+n*1.12+.14);
        surf+=pow(max(0.,dot(dir,normalize(vec3(-.38,.42,-1.)))),19.)*(.42-.32*dusk);
        c=mix(c,surf,smoothstep(.07,.44,dir.y));
      }
      gl_FragColor=vec4(c,1.);
    }`}),i=new lt(new ur(158,40,24),n);return i.frustumCulled=!1,i.renderOrder=-5,s.add(i),{uniforms:e,mat:t}}function zd(s){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64),i=s==="bubble"?[[0,.04],[.64,.09],[.83,.36],[.9,.74],[.94,.08],[1,0]]:[[0,1],[.14,.61],[.38,.25],[.67,.067],[1,0]];for(let[r,o]of i)n.addColorStop(r,"rgba(255,255,255,"+o+")");return t.fillStyle=n,t.fillRect(0,0,128,128),s==="bubble"&&(t.lineWidth=7,t.lineCap="round",t.strokeStyle="white",t.beginPath(),t.arc(64,64,43,3.84,4.6),t.stroke()),new Ji(e)}var nt=Math.sin,mt=Math.cos,on=Math.PI;function og(s,e){return Cn(e)-5.88+nt(e*.31+s*.54)*.32+mt(.6*s-e*.18)*.36+mt(s*.19+e*.12)*.41+Ft(5,13,Math.abs(s))*(2.85+nt(s*.32+e*.58)*1.12)+Ft(18,40,Math.abs(s))*5}function Db(s){let e=new jt;return e.grid(70,40,(t,n)=>{let i=(t-.5)*64,r=s+n*30,o=Ft(4,13,Math.abs(i)+1.56*mt(i*1.3+r*.78)),a=ti(5160139,11725016,.5+.5*nt(i*.52+r*.25));return a=ti(a,1666965,o*.86),[Ot(r)+i,og(i,r),-r,a]}),e.geo()}function Vd(s,e,t,n,i,r,o,a,l=1328234,c=9,u=6){let h=a()*133,f=a()-.5;s.grid(c,u,(d,g,x,m)=>{let p=pt*d+m%2*.22,S=(g-.5)*on,y=Math.pow(Math.max(.001,mt(S)),.49)*(1+.1*nt(3*p+g*6+h)+.058*mt(5*p+m*.66+h)),_=Math.sign(S)*Math.abs(nt(S))**.72+.12*f*mt(p)+.043*mt(p*4+h),w=ti(l,3181983,Ft(.6,1,g)*.87);return w=Ir(w,(.68+.32*g)*(.91+.09*nt(p*3+h))),[e+i*y*mt(p),t+r*_,n-o*y*nt(p),w]},1)}function Hd(s,e,t,n,i,r,o){let a=(e()-.5)*1.1,l=e()*5;for(let c=0;c<7;c++){let u=c*2.41,h=mt(u),f=nt(u),d=r*(.41+.63*e()),g=.16+.4*e();s.grid(2,7,(x,m)=>{let p=(x-.5)*nt(on*m**.68)**.72*d*.216,S=m*g*d+nt(m*7+l+c)*d*.08*m+a*m;return[t+h*S+p*f,n+m*d,i+f*S-h*p+.19*Math.abs(p),Ir(ti(407129,o,m**.66),x===.5?1.15:.91)]},2)}}function Kh(s,e,t,n,i,r,o,a=3){let l=e()*on,c=mt(l),u=nt(l);function h(f,d,g,x,m){let p=Math.sin(d)*g,S=Math.cos(d)*g,y=[f[0]+p*c+(e()-.5)*g*.27,f[1]+S,f[2]+u*p+(e()-.5)*g*.48],_=[Tt(f[0],y[0],.55)+.1*g,f[1]+S*.44-.01,Tt(f[2],y[2],.51)],w=ti(o,16769967,m===0?.52:m===1?.16:0);s.tube([f,_,y],[x*1.05,x*.87,x*(m===0?.33:.76)],(E,v)=>Ir(ti(o,w,v),1.03-m*.082),3,5,2),m?(h(y,d*.55+.21+e()*.69,g*(.63+e()*.26),x*.66,m-1),h(y,d*.5-.22-e()*.66,g*(.61+e()*.28),x*.71,m-1),m===2&&h(_,d-.77,g*.8,x*.52,m-1)):s.oval(...y,x*.51,x*.52,x*.51,w,3,5,3)}for(let f=0;f<3;f++)h([t,n,i],(f-1)*.89,r*.45*(e()*.26+.72),r*.037,a)}function Gd(s,e,t,n,i,r,o){let a=o()*6;s.grid(17,4,(l,c)=>{let u=l*pt,h=i*c*(1+.12*nt(a+u*5)+.09*nt(u*4-a)),f=i*(c**3*.16+.05*nt(u*5+a)*c+.075*mt(u*2+a)*c);return[e+h*mt(u),t+f,n-h*nt(u)*.81,ti(Ir(r,.55+c*.65),16768688,Ft(.8,1,c)*.65)]},3)}function Nb(s,e,t,n,i,r){for(let o=0;o<5;o++){let a=o*2.39,l=e+.46*i*mt(a),c=n+.4*i*nt(a),u=(.12+r()*.11)*i,h=(r()*.71+.43)*i,f=[[.48,-.13],[.85,.56],[1.04,1],[.74,.99],[.56,.4]];s.grid(9,4,(d,g,x,m)=>{let[p,S]=f[m];return[l+mt(a)*S*.15*i+u*p*mt(pt*d),t+h*S,c+nt(a)*S*.14*i-u*p*nt(pt*d),[10036561,16609868,16759892,16777108,7741779][m]]},3)}}function Ub(s){let e=Rn(s+817),t=new jt,n=[16726893,16736334,16738640,16728222,12730355,16068201,16746034,16757795][s%8];Vd(t,0,-1.1,0,2.4,1.8,3.13,e,1460344);for(let i=0;i<5;i++){let r=e()*3.2-1.6,o=-2.34+i*1.18,a=e()*.62-.41;Vd(t,r,a-.71,o,.75+e(),1.16,.88+e(),e),i%2===0?Hd(t,e,r,a+.14,o,1.6+e()*1.83,s%2?2419644:835010):i===1?Nb(t,r,a+.29,o,1.15,e):Kh(t,e,r,a+.14,o,1.75+e()*1.53,n,2)}Kh(t,e,-.3,.4,.49,2.1+e()*2.1,n);for(let i=0;i<8;i++){let r=i%2===0?1:-1;Gd(t,r*(.97+e()*.94),-.2+e()*.58,(e()-.5)*4.36,.44+e()*.96,i%3?n:16747845,e)}for(let i=0;i<4;i++)Hd(t,e,(i-1.5)*1.39,-.17,2.03,1.54+e()*1.93,i%2?9891169:1952411);return t.geo()}function Fb(s){let e=Rn(s+8130),t=new jt;for(let n=0;n<7;n++){let i=(e()-.5)*6.3,r=(e()-.5)*11,o=2.4+e()*5.2;Vd(t,i,o*.22-3,r,2.35+e()*2.73,o,3.3+e()*2.36,e,866658),n%2===0&&Kh(t,e,i,o*1.22-3,r,2.18,s%2?16728442:11827711,2);for(let a=0;a<3;a++)Gd(t,i+(a%2?1:-1)*2.73,o*.42-1.2+a*.66,r+(e()-.5)*3.1,1.12+e()*.62,a%2?15879008:13580156,e)}return t.geo()}function Jh(s,e,t,n,i,r){let o=11848124,a=[[0,1.48],[.08,1.41],[.1,1.1],[.14,1.12],[.17,.89],[.83,.86],[.86,1.06],[.87,1.21],[.9,1.14],[.944,1.48],[1,1.48]];s.grid(32,a.length-1,(l,c,u,h)=>{let[f,d]=a[h],g=pt*l;return(h===4||h===5)&&(d*=u%2?.925:1),[e+r*d*mt(g),t+f*i,n-r*d*nt(g),h===7||h===2?14855512:Ir(o,.65+c*.38-u%2*.087)]},1),s.oval(e,t+i,n,r*1.56,.18,r*1.56,o,1)}function ig(s=!1){let e=new jt,t=Rn(770);for(let n of[-1,1]){Jh(e,n*9.85,-8,0,11.1,1.27),Jh(e,n*12,-8,-.61,9,.75);for(let i=0;i<4;i++)Hd(e,t,n*(9.14+t()*1.61),3,0,1.24+t()*1.58,1356179);Kh(e,t,n*10.64,2.92,.5,3.23,16732272,2);for(let i=0;i<3;i++)Gd(e,n*9.61,1.64-i*.82,1.22,.76+i*.19,15952994,t);e.oval(n*9.85,.39,1.16,.36,1.17,.31,5373941,6,6,4)}for(let n=0;n<21;n++){let i=(n+.024)*on/21,r=(n+.976)*on/21,o=t(),a=[[0,-.86],[1,-.86],[1,.86],[.86,.96],[.15,.96],[0,.86],[0,-.86]];e.grid(4,6,(l,c,u,h)=>{let f=Tt(i,r,l),[d,g]=a[h],x=8.88+d*1.9+o*.06;return[x*mt(f),2.93+x*nt(f)*.78,g,h===2||h===5?15714168:Ir(12836825,.85+o*.21)]},1);for(let l of[i,r])e.grid(2,1,(c,u)=>[(8.94+c*1.76)*mt(l),2.93+(8.94+c*1.76)*nt(l)*.78,-.87+1.74*u,5739676],1)}e.oval(0,10.45,1.06,.84,1.18,.31,16762458,7,8,4),e.oval(0,10.45,1.31,.56,.91,.24,6422526,6,8,4);for(let n=0;n<2;n++)e.grid(64,1,(i,r)=>{let o=on*i,a=8.85+n*.51;return[a*mt(o),2.92+a*.78*nt(o)+r*.08,1.01,s?16767584:7143416]},6);if(s)for(let n=0;n<3;n++)for(let i=0;i<32;i++)e.grid(1,1,(r,o)=>[(r+i-16)*.57,5.1+(n+o)*.57+.68*mt(on*(i+r)/16),.15,(i+n)%2?1192532:16770432],6);return e.geo()}function Ob(){let s=new jt,e=[[2.96,-7,480631],[2.96,-.66,1274250],[2.54,-.39,16430406],[2.41,-.24,16768913],[2.15,.05,878200],[1.77,1.21,1676445],[2.33,1.41,16758871],[2.19,1.66,16768674],[.66,2.27,940401],[.48,2.51,16172921],[0,2.7,16772004]];s.grid(8,e.length-1,(t,n,i,r)=>{let[o,a,l]=e[r],c=pt*t+pt/16;return[mt(c)*o,a,-nt(c)*o,l]},7),s.ring(0,5.48,0,2.78,.139,15645290,7),s.ring(0,5.48,.03,2.39,.039,16772507,6);for(let t=0;t<12;t++){let n=t*pt/12;s.oval(2.77*mt(n),5.48+2.77*nt(n),0,.155,.155,.19,16774331,6,6,4)}s.grid(8,8,(t,n)=>[Math.cos(t*pt)*Math.sin(n*on)**1.6*.89,3.46+n*4.28,-Math.sin(t*pt)*Math.sin(n*on)**1.6*.89,al([16741698,16760132,16772243,16770706],n)],7),s.grid(6,4,(t,n)=>[mt(t*pt)*nt(n*on)*.47,4.24+n*2.73,.81-nt(t*pt)*nt(n*on)*.31,16580543],6);for(let t of[-1,1])Jh(s,3.45*t,-7,-.38,10.77,.65),s.grid(6,4,(n,i)=>[3.45*t+mt(n*pt)*nt(i*on)*.62,3.8+i*2.71,-.38-nt(n*pt)*nt(i*on)*.62,16764509],7);return s.geo()}function sg(s){let e=new jt,t=s?6541311:15827199;e.grid(42,16,(n,i)=>{let r=pt*n,o=i*on*.55,a=nt(o)*(1+.044*mt(8*r));return[a*mt(r),mt(o)*.88+.071*mt(r*8)*i,a*nt(r),ti(t,16768511,.27+.25*mt(r*14)+.36*Ft(.8,1,i))]},5);for(let n=0;n<10;n++){let i=n*.2*on,r=1.5+.7*mt(n*3.86);e.grid(4,13,(o,a)=>{let l=.57+.07*nt(7*a);return[mt(i)*l+.11*mt(i+a*7)+(o-.5)*.113*(1-a*a),-.04-r*a,nt(i)*l+.09*nt(i+a*8),ti(16772607,t,a)]},5)}return e.geo()}function rg(s){let e=new jt,t=s?16755753:5696767;e.oval(0,0,0,.55,.206,.106,(n,i)=>ti(t,16775636,.31+.25*nt(n*18)),4,10,6),e.grid(3,3,(n,i)=>[.42+.42*n-.11*nt(i*on),(.035+.59*n)*(i-.5),0,t],4);for(let n of[-1,1])e.oval(-.313,.043,n*.086,.031,.034,.016,1323861,4,6,4),e.grid(3,3,(i,r)=>[.075+.24*i-.11*r,i*.32*r*n,.014,t],4);return e.geo()}function ag(s,e){let t=Rn(2129),n=[],i=[],r=[];function o(x,m,p,S,y=1,_=1,w=1,E=0){let v=new lt(x,e);return v.position.set(Ot(m)+p,Cn(m)+S,-m),v.scale.set(_*y,w*y,y),v.rotation.y=E,v.visible=!1,s.add(v),n.push([v,m]),v}let a=Array.from({length:8},(x,m)=>Ub(m)),l=Array.from({length:5},(x,m)=>Fb(m)),c=ig(),u=[sg(0),sg(1)],h=[rg(0),rg(1)],f=new jt;Jh(f,0,-7,0,16,1.18);let d=f.geo();for(let x=-30;x<fi+150;x+=30){o(Db(x),x+15,0,0).position.set(0,0,0);for(let p of[-1,1]){let S=t()*.58+.72,y=o(l[Math.floor(t()*5)],x+10,(23+t()*3)*p,-3,1.39,S,1.1+t()*1.35,t()*.9);o(l[Math.floor(t()*5)],x+23,(33+t()*5)*p,-5,2.23,.79,1+t()*1.77);for(let _=0;_<4;_++){let w=x+7.5*_+t()*2.6,E=p*(10.38+t()*2.26),v=Math.max(-4.7,og(E,w)-Cn(w))+t()*.64;o(a[Math.floor(t()*8)],w,E,v,1+t()*.43,.96,.91+t()*.48,t()*1.4-.7)}if(x>1160||t()<.27){let _=o(d,x+16,p*(11.6+t()*6),-t()*5+.73,1,1,.7+t()*.95);_.rotation.z=(t()-.5)*.34}if(x>520&&x<1210||t()<.072)for(let _=0;_<3;_++){let w=x+t()*25,E=(10.74+t()*4.7)*p,v=t()*8+2.1,A=o(u[_%2],w,E,v,.7+t()*1.84);r.push([A,A.position.y,w])}}if(t()<.84){let p=x+19,S=t()>.5?1:-1,y=new rr(h[t()>.5?1:0],e,14),_=new wt;for(let w=0;w<y.count;w++)_.position.set(t()*5,t()*3,t()*4),_.scale.setScalar(.41+t()*.51),_.updateMatrix(),y.setMatrixAt(w,_.matrix);y.rotation.y=S>0?0:on,y.position.set(Ot(p)+9*S,Cn(p)+t()*6+1.4,-p),s.add(y),i.push([y,p,S])}}for(let x of[69,297,565,885,1180,1260,1430,1546,1668])o(c,x,0,0,1,1,1,-Math.atan((Ot(x+2)-Ot(x-2))/4));let g=Ob();for(let x of[1219,1300,1389,1490,1598,1716,1765,1822])for(let m of[-1,1]){let p=-Math.atan((Ot(x+4)-Ot(x-4))*.125);o(g,x,m*15.5,0,1.13,1,1.2,p-m*.57)}return o(ig(!0),fi,0,0),function(m,p){for(let[S,y]of n)S.visible=y>m-32&&y<m+129;for(let[S,y,_]of r)S.visible&&(S.position.y=y+.73*nt(p*1.26+_));for(let[S,y,_]of i)S.visible=y>m-15&&y<m+112,S.visible&&(S.position.x=Ot(y)+(14-(p*2.2+y*.31)%28)*_)}}var ls=Math.PI,st=Math.sin,an=Math.cos;function Bb(){let s=document.createElement("canvas");s.width=s.height=512;let e=s.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,256);for(let[n,i]of[[0,0],[.36,.035],[.55,.15],[.63,.38],[.66,.85],[.682,.91],[.704,.48],[.76,.18],[.9,.014],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+i+")");return e.fillStyle=t,e.fillRect(0,0,512,512),new Ji(s)}function kb(s,e,t){let n=new jt,i=16759864,r=3735538;n.ring(0,0,0,2.11,.072,14417914,6,72),n.ring(0,0,0,2.25,.049,r,6,72);for(let _=0;_<8;_++){let w=_*pt/8;n.ring(0,0,0,2.31,.07,_%2?3788778:i,7,12,6,.48,w-.24),n.ring(0,0,0,1.98,.021,r,6,12,6,.35,w+.24);let E=an(w)*2.25,v=st(w)*2.25;n.grid(4,4,(A,M)=>{let b=.23*st(M*ls)*an(A*pt),I=.39*(M*2-1);return[E+I*an(w)-b*st(w),v+I*st(w)+b*an(w),.08+.21*st(A*pt)*st(M*ls),_%2?r:i]},_%2?6:7)}let a=n.geo();n=new jt,n.oval(0,0,0,.255,.255,.255,(_,w)=>al([16745768,16768583,16776878,16777202],w),9,22,14),n.ring(0,0,0,.324,.016,16768868,6,32,5);for(let _=0;_<4;_++){let w=_*ls/2;n.grid(4,2,(E,v)=>{let A=st(ls*v)*.046*an(pt*E),M=.22+v*.27;return[an(w)*M-A*st(w),st(w)*M+A*an(w),0,16774811]},6)}let l=n.geo();n=new jt,n.oval(0,0,0,.82,.82,.82,5247029,8,24,14),n.ring(0,0,0,.806,.048,16721717,6);for(let _=0;_<27;_++){let w=1-2*(_+.5)/27,E=Math.sqrt(1-w*w),v=_*2.399,A=gi(E*an(v),w,E*st(v));n.tube([A.clone().multiplyScalar(.72).toArray(),A.clone().multiplyScalar(1.01).toArray(),A.clone().multiplyScalar(1.38).toArray()],[.204,.137,.009],(M,b)=>al([9638215,16730186,16759656],b),8,7,4),n.oval(A.x*.812,A.y*.812,A.z*.812,.2,.19,.19,15148360,8,7,4)}let c=n.geo();n=new jt;for(let _=-4;_<=4;_++){let w=_*.318;n.oval(.33*st(w),-.25+.35*an(w),0,.187,.188,.115,_%2?16735643:16761551,9,12,8),n.tube([[0,-.31,0],[.155*st(w),-.25+.16*an(w),0],[.33*st(w),-.25+.35*an(w),0]],[.046,.094,.139],_%2?16739753:16767206,9,9,6)}n.oval(0,-.283,.08,.136,.118,.118,16775648,9);let u={shell:[n.geo(),t,16728734,2.77],pearl:[l,t,16760119,2.07],mine:[c,t,16718118,4.4],ring:[a,Bb(),1243886,6.43]},h={shell:[],pearl:[],mine:[],ring:[]},f={shell:0,pearl:0,mine:0,ring:0},d=new Ci(1,1),g=new jt;for(let _=0;_<4;_++){let w=_*pt/4;g.ring(0,0,0,Fh,.038,16765792,6,16,5,1.05,w-.525)}let x=g.geo(),m=new lt(new Ta(.145),new qt({color:16777215,depthWrite:!1})),p=new Zi(new Ei({map:t,opacity:.88,depthWrite:!1,blending:ci}));p.scale.setScalar(.92),m.add(p),s.add(m);let S=e.clone();S.uniforms={...e.uniforms,fade:{value:0}},S.transparent=!0,S.depthWrite=!1,S.fragmentShader=`uniform float fade;
`+e.fragmentShader.replace("vec4(c,1.)","vec4(c,fade)");function y(_){let[w,E,v,A]=u[_],M=new lt(w,e),b={map:E,color:v,depthWrite:!1,transparent:!0,blending:ci},I=_==="ring"?new lt(d,new qt({...b,side:Et})):new Zi(new Ei(b));if(_==="ring"){let U=new lt(x,new qt({color:16768882,transparent:!0,depthWrite:!1,side:Et}));U.position.z=.04,M.add(U)}s.add(M,I),I.scale.set(A,A,1);let P={body:M,halo:I};return h[_].push(P),P}return function(w,E,v,A){let{x:M,y:b,taken:I,course:P,cursor:U}=A,z=P.items;m.visible=!1,f.shell=f.pearl=f.mine=f.ring=0;let F=U;for(;F>0&&z[F-1].d>w-7.4;)F--;for(let O=F;v&&O<z.length;O++){let V=z[O],G=V.d-w;if(G>=112)break;let $=V.kind==="ring"&&O<U;if(O<U&&!$)continue;let{body:Q,halo:oe}=h[V.kind][f[V.kind]++]??y(V.kind);Q.visible=oe.visible=!0,Q.position.set(Ot(V.d)+V.x,Cn(V.d)+V.y,-V.d),oe.position.copy(Q.position),oe.position.z+=V.kind==="pearl"?.21:.06;let Ee=(1-Ft(37,83,G))*Ft(-.75,.8,G);if(V.kind==="pearl")Q.position.y=oe.position.y=Cn(V.d)+V.y+.07*st(E*2.2+V.d),oe.material.opacity=Ee*(.93+.08*st(E*6+V.d)),Q.rotation.z=E*.64;else if(V.kind==="shell")Q.rotation.y=.42*st(E*2.4),Q.rotation.z=.14*st(E*2.9),oe.material.opacity=Ee*(.89+.1*st(E*3));else if(V.kind==="mine")Q.rotation.set(.4*E,.8*E,-.34*E),oe.material.opacity=Ee*(.71+.18*st(E*4.8));else{Q.rotation.z=E*.33,Q.material=$?S:e;let Ve=Q.children[0];Ve.visible=P.timed&&!$&&G<60;let Je=I.has(V)?1:0;if($){let Be=dt((.4-G)/7.8);S.uniforms.fade.value=(1-Be)**2*.82,Q.scale.setScalar(1+Be*.4*Je),oe.scale.setScalar(6.43*(1+Be*.4*Je)),oe.material.opacity=S.uniforms.fade.value*(1+Je*.63)}else{Q.scale.setScalar(1),oe.scale.setScalar(6.43);let Be=Math.hypot(M-V.x,b-V.y),j=G<38&&Be<jf,ne=j&&P.timed&&Be<Fh;if(Ve.visible&&(Ve.material.opacity=(ne?1:.79)*(1-Ft(40,60,G)),Ve.material.color.set(ne?16774573:16758331),G<36)){let me=Math.min(1,2.52/Math.max(.01,Be));m.visible=!0,m.position.set(Q.position.x+(M-V.x)*me,Q.position.y+(b-V.y)*me,-V.d+.2),p.material.color.set(ne?16764466:6224639),m.rotation.y=E*2.8}oe.material.color.set(ne?16760900:j?5963474:1243886),oe.material.opacity=Ee*((j?1.33:.78)+.13*st(E*2.1))}}}for(let O in h)for(let V=f[O];V<h[O].length;V++){let G=h[O][V];G.body.visible=G.halo.visible=!1}}}function zb(s,e){let t=1690,n=new ft,i=[],r=[],o=[],a=Rn(323);for(let h=0;h<t;h++)i.push(a()*72-36,a()*31-12,-a()*80),r.push(.42+a()*.58,.74+a()*.26,1),o.push(.03+a()**4*.19);n.setAttribute("position",new Xe(i,3)),n.setAttribute("color",new Xe(r,3)),n.setAttribute("size",new Xe(o,1));let l={time:{value:0},dist:{value:0},px:{value:800},bubble:{value:e},center:{value:gi(0,0,0)}},c=ll(`attribute float size;
    uniform float time,dist,px;uniform vec3 center;
    varying float alpha,ty;varying vec3 col;
    void main(){
      float z=mod(position.z+dist+3.,80.)-77.;
      vec3 p=vec3(position.x+sin(position.y+time*.58),mod(position.y+time*.31+11.,31.)-11.,z)+center;
      vec4 v=modelViewMatrix*vec4(p,1.);
      alpha=smoothstep(.9,6.,-v.z)*(1.-smoothstep(21.,68.,-v.z))*(.62+.13*sin(time+position.z));
      ty=step(.13,size);col=color;
      gl_PointSize=clamp(px*size/max(-v.z,.3),1.2,48.);
      gl_Position=projectionMatrix*v;
    }`,`uniform sampler2D bubble;varying float alpha,ty;varying vec3 col;
    void main(){
      float a=mix(1.-smoothstep(.02,.48,length(gl_PointCoord-.5)),texture2D(bubble,gl_PointCoord).a,ty);
      gl_FragColor=vec4(col,a*alpha);
    }`,l,{transparent:!0,depthWrite:!1,blending:ci}),u=new Ki(n,c);return u.frustumCulled=!1,s.add(u),(h,f,d)=>{l.time.value=f,l.dist.value=h,l.px.value=d,l.center.value.set(Ot(h),Cn(h),-h)}}function Vb(s,e,t){let n=Rn(2794),i=new Ei({map:e,transparent:!0,depthWrite:!1,blending:ci}),r=Array.from({length:155},()=>{let g=new Zi(i.clone());return g.visible=!1,s.add(g),g}),o=0,a=0;function l(g,x,m,p,S,y,_,w=!1){let E=r[o++%r.length];E.visible=!0,E.position.set(g,x,m),E.material.color.set(p),E.material.map=w?t:e,E.userData={size:S,life:y,start:y,x:(n()-.5)*_*2,y:(n()-.43)*_*2,z:(n()-.5)*_}}function c(g,x){if(!g)return;let m=g.kind==="shell"?16749773:g.kind==="pearl"?16764741:x?16768853:g.kind==="ring"?4128767:16729122;for(let p=0;p<(g.kind==="pearl"?22:36);p++){let S=pt*p/36,y=g.kind==="ring"?1.86:0;l(Ot(g.d)+g.x+y*an(S),Cn(g.d)+g.y+y*st(S),-g.d,m,.26+n()*.43,.31+n()*.33,4.6)}}let u=[[],[]],h=[];for(let g=0;g<2;g++){let x=new jt;x.grid(1,20,()=>[0,0,0,16777215]);let m=ll(`varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec2 st;uniform vec3 hue;uniform float power;
       void main(){gl_FragColor=vec4(hue,(.19+.64*power)*pow(1.-st.y,1.65)*(1.-.79*st.x));}`,{hue:{value:gi()},power:{value:0}},{transparent:!0,depthWrite:!1,blending:ci}),p=new lt(x.geo(),m);p.frustumCulled=!1,s.add(p),h.push(p)}let f=-1;function d(g,x,m,p,S,y){if(!y||m.d<f){u=[[],[]];for(let w of r)w.visible=!1}f=m.d;let _=x.position.z;for(let w=0;w<2;w++){let E=h[w],v=w?1:-1,A=u[w];if(E.visible=y&&m.d>2,!y)continue;let M=x.localToWorld(gi(v*.91,-.1,.34));g>0&&(A.length>0&&A[0].distanceTo(M)<.13?A[0]=M:A.unshift(M),A.length>21&&A.pop());let b=E.geometry.attributes.position;E.material.uniforms.hue.value.fromArray(Fo(Oi[S].gems)),E.material.uniforms.power.value=p;for(let I=0;I<=20;I++){let P=A[Math.min(I,A.length-1)]||M;b.setXYZ(I*2,P.x,P.y,P.z),b.setXYZ(I*2+1,P.x+v*(.065+p*.18)*(1+I*.073),P.y+.012,P.z+.09)}b.needsUpdate=!0}if(y)for(a+=g*(66+p*101);a>=1;){a--;let w=n()<.5?1:-1,E=x.localToWorld(gi(w*(.65+n()*.51),-.34+n()*.58,.31+n()*1.29)),v=n()>.55;l(E.x,E.y,E.z,v?13957887:Oi[S].gems,(.057+.16*n())*(v?1:1.73),.37+n()*.16,1.14,v)}for(let w of r)if(w.visible){let E=w.userData;if(E.life-=g,E.life<0||w.position.z-_>7.1){w.visible=!1;continue}w.position.x+=E.x*g,w.position.y+=E.y*g,w.position.z+=E.z*g,w.material.opacity=.93*E.life/E.start,w.scale.setScalar(E.size*(1.05-.39*E.life/E.start))}}return{burst:c,draw:d}}var jh=class{constructor(e){this.renderer=new Rh({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ut,this.scene=new ys,this.camera=new zt(57,1,.12,200);let{uniforms:t,mat:n}=ng(this.scene);this.u=t;let i=zd(),r=zd("bubble");this.reef=ag(this.scene,n),this.objects=kb(this.scene,n,i),this.motes=zb(this.scene,r),this.fx=Vb(this.scene,i,r),this.hero=new Er,this.echo=new Er(!0),this.scene.add(this.hero.mesh,this.echo.mesh),this.t=0,this.phase=0,this.spin=0,this.quality=1,this.reset(),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight;let e=Math.min(devicePixelRatio,1.72,Math.sqrt(24e5/(this.w*this.h)))*this.quality;this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.ratio=e}reset(){this.bank=0,this.pitch=0,this.pow=0,this.camx=0,this.camy=0}dress(e,t,n){this.skin=e,this.hero.dress(e,t,n),this.echo.dress(e,t,n)}render(e,t,n,i,r){let o=n==="home",a=n==="style"||o,l=n==="count",c=n==="over",u=a?9:e.d,h=a?0:e.x,f=a?0:e.y,d=Ot(u),g=Cn(u),x=!a&&!l&&!c,m=this.camera;this.t+=t;let p=this.t,S=P=>1-Math.exp(-t*P);this.pow=Tt(this.pow,x?e.surge?1:e.jet?.62:0:0,S(5)),this.bank=Tt(this.bank,x?dt(e.vx/9,-1,1):0,S(9)),this.pitch=Tt(this.pitch,x?e.vy/6:0,S(8)),this.phase+=t*(x?4.43+e.speed*.093:2.17);let y=this.pow,_=this.bank,w=a?0:dt((e.hit-1.12)/.38);this.u.tm.value=p,this.u.dusk.value=Ft(435,647,u)*(1-Ft(1090,1255,u)),this.u.temple.value=Ft(1080,1370,u),this.reef(u,p),this.objects(u,p,!a,e),this.motes(u,p,this.h*this.ratio);let E=this.hero.mesh;E.position.set(d+h,g+f+.089*st(this.phase-.6),-u),E.rotation.order="YXZ";let v=(Ot(u+5)-Ot(u-5))*.1,A=(Cn(u+5)-Cn(u-5))*.1;E.rotation.set(this.pitch*.24+A*.42,-v*.58-_*(e.drift?.58:.28),-_*(e.drift?.88:.54)-.06*st(this.phase*.62),"YXZ"),a&&E.rotation.set(-.12,.12+.15*st(p*.51),-.22+.07*st(p*.72),"YXZ"),o&&E.rotation.set(-.335,-.58+.03*st(p*.51),-.12+.046*st(p*.72),"YXZ"),this.hero.pose(p,this.phase,_,y,w);let M=m.aspect,b=M<=1;if(m.clearViewOffset(),o){let P=-.52+.052*st(p*.43),U=3.44,z=(F,O,V)=>E.localToWorld(gi(F,O,V));m.position.copy(z(U*st(P),1.29,-.98-U*an(P))),m.fov=b?Math.max(48,2*Math.atan(.34/M)*180/ls):Math.max(33,2*Math.atan(.426/M)*180/ls),m.lookAt(z(0,.57,-.98)),m.rotateZ(-.29),m.setViewOffset(this.w,this.h,b?this.w*.065:-this.w*.075,b?this.h*.216:-this.h*.068,this.w,this.h)}else if(a&&this.fitting){this.hero.fit(p),E.rotation.set(0,0,0,"YXZ");let P=this.angle==="closer",U=this.angle==="figure",z=this.fitTurn+(P?-.044:-.214+.033*st(.94*p)),F=U?8.7:4.92,O=($,Q,oe)=>E.localToWorld(gi($,Q,oe)),V=P?b?1.005:.965:U?-1.15:.41,G=P?b?Math.max(2.99,1.09/M):Math.max(1.31,1.73/M):U?b?14.7:7.05:b?Math.max(4.78,2.07/M):Math.max(2.35,2.64/M);m.position.copy(O(F*st(z),V+(P?.11:U?.32:.35),-F*an(z))),m.fov=360*Math.atan(.5*G/F)/ls,m.lookAt(O(0,V,0)),m.setViewOffset(this.w,this.h,b?0:-.167*this.w,b?this.h*.224:(U?.032:-.024)*this.h,this.w,this.h)}else if(a){let P=this.spin+.11*st(p*.36);m.position.set(d-5.37*an(P)+1.78*st(P),g+4.38+.46*st(p*.65),-u+.79+1.78*an(P)+5.37*st(P)),m.fov=b?Math.max(48,2*Math.atan(.435/M)*180/ls):Math.max(36,2*Math.atan(.89/M)*180/ls),m.lookAt(d,g+.23,-u+1.03),m.rotateZ(.325),m.setViewOffset(this.w,this.h,b?0:-this.w*.139,b?this.h*.136:0,this.w,this.h)}else{let P=l?Ft(.08,2.94,r):0,U=b?Math.min(3,.9/M):0;this.camx=Tt(this.camx,h,S(13)),this.camy=Tt(this.camy,f,S(13));let z=w*.13*st(61*p),F=8.94+y*.35+U+P*1.6,O=dt((Ot(u+15)-Ot(u-4))/19,-.5,.5);m.position.set(d-O*F*.76+this.camx*.87+P*3.22+z,g+3.69+this.camy*.83-A*2.4+P*.53+U*.28+w*.099*an(65*p),-u+F),m.lookAt(d+O*6.35+h*.78,g+.37+this.camy*.893+A*4.5+U*.18,-u-7.16),m.rotateZ(-_*.032+w*.015*st(p*50)),m.fov=56.8+y*8.7+U*2.9+P*2}m.updateProjectionMatrix(),this.fx.draw(t,E,e,y,this.skin,x);let I=this.echo.mesh;if(I.visible=!1,i&&x){let P=Oh(i,0,e.time);if(P){let U=P.d-u;if(U>-3.3&&U<70){let z=Math.hypot(U,P.x-h,P.y-f),F=Ft(1.18,4.4,z)*(1-Ft(37,67,U))*Ft(-3.3,0,U);I.visible=F>.01,I.visible&&(I.position.set(Ot(P.d)+P.x,Cn(P.d)+P.y,-P.d),I.rotation.y=-(Ot(P.d+5)-Ot(P.d-5))*.072,this.echo.pose(p,this.phase+.4,0,0),this.echo.uniform.opacity.value=F*.61)}}}this.renderer.render(this.scene,m)}};var $h=class{constructor(e){this.on=e,this.beat=0,this.next=0}unlock(){if(this.on)try{if(!this.ac){let e=this.ac=new(window.AudioContext||window.webkitAudioContext);this.main=e.createGain(),this.main.gain.value=.48,this.main.connect(e.destination);let t=e.createDelay(),n=e.createGain();this.verb=t,t.delayTime.value=.292,n.gain.value=.22,t.connect(n),n.connect(t),n.connect(this.main);let i=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=i.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=i,o.loop=!0,this.low=e.createBiquadFilter(),this.low.type="lowpass",this.low.Q.value=1.33,this.low.frequency.value=310,this.rush=e.createGain(),this.rush.gain.value=0,o.connect(this.low),this.low.connect(this.rush),this.rush.connect(this.main),o.start()}this.ac.state!=="running"&&this.ac.resume().catch(()=>{})}catch{this.on=!1}}toggle(){this.on=!this.on,this.on&&this.unlock(),this.ac&&this.main.gain.setTargetAtTime(this.on?.48:0,this.ac.currentTime,.028)}note(e,t,n,i="sine",r=0,o=0,a=.012){if(!this.on||!this.ac)return;let l=this.ac,c=l.currentTime+r,u=l.createOscillator(),h=l.createGain();u.type=i,u.frequency.value=e,o&&u.frequency.exponentialRampToValueAtTime(o,c+t),h.gain.setValueAtTime(1e-4,c),h.gain.exponentialRampToValueAtTime(n,c+a),h.gain.exponentialRampToValueAtTime(1e-4,c+t),u.connect(h),h.connect(this.main),h.connect(this.verb),u.start(c),u.stop(c+t+.02)}event(e,t=0){switch(e){case"ui":this.note(660,.17,.13),this.note(990,.22,.056,"sine",.04);break;case"pearl":{let n=[659,784,880,988,1175,1319][(t-1)%6];this.note(n,.32,.17),this.note(2*n,.18,.036);break}case"tick":this.note(554,.25,.18,"triangle");break;case"go":this.note(1108,.76,.17),this.note(1661,.61,.084);break;case"perfect":case"perfectDrift":this.note(220,.58,.13,"triangle",0,880),[659,988,1319,1568].forEach((n,i)=>this.note(n,.54,.13,"sine",i*.048));break;case"timeout":[494,392,294,220].forEach((n,i)=>this.note(n,.75,.16,"sine",i*.14));break;case"urgent":this.note(440,.14,.1,"triangle",0,330);break;case"ring":case"drift":case"boost":case"shield":{let n=e==="boost";this.note(138,n?1.31:.59,.17,"triangle",0,n?830:392),[440,659,880,n?1320:990].forEach((i,r)=>this.note(i,.39,.077,"sine",r*.058));break}case"hit":this.note(137,.47,.26,"sawtooth",0,38),this.note(68,.62,.31,"sine",.035,32);break;case"empty":this.note(244,.23,.09,"sine",0,160);break;case"ready":this.note(988,.37,.126),this.note(1319,.49,.13,"sine",.097);break;case"finish":[392,493.88,587.3,784,987.77,1174.6,1568].forEach((n,i)=>this.note(n,.96,.17,"sine",i*.119));break}}update(e,t,n){if(!this.ac||!this.on)return;let i=this.ac.currentTime;if(this.rush.gain.setTargetAtTime(e?.089+t*.0024:0,i,.22),this.low.frequency.setTargetAtTime(245+t*t*.85,i,.21),!e||i<this.next)return;this.next=Math.max(this.next,i-.03)+.219;let r=this.beat++,o=Math.floor(r/16)%4,a=r%16,c=[[146.83,220,293.66,329.63,440,587.33],[116.54,174.61,293.66,349.23,440,523.25],[130.81,196,261.63,329.63,392,523.25],[98,146.83,246.94,293.66,392,493.88]][(o+n)%4];a%4===0&&this.note(109,.23,n===1?.06:.14,"sine",0,43),(a===0||a===10)&&(this.note(c[0]/2,2.5,.14,"triangle",0,0,.15),[1,2,3].forEach((h,f)=>this.note(c[h],2.2,.029,"sine",f*.11,0,.29)));let u=[2,-1,3,4,1,-1,3,-1,4,5,-1,3,1,2,4,-1][a];u>0&&this.note(c[u]*(n===1?2:1),.78,.053,"sine",0,0,.027)}};var Oo=s=>document.getElementById(s),lg=[["presets","\u9884\u8BBE","closer"],["face","\u8138\u578B","closer"],["features","\u4E94\u5B98","closer"],["hair","\u53D1\u578B","bust"],["body","\u8EAB\u5F62","figure"],["wear","\u7A7F\u642D","bust"]];function dn(s,e,t,n){let i=document.createElement(e);return i.className=t,n!=null&&(i.textContent=n),s.append(i),i}var Qh=(s,e)=>Object.keys(s).every(t=>s[t]===e[t]);function cg({inspect:s,preview:e}){let t=Oo("lookPanel"),n=Oo("undoLook"),i=Oo("resetLook"),r={},o=[],a,l,c,u=null,h="eyes",f=y=>{a=y;for(let _ in r)r[_].setAttribute("aria-pressed",_===y);Oo("clothing").hidden=y!=="wear",t.hidden=y==="wear",s(lg.find(_=>_[0]===y)[2]),S()};for(let[y,_]of lg){let w=r[y]=dn(Oo("lookTabs"),"button","",_);w.id="edit-"+y,w.onclick=()=>f(y)}function d(){e(l),n.disabled=o.length===0,i.disabled=Qh(l,c)}function g(y,_=null){let w={...l,...y};Qh(w,l)||((!_||_!==u)&&(o.push(l),o.length>48&&o.shift()),u=_,l=w,d(),_||S())}n.onclick=()=>{o.length&&(l=o.pop(),d(),S())},i.onclick=()=>g(c);function x(y,_){let w=dn(t,"div","group-title");dn(w,"h3","",y),_&&dn(w,"small","",_)}function m(y,_,w="traitNames",E=0){let v=dn(t,"div","studioRow "+w);v.style.setProperty("--count",_.length),_.forEach((A,M)=>{let b=M+E,I=Array.isArray(A)?A[0]:A,P=y==="preset"?Qh(No[M].look,l):l[y]===b,U=dn(v,"button","");if(U.id=y+"-"+b,U.title=I,U.setAttribute("aria-label",I),U.setAttribute("aria-pressed",P),w==="palette"){let z=dn(U,"i","tone");M?z.style.background=A[1]:U.classList.add("natural")}else{if(w==="cards"||w==="portraits"){let z=dn(U,"i","headshot");z.style.backgroundPosition=M%3*50+"% "+(M>2?"100%":"0%"),z.setAttribute("aria-hidden","true")}dn(U,"span","",I)}U.onclick=()=>g(y==="preset"?No[M].look:{[y]:b})})}function p(...y){let _=dn(t,"div","scales");for(let w of y){let E=dn(_,"label","");dn(E,"span","",Vh[w]);let v=dn(E,"input","");v.type="range",v.id="adjust-"+w,v.min=-100,v.max=100,v.step=1,v.value=l[w],v.setAttribute("aria-label",Vh[w]);let A=dn(E,"output","");A.htmlFor=v.id;let M=()=>{A.textContent=(l[w]>0?"+":"")+l[w],v.style.setProperty("--fill",(l[w]+100)/2+"%")};M(),v.oninput=()=>{g({[w]:v.valueAsNumber},v),M()},v.onchange=v.onblur=()=>{u=null}}}function S(){if(u=null,t.replaceChildren(),Oo("lookShelf").scrollTop=0,a==="presets"){let y=No.find(_=>Qh(_.look,l));x("\u9009\u62E9\u9020\u578B",y?"\u5F53\u524D \xB7 "+y.name:"\u5F53\u524D \xB7 \u81EA\u5B9A\u4E49"),m("preset",No.map(_=>_.name),"cards")}else if(a==="face")x("\u8138\u578B\u8F6E\u5ED3",tl[l.face]),m("face",tl,"portraits"),p("width","chin");else if(a==="features"){let y=dn(t,"div","featureTabs");for(let[_,w]of[["eyes","\u773C\u775B"],["brows","\u7709\u6BDB"],["lips","\u9F3B\u5507"]]){let E=dn(y,"button","",w);E.id="tune-"+_,E.setAttribute("aria-pressed",_===h),E.onclick=()=>{h=_,S()}}h==="eyes"?(x("\u773C\u5986\u4E0E\u8679\u819C"),m("eyeStyle",["\u968F\u8138\u578B",...Id]),x("\u77B3\u8272",Do[l.irisColor][0]),m("irisColor",Do,"palette"),p("eyes","gap","tilt")):h==="brows"?(x("\u7709\u5F62"),m("browStyle",["\u968F\u8138\u578B",...Pd]),p("brows")):(x("\u9F3B\u5B50\u4E0E\u5634\u5507"),p("nose","mouth","smile"))}else a==="hair"?(x("\u53D1\u578B",zh[l.hair]),m("hair",zh,"portraits"),x("\u53D1\u8272",Lo[l.hairColor][0]),m("hairColor",Lo,"palette"),p("length")):a==="body"&&(x("\u8EAB\u5F62\u6BD4\u4F8B","\u4EC5\u6539\u53D8\u5916\u89C2"),p("shoulder","waist","tail","fin"))}return{open(y,_,w,E){c=l={...as(y),top:_,suit:w},o.length=0,h="eyes",d(),f(E)},get look(){return as(l)},get wearing(){return a==="wear"},clothing(y,_){g({top:y,suit:_})}}}var Fe=s=>document.getElementById(s),qe=(s,e)=>{let t=Fe(s);t.textContent!==String(e)&&(t.textContent=e)},tu=matchMedia("(pointer:coarse)").matches,Ns=(s,e)=>{try{return localStorage.setItem("tiderush.1."+s,JSON.stringify(e)),!0}catch{return!1}},Fs=(s,e=null)=>{try{return JSON.parse(localStorage.getItem("tiderush.1."+s))??e}catch{return e}};function hg(s){let e=Fs(s);return!Number.isFinite(e?.time)||e.time<=0||!Array.isArray(e.samples)||e.samples.length!==1+fi/3||!e.samples.every((t,n)=>Array.isArray(t)&&t.length===3&&t.every(Number.isFinite)&&(n===0?t[0]===0:t[0]>e.samples[n-1][0]))?null:e}var pg={best:hg("best"),timedBest:hg("timedBest")},Is=Fs("farthest",0);(!Number.isInteger(Is)||Is<0||Is>=fi)&&(Is=0);var vn,su,Ps=Vm(Fs("look")),Hn=Fs("suit",0);(!Number.isInteger(Hn)||!Oi[Hn])&&(Hn=0);var ni=Fs("top",0);(!Number.isInteger(ni)||!Rr[ni])&&(ni=0);var Ls=Hn,Ds=ni,mg="bust",Lr=Fs("echo",!0),ln=new $h(Fs("sound",!0)),pl=new Set,ke="home",Zd="live",fl="home",Bo="home",ht=null,ug=!1,Pr=0,ml=0,ul=0,nu=0,ru=0,lu=0,cu=0,yi=null,ko=!1,_i=null,iu=0,ou=0,cl=0,Ue,Wd=0,Xd=0;function gg(){let s=Ue.course.timed&&!vn&&Is>0;Fe("record").style.display=vn||s?"flex":"none",qe("bestKind",s?"\u6700\u8FDC\u8DDD\u79BB":"\u4E2A\u4EBA\u6700\u4F73"),qe("bestLabel",s?Is+" m":vn?Rs(vn.time):"")}function xl(s,e=!0){let t=s.timed;if(Ue=new Nh(Wb,s),su=t?"timedBest":"best",vn=pg[su],document.body.dataset.course=t?"challenge":"classic",Fe("classic").setAttribute("aria-pressed",String(!t)),Fe("challenge").setAttribute("aria-pressed",String(t)),qe("route",t?"\u8D77\u6B65 "+Jf+" \u79D2 \xB7 \u7A7F\u73AF\u7EED\u65F6":"\u73CA\u745A\u56DE\u5ECA \xB7 1,800 m"),qe("rules",t?"\u5012\u8BA1\u65F6\u7ED3\u675F\u524D\u6E38\u5B8C 1,800 \u7C73\u3002\u7A7F\u73AF\u52A0 "+ja+" \u79D2\uFF0C\u8BA9\u767D\u70B9\u843D\u5728\u91D1\u8272\u5185\u5708\u91CC\u53EF\u52A0 "+$a+" \u79D2\u3002":"\u8DDF\u968F\u73CD\u73E0\uFF0C\u7528\u6700\u77ED\u65F6\u95F4\u6E38\u5B8C 1,800 \u7C73\u3002\u9009\u62E9\u300C\u9650\u65F6\u6311\u6218\u300D\u53EF\u4F53\u9A8C\u53E6\u4E00\u6761\u8DEF\u7EBF\uFF0C\u9760\u7A7F\u73AF\u5EF6\u957F\u65F6\u95F4\u3002"),gg(),e&&(Ns("mode",document.body.dataset.course),location.hash==="#challenge"||location.hash==="#classic"))try{history.replaceState(null,"","#"+document.body.dataset.course)}catch{}}function xg(){return location.hash==="#challenge"?Qa:location.hash==="#classic"?Tr:Fs("mode")==="challenge"?Qa:Tr}window.addEventListener("hashchange",()=>{ke==="home"&&location.hash==="#haven"?_l():ke==="home"&&location.hash==="#studio"?Ml():ke==="home"&&xl(xg(),!1)});var gl=Fe("spray"),Bt=gl.getContext("2d");function _g(){clearTimeout(ou),ou=0,Fe("warning").hidden=!0}function Us(s){let e=Fe("warning");e.hidden=!1,e.textContent=s,clearTimeout(ou),ou=setTimeout(()=>{e.hidden=!0},ke==="haven"?1900:5e3)}var Dr=eg({exit:()=>$t("home"),go:yl,closet:Ml,clearWarning:_g,tip:Us,ui:s=>ln.event(s)});function _l(){if(hu()){$t("haven");try{Dr.enter(ht,Hn,ni,Ps)}catch(s){console.error(s),$t("home"),Us("\u65E0\u6CD5\u6253\u5F00\u5BB6\u56ED\uFF0C\u8BF7\u5237\u65B0\u518D\u8BD5\u3002")}}}var Kd=!1;Fe("homeEntry").disabled=Fe("start").disabled=Fe("closet").disabled=!0;Ym(s=>qe("loadLabel",s>=100?"\u51C6\u5907\u4E2D\u2026":"\u52A0\u8F7D "+s+"%")).then(()=>{qe("loadLabel","\u5F00\u59CB\u7ADE\u901F"),Kd=!0,Fe("homeEntry").disabled=Fe("start").disabled=Fe("closet").disabled=!1,hu()&&location.hash==="#haven"?_l():location.hash==="#studio"&&Ml()}).catch(s=>{console.error(s),Us("\u672A\u80FD\u52A0\u8F7D\u4EBA\u9C7C\u6A21\u578B\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"),qe("loadLabel","\u91CD\u65B0\u52A0\u8F7D"),Fe("start").disabled=!1});function hu(){if(!Kd)return!1;if(ht)return!0;if(!ug)try{let s=Fe("ocean");return ht=new jh(s),ht.dress(Hn,ni,Ps),ht.render(Ue,0,"home",null,0),s.addEventListener("webglcontextlost",e=>{e.preventDefault(),vl(),Us("\u56FE\u5F62\u6E32\u67D3\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002")}),!0}catch(s){console.error(s),ug=!0,ht=null}return Us("\u9700\u8981 WebGL 2\u3002\u8BF7\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Chrome \u6216 Safari \u6253\u5F00\u3002"),!1}function yg(){Dr.bounds(),gl.width=innerWidth,gl.height=innerHeight,ht&&(ht.resize(),(ke==="pause"||ke==="help"&&Bo==="pause"||ke==="over")&&ht.render(Ue,0,ke==="over"?ke:Zd,null,Pr))}function vg(){pl.clear(),lu=cu=0,_i=yi=null,ko=!1,Fe("stick").style.display="none",Fe("slideBtn").style.background=""}function $t(s){let e=ke==="count"&&s==="live";ke!==s&&_g(),ke=s,document.body.dataset.view=s,iu=0,document.body.dataset.under=s==="help"?Bo:"",document.activeElement?.blur(),e||vg(),s!=="live"&&s!=="home"&&Bt.clearRect(0,0,gl.width,gl.height),Fe("flash").style.opacity=0,s==="home"&&(gg(),Dr.money()),s==="over"&&Mg(),(s==="pause"||s==="help")&&ln.update(!1,0,0)}function Mg(){qe("echo",Lr?"\u6700\u4F73\u5E7B\u5F71\u3000\u5F00":"\u6700\u4F73\u5E7B\u5F71\u3000\u5173"),Fe("echo").setAttribute("aria-pressed",String(Lr))}function It(s,e,t=!0){Fe(s).addEventListener("click",()=>{t&&(ln.unlock(),ln.event("ui")),e()})}function yl(){hu()&&(Ue.reset(),Wd=Xd=0,ht.reset(),ht.phase=0,ht.dress(Hn,ni,Ps),Pr=3,nu=0,ru=0,$t("count"),ml=performance.now(),qe("bonus",""),qe("delta",""),Fe("bonus").className="",Eg(),Jd())}function vl(){ke!=="live"&&ke!=="count"||(Zd=ke,qe("pauseInfo",Uh[Ue.section]+" \xB7 "+Math.floor(Ue.d)+" m \xB7 "+(Ue.course.timed?"\u5269\u4F59 "+Ue.remaining.toFixed(1)+" \u79D2":Rs(Ue.time))),$t("pause"))}function qd(){$t(Zd),ml=performance.now(),ke==="live"?(qe("countdown",""),qe("bonus",""),Fe("bonus").className="",Fe("countdown").className=""):(ru=-1,Jd())}function Hb(s){Ls=s.suit,Ds=s.top,ht.dress(Ls,Ds,s);for(let[e,t]of[["skins",Ls],["tops",Ds]])for(let[n,i]of[...Fe(e).children].entries())i.setAttribute("aria-pressed",String(n===t));qe("pieceInfo",Rr[Ds].desc),qe("finInfo",Oi[Ls].desc)}var uu=cg({inspect:fu,preview:Hb}),dl=["closer","bust","figure","whole"];function fu(s){mg=s,ht.fitting=s!=="whole",ht.angle=s;for(let e of dl)Fe(e).setAttribute("aria-pressed",String(e===s))}for(let s of dl)It(s,()=>fu(s));function Yd(s,e){s?Ds=(e+Rr.length)%Rr.length:Ls=(e+Oi.length)%Oi.length,uu.clothing(Ds,Ls),fu(s?"bust":"whole")}function bg(s,e,t){s.forEach((n,i)=>{let r=document.createElement("button");r.className="outfit",r.id=(t?"top":"suit")+i,r.style.setProperty("--light",n.light),r.innerHTML='<span class="sample" aria-hidden="true"></span><strong>'+n.name+'</strong><i><svg><use href="#check"/></svg></i>',Fe(e).append(r),It(r.id,()=>Yd(t,i))})}bg(Rr,"tops",!0);bg(Oi,"skins",!1);function Ml(){hu()&&(fl=ke,$t("style"),ht.spin=ht.fitTurn=0,ht.reset(),uu.open(Ps,ni,Hn,fl==="home"?"presets":"wear"))}function au(s){let e=!1;if(s){Hn=Ls,ni=Ds,Ps=uu.look;let t=Ns("top",ni),n=Ns("suit",Hn);e=!Ns("look",{...Ps,version:2})||!t||!n}ht.dress(Hn,ni,Ps),$t(fl),fl==="haven"&&Dr.returnDressed(Hn,ni,Ps),e&&Us("\u5DF2\u7A7F\u6234\u3002\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u642D\u914D\uFF0C\u5173\u95ED\u9875\u9762\u540E\u4F1A\u91CD\u7F6E\u3002"),fl==="over"&&ht.render(Ue,0,"over",null,0)}function Sg(){Bo=ke,$t("help")}function wg(){let s=Fe("volume");s.querySelector("use").setAttribute("href",ln.on?"#soundOn":"#soundOff"),s.title=ln.on?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3",s.setAttribute("aria-label",s.title)}function Tg(){ln.toggle(),Ns("sound",ln.on),wg(),ln.event("ui")}async function Gb(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Us("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u4F7F\u7528\u7A97\u53E3\u6A21\u5F0F\u3002")}}document.fullscreenEnabled||(Fe("full").style.display="none");document.addEventListener("fullscreenchange",()=>{let s=!!document.fullscreenElement,e=Fe("full");e.querySelector("use").setAttribute("href",s?"#compress":"#expand"),e.title=s?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",e.setAttribute("aria-label",e.title)});It("homeEntry",_l);It("pauseBay",_l);It("bringHome",_l);It("volume",Tg,!1);It("full",Gb,!1);It("classic",()=>xl(Tr));It("challenge",()=>xl(Qa));It("start",()=>Kd?yl():location.reload());It("pause",vl);It("resume",qd);It("redo",yl);It("retry",yl);It("quit",()=>$t("home"));It("returnHome",()=>$t("home"));It("guide",Sg);It("helpPause",Sg);It("ok",()=>$t(Bo));It("closet",Ml);It("change",Ml);It("backStyle",()=>au(!1));It("choose",()=>au(!0));It("echo",()=>{Lr=!Lr,Ns("echo",Lr),Mg()});function Ag(){ke==="live"&&(ln.unlock(),Ue.boost())}Fe("charge").addEventListener("pointerdown",s=>{s.button===0&&Ag()});Fe("charge").addEventListener("click",s=>{s.detail===0&&Ag()});function xi(s,e="#fff5b0"){let t=Fe("bonus");t.className="",t.offsetWidth,t.style.color=e,t.textContent=s,t.className="pop"}function fg(){let{timed:s,gates:e,pearls:t}=Ue.course,n=Math.floor(Ue.d);qe("raceTitle",(s?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6")+" \xB7 1,800 m");let i=Ue.expired?[0,0]:mu(s);qe("loot","\u73CD\u73E0 +"+(Ue.count+i[0])+"\u3000\u5F69\u8D1D +"+(Ue.shells+i[1])),qe("sumPearl",Ue.count+"/"+t),qe("sumRings",Ue.rings+"/"+e.length),qe("sumPerfect",Ue.perfect),qe("sumHits",Ue.hits);let r=!1;if(Ue.expired){let o=n>Is&&!vn;o&&(Is=n,r=!Ns("farthest",n)),qe("complete","\u65F6\u95F4\u5230"),o&&qe("raceTitle","\u9650\u65F6\u6311\u6218 \xB7 \u65B0\u7684\u6700\u8FDC\u8DDD\u79BB"),qe("total",n+" m"),qe("improve","\u8DDD\u7EC8\u70B9\u8FD8\u5DEE "+(fi-n)+" \u7C73 \xB7 \u7528\u65F6 "+Rs(Ue.time)),qe("recap",Ue.rings<n/90?"\u8DDF\u7D27\u73CD\u73E0\uFF0C\u5148\u7784\u51C6\u5916\u73AF\u7EED\u65F6":Ue.perfect<Ue.rings/2?"\u5BF9\u51C6\u91D1\u8272\u5185\u5708\uFF0C\u6BCF\u6B21\u591A\u5F97 1 \u79D2":"\u6EE1\u80FD\u91CF\u65F6\u51B2\u523A\uFF0C\u53EF\u4EE5\u649E\u788E\u6D77\u80C6")}else{let o=vn,a=!o||Ue.time<o.time,l=!0;a&&(vn=pg[su]={time:Ue.time,samples:Ue.samples},l=Ns(su,vn)),qe("complete",a?o?"\u5237\u65B0\u4E2A\u4EBA\u6700\u4F73":s?"\u6311\u6218\u6210\u529F":"\u9996\u6B21\u5B8C\u8D5B":"\u62B5\u8FBE\u7EC8\u70B9"),qe("total",Rs(Ue.time)),qe("improve",l?o?a?"\u6BD4\u4E0A\u6B21\u7EAA\u5F55\u5FEB "+(o.time-Ue.time).toFixed(2)+" \u79D2":"\u4E2A\u4EBA\u6700\u4F73\u3000"+Rs(vn.time)+"\u3000+"+(Ue.time-vn.time).toFixed(2)+" \u79D2":"\u5DF2\u8BB0\u5F55\u6700\u4F73\u5E7B\u5F71\uFF0C\u4E0B\u6B21\u6311\u6218\u81EA\u5DF1\u7684\u8DEF\u7EBF":"\u672C\u6B21\u8BB0\u5F55\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559"),qe("recap","\u6700\u957F\u8FDE\u73AF \xD7 "+Ue.longest+(s?"\u3000\xB7\u3000\u5269\u4F59 "+Ue.remaining.toFixed(1)+" \u79D2":""))}Fe("echo").hidden=!vn,$t("over"),r&&Us("\u6700\u8FDC\u8DDD\u79BB\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559")}function Wb(s,e){let t=Ue.course.timed;switch(ln.event(s==="drift"&&Ue.gold?"perfectDrift":s,Ue.combo),Dr.reward(s,t),e&&ht.fx.burst(e,s==="perfect"),s){case"shell":ln.event("ready"),xi("\u5F69\u8D1D +1\u3000\u5DF2\u5B58\u5165\u5BB6\u56ED","#ffcada");break;case"hit":xi("\u649E\u5230\u6D77\u80C6\u3000\u51CF\u901F","#ffb8ac");break;case"shield":xi("\u51B2\u7834\u6D77\u80C6");break;case"miss":xi("\u9519\u8FC7\u5149\u73AF","#ffc0ad");break;case"perfect":case"ring":{let n=s==="perfect",i=n?$a:ja,r=n?"\u5B8C\u7F8E\u7A7F\u73AF":Ue.chain>1?"\u8FDE\u7EED\u7A7F\u73AF":"\u7A7F\u73AF\u52A0\u901F";xi(r+(Ue.chain>1?" \xD7"+Ue.chain:"")+(t?"\u3000+"+i+" \u79D2":""),n?"#ffe57b":"#a2fff5"),Xd=Ue.time+.7;break}case"timeout":fg();break;case"drift":Ue.gold?xi("\u5B8C\u7F8E\u7529\u5C3E","#ffe57b"):xi("\u7529\u5C3E\u52A0\u901F","#a8fcff");break;case"ready":Ue.time>=Xd&&xi(tu?"\u80FD\u91CF\u5DF2\u6EE1\u3000\u70B9\u51FB\u51B2\u523A":"\u80FD\u91CF\u5DF2\u6EE1\u3000\u6309\u7A7A\u683C\u51B2\u523A");break;case"empty":xi("\u6536\u96C6\u73CD\u73E0\uFF0C\u7A7F\u73AF\u5145\u80FD","#baf6ff");break;case"boost":xi("\u6F6E\u6C50\u51B2\u523A");break;case"section":xi("0"+(Ue.section+1)+"\u3000"+Uh[Ue.section]);break;case"finish":fg();break}}function Jd(){let s=Math.ceil(Math.max(Pr,0));if(ru===s)return;ru=s,ln.event(s?"tick":"go");let e=Fe("countdown");e.className="",e.offsetHeight,e.textContent=s||"GO!",e.className="beat"}function Eg(){let s=Ue,e=s.d/fi,t=Math.floor(s.energy);qe("index","0"+(1+s.section)),qe("area",Uh[s.section]);let n=s.course.timed,i=n&&s.remaining<8;qe("time",n?Math.max(0,Math.ceil(s.remaining*10)/10).toFixed(1)+"s":Rs(s.time)),Fe("time").classList.toggle("urgent",i);let r=Math.ceil(s.remaining);i&&r>0&&r<=5&&r!==Wd&&(ln.event("urgent"),Wd=r),qe("km",Math.round(s.speed*3.6)),Fe("speed").style.width=dt(s.speed/37.4)*100+"%",qe("pearls",s.count),qe("shellTotal",s.shells),qe("percent",Math.floor(100*e)+"%"),Fe("pointer").style.left=Fe("doneLine").style.width=e*100+"%",Fe("charge").classList.toggle("ready",s.energy===100||s.surge>0),qe("skill",s.surge?"\u51B2\u523A\u4E2D":"\u6F6E\u6C50\u51B2\u523A"),qe("energy",s.surge?s.surge.toFixed(1)+"s":t+"%"),Fe("fill").style.width=(s.surge?s.surge/2.85*100:t)+"%",qe("fireHint",s.surge?"\u53EF\u649E\u788E\u6D77\u80C6":t>=100?tu?"\u70B9\u51FB\u51B2\u523A":"\u7ACB\u5373\u51B2\u523A":"\u84C4\u6EE1\u540E\u51B2\u523A");let o=s.drift>=$f,a=s.gold?"\u5B8C\u7F8E\uFF01\u677E\u5F00":o?"\u677E\u5F00\u52A0\u901F":s.drift?"\u7529\u5C3E\u84C4\u529B":s.driftCooldown?"\u7529\u5C3E\u51B7\u5374\u4E2D":"\u8F6C\u5411\u65F6\u6309\u4F4F\u7529\u5C3E";if(qe("drift",a),qe("slideBtn",o?"\u677E\u5F00":"\u7529\u5C3E"),Fe("slideBtn").classList.toggle("gold",s.gold>0),Fe("drift").style.color=s.gold?"#ffe480":o?"#8dffed":"#fff",Fe("driftGauge").hidden=!s.drift,s.drift){let u=s.drift<Ja?s.drift/Ja*65:s.gold>0?65+25*(1-s.gold/Qf):100;Fe("needle").style.left=u+"%",Fe("driftGauge").classList.toggle("gold",s.gold>0),qe("driftPrompt",s.gold?"\u677E\u5F00\uFF01\u5B8C\u7F8E\u7529\u5C3E":o?"\u677E\u5F00\u52A0\u901F":"\u91D1\u8272\u533A\u677E\u5F00")}let l=tu?"\u62D6\u52A8\u63A7\u5236\u65B9\u5411":"WASD \u6216\u65B9\u5411\u952E",c=n?s.d<55?l+" \xB7 \u7784\u51C6\u91D1\u8272\u5185\u5708":s.d<116?"\u7A7F\u73AF +"+ja+" \u79D2 \xB7 \u5B8C\u7F8E +"+$a+" \u79D2":s.d<178?"\u767D\u70B9\u4EE3\u8868\u4F60\u7684\u4F4D\u7F6E\uFF0C\u5BF9\u51C6\u73AF\u5FC3":"":s.d<56?l+" \xB7 \u8DDF\u968F\u91D1\u8272\u73CD\u73E0":s.d<110?"\u7A7F\u8FC7\u84DD\u73AF\u52A0\u901F\uFF0C\u907F\u5F00\u7EA2\u8272\u6D77\u80C6":s.d<167?tu?"\u6309\u4F4F\u7529\u5C3E\u8F6C\u5411\uFF0C\u91D1\u8272\u533A\u677E\u5F00":"\u8F6C\u5411\u65F6\u6309\u4F4F Shift\uFF0C\u91D1\u8272\u533A\u677E\u5F00":"";if(qe("lesson",s.drift?"":c),vn&&Lr&&s.time>1){let u=Oh(vn,1,s.d),h=s.time-u.time;qe("delta",Math.abs(h)<.005?"\u4E0E\u6700\u4F73\u5E7B\u5F71\u5E76\u5217":(h>0?"\u843D\u540E ":"\u9886\u5148 ")+Math.abs(h).toFixed(2)+" s"),Fe("delta").style.color=h>0?"#ffe3aa":"#99ffed"}else qe("delta",n?"\u7528\u65F6 "+Rs(s.time):"")}function Xb(s){if(s.metaKey||s.altKey||s.ctrlKey)return;if(ke==="haven"){Dr.keyboard(s);return}let e=s.code;if(e==="Space"&&ke==="live"){s.preventDefault(),s.repeat||(ln.unlock(),Ue.boost());return}let t=document.activeElement;if(!(ke==="style"&&t?.tagName==="INPUT"&&e!=="Escape"&&e!=="Enter")&&!((e==="Enter"||e==="Space")&&t?.tagName==="BUTTON"&&!(e==="Enter"&&t.closest(".modes")))&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(e)&&s.preventDefault(),!s.repeat)){if(pl.add(e),ke==="home"&&(e==="ArrowLeft"||e==="ArrowRight")){xl(e==="ArrowLeft"?Tr:Qa),document.activeElement?.blur();return}if(e==="KeyM"){Tg();return}if(e==="Escape"||e==="KeyP")ke==="live"||ke==="count"?vl():ke==="pause"?qd():ke==="help"?$t(Bo):ke==="style"?au(!1):ke==="over"&&$t("home");else if(e==="Enter"||e==="Space")ln.unlock(),ke==="home"||ke==="over"?yl():ke==="pause"?qd():ke==="help"?$t(Bo):ke==="style"&&au(!0);else if(ke==="style"){if(e==="KeyV"&&fu(dl[(dl.indexOf(mg)+1)%dl.length]),!uu.wearing)return;(e==="ArrowUp"||e==="ArrowDown")&&Yd(!0,Ds+(e==="ArrowUp"?-1:1)),(e==="ArrowLeft"||e==="ArrowRight")&&Yd(!1,Ls+(e==="ArrowLeft"?-1:1))}}}function Rg(s){let e=dt(Math.min(innerWidth,innerHeight)*.118,42,83),{x:t,y:n,ax:i,ay:r}=Pm(yi,s.clientX,s.clientY,e);if(lu=i,cu=r,s.pointerType==="touch"){let o=Fe("stick");Object.assign(o.style,{display:"block",left:yi.x+"px",top:yi.y+"px"}),o.firstElementChild.style.transform="translate("+t*30+"px,"+n*30+"px)"}}window.addEventListener("pointerdown",s=>{s.target.closest("button,.outfits")||s.button!==0||(ke==="style"&&(_i={id:s.pointerId,x:s.clientX,spin:ht.fitting?ht.fitTurn:ht.spin}),(ke==="live"||ke==="count")&&!yi&&(yi={id:s.pointerId,x:s.clientX,y:s.clientY},s.target.setPointerCapture?.(s.pointerId),Rg(s)))});window.addEventListener("pointermove",s=>{_i&&_i.id===s.pointerId&&(ht.fitting?ht.fitTurn=_i.spin+(_i.x-s.clientX)*Math.PI*2/innerWidth:ht.spin=_i.spin+(_i.x-s.clientX)*6.28/innerWidth),yi&&yi.id===s.pointerId&&Rg(s)});for(let s of["pointerup","pointercancel"])window.addEventListener(s,e=>{_i&&_i.id===e.pointerId&&(_i=null),yi&&yi.id===e.pointerId&&(yi=null,lu=cu=0,Fe("stick").style.display="none"),e.pointerId===ko&&(ko=!1,Fe("slideBtn").style.background="")});Fe("slideBtn").addEventListener("pointerdown",s=>{ko===!1&&(s.currentTarget.setPointerCapture(s.pointerId),ko=s.pointerId,Fe("slideBtn").style.background="#078499")});document.addEventListener("keydown",Xb);document.addEventListener("keyup",s=>pl.delete(s.code));window.addEventListener("resize",yg);window.addEventListener("blur",()=>{vg(),vl()});document.addEventListener("visibilitychange",()=>{document.hidden&&vl(),ml=performance.now()});var hl=(s,e)=>+(pl.has(s)||pl.has(e)),eu=Rn(517),dg=Array.from({length:78},()=>[eu(),eu(),.41+1.51*eu(),eu()]);function qb(){let s=innerWidth,e=innerHeight;if(Bt.clearRect(0,0,s,e),Bt.globalCompositeOperation="lighter",ke==="home")for(let[t,n,i,r]of dg){let o=t*s+13*Math.sin(ul*.72+r*31),a=(n+10+1-ul*.022*i)%1*e,l=(.52+.38*Math.sin(12*r+ul*i))*(t<.38||t>.7?.7:.28);Bt.fillStyle="rgba(203,249,255,"+l+")",Bt.beginPath(),Bt.arc(o,a,i*1.12,0,6.29),Bt.fill(),r<.18&&(Bt.strokeStyle="rgba(255,253,197,"+l*.87+")",Bt.lineWidth=1,Bt.beginPath(),Bt.moveTo(o-3*i,a),Bt.lineTo(o+3*i,a),Bt.moveTo(o,a-4*i),Bt.lineTo(o,a+4*i),Bt.stroke())}else if(ke==="live"){let t=ht.pow,n=dt((Ue.hit-.83)/.66),i=t+.17*dt(Ue.speed/19);for(let[r,o,a,l]of dg){let c=r*6.2832,u=(o+ul*(a*.73))%1,h=Math.cos(c)*s*.59,f=Math.sin(c)*e*.67,d=.51+.63*u;Bt.lineWidth=a*1.24,Bt.strokeStyle="rgba(192,250,255,"+.53*Math.sin(u*3.1416)*i*l+")",Bt.beginPath(),Bt.moveTo(s*.5+h*d,e*.42+f*d),Bt.lineTo(s*.5+h*(d+i*.22),e*.42+f*(d+i*.22)),Bt.stroke()}Fe("flash").style.opacity=n||t*.69,Fe("flash").style.background="radial-gradient(ellipse,transparent 47%,"+(n?"#ff385fbb":Oi[Hn].light+"99")+" 100%)"}}function Cg(s){let e=dt((s-ml)*.001,0,.16);if(ml=s,ul+=e,iu+=e,ke==="count"&&(Pr-=e,Pr<=0&&(Pr=0,$t("live"),e=0),Jd()),ke==="live"){iu>1&&Fe("countdown").textContent&&qe("countdown","");let t=dt(hl("KeyD","ArrowRight")-hl("KeyA","ArrowLeft")+lu,-1,1),n=dt(hl("KeyW","ArrowUp")-hl("KeyS","ArrowDown")+cu,-1,1),i=!!ko||hl("ShiftLeft","ShiftRight");for(nu+=e;nu>=1/120&&!Ue.done;)Ue.tick(1/120,t,n,i),nu-=1/120;Eg(),e>.029?cl++:cl=Math.max(0,cl-1),cl>47&&ht.quality>.58&&(ht.quality*=.82,ht.resize(),cl=0)}(ke==="live"||ke==="count"||ke==="style"||ke==="home"&&ht||ke==="over"&&iu<1.8)&&ht.render(Ue,e,ke,Lr?vn:null,Pr),ke==="haven"&&Dr.frame(e),ln.update(ke==="live",Ue.speed,Ue.section),(ke==="live"||ke==="home")&&qb(),requestAnimationFrame(Cg)}xl(xg(),!1);$t("home");wg();yg();requestAnimationFrame(Cg);})();
