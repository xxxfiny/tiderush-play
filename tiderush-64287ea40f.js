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
(()=>{var qt=(i,e)=>e*9+i,gs=i=>[i%9,Math.floor(i/9)],Dl=[[0,-1],[1,0],[0,1],[-1,0]],Yn={ivory:"\u8D1D\u767D\u7816",cedar:"\u871C\u7CD6\u6728",rose:"\u8537\u8587\u7816",aqua:"\u6D77\u84DD\u7816",wall:"\u73CD\u73E0\u5899",window:"\u5706\u8237\u7A97",arch:"\u62F1\u95E8",rail:"\u5EAD\u9662\u680F"},Fn=["ivory","cedar","rose","aqua"],cx=[["stool","\u6D77\u661F\u8F6F\u51F3",8,0,1,1,"\u8D77\u5C45"],["chair","\u6247\u8D1D\u6276\u6905",16,0,1,1,"\u8D77\u5C45"],["tea","\u73CD\u73E0\u8336\u684C",20,0,1,1,"\u8D77\u5C45"],["sofa","\u73CA\u745A\u7ED2\u6C99\u53D1",42,2,2,1,"\u8D77\u5C45"],["shelf","\u6C89\u8239\u4E66\u67B6",50,2,2,1,"\u8D77\u5C45"],["piano","\u6F6E\u97F3\u94A2\u7434",126,9,2,1,"\u8D77\u5C45"],["lamp","\u6D77\u6708\u706F",12,0,1,1,"\u5367\u5BA4"],["mirror","\u91D1\u8D1D\u7A7F\u8863\u955C",22,1,1,1,"\u5367\u5BA4"],["vanity","\u4EBA\u9C7C\u68B3\u5986\u53F0",42,2,2,1,"\u5367\u5BA4"],["wardrobe","\u6D77\u84DD\u8863\u67DC",45,3,1,1,"\u5367\u5BA4"],["bed","\u73CD\u73E0\u8D1D\u5E8A",72,4,2,2,"\u5367\u5BA4"],["canopy","\u661F\u7EB1\u5E37\u5E54\u5E8A",142,10,2,2,"\u5367\u5BA4"],["vase","\u7C89\u73CA\u745A\u74F6",10,0,1,1,"\u6446\u4EF6"],["chest","\u6C89\u8239\u5B9D\u7BB1",25,1,1,1,"\u6446\u4EF6"],["globe","\u5C0F\u4E11\u9C7C\u7F38",34,2,1,1,"\u6446\u4EF6"],["jelly","\u6C34\u6BCD\u843D\u5730\u706F",48,3,1,1,"\u6446\u4EF6"],["harp","\u6708\u7259\u7AD6\u7434",66,5,1,1,"\u6446\u4EF6"],["crown","\u6D77\u795E\u738B\u5EA7",168,12,2,2,"\u6446\u4EF6"],["kelp","\u6D77\u8349\u76C6\u683D",6,0,1,1,"\u5EAD\u9662"],["garden","\u6D77\u8475\u82B1\u5703",18,0,1,1,"\u5EAD\u9662"],["beacon","\u5EAD\u9662\u8DEF\u706F",25,1,1,1,"\u5EAD\u9662"],["pink","\u6A31\u73CA\u745A\u6811",52,3,1,1,"\u5EAD\u9662"],["swing","\u53CC\u4EBA\u79CB\u5343",68,4,2,1,"\u5EAD\u9662"],["fountain","\u73CD\u73E0\u55B7\u6CC9",118,8,2,2,"\u5EAD\u9662"]],ai=cx.map(([i,e,t,n,s,r,o])=>({id:i,name:e,p:t,s:n,w:s,h:r,group:o})),Yt=Object.fromEntries(ai.map(i=>[i.id,i])),Hr=["\u78A7\u6D77","\u73CA\u745A","\u661F\u591C"];function Nl(){return{tiles:{},edges:[],items:[]}}function vp(){let i=Nl();for(let t=2;t<=6;t++)for(let n=2;n<=5;n++)i.tiles[qt(t,n)]=t===2||t===6||n===2||n===5?"ivory":"cedar";for(let t=2;t<=6;t++)i.edges.push({k:qt(t,2),r:0,id:t%2?"window":"wall"});for(let t=2;t<=5;t++)i.edges.push({k:qt(2,t),r:3,id:t===3?"window":t===5?"arch":"wall"});for(let t=3;t<=5;t++)i.tiles[qt(t,6)]="aqua";for(let t of[2,6])i.edges.push({k:qt(t,5),r:2,id:"rail"});i.edges.push({k:qt(6,5),r:1,id:"rail"},{k:qt(6,2),r:1,id:"window"});for(let t of[3,4])i.edges.push({k:qt(6,t),r:1,id:t===3?"wall":"window"});for(let t of[3,4,5])i.edges.push({k:qt(t,5),r:2,id:t===4?"arch":"window"});i.items=[{id:"bed",k:qt(2,2),r:0},{id:"lamp",k:qt(4,2),r:0},{id:"sofa",k:qt(5,2),r:0},{id:"mirror",k:qt(2,4),r:3},{id:"tea",k:qt(5,4),r:0},{id:"kelp",k:qt(2,5),r:0},{id:"pink",k:qt(7,4),r:3}];let e={stool:1,vase:1,kelp:1};for(let{id:t}of i.items)e[t]=(e[t]||0)+1;return{p:32,s:2,owned:e,plan:i,night:!1,roof:0,found:0,day:Hi(),version:1}}var Hi=()=>new Date().toLocaleDateString("sv-SE");function Ul(i,e=Hi()){return i.day===e?!1:(i.day=e,i.found=0,!0)}function Mi(i,e){return(i.owned[e]||0)-i.plan.items.filter(t=>t.id===e).length}function bp(i,e){let t=Yt[e];return!t||!ai.includes(t)||t.p>i.p||t.s>i.s||(i.owned[e]||0)>=81?!1:(i.p-=t.p,i.s-=t.s,i.owned[e]=(i.owned[e]||0)+1,!0)}var js=[[5,0],[0,1],[5,0],[0,1]];function Mp(i,e){return!Number.isInteger(e)||!js[e]||i.found&1<<e?!1:(i.found|=1<<e,i.p+=js[e][0],i.s+=js[e][1],!0)}var wu=(i,e=!1,t=0,n=1)=>{let s=t===1?18:t===2?10:t===3?4:0,r=t===1?2:t===2?1:0;return e?[30+s,4+r]:t&&n>=4?[36+s,4+r]:t&&n===3?[28+s,3+r]:t?[18+s,2+r]:i?[25,3]:[10,1]};function Sp(i,e,t,n=!1,s=0,r=1){if(e==="pearl")i.p++;else if(e==="shell")i.s++;else if(e==="finish"){let[o,a]=wu(t,n,s,r);i.p+=o,i.s+=a,i.found=0}else return!1;return!0}function Gr(i,e){let{w:t=1,h:n=1}=Yt[i]||{};return e%2?[n,t]:[t,n]}function Ys({k:i,id:e,r:t}){let[n,s]=gs(i),[r,o]=Gr(e,t),a=[];if(!Number.isInteger(i)||i<0||n+r>9||s+o>9)return a;for(let l=0;l<r;l++)for(let c=0;c<o;c++)a.push(qt(n+l,s+c));return a}var Tu={sofa:.527,chair:.445,stool:.58,crown:.445,bed:.593,canopy:.593,swing:.628};function Ks(i){return Object.hasOwn(Tu,i)?"sit":i==="mirror"||i==="vanity"?"mirror":i==="wardrobe"?"dress":["lamp","beacon","jelly"].includes(i)?"light":i==="piano"||i==="harp"?"play":i==="chest"?"chest":i==="fountain"||i==="globe"?"splash":""}function wp(i,e=qt(4,4)){let t=new Set(i.items.flatMap(Ys)),[n,s]=gs(e),r=-1,o=1/0;for(let a of Object.keys(i.tiles)){let l=Number(a);if(t.has(l))continue;let[c,h]=gs(l),u=(n-c)**2+(s-h)**2;u<o&&(r=l,o=u)}return r}function Tp({k:i,r:e}){let[t,n]=gs(i),[s,r]=Dl[e];return t+s<0||t+s>=9||n+r<0||n+r>=9?-1:qt(t+s,n+r)}function hx(i,e){return i.k===e.k&&i.r===e.r||Tp(i)===e.k&&(i.r+2)%4===e.r}var yp=(i,e)=>i.includes(e.k)&&i.includes(Tp(e));function Eu(i,e,t=-1){let{plan:n}=i,{id:s,k:r,r:o}=e;if(typeof s!="string"||!Number.isInteger(o)||o<0||o>3||!Number.isInteger(r)||r<0||r>=81)return"\u8BF7\u9009\u62E9\u5730\u5757\u5185\u7684\u4F4D\u7F6E";if(Fn.includes(s))return!n.tiles[r]&&n.items.some(c=>Ys(c).length>1&&Ys(c).includes(r))?"\u8BF7\u5148\u79FB\u5F00\u4E0A\u65B9\u7684\u5BB6\u5177":"";if(Object.hasOwn(Yn,s))return n.tiles[r]?n.items.some(c=>yp(Ys(c),e))?"\u8FD9\u9053\u5899\u4F1A\u7A7F\u8FC7\u5BB6\u5177":"":"\u5148\u5728\u8FD9\u91CC\u94FA\u5730\u677F";let a=Yt[s];if(!a||!ai.includes(a))return"\u672A\u77E5\u5BB6\u5177";if(t>=0?n.items[t]?.id!==s:Mi(i,s)<=0)return"\u4ED3\u5E93\u91CC\u6CA1\u6709\u8FD9\u4EF6\u5BB6\u5177";let l=Ys(e);return l.length?a.group!=="\u5EAD\u9662"&&l.some(c=>!n.tiles[c])?"\u5BA4\u5185\u5BB6\u5177\u9700\u8981\u5B8C\u6574\u5730\u677F":l.some(c=>!!n.tiles[c]!=!!n.tiles[r])?"\u8BF7\u9009\u62E9\u540C\u4E00\u9AD8\u5EA6\u7684\u5730\u9762":n.edges.some(c=>yp(l,c))?"\u5BB6\u5177\u4E0D\u80FD\u7A7F\u5899":n.items.some((c,h)=>h!==t&&Ys(c).some(u=>l.includes(u)))?"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u5BB6\u5177\u4E86":"":"\u8FD9\u91CC\u8D85\u51FA\u5730\u5757\u4E86"}function ms(i,e,t=-1){let n=Eu(i,e,t);if(n)return n;let{plan:s}=i,{k:r,id:o}=e;return Fn.includes(o)?s.tiles[r]=o:Object.hasOwn(Yn,o)?(s.edges=s.edges.filter(a=>!hx(a,e)),s.edges.push({...e})):t>=0?s.items[t]={...e}:s.items.push({...e}),""}function Fl(i,e,t){let{plan:n}=i;if(e==="tiles"){if(!n.tiles[t])return"\u8FD9\u91CC\u662F\u7A7A\u5730";if(n.items.some(s=>Ys(s).includes(t)))return"\u8BF7\u5148\u6536\u8D77\u4E0A\u65B9\u7684\u5BB6\u5177";if(n.edges.some(s=>s.k===t))return"\u8BF7\u5148\u62C6\u6389\u8FD9\u5757\u5730\u677F\u4E0A\u7684\u5899\u6216\u95E8\u7A97";delete n.tiles[t]}else if((e==="edges"||e==="items")&&n[e][t])n[e].splice(t,1);else return"\u8BF7\u70B9\u9009\u8981\u6536\u8D77\u7684\u7269\u4EF6";return""}function Au(i){let e=s=>Number.isSafeInteger(s)&&s>=0,t=s=>!!s&&typeof s=="object"&&!Array.isArray(s),n=s=>t(s)&&typeof s.id=="string"&&Object.keys(s).every(r=>["id","k","r"].includes(r));try{if(!t(i)||!t(i.owned)||!t(i.plan)||!t(i.plan.tiles)||i.version!==1||![i.p,i.s,i.found,i.roof].every(e)||i.found>15||i.roof>=Hr.length||typeof i.night!="boolean"||typeof i.day!="string"||!Object.entries(i.owned).every(([l,c])=>Object.hasOwn(Yt,l)&&e(c)&&c<=81))return!1;let s={...i,plan:Nl()},{tiles:r,edges:o,items:a}=i.plan;if(!Array.isArray(o)||!Array.isArray(a)||o.length>180||a.length>81)return!1;for(let[l,c]of Object.entries(r))if(!Fn.includes(c)||String(+l)!==l||ms(s,{k:+l,id:c,r:0}))return!1;for(let l of o)if(!n(l)||!Object.hasOwn(Yn,l.id)||Fn.includes(l.id)||ms(s,l))return!1;if(s.plan.edges.length!==o.length)return!1;for(let l of a)if(!n(l)||!Object.hasOwn(Yt,l.id)||ms(s,l))return!1;return!0}catch{return!1}}var g0=0,yf=1,x0=2;var vf=1,_0=2,Ui=3,kn=0,an=1,At=2,ss=0,sr=1,di=2,bf=3,Mf=4,y0=5,Ss=100,v0=101,b0=102,M0=103,S0=104,w0=200,T0=201,E0=202,A0=203,pc=204,mc=205,R0=206,C0=207,I0=208,P0=209,L0=210,D0=211,N0=212,U0=213,F0=214,kc=0,zc=1,Vc=2,rr=3,Hc=4,Gc=5,Wc=6,Xc=7,qc=0,O0=1,B0=2,rs=0,k0=1,z0=2,V0=3,H0=4,G0=5,W0=6,X0=7,of="attached",q0="detached",Sf=300,Sr=301,wr=302,Yc=303,jc=304,Qa=306,Ti=1e3,Si=1001,co=1002,sn=1003,Kc=1004;var Tr=1005;var rn=1006,wo=1007;var Hn=1008;var pi=1009,wf=1010,Tf=1011,To=1012,Zc=1013,Is=1014,Qn=1015,Eo=1016,Jc=1017,$c=1018,Ao=1020,Ef=35902,Af=35899,Rf=1021,Cf=1022,Gn=1023,ho=1026,Ro=1027,Co=1028,Qc=1029,If=1030,eh=1031;var th=1033,el=33776,tl=33777,nl=33778,il=33779,nh=35840,ih=35841,sh=35842,rh=35843,oh=36196,ah=37492,lh=37496,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,_h=37817,yh=37818,vh=37819,bh=37820,Mh=37821,Sh=36492,wh=36494,Th=36495,Eh=36283,Ah=36284,Rh=36285,Ch=36286,Y0=2200,j0=2201,K0=2202,or=2300,ar=2301,dc=2302,tr=2400,nr=2401,ga=2402,Ih=2500,Z0=2501,Pf=0,sl=1,Io=2,J0=3200,$0=3201;var Ph=0,Q0=1,os="",Ft="srgb",on="srgb-linear",xa="linear",vt="srgb";var er=7680;var af=519,em=512,tm=513,nm=514,Lf=515,im=516,sm=517,rm=518,om=519,gc=35044;var Df="300 es",fi=2e3,_a=2001;var Ei=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ep=1234567,fa=Math.PI/180,lr=180/Math.PI;function Zn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function it(i,e,t){return Math.max(e,Math.min(t,i))}function Nf(i,e){return(i%e+e)%e}function ux(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function fx(i,e,t){return i!==e?(t-i)/(e-i):0}function da(i,e,t){return(1-t)*i+t*e}function dx(i,e,t,n){return da(i,e,1-Math.exp(-t*n))}function px(i,e=1){return e-Math.abs(Nf(i,e*2)-e)}function mx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function _x(i,e){return i+Math.random()*(e-i)}function yx(i){return i*(.5-Math.random())}function vx(i){i!==void 0&&(Ep=i);let e=Ep+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function bx(i){return i*fa}function Mx(i){return i*lr}function Sx(i){return(i&i-1)===0&&i!==0}function wx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ex(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ps={DEG2RAD:fa,RAD2DEG:lr,generateUUID:Zn,clamp:it,euclideanModulo:Nf,mapLinear:ux,inverseLerp:fx,lerp:da,damp:dx,pingpong:px,smoothstep:mx,smootherstep:gx,randInt:xx,randFloat:_x,randFloatSpread:yx,seededRandom:vx,degToRad:bx,radToDeg:Mx,isPowerOfTwo:Sx,ceilPowerOfTwo:wx,floorPowerOfTwo:Tx,setQuaternionFromProperEuler:Ex,normalize:yt,denormalize:ui},fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-a,p=l*f+c*d+h*g+u*_,S=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),E=Math.atan2(w,p*S);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let y=a*S;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ap.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ap.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ru.copy(this).projectOnVector(e),this.sub(Ru)}reflect(e){return this.sub(Ru.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new D,Ap=new Ht,Qe=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],S=s[1],x=s[4],y=s[7],w=s[2],E=s[5],M=s[8];return r[0]=o*_+a*S+l*w,r[3]=o*m+a*x+l*E,r[6]=o*p+a*y+l*M,r[1]=c*_+h*S+u*w,r[4]=c*m+h*x+u*E,r[7]=c*p+h*y+u*M,r[2]=f*_+d*S+g*w,r[5]=f*m+d*x+g*E,r[8]=f*p+d*y+g*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Cu.makeScale(e,t)),this}rotate(e){return this.premultiply(Cu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Cu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Cu=new Qe;function Uf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function am(){let i=uo("canvas");return i.style.display="block",i}var Rp={};function fo(i){i in Rp||(Rp[i]=!0,console.warn(i))}function lm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cp=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ip=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ax(){let i={enabled:!0,workingColorSpace:on,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===vt&&(s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(s.r=lo(s.r),s.g=lo(s.g),s.b=lo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===os?xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[on]:{primaries:e,whitePoint:n,transfer:xa,toXYZ:Cp,fromXYZ:Ip,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Cp,fromXYZ:Ip,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var lt=Ax();function Zi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wr===void 0&&(Wr=uo("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Wr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Zi(t[n]/255)*255):t[n]=Zi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rx=0,po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Iu(s[o].image)):r.push(Iu(s[o]))}else r=Iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Cx=0,Pu=new D,jt=class i extends Ei{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=rn,o=Hn,a=Gn,l=pi,c=i.DEFAULT_ANISOTROPY,h=os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Zn(),this.name="",this.source=new po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Sf;jt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,y=(d+1)/2,w=(p+1)/2,E=(h+f)/4,M=(u+_)/4,T=(g+m)/4;return x>y&&x>w?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=E/n,r=M/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-_)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_c=class extends Ei{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new jt(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new po(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends _c{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(r,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),Bl.subVectors(this.max,ea),Xr.subVectors(e.a,ea),qr.subVectors(e.b,ea),Yr.subVectors(e.c,ea),xs.subVectors(qr,Xr),_s.subVectors(Yr,qr),Zs.subVectors(Xr,Yr);let t=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Zs.z,Zs.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Zs.z,0,-Zs.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Zs.y,Zs.x,0];return!Lu(t,Xr,qr,Yr,Bl)||(t=[1,0,0,0,1,0,0,0,1],!Lu(t,Xr,qr,Yr,Bl))?!1:(kl.crossVectors(xs,_s),t=[kl.x,kl.y,kl.z],Lu(t,Xr,qr,Yr,Bl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gi=[new D,new D,new D,new D,new D,new D,new D,new D],li=new D,Ol=new zn,Xr=new D,qr=new D,Yr=new D,xs=new D,_s=new D,Zs=new D,ea=new D,Bl=new D,kl=new D,Js=new D;function Lu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Js.fromArray(i,r);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=e.dot(Js),c=t.dot(Js),h=n.dot(Js);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ix=new zn,ta=new D,Du=new D,Tn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ix.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ta,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(Du)),this.expandByPoint(ta.copy(e.center).sub(Du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wi=new D,Nu=new D,zl=new D,ys=new D,Uu=new D,Vl=new D,Fu=new D,ws=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nu.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(Nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(zl),a=ys.dot(this.direction),l=-ys.dot(zl),c=ys.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Nu).addScaledVector(zl,f),d}intersectSphere(e,t){Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){Uu.subVectors(t,e),Vl.subVectors(n,e),Fu.crossVectors(Uu,Vl);let o=this.direction.dot(Fu),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ys.subVectors(this.origin,e);let l=a*this.direction.dot(Vl.crossVectors(ys,Vl));if(l<0)return null;let c=a*this.direction.dot(Uu.cross(ys));if(c<0||l+c>o)return null;let h=-a*ys.dot(Fu);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),o=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Px,e,Lx)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),vs.crossVectors(n,On),vs.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),vs.crossVectors(n,On)),vs.normalize(),Hl.crossVectors(On,vs),s[0]=vs.x,s[4]=Hl.x,s[8]=On.x,s[1]=vs.y,s[5]=Hl.y,s[9]=On.y,s[2]=vs.z,s[6]=Hl.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],x=n[7],y=n[11],w=n[15],E=s[0],M=s[4],T=s[8],v=s[12],b=s[1],C=s[5],P=s[9],B=s[13],U=s[2],F=s[6],O=s[10],X=s[14],V=s[3],te=s[7],ae=s[11],J=s[15];return r[0]=o*E+a*b+l*U+c*V,r[4]=o*M+a*C+l*F+c*te,r[8]=o*T+a*P+l*O+c*ae,r[12]=o*v+a*B+l*X+c*J,r[1]=h*E+u*b+f*U+d*V,r[5]=h*M+u*C+f*F+d*te,r[9]=h*T+u*P+f*O+d*ae,r[13]=h*v+u*B+f*X+d*J,r[2]=g*E+_*b+m*U+p*V,r[6]=g*M+_*C+m*F+p*te,r[10]=g*T+_*P+m*O+p*ae,r[14]=g*v+_*B+m*X+p*J,r[3]=S*E+x*b+y*U+w*V,r[7]=S*M+x*C+y*F+w*te,r[11]=S*T+x*P+y*O+w*ae,r[15]=S*v+x*B+y*X+w*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+_*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+m*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],S=u*m*c-_*f*c+_*l*d-a*m*d-u*l*p+a*f*p,x=g*f*c-h*m*c-g*l*d+o*m*d+h*l*p-o*f*p,y=h*_*c-g*u*c+g*a*d-o*_*d-h*a*p+o*u*p,w=g*u*l-h*_*l-g*a*f+o*_*f+h*a*m-o*u*m,E=t*S+n*x+s*y+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return e[0]=S*M,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*p-n*f*p)*M,e[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*M,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*M,e[4]=x*M,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*M,e[6]=(g*l*r-o*m*r-g*s*c+t*m*c+o*s*p-t*l*p)*M,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*M,e[8]=y*M,e[9]=(g*u*r-h*_*r-g*n*d+t*_*d+h*n*p-t*u*p)*M,e[10]=(o*_*r-g*a*r+g*n*c-t*_*c-o*n*p+t*a*p)*M,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*M,e[12]=w*M,e[13]=(h*_*s-g*u*s+g*n*f-t*_*f-h*n*m+t*u*m)*M,e[14]=(g*a*s-o*_*s-g*n*l+t*_*l+o*n*m-t*a*m)*M,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*M,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,p=a*u,S=l*c,x=l*h,y=l*u,w=n.x,E=n.y,M=n.z;return s[0]=(1-(_+p))*w,s[1]=(d+y)*w,s[2]=(g-x)*w,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(f+p))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+x)*M,s[9]=(m-S)*M,s[10]=(1-(f+_))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),a=jr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ci.copy(this);let c=1/r,h=1/o,u=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=h,ci.elements[5]*=h,ci.elements[6]*=h,ci.elements[8]*=u,ci.elements[9]*=u,ci.elements[10]*=u,t.setFromRotationMatrix(ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===fi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===_a)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=fi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===fi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===_a)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jr=new D,ci=new Je,Px=new D(0,0,0),Lx=new D(1,1,1),vs=new D,Hl=new D,On=new D,Pp=new Je,Lp=new Ht,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-it(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(it(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(it(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dx=0,Dp=new D,Kr=new Ht,Xi=new Je,Gl=new D,na=new D,Nx=new D,Ux=new Ht,Np=new D(1,0,0),Up=new D(0,1,0),Fp=new D(0,0,1),Op={type:"added"},Fx={type:"removed"},Zr={type:"childadded",child:null},Ou={type:"childremoved",child:null},Tt=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new En,n=new Ht,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new Qe}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(Np,e)}rotateY(e){return this.rotateOnAxis(Up,e)}rotateZ(e){return this.rotateOnAxis(Fp,e)}translateOnAxis(e,t){return Dp.copy(e).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Np,e)}translateY(e){return this.translateOnAxis(Up,e)}translateZ(e){return this.translateOnAxis(Fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gl.copy(e):Gl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(na,Gl,this.up):Xi.lookAt(Gl,na,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Op),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),Ou.child=e,this.dispatchEvent(Ou),Ou.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Op),Zr.child=e,this.dispatchEvent(Zr),Zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Tt.DEFAULT_UP=new D(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new D,qi=new D,Bu=new D,Yi=new D,Jr=new D,$r=new D,Bp=new D,ku=new D,zu=new D,Vu=new D,Hu=new ct,Gu=new ct,Wu=new ct,Ki=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){hi.subVectors(s,t),qi.subVectors(n,t),Bu.subVectors(e,t);let o=hi.dot(hi),a=hi.dot(qi),l=hi.dot(Bu),c=qi.dot(qi),h=qi.dot(Bu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Hu.setScalar(0),Gu.setScalar(0),Wu.setScalar(0),Hu.fromBufferAttribute(e,t),Gu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Hu,r.x),o.addScaledVector(Gu,r.y),o.addScaledVector(Wu,r.z),o}static isFrontFacing(e,t,n,s){return hi.subVectors(n,t),qi.subVectors(e,t),hi.cross(qi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),hi.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Jr.subVectors(s,n),$r.subVectors(r,n),ku.subVectors(e,n);let l=Jr.dot(ku),c=$r.dot(ku);if(l<=0&&c<=0)return t.copy(n);zu.subVectors(e,s);let h=Jr.dot(zu),u=$r.dot(zu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Jr,o);Vu.subVectors(e,r);let d=Jr.dot(Vu),g=$r.dot(Vu);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector($r,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Bp.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(Bp,a);let p=1/(m+_+f);return o=_*p,a=f*p,t.copy(n).addScaledVector(Jr,o).addScaledVector($r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=Nf(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xu(o,r,e+1/3),this.g=Xu(o,r,e),this.b=Xu(o,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zi(e.r),this.g=Zi(e.g),this.b=Zi(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return lt.workingToColorSpace(pn.copy(this),e),Math.round(it(pn.r*255,0,255))*65536+Math.round(it(pn.g*255,0,255))*256+Math.round(it(pn.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(pn.copy(this),t);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Ft){lt.workingToColorSpace(pn.copy(this),e);let t=pn.r,n=pn.g,s=pn.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Wl);let n=da(bs.h,Wl.h,t),s=da(bs.s,Wl.s,t),r=da(bs.l,Wl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Pe;Pe.NAMES=cm;var Ox=0,gn=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Zn(),this.name="",this.type="Material",this.blending=sr,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pc,this.blendDst=mc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=af,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pc&&(n.blendSrc=this.blendSrc),this.blendDst!==mc&&(n.blendDst=this.blendDst),this.blendEquation!==Ss&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==af&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(n.stencilFail=this.stencilFail),this.stencilZFail!==er&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Kt=class extends gn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var zt=new D,Xl=new fe,Bx=0,Gt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xl.fromBufferAttribute(this,t),Xl.applyMatrix3(e),this.setXY(t,Xl.x,Xl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gc&&(e.usage=this.usage),e}};var cr=class extends Gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends Gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},kx=0,jn=new Je,qu=new Tt,Qr=new D,Bn=new zn,ia=new zn,Qt=new D,pt=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kx++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uf(e)?va:cr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Bn.min,ia.min),Bn.expandByPoint(Qt),Qt.addVectors(Bn.max,ia.max),Bn.expandByPoint(Qt)):(Bn.expandByPoint(ia.min),Bn.expandByPoint(ia.max))}Bn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(Qr.fromBufferAttribute(e,c),Qt.add(Qr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new D,l[T]=new D;let c=new D,h=new D,u=new D,f=new fe,d=new fe,g=new fe,_=new D,m=new D;function p(T,v,b){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[T].add(_),a[v].add(_),a[b].add(_),l[T].add(m),l[v].add(m),l[b].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,v=S.length;T<v;++T){let b=S[T],C=b.start,P=b.count;for(let B=C,U=C+P;B<U;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let x=new D,y=new D,w=new D,E=new D;function M(T){w.fromBufferAttribute(s,T),E.copy(w);let v=a[T];x.copy(v),x.sub(w.multiplyScalar(w.dot(v))).normalize(),y.crossVectors(E,v);let C=y.dot(l[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,C)}for(let T=0,v=S.length;T<v;++T){let b=S[T],C=b.start,P=b.count;for(let B=C,U=C+P;B<U;B+=3)M(e.getX(B+0)),M(e.getX(B+1)),M(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Gt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},kp=new Je,$s=new ws,ql=new Tn,zp=new D,Yl=new D,jl=new D,Kl=new D,Yu=new D,Zl=new D,Vp=new D,Jl=new D,rt=class extends Tt{constructor(e=new pt,t=new Kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Yu.fromBufferAttribute(u,e),o?Zl.addScaledVector(Yu,h):Zl.addScaledVector(Yu.sub(t),h))}t.add(Zl)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ql.copy(n.boundingSphere),ql.applyMatrix4(r),$s.copy(e.ray).recast(e.near),!(ql.containsPoint($s.origin)===!1&&($s.intersectSphere(ql,zp)===null||$s.origin.distanceToSquared(zp)>(e.far-e.near)**2))&&(kp.copy(r).invert(),$s.copy(e.ray).applyMatrix4(kp),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),x=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,w=x;y<w;y+=3){let E=a.getX(y),M=a.getX(y+1),T=a.getX(y+2);s=$l(this,p,e,n,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);s=$l(this,o,e,n,c,h,u,S,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=S,w=x;y<w;y+=3){let E=y,M=y+1,T=y+2;s=$l(this,p,e,n,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let S=m,x=m+1,y=m+2;s=$l(this,o,e,n,c,h,u,S,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function zx(i,e,t,n,s,r,o,a){let l;if(e.side===an?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===kn,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:i}}function $l(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Yl),i.getVertexPosition(l,jl),i.getVertexPosition(c,Kl);let h=zx(i,e,t,n,Yl,jl,Kl,Vp);if(h){let u=new D;Ki.getBarycoord(Vp,Yl,jl,Kl,u),s&&(h.uv=Ki.getInterpolatedAttribute(s,a,l,c,u,new fe)),r&&(h.uv1=Ki.getInterpolatedAttribute(r,a,l,c,u,new fe)),o&&(h.normal=Ki.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};Ki.getNormal(Yl,jl,Kl,f.normal),h.face=f,h.barycoord=u}return h}var Ai=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function g(_,m,p,S,x,y,w,E,M,T,v){let b=y/M,C=w/T,P=y/2,B=w/2,U=E/2,F=M+1,O=T+1,X=0,V=0,te=new D;for(let ae=0;ae<O;ae++){let J=ae*C-B;for(let Ae=0;Ae<F;Ae++){let Le=Ae*b-P;te[_]=Le*S,te[m]=J*x,te[p]=U,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[p]=E>0?1:-1,h.push(te.x,te.y,te.z),u.push(Ae/M),u.push(1-ae/T),X+=1}}for(let ae=0;ae<T;ae++)for(let J=0;J<M;J++){let Ae=f+J+F*ae,Le=f+J+F*(ae+1),Oe=f+(J+1)+F*(ae+1),De=f+(J+1)+F*ae;l.push(Ae,Le,De),l.push(Le,Oe,De),V+=6}a.addGroup(d,V,v),d+=V,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Er(i[t]);for(let s in n)e[s]=n[s]}return e}function Vx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ff(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var hm={clone:Er,merge:xn},Hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pt=class extends gn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hx,this.fragmentShader=Gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=Vx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ba=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ms=new D,Hp=new fe,Gp=new fe,Vt=class extends ba{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ms.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z),Ms.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ms.x,Ms.y).multiplyScalar(-e/Ms.z)}getViewSize(e,t){return this.getViewBounds(e,Hp,Gp),t.subVectors(Gp,Hp)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,vc=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(eo,to,e,t);s.layers=this.layers,this.add(s);let r=new Vt(eo,to,e,t);r.layers=this.layers,this.add(r);let o=new Vt(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new Vt(eo,to,e,t);a.layers=this.layers,this.add(a);let l=new Vt(eo,to,e,t);l.layers=this.layers,this.add(l);let c=new Vt(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ma=class extends jt{constructor(e=[],t=Sr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},bc=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ai(5,5,5),r=new Pt({name:"CubemapFromEquirect",uniforms:Er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ss});r.uniforms.tEquirect.value=t;let o=new rt(s,r),a=t.minFilter;return t.minFilter===Hn&&(t.minFilter=rn),new vc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},mn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wx={type:"move"},go=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wx)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Ts=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new D,Es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ri=class extends gn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,sa=new D,io=new D,so=new D,ro=new fe,ra=new fe,um=new Je,Ql=new D,oa=new D,ec=new D,Wp=new fe,ju=new fe,Xp=new fe,Ji=class extends Tt{constructor(e=new Ri){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new hr(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new Es(n,3,0,!1)),no.setAttribute("uv",new Es(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),so.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-so.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tc(Ql.set(-.5,-.5,0),so,o,io,s,r),tc(oa.set(.5,-.5,0),so,o,io,s,r),tc(ec.set(.5,.5,0),so,o,io,s,r),Wp.set(0,0),ju.set(1,0),Xp.set(1,1);let a=e.ray.intersectTriangle(Ql,oa,ec,!1,sa);if(a===null&&(tc(oa.set(-.5,.5,0),so,o,io,s,r),ju.set(0,1),a=e.ray.intersectTriangle(Ql,ec,oa,!1,sa),a===null))return;let l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:Ki.getInterpolation(sa,Ql,oa,ec,Wp,ju,Xp,new fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function tc(i,e,t,n,s,r){ro.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ra.x=r*ro.x-s*ro.y,ra.y=s*ro.x+r*ro.y):ra.copy(ro),i.copy(e),i.x+=ra.x,i.y+=ra.y,i.applyMatrix4(um)}var qp=new D,Yp=new ct,jp=new ct,Xx=new D,Kp=new Je,nc=new D,Ku=new Tn,Zp=new Je,Zu=new ws,ur=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=of,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new zn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingBox.expandByPoint(nc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,nc),this.boundingSphere.expandByPoint(nc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ku.copy(this.boundingSphere),Ku.applyMatrix4(s),e.ray.intersectsSphere(Ku)!==!1&&(Zp.copy(s).invert(),Zu.copy(e.ray).applyMatrix4(Zp),!(this.boundingBox!==null&&Zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===of?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===q0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Yp.fromBufferAttribute(s.attributes.skinIndex,e),jp.fromBufferAttribute(s.attributes.skinWeight,e),qp.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=jp.getComponent(r);if(o!==0){let a=Yp.getComponent(r);Kp.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Xx.copy(qp).applyMatrix4(Kp),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},xo=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},fr=class extends jt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=sn,h=sn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jp=new Je,qx=new Je,Sa=class i{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:qx;Jp.multiplyMatrices(a,t[r]),Jp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fr(t,e,e,Gn,Qn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new xo),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},As=class extends Gt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new Je,$p=new Je,ic=[],Qp=new zn,Yx=new Je,aa=new rt,la=new Tn,dr=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),Qp.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Qp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),la.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,oo),$p.multiplyMatrices(n,oo),aa.matrixWorld=$p,aa.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=r,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fr(new Float32Array(s*this.count),s,this.count,Co,Qn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ju=new D,jx=new D,Kx=new Qe,Kn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ju.subVectors(n,t).cross(jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ju),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kx.getNormalMatrix(e),s=this.coplanarPoint(Ju).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qs=new Tn,Zx=new fe(.5,.5),sc=new D,_o=class{constructor(e=new Kn,t=new Kn,n=new Kn,s=new Kn,r=new Kn,o=new Kn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],x=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-g,w-S).normalize(),s[1].setComponents(c+o,d+h,p+g,w+S).normalize(),s[2].setComponents(c+a,d+u,p+_,w+x).normalize(),s[3].setComponents(c-a,d-u,p-_,w-x).normalize(),n)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,w-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,w-y).normalize(),t===fi)s[5].setComponents(c+l,d+f,p+m,w+y).normalize();else if(t===_a)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){Qs.center.set(0,0,0);let t=Zx.distanceTo(e.center);return Qs.radius=.7071067811865476+t,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var pr=class extends gn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mc=new D,Sc=new D,e0=new Je,ca=new ws,rc=new Tn,$u=new D,t0=new D,mr=class extends Tt{constructor(e=new pt,t=new pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Mc.fromBufferAttribute(t,s-1),Sc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mc.distanceTo(Sc);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;e0.copy(s).invert(),ca.copy(e.ray).applyMatrix4(e0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),S=h.getX(_+1),x=oc(this,e,ca,l,p,S,_);x&&t.push(x)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=oc(this,e,ca,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let p=oc(this,e,ca,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=oc(this,e,ca,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Mc.fromBufferAttribute(a,s),Sc.fromBufferAttribute(a,r),t.distanceSqToSegment(Mc,Sc,$u,t0)>n)return;$u.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($u);if(!(c<e.near||c>e.far))return{distance:c,point:t0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var n0=new D,i0=new D,yo=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)n0.fromBufferAttribute(t,s),i0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+n0.distanceTo(i0);e.setAttribute("lineDistance",new je(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},wa=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Rs=class extends gn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},s0=new Je,lf=new ws,ac=new Tn,lc=new D,$i=class extends Tt{constructor(e=new pt,t=new Rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;s0.copy(s).invert(),lf.copy(e.ray).applyMatrix4(s0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);lc.fromBufferAttribute(u,m),r0(lc,m,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,_=d;g<_;g++)lc.fromBufferAttribute(u,g),r0(lc,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function r0(i,e,t,n,s,r,o){let a=lf.distanceSqToPoint(i);if(a<t){let l=new D;lf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qi=class extends jt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ta=class extends jt{constructor(e,t,n=Is,s,r,o,a=sn,l=sn,c,h=ho,u=1){if(h!==ho&&h!==Ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var gr=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},xr=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;S(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(f,3)),this.setAttribute("uv",new je(d,2));function S(){let y=new D,w=new D,E=0,M=(t-e)/n;for(let T=0;T<=r;T++){let v=[],b=T/r,C=b*(t-e)+e;for(let P=0;P<=s;P++){let B=P/s,U=B*l+a,F=Math.sin(U),O=Math.cos(U);w.x=C*F,w.y=-b*n+m,w.z=C*O,u.push(w.x,w.y,w.z),y.set(F,M,O).normalize(),f.push(y.x,y.y,y.z),d.push(B,1-b),v.push(g++)}_.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let b=_[v][T],C=_[v+1][T],P=_[v+1][T+1],B=_[v][T+1];(e>0||v!==0)&&(h.push(b,C,B),E+=3),(t>0||v!==r-1)&&(h.push(C,P,B),E+=3)}c.addGroup(p,E,0),p+=E}function x(y){let w=g,E=new fe,M=new D,T=0,v=y===!0?e:t,b=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let P=0;P<=s;P++){let U=P/s*l+a,F=Math.cos(U),O=Math.sin(U);M.x=v*O,M.y=m*b,M.z=v*F,u.push(M.x,M.y,M.z),f.push(0,b,0),E.x=F*.5+.5,E.y=O*.5*b+.5,d.push(E.x,E.y),g++}for(let P=0;P<s;P++){let B=w+P,U=C+P;y===!0?h.push(U,U+1,B):h.push(U+1,U,B),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Aa=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let x=new D,y=new D,w=new D;for(let E=0;E<t.length;E+=3)d(t[E+0],x),d(t[E+1],y),d(t[E+2],w),l(x,y,w,S)}function l(S,x,y,w){let E=w+1,M=[];for(let T=0;T<=E;T++){M[T]=[];let v=S.clone().lerp(y,T/E),b=x.clone().lerp(y,T/E),C=E-T;for(let P=0;P<=C;P++)P===0&&T===E?M[T][P]=v:M[T][P]=v.clone().lerp(b,P/C)}for(let T=0;T<E;T++)for(let v=0;v<2*(E-T)-1;v++){let b=Math.floor(v/2);v%2===0?(f(M[T][b+1]),f(M[T+1][b]),f(M[T][b])):(f(M[T][b+1]),f(M[T+1][b+1]),f(M[T+1][b]))}}function c(S){let x=new D;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(S),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let S=new D;for(let x=0;x<r.length;x+=3){S.x=r[x+0],S.y=r[x+1],S.z=r[x+2];let y=m(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(y,1-w)}g(),u()}function u(){for(let S=0;S<o.length;S+=6){let x=o[S+0],y=o[S+2],w=o[S+4],E=Math.max(x,y,w),M=Math.min(x,y,w);E>.9&&M<.1&&(x<.2&&(o[S+0]+=1),y<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,x){let y=S*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){let S=new D,x=new D,y=new D,w=new D,E=new fe,M=new fe,T=new fe;for(let v=0,b=0;v<r.length;v+=9,b+=6){S.set(r[v+0],r[v+1],r[v+2]),x.set(r[v+3],r[v+4],r[v+5]),y.set(r[v+6],r[v+7],r[v+8]),E.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),w.copy(S).add(x).add(y).divideScalar(3);let C=m(w);_(E,b+0,S,C),_(M,b+2,x,C),_(T,b+4,y,C)}}function _(S,x,y,w){w<0&&S.x===1&&(o[x]=S.x-1),y.x===0&&y.z===0&&(o[x]=w/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new fe:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Je;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(it(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(it(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},vo=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},wc=class extends vo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Of(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var cc=new D,Qu=new Of,ef=new Of,tf=new Of,Ci=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(cc.subVectors(s[0],s[1]).add(s[0]),c=cc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(cc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Qu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),ef.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),tf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Qu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ef.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),tf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Qu.calc(l),ef.calc(l),tf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function o0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Jx(i,e){let t=1-i;return t*t*e}function $x(i,e){return 2*(1-i)*i*e}function Qx(i,e){return i*i*e}function pa(i,e,t,n){return Jx(i,e)+$x(i,t)+Qx(i,n)}function e1(i,e){let t=1-i;return t*t*t*e}function t1(i,e){let t=1-i;return 3*t*t*i*e}function n1(i,e){return 3*(1-i)*i*i*e}function i1(i,e){return i*i*i*e}function ma(i,e,t,n,s){return e1(i,e)+t1(i,t)+n1(i,n)+i1(i,s)}var Ra=class extends Vn{constructor(e=new fe,t=new fe,n=new fe,s=new fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Vn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y),ma(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ca=class extends Vn{constructor(e=new fe,t=new fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ec=class extends Vn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends Vn{constructor(e=new fe,t=new fe,n=new fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new fe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Vn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y),pa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new fe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(o0(a,l.x,c.x,h.x,u.x),o0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new fe().fromArray(s))}return this}},cf=Object.freeze({__proto__:null,ArcCurve:wc,CatmullRomCurve3:Ci,CubicBezierCurve:Ra,CubicBezierCurve3:Tc,EllipseCurve:vo,LineCurve:Ca,LineCurve3:Ec,QuadraticBezierCurve:Ia,QuadraticBezierCurve3:Ac,SplineCurve:Pa}),Rc=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new cf[s.type]().fromJSON(s))}return this}},La=class extends Rc{constructor(e){super(),this.type="Path",this.currentPoint=new fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ca(this.currentPoint.clone(),new fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ia(this.currentPoint.clone(),new fe(e,t),new fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ra(this.currentPoint.clone(),new fe(e,t),new fe(n,s),new fe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new vo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bo=class extends La{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new La().fromJSON(s))}return this}};function s1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=fm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=c1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Da(r,o,t,a,l,c,0),o}function fm(i,e,t,n,s){let r;if(s===v1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=a0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=a0(o/n|0,i[o],i[o+1],r);return r&&Mo(r,r.next)&&(Ua(r),r=r.next),r}function _r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Mo(t,t.next)||Nt(t.prev,t,t.next)===0)){if(Ua(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Da(i,e,t,n,s,r,o){if(!i)return;!o&&r&&p1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?o1(i,n,s,r):r1(i)){e.push(l.i,i.i,c.i),Ua(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=a1(_r(i),e),Da(i,e,t,n,s,r,2)):o===2&&l1(i,e,t,n,s,r):Da(_r(i),e,t,n,s,r,1);break}}}function r1(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&ua(s,a,r,l,o,c,g.x,g.y)&&Nt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function o1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),p=hf(d,g,e,t,n),S=hf(_,m,e,t,n),x=i.prevZ,y=i.nextZ;for(;x&&x.z>=p&&y&&y.z<=S;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ua(a,h,l,u,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ua(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==o&&ua(a,h,l,u,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&ua(a,h,l,u,c,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function a1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Mo(n,s)&&pm(n,t,t.next,s)&&Na(n,s)&&Na(s,n)&&(e.push(n.i,t.i,s.i),Ua(t),Ua(t.next),t=i=s),t=t.next}while(t!==i);return _r(t)}function l1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x1(o,a)){let l=mm(o,a);o=_r(o,o.next),l=_r(l,l.next),Da(o,e,t,n,s,r,0),Da(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function c1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=fm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(g1(c))}s.sort(h1);for(let r=0;r<s.length;r++)t=u1(s[r],t);return t}function h1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function u1(i,e){let t=f1(i,e);if(!t)return e;let n=mm(t,i);return _r(n,n.next),_r(t,t.next)}function f1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Mo(i,t))return t;do{if(Mo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Na(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&d1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function d1(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function p1(i,e,t,n){let s=i;do s.z===0&&(s.z=hf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,m1(s)}function m1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function hf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function g1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ua(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dm(i,e,t,n,s,r,o,a)}function x1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_1(i,e)&&(Na(i,e)&&Na(e,i)&&y1(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Mo(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Mo(i,e){return i.x===e.x&&i.y===e.y}function pm(i,e,t,n){let s=uc(Nt(i,e,t)),r=uc(Nt(i,e,n)),o=uc(Nt(t,n,i)),a=uc(Nt(t,n,e));return!!(s!==r&&o!==a||s===0&&hc(i,t,e)||r===0&&hc(i,n,e)||o===0&&hc(t,i,n)||a===0&&hc(t,e,n))}function hc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function uc(i){return i>0?1:i<0?-1:0}function _1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&pm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Na(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function y1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function mm(i,e){let t=uf(i.i,i.x,i.y),n=uf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function a0(i,e,t,n){let s=uf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ua(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function v1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ff=class{static triangulate(e,t,n=2){return s1(e,t,n)}},ir=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];l0(e),c0(n,e);let o=e.length;t.forEach(l0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,c0(n,t[l]);let a=ff.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function l0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function c0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fa=class i extends pt{constructor(e=new bo([new fe(.5,.5),new fe(-.5,.5),new fe(-.5,-.5),new fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:b1,x,y=!1,w,E,M,T;p&&(x=p.getSpacedPoints(h),y=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new D,M=new D,T=new D),f||(m=0,d=0,g=0,_=0);let v=a.extractPoints(c),b=v.shape,C=v.holes;if(!ir.isClockWise(b)){b=b.reverse();for(let ce=0,ne=C.length;ce<ne;ce++){let ie=C[ce];ir.isClockWise(ie)&&(C[ce]=ie.reverse())}}function B(ce){let ie=10000000000000001e-36,se=ce[0];for(let ve=1;ve<=ce.length;ve++){let ue=ve%ce.length,me=ce[ue],Ze=me.x-se.x,Ge=me.y-se.y,I=Ze*Ze+Ge*Ge,A=Math.max(Math.abs(me.x),Math.abs(me.y),Math.abs(se.x),Math.abs(se.y)),W=ie*A*A;if(I<=W){ce.splice(ue,1),ve--;continue}se=me}}B(b),C.forEach(B);let U=C.length,F=b;for(let ce=0;ce<U;ce++){let ne=C[ce];b=b.concat(ne)}function O(ce,ne,ie){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ne,ie)}let X=b.length;function V(ce,ne,ie){let se,ve,ue,me=ce.x-ne.x,Ze=ce.y-ne.y,Ge=ie.x-ce.x,I=ie.y-ce.y,A=me*me+Ze*Ze,W=me*I-Ze*Ge;if(Math.abs(W)>Number.EPSILON){let Z=Math.sqrt(A),le=Math.sqrt(Ge*Ge+I*I),$=ne.x-Ze/Z,Ne=ne.y+me/Z,L=ie.x-I/le,z=ie.y+Ge/le,q=((L-$)*I-(z-Ne)*Ge)/(me*I-Ze*Ge);se=$+me*q-ce.x,ve=Ne+Ze*q-ce.y;let Y=se*se+ve*ve;if(Y<=2)return new fe(se,ve);ue=Math.sqrt(Y/2)}else{let Z=!1;me>Number.EPSILON?Ge>Number.EPSILON&&(Z=!0):me<-Number.EPSILON?Ge<-Number.EPSILON&&(Z=!0):Math.sign(Ze)===Math.sign(I)&&(Z=!0),Z?(se=-Ze,ve=me,ue=Math.sqrt(A)):(se=me,ve=Ze,ue=Math.sqrt(A/2))}return new fe(se/ue,ve/ue)}let te=[];for(let ce=0,ne=F.length,ie=ne-1,se=ce+1;ce<ne;ce++,ie++,se++)ie===ne&&(ie=0),se===ne&&(se=0),te[ce]=V(F[ce],F[ie],F[se]);let ae=[],J,Ae=te.concat();for(let ce=0,ne=U;ce<ne;ce++){let ie=C[ce];J=[];for(let se=0,ve=ie.length,ue=ve-1,me=se+1;se<ve;se++,ue++,me++)ue===ve&&(ue=0),me===ve&&(me=0),J[se]=V(ie[se],ie[ue],ie[me]);ae.push(J),Ae=Ae.concat(J)}let Le;if(m===0)Le=ir.triangulateShape(F,C);else{let ce=[],ne=[];for(let ie=0;ie<m;ie++){let se=ie/m,ve=d*Math.cos(se*Math.PI/2),ue=g*Math.sin(se*Math.PI/2)+_;for(let me=0,Ze=F.length;me<Ze;me++){let Ge=O(F[me],te[me],ue);Re(Ge.x,Ge.y,-ve),se===0&&ce.push(Ge)}for(let me=0,Ze=U;me<Ze;me++){let Ge=C[me];J=ae[me];let I=[];for(let A=0,W=Ge.length;A<W;A++){let Z=O(Ge[A],J[A],ue);Re(Z.x,Z.y,-ve),se===0&&I.push(Z)}se===0&&ne.push(I)}}Le=ir.triangulateShape(ce,ne)}let Oe=Le.length,De=g+_;for(let ce=0;ce<X;ce++){let ne=f?O(b[ce],Ae[ce],De):b[ce];y?(M.copy(w.normals[0]).multiplyScalar(ne.x),E.copy(w.binormals[0]).multiplyScalar(ne.y),T.copy(x[0]).add(M).add(E),Re(T.x,T.y,T.z)):Re(ne.x,ne.y,0)}for(let ce=1;ce<=h;ce++)for(let ne=0;ne<X;ne++){let ie=f?O(b[ne],Ae[ne],De):b[ne];y?(M.copy(w.normals[ce]).multiplyScalar(ie.x),E.copy(w.binormals[ce]).multiplyScalar(ie.y),T.copy(x[ce]).add(M).add(E),Re(T.x,T.y,T.z)):Re(ie.x,ie.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let ne=ce/m,ie=d*Math.cos(ne*Math.PI/2),se=g*Math.sin(ne*Math.PI/2)+_;for(let ve=0,ue=F.length;ve<ue;ve++){let me=O(F[ve],te[ve],se);Re(me.x,me.y,u+ie)}for(let ve=0,ue=C.length;ve<ue;ve++){let me=C[ve];J=ae[ve];for(let Ze=0,Ge=me.length;Ze<Ge;Ze++){let I=O(me[Ze],J[Ze],se);y?Re(I.x,I.y+x[h-1].y,x[h-1].x+ie):Re(I.x,I.y,u+ie)}}}ee(),re();function ee(){let ce=s.length/3;if(f){let ne=0,ie=X*ne;for(let se=0;se<Oe;se++){let ve=Le[se];be(ve[2]+ie,ve[1]+ie,ve[0]+ie)}ne=h+m*2,ie=X*ne;for(let se=0;se<Oe;se++){let ve=Le[se];be(ve[0]+ie,ve[1]+ie,ve[2]+ie)}}else{for(let ne=0;ne<Oe;ne++){let ie=Le[ne];be(ie[2],ie[1],ie[0])}for(let ne=0;ne<Oe;ne++){let ie=Le[ne];be(ie[0]+X*h,ie[1]+X*h,ie[2]+X*h)}}n.addGroup(ce,s.length/3-ce,0)}function re(){let ce=s.length/3,ne=0;de(F,ne),ne+=F.length;for(let ie=0,se=C.length;ie<se;ie++){let ve=C[ie];de(ve,ne),ne+=ve.length}n.addGroup(ce,s.length/3-ce,1)}function de(ce,ne){let ie=ce.length;for(;--ie>=0;){let se=ie,ve=ie-1;ve<0&&(ve=ce.length-1);for(let ue=0,me=h+m*2;ue<me;ue++){let Ze=X*ue,Ge=X*(ue+1),I=ne+se+Ze,A=ne+ve+Ze,W=ne+ve+Ge,Z=ne+se+Ge;He(I,A,W,Z)}}}function Re(ce,ne,ie){l.push(ce),l.push(ne),l.push(ie)}function be(ce,ne,ie){ht(ce),ht(ne),ht(ie);let se=s.length/3,ve=S.generateTopUV(n,s,se-3,se-2,se-1);N(ve[0]),N(ve[1]),N(ve[2])}function He(ce,ne,ie,se){ht(ce),ht(ne),ht(se),ht(ne),ht(ie),ht(se);let ve=s.length/3,ue=S.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);N(ue[0]),N(ue[1]),N(ue[3]),N(ue[1]),N(ue[2]),N(ue[3])}function ht(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function N(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return M1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new cf[s.type]().fromJSON(s)),new i(n,e.options)}},b1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new fe(r,o),new fe(a,l),new fe(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new fe(o,1-l),new fe(c,1-u),new fe(f,1-g),new fe(_,1-p)]:[new fe(a,1-l),new fe(h,1-u),new fe(d,1-g),new fe(m,1-p)]}};function M1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Oa=class i extends Aa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ba=class i extends Aa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ii=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-S,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let x=S+c*p,y=S+c*(p+1),w=S+1+c*(p+1),E=S+1+c*p;d.push(x,y,E),d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ka=class i extends pt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new D,g=new fe;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let S=p+m,x=S,y=S+n+1,w=S+n+2,E=S+1;a.push(x,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yr=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let S=[],x=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&l===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(E+y,1-x),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let x=h[p][S+1],y=h[p][S],w=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&d.push(x,y,E),(p!==n-1||l<Math.PI)&&d.push(y,w,E)}this.setIndex(d),this.setAttribute("position",new je(g,3)),this.setAttribute("normal",new je(_,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var za=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new D,u=new D,f=new D;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let _=g/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var vr=class extends gn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},An=class extends vr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new fe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return it(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Va=class extends gn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Cc=class extends gn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends gn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function S1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function w1(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function h0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Pc=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:tr,endingEnd:tr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case nr:r=e,a=2*t-n;break;case ga:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nr:o=e,l=2*n-t;break;case ga:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,S=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,x=(-1-d)*m+(1.5+d)*_+.5*g,y=d*m-d*_;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+S*o[c+w]+x*o[l+w]+y*o[u+w];return r}},Ha=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Lc=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fc(t,this.TimeBufferType),this.values=fc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fc(e.times,Array),values:fc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case dc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&S1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Rn.prototype.ValueTypeName="";Rn.prototype.TimeBufferType=Float32Array;Rn.prototype.ValueBufferType=Float32Array;Rn.prototype.DefaultInterpolation=ar;var ts=class extends Rn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=or;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="color";var Pi=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Pi.prototype.ValueTypeName="number";var Dc=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ht.slerpFlat(r,0,o,c-a,o,c,l);return r}},Li=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Rn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=or;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends Rn{constructor(e,t,n,s){super(e,t,n,s)}};Di.prototype.ValueTypeName="vector";var br=class{constructor(e="",t=-1,n=[],s=Ih){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(E1(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Rn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=w1(l);l=h0(l,1,h),c=h0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Pi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,g,_){if(d.length!==0){let m=[],p=[];gm(d,m,p,g),m.length!==0&&_.push(new u(f,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let _=0;_<f[g].morphTargets.length;_++)d[f[g].morphTargets[_]]=-1;for(let _ in d){let m=[],p=[];for(let S=0;S!==f[g].morphTargets.length;++S){let x=f[g];m.push(x.time),p.push(x.morphTarget===_?1:0)}s.push(new Pi(".morphTargetInfluence["+_+"]",m,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(Di,d+".position",f,"pos",s),n(Li,d+".quaternion",f,"rot",s),n(Di,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function T1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Pi;case"vector":case"vector2":case"vector3":case"vector4":return Di;case"color":return Ga;case"quaternion":return Li;case"bool":case"boolean":return ts;case"string":return ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function E1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=T1(i.type);if(i.times===void 0){let t=[],n=[];gm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},xm=new Nc,Ni=class{constructor(e){this.manager=e!==void 0?e:xm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var ji={},df=class extends Error{constructor(e,t){super(e),this.response=t}},So=class extends Ni{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ji[e]!==void 0){ji[e].push({onLoad:t,onProgress:n,onError:s});return}ji[e]=[],ji[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=ji[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,g=d!==0,_=0,m=new ReadableStream({start(p){S();function S(){u.read().then(({done:x,value:y})=>{if(x)p.close();else{_+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:d});for(let E=0,M=h.length;E<M;E++){let T=h[E];T.onProgress&&T.onProgress(w)}p.enqueue(y),S()}},x=>{p.error(x)})}}});return new Response(m)}else throw new df(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(g=>d.decode(g))}}}).then(c=>{wi.add(`file:${e}`,c);let h=ji[e];delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=ji[e];if(h===void 0)throw this.manager.itemError(e),c;delete ji[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ao=new WeakMap,Uc=class extends Ni{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ao.get(o);u===void 0&&(u=[],ao.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=uo("img");function l(){h(),t&&t(this);let u=ao.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}ao.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),wi.remove(`image:${e}`);let f=ao.get(this)||[];for(let d=0;d<f.length;d++){let g=f[d];g.onError&&g.onError(u)}ao.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),wi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Wa=class extends Ni{constructor(e){super(e)}load(e,t,n,s){let r=new jt,o=new Uc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Mr=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xa=class extends Mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},nf=new Je,u0=new D,f0=new D,qa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new fe(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _o,this._frameExtents=new fe(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;u0.setFromMatrixPosition(e.matrixWorld),t.position.copy(u0),f0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(f0),t.updateMatrixWorld(),nf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=class extends qa{constructor(){super(new Vt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=lr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Ya=class extends Mr{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},d0=new Je,ha=new D,sf=new D,mf=class extends qa{constructor(){super(new Vt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new fe(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(ha),sf.copy(n.position),sf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(sf),n.updateMatrixWorld(),s.makeTranslation(-ha.x,-ha.y,-ha.z),d0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(d0,n.coordinateSystem,n.reversedDepth)}},ja=class extends Mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},$n=class extends ba{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gf=class extends qa{constructor(){super(new $n(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cs=class extends Mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var rf=new WeakMap,Ka=class extends Ni{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=wi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(rf.has(o)===!0)s&&s(rf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return wi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),rf.set(l,c),wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});wi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Fc=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Oc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){Ht.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;Ht.multiplyQuaternionsFlat(e,o,e,t,e,n),Ht.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Bf="\\[\\]\\.:\\/",A1=new RegExp("["+Bf+"]","g"),kf="[^"+Bf+"]",R1="[^"+Bf.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",kf),I1=/(WCOD+)?/.source.replace("WCOD",R1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kf),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kf),D1=new RegExp("^"+C1+I1+P1+L1+"$"),N1=["material","materials","bones","map"],xf=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);N1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=xf;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bc=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:tr,endingEnd:tr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=j0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Z0:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Ih:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===K0;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Y0){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=nr,s.endingEnd=nr):(e?s.endingStart=this.zeroSlopeAtStart?nr:tr:s.endingStart=ga,t?s.endingEnd=this.zeroSlopeAtEnd?nr:tr:s.endingEnd=ga)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},U1=new Float32Array(1),Za=class extends Ei{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,g=h[d];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,d));continue}let _=t&&t._propertyBindings[u].binding.parsedPath;g=new Oc(_t.create(n,d,_),f.ValueTypeName,f.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,d),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ha(new Float32Array(2),new Float32Array(2),1,U1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?br.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Ih),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Bc(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?br.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var p0=new Je,Ja=class{constructor(e,t,n=0,s=1/0){this.ray=new ws(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new mo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return p0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(p0),this}intersectObject(e,t=!0,n=[]){return _f(e,this,n,t),n.sort(m0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)_f(e[s],this,n,t);return n.sort(m0),n}};function m0(i,e){return i.distance-e.distance}function _f(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)_f(r[o],e,t,!0)}}var $a=class extends yo{constructor(e=10,t=10,n=4473924,s=8947848){n=new Pe(n),s=new Pe(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let _=f===r?n:s;_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3,_.toArray(c,d),d+=3}let h=new pt;h.setAttribute("position",new je(l,3)),h.setAttribute("color",new je(c,3));let u=new pr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function zf(i,e,t,n){let s=F1(n);switch(t){case Rf:return i*e;case Co:return i*e/s.components*s.byteLength;case Qc:return i*e/s.components*s.byteLength;case If:return i*e*2/s.components*s.byteLength;case eh:return i*e*2/s.components*s.byteLength;case Cf:return i*e*3/s.components*s.byteLength;case Gn:return i*e*4/s.components*s.byteLength;case th:return i*e*4/s.components*s.byteLength;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ih:case rh:return Math.max(i,16)*Math.max(e,8)/4;case nh:case sh:return Math.max(i,8)*Math.max(e,8)/2;case oh:case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sh:case wh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Eh:case Ah:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(i){switch(i){case pi:case wf:return{byteLength:1,components:1};case To:case Tf:case Eo:return{byteLength:2,components:1};case Jc:case $c:return{byteLength:2,components:4};case Is:case Zc:case Qn:return{byteLength:4,components:1};case Ef:case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vm(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function B1(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var k1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z1=`#ifdef USE_ALPHAHASH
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
#endif`,V1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,W1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X1=`#ifdef USE_AOMAP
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
#endif`,q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
#endif`,j1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$1=`#ifdef USE_IRIDESCENCE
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
#endif`,Q1=`#ifdef USE_BUMPMAP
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
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,l_=`#define PI 3.141592653589793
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
} // validated`,c_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h_=`vec3 transformedNormal = objectNormal;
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
#endif`,u_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m_="gl_FragColor = linearToOutputTexel( gl_FragColor );",g_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,x_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,v_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,S_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,w_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,T_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E_=`#ifdef USE_GRADIENTMAP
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
}`,A_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,C_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,I_=`uniform bool receiveShadow;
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
#endif`,P_=`#ifdef USE_ENVMAP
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
#endif`,L_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F_=`PhysicalMaterial material;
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
#endif`,O_=`struct PhysicalMaterial {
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
}`,B_=`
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
#endif`,k_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,V_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,j_=`#if defined( USE_POINTS_UV )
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
#endif`,K_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Q_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sy=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,By=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
}`,qy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zy=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,iv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,rv=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,av=`#define PHONG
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
}`,lv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,hv=`#define TOON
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
}`,uv=`#define TOON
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
}`,fv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,pv=`#include <common>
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
}`,mv=`uniform vec3 color;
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
}`,gv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:k1,alphahash_pars_fragment:z1,alphamap_fragment:V1,alphamap_pars_fragment:H1,alphatest_fragment:G1,alphatest_pars_fragment:W1,aomap_fragment:X1,aomap_pars_fragment:q1,batching_pars_vertex:Y1,batching_vertex:j1,begin_vertex:K1,beginnormal_vertex:Z1,bsdfs:J1,iridescence_fragment:$1,bumpmap_pars_fragment:Q1,clipping_planes_fragment:e_,clipping_planes_pars_fragment:t_,clipping_planes_pars_vertex:n_,clipping_planes_vertex:i_,color_fragment:s_,color_pars_fragment:r_,color_pars_vertex:o_,color_vertex:a_,common:l_,cube_uv_reflection_fragment:c_,defaultnormal_vertex:h_,displacementmap_pars_vertex:u_,displacementmap_vertex:f_,emissivemap_fragment:d_,emissivemap_pars_fragment:p_,colorspace_fragment:m_,colorspace_pars_fragment:g_,envmap_fragment:x_,envmap_common_pars_fragment:__,envmap_pars_fragment:y_,envmap_pars_vertex:v_,envmap_physical_pars_fragment:P_,envmap_vertex:b_,fog_vertex:M_,fog_pars_vertex:S_,fog_fragment:w_,fog_pars_fragment:T_,gradientmap_pars_fragment:E_,lightmap_pars_fragment:A_,lights_lambert_fragment:R_,lights_lambert_pars_fragment:C_,lights_pars_begin:I_,lights_toon_fragment:L_,lights_toon_pars_fragment:D_,lights_phong_fragment:N_,lights_phong_pars_fragment:U_,lights_physical_fragment:F_,lights_physical_pars_fragment:O_,lights_fragment_begin:B_,lights_fragment_maps:k_,lights_fragment_end:z_,logdepthbuf_fragment:V_,logdepthbuf_pars_fragment:H_,logdepthbuf_pars_vertex:G_,logdepthbuf_vertex:W_,map_fragment:X_,map_pars_fragment:q_,map_particle_fragment:Y_,map_particle_pars_fragment:j_,metalnessmap_fragment:K_,metalnessmap_pars_fragment:Z_,morphinstance_vertex:J_,morphcolor_vertex:$_,morphnormal_vertex:Q_,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:oy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:hy,iridescence_pars_fragment:uy,opaque_fragment:fy,packing:dy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:xy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:vy,shadowmap_pars_vertex:by,shadowmap_vertex:My,shadowmask_pars_fragment:Sy,skinbase_vertex:wy,skinning_pars_vertex:Ty,skinning_vertex:Ey,skinnormal_vertex:Ay,specularmap_fragment:Ry,specularmap_pars_fragment:Cy,tonemapping_fragment:Iy,tonemapping_pars_fragment:Py,transmission_fragment:Ly,transmission_pars_fragment:Dy,uv_pars_fragment:Ny,uv_pars_vertex:Uy,uv_vertex:Fy,worldpos_vertex:Oy,background_vert:By,background_frag:ky,backgroundCube_vert:zy,backgroundCube_frag:Vy,cube_vert:Hy,cube_frag:Gy,depth_vert:Wy,depth_frag:Xy,distanceRGBA_vert:qy,distanceRGBA_frag:Yy,equirect_vert:jy,equirect_frag:Ky,linedashed_vert:Zy,linedashed_frag:Jy,meshbasic_vert:$y,meshbasic_frag:Qy,meshlambert_vert:ev,meshlambert_frag:tv,meshmatcap_vert:nv,meshmatcap_frag:iv,meshnormal_vert:sv,meshnormal_frag:rv,meshphong_vert:ov,meshphong_frag:av,meshphysical_vert:lv,meshphysical_frag:cv,meshtoon_vert:hv,meshtoon_frag:uv,points_vert:fv,points_frag:dv,shadow_vert:pv,shadow_frag:mv,sprite_vert:gv,sprite_frag:xv},we={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Fi={basic:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Pe(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:xn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:xn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:xn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Pe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:xn([we.points,we.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:xn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:xn([we.common,we.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:xn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:xn([we.sprite,we.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:xn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:xn([we.lights,we.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Fi.physical={uniforms:xn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Lh={r:0,b:0,g:0},Ar=new En,_v=new Je;function yv(i,e,t,n,s,r,o){let a=new Pe(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1,w=g(x);w===null?p(a,l):w&&w.isColor&&(p(w,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){let w=g(y);w&&(w.isCubeTexture||w.mapping===Qa)?(h===void 0&&(h=new rt(new Ai(1,1,1),new Pt({name:"BackgroundCubeMaterial",uniforms:Er(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ar.copy(y.backgroundRotation),Ar.x*=-1,Ar.y*=-1,Ar.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ar.y*=-1,Ar.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_v.makeRotationFromEuler(Ar)),h.material.toneMapped=lt.getTransfer(w.colorSpace)!==vt,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new rt(new Ii(2,2),new Pt({name:"BackgroundMaterial",uniforms:Er(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=lt.getTransfer(w.colorSpace)!==vt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(Lh,Ff(i)),n.buffers.color.setClear(Lh.r,Lh.g,Lh.b,y,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:_,addToRenderList:m,dispose:S}}function vv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,C,P,B,U){let F=!1,O=u(B,P,C);r!==O&&(r=O,c(r.object)),F=d(b,B,P,U),F&&g(b,B,P,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(b,C,P,B),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,C,P){let B=P.wireframe===!0,U=n[b.id];U===void 0&&(U={},n[b.id]=U);let F=U[C.id];F===void 0&&(F={},U[C.id]=F);let O=F[B];return O===void 0&&(O=f(l()),F[B]=O),O}function f(b){let C=[],P=[],B=[];for(let U=0;U<t;U++)C[U]=0,P[U]=0,B[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,C,P,B){let U=r.attributes,F=C.attributes,O=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let ae=U[V],J=F[V];if(J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),ae===void 0||ae.attribute!==J||J&&ae.data!==J.data)return!0;O++}return r.attributesNum!==O||r.index!==B}function g(b,C,P,B){let U={},F=C.attributes,O=0,X=P.getAttributes();for(let V in X)if(X[V].location>=0){let ae=F[V];ae===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor));let J={};J.attribute=ae,ae&&ae.data&&(J.data=ae.data),U[V]=J,O++}r.attributes=U,r.attributesNum=O,r.index=B}function _(){let b=r.newAttributes;for(let C=0,P=b.length;C<P;C++)b[C]=0}function m(b){p(b,0)}function p(b,C){let P=r.newAttributes,B=r.enabledAttributes,U=r.attributeDivisors;P[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),U[b]!==C&&(i.vertexAttribDivisor(b,C),U[b]=C)}function S(){let b=r.newAttributes,C=r.enabledAttributes;for(let P=0,B=C.length;P<B;P++)C[P]!==b[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function x(b,C,P,B,U,F,O){O===!0?i.vertexAttribIPointer(b,C,P,U,F):i.vertexAttribPointer(b,C,P,B,U,F)}function y(b,C,P,B){_();let U=B.attributes,F=P.getAttributes(),O=C.defaultAttributeValues;for(let X in F){let V=F[X];if(V.location>=0){let te=U[X];if(te===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(te=b.instanceColor)),te!==void 0){let ae=te.normalized,J=te.itemSize,Ae=e.get(te);if(Ae===void 0)continue;let Le=Ae.buffer,Oe=Ae.type,De=Ae.bytesPerElement,ee=Oe===i.INT||Oe===i.UNSIGNED_INT||te.gpuType===Zc;if(te.isInterleavedBufferAttribute){let re=te.data,de=re.stride,Re=te.offset;if(re.isInstancedInterleavedBuffer){for(let be=0;be<V.locationSize;be++)p(V.location+be,re.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let be=0;be<V.locationSize;be++)m(V.location+be);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let be=0;be<V.locationSize;be++)x(V.location+be,J/V.locationSize,Oe,ae,de*De,(Re+J/V.locationSize*be)*De,ee)}else{if(te.isInstancedBufferAttribute){for(let re=0;re<V.locationSize;re++)p(V.location+re,te.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let re=0;re<V.locationSize;re++)m(V.location+re);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let re=0;re<V.locationSize;re++)x(V.location+re,J/V.locationSize,Oe,ae,J*De,J/V.locationSize*re*De,ee)}}else if(O!==void 0){let ae=O[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(V.location,ae);break;case 3:i.vertexAttrib3fv(V.location,ae);break;case 4:i.vertexAttrib4fv(V.location,ae);break;default:i.vertexAttrib1fv(V.location,ae)}}}}S()}function w(){T();for(let b in n){let C=n[b];for(let P in C){let B=C[P];for(let U in B)h(B[U].object),delete B[U];delete C[P]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let C=n[b.id];for(let P in C){let B=C[P];for(let U in B)h(B[U].object),delete B[U];delete C[P]}delete n[b.id]}function M(b){for(let C in n){let P=n[C];if(P[b.id]===void 0)continue;let B=P[b.id];for(let U in B)h(B[U].object),delete B[U];delete P[b.id]}}function T(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function bv(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)o(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Gn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===Eo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==pi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Qn&&!T)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:w,maxSamples:E}}function Sv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Kn,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,x=S*4,y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let w=0;w!==x;++w)y[w]=t[w];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(u[x]).applyMatrix4(S,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function wv(i){let e=new WeakMap;function t(o,a){return a===Yc?o.mapping=Sr:a===jc&&(o.mapping=wr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Yc||a===jc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new bc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Lo=4,_m=[.125,.215,.35,.446,.526,.582],Ir=20,Vf=new $n,ym=new Pe,Hf=null,Gf=0,Wf=0,Xf=!1,Cr=(1+Math.sqrt(5))/2,Po=1/Cr,vm=[new D(-Cr,Po,0),new D(Cr,Po,0),new D(-Po,0,Cr),new D(Po,0,Cr),new D(0,Cr,-Po),new D(0,Cr,Po),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Tv=new D,Uh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Tv}=r;Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hf,Gf,Wf),this._renderer.xr.enabled=Xf,e.scissorTest=!1,Dh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Sr||e.mapping===wr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hf=this._renderer.getRenderTarget(),Gf=this._renderer.getActiveCubeFace(),Wf=this._renderer.getActiveMipmapLevel(),Xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Eo,format:Gn,colorSpace:on,depthBuffer:!1},s=bm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ev(r)),this._blurMaterial=Av(r,e,t)}return s}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Vf)}_sceneToCubeUV(e,t,n,s,r){let l=new Vt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(ym),u.toneMapping=rs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Kt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new rt(new Ai,_),p=!1,S=e.background;S?S.isColor&&(_.color.copy(S),e.background=null,p=!0):(_.color.copy(ym),p=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));let w=this._cubeSize;Dh(s,y*w,x>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Sr||e.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Mm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Dh(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Vf)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=vm[(s-r-1)%vm.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ir-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ir;m>Ir&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ir}`);let p=[],S=0;for(let M=0;M<Ir;++M){let T=M/_,v=Math.exp(-T*T/2);p.push(v),M===0?S+=v:M<m&&(S+=2*v)}for(let M=0;M<p.length;M++)p[M]=p[M]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-n;let y=this._sizeLods[s],w=3*y*(s>x-Lo?s-x+Lo:0),E=4*(this._cubeSize-y);Dh(t,w,E,3*y,2*y),l.setRenderTarget(t),l.render(u,Vf)}};function Ev(i){let e=[],t=[],n=[],s=i,r=i-Lo+1+_m.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-Lo?l=_m[o-i+Lo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let E=0;E<d;E++){let M=E%3*2/3-1,T=E>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];S.set(v,_*g*E),x.set(f,m*g*E);let b=[E,E,E,E,E,E];y.set(b,p*g*E)}let w=new pt;w.setAttribute("position",new Gt(S,_)),w.setAttribute("uv",new Gt(x,m)),w.setAttribute("faceIndex",new Gt(y,p)),e.push(w),s>Lo&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function bm(i,e,t){let n=new Jn(i,e,t);return n.texture.mapping=Qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dh(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Av(i,e,t){let n=new Float32Array(Ir),s=new D(0,1,0);return new Pt({name:"SphericalGaussianBlur",defines:{n:Ir,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:td(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Mm(){return new Pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:ss,depthTest:!1,depthWrite:!1})}function Sm(){return new Pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ss,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function Rv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Yc||l===jc,h=l===Sr||l===wr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Uh(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Uh(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Cv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Iv(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,g=u.attributes.position,_=0;if(d!==null){let S=d.array;_=d.version;for(let x=0,y=S.length;x<y;x+=3){let w=S[x+0],E=S[x+1],M=S[x+2];f.push(w,E,E,M,M,w)}}else if(g!==void 0){let S=g.array;_=g.version;for(let x=0,y=S.length/3-1;x<y;x+=3){let w=x+0,E=x+1,M=x+2;f.push(w,E,E,M,M,w)}}else return;let m=new(Uf(f)?va:cr)(f,1);m.version=_;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Pv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),t.update(d,n,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,n,1)}function u(f,d,g,_){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Lv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dv(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],x=0;d===!0&&(x=1),g===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*w*4*u),M=new ya(E,y,w,u);M.type=Qn,M.needsUpdate=!0;let T=x*4;for(let b=0;b<u;b++){let C=m[b],P=p[b],B=S[b],U=y*w*4*b;for(let F=0;F<C.count;F++){let O=F*T;d===!0&&(s.fromBufferAttribute(C,F),E[U+O+0]=s.x,E[U+O+1]=s.y,E[U+O+2]=s.z,E[U+O+3]=0),g===!0&&(s.fromBufferAttribute(P,F),E[U+O+4]=s.x,E[U+O+5]=s.y,E[U+O+6]=s.z,E[U+O+7]=0),_===!0&&(s.fromBufferAttribute(B,F),E[U+O+8]=s.x,E[U+O+9]=s.y,E[U+O+10]=s.z,E[U+O+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new fe(y,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Nv(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Hm=new jt,wm=new Ta(1,1),Gm=new ya,Wm=new yc,Xm=new Ma,Tm=[],Em=[],Am=new Float32Array(16),Rm=new Float32Array(9),Cm=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Tm[s];if(r===void 0&&(r=new Float32Array(s),Tm[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Jt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oh(i,e){let t=Em[e];t===void 0&&(t=new Int32Array(e),Em[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Jt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Jt(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Jt(t,e)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Cm.set(n),i.uniformMatrix2fv(this.addr,!1,Cm),Jt(t,n)}}function zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Rm.set(n),i.uniformMatrix3fv(this.addr,!1,Rm),Jt(t,n)}}function Vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Jt(t,e)}else{if(Zt(t,n))return;Am.set(n),i.uniformMatrix4fv(this.addr,!1,Am),Jt(t,n)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Jt(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Jt(t,e)}}function Xv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Jt(t,e)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Jt(t,e)}}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Jt(t,e)}}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Jt(t,e)}}function Zv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wm.compareFunction=Lf,r=wm):r=Hm,t.setTexture2D(e||r,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Wm,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Xm,s)}function Qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gm,s)}function eb(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Vv;case 5124:case 35670:return Hv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return jv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return $v;case 36289:case 36303:case 36311:case 36292:return Qv}}function tb(i,e){i.uniform1fv(this.addr,e)}function nb(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function ib(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function sb(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function rb(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ob(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ab(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function lb(i,e){i.uniform1iv(this.addr,e)}function cb(i,e){i.uniform2iv(this.addr,e)}function hb(i,e){i.uniform3iv(this.addr,e)}function ub(i,e){i.uniform4iv(this.addr,e)}function fb(i,e){i.uniform1uiv(this.addr,e)}function db(i,e){i.uniform2uiv(this.addr,e)}function pb(i,e){i.uniform3uiv(this.addr,e)}function mb(i,e){i.uniform4uiv(this.addr,e)}function gb(i,e,t){let n=this.cache,s=e.length,r=Oh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Hm,r[o])}function xb(i,e,t){let n=this.cache,s=e.length,r=Oh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Wm,r[o])}function _b(i,e,t){let n=this.cache,s=e.length,r=Oh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Xm,r[o])}function yb(i,e,t){let n=this.cache,s=e.length,r=Oh(t,s);Zt(n,r)||(i.uniform1iv(this.addr,r),Jt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Gm,r[o])}function vb(i){switch(i){case 5126:return tb;case 35664:return nb;case 35665:return ib;case 35666:return sb;case 35674:return rb;case 35675:return ob;case 35676:return ab;case 5124:case 35670:return lb;case 35667:case 35671:return cb;case 35668:case 35672:return hb;case 35669:case 35673:return ub;case 5125:return fb;case 36294:return db;case 36295:return pb;case 36296:return mb;case 35678:case 36198:case 36298:case 36306:case 35682:return gb;case 35679:case 36299:case 36307:return xb;case 35680:case 36300:case 36308:case 36293:return _b;case 36289:case 36303:case 36311:case 36292:return yb}}var Yf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eb(t.type)}},jf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vb(t.type)}},Kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qf=/(\w+)(\])?(\[|\.)?/g;function Im(i,e){i.seq.push(e),i.map[e.id]=e}function bb(i,e,t){let n=i.name,s=n.length;for(qf.lastIndex=0;;){let r=qf.exec(n),o=qf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Im(t,c===void 0?new Yf(a,i,e):new jf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Kf(a),Im(t,u)),t=u}}}var Do=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);bb(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Mb=37297,Sb=0;function wb(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Lm=new Qe;function Tb(i){lt._getMatrix(Lm,lt.workingColorSpace,i);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case xa:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Dm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+wb(i.getShaderSource(e),a)}else return r}function Eb(i,e){let t=Tb(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ab(i,e){let t;switch(e){case k0:t="Linear";break;case z0:t="Reinhard";break;case V0:t="Cineon";break;case H0:t="ACESFilmic";break;case W0:t="AgX";break;case X0:t="Neutral";break;case G0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new D;function Rb(){lt.getLuminanceCoefficients(Nh);let i=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function Ib(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Pb(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rl(i){return i!==""}function Nm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Um(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Lb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(i){return i.replace(Lb,Nb)}var Db=new Map;function Nb(i,e){let t=nt[e];if(t===void 0){let n=Db.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Zf(t)}var Ub=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fm(i){return i.replace(Ub,Fb)}function Fb(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Om(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ob(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===_0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function Bb(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case wr:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kb(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===wr&&(e="ENVMAP_MODE_REFRACTION"),e}function zb(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qc:e="ENVMAP_BLENDING_MULTIPLY";break;case O0:e="ENVMAP_BLENDING_MIX";break;case B0:e="ENVMAP_BLENDING_ADD";break}return e}function Vb(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hb(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ob(t),c=Bb(t),h=kb(t),u=zb(t),f=Vb(t),d=Cb(t),g=Ib(r),_=s.createProgram(),m,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rl).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rl).join(`
`),p.length>0&&(p+=`
`)):(m=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),p=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?nt.tonemapping_pars_fragment:"",t.toneMapping!==rs?Ab("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Eb("linearToOutputTexel",t.outputColorSpace),Rb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),o=Zf(o),o=Nm(o,t),o=Um(o,t),a=Zf(a),a=Nm(a,t),a=Um(a,t),o=Fm(o),a=Fm(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Df?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=S+m+o,y=S+p+a,w=Pm(s,s.VERTEX_SHADER,x),E=Pm(s,s.FRAGMENT_SHADER,y);s.attachShader(_,w),s.attachShader(_,E),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function M(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(_)||"",B=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(E)||"",F=P.trim(),O=B.trim(),X=U.trim(),V=!0,te=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,w,E);else{let ae=Dm(s,w,"vertex"),J=Dm(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+F+`
`+ae+`
`+J)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||X==="")&&(te=!1);te&&(C.diagnostics={runnable:V,programLog:F,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:p}})}s.deleteShader(w),s.deleteShader(E),T=new Do(s,_),v=Pb(s,_)}let T;this.getUniforms=function(){return T===void 0&&M(this),T};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Mb)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=E,this}var Gb=0,Jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new $f(e),t.set(e,n)),n}},$f=class{constructor(e){this.id=Gb++,this.code=e,this.usedTimes=0}};function Wb(i,e,t,n,s,r,o){let a=new mo,l=new Jf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,C,P,B){let U=P.fog,F=B.geometry,O=v.isMeshStandardMaterial?P.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||O),V=X&&X.mapping===Qa?X.image.height:null,te=g[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ae=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,J=ae!==void 0?ae.length:0,Ae=0;F.morphAttributes.position!==void 0&&(Ae=1),F.morphAttributes.normal!==void 0&&(Ae=2),F.morphAttributes.color!==void 0&&(Ae=3);let Le,Oe,De,ee;if(te){let xt=Fi[te];Le=xt.vertexShader,Oe=xt.fragmentShader}else Le=v.vertexShader,Oe=v.fragmentShader,l.update(v),De=l.getVertexShaderID(v),ee=l.getFragmentShaderID(v);let re=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),Re=B.isInstancedMesh===!0,be=B.isBatchedMesh===!0,He=!!v.map,ht=!!v.matcap,N=!!X,ce=!!v.aoMap,ne=!!v.lightMap,ie=!!v.bumpMap,se=!!v.normalMap,ve=!!v.displacementMap,ue=!!v.emissiveMap,me=!!v.metalnessMap,Ze=!!v.roughnessMap,Ge=v.anisotropy>0,I=v.clearcoat>0,A=v.dispersion>0,W=v.iridescence>0,Z=v.sheen>0,le=v.transmission>0,$=Ge&&!!v.anisotropyMap,Ne=I&&!!v.clearcoatMap,L=I&&!!v.clearcoatNormalMap,z=I&&!!v.clearcoatRoughnessMap,q=W&&!!v.iridescenceMap,Y=W&&!!v.iridescenceThicknessMap,Q=Z&&!!v.sheenColorMap,xe=Z&&!!v.sheenRoughnessMap,Te=!!v.specularMap,pe=!!v.specularColorMap,qe=!!v.specularIntensityMap,k=le&&!!v.transmissionMap,ye=le&&!!v.thicknessMap,Se=!!v.gradientMap,Ie=!!v.alphaMap,ge=v.alphaTest>0,oe=!!v.alphaHash,Fe=!!v.extensions,tt=rs;v.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(tt=i.toneMapping);let Et={shaderID:te,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:Oe,defines:v.defines,customVertexShaderID:De,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:be,batchingColor:be&&B._colorsTexture!==null,instancing:Re,instancingColor:Re&&B.instanceColor!==null,instancingMorph:Re&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:on,alphaToCoverage:!!v.alphaToCoverage,map:He,matcap:ht,envMap:N,envMapMode:N&&X.mapping,envMapCubeUVHeight:V,aoMap:ce,lightMap:ne,bumpMap:ie,normalMap:se,displacementMap:f&&ve,emissiveMap:ue,normalMapObjectSpace:se&&v.normalMapType===Q0,normalMapTangentSpace:se&&v.normalMapType===Ph,metalnessMap:me,roughnessMap:Ze,anisotropy:Ge,anisotropyMap:$,clearcoat:I,clearcoatMap:Ne,clearcoatNormalMap:L,clearcoatRoughnessMap:z,dispersion:A,iridescence:W,iridescenceMap:q,iridescenceThicknessMap:Y,sheen:Z,sheenColorMap:Q,sheenRoughnessMap:xe,specularMap:Te,specularColorMap:pe,specularIntensityMap:qe,transmission:le,transmissionMap:k,thicknessMap:ye,gradientMap:Se,opaque:v.transparent===!1&&v.blending===sr&&v.alphaToCoverage===!1,alphaMap:Ie,alphaTest:ge,alphaHash:oe,combine:v.combine,mapUv:He&&_(v.map.channel),aoMapUv:ce&&_(v.aoMap.channel),lightMapUv:ne&&_(v.lightMap.channel),bumpMapUv:ie&&_(v.bumpMap.channel),normalMapUv:se&&_(v.normalMap.channel),displacementMapUv:ve&&_(v.displacementMap.channel),emissiveMapUv:ue&&_(v.emissiveMap.channel),metalnessMapUv:me&&_(v.metalnessMap.channel),roughnessMapUv:Ze&&_(v.roughnessMap.channel),anisotropyMapUv:$&&_(v.anisotropyMap.channel),clearcoatMapUv:Ne&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:L&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:xe&&_(v.sheenRoughnessMap.channel),specularMapUv:Te&&_(v.specularMap.channel),specularColorMapUv:pe&&_(v.specularColorMap.channel),specularIntensityMapUv:qe&&_(v.specularIntensityMap.channel),transmissionMapUv:k&&_(v.transmissionMap.channel),thicknessMapUv:ye&&_(v.thicknessMap.channel),alphaMapUv:Ie&&_(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(se||Ge),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!F.attributes.uv&&(He||Ie),fog:!!U,useFog:v.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:B.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Ae,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:He&&v.map.isVideoTexture===!0&&lt.getTransfer(v.map.colorSpace)===vt,decodeVideoTextureEmissive:ue&&v.emissiveMap.isVideoTexture===!0&&lt.getTransfer(v.emissiveMap.colorSpace)===vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===At,flipSided:v.side===an,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)b.push(C),b.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(S(b,v),x(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let b=g[v.type],C;if(b){let P=Fi[b];C=hm.clone(P.uniforms)}else C=v.uniforms;return C}function w(v,b){let C;for(let P=0,B=h.length;P<B;P++){let U=h[P];if(U.cacheKey===b){C=U,++C.usedTimes;break}}return C===void 0&&(C=new Hb(i,b,v,r),h.push(C)),C}function E(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function M(v){l.remove(v)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:w,releaseProgram:E,releaseShaderCache:M,programs:h,dispose:T}}function Xb(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function qb(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Bm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function km(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,m){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function a(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){let p=o(u,f,d,g,_,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||qb),n.length>1&&n.sort(f||Bm),s.length>1&&s.sort(f||Bm)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Yb(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new km,i.set(n,[o])):s>=r.length?(o=new km,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Pe};break;case"SpotLight":t={position:new D,direction:new D,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Kb(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zb=0;function Jb(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $b(i){let e=new jb,t=Kb(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Je,o=new Je;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,x=0,y=0,w=0,E=0,M=0;c.sort(Jb);for(let v=0,b=c.length;v<b;v++){let C=c[v],P=C.color,B=C.intensity,U=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*B,u+=P.g*B,f+=P.b*B;else if(C.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(C.sh.coefficients[O],B);M++}else if(C.isDirectionalLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let X=C.shadow,V=t.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[d]=V,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=C.shadow.matrix,S++}n.directional[d]=O,d++}else if(C.isSpotLight){let O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(P).multiplyScalar(B),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,n.spot[_]=O;let X=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,X.updateMatrices(C),C.castShadow&&E++),n.spotLightMatrix[_]=X.matrix,C.castShadow){let V=t.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=F,y++}_++}else if(C.isRectAreaLight){let O=e.get(C);O.color.copy(P).multiplyScalar(B),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=O,m++}else if(C.isPointLight){let O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){let X=C.shadow,V=t.get(C);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,x++}n.point[g]=O,g++}else if(C.isHemisphereLight){let O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(B),O.groundColor.copy(C.groundColor).multiplyScalar(B),n.hemi[p]=O,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==x||T.numSpotShadows!==y||T.numSpotMaps!==w||T.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=M,T.directionalLength=d,T.pointLength=g,T.spotLength=_,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=x,T.numSpotShadows=y,T.numSpotMaps=w,T.numLightProbes=M,n.version=Zb++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let x=c[p];if(x.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function zm(i){let e=new $b(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Qb(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new zm(i),e.set(s,[a])):r>=o.length?(a=new zm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
}`;function nM(i,e,t){let n=new _o,s=new fe,r=new fe,o=new ct,a=new Cc({depthPacking:$0}),l=new Ic,c={},h=t.maxTextureSize,u={[kn]:an,[an]:kn,[At]:At},f=new Pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vf;let p=this.type;this.render=function(E,M,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(ss),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let B=p!==Ui&&this.type===Ui,U=p===Ui&&this.type!==Ui;for(let F=0,O=E.length;F<O;F++){let X=E[F],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let te=V.getFrameExtents();if(s.multiply(te),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/te.x),s.x=r.x*te.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/te.y),s.y=r.y*te.y,V.mapSize.y=r.y)),V.map===null||B===!0||U===!0){let J=this.type!==Ui?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(s.x,s.y,J),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ae=V.getViewportCount();for(let J=0;J<ae;J++){let Ae=V.getViewport(J);o.set(r.x*Ae.x,r.y*Ae.y,r.x*Ae.z,r.y*Ae.w),P.viewport(o),V.updateMatrices(X,J),n=V.getFrustum(),y(M,T,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===Ui&&S(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(v,b,C)};function S(E,M){let T=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,T,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,T,d,_,null)}function x(E,M,T,v){let b=null,C=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)b=C;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let P=b.uuid,B=M.uuid,U=c[P];U===void 0&&(U={},c[P]=U);let F=U[B];F===void 0&&(F=b.clone(),U[B]=F,M.addEventListener("dispose",w)),b=F}if(b.visible=M.visible,b.wireframe=M.wireframe,v===Ui?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:u[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let P=i.properties.get(b);P.light=T}return b}function y(E,M,T,v,b){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===Ui)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let B=e.update(E),U=E.material;if(Array.isArray(U)){let F=B.groups;for(let O=0,X=F.length;O<X;O++){let V=F[O],te=U[V.materialIndex];if(te&&te.visible){let ae=x(E,te,v,b);E.onBeforeShadow(i,E,M,T,B,ae,V),i.renderBufferDirect(T,null,B,ae,E,V),E.onAfterShadow(i,E,M,T,B,ae,V)}}}else if(U.visible){let F=x(E,U,v,b);E.onBeforeShadow(i,E,M,T,B,F,null),i.renderBufferDirect(T,null,B,F,E,null),E.onAfterShadow(i,E,M,T,B,F,null)}}let P=E.children;for(let B=0,U=P.length;B<U;B++)y(P[B],M,T,v,b)}function w(E){E.target.removeEventListener("dispose",w);for(let T in c){let v=c[T],b=E.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var iM={[kc]:zc,[Vc]:Wc,[Hc]:Xc,[rr]:Gc,[zc]:kc,[Wc]:Vc,[Xc]:Hc,[Gc]:rr};function sM(i,e){function t(){let k=!1,ye=new ct,Se=null,Ie=new ct(0,0,0,0);return{setMask:function(ge){Se!==ge&&!k&&(i.colorMask(ge,ge,ge,ge),Se=ge)},setLocked:function(ge){k=ge},setClear:function(ge,oe,Fe,tt,Et){Et===!0&&(ge*=tt,oe*=tt,Fe*=tt),ye.set(ge,oe,Fe,tt),Ie.equals(ye)===!1&&(i.clearColor(ge,oe,Fe,tt),Ie.copy(ye))},reset:function(){k=!1,Se=null,Ie.set(-1,0,0,0)}}}function n(){let k=!1,ye=!1,Se=null,Ie=null,ge=null;return{setReversed:function(oe){if(ye!==oe){let Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ye=oe;let tt=ge;ge=null,this.setClear(tt)}},getReversed:function(){return ye},setTest:function(oe){oe?re(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(oe){Se!==oe&&!k&&(i.depthMask(oe),Se=oe)},setFunc:function(oe){if(ye&&(oe=iM[oe]),Ie!==oe){switch(oe){case kc:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case Vc:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case Hc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=oe}},setLocked:function(oe){k=oe},setClear:function(oe){ge!==oe&&(ye&&(oe=1-oe),i.clearDepth(oe),ge=oe)},reset:function(){k=!1,Se=null,Ie=null,ge=null,ye=!1}}}function s(){let k=!1,ye=null,Se=null,Ie=null,ge=null,oe=null,Fe=null,tt=null,Et=null;return{setTest:function(xt){k||(xt?re(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(xt){ye!==xt&&!k&&(i.stencilMask(xt),ye=xt)},setFunc:function(xt,Vi,bi){(Se!==xt||Ie!==Vi||ge!==bi)&&(i.stencilFunc(xt,Vi,bi),Se=xt,Ie=Vi,ge=bi)},setOp:function(xt,Vi,bi){(oe!==xt||Fe!==Vi||tt!==bi)&&(i.stencilOp(xt,Vi,bi),oe=xt,Fe=Vi,tt=bi)},setLocked:function(xt){k=xt},setClear:function(xt){Et!==xt&&(i.clearStencil(xt),Et=xt)},reset:function(){k=!1,ye=null,Se=null,Ie=null,ge=null,oe=null,Fe=null,tt=null,Et=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,x=null,y=null,w=null,E=null,M=new Pe(0,0,0),T=0,v=!1,b=null,C=null,P=null,B=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,X=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=X>=1):V.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=X>=2);let te=null,ae={},J=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),Le=new ct().fromArray(J),Oe=new ct().fromArray(Ae);function De(k,ye,Se,Ie){let ge=new Uint8Array(4),oe=i.createTexture();i.bindTexture(k,oe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<Se;Fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ye+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return oe}let ee={};ee[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(rr),ie(!1),se(yf),re(i.CULL_FACE),ce(ss);function re(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function de(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Re(k,ye){return u[k]!==ye?(i.bindFramebuffer(k,ye),u[k]=ye,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function be(k,ye){let Se=d,Ie=!1;if(k){Se=f.get(ye),Se===void 0&&(Se=[],f.set(ye,Se));let ge=k.textures;if(Se.length!==ge.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Fe=ge.length;oe<Fe;oe++)Se[oe]=i.COLOR_ATTACHMENT0+oe;Se.length=ge.length,Ie=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Se)}function He(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let ht={[Ss]:i.FUNC_ADD,[v0]:i.FUNC_SUBTRACT,[b0]:i.FUNC_REVERSE_SUBTRACT};ht[M0]=i.MIN,ht[S0]=i.MAX;let N={[w0]:i.ZERO,[T0]:i.ONE,[E0]:i.SRC_COLOR,[pc]:i.SRC_ALPHA,[L0]:i.SRC_ALPHA_SATURATE,[I0]:i.DST_COLOR,[R0]:i.DST_ALPHA,[A0]:i.ONE_MINUS_SRC_COLOR,[mc]:i.ONE_MINUS_SRC_ALPHA,[P0]:i.ONE_MINUS_DST_COLOR,[C0]:i.ONE_MINUS_DST_ALPHA,[D0]:i.CONSTANT_COLOR,[N0]:i.ONE_MINUS_CONSTANT_COLOR,[U0]:i.CONSTANT_ALPHA,[F0]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(k,ye,Se,Ie,ge,oe,Fe,tt,Et,xt){if(k===ss){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),k!==y0){if(k!==m||xt!==v){if((p!==Ss||y!==Ss)&&(i.blendEquation(i.FUNC_ADD),p=Ss,y=Ss),xt)switch(k){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case bf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,x=null,w=null,E=null,M.set(0,0,0),T=0,m=k,v=xt}return}ge=ge||ye,oe=oe||Se,Fe=Fe||Ie,(ye!==p||ge!==y)&&(i.blendEquationSeparate(ht[ye],ht[ge]),p=ye,y=ge),(Se!==S||Ie!==x||oe!==w||Fe!==E)&&(i.blendFuncSeparate(N[Se],N[Ie],N[oe],N[Fe]),S=Se,x=Ie,w=oe,E=Fe),(tt.equals(M)===!1||Et!==T)&&(i.blendColor(tt.r,tt.g,tt.b,Et),M.copy(tt),T=Et),m=k,v=!1}function ne(k,ye){k.side===At?de(i.CULL_FACE):re(i.CULL_FACE);let Se=k.side===an;ye&&(Se=!Se),ie(Se),k.blending===sr&&k.transparent===!1?ce(ss):ce(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ie=k.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ue(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function se(k){k!==g0?(re(i.CULL_FACE),k!==C&&(k===yf?i.cullFace(i.BACK):k===x0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),C=k}function ve(k){k!==P&&(O&&i.lineWidth(k),P=k)}function ue(k,ye,Se){k?(re(i.POLYGON_OFFSET_FILL),(B!==ye||U!==Se)&&(i.polygonOffset(ye,Se),B=ye,U=Se)):de(i.POLYGON_OFFSET_FILL)}function me(k){k?re(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Ze(k){k===void 0&&(k=i.TEXTURE0+F-1),te!==k&&(i.activeTexture(k),te=k)}function Ge(k,ye,Se){Se===void 0&&(te===null?Se=i.TEXTURE0+F-1:Se=te);let Ie=ae[Se];Ie===void 0&&(Ie={type:void 0,texture:void 0},ae[Se]=Ie),(Ie.type!==k||Ie.texture!==ye)&&(te!==Se&&(i.activeTexture(Se),te=Se),i.bindTexture(k,ye||ee[k]),Ie.type=k,Ie.texture=ye)}function I(){let k=ae[te];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function A(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function L(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function z(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(k){Le.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Le.copy(k))}function xe(k){Oe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Oe.copy(k))}function Te(k,ye){let Se=c.get(ye);Se===void 0&&(Se=new WeakMap,c.set(ye,Se));let Ie=Se.get(k);Ie===void 0&&(Ie=i.getUniformBlockIndex(ye,k.name),Se.set(k,Ie))}function pe(k,ye){let Ie=c.get(ye).get(k);l.get(ye)!==Ie&&(i.uniformBlockBinding(ye,Ie,k.__bindingPointIndex),l.set(ye,Ie))}function qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,ae={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,x=null,y=null,w=null,E=null,M=new Pe(0,0,0),T=0,v=!1,b=null,C=null,P=null,B=null,U=null,Le.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:de,bindFramebuffer:Re,drawBuffers:be,useProgram:He,setBlending:ce,setMaterial:ne,setFlipSided:ie,setCullFace:se,setLineWidth:ve,setPolygonOffset:ue,setScissorTest:me,activeTexture:Ze,bindTexture:Ge,unbindTexture:I,compressedTexImage2D:A,compressedTexImage3D:W,texImage2D:q,texImage3D:Y,updateUBOMapping:Te,uniformBlockBinding:pe,texStorage2D:L,texStorage3D:z,texSubImage2D:Z,texSubImage3D:le,compressedTexSubImage2D:$,compressedTexSubImage3D:Ne,scissor:Q,viewport:xe,reset:qe}}function rM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,A){return d?new OffscreenCanvas(I,A):uo("canvas")}function _(I,A,W){let Z=1,le=Ge(I);if((le.width>W||le.height>W)&&(Z=W/Math.max(le.width,le.height)),Z<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let $=Math.floor(Z*le.width),Ne=Math.floor(Z*le.height);u===void 0&&(u=g($,Ne));let L=A?g($,Ne):u;return L.width=$,L.height=Ne,L.getContext("2d").drawImage(I,0,0,$,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+$+"x"+Ne+")."),L}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(I,A,W,Z,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let $=A;if(A===i.RED&&(W===i.FLOAT&&($=i.R32F),W===i.HALF_FLOAT&&($=i.R16F),W===i.UNSIGNED_BYTE&&($=i.R8)),A===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.R8UI),W===i.UNSIGNED_SHORT&&($=i.R16UI),W===i.UNSIGNED_INT&&($=i.R32UI),W===i.BYTE&&($=i.R8I),W===i.SHORT&&($=i.R16I),W===i.INT&&($=i.R32I)),A===i.RG&&(W===i.FLOAT&&($=i.RG32F),W===i.HALF_FLOAT&&($=i.RG16F),W===i.UNSIGNED_BYTE&&($=i.RG8)),A===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RG8UI),W===i.UNSIGNED_SHORT&&($=i.RG16UI),W===i.UNSIGNED_INT&&($=i.RG32UI),W===i.BYTE&&($=i.RG8I),W===i.SHORT&&($=i.RG16I),W===i.INT&&($=i.RG32I)),A===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGB8UI),W===i.UNSIGNED_SHORT&&($=i.RGB16UI),W===i.UNSIGNED_INT&&($=i.RGB32UI),W===i.BYTE&&($=i.RGB8I),W===i.SHORT&&($=i.RGB16I),W===i.INT&&($=i.RGB32I)),A===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&($=i.RGBA8UI),W===i.UNSIGNED_SHORT&&($=i.RGBA16UI),W===i.UNSIGNED_INT&&($=i.RGBA32UI),W===i.BYTE&&($=i.RGBA8I),W===i.SHORT&&($=i.RGBA16I),W===i.INT&&($=i.RGBA32I)),A===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),A===i.RGBA){let Ne=le?xa:lt.getTransfer(Z);W===i.FLOAT&&($=i.RGBA32F),W===i.HALF_FLOAT&&($=i.RGBA16F),W===i.UNSIGNED_BYTE&&($=Ne===vt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function y(I,A){let W;return I?A===null||A===Is||A===Ao?W=i.DEPTH24_STENCIL8:A===Qn?W=i.DEPTH32F_STENCIL8:A===To&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Is||A===Ao?W=i.DEPTH_COMPONENT24:A===Qn?W=i.DEPTH_COMPONENT32F:A===To&&(W=i.DEPTH_COMPONENT16),W}function w(I,A){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==sn&&I.minFilter!==rn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function E(I){let A=I.target;A.removeEventListener("dispose",E),T(A),A.isVideoTexture&&h.delete(A)}function M(I){let A=I.target;A.removeEventListener("dispose",M),b(A)}function T(I){let A=n.get(I);if(A.__webglInit===void 0)return;let W=I.source,Z=f.get(W);if(Z){let le=Z[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&v(I),Object.keys(Z).length===0&&f.delete(W)}n.remove(I)}function v(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let W=I.source,Z=f.get(W);delete Z[A.__cacheKey],o.memory.textures--}function b(I){let A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(A.__webglFramebuffer[Z]))for(let le=0;le<A.__webglFramebuffer[Z].length;le++)i.deleteFramebuffer(A.__webglFramebuffer[Z][le]);else i.deleteFramebuffer(A.__webglFramebuffer[Z]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Z])}else{if(Array.isArray(A.__webglFramebuffer))for(let Z=0;Z<A.__webglFramebuffer.length;Z++)i.deleteFramebuffer(A.__webglFramebuffer[Z]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Z=0;Z<A.__webglColorRenderbuffer.length;Z++)A.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Z]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let W=I.textures;for(let Z=0,le=W.length;Z<le;Z++){let $=n.get(W[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(W[Z])}n.remove(I)}let C=0;function P(){C=0}function B(){let I=C;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),C+=1,I}function U(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function F(I,A){let W=n.get(I);if(I.isVideoTexture&&me(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let Z=I.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(W,I,A);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+A)}function O(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ee(W,I,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+A)}function X(I,A){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ee(W,I,A);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+A)}function V(I,A){let W=n.get(I);if(I.version>0&&W.__version!==I.version){re(W,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+A)}let te={[Ti]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},ae={[sn]:i.NEAREST,[Kc]:i.NEAREST_MIPMAP_NEAREST,[Tr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[wo]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},J={[em]:i.NEVER,[om]:i.ALWAYS,[tm]:i.LESS,[Lf]:i.LEQUAL,[nm]:i.EQUAL,[rm]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function Ae(I,A){if(A.type===Qn&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===rn||A.magFilter===wo||A.magFilter===Tr||A.magFilter===Hn||A.minFilter===rn||A.minFilter===wo||A.minFilter===Tr||A.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,te[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,te[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,te[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,ae[A.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,ae[A.minFilter]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,J[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==Tr&&A.minFilter!==Hn||A.type===Qn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Le(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",E));let Z=A.source,le=f.get(Z);le===void 0&&(le={},f.set(Z,le));let $=U(A);if($!==I.__cacheKey){le[$]===void 0&&(le[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),le[$].usedTimes++;let Ne=le[I.__cacheKey];Ne!==void 0&&(le[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(A)),I.__cacheKey=$,I.__webglTexture=le[$].texture}return W}function Oe(I,A,W){return Math.floor(Math.floor(I/W)/A)}function De(I,A,W,Z){let $=I.updateRanges;if($.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,W,Z,A.data);else{$.sort((Y,Q)=>Y.start-Q.start);let Ne=0;for(let Y=1;Y<$.length;Y++){let Q=$[Ne],xe=$[Y],Te=Q.start+Q.count,pe=Oe(xe.start,A.width,4),qe=Oe(Q.start,A.width,4);xe.start<=Te+1&&pe===qe&&Oe(xe.start+xe.count-1,A.width,4)===pe?Q.count=Math.max(Q.count,xe.start+xe.count-Q.start):(++Ne,$[Ne]=xe)}$.length=Ne+1;let L=i.getParameter(i.UNPACK_ROW_LENGTH),z=i.getParameter(i.UNPACK_SKIP_PIXELS),q=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Y=0,Q=$.length;Y<Q;Y++){let xe=$[Y],Te=Math.floor(xe.start/4),pe=Math.ceil(xe.count/4),qe=Te%A.width,k=Math.floor(Te/A.width),ye=pe,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,qe,k,ye,Se,W,Z,A.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,L),i.pixelStorei(i.UNPACK_SKIP_PIXELS,z),i.pixelStorei(i.UNPACK_SKIP_ROWS,q)}}function ee(I,A,W){let Z=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Z=i.TEXTURE_3D);let le=Le(I,A),$=A.source;t.bindTexture(Z,I.__webglTexture,i.TEXTURE0+W);let Ne=n.get($);if($.version!==Ne.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let L=lt.getPrimaries(lt.workingColorSpace),z=A.colorSpace===os?null:lt.getPrimaries(A.colorSpace),q=A.colorSpace===os||L===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);let Y=_(A.image,!1,s.maxTextureSize);Y=Ze(A,Y);let Q=r.convert(A.format,A.colorSpace),xe=r.convert(A.type),Te=x(A.internalFormat,Q,xe,A.colorSpace,A.isVideoTexture);Ae(Z,A);let pe,qe=A.mipmaps,k=A.isVideoTexture!==!0,ye=Ne.__version===void 0||le===!0,Se=$.dataReady,Ie=w(A,Y);if(A.isDepthTexture)Te=y(A.format===Ro,A.type),ye&&(k?t.texStorage2D(i.TEXTURE_2D,1,Te,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,Te,Y.width,Y.height,0,Q,xe,null));else if(A.isDataTexture)if(qe.length>0){k&&ye&&t.texStorage2D(i.TEXTURE_2D,Ie,Te,qe[0].width,qe[0].height);for(let ge=0,oe=qe.length;ge<oe;ge++)pe=qe[ge],k?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Q,xe,pe.data):t.texImage2D(i.TEXTURE_2D,ge,Te,pe.width,pe.height,0,Q,xe,pe.data);A.generateMipmaps=!1}else k?(ye&&t.texStorage2D(i.TEXTURE_2D,Ie,Te,Y.width,Y.height),Se&&De(A,Y,Q,xe)):t.texImage2D(i.TEXTURE_2D,0,Te,Y.width,Y.height,0,Q,xe,Y.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){k&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Te,qe[0].width,qe[0].height,Y.depth);for(let ge=0,oe=qe.length;ge<oe;ge++)if(pe=qe[ge],A.format!==Gn)if(Q!==null)if(k){if(Se)if(A.layerUpdates.size>0){let Fe=zf(pe.width,pe.height,A.format,A.type);for(let tt of A.layerUpdates){let Et=pe.data.subarray(tt*Fe/pe.data.BYTES_PER_ELEMENT,(tt+1)*Fe/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,tt,pe.width,pe.height,1,Q,Et)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,Y.depth,Q,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Te,pe.width,pe.height,Y.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,pe.width,pe.height,Y.depth,Q,xe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Te,pe.width,pe.height,Y.depth,0,Q,xe,pe.data)}else{k&&ye&&t.texStorage2D(i.TEXTURE_2D,Ie,Te,qe[0].width,qe[0].height);for(let ge=0,oe=qe.length;ge<oe;ge++)pe=qe[ge],A.format!==Gn?Q!==null?k?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Q,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Te,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,pe.width,pe.height,Q,xe,pe.data):t.texImage2D(i.TEXTURE_2D,ge,Te,pe.width,pe.height,0,Q,xe,pe.data)}else if(A.isDataArrayTexture)if(k){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,Te,Y.width,Y.height,Y.depth),Se)if(A.layerUpdates.size>0){let ge=zf(Y.width,Y.height,A.format,A.type);for(let oe of A.layerUpdates){let Fe=Y.data.subarray(oe*ge/Y.data.BYTES_PER_ELEMENT,(oe+1)*ge/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,Y.width,Y.height,1,Q,xe,Fe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Q,xe,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,Y.width,Y.height,Y.depth,0,Q,xe,Y.data);else if(A.isData3DTexture)k?(ye&&t.texStorage3D(i.TEXTURE_3D,Ie,Te,Y.width,Y.height,Y.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Q,xe,Y.data)):t.texImage3D(i.TEXTURE_3D,0,Te,Y.width,Y.height,Y.depth,0,Q,xe,Y.data);else if(A.isFramebufferTexture){if(ye)if(k)t.texStorage2D(i.TEXTURE_2D,Ie,Te,Y.width,Y.height);else{let ge=Y.width,oe=Y.height;for(let Fe=0;Fe<Ie;Fe++)t.texImage2D(i.TEXTURE_2D,Fe,Te,ge,oe,0,Q,xe,null),ge>>=1,oe>>=1}}else if(qe.length>0){if(k&&ye){let ge=Ge(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ie,Te,ge.width,ge.height)}for(let ge=0,oe=qe.length;ge<oe;ge++)pe=qe[ge],k?Se&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Q,xe,pe):t.texImage2D(i.TEXTURE_2D,ge,Te,Q,xe,pe);A.generateMipmaps=!1}else if(k){if(ye){let ge=Ge(Y);t.texStorage2D(i.TEXTURE_2D,Ie,Te,ge.width,ge.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q,xe,Y)}else t.texImage2D(i.TEXTURE_2D,0,Te,Q,xe,Y);m(A)&&p(Z),Ne.__version=$.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function re(I,A,W){if(A.image.length!==6)return;let Z=Le(I,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let $=n.get(le);if(le.version!==$.__version||Z===!0){t.activeTexture(i.TEXTURE0+W);let Ne=lt.getPrimaries(lt.workingColorSpace),L=A.colorSpace===os?null:lt.getPrimaries(A.colorSpace),z=A.colorSpace===os||Ne===L?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let q=A.isCompressedTexture||A.image[0].isCompressedTexture,Y=A.image[0]&&A.image[0].isDataTexture,Q=[];for(let oe=0;oe<6;oe++)!q&&!Y?Q[oe]=_(A.image[oe],!0,s.maxCubemapSize):Q[oe]=Y?A.image[oe].image:A.image[oe],Q[oe]=Ze(A,Q[oe]);let xe=Q[0],Te=r.convert(A.format,A.colorSpace),pe=r.convert(A.type),qe=x(A.internalFormat,Te,pe,A.colorSpace),k=A.isVideoTexture!==!0,ye=$.__version===void 0||Z===!0,Se=le.dataReady,Ie=w(A,xe);Ae(i.TEXTURE_CUBE_MAP,A);let ge;if(q){k&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,qe,xe.width,xe.height);for(let oe=0;oe<6;oe++){ge=Q[oe].mipmaps;for(let Fe=0;Fe<ge.length;Fe++){let tt=ge[Fe];A.format!==Gn?Te!==null?k?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,tt.width,tt.height,Te,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,qe,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,0,0,tt.width,tt.height,Te,pe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe,qe,tt.width,tt.height,0,Te,pe,tt.data)}}}else{if(ge=A.mipmaps,k&&ye){ge.length>0&&Ie++;let oe=Ge(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,qe,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(Y){k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Q[oe].width,Q[oe].height,Te,pe,Q[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,qe,Q[oe].width,Q[oe].height,0,Te,pe,Q[oe].data);for(let Fe=0;Fe<ge.length;Fe++){let Et=ge[Fe].image[oe].image;k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Et.width,Et.height,Te,pe,Et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,qe,Et.width,Et.height,0,Te,pe,Et.data)}}else{k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Te,pe,Q[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,qe,Te,pe,Q[oe]);for(let Fe=0;Fe<ge.length;Fe++){let tt=ge[Fe];k?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,0,0,Te,pe,tt.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Fe+1,qe,Te,pe,tt.image[oe])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),$.__version=le.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function de(I,A,W,Z,le,$){let Ne=r.convert(W.format,W.colorSpace),L=r.convert(W.type),z=x(W.internalFormat,Ne,L,W.colorSpace),q=n.get(A),Y=n.get(W);if(Y.__renderTarget=A,!q.__hasExternalTextures){let Q=Math.max(1,A.width>>$),xe=Math.max(1,A.height>>$);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,$,z,Q,xe,A.depth,0,Ne,L,null):t.texImage2D(le,$,z,Q,xe,0,Ne,L,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,le,Y.__webglTexture,0,ve(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,le,Y.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Re(I,A,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let Z=A.depthTexture,le=Z&&Z.isDepthTexture?Z.type:null,$=y(A.stencilBuffer,le),Ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,L=ve(A);ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,L,$,A.width,A.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,L,$,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,$,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,I)}else{let Z=A.textures;for(let le=0;le<Z.length;le++){let $=Z[le],Ne=r.convert($.format,$.colorSpace),L=r.convert($.type),z=x($.internalFormat,Ne,L,$.colorSpace),q=ve(A);W&&ue(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,z,A.width,A.height):ue(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,z,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function be(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(A.depthTexture);Z.__renderTarget=A,(!Z.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let le=Z.__webglTexture,$=ve(A);if(A.depthTexture.format===ho)ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(A.depthTexture.format===Ro)ue(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function He(I){let A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let Z=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Z){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Z.removeEventListener("dispose",le)};Z.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=Z}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Z=I.texture.mipmaps;Z&&Z.length>0?be(A.__webglFramebuffer[0],I):be(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Z]),A.__webglDepthbuffer[Z]===void 0)A.__webglDepthbuffer[Z]=i.createRenderbuffer(),Re(A.__webglDepthbuffer[Z],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,$)}}else{let Z=I.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Re(A.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,$)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(I,A,W){let Z=n.get(I);A!==void 0&&de(Z.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&He(I)}function N(I){let A=I.texture,W=n.get(I),Z=n.get(A);I.addEventListener("dispose",M);let le=I.textures,$=I.isWebGLCubeRenderTarget===!0,Ne=le.length>1;if(Ne||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=A.version,o.memory.textures++),$){W.__webglFramebuffer=[];for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[L]=[];for(let z=0;z<A.mipmaps.length;z++)W.__webglFramebuffer[L][z]=i.createFramebuffer()}else W.__webglFramebuffer[L]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let L=0;L<A.mipmaps.length;L++)W.__webglFramebuffer[L]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let L=0,z=le.length;L<z;L++){let q=n.get(le[L]);q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ue(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let L=0;L<le.length;L++){let z=le[L];W.__webglColorRenderbuffer[L]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[L]);let q=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),Q=x(z.internalFormat,q,Y,z.colorSpace,I.isXRRenderTarget===!0),xe=ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,Q,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,W.__webglColorRenderbuffer[L])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Re(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,A);for(let L=0;L<6;L++)if(A.mipmaps&&A.mipmaps.length>0)for(let z=0;z<A.mipmaps.length;z++)de(W.__webglFramebuffer[L][z],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,z);else de(W.__webglFramebuffer[L],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+L,0);m(A)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let L=0,z=le.length;L<z;L++){let q=le[L],Y=n.get(q),Q=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Y.__webglTexture),Ae(Q,q),de(W.__webglFramebuffer,I,q,i.COLOR_ATTACHMENT0+L,Q,0),m(q)&&p(Q)}t.unbindTexture()}else{let L=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Z.__webglTexture),Ae(L,A),A.mipmaps&&A.mipmaps.length>0)for(let z=0;z<A.mipmaps.length;z++)de(W.__webglFramebuffer[z],I,A,i.COLOR_ATTACHMENT0,L,z);else de(W.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,L,0);m(A)&&p(L),t.unbindTexture()}I.depthBuffer&&He(I)}function ce(I){let A=I.textures;for(let W=0,Z=A.length;W<Z;W++){let le=A[W];if(m(le)){let $=S(I),Ne=n.get(le).__webglTexture;t.bindTexture($,Ne),p($),t.unbindTexture()}}}let ne=[],ie=[];function se(I){if(I.samples>0){if(ue(I)===!1){let A=I.textures,W=I.width,Z=I.height,le=i.COLOR_BUFFER_BIT,$=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(I),L=A.length>1;if(L)for(let q=0;q<A.length;q++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let z=I.texture.mipmaps;z&&z.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let q=0;q<A.length;q++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),L){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[q]);let Y=n.get(A[q]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,W,Z,0,0,W,Z,le,i.NEAREST),l===!0&&(ne.length=0,ie.length=0,ne.push(i.COLOR_ATTACHMENT0+q),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push($),ie.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ie)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),L)for(let q=0;q<A.length;q++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[q]);let Y=n.get(A[q]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function ue(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function me(I){let A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function Ze(I,A){let W=I.colorSpace,Z=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==on&&W!==os&&(lt.getTransfer(W)===vt?(Z!==Gn||le!==pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=P,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=V,this.rebindTextures=ht,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ue}function oM(i,e){function t(n,s=os){let r,o=lt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wf)return i.BYTE;if(n===Tf)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===Eo)return i.HALF_FLOAT;if(n===Rf)return i.ALPHA;if(n===Cf)return i.RGB;if(n===Gn)return i.RGBA;if(n===ho)return i.DEPTH_COMPONENT;if(n===Ro)return i.DEPTH_STENCIL;if(n===Co)return i.RED;if(n===Qc)return i.RED_INTEGER;if(n===If)return i.RG;if(n===eh)return i.RG_INTEGER;if(n===th)return i.RGBA_INTEGER;if(n===el||n===tl||n===nl||n===il)if(o===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===nh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ih)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===rh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oh||n===ah||n===lh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oh||n===ah)return o===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===bh||n===Mh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_h)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mh)return o===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sh||n===wh||n===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Sh)return o===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Eh||n===Ah||n===Rh||n===Ch)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Eh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ao?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var aM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lM=`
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

}`,Qf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pt({vertexShader:aM,fragmentShader:lM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ed=class extends Ei{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Qf,p={},S=t.getContextAttributes(),x=null,y=null,w=[],E=[],M=new fe,T=null,v=new Vt;v.viewport=new ct;let b=new Vt;b.viewport=new ct;let C=[v,b],P=new Fc,B=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let re=w[ee];return re===void 0&&(re=new go,w[ee]=re),re.getTargetRaySpace()},this.getControllerGrip=function(ee){let re=w[ee];return re===void 0&&(re=new go,w[ee]=re),re.getGripSpace()},this.getHand=function(ee){let re=w[ee];return re===void 0&&(re=new go,w[ee]=re),re.getHandSpace()};function F(ee){let re=E.indexOf(ee.inputSource);if(re===-1)return;let de=w[re];de!==void 0&&(de.update(ee.inputSource,ee.frame,c||o),de.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",X);for(let ee=0;ee<w.length;ee++){let re=E[ee];re!==null&&(E[ee]=null,w[ee].disconnect(re))}B=null,U=null,m.reset();for(let ee in p)delete p[ee];e.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,Re=null,be=null;S.depth&&(be=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=S.stencil?Ro:ho,Re=S.stencil?Ao:Is);let He={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(He),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Jn(f.textureWidth,f.textureHeight,{format:Gn,type:pi,depthTexture:new Ta(f.textureWidth,f.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jn(d.framebufferWidth,d.framebufferHeight,{format:Gn,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(ee){for(let re=0;re<ee.removed.length;re++){let de=ee.removed[re],Re=E.indexOf(de);Re>=0&&(E[Re]=null,w[Re].disconnect(de))}for(let re=0;re<ee.added.length;re++){let de=ee.added[re],Re=E.indexOf(de);if(Re===-1){for(let He=0;He<w.length;He++)if(He>=E.length){E.push(de),Re=He;break}else if(E[He]===null){E[He]=de,Re=He;break}if(Re===-1)break}let be=w[Re];be&&be.connect(de)}}let V=new D,te=new D;function ae(ee,re,de){V.setFromMatrixPosition(re.matrixWorld),te.setFromMatrixPosition(de.matrixWorld);let Re=V.distanceTo(te),be=re.projectionMatrix.elements,He=de.projectionMatrix.elements,ht=be[14]/(be[10]-1),N=be[14]/(be[10]+1),ce=(be[9]+1)/be[5],ne=(be[9]-1)/be[5],ie=(be[8]-1)/be[0],se=(He[8]+1)/He[0],ve=ht*ie,ue=ht*se,me=Re/(-ie+se),Ze=me*-ie;if(re.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ze),ee.translateZ(me),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),be[10]===-1)ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Ge=ht+me,I=N+me,A=ve-Ze,W=ue+(Re-Ze),Z=ce*N/I*Ge,le=ne*N/I*Ge;ee.projectionMatrix.makePerspective(A,W,Z,le,Ge,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function J(ee,re){re===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(re.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let re=ee.near,de=ee.far;m.texture!==null&&(m.depthNear>0&&(re=m.depthNear),m.depthFar>0&&(de=m.depthFar)),P.near=b.near=v.near=re,P.far=b.far=v.far=de,(B!==P.near||U!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),B=P.near,U=P.far),P.layers.mask=ee.layers.mask|6,v.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let Re=ee.parent,be=P.cameras;J(P,Re);for(let He=0;He<be.length;He++)J(be[He],Re);be.length===2?ae(P,v,b):P.projectionMatrix.copy(v.projectionMatrix),Ae(ee,P,Re)};function Ae(ee,re,de){de===null?ee.matrix.copy(re.matrixWorld):(ee.matrix.copy(de.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(re.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(re.projectionMatrix),ee.projectionMatrixInverse.copy(re.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=lr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(ee){return p[ee]};let Le=null;function Oe(ee,re){if(h=re.getViewerPose(c||o),g=re,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let Re=!1;de.length!==P.cameras.length&&(P.cameras.length=0,Re=!0);for(let N=0;N<de.length;N++){let ce=de[N],ne=null;if(d!==null)ne=d.getViewport(ce);else{let se=u.getViewSubImage(f,ce);ne=se.viewport,N===0&&(e.setRenderTargetTextures(y,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(y))}let ie=C[N];ie===void 0&&(ie=new Vt,ie.layers.enable(N),ie.viewport=new ct,C[N]=ie),ie.matrix.fromArray(ce.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(ne.x,ne.y,ne.width,ne.height),N===0&&(P.matrix.copy(ie.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Re===!0&&P.cameras.push(ie)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let N=u.getDepthInformation(de[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<de.length;N++){let ce=de[N].camera;if(ce){let ne=p[ce];ne||(ne=new Ea,p[ce]=ne);let ie=u.getCameraImage(ce);ne.sourceTexture=ie}}}}for(let de=0;de<w.length;de++){let Re=E[de],be=w[de];Re!==null&&be!==void 0&&be.update(Re,re,c||o)}Le&&Le(ee,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),g=null}let De=new Vm;De.setAnimationLoop(Oe),this.setAnimationLoop=function(ee){Le=ee},this.dispose=function(){}}},Rr=new En,cM=new Je;function hM(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ff(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,S,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=e.get(p),x=S.envMap,y=S.envMapRotation;x&&(m.envMap.value=x,Rr.copy(y),Rr.x*=-1,Rr.y*=-1,Rr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Rr.y*=-1,Rr.z*=-1),m.envMapRotation.value.setFromMatrix4(cM.makeRotationFromEuler(Rr)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function uM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){let y=x.program;n.uniformBlockBinding(S,y)}function c(S,x){let y=s[S.id];y===void 0&&(g(S),y=h(S),s[S.id]=y,S.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let x=u();S.__bindingPointIndex=x;let y=i.createBuffer(),w=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,y),y}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let x=s[S.id],y=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let E=0,M=y.length;E<M;E++){let T=Array.isArray(y[E])?y[E]:[y[E]];for(let v=0,b=T.length;v<b;v++){let C=T[v];if(d(C,E,v,w)===!0){let P=C.__offset,B=Array.isArray(C.value)?C.value:[C.value],U=0;for(let F=0;F<B.length;F++){let O=B[F],X=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,P+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,x,y,w){let E=S.value,M=x+"_"+y;if(w[M]===void 0)return typeof E=="number"||typeof E=="boolean"?w[M]=E:w[M]=E.clone(),!0;{let T=w[M];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return w[M]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(S){let x=S.uniforms,y=0,w=16;for(let M=0,T=x.length;M<T;M++){let v=Array.isArray(x[M])?x[M]:[x[M]];for(let b=0,C=v.length;b<C;b++){let P=v[b],B=Array.isArray(P.value)?P.value:[P.value];for(let U=0,F=B.length;U<F;U++){let O=B[U],X=_(O),V=y%w,te=V%X.boundary,ae=V+te;y+=te,ae!==0&&w-ae<X.storage&&(y+=w-ae),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=X.storage}}}let E=y%w;return E>0&&(y+=w-E),S.__size=y,S.__cache={},this}function _(S){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function m(S){let x=S.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Fh=class{constructor(e={}){let{canvas:t=am(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,S=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,w=!1;this._outputColorSpace=Ft;let E=0,M=0,T=null,v=-1,b=null,C=new ct,P=new ct,B=null,U=new Pe(0),F=0,O=t.width,X=t.height,V=1,te=null,ae=null,J=new ct(0,0,O,X),Ae=new ct(0,0,O,X),Le=!1,Oe=new _o,De=!1,ee=!1,re=new Je,de=new D,Re=new ct,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function ht(){return T===null?V:1}let N=n;function ce(R,H){return t.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",ge,!1),N===null){let H="webgl2";if(N=ce(H,R),N===null)throw ce(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ne,ie,se,ve,ue,me,Ze,Ge,I,A,W,Z,le,$,Ne,L,z,q,Y,Q,xe,Te,pe,qe;function k(){ne=new Cv(N),ne.init(),Te=new oM(N,ne),ie=new Mv(N,ne,e,Te),se=new sM(N,ne),ie.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),ve=new Lv(N),ue=new Xb,me=new rM(N,ne,se,ue,ie,Te,ve),Ze=new wv(y),Ge=new Rv(y),I=new B1(N),pe=new vv(N,I),A=new Iv(N,I,ve,pe),W=new Nv(N,A,I,ve),Y=new Dv(N,ie,me),L=new Sv(ue),Z=new Wb(y,Ze,Ge,ne,ie,pe,L),le=new hM(y,ue),$=new Yb,Ne=new Qb(ne),q=new yv(y,Ze,Ge,se,W,d,l),z=new nM(y,W,ie),qe=new uM(N,ve,ie,se),Q=new bv(N,ne,ve),xe=new Pv(N,ne,ve),ve.programs=Z.programs,y.capabilities=ie,y.extensions=ne,y.properties=ue,y.renderLists=$,y.shadowMap=z,y.state=se,y.info=ve}k();let ye=new ed(y,N);this.xr=ye,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ne.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ne.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(R){R!==void 0&&(V=R,this.setSize(O,X,!1))},this.getSize=function(R){return R.set(O,X)},this.setSize=function(R,H,j=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,X=H,t.width=Math.floor(R*V),t.height=Math.floor(H*V),j===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(O*V,X*V).floor()},this.setDrawingBufferSize=function(R,H,j){O=R,X=H,V=j,t.width=Math.floor(R*j),t.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,H,j,K){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,H,j,K),se.viewport(C.copy(J).multiplyScalar(V).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,H,j,K){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,H,j,K),se.scissor(P.copy(Ae).multiplyScalar(V).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(R){se.setScissorTest(Le=R)},this.setOpaqueSort=function(R){te=R},this.setTransparentSort=function(R){ae=R},this.getClearColor=function(R){return R.copy(q.getClearColor())},this.setClearColor=function(){q.setClearColor(...arguments)},this.getClearAlpha=function(){return q.getClearAlpha()},this.setClearAlpha=function(){q.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,j=!0){let K=0;if(R){let G=!1;if(T!==null){let _e=T.texture.format;G=_e===th||_e===eh||_e===Qc}if(G){let _e=T.texture.type,Ee=_e===pi||_e===Is||_e===To||_e===Ao||_e===Jc||_e===$c,Ue=q.getClearColor(),Ce=q.getClearAlpha(),We=Ue.r,Ye=Ue.g,ze=Ue.b;Ee?(g[0]=We,g[1]=Ye,g[2]=ze,g[3]=Ce,N.clearBufferuiv(N.COLOR,0,g)):(_[0]=We,_[1]=Ye,_[2]=ze,_[3]=Ce,N.clearBufferiv(N.COLOR,0,_))}else K|=N.COLOR_BUFFER_BIT}H&&(K|=N.DEPTH_BUFFER_BIT),j&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),q.dispose(),$.dispose(),Ne.dispose(),ue.dispose(),Ze.dispose(),Ge.dispose(),W.dispose(),pe.dispose(),qe.dispose(),Z.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",bi),ye.removeEventListener("sessionend",dp),Xs.stop()};function Se(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=ve.autoReset,H=z.enabled,j=z.autoUpdate,K=z.needsUpdate,G=z.type;k(),ve.autoReset=R,z.enabled=H,z.autoUpdate=j,z.needsUpdate=K,z.type=G}function ge(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){let H=R.target;H.removeEventListener("dispose",oe),Fe(H)}function Fe(R){tt(R),ue.remove(R)}function tt(R){let H=ue.get(R).programs;H!==void 0&&(H.forEach(function(j){Z.releaseProgram(j)}),R.isShaderMaterial&&Z.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,K,G,_e){H===null&&(H=be);let Ee=G.isMesh&&G.matrixWorld.determinant()<0,Ue=ix(R,H,j,K,G);se.setMaterial(K,Ee);let Ce=j.index,We=1;if(K.wireframe===!0){if(Ce=A.getWireframeAttribute(j),Ce===void 0)return;We=2}let Ye=j.drawRange,ze=j.attributes.position,at=Ye.start*We,Mt=(Ye.start+Ye.count)*We;_e!==null&&(at=Math.max(at,_e.start*We),Mt=Math.min(Mt,(_e.start+_e.count)*We)),Ce!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Ce.count)):ze!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,ze.count));let Ut=Mt-at;if(Ut<0||Ut===1/0)return;pe.setup(G,K,Ue,j,Ce);let It,wt=Q;if(Ce!==null&&(It=I.get(Ce),wt=xe,wt.setIndex(It)),G.isMesh)K.wireframe===!0?(se.setLineWidth(K.wireframeLinewidth*ht()),wt.setMode(N.LINES)):wt.setMode(N.TRIANGLES);else if(G.isLine){let Ve=K.linewidth;Ve===void 0&&(Ve=1),se.setLineWidth(Ve*ht()),G.isLineSegments?wt.setMode(N.LINES):G.isLineLoop?wt.setMode(N.LINE_LOOP):wt.setMode(N.LINE_STRIP)}else G.isPoints?wt.setMode(N.POINTS):G.isSprite&&wt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),wt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))wt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ve=G._multiDrawStarts,Lt=G._multiDrawCounts,dt=G._multiDrawCount,Nn=Ce?I.get(Ce).bytesPerElement:1,Vr=ue.get(K).currentProgram.getUniforms();for(let Un=0;Un<dt;Un++)Vr.setValue(N,"_gl_DrawID",Un),wt.render(Ve[Un]/Nn,Lt[Un])}else if(G.isInstancedMesh)wt.renderInstances(at,Ut,G.count);else if(j.isInstancedBufferGeometry){let Ve=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Lt=Math.min(j.instanceCount,Ve);wt.renderInstances(at,Ut,Lt)}else wt.render(at,Ut)};function Et(R,H,j){R.transparent===!0&&R.side===At&&R.forceSinglePass===!1?(R.side=an,R.needsUpdate=!0,Ll(R,H,j),R.side=kn,R.needsUpdate=!0,Ll(R,H,j),R.side=At):Ll(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),p=Ne.get(j),p.init(H),x.push(p),j.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==j&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let K=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let _e=G.material;if(_e)if(Array.isArray(_e))for(let Ee=0;Ee<_e.length;Ee++){let Ue=_e[Ee];Et(Ue,j,G),K.add(Ue)}else Et(_e,j,G),K.add(_e)}),p=x.pop(),K},this.compileAsync=function(R,H,j=null){let K=this.compile(R,H,j);return new Promise(G=>{function _e(){if(K.forEach(function(Ee){ue.get(Ee).currentProgram.isReady()&&K.delete(Ee)}),K.size===0){G(R);return}setTimeout(_e,10)}ne.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let xt=null;function Vi(R){xt&&xt(R)}function bi(){Xs.stop()}function dp(){Xs.start()}let Xs=new Vm;Xs.setAnimationLoop(Vi),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(R){xt=R,ye.setAnimationLoop(R),R===null?Xs.stop():Xs.start()},ye.addEventListener("sessionstart",bi),ye.addEventListener("sessionend",dp),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,T),p=Ne.get(R,x.length),p.init(H),x.push(p),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Oe.setFromProjectionMatrix(re,fi,H.reversedDepth),ee=this.localClippingEnabled,De=L.init(this.clippingPlanes,ee),m=$.get(R,S.length),m.init(),S.push(m),ye.enabled===!0&&ye.isPresenting===!0){let _e=y.xr.getDepthSensingMesh();_e!==null&&Mu(_e,H,-1/0,y.sortObjects)}Mu(R,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(te,ae),He=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,He&&q.addToRenderList(m,R),this.info.render.frame++,De===!0&&L.beginShadows();let j=p.state.shadowsArray;z.render(j,R,H),De===!0&&L.endShadows(),this.info.autoReset===!0&&this.info.reset();let K=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){let _e=H.cameras;if(G.length>0)for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++){let Ce=_e[Ee];mp(K,G,R,Ce)}He&&q.render(R);for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++){let Ce=_e[Ee];pp(m,R,Ce,Ce.viewport)}}else G.length>0&&mp(K,G,R,H),He&&q.render(R),pp(m,R,H);T!==null&&M===0&&(me.updateMultisampleRenderTarget(T),me.updateRenderTargetMipmap(T)),R.isScene===!0&&R.onAfterRender(y,R,H),pe.resetDefaultState(),v=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],De===!0&&L.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Mu(R,H,j,K){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Oe.intersectsSprite(R)){K&&Re.setFromMatrixPosition(R.matrixWorld).applyMatrix4(re);let Ee=W.update(R),Ue=R.material;Ue.visible&&m.push(R,Ee,Ue,j,Re.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Oe.intersectsObject(R))){let Ee=W.update(R),Ue=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Re.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Re.copy(Ee.boundingSphere.center)),Re.applyMatrix4(R.matrixWorld).applyMatrix4(re)),Array.isArray(Ue)){let Ce=Ee.groups;for(let We=0,Ye=Ce.length;We<Ye;We++){let ze=Ce[We],at=Ue[ze.materialIndex];at&&at.visible&&m.push(R,Ee,at,j,Re.z,ze)}}else Ue.visible&&m.push(R,Ee,Ue,j,Re.z,null)}}let _e=R.children;for(let Ee=0,Ue=_e.length;Ee<Ue;Ee++)Mu(_e[Ee],H,j,K)}function pp(R,H,j,K){let G=R.opaque,_e=R.transmissive,Ee=R.transparent;p.setupLightsView(j),De===!0&&L.setGlobalState(y.clippingPlanes,j),K&&se.viewport(C.copy(K)),G.length>0&&Pl(G,H,j),_e.length>0&&Pl(_e,H,j),Ee.length>0&&Pl(Ee,H,j),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function mp(R,H,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Jn(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?Eo:pi,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let _e=p.state.transmissionRenderTarget[K.id],Ee=K.viewport||C;_e.setSize(Ee.z*y.transmissionResolutionScale,Ee.w*y.transmissionResolutionScale);let Ue=y.getRenderTarget(),Ce=y.getActiveCubeFace(),We=y.getActiveMipmapLevel();y.setRenderTarget(_e),y.getClearColor(U),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),He&&q.render(j);let Ye=y.toneMapping;y.toneMapping=rs;let ze=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),De===!0&&L.setGlobalState(y.clippingPlanes,K),Pl(R,j,K),me.updateMultisampleRenderTarget(_e),me.updateRenderTargetMipmap(_e),ne.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Mt=0,Ut=H.length;Mt<Ut;Mt++){let It=H[Mt],wt=It.object,Ve=It.geometry,Lt=It.material,dt=It.group;if(Lt.side===At&&wt.layers.test(K.layers)){let Nn=Lt.side;Lt.side=an,Lt.needsUpdate=!0,gp(wt,j,K,Ve,Lt,dt),Lt.side=Nn,Lt.needsUpdate=!0,at=!0}}at===!0&&(me.updateMultisampleRenderTarget(_e),me.updateRenderTargetMipmap(_e))}y.setRenderTarget(Ue,Ce,We),y.setClearColor(U,F),ze!==void 0&&(K.viewport=ze),y.toneMapping=Ye}function Pl(R,H,j){let K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,_e=R.length;G<_e;G++){let Ee=R[G],Ue=Ee.object,Ce=Ee.geometry,We=Ee.group,Ye=Ee.material;Ye.allowOverride===!0&&K!==null&&(Ye=K),Ue.layers.test(j.layers)&&gp(Ue,H,j,Ce,Ye,We)}}function gp(R,H,j,K,G,_e){R.onBeforeRender(y,H,j,K,G,_e),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,j,K,R,_e),G.transparent===!0&&G.side===At&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,y.renderBufferDirect(j,H,K,G,R,_e),G.side=kn,G.needsUpdate=!0,y.renderBufferDirect(j,H,K,G,R,_e),G.side=At):y.renderBufferDirect(j,H,K,G,R,_e),R.onAfterRender(y,H,j,K,G,_e)}function Ll(R,H,j){H.isScene!==!0&&(H=be);let K=ue.get(R),G=p.state.lights,_e=p.state.shadowsArray,Ee=G.state.version,Ue=Z.getParameters(R,G.state,_e,H,j),Ce=Z.getProgramCacheKey(Ue),We=K.programs;K.environment=R.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(R.isMeshStandardMaterial?Ge:Ze).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",oe),We=new Map,K.programs=We);let Ye=We.get(Ce);if(Ye!==void 0){if(K.currentProgram===Ye&&K.lightsStateVersion===Ee)return _p(R,Ue),Ye}else Ue.uniforms=Z.getUniforms(R),R.onBeforeCompile(Ue,y),Ye=Z.acquireProgram(Ue,Ce),We.set(Ce,Ye),K.uniforms=Ue.uniforms;let ze=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(ze.clippingPlanes=L.uniform),_p(R,Ue),K.needsLights=rx(R),K.lightsStateVersion=Ee,K.needsLights&&(ze.ambientLightColor.value=G.state.ambient,ze.lightProbe.value=G.state.probe,ze.directionalLights.value=G.state.directional,ze.directionalLightShadows.value=G.state.directionalShadow,ze.spotLights.value=G.state.spot,ze.spotLightShadows.value=G.state.spotShadow,ze.rectAreaLights.value=G.state.rectArea,ze.ltc_1.value=G.state.rectAreaLTC1,ze.ltc_2.value=G.state.rectAreaLTC2,ze.pointLights.value=G.state.point,ze.pointLightShadows.value=G.state.pointShadow,ze.hemisphereLights.value=G.state.hemi,ze.directionalShadowMap.value=G.state.directionalShadowMap,ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ze.spotShadowMap.value=G.state.spotShadowMap,ze.spotLightMatrix.value=G.state.spotLightMatrix,ze.spotLightMap.value=G.state.spotLightMap,ze.pointShadowMap.value=G.state.pointShadowMap,ze.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ye,K.uniformsList=null,Ye}function xp(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Do.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function _p(R,H){let j=ue.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function ix(R,H,j,K,G){H.isScene!==!0&&(H=be),me.resetTextureUnits();let _e=H.fog,Ee=K.isMeshStandardMaterial?H.environment:null,Ue=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:on,Ce=(K.isMeshStandardMaterial?Ge:Ze).get(K.envMap||Ee),We=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ye=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),ze=!!j.morphAttributes.position,at=!!j.morphAttributes.normal,Mt=!!j.morphAttributes.color,Ut=rs;K.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ut=y.toneMapping);let It=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,wt=It!==void 0?It.length:0,Ve=ue.get(K),Lt=p.state.lights;if(De===!0&&(ee===!0||R!==b)){let vn=R===b&&K.id===v;L.setState(K,R,vn)}let dt=!1;K.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Lt.state.version||Ve.outputColorSpace!==Ue||G.isBatchedMesh&&Ve.batching===!1||!G.isBatchedMesh&&Ve.batching===!0||G.isBatchedMesh&&Ve.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Ve.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Ve.instancing===!1||!G.isInstancedMesh&&Ve.instancing===!0||G.isSkinnedMesh&&Ve.skinning===!1||!G.isSkinnedMesh&&Ve.skinning===!0||G.isInstancedMesh&&Ve.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Ve.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Ve.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Ve.instancingMorph===!1&&G.morphTexture!==null||Ve.envMap!==Ce||K.fog===!0&&Ve.fog!==_e||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==L.numPlanes||Ve.numIntersection!==L.numIntersection)||Ve.vertexAlphas!==We||Ve.vertexTangents!==Ye||Ve.morphTargets!==ze||Ve.morphNormals!==at||Ve.morphColors!==Mt||Ve.toneMapping!==Ut||Ve.morphTargetsCount!==wt)&&(dt=!0):(dt=!0,Ve.__version=K.version);let Nn=Ve.currentProgram;dt===!0&&(Nn=Ll(K,H,G));let Vr=!1,Un=!1,Qo=!1,Dt=Nn.getUniforms(),Xn=Ve.uniforms;if(se.useProgram(Nn.program)&&(Vr=!0,Un=!0,Qo=!0),K.id!==v&&(v=K.id,Un=!0),Vr||b!==R){se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Dt.setValue(N,"projectionMatrix",R.projectionMatrix),Dt.setValue(N,"viewMatrix",R.matrixWorldInverse);let wn=Dt.map.cameraPosition;wn!==void 0&&wn.setValue(N,de.setFromMatrixPosition(R.matrixWorld)),ie.logarithmicDepthBuffer&&Dt.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Dt.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,Un=!0,Qo=!0)}if(G.isSkinnedMesh){Dt.setOptional(N,G,"bindMatrix"),Dt.setOptional(N,G,"bindMatrixInverse");let vn=G.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Dt.setValue(N,"boneTexture",vn.boneTexture,me))}G.isBatchedMesh&&(Dt.setOptional(N,G,"batchingTexture"),Dt.setValue(N,"batchingTexture",G._matricesTexture,me),Dt.setOptional(N,G,"batchingIdTexture"),Dt.setValue(N,"batchingIdTexture",G._indirectTexture,me),Dt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Dt.setValue(N,"batchingColorTexture",G._colorsTexture,me));let qn=j.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&Y.update(G,j,Nn),(Un||Ve.receiveShadow!==G.receiveShadow)&&(Ve.receiveShadow=G.receiveShadow,Dt.setValue(N,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Xn.envMap.value=Ce,Xn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Xn.envMapIntensity.value=H.environmentIntensity),Un&&(Dt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Ve.needsLights&&sx(Xn,Qo),_e&&K.fog===!0&&le.refreshFogUniforms(Xn,_e),le.refreshMaterialUniforms(Xn,K,V,X,p.state.transmissionRenderTarget[R.id]),Do.upload(N,xp(Ve),Xn,me)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Do.upload(N,xp(Ve),Xn,me),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Dt.setValue(N,"center",G.center),Dt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Dt.setValue(N,"normalMatrix",G.normalMatrix),Dt.setValue(N,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let vn=K.uniformsGroups;for(let wn=0,Su=vn.length;wn<Su;wn++){let qs=vn[wn];qe.update(qs,Nn),qe.bind(qs,Nn)}}return Nn}function sx(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function rx(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(R,H,j){let K=ue.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),ue.get(R.texture).__webglTexture=H,ue.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){let j=ue.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};let ox=N.createFramebuffer();this.setRenderTarget=function(R,H=0,j=0){T=R,E=H,M=j;let K=!0,G=null,_e=!1,Ee=!1;if(R){let Ce=ue.get(R);if(Ce.__useDefaultFramebuffer!==void 0)se.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(Ce.__webglFramebuffer===void 0)me.setupRenderTarget(R);else if(Ce.__hasExternalTextures)me.rebindTextures(R,ue.get(R.texture).__webglTexture,ue.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let ze=R.depthTexture;if(Ce.__boundDepthTexture!==ze){if(ze!==null&&ue.has(ze)&&(R.width!==ze.image.width||R.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(R)}}let We=R.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Ee=!0);let Ye=ue.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?G=Ye[H][j]:G=Ye[H],_e=!0):R.samples>0&&me.useMultisampledRTT(R)===!1?G=ue.get(R).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[j]:G=Ye,C.copy(R.viewport),P.copy(R.scissor),B=R.scissorTest}else C.copy(J).multiplyScalar(V).floor(),P.copy(Ae).multiplyScalar(V).floor(),B=Le;if(j!==0&&(G=ox),se.bindFramebuffer(N.FRAMEBUFFER,G)&&K&&se.drawBuffers(R,G),se.viewport(C),se.scissor(P),se.setScissorTest(B),_e){let Ce=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,j)}else if(Ee){let Ce=H;for(let We=0;We<R.textures.length;We++){let Ye=ue.get(R.textures[We]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+We,Ye.__webglTexture,j,Ce)}}else if(R!==null&&j!==0){let Ce=ue.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ce.__webglTexture,j)}v=-1},this.readRenderTargetPixels=function(R,H,j,K,G,_e,Ee,Ue=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce){se.bindFramebuffer(N.FRAMEBUFFER,Ce);try{let We=R.textures[Ue],Ye=We.format,ze=We.type;if(!ie.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-K&&j>=0&&j<=R.height-G&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ue),N.readPixels(H,j,K,G,Te.convert(Ye),Te.convert(ze),_e))}finally{let We=T!==null?ue.get(T).__webglFramebuffer:null;se.bindFramebuffer(N.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,K,G,_e,Ee,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=ue.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ee!==void 0&&(Ce=Ce[Ee]),Ce)if(H>=0&&H<=R.width-K&&j>=0&&j<=R.height-G){se.bindFramebuffer(N.FRAMEBUFFER,Ce);let We=R.textures[Ue],Ye=We.format,ze=We.type;if(!ie.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.bufferData(N.PIXEL_PACK_BUFFER,_e.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ue),N.readPixels(H,j,K,G,Te.convert(Ye),Te.convert(ze),0);let Mt=T!==null?ue.get(T).__webglFramebuffer:null;se.bindFramebuffer(N.FRAMEBUFFER,Mt);let Ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lm(N,Ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,at),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,_e),N.deleteBuffer(at),N.deleteSync(Ut),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,j=0){let K=Math.pow(2,-j),G=Math.floor(R.image.width*K),_e=Math.floor(R.image.height*K),Ee=H!==null?H.x:0,Ue=H!==null?H.y:0;me.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,Ee,Ue,G,_e),se.unbindTexture()};let ax=N.createFramebuffer(),lx=N.createFramebuffer();this.copyTextureToTexture=function(R,H,j=null,K=null,G=0,_e=null){_e===null&&(G!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=G,G=0):_e=0);let Ee,Ue,Ce,We,Ye,ze,at,Mt,Ut,It=R.isCompressedTexture?R.mipmaps[_e]:R.image;if(j!==null)Ee=j.max.x-j.min.x,Ue=j.max.y-j.min.y,Ce=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,Ye=j.min.y,ze=j.isBox3?j.min.z:0;else{let qn=Math.pow(2,-G);Ee=Math.floor(It.width*qn),Ue=Math.floor(It.height*qn),R.isDataArrayTexture?Ce=It.depth:R.isData3DTexture?Ce=Math.floor(It.depth*qn):Ce=1,We=0,Ye=0,ze=0}K!==null?(at=K.x,Mt=K.y,Ut=K.z):(at=0,Mt=0,Ut=0);let wt=Te.convert(H.format),Ve=Te.convert(H.type),Lt;H.isData3DTexture?(me.setTexture3D(H,0),Lt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(me.setTexture2DArray(H,0),Lt=N.TEXTURE_2D_ARRAY):(me.setTexture2D(H,0),Lt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let dt=N.getParameter(N.UNPACK_ROW_LENGTH),Nn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Vr=N.getParameter(N.UNPACK_SKIP_PIXELS),Un=N.getParameter(N.UNPACK_SKIP_ROWS),Qo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ye),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ze);let Dt=R.isDataArrayTexture||R.isData3DTexture,Xn=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){let qn=ue.get(R),vn=ue.get(H),wn=ue.get(qn.__renderTarget),Su=ue.get(vn.__renderTarget);se.bindFramebuffer(N.READ_FRAMEBUFFER,wn.__webglFramebuffer),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,Su.__webglFramebuffer);for(let qs=0;qs<Ce;qs++)Dt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(R).__webglTexture,G,ze+qs),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ue.get(H).__webglTexture,_e,Ut+qs)),N.blitFramebuffer(We,Ye,Ee,Ue,at,Mt,Ee,Ue,N.DEPTH_BUFFER_BIT,N.NEAREST);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||ue.has(R)){let qn=ue.get(R),vn=ue.get(H);se.bindFramebuffer(N.READ_FRAMEBUFFER,ax),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,lx);for(let wn=0;wn<Ce;wn++)Dt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qn.__webglTexture,G,ze+wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qn.__webglTexture,G),Xn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,_e,Ut+wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,_e),G!==0?N.blitFramebuffer(We,Ye,Ee,Ue,at,Mt,Ee,Ue,N.COLOR_BUFFER_BIT,N.NEAREST):Xn?N.copyTexSubImage3D(Lt,_e,at,Mt,Ut+wn,We,Ye,Ee,Ue):N.copyTexSubImage2D(Lt,_e,at,Mt,We,Ye,Ee,Ue);se.bindFramebuffer(N.READ_FRAMEBUFFER,null),se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xn?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Lt,_e,at,Mt,Ut,Ee,Ue,Ce,wt,Ve,It.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,_e,at,Mt,Ut,Ee,Ue,Ce,wt,It.data):N.texSubImage3D(Lt,_e,at,Mt,Ut,Ee,Ue,Ce,wt,Ve,It):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,_e,at,Mt,Ee,Ue,wt,Ve,It.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,_e,at,Mt,It.width,It.height,wt,It.data):N.texSubImage2D(N.TEXTURE_2D,_e,at,Mt,Ee,Ue,wt,Ve,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,dt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Vr),N.pixelStorei(N.UNPACK_SKIP_ROWS,Un),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qo),_e===0&&H.generateMipmaps&&N.generateMipmap(Lt),se.unbindTexture()},this.initRenderTarget=function(R){ue.get(R).__webglFramebuffer===void 0&&me.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?me.setTextureCube(R,0):R.isData3DTexture?me.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?me.setTexture2DArray(R,0):me.setTexture2D(R,0),se.unbindTexture()},this.resetState=function(){E=0,M=0,T=null,se.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var ol=new D;function ei(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ol.copy(e),ol[n]=0,ol.normalize();let c=.5*o/(o+a),h=1-ol.angleTo(i)/l;return Math.sign(ol[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Bh=class i extends Ai{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new D,m=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[S+0]=ei(_,c,"z","y",r,n),d[S+1]=1-ei(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[S+0]=1-ei(_,c,"z","y",r,n),d[S+1]=1-ei(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[S+0]=1-ei(_,c,"x","z",r,e),d[S+1]=ei(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[S+0]=1-ei(_,c,"x","z",r,e),d[S+1]=1-ei(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[S+0]=1-ei(_,c,"x","y",r,e),d[S+1]=1-ei(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[S+0]=ei(_,c,"x","y",r,e),d[S+1]=1-ei(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var en=Math.PI,cs=en*2,{cos:In,sin:cn}=Math,ln=16773074,ti=16775397,$e=16492852,Cn=16772234,Mn=2078130,Ls=7534300,Uo=1652831,Fo=1791616,al=16733553,mi=16751787,Pr=11829501,kh=7684263,Lr=10440511,ls=14914387,fM=new Ai,dM=new Bh(1,1,1,1,.13),pM=new yr(.5,14,10),mM=new Oa(.5,1),gM=new xr(.5,.5,1,20),xM=new xr(.06,.5,1,14),_M=new xr(.5,.34,1,16),yM=new D(0,1,0),Oo=(...i)=>new D(...i),vM=new Va({vertexColors:!0,shininess:28,specular:3420985,side:At}),nd=new Map,Ds=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}shape(e,t,n,s,r,o,a,l,c=0,h=0,u=0){let f=c.isQuaternion?c:new Ht().setFromEuler(new En(c,h,u,"YXZ")),d=new Je().compose(Oo(n,s,r),f,Oo(o,a,l)),g=new Qe().getNormalMatrix(d),_=new Pe(t),m=Oo(),p=Oo(),S=this.p.length/3,{position:x,normal:y}=e.attributes;for(let w=0;w<x.count;w++){m.fromBufferAttribute(x,w).applyMatrix4(d),p.fromBufferAttribute(y,w).applyNormalMatrix(g),this.p.push(m.x,m.y,m.z),this.n.push(p.x,p.y,p.z);let E=.9+.1*p.y;this.c.push(_.r*E,_.g*E,_.b*E)}if(e.index)for(let w of e.index.array)this.i.push(S+w);else for(let w=0;w<x.count;w++)this.i.push(S+w)}box(...e){this.shape(dM,...e)}slab(...e){this.shape(fM,...e)}ball(e,t,n,s,r,o=r,a=r,...l){this.shape(pM,e,t,n,s,r,o,a,...l)}stone(...e){this.shape(mM,...e)}disk(e,t,n,s,r,o,a=r,...l){this.shape(gM,e,t,n,s,r,o,a,...l)}taper(...e){this.shape(xM,...e)}planter(...e){this.shape(_M,...e)}beam(e,t,n,s){let r=Oo(...t),o=Oo(...n),a=r.clone().lerp(o,.5),l=new Ht().setFromUnitVectors(yM,o.clone().sub(r).normalize());this.disk(e,a.x,a.y,a.z,s,r.distanceTo(o),s,l)}hoop(e,t,n,s,r,o,a=.04,l=0,c=0,h=cs,u=0){this.shape(new za(.5,a/Math.max(r,o),7,28,h),e,t,n,s,r,o,Math.max(r,o),l,c,u)}star(e,t,n,s,r,o=0,a=0){let l=new bo;for(let c=0;c<10;c++){let h=en/2+c*cs/10,u=c%2?.24:.51;l[c?"lineTo":"moveTo"](u*In(h),u*cn(h))}l.closePath(),this.shape(new Fa(l,{depth:.11,bevelThickness:.05,bevelSize:.036,bevelSegments:1}),e,t,n,s,r,r,r,o,0,a)}geo(){let e=new pt;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new je(n,3));return e.setIndex(this.i),e.computeBoundingBox(),e.computeBoundingSphere(),e}mesh(){return new rt(this.geo(),vM)}};function id(i,e,t,n,s,r){for(let o=0;o<6;o++){let a=o*cs/6;i.ball(r,e+In(a)*s*.42,t+cn(a)*s*.38,n,s*.72,s*.45,s*.32,0,0,a)}i.ball(Cn,e,t,n+s*.11,s*.55)}function qm(i,e,t,n,s,r=mi){for(let o=-4;o<=4;o++){let a=o*.303;i.ball(o%2?r:16767706,e+s*.41*cn(a),t+s*.41*In(a),n+s*.025*Math.abs(o),s*.32,s*(.96-.02*Math.abs(o)),s*.21,0,0,-a),i.ball(ln,e+s*.79*cn(a),t+s*(.83-.01*Math.abs(o))*In(a),n+s*(.094+.025*Math.abs(o)),s*.078)}i.ball($e,e,t,n+s*.07,s*.38,s*.24,s*.14),i.ball(ti,e,t,n+s*.15,s*.18)}function Vh(i,e,t,n,s,r){let o=(a,l,c,h,u)=>{let f=[e+a*s,t+l*s,n+Math.sin(11*a)*s*.12],d=[e+c*s,t+h*s,n+Math.sin(11*c)*s*.12],g=(u*.024+.036)*s;i.beam(r,f,d,g),i.stone(u?r:16761774,...d,g*1.12,g*1.24,g*1.12),u&&(o(c,h,c+(c-a)*.64+.042,h+.12+u*.028,u-1),o(c,h,c-(c>=0?1:-1)*(.062+u*.038),h+.088+u*.027,u-1))};o(0,0,.01,.34,3),o(0,.1,-.24,.3,2),o(0,.09,.26,.26,2)}function zh(i,e,t,n,s,r=Mn){for(let o=0;o<9;o++){let a=o*2.4,l=(.57+.27*In(o*8))*s,c=.18*s;i.ball(o%2?r:9628319,e+s*.19*cn(a),t+l*.4,n+s*.19*In(a),c,l,s*.088,.63,a,0)}}function bM(i){let e=new Ds,t=[-1,1];function n(o,a,l,c=Lr){for(let h of t)for(let u of t)e.taper(c,h*o*.39,l/2,u*a*.37,.115,l,.115,en),e.disk($e,h*o*.39,.035,u*a*.37,.105,.07)}function s(o=1){e.disk(Uo,0,.045,0,.44,.09),e.disk($e,0,.1,0,.35,.054),e.disk(ls,0,o/2,0,.088,o),e.ball($e,0,o*.83,0,.17)}function r(){e.planter(ln,0,.19,0,.53,.36,.53),e.disk($e,0,.34,0,.56,.07),e.disk(Fo,0,.383,0,.45,.035),e.disk(Mn,0,.09,0,.42,.075)}if(Fn.includes(i)){let o={ivory:16772549,cedar:15178855,rose:16758203,aqua:7658456}[i];if(e.box(9658963,0,-.015,0,.996,.19,.996),i==="cedar")for(let a=-1;a<=1;a++)e.box(a===0?16565644:o,0,.083,a*.33,.987,.074,.32);else{e.box(o,0,.078,0,.987,.081,.987);for(let a of t)for(let l of t)e.slab(i==="ivory"?15381097:ln,a*.412,.12,l*.412,.105,.007,.105,0,.785)}}else if(["wall","arch","window","rail"].includes(i)){let o=i==="rail"?.55:1.62;for(let a of t)e.box(ln,.45*a,o/2,0,.1,o,.16),e.box($e,.45*a,o-.03,0,.124,.12,.195),e.ball(ti,.45*a,o+.07,0,.128);if(i==="arch"){e.hoop(ln,0,1.04,0,.88,1.02,.075,0,0,en);for(let a of t)e.hoop($e,0,1.04,a*.07,.84,1,.025,0,0,en);e.star($e,0,1.53,.08,.25)}else if(e.box(Mn,0,o,0,1,.12,.205),e.box($e,0,o-.072,0,1,.032,.173),e.box(Fo,0,.096,0,1,.19,.158),e.box($e,0,.19,0,1,.04,.17),i==="rail")for(let a=-2;a<=2;a++)e.disk(ln,a*.16,.34,0,.07,.34);else{e.box(i==="window"?8510418:16771266,0,o*.5,0,.915,o-.13,.09),e.box(Mn,0,.38,0,.92,.34,.105),e.slab($e,0,.55,0,.92,.037,.134);for(let a of t)if(i==="window")e.disk(Fo,0,1.035,a*.064,.7,.056,.7,en/2),e.disk(5363957,0,1.035,a*.092,.604,.035,.604,en/2),e.hoop($e,0,1.035,a*.099,.67,.67,.041),e.slab(ln,0,1.035,a*.121,.037,.58,.035),e.slab(ln,0,1.035,a*.121,.58,.037,.035,0);else{for(let l=-1;l<=1;l++)e.box(16774104,l*.269,1,a*.054,.24,.78,.018);e.hoop(ls,0,1.02,a*.073,.43,.43,.017),e.star($e,0,1.02,a*.078,.3,a<0?en:0)}}}else if(i==="bed"||i==="canopy"){let o=i==="bed";n(1.86,1.75,.19),e.box($e,0,.205,0,1.87,.18,1.82),e.box(ti,0,.36,0,1.86,.265,1.82),e.box(o?16417179:7436004,0,.475,.247,1.85,.235,1.31),e.box(o?mi:Pr,0,.56,-.23,1.82,.135,.225);for(let a of t)e.box(ln,a*.424,.548,-.59,.75,.186,.41,-.19,0,a*.035),e.box(Cn,a*.81,.597,.266,.04,.01,1.16);if(o)qm(e,0,.41,-.82,.98);else{e.box(kh,0,.77,-.827,1.76,.74,.113);for(let a of t)for(let l of t)e.disk($e,a*.846,.95,l*.82,.055,1.87),e.ball(Cn,a*.846,1.9,l*.82,.144),e.ball(16763869,a*.81,1.14,l*.8,.208,1.45,.208);e.box(Pr,0,1.81,0,1.87,.137,1.82);for(let a=-2;a<=2;a++)e.ball(kh,a*.36,1.766,.86,.39,.283,.108)}e.star(Cn,0,.606,.3,.41,-en/2,.23)}else if(i==="chair"||i==="sofa"||i==="crown"){let o=i==="chair",a=i==="crown",l=o?.93:1.85,c=a?kh:al;if(n(l,.88,.19,$e),e.box($e,0,.19,0,l,.171,.84),e.box(c,0,.31,.03,l,.27,.85),o||a)qm(e,0,.35,-.328,o?.52:1,a?Pr:mi);else{e.box(al,0,.58,-.31,l,.77,.214,-.15);for(let h of t)e.box(mi,h*.37,.44,.06,.72,.174,.57),e.box(h===1?Cn:ln,h*.563,.657,-.017,.36,.364,.154,-.28,0,h*.23)}for(let h of t)e.box(a?$e:mi,h*(l/2-.085),.486,.019,.186,.37,.804),e.ball(ln,h*(l/2-.085),.526,.411,.115);if(a){e.disk($e,0,.1,0,1.85,.2),e.disk(kh,0,.15,0,1.74,.1);for(let h=-2;h<=2;h++){let u=1.74-.18*Math.abs(h);e.taper($e,.34*h,u*.5,-.55,.26,u,.26),e.ball(h===0?Ls:Cn,.34*h,u,-.55,.182)}e.star($e,0,1.435,-.34,.41)}}else if(i==="stool"||i==="tea")if(n(.75,.75,.35),e.disk($e,0,.333,0,.812,.087),e.disk(i==="stool"?Mn:ls,0,.41,0,.85,.124),i==="stool")e.ball(Ls,0,.48,0,.85,.194,.85),e.star(ln,0,.588,0,.55,-en/2,.33);else{e.disk(ln,0,.48,0,.775,.03),e.ball(Mn,-.12,.59,0,.26,.212,.26),e.disk($e,-.12,.705,0,.133,.043),e.hoop($e,-.257,.62,0,.12,.12,.024),e.beam(Mn,[-.06,.6,0],[.097,.696,0],.072);for(let o of t)e.disk(mi,.138,.516,o*.14,.19,.03),e.planter(Mn,.138,.57,o*.14,.119,.082,.119)}else if(i==="shelf"||i==="wardrobe"||i==="piano"||i==="vanity"){let o=i==="wardrobe",a=i==="piano",l=i==="vanity",c=o?.91:1.86,h=l?.63:a?1.08:1.48,u=a?Uo:o?Fo:l?ln:Lr;if(n(c,.68,.24),e.box(u,0,h/2+.116,-.08,c,h,.55),e.box($e,0,h+.13,-.08,c+.045,.086,.61),e.box(o?Mn:u,0,h+.216,-.08,c+.048,.12,.66),o){for(let f of t)e.box(Mn,f*.208,.91,.219,.38,1.25,.08),e.box(Fo,f*.208,.91,.262,.291,1.129,.02),e.ball($e,f*.085,.865,.298,.08);e.star(Cn,0,1.48,.28,.226)}else if(a){e.box($e,0,.603,.26,1.786,.198,.33),e.box(Uo,0,.708,.28,1.784,.084,.33);for(let f=0;f<17;f++)e.slab(ti,(f-8)*.099,.76,.285,.09,.05,.29),![2,6].includes(f%7)&&f<16&&e.slab(Uo,(f-7.5)*.099,.806,.224,.05,.06,.144);e.box(ln,0,.96,.248,.59,.32,.04,-.18);for(let f=0;f<4;f++)e.slab(Lr,0,.876+f*.048,.279,.48,.01,.013)}else if(l){e.hoop($e,0,1.193,-.2,.91,.91,.057),e.disk(10287102,0,1.193,-.2,.84,.05,.84,en/2);for(let f of t)e.box(mi,.44*f,.485,.235,.85,.338,.087),e.ball($e,.44*f,.485,.291,.109),e.ball(Pr,.68*f,.956,-.02,.179,.24,.179),e.disk($e,.68*f,1.091,-.02,.092,.072)}else for(let f=0;f<3;f++){e.box(Uo,0,.452+f*.428,.187,1.69,.426,.057),e.box(ls,0,.228+f*.428,.15,1.78,.067,.37);for(let d=0;d<10;d++){let g=.26+.096*Math.abs(cn(d*8+f)),_=(d-4.5)*.153,m=.264+.428*f;e.box([Mn,mi,ti,Pr,ls][(d+2*f)%5],_,m+g/2,.251,.137,g,.14),e.slab($e,_,m+.068,.331,.112,.021,.012)}}}else if(i==="lamp"||i==="beacon"||i==="jelly"){let o=i!=="lamp",a=o?1.3:.65;if(s(a),i==="beacon"){e.disk(Fo,0,a-.1,0,.54,.096),e.ball(Cn,0,a+.11,0,.392,.5,.392);for(let l=0;l<5;l++)e.disk($e,.22*In(l*cs/5),a+.13,.22*cn(l*cs/5),.032,.5);e.taper(Mn,0,a+.526,0,.66,.395,.66),e.ball($e,0,a+.749,0,.13)}else if(i==="jelly"){e.ball(Pr,0,a,0,.85,.54,.85),e.ball(16767476,0,a+.09,0,.692,.46,.692);for(let l=0;l<10;l++){let c=.317*In(l*cs/10),h=.317*cn(l*cs/10),u=.41+.16*cn(4*l);e.ball(mi,c,a-.12,h,.249,.214,.249),e.disk(Ls,c,a-.14-u/2,h,.028,u),e.ball(ti,c,a-.14-u,h,.081)}}else e.disk($e,0,.567,0,.46,.055),e.ball(ti,0,.798,0,.524,.524,.524),e.hoop($e,0,.804,0,.696,.696,.027,0,0,cs),e.star(Cn,0,1.154,0,.2)}else if(i==="mirror"){s(.47),e.hoop($e,0,.98,0,.804,1.237,.057),e.disk(10413557,0,.98,0,.756,.084,1.18,en/2);for(let o of t)for(let a=1;a<9;a++){let l=a*en/9;e.ball(a%3?ti:Ls,o*.401*cn(l),.98+.619*In(l),.046,a%3?.036:.06)}e.star($e,0,1.596,.045,.227),e.ball(Ls,0,1.596,.077,.069)}else if(i==="vase"||i==="kelp"||i==="pink")if(r(),i==="kelp")zh(e,0,.36,0,.795);else if(i==="vase")for(let o=-1;o<=1;o++){let a=o*.247,l=.83-.15*Math.abs(o);e.beam(Mn,[0,.38,0],[a,l,0],.042),id(e,a,l,0,.183,o===0?al:mi)}else Vh(e,0,.331,0,1.47,al);else if(i==="garden"){e.box(ls,0,.16,0,.926,.31,.863),e.box(Lr,0,.325,0,.867,.064,.767),zh(e,0,.331,0,.608);for(let o=0;o<6;o++)id(e,.296*In(o*en/3),.494+.112*cn(o*6),.287*cn(o*en/3),.175,[al,Cn,Pr][o%3])}else if(i==="chest"){e.box(Lr,0,.285,0,.898,.501,.608),e.box(ls,0,.571,-.227,.91,.235,.6,-.96);for(let o of t)e.box($e,.317*o,.266,0,.076,.542,.62),e.box($e,.317*o,.576,-.227,.075,.242,.605,-.96);e.box($e,0,.335,.319,.173,.184,.076);for(let o=0;o<9;o++)e.ball([Cn,ti,Ls][o%3],.3*In(o*2.4),.534+.056*cn(o*3),.134*cn(o*2.4),.167)}else if(i==="globe")s(.53),e.disk($e,0,.428,0,.58,.061),e.ball(3657181,0,.777,0,.853,.759,.853),e.hoop($e,0,1.061,0,.59,.59,.039,en/2),e.ball(16741669,.037,.793,.389,.353,.229,.136),e.ball(ti,.013,.793,.407,.08,.219,.156),e.taper(16746799,-.194,.793,.385,.21,.137,.09,0,0,-en/2),e.ball(Uo,.136,.824,.447,.044),e.ball(ti,.155,.948,.36,.067);else if(i==="harp"){e.box(Lr,0,.116,0,.867,.191,.532),e.beam($e,[-.356,.151,0],[-.327,1.366,0],.129),e.beam(ls,[-.319,.21,0],[.372,1.11,0],.148);for(let o=0;o<6;o++){let a=-.21+o*.089;e.beam(Cn,[a,.286+o*.116,0],[a,1.23-o*.034,0],.021)}e.beam($e,[-.336,1.293,0],[.385,1.066,0],.121),e.star(Cn,-.33,1.389,0,.227)}else if(i==="swing"){for(let o of t){for(let a of t)e.beam(Lr,[.875*o,0,.405*a],[.813*o,1.658,0],.114);e.disk($e,.606*o,1,0,.039,1.215),id(e,.811*o,1.574,.06,.159,mi)}e.box(ls,0,1.64,0,1.948,.118,.144),e.box(Mn,0,.419,0,1.412,.131,.602),e.box(Ls,0,.546,0,1.158,.164,.514),e.box(Mn,0,.711,-.26,1.325,.493,.102,-.16)}else if(i==="fountain"){for(let[o,a]of[[.16,1.915],[.734,1.122],[1.209,.64]])e.planter(ln,0,o,0,a,.276,a),e.hoop($e,0,o+.13,0,a,a,.043,en/2),e.disk(Ls,0,o+.144,0,a*.96,.031),e.disk(ln,0,o+.216,0,a*.273,.542);e.ball(Cn,0,1.604,0,.393);for(let o=0;o<8;o++){let a=o*cs/8;e.beam(7399678,[.53*In(a),.872,.53*cn(a)],[.704*In(a),.31,.704*cn(a)],.044),e.ball(ti,.71*In(a),.36,.71*cn(a),.124)}}else throw Error("Missing design: "+i);return e.mesh()}function ll(i){return nd.has(i)||nd.set(i,bM(i)),nd.get(i).clone()}function sd(i,e,t,n=!1){let s=e===0?21:i*e<0?24:n?9:13;return e+(i-e)*Math.exp(-s*t)}function Ym(i,e,t,n){let s=e-i.x,r=t-i.y,o=Math.hypot(s,r);o>n&&(i.x=e-s/o*n,i.y=t-r/o*n);let a=s/Math.max(n,o),l=r/Math.max(n,o),c=h=>{let u=Math.max(0,(Math.abs(h)-.08)/.92);return Math.sign(h)*u*(.68+.32*u)};return{x:a,y:l,ax:c(a),ay:-c(l)}}var Pn=1800,rd=3600,Gh=["\u73CA\u745A\u82B1\u56ED","\u6708\u5149\u6C34\u6BCD\u6E7E","\u6C89\u661F\u795E\u6BBF"],et=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),mt=(i,e,t)=>i+(e-i)*t,Ot=(i,e,t)=>{let n=et((t-i)/(e-i));return n*n*(3-2*n)};function _n(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Rt(i){return 14*Math.sin(.016*i)+6*Math.sin(.041*i+.5)+18*Math.sin(.009*i-1.3)}function tn(i){return 2.35*Math.sin(i*.028+1.4)+1.7*Math.cos(i*.047)+1.3*Math.sin(i*.015)}function hs(i){let e=Math.floor(i*100),t=n=>String(n).padStart(2,"0");return t(Math.floor(e/6e3))+":"+t(Math.floor(e/100)%60)+"."+t(e%100)}var od=28,ad=1.5,ld=2.5,Wh=.94,cd=2.22,hd=.6,cl=.82,ud=.26,fd=[{id:"night",name:"\u591C\u6F9C",preset:"night",suit:2,top:0,base:23.8,lane:-1.65,burst:.72},{id:"frost",name:"\u971C\u6708",preset:"frost",suit:0,top:1,base:22.9,lane:1.65,burst:.58},{id:"amber",name:"\u7425\u73C0",preset:"amber",suit:1,top:2,base:22.1,lane:-.75,burst:.45}];function dd(i,e=0){return i.amp?et(i.x+Math.sin(e*i.freq+i.phase)*i.amp,-6,6):i.x}var MM=[[0,0],[3.4,1.2],[-2.4,.2],[-4.2,-1.8],[2.2,2.35],[4.1,-1.45],[-2.8,-.6],[-4.2,2.45],[2.8,.5],[.3,-2.3],[-4,1.7],[3.5,-1.1],[1.2,-2.4],[-3.9,2.55],[3.8,1.1],[-2.7,-1.9],[3.9,2.6],[4.4,-2.4],[-3.7,.1],[1.5,2.65],[4.25,-1.9],[-4.15,2.5],[3.75,-1.4],[-3.8,-.6],[3.95,2.55],[-4,-2.35],[3.45,1.6],[-4.25,1.1],[3.8,-2.35],[0,0]],SM=[[0,0],[3,.8],[-2,.15],[-4,-1.7],[1,1.8],[4,.7],[0,-1.4],[-4,1.4],[-2,-1.2],[3,1.6],[4,-1.65],[-2.5,1.8],[1,.45],[-4,-1.9],[-1,1.6],[4,.5],[2,-1.5],[-3,1.85],[-4,-.6],[2,-1.35],[3,1.5],[-3,-1.65],[0,1.9],[4,-.45],[-2,1.55],[-4,-1.3],[2,-1.85],[4,1.9],[-2,1.25],[0,0]];function Dr(i,e,t={}){let n=t.length||Pn,s=(n-60)/Math.max(1,i.length-1),r=[{d:0,x:0,y:0}],o=[],a=[];for(let p=0;p<i.length;p++){let[S,x]=i[p],y=n===Pn&&i.length===30?p*60+47+(e&&p>2&&p<29?[4,-4,0,2][p%4]:0):Math.round(48+p*s+(e&&p>2&&p<i.length-1?[4,-4,0,2][p%4]:0)),w={x:S,y:x,d:y,kind:"ring"};a.push(w),r.push(w),o.push(w)}let l=i.length*4;function c(p){let S=1;for(;S<r.length-1&&r[S].d<p;)S++;let x=r[S-1],y=r[S],w=Ot(x.d+4,y.d-9,p);return[mt(x.x,y.x,w),mt(x.y,y.y,w)]}let h=!!t.gp,u=_n(t.seed||701),f=t.jellyEvery||0,d=t.padEvery||0,g=t.vortexEvery||0,_=!!t.movers,m=Math.max(3,Math.floor(a.length/10));for(let p=0;p<a.length;p++){let S=a[p];for(let x=4;x>0;x--){let y=S.d-x*8.1,[w,E]=c(y);o.push({d:y,x:w,y:E,kind:"pearl"})}if(p%m===1&&o.filter(x=>x.kind==="shell").length<(h?14:10)){let x=S.d+8,[y,w]=c(x);o.push({d:x,x:y,y:w,kind:"shell"})}if(p){if(h&&d&&p%d===2&&p<a.length-1){let x=S.d+18,[y,w]=c(x);o.push({d:x,x:et(y,-4.8,4.8),y:et(w-.55,-2.9,2.2),kind:"pad"})}if(h&&f&&p%f===4&&p<a.length-2){let x=S.d+14,[y,w]=c(x),E=et(w-1.35,-3.1,.2);o.push({d:x,x:y,y:E,kind:"jelly"});let[M,T]=c(x+22),v=et(Math.max(T+1.45,2.15),1.6,3.15);o.push({d:x+18,x:M,y:v,kind:"pearl",bonus:!0}),o.push({d:x+24,x:M,y:v,kind:"shell",bonus:!0}),o.push({d:x+30,x:M,y:v-.3,kind:"pearl",bonus:!0})}if(h&&g&&p>4&&p%g===3&&p<a.length-2){let x=S.d-19,[y,w]=c(x),E=y>0?-1:1;o.push({d:x,x:et(y+E*2.95,-5.2,5.2),y:et(w+(p%2?.5:-.5),-2.4,2.4),kind:"vortex"})}if(e){for(let x of p<8?[24]:[30,11]){let y=S.d-x,[w,E]=c(y),M=p<10?3.35:p<20?3.05:2.8,T=Math.abs(w)>1.5?-Math.sign(w):p%2?-1:1,v=p>=10&&x===30?[T,-T]:[T];for(let b of v){let C=w+b*M;if(Math.abs(C)<=6.1){let P=_&&p>=6&&x===30&&p%2===0;o.push({d:y,x:C,y:E,kind:"mine",amp:P?1.45:0,freq:P?1.55+u()*.65:0,phase:P?u()*Math.PI*2:0})}}}continue}for(let x=0;x<(p>9?2:1);x++){let y=S.d-(x?10:31),[w,E]=c(y),M=w>1?-1:w<-1||(p+x)%2?1:-1,T=et(w+M*(p%3===1?3.35:4.2),-5.9,5.9),v=et(E+[0,.9,-1][(p+x)%3],-2.1,2.1),b=_&&p>=8&&x===0&&p%3===0;o.push({d:y,x:T,y:v,kind:"mine",amp:b?1.35:0,freq:b?1.45+u()*.6:0,phase:b?u()*Math.PI*2:0}),p>6&&p%2===0&&!x&&Math.abs(w)<3.4&&o.push({d:y,x:w-M*3.9,y:-E*.65,kind:"mine"})}}}return o.sort((p,S)=>p.d-S.d),{id:t.id||(e?"challenge":"classic"),name:t.name||(e?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6"),stars:t.stars||(e?3:2),subtitle:t.subtitle||"",length:n,gp:h,rivals:!!t.rivals,gates:a,items:o,pearls:o.filter(p=>p.kind==="pearl").length,shells:o.filter(p=>p.kind==="shell").length,guide:c,timed:e,daily:!!t.daily,day:t.day||""}}function hl(i,e,t,n,s=!1){let r=_n(e),o=[[0,0]],a=r()<.5?1:-1;for(let l=1;l<i-1;l++){(l===1||r()>(s?.14:.22))&&(a=-a);let c=l/(i-1),h=mt(t*.78,t,c),u=mt(n*.72,n,c),f=+(a*(2.15+r()*Math.max(.5,h-2.15))).toFixed(2),d=+((r()*2-1)*u).toFixed(2);o.push([f,d])}return o.push([0,0]),o}var Xh=Dr(SM,!1),jm=Dr(MM,!0),{gates:Kw,items:Zw,pearls:Jw,guide:$w}=Xh,Bo=Dr(hl(40,20261,4.1,2.2),!1,{id:"bay",name:"\u73CA\u745A\u6D77\u6E7E",stars:2,length:2400,gp:!0,rivals:!0,padEvery:4,jellyEvery:9,vortexEvery:0,movers:!1,seed:311,subtitle:"2,400 m \xB7 4\u4EBA\u7ADE\u901F \xB7 \u6D0B\u6D41\u52A0\u901F\u5E26 \xB7 \u5F39\u8DF3\u6C34\u6BCD"}),ul=Dr(hl(52,20262,4.45,2.65,!0),!1,{id:"trench",name:"\u6DF1\u6E0A\u6D77\u6C9F",stars:3,length:3200,gp:!0,rivals:!0,padEvery:4,jellyEvery:6,vortexEvery:7,movers:!0,seed:577,subtitle:"3,200 m \xB7 \u7ACB\u4F53\u8FD1\u9053 \xB7 \u79FB\u52A8\u6D77\u80C6 \xB7 \u6697\u6D41\u6F29\u6DA1"}),fl=Dr(hl(60,20263,4.65,2.75,!0),!1,{id:"temple",name:"\u6C89\u661F\u56DE\u73AF",stars:4,length:3600,gp:!0,rivals:!0,padEvery:3,jellyEvery:6,vortexEvery:5,movers:!0,seed:919,subtitle:"3,600 m \xB7 \u7EC8\u6781\u957F\u9053 \xB7 \u5168\u673A\u5173 \xB7 \u8D85\u7EA7\u6D0B\u6D41\u96A7\u9053"});function wM(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e||1337}function Km(i=new Date().toLocaleDateString("sv-SE"),e=!1){let t=wM(String(i));if(e)return Dr(hl(50,t,4.45,2.55,!0),!0,{id:"daily",name:"\u6BCF\u65E5\u6D77\u6F6E",stars:3,length:3e3,gp:!0,rivals:!0,daily:!0,day:String(i),padEvery:4,jellyEvery:7,vortexEvery:8,movers:!0,seed:t^21930,subtitle:"3,000 m \xB7 \u4ECA\u65E5\u9650\u5B9A \xB7 \u9650\u65F6\u7EED\u65F6 + 4\u4EBA\u6392\u4F4D"});let n=hl(30,t,4.3,2.45);return{...Dr(n,!0),daily:!0,day:String(i)}}function qh(i,e,t){if(!i)return null;let n=i.samples,s=n.length-1;if(e===0&&t>n[s][0])return null;let r=0,o=s;if(e===0)for(;o-r>1;){let h=r+o>>1;n[h][0]>t?o=h:r=h}else r=et(Math.floor(t/3),0,s-1),o=r+1;let a=n[r],l=n[o],c=et(e===0?(t-a[0])/(l[0]-a[0]):t/3-r);return{d:(r+c)*3,time:mt(a[0],l[0],c),x:mt(a[1],l[1],c),y:mt(a[2],l[2],c)}}function Zm(i){if(i.expired)return"C";let e=0;i.rank===1?e+=45:i.rank===2?e+=30:i.rank===3?e+=18:e+=8;let t=i.rings/Math.max(1,i.course.gates.length);return e+=Math.round(t*30),i.hits===0?e+=15:i.hits<=2&&(e+=8),e+=Math.min(15,i.cwwCount*5+i.perfectDrifts*3),e>=82?"S":e>=62?"A":e>=42?"B":"C"}var Hh=class{constructor(e,t=Xh){this.course=t,this.event=e,this.reset()}reset(){let e=!!this.course.gp,t=this.course.rivals?fd.map((n,s)=>({...n,d:2.5+s*1.4,x:n.lane,y:0,vx:0,speed:0,boost:0,done:!1,finishTime:0,nextBoost:5+s*3.5})):[];Object.assign(this,{d:0,x:0,y:0,vx:0,vy:0,time:0,speed:0,count:0,shells:0,rings:0,chain:0,perfect:0,perfectDrifts:0,cwwCount:0,pads:0,jumps:0,longest:0,deadline:this.course.timed?e?34:od:1/0,expired:!1,taken:new Set,boostBuffer:0,gold:0,section:0,energy:e?55:40,nitros:e?1:0,jet:0,miniReady:0,drift:0,driftCooldown:0,surge:0,cww:0,vortexDrag:0,hit:0,combo:0,cursor:0,done:!1,samples:[[0,0,0]],hits:0,rivals:t,rank:t.length?t.length+1:1,launched:!1})}get length(){return this.course.length||Pn}get remaining(){return Math.max(0,this.deadline-this.time)}addEnergy(e){if(this.energy+=e,this.course.gp)for(;this.energy>=100&&this.nitros<2;)this.energy-=100,this.nitros++,this.event("nitroReady");this.energy=et(this.energy,0,100)}launch(){return this.launched||this.done||this.time>.65?!1:(this.launched=!0,this.jet=Math.max(this.jet,2.2),this.speed=Math.max(this.speed,26),this.addEnergy(22),this.event("launch"),!0)}triggerCWW(){this.cww=Math.max(this.cww,2.45),this.surge=Math.max(this.surge,2.45),this.cwwCount++,this.hit=0,this.vortexDrag=0,this.event("cww")}boost(){if(!this.done){if(this.course.gp){if(this.nitros>=1&&this.surge<=.4){this.nitros--,this.boostBuffer=0,this.surge=3.25,this.hit=0,this.vortexDrag=0,this.jet>.08||this.miniReady>0?(this.miniReady=0,this.triggerCWW()):this.event("boost");return}if(this.miniReady>0){this.miniReady=0,this.jet=Math.max(this.jet,1.9),this.addEnergy(14),this.surge>.15?this.triggerCWW():this.event("double");return}if(this.surge>0)return;this.energy>=86?this.boostBuffer=.25:this.event("empty");return}if(!(this.surge>0)){if(this.energy<99.99){this.energy>=88?this.boostBuffer=.22:this.event("empty");return}this.boostBuffer=0,this.energy=0,this.surge=2.85,this.hit=0,this.event("boost")}}}tick(e,t,n,s){if(this.done)return;let{items:r,timed:o,gp:a}=this.course,l=this.length;e=Math.min(e,this.remaining);let c=x=>Math.max(0,x-e);this.surge=c(this.surge),this.cww=c(this.cww),this.jet=c(this.jet),this.miniReady=c(this.miniReady),this.hit=c(this.hit),this.vortexDrag=c(this.vortexDrag),this.driftCooldown=c(this.driftCooldown),this.gold=c(this.gold);let h=this.energy;if(s&&!this.driftCooldown){if(Math.abs(t)>.25&&Math.abs(this.x)<6.45&&this.speed>10){let x=this.drift;this.drift=Math.min(1,this.drift+e*1.75*Math.abs(t)),x<cl&&this.drift>=cl&&(this.gold=ud)}}else this.drift>0&&(this.drift>=hd&&(this.gold&&this.perfectDrifts++,this.jet=Math.max(this.jet,this.gold?2.05:.7+this.drift*.65),a&&(this.miniReady=1.15),this.addEnergy(this.gold?28:18*this.drift),this.driftCooldown=1.15,a&&this.surge>.15?this.triggerCWW():this.event("drift")),this.drift=this.gold=0);let u=a?19.6:18.6,f=this.hit>.55?8.5:u+(this.cww>0?19.2:(this.jet>0?7:0)+(this.surge>0?12.2:0))-(this.vortexDrag>0&&this.cww<=0&&this.surge<=0?6.5:0);this.speed=mt(this.speed,f,1-Math.exp(-e*(this.speed<f?3.5:6)));let d=this.d,g=this.x,_=this.y,m=Math.min(e,(l-this.d)/Math.max(.1,this.speed));this.time+=m,this.d+=m*this.speed;let p=this.cww>0?1.28:this.surge?1.23:1;for(this.vx=sd(this.vx,t*p*(this.drift?10.6:8.8),e,this.drift>0),this.vy=sd(this.vy,n*p*6.8,e),this.x=et(this.x+this.vx*m,-6.5,6.5),this.y=et(this.y+this.vy*m,-3.7,3.6),Math.abs(this.x)>=6.5&&(this.vx=0),(this.y===3.6||this.y===-3.7)&&(this.vy=0),this.addEnergy(e*(a?1.35:.85));this.cursor<r.length&&this.d>=r[this.cursor].d-.4;){let x=r[this.cursor++],y=dd(x,this.time),w=Math.hypot(y-this.x,x.y-this.y);if(x.kind==="ring")if(w<cd){let E=w<Wh;E&&this.perfect++,o&&(this.deadline+=E?ld:ad),this.jet=Math.max(this.jet,1.75),this.chain++,this.longest=Math.max(this.longest,this.chain),this.rings++,this.addEnergy(a?14:12),this.taken.add(x),this.event(E?"perfect":"ring",x)}else this.chain=0,o&&this.event("miss");else if(x.kind==="pad")w<2.35&&(this.pads++,this.jet=Math.max(this.jet,2),this.addEnergy(18),this.taken.add(x),a&&this.surge>.15?this.triggerCWW():this.event("pad",x));else if(x.kind==="jelly")w<2.2&&(this.jumps++,this.vy=11.2,this.jet=Math.max(this.jet,2.1),this.addEnergy(16),this.taken.add(x),a&&this.surge>.15?this.triggerCWW():this.event("jump",x));else if(x.kind==="vortex")w<2.15&&(this.taken.add(x),this.surge>0||this.cww>0?(this.addEnergy(12),this.event("shield",x)):(this.vortexDrag=1.25,this.jet=0,this.vx+=this.x<y?-4.2:4.2,this.event("vortex",x)));else if(x.kind==="shell")w<1.65&&(this.shells++,this.taken.add(x),this.event("shell",x));else if(x.kind==="pearl")w<1.45?(this.addEnergy(8),this.count++,this.combo++,this.taken.add(x),this.event("pearl",x)):this.combo=0;else if(w<1.43&&!this.hit){if(this.taken.add(x),this.surge>0||this.cww>0){this.event("shield",x);continue}this.hit=1.5,this.jet=0,this.hits++,this.chain=0,this.vx=this.x<y?-6:6,this.event("hit",x)}}if(this.boostBuffer>0?(a?this.nitros>=1:this.energy>=100)?this.boost():(this.boostBuffer=c(this.boostBuffer),this.boostBuffer||this.event("empty")):!a&&h<100&&this.energy>=100&&this.event("ready"),this.rivals.length){let x=this.rank,y=0;for(let w of this.rivals){if(!w.done){w.boost=Math.max(0,w.boost-m),this.time>=w.nextBoost&&(w.boost=2.1,w.nextBoost=this.time+7.5+(1-w.burst)*6);let E=this.d-w.d,M=et(E*.045,-3.4,4.4),T=Math.sin(this.time*.6+w.lane*2)*1.1,v=w.base+(w.boost>0?5.6:0)+M+T;w.speed=mt(w.speed,v,1-Math.exp(-m*2.6)),w.d+=w.speed*m;let[b,C]=this.course.guide(w.d+4),P=et(b+w.lane*Math.cos(this.time*.35+w.base),-5.6,5.6),B=et(C+Math.sin(this.time*.9+w.lane)*.55,-2.8,3);w.vx=(P-w.x)*3.5,w.x=mt(w.x,P,1-Math.exp(-m*4.5)),w.y=mt(w.y,B,1-Math.exp(-m*4.5)),w.d>=l&&(w.d=l,w.done=!0,w.finishTime=this.time)}w.d>this.d&&y++}this.rank=y+1,this.time>1.8&&this.rank<x&&this.event("overtake")}let S=Math.min(2,Math.floor(this.d/l*3));if(S!==this.section&&(this.section=S,this.event("section")),this.d>=l-1e-6?(this.d=l,this.done=!0):this.remaining<=1e-8&&(this.time=this.deadline,this.expired=this.done=!0),this.d>=this.samples.length*3){let x=et((this.samples.length*3-d)/(this.d-d));this.samples.push([+(this.time-m+m*x).toFixed(4),+mt(g,this.x,x).toFixed(3),+mt(_,this.y,x).toFixed(3)])}this.done&&this.event(this.expired?"timeout":"finish")}};function pd(i,e){if(e===Pf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Io||e===sl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Io)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Yh=class extends Ni{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bd(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new vd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Sd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new _d(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=is.extractUrlBase(e);o=is.resolveURL(c,this.path)}else o=is.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new So(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===tg){try{o[ot.KHR_BINARY_GLTF]=new Fd(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ot.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Gd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ot.KHR_MATERIALS_UNLIT:o[u]=new yd;break;case ot.KHR_DRACO_MESH_COMPRESSION:o[u]=new Od(r,this.dracoLoader);break;case ot.KHR_TEXTURE_TRANSFORM:o[u]=new Bd;break;case ot.KHR_MESH_QUANTIZATION:o[u]=new kd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function TM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_d=class{constructor(e){this.parser=e,this.name=ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Pe(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],on);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Cs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ja(h),c.distance=u;break;case"spot":c=new Ya(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Oi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},yd=class{constructor(){this.name=ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Kt}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],on),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},vd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},bd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new fe(a,a)}return Promise.all(r)}},Md=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Sd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},wd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],on)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ft)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Td=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Ed=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(a[0],a[1],a[2],on),Promise.all(r)}},Ad=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Rd=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(a[0],a[1],a[2],on),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ft)),Promise.all(r)}},Cd=class{constructor(e){this.parser=e,this.name=ot.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Id=class{constructor(e){this.parser=e,this.name=ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:An}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Pd=class{constructor(e){this.parser=e,this.name=ot.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Ld=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Dd=class{constructor(e){this.parser=e,this.name=ot.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Nd=class{constructor(e){this.name=ot.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Ud=class{constructor(e){this.name=ot.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let g of u){let _=new Je,m=new D,p=new Ht,S=new D(1,1,1),x=new dr(g.geometry,g.material,f);for(let y=0;y<f;y++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,y),l.SCALE&&S.fromBufferAttribute(l.SCALE,y),x.setMatrixAt(y,_.compose(m,p,S));for(let y in l)if(y==="_COLOR_0"){let w=l[y];x.instanceColor=new As(w.array,w.itemSize,w.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,l[y]);Tt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),d.push(x)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},tg="glTF",dl=12,Jm={JSON:1313821514,BIN:5130562},Fd=class{constructor(e){this.name=ot.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,dl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==tg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-dl,r=new DataView(e,dl),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Jm.JSON){let c=new Uint8Array(e,dl+o,a);this.content=n.decode(c)}else if(l===Jm.BIN){let c=dl+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Od=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ot.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Vd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Vd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=ko[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let g in d.attributes){let _=d.attributes[g],m=l[g];m!==void 0&&(_.normalized=m)}u(d)},a,c,on,f)})})}},Bd=class{constructor(){this.name=ot.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},kd=class{constructor(){this.name=ot.KHR_MESH_QUANTIZATION}},jh=class extends es{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,g=e*c,_=g-c,m=-2*d+3*f,p=d-f,S=1-m,x=p-f+u;for(let y=0;y!==a;y++){let w=o[_+y+a],E=o[_+y+l]*h,M=o[g+y+a],T=o[g+y]*h;r[y]=S*w+x*E+m*M+p*T}return r}},EM=new Ht,zd=class extends jh{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return EM.fromArray(r).normalize().toArray(r),r}},ni={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ko={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$m={9728:sn,9729:rn,9984:Kc,9985:wo,9986:Tr,9987:Hn},Qm={33071:Si,33648:co,10497:Ti},md={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ns={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},AM={CUBICSPLINE:void 0,LINEAR:ar,STEP:or},gd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function RM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new vr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:kn})),i.DefaultMaterial}function Nr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Oi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function CM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function IM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function PM(i){let e,t=i.extensions&&i.extensions[ot.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+xd(t.attributes):e=i.indices+":"+xd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+xd(i.targets[n]);return e}function xd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Hd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function LM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var DM=new Je,Gd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new TM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Wa(this.options.manager):this.textureLoader=new Ka(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new So(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Nr(r,a,s),Oi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ot.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(is.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=md[s.type],a=ko[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new Gt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=md[s.type],c=ko[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,_,m;if(d&&d!==u){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,x=t.cache.get(S);x||(_=new c(a,p*d,s.count*d/h),x=new hr(_,d/h),t.cache.add(S,x)),m=new Es(x,l,f%d/h,g)}else a===null?_=new c(s.count*l):_=new c(a,f,s.count*l),m=new Gt(_,l,g);if(s.sparse!==void 0){let p=md.SCALAR,S=ko[s.sparse.indices.componentType],x=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,w=new S(o[1],x,s.sparse.count*p),E=new c(o[2],y,s.sparse.count*l);a!==null&&(m=new Gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let M=0,T=w.length;M<T;M++){let v=w[M];if(m.setX(v,E[M*l]),l>=2&&m.setY(v,E[M*l+1]),l>=3&&m.setZ(v,E[M*l+2]),l>=4&&m.setW(v,E[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=$m[f.magFilter]||rn,h.minFilter=$m[f.minFilter]||Hn,h.wrapS=Qm[f.wrapS]||Ti,h.wrapT=Qm[f.wrapT]||Ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==rn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let g=f;t.isImageBitmapLoader===!0&&(g=function(_){let m=new jt(_);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(u,r.path),g,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Oi(u,o),u.userData.mimeType=o.mimeType||LM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ot.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ot.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ot.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Rs,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new pr,gn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ot.KHR_MATERIALS_UNLIT]){let u=s[ot.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],on),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ft)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=At);let h=r.alphaMode||gd.OPAQUE;if(h===gd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===gd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new fe(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Kt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Kt){let u=r.emissiveFactor;a.emissive=new Pe().setRGB(u[0],u[1],u[2],on)}return r.emissiveTexture!==void 0&&o!==Kt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Oi(u,r),t.associations.set(u,{materials:e}),r.extensions&&Nr(s,u,r),u})}createUniqueName(e){let t=_t.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return eg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=PM(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[ot.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=eg(new pt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?RM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,g=h.length;d<g;d++){let _=h[d],m=o[d],p,S=c[d];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new ur(_,S):new rt(_,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?p.geometry=pd(p.geometry,sl):m.mode===ni.TRIANGLE_FAN&&(p.geometry=pd(p.geometry,Io));else if(m.mode===ni.LINES)p=new yo(_,S);else if(m.mode===ni.LINE_STRIP)p=new mr(_,S);else if(m.mode===ni.LINE_LOOP)p=new wa(_,S);else if(m.mode===ni.POINTS)p=new $i(_,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&IM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Oi(p,r),m.extensions&&Nr(s,p,m),t.assignFinalMaterial(p),u.push(p)}for(let d=0,g=u.length;d<g;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Nr(s,u[0],r),u[0];let f=new mn;r.extensions&&Nr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,g=u.length;d<g;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Vt(Ps.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new $n(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Oi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new Je;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Sa(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],g=s.samplers[d.sampler],_=d.target,m=_.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,S=s.parameters!==void 0?s.parameters[g.output]:g.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(g),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],g=u[2],_=u[3],m=u[4],p=[];for(let x=0,y=f.length;x<y;x++){let w=f[x],E=d[x],M=g[x],T=_[x],v=m[x];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,E,M,T,v);if(b)for(let C=0;C<b.length;C++)p.push(b[C])}let S=new br(r,void 0,p);return Oi(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,DM)});for(let d=0,g=u.length;d<g;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new xo:c.length>1?h=new mn:c.length===1?h=c[0]:h=new Tt,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Oi(h,r),r.extensions&&Nr(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new mn;n.name&&(r.name=s.createUniqueName(n.name)),Oi(r,n),n.extensions&&Nr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof gn||f instanceof jt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Ns[r.path]===Ns.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Ns[r.path]){case Ns.weights:c=Pi;break;case Ns.rotation:c=Li;break;case Ns.translation:case Ns.scale:c=Di;break;default:n.itemSize===1?c=Pi:c=Di;break}let h=s.interpolation!==void 0?AM[s.interpolation]:ar,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let g=new c(l[f]+"."+Ns[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Hd(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Li?zd:jh;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function NM(i,e,t){let n=e.attributes,s=new zn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){let h=Hd(ko[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new D,l=new D;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,g=f.max;if(d!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(g[2]))),f.normalized){let _=Hd(ko[f.componentType]);l.multiplyScalar(_)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Tn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function eg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Vd[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return lt.workingColorSpace!==on&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Oi(i,e),NM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?CM(i,e.targets,t):i})}function ng(i){let e=new Map,t=new Map,n=i.clone();return ig(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ig(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ig(i.children[n],e.children[n],t)}var pl=["\u6674\u6D77","\u971C\u6708","\u591C\u6F9C","\u7425\u73C0","\u7D2B\u85E4","\u6C50\u6A31"],Kh=["\u6D41\u4E91","\u6708\u7259","\u9AD8\u675F","\u6D77\u5377","\u53CC\u9AFB","\u82B1\u9AFB"],Wd=["\u6F84\u6F88","\u661F\u8292","\u91D1\u7802","\u6C34\u5149"],Xd=["\u67D4\u5F27","\u5E73\u7709","\u626C\u7709","\u67F3\u53F6"],sg=[[0,-.36,.23,-.21,.06,.48,.32],[1,.15,-.46,.02,.11,-.32,.06],[2,-.46,.36,-.36,-.16,.75,.31],[3,.26,-.12,.13,-.09,.26,.14],[2,.32,-.34,.12,.18,-.38,-.1],[0,-.12,.02,-.12,-.05,.35,.03]],zo=[["\u539F\u8272",null],["\u6708\u5149\u94F6","#dbebff"],["\u6D77\u76D0\u84DD","#68badb"],["\u4E01\u9999\u7D2B","#ac8eee"],["\u6A31\u82B1\u7C89","#f6a9bc"],["\u871C\u91D1","#efc079"],["\u7EA2\u8336\u68D5","#ac5c44"],["\u58A8\u84DD","#273250"]],Vo=[["\u539F\u8272",null],["\u6D77\u84DD","#3c94ff"],["\u7FE1\u7FE0","#31c89a"],["\u7425\u73C0","#ffae35"],["\u66AE\u7D2B","#a176fb"],["\u8537\u8587","#f26899"],["\u82CD\u9752","#48d6e5"],["\u8336\u8910","#9d5c42"]],Zh={width:"\u8138\u5BBD",chin:"\u4E0B\u5DF4\u957F\u5EA6",eyes:"\u773C\u775B\u5927\u5C0F",gap:"\u773C\u8DDD",tilt:"\u773C\u5C3E\u4E0A\u626C",brows:"\u7709\u6BDB\u9AD8\u4F4E",nose:"\u9F3B\u5C16\u9AD8\u5EA6",mouth:"\u5634\u5507\u5BBD\u5EA6",smile:"\u5634\u89D2\u5F27\u5EA6",shoulder:"\u80A9\u5BBD",waist:"\u8170\u8EAB",tail:"\u9C7C\u5C3E\u7C97\u7EC6",fin:"\u5C3E\u9CCD\u5927\u5C0F",length:"\u53D1\u68A2\u957F\u5EA6"},UM={face:pl.length,hair:Kh.length,hairColor:zo.length,irisColor:Vo.length,eyeStyle:Wd.length+1,browStyle:Xd.length+1};function us(i){let e={};for(let[t,n]of Object.entries(UM)){let s=i?.[t];e[t]=Number.isInteger(s)&&s>=0&&s<n?s:0}for(let t of Object.keys(Zh)){let n=i?.[t];e[t]=Number.isFinite(n)?Math.min(100,Math.max(-100,Math.round(n))):0}return e}var FM=[["\u6674\u6D77",{}],["\u971C\u6708",{face:1,hair:1,chin:-14,fin:18}],["\u591C\u6F9C",{face:2,hair:2,eyes:8,tilt:24,length:12}],["\u7425\u73C0",{face:3,hair:3,smile:18,waist:12}],["\u7D2B\u85E4",{face:0,hair:2,hairColor:3,irisColor:6,eyeStyle:2,width:-24,tilt:35,fin:54,waist:-18}],["\u6C50\u6A31",{face:1,hair:0,eyeStyle:4,hairColor:4,irisColor:2,smile:34,chin:-28,eyes:25,length:38}]].map(([i,e])=>({name:i,look:us(e)})),OM=[{},{fin:14,waist:-12,mouth:-16,smile:17},{fin:37,length:21,waist:-13,smile:-14,browStyle:3},{smile:46,length:11,waist:9,fin:-15},{eyeStyle:1,smile:13,fin:54,shoulder:-16,length:9},{eyeStyle:4,smile:25,mouth:18,fin:11}],Us=pl.map((i,e)=>({name:i,look:us({face:e,hair:e,...OM[e]})}));function rg(i){let e=us(i);if(i?.version===2)return e;let t=FM.findIndex(n=>Object.keys(e).every(s=>n.look[s]===e[s]));return t<0?e:us(Us[t].look)}var lg=[[9536461,14999294,8183021,238809,16420317,16760146,247007],[1324407,1141911,8060897,6684660,5736191,12775167,5565135],[2036543,4337775,13912458,16400484,10178790,16561236,16746807],[9516876,15757897,16764019,16743216,16336997,16767619,1685135],[5256347,10052065,15897833,10354175,11813882,16238079,6008831],[14049154,16755629,16768946,16270714,16756360,16765820,9597673]].map(i=>i.map(e=>new Pe(e))),{PI:Ln,sin:bt,cos:St,max:qd,min:ml,pow:BM}=Math,Dn=(i,e,t)=>new D(i,e,t),gi=Dn(0,0,1),Sn=[-1,1],Yd=new Map,Jh=0,kM=1,xi=2,og=3,jd=4,zM=5,$h=6;function VM(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=0;function l(M,T,v,b,C,P,B){e.push(M.x,M.y,M.z),n.push(T,v),s.push(b,C,P);let U=B?qd(0,ml(4,(.988-M.y)/.161)):0,F=ml(3,Math.floor(U)),O=U-F,X=Ps.smoothstep(M.z,-.08,.13);r.push(F===0?9:13+F,14+F,F===0?9:9+F,10+F),o.push((1-O)*(1-X),O*(1-X),(1-O)*X,O*X)}function c(M,T,v){let b=e.length/3;for(let C=0;C<=M;C++)for(let P=0;P<=T;P++)if(v(C/M,P/T),C&&P){let B=b+C*(T+1)+P;t.push(B-T-2,B-T-1,B,B-T-2,B,B-1)}}function h(M,T,v=.45,b=0,C=gi,P=Jh,B=!0,U=16){let F=new Ci(M.map(te=>Dn(...te))),O=++a*.61803399%1,X=Array.isArray(T)?T:null;P===Jh&&(U=qd(U,6*(M.length-1)));let V;c(U,P===xi?6:10,(te,ae)=>{if(ae===0){let Le=F.getPoint(te),Oe=F.getTangent(te),De=Dn().crossVectors(C,Oe);De.lengthSq()<1e-4&&(De=Dn().crossVectors(Dn(0,1,0),Oe)),De.normalize(),V&&De.dot(V.side)<0&&De.negate();let ee=Dn().crossVectors(Oe,De),re=X?te*(X.length-1):0,de=Math.floor(re),Re=X?Ps.lerp(X[de],X[ml(X.length-1,de+1)],re-de):T;V={center:Le,side:De,out:ee,radius:Re}}let J=ae*2*Ln,Ae=V.center.clone().addScaledVector(V.side,V.radius*St(J)).addScaledVector(V.out,V.radius*v*bt(J));l(Ae,.5+.5*St(J),te,P,b,O,B)})}let u=(M,T=.004)=>h(M,T,1,0,gi,xi,!1,Math.max(6,M.length*3));function f(M,T,v,b,C=b,P=b,B=og,U=0,F=0){let O=B===jd;c(O?4:8,O?8:10,(X,V)=>{let te=(X-.5)*Ln,ae=2*Ln*V,J=St(te),Ae=b*J*St(ae),Le=C*bt(te);l(Dn(M+St(U)*Ae-bt(U)*Le,T+bt(U)*Ae+St(U)*Le,v+P*J*bt(ae)),V,X,B,F,0,!1)})}function d(M,T,v,b,C=0){function P(B,U,F){c(4,8,(O,X)=>{let V=[0,.48,1,.54,0][Math.round(O*4)],te=X*2*Ln,ae=b*B*V*St(te),J=b*B*(O-.5)*3.21;l(Dn(M+St(C)*ae-bt(C)*J,T+bt(C)*ae+St(C)*J,v+U+V*b*.64*bt(te)),X,O,F,0,0,!1)})}P(1.12,0,xi),P(.834,.292*b,jd)}let g=(M,T)=>T.map(([v,b,C])=>[M*v,b,C]),_=(M,T,v,b=.5,C=0,P=gi)=>h(g(M,T),v,b,C,P);c(24,64,(M,T)=>{let v=(T-.5)*Ln*2,b=1.74-.55*St(v)+.1*(1-St(v))-.1*BM(qd(St(v),0),4),C=M*b,P=bt(C)*(1+.013*St(23*v+2.2*C));l(Dn(.268*bt(v)*P,1.084+.347*St(C),-.092+.309*St(v)*P),T,M,kM,0,0,!1)});function m(M,T,v,b=!1){let C=b?15:17;for(let P=0;P<C;P++){let B=P/(C-1),U=1.03+B*(2*Ln-2.06),F=bt(U),O=St(U),X=bt(P*7.3),V=.028*X,te=b?.703+.046*bt(P*3.68)-.06*F*F:ml(.698,M+.086*bt(8*B+.2)+.05*St(9*P)+.072*F*F),ae=T*(.95+.1*X),J=[[.13*F,1.362,-.084+.14*O],[.247*F,1.225,-.086+.264*O],[.273*F,1.057,-.099+.294*O],[(b?.268:.29)*F,.876,-.13+.28*O],[ae*F+v*.38,.82+(te-.82)*.34,-.171+.29*O+V],[(ae+.035*X)*F+v*.9,.82+(te-.82)*.76,-.226+.289*O+V],[(ae+.054)*F+v+.047*X,te,-.23+.262*O+.067*X]];b?J.splice(3,4,[.289*F,.919,-.124+.29*O],[.283*F,.813,-.132+.279*O],[.259*F,.745+te*.03,-.138+.246*O],[.204*F-.026,te,-.125+.194*O]):M>.5&&(J[4]=[ae*F,.796,-.125+.28*O],J[5]=[ae*.9*F,.738,-.137+.262*O],J[6]=[ae*.78*F+.03*X,te,-.114+.23*O]),h(J,[.024,.059,.081,.081,.068,.042,.001],.63,X*.4,Dn(F*.65,0,O),Jh,!0,24)}}function p(M,T=.005,v=0){let b=(C,P,B,U)=>_(M,C.map(([F,O,X],V)=>[F+(V<2?T:0),O+(V<3?v:0),X]),P,B,U);b([[-.074,1.348,.078],[.014,1.36,.135],[.12,1.294,.196],[.219,1.204,.137],[.284,1.151,.026],[.316,1.167,-.025]],[.04,.074,.082,.062,.025,.001],.52,.15),b([[-.071,1.312,.124],[-.012,1.29,.194],[.09,1.208,.222],[.202,1.149,.163],[.266,1.144,.08]],[.037,.065,.05,.029,.001],.49,.3),b([[-.057,1.286,.168],[.014,1.212,.217],[.091,1.162,.212],[.154,1.142,.179]],[.031,.034,.015,.001],.4,.58),b([[-.071,1.31,.131],[-.133,1.3,.164],[-.205,1.224,.149],[-.239,1.12,.102],[-.212,1.036,.125]],[.045,.072,.056,.03,.001],.56,.32),b([[-.067,1.3,.162],[-.114,1.235,.207],[-.163,1.167,.185],[-.183,1.109,.147]],[.018,.031,.015,.001],.45,.78),b([[-.048,1.323,.164],[-.012,1.287,.24],[.093,1.228,.254],[.212,1.193,.192],[.29,1.202,.079]],[.004,.012,.009,.006,4e-4],.7,.93)}function S(M,T,v){_(M,[[.169,1.302,.108],[.239,1.162,.125],[.237,1.011,.102],[.259,.891,.117],[.309,.79,.148],[.276,.744+(T-.744)*.5,.182],[.234,T,.194]],[.026,.059,.044,.033,.039,.022,.001],.58,v),_(M,[[.22,1.176,.167],[.206,1.065,.152],[.219,.955,.137],[.267,.881,.168],[.273,.799,.194]],[.007,.015,.012,.008,.001],.53,v+.46)}if(i===0){m(.164,.37,.091),p(1),_(1,[[-.066,1.292,.167],[-.053,1.235,.229],[-.026,1.158,.236],[.015,1.104,.217],[.044,1.1,.204]],[.014,.015,.008,.004,4e-4],.49,.7),_(1,[[-.094,1.278,.187],[-.119,1.221,.214],[-.16,1.155,.194],[-.186,1.092,.164],[-.171,1.069,.145]],[.011,.016,.007,.004,4e-4],.58,.85);for(let M of Sn)S(M,.574+M*.036,.26),_(M,[[.222,1.214,.122],[.251,1.096,.153],[.219,.984,.16],[.238,.877,.177],[.268,.812,.186],[.263,.726,.202],[.219,.681,.189]],[.02,.017,.012,.009,.006,.004,4e-4],.44,.98),_(M,[[.242,1.211,.034],[.276,1.102,.004],[.301,.921,-.054],[.387,.762,-.046],[.401,.617,-.11],[.369,.43,-.142],[.403,.312,-.121]],[.037,.034,.021,.022,.017,.014,4e-4],.54,.36),_(M,[[.176,1.356,-.014],[.25,1.25,.061],[.292,1.096,-.027],[.342,.945,-.11],[.364,.815,-.087],[.326,.655,-.069],[.383,.434,-.12],[.473,.393,-.185]],[.025,.058,.064,.057,.054,.049,.031,.001],.64,.15)}else if(i===1){m(.687,.271,-.054,!0),p(-1,-.06,.016),h([[.132,1.311,.134],[.113,1.237,.225],[.064,1.175,.236],[-.064,1.125,.231],[-.177,1.085,.143]],[.017,.024,.016,.006,3e-4],.52,.77);for(let M of Sn){let T=M<0?.665:.867;_(M,[[.15,1.326,.121],[.238,1.228,.131],[.267,1.097,.108],[.26,.959,.115],[.204,T,.143]],[.013,.057,.066,.046,.001],.58,.48),_(M,[[.221,1.223,.122],[.215,1.131,.16],[.219,1.019,.149],[.188,T+.068,.147]],[.008,.026,.018,.001],.4,.8)}}else if(i===2){for(let M=-3;M<=3;M++){let T=M/3;h([[.01,1.32,-.218],[-.06+.086*T,1.451,-.264],[-.21+.1*T,1.389,-.34],[-.305+.105*T,1.161,-.378],[-.346+.097*T,.84,-.368],[-.244+.108*T,.57,-.48],[-.084+.113*T,.348,-.505],[.057+.183*T,.213+.213*T+.02*bt(4*M),-.551+.124*T]],[.044,.087,.094,.106,.099,.089,.043,.001],.77,.47*T,Dn(0,0,-1),Jh,!0,28)}f(-.048,1.376,-.23,.119,.065,.112,xi,.38);for(let M of Sn)h([[.072*M,1.387,-.207],[-.057+.104*M,1.47,-.297],[-.251+.159*M,1.32,-.306],[-.365+.151*M,1.067,-.293],[-.368+.141*M,.796,-.341],[-.206+.142*M,.561,-.397],[.015+.123*M,.472-.146*M,-.451],[.174+.112*M,.434-.156*M,-.522]],[.022,.031,.039,.039,.034,.03,.013,2e-4],.55,.63);for(let M=-4;M<=4;M++){let T=.045*M;h([[.45*T,1.41,0],[.78*T,1.338,.142],[T,1.226,.227-1.71*T*T],[T*.95-.008,1.135,.225-1.43*T*T],[T*.9-.018,1.099+.021*bt(M*1.4),.21-1.5*T*T]],[.021,.042,.036,.028,8e-4],.55,.31*bt(7*M))}for(let M of Sn)_(M,[[.122,1.344,.091],[.211,1.246,.148],[.243,1.114,.128],[.235,.93,.131],[.222,.716,.125],[.256,.589,.147]],[.026,.065,.066,.049,.029,.001],.51,.29),_(M,[[.213,1.281,.13],[.235,1.104,.177],[.215,.922,.173],[.19,.864,.165]],[.014,.031,.015,.001],.53,.64)}else if(i===3){m(.6,.299,-.02),p(-1,.034,.01),h([[.038,1.314,.134],[.023,1.234,.205],[.011,1.167,.234],[-.025,1.125,.219],[-.073,1.134,.203],[-.066,1.149,.207]],[.013,.022,.012,.008,.006,3e-4],.54,.8);for(let M of Sn){for(let T=0;T<3;T++){let v=T*.036;_(M,[[.137,1.353,.046-v],[.271+v*.39,1.245,.039-v],[.261+v*.5,1.021,.001-v],[.315+v*.46,.904,-.023-v],[.312-v*.23,.779,.038-v],[.225+v*.48,.679,.013-v],[.296+v*.4,.559+v*.86,.085-v],[.357+v*.14,.617+v*.8,.107-v],[.31,.656+v*.79,.141-v]],[.03,.063,.057,.051,.056,.048,.04,.023,.001],.74,T*.19)}S(M,.632+M*.055,.19),_(M,[[.265,1.102,.09],[.296,.889,.094],[.291,.807,.105],[.219,.659,.102],[.28,.526,.139],[.384,.595,.146],[.332,.667,.159]],[.014,.015,.014,.012,.007,.005,3e-4],.54,.72)}}else if(i===4){m(.582,.227,.018);for(let M of Sn){for(let T=0;T<5;T++){let v=(T-2)/2;_(M,[[.176,1.285,-.157],[.294+.045*v,1.315,-.246],[.327+.045*v,1.154,-.278],[.293+.063*v,.943,-.236],[.384+.064*v,.669,-.163],[.429+.075*v,.438,-.127],[.37+.061*v,.247,-.237],[.279+.042*v,.176+v*.124,-.28]],[.02,.065,.072,.068,.07,.074,.04,.001],.75,v*.6);let b=Ln*v*.48;_(M,[[.164,1.275,-.087],[.247,1.438+.026*St(b),-.083+.09*bt(b)],[.361+.032*St(b),1.385,-.078+.116*bt(b)],[.35,1.278,-.06+.075*bt(b)],[.253,1.233,-.113]],[.038,.055,.068,.051,.012],.85,.15*v)}_(M,[[.015,1.349,.099],[.102,1.3,.199],[.184,1.196,.181],[.235,1.084,.112],[.22,.966,.141],[.171,.877,.134]],[.052,.079,.071,.049,.023,.001],.57,.28),_(M,[[.017,1.282,.168],[.067,1.222,.233],[.145,1.148,.206],[.185,1.059,.162]],[.026,.042,.028,.001],.48,.45),S(M,.524,.22)}h([[0,1.301,.183],[.02,1.224,.231],[.008,1.146,.226],[-.026,1.088,.209]],[.034,.029,.012,6e-4],.5,.38)}else{p(1,.052,-.009),h([[-.013,1.35,.112],[.02,1.291,.183],[.029,1.215,.225],[.095,1.138,.217],[.17,1.119,.188]],[.026,.055,.047,.021,3e-4],.58,.35),h([[-.03,1.316,.157],[-.021,1.245,.221],[-.043,1.154,.227],[-.106,1.106,.187],[-.153,1.103,.158]],[.021,.046,.029,.014,3e-4],.49,.44),h([[-.026,1.316,.179],[.003,1.251,.247],[.011,1.181,.249],[.033,1.115,.228],[.073,1.081,.195]],[.014,.016,.011,.006,3e-4],.59,.82);for(let M=0;M<8;M++){let T=M*Ln/4;h([[.073,1.207,-.248],[.258+.11*bt(T),1.377+.052*St(T),-.224],[.266+.152*bt(T),1.265+.094*St(T),-.282],[.198+.116*bt(T),1.173+.045*St(T),-.333],[.112,1.123,-.26]],[.036,.101,.095,.091,.028],.8,St(T)*.28)}for(let M of Sn)S(M,.72-.086*M,.14),_(M,[[.107,1.384,-.089],[.249,1.265,.063],[.258,1.125,.042],[.235,1.044,-.071],[.275,.878,-.164],[.192,.73,-.196],[.226,.563,-.193]],[.039,.068,.064,.053,.036,.023,.001],.69,.22)}let x=[[[.204,.201],[.194,.087],[.154,.011],[.093,-.046]],[[.158,.19],[.18,.062],[.131,-.023],[.068,-.067]],[[.236,.139],[.192,.04],[.103,-.036]],[[.154,.132],[.185,.062],[.175,-.016],[.127,-.076],[.064,-.084]],[[.204,.162],[.18,.021],[.113,-.061]],[[.138,.193],[.166,.108],[.148,.025],[.08,-.057]]][i];for(let M of Sn){let v=function(U,F,O=0){let[X,V]=x[U],[te,ae]=x[ml(U+1,x.length-1)],J=bt(Ln*O),Ae=F*(1-J*.16*F),Le=Ae*(X+(te-X)*O);return[M*(.246+Le),.962+Ae*(V+(ae-V)*O)-.019*bt(Ln*F)+.021*(1-(U+O)/(x.length-1)),.151-1.31*Le*F+.017*J*F+.014*bt(Ln*F)]};for(let U=0;U<x.length;U++){U<x.length-1&&c(8,8,(O,X)=>l(Dn(...v(U,O,X)),X,O,zM,U,0,!1));let F=[0,.25,.55,.81,1].map(O=>v(U,O));h(F,U===0?[.01,.008,.006,.003,2e-4]:[.007,.004,.003,.002,2e-4],.84,0,gi,U===0?xi:og,!1,9)}let b=M*(.246+.012),C=.964,P=.178;f(b,C,P,.023,.024,.013,xi),f(b,C,P+.009,.017);let B=[.138,.207,.109,.082,.171,.123][i];u([[b,C,P],[b+.011*M,C-.03,.185],[b+.014*M,C-B,.215]],.0028),d(b+.014*M,C-B,.217,i===1?.022:.017),i!==3&&(u([[b,C,P],[b+.039*M,C-.008,.178],[b+.043*M,C-B*.58,.19]],.002),f(b+.043*M,C-B*.58,.19,.01))}function y(M,T,v,b,C=5,P=.22){for(let B=0;B<C;B++){let U=P+2*Ln*B/C,F=(O,X)=>[M+b*O*St(U),T+b*O*bt(U),v+b*X];h([F(0,0),F(.4,.12),F(.78,.23),F(1,.34)],[.11*b,.276*b,.307*b,.015*b],.38,B/C,gi,$h,!1,8)}f(M,T,v+.24*b,.3*b,.3*b,.205*b,xi),f(M,T,v+.409*b,.175*b)}if(i===0){for(let M of Sn)u(g(M,[[0,1.16,.264],[.079,1.24,.278],[.15,1.273,.256],[.201,1.311,.221],[.251,1.355,.13]]),.0065),u(g(M,[[.008,1.212,.283],[.049,1.288,.277],[.093,1.318,.231],[.112,1.379,.169]]),.0042),u(g(M,[[.049,1.287,.277],[.103,1.266,.279],[.154,1.275,.252]]),.0042),f(.099*M,1.265,.279,.011),f(.11*M,1.377,.168,.009),d(.191*M,1.309,.224,.019,-M*.56),h(g(M,[[.19,1.307,.219],[.214,1.333,.184],[.247,1.389,.124],[.255,1.42,.058]]),[.002,.017,.011,2e-4],.52,.2,gi,xi,!1),u(g(M,[[.198,1.304,.215],[.252,1.266,.168],[.29,1.169,.108]]),.003);d(0,1.213,.28,.043),f(0,1.132,.268,.009),f(-.011,1.226,.312,.005)}else if(i===1){let M=[];for(let T=0;T<=12;T++){let v=.98+T*4.52/12;M.push([.21+.074*St(v),1.24+.078*bt(v),.205-.042*St(v)])}h(M,[4e-4,.014,.022,.019,.01,4e-4],.54,.3,gi,xi,!1,28),d(.222,1.244,.208,.022);for(let T=0;T<4;T++){let v=.252+T*.023;h([[.204,1.18,.178],[v,1.213,.16],[v+.033,1.315-T*.039,.074]],[.002,.015,4e-4],.49,.5,gi,$h,!1)}for(let T=0;T<7;T++)f(.225+.009*T,1.168-.023*T,.2-.006*T,T%2?.006:.011)}else if(i===2){for(let M=0;M<3;M++)h([[.186,1.17,.199],[.235,1.225,.182],[.328+M*.043,1.424-M*.088,.015]],[.003,.022,4e-4],.61,.3,gi,xi,!1),h([[.186,1.17,.212],[.234,1.225,.201],[.322+M*.041,1.407-M*.086,.027]],[.003,.014,4e-4],.57,.1,gi,jd,!1);d(.207,1.199,.217,.034,-.53);for(let M=0;M<4;M++)f(.196+.019*M,1.167-.028*M,.204-M*.01,.009);u([[-.173,1.207,.215],[-.23,1.194,.189],[-.294,1.177,.119]],.005),u([[-.179,1.164,.216],[-.23,1.148,.189],[-.289,1.132,.117]],.004)}else if(i===3)for(let M of Sn){let T=(...v)=>u(g(M,v),.006);T([.217,1.182,.154],[.285,1.258,.133],[.312,1.349,.046],[.301,1.407,-.008]),T([.281,1.251,.136],[.337,1.291,.124],[.37,1.366,.046]),T([.308,1.331,.058],[.275,1.355,.049],[.261,1.395,.018]);for(let[v,b,C]of[[.37,1.366,.046],[.301,1.407,-.008],[.261,1.395,.018]])f(M*v,b,C,.012);y(M*.236,1.191,.194,M>0?.089:.066,7),y(M*.302,1.134,.148,.042),f(M*.262,1.086,.162,.013)}else if(i===4)for(let M of Sn){for(let b of Sn)h(g(M,[[.283,1.292,.066],[.283+.069,1.292+b*.044,.088],[.283+.109,1.292+b*.105,.074],[.283+.153,1.292+b*.153,.045]]),[.002,.058,b===1?.044:.018,2e-4],.32,0,gi,$h,!1),u(g(M,[[.283,1.292,.103],[.283+.069,1.292+b*.044,.112],[.283+.109,1.292+b*.105,.088],[.283+.153,1.292+b*.153,.045]]),.003);d(M*.283,1.292,.121,.032,M*.17),u(g(M,[[.28,1.286,.14],[.291,1.169,.137],[.345,1.102,.052],[.389,1.159,-.047]]),.003);for(let b=0;b<4;b++)f(M*(.289+.008*b),1.191-.021*b,.156-.011*b,.009)}else{y(.236,1.263,.204,.107),y(.343,1.351,.082,.061,6),y(.287,1.134,.154,.058),y(-.213,1.196,.198,.045);let M=[[-.221,1.193,.186],[-.117,1.301,.229],[.03,1.347,.202],[.157,1.313,.204],[.254,1.25,.141]];u(M,.0035);let T=new Ci(M.map(v=>Dn(...v)));for(let v=0;v<12;v++)f(...T.getPointAt(v/12).toArray(),v%3===0?.015:.008);for(let v=0;v<7;v++)f(.293+.011*St(v),1.174-v*.035,.12-.009*v,.01);d(.305,.891,.171,.016)}function w(M,T,v){u(M,.0037);let b=new Ci(M.map(C=>Dn(...C)));for(let C=1;C<T;C++){let P=b.getPointAt(C/T);f(P.x,P.y,P.z,C%v===0?.0114:.006)}}if(i===0){for(let M of Sn)w(g(M,[[.236,1.317,.035],[.293,1.226,-.16],[.223,1.157,-.355],[.102,1.132,-.441],[0,1.166,-.458]]),14,3),u(g(M,[[0,1.154,-.458],[.044,1.098,-.46],[.139,1.122,-.426],[.238,1.206,-.313]]),.004),d(M*.11,1.111,-.455,.014);d(0,1.128,-.477,.037),f(0,1.049,-.487,.012)}else if(i===1)w([[.248,1.209,.084],[.308,1.143,-.129],[.247,1.08,-.316],[.136,1.057,-.428],[.046,1.115,-.452],[-.016,1.236,-.406]],15,3),f(.045,1.104,-.457,.019);else if(i===2){for(let M=0;M<2;M++){let T=1.284-.038*M;u([[-.452,T,-.338],[-.377,T-.019,-.442],[-.259,T-.013,-.485],[-.143,T+.038,-.433],[-.104,T+.127,-.366]],M?.006:.01)}d(-.316,1.247,-.493,.032,.36)}else if(i===3){for(let M of Sn)w(g(M,[[.244,1.224,.017],[.36,1.158,-.134],[.214,1.112,-.372],[0,1.117,-.461]]),13,3),f(.046*M,1.118,-.464,.017);f(0,1.106,-.464,.026,.034,.029,xi)}else if(i===4)for(let M of Sn)w(g(M,[[.372,1.276,-.105],[.416,1.208,-.24],[.353,1.176,-.355],[.26,1.196,-.334],[.215,1.236,-.25]]),12,3),d(.349*M,1.177,-.368,.026);else{w([[-.223,1.191,.04],[-.254,1.169,-.237],[-.138,1.123,-.381],[.023,1.132,-.412],[.18,1.236,-.442],[.316,1.375,-.313]],20,2);for(let M=0;M<6;M++){let T=M*Ln/3;f(.241+.038*St(T),1.255+.039*bt(T),-.432,.024,.032,.019,$h,T+Ln*.5)}f(.241,1.255,-.45,.019)}let E=new pt;for(let[M,T,v]of[["position",e,3],["uv",n,2],["design",s,3],["skinWeight",o,4]])E.setAttribute(M,new je(T,v));return E.setAttribute("skinIndex",new cr(r,4)),E.setIndex(t),E.computeVertexNormals(),E}var HM=`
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
`,GM=`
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
`;function ag(i){return Yd.has(i)||Yd.set(i,VM(i)),Yd.get(i)}function cg(i,e,t){let n={...e};for(let o of["rootColor","midColor","tipColor","gemColor","wingColor","metal"])n[o]={value:new Pe};let s=new Pt({name:"TidalSilk",uniforms:n,vertexShader:HM,fragmentShader:GM,side:At,transparent:t,depthWrite:!t}),r=new ur(ag(0),s);return r.name="Siren_Hair",r.frustumCulled=!1,r.bind(i.skeleton,i.bindMatrix),i.parent.add(r),{model:r,style(o,a){r.geometry=ag(o);let[l,c,h,u,f,d]=lg[o];if(n.rootColor.value.copy(l),n.midColor.value.copy(c),n.tipColor.value.copy(h),n.gemColor.value.copy(u),n.wingColor.value.copy(f),n.metal.value.copy(d),a){let g=n.midColor.value.set(a);n.rootColor.value.copy(g).multiplyScalar(.33).lerp(l,.15),n.tipColor.value.copy(g).lerp(h,.44)}}}}function hg(i){return lg[i][6]}var Bi=[{name:"\u7409\u7483\u6674\u6D77",en:"AZURE TIDE",desc:"\u78A7\u84DD\u6E10\u53D8\u9CDE\u7247 \xB7 \u53CC\u7FFC\u957F\u9CCD",base:[1380424,2376130,1695999,6568130],wing:[4534487,113897,9699322,16752346],gems:3079167,light:"#75faff"},{name:"\u7EEF\u91D1\u9526\u9CA4",en:"GILDED KOI",desc:"\u8D64\u91D1\u6591\u7EB9\u9CDE\u7247 \xB7 \u7EEF\u971E\u957F\u9CCD",base:[8851281,16134709,16750393,16726363],wing:[15471165,16742205,16764503,16775385],gems:16737329,light:"#ffb248"},{name:"\u661F\u591C\u8776\u68A6",en:"NIGHTFALL",desc:"\u661F\u7D2B\u5E7B\u5F69\u9CDE\u7247 \xB7 \u7C89\u7D2B\u957F\u9CCD",base:[2820461,8398318,16734157,7480813],wing:[4199092,10964479,16545496,9371391],gems:16738799,light:"#f795ff"}],Ur=[{name:"\u6DF1\u6D77\u938F\u91D1",mesh:"Look_Sapphire",desc:"\u6302\u9888\u91D1\u8FB9 \xB7 \u84DD\u5B9D\u77F3\u80F8\u9488",light:"#70dfff"},{name:"\u73CD\u73E0\u82B1\u6F6E",mesh:"Look_Seafoam",desc:"\u8D1D\u58F3\u77ED\u4E0A\u8863 \xB7 \u73CD\u73E0\u94FE",light:"#62ffe0"},{name:"\u7C89\u6A31\u793C\u670D",mesh:"Look_Peony",desc:"\u7C89\u8272\u9886\u7ED3 \xB7 \u8377\u53F6\u8896\u53E3",light:"#ffbddc"}],Qh;async function ug(i){if(Qh)return;let e=new Yh,t=h=>{let u=atob(h),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return e.parseAsync(f.buffer,"")},n=[0,0],[s,r]=await Promise.all(["./swimmer-e7174e1e67.glb","./parts-dafe094838.glb"].map((h,u)=>e.loadAsync(h,f=>{n[u]=f.loaded,i?.(Math.min(100,Math.floor((n[0]+n[1])*100/9655600)))})));if(!s.animations.length)throw new Error("Missing swim cycle");let o=s.scene.getObjectByProperty("isSkinnedMesh",!0),a=s.scene.getObjectByName("Rubin"),l=h=>s.scene.getObjectByName(_t.sanitizeNodeName(h));l("04 | Victoria").userData.faceIndex=0;for(let h of["05 | Blush","06 | Sea star"])l(h)?.removeFromParent();l("02 | Details").children.find(h=>h.material?.name==="V4_Bun")?.removeFromParent();for(let h of[...r.scene.children])h.userData.faceIndex!=null&&(h.traverse(u=>{if(u.isSkinnedMesh){if(u.skeleton.bones.some((f,d)=>f.name!==o.skeleton.bones[d]?.name))throw new Error("Incompatible face rig");u.bind(o.skeleton,o.bindMatrix)}}),a.add(h));Qh=s}var WM=`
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
`,XM=`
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
`,qM={Azure:1,Dorsal:1,Fins:2,Sun:3,Light:3,Lagoon:3,Sapphire:8,Seafoam:8,BlueGem:3,Surf:4,Mist:4,Iris:4,Icing:4,Coral:4,V4_Peony:7,V4_Hands:7,Pearl:4},Fs=class{constructor(e=!1){this.mesh=new mn,this.uniform={clock:{value:0},suit:{value:0},opacity:{value:1},ghost:{value:e?1:0},power:{value:0},damage:{value:0},moonlight:{value:0},outline:{value:new ct},expression:{value:new ct},detail:{value:new fe},shape:{value:new ct},faceStyle:{value:0},irisTint:{value:new Pe}};let t=this.rig=ng(Qh.scene),n=new Map;this.looks=Ur.map(({mesh:s})=>{let r=t.getObjectByName(s);if(!r)throw new Error("Missing garment "+s);return r}),this.dress(0,0),this.mesh.add(t),this.bones={},this.eyes=[],this.faceGroups=[],this.faces=[],t.traverse(s=>{if(s.isBone&&(this.bones[s.name]=s),s.userData.faceIndex!=null&&(this.faceGroups.push([s,s.userData.faceIndex]),this.faces[s.userData.faceIndex]=new Map),!s.isMesh)return;s.frustumCulled=!1;let r=s.material;s.morphTargetDictionary?.Blink!==void 0&&this.eyes.push([s,s.morphTargetDictionary.Blink]);let o=r.name.startsWith("V4_");r.transparent&&(s.renderOrder=r.name==="V4_EyeGlow"?4:r.name==="V4_Brows"?3:2),n.has(r)||(r.map&&(r.map.anisotropy=4),n.set(r,new Pt({name:r.name,vertexShader:WM,fragmentShader:XM,side:e?kn:o?r.side:At,transparent:e||r.transparent,depthWrite:!e&&!r.transparent,uniforms:{...this.uniform,atlas:{value:r.map||null},ink:{value:r.color},glazed:{value:r.map?1:0},part:{value:qM[r.name]||(o?5:0)},feature:{value:{V4_Iris:1,V4_Brows:2,V4_Lashes:3,V4_Eyeliner:3,V4_Cheeks:4}[r.name]||0},alphaMode:{value:r.transparent?2:r.alphaTest>0?1:0}}}))),s.material=n.get(r);let a=s.parent.userData.faceIndex??s.userData.faceIndex;a!=null&&this.faces[a].set(r.name,[s,s.material])}),this.hair=cg(t.getObjectByProperty("isSkinnedMesh",!0),this.uniform,e),this.customize(us()),this.rest=Object.values(this.bones).map(s=>{let r=s.getWorldQuaternion(new Ht).invert();return{b:s,q:s.quaternion.clone(),last:s.quaternion.clone(),x:new D(1,0,0).applyQuaternion(r),y:new D(0,1,0).applyQuaternion(r),z:new D(0,0,1).applyQuaternion(r)}}),this.fitting=!1,t.rotation.y=Math.PI,this.bends=Object.values(this.bones).filter(s=>/^(Tail|Hair)/.test(s.name)).map(s=>[s,s.quaternion.clone()]),this.mixer=new Za(t),this.action=this.mixer.clipAction(Qh.animations[0]).play()}customize(e){let[t,n,s,r,o,a,l]=sg[e.face];for(let[h,u]of this.faceGroups)h.visible=u===t;this.hair.style(e.hair,zo[e.hairColor][1]);for(let[h,u]of[["eyeStyle",["V4_Iris","V4_EyeGlow","V4_Lashes","V4_Eyeliner","V4_Sclera","V4_EyeInner"]],["browStyle",["V4_Brows"]]]){let f=this.faces[e[h]?e[h]-1:t];for(let d of u)this.faces[t].get(d)[0].material=f.get(d)[1]}t===1&&(this.faces[1].get("V4_Cheeks")[0].material=this.faces[0].get("V4_Cheeks")[1]);let c=this.uniform;c.outline.value.set(n+e.width/100,s+e.chin/100,r+e.eyes/100,o+e.gap/100),c.expression.value.set(a+e.tilt/100,l+e.brows/100,e.nose/100,e.mouth/100),c.detail.value.set(e.smile/100,e.length/100),c.shape.value.set(e.shoulder/100,e.waist/100,e.tail/100,e.fin/100),c.faceStyle.value=e.face,c.irisTint.value.set(Vo[e.irisColor][1]||hg(e.face))}dress(e,t=0,n){n&&this.customize(n),this.uniform.suit.value=e;for(let s=0;s<this.looks.length;s++)this.looks[s].visible=s===t}fit(e,t=null){let{seat:n=0,glass:s=0,inside:r=1}=t||{};this.fitting=!0;let o=Math.sin(e*1.6);for(let{b:a,q:l,last:c,x:h,y:u,z:f}of this.rest){c.copy(a.quaternion),a.quaternion.copy(l);let d=a.name,g=d.endsWith("_L")?1:-1;if(d.startsWith("Arm_"))t&&a.rotateOnAxis(h,-.12-n*.18),a.rotateOnAxis(f,-g*(1.07+.037*o+n*.35+s*.28)),t||a.rotateOnAxis(h,-.094);else if(d.startsWith("Cuff_")){let _=s*(g>0?1:0);a.rotateOnAxis(f,-g*(.142+.043*Math.cos(e*1.6)+n*.38+.29*_)),a.rotateOnAxis(u,-g*((t?.28:-.132)+n*.73+_*(1.81+.13*o)))}else if(d.startsWith("Palm_"))a.rotateOnAxis(f,g*.12);else if(d==="Spine")a.rotateOnAxis(h,.026+.024*o);else if(d==="Head")a.rotateOnAxis(h,-.029+.018*Math.cos(e*1.6)),a.rotateOnAxis(f,.052+.037*o),a.rotateOnAxis(u,.065*Math.sin(.96*e)+.11*n-.17*s);else if(d.startsWith("Hair"))a.rotateOnAxis(f,.027*Math.sin(2.43*e-.91*Number(d.slice(-1)))),a.rotateOnAxis(h,.045);else if(t&&d.startsWith("Tail")){let _=Number(d.slice(-1)),m=[-.1,-.13,-.22,-.49,-.49,-.38][_],p=[-1.5,.21,.65,.03,-.61,-.61][_],S=s*[.06,.76,.76,.46,.17,.08][_];a.rotateOnAxis(u,(_===0?.99-n*.73:.068)*(1-1.23*s)),a.rotateOnAxis(h,Ps.lerp(m*(1-s)+S,p,n)-(_>1?.057:.012)*Math.sin(e*1.88-_*.67)),a.rotateOnAxis(f,.035*Math.cos(e+_*.33))}else t&&d.startsWith("Blade")?a.rotateOnAxis(h,-.23+.14*Math.sin(1.78*e)):d.startsWith("Tail")?(a.rotateOnAxis(h,-.11-.058*Math.sin(e*1.88-Number(d.slice(-1))*.67)),a.rotateOnAxis(f,.07*Math.cos(e+Number(d.slice(-1))*.33))):d.startsWith("Skirt")&&a.rotateOnAxis(f,.04*g*o);r<1&&a.quaternion.slerp(c,1-r)}}pose(e,t,n,s,r=0){if(this.fitting){for(let{b:c,last:h}of this.rest)c.quaternion.copy(h);this.fitting=!1}let o=this.uniform;o.clock.value=e,o.damage.value=r,o.power.value=s;for(let[c,h]of this.bends)c.quaternion.copy(h);this.mixer.setTime(t/(Math.PI*2)%1+1/60);for(let[c,h]of this.bends)h.copy(c.quaternion);let a=(e+1.18)%4.76,l=a<.073?a/.073:a<.185?1-(a-.073)/.112:0;for(let[c,h]of this.eyes)c.morphTargetInfluences[h]=l*l*(3-2*l);for(let c=0;c<6;c++)this.bones["Tail"+c].rotation.z+=n*.062;for(let c=0;c<3;c++)for(let h=0;h<4;h++){let u=this.bones["Hair"+c+"_"+h];u.rotation.z+=(c===0?.24:1)*n*(.021+.006*c)+(c===0?.005:.021)*Math.sin(2.81*e-h*.84+c*.45)}}};var{sin:Os,cos:gl,PI:Ho}=Math,Go=(i,e,t)=>new D(i,e,t),YM=(i,e,t)=>i+Math.atan2(Os(e-i),gl(e-i))*t,fg=Go(0,1,0),Kd=class{constructor(e){let t=new Jn(384,512);this.target=t,this.camera=new $n(-1,1,1,-1,.001,8),this.camera.layers.set(1),e.mesh.traverse(o=>o.layers.enable(1));let n=new gr(1,64),s=n.attributes.uv;for(let o=0;o<s.count;o++)s.setX(o,1-s.getX(o));let r=new Pt({uniforms:{portrait:{value:t.texture},night:{value:0},time:{value:0}},vertexShader:`varying vec2 st;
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
        }`});this.disc=new rt(n,r)}draw(e,t,n,s){let{disc:r,camera:o,target:a}=this,l=t.userData.id==="vanity";r.material.uniforms.night.value=+e.state.night,r.material.uniforms.time.value=e.u.clock.value;let c=l?.415:.374,h=l?.415:.586;r.position.set(0,l?1.193:.98,l?-.171:.045),r.scale.set(c,h,1),r.parent!==t&&t.add(r),o.position.copy(r.position).applyQuaternion(t.quaternion).add(t.position),o.rotation.y=t.rotation.y+Ho,o.left=-c,o.right=c,o.top=h,o.bottom=-h,o.updateProjectionMatrix();let u=s-t.rotation.y,f=o.projectionMatrix;f.elements[8]=Math.tan(u)/c,f.elements[9]=-Math.tan(n)/(h*gl(u)),o.projectionMatrixInverse.copy(f).invert();let d=e.renderer,g=d.getRenderTarget(),_=d.getClearAlpha();try{d.setRenderTarget(a),d.setClearAlpha(0),d.render(e.scene,o)}finally{d.setRenderTarget(g),d.setClearAlpha(_)}}};function jM(i,e){if(i==="swim"){let[a,l]=gs(e);return{pos:Go(a-4,1.15,l-4),center:Go(a-4,1.03,l-4),facing:.16,angle:.53,tilt:.22,height:2.13,width:1.75}}let{position:t,rotation:n,userData:{id:s}}=e,r=(a,l,c)=>Go(a,l,c).applyAxisAngle(fg,n.y).add(t);if(i==="sit"){let a=Tu[s]+.118,l=s==="bed"||s==="canopy"?.57:s==="stool"||s==="swing"?.04:.11;return{pos:r(0,a,l),center:r(.22,a+.1,l+.34),facing:n.y,angle:n.y-.41,tilt:.23,height:1.89,width:2.05}}if(i==="play")return{pos:r(0,.72,s==="piano"?.74:.62),center:r(0,.94,.16),facing:n.y+Ho,angle:n.y+.54,tilt:.21,height:1.88,width:1.98};let o=s==="vanity";return{pos:r(-.394,o?.71:.54,o?.54:.675),center:r(-.185,o?1.122:.94,.18),facing:n.y+Ho-.48,angle:n.y+.585,tilt:.072,height:1.63,width:1.585}}var eu=class{constructor(e){this.swimmer=e,this.action="",this.index=-1,this.progress=1,this.current=null,this.turn=0,this.zoom=1}set(e="",t=-1,n=!1){this.action=e,this.index=t,this.turn=0,this.zoom=1,this.from=this.current,this.progress=n||!this.from?1:0,this.glass?.disc.removeFromParent()}rotate(e){this.turn=this.action==="mirror"?et(e,-.21,.2):e}frame(e,t,n,s,r){let{action:o,index:a}=this,l=o==="sit",c=o==="mirror",h=t*.204+.29,u=o==="swim"?a:e.furniture[a],f=o?jM(o,u):{...r,facing:h+Ho/2,pos:Go(Os(h)*4.45,1.02+.24*gl(t*1.27),gl(h)*4.45)};if(o)if(f.angle+=this.turn,f.span=Math.max(f.width/s.width,f.height/s.height)/this.zoom,l&&u?.userData.id==="swing"){let x=.075*Os(t*2.1);f.pos.add(Go(0,.02*(1-gl(t*2.1)),x).applyAxisAngle(fg,u.rotation.y))}else o==="play"?f.pos.y+=.036*Os(t*3.4):l||(f.pos.y+=.032*Os(1.72*t));let d=this.from?.inside&&o?.76:1.04;this.progress=Math.min(1,this.progress+n/d);let g=Ot(0,1,this.progress),_=this.from,m={...f,center:f.center.clone(),inside:+!!o,seat:+l,glass:+c},p=0;if(g<1){for(let M of["inside","seat","glass","tilt"])m[M]=mt(_[M],m[M],g);for(let M of["angle","facing"])m[M]=YM(_[M],f[M],g);m.span=Math.exp(mt(Math.log(_.span),Math.log(f.span),g)),m.center.lerp(_.center,1-g),m.pos=f.pos.clone().lerp(_.pos,1-g);let x=f.pos.x-_.pos.x,y=f.pos.z-_.pos.z,w=Math.hypot(x,y);p=Os(g*Ho)*Math.min(1,w*.78);let E=p*Math.min(.78,.22*w+.13);m.pos.y+=E,m.center.y+=E*.89,m.span*=1+.19*p,m.facing+=p*.64*Os(Math.atan2(x,y)-m.facing)}this.current=m;let S=this.swimmer;return S.mesh.position.copy(m.pos),S.mesh.scale.setScalar(mt(.68,.54,m.inside)),S.mesh.rotation.set(-.143*(1-m.inside)-.23*p*m.inside,m.facing+Ho,.125*Os(t*.96)*(1-m.inside),"YXZ"),S.pose(t,t*2.5,.16,0),m.inside>0&&S.fit(t,m),c&&g>.88&&(this.glass||(this.glass=new Kd(S)),this.glass.draw(e,u,m.tilt,m.angle)),m}};var si=Math.PI,tu=si*2,{sin:hn,cos:ii}=Math,Fr=(...i)=>new D(...i),KM=Fr(0,1,0),dg=i=>{let[e,t]=gs(i);return[e-4,t-4]},ZM=new Set(["lamp","jelly","fountain","beacon"]);function pg(i){let e=new Xa(16775935,16757422,1.64),t=new Cs(16773072,2.08),n=new Cs(7989247,1.4);return t.position.set(-4,8,5),n.position.set(4,3,-6),i.add(e,t,n),{sky:e,sun:t,fill:n}}function JM(i){let e=new Ts,t=new $n(-1,1,1,-1,.01,30);pg(e),e.background=new Pe(1068136);let n=i.getSize(new fe),s=i.getPixelRatio(),r={};i.setPixelRatio(1),i.setSize(172,152,!1);let o=document.createElement("canvas");o.width=172,o.height=152;let a=o.getContext("2d");try{for(let l of[...Object.keys(Yn),...ai.map(c=>c.id)]){let c=ll(l),h=c.geometry.boundingBox,u=h.getCenter(Fr()),f=h.getSize(Fr()),g=Math.max(f.x*.92+f.z*.38,f.y*.94+(f.z*.85+f.x*.36)*.5)*.574;t.left=-g*1.13,t.right=g*1.13,t.top=g,t.bottom=-g,t.position.copy(u).add(Fr(2.2,Fn.includes(l)?6.4:3.1,5.2)),t.lookAt(u),t.updateProjectionMatrix(),e.add(c),i.render(e,t),a.drawImage(i.domElement,0,0),r[l]=o.toDataURL("image/png"),c.removeFromParent()}}finally{i.setPixelRatio(s),i.setSize(n.x,n.y,!1)}return r}function $M(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,1,48,48,47);return t.addColorStop(0,"white"),t.addColorStop(.37,"#ffffff8a"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Qi(i)}function QM(i,e){let t=ll("ivory").material.clone();return t.shininess=42,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{ripples:i.u.tile}),n.vertexShader=`varying vec3 place;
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
    `)},t}function eS(i,e){let t=new rt(new Ii(2,2),new Pt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
   void main(){
     float q=st.x-.29*st.y;
     float k=q+.006*sin(7.*q+clock*.27);
     float rays=pow(.5+.5*sin(k*29.+cos(k*73.)),4.)*.15+pow(.5+.5*cos(61.*k+clock*.13),9.)*.076;
     float f=st.y*(1.-.54*abs(st.x-.44));
     vec3 day=mix(vec3(.008,.105,.25),vec3(.09,.775,.81),f)+vec3(.3,.8,.72)*f*rays;
     vec3 moon=mix(vec3(.02,.025,.13),vec3(.12,.24,.5),f)+vec3(.15,.29,.45)*f*rays;
     gl_FragColor=vec4(mix(day,moon,night),1.);
   }`}));t.frustumCulled=!1,t.renderOrder=-20,i.add(t)}function tS(i,e){let t=new Ds,n=_n(227),s=15185269;t.disk(1200753,0,-1.24,0,12,1.42),t.disk(2524805,0,-.825,0,12.57,.73),t.disk(s,0,-.42,0,12.92,.54);for(let u=0;u<78;u++){let f=u*tu/78,d=6.27+n()*.32,g=ii(f)*d,_=hn(f)*d;if(t.stone([3371145,4290704,5085604,7708316][u%4],g,-.76-n()*.17,_,.75+n()*.6,1+n()*.9,.88+n()*.38),t.stone(u%2?16764564:16301176,ii(f)*6.15,-.323,hn(f)*6.15,.85,.48,.87),u%2===0){let m=.54+n()*.85;u%6===0?Vh(t,g,-.22,_,m*1.24,u%4?16745375:16736572):zh(t,g,-.19,_,m,u%4?10842347:2942885)}u%7===0&&t.star(u%2?16739640:15684468,g*.851,-.072,_*.851,.3+n()*.32,-si/2,f)}for(let u=0;u<148;u++){let f=n()*tu,d=5.03+n()*.995,g=.05+n()*.153;t.stone(u%3?16775638:16031831,ii(f)*d,-.088,hn(f)*d,g,g*.76,g*.81)}for(let u=0;u<35;u++){let f=n()*tu,d=9.9+n()*3,g=ii(f)*d,_=hn(f)*d;t.stone(u%3?1339787:1137018,g,-4.15,_,3.09,4.9+n()*1.68,2.84),u%2===0&&Vh(t,g,-1.3,_,1.65,3700900)}i.add(t.mesh());let r=new Pt({uniforms:e,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
 void main(){
  vec2 p=st*.91;float t=clock*.27;
  float q=sin(p.x*4.+sin(2.1*p.y+t))+cos(p.y*4.7+cos(2.9*p.x-t))+.53*sin(dot(p,vec2(6.,2.))+t);
  float l=pow(1.-min(1.,abs(q)*.67),5.);
  float f=smoothstep(4.2,6.4,length(st));
  vec3 sun=mix(vec3(1.,.866,.648),vec3(.83,.630,.42),f)+l*vec3(.108,.122,.154)+.019*sin(p.x*6.+p.y*14.);
  gl_FragColor=vec4(mix(sun,sun*vec3(.30,.48,.75),night),1.);
 }`}),o=new rt(new gr(6.23,80),r);o.rotation.x=-si/2,o.position.y=-.101,i.add(o);let a=[];for(let u=0;u<17;u++){let f=new Ds,d=[16755506,16739465,8254964,16770704][u%4];f.ball(d,0,0,0,.19,.293,.558),f.ball(16776155,0,0,.03,.196,.298,.105),f.taper(d,0,0,.31,.24,.22,.095,-si/2,0,si/2);for(let _ of[-1,1])f.ball(12363,_*.073,.035,-.14,.046);let g=f.mesh();g.scale.setScalar(.67+n()*.68),i.add(g),a.push(g)}let l=[];for(let u=0;u<295;u++)l.push((n()-.5)*24,n()*13-4,(n()-.5)*24);let c=new pt;c.setAttribute("position",new je(l,3));let h=new $i(c,new Rs({size:2.4,sizeAttenuation:!1,color:13697023,transparent:!0,opacity:.53,depthWrite:!1}));return i.add(h),u=>{for(let d=0;d<a.length;d++){let g=a[d],_=d*1.273+.155*u,m=7.45+.34*hn(d*1.13);g.position.set(hn(_)*m,.19+hn(d*3)*1.04+.17*hn(u*2.51+d),ii(_)*m),g.rotation.y=_-si/2+.14*hn(u*6+d)}let f=c.attributes.position;for(let d=0;d<f.count;d++)f.setY(d,(l[d*3+1]+4+u*(.19+.04*(d%7)))%13-4);f.needsUpdate=!0}}function nS(i,e){let t=new Set(Object.keys(i.tiles).map(Number)),n=new Ds,[s,r]=[[293260,2872003],[11484004,16743557],[3422347,9800951]][e];for(let o of t){let[a,l]=dg(o),c=1,h=1;for(;a+c<=4&&t.has(o+c);)c++;for(;l+h<=4&&Array.from({length:c},(m,p)=>t.has(o+h*9+p)).every(Boolean);)h++;for(let m=0;m<c;m++)for(let p=0;p<h;p++)t.delete(o+p*9+m);let u=a+(c-1)/2,f=l+(h-1)/2,d=Math.min(1,h*.242),g=Math.hypot(h/2,d),_=Math.atan2(d,h/2);for(let m of[-1,1]){let p=1.87+d/2,S=f+m*h/4;n.box(s,u,p,S,c+.17,.15,g+.18,m*_);for(let x=0;x<h;x++){let y=(x+.5)/h;n.box(x%2?r:s,u,1.97+(1-y)*d,f+m*h*y/2,c+.18,.121,g/h+.048,m*_)}for(let x=0;x<=c*2;x++)n.box(x===0||x===c*2?16762468:r,a-.5+x*.5,p+.16,S,.058,.058,g+.18,m*_);n.box(16763750,u,1.92,f+m*(h/2+.094),c+.23,.096,.1);for(let x of[-1,1]){let y=u+x*(c*.5-.052),w=f+m*(h*.5-.052);n.disk(16773309,y,.97,w,.132,1.831),n.disk(15642698,y,.22,w,.19,.25)}for(let x=0;x<Math.ceil(10*d);x++)n.slab(16768945,u+m*(c/2-.042),1.793+x*.1,f,.091,.13,h*(1-x*.1/d));n.ball(16767605,u+m*c/2,2.14+d,f,.218)}n.box(16763240,u,2.06+d,f,c+.35,.14,.19)}return n.p.length?n.mesh():null}function Zd(i,e,t){let{id:n,k:s,r}=t,[o,a]=dg(s),[l,c]=Gr(n,r);if(i.rotation.y=-r*si/2,Fn.includes(n))i.position.set(o,0,a);else if(Yt[n])i.position.set(o+(l-1)/2,e.tiles[s]?.12:-.095,a+(c-1)/2);else{let[h,u]=Dl[r];i.position.set(o+h*.5,.12,a+u*.5)}}var nu=class{constructor(e){this.renderer=e.renderer,this.thumbs=JM(this.renderer),this.scene=new Ts,this.cam=new $n(-8,8,6,-6,.1,110),this.light=pg(this.scene),this.u={night:{value:0},clock:{value:0},closeUp:{value:0},swimmer:{value:Fr()}},this.paint=QM(e,this.u),eS(this.scene,this.u),this.move=tS(this.scene,this.u),this.house=new mn,this.scene.add(this.house),this.angle=.58,this.zoom=1,this.pan=Fr(),this.edit=!1,this.cover=!1,this.glow=$M(),this.glowMats=new Map,this.sparks=[],this.sparkGroup=new mn,this.scene.add(this.sparkGroup),this.ray=new Ja,this.ground=new Kn(KM,0),this.ghostMat=new Kt({color:4194268,transparent:!0,opacity:.62,depthWrite:!1,side:At}),this.shadowMat=new Kt({map:this.glow,color:3481666,transparent:!0,opacity:.46,depthWrite:!1}),this.shadowGeo=new Ii(1,1),this.ring=new rt(new ka(.42,.5,40),new Kt({color:16772720,side:At})),this.ring.rotation.x=-si/2,this.scene.add(this.ring),this.grid=new $a(9,9,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.pets=new Fs,this.room=new eu(this.pets),this.scene.add(this.pets.mesh),this.treasures=js.map(([t],n)=>{let s=new Ds,r=.32+n*si/2;if(t)s.ball(16760621,0,0,0,.42),s.ball(16776161,-.06,.078,.123,.171),s.hoop(16768641,0,0,0,.567,.567,.029);else{for(let a=-3;a<=3;a++)s.ball(a%2?16730505:16751549,.21*hn(a*.39),-.16+.22*ii(a*.39),0,.157,.49,.164,0,0,-a*.39);s.ball(16773825,0,-.169,.079,.183)}let o=s.mesh();return o.position.set(5.38*ii(r),.35,5.38*hn(r)),o.userData.find=n,o.add(this.flare(t?16763698:16733831,1.38)),this.scene.add(o),o})}flare(e,t){this.glowMats.has(e)||this.glowMats.set(e,new Ri({map:this.glow,color:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:di}));let n=new Ji(this.glowMats.get(e));return n.scale.set(t,t,1),n}burst(e,t="play"){let n={play:[16770168,9435111,16757983],splash:[8321023,14221311,5432014],chest:[16767324,16774576,16751549]},s=n[t]||n.play,r=t==="chest"?16:12;for(let o=0;o<r;o++){let a=o/r*tu+Math.random()*.45,l=(t==="splash"?.55:.42)+Math.random()*.45,c=(t==="chest"?.36:.28)+Math.random()*.18,h=this.flare(s[o%s.length],c);h.position.set(e.x+ii(a)*.22,e.y+.72+Math.random()*.35,e.z+hn(a)*.22),this.sparkGroup.add(h),this.sparks.push({sp:h,vx:ii(a)*l,vy:(t==="splash"?1.55:1.1)+Math.random()*.65,vz:hn(a)*l,age:0,life:1.05+Math.random()*.45,base:c,gravity:t==="splash"?1.6:.2})}}snap(e,t,n="\u9010\u6F6E \xB7 Tide Rush"){this.frame(e,t,0);let s=this.renderer.domElement,r=document.createElement("canvas");r.width=s.width,r.height=s.height;let o=r.getContext("2d");o.drawImage(s,0,0);let a=Math.round(Math.min(r.width,r.height)*.028),l=Math.max(14,Math.round(r.height*.022));o.font="700 "+l+'px "PingFang SC","Microsoft YaHei",sans-serif';let c=o.measureText(n).width,h=r.width-a-c-l*1.4,u=r.height-a-l*1.8,f=c+l*1.4,d=l*1.8;return o.fillStyle="rgba(4, 32, 61, 0.62)",o.beginPath(),o.roundRect(h,u,f,d,d/2),o.fill(),o.strokeStyle="rgba(177, 246, 255, 0.42)",o.lineWidth=Math.max(1,l*.07),o.stroke(),o.fillStyle="#e8ffff",o.textBaseline="middle",o.fillText(n,h+l*.7,u+d/2),r.toDataURL("image/png")}rebuild(e){this.state=e;let{tiles:t,items:n,edges:s}=e.plan;this.house.clear(),this.targets=[],this.furniture=[],this.walls=[],this.clearGhost(),this.roof&&this.roof.geometry.dispose(),this.roof=this.cover?nS(e.plan,e.roof):null,this.roof&&this.house.add(this.roof);for(let[r,o]of Object.entries(t))this.add({k:+r,id:o,r:0},"tiles",+r);s.forEach((r,o)=>this.add(r,"edges",o)),n.forEach((r,o)=>this.add(r,"items",o)),this.treasures.forEach((r,o)=>r.visible=!(e.found&1<<o)&&!this.edit&&!this.room.action),this.grid.visible=this.edit&&!this.cover,this.grid.material.color.set(e.night?16777215:1397873),this.pets.mesh.visible=!this.edit,this.pets.uniform.moonlight.value=+e.night,this.u.night.value=+e.night,this.light.sky.color.set(e.night?10009343:16775935),this.light.sun.color.set(e.night?12298238:16773072),this.light.sun.intensity=e.night?.88:2.08,this.light.fill.intensity=e.night?1:1.4,this.ring.visible=!1}add(e,t,n){let s=ll(e.id);if(s.material=this.paint,Zd(s,this.state.plan,e),s.userData={type:t,index:n,...e},this.house.add(s),this.targets.push(s),t==="edges"&&this.walls.push(s),t==="items"){this.furniture[n]=s;let[r,o]=Gr(e.id,e.r),a=new rt(this.shadowGeo,this.shadowMat);if(a.rotation.x=-si/2,a.scale.set(r*1.65,o*1.65,1),a.position.copy(s.position),a.position.y+=.013,this.house.add(a),s.shadow=a,ZM.has(e.id)){let l=this.flare(e.id==="jelly"?16626687:16767585,this.state.night?1.94:1.03);l.position.set(0,s.geometry.boundingBox.max.y*.79,.162),this.room.action&&l.scale.multiplyScalar(.66),s.add(l)}}}clearGhost(){this.ghost&&this.ghost.removeFromParent(),this.ghost=null}preview(e,t){if(!e){this.clearGhost();return}this.ghost?.name!==e.id&&(this.clearGhost(),this.ghost=ll(e.id),this.ghost.name=e.id,this.ghost.material=this.ghostMat,this.scene.add(this.ghost)),Zd(this.ghost,this.state.plan,e),this.ghost.position.y+=.025,this.ghostMat.color.set(Eu(this.state,e,t)?16728927:2555850)}hit(e,t){this.ray.setFromCamera({x:e/innerWidth*2-1,y:1-t/innerHeight*2},this.cam);let n=this.ray.ray.intersectPlane(this.ground,Fr()),s=n&&Math.max(Math.abs(n.x),Math.abs(n.z))<4.5?Math.round(n.x)+4+(Math.round(n.z)+4)*9:-1,r=l=>this.ray.intersectObjects(l,!1).find(c=>c.object.visible)?.object,o=r(this.treasures);if(o&&!this.edit)return{k:s,spot:o.userData.find};if(!this.edit)for(let l of this.treasures){let c=l.position.clone().project(this.cam);if(l.visible&&Math.hypot((c.x+1)*innerWidth*.5-e,(1-c.y)*innerHeight*.5-t)<19)return{k:s,spot:l.userData.find}}let a=r(this.targets);return a?.userData.type==="tiles"&&(s=a.userData.index),{k:s,object:a?.userData}}select(e){let t=this.state?.plan.items[e];if(this.ring.visible=!!t,t){Zd(this.ring,this.state.plan,t),this.ring.rotation.set(-si/2,0,0),this.ring.position.y+=.027;let[n,s]=Gr(t.id,t.r);this.ring.scale.set(1.18*n,1.18*s,1)}}frame(e,t,n){let s=innerWidth,r=innerHeight,o=this.cam,a=Math.max((this.edit?13.8:11.25)/t.width,(this.edit?10.6:7.94)/t.height)/this.zoom,l={angle:this.angle,tilt:this.edit?.884:.668,span:a,center:this.pan},{angle:c,tilt:h,span:u,center:f,inside:d}=this.edit?l:this.room.frame(this,e,n,t,l),g=hn(c),_=ii(c);this.u.closeUp.value=d||0,this.u.swimmer.value.copy(this.pets.mesh.position),this.light.sun.intensity=(this.state.night?.88:2.08)*(1-.12*this.u.closeUp.value);let m=t.left+t.width/2,p=t.top+t.height/2;o.left=-m*u,o.right=(s-m)*u,o.top=p*u,o.bottom=(p-r)*u,o.near=d>.6?20.55:.1,o.position.set(g*ii(h)*24,hn(h)*24,_*ii(h)*24).add(f),o.lookAt(f),o.updateProjectionMatrix();let S=this.cover;this.roof&&(this.roof.visible=S);for(let x of this.walls){let[y,w]=Dl[x.userData.r],E=d>.45,M=E?(x.position.x-f.x)*g+(x.position.z-f.z)*_>.08:y*g+w*_>.12;x.scale.y=!S&&M&&(E||x.userData.id!=="rail")?E?.025:.18:1}for(let x of this.furniture){let y=x.position.x-f.x,w=x.position.z-f.z,E=y*g+w*_,M=this.room.action!=="swim"&&x.userData.index===this.room.index,[T,v]=Gr(x.userData.id,x.userData.r),b=this.room.action==="mirror"?1.02:.39,C=E>.12&&Math.abs(y*_-w*g)<b+.45*(T*Math.abs(_)+v*Math.abs(g))&&x.position.y+x.geometry.boundingBox.max.y-E*Math.tan(h)>f.y-.52;x.visible=x.shadow.visible=!(d>.48&&!M&&C)}this.move(e),this.u.clock.value=e;for(let x=0;x<this.treasures.length;x++){let y=this.treasures[x];y.position.y=.42+.135*hn(e*2+x),y.rotation.y=c+.31*hn(e*1.7+x)}for(let x=this.sparks.length-1;x>=0;x--){let y=this.sparks[x];if(y.age+=n,y.age>=y.life){y.sp.removeFromParent(),this.sparks.splice(x,1);continue}y.vy-=y.gravity*n,y.sp.position.x+=y.vx*n,y.sp.position.y+=y.vy*n,y.sp.position.z+=y.vz*n;let w=1-y.age/y.life,E=y.base*(.4+.9*Math.sin(w*si*.85));y.sp.scale.set(E,E,1)}this.renderer.render(this.scene,o)}};var fs=[{id:"first_finish",title:"\u521D\u63A2\u73CA\u745A\u56DE\u5ECA",desc:"\u5B8C\u6210\u4EFB\u610F 1 \u5C40\u6D77\u5E95\u7ADE\u901F",p:20,s:1,target:1,stat:"finishes"},{id:"daily_clear",title:"\u8FFD\u9010\u4ECA\u65E5\u6D77\u6F6E",desc:"\u5B8C\u6210 1 \u5C40\u300C\u6BCF\u65E5\u6D77\u6F6E\u300D\u8D5B\u9053",p:30,s:2,target:1,stat:"dailyFinishes"},{id:"perfect_5",title:"\u91D1\u8272\u7A7F\u73AF\u624B",desc:"\u5355\u5C40\u8FBE\u6210 5 \u6B21\u5B8C\u7F8E\u7A7F\u73AF",p:25,s:2,target:5,stat:"bestPerfect"},{id:"clean_run",title:"\u65E0\u4F24\u6E38\u5F0B",desc:"\u96F6\u78B0\u649E\u5B8C\u6210 1 \u5C40\u7ADE\u901F",p:35,s:3,target:1,stat:"cleanFinishes"},{id:"drift_master",title:"\u6F6E\u6C50\u7529\u5C3E",desc:"\u5355\u5C40\u89E6\u53D1 3 \u6B21\u5B8C\u7F8E\u7529\u5C3E",p:25,s:2,target:3,stat:"bestPerfectDrifts"},{id:"home_collector",title:"\u73CA\u745A\u6536\u85CF\u5BB6",desc:"\u62E5\u6709\u81F3\u5C11 10 \u6B3E\u4E0D\u540C\u5BB6\u5177",p:30,s:2,target:10,stat:"ownedTypes"},{id:"home_visitor",title:"\u5C0F\u5C4B\u65F6\u5149",desc:"\u8FDB\u5C4B\u5B8C\u6210 1 \u6B21\u5BB6\u5177\u4E92\u52A8",p:15,s:1,target:1,stat:"roomUses"},{id:"look_creator",title:"\u4EBA\u9C7C\u9020\u578B\u5E08",desc:"\u4FDD\u5B58 1 \u6B21\u81EA\u5B9A\u4E49\u4EBA\u9C7C\u9020\u578B",p:15,s:1,target:1,stat:"looksSaved"}],iS=new Set(["bestPerfect","bestPerfectDrifts","ownedTypes"]);function sS(){return{stats:{finishes:0,dailyFinishes:0,bestPerfect:0,cleanFinishes:0,bestPerfectDrifts:0,ownedTypes:0,roomUses:0,looksSaved:0},claimed:{}}}function mg(i){let e=sS();if(!i||typeof i!="object")return e;if(i.stats&&typeof i.stats=="object")for(let t of Object.keys(e.stats)){let n=i.stats[t];Number.isSafeInteger(n)&&n>0&&(e.stats[t]=n)}if(i.claimed&&typeof i.claimed=="object")for(let t of fs)i.claimed[t.id]===!0&&(e.claimed[t.id]=!0);return e}var gg=(i,e)=>Math.min(e.target,i.stats[e.stat]||0),Wo=(i,e)=>(i.stats[e.stat]||0)>=e.target,_l=(i,e)=>Wo(i,e)&&!i.claimed[e.id],xg=i=>fs.filter(e=>_l(i,e));function Jd(i,e){let t=new Set(fs.filter(n=>Wo(i,n)).map(n=>n.id));for(let[n,s]of Object.entries(e))!Object.hasOwn(i.stats,n)||!Number.isFinite(s)||s<=0||(i.stats[n]=iS.has(n)?Math.max(i.stats[n],Math.floor(s)):i.stats[n]+Math.floor(s));return fs.filter(n=>!t.has(n.id)&&Wo(i,n))}function _g(i,e,t){let n=fs.find(s=>s.id===t);return!n||!_l(i,n)?null:(i.claimed[t]=!0,e.p+=n.p,e.s+=n.s,n)}var{PI:yg,cos:vg,sin:bg}=Math,Me=i=>document.getElementById(i),Xo=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',Mg=(i,e)=>'<span><i class="ball"></i>'+i+"</span><span>"+Xo("shellIcon")+e+"</span>",$d=(i,e,t)=>{let n=[];return(i>0||e===0)&&n.push("<span"+(t&&t.p<i?' class="lack"':"")+'><i class="ball"></i>'+i+"</span>"),e>0&&n.push("<span"+(t&&t.s<e?' class="lack"':"")+">"+Xo("shellIcon")+e+"</span>"),n.join("")},Qd="tiderush.1.haven",Sg="tiderush.1.goals",wg="tiderush.1.chest",iu=i=>JSON.parse(JSON.stringify(i)),Tg=["\u5168\u90E8","\u8D77\u5C45","\u5367\u5BA4","\u6446\u4EF6","\u5EAD\u9662"];function Eg({exit:i,go:e,ui:t,tip:n,closet:s,clearWarning:r}){let o=vp(),a=!1,l="",c=(L,z)=>{try{return JSON.parse(localStorage.getItem(L))??z}catch{return z}},h=(L,z)=>{try{localStorage.setItem(L,JSON.stringify(z))}catch{}},u=mg(c(Sg,null)),f=c(wg,null),d=f&&typeof f=="object"&&typeof f.day=="string"?{day:f.day,opened:!!f.opened,opens:Number(f.opens)||0}:{day:Hi(),opened:!1,opens:0},g=()=>h(Sg,u),_=()=>h(wg,d),m=()=>{let L=Hi();d.day!==L&&(d.day=L,d.opened=!1,_())},p=()=>{try{let L=localStorage.getItem(Qd);if(!L||L===l)return!1;let z=JSON.parse(L);if(!Au(z))throw Error("Unknown plan");return o=z,l=L,!0}catch{return a=!0,!1}};p();let S=()=>{if(!a)try{let L=JSON.stringify(o);localStorage.setItem(Qd,L),l=L}catch{a=!0,n("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u5728\u5BB6\u56ED\u5E2E\u52A9\u91CC\u5BFC\u51FA\u5B58\u6863\u3002")}},x,y=!1,w="view",E="",M=0,T=-1,v=-1,b=[],C=[],P=null,B="",U=0,F="chair",O,X=0,V=-1,te=0;function ae(){let L=xg(u).length,z=Me("openGoals");z&&(z.dataset.badge=L?String(L):"",z.title=L?"\u6D77\u6F6E\u76EE\u6807 \xB7 "+L+" \u9879\u5956\u52B1\u5F85\u9886\u53D6":"\u6D77\u6F6E\u76EE\u6807",z.setAttribute("aria-label",z.title));let q=Me("homeEntry");q&&(q.dataset.badge=L?String(L):"")}function J(L,z=!1){let q=Jd(u,L);return g(),ae(),B==="goals"&&ue(),q.length&&!z&&(n("\u8FBE\u6210\u76EE\u6807\u300C"+q[0].title+"\u300D\xB7 \u53BB\u76EE\u6807\u9875\u9886\u53D6\u5956\u52B1"),t("goal")),q}function Ae(){let L=Mg(o.p,o.s);Me("funds").innerHTML=Me("storeMoney").innerHTML=L,Me("goalsMoney")&&(Me("goalsMoney").innerHTML=L),Me("homeEntry").title="\u6D77\u5E95\u5BB6\u56ED \xB7 "+o.p+" \u73CD\u73E0 \xB7 "+o.s+" \u5F69\u8D1D",ae()}function Le(){T=v=-1,E="",M=0,V=-1,x?.clearGhost(),x?.select(-1)}function Oe(){!a&&p()&&(P=null,b=[],C=[],y&&(x.room.set("",-1,!0),Le(),de(),B==="shop"&&ve()))}window.addEventListener("storage",L=>{L.key===Qd&&L.newValue&&!a&&(Oe(),Ae())});function De(L,z,q=!1,Y=0,Q=1){Sp(o,L,z,q,Y,Q)&&(L==="finish"&&(d.opened=!1,_()),S())}function ee(){y&&(O=Me("lot").getBoundingClientRect())}function re(){let L=ai.reduce((z,q)=>z+Mi(o,q.id),0);Me("enterBag").innerHTML=Xo("boxIcon")+"\u4ED3\u5E93"+(L?'<b class="bagCount">'+L+"</b>":"")}function de(){x.edit=w!=="view";let{action:L,index:z}=x.room,q=!!L;if(Me("haven").dataset.mode=q?"room":w,Me("haven").dataset.activity=L,Me("haven").dataset.roof=String(x.cover),Me("viewNav").hidden=x.edit||q,Me("roomNav").hidden=!q,Me("homeTitle").textContent=q?"\u8D1D\u58F3\u5C0F\u5C4B":"\u6D77\u5E95\u5BB6\u56ED",Me("exitBay").title=q?"\u8FD4\u56DE\u5C0F\u5C9B\u5168\u666F":"\u8FD4\u56DE\u4E3B\u83DC\u5355",Me("exitBay").setAttribute("aria-label",Me("exitBay").title),Me("workbench").hidden=!x.edit,Me("toggleRoof").setAttribute("aria-pressed",String(x.cover)),Me("toggleRoof").innerHTML=Xo("homeicon")+"\u5C4B\u9876",Me("toggleRoof").title=x.cover?"\u9690\u85CF\u5C4B\u9876\uFF0C\u67E5\u770B\u5BA4\u5185":"\u663E\u793A\u5C4B\u9876",Me("toggleRoof").setAttribute("aria-label",Me("toggleRoof").title),Me("daylight").setAttribute("aria-pressed",String(o.night)),Me("daylight").innerHTML=Xo("moonIcon")+"\u591C\u666F",Me("daylight").title=o.night?"\u5207\u6362\u4E3A\u767D\u663C\u5149\u7167":"\u5207\u6362\u4E3A\u591C\u666F\u5149\u7167",Me("daylight").setAttribute("aria-label",Me("daylight").title),re(),Me("homeSave").textContent=q?(o.night?"\u661F\u591C":"\u767D\u663C")+" \xB7 "+(L==="swim"?"\u5BA4\u5185\u6F2B\u6E38":Yt[o.plan.items[z].id].name):a?"\u672C\u6B21\u4E34\u65F6\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58 \xB7 \u672C\u673A",q){for(let Y of["Swim","Sit","Mirror"])Me("room"+Y).setAttribute("aria-pressed",String(L===Y.toLowerCase()));for(let[Y,Q,xe,Te]of[["roomSit","sit","\u5750\u4E0B","\u6DFB\u5EA7"],["roomMirror","mirror","\u7167\u955C","\u6DFB\u955C"]]){let pe=o.plan.items.some(qe=>Ks(qe.id)===Q);Me(Y).querySelector("span").textContent=pe?xe:Te}Me("roomHint").textContent=L==="swim"?"\u70B9\u5730\u677F\u6E38\u52A8 \xB7 \u62D6\u52A8\u73AF\u987E\u56DB\u5468":L==="sit"?"\u70B9\u5730\u677F\u8D77\u8EAB \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":L==="play"?"\u518D\u70B9\u4E50\u5668\u5207\u6362\u65CB\u5F8B \xB7 \u70B9\u5730\u677F\u8D77\u8EAB":"\u62D6\u52A8\u8C03\u6574\u89D2\u5EA6 \xB7 \u70B9\u6362\u88C5\u8BD5\u7A7F"}Me("undoHome").disabled=!b.length,Me("redoHome").disabled=!C.length,Me("viewHint").textContent=o.found!==15?"\u70B9\u53D1\u5149\u7684\u73CD\u73E0\u548C\u5F69\u8D1D\u6536\u96C6 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":"\u4ECA\u65E5\u62FE\u8D1D\u5B8C\u6210 \xB7 \u5B8C\u8D5B\u540E\u53EF\u4EE5\u518D\u62FE\u4E00\u6B21",Ae(),x.rebuild(o),x.select(T),Re(),ee()}function Re(){if(w==="view")return;let L=o.plan.items[T],z=w==="build";Me("chooseBuild").setAttribute("aria-pressed",String(z)),Me("chooseStuff").setAttribute("aria-pressed",String(!z)),Me("scrap").setAttribute("aria-pressed",String(E==="erase")),Me("roofs").hidden=!z,Me("roofs").textContent=Hr[o.roof]+"\u74E6",Me("roofs").setAttribute("aria-pressed",String(x.cover)),Me("rotateItem").disabled=!(L||Yt[E]||Yn[E]&&!Fn.includes(E));let q=z?Object.keys(Yn):ai.filter(Q=>o.owned[Q.id]).sort((Q,xe)=>+(Mi(o,xe.id)>0)-+(Mi(o,Q.id)>0)).map(Q=>Q.id),Y=Me("tray").scrollLeft;if(Me("tray").innerHTML=q.map(Q=>{let xe=Mi(o,Q),Te=!z&&!xe,pe=Yn[Q]||Yt[Q].name,qe=E===Q||Te&&L?.id===Q;return'<button data-tool="'+Q+'" aria-pressed="'+qe+'"'+(Te?' data-placed="true" title="\u5DF2\u5168\u90E8\u6446\u653E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u573A\u666F\u4E2D\u7684\u5BB6\u5177"':"")+'><img alt="" src="'+x.thumbs[Q]+'"><span>'+pe+"</span>"+(z?"":"<b>"+(xe?"\xD7"+xe:"\u5DF2\u6446")+"</b>")+"</button>"}).join("")+'<button data-open="shop" class="buyMore">'+Xo("shopIcon")+"\u53BB\u5546\u57CE</button>",Me("tray").scrollLeft=Y,Me("selection").hidden=!L||v>=0,L){Me("selName").textContent=Yt[L.id].name;let Q=Ks(L.id);Me("useItem").hidden=!Q,Me("useItem").textContent={sit:"\u5750\u4E0B",mirror:"\u7167\u955C",dress:"\u6362\u88C5",light:"\u5F00\u5173\u706F",play:"\u6F14\u594F",chest:"\u5F00\u7BB1",splash:"\u4E92\u52A8"}[Q]||""}Me("helpTool").textContent=x.cover?"\u9884\u89C8"+Hr[o.roof]+"\u74E6\u5C4B\u9876 \xB7 \u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\uFF0C\u6216\u9009\u5EFA\u6750\u8FD4\u56DE\u642D\u5EFA":E==="erase"?"\u70B9\u9009\u8981\u62C6\u7684\u90E8\u4EF6\uFF0C\u5BB6\u5177\u4F1A\u653E\u56DE\u4ED3\u5E93":v>=0?"\u70B9\u7A7A\u5730\u653E\u4E0B\uFF0C\u6216\u53D6\u6D88\u79FB\u52A8":Yn[E]?Yn[E]+(Fn.includes(E)?" \xB7 \u70B9\u51FB\u94FA\u8BBE\uFF0C\u62D6\u52A8\u53EF\u8FDE\u94FA":" \xB7 \u70B9\u5730\u677F\u5B89\u88C5\uFF0C\u65CB\u8F6C\u5207\u6362\u8FB9\u7F18"):E?Yt[E].name+" \xB7 \u70B9\u7A7A\u4F4D\u6446\u653E\uFF0C\u53EF\u65CB\u8F6C":L?"":"\u70B9\u51FB\u5DF2\u6446\u653E\u7684\u5BB6\u5177\u53EF\u79FB\u52A8\u6216\u6536\u8D77",Me("cancelTool").hidden=!E&&T<0&&!x.cover,x.select(T)}function be(L){x.room.set("",-1,!0),Le(),w=L,x.cover=!1,x.zoom=1,x.pan.set(0,0,0),L==="build"&&(E="ivory"),Me("tray").scrollLeft=0,de()}function He(L,z=-1){if(r(),L==="dress")return I.roomDress();if(L==="light"){I.daylight(),J({roomUses:1},!0);return}if(L==="chest"&&z>=0){m();let q=x.furniture[z];if(q&&x.burst(q.position,"chest"),J({roomUses:1},!0),d.opened)n("\u6C89\u8239\u5B9D\u7BB1\u5DF2\u5F00\u542F \xB7 \u5B8C\u8D5B\u6216\u660E\u65E5\u4F1A\u91CD\u65B0\u88C5\u6EE1\u5B9D\u85CF");else{d.opened=!0,d.opens+=1;let Y=d.opens%2===0?1:0,Q=Y?6:8;o.p+=Q,o.s+=Y,S(),_(),de(),t("chest"),n(Y?"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+Q+" \xB7 \u5F69\u8D1D +1":"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+Q)}return}if(L==="splash"&&z>=0){let q=o.plan.items[z],Y=x.furniture[z];Y&&x.burst(Y.position,"splash"),t("splash"),J({roomUses:1},!0),n(q?.id==="globe"?"\u7ED9\u5C0F\u4E11\u9C7C\u6492\u4E86\u70B9\u73CA\u745A\u9975\uFF0C\u6C34\u6CE1\u5495\u565C\u5192\u8D77":"\u73CD\u73E0\u55B7\u6CC9\u6FC0\u8D77\u95EA\u4EAE\u6C34\u82B1");return}if(L==="swim"){if(z=wp(o.plan,z<0?void 0:z),z<0)return n("\u8BF7\u5148\u7559\u4E00\u683C\u7A7A\u5730\u677F\uFF0C\u8BA9\u4EBA\u9C7C\u80FD\u6E38\u8FDB\u5C4B\u5185")}else if(L&&z<0){let q=o.plan.items.map((Q,xe)=>Ks(Q.id)===L?xe:-1).filter(Q=>Q>=0);if(L==="sit"&&q.sort((Q,xe)=>+(o.plan.items[Q].id==="bed"||o.plan.items[Q].id==="canopy")-+(o.plan.items[xe].id==="bed"||o.plan.items[xe].id==="canopy")),!q.length){let Q=ai.find(xe=>Ks(xe.id)===L&&Mi(o,xe.id));Q?(be("items"),ne(Q.id),n("\u5148\u6446\u597D"+Q.name+"\uFF0C\u518D\u8FDB\u5C4B\u4E92\u52A8")):(U=0,F=L==="sit"?"chair":"mirror",me("shop"),Me("shopGoods").querySelector('[data-id="'+F+'"]')?.scrollIntoView({block:"nearest"}));return}let Y=x.room.action===L?q.indexOf(x.room.index):-1;z=q[(Y+1)%q.length]}if(P=null,Le(),w="view",x.cover=!1,x.room.set(L,z),de(),(L==="sit"||L==="mirror"||L==="play")&&J({roomUses:1},!0),L==="play"){let q=o.plan.items[z],Y=x.furniture[z];Y&&x.burst(Y.position,"play");let Q=q?.id==="harp"?"harp":"piano";t(Q,te++),n(Q==="harp"?"\u62E8\u52A8\u300A\u6708\u7259\u7AD6\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u548C\u5F26":"\u6F14\u594F\u300A\u6F6E\u97F3\u94A2\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u65CB\u5F8B")}}function ht(L){let z=x.room.action?x.room:x;z.zoom=z===x?et(z.zoom*L,.76,1.95):et(z.zoom*L,.64,1.8)}function N(L){JSON.stringify(L)!==JSON.stringify(o.plan)&&(b.push(L),b.length>45&&b.shift(),C=[],S(),de())}function ce(L,z){L.length&&(z.push(o.plan),o.plan=L.pop(),Le(),S(),de())}function ne(L){let z=x.cover;if(L&&Yt[L]&&!Mi(o,L)){let q=[];if(o.plan.items.forEach((Q,xe)=>{Q.id===L&&q.push(xe)}),!q.length)return;let Y=q[(q.indexOf(T)+1)%q.length];Le(),T=Y,z?(x.cover=!1,de()):Re(),n("\u5DF2\u9009\u4E2D\u573A\u666F\u4E2D\u7684"+Yt[L].name+"\uFF0C\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u6216\u6536\u56DE");return}Le(),E=L,z?(x.cover=!1,de()):Re()}function ie(){if(T>=0&&v<0){let L=o.plan.items[T],z=iu(o.plan),q=ms(o,{...L,r:(L.r+1)%4},T);if(q)return n(q);N(z);return}Me("rotateItem").disabled||(M=(M+1)%4,V>=0&&x.preview({id:E,r:M,k:V},v),n((Yn[E]?"\u5B89\u88C5\u8FB9\u7F18 \xB7 ":"\u671D\u5411 \xB7 ")+["\u5317","\u4E1C","\u5357","\u897F"][M]))}function se(L){let{object:z,k:q,spot:Y}=L;if(x.room.action){if(z?.type==="items"){let pe=Ks(z.id);pe?He(pe,z.index):n(Yt[z.id].name+" \xB7 \u5728\u5168\u666F\u4E2D\u70B9\u51FB\u53EF\u5E03\u7F6E")}else o.plan.tiles[q]&&He("swim",q);return}if(w==="view"){if(Y!==void 0&&Mp(o,Y)){let[pe,qe]=js[Y];S(),de(),n(pe?"\u73CD\u73E0 +"+pe:"\u5F69\u8D1D +"+qe),t("ready")}else!x.cover&&z?.type==="items"&&(be("items"),T=z.index,Re());return}if(x.cover){x.cover=!1,de();return}let Q=iu(o.plan);if(E==="erase"){let pe=z?Fl(o,z.type,z.index):Fl(o,"tiles",q);if(pe)return n(pe);N(Q),t("ui");return}if(!E){T=z?.type==="items"?z.index:-1,Re();return}if(q<0)return n("\u8BF7\u9009\u62E9\u7F51\u683C\u5185\u7684\u5730\u9762");let xe=o.plan.items[v];if(xe?.k===q&&xe.r===M)return;let Te=ms(o,{k:q,id:E,r:M},v);if(Te)return n(Te);Yt[E]&&(v>=0||!Mi(o,E))&&Le(),N(Q),t("ui")}function ve(){let L=ai.filter(xe=>!U||Tg[U]===xe.group);L.some(xe=>xe.id===F)||(F=L[0].id);let z=Yt[F];Me("shopTabs").innerHTML=Tg.map((xe,Te)=>'<button data-tab="'+Te+'" aria-pressed="'+(U===Te)+'">'+xe+"</button>").join("");let q=Me("shopGoods").scrollTop;Me("shopGoods").innerHTML=L.map(xe=>'<button data-id="'+xe.id+'" aria-pressed="'+(xe.id===F)+'"><img src="'+x.thumbs[xe.id]+'" alt=""><strong>'+xe.name+'</strong><span class="cost">'+$d(xe.p,xe.s,o)+"</span>"+(o.owned[xe.id]?"<small>\u5DF2\u62E5\u6709 "+o.owned[xe.id]+"</small>":"")+"</button>").join(""),Me("shopGoods").scrollTop=q,Me("itemPhoto").src=x.thumbs[z.id],Me("itemName").textContent=z.name,Me("itemDesc").textContent=z.w+" \xD7 "+z.h+" \u683C \xB7 "+(z.group==="\u5EAD\u9662"?"\u5BA4\u5185\u5916\u901A\u7528":"\u653E\u5728\u5730\u677F\u4E0A")+" \xB7 \u5E93\u5B58 "+Mi(o,z.id);let Y=[];o.p<z.p&&Y.push(z.p-o.p+" \u9897\u73CD\u73E0"),o.s<z.s&&Y.push(z.s-o.s+" \u679A\u5F69\u8D1D");let Q=o.owned[z.id]>=81;Me("purchase").disabled=Me("buyPlace").disabled=!!Y.length||Q,Me("shopBill").innerHTML=Q?"\u4ED3\u5E93\u5DF2\u6EE1":Y.length?"\u8FD8\u5DEE "+Y.join("\u3001"):$d(z.p,z.s),Me("ownedCount").textContent=Object.keys(o.owned).length+" / "+ai.length+" \u6B3E"}function ue(){Jd(u,{ownedTypes:Object.keys(o.owned).length}),g(),ae();let L=fs.filter(q=>Wo(u,q)).length;Me("goalsCount").textContent=L+" / "+fs.length+" \u5DF2\u8FBE\u6210",Me("goalsMoney").innerHTML=Mg(o.p,o.s);let z=q=>_l(u,q)?0:u.claimed[q.id]?2:1;Me("goalsList").innerHTML=[...fs].sort((q,Y)=>z(q)-z(Y)).map(q=>{let Y=gg(u,q),Q=Wo(u,q),xe=!!u.claimed[q.id],Te=_l(u,q),pe=Math.round(Y/q.target*100);return'<div class="goalCard'+(Te?" ready":xe?" claimed":"")+'"><div class="goalInfo"><strong>'+q.title+"</strong><small>"+q.desc+'</small><div class="goalTrack"><i style="width:'+pe+'%"></i></div></div><div class="goalSide"><span class="cost">'+$d(q.p,q.s)+"</span>"+(Te?'<button data-claim="'+q.id+'" class="coralAction">\u9886\u53D6</button>':xe?'<span class="goalTag">\u5DF2\u9886\u53D6</span>':'<span class="goalProg">'+Y+" / "+q.target+"</span>")+"</div></div>"}).join("")}function me(L=""){B=L,Me("homeModal").hidden=!L;for(let z of["shop","goals","manual","clean","restore"])Me(z+"Sheet").hidden=z!==L;Me("bayMain").inert=!!L,L==="shop"&&ve(),L==="goals"&&ue(),L&&Me("closeSheet").focus()}function Ze(L){let z=F;if(!bp(o,z))return n("\u4F59\u989D\u4E0D\u8DB3\u6216\u5E93\u5B58\u5DF2\u6EE1");S(),Ae(),J({ownedTypes:Object.keys(o.owned).length},!0),t("perfect"),L?(me(),be("items"),ne(z),Me("tray").querySelector('[data-tool="'+z+'"]')?.scrollIntoView({block:"nearest",inline:"center"}),n("\u5DF2\u5151\u6362\uFF0C\u70B9\u51FB\u5730\u9762\u6446\u653E")):(re(),ve(),Re(),n(Yt[z].name+" \u5DF2\u653E\u5165\u4ED3\u5E93"))}let Ge=null,I={exitBay:()=>{if(x.room.action)return He("");$(),i()},sail:()=>{$(),e()},enterRoom:()=>He("swim"),leaveRoom:()=>He(""),roomSwim:()=>He("swim"),roomSit:()=>He("sit"),roomMirror:()=>He("mirror"),roomDress:()=>{P=null,s()},useItem:()=>He(Ks(o.plan.items[T].id),T),enterBuild:()=>be("build"),enterBag:()=>be("items"),finishBuild:()=>be("view"),chooseBuild:()=>be("build"),chooseStuff:()=>be("items"),lookLeft:()=>{if(x.room.action)return x.room.rotate(x.room.turn-.54);x.angle-=yg/2},lookRight:()=>{if(x.room.action)return x.room.rotate(x.room.turn+.54);x.angle+=yg/2},zoomIn:()=>ht(1.23),zoomOut:()=>ht(1/1.23),centerView:()=>{if(x.room.action){x.room.zoom=1,x.room.turn=0;return}x.angle=.58,x.zoom=1,x.pan.set(0,0,0)},snapHome:()=>{if(!O?.width||!O.height)return;t("snap");let L=Me("haven");L.classList.remove("shutter"),L.offsetWidth,L.classList.add("shutter");try{let z=x.snap(X,O),q=document.createElement("a");q.href=z,q.download="\u9010\u6F6E\u5BB6\u56ED-"+Hi()+".png",q.click(),n("\u5DF2\u4FDD\u5B58\u5BB6\u56ED\u7EAF\u51C0\u5408\u5F71")}catch{n("\u62CD\u7167\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}},daylight:()=>{o.night=!o.night,S(),de()},toggleRoof:()=>{x.cover=!x.cover,x.cover&&x.edit&&Le(),de()},roofs:()=>{o.roof=(o.roof+1)%Hr.length,S(),Le(),x.cover=!0,de(),n("\u5DF2\u6362\u4E0A"+Hr[o.roof]+"\u74E6\uFF0C\u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\u6216\u9009\u5EFA\u6750\u7EE7\u7EED\u642D\u5EFA")},undoHome:()=>ce(b,C),redoHome:()=>ce(C,b),scrap:()=>ne(E==="erase"?"":"erase"),rotateItem:ie,cancelTool:()=>ne(""),closeSheet:()=>me(),neverMind:()=>me(),moveItem:()=>{let L=o.plan.items[T];v=T,E=L.id,M=L.r,Re()},takeItem:()=>{let L=iu(o.plan);Fl(o,"items",T),Le(),N(L),n("\u5DF2\u6536\u56DE\u4ED3\u5E93")},clearAll:()=>{let L=o.plan;o.plan=Nl(),Le(),me(),N(L),n("\u5DF2\u817E\u7A7A\u5730\u5757\uFF0C\u53EF\u6309\u64A4\u9500\u6062\u590D")},purchase:()=>Ze(!1),buyPlace:()=>Ze(!0),backup:()=>{let L=document.createElement("a");L.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),L.download="\u9010\u6F6E\u5BB6\u56ED-"+Hi()+".json",L.click(),setTimeout(()=>URL.revokeObjectURL(L.href),5e3)},importPlan:()=>Me("saveFile").click(),applyPlan:()=>{Ge&&(o=Ge,Ul(o),Ge=null,b=[],C=[],a=!1,S(),me(),be("view"),n("\u5BB6\u56ED\u5B58\u6863\u5DF2\u6062\u590D"))}};Me("saveFile").onchange=async L=>{let z=L.target.files[0];if(L.target.value="",!!z)try{if(z.size>1e5)throw Error();let q=JSON.parse(await z.text());if(!Au(q))throw Error();Ge=q,me("restore")}catch{n("\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u62E9\u9010\u6F6E\u5BB6\u56ED\u5BFC\u51FA\u7684 JSON \u5B58\u6863")}},Me("haven").addEventListener("click",L=>{let z=L.target.closest("button");if(!z)return;let{tool:q,id:Y,tab:Q,open:xe,claim:Te}=z.dataset;if(t("ui"),Te){let pe=_g(u,o,Te);pe&&(S(),g(),Ae(),ue(),t("goal"),n("\u5DF2\u9886\u53D6\u300C"+pe.title+"\u300D\uFF1A\u73CD\u73E0 +"+pe.p+" \xB7 \u5F69\u8D1D +"+pe.s))}else q?ne(q):Y?(F=Y,ve()):Q!==void 0?(U=+Q,Me("shopGoods").scrollTop=0,ve()):xe?me(xe):I[z.id]?.()});let A=Me("lot"),W=L=>x.hit(L.clientX,L.clientY);A.onpointerdown=L=>{if(P||L.button!==0)return;A.setPointerCapture(L.pointerId);let z=W(L);P={id:L.pointerId,x:L.clientX,y:L.clientY,angle:x.angle,turn:x.room.turn,pan:x.pan.clone(),start:z,paint:Fn.includes(E)&&z.k>=0,prev:iu(o.plan),moved:!1}},A.onpointermove=L=>{if(!y)return;if(!P){E&&E!=="erase"&&(V=W(L).k,x.preview(V<0?null:{id:E,k:V,r:M},v));return}if(L.pointerId!==P.id)return;let z=L.clientX-P.x,q=L.clientY-P.y;if(!(!P.moved&&Math.hypot(z,q)<7)){if(P.paint){let Y=W(L).k;P.moved||ms(o,{k:P.start.k,id:E,r:0}),Y>=0&&o.plan.tiles[Y]!==E?(ms(o,{k:Y,id:E,r:0}),x.rebuild(o)):P.moved||x.rebuild(o)}else if(x.room.action)x.room.rotate(P.turn-z*.009);else if(x.zoom>1.01){let Y=x.angle,Q=(x.cam.right-x.cam.left)/innerWidth;x.pan.x=et(P.pan.x-(vg(Y)*z+bg(Y)*q)*Q,-4,4),x.pan.z=et(P.pan.z+(bg(Y)*z-vg(Y)*q)*Q,-4,4)}else x.angle=P.angle-z*.009;P.moved=!0}},A.onpointerup=L=>{if(!P||P.id!==L.pointerId)return;let z=P;P=null,z.moved?z.paint&&N(z.prev):se(z.start)},A.onpointercancel=()=>{P?.paint&&(o.plan=P.prev,de()),P=null},A.onpointerleave=()=>{V=-1,x?.clearGhost()},A.onwheel=L=>{L.preventDefault(),ht(Math.exp(-L.deltaY*.0015))};function Z(L){L.code==="Escape"?B?me():x.edit&&x.cover?(x.cover=!1,de()):E||T>=0?ne(""):x.edit?be("view"):I.exitBay():B||(L.code==="KeyR"&&x.edit&&ie(),L.code==="KeyZ"&&x.edit&&I.undoHome(),L.code==="ArrowLeft"&&I.lookLeft(),L.code==="ArrowRight"&&I.lookRight())}function le(L){window.history.replaceState(null,"",location.pathname+location.search+L)}function $(){if(location.hash==="#haven")try{le("")}catch{}y=!1,P=null,me()}function Ne(L,z,q,Y){if(x||(x=new nu(L)),a||Oe(),location.protocol!=="file:"&&location.hash!=="#haven")try{le("#haven")}catch{}Ul(o),m(),J({ownedTypes:Object.keys(o.owned).length},!0),a||S(),a&&n("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u4E34\u65F6\u4FDD\u7559\u3002\u53EF\u5728\u5E2E\u52A9\u4E2D\u5BFC\u51FA\u3002"),x.pets.dress(z,q,Y),y=!0,P=null,be("view"),I.centerView()}return{enter:Ne,returnDressed(L,z,q){x.pets.dress(L,z,q),ee()},reward:De,trackGoal:J,bounds:ee,money:Ae,keyboard:Z,frame(L){y&&(Math.floor(X/10)!==Math.floor((X+L)/10)&&!P&&Ul(o)&&(S(),de()),X+=L,O?.width&&O.height&&x.frame(X,O,L))}}}var ut=Math.PI*2;function qo(i){return typeof i=="number"?[(i>>16)/255,(i>>8&255)/255,(i&255)/255]:i}function ri(i,e,t){return i=qo(i),e=qo(e),[mt(i[0],e[0],t),mt(i[1],e[1],t),mt(i[2],e[2],t)]}function Or(i,e){return i=qo(i),[i[0]*e,i[1]*e,i[2]*e]}function Yo(i,e){let t=et(e)*(i.length-1),n=Math.min(Math.floor(t),i.length-2);return ri(i[n],i[n+1],t-n)}var _i=(...i)=>new D(...i),Bt=class{constructor(){this.p=[],this.cols=[],this.uv=[],this.tag=[],this.ind=[]}point(e,t,n,s,r,o,a){let l=qo(s);this.cols.push(l[0],l[1],l[2]),this.p.push(e,t,n),this.uv.push(r,o),this.tag.push(a)}grid(e,t,n,s=0,r=!1){let o=this.p.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/t,u=n(c,h,l,a);if(this.point(u[0],u[1],u[2],u[3],c,h,s),l<e&&a<t){let f=o+a*(e+1)+l,d=f+e+1;r?this.ind.push(f,d,f+1,f+1,d,d+1):this.ind.push(f,f+1,d,f+1,d+1,d)}}}oval(e,t,n,s,r,o,a,l=0,c=12,h=8){this.grid(c,h,(u,f)=>{let d=u*ut,g=(f-.5)*Math.PI,_=Math.cos(g);return[e+Math.cos(d)*s*_,t+Math.sin(g)*r,n-Math.sin(d)*o*_,typeof a=="function"?a(u,f):a]},l)}tube(e,t,n,s=0,r=8,o=12,a=1,l){let c=e.map(g=>_i(...g)),h=new Ci(c),u=l||_i(0,1,0),f=h.getPoint(0),d=[];for(let g=0;g<=o;g++){let _=g/o,m=h.getPoint(_),p=h.getPoint(Math.min(1,_+.003)).sub(f).normalize();f=h.getPoint(Math.max(0,_-.003)),Math.abs(u.dot(p))>.999&&(u=_i(1,0,0));let S=u.clone().cross(p).normalize();u=p.clone().cross(S).normalize();let x=_*(t.length-1),y=Math.floor(x),w=typeof t=="number"?t:mt(t[y],t[Math.min(t.length-1,y+1)],x-y);d.push([m,S.multiplyScalar(w),u.clone().multiplyScalar(w*a)])}this.grid(r,o,(g,_,m,p)=>{let[S,x,y]=d[p],w=Math.cos(ut*g),E=Math.sin(ut*g);return[S.x+x.x*w+y.x*E,S.y+x.y*w+y.y*E,S.z+x.z*w+y.z*E,typeof n=="function"?n(g,_):n]},s)}ring(e,t,n,s,r,o,a=0,l=56,c=6,h=ut,u=0){this.grid(l,c,(f,d)=>{let g=f*h+u,_=s+r*Math.cos(d*ut);return[e+_*Math.cos(g),t+_*Math.sin(g),n+r*Math.sin(d*ut),typeof o=="function"?o(f,d):o]},a)}geo(){let e=new pt;for(let[t,n,s]of[["position",this.p,3],["color",this.cols,3],["uv",this.uv,2],["kind",this.tag,1]])e.setAttribute(t,new je(n,s));return e.setIndex(this.ind),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function yl(i,e,t={},n={}){return new Pt({vertexShader:i,fragmentShader:e,vertexColors:!0,side:At,uniforms:t,...n})}function rS(){let e=new Uint8Array(262144),t=_n(427),n=Array.from({length:64},()=>[t()*.82+.09,t()*.82+.09]);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=o*ut/512,l=r*ut/512,c=o*8/512+Math.sin(l*4+Math.sin(a*3))*.17+Math.cos(a+l*6)*.064,h=r*8/512+.21*Math.cos(3*a+Math.sin(l*4))+.066*Math.cos(6*a+2*l),u=10,f=10;for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++){let m=Math.floor(c)+_,p=Math.floor(h)+g,[S,x]=n[(m+8)%8+(p+8)%8*8],y=(m+S-c)**2+(p+x-h)**2;y<u?(f=u,u=y):y<f&&(f=y)}let d=Math.sqrt(f)-Math.sqrt(u);e[o+512*r]=Math.floor(255*(.7*Math.exp(-20*d)+.3*Math.exp(-5*d)))}let s=new fr(e,512,512,Co);return s.magFilter=rn,s.minFilter=Hn,s.wrapS=s.wrapT=Ti,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Ag=`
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
`,oS=`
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
}`,aS=Ag+`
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
}`;function Rg(i){let e={tm:{value:0},tile:{value:rS()},dusk:{value:0},temple:{value:0}},t=yl(oS,aS,e),n=new Pt({uniforms:e,depthWrite:!1,side:an,vertexShader:`varying vec3 d;
    void main(){
      d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:Ag+`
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
    }`}),s=new rt(new yr(158,40,24),n);return s.frustumCulled=!1,s.renderOrder=-5,i.add(s),{uniforms:e,mat:t}}function ep(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64),s=i==="bubble"?[[0,.04],[.64,.09],[.83,.36],[.9,.74],[.94,.08],[1,0]]:[[0,1],[.14,.61],[.38,.25],[.67,.067],[1,0]];for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");return t.fillStyle=n,t.fillRect(0,0,128,128),i==="bubble"&&(t.lineWidth=7,t.lineCap="round",t.strokeStyle="white",t.beginPath(),t.arc(64,64,43,3.84,4.6),t.stroke()),new Qi(e)}var st=Math.sin,gt=Math.cos,un=Math.PI;function Lg(i,e){return tn(e)-5.88+st(e*.31+i*.54)*.32+gt(.6*i-e*.18)*.36+gt(i*.19+e*.12)*.41+Ot(5,13,Math.abs(i))*(2.85+st(i*.32+e*.58)*1.12)+Ot(18,40,Math.abs(i))*5}function lS(i){let e=new Bt;return e.grid(70,40,(t,n)=>{let s=(t-.5)*64,r=i+n*30,o=Ot(4,13,Math.abs(s)+1.56*gt(s*1.3+r*.78)),a=ri(5160139,11725016,.5+.5*st(s*.52+r*.25));return a=ri(a,1666965,o*.86),[Rt(r)+s,Lg(s,r),-r,a]}),e.geo()}function tp(i,e,t,n,s,r,o,a,l=1328234,c=9,h=6){let u=a()*133,f=a()-.5;i.grid(c,h,(d,g,_,m)=>{let p=ut*d+m%2*.22,S=(g-.5)*un,x=Math.pow(Math.max(.001,gt(S)),.49)*(1+.1*st(3*p+g*6+u)+.058*gt(5*p+m*.66+u)),y=Math.sign(S)*Math.abs(st(S))**.72+.12*f*gt(p)+.043*gt(p*4+u),w=ri(l,3181983,Ot(.6,1,g)*.87);return w=Or(w,(.68+.32*g)*(.91+.09*st(p*3+u))),[e+s*x*gt(p),t+r*y,n-o*x*st(p),w]},1)}function np(i,e,t,n,s,r,o){let a=(e()-.5)*1.1,l=e()*5;for(let c=0;c<7;c++){let h=c*2.41,u=gt(h),f=st(h),d=r*(.41+.63*e()),g=.16+.4*e();i.grid(2,7,(_,m)=>{let p=(_-.5)*st(un*m**.68)**.72*d*.216,S=m*g*d+st(m*7+l+c)*d*.08*m+a*m;return[t+u*S+p*f,n+m*d,s+f*S-u*p+.19*Math.abs(p),Or(ri(407129,o,m**.66),_===.5?1.15:.91)]},2)}}function su(i,e,t,n,s,r,o,a=3){let l=e()*un,c=gt(l),h=st(l);function u(f,d,g,_,m){let p=Math.sin(d)*g,S=Math.cos(d)*g,x=[f[0]+p*c+(e()-.5)*g*.27,f[1]+S,f[2]+h*p+(e()-.5)*g*.48],y=[mt(f[0],x[0],.55)+.1*g,f[1]+S*.44-.01,mt(f[2],x[2],.51)],w=ri(o,16769967,m===0?.52:m===1?.16:0);i.tube([f,y,x],[_*1.05,_*.87,_*(m===0?.33:.76)],(E,M)=>Or(ri(o,w,M),1.03-m*.082),3,5,2),m?(u(x,d*.55+.21+e()*.69,g*(.63+e()*.26),_*.66,m-1),u(x,d*.5-.22-e()*.66,g*(.61+e()*.28),_*.71,m-1),m===2&&u(y,d-.77,g*.8,_*.52,m-1)):i.oval(...x,_*.51,_*.52,_*.51,w,3,5,3)}for(let f=0;f<3;f++)u([t,n,s],(f-1)*.89,r*.45*(e()*.26+.72),r*.037,a)}function ip(i,e,t,n,s,r,o){let a=o()*6;i.grid(17,4,(l,c)=>{let h=l*ut,u=s*c*(1+.12*st(a+h*5)+.09*st(h*4-a)),f=s*(c**3*.16+.05*st(h*5+a)*c+.075*gt(h*2+a)*c);return[e+u*gt(h),t+f,n-u*st(h)*.81,ri(Or(r,.55+c*.65),16768688,Ot(.8,1,c)*.65)]},3)}function cS(i,e,t,n,s,r){for(let o=0;o<5;o++){let a=o*2.39,l=e+.46*s*gt(a),c=n+.4*s*st(a),h=(.12+r()*.11)*s,u=(r()*.71+.43)*s,f=[[.48,-.13],[.85,.56],[1.04,1],[.74,.99],[.56,.4]];i.grid(9,4,(d,g,_,m)=>{let[p,S]=f[m];return[l+gt(a)*S*.15*s+h*p*gt(ut*d),t+u*S,c+st(a)*S*.14*s-h*p*st(ut*d),[10036561,16609868,16759892,16777108,7741779][m]]},3)}}function hS(i){let e=_n(i+817),t=new Bt,n=[16726893,16736334,16738640,16728222,12730355,16068201,16746034,16757795][i%8];tp(t,0,-1.1,0,2.4,1.8,3.13,e,1460344);for(let s=0;s<5;s++){let r=e()*3.2-1.6,o=-2.34+s*1.18,a=e()*.62-.41;tp(t,r,a-.71,o,.75+e(),1.16,.88+e(),e),s%2===0?np(t,e,r,a+.14,o,1.6+e()*1.83,i%2?2419644:835010):s===1?cS(t,r,a+.29,o,1.15,e):su(t,e,r,a+.14,o,1.75+e()*1.53,n,2)}su(t,e,-.3,.4,.49,2.1+e()*2.1,n);for(let s=0;s<8;s++){let r=s%2===0?1:-1;ip(t,r*(.97+e()*.94),-.2+e()*.58,(e()-.5)*4.36,.44+e()*.96,s%3?n:16747845,e)}for(let s=0;s<4;s++)np(t,e,(s-1.5)*1.39,-.17,2.03,1.54+e()*1.93,s%2?9891169:1952411);return t.geo()}function uS(i){let e=_n(i+8130),t=new Bt;for(let n=0;n<7;n++){let s=(e()-.5)*6.3,r=(e()-.5)*11,o=2.4+e()*5.2;tp(t,s,o*.22-3,r,2.35+e()*2.73,o,3.3+e()*2.36,e,866658),n%2===0&&su(t,e,s,o*1.22-3,r,2.18,i%2?16728442:11827711,2);for(let a=0;a<3;a++)ip(t,s+(a%2?1:-1)*2.73,o*.42-1.2+a*.66,r+(e()-.5)*3.1,1.12+e()*.62,a%2?15879008:13580156,e)}return t.geo()}function ru(i,e,t,n,s,r){let o=11848124,a=[[0,1.48],[.08,1.41],[.1,1.1],[.14,1.12],[.17,.89],[.83,.86],[.86,1.06],[.87,1.21],[.9,1.14],[.944,1.48],[1,1.48]];i.grid(32,a.length-1,(l,c,h,u)=>{let[f,d]=a[u],g=ut*l;return(u===4||u===5)&&(d*=h%2?.925:1),[e+r*d*gt(g),t+f*s,n-r*d*st(g),u===7||u===2?14855512:Or(o,.65+c*.38-h%2*.087)]},1),i.oval(e,t+s,n,r*1.56,.18,r*1.56,o,1)}function Cg(i=!1){let e=new Bt,t=_n(770);for(let n of[-1,1]){ru(e,n*9.85,-8,0,11.1,1.27),ru(e,n*12,-8,-.61,9,.75);for(let s=0;s<4;s++)np(e,t,n*(9.14+t()*1.61),3,0,1.24+t()*1.58,1356179);su(e,t,n*10.64,2.92,.5,3.23,16732272,2);for(let s=0;s<3;s++)ip(e,n*9.61,1.64-s*.82,1.22,.76+s*.19,15952994,t);e.oval(n*9.85,.39,1.16,.36,1.17,.31,5373941,6,6,4)}for(let n=0;n<21;n++){let s=(n+.024)*un/21,r=(n+.976)*un/21,o=t(),a=[[0,-.86],[1,-.86],[1,.86],[.86,.96],[.15,.96],[0,.86],[0,-.86]];e.grid(4,6,(l,c,h,u)=>{let f=mt(s,r,l),[d,g]=a[u],_=8.88+d*1.9+o*.06;return[_*gt(f),2.93+_*st(f)*.78,g,u===2||u===5?15714168:Or(12836825,.85+o*.21)]},1);for(let l of[s,r])e.grid(2,1,(c,h)=>[(8.94+c*1.76)*gt(l),2.93+(8.94+c*1.76)*st(l)*.78,-.87+1.74*h,5739676],1)}e.oval(0,10.45,1.06,.84,1.18,.31,16762458,7,8,4),e.oval(0,10.45,1.31,.56,.91,.24,6422526,6,8,4);for(let n=0;n<2;n++)e.grid(64,1,(s,r)=>{let o=un*s,a=8.85+n*.51;return[a*gt(o),2.92+a*.78*st(o)+r*.08,1.01,i?16767584:7143416]},6);if(i)for(let n=0;n<3;n++)for(let s=0;s<32;s++)e.grid(1,1,(r,o)=>[(r+s-16)*.57,5.1+(n+o)*.57+.68*gt(un*(s+r)/16),.15,(s+n)%2?1192532:16770432],6);return e.geo()}function fS(){let i=new Bt,e=[[2.96,-7,480631],[2.96,-.66,1274250],[2.54,-.39,16430406],[2.41,-.24,16768913],[2.15,.05,878200],[1.77,1.21,1676445],[2.33,1.41,16758871],[2.19,1.66,16768674],[.66,2.27,940401],[.48,2.51,16172921],[0,2.7,16772004]];i.grid(8,e.length-1,(t,n,s,r)=>{let[o,a,l]=e[r],c=ut*t+ut/16;return[gt(c)*o,a,-st(c)*o,l]},7),i.ring(0,5.48,0,2.78,.139,15645290,7),i.ring(0,5.48,.03,2.39,.039,16772507,6);for(let t=0;t<12;t++){let n=t*ut/12;i.oval(2.77*gt(n),5.48+2.77*st(n),0,.155,.155,.19,16774331,6,6,4)}i.grid(8,8,(t,n)=>[Math.cos(t*ut)*Math.sin(n*un)**1.6*.89,3.46+n*4.28,-Math.sin(t*ut)*Math.sin(n*un)**1.6*.89,Yo([16741698,16760132,16772243,16770706],n)],7),i.grid(6,4,(t,n)=>[gt(t*ut)*st(n*un)*.47,4.24+n*2.73,.81-st(t*ut)*st(n*un)*.31,16580543],6);for(let t of[-1,1])ru(i,3.45*t,-7,-.38,10.77,.65),i.grid(6,4,(n,s)=>[3.45*t+gt(n*ut)*st(s*un)*.62,3.8+s*2.71,-.38-st(n*ut)*st(s*un)*.62,16764509],7);return i.geo()}function Ig(i){let e=new Bt,t=i?6541311:15827199;e.grid(42,16,(n,s)=>{let r=ut*n,o=s*un*.55,a=st(o)*(1+.044*gt(8*r));return[a*gt(r),gt(o)*.88+.071*gt(r*8)*s,a*st(r),ri(t,16768511,.27+.25*gt(r*14)+.36*Ot(.8,1,s))]},5);for(let n=0;n<10;n++){let s=n*.2*un,r=1.5+.7*gt(n*3.86);e.grid(4,13,(o,a)=>{let l=.57+.07*st(7*a);return[gt(s)*l+.11*gt(s+a*7)+(o-.5)*.113*(1-a*a),-.04-r*a,st(s)*l+.09*st(s+a*8),ri(16772607,t,a)]},5)}return e.geo()}function Pg(i){let e=new Bt,t=i?16755753:5696767;e.oval(0,0,0,.55,.206,.106,(n,s)=>ri(t,16775636,.31+.25*st(n*18)),4,10,6),e.grid(3,3,(n,s)=>[.42+.42*n-.11*st(s*un),(.035+.59*n)*(s-.5),0,t],4);for(let n of[-1,1])e.oval(-.313,.043,n*.086,.031,.034,.016,1323861,4,6,4),e.grid(3,3,(s,r)=>[.075+.24*s-.11*r,s*.32*r*n,.014,t],4);return e.geo()}function Dg(i,e){let t=_n(2129),n=[],s=[],r=[];function o(p,S,x,y,w=1,E=1,M=1,T=0){let v=new rt(p,e);return v.position.set(Rt(S)+x,tn(S)+y,-S),v.scale.set(E*w,M*w,w),v.rotation.y=T,v.visible=!1,i.add(v),n.push([v,S]),v}let a=Array.from({length:8},(p,S)=>hS(S)),l=Array.from({length:5},(p,S)=>uS(S)),c=Cg(),h=[Ig(0),Ig(1)],u=[Pg(0),Pg(1)],f=new Bt;ru(f,0,-7,0,16,1.18);let d=f.geo();for(let p=-30;p<rd+150;p+=30){o(lS(p),p+15,0,0).position.set(0,0,0);for(let x of[-1,1]){let y=t()*.58+.72,w=o(l[Math.floor(t()*5)],p+10,(23+t()*3)*x,-3,1.39,y,1.1+t()*1.35,t()*.9);o(l[Math.floor(t()*5)],p+23,(33+t()*5)*x,-5,2.23,.79,1+t()*1.77);for(let E=0;E<4;E++){let M=p+7.5*E+t()*2.6,T=x*(10.38+t()*2.26),v=Math.max(-4.7,Lg(T,M)-tn(M))+t()*.64;o(a[Math.floor(t()*8)],M,T,v,1+t()*.43,.96,.91+t()*.48,t()*1.4-.7)}if(p>1160||t()<.27){let E=o(d,p+16,x*(11.6+t()*6),-t()*5+.73,1,1,.7+t()*.95);E.rotation.z=(t()-.5)*.34}if(p>520&&p<1210||p>1950&&p<2850||t()<.072)for(let E=0;E<3;E++){let M=p+t()*25,T=(10.74+t()*4.7)*x,v=t()*8+2.1,b=o(h[E%2],M,T,v,.7+t()*1.84);r.push([b,b.position.y,M])}}if(t()<.84){let x=p+19,y=t()>.5?1:-1,w=new dr(u[t()>.5?1:0],e,14),E=new Tt;for(let M=0;M<w.count;M++)E.position.set(t()*5,t()*3,t()*4),E.scale.setScalar(.41+t()*.51),E.updateMatrix(),w.setMatrixAt(M,E.matrix);w.rotation.y=y>0?0:un,w.position.set(Rt(x)+9*y,tn(x)+t()*6+1.4,-x),i.add(w),s.push([w,x,y])}}for(let p=69;p<rd;p+=265)o(c,p,0,0,1,1,1,-Math.atan((Rt(p+2)-Rt(p-2))/4));let g=fS();for(let p of[1219,1389,1598,1765,2240,2520,2860,3120,3360,3540])for(let S of[-1,1]){let x=-Math.atan((Rt(p+4)-Rt(p-4))*.125);o(g,p,S*15.5,0,1.13,1,1.2,x-S*.57)}let _=new rt(Cg(!0),e);_.position.set(Rt(Pn),tn(Pn),-Pn),_.visible=!1,i.add(_);let m=Pn;return function(S,x,y=Pn){y!==m&&(m=y,_.position.set(Rt(y),tn(y),-y)),_.visible=y>S-32&&y<S+129;for(let[w,E]of n)w.visible=E>S-32&&E<S+129;for(let[w,E,M]of r)w.visible&&(w.position.y=E+.73*st(x*1.26+M));for(let[w,E,M]of s)w.visible=E>S-15&&E<S+112,w.visible&&(w.position.x=Rt(E)+(14-(x*2.2+E*.31)%28)*M)}}var ds=Math.PI,Ke=Math.sin,Wt=Math.cos;function Ng(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,256);for(let[n,s]of[[0,0],[.36,.035],[.55,.15],[.63,.38],[.66,.85],[.682,.91],[.704,.48],[.76,.18],[.9,.014],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,512,512),new Qi(i)}function dS(i,e,t){let n=new Bt,s=16759864,r=3735538;n.ring(0,0,0,2.11,.072,14417914,6,72),n.ring(0,0,0,2.25,.049,r,6,72);for(let T=0;T<8;T++){let v=T*ut/8;n.ring(0,0,0,2.31,.07,T%2?3788778:s,7,12,6,.48,v-.24),n.ring(0,0,0,1.98,.021,r,6,12,6,.35,v+.24);let b=Wt(v)*2.25,C=Ke(v)*2.25;n.grid(4,4,(P,B)=>{let U=.23*Ke(B*ds)*Wt(P*ut),F=.39*(B*2-1);return[b+F*Wt(v)-U*Ke(v),C+F*Ke(v)+U*Wt(v),.08+.21*Ke(P*ut)*Ke(B*ds),T%2?r:s]},T%2?6:7)}let a=n.geo();n=new Bt,n.oval(0,0,0,.255,.255,.255,(T,v)=>Yo([16745768,16768583,16776878,16777202],v),9,22,14),n.ring(0,0,0,.324,.016,16768868,6,32,5);for(let T=0;T<4;T++){let v=T*ds/2;n.grid(4,2,(b,C)=>{let P=Ke(ds*C)*.046*Wt(ut*b),B=.22+C*.27;return[Wt(v)*B-P*Ke(v),Ke(v)*B+P*Wt(v),0,16774811]},6)}let l=n.geo();n=new Bt,n.oval(0,0,0,.82,.82,.82,5247029,8,24,14),n.ring(0,0,0,.806,.048,16721717,6);for(let T=0;T<27;T++){let v=1-2*(T+.5)/27,b=Math.sqrt(1-v*v),C=T*2.399,P=_i(b*Wt(C),v,b*Ke(C));n.tube([P.clone().multiplyScalar(.72).toArray(),P.clone().multiplyScalar(1.01).toArray(),P.clone().multiplyScalar(1.38).toArray()],[.204,.137,.009],(B,U)=>Yo([9638215,16730186,16759656],U),8,7,4),n.oval(P.x*.812,P.y*.812,P.z*.812,.2,.19,.19,15148360,8,7,4)}let c=n.geo();n=new Bt;for(let T=-4;T<=4;T++){let v=T*.318;n.oval(.33*Ke(v),-.25+.35*Wt(v),0,.187,.188,.115,T%2?16735643:16761551,9,12,8),n.tube([[0,-.31,0],[.155*Ke(v),-.25+.16*Wt(v),0],[.33*Ke(v),-.25+.35*Wt(v),0]],[.046,.094,.139],T%2?16739753:16767206,9,9,6)}n.oval(0,-.283,.08,.136,.118,.118,16775648,9);let h=n.geo();n=new Bt;for(let T=-1;T<=1;T++){let v=T*1.15;n.tube([[-1.35,0,v+.55],[0,.12,v-.55],[1.35,0,v+.55]],[.14,.22,.14],T===0?16770168:4127999,7,10,5)}let u=n.geo();n=new Bt,n.oval(0,.25,0,1.28,.66,1.28,(T,v)=>Yo([8146431,16740039,16765428,16777215],v),9,20,12),n.ring(0,-.05,0,1.15,.1,16757740,6,32,5);for(let T=0;T<6;T++){let v=T*ut/6;n.tube([[Wt(v)*.65,-.08,Ke(v)*.65],[Wt(v)*.52,-.78,Ke(v)*.52],[Wt(v)*.72,-1.45,Ke(v)*.72]],[.1,.07,.02],10221823,6,8,4)}let f=n.geo();n=new Bt,n.ring(0,0,0,1.68,.14,8141549,6,36,6),n.ring(0,0,.15,1.12,.12,12616956,6,28,6),n.ring(0,0,.3,.54,.1,3718648,6,20,5);let d=n.geo(),g={shell:[h,t,16728734,2.77],pearl:[l,t,16760119,2.07],mine:[c,t,16718118,4.4],ring:[a,Ng(),1243886,6.43],pad:[u,t,4127999,5.2],jelly:[f,t,16743136,5.4],vortex:[d,Ng(),10181887,5.8]},_={shell:[],pearl:[],mine:[],ring:[],pad:[],jelly:[],vortex:[]},m={shell:0,pearl:0,mine:0,ring:0,pad:0,jelly:0,vortex:0},p=new Ii(1,1),S=new Bt;for(let T=0;T<4;T++){let v=T*ut/4;S.ring(0,0,0,Wh,.038,16765792,6,16,5,1.05,v-.525)}let x=S.geo(),y=new rt(new Ba(.145),new Kt({color:16777215,depthWrite:!1})),w=new Ji(new Ri({map:t,opacity:.88,depthWrite:!1,blending:di}));w.scale.setScalar(.92),y.add(w),i.add(y);let E=e.clone();E.uniforms={...e.uniforms,fade:{value:0}},E.transparent=!0,E.depthWrite=!1,E.fragmentShader=`uniform float fade;
`+e.fragmentShader.replace("vec4(c,1.)","vec4(c,fade)");function M(T){let[v,b,C,P]=g[T],B=new rt(v,e),U={map:b,color:C,depthWrite:!1,transparent:!0,blending:di},F=T==="ring"||T==="vortex"?new rt(p,new Kt({...U,side:At})):new Ji(new Ri(U));if(T==="ring"){let X=new rt(x,new Kt({color:16768882,transparent:!0,depthWrite:!1,side:At}));X.position.z=.04,B.add(X)}i.add(B,F),F.scale.set(P,P,1);let O={body:B,halo:F};return _[T].push(O),O}return function(v,b,C,P){let{x:B,y:U,taken:F,course:O,cursor:X}=P,V=O.items;y.visible=!1,m.shell=m.pearl=m.mine=m.ring=m.pad=m.jelly=m.vortex=0;let te=X;for(;te>0&&V[te-1].d>v-7.4;)te--;for(let ae=te;C&&ae<V.length;ae++){let J=V[ae],Ae=J.d-v;if(Ae>=112)break;let Le=J.kind==="ring"&&ae<X;if(ae<X&&!Le)continue;let{body:Oe,halo:De}=_[J.kind][m[J.kind]++]??M(J.kind);Oe.visible=De.visible=!0;let ee=dd(J,P.time);Oe.position.set(Rt(J.d)+ee,tn(J.d)+J.y,-J.d),De.position.copy(Oe.position),De.position.z+=J.kind==="pearl"?.21:.06;let re=(1-Ot(37,83,Ae))*Ot(-.75,.8,Ae);if(J.kind==="pearl")Oe.position.y=De.position.y=tn(J.d)+J.y+.07*Ke(b*2.2+J.d),De.material.opacity=re*(.93+.08*Ke(b*6+J.d)),Oe.rotation.z=b*.64;else if(J.kind==="shell")Oe.rotation.y=.42*Ke(b*2.4),Oe.rotation.z=.14*Ke(b*2.9),De.material.opacity=re*(.89+.1*Ke(b*3));else if(J.kind==="mine")Oe.rotation.set(.4*b,.8*b,-.34*b),De.material.opacity=re*(.71+.18*Ke(b*4.8));else if(J.kind==="pad")Oe.rotation.set(0,0,0),Oe.scale.setScalar(1+.06*Ke(b*7+J.d)),De.material.opacity=re*(.78+.2*Ke(b*8+J.d));else if(J.kind==="jelly"){let de=1+.1*Ke(b*4.2+J.d);Oe.position.y=De.position.y=tn(J.d)+J.y+.18*Ke(b*3+J.d),Oe.scale.set(de,1/Math.sqrt(de),de),Oe.rotation.set(0,b*.5,0),De.material.opacity=re*(.85+.14*Ke(b*5))}else if(J.kind==="vortex")Oe.rotation.set(0,0,-b*3.4),De.rotation.z=b*2.2,De.material.opacity=re*(.84+.15*Ke(b*6));else{Oe.rotation.z=b*.33,Oe.material=Le?E:e;let de=Oe.children[0];de.visible=O.timed&&!Le&&Ae<60;let Re=F.has(J)?1:0;if(Le){let be=et((.4-Ae)/7.8);E.uniforms.fade.value=(1-be)**2*.82,Oe.scale.setScalar(1+be*.4*Re),De.scale.setScalar(6.43*(1+be*.4*Re)),De.material.opacity=E.uniforms.fade.value*(1+Re*.63)}else{Oe.scale.setScalar(1),De.scale.setScalar(6.43);let be=Math.hypot(B-J.x,U-J.y),He=Ae<38&&be<cd,ht=He&&O.timed&&be<Wh;if(de.visible&&(de.material.opacity=(ht?1:.79)*(1-Ot(40,60,Ae)),de.material.color.set(ht?16774573:16758331),Ae<36)){let N=Math.min(1,2.52/Math.max(.01,be));y.visible=!0,y.position.set(Oe.position.x+(B-J.x)*N,Oe.position.y+(U-J.y)*N,-J.d+.2),w.material.color.set(ht?16764466:6224639),y.rotation.y=b*2.8}De.material.color.set(ht?16760900:He?5963474:1243886),De.material.opacity=re*((He?1.33:.78)+.13*Ke(b*2.1))}}}for(let ae in _)for(let J=m[ae];J<_[ae].length;J++){let Ae=_[ae][J];Ae.body.visible=Ae.halo.visible=!1}}}function pS(i,e){let t=1690,n=new pt,s=[],r=[],o=[],a=_n(323);for(let u=0;u<t;u++)s.push(a()*72-36,a()*31-12,-a()*80),r.push(.42+a()*.58,.74+a()*.26,1),o.push(.03+a()**4*.19);n.setAttribute("position",new je(s,3)),n.setAttribute("color",new je(r,3)),n.setAttribute("size",new je(o,1));let l={time:{value:0},dist:{value:0},px:{value:800},bubble:{value:e},center:{value:_i(0,0,0)}},c=yl(`attribute float size;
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
    }`,l,{transparent:!0,depthWrite:!1,blending:di}),h=new $i(n,c);return h.frustumCulled=!1,i.add(h),(u,f,d)=>{l.time.value=f,l.dist.value=u,l.px.value=d,l.center.value.set(Rt(u),tn(u),-u)}}function mS(i,e,t){let n=_n(2794),s=new Ri({map:e,transparent:!0,depthWrite:!1,blending:di}),r=Array.from({length:155},()=>{let g=new Ji(s.clone());return g.visible=!1,i.add(g),g}),o=0,a=0;function l(g,_,m,p,S,x,y,w=!1){let E=r[o++%r.length];E.visible=!0,E.position.set(g,_,m),E.material.color.set(p),E.material.map=w?t:e,E.userData={size:S,life:x,start:x,x:(n()-.5)*y*2,y:(n()-.43)*y*2,z:(n()-.5)*y}}function c(g,_){if(!g)return;let m=g.kind==="shell"?16749773:g.kind==="pearl"?16764741:_?16768853:g.kind==="ring"?4128767:16729122;for(let p=0;p<(g.kind==="pearl"?22:36);p++){let S=ut*p/36,x=g.kind==="ring"?1.86:0;l(Rt(g.d)+g.x+x*Wt(S),tn(g.d)+g.y+x*Ke(S),-g.d,m,.26+n()*.43,.31+n()*.33,4.6)}}let h=[[],[]],u=[];for(let g=0;g<2;g++){let _=new Bt;_.grid(1,20,()=>[0,0,0,16777215]);let m=yl(`varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec2 st;uniform vec3 hue;uniform float power;
       void main(){gl_FragColor=vec4(hue,(.19+.64*power)*pow(1.-st.y,1.65)*(1.-.79*st.x));}`,{hue:{value:_i()},power:{value:0}},{transparent:!0,depthWrite:!1,blending:di}),p=new rt(_.geo(),m);p.frustumCulled=!1,i.add(p),u.push(p)}let f=-1;function d(g,_,m,p,S,x){if(!x||m.d<f){h=[[],[]];for(let w of r)w.visible=!1}f=m.d;let y=_.position.z;for(let w=0;w<2;w++){let E=u[w],M=w?1:-1,T=h[w];if(E.visible=x&&m.d>2,!x)continue;let v=_.localToWorld(_i(M*.91,-.1,.34));g>0&&(T.length>0&&T[0].distanceTo(v)<.13?T[0]=v:T.unshift(v),T.length>21&&T.pop());let b=E.geometry.attributes.position;E.material.uniforms.hue.value.fromArray(qo(m.cww>0?16767066:Bi[S].gems)),E.material.uniforms.power.value=p;for(let C=0;C<=20;C++){let P=T[Math.min(C,T.length-1)]||v;b.setXYZ(C*2,P.x,P.y,P.z),b.setXYZ(C*2+1,P.x+M*(.065+p*.18)*(1+C*.073),P.y+.012,P.z+.09)}b.needsUpdate=!0}if(x)for(a+=g*(66+p*101);a>=1;){a--;let w=n()<.5?1:-1,E=_.localToWorld(_i(w*(.65+n()*.51),-.34+n()*.58,.31+n()*1.29)),M=n()>.55;l(E.x,E.y,E.z,M?13957887:Bi[S].gems,(.057+.16*n())*(M?1:1.73),.37+n()*.16,1.14,M)}for(let w of r)if(w.visible){let E=w.userData;if(E.life-=g,E.life<0||w.position.z-y>7.1){w.visible=!1;continue}w.position.x+=E.x*g,w.position.y+=E.y*g,w.position.z+=E.z*g,w.material.opacity=.93*E.life/E.start,w.scale.setScalar(E.size*(1.05-.39*E.life/E.start))}}return{burst:c,draw:d}}var ou=class{constructor(e){this.renderer=new Fh({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ft,this.scene=new Ts,this.camera=new Vt(57,1,.12,200);let{uniforms:t,mat:n}=Rg(this.scene);this.u=t;let s=ep(),r=ep("bubble");this.reef=Dg(this.scene,n),this.objects=dS(this.scene,n,s),this.motes=pS(this.scene,r),this.fx=mS(this.scene,s,r),this.hero=new Fs,this.echo=new Fs(!0),this.rivals=fd.map(o=>{let a=new Fs,l=Us.find(c=>c.name===o.name)?.look;return a.dress(o.suit,o.top,l),a.mesh.visible=!1,this.scene.add(a.mesh),a}),this.scene.add(this.hero.mesh,this.echo.mesh),this.t=0,this.phase=0,this.spin=0,this.quality=1,this.reset(),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight;let e=Math.min(devicePixelRatio,1.72,Math.sqrt(24e5/(this.w*this.h)))*this.quality;this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.ratio=e}reset(){this.bank=0,this.pitch=0,this.pow=0,this.camx=0,this.camy=0}dress(e,t,n){this.skin=e,this.hero.dress(e,t,n),this.echo.dress(e,t,n)}render(e,t,n,s,r){let o=n==="home",a=n==="style"||o,l=n==="count",c=n==="over",h=a?9:e.d,u=a?0:e.x,f=a?0:e.y,d=Rt(h),g=tn(h),_=!a&&!l&&!c,m=this.camera;this.t+=t;let p=this.t,S=U=>1-Math.exp(-t*U);this.pow=mt(this.pow,_?e.cww>0?1.45:e.surge?1:e.jet?.65:0:0,S(5)),this.bank=mt(this.bank,_?et(e.vx/9,-1,1):0,S(9)),this.pitch=mt(this.pitch,_?et(e.vy/6,-1.15,1.15):0,S(10)),this.phase+=t*(_?4.43+e.speed*.093:2.17);let x=this.pow,y=this.bank,w=a?0:et((e.hit-1.12)/.38),E=e.length||1800,M=h/E;this.u.tm.value=p,this.u.dusk.value=Ot(.24,.36,M)*(1-Ot(.61,.7,M)),this.u.temple.value=Ot(.6,.76,M),this.reef(h,p,E),this.objects(h,p,!a,e),this.motes(h,p,this.h*this.ratio);let T=this.hero.mesh;T.position.set(d+u,g+f+.089*Ke(this.phase-.6),-h),T.rotation.order="YXZ";let v=(Rt(h+5)-Rt(h-5))*.1,b=(tn(h+5)-tn(h-5))*.1;T.rotation.set((this.pitch<0?this.pitch*.48:this.pitch*.34)+b*.32,-v*.58-y*(e.drift?.58:.28),-y*(e.drift?.88:.54)-.06*Ke(this.phase*.62),"YXZ"),a&&T.rotation.set(-.12,.12+.15*Ke(p*.51),-.22+.07*Ke(p*.72),"YXZ"),o&&T.rotation.set(-.335,-.58+.03*Ke(p*.51),-.12+.046*Ke(p*.72),"YXZ"),this.hero.pose(p,this.phase,y,x,w);let C=m.aspect,P=C<=1;if(m.clearViewOffset(),o){let U=-.52+.052*Ke(p*.43),F=3.44,O=(X,V,te)=>T.localToWorld(_i(X,V,te));m.position.copy(O(F*Ke(U),1.29,-.98-F*Wt(U))),m.fov=P?Math.max(48,2*Math.atan(.34/C)*180/ds):Math.max(33,2*Math.atan(.426/C)*180/ds),m.lookAt(O(0,.57,-.98)),m.rotateZ(-.29),m.setViewOffset(this.w,this.h,P?this.w*.065:-this.w*.075,P?this.h*.216:-this.h*.068,this.w,this.h)}else if(a&&this.fitting){this.hero.fit(p),T.rotation.set(0,0,0,"YXZ");let U=this.angle==="closer",F=this.angle==="figure",O=this.fitTurn+(U?-.044:-.214+.033*Ke(.94*p)),X=F?8.7:4.92,V=(J,Ae,Le)=>T.localToWorld(_i(J,Ae,Le)),te=U?P?1.005:.965:F?-1.15:.41,ae=U?P?Math.max(2.99,1.09/C):Math.max(1.31,1.73/C):F?P?14.7:7.05:P?Math.max(4.78,2.07/C):Math.max(2.35,2.64/C);m.position.copy(V(X*Ke(O),te+(U?.11:F?.32:.35),-X*Wt(O))),m.fov=360*Math.atan(.5*ae/X)/ds,m.lookAt(V(0,te,0)),m.setViewOffset(this.w,this.h,P?0:-.167*this.w,P?this.h*.224:(F?.032:-.024)*this.h,this.w,this.h)}else if(a){let U=this.spin+.11*Ke(p*.36);m.position.set(d-5.37*Wt(U)+1.78*Ke(U),g+4.38+.46*Ke(p*.65),-h+.79+1.78*Wt(U)+5.37*Ke(U)),m.fov=P?Math.max(48,2*Math.atan(.435/C)*180/ds):Math.max(36,2*Math.atan(.89/C)*180/ds),m.lookAt(d,g+.23,-h+1.03),m.rotateZ(.325),m.setViewOffset(this.w,this.h,P?0:-this.w*.139,P?this.h*.136:0,this.w,this.h)}else{let U=l?Ot(.08,2.94,r):0,F=P?Math.min(3,.9/C):0;this.camx=mt(this.camx,u,S(13)),this.camy=mt(this.camy,f,S(8));let O=w*.13*Ke(61*p),X=8.94+x*.35+F+U*1.6,V=et((Rt(h+15)-Rt(h-4))/19,-.5,.5);m.position.set(d-V*X*.76+this.camx*.87+U*3.22+O,g+3.45+this.camy*.72-b*2.4+U*.53+F*.28+w*.099*Wt(65*p),-h+X),m.lookAt(d+V*6.35+u*.78,g+.32+this.camy*.8+b*4.5+F*.18,-h-7.16),m.rotateZ(-y*.032+w*.015*Ke(p*50)),m.fov=56.8+x*9.5+F*2.9+U*2}m.updateProjectionMatrix(),this.fx.draw(t,T,e,x,this.skin,_);for(let U=0;U<this.rivals.length;U++){let F=this.rivals[U],O=e.rivals?.[U],X=!a&&!!O&&O.d>h-12&&O.d<h+105;if(F.mesh.visible=X,X){F.mesh.position.set(Rt(O.d)+O.x,tn(O.d)+O.y+.08*Ke(p*3+U),-O.d);let V=(Rt(O.d+5)-Rt(O.d-5))*.1,te=et(O.vx/9,-1,1);F.mesh.rotation.set(0,-V*.58-te*.3,-te*.5,"YXZ"),F.pose(p+U*1.1,this.phase+U*1.3,te,O.boost>0?1:.15,0)}}let B=this.echo.mesh;if(B.visible=!1,s&&_){let U=qh(s,0,e.time);if(U){let F=U.d-h;if(F>-3.3&&F<70){let O=Math.hypot(F,U.x-u,U.y-f),X=Ot(1.18,4.4,O)*(1-Ot(37,67,F))*Ot(-3.3,0,F);B.visible=X>.01,B.visible&&(B.position.set(Rt(U.d)+U.x,tn(U.d)+U.y,-U.d),B.rotation.y=-(Rt(U.d+5)-Rt(U.d-5))*.072,this.echo.pose(p,this.phase+.4,0,0),this.echo.uniform.opacity.value=X*.61)}}}this.renderer.render(this.scene,m)}};var au=class{constructor(e){this.on=e,this.beat=0,this.next=0}unlock(){if(this.on)try{if(!this.ac){let e=this.ac=new(window.AudioContext||window.webkitAudioContext);this.main=e.createGain(),this.main.gain.value=.48,this.main.connect(e.destination);let t=e.createDelay(),n=e.createGain();this.verb=t,t.delayTime.value=.292,n.gain.value=.22,t.connect(n),n.connect(t),n.connect(this.main);let s=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=s,o.loop=!0,this.low=e.createBiquadFilter(),this.low.type="lowpass",this.low.Q.value=1.33,this.low.frequency.value=310,this.rush=e.createGain(),this.rush.gain.value=0,o.connect(this.low),this.low.connect(this.rush),this.rush.connect(this.main),o.start()}this.ac.state!=="running"&&this.ac.resume().catch(()=>{})}catch{this.on=!1}}toggle(){this.on=!this.on,this.on&&this.unlock(),this.ac&&this.main.gain.setTargetAtTime(this.on?.48:0,this.ac.currentTime,.028)}note(e,t,n,s="sine",r=0,o=0,a=.012){if(!this.on||!this.ac)return;let l=this.ac,c=l.currentTime+r,h=l.createOscillator(),u=l.createGain();h.type=s,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,c+t),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u),u.connect(this.main),u.connect(this.verb),h.start(c),h.stop(c+t+.02)}event(e,t=0){switch(e){case"ui":this.note(660,.17,.13),this.note(990,.22,.056,"sine",.04);break;case"pearl":{let n=[659,784,880,988,1175,1319][(t-1)%6];this.note(n,.32,.17),this.note(2*n,.18,.036);break}case"tick":this.note(554,.25,.18,"triangle");break;case"go":this.note(1108,.76,.17),this.note(1661,.61,.084);break;case"perfect":case"perfectDrift":this.note(220,.58,.13,"triangle",0,880),[659,988,1319,1568].forEach((n,s)=>this.note(n,.54,.13,"sine",s*.048));break;case"timeout":[494,392,294,220].forEach((n,s)=>this.note(n,.75,.16,"sine",s*.14));break;case"urgent":this.note(440,.14,.1,"triangle",0,330);break;case"ring":case"drift":case"boost":case"shield":{let n=e==="boost";this.note(138,n?1.31:.59,.17,"triangle",0,n?830:392),[440,659,880,n?1320:990].forEach((s,r)=>this.note(s,.39,.077,"sine",r*.058));break}case"hit":this.note(137,.47,.26,"sawtooth",0,38),this.note(68,.62,.31,"sine",.035,32);break;case"empty":this.note(244,.23,.09,"sine",0,160);break;case"ready":this.note(988,.37,.126),this.note(1319,.49,.13,"sine",.097);break;case"finish":[392,493.88,587.3,784,987.77,1174.6,1568].forEach((n,s)=>this.note(n,.96,.17,"sine",s*.119));break;case"piano":{let n=[[523.25,659.25,783.99,1046.5,987.77,783.99],[587.33,739.99,880,1174.66,987.77,880],[440,523.25,659.25,880,783.99,659.25]],s=n[Math.abs(t)%n.length];s.forEach((r,o)=>{this.note(r,.85,.13,"triangle",o*.16,0,.015),this.note(r*2,.45,.035,"sine",o*.16,0,.01)}),this.note(s[0]/2,1.4,.1,"sine",0,0,.04);break}case"harp":{let n=[[392,493.88,587.33,783.99,987.77,1174.66,1567.98],[329.63,440,523.25,659.25,880,1046.5,1318.51],[349.23,440,587.33,698.46,880,1174.66,1396.91]];n[Math.abs(t)%n.length].forEach((s,r)=>this.note(s,.95,.1,"sine",r*.075,0,.008));break}case"splash":[520,690,880,1160].forEach((n,s)=>this.note(n,.24,.095,"sine",s*.055,n*1.24,.008));break;case"chest":case"goal":[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>this.note(n,.56,.13,"triangle",s*.07));break;case"snap":this.note(1320,.07,.11,"triangle",0,420,.004),this.note(880,.09,.07,"sine",.045,1120,.005);break;case"launch":case"cww":this.note(165,1.35,.22,"sawtooth",0,988,.01),[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((n,s)=>this.note(n,.65,.13,"triangle",s*.042));break;case"double":case"pad":this.note(220,.52,.16,"triangle",0,784,.008),[587.33,880,1174.66].forEach((n,s)=>this.note(n,.36,.11,"sine",s*.045));break;case"jump":this.note(280,.48,.17,"sine",0,1180,.008),this.note(560,.38,.09,"triangle",.06,1480,.01);break;case"vortex":this.note(210,.55,.2,"sawtooth",0,72,.015),this.note(140,.6,.18,"sine",.04,58,.02);break;case"overtake":[659.25,880,1318.51].forEach((n,s)=>this.note(n,.32,.11,"triangle",s*.055));break;case"nitroReady":this.note(880,.24,.12,"triangle"),this.note(1318.51,.36,.13,"sine",.07);break}}update(e,t,n){if(!this.ac||!this.on)return;let s=this.ac.currentTime;if(this.rush.gain.setTargetAtTime(e?.089+t*.0024:0,s,.22),this.low.frequency.setTargetAtTime(245+t*t*.85,s,.21),!e||s<this.next)return;this.next=Math.max(this.next,s-.03)+.219;let r=this.beat++,o=Math.floor(r/16)%4,a=r%16,c=[[146.83,220,293.66,329.63,440,587.33],[116.54,174.61,293.66,349.23,440,523.25],[130.81,196,261.63,329.63,392,523.25],[98,146.83,246.94,293.66,392,493.88]][(o+n)%4];a%4===0&&this.note(109,.23,n===1?.06:.14,"sine",0,43),(a===0||a===10)&&(this.note(c[0]/2,2.5,.14,"triangle",0,0,.15),[1,2,3].forEach((u,f)=>this.note(c[u],2.2,.029,"sine",f*.11,0,.29)));let h=[2,-1,3,4,1,-1,3,-1,4,5,-1,3,1,2,4,-1][a];h>0&&this.note(c[h]*(n===1?2:1),.78,.053,"sine",0,0,.027)}};var jo=i=>document.getElementById(i),Ug=[["presets","\u9884\u8BBE","closer"],["face","\u8138\u578B","closer"],["features","\u4E94\u5B98","closer"],["hair","\u53D1\u578B","bust"],["body","\u8EAB\u5F62","figure"],["wear","\u7A7F\u642D","bust"]];function yn(i,e,t,n){let s=document.createElement(e);return s.className=t,n!=null&&(s.textContent=n),i.append(s),s}var lu=(i,e)=>Object.keys(i).every(t=>i[t]===e[t]);function Fg({inspect:i,preview:e}){let t=jo("lookPanel"),n=jo("undoLook"),s=jo("resetLook"),r={},o=[],a,l,c,h=null,u="eyes",f=x=>{a=x;for(let y in r)r[y].setAttribute("aria-pressed",y===x);jo("clothing").hidden=x!=="wear",t.hidden=x==="wear",i(Ug.find(y=>y[0]===x)[2]),S()};for(let[x,y]of Ug){let w=r[x]=yn(jo("lookTabs"),"button","",y);w.id="edit-"+x,w.onclick=()=>f(x)}function d(){e(l),n.disabled=o.length===0,s.disabled=lu(l,c)}function g(x,y=null){let w={...l,...x};lu(w,l)||((!y||y!==h)&&(o.push(l),o.length>48&&o.shift()),h=y,l=w,d(),y||S())}n.onclick=()=>{o.length&&(l=o.pop(),d(),S())},s.onclick=()=>g(c);function _(x,y){let w=yn(t,"div","group-title");yn(w,"h3","",x),y&&yn(w,"small","",y)}function m(x,y,w="traitNames",E=0){let M=yn(t,"div","studioRow "+w);M.style.setProperty("--count",y.length),y.forEach((T,v)=>{let b=v+E,C=Array.isArray(T)?T[0]:T,P=x==="preset"?lu(Us[v].look,l):l[x]===b,B=yn(M,"button","");if(B.id=x+"-"+b,B.title=C,B.setAttribute("aria-label",C),B.setAttribute("aria-pressed",P),w==="palette"){let U=yn(B,"i","tone");v?U.style.background=T[1]:B.classList.add("natural")}else{if(w==="cards"||w==="portraits"){let U=yn(B,"i","headshot");U.style.backgroundPosition=v%3*50+"% "+(v>2?"100%":"0%"),U.setAttribute("aria-hidden","true")}yn(B,"span","",C)}B.onclick=()=>g(x==="preset"?Us[v].look:{[x]:b})})}function p(...x){let y=yn(t,"div","scales");for(let w of x){let E=yn(y,"label","");yn(E,"span","",Zh[w]);let M=yn(E,"input","");M.type="range",M.id="adjust-"+w,M.min=-100,M.max=100,M.step=1,M.value=l[w],M.setAttribute("aria-label",Zh[w]);let T=yn(E,"output","");T.htmlFor=M.id;let v=()=>{T.textContent=(l[w]>0?"+":"")+l[w],M.style.setProperty("--fill",(l[w]+100)/2+"%")};v(),M.oninput=()=>{g({[w]:M.valueAsNumber},M),v()},M.onchange=M.onblur=()=>{h=null}}}function S(){if(h=null,t.replaceChildren(),jo("lookShelf").scrollTop=0,a==="presets"){let x=Us.find(y=>lu(y.look,l));_("\u9009\u62E9\u9020\u578B",x?"\u5F53\u524D \xB7 "+x.name:"\u5F53\u524D \xB7 \u81EA\u5B9A\u4E49"),m("preset",Us.map(y=>y.name),"cards")}else if(a==="face")_("\u8138\u578B\u8F6E\u5ED3",pl[l.face]),m("face",pl,"portraits"),p("width","chin");else if(a==="features"){let x=yn(t,"div","featureTabs");for(let[y,w]of[["eyes","\u773C\u775B"],["brows","\u7709\u6BDB"],["lips","\u9F3B\u5507"]]){let E=yn(x,"button","",w);E.id="tune-"+y,E.setAttribute("aria-pressed",y===u),E.onclick=()=>{u=y,S()}}u==="eyes"?(_("\u773C\u5986\u4E0E\u8679\u819C"),m("eyeStyle",["\u968F\u8138\u578B",...Wd]),_("\u77B3\u8272",Vo[l.irisColor][0]),m("irisColor",Vo,"palette"),p("eyes","gap","tilt")):u==="brows"?(_("\u7709\u5F62"),m("browStyle",["\u968F\u8138\u578B",...Xd]),p("brows")):(_("\u9F3B\u5B50\u4E0E\u5634\u5507"),p("nose","mouth","smile"))}else a==="hair"?(_("\u53D1\u578B",Kh[l.hair]),m("hair",Kh,"portraits"),_("\u53D1\u8272",zo[l.hairColor][0]),m("hairColor",zo,"palette"),p("length")):a==="body"&&(_("\u8EAB\u5F62\u6BD4\u4F8B","\u4EC5\u6539\u53D8\u5916\u89C2"),p("shoulder","waist","tail","fin"))}return{open(x,y,w,E){c=l={...us(x),top:y,suit:w},o.length=0,u="eyes",d(),f(E)},get look(){return us(l)},get wearing(){return a==="wear"},clothing(x,y){g({top:x,suit:y})}}}var Be=i=>document.getElementById(i),Xe=(i,e)=>{let t=Be(i);t.textContent!==String(e)&&(t.textContent=e)},rp=matchMedia("(pointer:coarse)").matches,Hs=(i,e)=>{try{return localStorage.setItem("tiderush.1."+i,JSON.stringify(e)),!0}catch{return!1}},Ws=(i,e=null)=>{try{return JSON.parse(localStorage.getItem("tiderush.1."+i))??e}catch{return e}};function Ko(i,e=Pn){let t=Ws(i);return!Number.isFinite(t?.time)||t.time<=0||!Array.isArray(t.samples)||t.samples.length!==1+e/3||!t.samples.every((n,s)=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&(s===0?n[0]===0:n[0]>t.samples[s-1][0]))?null:t}var zg=Hi(),gu=Km(zg,!0),sp={bay:Bo,trench:ul,temple:fl,daily:gu,classic:Xh,challenge:jm},cu=[Bo,ul,fl,gu];function gS(){let i=Ko("dailyBestGP",gu.length);return i&&i.day===zg?i:null}var Vg={bay:Ko("best_bay",Bo.length),trench:Ko("best_trench",ul.length),temple:Ko("best_temple",fl.length),daily:gS(),classic:Ko("best",Pn),challenge:Ko("timedBest",Pn)},Bs=Ws("farthest",0);(!Number.isInteger(Bs)||Bs<0||Bs>=Pn)&&(Bs=0);var fn,Br,ks=rg(Ws("look")),Wn=Ws("suit",0);(!Number.isInteger(Wn)||!Bi[Wn])&&(Wn=0);var oi=Ws("top",0);(!Number.isInteger(oi)||!Ur[oi])&&(oi=0);var zs=Wn,Vs=oi,Hg="bust",kr=Ws("echo",!0),Xt=new au(Ws("sound",!0)),Zo=new Set,ke="home",hp="live",Sl="home",Jo="home",ft=null,Og=!1,zi=0,Tl=0,Ml=0,uu=0,du=0,xu=0,_u=0,vi=null,$o=!1,yi=null,fu=0,pu=0,vl=0,he,op=0,ki=0;function Gg(){let i=he.course.timed&&!he.course.daily&&!fn&&Bs>0;Be("record").style.display=fn||i?"flex":"none",Xe("bestKind",i?"\u6700\u8FDC\u8DDD\u79BB":he.course.daily?"\u4ECA\u65E5\u6700\u4F73":"\u8D5B\u9053\u6700\u4F73"),Xe("bestLabel",i?Bs+" m":fn?hs(fn.time)+(fn.grade?" \xB7 "+fn.grade+"\u7EA7":""):"")}function zr(i,e=!0){let t=i.timed,n=!!i.daily,s=i.id||(n?"daily":t?"challenge":"bay");he=new Hh(yS,i),Br=s,fn=Vg[Br],document.body.dataset.course=n?"daily":t?"challenge":s;for(let r of["bay","trench","temple","daily"])Be(r)?.setAttribute("aria-pressed",String(s===r));if(Xe("route",n?"\u4ECA\u65E5 "+i.day.slice(5)+" \xB7 3,000 m \u9650\u65F6\u6392\u4F4D \xB7 \u7B2C1\u540D\u8D60 48 \u73CD\u73E0 6 \u5F69\u8D1D":i.subtitle||(t?"\u8D77\u6B65 "+od+" \u79D2 \xB7 \u7A7F\u73AF\u7EED\u65F6":"\u73CA\u745A\u56DE\u5ECA \xB7 1,800 m")),Xe("rules",n?"\u6BCF\u65E5\u6839\u636E\u65E5\u671F\u751F\u6210\u5168\u65B0 3,000 \u7C73\u7ACB\u4F53\u8D5B\u9053\uFF0C4 \u4EBA\u540C\u573A\u7ADE\u901F\u5E76\u542F\u7528\u5012\u8BA1\u65F6\u7EED\u65F6\u3002\u8D77\u6B65\u6309\u7A7A\u683C\u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF0C\u5C0F\u55B7\u671F\u95F4\u653E\u6C2E\u6C14\u89E6\u53D1 CWW \u8D85\u55B7\u3002":"4 \u4F4D\u4EBA\u9C7C\u540C\u573A\u7ADE\u901F\uFF0C\u5168\u7A0B 2,400\u20133,600 \u7C73\u3002\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u53EF\u98DE\u8DC3\u9AD8\u7A7A\u8FD1\u9053\uFF0C\u53CC\u69FD\u6C2E\u6C14\u914D\u5C0F\u55B7\u89E6\u53D1 CWW \u8D85\u55B7\uFF0C\u51B2\u523A\u53EF\u51FB\u788E\u6D77\u80C6\u4E0E\u6F29\u6DA1\u3002"),Gg(),e&&(Hs("track",s),["#bay","#trench","#temple","#daily","#challenge","#classic"].includes(location.hash)))try{history.replaceState(null,"","#"+s)}catch{}}function Wg(){let i=location.hash.slice(1);if(sp[i])return sp[i];let e=Ws("track");return sp[e]||Bo}window.addEventListener("hashchange",()=>{ke==="home"&&location.hash==="#haven"?Al():ke==="home"&&location.hash==="#studio"?Il():ke==="home"&&zr(Wg(),!1)});var El=Be("spray"),kt=El.getContext("2d");function Xg(){clearTimeout(pu),pu=0,Be("warning").hidden=!0}function Gs(i){let e=Be("warning");e.hidden=!1,e.textContent=i,clearTimeout(pu),pu=setTimeout(()=>{e.hidden=!0},ke==="haven"?1900:5e3)}var ps=Eg({exit:()=>nn("home"),go:Rl,closet:Il,clearWarning:Xg,tip:Gs,ui:(i,e)=>Xt.event(i,e)});function Al(){if(yu()){nn("haven");try{ps.enter(ft,Wn,oi,ks)}catch(i){console.error(i),nn("home"),Gs("\u65E0\u6CD5\u6253\u5F00\u5BB6\u56ED\uFF0C\u8BF7\u5237\u65B0\u518D\u8BD5\u3002")}}}var up=!1;Be("homeEntry").disabled=Be("start").disabled=Be("closet").disabled=!0;ug(i=>Xe("loadLabel",i>=100?"\u51C6\u5907\u4E2D\u2026":"\u52A0\u8F7D "+i+"%")).then(()=>{Xe("loadLabel","\u5F00\u59CB\u7ADE\u901F"),up=!0,Be("homeEntry").disabled=Be("start").disabled=Be("closet").disabled=!1,yu()&&location.hash==="#haven"?Al():location.hash==="#studio"&&Il()}).catch(i=>{console.error(i),Gs("\u672A\u80FD\u52A0\u8F7D\u4EBA\u9C7C\u6A21\u578B\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"),Xe("loadLabel","\u91CD\u65B0\u52A0\u8F7D"),Be("start").disabled=!1});function yu(){if(!up)return!1;if(ft)return!0;if(!Og)try{let i=Be("ocean");return ft=new ou(i),ft.dress(Wn,oi,ks),ft.render(he,0,"home",null,0),i.addEventListener("webglcontextlost",e=>{e.preventDefault(),Cl(),Gs("\u56FE\u5F62\u6E32\u67D3\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002")}),!0}catch(i){console.error(i),Og=!0,ft=null}return Gs("\u9700\u8981 WebGL 2\u3002\u8BF7\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Chrome \u6216 Safari \u6253\u5F00\u3002"),!1}function qg(){ps.bounds(),El.width=innerWidth,El.height=innerHeight,ft&&(ft.resize(),(ke==="pause"||ke==="help"&&Jo==="pause"||ke==="over")&&ft.render(he,0,ke==="over"?ke:hp,null,zi))}function Yg(){Zo.clear(),xu=_u=0,yi=vi=null,$o=!1,Be("stick").style.display="none",Be("slideBtn").style.background=""}function nn(i){let e=ke==="count"&&i==="live";ke!==i&&Xg(),ke=i,document.body.dataset.view=i,fu=0,document.body.dataset.under=i==="help"?Jo:"",document.activeElement?.blur(),e||Yg(),i!=="live"&&i!=="home"&&kt.clearRect(0,0,El.width,El.height),Be("flash").style.opacity=0,i==="home"&&(Gg(),ps.money()),i==="over"&&jg(),(i==="pause"||i==="help")&&Xt.update(!1,0,0)}function jg(){Xe("echo",kr?"\u6700\u4F73\u5E7B\u5F71\u3000\u5F00":"\u6700\u4F73\u5E7B\u5F71\u3000\u5173"),Be("echo").setAttribute("aria-pressed",String(kr))}function Ct(i,e,t=!0){Be(i).addEventListener("click",()=>{t&&(Xt.unlock(),Xt.event("ui")),e()})}function Rl(){yu()&&(he.reset(),op=ki=0,ft.reset(),ft.phase=0,ft.dress(Wn,oi,ks),zi=3,uu=0,du=0,nn("count"),Tl=performance.now(),Xe("bonus",""),Xe("delta",""),Be("bonus").className="",cp(),fp())}function Cl(){ke!=="live"&&ke!=="count"||(hp=ke,Xe("pauseInfo",Gh[he.section]+" \xB7 "+Math.floor(he.d)+" m \xB7 "+(he.course.timed?"\u5269\u4F59 "+he.remaining.toFixed(1)+" \u79D2":hs(he.time))),nn("pause"))}function ap(){nn(hp),Tl=performance.now(),ke==="live"?(Xe("countdown",""),Xe("bonus",""),Be("bonus").className="",Be("countdown").className=""):(du=-1,fp())}function xS(i){zs=i.suit,Vs=i.top,ft.dress(zs,Vs,i);for(let[e,t]of[["skins",zs],["tops",Vs]])for(let[n,s]of[...Be(e).children].entries())s.setAttribute("aria-pressed",String(n===t));Xe("pieceInfo",Ur[Vs].desc),Xe("finInfo",Bi[zs].desc)}var vu=Fg({inspect:bu,preview:xS}),wl=["closer","bust","figure","whole"];function bu(i){Hg=i,ft.fitting=i!=="whole",ft.angle=i;for(let e of wl)Be(e).setAttribute("aria-pressed",String(e===i))}for(let i of wl)Ct(i,()=>bu(i));function lp(i,e){i?Vs=(e+Ur.length)%Ur.length:zs=(e+Bi.length)%Bi.length,vu.clothing(Vs,zs),bu(i?"bust":"whole")}function Kg(i,e,t){i.forEach((n,s)=>{let r=document.createElement("button");r.className="outfit",r.id=(t?"top":"suit")+s,r.style.setProperty("--light",n.light),r.innerHTML='<span class="sample" aria-hidden="true"></span><strong>'+n.name+'</strong><i><svg><use href="#check"/></svg></i>',Be(e).append(r),Ct(r.id,()=>lp(t,s))})}Kg(Ur,"tops",!0);Kg(Bi,"skins",!1);function Il(){yu()&&(Sl=ke,nn("style"),ft.spin=ft.fitTurn=0,ft.reset(),vu.open(ks,oi,Wn,Sl==="home"?"presets":"wear"))}function mu(i){let e=!1;if(i){Wn=zs,oi=Vs,ks=vu.look;let t=Hs("top",oi),n=Hs("suit",Wn);e=!Hs("look",{...ks,version:2})||!t||!n}ft.dress(Wn,oi,ks),nn(Sl),i&&ps.trackGoal({looksSaved:1}),Sl==="haven"&&ps.returnDressed(Wn,oi,ks),e&&Gs("\u5DF2\u7A7F\u6234\u3002\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u642D\u914D\uFF0C\u5173\u95ED\u9875\u9762\u540E\u4F1A\u91CD\u7F6E\u3002"),Sl==="over"&&ft.render(he,0,"over",null,0)}function Zg(){Jo=ke,nn("help")}function Jg(){let i=Be("volume");i.querySelector("use").setAttribute("href",Xt.on?"#soundOn":"#soundOff"),i.title=Xt.on?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3",i.setAttribute("aria-label",i.title)}function $g(){Xt.toggle(),Hs("sound",Xt.on),Jg(),Xt.event("ui")}async function _S(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Gs("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u4F7F\u7528\u7A97\u53E3\u6A21\u5F0F\u3002")}}document.fullscreenEnabled||(Be("full").style.display="none");document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement,e=Be("full");e.querySelector("use").setAttribute("href",i?"#compress":"#expand"),e.title=i?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",e.setAttribute("aria-label",e.title)});Ct("homeEntry",Al);Ct("pauseBay",Al);Ct("bringHome",Al);Ct("volume",$g,!1);Ct("full",_S,!1);Ct("bay",()=>zr(Bo));Ct("trench",()=>zr(ul));Ct("temple",()=>zr(fl));Ct("daily",()=>zr(gu));Ct("start",()=>up?Rl():location.reload());Ct("pause",Cl);Ct("resume",ap);Ct("redo",Rl);Ct("retry",Rl);Ct("quit",()=>nn("home"));Ct("returnHome",()=>nn("home"));Ct("guide",Zg);Ct("helpPause",Zg);Ct("ok",()=>nn(Jo));Ct("closet",Il);Ct("change",Il);Ct("backStyle",()=>mu(!1));Ct("choose",()=>mu(!0));Ct("echo",()=>{kr=!kr,Hs("echo",kr),jg()});function Qg(){if(ke==="count"&&zi<=.45){Xt.unlock(),he.launch();return}ke==="live"&&(Xt.unlock(),he.time<=.48&&!he.launched?he.launch():he.boost())}Be("charge").addEventListener("pointerdown",i=>{i.button===0&&Qg()});Be("charge").addEventListener("click",i=>{i.detail===0&&Qg()});function $t(i,e="#fff5b0"){let t=Be("bonus");t.className="",t.offsetWidth,t.style.color=e,t.textContent=i,t.className="pop"}function Bg(){let{timed:i,daily:e,gates:t,pearls:n,name:s,stars:r}=he.course,o=he.length,a=Math.floor(he.d),l=e?"\u6BCF\u65E5\u6D77\u6F6E "+he.course.day.slice(5):s||(i?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6");Xe("raceTitle",l+" \xB7 "+o.toLocaleString()+" m");let c=he.rivals.length?he.rank:0,h=he.expired?[0,0]:wu(i,e,c,r||2),u=Zm(he);Xe("loot","\u73CD\u73E0 +"+(he.count+h[0])+"\u3000\u5F69\u8D1D +"+(he.shells+h[1])),Xe("sumPearl",he.count+"/"+n),Xe("sumRings",he.rings+"/"+t.length),Xe("sumCww",he.cwwCount+"\u6B21"),Xe("sumHits",he.hits);let f=Be("podiumBadge");f.hidden=!c,c&&(f.innerHTML='<span class="pRank">\u7B2C '+he.rank+' \u540D</span><span class="pGrade g'+u+'">'+u+" \u7EA7\u8BC4\u4EF7</span>");let d=Be("standings");if(d.hidden=!c,c){let m=[{name:"\u4F60",d:he.d,time:he.time,done:!he.expired,me:!0},...he.rivals.map(p=>({name:p.name,d:p.d,time:p.done?p.finishTime:he.time+(o-p.d)/Math.max(15,p.speed),done:p.done,me:!1}))].sort((p,S)=>S.d!==p.d?S.d-p.d:p.time-S.time);d.innerHTML=m.map((p,S)=>'<div class="stRow'+(p.me?" me":"")+'"><b>#'+(S+1)+"</b><span>"+p.name+"</span><em>"+(p.done||p.d>=o-1?hs(p.time):Math.floor(p.d)+" m")+"</em></div>").join("")}let g=!1,_=[];if(he.expired){let m=!e&&a>Bs&&!fn;m&&(Bs=a,g=!Hs("farthest",a)),Xe("complete","\u65F6\u95F4\u5230"),m&&Xe("raceTitle",l+" \xB7 \u65B0\u7684\u6700\u8FDC\u8DDD\u79BB"),Xe("total",a+" m"),Xe("improve","\u8DDD\u7EC8\u70B9\u8FD8\u5DEE "+(o-a)+" \u7C73 \xB7 \u7528\u65F6 "+hs(he.time)),Xe("recap",he.rings<a/90?"\u8DDF\u7D27\u73CD\u73E0\uFF0C\u5148\u7784\u51C6\u5916\u73AF\u7EED\u65F6":he.cwwCount===0?"\u7529\u5C3E\u6216\u538B\u8FC7\u52A0\u901F\u5E26\u540E\u7ACB\u523B\u6309 Space \u89E6\u53D1 CWW \u8D85\u55B7\uFF01":"\u6EE1\u6C2E\u6C14\u65F6\u51B2\u523A\uFF0C\u53EF\u649E\u788E\u6D77\u80C6\u4E0E\u6697\u6D41\u6F29\u6DA1")}else{let m=fn,p=!m||he.time<m.time,S=!0,x=Br==="daily"?"dailyBestGP":Br==="classic"?"best":Br==="challenge"?"timedBest":"best_"+Br;p&&(fn=Vg[Br]=e?{day:he.course.day,time:he.time,samples:he.samples,grade:u}:{time:he.time,samples:he.samples,grade:u},S=Hs(x,fn)),_=ps.trackGoal({finishes:1,dailyFinishes:e?1:0,bestPerfect:he.perfect,cleanFinishes:he.hits===0?1:0,bestPerfectDrifts:he.perfectDrifts},!0),Xe("complete",c===1?"\u593A\u51A0\u51B2\u7EBF\uFF01":p?m?e?"\u5237\u65B0\u4ECA\u65E5\u6700\u4F73":"\u5237\u65B0\u8D5B\u9053\u7EAA\u5F55":"\u9996\u6B21\u5B8C\u8D5B":"\u62B5\u8FBE\u7EC8\u70B9"),Xe("total",hs(he.time)),Xe("improve",S?m?p?"\u6BD4\u4E0A\u6B21\u7EAA\u5F55\u5FEB "+(m.time-he.time).toFixed(2)+" \u79D2":(e?"\u4ECA\u65E5\u6700\u4F73\u3000":"\u8D5B\u9053\u6700\u4F73\u3000")+hs(fn.time)+"\u3000+"+(he.time-fn.time).toFixed(2)+" \u79D2":"\u5DF2\u8BB0\u5F55\u8D5B\u9053\u6700\u4F73\u5E7B\u5F71\uFF0C\u4E0B\u6B21\u53EF\u6311\u6218\u81EA\u5DF1":"\u672C\u6B21\u8BB0\u5F55\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559"),Xe("recap",_.length?"\u8FBE\u6210\u76EE\u6807\u300C"+_[0].title+"\u300D\xB7 \u56DE\u5BB6\u53EF\u9886\u5956\u52B1":"\u5B8C\u7F8E\u7A7F\u73AF "+he.perfect+" \xB7 \u5F39\u8DF3/\u52A0\u901F\u5E26 "+(he.pads+he.jumps)+" \u6B21"+(i?" \xB7 \u5269\u4F59 "+he.remaining.toFixed(1)+"s":""))}Be("echo").hidden=!fn,nn("over"),_.length&&Xt.event("goal"),g&&Gs("\u6700\u8FDC\u8DDD\u79BB\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559")}function yS(i,e){let t=he.course.timed,n=he.rivals.length?he.rank:0;switch(Xt.event(i==="drift"&&he.gold?"perfectDrift":i,he.combo),ps.reward(i,t,!!he.course.daily,n,he.course.stars||2),e&&ft.fx.burst(e,i==="perfect"||i==="cww"||i==="jump"),i){case"shell":Xt.event("ready"),$t("\u5F69\u8D1D +1\u3000\u5DF2\u5B58\u5165\u5BB6\u56ED","#ffcada");break;case"hit":$t("\u649E\u5230\u6D77\u80C6\u3000\u51CF\u901F","#ffb8ac");break;case"vortex":$t("\u5377\u5165\u6697\u6D41\u6F29\u6DA1\u3000\u6309\u6C2E\u6C14\u53EF\u51B2\u7834","#d5b3ff");break;case"shield":$t("\u6C2E\u6C14\u7834\u969C\uFF01","#ffe680");break;case"miss":$t("\u9519\u8FC7\u5149\u73AF","#ffc0ad");break;case"pad":$t("\u6D0B\u6D41\u52A0\u901F\u5E26\uFF01","#7ef7ff"),ki=he.time+.5;break;case"jump":$t("\u6C34\u6BCD\u5F39\u8DF3 \xB7 \u9AD8\u7A7A\u8FD1\u9053\uFF01","#ffb8f2"),ki=he.time+.7;break;case"launch":$t("\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01","#ffe97d"),ki=he.time+.8;break;case"cww":$t("CWW \u6F6E\u6C50\u8D85\u55B7\uFF01","#fff08a"),ki=he.time+.9;break;case"double":$t("\u53CC\u55B7\u52A0\u901F\uFF01","#8effea"),ki=he.time+.6;break;case"overtake":he.time>=ki&&$t("\u8D85\u8F66\uFF01\u5347\u81F3\u7B2C "+he.rank+" \u540D","#9effd8");break;case"nitroReady":he.time>=ki&&$t("\u6C2E\u6C14\u5165\u69FD \xD7"+he.nitros,"#9efbff");break;case"perfect":case"ring":{let s=i==="perfect",r=s?ld:ad,o=s?"\u5B8C\u7F8E\u7A7F\u73AF":he.chain>1?"\u8FDE\u7EED\u7A7F\u73AF":"\u7A7F\u73AF\u52A0\u901F";$t(o+(he.chain>1?" \xD7"+he.chain:"")+(t?"\u3000+"+r+" \u79D2":""),s?"#ffe57b":"#a2fff5"),ki=he.time+.7;break}case"timeout":Bg();break;case"drift":he.gold?$t("\u5B8C\u7F8E\u5C0F\u55B7 \xB7 \u6309 Space \u63A5\u53CC\u55B7/CWW","#ffe57b"):$t("\u7529\u5C3E\u5C0F\u55B7","#a8fcff");break;case"ready":he.time>=ki&&$t(rp?"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u70B9\u51FB\u51B2\u523A":"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u6309\u7A7A\u683C\u51B2\u523A");break;case"empty":$t("\u7529\u5C3E\u6216\u7A7F\u73AF\u79EF\u6512\u6C2E\u6C14","#baf6ff");break;case"boost":$t("\u6F6E\u6C50\u6C2E\u6C14\uFF01","#9efcff");break;case"section":$t("0"+(he.section+1)+"\u3000"+Gh[he.section]);break;case"finish":Bg();break}}function fp(){let i=Math.ceil(Math.max(zi,0));if(du===i)return;du=i,Xt.event(i?"tick":"go");let e=Be("countdown");e.className="",e.offsetHeight,e.textContent=i||"GO!",e.className="beat"}function cp(){let i=he,e=i.length,t=i.d/e,n=Math.floor(i.energy),s=!!i.course.gp;Xe("index","0"+(1+i.section)),Xe("area",Gh[i.section]);let r=Be("rankBadge");r.hidden=!i.rivals.length,i.rivals.length&&(Xe("rankBadge","\u7B2C "+i.rank+" / "+(i.rivals.length+1)),r.dataset.rank=String(i.rank));let o=i.course.timed,a=o&&i.remaining<8;Xe("time",o?Math.max(0,Math.ceil(i.remaining*10)/10).toFixed(1)+"s":hs(i.time)),Be("time").classList.toggle("urgent",a);let l=Math.ceil(i.remaining);a&&l>0&&l<=5&&l!==op&&(Xt.event("urgent"),op=l),Xe("km",Math.round(i.speed*3.6)),Be("speed").style.width=et(i.speed/44)*100+"%",Xe("pearls",i.count),Xe("pearlMax",i.course.pearls),Xe("shellTotal",i.shells),Xe("percent",Math.floor(100*t)+"%"),Be("pointer").style.left=Be("doneLine").style.width=t*100+"%";let c=s?i.nitros>=1:i.energy===100,h=s&&c&&(i.jet>0||i.miniReady>0);Be("charge").classList.toggle("ready",c||i.surge>0||i.miniReady>0),Be("charge").classList.toggle("cww",i.cww>0||h);let u=Be("nitroPips");u.hidden=!s,s&&(u.children[0].classList.toggle("on",i.nitros>=1),u.children[1].classList.toggle("on",i.nitros>=2)),Xe("skill",i.cww>0?"CWW \u8D85\u55B7\uFF01":i.surge?"\u6C2E\u6C14\u52A0\u901F\u4E2D":h?"\u53EF\u63A5 CWW\uFF01":i.miniReady>0?"\u53CC\u55B7\u5C31\u7EEA":"\u6F6E\u6C50\u6C2E\u6C14"),Xe("energy",i.cww>0?i.cww.toFixed(1)+"s":i.surge?i.surge.toFixed(1)+"s":n+"%"),Be("fill").style.width=(i.cww>0?i.cww/2.45*100:i.surge?i.surge/3.25*100:n)+"%",Xe("fireHint",i.cww>0?"\u6781\u901F\u65E0\u654C \xB7 \u51B2\u7834\u4E00\u5207\u969C\u788D":i.surge?"\u518D\u63A5\u5C0F\u55B7/\u52A0\u901F\u5E26\u89E6\u53D1 CWW":h?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1 CWW \u8D85\u55B7\uFF01":i.miniReady>0?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1\u53CC\u55B7\uFF01":c?rp?"\u70B9\u51FB\u91CA\u653E\u6C2E\u6C14":"\u6309\u7A7A\u683C\u91CA\u653E\u6C2E\u6C14":"\u7529\u5C3E\u6216\u538B\u52A0\u901F\u5E26\u79EF\u6512\u6C2E\u6C14");let f=i.drift>=hd,d=i.gold?"\u5B8C\u7F8E\uFF01\u677E\u5F00":f?"\u677E\u5F00\u52A0\u901F":i.drift?"\u7529\u5C3E\u84C4\u529B":i.driftCooldown?"\u7529\u5C3E\u51B7\u5374\u4E2D":"\u8F6C\u5411\u65F6\u6309\u4F4F\u7529\u5C3E";if(Xe("drift",d),Xe("slideBtn",f?"\u677E\u5F00":"\u7529\u5C3E"),Be("slideBtn").classList.toggle("gold",i.gold>0),Be("drift").style.color=i.gold?"#ffe480":f?"#8dffed":"#fff",Be("driftGauge").hidden=!i.drift,i.drift){let m=i.drift<cl?i.drift/cl*65:i.gold>0?65+25*(1-i.gold/ud):100;Be("needle").style.left=m+"%",Be("driftGauge").classList.toggle("gold",i.gold>0),Xe("driftPrompt",i.gold?"\u677E\u5F00\uFF01\u5B8C\u7F8E\u7529\u5C3E":f?"\u677E\u5F00\u52A0\u901F":"\u91D1\u8272\u533A\u677E\u5F00")}let g=rp?"\u62D6\u52A8\u63A7\u5236\u65B9\u5411":"WASD \u6216\u65B9\u5411\u952E",_=ke==="count"?zi<=1.2?"GO \u77AC\u95F4\u6309\u7A7A\u683C\u6216 W \u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01":"\u51C6\u5907\u8D77\u8DD1 \xB7 "+he.course.name:o?i.d<65?g+" \xB7 \u7A7F\u73AF\u7EED\u65F6\u5E76\u8D85\u8D8A\u5BF9\u624B":i.d<145?"\u538B\u8FC7\u84DD\u91D1\u52A0\u901F\u5E26\u6216\u5F39\u8DF3\u6C34\u6BCD\u62A2\u5360\u9AD8\u7A7A\u8FD1\u9053":i.d<225?"\u5C0F\u55B7\u671F\u95F4\u6309 Space \u53EF\u89E6\u53D1 CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"":i.d<65?g+" \xB7 \u7529\u5C3E\u677E\u624B\u89E6\u53D1\u5C0F\u55B7\uFF0C\u518D\u6309 Space \u53CC\u55B7":i.d<145?"\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u51B2\u523A\u8D85\u8F66":i.d<225?"\u5C0F\u55B7/\u52A0\u901F\u5E26\u4E2D\u6309 Space \u91CA\u653E CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"";if(Xe("lesson",i.drift?"":_),fn&&kr&&i.time>1){let m=qh(fn,1,i.d),p=i.time-m.time;Xe("delta",Math.abs(p)<.005?"\u4E0E\u6700\u4F73\u5E7B\u5F71\u5E76\u5217":(p>0?"\u843D\u540E ":"\u9886\u5148 ")+Math.abs(p).toFixed(2)+" s"),Be("delta").style.color=p>0?"#ffe3aa":"#99ffed"}else Xe("delta",o?"\u7528\u65F6 "+hs(i.time):"")}var vS={w:"KeyW",a:"KeyA",s:"KeyS",d:"KeyD"},bS=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);function ex(i){return i.code?i.code:vS[i.key?.toLowerCase()]||i.key||""}function MS(i){if(i.metaKey||i.altKey||i.ctrlKey)return;if(ke==="haven"){ps.keyboard(i);return}let e=ex(i);if((e==="Space"||e==="KeyW"||e==="ArrowUp")&&ke==="count"&&zi<=.45){i.preventDefault(),i.repeat||(Xt.unlock(),he.launch());return}if(e==="Space"&&ke==="live"){i.preventDefault(),i.repeat||(Xt.unlock(),he.time<=.48&&!he.launched?he.launch():he.boost());return}let t=document.activeElement;if(!(ke==="style"&&t?.tagName==="INPUT"&&e!=="Escape"&&e!=="Enter")&&!((e==="Enter"||e==="Space")&&t?.tagName==="BUTTON"&&!(e==="Enter"&&t.closest(".tracks")))&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(e)&&i.preventDefault(),bS.has(e)&&Zo.add(e),!i.repeat)){if(Zo.add(e),ke==="home"&&(e==="ArrowLeft"||e==="ArrowRight")){let n=Math.max(0,cu.indexOf(he.course));zr(cu[(n+(e==="ArrowLeft"?cu.length-1:1))%cu.length]),document.activeElement?.blur();return}if(e==="KeyM"){$g();return}if(e==="Escape"||e==="KeyP")ke==="live"||ke==="count"?Cl():ke==="pause"?ap():ke==="help"?nn(Jo):ke==="style"?mu(!1):ke==="over"&&nn("home");else if(e==="Enter"||e==="Space")Xt.unlock(),ke==="home"||ke==="over"?Rl():ke==="pause"?ap():ke==="help"?nn(Jo):ke==="style"&&mu(!0);else if(ke==="style"){if(e==="KeyV"&&bu(wl[(wl.indexOf(Hg)+1)%wl.length]),!vu.wearing)return;(e==="ArrowUp"||e==="ArrowDown")&&lp(!0,Vs+(e==="ArrowUp"?-1:1)),(e==="ArrowLeft"||e==="ArrowRight")&&lp(!1,zs+(e==="ArrowLeft"?-1:1))}}}function tx(i){let e=et(Math.min(innerWidth,innerHeight)*.118,42,83),{x:t,y:n,ax:s,ay:r}=Ym(vi,i.clientX,i.clientY,e);if(xu=s,_u=r,i.pointerType==="touch"){let o=Be("stick");Object.assign(o.style,{display:"block",left:vi.x+"px",top:vi.y+"px"}),o.firstElementChild.style.transform="translate("+t*30+"px,"+n*30+"px)"}}window.addEventListener("pointerdown",i=>{i.target.closest("button,.outfits")||i.button!==0||(ke==="style"&&(yi={id:i.pointerId,x:i.clientX,spin:ft.fitting?ft.fitTurn:ft.spin}),(ke==="live"||ke==="count")&&!vi&&(vi={id:i.pointerId,x:i.clientX,y:i.clientY},i.target.setPointerCapture?.(i.pointerId),tx(i)))});window.addEventListener("pointermove",i=>{yi&&yi.id===i.pointerId&&(ft.fitting?ft.fitTurn=yi.spin+(yi.x-i.clientX)*Math.PI*2/innerWidth:ft.spin=yi.spin+(yi.x-i.clientX)*6.28/innerWidth),vi&&vi.id===i.pointerId&&tx(i)});for(let i of["pointerup","pointercancel"])window.addEventListener(i,e=>{yi&&yi.id===e.pointerId&&(yi=null),vi&&vi.id===e.pointerId&&(vi=null,xu=_u=0,Be("stick").style.display="none"),e.pointerId===$o&&($o=!1,Be("slideBtn").style.background="")});Be("slideBtn").addEventListener("pointerdown",i=>{$o===!1&&(i.currentTarget.setPointerCapture(i.pointerId),$o=i.pointerId,Be("slideBtn").style.background="#078499")});document.addEventListener("keydown",MS);document.addEventListener("keyup",i=>Zo.delete(ex(i)));window.addEventListener("resize",qg);window.addEventListener("blur",()=>{Yg(),Cl()});document.addEventListener("visibilitychange",()=>{document.hidden&&Cl(),Tl=performance.now()});var bl=(i,e)=>+(Zo.has(i)||Zo.has(e)),hu=_n(517),kg=Array.from({length:78},()=>[hu(),hu(),.41+1.51*hu(),hu()]);function SS(){let i=innerWidth,e=innerHeight;if(kt.clearRect(0,0,i,e),kt.globalCompositeOperation="lighter",ke==="home")for(let[t,n,s,r]of kg){let o=t*i+13*Math.sin(Ml*.72+r*31),a=(n+10+1-Ml*.022*s)%1*e,l=(.52+.38*Math.sin(12*r+Ml*s))*(t<.38||t>.7?.7:.28);kt.fillStyle="rgba(203,249,255,"+l+")",kt.beginPath(),kt.arc(o,a,s*1.12,0,6.29),kt.fill(),r<.18&&(kt.strokeStyle="rgba(255,253,197,"+l*.87+")",kt.lineWidth=1,kt.beginPath(),kt.moveTo(o-3*s,a),kt.lineTo(o+3*s,a),kt.moveTo(o,a-4*s),kt.lineTo(o,a+4*s),kt.stroke())}else if(ke==="live"){let t=ft.pow,n=et((he.hit-.83)/.66),s=t+.17*et(he.speed/19);for(let[r,o,a,l]of kg){let c=r*6.2832,h=(o+Ml*(a*.73))%1,u=Math.cos(c)*i*.59,f=Math.sin(c)*e*.67,d=.51+.63*h;kt.lineWidth=a*1.24,kt.strokeStyle="rgba(192,250,255,"+.53*Math.sin(h*3.1416)*s*l+")",kt.beginPath(),kt.moveTo(i*.5+u*d,e*.42+f*d),kt.lineTo(i*.5+u*(d+s*.22),e*.42+f*(d+s*.22)),kt.stroke()}Be("flash").style.opacity=n||t*.69,Be("flash").style.background="radial-gradient(ellipse,transparent 47%,"+(n?"#ff385fbb":Bi[Wn].light+"99")+" 100%)"}}function nx(i){let e=et((i-Tl)*.001,0,.16);if(Tl=i,Ml+=e,fu+=e,ke==="count"&&(zi-=e,zi<=0&&(zi=0,nn("live"),e=0),cp(),fp()),ke==="live"){fu>1&&Be("countdown").textContent&&Xe("countdown","");let t=et(bl("KeyD","ArrowRight")-bl("KeyA","ArrowLeft")+xu,-1,1),n=et(bl("KeyW","ArrowUp")-bl("KeyS","ArrowDown")+_u,-1,1),s=!!$o||bl("ShiftLeft","ShiftRight");for(uu+=e;uu>=1/120&&!he.done;)he.tick(1/120,t,n,s),uu-=1/120;cp(),e>.029?vl++:vl=Math.max(0,vl-1),vl>47&&ft.quality>.58&&(ft.quality*=.82,ft.resize(),vl=0)}(ke==="live"||ke==="count"||ke==="style"||ke==="home"&&ft||ke==="over"&&fu<1.8)&&ft.render(he,e,ke,kr?fn:null,zi),ke==="haven"&&ps.frame(e),Xt.update(ke==="live",he.speed,he.section),(ke==="live"||ke==="home")&&SS(),requestAnimationFrame(nx)}zr(Wg(),!1);nn("home");Jg();qg();requestAnimationFrame(nx);})();
