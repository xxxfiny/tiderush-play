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
(()=>{var Et=(i,e,t=9)=>e*t+i,Ui=(i,e=9)=>[i%e,Math.floor(i/e)],rc=[[0,-1],[1,0],[0,1],[-1,0]],li={ivory:"\u8D1D\u767D\u7816",cedar:"\u871C\u7CD6\u6728",rose:"\u8537\u8587\u7816",aqua:"\u6D77\u84DD\u7816",wall:"\u73CD\u73E0\u5899",window:"\u5706\u8237\u7A97",arch:"\u62F1\u95E8",rail:"\u5EAD\u9662\u680F"},Zn=["ivory","cedar","rose","aqua"],Jx=[["stool","\u6D77\u661F\u8F6F\u51F3",8,0,1,1,"\u8D77\u5C45"],["chair","\u6247\u8D1D\u6276\u6905",16,0,1,1,"\u8D77\u5C45"],["tea","\u73CD\u73E0\u8336\u684C",20,0,1,1,"\u8D77\u5C45"],["sofa","\u73CA\u745A\u7ED2\u6C99\u53D1",42,2,2,1,"\u8D77\u5C45"],["kitchen","\u73CA\u745A\u7076\u53F0",48,2,2,1,"\u8D77\u5C45"],["shelf","\u6C89\u8239\u4E66\u67B6",50,2,2,1,"\u8D77\u5C45"],["piano","\u6F6E\u97F3\u94A2\u7434",126,9,2,1,"\u8D77\u5C45"],["lamp","\u6D77\u6708\u706F",12,0,1,1,"\u5367\u5BA4"],["mirror","\u91D1\u8D1D\u7A7F\u8863\u955C",22,1,1,1,"\u5367\u5BA4"],["vanity","\u4EBA\u9C7C\u68B3\u5986\u53F0",42,2,2,1,"\u5367\u5BA4"],["wardrobe","\u6D77\u84DD\u8863\u67DC",45,3,1,1,"\u5367\u5BA4"],["bed","\u73CD\u73E0\u8D1D\u5E8A",72,4,2,2,"\u5367\u5BA4"],["canopy","\u661F\u7EB1\u5E37\u5E54\u5E8A",142,10,2,2,"\u5367\u5BA4"],["vase","\u7C89\u73CA\u745A\u74F6",10,0,1,1,"\u6446\u4EF6"],["chest","\u6C89\u8239\u5B9D\u7BB1",25,1,1,1,"\u6446\u4EF6"],["globe","\u5C0F\u4E11\u9C7C\u7F38",34,2,1,1,"\u6446\u4EF6"],["jelly","\u6C34\u6BCD\u843D\u5730\u706F",48,3,1,1,"\u6446\u4EF6"],["harp","\u6708\u7259\u7AD6\u7434",66,5,1,1,"\u6446\u4EF6"],["crown","\u6D77\u795E\u738B\u5EA7",168,12,2,2,"\u6446\u4EF6"],["kelp","\u6D77\u8349\u76C6\u683D",6,0,1,1,"\u5EAD\u9662"],["garden","\u6D77\u8475\u82B1\u5703",18,0,1,1,"\u5EAD\u9662"],["beacon","\u5EAD\u9662\u8DEF\u706F",25,1,1,1,"\u5EAD\u9662"],["pink","\u6A31\u73CA\u745A\u6811",52,3,1,1,"\u5EAD\u9662"],["swing","\u53CC\u4EBA\u79CB\u5343",68,4,2,1,"\u5EAD\u9662"],["fountain","\u73CD\u73E0\u55B7\u6CC9",118,8,2,2,"\u5EAD\u9662"]],vi=Jx.map(([i,e,t,n,s,r,o])=>({id:i,name:e,p:t,s:n,w:s,h:r,group:o})),kt=Object.fromEntries(vi.map(i=>[i.id,i])),co=["\u78A7\u6D77","\u73CA\u745A","\u661F\u591C"];function ur(){return{tiles:{},edges:[],items:[]}}function Kp(){let i=ur();for(let t=2;t<=6;t++)for(let n=2;n<=5;n++)i.tiles[Et(t,n)]=t===2||t===6||n===2||n===5?"ivory":"cedar";for(let t=2;t<=6;t++)i.edges.push({k:Et(t,2),r:0,id:t%2?"window":"wall"});for(let t=2;t<=5;t++)i.edges.push({k:Et(2,t),r:3,id:t===3?"window":t===5?"arch":"wall"});for(let t=3;t<=5;t++)i.tiles[Et(t,6)]="aqua";for(let t of[2,6])i.edges.push({k:Et(t,5),r:2,id:"rail"});i.edges.push({k:Et(6,5),r:1,id:"rail"},{k:Et(6,2),r:1,id:"window"});for(let t of[3,4])i.edges.push({k:Et(6,t),r:1,id:t===3?"wall":"window"});for(let t of[3,4,5])i.edges.push({k:Et(t,5),r:2,id:t===4?"arch":"window"});i.items=[{id:"bed",k:Et(2,2),r:0},{id:"lamp",k:Et(4,2),r:0},{id:"sofa",k:Et(5,2),r:0},{id:"mirror",k:Et(2,4),r:3},{id:"tea",k:Et(5,4),r:0},{id:"kelp",k:Et(2,5),r:0},{id:"pink",k:Et(7,4),r:3}];let e={stool:1,vase:1,kelp:1};for(let{id:t}of i.items)e[t]=(e[t]||0)+1;return{p:32,s:2,owned:e,plan:i,night:!1,roof:0,found:0,day:Tn(),version:1}}var Tn=()=>new Date().toLocaleDateString("sv-SE");function oc(i,e=Tn()){return i.day===e?!1:(i.day=e,i.found=0,!0)}function $u(i,e,t=null){let n=i.plan.items.filter(s=>s.id===e).length;if(t)for(let s of t)s&&s!==i.plan&&(n+=s.items.filter(r=>r.id===e).length);return(i.owned[e]||0)-n}function Zp(i,e){let t=kt[e];return!t||!vi.includes(t)||t.p>i.p||t.s>i.s||(i.owned[e]||0)>=81?!1:(i.p-=t.p,i.s-=t.s,i.owned[e]=(i.owned[e]||0)+1,!0)}var hr=[[5,0],[0,1],[5,0],[0,1]];function Jp(i,e){return!Number.isInteger(e)||!hr[e]||i.found&1<<e?!1:(i.found|=1<<e,i.p+=hr[e][0],i.s+=hr[e][1],!0)}var Qu=(i,e=!1,t=0,n=1)=>{let s=t===1?18:t===2?10:t===3?4:0,r=t===1?2:t===2?1:0;return e?[30+s,4+r]:t&&n>=4?[36+s,4+r]:t&&n===3?[28+s,3+r]:t?[18+s,2+r]:i?[25,3]:[10,1]};function $p(i,e,t,n=!1,s=0,r=1){if(e==="pearl")i.p++;else if(e==="shell")i.s++;else if(e==="finish"){let[o,a]=Qu(t,n,s,r);i.p+=o,i.s+=a,i.found=0}else return!1;return!0}function ho(i,e){let{w:t=1,h:n=1}=kt[i]||{};return e%2?[n,t]:[t,n]}function cr({k:i,id:e,r:t},n=9){let[s,r]=Ui(i,n),[o,a]=ho(e,t),l=[];if(!Number.isInteger(i)||i<0||s+o>n||r+a>n)return l;for(let c=0;c<o;c++)for(let h=0;h<a;h++)l.push(Et(s+c,r+h,n));return l}var ef={sofa:.527,chair:.445,stool:.58,crown:.445,bed:.593,canopy:.593,swing:.628};function Ls(i){return Object.hasOwn(ef,i)?"sit":i==="mirror"||i==="vanity"?"mirror":i==="wardrobe"?"dress":["lamp","beacon","jelly"].includes(i)?"light":i==="piano"||i==="harp"?"play":i==="kitchen"?"cook":i==="chest"?"chest":i==="fountain"||i==="globe"?"splash":""}function Qp(i,e,t=9){let n=e===void 0?Et(Math.floor(t/2),Math.floor(t/2),t):e,s=new Set(i.items.flatMap(c=>cr(c,t))),[r,o]=Ui(n,t),a=-1,l=1/0;for(let c of Object.keys(i.tiles)){let h=Number(c);if(s.has(h))continue;let[u,f]=Ui(h,t),d=(r-u)**2+(o-f)**2;d<l&&(a=h,l=d)}return a}function e0({k:i,r:e},t=9){let[n,s]=Ui(i,t),[r,o]=rc[e];return n+r<0||n+r>=t||s+o<0||s+o>=t?-1:Et(n+r,s+o,t)}function $x(i,e,t=9){return i.k===e.k&&i.r===e.r||e0(i,t)===e.k&&(i.r+2)%4===e.r}var jp=(i,e,t=9)=>i.includes(e.k)&&i.includes(e0(e,t));function tf(i,e,t=-1,n=9,s=null){let{plan:r}=i,{id:o,k:a,r:l}=e;if(typeof o!="string"||!Number.isInteger(l)||l<0||l>3||!Number.isInteger(a)||a<0||a>=n*n)return"\u8BF7\u9009\u62E9\u5730\u5757\u5185\u7684\u4F4D\u7F6E";if(Zn.includes(o))return!r.tiles[a]&&r.items.some(u=>cr(u,n).length>1&&cr(u,n).includes(a))?"\u8BF7\u5148\u79FB\u5F00\u4E0A\u65B9\u7684\u5BB6\u5177":"";if(Object.hasOwn(li,o))return r.tiles[a]?r.items.some(u=>jp(cr(u,n),e,n))?"\u8FD9\u9053\u5899\u4F1A\u7A7F\u8FC7\u5BB6\u5177":"":"\u5148\u5728\u8FD9\u91CC\u94FA\u5730\u677F";let c=kt[o];if(!c||!vi.includes(c))return"\u672A\u77E5\u5BB6\u5177";if(t>=0?r.items[t]?.id!==o:$u(i,o,s)<=0)return"\u4ED3\u5E93\u91CC\u6CA1\u6709\u8FD9\u4EF6\u5BB6\u5177";let h=cr(e,n);return h.length?c.group!=="\u5EAD\u9662"&&h.some(u=>!r.tiles[u])?"\u5BA4\u5185\u5BB6\u5177\u9700\u8981\u5B8C\u6574\u5730\u677F":h.some(u=>!!r.tiles[u]!=!!r.tiles[a])?"\u8BF7\u9009\u62E9\u540C\u4E00\u9AD8\u5EA6\u7684\u5730\u9762":r.edges.some(u=>jp(h,u,n))?"\u5BB6\u5177\u4E0D\u80FD\u7A7F\u5899":r.items.some((u,f)=>f!==t&&cr(u,n).some(d=>h.includes(d)))?"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u5BB6\u5177\u4E86":"":"\u8FD9\u91CC\u8D85\u51FA\u5730\u5757\u4E86"}function Ps(i,e,t=-1,n=9,s=null){let r=tf(i,e,t,n,s);if(r)return r;let{plan:o}=i,{k:a,id:l}=e;return Zn.includes(l)?o.tiles[a]=l:Object.hasOwn(li,l)?(o.edges=o.edges.filter(c=>!$x(c,e,n)),o.edges.push({...e})):t>=0?o.items[t]={...e}:o.items.push({...e}),""}function ac(i,e,t,n=9){let{plan:s}=i;if(e==="tiles"){if(!s.tiles[t])return"\u8FD9\u91CC\u662F\u7A7A\u5730";if(s.items.some(r=>cr(r,n).includes(t)))return"\u8BF7\u5148\u6536\u8D77\u4E0A\u65B9\u7684\u5BB6\u5177";if(s.edges.some(r=>r.k===t))return"\u8BF7\u5148\u62C6\u6389\u8FD9\u5757\u5730\u677F\u4E0A\u7684\u5899\u6216\u95E8\u7A97";delete s.tiles[t]}else if((e==="edges"||e==="items")&&s[e][t])s[e].splice(t,1);else return"\u8BF7\u70B9\u9009\u8981\u6536\u8D77\u7684\u7269\u4EF6";return""}function nf(i,e=9){let t=r=>Number.isSafeInteger(r)&&r>=0,n=r=>!!r&&typeof r=="object"&&!Array.isArray(r),s=r=>n(r)&&typeof r.id=="string"&&Object.keys(r).every(o=>["id","k","r"].includes(o));try{if(!n(i)||!n(i.owned)||!n(i.plan)||!n(i.plan.tiles)||i.version!==1||![i.p,i.s,i.found,i.roof].every(t)||i.found>15||i.roof>=co.length||typeof i.night!="boolean"||typeof i.day!="string")return!1;let r=e*e;if(!Object.entries(i.owned).every(([h,u])=>Object.hasOwn(kt,h)&&t(u)&&u<=r))return!1;let o={...i,plan:ur()},{tiles:a,edges:l,items:c}=i.plan;if(!Array.isArray(l)||!Array.isArray(c)||l.length>r*2+18||c.length>r)return!1;for(let[h,u]of Object.entries(a))if(!Zn.includes(u)||String(+h)!==h||Ps(o,{k:+h,id:u,r:0},-1,e))return!1;for(let h of l)if(!s(h)||!Object.hasOwn(li,h.id)||Zn.includes(h.id)||Ps(o,h,-1,e))return!1;if(o.plan.edges.length!==l.length)return!1;for(let h of c)if(!s(h)||!Object.hasOwn(kt,h.id)||Ps(o,h,-1,e))return!1;return!0}catch{return!1}}var X0=0,jf=1,q0=2;var Kf=1,Y0=2,ji=3,Qn=0,vn=1,Ft=2,vs=0,vr=1,Ai=2,Zf=3,Jf=4,j0=5,ks=100,K0=101,Z0=102,J0=103,$0=104,Q0=200,em=201,tm=202,nm=203,kc=204,zc=205,im=206,sm=207,rm=208,om=209,am=210,lm=211,cm=212,hm=213,um=214,hh=0,uh=1,fh=2,br=3,dh=4,ph=5,mh=6,gh=7,xh=0,fm=1,dm=2,bs=0,pm=1,mm=2,gm=3,xm=4,ym=5,_m=6,vm=7,Uf="attached",bm="detached",$f=300,kr=301,zr=302,yh=303,_h=304,wl=306,Bi=1e3,Fi=1001,Po=1002,xn=1003,vh=1004;var Vr=1005;var yn=1006,qo=1007;var ni=1008;var Ei=1009,Qf=1010,ed=1011,Yo=1012,bh=1013,qs=1014,pi=1015,jo=1016,Mh=1017,Sh=1018,Ko=1020,td=35902,nd=35899,id=1021,sd=1022,ii=1023,Lo=1026,Zo=1027,Jo=1028,wh=1029,rd=1030,Th=1031;var Ah=1033,Tl=33776,Al=33777,El=33778,Rl=33779,Eh=35840,Rh=35841,Ch=35842,Ih=35843,Ph=36196,Lh=37492,Dh=37496,Nh=37808,Uh=37809,Fh=37810,Oh=37811,Bh=37812,kh=37813,zh=37814,Vh=37815,Hh=37816,Gh=37817,Wh=37818,Xh=37819,qh=37820,Yh=37821,jh=36492,Kh=36494,Zh=36495,Jh=36283,$h=36284,Qh=36285,eu=36286,Mm=2200,Sm=2201,wm=2202,Mr=2300,Sr=2301,Bc=2302,xr=2400,yr=2401,Ha=2402,tu=2500,Tm=2501,od=0,Cl=1,$o=2,Am=3200,Em=3201;var nu=0,Rm=1,Ms="",Yt="srgb",_n="srgb-linear",Ga="linear",Ct="srgb";var gr=7680;var Ff=519,Cm=512,Im=513,Pm=514,ad=515,Lm=516,Dm=517,Nm=518,Um=519,Vc=35044;var ld="300 es",Ti=2e3,Wa=2001;var ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],t0=1234567,Ba=Math.PI/180,wr=180/Math.PI;function ui(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[t&63|128]+An[t>>8&255]+"-"+An[t>>16&255]+An[t>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function cd(i,e){return(i%e+e)%e}function Qx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function e1(i,e,t){return i!==e?(t-i)/(e-i):0}function ka(i,e,t){return(1-t)*i+t*e}function t1(i,e,t,n){return ka(i,e,1-Math.exp(-t*n))}function n1(i,e=1){return e-Math.abs(cd(i,e*2)-e)}function i1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function s1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function r1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function o1(i,e){return i+Math.random()*(e-i)}function a1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(t0=i);let e=t0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c1(i){return i*Ba}function h1(i){return i*wr}function u1(i){return(i&i-1)===0&&i!==0}function f1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function d1(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ys={DEG2RAD:Ba,RAD2DEG:wr,generateUUID:ui,clamp:ct,euclideanModulo:cd,mapLinear:Qx,inverseLerp:e1,lerp:ka,damp:t1,pingpong:n1,smoothstep:i1,smootherstep:s1,randInt:r1,randFloat:o1,randFloatSpread:a1,seededRandom:l1,degToRad:c1,radToDeg:h1,isPowerOfTwo:u1,ceilPowerOfTwo:f1,floorPowerOfTwo:d1,setQuaternionFromProperEuler:p1,normalize:Rt,denormalize:wi},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),E=Math.atan2(w,p*S);g=Math.sin(g*E)/w,a=Math.sin(a*E)/w}let _=a*S;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(n0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(n0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new N,n0=new en,rt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],S=s[1],y=s[4],_=s[7],w=s[2],E=s[5],M=s[8];return r[0]=o*x+a*S+l*w,r[3]=o*g+a*y+l*E,r[6]=o*p+a*_+l*M,r[1]=c*x+h*S+u*w,r[4]=c*g+h*y+u*E,r[7]=c*p+h*_+u*M,r[2]=f*x+d*S+m*w,r[5]=f*g+d*y+m*E,r[8]=f*p+d*_+m*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rf.makeScale(e,t)),this}rotate(e){return this.premultiply(rf.makeRotation(-e)),this}translate(e,t){return this.premultiply(rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rf=new rt;function hd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Do(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fm(){let i=Do("canvas");return i.style.display="block",i}var i0={};function No(i){i in i0||(i0[i]=!0,console.warn(i))}function Om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var s0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){let i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(s.r=Io(s.r),s.g=Io(s.g),s.b=Io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return No("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return No("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var gt=m1();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var uo,Hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{uo===void 0&&(uo=Do("canvas")),uo.width=e.width,uo.height=e.height;let s=uo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=uo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Do("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g1=0,Uo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(of(s[o].image)):r.push(of(s[o]))}else r=of(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function of(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var x1=0,af=new N,rn=class i extends ki{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Fi,s=Fi,r=yn,o=ni,a=ii,l=Ei,c=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=ui(),this.name="",this.source=new Uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bi:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bi:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=$f;rn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(p+1)/2,E=(h+f)/4,M=(u+x)/4,T=(m+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=M/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=E/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=M/r,s=T/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-m)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends ki{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new rn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Uo(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends Gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xa=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(r,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Aa),cc.subVectors(this.max,Aa),fo.subVectors(e.a,Aa),po.subVectors(e.b,Aa),mo.subVectors(e.c,Aa),Ds.subVectors(po,fo),Ns.subVectors(mo,po),fr.subVectors(fo,mo);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-fr.z,fr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,fr.z,0,-fr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-fr.y,fr.x,0];return!lf(t,fo,po,mo,cc)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,fo,po,mo,cc))?!1:(hc.crossVectors(Ds,Ns),t=[hc.x,hc.y,hc.z],lf(t,fo,po,mo,cc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rs=[new N,new N,new N,new N,new N,new N,new N,new N],bi=new N,lc=new ei,fo=new N,po=new N,mo=new N,Ds=new N,Ns=new N,fr=new N,Aa=new N,cc=new N,hc=new N,dr=new N;function lf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let a=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),l=e.dot(dr),c=t.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var y1=new ei,Ea=new N,cf=new N,Bn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(cf)),this.expandByPoint(Ea.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},os=new N,hf=new N,uc=new N,Us=new N,uf=new N,fc=new N,ff=new N,zs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,os)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=os.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(os.copy(this.origin).addScaledVector(this.direction,t),os.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hf.copy(e).add(t).multiplyScalar(.5),uc.copy(t).sub(e).normalize(),Us.copy(this.origin).sub(hf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(uc),a=Us.dot(this.direction),l=-Us.dot(uc),c=Us.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hf).addScaledVector(uc,f),d}intersectSphere(e,t){os.subVectors(e.center,this.origin);let n=os.dot(this.direction),s=os.dot(os)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,os)!==null}intersectTriangle(e,t,n,s,r){uf.subVectors(t,e),fc.subVectors(n,e),ff.crossVectors(uf,fc);let o=this.direction.dot(ff),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);let l=a*this.direction.dot(fc.crossVectors(Us,fc));if(l<0)return null;let c=a*this.direction.dot(uf.cross(Us));if(c<0||l+c>o)return null;let h=-a*Us.dot(ff);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},it=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/go.setFromMatrixColumn(e,0).length(),r=1/go.setFromMatrixColumn(e,1).length(),o=1/go.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_1,e,v1)}lookAt(e,t,n){let s=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Fs.crossVectors(n,Jn),Fs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Fs.crossVectors(n,Jn)),Fs.normalize(),dc.crossVectors(Jn,Fs),s[0]=Fs.x,s[4]=dc.x,s[8]=Jn.x,s[1]=Fs.y,s[5]=dc.y,s[9]=Jn.y,s[2]=Fs.z,s[6]=dc.z,s[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],S=n[3],y=n[7],_=n[11],w=n[15],E=s[0],M=s[4],T=s[8],v=s[12],b=s[1],A=s[5],L=s[9],B=s[13],D=s[2],O=s[6],F=s[10],X=s[14],z=s[3],Q=s[7],K=s[11],Z=s[15];return r[0]=o*E+a*b+l*D+c*z,r[4]=o*M+a*A+l*O+c*Q,r[8]=o*T+a*L+l*F+c*K,r[12]=o*v+a*B+l*X+c*Z,r[1]=h*E+u*b+f*D+d*z,r[5]=h*M+u*A+f*O+d*Q,r[9]=h*T+u*L+f*F+d*K,r[13]=h*v+u*B+f*X+d*Z,r[2]=m*E+x*b+g*D+p*z,r[6]=m*M+x*A+g*O+p*Q,r[10]=m*T+x*L+g*F+p*K,r[14]=m*v+x*B+g*X+p*Z,r[3]=S*E+y*b+_*D+w*z,r[7]=S*M+y*A+_*O+w*Q,r[11]=S*T+y*L+_*F+w*K,r[15]=S*v+y*B+_*X+w*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],S=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,E=t*S+n*y+s*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return e[0]=S*M,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*M,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*M,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*M,e[4]=y*M,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*M,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*M,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*M,e[8]=_*M,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*M,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*M,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*M,e[12]=w*M,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*M,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*M,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*M,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,S=l*c,y=l*h,_=l*u,w=n.x,E=n.y,M=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(f+p))*E,s[6]=(g+S)*E,s[7]=0,s[8]=(m+y)*M,s[9]=(g-S)*M,s[10]=(1-(f+x))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=go.set(s[0],s[1],s[2]).length(),o=go.set(s[4],s[5],s[6]).length(),a=go.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Mi.copy(this);let c=1/r,h=1/o,u=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,t.setFromRotationMatrix(Mi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Ti)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Wa)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ti,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Ti)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Wa)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},go=new N,Mi=new it,_1=new N(0,0,0),v1=new N(1,1,1),Fs=new N,dc=new N,Jn=new N,o0=new it,a0=new en,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return o0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(o0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Fo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},b1=0,l0=new N,xo=new en,as=new it,pc=new N,Ra=new N,M1=new N,S1=new en,c0=new N(1,0,0),h0=new N(0,1,0),u0=new N(0,0,1),f0={type:"added"},w1={type:"removed"},yo={type:"childadded",child:null},df={type:"childremoved",child:null},Ut=class i extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new kn,n=new en,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new it},normalMatrix:{value:new rt}}),this.matrix=new it,this.matrixWorld=new it,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(h0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,t){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(h0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(Ra,pc,this.up):as.lookAt(pc,Ra,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),xo.setFromRotationMatrix(as),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(f0),yo.child=e,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(w1),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(f0),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,e,M1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,S1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new N(0,1,0);Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new N,ls=new N,pf=new N,cs=new N,_o=new N,vo=new N,d0=new N,mf=new N,gf=new N,xf=new N,yf=new xt,_f=new xt,vf=new xt,us=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Si.subVectors(e,t),s.cross(Si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Si.subVectors(s,t),ls.subVectors(n,t),pf.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ls),l=Si.dot(pf),c=ls.dot(ls),h=ls.dot(pf),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return yf.setScalar(0),_f.setScalar(0),vf.setScalar(0),yf.fromBufferAttribute(e,t),_f.fromBufferAttribute(e,n),vf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(yf,r.x),o.addScaledVector(_f,r.y),o.addScaledVector(vf,r.z),o}static isFrontFacing(e,t,n,s){return Si.subVectors(n,t),ls.subVectors(e,t),Si.cross(ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Si.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;_o.subVectors(s,n),vo.subVectors(r,n),mf.subVectors(e,n);let l=_o.dot(mf),c=vo.dot(mf);if(l<=0&&c<=0)return t.copy(n);gf.subVectors(e,s);let h=_o.dot(gf),u=vo.dot(gf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(_o,o);xf.subVectors(e,r);let d=_o.dot(xf),m=vo.dot(xf);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(vo,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return d0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(d0,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(_o,o).addScaledVector(vo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Bm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},mc={h:0,s:0,l:0};function bf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=cd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=bf(o,r,e+1/3),this.g=bf(o,r,e),this.b=bf(o,r,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Bm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return gt.workingToColorSpace(En.copy(this),e),Math.round(ct(En.r*255,0,255))*65536+Math.round(ct(En.g*255,0,255))*256+Math.round(ct(En.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(En.copy(this),t);let n=En.r,s=En.g,r=En.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(En.copy(this),t),e.r=En.r,e.g=En.g,e.b=En.b,e}getStyle(e=Yt){gt.workingToColorSpace(En.copy(this),e);let t=En.r,n=En.g,s=En.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Os),this.setHSL(Os.h+e,Os.s+t,Os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Os),e.getHSL(mc);let n=ka(Os.h,mc.h,t),s=ka(Os.s,mc.s,t),r=ka(Os.l,mc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},En=new ke;ke.NAMES=Bm;var T1=0,Rn=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=vr,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kc,this.blendDst=zc,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gr,this.stencilZFail=gr,this.stencilZPass=gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kc&&(n.blendSrc=this.blendSrc),this.blendDst!==zc&&(n.blendDst=this.blendDst),this.blendEquation!==ks&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ff&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},on=class extends Rn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new N,gc=new ue,A1=0,tn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:A1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)gc.fromBufferAttribute(this,t),gc.applyMatrix3(e),this.setXY(t,gc.x,gc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vc&&(e.usage=this.usage),e}};var Tr=class extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var qa=class extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},E1=0,ci=new it,Mf=new Ut,bo=new N,$n=new ei,Ca=new ei,un=new N,Mt=class i extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hd(e)?qa:Tr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ci.makeRotationFromQuaternion(e),this.applyMatrix4(ci),this}rotateX(e){return ci.makeRotationX(e),this.applyMatrix4(ci),this}rotateY(e){return ci.makeRotationY(e),this.applyMatrix4(ci),this}rotateZ(e){return ci.makeRotationZ(e),this.applyMatrix4(ci),this}translate(e,t,n){return ci.makeTranslation(e,t,n),this.applyMatrix4(ci),this}scale(e,t,n){return ci.makeScale(e,t,n),this.applyMatrix4(ci),this}lookAt(e){return Mf.lookAt(e),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors($n.min,Ca.min),$n.expandByPoint(un),un.addVectors($n.max,Ca.max),$n.expandByPoint(un)):($n.expandByPoint(Ca.min),$n.expandByPoint(Ca.max))}$n.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)un.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(un));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(e,c),un.add(bo)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new N,l[T]=new N;let c=new N,h=new N,u=new N,f=new ue,d=new ue,m=new ue,x=new N,g=new N;function p(T,v,b){c.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,b),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[T].add(x),a[v].add(x),a[b].add(x),l[T].add(g),l[v].add(g),l[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let T=0,v=S.length;T<v;++T){let b=S[T],A=b.start,L=b.count;for(let B=A,D=A+L;B<D;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new N,_=new N,w=new N,E=new N;function M(T){w.fromBufferAttribute(s,T),E.copy(w);let v=a[T];y.copy(v),y.sub(w.multiplyScalar(w.dot(v))).normalize(),_.crossVectors(E,v);let A=_.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,A)}for(let T=0,v=S.length;T<v;++T){let b=S[T],A=b.start,L=b.count;for(let B=A,D=A+L;B<D;B+=3)M(e.getX(B+0)),M(e.getX(B+1)),M(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)un.fromBufferAttribute(e,t),un.normalize(),e.setXYZ(t,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new tn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},p0=new it,pr=new zs,xc=new Bn,m0=new N,yc=new N,_c=new N,vc=new N,Sf=new N,bc=new N,g0=new N,Mc=new N,dt=class extends Ut{constructor(e=new Mt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){bc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Sf.fromBufferAttribute(u,e),o?bc.addScaledVector(Sf,h):bc.addScaledVector(Sf.sub(t),h))}t.add(bc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(r),pr.copy(e.ray).recast(e.near),!(xc.containsPoint(pr.origin)===!1&&(pr.intersectSphere(xc,m0)===null||pr.origin.distanceToSquared(m0)>(e.far-e.near)**2))&&(p0.copy(r).invert(),pr.copy(e.ray).applyMatrix4(p0),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,pr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,w=y;_<w;_+=3){let E=a.getX(_),M=a.getX(_+1),T=a.getX(_+2);s=Sc(this,p,e,n,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Sc(this,o,e,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],S=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=S,w=y;_<w;_+=3){let E=_,M=_+1,T=_+2;s=Sc(this,p,e,n,c,h,u,E,M,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let S=g,y=g+1,_=g+2;s=Sc(this,o,e,n,c,h,u,S,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function R1(i,e,t,n,s,r,o,a){let l;if(e.side===vn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qn,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mc);return c<t.near||c>t.far?null:{distance:c,point:Mc.clone(),object:i}}function Sc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,yc),i.getVertexPosition(l,_c),i.getVertexPosition(c,vc);let h=R1(i,e,t,n,yc,_c,vc,g0);if(h){let u=new N;us.getBarycoord(g0,yc,_c,vc,u),s&&(h.uv=us.getInterpolatedAttribute(s,a,l,c,u,new ue)),r&&(h.uv1=us.getInterpolatedAttribute(r,a,l,c,u,new ue)),o&&(h.normal=us.getInterpolatedAttribute(o,a,l,c,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new N,materialIndex:0};us.getNormal(yc,_c,vc,f.normal),h.face=f,h.barycoord=u}return h}var zi=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(h,3)),this.setAttribute("uv",new tt(u,2));function m(x,g,p,S,y,_,w,E,M,T,v){let b=_/M,A=w/T,L=_/2,B=w/2,D=E/2,O=M+1,F=T+1,X=0,z=0,Q=new N;for(let K=0;K<F;K++){let Z=K*A-B;for(let Ie=0;Ie<O;Ie++){let Ge=Ie*b-L;Q[x]=Ge*S,Q[g]=Z*y,Q[p]=D,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[g]=0,Q[p]=E>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Ie/M),u.push(1-K/T),X+=1}}for(let K=0;K<T;K++)for(let Z=0;Z<M;Z++){let Ie=f+Z+O*K,Ge=f+Z+O*(K+1),Oe=f+(Z+1)+O*(K+1),De=f+(Z+1)+O*K;l.push(Ie,Ge,De),l.push(Ge,Oe,De),z+=6}a.addGroup(d,z,v),d+=z,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Hr(i[t]);for(let s in n)e[s]=n[s]}return e}function C1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ud(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var km={clone:Hr,merge:Cn},I1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zt=class extends Rn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I1,this.fragmentShader=P1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=C1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ya=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new it,this.projectionMatrix=new it,this.projectionMatrixInverse=new it,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new N,x0=new ue,y0=new ue,Qt=class extends Ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wr*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,x0,y0),t.subVectors(y0,x0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mo=-90,So=1,Xc=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(Mo,So,e,t);s.layers=this.layers,this.add(s);let r=new Qt(Mo,So,e,t);r.layers=this.layers,this.add(r);let o=new Qt(Mo,So,e,t);o.layers=this.layers,this.add(o);let a=new Qt(Mo,So,e,t);a.layers=this.layers,this.add(a);let l=new Qt(Mo,So,e,t);l.layers=this.layers,this.add(l);let c=new Qt(Mo,So,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ja=class extends rn{constructor(e=[],t=kr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qc=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ja(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:vs});r.uniforms.tEquirect.value=t;let o=new dt(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=yn),new Xc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},fn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},L1={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Vs=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ar=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Dn=new N,Hs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=wi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Rt(t,this.array),n=Rt(n,this.array),s=Rt(s,this.array),r=Rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vi=class extends Rn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wo,Ia=new N,To=new N,Ao=new N,Eo=new ue,Pa=new ue,zm=new it,wc=new N,La=new N,Tc=new N,_0=new ue,wf=new ue,v0=new ue,ds=class extends Ut{constructor(e=new Vi){if(super(),this.isSprite=!0,this.type="Sprite",wo===void 0){wo=new Mt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ar(t,5);wo.setIndex([0,1,2,0,2,3]),wo.setAttribute("position",new Hs(n,3,0,!1)),wo.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=wo,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),To.setFromMatrixScale(this.matrixWorld),zm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ao.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&To.multiplyScalar(-Ao.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ac(wc.set(-.5,-.5,0),Ao,o,To,s,r),Ac(La.set(.5,-.5,0),Ao,o,To,s,r),Ac(Tc.set(.5,.5,0),Ao,o,To,s,r),_0.set(0,0),wf.set(1,0),v0.set(1,1);let a=e.ray.intersectTriangle(wc,La,Tc,!1,Ia);if(a===null&&(Ac(La.set(-.5,.5,0),Ao,o,To,s,r),wf.set(0,1),a=e.ray.intersectTriangle(wc,Tc,La,!1,Ia),a===null))return;let l=e.ray.origin.distanceTo(Ia);l<e.near||l>e.far||t.push({distance:l,point:Ia.clone(),uv:us.getInterpolation(Ia,wc,La,Tc,_0,wf,v0,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ac(i,e,t,n,s,r){Eo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Pa.x=r*Eo.x-s*Eo.y,Pa.y=s*Eo.x+r*Eo.y):Pa.copy(Eo),i.copy(e),i.x+=Pa.x,i.y+=Pa.y,i.applyMatrix4(zm)}var b0=new N,M0=new xt,S0=new xt,D1=new N,w0=new it,Ec=new N,Tf=new Bn,T0=new it,Af=new zs,Er=class extends dt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Uf,this.bindMatrix=new it,this.bindMatrixInverse=new it,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ei),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ec),this.boundingBox.expandByPoint(Ec)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ec),this.boundingSphere.expandByPoint(Ec)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tf.copy(this.boundingSphere),Tf.applyMatrix4(s),e.ray.intersectsSphere(Tf)!==!1&&(T0.copy(s).invert(),Af.copy(e.ray).applyMatrix4(T0),!(this.boundingBox!==null&&Af.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Af)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Uf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===bm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;M0.fromBufferAttribute(s.attributes.skinIndex,e),S0.fromBufferAttribute(s.attributes.skinWeight,e),b0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=S0.getComponent(r);if(o!==0){let a=M0.getComponent(r);w0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(D1.copy(b0).applyMatrix4(w0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Bo=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Rr=class extends rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=xn,h=xn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},A0=new it,N1=new it,Ka=class i{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new it)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new it;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:N1;A0.multiplyMatrices(a,t[r]),A0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Rr(t,e,e,ii,pi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Bo),this.bones.push(o),this.boneInverses.push(new it().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Gs=class extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ro=new it,E0=new it,Rc=[],R0=new ei,U1=new it,Da=new dt,Na=new Bn,Cr=class extends dt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,U1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ro),R0.copy(e.boundingBox).applyMatrix4(Ro),this.boundingBox.union(R0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ro),Na.copy(e.boundingSphere).applyMatrix4(Ro),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ro),E0.multiplyMatrices(n,Ro),Da.matrixWorld=E0,Da.raycast(e,Rc);for(let o=0,a=Rc.length;o<a;o++){let l=Rc[o];l.instanceId=r,l.object=this,t.push(l)}Rc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rr(new Float32Array(s*this.count),s,this.count,Jo,pi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ef=new N,F1=new N,O1=new rt,hi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ef.subVectors(n,t).cross(F1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ef),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O1.getNormalMatrix(e),s=this.coplanarPoint(Ef).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Bn,B1=new ue(.5,.5),Cc=new N,ko=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,o=new hi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],S=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-m,w-S).normalize(),s[1].setComponents(c+o,d+h,p+m,w+S).normalize(),s[2].setComponents(c+a,d+u,p+x,w+y).normalize(),s[3].setComponents(c-a,d-u,p-x,w-y).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,w-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,w-_).normalize(),t===Ti)s[5].setComponents(c+l,d+f,p+g,w+_).normalize();else if(t===Wa)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=B1.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Cc.x=s.normal.x>0?e.max.x:e.min.x,Cc.y=s.normal.y>0?e.max.y:e.min.y,Cc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Ir=class extends Rn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yc=new N,jc=new N,C0=new it,Ua=new zs,Ic=new Bn,Rf=new N,I0=new N,Pr=class extends Ut{constructor(e=new Mt,t=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Yc.fromBufferAttribute(t,s-1),jc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Yc.distanceTo(jc);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;C0.copy(s).invert(),Ua.copy(e.ray).applyMatrix4(C0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),S=h.getX(x+1),y=Pc(this,e,Ua,l,p,S,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Pc(this,e,Ua,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Pc(this,e,Ua,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Pc(this,e,Ua,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Pc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Yc.fromBufferAttribute(a,s),jc.fromBufferAttribute(a,r),t.distanceSqToSegment(Yc,jc,Rf,I0)>n)return;Rf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rf);if(!(c<e.near||c>e.far))return{distance:c,point:I0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var P0=new N,L0=new N,zo=class extends Pr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)P0.fromBufferAttribute(t,s),L0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+P0.distanceTo(L0);e.setAttribute("lineDistance",new tt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Za=class extends Pr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ws=class extends Rn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},D0=new it,Of=new zs,Lc=new Bn,Dc=new N,ps=class extends Ut{constructor(e=new Mt,t=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(s),Lc.radius+=r,e.ray.intersectsSphere(Lc)===!1)return;D0.copy(s).invert(),Of.copy(e.ray).applyMatrix4(D0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);Dc.fromBufferAttribute(u,g),N0(Dc,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Dc.fromBufferAttribute(u,m),N0(Dc,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function N0(i,e,t,n,s,r,o){let a=Of.distanceSqToPoint(i);if(a<t){let l=new N;Of.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ms=class extends rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ja=class extends rn{constructor(e,t,n=qs,s,r,o,a=xn,l=xn,c,h=Lo,u=1){if(h!==Lo&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$a=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Lr=class i extends Mt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new N,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(a,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dr=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;S(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new tt(u,3)),this.setAttribute("normal",new tt(f,3)),this.setAttribute("uv",new tt(d,2));function S(){let _=new N,w=new N,E=0,M=(t-e)/n;for(let T=0;T<=r;T++){let v=[],b=T/r,A=b*(t-e)+e;for(let L=0;L<=s;L++){let B=L/s,D=B*l+a,O=Math.sin(D),F=Math.cos(D);w.x=A*O,w.y=-b*n+g,w.z=A*F,u.push(w.x,w.y,w.z),_.set(O,M,F).normalize(),f.push(_.x,_.y,_.z),d.push(B,1-b),v.push(m++)}x.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){let b=x[v][T],A=x[v+1][T],L=x[v+1][T+1],B=x[v][T+1];(e>0||v!==0)&&(h.push(b,A,B),E+=3),(t>0||v!==r-1)&&(h.push(A,L,B),E+=3)}c.addGroup(p,E,0),p+=E}function y(_){let w=m,E=new ue,M=new N,T=0,v=_===!0?e:t,b=_===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,g*b,0),f.push(0,b,0),d.push(.5,.5),m++;let A=m;for(let L=0;L<=s;L++){let D=L/s*l+a,O=Math.cos(D),F=Math.sin(D);M.x=v*F,M.y=g*b,M.z=v*O,u.push(M.x,M.y,M.z),f.push(0,b,0),E.x=O*.5+.5,E.y=F*.5*b+.5,d.push(E.x,E.y),m++}for(let L=0;L<s;L++){let B=w+L,D=A+L;_===!0?h.push(D,D+1,B):h.push(D+1,D,B),T+=3}c.addGroup(p,T,_===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qa=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new tt(r,3)),this.setAttribute("normal",new tt(r.slice(),3)),this.setAttribute("uv",new tt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let y=new N,_=new N,w=new N;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],_),d(t[E+2],w),l(y,_,w,S)}function l(S,y,_,w){let E=w+1,M=[];for(let T=0;T<=E;T++){M[T]=[];let v=S.clone().lerp(_,T/E),b=y.clone().lerp(_,T/E),A=E-T;for(let L=0;L<=A;L++)L===0&&T===E?M[T][L]=v:M[T][L]=v.clone().lerp(b,L/A)}for(let T=0;T<E;T++)for(let v=0;v<2*(E-T)-1;v++){let b=Math.floor(v/2);v%2===0?(f(M[T][b+1]),f(M[T+1][b]),f(M[T][b])):(f(M[T][b+1]),f(M[T+1][b+1]),f(M[T+1][b]))}}function c(S){let y=new N;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(S),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let S=new N;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];let _=g(S)/2/Math.PI+.5,w=p(S)/Math.PI+.5;o.push(_,1-w)}m(),u()}function u(){for(let S=0;S<o.length;S+=6){let y=o[S+0],_=o[S+2],w=o[S+4],E=Math.max(y,_,w),M=Math.min(y,_,w);E>.9&&M<.1&&(y<.2&&(o[S+0]+=1),_<.2&&(o[S+2]+=1),w<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){let _=S*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let S=new N,y=new N,_=new N,w=new N,E=new ue,M=new ue,T=new ue;for(let v=0,b=0;v<r.length;v+=9,b+=6){S.set(r[v+0],r[v+1],r[v+2]),y.set(r[v+3],r[v+4],r[v+5]),_.set(r[v+6],r[v+7],r[v+8]),E.set(o[b+0],o[b+1]),M.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),w.copy(S).add(y).add(_).divideScalar(3);let A=g(w);x(E,b+0,S,A),x(M,b+2,y,A),x(T,b+4,_,A)}}function x(S,y,_,w){w<0&&S.x===1&&(o[y]=S.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],o=[],a=new N,l=new it;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ct(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ct(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vo=class extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kc=class extends Vo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fd(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Nc=new N,Cf=new fd,If=new fd,Pf=new fd,Hi=class extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nc.subVectors(s[0],s[1]).add(s[0]),c=Nc);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Nc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Nc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Cf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),If.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),Pf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),If.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Pf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Cf.calc(l),If.calc(l),Pf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function U0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function k1(i,e){let t=1-i;return t*t*e}function z1(i,e){return 2*(1-i)*i*e}function V1(i,e){return i*i*e}function za(i,e,t,n){return k1(i,e)+z1(i,t)+V1(i,n)}function H1(i,e){let t=1-i;return t*t*t*e}function G1(i,e){let t=1-i;return 3*t*t*i*e}function W1(i,e){return 3*(1-i)*i*i*e}function X1(i,e){return i*i*i*e}function Va(i,e,t,n,s){return H1(i,e)+G1(i,t)+W1(i,n)+X1(i,s)}var el=class extends ti{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,s.x,r.x,o.x,a.x),Va(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends ti{constructor(e=new N,t=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Va(e,s.x,r.x,o.x,a.x),Va(e,s.y,r.y,o.y,a.y),Va(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tl=class extends ti{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends ti{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends ti{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(za(e,s.x,r.x,o.x),za(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends ti{constructor(e=new N,t=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new N){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(za(e,s.x,r.x,o.x),za(e,s.y,r.y,o.y),za(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},il=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(U0(a,l.x,c.x,h.x,u.x),U0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},Bf=Object.freeze({__proto__:null,ArcCurve:Kc,CatmullRomCurve3:Hi,CubicBezierCurve:el,CubicBezierCurve3:Zc,EllipseCurve:Vo,LineCurve:tl,LineCurve3:Jc,QuadraticBezierCurve:nl,QuadraticBezierCurve3:$c,SplineCurve:il}),Qc=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bf[s.type]().fromJSON(s))}return this}},sl=class extends Qc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new tl(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new nl(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new el(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Vo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ho=class extends sl{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sl().fromJSON(s))}return this}};function q1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Vm(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=J1(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return rl(r,o,t,a,l,c,0),o}function Vm(i,e,t,n,s){let r;if(s===ly(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=F0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=F0(o/n|0,i[o],i[o+1],r);return r&&Go(r,r.next)&&(al(r),r=r.next),r}function Nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Go(t,t.next)||Gt(t.prev,t,t.next)===0)){if(al(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function rl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ny(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?j1(i,n,s,r):Y1(i)){e.push(l.i,i.i,c.i),al(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=K1(Nr(i),e),rl(i,e,t,n,s,r,2)):o===2&&Z1(i,e,t,n,s,r):rl(Nr(i),e,t,n,s,r,1);break}}}function Y1(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Oa(s,a,r,l,o,c,m.x,m.y)&&Gt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function j1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Gt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=kf(d,m,e,t,n),S=kf(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Oa(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Oa(a,h,l,u,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Oa(a,h,l,u,c,f,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&Oa(a,h,l,u,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function K1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Go(n,s)&&Gm(n,t,t.next,s)&&ol(n,s)&&ol(s,n)&&(e.push(n.i,t.i,s.i),al(t),al(t.next),t=i=s),t=t.next}while(t!==i);return Nr(t)}function Z1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ry(o,a)){let l=Wm(o,a);o=Nr(o,o.next),l=Nr(l,l.next),rl(o,e,t,n,s,r,0),rl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function J1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Vm(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(sy(c))}s.sort($1);for(let r=0;r<s.length;r++)t=Q1(s[r],t);return t}function $1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Q1(i,e){let t=ey(i,e);if(!t)return e;let n=Wm(t,i);return Nr(n,n.next),Nr(t,t.next)}function ey(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Go(i,t))return t;do{if(Go(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hm(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ol(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&ty(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function ty(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function ny(i,e,t,n){let s=i;do s.z===0&&(s.z=kf(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,iy(s)}function iy(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function kf(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function sy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hm(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Oa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hm(i,e,t,n,s,r,o,a)}function ry(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!oy(i,e)&&(ol(i,e)&&ol(e,i)&&ay(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Go(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Go(i,e){return i.x===e.x&&i.y===e.y}function Gm(i,e,t,n){let s=Fc(Gt(i,e,t)),r=Fc(Gt(i,e,n)),o=Fc(Gt(t,n,i)),a=Fc(Gt(t,n,e));return!!(s!==r&&o!==a||s===0&&Uc(i,t,e)||r===0&&Uc(i,n,e)||o===0&&Uc(t,i,n)||a===0&&Uc(t,e,n))}function Uc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Fc(i){return i>0?1:i<0?-1:0}function oy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Gm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ol(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function ay(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Wm(i,e){let t=zf(i.i,i.x,i.y),n=zf(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function F0(i,e,t,n){let s=zf(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function al(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zf(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ly(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Vf=class{static triangulate(e,t,n=2){return q1(e,t,n)}},_r=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];O0(e),B0(n,e);let o=e.length;t.forEach(O0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,B0(n,t[l]);let a=Vf.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function O0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function B0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ll=class i extends Mt{constructor(e=new Ho([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new tt(s,3)),this.setAttribute("uv",new tt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:cy,y,_=!1,w,E,M,T;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,w=p.computeFrenetFrames(h,!1),E=new N,M=new N,T=new N),f||(g=0,d=0,m=0,x=0);let v=a.extractPoints(c),b=v.shape,A=v.holes;if(!_r.isClockWise(b)){b=b.reverse();for(let ae=0,re=A.length;ae<re;ae++){let ne=A[ae];_r.isClockWise(ne)&&(A[ae]=ne.reverse())}}function B(ae){let ne=10000000000000001e-36,te=ae[0];for(let ve=1;ve<=ae.length;ve++){let ie=ve%ae.length,_e=ae[ie],We=_e.x-te.x,Xe=_e.y-te.y,I=We*We+Xe*Xe,R=Math.max(Math.abs(_e.x),Math.abs(_e.y),Math.abs(te.x),Math.abs(te.y)),W=ne*R*R;if(I<=W){ae.splice(ie,1),ve--;continue}te=_e}}B(b),A.forEach(B);let D=A.length,O=b;for(let ae=0;ae<D;ae++){let re=A[ae];b=b.concat(re)}function F(ae,re,ne){return re||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(re,ne)}let X=b.length;function z(ae,re,ne){let te,ve,ie,_e=ae.x-re.x,We=ae.y-re.y,Xe=ne.x-ae.x,I=ne.y-ae.y,R=_e*_e+We*We,W=_e*I-We*Xe;if(Math.abs(W)>Number.EPSILON){let Y=Math.sqrt(R),le=Math.sqrt(Xe*Xe+I*I),J=re.x-We/Y,Ne=re.y+_e/Y,ye=ne.x-I/le,Ae=ne.y+Xe/le,Be=((ye-J)*I-(Ae-Ne)*Xe)/(_e*I-We*Xe);te=J+_e*Be-ae.x,ve=Ne+We*Be-ae.y;let he=te*te+ve*ve;if(he<=2)return new ue(te,ve);ie=Math.sqrt(he/2)}else{let Y=!1;_e>Number.EPSILON?Xe>Number.EPSILON&&(Y=!0):_e<-Number.EPSILON?Xe<-Number.EPSILON&&(Y=!0):Math.sign(We)===Math.sign(I)&&(Y=!0),Y?(te=-We,ve=_e,ie=Math.sqrt(R)):(te=_e,ve=We,ie=Math.sqrt(R/2))}return new ue(te/ie,ve/ie)}let Q=[];for(let ae=0,re=O.length,ne=re-1,te=ae+1;ae<re;ae++,ne++,te++)ne===re&&(ne=0),te===re&&(te=0),Q[ae]=z(O[ae],O[ne],O[te]);let K=[],Z,Ie=Q.concat();for(let ae=0,re=D;ae<re;ae++){let ne=A[ae];Z=[];for(let te=0,ve=ne.length,ie=ve-1,_e=te+1;te<ve;te++,ie++,_e++)ie===ve&&(ie=0),_e===ve&&(_e=0),Z[te]=z(ne[te],ne[ie],ne[_e]);K.push(Z),Ie=Ie.concat(Z)}let Ge;if(g===0)Ge=_r.triangulateShape(O,A);else{let ae=[],re=[];for(let ne=0;ne<g;ne++){let te=ne/g,ve=d*Math.cos(te*Math.PI/2),ie=m*Math.sin(te*Math.PI/2)+x;for(let _e=0,We=O.length;_e<We;_e++){let Xe=F(O[_e],Q[_e],ie);Pe(Xe.x,Xe.y,-ve),te===0&&ae.push(Xe)}for(let _e=0,We=D;_e<We;_e++){let Xe=A[_e];Z=K[_e];let I=[];for(let R=0,W=Xe.length;R<W;R++){let Y=F(Xe[R],Z[R],ie);Pe(Y.x,Y.y,-ve),te===0&&I.push(Y)}te===0&&re.push(I)}}Ge=_r.triangulateShape(ae,re)}let Oe=Ge.length,De=m+x;for(let ae=0;ae<X;ae++){let re=f?F(b[ae],Ie[ae],De):b[ae];_?(M.copy(w.normals[0]).multiplyScalar(re.x),E.copy(w.binormals[0]).multiplyScalar(re.y),T.copy(y[0]).add(M).add(E),Pe(T.x,T.y,T.z)):Pe(re.x,re.y,0)}for(let ae=1;ae<=h;ae++)for(let re=0;re<X;re++){let ne=f?F(b[re],Ie[re],De):b[re];_?(M.copy(w.normals[ae]).multiplyScalar(ne.x),E.copy(w.binormals[ae]).multiplyScalar(ne.y),T.copy(y[ae]).add(M).add(E),Pe(T.x,T.y,T.z)):Pe(ne.x,ne.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let re=ae/g,ne=d*Math.cos(re*Math.PI/2),te=m*Math.sin(re*Math.PI/2)+x;for(let ve=0,ie=O.length;ve<ie;ve++){let _e=F(O[ve],Q[ve],te);Pe(_e.x,_e.y,u+ne)}for(let ve=0,ie=A.length;ve<ie;ve++){let _e=A[ve];Z=K[ve];for(let We=0,Xe=_e.length;We<Xe;We++){let I=F(_e[We],Z[We],te);_?Pe(I.x,I.y+y[h-1].y,y[h-1].x+ne):Pe(I.x,I.y,u+ne)}}}ee(),se();function ee(){let ae=s.length/3;if(f){let re=0,ne=X*re;for(let te=0;te<Oe;te++){let ve=Ge[te];Te(ve[2]+ne,ve[1]+ne,ve[0]+ne)}re=h+g*2,ne=X*re;for(let te=0;te<Oe;te++){let ve=Ge[te];Te(ve[0]+ne,ve[1]+ne,ve[2]+ne)}}else{for(let re=0;re<Oe;re++){let ne=Ge[re];Te(ne[2],ne[1],ne[0])}for(let re=0;re<Oe;re++){let ne=Ge[re];Te(ne[0]+X*h,ne[1]+X*h,ne[2]+X*h)}}n.addGroup(ae,s.length/3-ae,0)}function se(){let ae=s.length/3,re=0;be(O,re),re+=O.length;for(let ne=0,te=A.length;ne<te;ne++){let ve=A[ne];be(ve,re),re+=ve.length}n.addGroup(ae,s.length/3-ae,1)}function be(ae,re){let ne=ae.length;for(;--ne>=0;){let te=ne,ve=ne-1;ve<0&&(ve=ae.length-1);for(let ie=0,_e=h+g*2;ie<_e;ie++){let We=X*ie,Xe=X*(ie+1),I=re+te+We,R=re+ve+We,W=re+ve+Xe,Y=re+te+Xe;Ke(I,R,W,Y)}}}function Pe(ae,re,ne){l.push(ae),l.push(re),l.push(ne)}function Te(ae,re,ne){yt(ae),yt(re),yt(ne);let te=s.length/3,ve=S.generateTopUV(n,s,te-3,te-2,te-1);U(ve[0]),U(ve[1]),U(ve[2])}function Ke(ae,re,ne,te){yt(ae),yt(re),yt(te),yt(re),yt(ne),yt(te);let ve=s.length/3,ie=S.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);U(ie[0]),U(ie[1]),U(ie[3]),U(ie[1]),U(ie[2]),U(ie[3])}function yt(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function U(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return hy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bf[s.type]().fromJSON(s)),new i(n,e.options)}},cy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-u),new ue(f,1-m),new ue(x,1-p)]:[new ue(a,1-l),new ue(h,1-u),new ue(d,1-m),new ue(g,1-p)]}};function hy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var cl=class i extends Qa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var hl=class i extends Qa{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Gi=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let S=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-S,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){let y=S+c*p,_=S+c*(p+1),w=S+1+c*(p+1),E=S+1+c*p;d.push(y,_,E),d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ul=class i extends Mt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new N,m=new ue;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let S=p+g,y=S,_=S+n+1,w=S+n+2,E=S+1;a.push(y,_,E),a.push(_,w,E)}}this.setIndex(a),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ur=class i extends Mt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let S=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let E=w/t;u.x=-e*Math.cos(s+E*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+E*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+_,1-y),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let y=h[p][S+1],_=h[p][S],w=h[p+1][S],E=h[p+1][S+1];(p!==0||o>0)&&d.push(y,_,E),(p!==n-1||l<Math.PI)&&d.push(_,w,E)}this.setIndex(d),this.setAttribute("position",new tt(m,3)),this.setAttribute("normal",new tt(x,3)),this.setAttribute("uv",new tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fl=class i extends Mt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new N,u=new N,f=new N;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,S=(s+1)*d+m;o.push(x,g,S),o.push(g,p,S)}this.setIndex(o),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Fr=class extends Rn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends Fr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dl=class extends Rn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var eh=class extends Rn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},th=class extends Rn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Oc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function k0(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function Xm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xr,endingEnd:xr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yr:r=e,a=2*t-n;break;case Ha:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case yr:o=e,l=2*n-t;break;case Ha:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,S=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+S*o[c+w]+y*o[l+w]+_*o[u+w];return r}},pl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ih=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Oc(t,this.TimeBufferType),this.values=Oc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Oc(e.times,Array),values:Oc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ih(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Sr:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&uy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Sr;var xs=class extends Vn{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Mr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};ml.prototype.ValueTypeName="color";var Wi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};Wi.prototype.ValueTypeName="number";var sh=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}};Xi.prototype.ValueTypeName="quaternion";Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends Vn{constructor(e,t,n){super(e,t,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Mr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends Vn{constructor(e,t,n,s){super(e,t,n,s)}};qi.prototype.ValueTypeName="vector";var Or=class{constructor(e="",t=-1,n=[],s=tu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(py(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=fy(l);l=k0(l,1,h),c=k0(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Wi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];Xm(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let S=0;S!==f[m].morphTargets.length;++S){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new Wi(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(qi,d+".position",f,"pos",s),n(Xi,d+".quaternion",f,"rot",s),n(qi,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function dy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Wi;case"vector":case"vector2":case"vector3":case"vector4":return qi;case"color":return ml;case"quaternion":return Xi;case"bool":case"boolean":return xs;case"string":return ys}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function py(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=dy(i.type);if(i.times===void 0){let t=[],n=[];Xm(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Oi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},rh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qm=new rh,Yi=class{constructor(e){this.manager=e!==void 0?e:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var hs={},Hf=class extends Error{constructor(e,t){super(e),this.response=t}},Wo=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Oi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hs[e]!==void 0){hs[e].push({onLoad:t,onProgress:n,onError:s});return}hs[e]=[],hs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=hs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){S();function S(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,M=h.length;E<M;E++){let T=h[E];T.onProgress&&T.onProgress(w)}p.enqueue(_),S()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Hf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Oi.add(`file:${e}`,c);let h=hs[e];delete hs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=hs[e];if(h===void 0)throw this.manager.itemError(e),c;delete hs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Co=new WeakMap,oh=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Co.get(o);u===void 0&&(u=[],Co.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Do("img");function l(){h(),t&&t(this);let u=Co.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Co.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Oi.remove(`image:${e}`);let f=Co.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Co.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Oi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var gl=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new rn,o=new oh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Br=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},xl=class extends Br{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Lf=new it,z0=new N,V0=new N,yl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new it,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ko,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;z0.setFromMatrixPosition(e.matrixWorld),t.position.copy(z0),V0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(V0),t.updateMatrixWorld(),Lf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gf=class extends yl{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=wr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},_l=class extends Br{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},H0=new it,Fa=new N,Df=new N,Wf=class extends yl{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(Fa),Df.copy(n.position),Df.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Df),n.updateMatrixWorld(),s.makeTranslation(-Fa.x,-Fa.y,-Fa.z),H0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(H0,n.coordinateSystem,n.reversedDepth)}},vl=class extends Br{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},di=class extends Ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xf=class extends yl{constructor(){super(new di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xs=class extends Br{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Nf=new WeakMap,bl=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Oi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Nf.has(o)===!0)s&&s(Nf.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Oi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),Nf.set(l,c),Oi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Oi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ah=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var lh=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){en.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;en.multiplyQuaternionsFlat(e,o,e,t,e,n),en.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},dd="\\[\\]\\.:\\/",my=new RegExp("["+dd+"]","g"),pd="[^"+dd+"]",gy="[^"+dd.replace("\\.","")+"]",xy=/((?:WC+[\/:])*)/.source.replace("WC",pd),yy=/(WCOD+)?/.source.replace("WCOD",gy),_y=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pd),vy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pd),by=new RegExp("^"+xy+yy+_y+vy+"$"),My=["material","materials","bones","map"],qf=class{constructor(e,t,n){let s=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(my,"")}static parseTrackName(e){let t=by.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);My.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=qf;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ch=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:xr,endingEnd:xr};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Sm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Tm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case tu:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===wm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Mm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=yr,s.endingEnd=yr):(e?s.endingStart=this.zeroSlopeAtStart?yr:xr:s.endingStart=Ha,t?s.endingEnd=this.zeroSlopeAtEnd?yr:xr:s.endingEnd=Ha)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},Sy=new Float32Array(1),Ml=class extends ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new lh(Tt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new pl(new Float32Array(2),new Float32Array(2),1,Sy),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?Or.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=tu),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new ch(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Or.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var G0=new it,Sl=class{constructor(e,t,n=0,s=1/0){this.ray=new zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Fo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return G0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(G0),this}intersectObject(e,t=!0,n=[]){return Yf(e,this,n,t),n.sort(W0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Yf(e[s],this,n,t);return n.sort(W0),n}};function W0(i,e){return i.distance-e.distance}function Yf(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Yf(r[o],e,t,!0)}}var Xo=class extends zo{constructor(e=10,t=10,n=4473924,s=8947848){n=new ke(n),s=new ke(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Mt;h.setAttribute("position",new tt(l,3)),h.setAttribute("color",new tt(c,3));let u=new Ir({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function md(i,e,t,n){let s=wy(n);switch(t){case id:return i*e;case Jo:return i*e/s.components*s.byteLength;case wh:return i*e/s.components*s.byteLength;case rd:return i*e*2/s.components*s.byteLength;case Th:return i*e*2/s.components*s.byteLength;case sd:return i*e*3/s.components*s.byteLength;case ii:return i*e*4/s.components*s.byteLength;case Ah:return i*e*4/s.components*s.byteLength;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rh:case Ih:return Math.max(i,16)*Math.max(e,8)/4;case Eh:case Ch:return Math.max(i,8)*Math.max(e,8)/2;case Ph:case Lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Dh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Oh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Hh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Wh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Xh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case jh:case Kh:case Zh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jh:case $h:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Qh:case eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wy(i){switch(i){case Ei:case Qf:return{byteLength:1,components:1};case Yo:case ed:case jo:return{byteLength:2,components:1};case Mh:case Sh:return{byteLength:2,components:4};case qs:case bh:case pi:return{byteLength:4,components:1};case td:case nd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gg(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Ay(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Ey=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ry=`#ifdef USE_ALPHAHASH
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
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Iy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Py=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ly=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dy=`#ifdef USE_AOMAP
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
#endif`,Ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uy=`#ifdef USE_BATCHING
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
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,By=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ky=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Vy=`#ifdef USE_BUMPMAP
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
#endif`,Hy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ky=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zy=`#define PI 3.141592653589793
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
} // validated`,Jy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$y=`vec3 transformedNormal = objectNormal;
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
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,t_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i_="gl_FragColor = linearToOutputTexel( gl_FragColor );",s_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r_=`#ifdef USE_ENVMAP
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
#endif`,o_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,l_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p_=`#ifdef USE_GRADIENTMAP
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
}`,m_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,y_=`uniform bool receiveShadow;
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
#endif`,__=`#ifdef USE_ENVMAP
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
#endif`,v_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,b_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,S_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,w_=`PhysicalMaterial material;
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
#endif`,T_=`struct PhysicalMaterial {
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
}`,A_=`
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
#endif`,E_=`#if defined( RE_IndirectDiffuse )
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
#endif`,R_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F_=`#if defined( USE_POINTS_UV )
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
#endif`,O_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,V_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H_=`#ifdef USE_MORPHTARGETS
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
#endif`,G_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,q_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K_=`#ifdef USE_NORMALMAP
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
#endif`,Z_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ev=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,uv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,pv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_v=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,bv=`#ifdef USE_TRANSMISSION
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Dv=`#if DEPTH_PACKING == 3200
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
}`,Nv=`#define DISTANCE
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
}`,Uv=`#define DISTANCE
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
}`,Fv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ov=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bv=`uniform float scale;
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
}`,kv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define LAMBERT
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
}`,Wv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,qv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,jv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,Zv=`#define STANDARD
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
}`,Jv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,Qv=`#define TOON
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
}`,eb=`uniform float size;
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
}`,tb=`uniform vec3 diffuse;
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
}`,nb=`#include <common>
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
}`,ib=`uniform vec3 color;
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
}`,sb=`uniform float rotation;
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
}`,rb=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Ey,alphahash_pars_fragment:Ry,alphamap_fragment:Cy,alphamap_pars_fragment:Iy,alphatest_fragment:Py,alphatest_pars_fragment:Ly,aomap_fragment:Dy,aomap_pars_fragment:Ny,batching_pars_vertex:Uy,batching_vertex:Fy,begin_vertex:Oy,beginnormal_vertex:By,bsdfs:ky,iridescence_fragment:zy,bumpmap_pars_fragment:Vy,clipping_planes_fragment:Hy,clipping_planes_pars_fragment:Gy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:Xy,color_fragment:qy,color_pars_fragment:Yy,color_pars_vertex:jy,color_vertex:Ky,common:Zy,cube_uv_reflection_fragment:Jy,defaultnormal_vertex:$y,displacementmap_pars_vertex:Qy,displacementmap_vertex:e_,emissivemap_fragment:t_,emissivemap_pars_fragment:n_,colorspace_fragment:i_,colorspace_pars_fragment:s_,envmap_fragment:r_,envmap_common_pars_fragment:o_,envmap_pars_fragment:a_,envmap_pars_vertex:l_,envmap_physical_pars_fragment:__,envmap_vertex:c_,fog_vertex:h_,fog_pars_vertex:u_,fog_fragment:f_,fog_pars_fragment:d_,gradientmap_pars_fragment:p_,lightmap_pars_fragment:m_,lights_lambert_fragment:g_,lights_lambert_pars_fragment:x_,lights_pars_begin:y_,lights_toon_fragment:v_,lights_toon_pars_fragment:b_,lights_phong_fragment:M_,lights_phong_pars_fragment:S_,lights_physical_fragment:w_,lights_physical_pars_fragment:T_,lights_fragment_begin:A_,lights_fragment_maps:E_,lights_fragment_end:R_,logdepthbuf_fragment:C_,logdepthbuf_pars_fragment:I_,logdepthbuf_pars_vertex:P_,logdepthbuf_vertex:L_,map_fragment:D_,map_pars_fragment:N_,map_particle_fragment:U_,map_particle_pars_fragment:F_,metalnessmap_fragment:O_,metalnessmap_pars_fragment:B_,morphinstance_vertex:k_,morphcolor_vertex:z_,morphnormal_vertex:V_,morphtarget_pars_vertex:H_,morphtarget_vertex:G_,normal_fragment_begin:W_,normal_fragment_maps:X_,normal_pars_fragment:q_,normal_pars_vertex:Y_,normal_vertex:j_,normalmap_pars_fragment:K_,clearcoat_normal_fragment_begin:Z_,clearcoat_normal_fragment_maps:J_,clearcoat_pars_fragment:$_,iridescence_pars_fragment:Q_,opaque_fragment:ev,packing:tv,premultiplied_alpha_fragment:nv,project_vertex:iv,dithering_fragment:sv,dithering_pars_fragment:rv,roughnessmap_fragment:ov,roughnessmap_pars_fragment:av,shadowmap_pars_fragment:lv,shadowmap_pars_vertex:cv,shadowmap_vertex:hv,shadowmask_pars_fragment:uv,skinbase_vertex:fv,skinning_pars_vertex:dv,skinning_vertex:pv,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:xv,tonemapping_fragment:yv,tonemapping_pars_fragment:_v,transmission_fragment:vv,transmission_pars_fragment:bv,uv_pars_fragment:Mv,uv_pars_vertex:Sv,uv_vertex:wv,worldpos_vertex:Tv,background_vert:Av,background_frag:Ev,backgroundCube_vert:Rv,backgroundCube_frag:Cv,cube_vert:Iv,cube_frag:Pv,depth_vert:Lv,depth_frag:Dv,distanceRGBA_vert:Nv,distanceRGBA_frag:Uv,equirect_vert:Fv,equirect_frag:Ov,linedashed_vert:Bv,linedashed_frag:kv,meshbasic_vert:zv,meshbasic_frag:Vv,meshlambert_vert:Hv,meshlambert_frag:Gv,meshmatcap_vert:Wv,meshmatcap_frag:Xv,meshnormal_vert:qv,meshnormal_frag:Yv,meshphong_vert:jv,meshphong_frag:Kv,meshphysical_vert:Zv,meshphysical_frag:Jv,meshtoon_vert:$v,meshtoon_frag:Qv,points_vert:eb,points_frag:tb,shadow_vert:nb,shadow_frag:ib,sprite_vert:sb,sprite_frag:rb},Re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ki={basic:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Cn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Cn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Cn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Cn([Re.points,Re.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Cn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Cn([Re.common,Re.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Cn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Cn([Re.sprite,Re.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:Cn([Re.common,Re.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:Cn([Re.lights,Re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ki.physical={uniforms:Cn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var iu={r:0,b:0,g:0},Gr=new kn,ob=new it;function ab(i,e,t,n,s,r,o){let a=new ke(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,w=m(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===wl)?(h===void 0&&(h=new dt(new zi(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:Hr(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,M,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gr.copy(_.backgroundRotation),Gr.x*=-1,Gr.y*=-1,Gr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Gr.y*=-1,Gr.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ob.makeRotationFromEuler(Gr)),h.material.toneMapped=gt.getTransfer(w.colorSpace)!==Ct,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new dt(new Gi(2,2),new zt({name:"BackgroundMaterial",uniforms:Hr(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=gt.getTransfer(w.colorSpace)!==Ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(iu,ud(i)),n.buffers.color.setClear(iu.r,iu.g,iu.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:S}}function lb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(b,A,L,B,D){let O=!1,F=u(B,L,A);r!==F&&(r=F,c(r.object)),O=d(b,B,L,D),O&&m(b,B,L,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(b,A,L,B),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,A,L){let B=L.wireframe===!0,D=n[b.id];D===void 0&&(D={},n[b.id]=D);let O=D[A.id];O===void 0&&(O={},D[A.id]=O);let F=O[B];return F===void 0&&(F=f(l()),O[B]=F),F}function f(b){let A=[],L=[],B=[];for(let D=0;D<t;D++)A[D]=0,L[D]=0,B[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:L,attributeDivisors:B,object:b,attributes:{},index:null}}function d(b,A,L,B){let D=r.attributes,O=A.attributes,F=0,X=L.getAttributes();for(let z in X)if(X[z].location>=0){let K=D[z],Z=O[z];if(Z===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;F++}return r.attributesNum!==F||r.index!==B}function m(b,A,L,B){let D={},O=A.attributes,F=0,X=L.getAttributes();for(let z in X)if(X[z].location>=0){let K=O[z];K===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(K=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(K=b.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),D[z]=Z,F++}r.attributes=D,r.attributesNum=F,r.index=B}function x(){let b=r.newAttributes;for(let A=0,L=b.length;A<L;A++)b[A]=0}function g(b){p(b,0)}function p(b,A){let L=r.newAttributes,B=r.enabledAttributes,D=r.attributeDivisors;L[b]=1,B[b]===0&&(i.enableVertexAttribArray(b),B[b]=1),D[b]!==A&&(i.vertexAttribDivisor(b,A),D[b]=A)}function S(){let b=r.newAttributes,A=r.enabledAttributes;for(let L=0,B=A.length;L<B;L++)A[L]!==b[L]&&(i.disableVertexAttribArray(L),A[L]=0)}function y(b,A,L,B,D,O,F){F===!0?i.vertexAttribIPointer(b,A,L,D,O):i.vertexAttribPointer(b,A,L,B,D,O)}function _(b,A,L,B){x();let D=B.attributes,O=L.getAttributes(),F=A.defaultAttributeValues;for(let X in O){let z=O[X];if(z.location>=0){let Q=D[X];if(Q===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(Q=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(Q=b.instanceColor)),Q!==void 0){let K=Q.normalized,Z=Q.itemSize,Ie=e.get(Q);if(Ie===void 0)continue;let Ge=Ie.buffer,Oe=Ie.type,De=Ie.bytesPerElement,ee=Oe===i.INT||Oe===i.UNSIGNED_INT||Q.gpuType===bh;if(Q.isInterleavedBufferAttribute){let se=Q.data,be=se.stride,Pe=Q.offset;if(se.isInstancedInterleavedBuffer){for(let Te=0;Te<z.locationSize;Te++)p(z.location+Te,se.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Te=0;Te<z.locationSize;Te++)g(z.location+Te);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let Te=0;Te<z.locationSize;Te++)y(z.location+Te,Z/z.locationSize,Oe,K,be*De,(Pe+Z/z.locationSize*Te)*De,ee)}else{if(Q.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)p(z.location+se,Q.meshPerAttribute);b.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let se=0;se<z.locationSize;se++)g(z.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ge);for(let se=0;se<z.locationSize;se++)y(z.location+se,Z/z.locationSize,Oe,K,Z*De,Z/z.locationSize*se*De,ee)}}else if(F!==void 0){let K=F[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(z.location,K);break;case 3:i.vertexAttrib3fv(z.location,K);break;case 4:i.vertexAttrib4fv(z.location,K);break;default:i.vertexAttrib1fv(z.location,K)}}}}S()}function w(){T();for(let b in n){let A=n[b];for(let L in A){let B=A[L];for(let D in B)h(B[D].object),delete B[D];delete A[L]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let A=n[b.id];for(let L in A){let B=A[L];for(let D in B)h(B[D].object),delete B[D];delete A[L]}delete n[b.id]}function M(b){for(let A in n){let L=n[A];if(L[b.id]===void 0)continue;let B=L[b.id];for(let D in B)h(B[D].object),delete B[D];delete L[b.id]}}function T(){v(),o=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function cb(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function hb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==ii&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===jo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Ei&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==pi&&!T)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:E}}function ub(i){let e=this,t=null,n=0,s=!1,r=!1,o=new hi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,y=S*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function fb(i){let e=new WeakMap;function t(o,a){return a===yh?o.mapping=kr:a===_h&&(o.mapping=zr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===yh||a===_h)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ea=4,Ym=[.125,.215,.35,.446,.526,.582],qr=20,gd=new di,jm=new ke,xd=null,yd=0,_d=0,vd=!1,Xr=(1+Math.sqrt(5))/2,Qo=1/Xr,Km=[new N(-Xr,Qo,0),new N(Xr,Qo,0),new N(-Qo,0,Xr),new N(Qo,0,Xr),new N(0,Xr,-Qo),new N(0,Xr,Qo),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],db=new N,ou=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=db}=r;xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xd,yd,_d),this._renderer.xr.enabled=vd,e.scissorTest=!1,su(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===kr||e.mapping===zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xd=this._renderer.getRenderTarget(),yd=this._renderer.getActiveCubeFace(),_d=this._renderer.getActiveMipmapLevel(),vd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:jo,format:ii,colorSpace:_n,depthBuffer:!1},s=Zm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pb(r)),this._blurMaterial=mb(r,e,t)}return s}_compileMaterial(e){let t=new dt(this._lodPlanes[0],e);this._renderer.compile(t,gd)}_sceneToCubeUV(e,t,n,s,r){let l=new Qt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(jm),u.toneMapping=bs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new on({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),g=new dt(new zi,x),p=!1,S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,p=!0):(x.color.copy(jm),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;su(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===kr||e.mapping===zr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jm());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;su(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,gd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Km[(s-r-1)%Km.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new dt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):qr;g>qr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qr}`);let p=[],S=0;for(let M=0;M<qr;++M){let T=M/x,v=Math.exp(-T*T/2);p.push(v),M===0?S+=v:M<g&&(S+=2*v)}for(let M=0;M<p.length;M++)p[M]=p[M]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-ea?s-y+ea:0),E=4*(this._cubeSize-_);su(t,w,E,3*_,2*_),l.setRenderTarget(t),l.render(u,gd)}};function pb(i){let e=[],t=[],n=[],s=i,r=i-ea+1+Ym.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-ea?l=Ym[o-i+ea-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,S=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let E=0;E<d;E++){let M=E%3*2/3-1,T=E>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];S.set(v,x*m*E),y.set(f,g*m*E);let b=[E,E,E,E,E,E];_.set(b,p*m*E)}let w=new Mt;w.setAttribute("position",new tn(S,x)),w.setAttribute("uv",new tn(y,g)),w.setAttribute("faceIndex",new tn(_,p)),e.push(w),s>ea&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zm(i,e,t){let n=new fi(i,e,t);return n.texture.mapping=wl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function su(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mb(i,e,t){let n=new Float32Array(qr),s=new N(0,1,0);return new zt({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Id(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Jm(){return new zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Id(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function $m(){return new zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Id(){return`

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
	`}function gb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===yh||l===_h,h=l===kr||l===zr;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ou(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new ou(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function xb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&No("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yb(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let y=0,_=S.length;y<_;y+=3){let w=S[y+0],E=S[y+1],M=S[y+2];f.push(w,E,E,M,M,w)}}else if(m!==void 0){let S=m.array;x=m.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let w=y+0,E=y+1,M=y+2;f.push(w,E,E,M,M,w)}}else return;let g=new(hd(f)?qa:Tr)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function _b(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let S=0;S<m;S++)p+=d[S]*x[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bb(i,e,t){let n=new WeakMap,s=new xt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let v=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",v)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*w*4*u),M=new Xa(E,_,w,u);M.type=pi,M.needsUpdate=!0;let T=y*4;for(let b=0;b<u;b++){let A=g[b],L=p[b],B=S[b],D=_*w*4*b;for(let O=0;O<A.count;O++){let F=O*T;d===!0&&(s.fromBufferAttribute(A,O),E[D+F+0]=s.x,E[D+F+1]=s.y,E[D+F+2]=s.z,E[D+F+3]=0),m===!0&&(s.fromBufferAttribute(L,O),E[D+F+4]=s.x,E[D+F+5]=s.y,E[D+F+6]=s.z,E[D+F+7]=0),x===!0&&(s.fromBufferAttribute(B,O),E[D+F+8]=s.x,E[D+F+9]=s.y,E[D+F+10]=s.z,E[D+F+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new ue(_,w)},n.set(a,f),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mb(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var xg=new rn,Qm=new Ja(1,1),yg=new Xa,_g=new Wc,vg=new ja,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),sg=new Float32Array(4);function na(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eg[s];if(r===void 0&&(r=new Float32Array(s),eg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lu(i,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Tb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Ab(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Eb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;sg.set(n),i.uniformMatrix2fv(this.addr,!1,sg),ln(t,n)}}function Rb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;ig.set(n),i.uniformMatrix3fv(this.addr,!1,ig),ln(t,n)}}function Cb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;ng.set(n),i.uniformMatrix4fv(this.addr,!1,ng),ln(t,n)}}function Ib(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function Lb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Db(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Nb(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ub(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function Fb(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Ob(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function Bb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Qm.compareFunction=ad,r=Qm):r=xg,t.setTexture2D(e||r,s)}function kb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_g,s)}function zb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||vg,s)}function Vb(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||yg,s)}function Hb(i){switch(i){case 5126:return Sb;case 35664:return wb;case 35665:return Tb;case 35666:return Ab;case 35674:return Eb;case 35675:return Rb;case 35676:return Cb;case 5124:case 35670:return Ib;case 35667:case 35671:return Pb;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return Nb;case 36294:return Ub;case 36295:return Fb;case 36296:return Ob;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return kb;case 35680:case 36300:case 36308:case 36293:return zb;case 36289:case 36303:case 36311:case 36292:return Vb}}function Gb(i,e){i.uniform1fv(this.addr,e)}function Wb(i,e){let t=na(e,this.size,2);i.uniform2fv(this.addr,t)}function Xb(i,e){let t=na(e,this.size,3);i.uniform3fv(this.addr,t)}function qb(i,e){let t=na(e,this.size,4);i.uniform4fv(this.addr,t)}function Yb(i,e){let t=na(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jb(i,e){let t=na(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kb(i,e){let t=na(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zb(i,e){i.uniform1iv(this.addr,e)}function Jb(i,e){i.uniform2iv(this.addr,e)}function $b(i,e){i.uniform3iv(this.addr,e)}function Qb(i,e){i.uniform4iv(this.addr,e)}function eM(i,e){i.uniform1uiv(this.addr,e)}function tM(i,e){i.uniform2uiv(this.addr,e)}function nM(i,e){i.uniform3uiv(this.addr,e)}function iM(i,e){i.uniform4uiv(this.addr,e)}function sM(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||xg,r[o])}function rM(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||_g,r[o])}function oM(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||vg,r[o])}function aM(i,e,t){let n=this.cache,s=e.length,r=lu(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||yg,r[o])}function lM(i){switch(i){case 5126:return Gb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Yb;case 35675:return jb;case 35676:return Kb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return $b;case 35669:case 35673:return Qb;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return oM;case 36289:case 36303:case 36311:case 36292:return aM}}var Md=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hb(t.type)}},Sd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lM(t.type)}},wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},bd=/(\w+)(\])?(\[|\.)?/g;function rg(i,e){i.seq.push(e),i.map[e.id]=e}function cM(i,e,t){let n=i.name,s=n.length;for(bd.lastIndex=0;;){let r=bd.exec(n),o=bd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){rg(t,c===void 0?new Md(a,i,e):new Sd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new wd(a),rg(t,u)),t=u}}}var ta=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);cM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function og(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hM=37297,uM=0;function fM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var ag=new rt;function dM(i){gt._getMatrix(ag,gt.workingColorSpace,i);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ga:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function lg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fM(i.getShaderSource(e),a)}else return r}function pM(i,e){let t=dM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mM(i,e){let t;switch(e){case pm:t="Linear";break;case mm:t="Reinhard";break;case gm:t="Cineon";break;case xm:t="ACESFilmic";break;case _m:t="AgX";break;case vm:t="Neutral";break;case ym:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ru=new N;function gM(){gt.getLuminanceCoefficients(ru);let i=ru.x.toFixed(4),e=ru.y.toFixed(4),t=ru.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function yM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _M(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Il(i){return i!==""}function cg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Td(i){return i.replace(vM,MM)}var bM=new Map;function MM(i,e){let t=lt[e];if(t===void 0){let n=bM.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Td(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ug(i){return i.replace(SM,wM)}function wM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function TM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Y0?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function AM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case kr:case zr:e="ENVMAP_TYPE_CUBE";break;case wl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===zr&&(e="ENVMAP_MODE_REFRACTION"),e}function RM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xh:e="ENVMAP_BLENDING_MULTIPLY";break;case fm:e="ENVMAP_BLENDING_MIX";break;case dm:e="ENVMAP_BLENDING_ADD";break}return e}function CM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function IM(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=TM(t),c=AM(t),h=EM(t),u=RM(t),f=CM(t),d=xM(t),m=yM(r),x=s.createProgram(),g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Il).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Il).join(`
`),p.length>0&&(p+=`
`)):(g=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),p=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?lt.tonemapping_pars_fragment:"",t.toneMapping!==bs?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),o=Td(o),o=cg(o,t),o=hg(o,t),a=Td(a),a=cg(a,t),a=hg(a,t),o=ug(o),a=ug(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+g+o,_=S+p+a,w=og(s,s.VERTEX_SHADER,y),E=og(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function M(A){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",B=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(E)||"",O=L.trim(),F=B.trim(),X=D.trim(),z=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,E);else{let K=lg(s,w,"vertex"),Z=lg(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+O+`
`+K+`
`+Z)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||X==="")&&(Q=!1);Q&&(A.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:X,prefix:p}})}s.deleteShader(w),s.deleteShader(E),T=new ta(s,x),v=_M(s,x)}let T;this.getUniforms=function(){return T===void 0&&M(this),T};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,hM)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=E,this}var PM=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ed(e),t.set(e,n)),n}},Ed=class{constructor(e){this.id=PM++,this.code=e,this.usedTimes=0}};function LM(i,e,t,n,s,r,o){let a=new Fo,l=new Ad,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,b,A,L,B){let D=L.fog,O=B.geometry,F=v.isMeshStandardMaterial?L.environment:null,X=(v.isMeshStandardMaterial?t:e).get(v.envMap||F),z=X&&X.mapping===wl?X.image.height:null,Q=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let K=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Z=K!==void 0?K.length:0,Ie=0;O.morphAttributes.position!==void 0&&(Ie=1),O.morphAttributes.normal!==void 0&&(Ie=2),O.morphAttributes.color!==void 0&&(Ie=3);let Ge,Oe,De,ee;if(Q){let pe=Ki[Q];Ge=pe.vertexShader,Oe=pe.fragmentShader}else Ge=v.vertexShader,Oe=v.fragmentShader,l.update(v),De=l.getVertexShaderID(v),ee=l.getFragmentShaderID(v);let se=i.getRenderTarget(),be=i.state.buffers.depth.getReversed(),Pe=B.isInstancedMesh===!0,Te=B.isBatchedMesh===!0,Ke=!!v.map,yt=!!v.matcap,U=!!X,ae=!!v.aoMap,re=!!v.lightMap,ne=!!v.bumpMap,te=!!v.normalMap,ve=!!v.displacementMap,ie=!!v.emissiveMap,_e=!!v.metalnessMap,We=!!v.roughnessMap,Xe=v.anisotropy>0,I=v.clearcoat>0,R=v.dispersion>0,W=v.iridescence>0,Y=v.sheen>0,le=v.transmission>0,J=Xe&&!!v.anisotropyMap,Ne=I&&!!v.clearcoatMap,ye=I&&!!v.clearcoatNormalMap,Ae=I&&!!v.clearcoatRoughnessMap,Be=W&&!!v.iridescenceMap,he=W&&!!v.iridescenceThicknessMap,Se=Y&&!!v.sheenColorMap,qe=Y&&!!v.sheenRoughnessMap,ze=!!v.specularMap,Ee=!!v.specularColorMap,st=!!v.specularIntensityMap,k=le&&!!v.transmissionMap,me=le&&!!v.thicknessMap,Me=!!v.gradientMap,Ue=!!v.alphaMap,de=v.alphaTest>0,oe=!!v.alphaHash,P=!!v.extensions,V=bs;v.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(V=i.toneMapping);let $={shaderID:Q,shaderType:v.type,shaderName:v.name,vertexShader:Ge,fragmentShader:Oe,defines:v.defines,customVertexShaderID:De,customFragmentShaderID:ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Te,batchingColor:Te&&B._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&B.instanceColor!==null,instancingMorph:Pe&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:_n,alphaToCoverage:!!v.alphaToCoverage,map:Ke,matcap:yt,envMap:U,envMapMode:U&&X.mapping,envMapCubeUVHeight:z,aoMap:ae,lightMap:re,bumpMap:ne,normalMap:te,displacementMap:f&&ve,emissiveMap:ie,normalMapObjectSpace:te&&v.normalMapType===Rm,normalMapTangentSpace:te&&v.normalMapType===nu,metalnessMap:_e,roughnessMap:We,anisotropy:Xe,anisotropyMap:J,clearcoat:I,clearcoatMap:Ne,clearcoatNormalMap:ye,clearcoatRoughnessMap:Ae,dispersion:R,iridescence:W,iridescenceMap:Be,iridescenceThicknessMap:he,sheen:Y,sheenColorMap:Se,sheenRoughnessMap:qe,specularMap:ze,specularColorMap:Ee,specularIntensityMap:st,transmission:le,transmissionMap:k,thicknessMap:me,gradientMap:Me,opaque:v.transparent===!1&&v.blending===vr&&v.alphaToCoverage===!1,alphaMap:Ue,alphaTest:de,alphaHash:oe,combine:v.combine,mapUv:Ke&&x(v.map.channel),aoMapUv:ae&&x(v.aoMap.channel),lightMapUv:re&&x(v.lightMap.channel),bumpMapUv:ne&&x(v.bumpMap.channel),normalMapUv:te&&x(v.normalMap.channel),displacementMapUv:ve&&x(v.displacementMap.channel),emissiveMapUv:ie&&x(v.emissiveMap.channel),metalnessMapUv:_e&&x(v.metalnessMap.channel),roughnessMapUv:We&&x(v.roughnessMap.channel),anisotropyMapUv:J&&x(v.anisotropyMap.channel),clearcoatMapUv:Ne&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:ye&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:qe&&x(v.sheenRoughnessMap.channel),specularMapUv:ze&&x(v.specularMap.channel),specularColorMapUv:Ee&&x(v.specularColorMap.channel),specularIntensityMapUv:st&&x(v.specularIntensityMap.channel),transmissionMapUv:k&&x(v.transmissionMap.channel),thicknessMapUv:me&&x(v.thicknessMap.channel),alphaMapUv:Ue&&x(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(te||Xe),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!O.attributes.uv&&(Ke||Ue),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.flatShading===!0&&v.wireframe===!1,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:be,skinning:B.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:Ie,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:Ke&&v.map.isVideoTexture===!0&&gt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:ie&&v.emissiveMap.isVideoTexture===!0&&gt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:P&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&v.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$}function p(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(S(b,v),y(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function S(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function y(v,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),v.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),v.push(a.mask)}function _(v){let b=m[v.type],A;if(b){let L=Ki[b];A=km.clone(L.uniforms)}else A=v.uniforms;return A}function w(v,b){let A;for(let L=0,B=h.length;L<B;L++){let D=h[L];if(D.cacheKey===b){A=D,++A.usedTimes;break}}return A===void 0&&(A=new IM(i,b,v,r),h.push(A)),A}function E(v){if(--v.usedTimes===0){let b=h.indexOf(v);h[b]=h[h.length-1],h.pop(),v.destroy()}}function M(v){l.remove(v)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:M,programs:h,dispose:T}}function DM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function NM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function dg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||NM),n.length>1&&n.sort(f||dg),s.length>1&&s.sort(f||dg)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function UM(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new pg,i.set(n,[o])):s>=r.length?(o=new pg,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function FM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ke};break;case"SpotLight":t={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function OM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var BM=0;function kM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zM(i){let e=new FM,t=OM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new N);let s=new N,r=new it,o=new it;function a(c){let h=0,u=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,S=0,y=0,_=0,w=0,E=0,M=0;c.sort(kM);for(let v=0,b=c.length;v<b;v++){let A=c[v],L=A.color,B=A.intensity,D=A.distance,O=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=L.r*B,u+=L.g*B,f+=L.b*B;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],B);M++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,z=t.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=A.shadow.matrix,S++}n.directional[d]=F,d++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(L).multiplyScalar(B),F.distance=D,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let X=A.shadow;if(A.map&&(n.spotLightMap[w]=A.map,w++,X.updateMatrices(A),A.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let z=t.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,_++}x++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(L).multiplyScalar(B),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=F,g++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let X=A.shadow,z=t.get(A);z.shadowIntensity=X.intensity,z.shadowBias=X.bias,z.shadowNormalBias=X.normalBias,z.shadowRadius=X.radius,z.shadowMapSize=X.mapSize,z.shadowCameraNear=X.camera.near,z.shadowCameraFar=X.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=A.shadow.matrix,y++}n.point[m]=F,m++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(B),F.groundColor.copy(A.groundColor).multiplyScalar(B),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.directionalLength!==d||T.pointLength!==m||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==S||T.numPointShadows!==y||T.numSpotShadows!==_||T.numSpotMaps!==w||T.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=M,T.directionalLength=d,T.pointLength=m,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=S,T.numPointShadows=y,T.numSpotShadows=_,T.numSpotMaps=w,T.numLightProbes=M,n.version=BM++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function mg(i){let e=new zM(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function VM(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new mg(i),e.set(s,[a])):r>=o.length?(a=new mg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
}`;function WM(i,e,t){let n=new ko,s=new ue,r=new ue,o=new xt,a=new eh({depthPacking:Em}),l=new th,c={},h=t.maxTextureSize,u={[Qn]:vn,[vn]:Qn,[Ft]:Ft},f=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:HM,fragmentShader:GM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Mt;m.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new dt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kf;let p=this.type;this.render=function(E,M,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let v=i.getRenderTarget(),b=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(vs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=p!==ji&&this.type===ji,D=p===ji&&this.type!==ji;for(let O=0,F=E.length;O<F;O++){let X=E[O],z=X.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||B===!0||D===!0){let Z=this.type!==ji?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new fi(s.x,s.y,Z),z.map.texture.name=X.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let K=z.getViewportCount();for(let Z=0;Z<K;Z++){let Ie=z.getViewport(Z);o.set(r.x*Ie.x,r.y*Ie.y,r.x*Ie.z,r.y*Ie.w),L.viewport(o),z.updateMatrices(X,Z),n=z.getFrustum(),_(M,T,z.camera,X,this.type)}z.isPointLightShadow!==!0&&this.type===ji&&S(z,T),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,b,A)};function S(E,M){let T=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new fi(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(M,null,T,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(M,null,T,d,x,null)}function y(E,M,T,v){let b=null,A=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)b=A;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let L=b.uuid,B=M.uuid,D=c[L];D===void 0&&(D={},c[L]=D);let O=D[B];O===void 0&&(O=b.clone(),D[B]=O,M.addEventListener("dispose",w)),b=O}if(b.visible=M.visible,b.wireframe=M.wireframe,v===ji?b.side=M.shadowSide!==null?M.shadowSide:M.side:b.side=M.shadowSide!==null?M.shadowSide:u[M.side],b.alphaMap=M.alphaMap,b.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,b.map=M.map,b.clipShadows=M.clipShadows,b.clippingPlanes=M.clippingPlanes,b.clipIntersection=M.clipIntersection,b.displacementMap=M.displacementMap,b.displacementScale=M.displacementScale,b.displacementBias=M.displacementBias,b.wireframeLinewidth=M.wireframeLinewidth,b.linewidth=M.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=T}return b}function _(E,M,T,v,b){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ji)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let B=e.update(E),D=E.material;if(Array.isArray(D)){let O=B.groups;for(let F=0,X=O.length;F<X;F++){let z=O[F],Q=D[z.materialIndex];if(Q&&Q.visible){let K=y(E,Q,v,b);E.onBeforeShadow(i,E,M,T,B,K,z),i.renderBufferDirect(T,null,B,K,E,z),E.onAfterShadow(i,E,M,T,B,K,z)}}}else if(D.visible){let O=y(E,D,v,b);E.onBeforeShadow(i,E,M,T,B,O,null),i.renderBufferDirect(T,null,B,O,E,null),E.onAfterShadow(i,E,M,T,B,O,null)}}let L=E.children;for(let B=0,D=L.length;B<D;B++)_(L[B],M,T,v,b)}function w(E){E.target.removeEventListener("dispose",w);for(let T in c){let v=c[T],b=E.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var XM={[hh]:uh,[fh]:mh,[dh]:gh,[br]:ph,[uh]:hh,[mh]:fh,[gh]:dh,[ph]:br};function qM(i,e){function t(){let k=!1,me=new xt,Me=null,Ue=new xt(0,0,0,0);return{setMask:function(de){Me!==de&&!k&&(i.colorMask(de,de,de,de),Me=de)},setLocked:function(de){k=de},setClear:function(de,oe,P,V,$){$===!0&&(de*=V,oe*=V,P*=V),me.set(de,oe,P,V),Ue.equals(me)===!1&&(i.clearColor(de,oe,P,V),Ue.copy(me))},reset:function(){k=!1,Me=null,Ue.set(-1,0,0,0)}}}function n(){let k=!1,me=!1,Me=null,Ue=null,de=null;return{setReversed:function(oe){if(me!==oe){let P=e.get("EXT_clip_control");oe?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),me=oe;let V=de;de=null,this.setClear(V)}},getReversed:function(){return me},setTest:function(oe){oe?se(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(oe){Me!==oe&&!k&&(i.depthMask(oe),Me=oe)},setFunc:function(oe){if(me&&(oe=XM[oe]),Ue!==oe){switch(oe){case hh:i.depthFunc(i.NEVER);break;case uh:i.depthFunc(i.ALWAYS);break;case fh:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case dh:i.depthFunc(i.EQUAL);break;case ph:i.depthFunc(i.GEQUAL);break;case mh:i.depthFunc(i.GREATER);break;case gh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=oe}},setLocked:function(oe){k=oe},setClear:function(oe){de!==oe&&(me&&(oe=1-oe),i.clearDepth(oe),de=oe)},reset:function(){k=!1,Me=null,Ue=null,de=null,me=!1}}}function s(){let k=!1,me=null,Me=null,Ue=null,de=null,oe=null,P=null,V=null,$=null;return{setTest:function(pe){k||(pe?se(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(pe){me!==pe&&!k&&(i.stencilMask(pe),me=pe)},setFunc:function(pe,we,xe){(Me!==pe||Ue!==we||de!==xe)&&(i.stencilFunc(pe,we,xe),Me=pe,Ue=we,de=xe)},setOp:function(pe,we,xe){(oe!==pe||P!==we||V!==xe)&&(i.stencilOp(pe,we,xe),oe=pe,P=we,V=xe)},setLocked:function(pe){k=pe},setClear:function(pe){$!==pe&&(i.clearStencil(pe),$=pe)},reset:function(){k=!1,me=null,Me=null,Ue=null,de=null,oe=null,P=null,V=null,$=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,S=null,y=null,_=null,w=null,E=null,M=new ke(0,0,0),T=0,v=!1,b=null,A=null,L=null,B=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=X>=1):z.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=X>=2);let Q=null,K={},Z=i.getParameter(i.SCISSOR_BOX),Ie=i.getParameter(i.VIEWPORT),Ge=new xt().fromArray(Z),Oe=new xt().fromArray(Ie);function De(k,me,Me,Ue){let de=new Uint8Array(4),oe=i.createTexture();i.bindTexture(k,oe),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let P=0;P<Me;P++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(me+P,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return oe}let ee={};ee[i.TEXTURE_2D]=De(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=De(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=De(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=De(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(br),ne(!1),te(jf),se(i.CULL_FACE),ae(vs);function se(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function be(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Pe(k,me){return u[k]!==me?(i.bindFramebuffer(k,me),u[k]=me,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function Te(k,me){let Me=d,Ue=!1;if(k){Me=f.get(me),Me===void 0&&(Me=[],f.set(me,Me));let de=k.textures;if(Me.length!==de.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,P=de.length;oe<P;oe++)Me[oe]=i.COLOR_ATTACHMENT0+oe;Me.length=de.length,Ue=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Me)}function Ke(k){return m!==k?(i.useProgram(k),m=k,!0):!1}let yt={[ks]:i.FUNC_ADD,[K0]:i.FUNC_SUBTRACT,[Z0]:i.FUNC_REVERSE_SUBTRACT};yt[J0]=i.MIN,yt[$0]=i.MAX;let U={[Q0]:i.ZERO,[em]:i.ONE,[tm]:i.SRC_COLOR,[kc]:i.SRC_ALPHA,[am]:i.SRC_ALPHA_SATURATE,[rm]:i.DST_COLOR,[im]:i.DST_ALPHA,[nm]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[om]:i.ONE_MINUS_DST_COLOR,[sm]:i.ONE_MINUS_DST_ALPHA,[lm]:i.CONSTANT_COLOR,[cm]:i.ONE_MINUS_CONSTANT_COLOR,[hm]:i.CONSTANT_ALPHA,[um]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(k,me,Me,Ue,de,oe,P,V,$,pe){if(k===vs){x===!0&&(be(i.BLEND),x=!1);return}if(x===!1&&(se(i.BLEND),x=!0),k!==j0){if(k!==g||pe!==v){if((p!==ks||_!==ks)&&(i.blendEquation(i.FUNC_ADD),p=ks,_=ks),pe)switch(k){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFunc(i.ONE,i.ONE);break;case Zf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,w=null,E=null,M.set(0,0,0),T=0,g=k,v=pe}return}de=de||me,oe=oe||Me,P=P||Ue,(me!==p||de!==_)&&(i.blendEquationSeparate(yt[me],yt[de]),p=me,_=de),(Me!==S||Ue!==y||oe!==w||P!==E)&&(i.blendFuncSeparate(U[Me],U[Ue],U[oe],U[P]),S=Me,y=Ue,w=oe,E=P),(V.equals(M)===!1||$!==T)&&(i.blendColor(V.r,V.g,V.b,$),M.copy(V),T=$),g=k,v=!1}function re(k,me){k.side===Ft?be(i.CULL_FACE):se(i.CULL_FACE);let Me=k.side===vn;me&&(Me=!Me),ne(Me),k.blending===vr&&k.transparent===!1?ae(vs):ae(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let Ue=k.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),ie(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function te(k){k!==X0?(se(i.CULL_FACE),k!==A&&(k===jf?i.cullFace(i.BACK):k===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),A=k}function ve(k){k!==L&&(F&&i.lineWidth(k),L=k)}function ie(k,me,Me){k?(se(i.POLYGON_OFFSET_FILL),(B!==me||D!==Me)&&(i.polygonOffset(me,Me),B=me,D=Me)):be(i.POLYGON_OFFSET_FILL)}function _e(k){k?se(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function We(k){k===void 0&&(k=i.TEXTURE0+O-1),Q!==k&&(i.activeTexture(k),Q=k)}function Xe(k,me,Me){Me===void 0&&(Q===null?Me=i.TEXTURE0+O-1:Me=Q);let Ue=K[Me];Ue===void 0&&(Ue={type:void 0,texture:void 0},K[Me]=Ue),(Ue.type!==k||Ue.texture!==me)&&(Q!==Me&&(i.activeTexture(Me),Q=Me),i.bindTexture(k,me||ee[k]),Ue.type=k,Ue.texture=me)}function I(){let k=K[Q];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ye(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ae(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Se(k){Ge.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Ge.copy(k))}function qe(k){Oe.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Oe.copy(k))}function ze(k,me){let Me=c.get(me);Me===void 0&&(Me=new WeakMap,c.set(me,Me));let Ue=Me.get(k);Ue===void 0&&(Ue=i.getUniformBlockIndex(me,k.name),Me.set(k,Ue))}function Ee(k,me){let Ue=c.get(me).get(k);l.get(me)!==Ue&&(i.uniformBlockBinding(me,Ue,k.__bindingPointIndex),l.set(me,Ue))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,K={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,S=null,y=null,_=null,w=null,E=null,M=new ke(0,0,0),T=0,v=!1,b=null,A=null,L=null,B=null,D=null,Ge.set(0,0,i.canvas.width,i.canvas.height),Oe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:be,bindFramebuffer:Pe,drawBuffers:Te,useProgram:Ke,setBlending:ae,setMaterial:re,setFlipSided:ne,setCullFace:te,setLineWidth:ve,setPolygonOffset:ie,setScissorTest:_e,activeTexture:We,bindTexture:Xe,unbindTexture:I,compressedTexImage2D:R,compressedTexImage3D:W,texImage2D:Be,texImage3D:he,updateUBOMapping:ze,uniformBlockBinding:Ee,texStorage2D:ye,texStorage3D:Ae,texSubImage2D:Y,texSubImage3D:le,compressedTexSubImage2D:J,compressedTexSubImage3D:Ne,scissor:Se,viewport:qe,reset:st}}function YM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,R){return d?new OffscreenCanvas(I,R):Do("canvas")}function x(I,R,W){let Y=1,le=Xe(I);if((le.width>W||le.height>W)&&(Y=W/Math.max(le.width,le.height)),Y<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let J=Math.floor(Y*le.width),Ne=Math.floor(Y*le.height);u===void 0&&(u=m(J,Ne));let ye=R?m(J,Ne):u;return ye.width=J,ye.height=Ne,ye.getContext("2d").drawImage(I,0,0,J,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+J+"x"+Ne+")."),ye}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,R,W,Y,le=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let J=R;if(R===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),R===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),R===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),R===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),R===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),R===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),R===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),R===i.RGBA){let Ne=le?Ga:gt.getTransfer(Y);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=Ne===Ct?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(I,R){let W;return I?R===null||R===qs||R===Ko?W=i.DEPTH24_STENCIL8:R===pi?W=i.DEPTH32F_STENCIL8:R===Yo&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===qs||R===Ko?W=i.DEPTH_COMPONENT24:R===pi?W=i.DEPTH_COMPONENT32F:R===Yo&&(W=i.DEPTH_COMPONENT16),W}function w(I,R){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==xn&&I.minFilter!==yn?Math.log2(Math.max(R.width,R.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?R.mipmaps.length:1}function E(I){let R=I.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&h.delete(R)}function M(I){let R=I.target;R.removeEventListener("dispose",M),b(R)}function T(I){let R=n.get(I);if(R.__webglInit===void 0)return;let W=I.source,Y=f.get(W);if(Y){let le=Y[R.__cacheKey];le.usedTimes--,le.usedTimes===0&&v(I),Object.keys(Y).length===0&&f.delete(W)}n.remove(I)}function v(I){let R=n.get(I);i.deleteTexture(R.__webglTexture);let W=I.source,Y=f.get(W);delete Y[R.__cacheKey],o.memory.textures--}function b(I){let R=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(R.__webglFramebuffer[Y]))for(let le=0;le<R.__webglFramebuffer[Y].length;le++)i.deleteFramebuffer(R.__webglFramebuffer[Y][le]);else i.deleteFramebuffer(R.__webglFramebuffer[Y]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Y])}else{if(Array.isArray(R.__webglFramebuffer))for(let Y=0;Y<R.__webglFramebuffer.length;Y++)i.deleteFramebuffer(R.__webglFramebuffer[Y]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Y=0;Y<R.__webglColorRenderbuffer.length;Y++)R.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Y]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let W=I.textures;for(let Y=0,le=W.length;Y<le;Y++){let J=n.get(W[Y]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(W[Y])}n.remove(I)}let A=0;function L(){A=0}function B(){let I=A;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),A+=1,I}function D(I){let R=[];return R.push(I.wrapS),R.push(I.wrapT),R.push(I.wrapR||0),R.push(I.magFilter),R.push(I.minFilter),R.push(I.anisotropy),R.push(I.internalFormat),R.push(I.format),R.push(I.type),R.push(I.generateMipmaps),R.push(I.premultiplyAlpha),R.push(I.flipY),R.push(I.unpackAlignment),R.push(I.colorSpace),R.join()}function O(I,R){let W=n.get(I);if(I.isVideoTexture&&_e(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let Y=I.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(W,I,R);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+R)}function F(I,R){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ee(W,I,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+R)}function X(I,R){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){ee(W,I,R);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+R)}function z(I,R){let W=n.get(I);if(I.version>0&&W.__version!==I.version){se(W,I,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+R)}let Q={[Bi]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Po]:i.MIRRORED_REPEAT},K={[xn]:i.NEAREST,[vh]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[qo]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},Z={[Cm]:i.NEVER,[Um]:i.ALWAYS,[Im]:i.LESS,[ad]:i.LEQUAL,[Pm]:i.EQUAL,[Nm]:i.GEQUAL,[Lm]:i.GREATER,[Dm]:i.NOTEQUAL};function Ie(I,R){if(R.type===pi&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===yn||R.magFilter===qo||R.magFilter===Vr||R.magFilter===ni||R.minFilter===yn||R.minFilter===qo||R.minFilter===Vr||R.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,Q[R.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Q[R.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Q[R.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,K[R.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,K[R.minFilter]),R.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Z[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==Vr&&R.minFilter!==ni||R.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Ge(I,R){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,R.addEventListener("dispose",E));let Y=R.source,le=f.get(Y);le===void 0&&(le={},f.set(Y,le));let J=D(R);if(J!==I.__cacheKey){le[J]===void 0&&(le[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),le[J].usedTimes++;let Ne=le[I.__cacheKey];Ne!==void 0&&(le[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&v(R)),I.__cacheKey=J,I.__webglTexture=le[J].texture}return W}function Oe(I,R,W){return Math.floor(Math.floor(I/W)/R)}function De(I,R,W,Y){let J=I.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,W,Y,R.data);else{J.sort((he,Se)=>he.start-Se.start);let Ne=0;for(let he=1;he<J.length;he++){let Se=J[Ne],qe=J[he],ze=Se.start+Se.count,Ee=Oe(qe.start,R.width,4),st=Oe(Se.start,R.width,4);qe.start<=ze+1&&Ee===st&&Oe(qe.start+qe.count-1,R.width,4)===Ee?Se.count=Math.max(Se.count,qe.start+qe.count-Se.start):(++Ne,J[Ne]=qe)}J.length=Ne+1;let ye=i.getParameter(i.UNPACK_ROW_LENGTH),Ae=i.getParameter(i.UNPACK_SKIP_PIXELS),Be=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let he=0,Se=J.length;he<Se;he++){let qe=J[he],ze=Math.floor(qe.start/4),Ee=Math.ceil(qe.count/4),st=ze%R.width,k=Math.floor(ze/R.width),me=Ee,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),t.texSubImage2D(i.TEXTURE_2D,0,st,k,me,Me,W,Y,R.data)}I.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ye),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),i.pixelStorei(i.UNPACK_SKIP_ROWS,Be)}}function ee(I,R,W){let Y=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Y=i.TEXTURE_3D);let le=Ge(I,R),J=R.source;t.bindTexture(Y,I.__webglTexture,i.TEXTURE0+W);let Ne=n.get(J);if(J.version!==Ne.__version||le===!0){t.activeTexture(i.TEXTURE0+W);let ye=gt.getPrimaries(gt.workingColorSpace),Ae=R.colorSpace===Ms?null:gt.getPrimaries(R.colorSpace),Be=R.colorSpace===Ms||ye===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let he=x(R.image,!1,s.maxTextureSize);he=We(R,he);let Se=r.convert(R.format,R.colorSpace),qe=r.convert(R.type),ze=y(R.internalFormat,Se,qe,R.colorSpace,R.isVideoTexture);Ie(Y,R);let Ee,st=R.mipmaps,k=R.isVideoTexture!==!0,me=Ne.__version===void 0||le===!0,Me=J.dataReady,Ue=w(R,he);if(R.isDepthTexture)ze=_(R.format===Zo,R.type),me&&(k?t.texStorage2D(i.TEXTURE_2D,1,ze,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ze,he.width,he.height,0,Se,qe,null));else if(R.isDataTexture)if(st.length>0){k&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,st[0].width,st[0].height);for(let de=0,oe=st.length;de<oe;de++)Ee=st[de],k?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Se,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Se,qe,Ee.data);R.generateMipmaps=!1}else k?(me&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,he.width,he.height),Me&&De(R,he,Se,qe)):t.texImage2D(i.TEXTURE_2D,0,ze,he.width,he.height,0,Se,qe,he.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){k&&me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ze,st[0].width,st[0].height,he.depth);for(let de=0,oe=st.length;de<oe;de++)if(Ee=st[de],R.format!==ii)if(Se!==null)if(k){if(Me)if(R.layerUpdates.size>0){let P=md(Ee.width,Ee.height,R.format,R.type);for(let V of R.layerUpdates){let $=Ee.data.subarray(V*P/Ee.data.BYTES_PER_ELEMENT,(V+1)*P/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,V,Ee.width,Ee.height,1,Se,$)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Se,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ze,Ee.width,Ee.height,he.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,he.depth,Se,qe,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ze,Ee.width,Ee.height,he.depth,0,Se,qe,Ee.data)}else{k&&me&&t.texStorage2D(i.TEXTURE_2D,Ue,ze,st[0].width,st[0].height);for(let de=0,oe=st.length;de<oe;de++)Ee=st[de],R.format!==ii?Se!==null?k?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Se,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Se,qe,Ee.data):t.texImage2D(i.TEXTURE_2D,de,ze,Ee.width,Ee.height,0,Se,qe,Ee.data)}else if(R.isDataArrayTexture)if(k){if(me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,ze,he.width,he.height,he.depth),Me)if(R.layerUpdates.size>0){let de=md(he.width,he.height,R.format,R.type);for(let oe of R.layerUpdates){let P=he.data.subarray(oe*de/he.data.BYTES_PER_ELEMENT,(oe+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,he.width,he.height,1,Se,qe,P)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,qe,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,he.width,he.height,he.depth,0,Se,qe,he.data);else if(R.isData3DTexture)k?(me&&t.texStorage3D(i.TEXTURE_3D,Ue,ze,he.width,he.height,he.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,qe,he.data)):t.texImage3D(i.TEXTURE_3D,0,ze,he.width,he.height,he.depth,0,Se,qe,he.data);else if(R.isFramebufferTexture){if(me)if(k)t.texStorage2D(i.TEXTURE_2D,Ue,ze,he.width,he.height);else{let de=he.width,oe=he.height;for(let P=0;P<Ue;P++)t.texImage2D(i.TEXTURE_2D,P,ze,de,oe,0,Se,qe,null),de>>=1,oe>>=1}}else if(st.length>0){if(k&&me){let de=Xe(st[0]);t.texStorage2D(i.TEXTURE_2D,Ue,ze,de.width,de.height)}for(let de=0,oe=st.length;de<oe;de++)Ee=st[de],k?Me&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se,qe,Ee):t.texImage2D(i.TEXTURE_2D,de,ze,Se,qe,Ee);R.generateMipmaps=!1}else if(k){if(me){let de=Xe(he);t.texStorage2D(i.TEXTURE_2D,Ue,ze,de.width,de.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,qe,he)}else t.texImage2D(i.TEXTURE_2D,0,ze,Se,qe,he);g(R)&&p(Y),Ne.__version=J.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function se(I,R,W){if(R.image.length!==6)return;let Y=Ge(I,R),le=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let J=n.get(le);if(le.version!==J.__version||Y===!0){t.activeTexture(i.TEXTURE0+W);let Ne=gt.getPrimaries(gt.workingColorSpace),ye=R.colorSpace===Ms?null:gt.getPrimaries(R.colorSpace),Ae=R.colorSpace===Ms||Ne===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Be=R.isCompressedTexture||R.image[0].isCompressedTexture,he=R.image[0]&&R.image[0].isDataTexture,Se=[];for(let oe=0;oe<6;oe++)!Be&&!he?Se[oe]=x(R.image[oe],!0,s.maxCubemapSize):Se[oe]=he?R.image[oe].image:R.image[oe],Se[oe]=We(R,Se[oe]);let qe=Se[0],ze=r.convert(R.format,R.colorSpace),Ee=r.convert(R.type),st=y(R.internalFormat,ze,Ee,R.colorSpace),k=R.isVideoTexture!==!0,me=J.__version===void 0||Y===!0,Me=le.dataReady,Ue=w(R,qe);Ie(i.TEXTURE_CUBE_MAP,R);let de;if(Be){k&&me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,st,qe.width,qe.height);for(let oe=0;oe<6;oe++){de=Se[oe].mipmaps;for(let P=0;P<de.length;P++){let V=de[P];R.format!==ii?ze!==null?k?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P,0,0,V.width,V.height,ze,V.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P,st,V.width,V.height,0,V.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P,0,0,V.width,V.height,ze,Ee,V.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P,st,V.width,V.height,0,ze,Ee,V.data)}}}else{if(de=R.mipmaps,k&&me){de.length>0&&Ue++;let oe=Xe(Se[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,st,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(he){k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Se[oe].width,Se[oe].height,ze,Ee,Se[oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,Se[oe].width,Se[oe].height,0,ze,Ee,Se[oe].data);for(let P=0;P<de.length;P++){let $=de[P].image[oe].image;k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P+1,0,0,$.width,$.height,ze,Ee,$.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P+1,st,$.width,$.height,0,ze,Ee,$.data)}}else{k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ze,Ee,Se[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,st,ze,Ee,Se[oe]);for(let P=0;P<de.length;P++){let V=de[P];k?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P+1,0,0,ze,Ee,V.image[oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,P+1,st,ze,Ee,V.image[oe])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),J.__version=le.version,R.onUpdate&&R.onUpdate(R)}I.__version=R.version}function be(I,R,W,Y,le,J){let Ne=r.convert(W.format,W.colorSpace),ye=r.convert(W.type),Ae=y(W.internalFormat,Ne,ye,W.colorSpace),Be=n.get(R),he=n.get(W);if(he.__renderTarget=R,!Be.__hasExternalTextures){let Se=Math.max(1,R.width>>J),qe=Math.max(1,R.height>>J);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,J,Ae,Se,qe,R.depth,0,Ne,ye,null):t.texImage2D(le,J,Ae,Se,qe,0,Ne,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,le,he.__webglTexture,0,ve(R)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,le,he.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(I,R,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),R.depthBuffer){let Y=R.depthTexture,le=Y&&Y.isDepthTexture?Y.type:null,J=_(R.stencilBuffer,le),Ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ve(R);ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,J,R.width,R.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,J,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,J,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,I)}else{let Y=R.textures;for(let le=0;le<Y.length;le++){let J=Y[le],Ne=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Ae=y(J.internalFormat,Ne,ye,J.colorSpace),Be=ve(R);W&&ie(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ae,R.width,R.height):ie(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be,Ae,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(I,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(R.depthTexture);Y.__renderTarget=R,(!Y.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),O(R.depthTexture,0);let le=Y.__webglTexture,J=ve(R);if(R.depthTexture.format===Lo)ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,le,0);else if(R.depthTexture.format===Zo)ie(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ke(I){let R=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==I.depthTexture){let Y=I.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Y){let le=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Y.removeEventListener("dispose",le)};Y.addEventListener("dispose",le),R.__depthDisposeCallback=le}R.__boundDepthTexture=Y}if(I.depthTexture&&!R.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Y=I.texture.mipmaps;Y&&Y.length>0?Te(R.__webglFramebuffer[0],I):Te(R.__webglFramebuffer,I)}else if(W){R.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Y]),R.__webglDepthbuffer[Y]===void 0)R.__webglDepthbuffer[Y]=i.createRenderbuffer(),Pe(R.__webglDepthbuffer[Y],I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}else{let Y=I.texture.mipmaps;if(Y&&Y.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Pe(R.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(I,R,W){let Y=n.get(I);R!==void 0&&be(Y.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ke(I)}function U(I){let R=I.texture,W=n.get(I),Y=n.get(R);I.addEventListener("dispose",M);let le=I.textures,J=I.isWebGLCubeRenderTarget===!0,Ne=le.length>1;if(Ne||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=R.version,o.memory.textures++),J){W.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer[ye]=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)W.__webglFramebuffer[ye][Ae]=i.createFramebuffer()}else W.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){W.__webglFramebuffer=[];for(let ye=0;ye<R.mipmaps.length;ye++)W.__webglFramebuffer[ye]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let ye=0,Ae=le.length;ye<Ae;ye++){let Be=n.get(le[ye]);Be.__webglTexture===void 0&&(Be.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&ie(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ye=0;ye<le.length;ye++){let Ae=le[ye];W.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ye]);let Be=r.convert(Ae.format,Ae.colorSpace),he=r.convert(Ae.type),Se=y(Ae.internalFormat,Be,he,Ae.colorSpace,I.isXRRenderTarget===!0),qe=ve(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,Se,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,W.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ie(i.TEXTURE_CUBE_MAP,R);for(let ye=0;ye<6;ye++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)be(W.__webglFramebuffer[ye][Ae],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ae);else be(W.__webglFramebuffer[ye],I,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let ye=0,Ae=le.length;ye<Ae;ye++){let Be=le[ye],he=n.get(Be),Se=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Se=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,he.__webglTexture),Ie(Se,Be),be(W.__webglFramebuffer,I,Be,i.COLOR_ATTACHMENT0+ye,Se,0),g(Be)&&p(Se)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ye=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Y.__webglTexture),Ie(ye,R),R.mipmaps&&R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)be(W.__webglFramebuffer[Ae],I,R,i.COLOR_ATTACHMENT0,ye,Ae);else be(W.__webglFramebuffer,I,R,i.COLOR_ATTACHMENT0,ye,0);g(R)&&p(ye),t.unbindTexture()}I.depthBuffer&&Ke(I)}function ae(I){let R=I.textures;for(let W=0,Y=R.length;W<Y;W++){let le=R[W];if(g(le)){let J=S(I),Ne=n.get(le).__webglTexture;t.bindTexture(J,Ne),p(J),t.unbindTexture()}}}let re=[],ne=[];function te(I){if(I.samples>0){if(ie(I)===!1){let R=I.textures,W=I.width,Y=I.height,le=i.COLOR_BUFFER_BIT,J=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(I),ye=R.length>1;if(ye)for(let Be=0;Be<R.length;Be++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);let Ae=I.texture.mipmaps;Ae&&Ae.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Be=0;Be<R.length;Be++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let he=n.get(R[Be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,W,Y,0,0,W,Y,le,i.NEAREST),l===!0&&(re.length=0,ne.length=0,re.push(i.COLOR_ATTACHMENT0+Be),I.depthBuffer&&I.resolveDepthBuffer===!1&&(re.push(J),ne.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Be=0;Be<R.length;Be++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Be]);let he=n.get(R[Be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Be,i.TEXTURE_2D,he,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let R=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ve(I){return Math.min(s.maxSamples,I.samples)}function ie(I){let R=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function _e(I){let R=o.render.frame;h.get(I)!==R&&(h.set(I,R),I.update())}function We(I,R){let W=I.colorSpace,Y=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==_n&&W!==Ms&&(gt.getTransfer(W)===Ct?(Y!==ii||le!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),R}function Xe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=L,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=z,this.rebindTextures=yt,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=Ke,this.setupFrameBufferTexture=be,this.useMultisampledRTT=ie}function jM(i,e){function t(n,s=Ms){let r,o=gt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Mh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===td)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qf)return i.BYTE;if(n===ed)return i.SHORT;if(n===Yo)return i.UNSIGNED_SHORT;if(n===bh)return i.INT;if(n===qs)return i.UNSIGNED_INT;if(n===pi)return i.FLOAT;if(n===jo)return i.HALF_FLOAT;if(n===id)return i.ALPHA;if(n===sd)return i.RGB;if(n===ii)return i.RGBA;if(n===Lo)return i.DEPTH_COMPONENT;if(n===Zo)return i.DEPTH_STENCIL;if(n===Jo)return i.RED;if(n===wh)return i.RED_INTEGER;if(n===rd)return i.RG;if(n===Th)return i.RG_INTEGER;if(n===Ah)return i.RGBA_INTEGER;if(n===Tl||n===Al||n===El||n===Rl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eh||n===Rh||n===Ch||n===Ih)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ch)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ih)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ph||n===Lh||n===Dh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ph||n===Lh)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===kh||n===zh||n===Vh||n===Hh||n===Gh||n===Wh||n===Xh||n===qh||n===Yh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Nh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Bh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Wh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Xh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yh)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jh||n===Kh||n===Zh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===jh)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jh||n===$h||n===Qh||n===eu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===eu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ko?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var KM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZM=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $a(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zt({vertexShader:KM,fragmentShader:ZM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new Gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cd=class extends ki{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Rd,p={},S=t.getContextAttributes(),y=null,_=null,w=[],E=[],M=new ue,T=null,v=new Qt;v.viewport=new xt;let b=new Qt;b.viewport=new xt;let A=[v,b],L=new ah,B=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let se=w[ee];return se===void 0&&(se=new Oo,w[ee]=se),se.getTargetRaySpace()},this.getControllerGrip=function(ee){let se=w[ee];return se===void 0&&(se=new Oo,w[ee]=se),se.getGripSpace()},this.getHand=function(ee){let se=w[ee];return se===void 0&&(se=new Oo,w[ee]=se),se.getHandSpace()};function O(ee){let se=E.indexOf(ee.inputSource);if(se===-1)return;let be=w[se];be!==void 0&&(be.update(ee.inputSource,ee.frame,c||o),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let ee=0;ee<w.length;ee++){let se=E[ee];se!==null&&(E[ee]=null,w[ee].disconnect(se))}B=null,D=null,g.reset();for(let ee in p)delete p[ee];e.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),S.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Pe=null,Te=null;S.depth&&(Te=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=S.stencil?Zo:Lo,Pe=S.stencil?Ko:qs);let Ke={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ke),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new fi(f.textureWidth,f.textureHeight,{format:ii,type:Ei,depthTexture:new Ja(f.textureWidth,f.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new fi(d.framebufferWidth,d.framebufferHeight,{format:ii,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(ee){for(let se=0;se<ee.removed.length;se++){let be=ee.removed[se],Pe=E.indexOf(be);Pe>=0&&(E[Pe]=null,w[Pe].disconnect(be))}for(let se=0;se<ee.added.length;se++){let be=ee.added[se],Pe=E.indexOf(be);if(Pe===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=E.length){E.push(be),Pe=Ke;break}else if(E[Ke]===null){E[Ke]=be,Pe=Ke;break}if(Pe===-1)break}let Te=w[Pe];Te&&Te.connect(be)}}let z=new N,Q=new N;function K(ee,se,be){z.setFromMatrixPosition(se.matrixWorld),Q.setFromMatrixPosition(be.matrixWorld);let Pe=z.distanceTo(Q),Te=se.projectionMatrix.elements,Ke=be.projectionMatrix.elements,yt=Te[14]/(Te[10]-1),U=Te[14]/(Te[10]+1),ae=(Te[9]+1)/Te[5],re=(Te[9]-1)/Te[5],ne=(Te[8]-1)/Te[0],te=(Ke[8]+1)/Ke[0],ve=yt*ne,ie=yt*te,_e=Pe/(-ne+te),We=_e*-ne;if(se.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(We),ee.translateZ(_e),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Te[10]===-1)ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Xe=yt+_e,I=U+_e,R=ve-We,W=ie+(Pe-We),Y=ae*U/I*Xe,le=re*U/I*Xe;ee.projectionMatrix.makePerspective(R,W,Y,le,Xe,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function Z(ee,se){se===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(se.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let se=ee.near,be=ee.far;g.texture!==null&&(g.depthNear>0&&(se=g.depthNear),g.depthFar>0&&(be=g.depthFar)),L.near=b.near=v.near=se,L.far=b.far=v.far=be,(B!==L.near||D!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),B=L.near,D=L.far),L.layers.mask=ee.layers.mask|6,v.layers.mask=L.layers.mask&3,b.layers.mask=L.layers.mask&5;let Pe=ee.parent,Te=L.cameras;Z(L,Pe);for(let Ke=0;Ke<Te.length;Ke++)Z(Te[Ke],Pe);Te.length===2?K(L,v,b):L.projectionMatrix.copy(v.projectionMatrix),Ie(ee,L,Pe)};function Ie(ee,se,be){be===null?ee.matrix.copy(se.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(se.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(se.projectionMatrix),ee.projectionMatrixInverse.copy(se.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=wr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ee){return p[ee]};let Ge=null;function Oe(ee,se){if(h=se.getViewerPose(c||o),m=se,h!==null){let be=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Pe=!1;be.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let U=0;U<be.length;U++){let ae=be[U],re=null;if(d!==null)re=d.getViewport(ae);else{let te=u.getViewSubImage(f,ae);re=te.viewport,U===0&&(e.setRenderTargetTextures(_,te.colorTexture,te.depthStencilTexture),e.setRenderTarget(_))}let ne=A[U];ne===void 0&&(ne=new Qt,ne.layers.enable(U),ne.viewport=new xt,A[U]=ne),ne.matrix.fromArray(ae.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ae.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),U===0&&(L.matrix.copy(ne.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(ne)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let U=u.getDepthInformation(be[0]);U&&U.isValid&&U.texture&&g.init(U,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let U=0;U<be.length;U++){let ae=be[U].camera;if(ae){let re=p[ae];re||(re=new $a,p[ae]=re);let ne=u.getCameraImage(ae);re.sourceTexture=ne}}}}for(let be=0;be<w.length;be++){let Pe=E[be],Te=w[be];Pe!==null&&Te!==void 0&&Te.update(Pe,se,c||o)}Ge&&Ge(ee,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),m=null}let De=new gg;De.setAnimationLoop(Oe),this.setAnimationLoop=function(ee){Ge=ee},this.dispose=function(){}}},Wr=new kn,JM=new it;function $M(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ud(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,S,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===vn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===vn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),y=S.envMap,_=S.envMapRotation;y&&(g.envMap.value=y,Wr.copy(_),Wr.x*=-1,Wr.y*=-1,Wr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wr.y*=-1,Wr.z*=-1),g.envMapRotation.value.setFromMatrix4(JM.makeRotationFromEuler(Wr)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===vn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function QM(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function c(S,y){let _=s[S.id];_===void 0&&(m(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(S,w);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let y=u();S.__bindingPointIndex=y;let _=i.createBuffer(),w=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=s[S.id],_=S.uniforms,w=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,M=_.length;E<M;E++){let T=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,b=T.length;v<b;v++){let A=T[v];if(d(A,E,v,w)===!0){let L=A.__offset,B=Array.isArray(A.value)?A.value:[A.value],D=0;for(let O=0;O<B.length;O++){let F=B[O],X=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,L+D,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,_,w){let E=S.value,M=y+"_"+_;if(w[M]===void 0)return typeof E=="number"||typeof E=="boolean"?w[M]=E:w[M]=E.clone(),!0;{let T=w[M];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return w[M]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function m(S){let y=S.uniforms,_=0,w=16;for(let M=0,T=y.length;M<T;M++){let v=Array.isArray(y[M])?y[M]:[y[M]];for(let b=0,A=v.length;b<A;b++){let L=v[b],B=Array.isArray(L.value)?L.value:[L.value];for(let D=0,O=B.length;D<O;D++){let F=B[D],X=x(F),z=_%w,Q=z%X.boundary,K=z+Q;_+=Q,K!==0&&w-K<X.storage&&(_+=w-K),L.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=_,_+=X.storage}}}let E=_%w;return E>0&&(_+=w-E),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function g(S){let y=S.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var au=class{constructor(e={}){let{canvas:t=Fm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=Yt;let E=0,M=0,T=null,v=-1,b=null,A=new xt,L=new xt,B=null,D=new ke(0),O=0,F=t.width,X=t.height,z=1,Q=null,K=null,Z=new xt(0,0,F,X),Ie=new xt(0,0,F,X),Ge=!1,Oe=new ko,De=!1,ee=!1,se=new it,be=new N,Pe=new xt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function yt(){return T===null?z:1}let U=n;function ae(C,H){return t.getContext(C,H)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",de,!1),U===null){let H="webgl2";if(U=ae(H,C),U===null)throw ae(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let re,ne,te,ve,ie,_e,We,Xe,I,R,W,Y,le,J,Ne,ye,Ae,Be,he,Se,qe,ze,Ee,st;function k(){re=new xb(U),re.init(),ze=new jM(U,re),ne=new hb(U,re,e,ze),te=new qM(U,re),ne.reversedDepthBuffer&&f&&te.buffers.depth.setReversed(!0),ve=new vb(U),ie=new DM,_e=new YM(U,re,te,ie,ne,ze,ve),We=new fb(_),Xe=new gb(_),I=new Ay(U),Ee=new lb(U,I),R=new yb(U,I,ve,Ee),W=new Mb(U,R,I,ve),he=new bb(U,ne,_e),ye=new ub(ie),Y=new LM(_,We,Xe,re,ne,Ee,ye),le=new $M(_,ie),J=new UM,Ne=new VM(re),Be=new ab(_,We,Xe,te,W,d,l),Ae=new WM(_,W,ne),st=new QM(U,ve,ne,te),Se=new cb(U,re,ve),qe=new _b(U,re,ve),ve.programs=Y.programs,_.capabilities=ne,_.extensions=re,_.properties=ie,_.renderLists=J,_.shadowMap=Ae,_.state=te,_.info=ve}k();let me=new Cd(_,U);this.xr=me,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let C=re.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=re.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(C){C!==void 0&&(z=C,this.setSize(F,X,!1))},this.getSize=function(C){return C.set(F,X)},this.setSize=function(C,H,q=!0){if(me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,X=H,t.width=Math.floor(C*z),t.height=Math.floor(H*z),q===!0&&(t.style.width=C+"px",t.style.height=H+"px"),this.setViewport(0,0,C,H)},this.getDrawingBufferSize=function(C){return C.set(F*z,X*z).floor()},this.setDrawingBufferSize=function(C,H,q){F=C,X=H,z=q,t.width=Math.floor(C*q),t.height=Math.floor(H*q),this.setViewport(0,0,C,H)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(Z)},this.setViewport=function(C,H,q,j){C.isVector4?Z.set(C.x,C.y,C.z,C.w):Z.set(C,H,q,j),te.viewport(A.copy(Z).multiplyScalar(z).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,H,q,j){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,H,q,j),te.scissor(L.copy(Ie).multiplyScalar(z).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(C){te.setScissorTest(Ge=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){K=C},this.getClearColor=function(C){return C.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(C=!0,H=!0,q=!0){let j=0;if(C){let G=!1;if(T!==null){let ge=T.texture.format;G=ge===Ah||ge===Th||ge===wh}if(G){let ge=T.texture.type,Ce=ge===Ei||ge===qs||ge===Yo||ge===Ko||ge===Mh||ge===Sh,Ve=Be.getClearColor(),Fe=Be.getClearAlpha(),Qe=Ve.r,et=Ve.g,je=Ve.b;Ce?(m[0]=Qe,m[1]=et,m[2]=je,m[3]=Fe,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Qe,x[1]=et,x[2]=je,x[3]=Fe,U.clearBufferiv(U.COLOR,0,x))}else j|=U.COLOR_BUFFER_BIT}H&&(j|=U.DEPTH_BUFFER_BIT),q&&(j|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Be.dispose(),J.dispose(),Ne.dispose(),ie.dispose(),We.dispose(),Xe.dispose(),W.dispose(),Ee.dispose(),st.dispose(),Y.dispose(),me.dispose(),me.removeEventListener("sessionstart",xe),me.removeEventListener("sessionend",at),Le.stop()};function Me(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=ve.autoReset,H=Ae.enabled,q=Ae.autoUpdate,j=Ae.needsUpdate,G=Ae.type;k(),ve.autoReset=C,Ae.enabled=H,Ae.autoUpdate=q,Ae.needsUpdate=j,Ae.type=G}function de(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function oe(C){let H=C.target;H.removeEventListener("dispose",oe),P(H)}function P(C){V(C),ie.remove(C)}function V(C){let H=ie.get(C).programs;H!==void 0&&(H.forEach(function(q){Y.releaseProgram(q)}),C.isShaderMaterial&&Y.releaseShaderCache(C))}this.renderBufferDirect=function(C,H,q,j,G,ge){H===null&&(H=Te);let Ce=G.isMesh&&G.matrixWorld.determinant()<0,Ve=Ma(C,H,q,j,G);te.setMaterial(j,Ce);let Fe=q.index,Qe=1;if(j.wireframe===!0){if(Fe=R.getWireframeAttribute(q),Fe===void 0)return;Qe=2}let et=q.drawRange,je=q.attributes.position,mt=et.start*Qe,Pt=(et.start+et.count)*Qe;ge!==null&&(mt=Math.max(mt,ge.start*Qe),Pt=Math.min(Pt,(ge.start+ge.count)*Qe)),Fe!==null?(mt=Math.max(mt,0),Pt=Math.min(Pt,Fe.count)):je!=null&&(mt=Math.max(mt,0),Pt=Math.min(Pt,je.count));let Xt=Pt-mt;if(Xt<0||Xt===1/0)return;Ee.setup(G,j,Ve,q,Fe);let Bt,Nt=Se;if(Fe!==null&&(Bt=I.get(Fe),Nt=qe,Nt.setIndex(Bt)),G.isMesh)j.wireframe===!0?(te.setLineWidth(j.wireframeLinewidth*yt()),Nt.setMode(U.LINES)):Nt.setMode(U.TRIANGLES);else if(G.isLine){let Je=j.linewidth;Je===void 0&&(Je=1),te.setLineWidth(Je*yt()),G.isLineSegments?Nt.setMode(U.LINES):G.isLineLoop?Nt.setMode(U.LINE_LOOP):Nt.setMode(U.LINE_STRIP)}else G.isPoints?Nt.setMode(U.POINTS):G.isSprite&&Nt.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)No("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Nt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Je=G._multiDrawStarts,Vt=G._multiDrawCounts,bt=G._multiDrawCount,jn=Fe?I.get(Fe).bytesPerElement:1,lo=ie.get(j).currentProgram.getUniforms();for(let Kn=0;Kn<bt;Kn++)lo.setValue(U,"_gl_DrawID",Kn),Nt.render(Je[Kn]/jn,Vt[Kn])}else if(G.isInstancedMesh)Nt.renderInstances(mt,Xt,G.count);else if(q.isInstancedBufferGeometry){let Je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vt=Math.min(q.instanceCount,Je);Nt.renderInstances(mt,Xt,Vt)}else Nt.render(mt,Xt)};function $(C,H,q){C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,ao(C,H,q),C.side=Qn,C.needsUpdate=!0,ao(C,H,q),C.side=Ft):ao(C,H,q)}this.compile=function(C,H,q=null){q===null&&(q=C),p=Ne.get(q),p.init(H),y.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),C!==q&&C.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let j=new Set;return C.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ge=G.material;if(ge)if(Array.isArray(ge))for(let Ce=0;Ce<ge.length;Ce++){let Ve=ge[Ce];$(Ve,q,G),j.add(Ve)}else $(ge,q,G),j.add(ge)}),p=y.pop(),j},this.compileAsync=function(C,H,q=null){let j=this.compile(C,H,q);return new Promise(G=>{function ge(){if(j.forEach(function(Ce){ie.get(Ce).currentProgram.isReady()&&j.delete(Ce)}),j.size===0){G(C);return}setTimeout(ge,10)}re.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let pe=null;function we(C){pe&&pe(C)}function xe(){Le.stop()}function at(){Le.start()}let Le=new gg;Le.setAnimationLoop(we),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(C){pe=C,me.setAnimationLoop(C),C===null?Le.stop():Le.start()},me.addEventListener("sessionstart",xe),me.addEventListener("sessionend",at),this.render=function(C,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),C.isScene===!0&&C.onBeforeRender(_,C,H,T),p=Ne.get(C,y.length),p.init(H),y.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Oe.setFromProjectionMatrix(se,Ti,H.reversedDepth),ee=this.localClippingEnabled,De=ye.init(this.clippingPlanes,ee),g=J.get(C,S.length),g.init(),S.push(g),me.enabled===!0&&me.isPresenting===!0){let ge=_.xr.getDepthSensingMesh();ge!==null&&At(ge,H,-1/0,_.sortObjects)}At(C,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Q,K),Ke=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Ke&&Be.addToRenderList(g,C),this.info.render.frame++,De===!0&&ye.beginShadows();let q=p.state.shadowsArray;Ae.render(q,C,H),De===!0&&ye.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){let ge=H.cameras;if(G.length>0)for(let Ce=0,Ve=ge.length;Ce<Ve;Ce++){let Fe=ge[Ce];qt(j,G,C,Fe)}Ke&&Be.render(C);for(let Ce=0,Ve=ge.length;Ce<Ve;Ce++){let Fe=ge[Ce];ft(g,C,Fe,Fe.viewport)}}else G.length>0&&qt(j,G,C,H),Ke&&Be.render(C),ft(g,C,H);T!==null&&M===0&&(_e.updateMultisampleRenderTarget(T),_e.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(_,C,H),Ee.resetDefaultState(),v=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],De===!0&&ye.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function At(C,H,q,j){if(C.visible===!1)return;if(C.layers.test(H.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(H);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Oe.intersectsSprite(C)){j&&Pe.setFromMatrixPosition(C.matrixWorld).applyMatrix4(se);let Ce=W.update(C),Ve=C.material;Ve.visible&&g.push(C,Ce,Ve,q,Pe.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Oe.intersectsObject(C))){let Ce=W.update(C),Ve=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Pe.copy(C.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Pe.copy(Ce.boundingSphere.center)),Pe.applyMatrix4(C.matrixWorld).applyMatrix4(se)),Array.isArray(Ve)){let Fe=Ce.groups;for(let Qe=0,et=Fe.length;Qe<et;Qe++){let je=Fe[Qe],mt=Ve[je.materialIndex];mt&&mt.visible&&g.push(C,Ce,mt,q,Pe.z,je)}}else Ve.visible&&g.push(C,Ce,Ve,q,Pe.z,null)}}let ge=C.children;for(let Ce=0,Ve=ge.length;Ce<Ve;Ce++)At(ge[Ce],H,q,j)}function ft(C,H,q,j){let G=C.opaque,ge=C.transmissive,Ce=C.transparent;p.setupLightsView(q),De===!0&&ye.setGlobalState(_.clippingPlanes,q),j&&te.viewport(A.copy(j)),G.length>0&&gn(G,H,q),ge.length>0&&gn(ge,H,q),Ce.length>0&&gn(Ce,H,q),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function qt(C,H,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new fi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?jo:Ei,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ge=p.state.transmissionRenderTarget[j.id],Ce=j.viewport||A;ge.setSize(Ce.z*_.transmissionResolutionScale,Ce.w*_.transmissionResolutionScale);let Ve=_.getRenderTarget(),Fe=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(ge),_.getClearColor(D),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),Ke&&Be.render(q);let et=_.toneMapping;_.toneMapping=bs;let je=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),De===!0&&ye.setGlobalState(_.clippingPlanes,j),gn(C,q,j),_e.updateMultisampleRenderTarget(ge),_e.updateRenderTargetMipmap(ge),re.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let Pt=0,Xt=H.length;Pt<Xt;Pt++){let Bt=H[Pt],Nt=Bt.object,Je=Bt.geometry,Vt=Bt.material,bt=Bt.group;if(Vt.side===Ft&&Nt.layers.test(j.layers)){let jn=Vt.side;Vt.side=vn,Vt.needsUpdate=!0,or(Nt,q,j,Je,Vt,bt),Vt.side=jn,Vt.needsUpdate=!0,mt=!0}}mt===!0&&(_e.updateMultisampleRenderTarget(ge),_e.updateRenderTargetMipmap(ge))}_.setRenderTarget(Ve,Fe,Qe),_.setClearColor(D,O),je!==void 0&&(j.viewport=je),_.toneMapping=et}function gn(C,H,q){let j=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ge=C.length;G<ge;G++){let Ce=C[G],Ve=Ce.object,Fe=Ce.geometry,Qe=Ce.group,et=Ce.material;et.allowOverride===!0&&j!==null&&(et=j),Ve.layers.test(q.layers)&&or(Ve,H,q,Fe,et,Qe)}}function or(C,H,q,j,G,ge){C.onBeforeRender(_,H,q,j,G,ge),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),G.onBeforeRender(_,H,q,j,C,ge),G.transparent===!0&&G.side===Ft&&G.forceSinglePass===!1?(G.side=vn,G.needsUpdate=!0,_.renderBufferDirect(q,H,j,G,C,ge),G.side=Qn,G.needsUpdate=!0,_.renderBufferDirect(q,H,j,G,C,ge),G.side=Ft):_.renderBufferDirect(q,H,j,G,C,ge),C.onAfterRender(_,H,q,j,G,ge)}function ao(C,H,q){H.isScene!==!0&&(H=Te);let j=ie.get(C),G=p.state.lights,ge=p.state.shadowsArray,Ce=G.state.version,Ve=Y.getParameters(C,G.state,ge,H,q),Fe=Y.getProgramCacheKey(Ve),Qe=j.programs;j.environment=C.isMeshStandardMaterial?H.environment:null,j.fog=H.fog,j.envMap=(C.isMeshStandardMaterial?Xe:We).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?H.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",oe),Qe=new Map,j.programs=Qe);let et=Qe.get(Fe);if(et!==void 0){if(j.currentProgram===et&&j.lightsStateVersion===Ce)return ar(C,Ve),et}else Ve.uniforms=Y.getUniforms(C),C.onBeforeCompile(Ve,_),et=Y.acquireProgram(Ve,Fe),Qe.set(Fe,et),j.uniforms=Ve.uniforms;let je=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(je.clippingPlanes=ye.uniform),ar(C,Ve),j.needsLights=Zu(C),j.lightsStateVersion=Ce,j.needsLights&&(je.ambientLightColor.value=G.state.ambient,je.lightProbe.value=G.state.probe,je.directionalLights.value=G.state.directional,je.directionalLightShadows.value=G.state.directionalShadow,je.spotLights.value=G.state.spot,je.spotLightShadows.value=G.state.spotShadow,je.rectAreaLights.value=G.state.rectArea,je.ltc_1.value=G.state.rectAreaLTC1,je.ltc_2.value=G.state.rectAreaLTC2,je.pointLights.value=G.state.point,je.pointLightShadows.value=G.state.pointShadow,je.hemisphereLights.value=G.state.hemi,je.directionalShadowMap.value=G.state.directionalShadowMap,je.directionalShadowMatrix.value=G.state.directionalShadowMatrix,je.spotShadowMap.value=G.state.spotShadowMap,je.spotLightMatrix.value=G.state.spotLightMatrix,je.spotLightMap.value=G.state.spotLightMap,je.pointShadowMap.value=G.state.pointShadowMap,je.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=et,j.uniformsList=null,et}function ht(C){if(C.uniformsList===null){let H=C.currentProgram.getUniforms();C.uniformsList=ta.seqWithValue(H.seq,C.uniforms)}return C.uniformsList}function ar(C,H){let q=ie.get(C);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function Ma(C,H,q,j,G){H.isScene!==!0&&(H=Te),_e.resetTextureUnits();let ge=H.fog,Ce=j.isMeshStandardMaterial?H.environment:null,Ve=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:_n,Fe=(j.isMeshStandardMaterial?Xe:We).get(j.envMap||Ce),Qe=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,et=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),je=!!q.morphAttributes.position,mt=!!q.morphAttributes.normal,Pt=!!q.morphAttributes.color,Xt=bs;j.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xt=_.toneMapping);let Bt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Nt=Bt!==void 0?Bt.length:0,Je=ie.get(j),Vt=p.state.lights;if(De===!0&&(ee===!0||C!==b)){let Ln=C===b&&j.id===v;ye.setState(j,C,Ln)}let bt=!1;j.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Vt.state.version||Je.outputColorSpace!==Ve||G.isBatchedMesh&&Je.batching===!1||!G.isBatchedMesh&&Je.batching===!0||G.isBatchedMesh&&Je.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Je.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Je.instancing===!1||!G.isInstancedMesh&&Je.instancing===!0||G.isSkinnedMesh&&Je.skinning===!1||!G.isSkinnedMesh&&Je.skinning===!0||G.isInstancedMesh&&Je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Je.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Je.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Je.instancingMorph===!1&&G.morphTexture!==null||Je.envMap!==Fe||j.fog===!0&&Je.fog!==ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==ye.numPlanes||Je.numIntersection!==ye.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==et||Je.morphTargets!==je||Je.morphNormals!==mt||Je.morphColors!==Pt||Je.toneMapping!==Xt||Je.morphTargetsCount!==Nt)&&(bt=!0):(bt=!0,Je.__version=j.version);let jn=Je.currentProgram;bt===!0&&(jn=ao(j,H,G));let lo=!1,Kn=!1,Ta=!1,Ht=jn.getUniforms(),oi=Je.uniforms;if(te.useProgram(jn.program)&&(lo=!0,Kn=!0,Ta=!0),j.id!==v&&(v=j.id,Kn=!0),lo||b!==C){te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ht.setValue(U,"projectionMatrix",C.projectionMatrix),Ht.setValue(U,"viewMatrix",C.matrixWorldInverse);let On=Ht.map.cameraPosition;On!==void 0&&On.setValue(U,be.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&Ht.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ht.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,Kn=!0,Ta=!0)}if(G.isSkinnedMesh){Ht.setOptional(U,G,"bindMatrix"),Ht.setOptional(U,G,"bindMatrixInverse");let Ln=G.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Ht.setValue(U,"boneTexture",Ln.boneTexture,_e))}G.isBatchedMesh&&(Ht.setOptional(U,G,"batchingTexture"),Ht.setValue(U,"batchingTexture",G._matricesTexture,_e),Ht.setOptional(U,G,"batchingIdTexture"),Ht.setValue(U,"batchingIdTexture",G._indirectTexture,_e),Ht.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Ht.setValue(U,"batchingColorTexture",G._colorsTexture,_e));let ai=q.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&he.update(G,q,jn),(Kn||Je.receiveShadow!==G.receiveShadow)&&(Je.receiveShadow=G.receiveShadow,Ht.setValue(U,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(oi.envMap.value=Fe,oi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&H.environment!==null&&(oi.envMapIntensity.value=H.environmentIntensity),Kn&&(Ht.setValue(U,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&Sa(oi,Ta),ge&&j.fog===!0&&le.refreshFogUniforms(oi,ge),le.refreshMaterialUniforms(oi,j,z,X,p.state.transmissionRenderTarget[C.id]),ta.upload(U,ht(Je),oi,_e)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ta.upload(U,ht(Je),oi,_e),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ht.setValue(U,"center",G.center),Ht.setValue(U,"modelViewMatrix",G.modelViewMatrix),Ht.setValue(U,"normalMatrix",G.normalMatrix),Ht.setValue(U,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Ln=j.uniformsGroups;for(let On=0,Ju=Ln.length;On<Ju;On++){let lr=Ln[On];st.update(lr,jn),st.bind(lr,jn)}}return jn}function Sa(C,H){C.ambientLightColor.needsUpdate=H,C.lightProbe.needsUpdate=H,C.directionalLights.needsUpdate=H,C.directionalLightShadows.needsUpdate=H,C.pointLights.needsUpdate=H,C.pointLightShadows.needsUpdate=H,C.spotLights.needsUpdate=H,C.spotLightShadows.needsUpdate=H,C.rectAreaLights.needsUpdate=H,C.hemisphereLights.needsUpdate=H}function Zu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,H,q){let j=ie.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ie.get(C.texture).__webglTexture=H,ie.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,H){let q=ie.get(C);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0};let wa=U.createFramebuffer();this.setRenderTarget=function(C,H=0,q=0){T=C,E=H,M=q;let j=!0,G=null,ge=!1,Ce=!1;if(C){let Fe=ie.get(C);if(Fe.__useDefaultFramebuffer!==void 0)te.bindFramebuffer(U.FRAMEBUFFER,null),j=!1;else if(Fe.__webglFramebuffer===void 0)_e.setupRenderTarget(C);else if(Fe.__hasExternalTextures)_e.rebindTextures(C,ie.get(C.texture).__webglTexture,ie.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(Fe.__boundDepthTexture!==je){if(je!==null&&ie.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(C)}}let Qe=C.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ce=!0);let et=ie.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(et[H])?G=et[H][q]:G=et[H],ge=!0):C.samples>0&&_e.useMultisampledRTT(C)===!1?G=ie.get(C).__webglMultisampledFramebuffer:Array.isArray(et)?G=et[q]:G=et,A.copy(C.viewport),L.copy(C.scissor),B=C.scissorTest}else A.copy(Z).multiplyScalar(z).floor(),L.copy(Ie).multiplyScalar(z).floor(),B=Ge;if(q!==0&&(G=wa),te.bindFramebuffer(U.FRAMEBUFFER,G)&&j&&te.drawBuffers(C,G),te.viewport(A),te.scissor(L),te.setScissorTest(B),ge){let Fe=ie.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Fe.__webglTexture,q)}else if(Ce){let Fe=H;for(let Qe=0;Qe<C.textures.length;Qe++){let et=ie.get(C.textures[Qe]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Qe,et.__webglTexture,q,Fe)}}else if(C!==null&&q!==0){let Fe=ie.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Fe.__webglTexture,q)}v=-1},this.readRenderTargetPixels=function(C,H,q,j,G,ge,Ce,Ve=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Fe=Fe[Ce]),Fe){te.bindFramebuffer(U.FRAMEBUFFER,Fe);try{let Qe=C.textures[Ve],et=Qe.format,je=Qe.type;if(!ne.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=C.width-j&&q>=0&&q<=C.height-G&&(C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(H,q,j,G,ze.convert(et),ze.convert(je),ge))}finally{let Qe=T!==null?ie.get(T).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,H,q,j,G,ge,Ce,Ve=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ie.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ce!==void 0&&(Fe=Fe[Ce]),Fe)if(H>=0&&H<=C.width-j&&q>=0&&q<=C.height-G){te.bindFramebuffer(U.FRAMEBUFFER,Fe);let Qe=C.textures[Ve],et=Qe.format,je=Qe.type;if(!ne.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.bufferData(U.PIXEL_PACK_BUFFER,ge.byteLength,U.STREAM_READ),C.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ve),U.readPixels(H,q,j,G,ze.convert(et),ze.convert(je),0);let Pt=T!==null?ie.get(T).__webglFramebuffer:null;te.bindFramebuffer(U.FRAMEBUFFER,Pt);let Xt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Om(U,Xt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,mt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ge),U.deleteBuffer(mt),U.deleteSync(Xt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,H=null,q=0){let j=Math.pow(2,-q),G=Math.floor(C.image.width*j),ge=Math.floor(C.image.height*j),Ce=H!==null?H.x:0,Ve=H!==null?H.y:0;_e.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,q,0,0,Ce,Ve,G,ge),te.unbindTexture()};let Kx=U.createFramebuffer(),Zx=U.createFramebuffer();this.copyTextureToTexture=function(C,H,q=null,j=null,G=0,ge=null){ge===null&&(G!==0?(No("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ge=G,G=0):ge=0);let Ce,Ve,Fe,Qe,et,je,mt,Pt,Xt,Bt=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(q!==null)Ce=q.max.x-q.min.x,Ve=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,Qe=q.min.x,et=q.min.y,je=q.isBox3?q.min.z:0;else{let ai=Math.pow(2,-G);Ce=Math.floor(Bt.width*ai),Ve=Math.floor(Bt.height*ai),C.isDataArrayTexture?Fe=Bt.depth:C.isData3DTexture?Fe=Math.floor(Bt.depth*ai):Fe=1,Qe=0,et=0,je=0}j!==null?(mt=j.x,Pt=j.y,Xt=j.z):(mt=0,Pt=0,Xt=0);let Nt=ze.convert(H.format),Je=ze.convert(H.type),Vt;H.isData3DTexture?(_e.setTexture3D(H,0),Vt=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(_e.setTexture2DArray(H,0),Vt=U.TEXTURE_2D_ARRAY):(_e.setTexture2D(H,0),Vt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);let bt=U.getParameter(U.UNPACK_ROW_LENGTH),jn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),lo=U.getParameter(U.UNPACK_SKIP_PIXELS),Kn=U.getParameter(U.UNPACK_SKIP_ROWS),Ta=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Qe),U.pixelStorei(U.UNPACK_SKIP_ROWS,et),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je);let Ht=C.isDataArrayTexture||C.isData3DTexture,oi=H.isDataArrayTexture||H.isData3DTexture;if(C.isDepthTexture){let ai=ie.get(C),Ln=ie.get(H),On=ie.get(ai.__renderTarget),Ju=ie.get(Ln.__renderTarget);te.bindFramebuffer(U.READ_FRAMEBUFFER,On.__webglFramebuffer),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ju.__webglFramebuffer);for(let lr=0;lr<Fe;lr++)Ht&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(C).__webglTexture,G,je+lr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ie.get(H).__webglTexture,ge,Xt+lr)),U.blitFramebuffer(Qe,et,Ce,Ve,mt,Pt,Ce,Ve,U.DEPTH_BUFFER_BIT,U.NEAREST);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||C.isRenderTargetTexture||ie.has(C)){let ai=ie.get(C),Ln=ie.get(H);te.bindFramebuffer(U.READ_FRAMEBUFFER,Kx),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,Zx);for(let On=0;On<Fe;On++)Ht?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ai.__webglTexture,G,je+On):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ai.__webglTexture,G),oi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ln.__webglTexture,ge,Xt+On):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ln.__webglTexture,ge),G!==0?U.blitFramebuffer(Qe,et,Ce,Ve,mt,Pt,Ce,Ve,U.COLOR_BUFFER_BIT,U.NEAREST):oi?U.copyTexSubImage3D(Vt,ge,mt,Pt,Xt+On,Qe,et,Ce,Ve):U.copyTexSubImage2D(Vt,ge,mt,Pt,Qe,et,Ce,Ve);te.bindFramebuffer(U.READ_FRAMEBUFFER,null),te.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else oi?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Vt,ge,mt,Pt,Xt,Ce,Ve,Fe,Nt,Je,Bt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Vt,ge,mt,Pt,Xt,Ce,Ve,Fe,Nt,Bt.data):U.texSubImage3D(Vt,ge,mt,Pt,Xt,Ce,Ve,Fe,Nt,Je,Bt):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ge,mt,Pt,Ce,Ve,Nt,Je,Bt.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ge,mt,Pt,Bt.width,Bt.height,Nt,Bt.data):U.texSubImage2D(U.TEXTURE_2D,ge,mt,Pt,Ce,Ve,Nt,Je,Bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,lo),U.pixelStorei(U.UNPACK_SKIP_ROWS,Kn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ta),ge===0&&H.generateMipmaps&&U.generateMipmap(Vt),te.unbindTexture()},this.initRenderTarget=function(C){ie.get(C).__webglFramebuffer===void 0&&_e.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_e.setTextureCube(C,0):C.isData3DTexture?_e.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_e.setTexture2DArray(C,0):_e.setTexture2D(C,0),te.unbindTexture()},this.resetState=function(){E=0,M=0,T=null,te.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Pl=new N;function mi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Pl.copy(e),Pl[n]=0,Pl.normalize();let c=.5*o/(o+a),h=1-Pl.angleTo(i)/l;return Math.sign(Pl[t])===1?h*c:a/(o+a)+c+c*(1-h)}var cu=class i extends zi{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new N,g=.5/o;for(let p=0,S=0;p<u.length;p+=3,S+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[S+0]=mi(x,c,"z","y",r,n),d[S+1]=1-mi(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[S+0]=1-mi(x,c,"z","y",r,n),d[S+1]=1-mi(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[S+0]=1-mi(x,c,"x","z",r,e),d[S+1]=mi(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[S+0]=1-mi(x,c,"x","z",r,e),d[S+1]=1-mi(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[S+0]=1-mi(x,c,"x","y",r,e),d[S+1]=1-mi(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[S+0]=mi(x,c,"x","y",r,e),d[S+1]=1-mi(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var cn=Math.PI,ws=cn*2,{cos:Hn,sin:Mn}=Math,dn=16773074,si=16775397,$e=16492852,Nn=16772234,bn=2078130,Zi=7534300,Yr=1652831,ia=1791616,sa=16733553,gi=16751787,js=11829501,hu=7684263,jr=10440511,Ri=14914387,eS=new zi,tS=new cu(1,1,1,1,.13),nS=new Ur(.5,14,10),iS=new cl(.5,1),sS=new Dr(.5,.5,1,20),rS=new Dr(.06,.5,1,14),oS=new Dr(.5,.34,1,16),aS=new N(0,1,0),ra=(...i)=>new N(...i),lS=new dl({vertexColors:!0,shininess:28,specular:3420985,side:Ft}),Pd=new Map,Ts=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}shape(e,t,n,s,r,o,a,l,c=0,h=0,u=0){let f=c.isQuaternion?c:new en().setFromEuler(new kn(c,h,u,"YXZ")),d=new it().compose(ra(n,s,r),f,ra(o,a,l)),m=new rt().getNormalMatrix(d),x=new ke(t),g=ra(),p=ra(),S=this.p.length/3,{position:y,normal:_}=e.attributes;for(let w=0;w<y.count;w++){g.fromBufferAttribute(y,w).applyMatrix4(d),p.fromBufferAttribute(_,w).applyNormalMatrix(m),this.p.push(g.x,g.y,g.z),this.n.push(p.x,p.y,p.z);let E=.9+.1*p.y;this.c.push(x.r*E,x.g*E,x.b*E)}if(e.index)for(let w of e.index.array)this.i.push(S+w);else for(let w=0;w<y.count;w++)this.i.push(S+w)}box(...e){this.shape(tS,...e)}slab(...e){this.shape(eS,...e)}ball(e,t,n,s,r,o=r,a=r,...l){this.shape(nS,e,t,n,s,r,o,a,...l)}stone(...e){this.shape(iS,...e)}disk(e,t,n,s,r,o,a=r,...l){this.shape(sS,e,t,n,s,r,o,a,...l)}taper(...e){this.shape(rS,...e)}planter(...e){this.shape(oS,...e)}beam(e,t,n,s){let r=ra(...t),o=ra(...n),a=r.clone().lerp(o,.5),l=new en().setFromUnitVectors(aS,o.clone().sub(r).normalize());this.disk(e,a.x,a.y,a.z,s,r.distanceTo(o),s,l)}hoop(e,t,n,s,r,o,a=.04,l=0,c=0,h=ws,u=0){this.shape(new fl(.5,a/Math.max(r,o),7,28,h),e,t,n,s,r,o,Math.max(r,o),l,c,u)}star(e,t,n,s,r,o=0,a=0){let l=new Ho;for(let c=0;c<10;c++){let h=cn/2+c*ws/10,u=c%2?.24:.51;l[c?"lineTo":"moveTo"](u*Hn(h),u*Mn(h))}l.closePath(),this.shape(new ll(l,{depth:.11,bevelThickness:.05,bevelSize:.036,bevelSegments:1}),e,t,n,s,r,r,r,o,0,a)}geo(){let e=new Mt;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new tt(n,3));return e.setIndex(this.i),e.computeBoundingBox(),e.computeBoundingSphere(),e}mesh(){return new dt(this.geo(),lS)}};function Ld(i,e,t,n,s,r){for(let o=0;o<6;o++){let a=o*ws/6;i.ball(r,e+Hn(a)*s*.42,t+Mn(a)*s*.38,n,s*.72,s*.45,s*.32,0,0,a)}i.ball(Nn,e,t,n+s*.11,s*.55)}function bg(i,e,t,n,s,r=gi){for(let o=-4;o<=4;o++){let a=o*.303;i.ball(o%2?r:16767706,e+s*.41*Mn(a),t+s*.41*Hn(a),n+s*.025*Math.abs(o),s*.32,s*(.96-.02*Math.abs(o)),s*.21,0,0,-a),i.ball(dn,e+s*.79*Mn(a),t+s*(.83-.01*Math.abs(o))*Hn(a),n+s*(.094+.025*Math.abs(o)),s*.078)}i.ball($e,e,t,n+s*.07,s*.38,s*.24,s*.14),i.ball(si,e,t,n+s*.15,s*.18)}function fu(i,e,t,n,s,r){let o=(a,l,c,h,u)=>{let f=[e+a*s,t+l*s,n+Math.sin(11*a)*s*.12],d=[e+c*s,t+h*s,n+Math.sin(11*c)*s*.12],m=(u*.024+.036)*s;i.beam(r,f,d,m),i.stone(u?r:16761774,...d,m*1.12,m*1.24,m*1.12),u&&(o(c,h,c+(c-a)*.64+.042,h+.12+u*.028,u-1),o(c,h,c-(c>=0?1:-1)*(.062+u*.038),h+.088+u*.027,u-1))};o(0,0,.01,.34,3),o(0,.1,-.24,.3,2),o(0,.09,.26,.26,2)}function uu(i,e,t,n,s,r=bn){for(let o=0;o<9;o++){let a=o*2.4,l=(.57+.27*Hn(o*8))*s,c=.18*s;i.ball(o%2?r:9628319,e+s*.19*Mn(a),t+l*.4,n+s*.19*Hn(a),c,l,s*.088,.63,a,0)}}function cS(i){let e=new Ts,t=[-1,1];function n(o,a,l,c=jr){for(let h of t)for(let u of t)e.taper(c,h*o*.39,l/2,u*a*.37,.115,l,.115,cn),e.disk($e,h*o*.39,.035,u*a*.37,.105,.07)}function s(o=1){e.disk(Yr,0,.045,0,.44,.09),e.disk($e,0,.1,0,.35,.054),e.disk(Ri,0,o/2,0,.088,o),e.ball($e,0,o*.83,0,.17)}function r(){e.planter(dn,0,.19,0,.53,.36,.53),e.disk($e,0,.34,0,.56,.07),e.disk(ia,0,.383,0,.45,.035),e.disk(bn,0,.09,0,.42,.075)}if(Zn.includes(i)){let o={ivory:16772549,cedar:15178855,rose:16758203,aqua:7658456}[i];if(e.box(9658963,0,-.015,0,.996,.19,.996),i==="cedar")for(let a=-1;a<=1;a++)e.box(a===0?16565644:o,0,.083,a*.33,.987,.074,.32);else{e.box(o,0,.078,0,.987,.081,.987);for(let a of t)for(let l of t)e.slab(i==="ivory"?15381097:dn,a*.412,.12,l*.412,.105,.007,.105,0,.785)}}else if(["wall","arch","window","rail"].includes(i)){let o=i==="rail"?.55:1.62;for(let a of t)e.box(dn,.45*a,o/2,0,.1,o,.16),e.box($e,.45*a,o-.03,0,.124,.12,.195),e.ball(si,.45*a,o+.07,0,.128);if(i==="arch"){e.hoop(dn,0,1.04,0,.88,1.02,.075,0,0,cn);for(let a of t)e.hoop($e,0,1.04,a*.07,.84,1,.025,0,0,cn);e.star($e,0,1.53,.08,.25)}else if(e.box(bn,0,o,0,1,.12,.205),e.box($e,0,o-.072,0,1,.032,.173),e.box(ia,0,.096,0,1,.19,.158),e.box($e,0,.19,0,1,.04,.17),i==="rail")for(let a=-2;a<=2;a++)e.disk(dn,a*.16,.34,0,.07,.34);else{e.box(i==="window"?8510418:16771266,0,o*.5,0,.915,o-.13,.09),e.box(bn,0,.38,0,.92,.34,.105),e.slab($e,0,.55,0,.92,.037,.134);for(let a of t)if(i==="window")e.disk(ia,0,1.035,a*.064,.7,.056,.7,cn/2),e.disk(5363957,0,1.035,a*.092,.604,.035,.604,cn/2),e.hoop($e,0,1.035,a*.099,.67,.67,.041),e.slab(dn,0,1.035,a*.121,.037,.58,.035),e.slab(dn,0,1.035,a*.121,.58,.037,.035,0);else{for(let l=-1;l<=1;l++)e.box(16774104,l*.269,1,a*.054,.24,.78,.018);e.hoop(Ri,0,1.02,a*.073,.43,.43,.017),e.star($e,0,1.02,a*.078,.3,a<0?cn:0)}}}else if(i==="bed"||i==="canopy"){let o=i==="bed";n(1.86,1.75,.19),e.box($e,0,.205,0,1.87,.18,1.82),e.box(si,0,.36,0,1.86,.265,1.82),e.box(o?16417179:7436004,0,.475,.247,1.85,.235,1.31),e.box(o?gi:js,0,.56,-.23,1.82,.135,.225);for(let a of t)e.box(dn,a*.424,.548,-.59,.75,.186,.41,-.19,0,a*.035),e.box(Nn,a*.81,.597,.266,.04,.01,1.16);if(o)bg(e,0,.41,-.82,.98);else{e.box(hu,0,.77,-.827,1.76,.74,.113);for(let a of t)for(let l of t)e.disk($e,a*.846,.95,l*.82,.055,1.87),e.ball(Nn,a*.846,1.9,l*.82,.144),e.ball(16763869,a*.81,1.14,l*.8,.208,1.45,.208);e.box(js,0,1.81,0,1.87,.137,1.82);for(let a=-2;a<=2;a++)e.ball(hu,a*.36,1.766,.86,.39,.283,.108)}e.star(Nn,0,.606,.3,.41,-cn/2,.23)}else if(i==="chair"||i==="sofa"||i==="crown"){let o=i==="chair",a=i==="crown",l=o?.93:1.85,c=a?hu:sa;if(n(l,.88,.19,$e),e.box($e,0,.19,0,l,.171,.84),e.box(c,0,.31,.03,l,.27,.85),o||a)bg(e,0,.35,-.328,o?.52:1,a?js:gi);else{e.box(sa,0,.58,-.31,l,.77,.214,-.15);for(let h of t)e.box(gi,h*.37,.44,.06,.72,.174,.57),e.box(h===1?Nn:dn,h*.563,.657,-.017,.36,.364,.154,-.28,0,h*.23)}for(let h of t)e.box(a?$e:gi,h*(l/2-.085),.486,.019,.186,.37,.804),e.ball(dn,h*(l/2-.085),.526,.411,.115);if(a){e.disk($e,0,.1,0,1.85,.2),e.disk(hu,0,.15,0,1.74,.1);for(let h=-2;h<=2;h++){let u=1.74-.18*Math.abs(h);e.taper($e,.34*h,u*.5,-.55,.26,u,.26),e.ball(h===0?Zi:Nn,.34*h,u,-.55,.182)}e.star($e,0,1.435,-.34,.41)}}else if(i==="stool"||i==="tea")if(n(.75,.75,.35),e.disk($e,0,.333,0,.812,.087),e.disk(i==="stool"?bn:Ri,0,.41,0,.85,.124),i==="stool")e.ball(Zi,0,.48,0,.85,.194,.85),e.star(dn,0,.588,0,.55,-cn/2,.33);else{e.disk(dn,0,.48,0,.775,.03),e.ball(bn,-.12,.59,0,.26,.212,.26),e.disk($e,-.12,.705,0,.133,.043),e.hoop($e,-.257,.62,0,.12,.12,.024),e.beam(bn,[-.06,.6,0],[.097,.696,0],.072);for(let o of t)e.disk(gi,.138,.516,o*.14,.19,.03),e.planter(bn,.138,.57,o*.14,.119,.082,.119)}else if(i==="shelf"||i==="wardrobe"||i==="piano"||i==="vanity"){let o=i==="wardrobe",a=i==="piano",l=i==="vanity",c=o?.91:1.86,h=l?.63:a?1.08:1.48,u=a?Yr:o?ia:l?dn:jr;if(n(c,.68,.24),e.box(u,0,h/2+.116,-.08,c,h,.55),e.box($e,0,h+.13,-.08,c+.045,.086,.61),e.box(o?bn:u,0,h+.216,-.08,c+.048,.12,.66),o){for(let f of t)e.box(bn,f*.208,.91,.219,.38,1.25,.08),e.box(ia,f*.208,.91,.262,.291,1.129,.02),e.ball($e,f*.085,.865,.298,.08);e.star(Nn,0,1.48,.28,.226)}else if(a){e.box($e,0,.603,.26,1.786,.198,.33),e.box(Yr,0,.708,.28,1.784,.084,.33);for(let f=0;f<17;f++)e.slab(si,(f-8)*.099,.76,.285,.09,.05,.29),![2,6].includes(f%7)&&f<16&&e.slab(Yr,(f-7.5)*.099,.806,.224,.05,.06,.144);e.box(dn,0,.96,.248,.59,.32,.04,-.18);for(let f=0;f<4;f++)e.slab(jr,0,.876+f*.048,.279,.48,.01,.013)}else if(l){e.hoop($e,0,1.193,-.2,.91,.91,.057),e.disk(10287102,0,1.193,-.2,.84,.05,.84,cn/2);for(let f of t)e.box(gi,.44*f,.485,.235,.85,.338,.087),e.ball($e,.44*f,.485,.291,.109),e.ball(js,.68*f,.956,-.02,.179,.24,.179),e.disk($e,.68*f,1.091,-.02,.092,.072)}else for(let f=0;f<3;f++){e.box(Yr,0,.452+f*.428,.187,1.69,.426,.057),e.box(Ri,0,.228+f*.428,.15,1.78,.067,.37);for(let d=0;d<10;d++){let m=.26+.096*Math.abs(Mn(d*8+f)),x=(d-4.5)*.153,g=.264+.428*f;e.box([bn,gi,si,js,Ri][(d+2*f)%5],x,g+m/2,.251,.137,m,.14),e.slab($e,x,g+.068,.331,.112,.021,.012)}}}else if(i==="lamp"||i==="beacon"||i==="jelly"){let o=i!=="lamp",a=o?1.3:.65;if(s(a),i==="beacon"){e.disk(ia,0,a-.1,0,.54,.096),e.ball(Nn,0,a+.11,0,.392,.5,.392);for(let l=0;l<5;l++)e.disk($e,.22*Hn(l*ws/5),a+.13,.22*Mn(l*ws/5),.032,.5);e.taper(bn,0,a+.526,0,.66,.395,.66),e.ball($e,0,a+.749,0,.13)}else if(i==="jelly"){e.ball(js,0,a,0,.85,.54,.85),e.ball(16767476,0,a+.09,0,.692,.46,.692);for(let l=0;l<10;l++){let c=.317*Hn(l*ws/10),h=.317*Mn(l*ws/10),u=.41+.16*Mn(4*l);e.ball(gi,c,a-.12,h,.249,.214,.249),e.disk(Zi,c,a-.14-u/2,h,.028,u),e.ball(si,c,a-.14-u,h,.081)}}else e.disk($e,0,.567,0,.46,.055),e.ball(si,0,.798,0,.524,.524,.524),e.hoop($e,0,.804,0,.696,.696,.027,0,0,ws),e.star(Nn,0,1.154,0,.2)}else if(i==="mirror"){s(.47),e.hoop($e,0,.98,0,.804,1.237,.057),e.disk(10413557,0,.98,0,.756,.084,1.18,cn/2);for(let o of t)for(let a=1;a<9;a++){let l=a*cn/9;e.ball(a%3?si:Zi,o*.401*Mn(l),.98+.619*Hn(l),.046,a%3?.036:.06)}e.star($e,0,1.596,.045,.227),e.ball(Zi,0,1.596,.077,.069)}else if(i==="vase"||i==="kelp"||i==="pink")if(r(),i==="kelp")uu(e,0,.36,0,.795);else if(i==="vase")for(let o=-1;o<=1;o++){let a=o*.247,l=.83-.15*Math.abs(o);e.beam(bn,[0,.38,0],[a,l,0],.042),Ld(e,a,l,0,.183,o===0?sa:gi)}else fu(e,0,.331,0,1.47,sa);else if(i==="garden"){e.box(Ri,0,.16,0,.926,.31,.863),e.box(jr,0,.325,0,.867,.064,.767),uu(e,0,.331,0,.608);for(let o=0;o<6;o++)Ld(e,.296*Hn(o*cn/3),.494+.112*Mn(o*6),.287*Mn(o*cn/3),.175,[sa,Nn,js][o%3])}else if(i==="chest"){e.box(jr,0,.285,0,.898,.501,.608),e.box(Ri,0,.571,-.227,.91,.235,.6,-.96);for(let o of t)e.box($e,.317*o,.266,0,.076,.542,.62),e.box($e,.317*o,.576,-.227,.075,.242,.605,-.96);e.box($e,0,.335,.319,.173,.184,.076);for(let o=0;o<9;o++)e.ball([Nn,si,Zi][o%3],.3*Hn(o*2.4),.534+.056*Mn(o*3),.134*Mn(o*2.4),.167)}else if(i==="globe")s(.53),e.disk($e,0,.428,0,.58,.061),e.ball(3657181,0,.777,0,.853,.759,.853),e.hoop($e,0,1.061,0,.59,.59,.039,cn/2),e.ball(16741669,.037,.793,.389,.353,.229,.136),e.ball(si,.013,.793,.407,.08,.219,.156),e.taper(16746799,-.194,.793,.385,.21,.137,.09,0,0,-cn/2),e.ball(Yr,.136,.824,.447,.044),e.ball(si,.155,.948,.36,.067);else if(i==="harp"){e.box(jr,0,.116,0,.867,.191,.532),e.beam($e,[-.356,.151,0],[-.327,1.366,0],.129),e.beam(Ri,[-.319,.21,0],[.372,1.11,0],.148);for(let o=0;o<6;o++){let a=-.21+o*.089;e.beam(Nn,[a,.286+o*.116,0],[a,1.23-o*.034,0],.021)}e.beam($e,[-.336,1.293,0],[.385,1.066,0],.121),e.star(Nn,-.33,1.389,0,.227)}else if(i==="swing"){for(let o of t){for(let a of t)e.beam(jr,[.875*o,0,.405*a],[.813*o,1.658,0],.114);e.disk($e,.606*o,1,0,.039,1.215),Ld(e,.811*o,1.574,.06,.159,gi)}e.box(Ri,0,1.64,0,1.948,.118,.144),e.box(bn,0,.419,0,1.412,.131,.602),e.box(Zi,0,.546,0,1.158,.164,.514),e.box(bn,0,.711,-.26,1.325,.493,.102,-.16)}else if(i==="fountain"){for(let[o,a]of[[.16,1.915],[.734,1.122],[1.209,.64]])e.planter(dn,0,o,0,a,.276,a),e.hoop($e,0,o+.13,0,a,a,.043,cn/2),e.disk(Zi,0,o+.144,0,a*.96,.031),e.disk(dn,0,o+.216,0,a*.273,.542);e.ball(Nn,0,1.604,0,.393);for(let o=0;o<8;o++){let a=o*ws/8;e.beam(7399678,[.53*Hn(a),.872,.53*Mn(a)],[.704*Hn(a),.31,.704*Mn(a)],.044),e.ball(si,.71*Hn(a),.36,.71*Mn(a),.124)}}else if(i==="kitchen"){n(1.86,.72,.16),e.box(dn,0,.48,-.02,1.86,.74,.76),e.box(bn,0,.87,-.02,1.92,.09,.82),e.box($e,0,.92,-.02,1.94,.035,.84);for(let o of t)e.box(gi,o*.44,.46,.37,.72,.54,.05),e.ball($e,o*.16,.52,.41,.07);e.box(si,0,1.24,-.37,1.84,.66,.08),e.box(Ri,0,1.4,-.27,1.64,.06,.18);for(let o=-2;o<=2;o++)e.disk([sa,Zi,$e,js,bn][o+2],o*.28,1.5,-.27,.12,.16);e.disk(Yr,-.45,.94,.04,.56,.04),e.planter(16739211,-.45,1.12,.04,.48,.32,.48),e.hoop($e,-.45,1.27,.04,.26,.26,.032,cn/2),e.disk(Nn,-.45,1.26,.04,.42,.03),e.box(Ri,.46,.95,.06,.56,.05,.38),e.ball(Zi,.38,1.02,.06,.11),e.ball(16752451,.54,1.02,.08,.1)}else throw Error("Missing design: "+i);return e.mesh()}function Ll(i){return Pd.has(i)||Pd.set(i,cS(i)),Pd.get(i).clone()}function Dd(i,e,t,n=!1){let s=e===0?21:i*e<0?24:n?9:13;return e+(i-e)*Math.exp(-s*t)}function Mg(i,e,t,n){let s=e-i.x,r=t-i.y,o=Math.hypot(s,r);o>n&&(i.x=e-s/o*n,i.y=t-r/o*n);let a=s/Math.max(n,o),l=r/Math.max(n,o),c=h=>{let u=Math.max(0,(Math.abs(h)-.08)/.92);return Math.sign(h)*u*(.68+.32*u)};return{x:a,y:l,ax:c(a),ay:-c(l)}}var Gn=1800,Nd=3600,pu=["\u73CA\u745A\u82B1\u56ED","\u6708\u5149\u6C34\u6BCD\u6E7E","\u6C89\u661F\u795E\u6BBF"],ot=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),St=(i,e,t)=>i+(e-i)*t,jt=(i,e,t)=>{let n=ot((t-i)/(e-i));return n*n*(3-2*n)};function In(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Ot(i){return 14*Math.sin(.016*i)+6*Math.sin(.041*i+.5)+18*Math.sin(.009*i-1.3)}function pn(i){return 2.35*Math.sin(i*.028+1.4)+1.7*Math.cos(i*.047)+1.3*Math.sin(i*.015)}function As(i){let e=Math.floor(i*100),t=n=>String(n).padStart(2,"0");return t(Math.floor(e/6e3))+":"+t(Math.floor(e/100)%60)+"."+t(e%100)}var Ud=28,Fd=1.5,Od=2.5,mu=.94,Bd=2.22,kd=.6,Dl=.82,zd=.26,Vd=[{id:"night",name:"\u591C\u6F9C",preset:"night",suit:2,top:0,base:23.8,lane:-1.65,burst:.72},{id:"frost",name:"\u971C\u6708",preset:"frost",suit:0,top:1,base:22.9,lane:1.65,burst:.58},{id:"amber",name:"\u7425\u73C0",preset:"amber",suit:1,top:2,base:22.1,lane:-.75,burst:.45}];function Hd(i,e=0){return i.amp?ot(i.x+Math.sin(e*i.freq+i.phase)*i.amp,-6,6):i.x}var hS=[[0,0],[3.4,1.2],[-2.4,.2],[-4.2,-1.8],[2.2,2.35],[4.1,-1.45],[-2.8,-.6],[-4.2,2.45],[2.8,.5],[.3,-2.3],[-4,1.7],[3.5,-1.1],[1.2,-2.4],[-3.9,2.55],[3.8,1.1],[-2.7,-1.9],[3.9,2.6],[4.4,-2.4],[-3.7,.1],[1.5,2.65],[4.25,-1.9],[-4.15,2.5],[3.75,-1.4],[-3.8,-.6],[3.95,2.55],[-4,-2.35],[3.45,1.6],[-4.25,1.1],[3.8,-2.35],[0,0]],uS=[[0,0],[3,.8],[-2,.15],[-4,-1.7],[1,1.8],[4,.7],[0,-1.4],[-4,1.4],[-2,-1.2],[3,1.6],[4,-1.65],[-2.5,1.8],[1,.45],[-4,-1.9],[-1,1.6],[4,.5],[2,-1.5],[-3,1.85],[-4,-.6],[2,-1.35],[3,1.5],[-3,-1.65],[0,1.9],[4,-.45],[-2,1.55],[-4,-1.3],[2,-1.85],[4,1.9],[-2,1.25],[0,0]];function Ks(i,e,t={}){let n=t.length||Gn,s=(n-60)/Math.max(1,i.length-1),r=[{d:0,x:0,y:0}],o=[],a=[];for(let p=0;p<i.length;p++){let[S,y]=i[p],_=n===Gn&&i.length===30?p*60+47+(e&&p>2&&p<29?[4,-4,0,2][p%4]:0):Math.round(48+p*s+(e&&p>2&&p<i.length-1?[4,-4,0,2][p%4]:0)),w={x:S,y,d:_,kind:"ring"};a.push(w),r.push(w),o.push(w)}let l=i.length*4;function c(p){let S=1;for(;S<r.length-1&&r[S].d<p;)S++;let y=r[S-1],_=r[S],w=jt(y.d+4,_.d-9,p);return[St(y.x,_.x,w),St(y.y,_.y,w)]}let h=!!t.gp,u=In(t.seed||701),f=t.jellyEvery||0,d=t.padEvery||0,m=t.vortexEvery||0,x=!!t.movers,g=Math.max(3,Math.floor(a.length/10));for(let p=0;p<a.length;p++){let S=a[p];for(let y=4;y>0;y--){let _=S.d-y*8.1,[w,E]=c(_);o.push({d:_,x:w,y:E,kind:"pearl"})}if(p%g===1&&o.filter(y=>y.kind==="shell").length<(h?14:10)){let y=S.d+8,[_,w]=c(y);o.push({d:y,x:_,y:w,kind:"shell"})}if(p){if(h&&d&&p%d===2&&p<a.length-1){let y=S.d+18,[_,w]=c(y);o.push({d:y,x:ot(_,-4.8,4.8),y:ot(w-.55,-2.9,2.2),kind:"pad"})}if(h&&f&&p%f===Math.min(4,f-1)&&p<a.length-2){let y=S.d+14,[_,w]=c(y),E=ot(w-1.35,-3.1,.2);o.push({d:y,x:_,y:E,kind:"jelly"});let[M,T]=c(y+22),v=ot(Math.max(T+1.45,2.15),1.6,3.15);o.push({d:y+18,x:M,y:v,kind:"pearl",bonus:!0}),o.push({d:y+24,x:M,y:v,kind:"shell",bonus:!0}),o.push({d:y+30,x:M,y:v-.3,kind:"pearl",bonus:!0})}if(h&&m&&p>4&&p%m===3&&p<a.length-2){let y=S.d-19,[_,w]=c(y),E=_>0?-1:1;o.push({d:y,x:ot(_+E*2.95,-5.2,5.2),y:ot(w+(p%2?.5:-.5),-2.4,2.4),kind:"vortex"})}if(e){for(let y of p<8?[24]:[30,11]){let _=S.d-y,[w,E]=c(_),M=p<10?3.35:p<20?3.05:2.8,T=Math.abs(w)>1.5?-Math.sign(w):p%2?-1:1,v=p>=10&&y===30?[T,-T]:[T];for(let b of v){let A=w+b*M;if(Math.abs(A)<=6.1){let L=x&&p>=6&&y===30&&p%2===0;o.push({d:_,x:A,y:E,kind:"mine",amp:L?1.45:0,freq:L?1.55+u()*.65:0,phase:L?u()*Math.PI*2:0})}}}continue}for(let y=0;y<(p>9?2:1);y++){let _=S.d-(y?10:31),[w,E]=c(_),M=w>1?-1:w<-1||(p+y)%2?1:-1,T=ot(w+M*(p%3===1?3.35:4.2),-5.9,5.9),v=ot(E+[0,.9,-1][(p+y)%3],-2.1,2.1),b=x&&p>=8&&y===0&&p%3===0;o.push({d:_,x:T,y:v,kind:"mine",amp:b?1.35:0,freq:b?1.45+u()*.6:0,phase:b?u()*Math.PI*2:0}),p>6&&p%2===0&&!y&&Math.abs(w)<3.4&&o.push({d:_,x:w-M*3.9,y:-E*.65,kind:"mine"})}}}return o.sort((p,S)=>p.d-S.d),{id:t.id||(e?"challenge":"classic"),name:t.name||(e?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6"),stars:t.stars||(e?3:2),subtitle:t.subtitle||"",length:n,gp:h,rivals:!!t.rivals,gates:a,items:o,pearls:o.filter(p=>p.kind==="pearl").length,shells:o.filter(p=>p.kind==="shell").length,guide:c,timed:e,daily:!!t.daily,day:t.day||""}}function oa(i,e,t,n,s=!1){let r=In(e),o=[[0,0]],a=r()<.5?1:-1;for(let l=1;l<i-1;l++){(l===1||r()>(s?.14:.22))&&(a=-a);let c=l/(i-1),h=St(t*.78,t,c),u=St(n*.72,n,c),f=+(a*(2.15+r()*Math.max(.5,h-2.15))).toFixed(2),d=+((r()*2-1)*u).toFixed(2);o.push([f,d])}return o.push([0,0]),o}var gu=Ks(uS,!1),Sg=Ks(hS,!0),{gates:HT,items:GT,pearls:WT,guide:XT}=gu,aa=Ks(oa(40,20261,4.1,2.2),!1,{id:"bay",name:"\u73CA\u745A\u6D77\u6E7E",stars:2,length:2400,gp:!0,rivals:!0,padEvery:4,jellyEvery:9,vortexEvery:0,movers:!1,seed:311,subtitle:"2,400 m \xB7 4\u4EBA\u7ADE\u901F \xB7 \u6D0B\u6D41\u52A0\u901F\u5E26 \xB7 \u5165\u95E8\u6D77\u57DF"}),Nl=Ks(oa(46,20264,4.3,2.45),!1,{id:"jellybay",name:"\u6C34\u6BCD\u661F\u6E7E",stars:2,length:2800,gp:!0,rivals:!0,padEvery:5,jellyEvery:4,vortexEvery:9,movers:!1,seed:443,subtitle:"2,800 m \xB7 \u5BC6\u96C6\u5F39\u8DF3\u6C34\u6BCD\u7FA4 \xB7 \u9AD8\u7A7A\u5F69\u8D1D\u8FD1\u9053"}),Ul=Ks(oa(52,20262,4.45,2.65,!0),!1,{id:"trench",name:"\u6DF1\u6E0A\u6D77\u6C9F",stars:3,length:3200,gp:!0,rivals:!0,padEvery:4,jellyEvery:6,vortexEvery:7,movers:!0,seed:577,subtitle:"3,200 m \xB7 \u7ACB\u4F53\u8FD1\u9053 \xB7 \u79FB\u52A8\u6D77\u80C6 \xB7 \u6697\u6D41\u6F29\u6DA1"}),Fl=Ks(oa(60,20263,4.65,2.75,!0),!1,{id:"temple",name:"\u6C89\u661F\u56DE\u73AF",stars:4,length:3600,gp:!0,rivals:!0,padEvery:3,jellyEvery:6,vortexEvery:5,movers:!0,seed:919,subtitle:"3,600 m \xB7 \u7EC8\u6781\u957F\u9053 \xB7 \u5168\u673A\u5173 \xB7 \u8D85\u7EA7\u6D0B\u6D41\u96A7\u9053"});function fS(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e||1337}function wg(i=new Date().toLocaleDateString("sv-SE"),e=!1){let t=fS(String(i));if(e)return Ks(oa(50,t,4.45,2.55,!0),!0,{id:"daily",name:"\u6BCF\u65E5\u6D77\u6F6E",stars:3,length:3e3,gp:!0,rivals:!0,daily:!0,day:String(i),padEvery:4,jellyEvery:7,vortexEvery:8,movers:!0,seed:t^21930,subtitle:"3,000 m \xB7 \u4ECA\u65E5\u9650\u5B9A \xB7 \u9650\u65F6\u7EED\u65F6 + 4\u4EBA\u6392\u4F4D"});let n=oa(30,t,4.3,2.45);return{...Ks(n,!0),daily:!0,day:String(i)}}function xu(i,e,t){if(!i)return null;let n=i.samples,s=n.length-1;if(e===0&&t>n[s][0])return null;let r=0,o=s;if(e===0)for(;o-r>1;){let h=r+o>>1;n[h][0]>t?o=h:r=h}else r=ot(Math.floor(t/3),0,s-1),o=r+1;let a=n[r],l=n[o],c=ot(e===0?(t-a[0])/(l[0]-a[0]):t/3-r);return{d:(r+c)*3,time:St(a[0],l[0],c),x:St(a[1],l[1],c),y:St(a[2],l[2],c)}}function Tg(i){if(i.expired)return"C";let e=0;i.rank===1?e+=45:i.rank===2?e+=30:i.rank===3?e+=18:e+=8;let t=i.rings/Math.max(1,i.course.gates.length);return e+=Math.round(t*30),i.hits===0?e+=15:i.hits<=2&&(e+=8),e+=Math.min(15,i.cwwCount*5+i.perfectDrifts*3),e>=82?"S":e>=62?"A":e>=42?"B":"C"}var du=class{constructor(e,t=gu){this.course=t,this.event=e,this.reset()}reset(){let e=!!this.course.gp,t=this.course.rivals?Vd.map((n,s)=>({...n,d:2.5+s*1.4,x:n.lane,y:0,vx:0,speed:0,boost:0,done:!1,finishTime:0,nextBoost:5+s*3.5})):[];Object.assign(this,{d:0,x:0,y:0,vx:0,vy:0,time:0,speed:0,count:0,shells:0,rings:0,chain:0,perfect:0,perfectDrifts:0,cwwCount:0,pads:0,jumps:0,longest:0,deadline:this.course.timed?e?34:Ud:1/0,expired:!1,taken:new Set,boostBuffer:0,gold:0,section:0,energy:e?55:40,nitros:e?1:0,jet:0,miniReady:0,drift:0,driftCooldown:0,surge:0,cww:0,vortexDrag:0,hit:0,combo:0,cursor:0,done:!1,samples:[[0,0,0]],hits:0,rivals:t,rank:t.length?t.length+1:1,launched:!1,speedMult:1,pearlMult:1})}applyBuff(e){(e==="nitro"||e==="feast")&&(this.nitros=2,this.energy=100),e==="feast"&&(this.speedMult=1.06),e==="pearl"&&(this.pearlMult=1.25)}get length(){return this.course.length||Gn}get remaining(){return Math.max(0,this.deadline-this.time)}addEnergy(e){if(this.energy+=e,this.course.gp)for(;this.energy>=100&&this.nitros<2;)this.energy-=100,this.nitros++,this.event("nitroReady");this.energy=ot(this.energy,0,100)}launch(){return this.launched||this.done||this.time>.65?!1:(this.launched=!0,this.jet=Math.max(this.jet,2.2),this.speed=Math.max(this.speed,26),this.addEnergy(22),this.event("launch"),!0)}triggerCWW(){this.cww=Math.max(this.cww,2.45),this.surge=Math.max(this.surge,2.45),this.cwwCount++,this.hit=0,this.vortexDrag=0,this.event("cww")}boost(){if(!this.done){if(this.course.gp){if(this.nitros>=1&&this.surge<=.4){this.nitros--,this.boostBuffer=0,this.surge=3.25,this.hit=0,this.vortexDrag=0,this.jet>.08||this.miniReady>0?(this.miniReady=0,this.triggerCWW()):this.event("boost");return}if(this.miniReady>0){this.miniReady=0,this.jet=Math.max(this.jet,1.9),this.addEnergy(14),this.surge>.15?this.triggerCWW():this.event("double");return}if(this.surge>0)return;this.energy>=86?this.boostBuffer=.25:this.event("empty");return}if(!(this.surge>0)){if(this.energy<99.99){this.energy>=88?this.boostBuffer=.22:this.event("empty");return}this.boostBuffer=0,this.energy=0,this.surge=2.85,this.hit=0,this.event("boost")}}}tick(e,t,n,s){if(this.done)return;let{items:r,timed:o,gp:a}=this.course,l=this.length;e=Math.min(e,this.remaining);let c=y=>Math.max(0,y-e);this.surge=c(this.surge),this.cww=c(this.cww),this.jet=c(this.jet),this.miniReady=c(this.miniReady),this.hit=c(this.hit),this.vortexDrag=c(this.vortexDrag),this.driftCooldown=c(this.driftCooldown),this.gold=c(this.gold);let h=this.energy;if(s&&!this.driftCooldown){if(Math.abs(t)>.25&&Math.abs(this.x)<6.45&&this.speed>10){let y=this.drift;this.drift=Math.min(1,this.drift+e*1.75*Math.abs(t)),y<Dl&&this.drift>=Dl&&(this.gold=zd)}}else this.drift>0&&(this.drift>=kd&&(this.gold&&this.perfectDrifts++,this.jet=Math.max(this.jet,this.gold?2.05:.7+this.drift*.65),a&&(this.miniReady=1.15),this.addEnergy(this.gold?28:18*this.drift),this.driftCooldown=1.15,a&&this.surge>.15?this.triggerCWW():this.event("drift")),this.drift=this.gold=0);let u=(a?19.6:18.6)*(this.speedMult||1),f=this.hit>.55?8.5:u+(this.cww>0?19.2:(this.jet>0?7:0)+(this.surge>0?12.2:0))-(this.vortexDrag>0&&this.cww<=0&&this.surge<=0?6.5:0);this.speed=St(this.speed,f,1-Math.exp(-e*(this.speed<f?3.5:6)));let d=this.d,m=this.x,x=this.y,g=Math.min(e,(l-this.d)/Math.max(.1,this.speed));this.time+=g,this.d+=g*this.speed;let p=this.cww>0?1.28:this.surge?1.23:1;for(this.vx=Dd(this.vx,t*p*(this.drift?10.6:8.8),e,this.drift>0),this.vy=Dd(this.vy,n*p*6.8,e),this.x=ot(this.x+this.vx*g,-6.5,6.5),this.y=ot(this.y+this.vy*g,-3.7,3.6),Math.abs(this.x)>=6.5&&(this.vx=0),(this.y===3.6||this.y===-3.7)&&(this.vy=0),this.addEnergy(e*(a?1.35:.85));this.cursor<r.length&&this.d>=r[this.cursor].d-.4;){let y=r[this.cursor++],_=Hd(y,this.time),w=Math.hypot(_-this.x,y.y-this.y);if(y.kind==="ring")if(w<Bd){let E=w<mu;E&&this.perfect++,o&&(this.deadline+=E?Od:Fd),this.jet=Math.max(this.jet,1.75),this.chain++,this.longest=Math.max(this.longest,this.chain),this.rings++,this.addEnergy(a?14:12),this.taken.add(y),this.event(E?"perfect":"ring",y)}else this.chain=0,o&&this.event("miss");else if(y.kind==="pad")w<2.35&&(this.pads++,this.jet=Math.max(this.jet,2),this.addEnergy(18),this.taken.add(y),a&&this.surge>.15?this.triggerCWW():this.event("pad",y));else if(y.kind==="jelly")w<2.2&&(this.jumps++,this.vy=11.2,this.jet=Math.max(this.jet,2.1),this.addEnergy(16),this.taken.add(y),a&&this.surge>.15?this.triggerCWW():this.event("jump",y));else if(y.kind==="vortex")w<2.15&&(this.taken.add(y),this.surge>0||this.cww>0?(this.addEnergy(12),this.event("shield",y)):(this.vortexDrag=1.25,this.jet=0,this.vx+=this.x<_?-4.2:4.2,this.event("vortex",y)));else if(y.kind==="shell")w<1.65&&(this.shells++,this.taken.add(y),this.event("shell",y));else if(y.kind==="pearl")w<1.45?(this.addEnergy(8),this.count++,this.combo++,this.taken.add(y),this.event("pearl",y)):this.combo=0;else if(w<1.43&&!this.hit){if(this.taken.add(y),this.surge>0||this.cww>0){this.event("shield",y);continue}this.hit=1.5,this.jet=0,this.hits++,this.chain=0,this.vx=this.x<_?-6:6,this.event("hit",y)}}if(this.boostBuffer>0?(a?this.nitros>=1:this.energy>=100)?this.boost():(this.boostBuffer=c(this.boostBuffer),this.boostBuffer||this.event("empty")):!a&&h<100&&this.energy>=100&&this.event("ready"),this.rivals.length){let y=this.rank,_=0;for(let w of this.rivals){if(!w.done){w.boost=Math.max(0,w.boost-g),this.time>=w.nextBoost&&(w.boost=2.1,w.nextBoost=this.time+7.5+(1-w.burst)*6);let E=this.d-w.d,M=ot(E*.045,-3.4,4.4),T=Math.sin(this.time*.6+w.lane*2)*1.1,v=w.base+(w.boost>0?5.6:0)+M+T;w.speed=St(w.speed,v,1-Math.exp(-g*2.6)),w.d+=w.speed*g;let[b,A]=this.course.guide(w.d+4),L=ot(b+w.lane*Math.cos(this.time*.35+w.base),-5.6,5.6),B=ot(A+Math.sin(this.time*.9+w.lane)*.55,-2.8,3);w.vx=(L-w.x)*3.5,w.x=St(w.x,L,1-Math.exp(-g*4.5)),w.y=St(w.y,B,1-Math.exp(-g*4.5)),w.d>=l&&(w.d=l,w.done=!0,w.finishTime=this.time)}w.d>this.d&&_++}this.rank=_+1,this.time>1.8&&this.rank<y&&this.event("overtake")}let S=Math.min(2,Math.floor(this.d/l*3));if(S!==this.section&&(this.section=S,this.event("section")),this.d>=l-1e-6?(this.d=l,this.done=!0):this.remaining<=1e-8&&(this.time=this.deadline,this.expired=this.done=!0),this.d>=this.samples.length*3){let y=ot((this.samples.length*3-d)/(this.d-d));this.samples.push([+(this.time-g+g*y).toFixed(4),+St(m,this.x,y).toFixed(3),+St(x,this.y,y).toFixed(3)])}this.done&&this.event(this.expired?"timeout":"finish")}};function Gd(i,e){if(e===od)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$o||e===Cl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$o)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var yu=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zd(t)}),this.register(function(t){return new Jd(t)}),this.register(function(t){return new op(t)}),this.register(function(t){return new ap(t)}),this.register(function(t){return new lp(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new ep(t)}),this.register(function(t){return new tp(t)}),this.register(function(t){return new np(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new ip(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new rp(t)}),this.register(function(t){return new sp(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new cp(t)}),this.register(function(t){return new hp(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=_s.extractUrlBase(e);o=_s.resolveURL(c,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Wo(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ig){try{o[pt.KHR_BINARY_GLTF]=new up(e)}catch(u){s&&s(u);return}r=JSON.parse(o[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new yp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:o[u]=new jd;break;case pt.KHR_DRACO_MESH_COMPRESSION:o[u]=new fp(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:o[u]=new dp;break;case pt.KHR_MESH_QUANTIZATION:o[u]=new pp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function dS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Yd=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Xs(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vl(h),c.distance=u;break;case"spot":c=new _l(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ji(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},jd=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_n),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},Kd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Zd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}},Jd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$d=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],_n)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Yt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},ep=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},tp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],_n),Promise.all(r)}},np=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},ip=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],_n),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Yt)),Promise.all(r)}},sp=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},rp=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},op=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ap=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},lp=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cp=class{constructor(e){this.name=pt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},hp=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==xi.TRIANGLES&&c.mode!==xi.TRIANGLE_STRIP&&c.mode!==xi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new it,g=new N,p=new en,S=new N(1,1,1),y=new Cr(m.geometry,m.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&S.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(g,p,S));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];y.instanceColor=new Gs(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Ut.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},Ig="glTF",Ol=12,Ag={JSON:1313821514,BIN:5130562},up=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ig)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ol,r=new DataView(e,Ol),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Ag.JSON){let c=new Uint8Array(e,Ol+o,a);this.content=n.decode(c)}else if(l===Ag.BIN){let c=Ol+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},fp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=gp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=gp[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=la[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,_n,f)})})}},dp=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},pp=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},_u=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,S=1-g,y=p-f+u;for(let _=0;_!==a;_++){let w=o[x+_+a],E=o[x+_+l]*h,M=o[m+_+a],T=o[m+_]*h;r[_]=S*w+y*E+g*M+p*T}return r}},pS=new en,mp=class extends _u{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return pS.fromArray(r).normalize().toArray(r),r}},xi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Eg={9728:xn,9729:yn,9984:vh,9985:qo,9986:Vr,9987:ni},Rg={33071:Fi,33648:Po,10497:Bi},Wd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},gp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Zs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},mS={CUBICSPLINE:void 0,LINEAR:Sr,STEP:Mr},Xd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function gS(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Fr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qn})),i.DefaultMaterial}function Kr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ji(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function xS(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function yS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function _S(i){let e,t=i.extensions&&i.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+qd(t.attributes):e=i.indices+":"+qd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+qd(i.targets[n]);return e}function qd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function xp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function vS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bS=new it,yp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new dS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new gl(this.options.manager):this.textureLoader=new bl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Wo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Kr(r,a,s),Ji(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Wd[s.type],a=la[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new tn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Wd[s.type],c=la[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),S="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(S);y||(x=new c(a,p*d,s.count*d/h),y=new Ar(x,d/h),t.cache.add(S,y)),g=new Hs(y,l,f%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new tn(x,l,m);if(s.sparse!==void 0){let p=Wd.SCALAR,S=la[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new S(o[1],y,s.sparse.count*p),E=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new tn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let M=0,T=w.length;M<T;M++){let v=w[M];if(g.setX(v,E[M*l]),l>=2&&g.setY(v,E[M*l+1]),l>=3&&g.setZ(v,E[M*l+2]),l>=4&&g.setW(v,E[M*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Eg[f.magFilter]||yn,h.minFilter=Eg[f.minFilter]||ni,h.wrapS=Rg[f.wrapS]||Bi,h.wrapT=Rg[f.wrapT]||Bi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==xn&&h.minFilter!==yn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new rn(x);g.needsUpdate=!0,f(g)}),t.load(_s.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Ji(u,o),u.userData.mimeType=o.mimeType||vS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ws,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ir,Rn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Fr}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[pt.KHR_MATERIALS_UNLIT]){let u=s[pt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],_n),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Yt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ft);let h=r.alphaMode||Xd.OPAQUE;if(h===Xd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Xd.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==on&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){let u=r.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&o!==on&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ji(u,r),t.associations.set(u,{materials:e}),r.extensions&&Kr(s,u,r),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Cg(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=_S(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=Cg(new Mt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?gS(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,S=c[d];if(g.mode===xi.TRIANGLES||g.mode===xi.TRIANGLE_STRIP||g.mode===xi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Er(x,S):new dt(x,S),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===xi.TRIANGLE_STRIP?p.geometry=Gd(p.geometry,Cl):g.mode===xi.TRIANGLE_FAN&&(p.geometry=Gd(p.geometry,$o));else if(g.mode===xi.LINES)p=new zo(x,S);else if(g.mode===xi.LINE_STRIP)p=new Pr(x,S);else if(g.mode===xi.LINE_LOOP)p=new Za(x,S);else if(g.mode===xi.POINTS)p=new ps(x,S);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&yS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Ji(p,r),g.extensions&&Kr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Kr(s,u[0],r),u[0];let f=new fn;r.extensions&&Kr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Qt(Ys.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new di(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ji(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new it;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Ka(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,S=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",S)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let w=f[y],E=d[y],M=m[y],T=x[y],v=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let b=n._createAnimationTracks(w,E,M,T,v);if(b)for(let A=0;A<b.length;A++)p.push(b[A])}let S=new Or(r,void 0,p);return Ji(S,s),S})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,bS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new Bo:c.length>1?h=new fn:c.length===1?h=c[0]:h=new Ut,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ji(h,r),r.extensions&&Kr(n,h,r),r.matrix!==void 0){let u=new it;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new fn;n.name&&(r.name=s.createUniqueName(n.name)),Ji(r,n),n.extensions&&Kr(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Rn||f instanceof rn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];Zs[r.path]===Zs.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(Zs[r.path]){case Zs.weights:c=Wi;break;case Zs.rotation:c=Xi;break;case Zs.translation:case Zs.scale:c=qi;break;default:n.itemSize===1?c=Wi:c=qi;break}let h=s.interpolation!==void 0?mS[s.interpolation]:Sr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+Zs[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=xp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Xi?mp:_u;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function MS(i,e,t){let n=e.attributes,s=new ei;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new N(l[0],l[1],l[2]),new N(c[0],c[1],c[2])),a.normalized){let h=xp(la[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new N,l=new N;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=xp(la[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Bn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Cg(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=gp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return gt.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${gt.workingColorSpace}" not supported.`),Ji(i,e),MS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?xS(i,e.targets,t):i})}function Pg(i){let e=new Map,t=new Map,n=i.clone();return Lg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Lg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Lg(i.children[n],e.children[n],t)}var Bl=["\u6674\u6D77","\u971C\u6708","\u591C\u6F9C","\u7425\u73C0","\u7D2B\u85E4","\u6C50\u6A31"],vu=["\u6D41\u4E91","\u6708\u7259","\u9AD8\u675F","\u6D77\u5377","\u53CC\u9AFB","\u82B1\u9AFB"],_p=["\u6F84\u6F88","\u661F\u8292","\u91D1\u7802","\u6C34\u5149"],vp=["\u67D4\u5F27","\u5E73\u7709","\u626C\u7709","\u67F3\u53F6"],Dg=[[0,-.36,.23,-.21,.06,.48,.32],[1,.15,-.46,.02,.11,-.32,.06],[2,-.46,.36,-.36,-.16,.75,.31],[3,.26,-.12,.13,-.09,.26,.14],[2,.32,-.34,.12,.18,-.38,-.1],[0,-.12,.02,-.12,-.05,.35,.03]],ca=[["\u539F\u8272",null],["\u6708\u5149\u94F6","#dbebff"],["\u6D77\u76D0\u84DD","#68badb"],["\u4E01\u9999\u7D2B","#ac8eee"],["\u6A31\u82B1\u7C89","#f6a9bc"],["\u871C\u91D1","#efc079"],["\u7EA2\u8336\u68D5","#ac5c44"],["\u58A8\u84DD","#273250"]],ha=[["\u539F\u8272",null],["\u6D77\u84DD","#3c94ff"],["\u7FE1\u7FE0","#31c89a"],["\u7425\u73C0","#ffae35"],["\u66AE\u7D2B","#a176fb"],["\u8537\u8587","#f26899"],["\u82CD\u9752","#48d6e5"],["\u8336\u8910","#9d5c42"]],bu={width:"\u8138\u5BBD",chin:"\u4E0B\u5DF4\u957F\u5EA6",eyes:"\u773C\u775B\u5927\u5C0F",gap:"\u773C\u8DDD",tilt:"\u773C\u5C3E\u4E0A\u626C",brows:"\u7709\u6BDB\u9AD8\u4F4E",nose:"\u9F3B\u5C16\u9AD8\u5EA6",mouth:"\u5634\u5507\u5BBD\u5EA6",smile:"\u5634\u89D2\u5F27\u5EA6",shoulder:"\u80A9\u5BBD",waist:"\u8170\u8EAB",tail:"\u9C7C\u5C3E\u7C97\u7EC6",fin:"\u5C3E\u9CCD\u5927\u5C0F",length:"\u53D1\u68A2\u957F\u5EA6"},SS={face:Bl.length,hair:vu.length,hairColor:ca.length,irisColor:ha.length,eyeStyle:_p.length+1,browStyle:vp.length+1};function Es(i){let e={};for(let[t,n]of Object.entries(SS)){let s=i?.[t];e[t]=Number.isInteger(s)&&s>=0&&s<n?s:0}for(let t of Object.keys(bu)){let n=i?.[t];e[t]=Number.isFinite(n)?Math.min(100,Math.max(-100,Math.round(n))):0}return e}var wS=[["\u6674\u6D77",{}],["\u971C\u6708",{face:1,hair:1,chin:-14,fin:18}],["\u591C\u6F9C",{face:2,hair:2,eyes:8,tilt:24,length:12}],["\u7425\u73C0",{face:3,hair:3,smile:18,waist:12}],["\u7D2B\u85E4",{face:0,hair:2,hairColor:3,irisColor:6,eyeStyle:2,width:-24,tilt:35,fin:54,waist:-18}],["\u6C50\u6A31",{face:1,hair:0,eyeStyle:4,hairColor:4,irisColor:2,smile:34,chin:-28,eyes:25,length:38}]].map(([i,e])=>({name:i,look:Es(e)})),TS=[{},{fin:14,waist:-12,mouth:-16,smile:17},{fin:37,length:21,waist:-13,smile:-14,browStyle:3},{smile:46,length:11,waist:9,fin:-15},{eyeStyle:1,smile:13,fin:54,shoulder:-16,length:9},{eyeStyle:4,smile:25,mouth:18,fin:11}],$i=Bl.map((i,e)=>({name:i,look:Es({face:e,hair:e,...TS[e]})}));function Ng(i){let e=Es(i);if(i?.version===2)return e;let t=wS.findIndex(n=>Object.keys(e).every(s=>n.look[s]===e[s]));return t<0?e:Es($i[t].look)}var Og=[[9536461,14999294,8183021,238809,16420317,16760146,247007],[1324407,1141911,8060897,6684660,5736191,12775167,5565135],[2036543,4337775,13912458,16400484,10178790,16561236,16746807],[9516876,15757897,16764019,16743216,16336997,16767619,1685135],[5256347,10052065,15897833,10354175,11813882,16238079,6008831],[14049154,16755629,16768946,16270714,16756360,16765820,9597673]].map(i=>i.map(e=>new ke(e))),{PI:Wn,sin:It,cos:Lt,max:bp,min:kl,pow:AS}=Math,Xn=(i,e,t)=>new N(i,e,t),Ci=Xn(0,0,1),Un=[-1,1],Mp=new Map,Mu=0,ES=1,Ii=2,Ug=3,Sp=4,RS=5,Su=6;function CS(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=0;function l(M,T,v,b,A,L,B){e.push(M.x,M.y,M.z),n.push(T,v),s.push(b,A,L);let D=B?bp(0,kl(4,(.988-M.y)/.161)):0,O=kl(3,Math.floor(D)),F=D-O,X=Ys.smoothstep(M.z,-.08,.13);r.push(O===0?9:13+O,14+O,O===0?9:9+O,10+O),o.push((1-F)*(1-X),F*(1-X),(1-F)*X,F*X)}function c(M,T,v){let b=e.length/3;for(let A=0;A<=M;A++)for(let L=0;L<=T;L++)if(v(A/M,L/T),A&&L){let B=b+A*(T+1)+L;t.push(B-T-2,B-T-1,B,B-T-2,B,B-1)}}function h(M,T,v=.45,b=0,A=Ci,L=Mu,B=!0,D=16){let O=new Hi(M.map(Q=>Xn(...Q))),F=++a*.61803399%1,X=Array.isArray(T)?T:null;L===Mu&&(D=bp(D,6*(M.length-1)));let z;c(D,L===Ii?6:10,(Q,K)=>{if(K===0){let Ge=O.getPoint(Q),Oe=O.getTangent(Q),De=Xn().crossVectors(A,Oe);De.lengthSq()<1e-4&&(De=Xn().crossVectors(Xn(0,1,0),Oe)),De.normalize(),z&&De.dot(z.side)<0&&De.negate();let ee=Xn().crossVectors(Oe,De),se=X?Q*(X.length-1):0,be=Math.floor(se),Pe=X?Ys.lerp(X[be],X[kl(X.length-1,be+1)],se-be):T;z={center:Ge,side:De,out:ee,radius:Pe}}let Z=K*2*Wn,Ie=z.center.clone().addScaledVector(z.side,z.radius*Lt(Z)).addScaledVector(z.out,z.radius*v*It(Z));l(Ie,.5+.5*Lt(Z),Q,L,b,F,B)})}let u=(M,T=.004)=>h(M,T,1,0,Ci,Ii,!1,Math.max(6,M.length*3));function f(M,T,v,b,A=b,L=b,B=Ug,D=0,O=0){let F=B===Sp;c(F?4:8,F?8:10,(X,z)=>{let Q=(X-.5)*Wn,K=2*Wn*z,Z=Lt(Q),Ie=b*Z*Lt(K),Ge=A*It(Q);l(Xn(M+Lt(D)*Ie-It(D)*Ge,T+It(D)*Ie+Lt(D)*Ge,v+L*Z*It(K)),z,X,B,O,0,!1)})}function d(M,T,v,b,A=0){function L(B,D,O){c(4,8,(F,X)=>{let z=[0,.48,1,.54,0][Math.round(F*4)],Q=X*2*Wn,K=b*B*z*Lt(Q),Z=b*B*(F-.5)*3.21;l(Xn(M+Lt(A)*K-It(A)*Z,T+It(A)*K+Lt(A)*Z,v+D+z*b*.64*It(Q)),X,F,O,0,0,!1)})}L(1.12,0,Ii),L(.834,.292*b,Sp)}let m=(M,T)=>T.map(([v,b,A])=>[M*v,b,A]),x=(M,T,v,b=.5,A=0,L=Ci)=>h(m(M,T),v,b,A,L);c(24,64,(M,T)=>{let v=(T-.5)*Wn*2,b=1.74-.55*Lt(v)+.1*(1-Lt(v))-.1*AS(bp(Lt(v),0),4),A=M*b,L=It(A)*(1+.013*Lt(23*v+2.2*A));l(Xn(.268*It(v)*L,1.084+.347*Lt(A),-.092+.309*Lt(v)*L),T,M,ES,0,0,!1)});function g(M,T,v,b=!1){let A=b?15:17;for(let L=0;L<A;L++){let B=L/(A-1),D=1.03+B*(2*Wn-2.06),O=It(D),F=Lt(D),X=It(L*7.3),z=.028*X,Q=b?.703+.046*It(L*3.68)-.06*O*O:kl(.698,M+.086*It(8*B+.2)+.05*Lt(9*L)+.072*O*O),K=T*(.95+.1*X),Z=[[.13*O,1.362,-.084+.14*F],[.247*O,1.225,-.086+.264*F],[.273*O,1.057,-.099+.294*F],[(b?.268:.29)*O,.876,-.13+.28*F],[K*O+v*.38,.82+(Q-.82)*.34,-.171+.29*F+z],[(K+.035*X)*O+v*.9,.82+(Q-.82)*.76,-.226+.289*F+z],[(K+.054)*O+v+.047*X,Q,-.23+.262*F+.067*X]];b?Z.splice(3,4,[.289*O,.919,-.124+.29*F],[.283*O,.813,-.132+.279*F],[.259*O,.745+Q*.03,-.138+.246*F],[.204*O-.026,Q,-.125+.194*F]):M>.5&&(Z[4]=[K*O,.796,-.125+.28*F],Z[5]=[K*.9*O,.738,-.137+.262*F],Z[6]=[K*.78*O+.03*X,Q,-.114+.23*F]),h(Z,[.024,.059,.081,.081,.068,.042,.001],.63,X*.4,Xn(O*.65,0,F),Mu,!0,24)}}function p(M,T=.005,v=0){let b=(A,L,B,D)=>x(M,A.map(([O,F,X],z)=>[O+(z<2?T:0),F+(z<3?v:0),X]),L,B,D);b([[-.074,1.348,.078],[.014,1.36,.135],[.12,1.294,.196],[.219,1.204,.137],[.284,1.151,.026],[.316,1.167,-.025]],[.04,.074,.082,.062,.025,.001],.52,.15),b([[-.071,1.312,.124],[-.012,1.29,.194],[.09,1.208,.222],[.202,1.149,.163],[.266,1.144,.08]],[.037,.065,.05,.029,.001],.49,.3),b([[-.057,1.286,.168],[.014,1.212,.217],[.091,1.162,.212],[.154,1.142,.179]],[.031,.034,.015,.001],.4,.58),b([[-.071,1.31,.131],[-.133,1.3,.164],[-.205,1.224,.149],[-.239,1.12,.102],[-.212,1.036,.125]],[.045,.072,.056,.03,.001],.56,.32),b([[-.067,1.3,.162],[-.114,1.235,.207],[-.163,1.167,.185],[-.183,1.109,.147]],[.018,.031,.015,.001],.45,.78),b([[-.048,1.323,.164],[-.012,1.287,.24],[.093,1.228,.254],[.212,1.193,.192],[.29,1.202,.079]],[.004,.012,.009,.006,4e-4],.7,.93)}function S(M,T,v){x(M,[[.169,1.302,.108],[.239,1.162,.125],[.237,1.011,.102],[.259,.891,.117],[.309,.79,.148],[.276,.744+(T-.744)*.5,.182],[.234,T,.194]],[.026,.059,.044,.033,.039,.022,.001],.58,v),x(M,[[.22,1.176,.167],[.206,1.065,.152],[.219,.955,.137],[.267,.881,.168],[.273,.799,.194]],[.007,.015,.012,.008,.001],.53,v+.46)}if(i===0){g(.164,.37,.091),p(1),x(1,[[-.066,1.292,.167],[-.053,1.235,.229],[-.026,1.158,.236],[.015,1.104,.217],[.044,1.1,.204]],[.014,.015,.008,.004,4e-4],.49,.7),x(1,[[-.094,1.278,.187],[-.119,1.221,.214],[-.16,1.155,.194],[-.186,1.092,.164],[-.171,1.069,.145]],[.011,.016,.007,.004,4e-4],.58,.85);for(let M of Un)S(M,.574+M*.036,.26),x(M,[[.222,1.214,.122],[.251,1.096,.153],[.219,.984,.16],[.238,.877,.177],[.268,.812,.186],[.263,.726,.202],[.219,.681,.189]],[.02,.017,.012,.009,.006,.004,4e-4],.44,.98),x(M,[[.242,1.211,.034],[.276,1.102,.004],[.301,.921,-.054],[.387,.762,-.046],[.401,.617,-.11],[.369,.43,-.142],[.403,.312,-.121]],[.037,.034,.021,.022,.017,.014,4e-4],.54,.36),x(M,[[.176,1.356,-.014],[.25,1.25,.061],[.292,1.096,-.027],[.342,.945,-.11],[.364,.815,-.087],[.326,.655,-.069],[.383,.434,-.12],[.473,.393,-.185]],[.025,.058,.064,.057,.054,.049,.031,.001],.64,.15)}else if(i===1){g(.687,.271,-.054,!0),p(-1,-.06,.016),h([[.132,1.311,.134],[.113,1.237,.225],[.064,1.175,.236],[-.064,1.125,.231],[-.177,1.085,.143]],[.017,.024,.016,.006,3e-4],.52,.77);for(let M of Un){let T=M<0?.665:.867;x(M,[[.15,1.326,.121],[.238,1.228,.131],[.267,1.097,.108],[.26,.959,.115],[.204,T,.143]],[.013,.057,.066,.046,.001],.58,.48),x(M,[[.221,1.223,.122],[.215,1.131,.16],[.219,1.019,.149],[.188,T+.068,.147]],[.008,.026,.018,.001],.4,.8)}}else if(i===2){for(let M=-3;M<=3;M++){let T=M/3;h([[.01,1.32,-.218],[-.06+.086*T,1.451,-.264],[-.21+.1*T,1.389,-.34],[-.305+.105*T,1.161,-.378],[-.346+.097*T,.84,-.368],[-.244+.108*T,.57,-.48],[-.084+.113*T,.348,-.505],[.057+.183*T,.213+.213*T+.02*It(4*M),-.551+.124*T]],[.044,.087,.094,.106,.099,.089,.043,.001],.77,.47*T,Xn(0,0,-1),Mu,!0,28)}f(-.048,1.376,-.23,.119,.065,.112,Ii,.38);for(let M of Un)h([[.072*M,1.387,-.207],[-.057+.104*M,1.47,-.297],[-.251+.159*M,1.32,-.306],[-.365+.151*M,1.067,-.293],[-.368+.141*M,.796,-.341],[-.206+.142*M,.561,-.397],[.015+.123*M,.472-.146*M,-.451],[.174+.112*M,.434-.156*M,-.522]],[.022,.031,.039,.039,.034,.03,.013,2e-4],.55,.63);for(let M=-4;M<=4;M++){let T=.045*M;h([[.45*T,1.41,0],[.78*T,1.338,.142],[T,1.226,.227-1.71*T*T],[T*.95-.008,1.135,.225-1.43*T*T],[T*.9-.018,1.099+.021*It(M*1.4),.21-1.5*T*T]],[.021,.042,.036,.028,8e-4],.55,.31*It(7*M))}for(let M of Un)x(M,[[.122,1.344,.091],[.211,1.246,.148],[.243,1.114,.128],[.235,.93,.131],[.222,.716,.125],[.256,.589,.147]],[.026,.065,.066,.049,.029,.001],.51,.29),x(M,[[.213,1.281,.13],[.235,1.104,.177],[.215,.922,.173],[.19,.864,.165]],[.014,.031,.015,.001],.53,.64)}else if(i===3){g(.6,.299,-.02),p(-1,.034,.01),h([[.038,1.314,.134],[.023,1.234,.205],[.011,1.167,.234],[-.025,1.125,.219],[-.073,1.134,.203],[-.066,1.149,.207]],[.013,.022,.012,.008,.006,3e-4],.54,.8);for(let M of Un){for(let T=0;T<3;T++){let v=T*.036;x(M,[[.137,1.353,.046-v],[.271+v*.39,1.245,.039-v],[.261+v*.5,1.021,.001-v],[.315+v*.46,.904,-.023-v],[.312-v*.23,.779,.038-v],[.225+v*.48,.679,.013-v],[.296+v*.4,.559+v*.86,.085-v],[.357+v*.14,.617+v*.8,.107-v],[.31,.656+v*.79,.141-v]],[.03,.063,.057,.051,.056,.048,.04,.023,.001],.74,T*.19)}S(M,.632+M*.055,.19),x(M,[[.265,1.102,.09],[.296,.889,.094],[.291,.807,.105],[.219,.659,.102],[.28,.526,.139],[.384,.595,.146],[.332,.667,.159]],[.014,.015,.014,.012,.007,.005,3e-4],.54,.72)}}else if(i===4){g(.582,.227,.018);for(let M of Un){for(let T=0;T<5;T++){let v=(T-2)/2;x(M,[[.176,1.285,-.157],[.294+.045*v,1.315,-.246],[.327+.045*v,1.154,-.278],[.293+.063*v,.943,-.236],[.384+.064*v,.669,-.163],[.429+.075*v,.438,-.127],[.37+.061*v,.247,-.237],[.279+.042*v,.176+v*.124,-.28]],[.02,.065,.072,.068,.07,.074,.04,.001],.75,v*.6);let b=Wn*v*.48;x(M,[[.164,1.275,-.087],[.247,1.438+.026*Lt(b),-.083+.09*It(b)],[.361+.032*Lt(b),1.385,-.078+.116*It(b)],[.35,1.278,-.06+.075*It(b)],[.253,1.233,-.113]],[.038,.055,.068,.051,.012],.85,.15*v)}x(M,[[.015,1.349,.099],[.102,1.3,.199],[.184,1.196,.181],[.235,1.084,.112],[.22,.966,.141],[.171,.877,.134]],[.052,.079,.071,.049,.023,.001],.57,.28),x(M,[[.017,1.282,.168],[.067,1.222,.233],[.145,1.148,.206],[.185,1.059,.162]],[.026,.042,.028,.001],.48,.45),S(M,.524,.22)}h([[0,1.301,.183],[.02,1.224,.231],[.008,1.146,.226],[-.026,1.088,.209]],[.034,.029,.012,6e-4],.5,.38)}else{p(1,.052,-.009),h([[-.013,1.35,.112],[.02,1.291,.183],[.029,1.215,.225],[.095,1.138,.217],[.17,1.119,.188]],[.026,.055,.047,.021,3e-4],.58,.35),h([[-.03,1.316,.157],[-.021,1.245,.221],[-.043,1.154,.227],[-.106,1.106,.187],[-.153,1.103,.158]],[.021,.046,.029,.014,3e-4],.49,.44),h([[-.026,1.316,.179],[.003,1.251,.247],[.011,1.181,.249],[.033,1.115,.228],[.073,1.081,.195]],[.014,.016,.011,.006,3e-4],.59,.82);for(let M=0;M<8;M++){let T=M*Wn/4;h([[.073,1.207,-.248],[.258+.11*It(T),1.377+.052*Lt(T),-.224],[.266+.152*It(T),1.265+.094*Lt(T),-.282],[.198+.116*It(T),1.173+.045*Lt(T),-.333],[.112,1.123,-.26]],[.036,.101,.095,.091,.028],.8,Lt(T)*.28)}for(let M of Un)S(M,.72-.086*M,.14),x(M,[[.107,1.384,-.089],[.249,1.265,.063],[.258,1.125,.042],[.235,1.044,-.071],[.275,.878,-.164],[.192,.73,-.196],[.226,.563,-.193]],[.039,.068,.064,.053,.036,.023,.001],.69,.22)}let y=[[[.204,.201],[.194,.087],[.154,.011],[.093,-.046]],[[.158,.19],[.18,.062],[.131,-.023],[.068,-.067]],[[.236,.139],[.192,.04],[.103,-.036]],[[.154,.132],[.185,.062],[.175,-.016],[.127,-.076],[.064,-.084]],[[.204,.162],[.18,.021],[.113,-.061]],[[.138,.193],[.166,.108],[.148,.025],[.08,-.057]]][i];for(let M of Un){let v=function(D,O,F=0){let[X,z]=y[D],[Q,K]=y[kl(D+1,y.length-1)],Z=It(Wn*F),Ie=O*(1-Z*.16*O),Ge=Ie*(X+(Q-X)*F);return[M*(.246+Ge),.962+Ie*(z+(K-z)*F)-.019*It(Wn*O)+.021*(1-(D+F)/(y.length-1)),.151-1.31*Ge*O+.017*Z*O+.014*It(Wn*O)]};for(let D=0;D<y.length;D++){D<y.length-1&&c(8,8,(F,X)=>l(Xn(...v(D,F,X)),X,F,RS,D,0,!1));let O=[0,.25,.55,.81,1].map(F=>v(D,F));h(O,D===0?[.01,.008,.006,.003,2e-4]:[.007,.004,.003,.002,2e-4],.84,0,Ci,D===0?Ii:Ug,!1,9)}let b=M*(.246+.012),A=.964,L=.178;f(b,A,L,.023,.024,.013,Ii),f(b,A,L+.009,.017);let B=[.138,.207,.109,.082,.171,.123][i];u([[b,A,L],[b+.011*M,A-.03,.185],[b+.014*M,A-B,.215]],.0028),d(b+.014*M,A-B,.217,i===1?.022:.017),i!==3&&(u([[b,A,L],[b+.039*M,A-.008,.178],[b+.043*M,A-B*.58,.19]],.002),f(b+.043*M,A-B*.58,.19,.01))}function _(M,T,v,b,A=5,L=.22){for(let B=0;B<A;B++){let D=L+2*Wn*B/A,O=(F,X)=>[M+b*F*Lt(D),T+b*F*It(D),v+b*X];h([O(0,0),O(.4,.12),O(.78,.23),O(1,.34)],[.11*b,.276*b,.307*b,.015*b],.38,B/A,Ci,Su,!1,8)}f(M,T,v+.24*b,.3*b,.3*b,.205*b,Ii),f(M,T,v+.409*b,.175*b)}if(i===0){for(let M of Un)u(m(M,[[0,1.16,.264],[.079,1.24,.278],[.15,1.273,.256],[.201,1.311,.221],[.251,1.355,.13]]),.0065),u(m(M,[[.008,1.212,.283],[.049,1.288,.277],[.093,1.318,.231],[.112,1.379,.169]]),.0042),u(m(M,[[.049,1.287,.277],[.103,1.266,.279],[.154,1.275,.252]]),.0042),f(.099*M,1.265,.279,.011),f(.11*M,1.377,.168,.009),d(.191*M,1.309,.224,.019,-M*.56),h(m(M,[[.19,1.307,.219],[.214,1.333,.184],[.247,1.389,.124],[.255,1.42,.058]]),[.002,.017,.011,2e-4],.52,.2,Ci,Ii,!1),u(m(M,[[.198,1.304,.215],[.252,1.266,.168],[.29,1.169,.108]]),.003);d(0,1.213,.28,.043),f(0,1.132,.268,.009),f(-.011,1.226,.312,.005)}else if(i===1){let M=[];for(let T=0;T<=12;T++){let v=.98+T*4.52/12;M.push([.21+.074*Lt(v),1.24+.078*It(v),.205-.042*Lt(v)])}h(M,[4e-4,.014,.022,.019,.01,4e-4],.54,.3,Ci,Ii,!1,28),d(.222,1.244,.208,.022);for(let T=0;T<4;T++){let v=.252+T*.023;h([[.204,1.18,.178],[v,1.213,.16],[v+.033,1.315-T*.039,.074]],[.002,.015,4e-4],.49,.5,Ci,Su,!1)}for(let T=0;T<7;T++)f(.225+.009*T,1.168-.023*T,.2-.006*T,T%2?.006:.011)}else if(i===2){for(let M=0;M<3;M++)h([[.186,1.17,.199],[.235,1.225,.182],[.328+M*.043,1.424-M*.088,.015]],[.003,.022,4e-4],.61,.3,Ci,Ii,!1),h([[.186,1.17,.212],[.234,1.225,.201],[.322+M*.041,1.407-M*.086,.027]],[.003,.014,4e-4],.57,.1,Ci,Sp,!1);d(.207,1.199,.217,.034,-.53);for(let M=0;M<4;M++)f(.196+.019*M,1.167-.028*M,.204-M*.01,.009);u([[-.173,1.207,.215],[-.23,1.194,.189],[-.294,1.177,.119]],.005),u([[-.179,1.164,.216],[-.23,1.148,.189],[-.289,1.132,.117]],.004)}else if(i===3)for(let M of Un){let T=(...v)=>u(m(M,v),.006);T([.217,1.182,.154],[.285,1.258,.133],[.312,1.349,.046],[.301,1.407,-.008]),T([.281,1.251,.136],[.337,1.291,.124],[.37,1.366,.046]),T([.308,1.331,.058],[.275,1.355,.049],[.261,1.395,.018]);for(let[v,b,A]of[[.37,1.366,.046],[.301,1.407,-.008],[.261,1.395,.018]])f(M*v,b,A,.012);_(M*.236,1.191,.194,M>0?.089:.066,7),_(M*.302,1.134,.148,.042),f(M*.262,1.086,.162,.013)}else if(i===4)for(let M of Un){for(let b of Un)h(m(M,[[.283,1.292,.066],[.283+.069,1.292+b*.044,.088],[.283+.109,1.292+b*.105,.074],[.283+.153,1.292+b*.153,.045]]),[.002,.058,b===1?.044:.018,2e-4],.32,0,Ci,Su,!1),u(m(M,[[.283,1.292,.103],[.283+.069,1.292+b*.044,.112],[.283+.109,1.292+b*.105,.088],[.283+.153,1.292+b*.153,.045]]),.003);d(M*.283,1.292,.121,.032,M*.17),u(m(M,[[.28,1.286,.14],[.291,1.169,.137],[.345,1.102,.052],[.389,1.159,-.047]]),.003);for(let b=0;b<4;b++)f(M*(.289+.008*b),1.191-.021*b,.156-.011*b,.009)}else{_(.236,1.263,.204,.107),_(.343,1.351,.082,.061,6),_(.287,1.134,.154,.058),_(-.213,1.196,.198,.045);let M=[[-.221,1.193,.186],[-.117,1.301,.229],[.03,1.347,.202],[.157,1.313,.204],[.254,1.25,.141]];u(M,.0035);let T=new Hi(M.map(v=>Xn(...v)));for(let v=0;v<12;v++)f(...T.getPointAt(v/12).toArray(),v%3===0?.015:.008);for(let v=0;v<7;v++)f(.293+.011*Lt(v),1.174-v*.035,.12-.009*v,.01);d(.305,.891,.171,.016)}function w(M,T,v){u(M,.0037);let b=new Hi(M.map(A=>Xn(...A)));for(let A=1;A<T;A++){let L=b.getPointAt(A/T);f(L.x,L.y,L.z,A%v===0?.0114:.006)}}if(i===0){for(let M of Un)w(m(M,[[.236,1.317,.035],[.293,1.226,-.16],[.223,1.157,-.355],[.102,1.132,-.441],[0,1.166,-.458]]),14,3),u(m(M,[[0,1.154,-.458],[.044,1.098,-.46],[.139,1.122,-.426],[.238,1.206,-.313]]),.004),d(M*.11,1.111,-.455,.014);d(0,1.128,-.477,.037),f(0,1.049,-.487,.012)}else if(i===1)w([[.248,1.209,.084],[.308,1.143,-.129],[.247,1.08,-.316],[.136,1.057,-.428],[.046,1.115,-.452],[-.016,1.236,-.406]],15,3),f(.045,1.104,-.457,.019);else if(i===2){for(let M=0;M<2;M++){let T=1.284-.038*M;u([[-.452,T,-.338],[-.377,T-.019,-.442],[-.259,T-.013,-.485],[-.143,T+.038,-.433],[-.104,T+.127,-.366]],M?.006:.01)}d(-.316,1.247,-.493,.032,.36)}else if(i===3){for(let M of Un)w(m(M,[[.244,1.224,.017],[.36,1.158,-.134],[.214,1.112,-.372],[0,1.117,-.461]]),13,3),f(.046*M,1.118,-.464,.017);f(0,1.106,-.464,.026,.034,.029,Ii)}else if(i===4)for(let M of Un)w(m(M,[[.372,1.276,-.105],[.416,1.208,-.24],[.353,1.176,-.355],[.26,1.196,-.334],[.215,1.236,-.25]]),12,3),d(.349*M,1.177,-.368,.026);else{w([[-.223,1.191,.04],[-.254,1.169,-.237],[-.138,1.123,-.381],[.023,1.132,-.412],[.18,1.236,-.442],[.316,1.375,-.313]],20,2);for(let M=0;M<6;M++){let T=M*Wn/3;f(.241+.038*Lt(T),1.255+.039*It(T),-.432,.024,.032,.019,Su,T+Wn*.5)}f(.241,1.255,-.45,.019)}let E=new Mt;for(let[M,T,v]of[["position",e,3],["uv",n,2],["design",s,3],["skinWeight",o,4]])E.setAttribute(M,new tt(T,v));return E.setAttribute("skinIndex",new Tr(r,4)),E.setIndex(t),E.computeVertexNormals(),E}var IS=`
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
`,PS=`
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
`;function Fg(i){return Mp.has(i)||Mp.set(i,CS(i)),Mp.get(i)}function Bg(i,e,t){let n={...e};for(let o of["rootColor","midColor","tipColor","gemColor","wingColor","metal"])n[o]={value:new ke};let s=new zt({name:"TidalSilk",uniforms:n,vertexShader:IS,fragmentShader:PS,side:Ft,transparent:t,depthWrite:!t}),r=new Er(Fg(0),s);return r.name="Siren_Hair",r.frustumCulled=!1,r.bind(i.skeleton,i.bindMatrix),i.parent.add(r),{model:r,style(o,a){r.geometry=Fg(o);let[l,c,h,u,f,d]=Og[o];if(n.rootColor.value.copy(l),n.midColor.value.copy(c),n.tipColor.value.copy(h),n.gemColor.value.copy(u),n.wingColor.value.copy(f),n.metal.value.copy(d),a){let m=n.midColor.value.set(a);n.rootColor.value.copy(m).multiplyScalar(.33).lerp(l,.15),n.tipColor.value.copy(m).lerp(h,.44)}}}}function kg(i){return Og[i][6]}var Qi=[{name:"\u7409\u7483\u6674\u6D77",en:"AZURE TIDE",desc:"\u78A7\u84DD\u6E10\u53D8\u9CDE\u7247 \xB7 \u53CC\u7FFC\u957F\u9CCD",base:[1380424,2376130,1695999,6568130],wing:[4534487,113897,9699322,16752346],gems:3079167,light:"#75faff"},{name:"\u7EEF\u91D1\u9526\u9CA4",en:"GILDED KOI",desc:"\u8D64\u91D1\u6591\u7EB9\u9CDE\u7247 \xB7 \u7EEF\u971E\u957F\u9CCD",base:[8851281,16134709,16750393,16726363],wing:[15471165,16742205,16764503,16775385],gems:16737329,light:"#ffb248"},{name:"\u661F\u591C\u8776\u68A6",en:"NIGHTFALL",desc:"\u661F\u7D2B\u5E7B\u5F69\u9CDE\u7247 \xB7 \u7C89\u7D2B\u957F\u9CCD",base:[2820461,8398318,16734157,7480813],wing:[4199092,10964479,16545496,9371391],gems:16738799,light:"#f795ff"}],Zr=[{name:"\u6DF1\u6D77\u938F\u91D1",mesh:"Look_Sapphire",desc:"\u6302\u9888\u91D1\u8FB9 \xB7 \u84DD\u5B9D\u77F3\u80F8\u9488",light:"#70dfff"},{name:"\u73CD\u73E0\u82B1\u6F6E",mesh:"Look_Seafoam",desc:"\u8D1D\u58F3\u77ED\u4E0A\u8863 \xB7 \u73CD\u73E0\u94FE",light:"#62ffe0"},{name:"\u7C89\u6A31\u793C\u670D",mesh:"Look_Peony",desc:"\u7C89\u8272\u9886\u7ED3 \xB7 \u8377\u53F6\u8896\u53E3",light:"#ffbddc"}],wu;async function zg(i){if(wu)return;let e=new yu,t=h=>{let u=atob(h),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return e.parseAsync(f.buffer,"")},n=[0,0],[s,r]=await Promise.all(["./swimmer-e7174e1e67.glb","./parts-dafe094838.glb"].map((h,u)=>e.loadAsync(h,f=>{n[u]=f.loaded,i?.(Math.min(100,Math.floor((n[0]+n[1])*100/9655600)))})));if(!s.animations.length)throw new Error("Missing swim cycle");let o=s.scene.getObjectByProperty("isSkinnedMesh",!0),a=s.scene.getObjectByName("Rubin"),l=h=>s.scene.getObjectByName(Tt.sanitizeNodeName(h));l("04 | Victoria").userData.faceIndex=0;for(let h of["05 | Blush","06 | Sea star"])l(h)?.removeFromParent();l("02 | Details").children.find(h=>h.material?.name==="V4_Bun")?.removeFromParent();for(let h of[...r.scene.children])h.userData.faceIndex!=null&&(h.traverse(u=>{if(u.isSkinnedMesh){if(u.skeleton.bones.some((f,d)=>f.name!==o.skeleton.bones[d]?.name))throw new Error("Incompatible face rig");u.bind(o.skeleton,o.bindMatrix)}}),a.add(h));wu=s}var LS=`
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
`,DS=`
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
`,NS={Azure:1,Dorsal:1,Fins:2,Sun:3,Light:3,Lagoon:3,Sapphire:8,Seafoam:8,BlueGem:3,Surf:4,Mist:4,Iris:4,Icing:4,Coral:4,V4_Peony:7,V4_Hands:7,Pearl:4},Rs=class{constructor(e=!1){this.mesh=new fn,this.uniform={clock:{value:0},suit:{value:0},opacity:{value:1},ghost:{value:e?1:0},power:{value:0},damage:{value:0},moonlight:{value:0},outline:{value:new xt},expression:{value:new xt},detail:{value:new ue},shape:{value:new xt},faceStyle:{value:0},irisTint:{value:new ke}};let t=this.rig=Pg(wu.scene),n=new Map;this.looks=Zr.map(({mesh:s})=>{let r=t.getObjectByName(s);if(!r)throw new Error("Missing garment "+s);return r}),this.dress(0,0),this.mesh.add(t),this.bones={},this.eyes=[],this.faceGroups=[],this.faces=[],t.traverse(s=>{if(s.isBone&&(this.bones[s.name]=s),s.userData.faceIndex!=null&&(this.faceGroups.push([s,s.userData.faceIndex]),this.faces[s.userData.faceIndex]=new Map),!s.isMesh)return;s.frustumCulled=!1;let r=s.material;s.morphTargetDictionary?.Blink!==void 0&&this.eyes.push([s,s.morphTargetDictionary.Blink]);let o=r.name.startsWith("V4_");r.transparent&&(s.renderOrder=r.name==="V4_EyeGlow"?4:r.name==="V4_Brows"?3:2),n.has(r)||(r.map&&(r.map.anisotropy=4),n.set(r,new zt({name:r.name,vertexShader:LS,fragmentShader:DS,side:e?Qn:o?r.side:Ft,transparent:e||r.transparent,depthWrite:!e&&!r.transparent,uniforms:{...this.uniform,atlas:{value:r.map||null},ink:{value:r.color},glazed:{value:r.map?1:0},part:{value:NS[r.name]||(o?5:0)},feature:{value:{V4_Iris:1,V4_Brows:2,V4_Lashes:3,V4_Eyeliner:3,V4_Cheeks:4}[r.name]||0},alphaMode:{value:r.transparent?2:r.alphaTest>0?1:0}}}))),s.material=n.get(r);let a=s.parent.userData.faceIndex??s.userData.faceIndex;a!=null&&this.faces[a].set(r.name,[s,s.material])}),this.hair=Bg(t.getObjectByProperty("isSkinnedMesh",!0),this.uniform,e),this.customize(Es()),this.rest=Object.values(this.bones).map(s=>{let r=s.getWorldQuaternion(new en).invert();return{b:s,q:s.quaternion.clone(),last:s.quaternion.clone(),x:new N(1,0,0).applyQuaternion(r),y:new N(0,1,0).applyQuaternion(r),z:new N(0,0,1).applyQuaternion(r)}}),this.fitting=!1,t.rotation.y=Math.PI,this.bends=Object.values(this.bones).filter(s=>/^(Tail|Hair)/.test(s.name)).map(s=>[s,s.quaternion.clone()]),this.mixer=new Ml(t),this.action=this.mixer.clipAction(wu.animations[0]).play()}customize(e){let[t,n,s,r,o,a,l]=Dg[e.face];for(let[h,u]of this.faceGroups)h.visible=u===t;this.hair.style(e.hair,ca[e.hairColor][1]);for(let[h,u]of[["eyeStyle",["V4_Iris","V4_EyeGlow","V4_Lashes","V4_Eyeliner","V4_Sclera","V4_EyeInner"]],["browStyle",["V4_Brows"]]]){let f=this.faces[e[h]?e[h]-1:t];for(let d of u)this.faces[t].get(d)[0].material=f.get(d)[1]}t===1&&(this.faces[1].get("V4_Cheeks")[0].material=this.faces[0].get("V4_Cheeks")[1]);let c=this.uniform;c.outline.value.set(n+e.width/100,s+e.chin/100,r+e.eyes/100,o+e.gap/100),c.expression.value.set(a+e.tilt/100,l+e.brows/100,e.nose/100,e.mouth/100),c.detail.value.set(e.smile/100,e.length/100),c.shape.value.set(e.shoulder/100,e.waist/100,e.tail/100,e.fin/100),c.faceStyle.value=e.face,c.irisTint.value.set(ha[e.irisColor][1]||kg(e.face))}dress(e,t=0,n){n&&this.customize(n),this.uniform.suit.value=e;for(let s=0;s<this.looks.length;s++)this.looks[s].visible=s===t}fit(e,t=null){let{seat:n=0,glass:s=0,inside:r=1}=t||{};this.fitting=!0;let o=Math.sin(e*1.6);for(let{b:a,q:l,last:c,x:h,y:u,z:f}of this.rest){c.copy(a.quaternion),a.quaternion.copy(l);let d=a.name,m=d.endsWith("_L")?1:-1;if(d.startsWith("Arm_"))t&&a.rotateOnAxis(h,-.12-n*.18),a.rotateOnAxis(f,-m*(1.07+.037*o+n*.35+s*.28)),t||a.rotateOnAxis(h,-.094);else if(d.startsWith("Cuff_")){let x=s*(m>0?1:0);a.rotateOnAxis(f,-m*(.142+.043*Math.cos(e*1.6)+n*.38+.29*x)),a.rotateOnAxis(u,-m*((t?.28:-.132)+n*.73+x*(1.81+.13*o)))}else if(d.startsWith("Palm_"))a.rotateOnAxis(f,m*.12);else if(d==="Spine")a.rotateOnAxis(h,.026+.024*o);else if(d==="Head")a.rotateOnAxis(h,-.029+.018*Math.cos(e*1.6)),a.rotateOnAxis(f,.052+.037*o),a.rotateOnAxis(u,.065*Math.sin(.96*e)+.11*n-.17*s);else if(d.startsWith("Hair"))a.rotateOnAxis(f,.027*Math.sin(2.43*e-.91*Number(d.slice(-1)))),a.rotateOnAxis(h,.045);else if(t&&d.startsWith("Tail")){let x=Number(d.slice(-1)),g=[-.1,-.13,-.22,-.49,-.49,-.38][x],p=[-1.5,.21,.65,.03,-.61,-.61][x],S=s*[.06,.76,.76,.46,.17,.08][x];a.rotateOnAxis(u,(x===0?.99-n*.73:.068)*(1-1.23*s)),a.rotateOnAxis(h,Ys.lerp(g*(1-s)+S,p,n)-(x>1?.057:.012)*Math.sin(e*1.88-x*.67)),a.rotateOnAxis(f,.035*Math.cos(e+x*.33))}else t&&d.startsWith("Blade")?a.rotateOnAxis(h,-.23+.14*Math.sin(1.78*e)):d.startsWith("Tail")?(a.rotateOnAxis(h,-.11-.058*Math.sin(e*1.88-Number(d.slice(-1))*.67)),a.rotateOnAxis(f,.07*Math.cos(e+Number(d.slice(-1))*.33))):d.startsWith("Skirt")&&a.rotateOnAxis(f,.04*m*o);r<1&&a.quaternion.slerp(c,1-r)}}pose(e,t,n,s,r=0){if(this.fitting){for(let{b:c,last:h}of this.rest)c.quaternion.copy(h);this.fitting=!1}let o=this.uniform;o.clock.value=e,o.damage.value=r,o.power.value=s;for(let[c,h]of this.bends)c.quaternion.copy(h);this.mixer.setTime(t/(Math.PI*2)%1+1/60);for(let[c,h]of this.bends)h.copy(c.quaternion);let a=(e+1.18)%4.76,l=a<.073?a/.073:a<.185?1-(a-.073)/.112:0;for(let[c,h]of this.eyes)c.morphTargetInfluences[h]=l*l*(3-2*l);for(let c=0;c<6;c++)this.bones["Tail"+c].rotation.z+=n*.062;for(let c=0;c<3;c++)for(let h=0;h<4;h++){let u=this.bones["Hair"+c+"_"+h];u.rotation.z+=(c===0?.24:1)*n*(.021+.006*c)+(c===0?.005:.021)*Math.sin(2.81*e-h*.84+c*.45)}}};var zl=[{level:1,size:9,name:"\u521D\u59CB\u5C0F\u5C9B",p:0,s:0,appeal:0,bonusAppeal:0,desc:"9 \xD7 9 \u6E29\u99A8\u8D77\u70B9"},{level:2,size:11,name:"\u5EAD\u9662\u6269\u5EFA",p:50,s:3,appeal:80,bonusAppeal:25,desc:"11 \xD7 11 \xB7 \u591A\u51FA 40 \u683C\u5EAD\u9662\u7A7A\u95F4"},{level:3,size:13,name:"\u8C6A\u534E\u6D77\u5C9B",p:110,s:7,appeal:180,bonusAppeal:60,desc:"13 \xD7 13 \xB7 169 \u683C\u8D85\u5927\u6D77\u5C9B"}],qn=[{id:"main",floor:0,short:"1F \u4E3B\u5C4B",name:"1F \xB7 \u8D1D\u58F3\u4E3B\u5C4B",p:0,s:0,appeal:0,bonusAppeal:0,desc:"\u4E00\u5C42\u6D77\u5C9B\u4E3B\u5B85\u4E0E\u524D\u9662"},{id:"suite",floor:1,short:"2F \u5957\u623F",name:"2F \xB7 \u661F\u6D77\u5957\u623F",p:65,s:4,appeal:60,bonusAppeal:30,desc:"\u4E8C\u5C42\u72EC\u7ACB\u5367\u5BA4\u4E0E\u8863\u5E3D\u7A7A\u95F4"},{id:"view",floor:2,short:"3F \u89C2\u666F",name:"3F \xB7 \u73CA\u745A\u89C2\u666F\u5C42",p:95,s:6,appeal:120,bonusAppeal:45,desc:"\u4E09\u5C42\u5168\u666F\u6D77\u7A97\u4E0E\u4F11\u95F2\u8336\u5BA4"},{id:"terrace",floor:3,short:"4F \u661F\u7A7A",name:"4F \xB7 \u661F\u7A7A\u97F3\u4E50\u9876\u5C42",p:140,s:9,appeal:180,bonusAppeal:65,desc:"\u56DB\u5C42\u9732\u5929\u6D77\u666F\u82B1\u56ED\u4E0E\u97F3\u4E50\u53F0"}],ua=[{id:"frost",name:"\u971C\u6708",suit:0,top:1,minAppeal:0,quotes:["\u300C\u8FD9\u91CC\u7684\u5149\u5F71\u597D\u6E29\u67D4\uFF0C\u5F85\u4E00\u6574\u5929\u90FD\u4E0D\u817B\uFF01\u300D","\u300C\u8D1D\u58F3\u5C0F\u5C4B\u8D8A\u6765\u8D8A\u7CBE\u81F4\u5566\uFF0C\u6536\u4E0B\u8FD9\u70B9\u5FC3\u610F\uFF5E\u300D"]},{id:"amber",name:"\u7425\u73C0",suit:1,top:2,minAppeal:70,quotes:["\u300C\u5E03\u7F6E\u5F97\u8D85\u6709\u54C1\u4F4D\uFF0C\u4E0B\u6B21\u8FD8\u5E26\u670B\u53CB\u6765\u73A9\uFF01\u300D","\u300C\u5750\u5728\u73CA\u745A\u6C99\u53D1\u4E0A\u592A\u8212\u670D\u5566\uFF0C\u8FD9\u662F\u7ED9\u4F60\u7684\u5C0F\u8D39\uFF01\u300D"]},{id:"wisteria",name:"\u7D2B\u85E4",suit:2,top:0,minAppeal:150,quotes:["\u300C\u6D77\u5C9B\u8D8A\u6269\u8D8A\u5927\uFF0C\u7B80\u76F4\u50CF\u6D77\u5E95\u5EA6\u5047\u6751\uFF01\u300D","\u300C\u661F\u591C\u6C1B\u56F4\u7EDD\u7F8E\uFF0C\u4ECA\u5929\u7684\u5C0F\u8D39\u52A0\u500D\u5949\u4E0A\uFF01\u300D"]}],wp=[{group:"\u8D77\u5C45",name:"\u8D77\u5C45\u96C5\u96C6",need:4,bonusAppeal:35,tipPct:15},{group:"\u5367\u5BA4",name:"\u661F\u591C\u751C\u68A6",need:4,bonusAppeal:45,tipPct:20},{group:"\u6446\u4EF6",name:"\u6DF1\u6D77\u5947\u73CD",need:4,bonusAppeal:50,tipPct:25},{group:"\u5EAD\u9662",name:"\u73CA\u745A\u76DB\u666F",need:4,bonusAppeal:40,tipPct:20}];function US(i){let e=kt[i];return e?Math.max(4,Math.round(e.p*.45+e.s*6)):0}function Hg(i,e=9){let t=ur(),n=Math.floor(e/2),s=i==="terrace"?"aqua":i==="view"?"ivory":"rose",r=i==="terrace"?"ivory":i==="view"?"aqua":"cedar";for(let o=-2;o<=2;o++)for(let a=-1;a<=1;a++){let l=Et(n+o,n+a,e);t.tiles[l]=Math.abs(o)===2||Math.abs(a)===1?s:r}if(i==="terrace"){for(let o=-2;o<=2;o++)t.edges.push({k:Et(n+o,n-1,e),r:0,id:"rail"}),o!==0&&t.edges.push({k:Et(n+o,n+1,e),r:2,id:"rail"});t.edges.push({k:Et(n,n+1,e),r:2,id:"arch"})}else{for(let o=-2;o<=2;o++)t.edges.push({k:Et(n+o,n-1,e),r:0,id:o%2===0?"window":"wall"});for(let o=-1;o<=1;o++)t.edges.push({k:Et(n-2,n+o,e),r:3,id:o===0?"window":"wall"}),t.edges.push({k:Et(n+2,n+o,e),r:1,id:o===0?"window":"wall"});t.edges.push({k:Et(n,n+1,e),r:2,id:"arch"})}return t}function Vg(i,e,t){if(!i||e===t)return i;let n=Math.floor((t-e)/2),s=o=>{let[a,l]=Ui(o,e);return Et(a+n,l+n,t)},r=ur();for(let[o,a]of Object.entries(i.tiles||{}))r.tiles[s(+o)]=a;return r.edges=(i.edges||[]).map(o=>({...o,k:s(o.k)})),r.items=(i.items||[]).map(o=>({...o,k:s(o.k)})),r}function FS(i=""){return{level:1,activeRoom:"main",unlocked:{main:!0},rooms:{},tips:{frost:!0,amber:!0,wisteria:!0},tipDay:i,tipCount:0}}function Gg(i,e=""){let t=FS(e);if(!i||typeof i!="object")return t;if([1,2,3].includes(i.level)&&(t.level=i.level),i.unlocked&&typeof i.unlocked=="object")for(let n of qn)i.unlocked[n.id]===!0&&(t.unlocked[n.id]=!0);if(typeof i.activeRoom=="string"&&t.unlocked[i.activeRoom]&&(t.activeRoom=i.activeRoom),i.rooms&&typeof i.rooms=="object")for(let n of qn){if(n.id==="main"||!t.unlocked[n.id])continue;let s=i.rooms[n.id];s&&typeof s=="object"&&s.tiles&&Array.isArray(s.edges)&&Array.isArray(s.items)&&(t.rooms[n.id]=s)}if(i.tips&&typeof i.tips=="object")for(let n of ua)typeof i.tips[n.id]=="boolean"&&(t.tips[n.id]=i.tips[n.id]);return typeof i.tipDay=="string"&&(t.tipDay=i.tipDay),Number.isSafeInteger(i.tipCount)&&i.tipCount>=0&&(t.tipCount=i.tipCount),t}function Vl(i){return zl.find(e=>e.level===i.level)?.size||9}function Tp(i,e){let t=[],n=e?.activeRoom||"main";for(let s of qn)s.id===n?t.push(i.plan):e?.unlocked?.[s.id]&&e.rooms[s.id]&&t.push(e.rooms[s.id]);return t}function ts(i,e){let t=Tp(i,e),n=0,s={\u8D77\u5C45:new Set,\u5367\u5BA4:new Set,\u6446\u4EF6:new Set,\u5EAD\u9662:new Set};for(let f of t)for(let d of f.items){n+=US(d.id);let m=kt[d.id];m&&s[m.group]&&s[m.group].add(d.id)}let r=wp.filter(f=>s[f.group].size>=f.need),o=r.reduce((f,d)=>f+d.bonusAppeal,0),a=r.reduce((f,d)=>f+d.tipPct,0),l=zl.filter(f=>f.level<=(e?.level||1)).reduce((f,d)=>f+d.bonusAppeal,0),c=qn.filter(f=>e?.unlocked?.[f.id]).reduce((f,d)=>f+d.bonusAppeal,0),h=n+o+l+c,u=ua.filter(f=>h>=f.minAppeal);return{total:h,furnitureScore:n,setAppeal:o,tipBonusPct:a,activeSets:r,activeGuests:u,groupCounts:Object.fromEntries(Object.entries(s).map(([f,d])=>[f,d.size]))}}function Hl(i,e){let t=zl.find(s=>s.level===e.level+1);if(!t)return{ok:!1,reason:"\u5DF2\u6269\u5EFA\u81F3\u6700\u5927\u8C6A\u534E\u6D77\u5C9B"};let{total:n}=ts(i,e);return n<t.appeal?{ok:!1,next:t,reason:"\u9700\u8981\u4EBA\u6C14\u503C\u8FBE\u5230 "+t.appeal}:i.p<t.p||i.s<t.s?{ok:!1,next:t,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0,next:t}}function Wg(i,e){let t=Hl(i,e);if(!t.ok)return null;let n=Vl(e),s=t.next.size;i.p-=t.next.p,i.s-=t.next.s,i.plan=Vg(i.plan,n,s);for(let r of qn)r.id!==e.activeRoom&&e.rooms[r.id]&&(e.rooms[r.id]=Vg(e.rooms[r.id],n,s));return e.level=t.next.level,t.next}function Gl(i,e,t){let n=qn.find(r=>r.id===t);if(!n)return{ok:!1,reason:"\u672A\u77E5\u623F\u95F4"};if(e.unlocked[t])return{ok:!1,room:n,reason:"\u5DF2\u89E3\u9501"};let{total:s}=ts(i,e);return s<n.appeal?{ok:!1,room:n,reason:"\u9700\u8981\u4EBA\u6C14\u503C\u8FBE\u5230 "+n.appeal}:i.p<n.p||i.s<n.s?{ok:!1,room:n,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0,room:n}}function Xg(i,e,t){let n=Gl(i,e,t);return n.ok?(i.p-=n.room.p,i.s-=n.room.s,e.unlocked[t]=!0,e.rooms[t]=Hg(t,Vl(e)),n.room):null}function Ap(i,e,t){return!e.unlocked[t]||e.activeRoom===t?!1:(e.rooms[e.activeRoom]=i.plan,i.plan=e.rooms[t]||Hg(t,Vl(e)),e.activeRoom=t,!0)}function Ep(i,e,t=!1){if(!t&&i.tipDay===e)return!1;i.tipDay=e;for(let n of ua)i.tips[n.id]=!0;return!0}function Rp(i,e,t){let n=ua.find(c=>c.id===t);if(!n||!e.tips[t])return null;let s=ts(i,e);if(!s.activeGuests.some(c=>c.id===t))return null;e.tips[t]=!1,e.tipCount=(e.tipCount||0)+1;let r=6+Math.min(12,Math.floor(s.total/35)),o=Math.round(r*(1+s.tipBonusPct/100)),a=e.tipCount%3===0?1:0;i.p+=o,i.s+=a;let l=n.quotes[e.tipCount%n.quotes.length];return{guest:n,pearls:o,shells:a,quote:l}}var{sin:Js,cos:Wl,PI:fa}=Math,da=(i,e,t)=>new N(i,e,t),OS=(i,e,t)=>i+Math.atan2(Js(e-i),Wl(e-i))*t,qg=da(0,1,0),Cp=class{constructor(e){let t=new fi(384,512);this.target=t,this.camera=new di(-1,1,1,-1,.001,8),this.camera.layers.set(1),e.mesh.traverse(o=>o.layers.enable(1));let n=new Lr(1,64),s=n.attributes.uv;for(let o=0;o<s.count;o++)s.setX(o,1-s.getX(o));let r=new zt({uniforms:{portrait:{value:t.texture},night:{value:0},time:{value:0}},vertexShader:`varying vec2 st;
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
        }`});this.disc=new dt(n,r)}draw(e,t,n,s){let{disc:r,camera:o,target:a}=this,l=t.userData.id==="vanity";r.material.uniforms.night.value=+e.state.night,r.material.uniforms.time.value=e.u.clock.value;let c=l?.415:.374,h=l?.415:.586;r.position.set(0,l?1.193:.98,l?-.171:.045),r.scale.set(c,h,1),r.parent!==t&&t.add(r),o.position.copy(r.position).applyQuaternion(t.quaternion).add(t.position),o.rotation.y=t.rotation.y+fa,o.left=-c,o.right=c,o.top=h,o.bottom=-h,o.updateProjectionMatrix();let u=s-t.rotation.y,f=o.projectionMatrix;f.elements[8]=Math.tan(u)/c,f.elements[9]=-Math.tan(n)/(h*Wl(u)),o.projectionMatrixInverse.copy(f).invert();let d=e.renderer,m=d.getRenderTarget(),x=d.getClearAlpha();try{d.setRenderTarget(a),d.setClearAlpha(0),d.render(e.scene,o)}finally{d.setRenderTarget(m),d.setClearAlpha(x)}}};function BS(i,e,t=9){if(i==="swim"){let[l,c]=Ui(e,t),h=(t-1)/2;return{pos:da(l-h,1.15,c-h),center:da(l-h,1.03,c-h),facing:.16,angle:.53,tilt:.22,height:2.13,width:1.75}}let{position:n,rotation:s,userData:{id:r}}=e,o=(l,c,h)=>da(l,c,h).applyAxisAngle(qg,s.y).add(n);if(i==="sit"){let l=ef[r]+.118,c=r==="bed"||r==="canopy"?.57:r==="stool"||r==="swing"?.04:.11;return{pos:o(0,l,c),center:o(.22,l+.1,c+.34),facing:s.y,angle:s.y-.41,tilt:.23,height:1.89,width:2.05}}if(i==="play")return{pos:o(0,.72,r==="piano"?.74:.62),center:o(0,.94,.16),facing:s.y+fa,angle:s.y+.54,tilt:.21,height:1.88,width:1.98};let a=r==="vanity";return{pos:o(-.394,a?.71:.54,a?.54:.675),center:o(-.185,a?1.122:.94,.18),facing:s.y+fa-.48,angle:s.y+.585,tilt:.072,height:1.63,width:1.585}}var Tu=class{constructor(e){this.swimmer=e,this.action="",this.index=-1,this.progress=1,this.current=null,this.turn=0,this.zoom=1}set(e="",t=-1,n=!1){this.action=e,this.index=t,this.turn=0,this.zoom=1,this.from=this.current,this.progress=n||!this.from?1:0,this.glass?.disc.removeFromParent()}rotate(e){this.turn=this.action==="mirror"?ot(e,-.21,.2):e}frame(e,t,n,s,r){let{action:o,index:a}=this,l=o==="sit",c=o==="mirror",h=t*.204+.29,u=e.gridSize||9,f=4.45*(e.islandScale||1),d=o==="swim"?a:e.furniture[a],m=o?BS(o,d,u):{...r,facing:h+fa/2,pos:da(Js(h)*f,1.02+.24*Wl(t*1.27),Wl(h)*f)};if(o)if(m.angle+=this.turn,m.span=Math.max(m.width/s.width,m.height/s.height)/this.zoom,l&&d?.userData.id==="swing"){let w=.075*Js(t*2.1);m.pos.add(da(0,.02*(1-Wl(t*2.1)),w).applyAxisAngle(qg,d.rotation.y))}else o==="play"?m.pos.y+=.036*Js(t*3.4):l||(m.pos.y+=.032*Js(1.72*t));let x=this.from?.inside&&o?.76:1.04;this.progress=Math.min(1,this.progress+n/x);let g=jt(0,1,this.progress),p=this.from,S={...m,center:m.center.clone(),inside:+!!o,seat:+l,glass:+c},y=0;if(g<1){for(let v of["inside","seat","glass","tilt"])S[v]=St(p[v],S[v],g);for(let v of["angle","facing"])S[v]=OS(p[v],m[v],g);S.span=Math.exp(St(Math.log(p.span),Math.log(m.span),g)),S.center.lerp(p.center,1-g),S.pos=m.pos.clone().lerp(p.pos,1-g);let w=m.pos.x-p.pos.x,E=m.pos.z-p.pos.z,M=Math.hypot(w,E);y=Js(g*fa)*Math.min(1,M*.78);let T=y*Math.min(.78,.22*M+.13);S.pos.y+=T,S.center.y+=T*.89,S.span*=1+.19*y,S.facing+=y*.64*Js(Math.atan2(w,E)-S.facing)}this.current=S;let _=this.swimmer;return _.mesh.position.copy(S.pos),_.mesh.scale.setScalar(St(.68,.54,S.inside)),_.mesh.rotation.set(-.143*(1-S.inside)-.23*y*S.inside,S.facing+fa,.125*Js(t*.96)*(1-S.inside),"YXZ"),_.pose(t,t*2.5,.16,0),S.inside>0&&_.fit(t,S),c&&g>.88&&(this.glass||(this.glass=new Cp(_)),this.glass.draw(e,d,S.tilt,S.angle)),S}};var Yn=Math.PI,Au=Yn*2,{sin:Kt,cos:Fn}=Math,$s=(...i)=>new N(...i),kS=$s(0,1,0),Yg=(i,e=9)=>{let[t,n]=Ui(i,e),s=(e-1)/2;return[t-s,n-s]},zS=new Set(["lamp","jelly","fountain","beacon"]);function jg(i){let e=new xl(16775935,16757422,1.64),t=new Xs(16773072,2.08),n=new Xs(7989247,1.4);return t.position.set(-4,8,5),n.position.set(4,3,-6),i.add(e,t,n),{sky:e,sun:t,fill:n}}function VS(i){let e=new Vs,t=new di(-1,1,1,-1,.01,30);jg(e),e.background=new ke(1068136);let n=i.getSize(new ue),s=i.getPixelRatio(),r={};i.setPixelRatio(1),i.setSize(172,152,!1);let o=document.createElement("canvas");o.width=172,o.height=152;let a=o.getContext("2d");try{for(let l of[...Object.keys(li),...vi.map(c=>c.id)]){let c=Ll(l),h=c.geometry.boundingBox,u=h.getCenter($s()),f=h.getSize($s()),m=Math.max(f.x*.92+f.z*.38,f.y*.94+(f.z*.85+f.x*.36)*.5)*.574;t.left=-m*1.13,t.right=m*1.13,t.top=m,t.bottom=-m,t.position.copy(u).add($s(2.2,Zn.includes(l)?6.4:3.1,5.2)),t.lookAt(u),t.updateProjectionMatrix(),e.add(c),i.render(e,t),a.drawImage(i.domElement,0,0),r[l]=o.toDataURL("image/png"),c.removeFromParent()}}finally{i.setPixelRatio(s),i.setSize(n.x,n.y,!1)}return r}function HS(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,1,48,48,47);return t.addColorStop(0,"white"),t.addColorStop(.37,"#ffffff8a"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new ms(i)}function GS(i,e){let t=Ll("ivory").material.clone();return t.shininess=42,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{ripples:i.u.tile}),n.vertexShader=`varying vec3 place;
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
    `)},t}function WS(i,e){let t=new dt(new Gi(2,2),new zt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
   void main(){
     float q=st.x-.29*st.y;
     float k=q+.006*sin(7.*q+clock*.27);
     float rays=pow(.5+.5*sin(k*29.+cos(k*73.)),4.)*.15+pow(.5+.5*cos(61.*k+clock*.13),9.)*.076;
     float f=st.y*(1.-.54*abs(st.x-.44));
     vec3 day=mix(vec3(.008,.105,.25),vec3(.09,.775,.81),f)+vec3(.3,.8,.72)*f*rays;
     vec3 moon=mix(vec3(.02,.025,.13),vec3(.12,.24,.5),f)+vec3(.15,.29,.45)*f*rays;
     gl_FragColor=vec4(mix(day,moon,night),1.);
   }`}));t.frustumCulled=!1,t.renderOrder=-20,i.add(t)}function XS(i,e){let t=new Ts,n=In(227),s=15185269;t.disk(1200753,0,-1.24,0,12,1.42),t.disk(2524805,0,-.825,0,12.57,.73),t.disk(s,0,-.42,0,12.92,.54);for(let f=0;f<78;f++){let d=f*Au/78,m=6.27+n()*.32,x=Fn(d)*m,g=Kt(d)*m;if(t.stone([3371145,4290704,5085604,7708316][f%4],x,-.76-n()*.17,g,.75+n()*.6,1+n()*.9,.88+n()*.38),t.stone(f%2?16764564:16301176,Fn(d)*6.15,-.323,Kt(d)*6.15,.85,.48,.87),f%2===0){let p=.54+n()*.85;f%6===0?fu(t,x,-.22,g,p*1.24,f%4?16745375:16736572):uu(t,x,-.19,g,p,f%4?10842347:2942885)}f%7===0&&t.star(f%2?16739640:15684468,x*.851,-.072,g*.851,.3+n()*.32,-Yn/2,d)}for(let f=0;f<148;f++){let d=n()*Au,m=5.03+n()*.995,x=.05+n()*.153;t.stone(f%3?16775638:16031831,Fn(d)*m,-.088,Kt(d)*m,x,x*.76,x*.81)}for(let f=0;f<35;f++){let d=n()*Au,m=9.9+n()*3,x=Fn(d)*m,g=Kt(d)*m;t.stone(f%3?1339787:1137018,x,-4.15,g,3.09,4.9+n()*1.68,2.84),f%2===0&&fu(t,x,-1.3,g,1.65,3700900)}let r=new fn;r.add(t.mesh());let o=new zt({uniforms:e,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
 void main(){
  vec2 p=st*.91;float t=clock*.27;
  float q=sin(p.x*4.+sin(2.1*p.y+t))+cos(p.y*4.7+cos(2.9*p.x-t))+.53*sin(dot(p,vec2(6.,2.))+t);
  float l=pow(1.-min(1.,abs(q)*.67),5.);
  float f=smoothstep(4.2,6.4,length(st));
  vec3 sun=mix(vec3(1.,.866,.648),vec3(.83,.630,.42),f)+l*vec3(.108,.122,.154)+.019*sin(p.x*6.+p.y*14.);
  gl_FragColor=vec4(mix(sun,sun*vec3(.30,.48,.75),night),1.);
 }`}),a=new dt(new Lr(6.23,80),o);a.rotation.x=-Yn/2,a.position.y=-.101,r.add(a),i.add(r);let l=[];for(let f=0;f<17;f++){let d=new Ts,m=[16755506,16739465,8254964,16770704][f%4];d.ball(m,0,0,0,.19,.293,.558),d.ball(16776155,0,0,.03,.196,.298,.105),d.taper(m,0,0,.31,.24,.22,.095,-Yn/2,0,Yn/2);for(let g of[-1,1])d.ball(12363,g*.073,.035,-.14,.046);let x=d.mesh();x.scale.setScalar(.67+n()*.68),i.add(x),l.push(x)}let c=[];for(let f=0;f<295;f++)c.push((n()-.5)*24,n()*13-4,(n()-.5)*24);let h=new Mt;h.setAttribute("position",new tt(c,3));let u=new ps(h,new Ws({size:2.4,sizeAttenuation:!1,color:13697023,transparent:!0,opacity:.53,depthWrite:!1}));return i.add(u),{island:r,move:(f,d=1)=>{for(let x=0;x<l.length;x++){let g=l[x],p=x*1.273+.155*f,S=(7.45+.34*Kt(x*1.13))*d;g.position.set(Kt(p)*S,.19+Kt(x*3)*1.04+.17*Kt(f*2.51+x),Fn(p)*S),g.rotation.y=p-Yn/2+.14*Kt(f*6+x)}let m=h.attributes.position;for(let x=0;x<m.count;x++)m.setY(x,(c[x*3+1]+4+f*(.19+.04*(x%7)))%13-4);m.needsUpdate=!0}}}function qS(i,e,t=9){let n=new Set(Object.keys(i.tiles).map(Number)),s=new Ts,r=(t-1)/2,[o,a]=[[293260,2872003],[11484004,16743557],[3422347,9800951]][e];for(let l of n){let[c,h]=Yg(l,t),u=1,f=1;for(;c+u<=r&&n.has(l+u);)u++;for(;h+f<=r&&Array.from({length:u},(S,y)=>n.has(l+f*t+y)).every(Boolean);)f++;for(let S=0;S<u;S++)for(let y=0;y<f;y++)n.delete(l+y*t+S);let d=c+(u-1)/2,m=h+(f-1)/2,x=Math.min(1,f*.242),g=Math.hypot(f/2,x),p=Math.atan2(x,f/2);for(let S of[-1,1]){let y=1.87+x/2,_=m+S*f/4;s.box(o,d,y,_,u+.17,.15,g+.18,S*p);for(let w=0;w<f;w++){let E=(w+.5)/f;s.box(w%2?a:o,d,1.97+(1-E)*x,m+S*f*E/2,u+.18,.121,g/f+.048,S*p)}for(let w=0;w<=u*2;w++)s.box(w===0||w===u*2?16762468:a,c-.5+w*.5,y+.16,_,.058,.058,g+.18,S*p);s.box(16763750,d,1.92,m+S*(f/2+.094),u+.23,.096,.1);for(let w of[-1,1]){let E=d+w*(u*.5-.052),M=m+S*(f*.5-.052);s.disk(16773309,E,.97,M,.132,1.831),s.disk(15642698,E,.22,M,.19,.25)}for(let w=0;w<Math.ceil(10*x);w++)s.slab(16768945,d+S*(u/2-.042),1.793+w*.1,m,.091,.13,f*(1-w*.1/x));s.ball(16767605,d+S*u/2,2.14+x,m,.218)}s.box(16763240,d,2.06+x,m,u+.35,.14,.19)}return s.p.length?s.mesh():null}function Ip(i,e,t,n=9){let{id:s,k:r,r:o}=t,[a,l]=Yg(r,n),[c,h]=ho(s,o);if(i.rotation.y=-o*Yn/2,Zn.includes(s))i.position.set(a,0,l);else if(kt[s])i.position.set(a+(c-1)/2,e.tiles[r]?.12:-.095,l+(h-1)/2);else{let[u,f]=rc[o];i.position.set(a+u*.5,.12,l+f*.5)}}var Eu=class{constructor(e){this.renderer=e.renderer,this.thumbs=VS(this.renderer),this.scene=new Vs,this.cam=new di(-8,8,6,-6,.1,110),this.light=jg(this.scene),this.u={night:{value:0},clock:{value:0},closeUp:{value:0},swimmer:{value:$s()}},this.paint=GS(e,this.u),WS(this.scene,this.u);let t=XS(this.scene,this.u);this.move=t.move,this.island=t.island,this.gridSize=9,this.islandScale=1,this.floorIndex=0,this.tower=new fn,this.scene.add(this.tower),this.house=new fn,this.scene.add(this.house),this.angle=.58,this.zoom=1,this.pan=$s(),this.edit=!1,this.cover=!1,this.glow=HS(),this.glowMats=new Map,this.sparks=[],this.sparkGroup=new fn,this.scene.add(this.sparkGroup),this.ray=new Sl,this.ground=new hi(kS,0),this.ghostMat=new on({color:4194268,transparent:!0,opacity:.62,depthWrite:!1,side:Ft}),this.shadowMat=new on({map:this.glow,color:3481666,transparent:!0,opacity:.46,depthWrite:!1}),this.shadowGeo=new Gi(1,1),this.ring=new dt(new ul(.42,.5,40),new on({color:16772720,side:Ft})),this.ring.rotation.x=-Yn/2,this.scene.add(this.ring),this.grid=new Xo(9,9,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.pets=new Rs,this.room=new Tu(this.pets),this.scene.add(this.pets.mesh),this.guests=ua.map((n,s)=>{let r=new Rs,o=$i.find(l=>l.name===n.name)?.look;r.dress(n.suit,n.top,o),r.mesh.scale.setScalar(.58),r.mesh.visible=!1;let a=this.flare(s%2?16749768:16768862,1.15);return a.position.set(0,1.9,0),r.mesh.add(a),this.scene.add(r.mesh),{id:n.id,name:n.name,mermaid:r,orb:a,active:!1,hasTip:!1}}),this.treasures=hr.map(([n],s)=>{let r=new Ts,o=.32+s*Yn/2;if(n)r.ball(16760621,0,0,0,.42),r.ball(16776161,-.06,.078,.123,.171),r.hoop(16768641,0,0,0,.567,.567,.029);else{for(let l=-3;l<=3;l++)r.ball(l%2?16730505:16751549,.21*Kt(l*.39),-.16+.22*Fn(l*.39),0,.157,.49,.164,0,0,-l*.39);r.ball(16773825,0,-.169,.079,.183)}let a=r.mesh();return a.position.set(5.38*Fn(o),.35,5.38*Kt(o)),a.userData.find=s,a.add(this.flare(n?16763698:16733831,1.38)),this.scene.add(a),a})}flare(e,t){this.glowMats.has(e)||this.glowMats.set(e,new Vi({map:this.glow,color:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ai}));let n=new ds(this.glowMats.get(e));return n.scale.set(t,t,1),n}burst(e,t="play"){let n={play:[16770168,9435111,16757983],splash:[8321023,14221311,5432014],chest:[16767324,16774576,16751549]},s=n[t]||n.play,r=t==="chest"?16:12;for(let o=0;o<r;o++){let a=o/r*Au+Math.random()*.45,l=(t==="splash"?.55:.42)+Math.random()*.45,c=(t==="chest"?.36:.28)+Math.random()*.18,h=this.flare(s[o%s.length],c);h.position.set(e.x+Fn(a)*.22,e.y+.72+Math.random()*.35,e.z+Kt(a)*.22),this.sparkGroup.add(h),this.sparks.push({sp:h,vx:Fn(a)*l,vy:(t==="splash"?1.55:1.1)+Math.random()*.65,vz:Kt(a)*l,age:0,life:1.05+Math.random()*.45,base:c,gravity:t==="splash"?1.6:.2})}}snap(e,t,n="\u9010\u6F6E \xB7 Tide Rush"){this.frame(e,t,0);let s=this.renderer.domElement,r=document.createElement("canvas");r.width=s.width,r.height=s.height;let o=r.getContext("2d");o.drawImage(s,0,0);let a=Math.round(Math.min(r.width,r.height)*.028),l=Math.max(14,Math.round(r.height*.022));o.font="700 "+l+'px "PingFang SC","Microsoft YaHei",sans-serif';let c=o.measureText(n).width,h=r.width-a-c-l*1.4,u=r.height-a-l*1.8,f=c+l*1.4,d=l*1.8;return o.fillStyle="rgba(4, 32, 61, 0.62)",o.beginPath(),o.roundRect(h,u,f,d,d/2),o.fill(),o.strokeStyle="rgba(177, 246, 255, 0.42)",o.lineWidth=Math.max(1,l*.07),o.stroke(),o.fillStyle="#e8ffff",o.textBaseline="middle",o.fillText(n,h+l*.7,u+d/2),r.toDataURL("image/png")}setSize(e=9){e!==this.gridSize&&(this.gridSize=e,this.islandScale=e===13?1.44:e===11?1.22:1,this.island.scale.set(this.islandScale,1,this.islandScale),this.grid&&(this.grid.removeFromParent(),this.grid.geometry.dispose()),this.grid=new Xo(e,e,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.treasures.forEach((t,n)=>{let s=.32+n*Yn/2,r=5.38*this.islandScale;t.position.set(r*Fn(s),.35,r*Kt(s))}))}syncGuests(e,t){let n=!this.edit&&!this.room.action;for(let s of this.guests)s.active=e.includes(s.id),s.hasTip=!!t[s.id],s.mermaid.mesh.visible=n&&s.active,s.orb.visible=n&&s.active&&s.hasTip}rebuild(e,t=this.gridSize,n=null,s=0){this.setSize(t),this.floorIndex=s,this.state=e,this.extraPlans=n;let{tiles:r,items:o,edges:a}=e.plan;this.house.clear(),this.tower.clear(),this.targets=[],this.furniture=[],this.walls=[],this.clearGhost(),this.roof&&this.roof.geometry.dispose();let l=1.18,c=s*l;if(this.island.position.y=-c,s>0){let h=new Ts;for(let f=0;f<s;f++){let d=-c+f*l,m=5.4+(s-1-f)*.45,x=4.4+(s-1-f)*.35;h.box(f%2?1469829:1737368,0,d+l*.5,0,m,l-.08,x),h.box(16765562,0,d+l-.03,0,m+.18,.09,x+.18);for(let g of[-1,1])for(let p of[-1,1])h.disk(16773309,g*(m*.48),d+l*.5,p*(x*.48),.18,l);for(let g=-1;g<=1;g++)h.ball(16772249,g*1.45,d+l*.52,x*.51,.28),h.ball(16772249,m*.51,d+l*.52,g*1.15,.28)}let u=h.mesh();u.material=this.paint,this.tower.add(u)}this.roof=this.cover?qS(e.plan,e.roof,this.gridSize):null,this.roof&&this.house.add(this.roof);for(let[h,u]of Object.entries(r))this.add({k:+h,id:u,r:0},"tiles",+h);a.forEach((h,u)=>this.add(h,"edges",u)),o.forEach((h,u)=>this.add(h,"items",u)),this.treasures.forEach((h,u)=>{h.position.y=.35-c,h.visible=!(e.found&1<<u)&&!this.edit&&!this.room.action&&s===0}),this.grid.visible=this.edit&&!this.cover,this.grid.material.color.set(e.night?16777215:1397873),this.pets.mesh.visible=!this.edit,this.pets.uniform.moonlight.value=+e.night;for(let h of this.guests)h.mermaid.uniform.moonlight.value=+e.night;this.u.night.value=+e.night,this.light.sky.color.set(e.night?10009343:16775935),this.light.sun.color.set(e.night?12298238:16773072),this.light.sun.intensity=e.night?.88:2.08,this.light.fill.intensity=e.night?1:1.4,this.ring.visible=!1}add(e,t,n){let s=Ll(e.id);if(s.material=this.paint,Ip(s,this.state.plan,e,this.gridSize),s.userData={type:t,index:n,...e},this.house.add(s),this.targets.push(s),t==="edges"&&this.walls.push(s),t==="items"){this.furniture[n]=s;let[r,o]=ho(e.id,e.r),a=new dt(this.shadowGeo,this.shadowMat);if(a.rotation.x=-Yn/2,a.scale.set(r*1.65,o*1.65,1),a.position.copy(s.position),a.position.y+=.013,this.house.add(a),s.shadow=a,zS.has(e.id)){let l=this.flare(e.id==="jelly"?16626687:16767585,this.state.night?1.94:1.03);l.position.set(0,s.geometry.boundingBox.max.y*.79,.162),this.room.action&&l.scale.multiplyScalar(.66),s.add(l)}}}clearGhost(){this.ghost&&this.ghost.removeFromParent(),this.ghost=null}preview(e,t){if(!e){this.clearGhost();return}this.ghost?.name!==e.id&&(this.clearGhost(),this.ghost=Ll(e.id),this.ghost.name=e.id,this.ghost.material=this.ghostMat,this.scene.add(this.ghost)),Ip(this.ghost,this.state.plan,e,this.gridSize),this.ghost.position.y+=.025,this.ghostMat.color.set(tf(this.state,e,t,this.gridSize,this.extraPlans)?16728927:2555850)}hit(e,t){this.ray.setFromCamera({x:e/innerWidth*2-1,y:1-t/innerHeight*2},this.cam);let n=this.ray.ray.intersectPlane(this.ground,$s()),s=this.gridSize/2,r=n&&Math.max(Math.abs(n.x),Math.abs(n.z))<s?Math.round(n.x+(this.gridSize-1)/2)+Math.round(n.z+(this.gridSize-1)/2)*this.gridSize:-1,o=c=>this.ray.intersectObjects(c,!1).find(h=>h.object.visible)?.object;if(!this.edit&&!this.room.action)for(let c of this.guests){if(!c.mermaid.mesh.visible)continue;let h=c.mermaid.mesh.position.clone().add($s(0,.55,0)).project(this.cam);if(Math.hypot((h.x+1)*innerWidth*.5-e,(1-h.y)*innerHeight*.5-t)<34)return{k:r,guest:c.id,guestPos:c.mermaid.mesh.position.clone()}}let a=o(this.treasures);if(a&&!this.edit)return{k:r,spot:a.userData.find};if(!this.edit)for(let c of this.treasures){let h=c.position.clone().project(this.cam);if(c.visible&&Math.hypot((h.x+1)*innerWidth*.5-e,(1-h.y)*innerHeight*.5-t)<19)return{k:r,spot:c.userData.find}}let l=o(this.targets);return l?.userData.type==="tiles"&&(r=l.userData.index),{k:r,object:l?.userData}}select(e){let t=this.state?.plan.items[e];if(this.ring.visible=!!t,t){Ip(this.ring,this.state.plan,t,this.gridSize),this.ring.rotation.set(-Yn/2,0,0),this.ring.position.y+=.027;let[n,s]=ho(t.id,t.r);this.ring.scale.set(1.18*n,1.18*s,1)}}frame(e,t,n){let s=innerWidth,r=innerHeight,o=this.cam,a=Math.max((this.edit?13.8:11.25)/t.width,(this.edit?10.6:7.94)/t.height)*this.islandScale/this.zoom,l={angle:this.angle,tilt:this.edit?.884:.668,span:a,center:this.pan},{angle:c,tilt:h,span:u,center:f,inside:d}=this.edit?l:this.room.frame(this,e,n,t,l),m=Kt(c),x=Fn(c);this.u.closeUp.value=d||0,this.u.swimmer.value.copy(this.pets.mesh.position),this.light.sun.intensity=(this.state.night?.88:2.08)*(1-.12*this.u.closeUp.value);let g=t.left+t.width/2,p=t.top+t.height/2;o.left=-g*u,o.right=(s-g)*u,o.top=p*u,o.bottom=(p-r)*u,o.near=d>.6?20.55:.1,o.position.set(m*Fn(h)*24,Kt(h)*24,x*Fn(h)*24).add(f),o.lookAt(f),o.updateProjectionMatrix();let S=this.cover;this.roof&&(this.roof.visible=S);for(let y of this.walls){let[_,w]=rc[y.userData.r],E=d>.45,M=E?(y.position.x-f.x)*m+(y.position.z-f.z)*x>.08:_*m+w*x>.12;y.scale.y=!S&&M&&(E||y.userData.id!=="rail")?E?.025:.18:1}for(let y of this.furniture){let _=y.position.x-f.x,w=y.position.z-f.z,E=_*m+w*x,M=this.room.action!=="swim"&&y.userData.index===this.room.index,[T,v]=ho(y.userData.id,y.userData.r),b=this.room.action==="mirror"?1.02:.39,A=E>.12&&Math.abs(_*x-w*m)<b+.45*(T*Math.abs(x)+v*Math.abs(m))&&y.position.y+y.geometry.boundingBox.max.y-E*Math.tan(h)>f.y-.52;y.visible=y.shadow.visible=!(d>.48&&!M&&A)}this.move(e,this.islandScale),this.u.clock.value=e;for(let y=0;y<this.guests.length;y++){let _=this.guests[y];if(!_.mermaid.mesh.visible)continue;let w=-e*(.14+y*.025)+1.85+y*2.09,E=(4.85+y*.28)*this.islandScale;if(_.mermaid.mesh.position.set(Kt(w)*E,.96+.18*Fn(e*1.35+y),Fn(w)*E),_.mermaid.mesh.rotation.set(-.12,w+Yn/2,.1*Kt(e*1.1+y),"YXZ"),_.mermaid.pose(e+y*1.4,e*2.3+y,-.14,0),_.orb.visible){let M=1.08+.18*Kt(e*4.5+y);_.orb.scale.set(M,M,1)}}for(let y=0;y<this.treasures.length;y++){let _=this.treasures[y];_.position.y=.42+.135*Kt(e*2+y),_.rotation.y=c+.31*Kt(e*1.7+y)}for(let y=this.sparks.length-1;y>=0;y--){let _=this.sparks[y];if(_.age+=n,_.age>=_.life){_.sp.removeFromParent(),this.sparks.splice(y,1);continue}_.vy-=_.gravity*n,_.sp.position.x+=_.vx*n,_.sp.position.y+=_.vy*n,_.sp.position.z+=_.vz*n;let w=1-_.age/_.life,E=_.base*(.4+.9*Math.sin(w*Yn*.85));_.sp.scale.set(E,E,1)}this.renderer.render(this.scene,o)}};var Cs=[{id:"first_finish",title:"\u521D\u63A2\u73CA\u745A\u56DE\u5ECA",desc:"\u5B8C\u6210\u4EFB\u610F 1 \u5C40\u6D77\u5E95\u7ADE\u901F",p:20,s:1,target:1,stat:"finishes"},{id:"daily_clear",title:"\u8FFD\u9010\u4ECA\u65E5\u6D77\u6F6E",desc:"\u5B8C\u6210 1 \u5C40\u300C\u6BCF\u65E5\u6D77\u6F6E\u300D\u8D5B\u9053",p:30,s:2,target:1,stat:"dailyFinishes"},{id:"perfect_5",title:"\u91D1\u8272\u7A7F\u73AF\u624B",desc:"\u5355\u5C40\u8FBE\u6210 5 \u6B21\u5B8C\u7F8E\u7A7F\u73AF",p:25,s:2,target:5,stat:"bestPerfect"},{id:"clean_run",title:"\u65E0\u4F24\u6E38\u5F0B",desc:"\u96F6\u78B0\u649E\u5B8C\u6210 1 \u5C40\u7ADE\u901F",p:35,s:3,target:1,stat:"cleanFinishes"},{id:"drift_master",title:"\u6F6E\u6C50\u7529\u5C3E",desc:"\u5355\u5C40\u89E6\u53D1 3 \u6B21\u5B8C\u7F8E\u7529\u5C3E",p:25,s:2,target:3,stat:"bestPerfectDrifts"},{id:"home_collector",title:"\u73CA\u745A\u6536\u85CF\u5BB6",desc:"\u62E5\u6709\u81F3\u5C11 10 \u6B3E\u4E0D\u540C\u5BB6\u5177",p:30,s:2,target:10,stat:"ownedTypes"},{id:"home_visitor",title:"\u5C0F\u5C4B\u65F6\u5149",desc:"\u8FDB\u5C4B\u5B8C\u6210 1 \u6B21\u5BB6\u5177\u4E92\u52A8",p:15,s:1,target:1,stat:"roomUses"},{id:"look_creator",title:"\u4EBA\u9C7C\u9020\u578B\u5E08",desc:"\u4FDD\u5B58 1 \u6B21\u81EA\u5B9A\u4E49\u4EBA\u9C7C\u9020\u578B",p:15,s:1,target:1,stat:"looksSaved"}],YS=new Set(["bestPerfect","bestPerfectDrifts","ownedTypes"]);function jS(){return{stats:{finishes:0,dailyFinishes:0,bestPerfect:0,cleanFinishes:0,bestPerfectDrifts:0,ownedTypes:0,roomUses:0,looksSaved:0},claimed:{}}}function Kg(i){let e=jS();if(!i||typeof i!="object")return e;if(i.stats&&typeof i.stats=="object")for(let t of Object.keys(e.stats)){let n=i.stats[t];Number.isSafeInteger(n)&&n>0&&(e.stats[t]=n)}if(i.claimed&&typeof i.claimed=="object")for(let t of Cs)i.claimed[t.id]===!0&&(e.claimed[t.id]=!0);return e}var Zg=(i,e)=>Math.min(e.target,i.stats[e.stat]||0),pa=(i,e)=>(i.stats[e.stat]||0)>=e.target,Xl=(i,e)=>pa(i,e)&&!i.claimed[e.id],Jg=i=>Cs.filter(e=>Xl(i,e));function Pp(i,e){let t=new Set(Cs.filter(n=>pa(i,n)).map(n=>n.id));for(let[n,s]of Object.entries(e))!Object.hasOwn(i.stats,n)||!Number.isFinite(s)||s<=0||(i.stats[n]=YS.has(n)?Math.max(i.stats[n],Math.floor(s)):i.stats[n]+Math.floor(s));return Cs.filter(n=>!t.has(n.id)&&pa(i,n))}function $g(i,e,t){let n=Cs.find(s=>s.id===t);return!n||!Xl(i,n)?null:(i.claimed[t]=!0,e.p+=n.p,e.s+=n.s,n)}var Pi={appeal:60,p:40,s:2},Jr=[{id:"kelp",name:"\u9C9C\u6D77\u5E26",icon:"\u{1F33F}"},{id:"berry",name:"\u91D1\u73E0\u679C",icon:"\u{1F34A}"},{id:"clam",name:"\u871C\u7CD6\u8D1D",icon:"\u{1F41A}"},{id:"dew",name:"\u6708\u5149\u9732",icon:"\u2728"}],$r={nitro:"\u4E0B\u5C40\u8D77\u8DD1\u6EE1\u53CC\u6C2E\u6C14",pearl:"\u4E0B\u5C40\u73CD\u73E0\u6536\u76CA +25%",feast:"\u4E0B\u5C40\u6781\u901F +6% \u4E14\u6EE1\u53CC\u6C2E\u6C14"},Lp=[{id:"riceball",name:"\u6D77\u85FB\u996D\u56E2",icon:"\u{1F359}",free:!0,p:0,stamina:25,buff:"",desc:"\u6BCF\u65E5\u514D\u8D39 3 \u4EFD \xB7 \u8F7B\u5DE7\u8865\u5145\u4F53\u529B"},{id:"soup",name:"\u73CA\u745A\u6D77\u9C9C\u6C64",icon:"\u{1F372}",free:!1,p:12,stamina:45,buff:"",desc:"\u6E29\u6DA6\u6696\u80C3 \xB7 \u5FEB\u901F\u56DE\u590D\u8FD1\u534A\u4F53\u529B"},{id:"cake",name:"\u661F\u7802\u8D1D\u58F3\u86CB\u7CD5",icon:"\u{1F370}",free:!1,p:28,stamina:80,buff:"nitro",desc:"\u9AD8\u80FD\u751C\u70B9 \xB7 \u9644\u5E26\u4E0B\u5C40\u8D77\u8DD1\u6EE1\u53CC\u6C2E\u6C14"}],Dp=[{id:"sushi",name:"\u6D77\u5E26\u73CD\u73E0\u5BFF\u53F8",icon:"\u{1F363}",need:{kelp:2,berry:1},stamina:40,buff:"",desc:"\u7ECF\u5178\u6D77\u5E95\u6599\u7406 \xB7 \u96F6\u82B1\u8D39\u56DE\u590D\u4F53\u529B"},{id:"chowder",name:"\u871C\u8D1D\u5976\u6CB9\u6D53\u6C64",icon:"\u{1F963}",need:{kelp:2,clam:2},stamina:60,buff:"pearl",desc:"\u9999\u6D53\u9C9C\u751C \xB7 \u4E0B\u5C40\u8D5B\u9053\u73CD\u73E0\u6536\u76CA +25%"},{id:"parfait",name:"\u6708\u5149\u6C34\u679C\u5723\u4EE3",icon:"\u{1F368}",need:{berry:2,dew:1},stamina:75,buff:"nitro",desc:"\u6E05\u51C9\u63D0\u795E \xB7 \u4E0B\u5C40\u8D77\u8DD1\u76F4\u63A5\u6EE1\u53CC\u6C2E\u6C14"},{id:"feast",name:"\u661F\u6D77\u6EE1\u6C49\u5168\u5E2D",icon:"\u{1F371}",need:{kelp:2,berry:2,clam:2,dew:2},stamina:100,buff:"feast",desc:"\u9876\u7EA7\u76DB\u5BB4 \xB7 \u8865\u6EE1\u4F53\u529B + \u4E0B\u5C40\u6781\u901F +6% & \u6EE1\u53CC\u6C2E\u6C14"}],Qg={bay:0,jellybay:80,daily:100,trench:200,temple:380};function KS(i="",e=Date.now()){return{stamina:100,lastTick:e,day:i,freeUsed:0,kitchen:!1,bag:{kelp:2,berry:1,clam:0,dew:0},buff:"",score:0,cooked:0}}function ex(i,e="",t=Date.now()){let n=KS(e,t);if(!i||typeof i!="object")return n;if(Number.isFinite(i.stamina)&&(n.stamina=Math.max(0,Math.min(100,Math.floor(i.stamina)))),Number.isFinite(i.lastTick)&&i.lastTick>0&&(n.lastTick=i.lastTick),typeof i.day=="string"&&(n.day=i.day),Number.isSafeInteger(i.freeUsed)&&i.freeUsed>=0&&(n.freeUsed=i.freeUsed),i.kitchen===!0&&(n.kitchen=!0),i.bag&&typeof i.bag=="object")for(let s of Jr){let r=i.bag[s.id];Number.isSafeInteger(r)&&r>=0&&(n.bag[s.id]=Math.min(999,r))}return typeof i.buff=="string"&&Object.hasOwn($r,i.buff)&&(n.buff=i.buff),Number.isSafeInteger(i.score)&&i.score>=0&&(n.score=i.score),Number.isSafeInteger(i.cooked)&&i.cooked>=0&&(n.cooked=i.cooked),Qr(n,t,e),n}function Qr(i,e=Date.now(),t=""){let n=!1;if(t&&i.day!==t&&(i.day=t,i.freeUsed=0,n=!0),i.stamina<100){let s=Math.max(0,e-(i.lastTick||e)),r=Math.floor(s/9e4);r>0&&(i.stamina=Math.min(100,i.stamina+r),i.lastTick=i.stamina>=100?e:i.lastTick+r*9e4,n=!0)}else i.lastTick=e;return n}function tx(i,e=20,t=Date.now()){return i.stamina<e?!1:(i.stamina===100&&(i.lastTick=t),i.stamina=Math.max(0,i.stamina-e),!0)}function nx(i,e,t=Date.now()){i.stamina=Math.min(100,i.stamina+e),i.stamina>=100&&(i.lastTick=t)}function ix(i,e,t,n=Date.now()){let s=Lp.find(r=>r.id===t);if(!s)return{ok:!1,reason:"\u672A\u77E5\u98DF\u7269"};if(s.free){if(i.freeUsed>=3)return{ok:!1,reason:"\u4ECA\u65E5\u514D\u8D39\u9910\u5DF2\u9886\u5B8C"};if(i.stamina>=100)return{ok:!1,reason:"\u4F53\u529B\u5DF2\u7ECF\u6EE1\u6EE1\u7684\u5566"};i.freeUsed++}else{if(e.p<s.p)return{ok:!1,reason:"\u73CD\u73E0\u4E0D\u8DB3"};if(i.stamina>=100&&!s.buff)return{ok:!1,reason:"\u4F53\u529B\u5DF2\u7ECF\u6EE1\u6EE1\u7684\u5566"};e.p-=s.p}return nx(i,s.stamina,n),s.buff&&(i.buff=s.buff),{ok:!0,food:s}}function Ru(i,e,t){return i.kitchen?{ok:!1,reason:"\u8D1D\u58F3\u53A8\u623F\u5DF2\u5EFA\u6210"}:t<Pi.appeal?{ok:!1,reason:"\u9700\u8981\u5BB6\u56ED\u4EBA\u6C14\u8FBE\u5230 "+Pi.appeal}:e.p<Pi.p||e.s<Pi.s?{ok:!1,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0}}function sx(i,e,t){return Ru(i,e,t).ok?(e.p-=Pi.p,e.s-=Pi.s,i.kitchen=!0,e.owned.kitchen=(e.owned.kitchen||0)+1,!0):!1}function Np(i,e){let t=Dp.find(n=>n.id===e);if(!t)return{ok:!1,reason:"\u672A\u77E5\u98DF\u8C31"};if(!i.kitchen)return{ok:!1,reason:"\u8BF7\u5148\u4FEE\u5EFA\u300C\u8D1D\u58F3\u53A8\u623F\u300D"};for(let[n,s]of Object.entries(t.need))if((i.bag[n]||0)<s)return{ok:!1,reason:"\u98DF\u6750\u4E0D\u8DB3"};return{ok:!0,recipe:t}}function rx(i,e,t=Date.now()){let n=Np(i,e);if(!n.ok)return n;let s=n.recipe;for(let[r,o]of Object.entries(s.need))i.bag[r]-=o;return nx(i,s.stamina,t),s.buff&&(i.buff=s.buff),i.cooked++,{ok:!0,recipe:s}}function ox(i,e=0){let t=[["kelp",1],["berry",1],["clam",1],["dew",1]],[n,s]=t[Math.abs(e)%t.length];i.bag[n]=Math.min(999,(i.bag[n]||0)+s);let r=Jr.find(o=>o.id===n);return{id:n,n:s,name:r.name,icon:r.icon}}function ZS(i=2,e=1,t="A",n=0){let s=i*18,r=e===1?45:e===2?32:e===3?22:14,o=t==="S"?25:t==="A"?16:t==="B"?8:4;return s+r+o+Math.min(20,n*4)}function ax(i,e=2,t=1,n="A",s=0){let r=ZS(e,t,n,s);i.score+=r;let o={kelp:1+(e>=2?1:0),berry:1};(t<=2||e>=3)&&(o.clam=1+(t===1?1:0)),(n==="S"||e>=3)&&(o.dew=1+(e>=4?1:0));for(let[a,l]of Object.entries(o))i.bag[a]=Math.min(999,(i.bag[a]||0)+l);return{pts:r,loot:o}}function Cu(i,e){let t=Qg[e]??0;return(i?.score||0)>=t}function lx(i){return Qg[i]??0}var{PI:hx,cos:ux,sin:fx}=Math,fe=i=>document.getElementById(i),ma=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',Iu=(i,e)=>'<span><i class="ball"></i>'+i+"</span><span>"+ma("shellIcon")+e+"</span>",eo=(i,e,t)=>{let n=[];return(i>0||e===0)&&n.push("<span"+(t&&t.p<i?' class="lack"':"")+'><i class="ball"></i>'+i+"</span>"),e>0&&n.push("<span"+(t&&t.s<e?' class="lack"':"")+">"+ma("shellIcon")+e+"</span>"),n.join("")},Up="tiderush.1.haven",dx="tiderush.1.goals",px="tiderush.1.chest",mx="tiderush.1.inn",gx="tiderush.1.life",Pu=i=>JSON.parse(JSON.stringify(i)),xx=["\u5168\u90E8","\u8D77\u5C45","\u5367\u5BA4","\u6446\u4EF6","\u5EAD\u9662"];function yx({exit:i,go:e,ui:t,tip:n,closet:s,clearWarning:r}){let o=Kp(),a=!1,l="",c=(P,V)=>{try{return JSON.parse(localStorage.getItem(P))??V}catch{return V}},h=(P,V)=>{try{localStorage.setItem(P,JSON.stringify(V))}catch{}},u=Kg(c(dx,null)),f=Gg(c(mx,null),Tn()),d=ex(c(gx,null),Tn()),m=c(px,null),x=m&&typeof m=="object"&&typeof m.day=="string"?{day:m.day,opened:!!m.opened,opens:Number(m.opens)||0}:{day:Tn(),opened:!1,opens:0},g=()=>h(dx,u),p=()=>h(px,x),S=()=>h(mx,f),y=()=>h(gx,d),_=()=>Vl(f),w=()=>qn.find(P=>P.id===f.activeRoom)?.floor||0,E=()=>Tp(o,f),M=P=>$u(o,P,E()),T=()=>{let P=Tn();x.day!==P&&(x.day=P,x.opened=!1,p()),Ep(f,P,!1)&&S(),Qr(d,Date.now(),P)&&y()},v=()=>{try{let P=localStorage.getItem(Up);if(!P||P===l)return!1;let V=JSON.parse(P);if(!nf(V,_()))throw Error("Unknown plan");return o=V,l=P,!0}catch{return a=!0,!1}};v();let b=()=>{if(!a)try{let P=JSON.stringify(o);localStorage.setItem(Up,P),l=P}catch{a=!0,n("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u5728\u5BB6\u56ED\u5E2E\u52A9\u91CC\u5BFC\u51FA\u5B58\u6863\u3002")}},A,L=!1,B="view",D="",O=0,F=-1,X=-1,z=[],Q=[],K=null,Z="",Ie=0,Ge="chair",Oe,De=0,ee=-1,se=0;function be(){let P=Jg(u).length,V=fe("openGoals");V&&(V.dataset.badge=P?String(P):"",V.title=P?"\u6D77\u6F6E\u76EE\u6807 \xB7 "+P+" \u9879\u5956\u52B1\u5F85\u9886\u53D6":"\u6D77\u6F6E\u76EE\u6807",V.setAttribute("aria-label",V.title));let $=fe("homeEntry");$&&($.dataset.badge=P?String(P):"")}function Pe(P,V=!1){let $=Pp(u,P);return g(),be(),Z==="goals"&&ye(),$.length&&!V&&(n("\u8FBE\u6210\u76EE\u6807\u300C"+$[0].title+"\u300D\xB7 \u53BB\u76EE\u6807\u9875\u9886\u53D6\u5956\u52B1"),t("goal")),$}function Te(){Qr(d,Date.now(),Tn());let P=Iu(o.p,o.s);fe("funds").innerHTML=fe("storeMoney").innerHTML=P,fe("goalsMoney")&&(fe("goalsMoney").innerHTML=P),fe("expandMoney")&&(fe("expandMoney").innerHTML=P),fe("kitchenMoney")&&(fe("kitchenMoney").innerHTML=P),fe("havenStamina")&&(fe("havenStamina").textContent=String(d.stamina)),fe("homeEntry").title="\u6D77\u5E95\u5BB6\u56ED \xB7 "+o.p+" \u73CD\u73E0 \xB7 "+o.s+" \u5F69\u8D1D",be()}function Ke(){F=X=-1,D="",O=0,ee=-1,A?.clearGhost(),A?.select(-1)}function yt(){!a&&v()&&(K=null,z=[],Q=[],L&&(A.room.set("",-1,!0),Ke(),ie(),Z==="shop"&&Ne()))}window.addEventListener("storage",P=>{P.key===Up&&P.newValue&&!a&&(yt(),Te())});function U(P,V,$=!1,pe=0,we=1){$p(o,P,V,$,pe,we)&&(P==="finish"&&(x.opened=!1,p(),Ep(f,Tn(),!0),S()),b())}function ae(){L&&(Oe=fe("lot").getBoundingClientRect())}function re(){let P=vi.reduce((V,$)=>V+M($.id),0);fe("enterBag").innerHTML=ma("boxIcon")+"\u4ED3\u5E93"+(P?'<b class="bagCount">'+P+"</b>":"")}function ne(P){let V=!!A.room.action,$=fe("roomTabs");if($.hidden=V,V)return;let pe=P.activeGuests.filter(we=>f.tips[we.id]).length;$.innerHTML=qn.map(we=>{let xe=!!f.unlocked[we.id],at=f.activeRoom===we.id;return'<button data-room="'+we.id+'" aria-pressed="'+at+'"'+(xe?"":' class="locked"')+">"+we.short+(xe?"":" \u{1F512}")+"</button>"}).join("")+(pe?'<button data-collect-tips="1" class="tipBtn">\u6536\u5C0F\u8D39 \xD7'+pe+"</button>":"")}function te(){Qr(d,Date.now(),Tn());let P=ts(o,f),V=Math.round(d.stamina/100*100);fe("kitchenSummary").textContent="\u4F53\u529B "+d.stamina+"/"+100+(d.kitchen?" \xB7 \u53A8\u623F\u5DF2\u5EFA\u6210":" \xB7 \u5C1A\u672A\u5EFA\u53A8\u623F"),fe("kitchenMoney").innerHTML=Iu(o.p,o.s);let $=Jr.map(xe=>'<span class="ingChip">'+xe.icon+" "+xe.name+" <b>\xD7"+(d.bag[xe.id]||0)+"</b></span>").join(""),pe=Lp.map(xe=>{let at=3-d.freeUsed,Le=xe.free?at<=0||d.stamina>=100:o.p<xe.p||d.stamina>=100&&!xe.buff;return'<div class="expCard'+(Le?"":" ready")+'"><div><strong>'+xe.icon+" "+xe.name+"\uFF08\u4F53\u529B +"+xe.stamina+"\uFF09</strong><small>"+xe.desc+(xe.free?" \xB7 \u4ECA\u65E5\u5269\u4F59 "+Math.max(0,at)+"/"+3:"")+'</small></div><div class="expSide">'+(xe.free?'<span class="goalTag">\u514D\u8D39</span>':'<span class="cost">'+eo(xe.p,0,o)+"</span>")+'<button data-eat="'+xe.id+'" class="coralAction"'+(Le?" disabled":"")+">"+(xe.free?"\u514D\u8D39\u4EAB\u7528":"\u8D2D\u4E70\u98DF\u7528")+"</button></div></div>"}).join(""),we="";if(d.kitchen)we=Dp.map(xe=>{let at=Np(d,xe.id),Le=Object.entries(xe.need).map(([At,ft])=>{let qt=Jr.find(or=>or.id===At),gn=d.bag[At]||0;return'<span class="'+(gn<ft?"lack":"")+'">'+qt.icon+qt.name+" "+gn+"/"+ft+"</span>"}).join(" \xB7 ");return'<div class="expCard'+(at.ok?" ready":"")+'"><div><strong>'+xe.icon+" "+xe.name+"\uFF08\u4F53\u529B +"+xe.stamina+"\uFF09</strong><small>"+xe.desc+'</small><small class="ingReq">'+Le+'</small></div><div class="expSide"><button data-cook="'+xe.id+'" class="coralAction"'+(at.ok?"":" disabled")+">"+(at.ok?"\u70F9\u996A\u98DF\u7528":"\u98DF\u6750\u4E0D\u8DB3")+"</button></div></div>"}).join("");else{let xe=Ru(d,o,P.total);we='<div class="expCard'+(xe.ok?" ready":"")+'"><div><strong>\u{1F373} \u4FEE\u5EFA\u300C\u8D1D\u58F3\u53A8\u623F\u300D</strong><small>\u89E3\u9501 4 \u9053\u6D77\u5E95\u98DF\u8C31\u5408\u6210\u5E76\u8D60\u9001 1 \u53F0 3D\u300C\u73CA\u745A\u7076\u53F0\u300D\uFF08\u6446\u5165\u5C4B\u4E2D\u70B9\u51FB\u5373\u53EF\u505A\u83DC\uFF09\xB7 \u9700\u4EBA\u6C14 '+Pi.appeal+'</small></div><div class="expSide"><span class="cost">'+eo(Pi.p,Pi.s,o)+'</span><button data-build-kitchen="1" class="coralAction"'+(xe.ok?"":" disabled")+">"+(xe.ok?"\u7ACB\u5373\u4FEE\u5EFA":P.total<Pi.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button></div></div>"}fe("kitchenBody").innerHTML='<div class="expHero"><div style="flex:1"><strong>\u4EBA\u9C7C\u4F53\u529B '+d.stamina+" / "+100+"</strong><small>\u6BCF\u5C40\u7ADE\u901F\u6D88\u8017 "+20+" \u4F53\u529B \xB7 \u6BCF 90 \u79D2\u81EA\u7136\u56DE\u590D 1 \u70B9"+(d.buff?" \xB7 \u5F53\u524D\u7F8E\u98DF\u52A0\u6210\uFF1A"+$r[d.buff]:"")+'</small><div class="goalTrack"><i style="width:'+V+'%"></i></div></div></div><h3>\u6D77\u6D0B\u98DF\u6750\u80CC\u5305\uFF08\u5C0F\u5C9B\u62FE\u8D1D\u4E0E\u7ADE\u901F\u5B8C\u8D5B\u6389\u843D\uFF09</h3><div class="ingBar">'+$+'</div><h3>\u6D77\u6D0B\u98DF\u94FA\uFF08\u76F4\u63A5\u8865\u5145\u4F53\u529B\uFF09</h3><div class="expList">'+pe+'</div><h3>\u8D1D\u58F3\u53A8\u623F \xB7 \u98DF\u8C31\u5408\u6210</h3><div class="expList">'+we+"</div>"}function ve(){let P=ts(o,f),V=_(),$=P.activeGuests.filter(Le=>f.tips[Le.id]),pe=Hl(o,f);fe("expandSummary").textContent="\u4EBA\u6C14 "+P.total+" \xB7 "+V+"\xD7"+V+" \xB7 \u5E38\u5BA2 "+P.activeGuests.length+" \u4F4D",fe("expandMoney").innerHTML=Iu(o.p,o.s);let we=zl.map(Le=>{let At=f.level>=Le.level,ft=f.level+1===Le.level,qt=ft&&pe.ok;return'<div class="expCard'+(qt?" ready":At?" owned":"")+'"><div><strong>Lv.'+Le.level+" \xB7 "+Le.name+"\uFF08"+Le.size+"\xD7"+Le.size+"\uFF09</strong><small>"+Le.desc+(Le.appeal?" \xB7 \u9700\u4EBA\u6C14 "+Le.appeal:"")+'</small></div><div class="expSide">'+(At?'<span class="goalTag">\u5DF2\u6269\u5EFA</span>':ft?'<span class="cost">'+eo(Le.p,Le.s,o)+'</span><button data-expand="island" class="coralAction"'+(qt?"":" disabled")+">"+(qt?"\u7ACB\u5373\u6269\u5EFA":P.total<Le.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button>":'<span class="goalProg">\u9700\u5148\u5B8C\u6210\u524D\u7EA7</span>')+"</div></div>"}).join(""),xe=qn.map(Le=>{let At=!!f.unlocked[Le.id],ft=f.activeRoom===Le.id,qt=Gl(o,f,Le.id);return'<div class="expCard'+(qt.ok?" ready":ft?" owned":"")+'"><div><strong>'+Le.name+"</strong><small>"+Le.desc+(Le.appeal&&!At?" \xB7 \u9700\u4EBA\u6C14 "+Le.appeal:"")+'</small></div><div class="expSide">'+(At?ft?'<span class="goalTag">\u5F53\u524D\u623F\u95F4</span>':'<button data-room="'+Le.id+'">\u5207\u6362\u8FDB\u5165</button>':'<span class="cost">'+eo(Le.p,Le.s,o)+'</span><button data-unlock="'+Le.id+'" class="coralAction"'+(qt.ok?"":" disabled")+">"+(qt.ok?"\u89E3\u9501\u623F\u95F4":P.total<Le.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button>")+"</div></div>"}).join(""),at=wp.map(Le=>{let At=P.groupCounts[Le.group]||0;return'<div class="setChip'+(At>=Le.need?" on":"")+'"><b>'+Le.name+"</b><small>"+Math.min(At,Le.need)+"/"+Le.need+" \xB7 \u4EBA\u6C14+"+Le.bonusAppeal+" \xB7 \u5C0F\u8D39+"+Le.tipPct+"%</small></div>"}).join("");fe("expandBody").innerHTML='<div class="expHero"><div><strong>\u5BB6\u56ED\u4EBA\u6C14 '+P.total+"</strong><small>\u6765\u8BBF\u597D\u53CB\uFF1A"+P.activeGuests.map(Le=>Le.name).join("\u3001")+(P.tipBonusPct?" \xB7 \u5957\u88C5\u5C0F\u8D39 +"+P.tipBonusPct+"%":" \xB7 \u6446\u653E\u66F4\u591A\u5BB6\u5177\u53EF\u5438\u5F15\u65B0\u597D\u53CB")+"</small></div>"+($.length?'<button data-collect-tips="1" class="coralAction">\u6536\u5168\u90E8\u5C0F\u8D39 ('+$.length+")</button>":'<span class="goalTag">\u4ECA\u65E5\u5C0F\u8D39\u5DF2\u9886</span>')+'</div><h3>\u6D77\u5C9B\u6269\u5EFA</h3><div class="expList">'+we+'</div><h3>\u591A\u623F\u95F4\u89E3\u9501</h3><div class="expList">'+xe+'</div><h3>\u4E3B\u9898\u5957\u88C5\u52A0\u6210</h3><div class="setGrid">'+at+"</div>"}function ie(){A.edit=B!=="view";let{action:P,index:V}=A.room,$=!!P;fe("haven").dataset.mode=$?"room":B,fe("haven").dataset.activity=P,fe("haven").dataset.roof=String(A.cover),fe("viewNav").hidden=A.edit||$,fe("roomNav").hidden=!$;let pe=ts(o,f),we=qn.find(at=>at.id===f.activeRoom)||qn[0];fe("homeTitle").textContent=$?"\u8D1D\u58F3\u5C0F\u5C4B":we.short,fe("appealVal").textContent=String(pe.total);let xe=fe("openExpand");if(xe){let at=Hl(o,f).ok||qn.some(Le=>Gl(o,f,Le.id).ok);xe.dataset.badge=at?"!":""}if(ne(pe),fe("exitBay").title=$?"\u8FD4\u56DE\u5C0F\u5C9B\u5168\u666F":"\u8FD4\u56DE\u4E3B\u83DC\u5355",fe("exitBay").setAttribute("aria-label",fe("exitBay").title),fe("workbench").hidden=!A.edit,fe("toggleRoof").setAttribute("aria-pressed",String(A.cover)),fe("toggleRoof").innerHTML=ma("homeicon")+"\u5C4B\u9876",fe("toggleRoof").title=A.cover?"\u9690\u85CF\u5C4B\u9876\uFF0C\u67E5\u770B\u5BA4\u5185":"\u663E\u793A\u5C4B\u9876",fe("toggleRoof").setAttribute("aria-label",fe("toggleRoof").title),fe("daylight").setAttribute("aria-pressed",String(o.night)),fe("daylight").innerHTML=ma("moonIcon")+"\u591C\u666F",fe("daylight").title=o.night?"\u5207\u6362\u4E3A\u767D\u663C\u5149\u7167":"\u5207\u6362\u4E3A\u591C\u666F\u5149\u7167",fe("daylight").setAttribute("aria-label",fe("daylight").title),re(),fe("homeSave").textContent=$?(o.night?"\u661F\u591C":"\u767D\u663C")+" \xB7 "+(P==="swim"?"\u5BA4\u5185\u6F2B\u6E38":kt[o.plan.items[V].id].name):a?"\u672C\u6B21\u4E34\u65F6\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58 \xB7 \u672C\u673A",$){for(let at of["Swim","Sit","Mirror"])fe("room"+at).setAttribute("aria-pressed",String(P===at.toLowerCase()));for(let[at,Le,At,ft]of[["roomSit","sit","\u5750\u4E0B","\u6DFB\u5EA7"],["roomMirror","mirror","\u7167\u955C","\u6DFB\u955C"]]){let qt=o.plan.items.some(gn=>Ls(gn.id)===Le);fe(at).querySelector("span").textContent=qt?At:ft}fe("roomHint").textContent=P==="swim"?"\u70B9\u5730\u677F\u6E38\u52A8 \xB7 \u62D6\u52A8\u73AF\u987E\u56DB\u5468":P==="sit"?"\u70B9\u5730\u677F\u8D77\u8EAB \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":P==="play"?"\u518D\u70B9\u4E50\u5668\u5207\u6362\u65CB\u5F8B \xB7 \u70B9\u5730\u677F\u8D77\u8EAB":"\u62D6\u52A8\u8C03\u6574\u89D2\u5EA6 \xB7 \u70B9\u6362\u88C5\u8BD5\u7A7F"}fe("undoHome").disabled=!z.length,fe("redoHome").disabled=!Q.length,fe("viewHint").textContent=o.found!==15?"\u76F4\u63A5\u70B9\u79CB\u5343/\u6C99\u53D1/\u955C\u5B50/\u7076\u53F0\u4E92\u52A8 \xB7 \u70B9\u53D1\u5149\u73CD\u73E0\u4E0E\u597D\u53CB\u9886\u6536\u76CA":"\u76F4\u63A5\u70B9\u5BB6\u5177\u5373\u53EF\u4E92\u52A8 \xB7 \u5B8C\u8D5B\u540E\u5C0F\u5C9B\u62FE\u8D1D\u4E0E\u597D\u53CB\u5C0F\u8D39\u90FD\u4F1A\u5237\u65B0",Te(),A.rebuild(o,_(),E(),w()),A.syncGuests(pe.activeGuests.map(at=>at.id),f.tips),A.select(F),_e(),ae()}function _e(){if(B==="view")return;let P=o.plan.items[F],V=B==="build";fe("chooseBuild").setAttribute("aria-pressed",String(V)),fe("chooseStuff").setAttribute("aria-pressed",String(!V)),fe("scrap").setAttribute("aria-pressed",String(D==="erase")),fe("roofs").hidden=!V,fe("roofs").textContent=co[o.roof]+"\u74E6",fe("roofs").setAttribute("aria-pressed",String(A.cover)),fe("rotateItem").disabled=!(P||kt[D]||li[D]&&!Zn.includes(D));let $=V?Object.keys(li):vi.filter(we=>o.owned[we.id]).sort((we,xe)=>+(M(xe.id)>0)-+(M(we.id)>0)).map(we=>we.id),pe=fe("tray").scrollLeft;if(fe("tray").innerHTML=$.map(we=>{let xe=M(we),at=!V&&!xe,Le=li[we]||kt[we].name,At=D===we||at&&P?.id===we;return'<button data-tool="'+we+'" aria-pressed="'+At+'"'+(at?' data-placed="true" title="\u5DF2\u5168\u90E8\u6446\u653E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u573A\u666F\u4E2D\u7684\u5BB6\u5177"':"")+'><img alt="" src="'+A.thumbs[we]+'"><span>'+Le+"</span>"+(V?"":"<b>"+(xe?"\xD7"+xe:"\u5DF2\u6446")+"</b>")+"</button>"}).join("")+'<button data-open="shop" class="buyMore">'+ma("shopIcon")+"\u53BB\u5546\u57CE</button>",fe("tray").scrollLeft=pe,fe("selection").hidden=!P||X>=0,P){fe("selName").textContent=kt[P.id].name;let we=Ls(P.id);fe("useItem").hidden=!we,fe("useItem").textContent={sit:"\u5750\u4E0B",mirror:"\u7167\u955C",dress:"\u6362\u88C5",light:"\u5F00\u5173\u706F",play:"\u6F14\u594F",cook:"\u505A\u83DC",chest:"\u5F00\u7BB1",splash:"\u4E92\u52A8"}[we]||""}fe("helpTool").textContent=A.cover?"\u9884\u89C8"+co[o.roof]+"\u74E6\u5C4B\u9876 \xB7 \u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\uFF0C\u6216\u9009\u5EFA\u6750\u8FD4\u56DE\u642D\u5EFA":D==="erase"?"\u70B9\u9009\u8981\u62C6\u7684\u90E8\u4EF6\uFF0C\u5BB6\u5177\u4F1A\u653E\u56DE\u4ED3\u5E93":X>=0?"\u70B9\u7A7A\u5730\u653E\u4E0B\uFF0C\u6216\u53D6\u6D88\u79FB\u52A8":li[D]?li[D]+(Zn.includes(D)?" \xB7 \u70B9\u51FB\u94FA\u8BBE\uFF0C\u62D6\u52A8\u53EF\u8FDE\u94FA":" \xB7 \u70B9\u5730\u677F\u5B89\u88C5\uFF0C\u65CB\u8F6C\u5207\u6362\u8FB9\u7F18"):D?kt[D].name+" \xB7 \u70B9\u7A7A\u4F4D\u6446\u653E\uFF0C\u53EF\u65CB\u8F6C":P?"":"\u70B9\u51FB\u5DF2\u6446\u653E\u7684\u5BB6\u5177\u53EF\u79FB\u52A8\u6216\u6536\u8D77",fe("cancelTool").hidden=!D&&F<0&&!A.cover,A.select(F)}function We(P){A.room.set("",-1,!0),Ke(),B=P,A.cover=!1,A.zoom=1,A.pan.set(0,0,0),P==="build"&&(D="ivory"),fe("tray").scrollLeft=0,ie()}function Xe(P,V=-1){if(r(),P==="cook"){let $=V>=0?A.furniture[V]:null;$&&A.burst($.position,"play"),Ae("kitchen");return}if(P==="dress")return Se.roomDress();if(P==="light"){Se.daylight(),Pe({roomUses:1},!0);return}if(P==="chest"&&V>=0){T();let $=A.furniture[V];if($&&A.burst($.position,"chest"),Pe({roomUses:1},!0),x.opened)n("\u6C89\u8239\u5B9D\u7BB1\u5DF2\u5F00\u542F \xB7 \u5B8C\u8D5B\u6216\u660E\u65E5\u4F1A\u91CD\u65B0\u88C5\u6EE1\u5B9D\u85CF");else{x.opened=!0,x.opens+=1;let pe=x.opens%2===0?1:0,we=pe?6:8;o.p+=we,o.s+=pe,b(),p(),ie(),t("chest"),n(pe?"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+we+" \xB7 \u5F69\u8D1D +1":"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+we)}return}if(P==="splash"&&V>=0){let $=o.plan.items[V],pe=A.furniture[V];pe&&A.burst(pe.position,"splash"),t("splash"),Pe({roomUses:1},!0),n($?.id==="globe"?"\u7ED9\u5C0F\u4E11\u9C7C\u6492\u4E86\u70B9\u73CA\u745A\u9975\uFF0C\u6C34\u6CE1\u5495\u565C\u5192\u8D77":"\u73CD\u73E0\u55B7\u6CC9\u6FC0\u8D77\u95EA\u4EAE\u6C34\u82B1");return}if(P==="swim"){if(V=Qp(o.plan,V<0?void 0:V,_()),V<0)return n("\u8BF7\u5148\u7559\u4E00\u683C\u7A7A\u5730\u677F\uFF0C\u8BA9\u4EBA\u9C7C\u80FD\u6E38\u8FDB\u5C4B\u5185")}else if(P&&V<0){let $=o.plan.items.map((we,xe)=>Ls(we.id)===P?xe:-1).filter(we=>we>=0);if(P==="sit"&&$.sort((we,xe)=>+(o.plan.items[we].id==="bed"||o.plan.items[we].id==="canopy")-+(o.plan.items[xe].id==="bed"||o.plan.items[xe].id==="canopy")),!$.length){let we=vi.find(xe=>Ls(xe.id)===P&&M(xe.id));we?(We("items"),Y(we.id),n("\u5148\u6446\u597D"+we.name+"\uFF0C\u518D\u8FDB\u5C4B\u4E92\u52A8")):(Ie=0,Ge=P==="sit"?"chair":"mirror",Ae("shop"),fe("shopGoods").querySelector('[data-id="'+Ge+'"]')?.scrollIntoView({block:"nearest"}));return}let pe=A.room.action===P?$.indexOf(A.room.index):-1;V=$[(pe+1)%$.length]}if(K=null,Ke(),B="view",A.cover=!1,A.room.set(P,V),ie(),(P==="sit"||P==="mirror"||P==="play")&&Pe({roomUses:1},!0),P==="play"){let $=o.plan.items[V],pe=A.furniture[V];pe&&A.burst(pe.position,"play");let we=$?.id==="harp"?"harp":"piano";t(we,se++),n(we==="harp"?"\u62E8\u52A8\u300A\u6708\u7259\u7AD6\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u548C\u5F26":"\u6F14\u594F\u300A\u6F6E\u97F3\u94A2\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u65CB\u5F8B")}}function I(P){let V=A.room.action?A.room:A;V.zoom=V===A?ot(V.zoom*P,.76,1.95):ot(V.zoom*P,.64,1.8)}function R(P){JSON.stringify(P)!==JSON.stringify(o.plan)&&(z.push(P),z.length>45&&z.shift(),Q=[],b(),ie())}function W(P,V){P.length&&(V.push(o.plan),o.plan=P.pop(),Ke(),b(),ie())}function Y(P){let V=A.cover;if(P&&kt[P]&&!M(P)){let $=[];if(o.plan.items.forEach((we,xe)=>{we.id===P&&$.push(xe)}),!$.length){n(kt[P].name+" \u5DF2\u6446\u653E\u5728\u5176\u4ED6\u623F\u95F4\uFF0C\u5207\u6362\u623F\u95F4\u53EF\u6536\u56DE");return}let pe=$[($.indexOf(F)+1)%$.length];Ke(),F=pe,V?(A.cover=!1,ie()):_e(),n("\u5DF2\u9009\u4E2D\u573A\u666F\u4E2D\u7684"+kt[P].name+"\uFF0C\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u6216\u6536\u56DE");return}Ke(),D=P,V?(A.cover=!1,ie()):_e()}function le(){if(F>=0&&X<0){let P=o.plan.items[F],V=Pu(o.plan),$=Ps(o,{...P,r:(P.r+1)%4},F,_(),E());if($)return n($);R(V);return}fe("rotateItem").disabled||(O=(O+1)%4,ee>=0&&A.preview({id:D,r:O,k:ee},X),n((li[D]?"\u5B89\u88C5\u8FB9\u7F18 \xB7 ":"\u671D\u5411 \xB7 ")+["\u5317","\u4E1C","\u5357","\u897F"][O]))}function J(P){let{object:V,k:$,spot:pe,guest:we,guestPos:xe}=P;if(A.room.action){if(V?.type==="items"){let ft=Ls(V.id);ft?Xe(ft,V.index):n(kt[V.id].name+" \xB7 \u5728\u5168\u666F\u4E2D\u70B9\u51FB\u53EF\u5E03\u7F6E")}else o.plan.tiles[$]&&Xe("swim",$);return}if(B==="view"){if(we){let ft=Rp(o,f,we);if(ft)b(),S(),xe&&A.burst(xe,"chest"),t("chest"),ie(),n(ft.guest.name+"\uFF1A"+ft.quote+" \u73CD\u73E0 +"+ft.pearls+(ft.shells?" \xB7 \u5F69\u8D1D +1":""));else{let qt=ts(o,f).activeGuests.find(gn=>gn.id===we);n((qt?.name||"\u597D\u53CB")+"\u6B63\u5728\u5C0F\u5C9B\u505A\u5BA2 \xB7 \u5B8C\u8D5B\u6216\u660E\u65E5\u4F1A\u518D\u9001\u5C0F\u8D39")}return}if(pe!==void 0&&Jp(o,pe)){let[ft,qt]=hr[pe],gn=ox(d,pe);b(),y(),ie(),n((ft?"\u73CD\u73E0 +"+ft:"\u5F69\u8D1D +"+qt)+" \xB7 "+gn.icon+gn.name+" +1"),t("ready")}else if(!A.cover&&V?.type==="items"){let ft=Ls(V.id);ft?Xe(ft,V.index):n(kt[V.id].name+" \xB7 \u70B9\u4E0B\u65B9\u300C\u5EFA\u9020/\u4ED3\u5E93\u300D\u53EF\u79FB\u52A8\u6216\u6536\u56DE")}return}if(A.cover){A.cover=!1,ie();return}let at=Pu(o.plan);if(D==="erase"){let ft=V?ac(o,V.type,V.index,_()):ac(o,"tiles",$,_());if(ft)return n(ft);R(at),t("ui");return}if(!D){F=V?.type==="items"?V.index:-1,_e();return}if($<0)return n("\u8BF7\u9009\u62E9\u7F51\u683C\u5185\u7684\u5730\u9762");let Le=o.plan.items[X];if(Le?.k===$&&Le.r===O)return;let At=Ps(o,{k:$,id:D,r:O},X,_(),E());if(At)return n(At);kt[D]&&(X>=0||!M(D))&&Ke(),R(at),t("ui")}function Ne(){let P=vi.filter(xe=>!Ie||xx[Ie]===xe.group);P.some(xe=>xe.id===Ge)||(Ge=P[0].id);let V=kt[Ge];fe("shopTabs").innerHTML=xx.map((xe,at)=>'<button data-tab="'+at+'" aria-pressed="'+(Ie===at)+'">'+xe+"</button>").join("");let $=fe("shopGoods").scrollTop;fe("shopGoods").innerHTML=P.map(xe=>'<button data-id="'+xe.id+'" aria-pressed="'+(xe.id===Ge)+'"><img src="'+A.thumbs[xe.id]+'" alt=""><strong>'+xe.name+'</strong><span class="cost">'+eo(xe.p,xe.s,o)+"</span>"+(o.owned[xe.id]?"<small>\u5DF2\u62E5\u6709 "+o.owned[xe.id]+"</small>":"")+"</button>").join(""),fe("shopGoods").scrollTop=$,fe("itemPhoto").src=A.thumbs[V.id],fe("itemName").textContent=V.name,fe("itemDesc").textContent=V.w+" \xD7 "+V.h+" \u683C \xB7 "+(V.group==="\u5EAD\u9662"?"\u5BA4\u5185\u5916\u901A\u7528":"\u653E\u5728\u5730\u677F\u4E0A")+" \xB7 \u5E93\u5B58 "+M(V.id);let pe=[];o.p<V.p&&pe.push(V.p-o.p+" \u9897\u73CD\u73E0"),o.s<V.s&&pe.push(V.s-o.s+" \u679A\u5F69\u8D1D");let we=o.owned[V.id]>=81;fe("purchase").disabled=fe("buyPlace").disabled=!!pe.length||we,fe("shopBill").innerHTML=we?"\u4ED3\u5E93\u5DF2\u6EE1":pe.length?"\u8FD8\u5DEE "+pe.join("\u3001"):eo(V.p,V.s),fe("ownedCount").textContent=Object.keys(o.owned).length+" / "+vi.length+" \u6B3E"}function ye(){Pp(u,{ownedTypes:Object.keys(o.owned).length}),g(),be();let P=Cs.filter($=>pa(u,$)).length;fe("goalsCount").textContent=P+" / "+Cs.length+" \u5DF2\u8FBE\u6210",fe("goalsMoney").innerHTML=Iu(o.p,o.s);let V=$=>Xl(u,$)?0:u.claimed[$.id]?2:1;fe("goalsList").innerHTML=[...Cs].sort(($,pe)=>V($)-V(pe)).map($=>{let pe=Zg(u,$),we=pa(u,$),xe=!!u.claimed[$.id],at=Xl(u,$),Le=Math.round(pe/$.target*100);return'<div class="goalCard'+(at?" ready":xe?" claimed":"")+'"><div class="goalInfo"><strong>'+$.title+"</strong><small>"+$.desc+'</small><div class="goalTrack"><i style="width:'+Le+'%"></i></div></div><div class="goalSide"><span class="cost">'+eo($.p,$.s)+"</span>"+(at?'<button data-claim="'+$.id+'" class="coralAction">\u9886\u53D6</button>':xe?'<span class="goalTag">\u5DF2\u9886\u53D6</span>':'<span class="goalProg">'+pe+" / "+$.target+"</span>")+"</div></div>"}).join("")}function Ae(P=""){Z=P,fe("homeModal").hidden=!P;for(let V of["shop","kitchen","expand","goals","manual","clean","restore"])fe(V+"Sheet").hidden=V!==P;fe("bayMain").inert=!!P,P==="shop"&&Ne(),P==="kitchen"&&te(),P==="expand"&&ve(),P==="goals"&&ye(),P&&fe("closeSheet").focus()}function Be(P){let V=Ge;if(!Zp(o,V))return n("\u4F59\u989D\u4E0D\u8DB3\u6216\u5E93\u5B58\u5DF2\u6EE1");b(),Te(),Pe({ownedTypes:Object.keys(o.owned).length},!0),t("perfect"),P?(Ae(),We("items"),Y(V),fe("tray").querySelector('[data-tool="'+V+'"]')?.scrollIntoView({block:"nearest",inline:"center"}),n("\u5DF2\u5151\u6362\uFF0C\u70B9\u51FB\u5730\u9762\u6446\u653E")):(re(),Ne(),_e(),n(kt[V].name+" \u5DF2\u653E\u5165\u4ED3\u5E93"))}let he=null,Se={exitBay:()=>{if(A.room.action)return Xe("");k(),i()},sail:()=>{k(),e()},enterRoom:()=>Xe("swim"),leaveRoom:()=>Xe(""),roomSwim:()=>Xe("swim"),roomSit:()=>Xe("sit"),roomMirror:()=>Xe("mirror"),roomDress:()=>{K=null,s()},useItem:()=>Xe(Ls(o.plan.items[F].id),F),enterBuild:()=>We("build"),enterBag:()=>We("items"),finishBuild:()=>We("view"),chooseBuild:()=>We("build"),chooseStuff:()=>We("items"),lookLeft:()=>{if(A.room.action)return A.room.rotate(A.room.turn-.54);A.angle-=hx/2},lookRight:()=>{if(A.room.action)return A.room.rotate(A.room.turn+.54);A.angle+=hx/2},zoomIn:()=>I(1.23),zoomOut:()=>I(1/1.23),centerView:()=>{if(A.room.action){A.room.zoom=1,A.room.turn=0;return}A.angle=.58,A.zoom=1,A.pan.set(0,0,0)},snapHome:()=>{if(!Oe?.width||!Oe.height)return;t("snap");let P=fe("haven");P.classList.remove("shutter"),P.offsetWidth,P.classList.add("shutter");try{let V=A.snap(De,Oe),$=document.createElement("a");$.href=V,$.download="\u9010\u6F6E\u5BB6\u56ED-"+Tn()+".png",$.click(),n("\u5DF2\u4FDD\u5B58\u5BB6\u56ED\u7EAF\u51C0\u5408\u5F71")}catch{n("\u62CD\u7167\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}},daylight:()=>{o.night=!o.night,b(),ie()},toggleRoof:()=>{A.cover=!A.cover,A.cover&&A.edit&&Ke(),ie()},roofs:()=>{o.roof=(o.roof+1)%co.length,b(),Ke(),A.cover=!0,ie(),n("\u5DF2\u6362\u4E0A"+co[o.roof]+"\u74E6\uFF0C\u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\u6216\u9009\u5EFA\u6750\u7EE7\u7EED\u642D\u5EFA")},undoHome:()=>W(z,Q),redoHome:()=>W(Q,z),scrap:()=>Y(D==="erase"?"":"erase"),rotateItem:le,cancelTool:()=>Y(""),closeSheet:()=>Ae(),neverMind:()=>Ae(),moveItem:()=>{let P=o.plan.items[F];X=F,D=P.id,O=P.r,_e()},takeItem:()=>{let P=Pu(o.plan);ac(o,"items",F,_()),Ke(),R(P),n("\u5DF2\u6536\u56DE\u4ED3\u5E93")},clearAll:()=>{let P=o.plan;o.plan=ur(),Ke(),Ae(),R(P),n("\u5DF2\u817E\u7A7A\u5730\u5757\uFF0C\u53EF\u6309\u64A4\u9500\u6062\u590D")},purchase:()=>Be(!1),buyPlace:()=>Be(!0),backup:()=>{let P=document.createElement("a");P.href=URL.createObjectURL(new Blob([JSON.stringify(o)],{type:"application/json"})),P.download="\u9010\u6F6E\u5BB6\u56ED-"+Tn()+".json",P.click(),setTimeout(()=>URL.revokeObjectURL(P.href),5e3)},importPlan:()=>fe("saveFile").click(),applyPlan:()=>{he&&(o=he,oc(o),he=null,z=[],Q=[],a=!1,b(),Ae(),We("view"),n("\u5BB6\u56ED\u5B58\u6863\u5DF2\u6062\u590D"))}};fe("saveFile").onchange=async P=>{let V=P.target.files[0];if(P.target.value="",!!V)try{if(V.size>1e5)throw Error();let $=JSON.parse(await V.text());if(!nf($))throw Error();he=$,Ae("restore")}catch{n("\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u62E9\u9010\u6F6E\u5BB6\u56ED\u5BFC\u51FA\u7684 JSON \u5B58\u6863")}},fe("haven").addEventListener("click",P=>{let V=P.target.closest("button");if(!V)return;let{tool:$,id:pe,tab:we,open:xe,claim:at,room:Le,expand:At,unlock:ft,collectTips:qt,eat:gn,cook:or,buildKitchen:ao}=V.dataset;if(t("ui"),gn){let ht=ix(d,o,gn);ht.ok?(b(),y(),Te(),te(),t("chest"),n("\u4EAB\u7528\u4E86"+ht.food.icon+ht.food.name+"\uFF1A\u4F53\u529B +"+ht.food.stamina+(ht.food.buff?" \xB7 "+$r[ht.food.buff]:""))):n(ht.reason)}else if(ao){let ht=ts(o,f);sx(d,o,ht.total)?(b(),y(),A.burst({x:0,y:.5,z:0},"chest"),t("goal"),ie(),te(),n("\u300C\u8D1D\u58F3\u53A8\u623F\u300D\u4FEE\u5EFA\u6210\u529F\uFF01\u5DF2\u8D60\u9001 3D \u73CA\u745A\u7076\u53F0\u81F3\u4ED3\u5E93\uFF0C\u89E3\u9501\u5168\u90E8\u98DF\u8C31")):n(Ru(d,o,ht.total).reason)}else if(or){let ht=rx(d,or);ht.ok?(y(),Te(),te(),A.burst({x:0,y:.5,z:0},"play"),t("goal"),n("\u70F9\u5236\u5E76\u4EAB\u7528\u4E86"+ht.recipe.icon+ht.recipe.name+"\uFF1A\u4F53\u529B +"+ht.recipe.stamina+(ht.recipe.buff?" \xB7 "+$r[ht.recipe.buff]:""))):n(ht.reason)}else if(at){let ht=$g(u,o,at);ht&&(b(),g(),Te(),ye(),t("goal"),n("\u5DF2\u9886\u53D6\u300C"+ht.title+"\u300D\uFF1A\u73CD\u73E0 +"+ht.p+" \xB7 \u5F69\u8D1D +"+ht.s))}else if(At==="island"){let ht=Wg(o,f);ht?(z=[],Q=[],b(),S(),A.burst({x:0,y:.4,z:0},"chest"),t("goal"),ie(),ve(),n("\u6D77\u5C9B\u6269\u5EFA\u81F3 "+ht.size+"\xD7"+ht.size+"\uFF08"+ht.name+"\uFF09\uFF01")):n(Hl(o,f).reason)}else if(ft){let ht=Xg(o,f,ft);ht?(Ap(o,f,ft),z=[],Q=[],b(),S(),Ae(),t("goal"),We("view"),A.burst({x:0,y:.4,z:0},"chest"),n("\u5DF2\u89E3\u9501\u5E76\u8FDB\u5165\u300C"+ht.name+"\u300D\uFF0C\u5F00\u59CB\u5E03\u7F6E\u65B0\u7A7A\u95F4\u5427\uFF01")):n(Gl(o,f,ft).reason)}else if(Le){if(!f.unlocked[Le]){Ae("expand");return}if(Ap(o,f,Le)){z=[],Q=[],b(),S(),Z==="expand"&&Ae(),We("view");let ht=qn.find(ar=>ar.id===Le);n("\u5DF2\u5207\u6362\u81F3 "+(ht?.name||Le))}}else if(qt){let ht=ts(o,f),ar=0,Ma=0,Sa=0;for(let Zu of ht.activeGuests){let wa=Rp(o,f,Zu.id);wa&&(ar+=wa.pearls,Ma+=wa.shells,Sa++)}Sa&&(b(),S(),A.burst({x:0,y:.5,z:0},"chest"),t("chest"),ie(),Z==="expand"&&ve(),n("\u6536\u5230 "+Sa+" \u4F4D\u597D\u53CB\u7684\u5C0F\u8D39\uFF1A\u73CD\u73E0 +"+ar+(Ma?" \xB7 \u5F69\u8D1D +"+Ma:"")))}else $?Y($):pe?(Ge=pe,Ne()):we!==void 0?(Ie=+we,fe("shopGoods").scrollTop=0,Ne()):xe?Ae(xe):Se[V.id]?.()});let qe=fe("lot"),ze=P=>A.hit(P.clientX,P.clientY);qe.onpointerdown=P=>{if(K||P.button!==0)return;qe.setPointerCapture(P.pointerId);let V=ze(P);K={id:P.pointerId,x:P.clientX,y:P.clientY,angle:A.angle,turn:A.room.turn,pan:A.pan.clone(),start:V,paint:Zn.includes(D)&&V.k>=0,prev:Pu(o.plan),moved:!1}},qe.onpointermove=P=>{if(!L)return;if(!K){D&&D!=="erase"&&(ee=ze(P).k,A.preview(ee<0?null:{id:D,k:ee,r:O},X));return}if(P.pointerId!==K.id)return;let V=P.clientX-K.x,$=P.clientY-K.y;if(!(!K.moved&&Math.hypot(V,$)<7)){if(K.paint){let pe=ze(P).k;K.moved||Ps(o,{k:K.start.k,id:D,r:0},-1,_(),E()),pe>=0&&o.plan.tiles[pe]!==D?(Ps(o,{k:pe,id:D,r:0},-1,_(),E()),A.rebuild(o,_(),E(),w())):K.moved||A.rebuild(o,_(),E(),w())}else if(A.room.action)A.room.rotate(K.turn-V*.009);else if(A.zoom>1.01){let pe=A.angle,we=(A.cam.right-A.cam.left)/innerWidth;A.pan.x=ot(K.pan.x-(ux(pe)*V+fx(pe)*$)*we,-4,4),A.pan.z=ot(K.pan.z+(fx(pe)*V-ux(pe)*$)*we,-4,4)}else A.angle=K.angle-V*.009;K.moved=!0}},qe.onpointerup=P=>{if(!K||K.id!==P.pointerId)return;let V=K;K=null,V.moved?V.paint&&R(V.prev):J(V.start)},qe.onpointercancel=()=>{K?.paint&&(o.plan=K.prev,ie()),K=null},qe.onpointerleave=()=>{ee=-1,A?.clearGhost()},qe.onwheel=P=>{P.preventDefault(),I(Math.exp(-P.deltaY*.0015))};function Ee(P){P.code==="Escape"?Z?Ae():A.edit&&A.cover?(A.cover=!1,ie()):D||F>=0?Y(""):A.edit?We("view"):Se.exitBay():Z||(P.code==="KeyR"&&A.edit&&le(),P.code==="KeyZ"&&A.edit&&Se.undoHome(),P.code==="ArrowLeft"&&Se.lookLeft(),P.code==="ArrowRight"&&Se.lookRight())}function st(P){window.history.replaceState(null,"",location.pathname+location.search+P)}function k(){if(location.hash==="#haven")try{st("")}catch{}L=!1,K=null,Ae()}function me(P,V,$,pe){if(A||(A=new Eu(P)),a||yt(),location.protocol!=="file:"&&location.hash!=="#haven")try{st("#haven")}catch{}oc(o),T(),Pe({ownedTypes:Object.keys(o.owned).length},!0),a||b(),a&&n("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u4E34\u65F6\u4FDD\u7559\u3002\u53EF\u5728\u5E2E\u52A9\u4E2D\u5BFC\u51FA\u3002"),A.pets.dress(V,$,pe),L=!0,K=null,We("view"),Se.centerView()}function Me(){return Qr(d,Date.now(),Tn())&&y(),d}function Ue(){if(Qr(d,Date.now(),Tn()),!tx(d,20))return{ok:!1,stamina:d.stamina};let P=d.buff;return d.buff="",y(),Te(),{ok:!0,buff:P,stamina:d.stamina}}function de(P,V,$,pe,we=0){let xe=["bay","jellybay","daily","trench","temple"].filter(At=>Cu(d,At)),at=ax(d,P,V,$,pe);we>0&&(o.p+=we,b()),y(),Te();let Le=["bay","jellybay","daily","trench","temple"].filter(At=>!xe.includes(At)&&Cu(d,At));return{...at,newlyUnlocked:Le,score:d.score}}function oe(){Ae("kitchen")}return{enter:me,openKitchenModal:oe,getLife:Me,startRaceCheck:Ue,finishRaceLoot:de,isZoneUnlocked:P=>Cu(d,P),zoneRequirement:lx,returnDressed(P,V,$){A.pets.dress(P,V,$),ae()},reward:U,trackGoal:Pe,bounds:ae,money:Te,keyboard:Ee,frame(P){L&&(Math.floor(De/10)!==Math.floor((De+P)/10)&&!K&&oc(o)&&(b(),ie()),De+=P,Oe?.width&&Oe.height&&A.frame(De,Oe,P))}}}var _t=Math.PI*2;function ga(i){return typeof i=="number"?[(i>>16)/255,(i>>8&255)/255,(i&255)/255]:i}function yi(i,e,t){return i=ga(i),e=ga(e),[St(i[0],e[0],t),St(i[1],e[1],t),St(i[2],e[2],t)]}function no(i,e){return i=ga(i),[i[0]*e,i[1]*e,i[2]*e]}function xa(i,e){let t=ot(e)*(i.length-1),n=Math.min(Math.floor(t),i.length-2);return yi(i[n],i[n+1],t-n)}var Li=(...i)=>new N(...i),Zt=class{constructor(){this.p=[],this.cols=[],this.uv=[],this.tag=[],this.ind=[]}point(e,t,n,s,r,o,a){let l=ga(s);this.cols.push(l[0],l[1],l[2]),this.p.push(e,t,n),this.uv.push(r,o),this.tag.push(a)}grid(e,t,n,s=0,r=!1){let o=this.p.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/t,u=n(c,h,l,a);if(this.point(u[0],u[1],u[2],u[3],c,h,s),l<e&&a<t){let f=o+a*(e+1)+l,d=f+e+1;r?this.ind.push(f,d,f+1,f+1,d,d+1):this.ind.push(f,f+1,d,f+1,d+1,d)}}}oval(e,t,n,s,r,o,a,l=0,c=12,h=8){this.grid(c,h,(u,f)=>{let d=u*_t,m=(f-.5)*Math.PI,x=Math.cos(m);return[e+Math.cos(d)*s*x,t+Math.sin(m)*r,n-Math.sin(d)*o*x,typeof a=="function"?a(u,f):a]},l)}tube(e,t,n,s=0,r=8,o=12,a=1,l){let c=e.map(m=>Li(...m)),h=new Hi(c),u=l||Li(0,1,0),f=h.getPoint(0),d=[];for(let m=0;m<=o;m++){let x=m/o,g=h.getPoint(x),p=h.getPoint(Math.min(1,x+.003)).sub(f).normalize();f=h.getPoint(Math.max(0,x-.003)),Math.abs(u.dot(p))>.999&&(u=Li(1,0,0));let S=u.clone().cross(p).normalize();u=p.clone().cross(S).normalize();let y=x*(t.length-1),_=Math.floor(y),w=typeof t=="number"?t:St(t[_],t[Math.min(t.length-1,_+1)],y-_);d.push([g,S.multiplyScalar(w),u.clone().multiplyScalar(w*a)])}this.grid(r,o,(m,x,g,p)=>{let[S,y,_]=d[p],w=Math.cos(_t*m),E=Math.sin(_t*m);return[S.x+y.x*w+_.x*E,S.y+y.y*w+_.y*E,S.z+y.z*w+_.z*E,typeof n=="function"?n(m,x):n]},s)}ring(e,t,n,s,r,o,a=0,l=56,c=6,h=_t,u=0){this.grid(l,c,(f,d)=>{let m=f*h+u,x=s+r*Math.cos(d*_t);return[e+x*Math.cos(m),t+x*Math.sin(m),n+r*Math.sin(d*_t),typeof o=="function"?o(f,d):o]},a)}geo(){let e=new Mt;for(let[t,n,s]of[["position",this.p,3],["color",this.cols,3],["uv",this.uv,2],["kind",this.tag,1]])e.setAttribute(t,new tt(n,s));return e.setIndex(this.ind),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function ql(i,e,t={},n={}){return new zt({vertexShader:i,fragmentShader:e,vertexColors:!0,side:Ft,uniforms:t,...n})}function JS(){let e=new Uint8Array(262144),t=In(427),n=Array.from({length:64},()=>[t()*.82+.09,t()*.82+.09]);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=o*_t/512,l=r*_t/512,c=o*8/512+Math.sin(l*4+Math.sin(a*3))*.17+Math.cos(a+l*6)*.064,h=r*8/512+.21*Math.cos(3*a+Math.sin(l*4))+.066*Math.cos(6*a+2*l),u=10,f=10;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let g=Math.floor(c)+x,p=Math.floor(h)+m,[S,y]=n[(g+8)%8+(p+8)%8*8],_=(g+S-c)**2+(p+y-h)**2;_<u?(f=u,u=_):_<f&&(f=_)}let d=Math.sqrt(f)-Math.sqrt(u);e[o+512*r]=Math.floor(255*(.7*Math.exp(-20*d)+.3*Math.exp(-5*d)))}let s=new Rr(e,512,512,Jo);return s.magFilter=yn,s.minFilter=ni,s.wrapS=s.wrapT=Bi,s.generateMipmaps=!0,s.needsUpdate=!0,s}var _x=`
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
`,$S=`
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
}`,QS=_x+`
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
}`;function vx(i){let e={tm:{value:0},tile:{value:JS()},dusk:{value:0},temple:{value:0}},t=ql($S,QS,e),n=new zt({uniforms:e,depthWrite:!1,side:vn,vertexShader:`varying vec3 d;
    void main(){
      d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:_x+`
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
    }`}),s=new dt(new Ur(158,40,24),n);return s.frustumCulled=!1,s.renderOrder=-5,i.add(s),{uniforms:e,mat:t}}function Fp(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64),s=i==="bubble"?[[0,.04],[.64,.09],[.83,.36],[.9,.74],[.94,.08],[1,0]]:[[0,1],[.14,.61],[.38,.25],[.67,.067],[1,0]];for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");return t.fillStyle=n,t.fillRect(0,0,128,128),i==="bubble"&&(t.lineWidth=7,t.lineCap="round",t.strokeStyle="white",t.beginPath(),t.arc(64,64,43,3.84,4.6),t.stroke()),new ms(e)}var ut=Math.sin,wt=Math.cos,Sn=Math.PI;function wx(i,e){return pn(e)-5.88+ut(e*.31+i*.54)*.32+wt(.6*i-e*.18)*.36+wt(i*.19+e*.12)*.41+jt(5,13,Math.abs(i))*(2.85+ut(i*.32+e*.58)*1.12)+jt(18,40,Math.abs(i))*5}function e2(i){let e=new Zt;return e.grid(70,40,(t,n)=>{let s=(t-.5)*64,r=i+n*30,o=jt(4,13,Math.abs(s)+1.56*wt(s*1.3+r*.78)),a=yi(5160139,11725016,.5+.5*ut(s*.52+r*.25));return a=yi(a,1666965,o*.86),[Ot(r)+s,wx(s,r),-r,a]}),e.geo()}function Op(i,e,t,n,s,r,o,a,l=1328234,c=9,h=6){let u=a()*133,f=a()-.5;i.grid(c,h,(d,m,x,g)=>{let p=_t*d+g%2*.22,S=(m-.5)*Sn,y=Math.pow(Math.max(.001,wt(S)),.49)*(1+.1*ut(3*p+m*6+u)+.058*wt(5*p+g*.66+u)),_=Math.sign(S)*Math.abs(ut(S))**.72+.12*f*wt(p)+.043*wt(p*4+u),w=yi(l,3181983,jt(.6,1,m)*.87);return w=no(w,(.68+.32*m)*(.91+.09*ut(p*3+u))),[e+s*y*wt(p),t+r*_,n-o*y*ut(p),w]},1)}function Bp(i,e,t,n,s,r,o){let a=(e()-.5)*1.1,l=e()*5;for(let c=0;c<7;c++){let h=c*2.41,u=wt(h),f=ut(h),d=r*(.41+.63*e()),m=.16+.4*e();i.grid(2,7,(x,g)=>{let p=(x-.5)*ut(Sn*g**.68)**.72*d*.216,S=g*m*d+ut(g*7+l+c)*d*.08*g+a*g;return[t+u*S+p*f,n+g*d,s+f*S-u*p+.19*Math.abs(p),no(yi(407129,o,g**.66),x===.5?1.15:.91)]},2)}}function Du(i,e,t,n,s,r,o,a=3){let l=e()*Sn,c=wt(l),h=ut(l);function u(f,d,m,x,g){let p=Math.sin(d)*m,S=Math.cos(d)*m,y=[f[0]+p*c+(e()-.5)*m*.27,f[1]+S,f[2]+h*p+(e()-.5)*m*.48],_=[St(f[0],y[0],.55)+.1*m,f[1]+S*.44-.01,St(f[2],y[2],.51)],w=yi(o,16769967,g===0?.52:g===1?.16:0);i.tube([f,_,y],[x*1.05,x*.87,x*(g===0?.33:.76)],(E,M)=>no(yi(o,w,M),1.03-g*.082),3,5,2),g?(u(y,d*.55+.21+e()*.69,m*(.63+e()*.26),x*.66,g-1),u(y,d*.5-.22-e()*.66,m*(.61+e()*.28),x*.71,g-1),g===2&&u(_,d-.77,m*.8,x*.52,g-1)):i.oval(...y,x*.51,x*.52,x*.51,w,3,5,3)}for(let f=0;f<3;f++)u([t,n,s],(f-1)*.89,r*.45*(e()*.26+.72),r*.037,a)}function kp(i,e,t,n,s,r,o){let a=o()*6;i.grid(17,4,(l,c)=>{let h=l*_t,u=s*c*(1+.12*ut(a+h*5)+.09*ut(h*4-a)),f=s*(c**3*.16+.05*ut(h*5+a)*c+.075*wt(h*2+a)*c);return[e+u*wt(h),t+f,n-u*ut(h)*.81,yi(no(r,.55+c*.65),16768688,jt(.8,1,c)*.65)]},3)}function t2(i,e,t,n,s,r){for(let o=0;o<5;o++){let a=o*2.39,l=e+.46*s*wt(a),c=n+.4*s*ut(a),h=(.12+r()*.11)*s,u=(r()*.71+.43)*s,f=[[.48,-.13],[.85,.56],[1.04,1],[.74,.99],[.56,.4]];i.grid(9,4,(d,m,x,g)=>{let[p,S]=f[g];return[l+wt(a)*S*.15*s+h*p*wt(_t*d),t+u*S,c+ut(a)*S*.14*s-h*p*ut(_t*d),[10036561,16609868,16759892,16777108,7741779][g]]},3)}}function n2(i){let e=In(i+817),t=new Zt,n=[16726893,16736334,16738640,16728222,12730355,16068201,16746034,16757795][i%8];Op(t,0,-1.1,0,2.4,1.8,3.13,e,1460344);for(let s=0;s<5;s++){let r=e()*3.2-1.6,o=-2.34+s*1.18,a=e()*.62-.41;Op(t,r,a-.71,o,.75+e(),1.16,.88+e(),e),s%2===0?Bp(t,e,r,a+.14,o,1.6+e()*1.83,i%2?2419644:835010):s===1?t2(t,r,a+.29,o,1.15,e):Du(t,e,r,a+.14,o,1.75+e()*1.53,n,2)}Du(t,e,-.3,.4,.49,2.1+e()*2.1,n);for(let s=0;s<8;s++){let r=s%2===0?1:-1;kp(t,r*(.97+e()*.94),-.2+e()*.58,(e()-.5)*4.36,.44+e()*.96,s%3?n:16747845,e)}for(let s=0;s<4;s++)Bp(t,e,(s-1.5)*1.39,-.17,2.03,1.54+e()*1.93,s%2?9891169:1952411);return t.geo()}function i2(i){let e=In(i+8130),t=new Zt;for(let n=0;n<7;n++){let s=(e()-.5)*6.3,r=(e()-.5)*11,o=2.4+e()*5.2;Op(t,s,o*.22-3,r,2.35+e()*2.73,o,3.3+e()*2.36,e,866658),n%2===0&&Du(t,e,s,o*1.22-3,r,2.18,i%2?16728442:11827711,2);for(let a=0;a<3;a++)kp(t,s+(a%2?1:-1)*2.73,o*.42-1.2+a*.66,r+(e()-.5)*3.1,1.12+e()*.62,a%2?15879008:13580156,e)}return t.geo()}function Nu(i,e,t,n,s,r){let o=11848124,a=[[0,1.48],[.08,1.41],[.1,1.1],[.14,1.12],[.17,.89],[.83,.86],[.86,1.06],[.87,1.21],[.9,1.14],[.944,1.48],[1,1.48]];i.grid(32,a.length-1,(l,c,h,u)=>{let[f,d]=a[u],m=_t*l;return(u===4||u===5)&&(d*=h%2?.925:1),[e+r*d*wt(m),t+f*s,n-r*d*ut(m),u===7||u===2?14855512:no(o,.65+c*.38-h%2*.087)]},1),i.oval(e,t+s,n,r*1.56,.18,r*1.56,o,1)}function bx(i=!1){let e=new Zt,t=In(770);for(let n of[-1,1]){Nu(e,n*9.85,-8,0,11.1,1.27),Nu(e,n*12,-8,-.61,9,.75);for(let s=0;s<4;s++)Bp(e,t,n*(9.14+t()*1.61),3,0,1.24+t()*1.58,1356179);Du(e,t,n*10.64,2.92,.5,3.23,16732272,2);for(let s=0;s<3;s++)kp(e,n*9.61,1.64-s*.82,1.22,.76+s*.19,15952994,t);e.oval(n*9.85,.39,1.16,.36,1.17,.31,5373941,6,6,4)}for(let n=0;n<21;n++){let s=(n+.024)*Sn/21,r=(n+.976)*Sn/21,o=t(),a=[[0,-.86],[1,-.86],[1,.86],[.86,.96],[.15,.96],[0,.86],[0,-.86]];e.grid(4,6,(l,c,h,u)=>{let f=St(s,r,l),[d,m]=a[u],x=8.88+d*1.9+o*.06;return[x*wt(f),2.93+x*ut(f)*.78,m,u===2||u===5?15714168:no(12836825,.85+o*.21)]},1);for(let l of[s,r])e.grid(2,1,(c,h)=>[(8.94+c*1.76)*wt(l),2.93+(8.94+c*1.76)*ut(l)*.78,-.87+1.74*h,5739676],1)}e.oval(0,10.45,1.06,.84,1.18,.31,16762458,7,8,4),e.oval(0,10.45,1.31,.56,.91,.24,6422526,6,8,4);for(let n=0;n<2;n++)e.grid(64,1,(s,r)=>{let o=Sn*s,a=8.85+n*.51;return[a*wt(o),2.92+a*.78*ut(o)+r*.08,1.01,i?16767584:7143416]},6);if(i)for(let n=0;n<3;n++)for(let s=0;s<32;s++)e.grid(1,1,(r,o)=>[(r+s-16)*.57,5.1+(n+o)*.57+.68*wt(Sn*(s+r)/16),.15,(s+n)%2?1192532:16770432],6);return e.geo()}function s2(){let i=new Zt,e=[[2.96,-7,480631],[2.96,-.66,1274250],[2.54,-.39,16430406],[2.41,-.24,16768913],[2.15,.05,878200],[1.77,1.21,1676445],[2.33,1.41,16758871],[2.19,1.66,16768674],[.66,2.27,940401],[.48,2.51,16172921],[0,2.7,16772004]];i.grid(8,e.length-1,(t,n,s,r)=>{let[o,a,l]=e[r],c=_t*t+_t/16;return[wt(c)*o,a,-ut(c)*o,l]},7),i.ring(0,5.48,0,2.78,.139,15645290,7),i.ring(0,5.48,.03,2.39,.039,16772507,6);for(let t=0;t<12;t++){let n=t*_t/12;i.oval(2.77*wt(n),5.48+2.77*ut(n),0,.155,.155,.19,16774331,6,6,4)}i.grid(8,8,(t,n)=>[Math.cos(t*_t)*Math.sin(n*Sn)**1.6*.89,3.46+n*4.28,-Math.sin(t*_t)*Math.sin(n*Sn)**1.6*.89,xa([16741698,16760132,16772243,16770706],n)],7),i.grid(6,4,(t,n)=>[wt(t*_t)*ut(n*Sn)*.47,4.24+n*2.73,.81-ut(t*_t)*ut(n*Sn)*.31,16580543],6);for(let t of[-1,1])Nu(i,3.45*t,-7,-.38,10.77,.65),i.grid(6,4,(n,s)=>[3.45*t+wt(n*_t)*ut(s*Sn)*.62,3.8+s*2.71,-.38-ut(n*_t)*ut(s*Sn)*.62,16764509],7);return i.geo()}function Mx(i){let e=new Zt,t=i?6541311:15827199;e.grid(42,16,(n,s)=>{let r=_t*n,o=s*Sn*.55,a=ut(o)*(1+.044*wt(8*r));return[a*wt(r),wt(o)*.88+.071*wt(r*8)*s,a*ut(r),yi(t,16768511,.27+.25*wt(r*14)+.36*jt(.8,1,s))]},5);for(let n=0;n<10;n++){let s=n*.2*Sn,r=1.5+.7*wt(n*3.86);e.grid(4,13,(o,a)=>{let l=.57+.07*ut(7*a);return[wt(s)*l+.11*wt(s+a*7)+(o-.5)*.113*(1-a*a),-.04-r*a,ut(s)*l+.09*ut(s+a*8),yi(16772607,t,a)]},5)}return e.geo()}function Sx(i){let e=new Zt,t=i?16755753:5696767;e.oval(0,0,0,.55,.206,.106,(n,s)=>yi(t,16775636,.31+.25*ut(n*18)),4,10,6),e.grid(3,3,(n,s)=>[.42+.42*n-.11*ut(s*Sn),(.035+.59*n)*(s-.5),0,t],4);for(let n of[-1,1])e.oval(-.313,.043,n*.086,.031,.034,.016,1323861,4,6,4),e.grid(3,3,(s,r)=>[.075+.24*s-.11*r,s*.32*r*n,.014,t],4);return e.geo()}function Tx(i,e){let t=In(2129),n=[],s=[],r=[];function o(p,S,y,_,w=1,E=1,M=1,T=0){let v=new dt(p,e);return v.position.set(Ot(S)+y,pn(S)+_,-S),v.scale.set(E*w,M*w,w),v.rotation.y=T,v.visible=!1,i.add(v),n.push([v,S]),v}let a=Array.from({length:8},(p,S)=>n2(S)),l=Array.from({length:5},(p,S)=>i2(S)),c=bx(),h=[Mx(0),Mx(1)],u=[Sx(0),Sx(1)],f=new Zt;Nu(f,0,-7,0,16,1.18);let d=f.geo();for(let p=-30;p<Nd+150;p+=30){o(e2(p),p+15,0,0).position.set(0,0,0);for(let y of[-1,1]){let _=t()*.58+.72,w=o(l[Math.floor(t()*5)],p+10,(23+t()*3)*y,-3,1.39,_,1.1+t()*1.35,t()*.9);o(l[Math.floor(t()*5)],p+23,(33+t()*5)*y,-5,2.23,.79,1+t()*1.77);for(let E=0;E<4;E++){let M=p+7.5*E+t()*2.6,T=y*(10.38+t()*2.26),v=Math.max(-4.7,wx(T,M)-pn(M))+t()*.64;o(a[Math.floor(t()*8)],M,T,v,1+t()*.43,.96,.91+t()*.48,t()*1.4-.7)}if(p>1160||t()<.27){let E=o(d,p+16,y*(11.6+t()*6),-t()*5+.73,1,1,.7+t()*.95);E.rotation.z=(t()-.5)*.34}if(p>520&&p<1210||p>1950&&p<2850||t()<.072)for(let E=0;E<3;E++){let M=p+t()*25,T=(10.74+t()*4.7)*y,v=t()*8+2.1,b=o(h[E%2],M,T,v,.7+t()*1.84);r.push([b,b.position.y,M])}}if(t()<.84){let y=p+19,_=t()>.5?1:-1,w=new Cr(u[t()>.5?1:0],e,14),E=new Ut;for(let M=0;M<w.count;M++)E.position.set(t()*5,t()*3,t()*4),E.scale.setScalar(.41+t()*.51),E.updateMatrix(),w.setMatrixAt(M,E.matrix);w.rotation.y=_>0?0:Sn,w.position.set(Ot(y)+9*_,pn(y)+t()*6+1.4,-y),i.add(w),s.push([w,y,_])}}for(let p=69;p<Nd;p+=265)o(c,p,0,0,1,1,1,-Math.atan((Ot(p+2)-Ot(p-2))/4));let m=s2();for(let p of[1219,1389,1598,1765,2240,2520,2860,3120,3360,3540])for(let S of[-1,1]){let y=-Math.atan((Ot(p+4)-Ot(p-4))*.125);o(m,p,S*15.5,0,1.13,1,1.2,y-S*.57)}let x=new dt(bx(!0),e);x.position.set(Ot(Gn),pn(Gn),-Gn),x.visible=!1,i.add(x);let g=Gn;return function(S,y,_=Gn){_!==g&&(g=_,x.position.set(Ot(_),pn(_),-_)),x.visible=_>S-32&&_<S+129;for(let[w,E]of n)w.visible=E>S-32&&E<S+129;for(let[w,E,M]of r)w.visible&&(w.position.y=E+.73*ut(y*1.26+M));for(let[w,E,M]of s)w.visible=E>S-15&&E<S+112,w.visible&&(w.position.x=Ot(E)+(14-(y*2.2+E*.31)%28)*M)}}var Is=Math.PI,nt=Math.sin,nn=Math.cos;function Ax(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,256);for(let[n,s]of[[0,0],[.36,.035],[.55,.15],[.63,.38],[.66,.85],[.682,.91],[.704,.48],[.76,.18],[.9,.014],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,512,512),new ms(i)}function r2(i,e,t){let n=new Zt,s=16759864,r=3735538;n.ring(0,0,0,2.11,.072,14417914,6,72),n.ring(0,0,0,2.25,.049,r,6,72);for(let T=0;T<8;T++){let v=T*_t/8;n.ring(0,0,0,2.31,.07,T%2?3788778:s,7,12,6,.48,v-.24),n.ring(0,0,0,1.98,.021,r,6,12,6,.35,v+.24);let b=nn(v)*2.25,A=nt(v)*2.25;n.grid(4,4,(L,B)=>{let D=.23*nt(B*Is)*nn(L*_t),O=.39*(B*2-1);return[b+O*nn(v)-D*nt(v),A+O*nt(v)+D*nn(v),.08+.21*nt(L*_t)*nt(B*Is),T%2?r:s]},T%2?6:7)}let a=n.geo();n=new Zt,n.oval(0,0,0,.255,.255,.255,(T,v)=>xa([16745768,16768583,16776878,16777202],v),9,22,14),n.ring(0,0,0,.324,.016,16768868,6,32,5);for(let T=0;T<4;T++){let v=T*Is/2;n.grid(4,2,(b,A)=>{let L=nt(Is*A)*.046*nn(_t*b),B=.22+A*.27;return[nn(v)*B-L*nt(v),nt(v)*B+L*nn(v),0,16774811]},6)}let l=n.geo();n=new Zt,n.oval(0,0,0,.82,.82,.82,5247029,8,24,14),n.ring(0,0,0,.806,.048,16721717,6);for(let T=0;T<27;T++){let v=1-2*(T+.5)/27,b=Math.sqrt(1-v*v),A=T*2.399,L=Li(b*nn(A),v,b*nt(A));n.tube([L.clone().multiplyScalar(.72).toArray(),L.clone().multiplyScalar(1.01).toArray(),L.clone().multiplyScalar(1.38).toArray()],[.204,.137,.009],(B,D)=>xa([9638215,16730186,16759656],D),8,7,4),n.oval(L.x*.812,L.y*.812,L.z*.812,.2,.19,.19,15148360,8,7,4)}let c=n.geo();n=new Zt;for(let T=-4;T<=4;T++){let v=T*.318;n.oval(.33*nt(v),-.25+.35*nn(v),0,.187,.188,.115,T%2?16735643:16761551,9,12,8),n.tube([[0,-.31,0],[.155*nt(v),-.25+.16*nn(v),0],[.33*nt(v),-.25+.35*nn(v),0]],[.046,.094,.139],T%2?16739753:16767206,9,9,6)}n.oval(0,-.283,.08,.136,.118,.118,16775648,9);let h=n.geo();n=new Zt;for(let T=-1;T<=1;T++){let v=T*1.15;n.tube([[-1.35,0,v+.55],[0,.12,v-.55],[1.35,0,v+.55]],[.14,.22,.14],T===0?16770168:4127999,7,10,5)}let u=n.geo();n=new Zt,n.oval(0,.25,0,1.28,.66,1.28,(T,v)=>xa([8146431,16740039,16765428,16777215],v),9,20,12),n.ring(0,-.05,0,1.15,.1,16757740,6,32,5);for(let T=0;T<6;T++){let v=T*_t/6;n.tube([[nn(v)*.65,-.08,nt(v)*.65],[nn(v)*.52,-.78,nt(v)*.52],[nn(v)*.72,-1.45,nt(v)*.72]],[.1,.07,.02],10221823,6,8,4)}let f=n.geo();n=new Zt,n.ring(0,0,0,1.68,.14,8141549,6,36,6),n.ring(0,0,.15,1.12,.12,12616956,6,28,6),n.ring(0,0,.3,.54,.1,3718648,6,20,5);let d=n.geo(),m={shell:[h,t,16728734,2.77],pearl:[l,t,16760119,2.07],mine:[c,t,16718118,4.4],ring:[a,Ax(),1243886,6.43],pad:[u,t,4127999,5.2],jelly:[f,t,16743136,5.4],vortex:[d,Ax(),10181887,5.8]},x={shell:[],pearl:[],mine:[],ring:[],pad:[],jelly:[],vortex:[]},g={shell:0,pearl:0,mine:0,ring:0,pad:0,jelly:0,vortex:0},p=new Gi(1,1),S=new Zt;for(let T=0;T<4;T++){let v=T*_t/4;S.ring(0,0,0,mu,.038,16765792,6,16,5,1.05,v-.525)}let y=S.geo(),_=new dt(new hl(.145),new on({color:16777215,depthWrite:!1})),w=new ds(new Vi({map:t,opacity:.88,depthWrite:!1,blending:Ai}));w.scale.setScalar(.92),_.add(w),i.add(_);let E=e.clone();E.uniforms={...e.uniforms,fade:{value:0}},E.transparent=!0,E.depthWrite=!1,E.fragmentShader=`uniform float fade;
`+e.fragmentShader.replace("vec4(c,1.)","vec4(c,fade)");function M(T){let[v,b,A,L]=m[T],B=new dt(v,e),D={map:b,color:A,depthWrite:!1,transparent:!0,blending:Ai},O=T==="ring"||T==="vortex"?new dt(p,new on({...D,side:Ft})):new ds(new Vi(D));if(T==="ring"){let X=new dt(y,new on({color:16768882,transparent:!0,depthWrite:!1,side:Ft}));X.position.z=.04,B.add(X)}i.add(B,O),O.scale.set(L,L,1);let F={body:B,halo:O};return x[T].push(F),F}return function(v,b,A,L){let{x:B,y:D,taken:O,course:F,cursor:X}=L,z=F.items;_.visible=!1,g.shell=g.pearl=g.mine=g.ring=g.pad=g.jelly=g.vortex=0;let Q=X;for(;Q>0&&z[Q-1].d>v-7.4;)Q--;for(let K=Q;A&&K<z.length;K++){let Z=z[K],Ie=Z.d-v;if(Ie>=112)break;let Ge=Z.kind==="ring"&&K<X;if(K<X&&!Ge)continue;let{body:Oe,halo:De}=x[Z.kind][g[Z.kind]++]??M(Z.kind);Oe.visible=De.visible=!0;let ee=Hd(Z,L.time);Oe.position.set(Ot(Z.d)+ee,pn(Z.d)+Z.y,-Z.d),De.position.copy(Oe.position),De.position.z+=Z.kind==="pearl"?.21:.06;let se=(1-jt(37,83,Ie))*jt(-.75,.8,Ie);if(Z.kind==="pearl")Oe.position.y=De.position.y=pn(Z.d)+Z.y+.07*nt(b*2.2+Z.d),De.material.opacity=se*(.93+.08*nt(b*6+Z.d)),Oe.rotation.z=b*.64;else if(Z.kind==="shell")Oe.rotation.y=.42*nt(b*2.4),Oe.rotation.z=.14*nt(b*2.9),De.material.opacity=se*(.89+.1*nt(b*3));else if(Z.kind==="mine")Oe.rotation.set(.4*b,.8*b,-.34*b),De.material.opacity=se*(.71+.18*nt(b*4.8));else if(Z.kind==="pad")Oe.rotation.set(0,0,0),Oe.scale.setScalar(1+.06*nt(b*7+Z.d)),De.material.opacity=se*(.78+.2*nt(b*8+Z.d));else if(Z.kind==="jelly"){let be=1+.1*nt(b*4.2+Z.d);Oe.position.y=De.position.y=pn(Z.d)+Z.y+.18*nt(b*3+Z.d),Oe.scale.set(be,1/Math.sqrt(be),be),Oe.rotation.set(0,b*.5,0),De.material.opacity=se*(.85+.14*nt(b*5))}else if(Z.kind==="vortex")Oe.rotation.set(0,0,-b*3.4),De.rotation.z=b*2.2,De.material.opacity=se*(.84+.15*nt(b*6));else{Oe.rotation.z=b*.33,Oe.material=Ge?E:e;let be=Oe.children[0];be.visible=F.timed&&!Ge&&Ie<60;let Pe=O.has(Z)?1:0;if(Ge){let Te=ot((.4-Ie)/7.8);E.uniforms.fade.value=(1-Te)**2*.82,Oe.scale.setScalar(1+Te*.4*Pe),De.scale.setScalar(6.43*(1+Te*.4*Pe)),De.material.opacity=E.uniforms.fade.value*(1+Pe*.63)}else{Oe.scale.setScalar(1),De.scale.setScalar(6.43);let Te=Math.hypot(B-Z.x,D-Z.y),Ke=Ie<38&&Te<Bd,yt=Ke&&F.timed&&Te<mu;if(be.visible&&(be.material.opacity=(yt?1:.79)*(1-jt(40,60,Ie)),be.material.color.set(yt?16774573:16758331),Ie<36)){let U=Math.min(1,2.52/Math.max(.01,Te));_.visible=!0,_.position.set(Oe.position.x+(B-Z.x)*U,Oe.position.y+(D-Z.y)*U,-Z.d+.2),w.material.color.set(yt?16764466:6224639),_.rotation.y=b*2.8}De.material.color.set(yt?16760900:Ke?5963474:1243886),De.material.opacity=se*((Ke?1.33:.78)+.13*nt(b*2.1))}}}for(let K in x)for(let Z=g[K];Z<x[K].length;Z++){let Ie=x[K][Z];Ie.body.visible=Ie.halo.visible=!1}}}function o2(i,e){let t=1690,n=new Mt,s=[],r=[],o=[],a=In(323);for(let u=0;u<t;u++)s.push(a()*72-36,a()*31-12,-a()*80),r.push(.42+a()*.58,.74+a()*.26,1),o.push(.03+a()**4*.19);n.setAttribute("position",new tt(s,3)),n.setAttribute("color",new tt(r,3)),n.setAttribute("size",new tt(o,1));let l={time:{value:0},dist:{value:0},px:{value:800},bubble:{value:e},center:{value:Li(0,0,0)}},c=ql(`attribute float size;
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
    }`,l,{transparent:!0,depthWrite:!1,blending:Ai}),h=new ps(n,c);return h.frustumCulled=!1,i.add(h),(u,f,d)=>{l.time.value=f,l.dist.value=u,l.px.value=d,l.center.value.set(Ot(u),pn(u),-u)}}function a2(i,e,t){let n=In(2794),s=new Vi({map:e,transparent:!0,depthWrite:!1,blending:Ai}),r=Array.from({length:155},()=>{let m=new ds(s.clone());return m.visible=!1,i.add(m),m}),o=0,a=0;function l(m,x,g,p,S,y,_,w=!1){let E=r[o++%r.length];E.visible=!0,E.position.set(m,x,g),E.material.color.set(p),E.material.map=w?t:e,E.userData={size:S,life:y,start:y,x:(n()-.5)*_*2,y:(n()-.43)*_*2,z:(n()-.5)*_}}function c(m,x){if(!m)return;let g=m.kind==="shell"?16749773:m.kind==="pearl"?16764741:x?16768853:m.kind==="ring"?4128767:16729122;for(let p=0;p<(m.kind==="pearl"?22:36);p++){let S=_t*p/36,y=m.kind==="ring"?1.86:0;l(Ot(m.d)+m.x+y*nn(S),pn(m.d)+m.y+y*nt(S),-m.d,g,.26+n()*.43,.31+n()*.33,4.6)}}let h=[[],[]],u=[];for(let m=0;m<2;m++){let x=new Zt;x.grid(1,20,()=>[0,0,0,16777215]);let g=ql(`varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec2 st;uniform vec3 hue;uniform float power;
       void main(){gl_FragColor=vec4(hue,(.19+.64*power)*pow(1.-st.y,1.65)*(1.-.79*st.x));}`,{hue:{value:Li()},power:{value:0}},{transparent:!0,depthWrite:!1,blending:Ai}),p=new dt(x.geo(),g);p.frustumCulled=!1,i.add(p),u.push(p)}let f=-1;function d(m,x,g,p,S,y){if(!y||g.d<f){h=[[],[]];for(let w of r)w.visible=!1}f=g.d;let _=x.position.z;for(let w=0;w<2;w++){let E=u[w],M=w?1:-1,T=h[w];if(E.visible=y&&g.d>2,!y)continue;let v=x.localToWorld(Li(M*.91,-.1,.34));m>0&&(T.length>0&&T[0].distanceTo(v)<.13?T[0]=v:T.unshift(v),T.length>21&&T.pop());let b=E.geometry.attributes.position;E.material.uniforms.hue.value.fromArray(ga(g.cww>0?16767066:Qi[S].gems)),E.material.uniforms.power.value=p;for(let A=0;A<=20;A++){let L=T[Math.min(A,T.length-1)]||v;b.setXYZ(A*2,L.x,L.y,L.z),b.setXYZ(A*2+1,L.x+M*(.065+p*.18)*(1+A*.073),L.y+.012,L.z+.09)}b.needsUpdate=!0}if(y)for(a+=m*(66+p*101);a>=1;){a--;let w=n()<.5?1:-1,E=x.localToWorld(Li(w*(.65+n()*.51),-.34+n()*.58,.31+n()*1.29)),M=n()>.55;l(E.x,E.y,E.z,M?13957887:Qi[S].gems,(.057+.16*n())*(M?1:1.73),.37+n()*.16,1.14,M)}for(let w of r)if(w.visible){let E=w.userData;if(E.life-=m,E.life<0||w.position.z-_>7.1){w.visible=!1;continue}w.position.x+=E.x*m,w.position.y+=E.y*m,w.position.z+=E.z*m,w.material.opacity=.93*E.life/E.start,w.scale.setScalar(E.size*(1.05-.39*E.life/E.start))}}return{burst:c,draw:d}}var Uu=class{constructor(e){this.renderer=new au({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Yt,this.scene=new Vs,this.camera=new Qt(57,1,.12,200);let{uniforms:t,mat:n}=vx(this.scene);this.u=t;let s=Fp(),r=Fp("bubble");this.reef=Tx(this.scene,n),this.objects=r2(this.scene,n,s),this.motes=o2(this.scene,r),this.fx=a2(this.scene,s,r),this.hero=new Rs,this.echo=new Rs(!0),this.rivals=Vd.map(o=>{let a=new Rs,l=$i.find(c=>c.name===o.name)?.look;return a.dress(o.suit,o.top,l),a.mesh.visible=!1,this.scene.add(a.mesh),a}),this.scene.add(this.hero.mesh,this.echo.mesh),this.t=0,this.phase=0,this.spin=0,this.quality=1,this.reset(),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight;let e=Math.min(devicePixelRatio,1.72,Math.sqrt(24e5/(this.w*this.h)))*this.quality;this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.ratio=e}reset(){this.bank=0,this.pitch=0,this.pow=0,this.camx=0,this.camy=0}dress(e,t,n){this.skin=e,this.hero.dress(e,t,n),this.echo.dress(e,t,n)}render(e,t,n,s,r){let o=n==="home",a=n==="style"||o,l=n==="count",c=n==="over",h=a?9:e.d,u=a?0:e.x,f=a?0:e.y,d=Ot(h),m=pn(h),x=!a&&!l&&!c,g=this.camera;this.t+=t;let p=this.t,S=D=>1-Math.exp(-t*D);this.pow=St(this.pow,x?e.cww>0?1.45:e.surge?1:e.jet?.65:0:0,S(5)),this.bank=St(this.bank,x?ot(e.vx/9,-1,1):0,S(9)),this.pitch=St(this.pitch,x?ot(e.vy/6,-1.15,1.15):0,S(10)),this.phase+=t*(x?4.43+e.speed*.093:2.17);let y=this.pow,_=this.bank,w=a?0:ot((e.hit-1.12)/.38),E=e.length||1800,M=h/E;this.u.tm.value=p,this.u.dusk.value=jt(.24,.36,M)*(1-jt(.61,.7,M)),this.u.temple.value=jt(.6,.76,M),this.reef(h,p,E),this.objects(h,p,!a,e),this.motes(h,p,this.h*this.ratio);let T=this.hero.mesh;T.position.set(d+u,m+f+.089*nt(this.phase-.6),-h),T.rotation.order="YXZ";let v=(Ot(h+5)-Ot(h-5))*.1,b=(pn(h+5)-pn(h-5))*.1;T.rotation.set((this.pitch<0?this.pitch*.48:this.pitch*.34)+b*.32,-v*.58-_*(e.drift?.58:.28),-_*(e.drift?.88:.54)-.06*nt(this.phase*.62),"YXZ"),a&&T.rotation.set(-.12,.12+.15*nt(p*.51),-.22+.07*nt(p*.72),"YXZ"),o&&T.rotation.set(-.335,-.58+.03*nt(p*.51),-.12+.046*nt(p*.72),"YXZ"),this.hero.pose(p,this.phase,_,y,w);let A=g.aspect,L=A<=1;if(g.clearViewOffset(),o){let D=-.52+.052*nt(p*.43),O=3.44,F=(X,z,Q)=>T.localToWorld(Li(X,z,Q));g.position.copy(F(O*nt(D),1.29,-.98-O*nn(D))),g.fov=L?Math.max(48,2*Math.atan(.34/A)*180/Is):Math.max(33,2*Math.atan(.426/A)*180/Is),g.lookAt(F(0,.57,-.98)),g.rotateZ(-.29),g.setViewOffset(this.w,this.h,L?this.w*.065:-this.w*.075,L?this.h*.216:-this.h*.068,this.w,this.h)}else if(a&&this.fitting){this.hero.fit(p),T.rotation.set(0,0,0,"YXZ");let D=this.angle==="closer",O=this.angle==="figure",F=this.fitTurn+(D?-.044:-.214+.033*nt(.94*p)),X=O?8.7:4.92,z=(Z,Ie,Ge)=>T.localToWorld(Li(Z,Ie,Ge)),Q=D?L?1.005:.965:O?-1.15:.41,K=D?L?Math.max(2.99,1.09/A):Math.max(1.31,1.73/A):O?L?14.7:7.05:L?Math.max(4.78,2.07/A):Math.max(2.35,2.64/A);g.position.copy(z(X*nt(F),Q+(D?.11:O?.32:.35),-X*nn(F))),g.fov=360*Math.atan(.5*K/X)/Is,g.lookAt(z(0,Q,0)),g.setViewOffset(this.w,this.h,L?0:-.167*this.w,L?this.h*.224:(O?.032:-.024)*this.h,this.w,this.h)}else if(a){let D=this.spin+.11*nt(p*.36);g.position.set(d-5.37*nn(D)+1.78*nt(D),m+4.38+.46*nt(p*.65),-h+.79+1.78*nn(D)+5.37*nt(D)),g.fov=L?Math.max(48,2*Math.atan(.435/A)*180/Is):Math.max(36,2*Math.atan(.89/A)*180/Is),g.lookAt(d,m+.23,-h+1.03),g.rotateZ(.325),g.setViewOffset(this.w,this.h,L?0:-this.w*.139,L?this.h*.136:0,this.w,this.h)}else{let D=l?jt(.08,2.94,r):0,O=L?Math.min(3,.9/A):0;this.camx=St(this.camx,u,S(13)),this.camy=St(this.camy,f,S(8));let F=w*.13*nt(61*p),X=8.94+y*.35+O+D*1.6,z=ot((Ot(h+15)-Ot(h-4))/19,-.5,.5);g.position.set(d-z*X*.76+this.camx*.87+D*3.22+F,m+3.45+this.camy*.72-b*2.4+D*.53+O*.28+w*.099*nn(65*p),-h+X),g.lookAt(d+z*6.35+u*.78,m+.32+this.camy*.8+b*4.5+O*.18,-h-7.16),g.rotateZ(-_*.032+w*.015*nt(p*50)),g.fov=56.8+y*9.5+O*2.9+D*2}g.updateProjectionMatrix(),this.fx.draw(t,T,e,y,this.skin,x);for(let D=0;D<this.rivals.length;D++){let O=this.rivals[D],F=e.rivals?.[D],X=!a&&!!F&&F.d>h-12&&F.d<h+105;if(O.mesh.visible=X,X){O.mesh.position.set(Ot(F.d)+F.x,pn(F.d)+F.y+.08*nt(p*3+D),-F.d);let z=(Ot(F.d+5)-Ot(F.d-5))*.1,Q=ot(F.vx/9,-1,1);O.mesh.rotation.set(0,-z*.58-Q*.3,-Q*.5,"YXZ"),O.pose(p+D*1.1,this.phase+D*1.3,Q,F.boost>0?1:.15,0)}}let B=this.echo.mesh;if(B.visible=!1,s&&x){let D=xu(s,0,e.time);if(D){let O=D.d-h;if(O>-3.3&&O<70){let F=Math.hypot(O,D.x-u,D.y-f),X=jt(1.18,4.4,F)*(1-jt(37,67,O))*jt(-3.3,0,O);B.visible=X>.01,B.visible&&(B.position.set(Ot(D.d)+D.x,pn(D.d)+D.y,-D.d),B.rotation.y=-(Ot(D.d+5)-Ot(D.d-5))*.072,this.echo.pose(p,this.phase+.4,0,0),this.echo.uniform.opacity.value=X*.61)}}}this.renderer.render(this.scene,g)}};var Fu=class{constructor(e){this.on=e,this.beat=0,this.next=0}unlock(){if(this.on)try{if(!this.ac){let e=this.ac=new(window.AudioContext||window.webkitAudioContext);this.main=e.createGain(),this.main.gain.value=.48,this.main.connect(e.destination);let t=e.createDelay(),n=e.createGain();this.verb=t,t.delayTime.value=.292,n.gain.value=.22,t.connect(n),n.connect(t),n.connect(this.main);let s=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=s,o.loop=!0,this.low=e.createBiquadFilter(),this.low.type="lowpass",this.low.Q.value=1.33,this.low.frequency.value=310,this.rush=e.createGain(),this.rush.gain.value=0,o.connect(this.low),this.low.connect(this.rush),this.rush.connect(this.main),o.start()}this.ac.state!=="running"&&this.ac.resume().catch(()=>{})}catch{this.on=!1}}toggle(){this.on=!this.on,this.on&&this.unlock(),this.ac&&this.main.gain.setTargetAtTime(this.on?.48:0,this.ac.currentTime,.028)}note(e,t,n,s="sine",r=0,o=0,a=.012){if(!this.on||!this.ac)return;let l=this.ac,c=l.currentTime+r,h=l.createOscillator(),u=l.createGain();h.type=s,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,c+t),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u),u.connect(this.main),u.connect(this.verb),h.start(c),h.stop(c+t+.02)}event(e,t=0){switch(e){case"ui":this.note(660,.17,.13),this.note(990,.22,.056,"sine",.04);break;case"pearl":{let n=[659,784,880,988,1175,1319][(t-1)%6];this.note(n,.32,.17),this.note(2*n,.18,.036);break}case"tick":this.note(554,.25,.18,"triangle");break;case"go":this.note(1108,.76,.17),this.note(1661,.61,.084);break;case"perfect":case"perfectDrift":this.note(220,.58,.13,"triangle",0,880),[659,988,1319,1568].forEach((n,s)=>this.note(n,.54,.13,"sine",s*.048));break;case"timeout":[494,392,294,220].forEach((n,s)=>this.note(n,.75,.16,"sine",s*.14));break;case"urgent":this.note(440,.14,.1,"triangle",0,330);break;case"ring":case"drift":case"boost":case"shield":{let n=e==="boost";this.note(138,n?1.31:.59,.17,"triangle",0,n?830:392),[440,659,880,n?1320:990].forEach((s,r)=>this.note(s,.39,.077,"sine",r*.058));break}case"hit":this.note(137,.47,.26,"sawtooth",0,38),this.note(68,.62,.31,"sine",.035,32);break;case"empty":this.note(244,.23,.09,"sine",0,160);break;case"ready":this.note(988,.37,.126),this.note(1319,.49,.13,"sine",.097);break;case"finish":[392,493.88,587.3,784,987.77,1174.6,1568].forEach((n,s)=>this.note(n,.96,.17,"sine",s*.119));break;case"piano":{let n=[[523.25,659.25,783.99,1046.5,987.77,783.99],[587.33,739.99,880,1174.66,987.77,880],[440,523.25,659.25,880,783.99,659.25]],s=n[Math.abs(t)%n.length];s.forEach((r,o)=>{this.note(r,.85,.13,"triangle",o*.16,0,.015),this.note(r*2,.45,.035,"sine",o*.16,0,.01)}),this.note(s[0]/2,1.4,.1,"sine",0,0,.04);break}case"harp":{let n=[[392,493.88,587.33,783.99,987.77,1174.66,1567.98],[329.63,440,523.25,659.25,880,1046.5,1318.51],[349.23,440,587.33,698.46,880,1174.66,1396.91]];n[Math.abs(t)%n.length].forEach((s,r)=>this.note(s,.95,.1,"sine",r*.075,0,.008));break}case"splash":[520,690,880,1160].forEach((n,s)=>this.note(n,.24,.095,"sine",s*.055,n*1.24,.008));break;case"chest":case"goal":[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>this.note(n,.56,.13,"triangle",s*.07));break;case"snap":this.note(1320,.07,.11,"triangle",0,420,.004),this.note(880,.09,.07,"sine",.045,1120,.005);break;case"launch":case"cww":this.note(165,1.35,.22,"sawtooth",0,988,.01),[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((n,s)=>this.note(n,.65,.13,"triangle",s*.042));break;case"double":case"pad":this.note(220,.52,.16,"triangle",0,784,.008),[587.33,880,1174.66].forEach((n,s)=>this.note(n,.36,.11,"sine",s*.045));break;case"jump":this.note(280,.48,.17,"sine",0,1180,.008),this.note(560,.38,.09,"triangle",.06,1480,.01);break;case"vortex":this.note(210,.55,.2,"sawtooth",0,72,.015),this.note(140,.6,.18,"sine",.04,58,.02);break;case"overtake":[659.25,880,1318.51].forEach((n,s)=>this.note(n,.32,.11,"triangle",s*.055));break;case"nitroReady":this.note(880,.24,.12,"triangle"),this.note(1318.51,.36,.13,"sine",.07);break}}update(e,t,n){if(!this.ac||!this.on)return;let s=this.ac.currentTime;if(this.rush.gain.setTargetAtTime(e?.089+t*.0024:0,s,.22),this.low.frequency.setTargetAtTime(245+t*t*.85,s,.21),!e||s<this.next)return;this.next=Math.max(this.next,s-.03)+.219;let r=this.beat++,o=Math.floor(r/16)%4,a=r%16,c=[[146.83,220,293.66,329.63,440,587.33],[116.54,174.61,293.66,349.23,440,523.25],[130.81,196,261.63,329.63,392,523.25],[98,146.83,246.94,293.66,392,493.88]][(o+n)%4];a%4===0&&this.note(109,.23,n===1?.06:.14,"sine",0,43),(a===0||a===10)&&(this.note(c[0]/2,2.5,.14,"triangle",0,0,.15),[1,2,3].forEach((u,f)=>this.note(c[u],2.2,.029,"sine",f*.11,0,.29)));let h=[2,-1,3,4,1,-1,3,-1,4,5,-1,3,1,2,4,-1][a];h>0&&this.note(c[h]*(n===1?2:1),.78,.053,"sine",0,0,.027)}};var ya=i=>document.getElementById(i),Ex=[["presets","\u9884\u8BBE","closer"],["face","\u8138\u578B","closer"],["features","\u4E94\u5B98","closer"],["hair","\u53D1\u578B","bust"],["body","\u8EAB\u5F62","figure"],["wear","\u7A7F\u642D","bust"]];function Pn(i,e,t,n){let s=document.createElement(e);return s.className=t,n!=null&&(s.textContent=n),i.append(s),s}var Ou=(i,e)=>Object.keys(i).every(t=>i[t]===e[t]);function Rx({inspect:i,preview:e}){let t=ya("lookPanel"),n=ya("undoLook"),s=ya("resetLook"),r={},o=[],a,l,c,h=null,u="eyes",f=y=>{a=y;for(let _ in r)r[_].setAttribute("aria-pressed",_===y);ya("clothing").hidden=y!=="wear",t.hidden=y==="wear",i(Ex.find(_=>_[0]===y)[2]),S()};for(let[y,_]of Ex){let w=r[y]=Pn(ya("lookTabs"),"button","",_);w.id="edit-"+y,w.onclick=()=>f(y)}function d(){e(l),n.disabled=o.length===0,s.disabled=Ou(l,c)}function m(y,_=null){let w={...l,...y};Ou(w,l)||((!_||_!==h)&&(o.push(l),o.length>48&&o.shift()),h=_,l=w,d(),_||S())}n.onclick=()=>{o.length&&(l=o.pop(),d(),S())},s.onclick=()=>m(c);function x(y,_){let w=Pn(t,"div","group-title");Pn(w,"h3","",y),_&&Pn(w,"small","",_)}function g(y,_,w="traitNames",E=0){let M=Pn(t,"div","studioRow "+w);M.style.setProperty("--count",_.length),_.forEach((T,v)=>{let b=v+E,A=Array.isArray(T)?T[0]:T,L=y==="preset"?Ou($i[v].look,l):l[y]===b,B=Pn(M,"button","");if(B.id=y+"-"+b,B.title=A,B.setAttribute("aria-label",A),B.setAttribute("aria-pressed",L),w==="palette"){let D=Pn(B,"i","tone");v?D.style.background=T[1]:B.classList.add("natural")}else{if(w==="cards"||w==="portraits"){let D=Pn(B,"i","headshot");D.style.backgroundPosition=v%3*50+"% "+(v>2?"100%":"0%"),D.setAttribute("aria-hidden","true")}Pn(B,"span","",A)}B.onclick=()=>m(y==="preset"?$i[v].look:{[y]:b})})}function p(...y){let _=Pn(t,"div","scales");for(let w of y){let E=Pn(_,"label","");Pn(E,"span","",bu[w]);let M=Pn(E,"input","");M.type="range",M.id="adjust-"+w,M.min=-100,M.max=100,M.step=1,M.value=l[w],M.setAttribute("aria-label",bu[w]);let T=Pn(E,"output","");T.htmlFor=M.id;let v=()=>{T.textContent=(l[w]>0?"+":"")+l[w],M.style.setProperty("--fill",(l[w]+100)/2+"%")};v(),M.oninput=()=>{m({[w]:M.valueAsNumber},M),v()},M.onchange=M.onblur=()=>{h=null}}}function S(){if(h=null,t.replaceChildren(),ya("lookShelf").scrollTop=0,a==="presets"){let y=$i.find(_=>Ou(_.look,l));x("\u9009\u62E9\u9020\u578B",y?"\u5F53\u524D \xB7 "+y.name:"\u5F53\u524D \xB7 \u81EA\u5B9A\u4E49"),g("preset",$i.map(_=>_.name),"cards")}else if(a==="face")x("\u8138\u578B\u8F6E\u5ED3",Bl[l.face]),g("face",Bl,"portraits"),p("width","chin");else if(a==="features"){let y=Pn(t,"div","featureTabs");for(let[_,w]of[["eyes","\u773C\u775B"],["brows","\u7709\u6BDB"],["lips","\u9F3B\u5507"]]){let E=Pn(y,"button","",w);E.id="tune-"+_,E.setAttribute("aria-pressed",_===u),E.onclick=()=>{u=_,S()}}u==="eyes"?(x("\u773C\u5986\u4E0E\u8679\u819C"),g("eyeStyle",["\u968F\u8138\u578B",..._p]),x("\u77B3\u8272",ha[l.irisColor][0]),g("irisColor",ha,"palette"),p("eyes","gap","tilt")):u==="brows"?(x("\u7709\u5F62"),g("browStyle",["\u968F\u8138\u578B",...vp]),p("brows")):(x("\u9F3B\u5B50\u4E0E\u5634\u5507"),p("nose","mouth","smile"))}else a==="hair"?(x("\u53D1\u578B",vu[l.hair]),g("hair",vu,"portraits"),x("\u53D1\u8272",ca[l.hairColor][0]),g("hairColor",ca,"palette"),p("length")):a==="body"&&(x("\u8EAB\u5F62\u6BD4\u4F8B","\u4EC5\u6539\u53D8\u5916\u89C2"),p("shoulder","waist","tail","fin"))}return{open(y,_,w,E){c=l={...Es(y),top:_,suit:w},o.length=0,u="eyes",d(),f(E)},get look(){return Es(l)},get wearing(){return a==="wear"},clothing(y,_){m({top:y,suit:_})}}}var He=i=>document.getElementById(i),Ze=(i,e)=>{let t=He(i);t.textContent!==String(e)&&(t.textContent=e)},zp=matchMedia("(pointer:coarse)").matches,ir=(i,e)=>{try{return localStorage.setItem("tiderush.1."+i,JSON.stringify(e)),!0}catch{return!1}},sr=(i,e=null)=>{try{return JSON.parse(localStorage.getItem("tiderush.1."+i))??e}catch{return e}};function io(i,e=Gn){let t=sr(i);return!Number.isFinite(t?.time)||t.time<=0||!Array.isArray(t.samples)||t.samples.length!==1+e/3||!t.samples.every((n,s)=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&(s===0?n[0]===0:n[0]>t.samples[s-1][0]))?null:t}var Lx=Tn(),Wu=wg(Lx,!0),Kl={bay:aa,jellybay:Nl,trench:Ul,temple:Fl,daily:Wu,classic:gu,challenge:Sg},Zl=[aa,Nl,Wu,Ul,Fl];function l2(){let i=io("dailyBestGP",Wu.length);return i&&i.day===Lx?i:null}var Dx={bay:io("best_bay",aa.length),jellybay:io("best_jellybay",Nl.length),trench:io("best_trench",Ul.length),temple:io("best_temple",Fl.length),daily:l2(),classic:io("best",Gn),challenge:io("timedBest",Gn)},Qs=sr("farthest",0);(!Number.isInteger(Qs)||Qs<0||Qs>=Gn)&&(Qs=0);var wn,so,er=Ng(sr("look")),ri=sr("suit",0);(!Number.isInteger(ri)||!Qi[ri])&&(ri=0);var _i=sr("top",0);(!Number.isInteger(_i)||!Zr[_i])&&(_i=0);var tr=ri,nr=_i,Nx="bust",ro=sr("echo",!0),sn=new Fu(sr("sound",!0)),_a=new Set,Ye="home",Xp="live",$l="home",va="home",vt=null,Cx=!1,is=0,ec=0,Jl=0,ku=0,Vu=0,Xu=0,qu=0,Ni=null,ba=!1,Di=null,zu=0,Hu=0,Yl=0,ce,Vp=0,ns=0;function Ux(){let i=ce.course.timed&&!ce.course.daily&&!wn&&Qs>0;He("record").style.display=wn||i?"flex":"none",Ze("bestKind",i?"\u6700\u8FDC\u8DDD\u79BB":ce.course.daily?"\u4ECA\u65E5\u6700\u4F73":"\u8D5B\u9053\u6700\u4F73"),Ze("bestLabel",i?Qs+" m":wn?As(wn.time)+(wn.grade?" \xB7 "+wn.grade+"\u7EA7":""):"")}function c2(){if(!Wt)return;let i=Wt.getLife();Ze("menuStamina",i.stamina+"/"+100),Ze("menuScore",i.score);let e=He("menuBuff");e.hidden=!i.buff,i.buff&&(e.textContent="\u{1F37D} \u7F8E\u98DF\u52A0\u6210\u751F\u6548\u4E2D\uFF1A"+$r[i.buff]);for(let t of Zl){let n=He(t.id);if(!n)continue;let s=Wt.isZoneUnlocked(t.id);n.classList.toggle("locked",!s);let r=n.querySelector("small");r&&r.dataset.sub&&(r.textContent=s?r.dataset.sub:"\u{1F512} \u9700 "+Wt.zoneRequirement(t.id)+" \u79EF\u5206")}}function rr(i,e=!0){let t=i.timed,n=!!i.daily,s=i.id||(n?"daily":t?"challenge":"bay");ce=new du(f2,i),so=s,wn=Dx[so],document.body.dataset.course=n?"daily":t?"challenge":s;for(let o of["bay","jellybay","trench","temple","daily"])He(o)?.setAttribute("aria-pressed",String(s===o));let r=!Wt||Wt.isZoneUnlocked(s);if(Ze("route",r?n?"\u4ECA\u65E5 "+i.day.slice(5)+" \xB7 3,000 m \u9650\u65F6\u6392\u4F4D \xB7 \u7B2C1\u540D\u8D60 48 \u73CD\u73E0 6 \u5F69\u8D1D":i.subtitle||(t?"\u8D77\u6B65 "+Ud+" \u79D2 \xB7 \u7A7F\u73AF\u7EED\u65F6":"\u73CA\u745A\u56DE\u5ECA \xB7 1,800 m"):"\u{1F512} \u9700\u8981 "+Wt.zoneRequirement(s)+" \u6F6E\u6C50\u79EF\u5206\u89E3\u9501\uFF08\u5B8C\u8D5B\u5373\u53EF\u7D2F\u79EF\u79EF\u5206\uFF09"),Ze("rules",n?"\u6BCF\u65E5\u6839\u636E\u65E5\u671F\u751F\u6210\u5168\u65B0 3,000 \u7C73\u7ACB\u4F53\u8D5B\u9053\uFF0C4 \u4EBA\u540C\u573A\u7ADE\u901F\u5E76\u542F\u7528\u5012\u8BA1\u65F6\u7EED\u65F6\u3002\u8D77\u6B65\u6309\u7A7A\u683C\u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF0C\u5C0F\u55B7\u671F\u95F4\u653E\u6C2E\u6C14\u89E6\u53D1 CWW \u8D85\u55B7\u3002":"4 \u4F4D\u4EBA\u9C7C\u540C\u573A\u7ADE\u901F\uFF0C\u5168\u7A0B 2,400\u20133,600 \u7C73\u3002\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u53EF\u98DE\u8DC3\u9AD8\u7A7A\u8FD1\u9053\uFF0C\u53CC\u69FD\u6C2E\u6C14\u914D\u5C0F\u55B7\u89E6\u53D1 CWW \u8D85\u55B7\uFF0C\u51B2\u523A\u53EF\u51FB\u788E\u6D77\u80C6\u4E0E\u6F29\u6DA1\u3002"),Ux(),e&&(ir("track",s),["#bay","#trench","#temple","#daily","#challenge","#classic"].includes(location.hash)))try{history.replaceState(null,"","#"+s)}catch{}}function Fx(){let i=location.hash.slice(1);if(Kl[i])return Kl[i];let e=sr("track");return Kl[e]&&(!Wt||Wt.isZoneUnlocked(e))?Kl[e]:aa}window.addEventListener("hashchange",()=>{Ye==="home"&&location.hash==="#haven"?oo():Ye==="home"&&location.hash==="#studio"?sc():Ye==="home"&&rr(Fx(),!1)});var tc=He("spray"),Jt=tc.getContext("2d");function Ox(){clearTimeout(Hu),Hu=0,He("warning").hidden=!0}function ss(i){let e=He("warning");e.hidden=!1,e.textContent=i,clearTimeout(Hu),Hu=setTimeout(()=>{e.hidden=!0},Ye==="haven"?1900:5e3)}var Wt=yx({exit:()=>mn("home"),go:nc,closet:sc,clearWarning:Ox,tip:ss,ui:(i,e)=>sn.event(i,e)});function oo(i=""){if(Yu()){mn("haven");try{Wt.enter(vt,ri,_i,er),i==="kitchen"&&Wt.openKitchenModal()}catch(e){console.error(e),mn("home"),ss("\u65E0\u6CD5\u6253\u5F00\u5BB6\u56ED\uFF0C\u8BF7\u5237\u65B0\u518D\u8BD5\u3002")}}}var qp=!1;He("homeEntry").disabled=He("start").disabled=He("closet").disabled=!0;zg(i=>Ze("loadLabel",i>=100?"\u51C6\u5907\u4E2D\u2026":"\u52A0\u8F7D "+i+"%")).then(()=>{Ze("loadLabel","\u5F00\u59CB\u7ADE\u901F"),qp=!0,He("homeEntry").disabled=He("start").disabled=He("closet").disabled=!1,Yu()&&location.hash==="#haven"?oo():location.hash==="#studio"&&sc()}).catch(i=>{console.error(i),ss("\u672A\u80FD\u52A0\u8F7D\u4EBA\u9C7C\u6A21\u578B\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"),Ze("loadLabel","\u91CD\u65B0\u52A0\u8F7D"),He("start").disabled=!1});function Yu(){if(!qp)return!1;if(vt)return!0;if(!Cx)try{let i=He("ocean");return vt=new Uu(i),vt.dress(ri,_i,er),vt.render(ce,0,"home",null,0),i.addEventListener("webglcontextlost",e=>{e.preventDefault(),ic(),ss("\u56FE\u5F62\u6E32\u67D3\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002")}),!0}catch(i){console.error(i),Cx=!0,vt=null}return ss("\u9700\u8981 WebGL 2\u3002\u8BF7\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Chrome \u6216 Safari \u6253\u5F00\u3002"),!1}function Bx(){Wt.bounds(),tc.width=innerWidth,tc.height=innerHeight,vt&&(vt.resize(),(Ye==="pause"||Ye==="help"&&va==="pause"||Ye==="over")&&vt.render(ce,0,Ye==="over"?Ye:Xp,null,is))}function kx(){_a.clear(),Xu=qu=0,Di=Ni=null,ba=!1,He("stick").style.display="none",He("slideBtn").style.background=""}function mn(i){let e=Ye==="count"&&i==="live";Ye!==i&&Ox(),Ye=i,document.body.dataset.view=i,zu=0,document.body.dataset.under=i==="help"?va:"",document.activeElement?.blur(),e||kx(),i!=="live"&&i!=="home"&&Jt.clearRect(0,0,tc.width,tc.height),He("flash").style.opacity=0,i==="home"&&(Ux(),Wt.money(),c2()),i==="over"&&zx(),(i==="pause"||i==="help")&&sn.update(!1,0,0)}function zx(){Ze("echo",ro?"\u6700\u4F73\u5E7B\u5F71\u3000\u5F00":"\u6700\u4F73\u5E7B\u5F71\u3000\u5173"),He("echo").setAttribute("aria-pressed",String(ro))}function Dt(i,e,t=!0){He(i).addEventListener("click",()=>{t&&(sn.unlock(),sn.event("ui")),e()})}function nc(){if(!Yu())return;let i=ce.course.id;if(i&&!Wt.isZoneUnlocked(i)){ss("\u8BE5\u6D77\u57DF\u9700 "+Wt.zoneRequirement(i)+" \u6F6E\u6C50\u79EF\u5206\u89E3\u9501\uFF0C\u5148\u6311\u6218\u5DF2\u5F00\u653E\u6D77\u57DF\u79EF\u7D2F\u79EF\u5206\u5427\uFF01");return}let e=Wt.startRaceCheck();if(!e.ok){ss("\u4F53\u529B\u4E0D\u8DB3\uFF08\u9700\u8981 "+20+" \u4F53\u529B\uFF09\xB7 \u524D\u5F80\u9910\u5385\u9886\u514D\u8D39\u996D\u56E2\u6216\u8FDB\u53A8\u623F\u505A\u83DC\u5427\uFF01"),oo("kitchen");return}ce.reset(),e.buff&&ce.applyBuff(e.buff),Vp=ns=0,vt.reset(),vt.phase=0,vt.dress(ri,_i,er),is=3,ku=0,Vu=0,mn("count"),ec=performance.now(),Ze("bonus",""),Ze("delta",""),He("bonus").className="",Wp(),Yp()}function ic(){Ye!=="live"&&Ye!=="count"||(Xp=Ye,Ze("pauseInfo",pu[ce.section]+" \xB7 "+Math.floor(ce.d)+" m \xB7 "+(ce.course.timed?"\u5269\u4F59 "+ce.remaining.toFixed(1)+" \u79D2":As(ce.time))),mn("pause"))}function Hp(){mn(Xp),ec=performance.now(),Ye==="live"?(Ze("countdown",""),Ze("bonus",""),He("bonus").className="",He("countdown").className=""):(Vu=-1,Yp())}function h2(i){tr=i.suit,nr=i.top,vt.dress(tr,nr,i);for(let[e,t]of[["skins",tr],["tops",nr]])for(let[n,s]of[...He(e).children].entries())s.setAttribute("aria-pressed",String(n===t));Ze("pieceInfo",Zr[nr].desc),Ze("finInfo",Qi[tr].desc)}var ju=Rx({inspect:Ku,preview:h2}),Ql=["closer","bust","figure","whole"];function Ku(i){Nx=i,vt.fitting=i!=="whole",vt.angle=i;for(let e of Ql)He(e).setAttribute("aria-pressed",String(e===i))}for(let i of Ql)Dt(i,()=>Ku(i));function Gp(i,e){i?nr=(e+Zr.length)%Zr.length:tr=(e+Qi.length)%Qi.length,ju.clothing(nr,tr),Ku(i?"bust":"whole")}function Vx(i,e,t){i.forEach((n,s)=>{let r=document.createElement("button");r.className="outfit",r.id=(t?"top":"suit")+s,r.style.setProperty("--light",n.light),r.innerHTML='<span class="sample" aria-hidden="true"></span><strong>'+n.name+'</strong><i><svg><use href="#check"/></svg></i>',He(e).append(r),Dt(r.id,()=>Gp(t,s))})}Vx(Zr,"tops",!0);Vx(Qi,"skins",!1);function sc(){Yu()&&($l=Ye,mn("style"),vt.spin=vt.fitTurn=0,vt.reset(),ju.open(er,_i,ri,$l==="home"?"presets":"wear"))}function Gu(i){let e=!1;if(i){ri=tr,_i=nr,er=ju.look;let t=ir("top",_i),n=ir("suit",ri);e=!ir("look",{...er,version:2})||!t||!n}vt.dress(ri,_i,er),mn($l),i&&Wt.trackGoal({looksSaved:1}),$l==="haven"&&Wt.returnDressed(ri,_i,er),e&&ss("\u5DF2\u7A7F\u6234\u3002\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u642D\u914D\uFF0C\u5173\u95ED\u9875\u9762\u540E\u4F1A\u91CD\u7F6E\u3002"),$l==="over"&&vt.render(ce,0,"over",null,0)}function Hx(){va=Ye,mn("help")}function Gx(){let i=He("volume");i.querySelector("use").setAttribute("href",sn.on?"#soundOn":"#soundOff"),i.title=sn.on?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3",i.setAttribute("aria-label",i.title)}function Wx(){sn.toggle(),ir("sound",sn.on),Gx(),sn.event("ui")}async function u2(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{ss("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u4F7F\u7528\u7A97\u53E3\u6A21\u5F0F\u3002")}}document.fullscreenEnabled||(He("full").style.display="none");document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement,e=He("full");e.querySelector("use").setAttribute("href",i?"#compress":"#expand"),e.title=i?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",e.setAttribute("aria-label",e.title)});Dt("homeEntry",oo);Dt("pauseBay",oo);Dt("bringHome",oo);Dt("volume",Wx,!1);Dt("full",u2,!1);Dt("menuEat",()=>oo("kitchen"));Dt("bay",()=>rr(aa));Dt("jellybay",()=>rr(Nl));Dt("trench",()=>rr(Ul));Dt("temple",()=>rr(Fl));Dt("daily",()=>rr(Wu));Dt("start",()=>qp?nc():location.reload());Dt("pause",ic);Dt("resume",Hp);Dt("redo",nc);Dt("retry",nc);Dt("quit",()=>mn("home"));Dt("returnHome",()=>mn("home"));Dt("guide",Hx);Dt("helpPause",Hx);Dt("ok",()=>mn(va));Dt("closet",sc);Dt("change",sc);Dt("backStyle",()=>Gu(!1));Dt("choose",()=>Gu(!0));Dt("echo",()=>{ro=!ro,ir("echo",ro),zx()});function Xx(){if(Ye==="count"&&is<=.45){sn.unlock(),ce.launch();return}Ye==="live"&&(sn.unlock(),ce.time<=.48&&!ce.launched?ce.launch():ce.boost())}He("charge").addEventListener("pointerdown",i=>{i.button===0&&Xx()});He("charge").addEventListener("click",i=>{i.detail===0&&Xx()});function hn(i,e="#fff5b0"){let t=He("bonus");t.className="",t.offsetWidth,t.style.color=e,t.textContent=i,t.className="pop"}function Ix(){let{timed:i,daily:e,gates:t,pearls:n,name:s,stars:r}=ce.course,o=ce.length,a=Math.floor(ce.d),l=e?"\u6BCF\u65E5\u6D77\u6F6E "+ce.course.day.slice(5):s||(i?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6");Ze("raceTitle",l+" \xB7 "+o.toLocaleString()+" m");let c=ce.rivals.length?ce.rank:0,h=ce.expired?[0,0]:Qu(i,e,c,r||2),u=Tg(ce);Ze("loot","\u73CD\u73E0 +"+(ce.count+h[0])+"\u3000\u5F69\u8D1D +"+(ce.shells+h[1])),Ze("sumPearl",ce.count+"/"+n),Ze("sumRings",ce.rings+"/"+t.length),Ze("sumCww",ce.cwwCount+"\u6B21"),Ze("sumHits",ce.hits);let f=He("podiumBadge");f.hidden=!c,c&&(f.innerHTML='<span class="pRank">\u7B2C '+ce.rank+' \u540D</span><span class="pGrade g'+u+'">'+u+" \u7EA7\u8BC4\u4EF7</span>");let d=He("standings");if(d.hidden=!c,c){let g=[{name:"\u4F60",d:ce.d,time:ce.time,done:!ce.expired,me:!0},...ce.rivals.map(p=>({name:p.name,d:p.d,time:p.done?p.finishTime:ce.time+(o-p.d)/Math.max(15,p.speed),done:p.done,me:!1}))].sort((p,S)=>S.d!==p.d?S.d-p.d:p.time-S.time);d.innerHTML=g.map((p,S)=>'<div class="stRow'+(p.me?" me":"")+'"><b>#'+(S+1)+"</b><span>"+p.name+"</span><em>"+(p.done||p.d>=o-1?As(p.time):Math.floor(p.d)+" m")+"</em></div>").join("")}let m=!1,x=[];if(ce.expired){let g=!e&&a>Qs&&!wn;g&&(Qs=a,m=!ir("farthest",a)),Ze("complete","\u65F6\u95F4\u5230"),g&&Ze("raceTitle",l+" \xB7 \u65B0\u7684\u6700\u8FDC\u8DDD\u79BB"),Ze("total",a+" m"),Ze("improve","\u8DDD\u7EC8\u70B9\u8FD8\u5DEE "+(o-a)+" \u7C73 \xB7 \u7528\u65F6 "+As(ce.time)),Ze("recap",ce.rings<a/90?"\u8DDF\u7D27\u73CD\u73E0\uFF0C\u5148\u7784\u51C6\u5916\u73AF\u7EED\u65F6":ce.cwwCount===0?"\u7529\u5C3E\u6216\u538B\u8FC7\u52A0\u901F\u5E26\u540E\u7ACB\u523B\u6309 Space \u89E6\u53D1 CWW \u8D85\u55B7\uFF01":"\u6EE1\u6C2E\u6C14\u65F6\u51B2\u523A\uFF0C\u53EF\u649E\u788E\u6D77\u80C6\u4E0E\u6697\u6D41\u6F29\u6DA1")}else{let g=wn,p=!g||ce.time<g.time,S=!0,y=so==="daily"?"dailyBestGP":so==="classic"?"best":so==="challenge"?"timedBest":"best_"+so;p&&(wn=Dx[so]=e?{day:ce.course.day,time:ce.time,samples:ce.samples,grade:u}:{time:ce.time,samples:ce.samples,grade:u},S=ir(y,wn)),x=Wt.trackGoal({finishes:1,dailyFinishes:e?1:0,bestPerfect:ce.perfect,cleanFinishes:ce.hits===0?1:0,bestPerfectDrifts:ce.perfectDrifts},!0),Ze("complete",c===1?"\u593A\u51A0\u51B2\u7EBF\uFF01":p?g?e?"\u5237\u65B0\u4ECA\u65E5\u6700\u4F73":"\u5237\u65B0\u8D5B\u9053\u7EAA\u5F55":"\u9996\u6B21\u5B8C\u8D5B":"\u62B5\u8FBE\u7EC8\u70B9"),Ze("total",As(ce.time)),Ze("improve",S?g?p?"\u6BD4\u4E0A\u6B21\u7EAA\u5F55\u5FEB "+(g.time-ce.time).toFixed(2)+" \u79D2":(e?"\u4ECA\u65E5\u6700\u4F73\u3000":"\u8D5B\u9053\u6700\u4F73\u3000")+As(wn.time)+"\u3000+"+(ce.time-wn.time).toFixed(2)+" \u79D2":"\u5DF2\u8BB0\u5F55\u8D5B\u9053\u6700\u4F73\u5E7B\u5F71\uFF0C\u4E0B\u6B21\u53EF\u6311\u6218\u81EA\u5DF1":"\u672C\u6B21\u8BB0\u5F55\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559");let _=ce.pearlMult>1?Math.round(ce.count*(ce.pearlMult-1)):0,w=Wt.finishRaceLoot(r||2,ce.rank,u,ce.cwwCount,_),E=Object.entries(w.loot).map(([T,v])=>(Jr.find(b=>b.id===T)?.icon||"")+"\xD7"+v).join(" "),M=w.newlyUnlocked.map(T=>Kl[T]?.name||T);Ze("loot","\u73CD\u73E0 +"+(ce.count+h[0]+_)+" \xB7 \u5F69\u8D1D +"+(ce.shells+h[1])+" \xB7 \u79EF\u5206 +"+w.pts),Ze("recap",M.length?"\u{1F389} \u89E3\u9501\u65B0\u6D77\u57DF\u300C"+M.join("\u3001")+"\u300D! \u6389\u843D\u98DF\u6750\uFF1A"+E:x.length?"\u8FBE\u6210\u76EE\u6807\u300C"+x[0].title+"\u300D\xB7 \u98DF\u6750 "+E:"\u83B7\u5F97\u98DF\u6750\uFF1A"+E+" \xB7 \u5B8C\u7F8E\u7A7F\u73AF "+ce.perfect)}He("echo").hidden=!wn,mn("over"),x.length&&sn.event("goal"),m&&ss("\u6700\u8FDC\u8DDD\u79BB\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559")}function f2(i,e){let t=ce.course.timed,n=ce.rivals.length?ce.rank:0;switch(sn.event(i==="drift"&&ce.gold?"perfectDrift":i,ce.combo),Wt.reward(i,t,!!ce.course.daily,n,ce.course.stars||2),e&&vt.fx.burst(e,i==="perfect"||i==="cww"||i==="jump"),i){case"shell":sn.event("ready"),hn("\u5F69\u8D1D +1\u3000\u5DF2\u5B58\u5165\u5BB6\u56ED","#ffcada");break;case"hit":hn("\u649E\u5230\u6D77\u80C6\u3000\u51CF\u901F","#ffb8ac");break;case"vortex":hn("\u5377\u5165\u6697\u6D41\u6F29\u6DA1\u3000\u6309\u6C2E\u6C14\u53EF\u51B2\u7834","#d5b3ff");break;case"shield":hn("\u6C2E\u6C14\u7834\u969C\uFF01","#ffe680");break;case"miss":hn("\u9519\u8FC7\u5149\u73AF","#ffc0ad");break;case"pad":hn("\u6D0B\u6D41\u52A0\u901F\u5E26\uFF01","#7ef7ff"),ns=ce.time+.5;break;case"jump":hn("\u6C34\u6BCD\u5F39\u8DF3 \xB7 \u9AD8\u7A7A\u8FD1\u9053\uFF01","#ffb8f2"),ns=ce.time+.7;break;case"launch":hn("\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01","#ffe97d"),ns=ce.time+.8;break;case"cww":hn("CWW \u6F6E\u6C50\u8D85\u55B7\uFF01","#fff08a"),ns=ce.time+.9;break;case"double":hn("\u53CC\u55B7\u52A0\u901F\uFF01","#8effea"),ns=ce.time+.6;break;case"overtake":ce.time>=ns&&hn("\u8D85\u8F66\uFF01\u5347\u81F3\u7B2C "+ce.rank+" \u540D","#9effd8");break;case"nitroReady":ce.time>=ns&&hn("\u6C2E\u6C14\u5165\u69FD \xD7"+ce.nitros,"#9efbff");break;case"perfect":case"ring":{let s=i==="perfect",r=s?Od:Fd,o=s?"\u5B8C\u7F8E\u7A7F\u73AF":ce.chain>1?"\u8FDE\u7EED\u7A7F\u73AF":"\u7A7F\u73AF\u52A0\u901F";hn(o+(ce.chain>1?" \xD7"+ce.chain:"")+(t?"\u3000+"+r+" \u79D2":""),s?"#ffe57b":"#a2fff5"),ns=ce.time+.7;break}case"timeout":Ix();break;case"drift":ce.gold?hn("\u5B8C\u7F8E\u5C0F\u55B7 \xB7 \u6309 Space \u63A5\u53CC\u55B7/CWW","#ffe57b"):hn("\u7529\u5C3E\u5C0F\u55B7","#a8fcff");break;case"ready":ce.time>=ns&&hn(zp?"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u70B9\u51FB\u51B2\u523A":"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u6309\u7A7A\u683C\u51B2\u523A");break;case"empty":hn("\u7529\u5C3E\u6216\u7A7F\u73AF\u79EF\u6512\u6C2E\u6C14","#baf6ff");break;case"boost":hn("\u6F6E\u6C50\u6C2E\u6C14\uFF01","#9efcff");break;case"section":hn("0"+(ce.section+1)+"\u3000"+pu[ce.section]);break;case"finish":Ix();break}}function Yp(){let i=Math.ceil(Math.max(is,0));if(Vu===i)return;Vu=i,sn.event(i?"tick":"go");let e=He("countdown");e.className="",e.offsetHeight,e.textContent=i||"GO!",e.className="beat"}function Wp(){let i=ce,e=i.length,t=i.d/e,n=Math.floor(i.energy),s=!!i.course.gp;Ze("index","0"+(1+i.section)),Ze("area",pu[i.section]);let r=He("rankBadge");r.hidden=!i.rivals.length,i.rivals.length&&(Ze("rankBadge","\u7B2C "+i.rank+" / "+(i.rivals.length+1)),r.dataset.rank=String(i.rank));let o=i.course.timed,a=o&&i.remaining<8;Ze("time",o?Math.max(0,Math.ceil(i.remaining*10)/10).toFixed(1)+"s":As(i.time)),He("time").classList.toggle("urgent",a);let l=Math.ceil(i.remaining);a&&l>0&&l<=5&&l!==Vp&&(sn.event("urgent"),Vp=l),Ze("km",Math.round(i.speed*3.6)),He("speed").style.width=ot(i.speed/44)*100+"%",Ze("pearls",i.count),Ze("pearlMax",i.course.pearls),Ze("shellTotal",i.shells),Ze("percent",Math.floor(100*t)+"%"),He("pointer").style.left=He("doneLine").style.width=t*100+"%";let c=s?i.nitros>=1:i.energy===100,h=s&&c&&(i.jet>0||i.miniReady>0);He("charge").classList.toggle("ready",c||i.surge>0||i.miniReady>0),He("charge").classList.toggle("cww",i.cww>0||h);let u=He("nitroPips");u.hidden=!s,s&&(u.children[0].classList.toggle("on",i.nitros>=1),u.children[1].classList.toggle("on",i.nitros>=2)),Ze("skill",i.cww>0?"CWW \u8D85\u55B7\uFF01":i.surge?"\u6C2E\u6C14\u52A0\u901F\u4E2D":h?"\u53EF\u63A5 CWW\uFF01":i.miniReady>0?"\u53CC\u55B7\u5C31\u7EEA":"\u6F6E\u6C50\u6C2E\u6C14"),Ze("energy",i.cww>0?i.cww.toFixed(1)+"s":i.surge?i.surge.toFixed(1)+"s":n+"%"),He("fill").style.width=(i.cww>0?i.cww/2.45*100:i.surge?i.surge/3.25*100:n)+"%",Ze("fireHint",i.cww>0?"\u6781\u901F\u65E0\u654C \xB7 \u51B2\u7834\u4E00\u5207\u969C\u788D":i.surge?"\u518D\u63A5\u5C0F\u55B7/\u52A0\u901F\u5E26\u89E6\u53D1 CWW":h?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1 CWW \u8D85\u55B7\uFF01":i.miniReady>0?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1\u53CC\u55B7\uFF01":c?zp?"\u70B9\u51FB\u91CA\u653E\u6C2E\u6C14":"\u6309\u7A7A\u683C\u91CA\u653E\u6C2E\u6C14":"\u7529\u5C3E\u6216\u538B\u52A0\u901F\u5E26\u79EF\u6512\u6C2E\u6C14");let f=i.drift>=kd,d=i.gold?"\u5B8C\u7F8E\uFF01\u677E\u5F00":f?"\u677E\u5F00\u52A0\u901F":i.drift?"\u7529\u5C3E\u84C4\u529B":i.driftCooldown?"\u7529\u5C3E\u51B7\u5374\u4E2D":"\u8F6C\u5411\u65F6\u6309\u4F4F\u7529\u5C3E";if(Ze("drift",d),Ze("slideBtn",f?"\u677E\u5F00":"\u7529\u5C3E"),He("slideBtn").classList.toggle("gold",i.gold>0),He("drift").style.color=i.gold?"#ffe480":f?"#8dffed":"#fff",He("driftGauge").hidden=!i.drift,i.drift){let g=i.drift<Dl?i.drift/Dl*65:i.gold>0?65+25*(1-i.gold/zd):100;He("needle").style.left=g+"%",He("driftGauge").classList.toggle("gold",i.gold>0),Ze("driftPrompt",i.gold?"\u677E\u5F00\uFF01\u5B8C\u7F8E\u7529\u5C3E":f?"\u677E\u5F00\u52A0\u901F":"\u91D1\u8272\u533A\u677E\u5F00")}let m=zp?"\u62D6\u52A8\u63A7\u5236\u65B9\u5411":"WASD \u6216\u65B9\u5411\u952E",x=Ye==="count"?is<=1.2?"GO \u77AC\u95F4\u6309\u7A7A\u683C\u6216 W \u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01":"\u51C6\u5907\u8D77\u8DD1 \xB7 "+ce.course.name:o?i.d<65?m+" \xB7 \u7A7F\u73AF\u7EED\u65F6\u5E76\u8D85\u8D8A\u5BF9\u624B":i.d<145?"\u538B\u8FC7\u84DD\u91D1\u52A0\u901F\u5E26\u6216\u5F39\u8DF3\u6C34\u6BCD\u62A2\u5360\u9AD8\u7A7A\u8FD1\u9053":i.d<225?"\u5C0F\u55B7\u671F\u95F4\u6309 Space \u53EF\u89E6\u53D1 CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"":i.d<65?m+" \xB7 \u7529\u5C3E\u677E\u624B\u89E6\u53D1\u5C0F\u55B7\uFF0C\u518D\u6309 Space \u53CC\u55B7":i.d<145?"\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u51B2\u523A\u8D85\u8F66":i.d<225?"\u5C0F\u55B7/\u52A0\u901F\u5E26\u4E2D\u6309 Space \u91CA\u653E CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"";if(Ze("lesson",i.drift?"":x),wn&&ro&&i.time>1){let g=xu(wn,1,i.d),p=i.time-g.time;Ze("delta",Math.abs(p)<.005?"\u4E0E\u6700\u4F73\u5E7B\u5F71\u5E76\u5217":(p>0?"\u843D\u540E ":"\u9886\u5148 ")+Math.abs(p).toFixed(2)+" s"),He("delta").style.color=p>0?"#ffe3aa":"#99ffed"}else Ze("delta",o?"\u7528\u65F6 "+As(i.time):"")}var d2={w:"KeyW",a:"KeyA",s:"KeyS",d:"KeyD"},p2=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);function qx(i){return i.code?i.code:d2[i.key?.toLowerCase()]||i.key||""}function m2(i){if(i.metaKey||i.altKey||i.ctrlKey)return;if(Ye==="haven"){Wt.keyboard(i);return}let e=qx(i);if((e==="Space"||e==="KeyW"||e==="ArrowUp")&&Ye==="count"&&is<=.45){i.preventDefault(),i.repeat||(sn.unlock(),ce.launch());return}if(e==="Space"&&Ye==="live"){i.preventDefault(),i.repeat||(sn.unlock(),ce.time<=.48&&!ce.launched?ce.launch():ce.boost());return}let t=document.activeElement;if(!(Ye==="style"&&t?.tagName==="INPUT"&&e!=="Escape"&&e!=="Enter")&&!((e==="Enter"||e==="Space")&&t?.tagName==="BUTTON"&&!(e==="Enter"&&t.closest(".tracks")))&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(e)&&i.preventDefault(),p2.has(e)&&_a.add(e),!i.repeat)){if(_a.add(e),Ye==="home"&&(e==="ArrowLeft"||e==="ArrowRight")){let n=Math.max(0,Zl.indexOf(ce.course));rr(Zl[(n+(e==="ArrowLeft"?Zl.length-1:1))%Zl.length]),document.activeElement?.blur();return}if(e==="KeyM"){Wx();return}if(e==="Escape"||e==="KeyP")Ye==="live"||Ye==="count"?ic():Ye==="pause"?Hp():Ye==="help"?mn(va):Ye==="style"?Gu(!1):Ye==="over"&&mn("home");else if(e==="Enter"||e==="Space")sn.unlock(),Ye==="home"||Ye==="over"?nc():Ye==="pause"?Hp():Ye==="help"?mn(va):Ye==="style"&&Gu(!0);else if(Ye==="style"){if(e==="KeyV"&&Ku(Ql[(Ql.indexOf(Nx)+1)%Ql.length]),!ju.wearing)return;(e==="ArrowUp"||e==="ArrowDown")&&Gp(!0,nr+(e==="ArrowUp"?-1:1)),(e==="ArrowLeft"||e==="ArrowRight")&&Gp(!1,tr+(e==="ArrowLeft"?-1:1))}}}function Yx(i){let e=ot(Math.min(innerWidth,innerHeight)*.118,42,83),{x:t,y:n,ax:s,ay:r}=Mg(Ni,i.clientX,i.clientY,e);if(Xu=s,qu=r,i.pointerType==="touch"){let o=He("stick");Object.assign(o.style,{display:"block",left:Ni.x+"px",top:Ni.y+"px"}),o.firstElementChild.style.transform="translate("+t*30+"px,"+n*30+"px)"}}window.addEventListener("pointerdown",i=>{i.target.closest("button,.outfits")||i.button!==0||(Ye==="style"&&(Di={id:i.pointerId,x:i.clientX,spin:vt.fitting?vt.fitTurn:vt.spin}),(Ye==="live"||Ye==="count")&&!Ni&&(Ni={id:i.pointerId,x:i.clientX,y:i.clientY},i.target.setPointerCapture?.(i.pointerId),Yx(i)))});window.addEventListener("pointermove",i=>{Di&&Di.id===i.pointerId&&(vt.fitting?vt.fitTurn=Di.spin+(Di.x-i.clientX)*Math.PI*2/innerWidth:vt.spin=Di.spin+(Di.x-i.clientX)*6.28/innerWidth),Ni&&Ni.id===i.pointerId&&Yx(i)});for(let i of["pointerup","pointercancel"])window.addEventListener(i,e=>{Di&&Di.id===e.pointerId&&(Di=null),Ni&&Ni.id===e.pointerId&&(Ni=null,Xu=qu=0,He("stick").style.display="none"),e.pointerId===ba&&(ba=!1,He("slideBtn").style.background="")});He("slideBtn").addEventListener("pointerdown",i=>{ba===!1&&(i.currentTarget.setPointerCapture(i.pointerId),ba=i.pointerId,He("slideBtn").style.background="#078499")});document.addEventListener("keydown",m2);document.addEventListener("keyup",i=>_a.delete(qx(i)));window.addEventListener("resize",Bx);window.addEventListener("blur",()=>{kx(),ic()});document.addEventListener("visibilitychange",()=>{document.hidden&&ic(),ec=performance.now()});var jl=(i,e)=>+(_a.has(i)||_a.has(e)),Bu=In(517),Px=Array.from({length:78},()=>[Bu(),Bu(),.41+1.51*Bu(),Bu()]);function g2(){let i=innerWidth,e=innerHeight;if(Jt.clearRect(0,0,i,e),Jt.globalCompositeOperation="lighter",Ye==="home")for(let[t,n,s,r]of Px){let o=t*i+13*Math.sin(Jl*.72+r*31),a=(n+10+1-Jl*.022*s)%1*e,l=(.52+.38*Math.sin(12*r+Jl*s))*(t<.38||t>.7?.7:.28);Jt.fillStyle="rgba(203,249,255,"+l+")",Jt.beginPath(),Jt.arc(o,a,s*1.12,0,6.29),Jt.fill(),r<.18&&(Jt.strokeStyle="rgba(255,253,197,"+l*.87+")",Jt.lineWidth=1,Jt.beginPath(),Jt.moveTo(o-3*s,a),Jt.lineTo(o+3*s,a),Jt.moveTo(o,a-4*s),Jt.lineTo(o,a+4*s),Jt.stroke())}else if(Ye==="live"){let t=vt.pow,n=ot((ce.hit-.83)/.66),s=t+.17*ot(ce.speed/19);for(let[r,o,a,l]of Px){let c=r*6.2832,h=(o+Jl*(a*.73))%1,u=Math.cos(c)*i*.59,f=Math.sin(c)*e*.67,d=.51+.63*h;Jt.lineWidth=a*1.24,Jt.strokeStyle="rgba(192,250,255,"+.53*Math.sin(h*3.1416)*s*l+")",Jt.beginPath(),Jt.moveTo(i*.5+u*d,e*.42+f*d),Jt.lineTo(i*.5+u*(d+s*.22),e*.42+f*(d+s*.22)),Jt.stroke()}He("flash").style.opacity=n||t*.69,He("flash").style.background="radial-gradient(ellipse,transparent 47%,"+(n?"#ff385fbb":Qi[ri].light+"99")+" 100%)"}}function jx(i){let e=ot((i-ec)*.001,0,.16);if(ec=i,Jl+=e,zu+=e,Ye==="count"&&(is-=e,is<=0&&(is=0,mn("live"),e=0),Wp(),Yp()),Ye==="live"){zu>1&&He("countdown").textContent&&Ze("countdown","");let t=ot(jl("KeyD","ArrowRight")-jl("KeyA","ArrowLeft")+Xu,-1,1),n=ot(jl("KeyW","ArrowUp")-jl("KeyS","ArrowDown")+qu,-1,1),s=!!ba||jl("ShiftLeft","ShiftRight");for(ku+=e;ku>=1/120&&!ce.done;)ce.tick(1/120,t,n,s),ku-=1/120;Wp(),e>.029?Yl++:Yl=Math.max(0,Yl-1),Yl>47&&vt.quality>.58&&(vt.quality*=.82,vt.resize(),Yl=0)}(Ye==="live"||Ye==="count"||Ye==="style"||Ye==="home"&&vt||Ye==="over"&&zu<1.8)&&vt.render(ce,e,Ye,ro?wn:null,is),Ye==="haven"&&Wt.frame(e),sn.update(Ye==="live",ce.speed,ce.section),(Ye==="live"||Ye==="home")&&g2(),requestAnimationFrame(jx)}rr(Fx(),!1);mn("home");Gx();Bx();requestAnimationFrame(jx);})();
