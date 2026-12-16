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
(()=>{var fm=0,xd=1,dm=2;var yd=1,pm=2,ls=3,ci=0,In=1,Xt=2,Bs=0,kr=1,$n=2,_d=3,vd=4,mm=5,sr=100,gm=101,xm=102,ym=103,_m=104,vm=200,bm=201,Mm=202,Sm=203,ah=204,lh=205,wm=206,Tm=207,Am=208,Em=209,Rm=210,Cm=211,Im=212,Pm=213,Lm=214,Lh=0,Dh=1,Nh=2,Br=3,Uh=4,Fh=5,Oh=6,kh=7,Bh=0,Dm=1,Nm=2,zs=0,Um=1,Fm=2,Om=3,km=4,Bm=5,zm=6,Vm=7,sd="attached",Hm="detached",bd=300,io=301,so=302,zh=303,Vh=304,Yl=306,es=1e3,$i=1001,Jo=1002,En=1003,Hh=1004;var ro=1005;var Rn=1006,fa=1007;var fi=1008;var Vi=1009,Md=1010,Sd=1011,da=1012,Gh=1013,ur=1014,Ai=1015,pa=1016,Wh=1017,Xh=1018,ma=1020,wd=35902,Td=35899,Ad=1021,Ed=1022,di=1023,$o=1026,ga=1027,xa=1028,qh=1029,Rd=1030,Yh=1031;var jh=1033,jl=33776,Kl=33777,Zl=33778,Jl=33779,Kh=35840,Zh=35841,Jh=35842,$h=35843,Qh=36196,eu=37492,tu=37496,nu=37808,iu=37809,su=37810,ru=37811,ou=37812,au=37813,lu=37814,cu=37815,hu=37816,uu=37817,fu=37818,du=37819,pu=37820,mu=37821,gu=36492,xu=36494,yu=36495,_u=36283,vu=36284,bu=36285,Mu=36286,Gm=2200,Wm=2201,Xm=2202,zr=2300,Vr=2301,oh=2302,Ur=2400,Fr=2401,fl=2402,Su=2500,qm=2501,Cd=0,$l=1,ya=2,Ym=3200,jm=3201;var wu=0,Km=1,Vs="",on="srgb",Cn="srgb-linear",dl="linear",Ft="srgb";var Nr=7680;var rd=519,Zm=512,Jm=513,$m=514,Id=515,Qm=516,eg=517,tg=518,ng=519,ch=35044;var Pd="300 es",Bi=2e3,pl=2001;var ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],M0=1234567,ll=Math.PI/180,Hr=180/Math.PI;function bi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Ld(i,e){return(i%e+e)%e}function Ix(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Px(i,e,t){return i!==e?(t-i)/(e-i):0}function cl(i,e,t){return(1-t)*i+t*e}function Lx(i,e,t,n){return cl(i,e,1-Math.exp(-t*n))}function Dx(i,e=1){return e-Math.abs(Ld(i,e*2)-e)}function Nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ux(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Fx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ox(i,e){return i+Math.random()*(e-i)}function kx(i){return i*(.5-Math.random())}function Bx(i){i!==void 0&&(M0=i);let e=M0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function zx(i){return i*ll}function Vx(i){return i*Hr}function Hx(i){return(i&i-1)===0&&i!==0}function Gx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wx(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xx(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ut(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var fr={DEG2RAD:ll,RAD2DEG:Hr,generateUUID:bi,clamp:pt,euclideanModulo:Ld,mapLinear:Ix,inverseLerp:Px,lerp:cl,damp:Lx,pingpong:Dx,smoothstep:Nx,smootherstep:Ux,randInt:Fx,randFloat:Ox,randFloatSpread:kx,seededRandom:Bx,degToRad:zx,radToDeg:Vx,isPowerOfTwo:Hx,ceilPowerOfTwo:Gx,floorPowerOfTwo:Wx,setQuaternionFromProperEuler:Xx,normalize:Ut,denormalize:ki},de=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-a,p=l*f+c*d+h*m+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let w=Math.sqrt(y),T=Math.atan2(w,p*v);g=Math.sin(g*T)/w,a=Math.sin(a*T)/w}let _=a*v;if(l=l*g+f*_,c=c*g+d*_,h=h*g+m*_,u=u*g+x*_,g===1-a){let w=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=w,c*=w,h*=w,u*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*u+l*d-c*f,e[t+1]=l*m+h*f+c*u-a*d,e[t+2]=c*m+h*d+a*f-l*u,e[t+3]=h*m-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(S0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(S0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ef.copy(this).projectOnVector(e),this.sub(Ef)}reflect(e){return this.sub(Ef.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ef=new U,S0=new pn,lt=class i{constructor(e,t,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],g=s[3],p=s[6],v=s[1],y=s[4],_=s[7],w=s[2],T=s[5],b=s[8];return r[0]=o*x+a*v+l*w,r[3]=o*g+a*y+l*T,r[6]=o*p+a*_+l*b,r[1]=c*x+h*v+u*w,r[4]=c*g+h*y+u*T,r[7]=c*p+h*_+u*b,r[2]=f*x+d*v+m*w,r[5]=f*g+d*y+m*T,r[8]=f*p+d*_+m*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=t*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=d*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Rf.makeScale(e,t)),this}rotate(e){return this.premultiply(Rf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Rf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Rf=new lt;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ig(){let i=Qo("canvas");return i.style.display="block",i}var w0={};function ea(i){i in w0||(w0[i]=!0,console.warn(i))}function sg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var T0=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qx(){let i={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ea("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ea("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cn]:{primaries:e,whitePoint:n,transfer:dl,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var yt=qx();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Lo,hh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lo===void 0&&(Lo=Qo("canvas")),Lo.width=e.width,Lo.height=e.height;let s=Lo.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lo}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ps(t[n]/255)*255):t[n]=Ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yx=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Cf(s[o].image)):r.push(Cf(s[o]))}else r=Cf(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jx=0,If=new U,xn=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$i,s=$i,r=Rn,o=fi,a=di,l=Vi,c=i.DEFAULT_ANISOTROPY,h=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=bi(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(If).x}get height(){return this.source.getSize(If).y}get depth(){return this.source.getSize(If).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x=e.x-Math.floor(e.x);break;case $i:e.x=e.x<0?0:1;break;case Jo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y=e.y-Math.floor(e.y);break;case $i:e.y=e.y<0?0:1;break;case Jo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=bd;xn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,_=(d+1)/2,w=(p+1)/2,T=(h+f)/4,b=(u+x)/4,A=(m+g)/4;return y>_&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=T/n,r=b/n):_>w?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=A/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=b/r,s=A/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uh=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mi=class extends uh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ml=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fh=class extends xn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(r,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ic.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ic.copy(n.boundingBox)),Ic.applyMatrix4(e.matrixWorld),this.union(Ic)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Za),Pc.subVectors(this.max,Za),Do.subVectors(e.a,Za),No.subVectors(e.b,Za),Uo.subVectors(e.c,Za),$s.subVectors(No,Do),Qs.subVectors(Uo,No),Ir.subVectors(Do,Uo);let t=[0,-$s.z,$s.y,0,-Qs.z,Qs.y,0,-Ir.z,Ir.y,$s.z,0,-$s.x,Qs.z,0,-Qs.x,Ir.z,0,-Ir.x,-$s.y,$s.x,0,-Qs.y,Qs.x,0,-Ir.y,Ir.x,0];return!Pf(t,Do,No,Uo,Pc)||(t=[1,0,0,0,1,0,0,0,1],!Pf(t,Do,No,Uo,Pc))?!1:(Lc.crossVectors($s,Qs),t=[Lc.x,Lc.y,Lc.z],Pf(t,Do,No,Uo,Pc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ws),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ws=[new U,new U,new U,new U,new U,new U,new U,new U],Ui=new U,Ic=new hi,Do=new U,No=new U,Uo=new U,$s=new U,Qs=new U,Ir=new U,Za=new U,Pc=new U,Lc=new U,Pr=new U;function Pf(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pr.fromArray(i,r);let a=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),h=n.dot(Pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Kx=new hi,Ja=new U,Lf=new U,jn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Kx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ja.subVectors(e,this.center);let t=Ja.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ja,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ja.copy(e.center).add(Lf)),this.expandByPoint(Ja.copy(e.center).sub(Lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ts=new U,Df=new U,Dc=new U,er=new U,Nf=new U,Nc=new U,Uf=new U,rr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Df.copy(e).add(t).multiplyScalar(.5),Dc.copy(t).sub(e).normalize(),er.copy(this.origin).sub(Df);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Dc),a=er.dot(this.direction),l=-er.dot(Dc),c=er.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Df).addScaledVector(Dc,f),d}intersectSphere(e,t){Ts.subVectors(e.center,this.origin);let n=Ts.dot(this.direction),s=Ts.dot(Ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,n,s,r){Nf.subVectors(t,e),Nc.subVectors(n,e),Uf.crossVectors(Nf,Nc);let o=this.direction.dot(Uf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(Nc.crossVectors(er,Nc));if(l<0)return null;let c=a*this.direction.dot(Nf.cross(er));if(c<0||l+c>o)return null;let h=-a*er.dot(Uf);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},st=class i{constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Fo.setFromMatrixColumn(e,0).length(),r=1/Fo.setFromMatrixColumn(e,1).length(),o=1/Fo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,m=c*h,x=c*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*l,d=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zx,e,Jx)}lookAt(e,t,n){let s=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),tr.crossVectors(n,ai),tr.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),tr.crossVectors(n,ai)),tr.normalize(),Uc.crossVectors(ai,tr),s[0]=tr.x,s[4]=Uc.x,s[8]=ai.x,s[1]=tr.y,s[5]=Uc.y,s[9]=ai.y,s[2]=tr.z,s[6]=Uc.z,s[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],v=n[3],y=n[7],_=n[11],w=n[15],T=s[0],b=s[4],A=s[8],S=s[12],M=s[1],C=s[5],P=s[9],I=s[13],D=s[2],O=s[6],F=s[10],H=s[14],z=s[3],J=s[7],re=s[11],le=s[15];return r[0]=o*T+a*M+l*D+c*z,r[4]=o*b+a*C+l*O+c*J,r[8]=o*A+a*P+l*F+c*re,r[12]=o*S+a*I+l*H+c*le,r[1]=h*T+u*M+f*D+d*z,r[5]=h*b+u*C+f*O+d*J,r[9]=h*A+u*P+f*F+d*re,r[13]=h*S+u*I+f*H+d*le,r[2]=m*T+x*M+g*D+p*z,r[6]=m*b+x*C+g*O+p*J,r[10]=m*A+x*P+g*F+p*re,r[14]=m*S+x*I+g*H+p*le,r[3]=v*T+y*M+_*D+w*z,r[7]=v*b+y*C+_*O+w*J,r[11]=v*A+y*P+_*F+w*re,r[15]=v*S+y*I+_*H+w*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+x*(+t*l*d-t*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+g*(+t*c*u-t*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-t*l*u+t*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],v=u*g*c-x*f*c+x*l*d-a*g*d-u*l*p+a*f*p,y=m*f*c-h*g*c-m*l*d+o*g*d+h*l*p-o*f*p,_=h*x*c-m*u*c+m*a*d-o*x*d-h*a*p+o*u*p,w=m*u*l-h*x*l-m*a*f+o*x*f+h*a*g-o*u*g,T=t*v+n*y+s*_+r*w;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/T;return e[0]=v*b,e[1]=(x*f*r-u*g*r-x*s*d+n*g*d+u*s*p-n*f*p)*b,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*b,e[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*b,e[4]=y*b,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*b,e[6]=(m*l*r-o*g*r-m*s*c+t*g*c+o*s*p-t*l*p)*b,e[7]=(o*f*r-h*l*r+h*s*c-t*f*c-o*s*d+t*l*d)*b,e[8]=_*b,e[9]=(m*u*r-h*x*r-m*n*d+t*x*d+h*n*p-t*u*p)*b,e[10]=(o*x*r-m*a*r+m*n*c-t*x*c-o*n*p+t*a*p)*b,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*d-t*a*d)*b,e[12]=w*b,e[13]=(h*x*s-m*u*s+m*n*f-t*x*f-h*n*g+t*u*g)*b,e[14]=(m*a*s-o*x*s-m*n*l+t*x*l+o*n*g-t*a*g)*b,e[15]=(o*u*s-h*a*s+h*n*l-t*u*l-o*n*f+t*a*f)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,x=o*h,g=o*u,p=a*u,v=l*c,y=l*h,_=l*u,w=n.x,T=n.y,b=n.z;return s[0]=(1-(x+p))*w,s[1]=(d+_)*w,s[2]=(m-y)*w,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(f+p))*T,s[6]=(g+v)*T,s[7]=0,s[8]=(m+y)*b,s[9]=(g-v)*b,s[10]=(1-(f+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Fo.set(s[0],s[1],s[2]).length(),o=Fo.set(s[4],s[5],s[6]).length(),a=Fo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Fi.copy(this);let c=1/r,h=1/o,u=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,t.setFromRotationMatrix(Fi),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===Bi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===pl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===Bi)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===pl)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Fo=new U,Fi=new st,Zx=new U(0,0,0),Jx=new U(1,1,1),tr=new U,Uc=new U,ai=new U,E0=new st,R0=new pn,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return E0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(E0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return R0.setFromEuler(this),this.setFromQuaternion(R0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$x=0,C0=new U,Oo=new pn,As=new st,Fc=new U,$a=new U,Qx=new U,ey=new pn,I0=new U(1,0,0),P0=new U(0,1,0),L0=new U(0,0,1),D0={type:"added"},ty={type:"removed"},ko={type:"childadded",child:null},Ff={type:"childremoved",child:null},Ot=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$x++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Kn,n=new pn,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new st},normalMatrix:{value:new lt}}),this.matrix=new st,this.matrixWorld=new st,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.multiply(Oo),this}rotateOnWorldAxis(e,t){return Oo.setFromAxisAngle(e,t),this.quaternion.premultiply(Oo),this}rotateX(e){return this.rotateOnAxis(I0,e)}rotateY(e){return this.rotateOnAxis(P0,e)}rotateZ(e){return this.rotateOnAxis(L0,e)}translateOnAxis(e,t){return C0.copy(e).applyQuaternion(this.quaternion),this.position.add(C0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(I0,e)}translateY(e){return this.translateOnAxis(P0,e)}translateZ(e){return this.translateOnAxis(L0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fc.copy(e):Fc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt($a,Fc,this.up):As.lookAt(Fc,$a,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Oo.setFromRotationMatrix(As),this.quaternion.premultiply(Oo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(D0),ko.child=e,this.dispatchEvent(ko),ko.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ty),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(D0),ko.child=e,this.dispatchEvent(ko),ko.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,Qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,ey,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ot.DEFAULT_UP=new U(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new U,Es=new U,Of=new U,Rs=new U,Bo=new U,zo=new U,N0=new U,kf=new U,Bf=new U,zf=new U,Vf=new _t,Hf=new _t,Gf=new _t,Is=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Oi.subVectors(e,t),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Oi.subVectors(s,t),Es.subVectors(n,t),Of.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(Es),l=Oi.dot(Of),c=Es.dot(Es),h=Es.dot(Of),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Vf.setScalar(0),Hf.setScalar(0),Gf.setScalar(0),Vf.fromBufferAttribute(e,t),Hf.fromBufferAttribute(e,n),Gf.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Vf,r.x),o.addScaledVector(Hf,r.y),o.addScaledVector(Gf,r.z),o}static isFrontFacing(e,t,n,s){return Oi.subVectors(n,t),Es.subVectors(e,t),Oi.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Oi.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Bo.subVectors(s,n),zo.subVectors(r,n),kf.subVectors(e,n);let l=Bo.dot(kf),c=zo.dot(kf);if(l<=0&&c<=0)return t.copy(n);Bf.subVectors(e,s);let h=Bo.dot(Bf),u=zo.dot(Bf);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Bo,o);zf.subVectors(e,r);let d=Bo.dot(zf),m=zo.dot(zf);if(m>=0&&d<=m)return t.copy(r);let x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(zo,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return N0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(N0,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Bo,o).addScaledVector(zo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Oc={h:0,s:0,l:0};function Wf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=yt.workingColorSpace){if(e=Ld(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wf(o,r,e+1/3),this.g=Wf(o,r,e),this.b=Wf(o,r,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=rg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=Zo(e.r),this.g=Zo(e.g),this.b=Zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return yt.workingToColorSpace(Un.copy(this),e),Math.round(pt(Un.r*255,0,255))*65536+Math.round(pt(Un.g*255,0,255))*256+Math.round(pt(Un.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Un.copy(this),t);let n=Un.r,s=Un.g,r=Un.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=on){yt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,s=Un.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Oc);let n=cl(nr.h,Oc.h,t),s=cl(nr.s,Oc.s,t),r=cl(nr.l,Oc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ke;ke.NAMES=rg;var ny=0,Fn=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ny++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=kr,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=lh,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nr,this.stencilZFail=Nr,this.stencilZPass=Nr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==kr&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ah&&(n.blendSrc=this.blendSrc),this.blendDst!==lh&&(n.blendDst=this.blendDst),this.blendEquation!==sr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},an=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var fn=new U,kc=new de,iy=0,mn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ch,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ch&&(e.usage=this.usage),e}};var Gr=class extends mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gl=class extends mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var nt=class extends mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},sy=0,_i=new st,Xf=new Ot,Vo=new U,li=new hi,Qa=new hi,Tn=new U,Tt=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?gl:Gr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,n){return _i.makeTranslation(e,t,n),this.applyMatrix4(_i),this}scale(e,t,n){return _i.makeScale(e,t,n),this.applyMatrix4(_i),this}lookAt(e){return Xf.lookAt(e),Xf.updateMatrix(),this.applyMatrix4(Xf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];li.setFromBufferAttribute(r),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Qa.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(li.min,Qa.min),li.expandByPoint(Tn),Tn.addVectors(li.max,Qa.max),li.expandByPoint(Tn)):(li.expandByPoint(Qa.min),li.expandByPoint(Qa.max))}li.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Tn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Tn.fromBufferAttribute(a,c),l&&(Vo.fromBufferAttribute(e,c),Tn.add(Vo)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let c=new U,h=new U,u=new U,f=new de,d=new de,m=new de,x=new U,g=new U;function p(A,S,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,S),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(C),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(C),a[A].add(x),a[S].add(x),a[M].add(x),l[A].add(g),l[S].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let A=0,S=v.length;A<S;++A){let M=v[A],C=M.start,P=M.count;for(let I=C,D=C+P;I<D;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new U,_=new U,w=new U,T=new U;function b(A){w.fromBufferAttribute(s,A),T.copy(w);let S=a[A];y.copy(S),y.sub(w.multiplyScalar(w.dot(S))).normalize(),_.crossVectors(T,S);let C=_.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,C)}for(let A=0,S=v.length;A<S;++A){let M=v[A],C=M.start,P=M.count;for(let I=C,D=C+P;I<D;I+=3)b(e.getX(I+0)),b(e.getX(I+1)),b(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new mn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},U0=new st,Lr=new rr,Bc=new jn,F0=new U,zc=new U,Vc=new U,Hc=new U,qf=new U,Gc=new U,O0=new U,Wc=new U,ft=class extends Ot{constructor(e=new Tt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Gc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(qf.fromBufferAttribute(u,e),o?Gc.addScaledVector(qf,h):Gc.addScaledVector(qf.sub(t),h))}t.add(Gc)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bc.copy(n.boundingSphere),Bc.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Bc.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Bc,F0)===null||Lr.origin.distanceToSquared(F0)>(e.far-e.near)**2))&&(U0.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(U0),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let T=a.getX(_),b=a.getX(_+1),A=a.getX(_+2);s=Xc(this,p,e,n,c,h,u,T,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=a.getX(g),y=a.getX(g+1),_=a.getX(g+2);s=Xc(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],v=Math.max(g.start,d.start),y=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let _=v,w=y;_<w;_+=3){let T=_,b=_+1,A=_+2;s=Xc(this,p,e,n,c,h,u,T,b,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let v=g,y=g+1,_=g+2;s=Xc(this,o,e,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ry(i,e,t,n,s,r,o,a){let l;if(e.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===ci,a),l===null)return null;Wc.copy(a),Wc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wc);return c<t.near||c>t.far?null:{distance:c,point:Wc.clone(),object:i}}function Xc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,zc),i.getVertexPosition(l,Vc),i.getVertexPosition(c,Hc);let h=ry(i,e,t,n,zc,Vc,Hc,O0);if(h){let u=new U;Is.getBarycoord(O0,zc,Vc,Hc,u),s&&(h.uv=Is.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Is.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Is.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};Is.getNormal(zc,Vc,Hc,f.normal),h.face=f,h.barycoord=u}return h}var ns=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function m(x,g,p,v,y,_,w,T,b,A,S){let M=_/b,C=w/A,P=_/2,I=w/2,D=T/2,O=b+1,F=A+1,H=0,z=0,J=new U;for(let re=0;re<F;re++){let le=re*C-I;for(let _e=0;_e<O;_e++){let fe=_e*M-P;J[x]=fe*v,J[g]=le*y,J[p]=D,c.push(J.x,J.y,J.z),J[x]=0,J[g]=0,J[p]=T>0?1:-1,h.push(J.x,J.y,J.z),u.push(_e/b),u.push(1-re/A),H+=1}}for(let re=0;re<A;re++)for(let le=0;le<b;le++){let _e=f+le+O*re,fe=f+le+O*(re+1),Ke=f+(le+1)+O*(re+1),Xe=f+(le+1)+O*re;l.push(_e,fe,Xe),l.push(fe,Ke,Xe),z+=6}a.addGroup(d,z,S),d+=z,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function oo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=oo(i[t]);for(let s in n)e[s]=n[s]}return e}function oy(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var og={clone:oo,merge:On},ay=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ay,this.fragmentShader=ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=oo(e.uniforms),this.uniformsGroups=oy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},xl=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new st,this.projectionMatrix=new st,this.projectionMatrixInverse=new st,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new U,k0=new de,B0=new de,dn=class extends xl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,k0,B0),t.subVectors(B0,k0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ll*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ho=-90,Go=1,dh=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ho,Go,e,t);s.layers=this.layers,this.add(s);let r=new dn(Ho,Go,e,t);r.layers=this.layers,this.add(r);let o=new dn(Ho,Go,e,t);o.layers=this.layers,this.add(o);let a=new dn(Ho,Go,e,t);a.layers=this.layers,this.add(a);let l=new dn(Ho,Go,e,t);l.layers=this.layers,this.add(l);let c=new dn(Ho,Go,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},yl=class extends xn{constructor(e=[],t=io,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ph=class extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yl(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:oo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Bs});r.uniforms.tEquirect.value=t;let o=new ft(s,r),a=t.minFilter;return t.minFilter===fi&&(t.minFilter=Rn),new dh(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},An=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},cy={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cy)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var or=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ch,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Vn=new U,ar=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyMatrix4(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.applyNormalMatrix(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vn.fromBufferAttribute(this,t),Vn.transformDirection(e),this.setXYZ(t,Vn.x,Vn.y,Vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ut(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),n=Ut(n,this.array),s=Ut(s,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Si=class extends Fn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wo,el=new U,Xo=new U,qo=new U,Yo=new de,tl=new de,ag=new st,qc=new U,nl=new U,Yc=new U,z0=new de,Yf=new de,V0=new de,zi=class extends Ot{constructor(e=new Si){if(super(),this.isSprite=!0,this.type="Sprite",Wo===void 0){Wo=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wr(t,5);Wo.setIndex([0,1,2,0,2,3]),Wo.setAttribute("position",new ar(n,3,0,!1)),Wo.setAttribute("uv",new ar(n,2,3,!1))}this.geometry=Wo,this.material=e,this.center=new de(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),ag.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-qo.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;jc(qc.set(-.5,-.5,0),qo,o,Xo,s,r),jc(nl.set(.5,-.5,0),qo,o,Xo,s,r),jc(Yc.set(.5,.5,0),qo,o,Xo,s,r),z0.set(0,0),Yf.set(1,0),V0.set(1,1);let a=e.ray.intersectTriangle(qc,nl,Yc,!1,el);if(a===null&&(jc(nl.set(-.5,.5,0),qo,o,Xo,s,r),Yf.set(0,1),a=e.ray.intersectTriangle(qc,Yc,nl,!1,el),a===null))return;let l=e.ray.origin.distanceTo(el);l<e.near||l>e.far||t.push({distance:l,point:el.clone(),uv:Is.getInterpolation(el,qc,nl,Yc,z0,Yf,V0,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function jc(i,e,t,n,s,r){Yo.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(tl.x=r*Yo.x-s*Yo.y,tl.y=s*Yo.x+r*Yo.y):tl.copy(Yo),i.copy(e),i.x+=tl.x,i.y+=tl.y,i.applyMatrix4(ag)}var H0=new U,G0=new _t,W0=new _t,hy=new U,X0=new st,Kc=new U,jf=new jn,q0=new st,Kf=new rr,Xr=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=sd,this.bindMatrix=new st,this.bindMatrixInverse=new st,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kc),this.boundingBox.expandByPoint(Kc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kc),this.boundingSphere.expandByPoint(Kc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jf.copy(this.boundingSphere),jf.applyMatrix4(s),e.ray.intersectsSphere(jf)!==!1&&(q0.copy(s).invert(),Kf.copy(e.ray).applyMatrix4(q0),!(this.boundingBox!==null&&Kf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===sd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;G0.fromBufferAttribute(s.attributes.skinIndex,e),W0.fromBufferAttribute(s.attributes.skinWeight,e),H0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=W0.getComponent(r);if(o!==0){let a=G0.getComponent(r);X0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hy.copy(H0).applyMatrix4(X0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},sa=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},qr=class extends xn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=En,h=En,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Y0=new st,uy=new st,_l=class i{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new st)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new st;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:uy;Y0.multiplyMatrices(a,t[r]),Y0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new qr(t,e,e,di,Ai);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new sa),this.bones.push(o),this.boneInverses.push(new st().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},lr=class extends mn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jo=new st,j0=new st,Zc=[],K0=new hi,fy=new st,il=new ft,sl=new jn,Ls=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fy)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jo),K0.copy(e.boundingBox).applyMatrix4(jo),this.boundingBox.union(K0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,jo),sl.copy(e.boundingSphere).applyMatrix4(jo),this.boundingSphere.union(sl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(il.geometry=this.geometry,il.material=this.material,il.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sl.copy(this.boundingSphere),sl.applyMatrix4(n),e.ray.intersectsSphere(sl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jo),j0.multiplyMatrices(n,jo),il.matrixWorld=j0,il.raycast(e,Zc);for(let o=0,a=Zc.length;o<a;o++){let l=Zc[o];l.instanceId=r,l.object=this,t.push(l)}Zc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new qr(new Float32Array(s*this.count),s,this.count,xa,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zf=new U,dy=new U,py=new lt,vi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zf.subVectors(n,t).cross(dy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Zf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||py.getNormalMatrix(e),s=this.coplanarPoint(Zf).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Dr=new jn,my=new de(.5,.5),Jc=new U,ra=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],g=r[10],p=r[11],v=r[12],y=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,p-m,w-v).normalize(),s[1].setComponents(c+o,d+h,p+m,w+v).normalize(),s[2].setComponents(c+a,d+u,p+x,w+y).normalize(),s[3].setComponents(c-a,d-u,p-x,w-y).normalize(),n)s[4].setComponents(l,f,g,_).normalize(),s[5].setComponents(c-l,d-f,p-g,w-_).normalize();else if(s[4].setComponents(c-l,d-f,p-g,w-_).normalize(),t===Bi)s[5].setComponents(c+l,d+f,p+g,w+_).normalize();else if(t===pl)s[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=my.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jc.x=s.normal.x>0?e.max.x:e.min.x,Jc.y=s.normal.y>0?e.max.y:e.min.y,Jc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Yr=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mh=new U,gh=new U,Z0=new st,rl=new rr,$c=new jn,Jf=new U,J0=new U,jr=class extends Ot{constructor(e=new Tt,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)mh.fromBufferAttribute(t,s-1),gh.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=mh.distanceTo(gh);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$c.copy(n.boundingSphere),$c.applyMatrix4(s),$c.radius+=r,e.ray.intersectsSphere($c)===!1)return;Z0.copy(s).invert(),rl.copy(e.ray).applyMatrix4(Z0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=h.getX(x),v=h.getX(x+1),y=Qc(this,e,rl,l,p,v,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Qc(this,e,rl,l,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=c){let p=Qc(this,e,rl,l,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Qc(this,e,rl,l,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(mh.fromBufferAttribute(a,s),gh.fromBufferAttribute(a,r),t.distanceSqToSegment(mh,gh,Jf,J0)>n)return;Jf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Jf);if(!(c<e.near||c>e.far))return{distance:c,point:J0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var $0=new U,Q0=new U,oa=class extends jr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$0.fromBufferAttribute(t,s),Q0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$0.distanceTo(Q0);e.setAttribute("lineDistance",new nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},vl=class extends jr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},cr=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},em=new st,od=new rr,eh=new jn,th=new U,Ds=class extends Ot{constructor(e=new Tt,t=new cr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eh.copy(n.boundingSphere),eh.applyMatrix4(s),eh.radius+=r,e.ray.intersectsSphere(eh)===!1)return;em.copy(s).invert(),od.copy(e.ray).applyMatrix4(em);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let g=c.getX(m);th.fromBufferAttribute(u,g),tm(th,g,l,s,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)th.fromBufferAttribute(u,m),tm(th,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tm(i,e,t,n,s,r,o){let a=od.distanceSqToPoint(i);if(a<t){let l=new U;od.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ns=class extends xn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bl=class extends xn{constructor(e,t,n=ur,s,r,o,a=En,l=En,c,h=$o,u=1){if(h!==$o&&h!==ga)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ml=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Kr=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(a,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Zr=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;v(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function v(){let _=new U,w=new U,T=0,b=(t-e)/n;for(let A=0;A<=r;A++){let S=[],M=A/r,C=M*(t-e)+e;for(let P=0;P<=s;P++){let I=P/s,D=I*l+a,O=Math.sin(D),F=Math.cos(D);w.x=C*O,w.y=-M*n+g,w.z=C*F,u.push(w.x,w.y,w.z),_.set(O,b,F).normalize(),f.push(_.x,_.y,_.z),d.push(I,1-M),S.push(m++)}x.push(S)}for(let A=0;A<s;A++)for(let S=0;S<r;S++){let M=x[S][A],C=x[S+1][A],P=x[S+1][A+1],I=x[S][A+1];(e>0||S!==0)&&(h.push(M,C,I),T+=3),(t>0||S!==r-1)&&(h.push(C,P,I),T+=3)}c.addGroup(p,T,0),p+=T}function y(_){let w=m,T=new de,b=new U,A=0,S=_===!0?e:t,M=_===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let P=0;P<=s;P++){let D=P/s*l+a,O=Math.cos(D),F=Math.sin(D);b.x=S*F,b.y=g*M,b.z=S*O,u.push(b.x,b.y,b.z),f.push(0,M,0),T.x=O*.5+.5,T.y=F*.5*M+.5,d.push(T.x,T.y),m++}for(let P=0;P<s;P++){let I=w+P,D=C+P;_===!0?h.push(D,D+1,I):h.push(D+1,D,I),A+=3}c.addGroup(p,A,_===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Sl=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let y=new U,_=new U,w=new U;for(let T=0;T<t.length;T+=3)d(t[T+0],y),d(t[T+1],_),d(t[T+2],w),l(y,_,w,v)}function l(v,y,_,w){let T=w+1,b=[];for(let A=0;A<=T;A++){b[A]=[];let S=v.clone().lerp(_,A/T),M=y.clone().lerp(_,A/T),C=T-A;for(let P=0;P<=C;P++)P===0&&A===T?b[A][P]=S:b[A][P]=S.clone().lerp(M,P/C)}for(let A=0;A<T;A++)for(let S=0;S<2*(T-A)-1;S++){let M=Math.floor(S/2);S%2===0?(f(b[A][M+1]),f(b[A+1][M]),f(b[A][M])):(f(b[A][M+1]),f(b[A+1][M+1]),f(b[A+1][M]))}}function c(v){let y=new U;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new U;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=g(v)/2/Math.PI+.5,w=p(v)/Math.PI+.5;o.push(_,1-w)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let y=o[v+0],_=o[v+2],w=o[v+4],T=Math.max(y,_,w),b=Math.min(y,_,w);T>.9&&b<.1&&(y<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),w<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=e[_+0],y.y=e[_+1],y.z=e[_+2]}function m(){let v=new U,y=new U,_=new U,w=new U,T=new de,b=new de,A=new de;for(let S=0,M=0;S<r.length;S+=9,M+=6){v.set(r[S+0],r[S+1],r[S+2]),y.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),T.set(o[M+0],o[M+1]),b.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),w.copy(v).add(y).add(_).divideScalar(3);let C=g(w);x(T,M+0,v,C),x(b,M+2,y,C),x(A,M+4,_,C)}}function x(v,y,_,w){w<0&&v.x===1&&(o[y]=v.x-1),_.x===0&&_.z===0&&(o[y]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new st;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(pt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},aa=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xh=class extends aa{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ud(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var nh=new U,$f=new Ud,Qf=new Ud,ed=new Ud,is=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(nh.subVectors(s[0],s[1]).add(s[0]),c=nh);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(nh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=nh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$f.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),Qf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),ed.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&($f.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Qf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ed.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($f.calc(l),Qf.calc(l),ed.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nm(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function gy(i,e){let t=1-i;return t*t*e}function xy(i,e){return 2*(1-i)*i*e}function yy(i,e){return i*i*e}function hl(i,e,t,n){return gy(i,e)+xy(i,t)+yy(i,n)}function _y(i,e){let t=1-i;return t*t*t*e}function vy(i,e){let t=1-i;return 3*t*t*i*e}function by(i,e){return 3*(1-i)*i*i*e}function My(i,e){return i*i*i*e}function ul(i,e,t,n,s){return _y(i,e)+vy(i,t)+by(i,n)+My(i,s)}var wl=class extends ui{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ul(e,s.x,r.x,o.x,a.x),ul(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yh=class extends ui{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ul(e,s.x,r.x,o.x,a.x),ul(e,s.y,r.y,o.y,a.y),ul(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tl=class extends ui{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends ui{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Al=class extends ui{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hl(e,s.x,r.x,o.x),hl(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vh=class extends ui{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(hl(e,s.x,r.x,o.x),hl(e,s.y,r.y,o.y),hl(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(nm(a,l.x,c.x,h.x,u.x),nm(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},ad=Object.freeze({__proto__:null,ArcCurve:xh,CatmullRomCurve3:is,CubicBezierCurve:wl,CubicBezierCurve3:yh,EllipseCurve:aa,LineCurve:Tl,LineCurve3:_h,QuadraticBezierCurve:Al,QuadraticBezierCurve3:vh,SplineCurve:El}),bh=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ad[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ad[s.type]().fromJSON(s))}return this}},Rl=class extends bh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tl(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Al(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new wl(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new El(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new aa(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Jr=class extends Rl{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rl().fromJSON(s))}return this}};function Sy(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=lg(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Ry(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Cl(r,o,t,a,l,c,0),o}function lg(i,e,t,n,s){let r;if(s===By(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=im(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=im(o/n|0,i[o],i[o+1],r);return r&&la(r,r.next)&&(Pl(r),r=r.next),r}function $r(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(la(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Pl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Cl(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Dy(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ty(i,n,s,r):wy(i)){e.push(l.i,i.i,c.i),Pl(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Ay($r(i),e),Cl(i,e,t,n,s,r,2)):o===2&&Ey(i,e,t,n,s,r):Cl($r(i),e,t,n,s,r,1);break}}}function wy(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&al(s,a,r,l,o,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ty(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),m=Math.min(h,u,f),x=Math.max(a,l,c),g=Math.max(h,u,f),p=ld(d,m,e,t,n),v=ld(x,g,e,t,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=v;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&al(a,h,l,u,c,f,y.x,y.y)&&Qt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&al(a,h,l,u,c,f,_.x,_.y)&&Qt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&al(a,h,l,u,c,f,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=v;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&al(a,h,l,u,c,f,_.x,_.y)&&Qt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ay(i,e){let t=i;do{let n=t.prev,s=t.next.next;!la(n,s)&&hg(n,t,t.next,s)&&Il(n,s)&&Il(s,n)&&(e.push(n.i,t.i,s.i),Pl(t),Pl(t.next),t=i=s),t=t.next}while(t!==i);return $r(t)}function Ey(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fy(o,a)){let l=ug(o,a);o=$r(o,o.next),l=$r(l,l.next),Cl(o,e,t,n,s,r,0),Cl(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ry(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=lg(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Uy(c))}s.sort(Cy);for(let r=0;r<s.length;r++)t=Iy(s[r],t);return t}function Cy(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Iy(i,e){let t=Py(i,e);if(!t)return e;let n=ug(t,i);return $r(n,n.next),$r(t,t.next)}function Py(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(la(i,t))return t;do{if(la(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&cg(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Il(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Ly(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Ly(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Dy(i,e,t,n){let s=i;do s.z===0&&(s.z=ld(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ny(s)}function Ny(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function ld(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Uy(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function cg(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function al(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&cg(i,e,t,n,s,r,o,a)}function Fy(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Oy(i,e)&&(Il(i,e)&&Il(e,i)&&ky(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||la(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function la(i,e){return i.x===e.x&&i.y===e.y}function hg(i,e,t,n){let s=sh(Qt(i,e,t)),r=sh(Qt(i,e,n)),o=sh(Qt(t,n,i)),a=sh(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&ih(i,t,e)||r===0&&ih(i,n,e)||o===0&&ih(t,i,n)||a===0&&ih(t,e,n))}function ih(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function sh(i){return i>0?1:i<0?-1:0}function Oy(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&hg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Il(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function ky(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ug(i,e){let t=cd(i.i,i.x,i.y),n=cd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function im(i,e,t,n){let s=cd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pl(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function By(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var hd=class{static triangulate(e,t,n=2){return Sy(e,t,n)}},Or=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];sm(e),rm(n,e);let o=e.length;t.forEach(sm);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,rm(n,t[l]);let a=hd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function rm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ca=class i extends Tt{constructor(e=new Jr([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:zy,y,_=!1,w,T,b,A;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,w=p.computeFrenetFrames(h,!1),T=new U,b=new U,A=new U),f||(g=0,d=0,m=0,x=0);let S=a.extractPoints(c),M=S.shape,C=S.holes;if(!Or.isClockWise(M)){M=M.reverse();for(let ae=0,ie=C.length;ae<ie;ae++){let te=C[ae];Or.isClockWise(te)&&(C[ae]=te.reverse())}}function I(ae){let te=10000000000000001e-36,ne=ae[0];for(let we=1;we<=ae.length;we++){let ge=we%ae.length,Te=ae[ge],rt=Te.x-ne.x,$e=Te.y-ne.y,L=rt*rt+$e*$e,E=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ne.x),Math.abs(ne.y)),W=te*E*E;if(L<=W){ae.splice(ge,1),we--;continue}ne=Te}}I(M),C.forEach(I);let D=C.length,O=M;for(let ae=0;ae<D;ae++){let ie=C[ae];M=M.concat(ie)}function F(ae,ie,te){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),ae.clone().addScaledVector(ie,te)}let H=M.length;function z(ae,ie,te){let ne,we,ge,Te=ae.x-ie.x,rt=ae.y-ie.y,$e=te.x-ae.x,L=te.y-ae.y,E=Te*Te+rt*rt,W=Te*L-rt*$e;if(Math.abs(W)>Number.EPSILON){let j=Math.sqrt(E),Q=Math.sqrt($e*$e+L*L),K=ie.x-rt/j,Ie=ie.y+Te/j,me=te.x-L/Q,Oe=te.y+$e/Q,De=((me-K)*L-(Oe-Ie)*$e)/(Te*L-rt*$e);ne=K+Te*De-ae.x,we=Ie+rt*De-ae.y;let xe=ne*ne+we*we;if(xe<=2)return new de(ne,we);ge=Math.sqrt(xe/2)}else{let j=!1;Te>Number.EPSILON?$e>Number.EPSILON&&(j=!0):Te<-Number.EPSILON?$e<-Number.EPSILON&&(j=!0):Math.sign(rt)===Math.sign(L)&&(j=!0),j?(ne=-rt,we=Te,ge=Math.sqrt(E)):(ne=Te,we=rt,ge=Math.sqrt(E/2))}return new de(ne/ge,we/ge)}let J=[];for(let ae=0,ie=O.length,te=ie-1,ne=ae+1;ae<ie;ae++,te++,ne++)te===ie&&(te=0),ne===ie&&(ne=0),J[ae]=z(O[ae],O[te],O[ne]);let re=[],le,_e=J.concat();for(let ae=0,ie=D;ae<ie;ae++){let te=C[ae];le=[];for(let ne=0,we=te.length,ge=we-1,Te=ne+1;ne<we;ne++,ge++,Te++)ge===we&&(ge=0),Te===we&&(Te=0),le[ne]=z(te[ne],te[ge],te[Te]);re.push(le),_e=_e.concat(le)}let fe;if(g===0)fe=Or.triangulateShape(O,C);else{let ae=[],ie=[];for(let te=0;te<g;te++){let ne=te/g,we=d*Math.cos(ne*Math.PI/2),ge=m*Math.sin(ne*Math.PI/2)+x;for(let Te=0,rt=O.length;Te<rt;Te++){let $e=F(O[Te],J[Te],ge);Ve($e.x,$e.y,-we),ne===0&&ae.push($e)}for(let Te=0,rt=D;Te<rt;Te++){let $e=C[Te];le=re[Te];let L=[];for(let E=0,W=$e.length;E<W;E++){let j=F($e[E],le[E],ge);Ve(j.x,j.y,-we),ne===0&&L.push(j)}ne===0&&ie.push(L)}}fe=Or.triangulateShape(ae,ie)}let Ke=fe.length,Xe=m+x;for(let ae=0;ae<H;ae++){let ie=f?F(M[ae],_e[ae],Xe):M[ae];_?(b.copy(w.normals[0]).multiplyScalar(ie.x),T.copy(w.binormals[0]).multiplyScalar(ie.y),A.copy(y[0]).add(b).add(T),Ve(A.x,A.y,A.z)):Ve(ie.x,ie.y,0)}for(let ae=1;ae<=h;ae++)for(let ie=0;ie<H;ie++){let te=f?F(M[ie],_e[ie],Xe):M[ie];_?(b.copy(w.normals[ae]).multiplyScalar(te.x),T.copy(w.binormals[ae]).multiplyScalar(te.y),A.copy(y[ae]).add(b).add(T),Ve(A.x,A.y,A.z)):Ve(te.x,te.y,u/h*ae)}for(let ae=g-1;ae>=0;ae--){let ie=ae/g,te=d*Math.cos(ie*Math.PI/2),ne=m*Math.sin(ie*Math.PI/2)+x;for(let we=0,ge=O.length;we<ge;we++){let Te=F(O[we],J[we],ne);Ve(Te.x,Te.y,u+te)}for(let we=0,ge=C.length;we<ge;we++){let Te=C[we];le=re[we];for(let rt=0,$e=Te.length;rt<$e;rt++){let L=F(Te[rt],le[rt],ne);_?Ve(L.x,L.y+y[h-1].y,y[h-1].x+te):Ve(L.x,L.y,u+te)}}}$(),Z();function $(){let ae=s.length/3;if(f){let ie=0,te=H*ie;for(let ne=0;ne<Ke;ne++){let we=fe[ne];Ce(we[2]+te,we[1]+te,we[0]+te)}ie=h+g*2,te=H*ie;for(let ne=0;ne<Ke;ne++){let we=fe[ne];Ce(we[0]+te,we[1]+te,we[2]+te)}}else{for(let ie=0;ie<Ke;ie++){let te=fe[ie];Ce(te[2],te[1],te[0])}for(let ie=0;ie<Ke;ie++){let te=fe[ie];Ce(te[0]+H*h,te[1]+H*h,te[2]+H*h)}}n.addGroup(ae,s.length/3-ae,0)}function Z(){let ae=s.length/3,ie=0;pe(O,ie),ie+=O.length;for(let te=0,ne=C.length;te<ne;te++){let we=C[te];pe(we,ie),ie+=we.length}n.addGroup(ae,s.length/3-ae,1)}function pe(ae,ie){let te=ae.length;for(;--te>=0;){let ne=te,we=te-1;we<0&&(we=ae.length-1);for(let ge=0,Te=h+g*2;ge<Te;ge++){let rt=H*ge,$e=H*(ge+1),L=ie+ne+rt,E=ie+we+rt,W=ie+we+$e,j=ie+ne+$e;qe(L,E,W,j)}}}function Ve(ae,ie,te){l.push(ae),l.push(ie),l.push(te)}function Ce(ae,ie,te){ut(ae),ut(ie),ut(te);let ne=s.length/3,we=v.generateTopUV(n,s,ne-3,ne-2,ne-1);N(we[0]),N(we[1]),N(we[2])}function qe(ae,ie,te,ne){ut(ae),ut(ie),ut(ne),ut(ie),ut(te),ut(ne);let we=s.length/3,ge=v.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);N(ge[0]),N(ge[1]),N(ge[3]),N(ge[1]),N(ge[2]),N(ge[3])}function ut(ae){s.push(l[ae*3+0]),s.push(l[ae*3+1]),s.push(l[ae*3+2])}function N(ae){r.push(ae.x),r.push(ae.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Vy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ad[s.type]().fromJSON(s)),new i(n,e.options)}},zy={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-m),new de(x,1-p)]:[new de(a,1-l),new de(h,1-u),new de(d,1-m),new de(g,1-p)]}};function Vy(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ll=class i extends Sl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Dl=class i extends Sl{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wi=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let v=p*f-o;for(let y=0;y<c;y++){let _=y*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(y/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let y=v+c*p,_=v+c*(p+1),w=v+1+c*(p+1),T=v+1+c*p;d.push(y,_,T),d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Nl=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/s,d=new U,m=new de;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let p=r+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let p=0;p<n;p++){let v=p+g,y=v,_=v+n+1,w=v+n+2,T=v+1;a.push(y,_,T),a.push(_,w,T)}}this.setIndex(a),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qr=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,f=new U,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let T=w/t;u.x=-e*Math.cos(s+T*r)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(s+T*r)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(T+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let y=h[p][v+1],_=h[p][v],w=h[p+1][v],T=h[p+1][v+1];(p!==0||o>0)&&d.push(y,_,T),(p!==n-1||l<Math.PI)&&d.push(_,w,T)}this.setIndex(d),this.setAttribute("position",new nt(m,3)),this.setAttribute("normal",new nt(x,3)),this.setAttribute("uv",new nt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ul=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,u=new U,f=new U;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let x=m/s*r,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let x=(s+1)*d+m-1,g=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(x,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var eo=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends eo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new de(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ke(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ke(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ke(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fl=class extends Fn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wu,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Bh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Mh=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sh=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rh(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Hy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gy(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function om(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function fg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Us=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends Us{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ur,endingEnd:Ur}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Fr:r=e,a=2*t-n;break;case fl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fr:o=e,l=2*n-t;break;case fl:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*x+.5*m,_=d*g-d*x;for(let w=0;w!==a;++w)r[w]=p*o[h+w]+v*o[c+w]+y*o[l+w]+_*o[u+w];return r}},Ol=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Th=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rh(t,this.TimeBufferType),this.values=rh(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rh(e.times,Array),values:rh(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case zr:t=this.InterpolantFactoryMethodDiscrete;break;case Vr:t=this.InterpolantFactoryMethodLinear;break;case oh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Vr;case this.InterpolantFactoryMethodSmooth:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Hy(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oh,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=Vr;var Fs=class extends Jn{constructor(e,t,n){super(e,t,n)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=zr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var kl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};kl.prototype.ValueTypeName="color";var ss=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ss.prototype.ValueTypeName="number";var Ah=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},rs=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};rs.prototype.ValueTypeName="quaternion";rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends Jn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=zr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};os.prototype.ValueTypeName="vector";var to=class{constructor(e="",t=-1,n=[],s=Su){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Xy(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Jn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Gy(l);l=om(l,1,h),c=om(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new ss(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];fg(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let v=0;v!==f[m].morphTargets.length;++v){let y=f[m];g.push(y.time),p.push(y.morphTarget===x?1:0)}s.push(new ss(".morphTargetInfluence["+x+"]",g,p))}l=d.length*o}else{let d=".bones["+t[u].name+"]";n(os,d+".position",f,"pos",s),n(rs,d+".quaternion",f,"rot",s),n(os,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Wy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ss;case"vector":case"vector2":case"vector3":case"vector4":return os;case"color":return kl;case"quaternion":return rs;case"bool":case"boolean":return Fs;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Xy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Wy(i.type);if(i.times===void 0){let t=[],n=[];fg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Eh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dg=new Eh,as=class{constructor(e){this.manager=e!==void 0?e:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cs={},ud=class extends Error{constructor(e,t){super(e),this.response=t}},ha=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Qi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Cs[e]!==void 0){Cs[e].push({onLoad:t,onProgress:n,onError:s});return}Cs[e]=[],Cs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Cs[e],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){v();function v(){u.read().then(({done:y,value:_})=>{if(y)p.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,b=h.length;T<b;T++){let A=h[T];A.onProgress&&A.onProgress(w)}p.enqueue(_),v()}},y=>{p.error(y)})}}});return new Response(g)}else throw new ud(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Qi.add(`file:${e}`,c);let h=Cs[e];delete Cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Cs[e];if(h===void 0)throw this.manager.itemError(e),c;delete Cs[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ko=new WeakMap,Rh=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ko.get(o);u===void 0&&(u=[],Ko.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Qo("img");function l(){h(),t&&t(this);let u=Ko.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Ko.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Qi.remove(`image:${e}`);let f=Ko.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Ko.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Qi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var Bl=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new xn,o=new Rh(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},no=class extends Ot{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zl=class extends no{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},td=new st,am=new U,lm=new U,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Vi,this.map=null,this.mapPass=null,this.matrix=new st,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ra,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;am.setFromMatrixPosition(e.matrixWorld),t.position.copy(am),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),td.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(td,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(td)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fd=class extends Vl{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Hr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hl=class extends no{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},cm=new st,ol=new U,nd=new U,dd=class extends Vl{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new de(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ol.setFromMatrixPosition(e.matrixWorld),n.position.copy(ol),nd.copy(n.position),nd.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(nd),n.updateMatrixWorld(),s.makeTranslation(-ol.x,-ol.y,-ol.z),cm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cm,n.coordinateSystem,n.reversedDepth)}},Gl=class extends no{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new dd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ti=class extends xl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pd=class extends Vl{constructor(){super(new Ti(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new pd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ks=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var id=new WeakMap,Wl=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Qi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(id.has(o)===!0)s&&s(id.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Qi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),id.set(l,c),Qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Qi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ch=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ih=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,o;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){a.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,o=s;r!==o;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,s){pn.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let o=this._workIndex*r;pn.multiplyQuaternionsFlat(e,o,e,t,e,n),pn.slerpFlat(e,t,e,t,e,o,s)}_lerp(e,t,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=t+a;e[l]=e[l]*o+e[n+a]*s}}_lerpAdditive(e,t,n,s,r){for(let o=0;o!==r;++o){let a=t+o;e[a]=e[a]+e[n+o]*s}}},Fd="\\[\\]\\.:\\/",qy=new RegExp("["+Fd+"]","g"),Od="[^"+Fd+"]",Yy="[^"+Fd.replace("\\.","")+"]",jy=/((?:WC+[\/:])*)/.source.replace("WC",Od),Ky=/(WCOD+)?/.source.replace("WCOD",Yy),Zy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Od),Jy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Od),$y=new RegExp("^"+jy+Ky+Zy+Jy+"$"),Qy=["material","materials","bones","map"],md=class{constructor(e,t,n){let s=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qy,"")}static parseTrackName(e){let t=$y.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=md;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ph=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,o=r.length,a=new Array(o),l={endingStart:Ur,endingEnd:Ur};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Wm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,o=r/s,a=s/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/o,c[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case qm:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Su:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,o=n===Xm;if(e===0)return r===-1?s:o&&(r&1)===1?t-s:s;if(n===Gm){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=t||s<0){let a=Math.floor(s/t);s-=t*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings;n?(s.endingStart=Fr,s.endingEnd=Fr):(e?s.endingStart=this.zeroSlopeAtStart?Fr:Ur:s.endingStart=fl,t?s.endingEnd=this.zeroSlopeAtEnd?Fr:Ur:s.endingEnd=fl)}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=t,a[1]=r+e,l[1]=n,this}},e_=new Float32Array(1),Xl=class extends ts{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,o=e._propertyBindings,a=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new Ih(It.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=s.length,s.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,o=this._actionsByClip,a=o[r],l=a.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],l.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s[t];o===void 0&&(o={},s[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Ol(new Float32Array(2),new Float32Array(2),1,e_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,o=typeof e=="string"?to.findByName(s,e):e,a=o!==null?o.uuid:e,l=this._actionsByClip[a],c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Su),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new Ph(this,o,t,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?to.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,l=a[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let o in r){let a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var hm=new st,ql=class{constructor(e,t,n=0,s=1/0){this.ray=new rr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new na,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hm),this}intersectObject(e,t=!0,n=[]){return gd(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)gd(e[s],this,n,t);return n.sort(um),n}};function um(i,e){return i.distance-e.distance}function gd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)gd(r[o],e,t,!0)}}var ua=class extends oa{constructor(e=10,t=10,n=4473924,s=8947848){n=new ke(n),s=new ke(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){l.push(-a,0,m,a,0,m),l.push(m,0,-a,m,0,a);let x=f===r?n:s;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let h=new Tt;h.setAttribute("position",new nt(l,3)),h.setAttribute("color",new nt(c,3));let u=new Yr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function kd(i,e,t,n){let s=t_(n);switch(t){case Ad:return i*e;case xa:return i*e/s.components*s.byteLength;case qh:return i*e/s.components*s.byteLength;case Rd:return i*e*2/s.components*s.byteLength;case Yh:return i*e*2/s.components*s.byteLength;case Ed:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case jh:return i*e*4/s.components*s.byteLength;case jl:case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Zl:case Jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zh:case $h:return Math.max(i,16)*Math.max(e,8)/4;case Kh:case Jh:return Math.max(i,8)*Math.max(e,8)/2;case Qh:case eu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case iu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ru:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ou:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case au:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gu:case xu:case yu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _u:case vu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case bu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function t_(i){switch(i){case Vi:case Md:return{byteLength:1,components:1};case da:case Sd:case pa:return{byteLength:2,components:1};case Wh:case Xh:return{byteLength:2,components:4};case ur:case Gh:case Ai:return{byteLength:4,components:1};case wd:case Td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Og(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function i_(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var s_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r_=`#ifdef USE_ALPHAHASH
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
#endif`,o_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h_=`#ifdef USE_AOMAP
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
#endif`,u_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f_=`#ifdef USE_BATCHING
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
#endif`,d_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x_=`#ifdef USE_IRIDESCENCE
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
#endif`,y_=`#ifdef USE_BUMPMAP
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
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,A_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,E_=`#define PI 3.141592653589793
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
} // validated`,R_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C_=`vec3 transformedNormal = objectNormal;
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
#endif`,I_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F_=`#ifdef USE_ENVMAP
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
#endif`,O_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,V_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,W_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X_=`#ifdef USE_GRADIENTMAP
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
}`,q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K_=`uniform bool receiveShadow;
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
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,J_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tv=`PhysicalMaterial material;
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
#endif`,nv=`struct PhysicalMaterial {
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
}`,iv=`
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
#endif`,sv=`#if defined( RE_IndirectDiffuse )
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
#endif`,rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ov=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,av=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dv=`#if defined( USE_POINTS_UV )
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
#endif`,pv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_v=`#ifdef USE_MORPHTARGETS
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
#endif`,vv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Av=`#ifdef USE_NORMALMAP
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
#endif`,Ev=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Iv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ov=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hv=`float getShadowMask() {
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
}`,Gv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wv=`#ifdef USE_SKINNING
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
#endif`,Xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qv=`#ifdef USE_SKINNING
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
#endif`,Yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jv=`#ifdef USE_TRANSMISSION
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
#endif`,$v=`#ifdef USE_TRANSMISSION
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
#endif`,Qv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ib=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sb=`uniform sampler2D t2D;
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ob=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ab=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cb=`#include <common>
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
}`,hb=`#if DEPTH_PACKING == 3200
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
}`,ub=`#define DISTANCE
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
}`,fb=`#define DISTANCE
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
}`,db=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`uniform float scale;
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
}`,gb=`uniform vec3 diffuse;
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
}`,xb=`#include <common>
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
}`,yb=`uniform vec3 diffuse;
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
}`,_b=`#define LAMBERT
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
}`,vb=`#define LAMBERT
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
}`,bb=`#define MATCAP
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
}`,Mb=`#define MATCAP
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
}`,Sb=`#define NORMAL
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
}`,wb=`#define NORMAL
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
}`,Tb=`#define PHONG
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
}`,Ab=`#define PHONG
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
}`,Eb=`#define STANDARD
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
}`,Rb=`#define STANDARD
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
}`,Cb=`#define TOON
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
}`,Ib=`#define TOON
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
}`,Pb=`uniform float size;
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
}`,Lb=`uniform vec3 diffuse;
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
}`,Db=`#include <common>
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
}`,Nb=`uniform vec3 color;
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
}`,Ub=`uniform float rotation;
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
}`,Fb=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:s_,alphahash_pars_fragment:r_,alphamap_fragment:o_,alphamap_pars_fragment:a_,alphatest_fragment:l_,alphatest_pars_fragment:c_,aomap_fragment:h_,aomap_pars_fragment:u_,batching_pars_vertex:f_,batching_vertex:d_,begin_vertex:p_,beginnormal_vertex:m_,bsdfs:g_,iridescence_fragment:x_,bumpmap_pars_fragment:y_,clipping_planes_fragment:__,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:b_,clipping_planes_vertex:M_,color_fragment:S_,color_pars_fragment:w_,color_pars_vertex:T_,color_vertex:A_,common:E_,cube_uv_reflection_fragment:R_,defaultnormal_vertex:C_,displacementmap_pars_vertex:I_,displacementmap_vertex:P_,emissivemap_fragment:L_,emissivemap_pars_fragment:D_,colorspace_fragment:N_,colorspace_pars_fragment:U_,envmap_fragment:F_,envmap_common_pars_fragment:O_,envmap_pars_fragment:k_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:Z_,envmap_vertex:z_,fog_vertex:V_,fog_pars_vertex:H_,fog_fragment:G_,fog_pars_fragment:W_,gradientmap_pars_fragment:X_,lightmap_pars_fragment:q_,lights_lambert_fragment:Y_,lights_lambert_pars_fragment:j_,lights_pars_begin:K_,lights_toon_fragment:J_,lights_toon_pars_fragment:$_,lights_phong_fragment:Q_,lights_phong_pars_fragment:ev,lights_physical_fragment:tv,lights_physical_pars_fragment:nv,lights_fragment_begin:iv,lights_fragment_maps:sv,lights_fragment_end:rv,logdepthbuf_fragment:ov,logdepthbuf_pars_fragment:av,logdepthbuf_pars_vertex:lv,logdepthbuf_vertex:cv,map_fragment:hv,map_pars_fragment:uv,map_particle_fragment:fv,map_particle_pars_fragment:dv,metalnessmap_fragment:pv,metalnessmap_pars_fragment:mv,morphinstance_vertex:gv,morphcolor_vertex:xv,morphnormal_vertex:yv,morphtarget_pars_vertex:_v,morphtarget_vertex:vv,normal_fragment_begin:bv,normal_fragment_maps:Mv,normal_pars_fragment:Sv,normal_pars_vertex:wv,normal_vertex:Tv,normalmap_pars_fragment:Av,clearcoat_normal_fragment_begin:Ev,clearcoat_normal_fragment_maps:Rv,clearcoat_pars_fragment:Cv,iridescence_pars_fragment:Iv,opaque_fragment:Pv,packing:Lv,premultiplied_alpha_fragment:Dv,project_vertex:Nv,dithering_fragment:Uv,dithering_pars_fragment:Fv,roughnessmap_fragment:Ov,roughnessmap_pars_fragment:kv,shadowmap_pars_fragment:Bv,shadowmap_pars_vertex:zv,shadowmap_vertex:Vv,shadowmask_pars_fragment:Hv,skinbase_vertex:Gv,skinning_pars_vertex:Wv,skinning_vertex:Xv,skinnormal_vertex:qv,specularmap_fragment:Yv,specularmap_pars_fragment:jv,tonemapping_fragment:Kv,tonemapping_pars_fragment:Zv,transmission_fragment:Jv,transmission_pars_fragment:$v,uv_pars_fragment:Qv,uv_pars_vertex:eb,uv_vertex:tb,worldpos_vertex:nb,background_vert:ib,background_frag:sb,backgroundCube_vert:rb,backgroundCube_frag:ob,cube_vert:ab,cube_frag:lb,depth_vert:cb,depth_frag:hb,distanceRGBA_vert:ub,distanceRGBA_frag:fb,equirect_vert:db,equirect_frag:pb,linedashed_vert:mb,linedashed_frag:gb,meshbasic_vert:xb,meshbasic_frag:yb,meshlambert_vert:_b,meshlambert_frag:vb,meshmatcap_vert:bb,meshmatcap_frag:Mb,meshnormal_vert:Sb,meshnormal_frag:wb,meshphong_vert:Tb,meshphong_frag:Ab,meshphysical_vert:Eb,meshphysical_frag:Rb,meshtoon_vert:Cb,meshtoon_frag:Ib,points_vert:Pb,points_frag:Lb,shadow_vert:Db,shadow_frag:Nb,sprite_vert:Ub,sprite_frag:Fb},Re={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},cs={basic:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:On([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:On([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:On([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new ke(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:On([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:On([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:On([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:On([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:On([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:On([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:On([Re.common,Re.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:On([Re.lights,Re.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};cs.physical={uniforms:On([cs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Tu={r:0,b:0,g:0},ao=new Kn,Ob=new st;function kb(i,e,t,n,s,r,o){let a=new ke(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?t:e).get(_)),_}function x(y){let _=!1,w=m(y);w===null?p(a,l):w&&w.isColor&&(p(w,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,_){let w=m(_);w&&(w.isCubeTexture||w.mapping===Yl)?(h===void 0&&(h=new ft(new ns(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:oo(cs.backgroundCube.uniforms),vertexShader:cs.backgroundCube.vertexShader,fragmentShader:cs.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ao.copy(_.backgroundRotation),ao.x*=-1,ao.y*=-1,ao.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ao.y*=-1,ao.z*=-1),h.material.uniforms.envMap.value=w,h.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(ao)),h.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ft,(u!==w||f!==w.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new ft(new wi(2,2),new Kt({name:"BackgroundMaterial",uniforms:oo(cs.background.uniforms),vertexShader:cs.background.vertexShader,fragmentShader:cs.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=yt.getTransfer(w.colorSpace)!==Ft,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,_){y.getRGB(Tu,Nd(i)),n.buffers.color.setClear(Tu.r,Tu.g,Tu.b,_,o)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:x,addToRenderList:g,dispose:v}}function Bb(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,C,P,I,D){let O=!1,F=u(I,P,C);r!==F&&(r=F,c(r.object)),O=d(M,I,P,D),O&&m(M,I,P,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,_(M,C,P,I),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,P){let I=P.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let O=D[C.id];O===void 0&&(O={},D[C.id]=O);let F=O[I];return F===void 0&&(F=f(l()),O[I]=F),F}function f(M){let C=[],P=[],I=[];for(let D=0;D<t;D++)C[D]=0,P[D]=0,I[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:I,object:M,attributes:{},index:null}}function d(M,C,P,I){let D=r.attributes,O=C.attributes,F=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let re=D[z],le=O[z];if(le===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),re===void 0||re.attribute!==le||le&&re.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(M,C,P,I){let D={},O=C.attributes,F=0,H=P.getAttributes();for(let z in H)if(H[z].location>=0){let re=O[z];re===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(re=M.instanceColor));let le={};le.attribute=re,re&&re.data&&(le.data=re.data),D[z]=le,F++}r.attributes=D,r.attributesNum=F,r.index=I}function x(){let M=r.newAttributes;for(let C=0,P=M.length;C<P;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let P=r.newAttributes,I=r.enabledAttributes,D=r.attributeDivisors;P[M]=1,I[M]===0&&(i.enableVertexAttribArray(M),I[M]=1),D[M]!==C&&(i.vertexAttribDivisor(M,C),D[M]=C)}function v(){let M=r.newAttributes,C=r.enabledAttributes;for(let P=0,I=C.length;P<I;P++)C[P]!==M[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function y(M,C,P,I,D,O,F){F===!0?i.vertexAttribIPointer(M,C,P,D,O):i.vertexAttribPointer(M,C,P,I,D,O)}function _(M,C,P,I){x();let D=I.attributes,O=P.getAttributes(),F=C.defaultAttributeValues;for(let H in O){let z=O[H];if(z.location>=0){let J=D[H];if(J===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(J=M.instanceColor)),J!==void 0){let re=J.normalized,le=J.itemSize,_e=e.get(J);if(_e===void 0)continue;let fe=_e.buffer,Ke=_e.type,Xe=_e.bytesPerElement,$=Ke===i.INT||Ke===i.UNSIGNED_INT||J.gpuType===Gh;if(J.isInterleavedBufferAttribute){let Z=J.data,pe=Z.stride,Ve=J.offset;if(Z.isInstancedInterleavedBuffer){for(let Ce=0;Ce<z.locationSize;Ce++)p(z.location+Ce,Z.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let Ce=0;Ce<z.locationSize;Ce++)g(z.location+Ce);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Ce=0;Ce<z.locationSize;Ce++)y(z.location+Ce,le/z.locationSize,Ke,re,pe*Xe,(Ve+le/z.locationSize*Ce)*Xe,$)}else{if(J.isInstancedBufferAttribute){for(let Z=0;Z<z.locationSize;Z++)p(z.location+Z,J.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Z=0;Z<z.locationSize;Z++)g(z.location+Z);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let Z=0;Z<z.locationSize;Z++)y(z.location+Z,le/z.locationSize,Ke,re,le*Xe,le/z.locationSize*Z*Xe,$)}}else if(F!==void 0){let re=F[H];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(z.location,re);break;case 3:i.vertexAttrib3fv(z.location,re);break;case 4:i.vertexAttrib4fv(z.location,re);break;default:i.vertexAttrib1fv(z.location,re)}}}}v()}function w(){A();for(let M in n){let C=n[M];for(let P in C){let I=C[P];for(let D in I)h(I[D].object),delete I[D];delete C[P]}delete n[M]}}function T(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let P in C){let I=C[P];for(let D in I)h(I[D].object),delete I[D];delete C[P]}delete n[M.id]}function b(M){for(let C in n){let P=n[C];if(P[M.id]===void 0)continue;let I=P[M.id];for(let D in I)h(I[D].object),delete I[D];delete P[M.id]}}function A(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function zb(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Vb(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==di&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){let A=b===pa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==Vi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Ai&&!A)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:w,maxSamples:T}}function Hb(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(m,f,y,d);for(let w=0;w!==y;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=d+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(v,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function Gb(i){let e=new WeakMap;function t(o,a){return a===zh?o.mapping=io:a===Vh&&(o.mapping=so),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===zh||a===Vh)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ph(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var va=4,pg=[.125,.215,.35,.446,.526,.582],ho=20,Bd=new Ti,mg=new ke,zd=null,Vd=0,Hd=0,Gd=!1,co=(1+Math.sqrt(5))/2,_a=1/co,gg=[new U(-co,_a,0),new U(co,_a,0),new U(-_a,0,co),new U(_a,0,co),new U(0,co,-_a),new U(0,co,_a),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Wb=new U,Ru=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Wb}=r;zd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_g(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zd,Vd,Hd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Au(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===io||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zd=this._renderer.getRenderTarget(),Vd=this._renderer.getActiveCubeFace(),Hd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:pa,format:di,colorSpace:Cn,depthBuffer:!1},s=xg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xg(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xb(r)),this._blurMaterial=qb(r,e,t)}return s}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,Bd)}_sceneToCubeUV(e,t,n,s,r){let l=new dn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(mg),u.toneMapping=zs,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new an({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),g=new ft(new ns,x),p=!1,v=e.background;v?v.isColor&&(x.color.copy(v),e.background=null,p=!0):(x.color.copy(mg),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[y],r.y,r.z)):_===1?(l.up.set(0,0,c[y]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[y],r.z)):(l.up.set(0,c[y],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[y]));let w=this._cubeSize;Au(s,_*w,y>2?w:0,w,w),u.setRenderTarget(s),p&&u.render(g,l),u.render(e,l)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===io||e.mapping===so;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_g()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Au(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Bd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=gg[(s-r-1)%gg.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ho-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):ho;g>ho&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ho}`);let p=[],v=0;for(let b=0;b<ho;++b){let A=b/x,S=Math.exp(-A*A/2);p.push(S),b===0?v+=S:b<g&&(v+=2*S)}for(let b=0;b<p.length;b++)p[b]=p[b]/v;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let _=this._sizeLods[s],w=3*_*(s>y-va?s-y+va:0),T=4*(this._cubeSize-_);Au(t,w,T,3*_,2*_),l.setRenderTarget(t),l.render(u,Bd)}};function Xb(i){let e=[],t=[],n=[],s=i,r=i-va+1+pg.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let l=1/a;o>i-va?l=pg[o-i+va-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,v=new Float32Array(x*m*d),y=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let T=0;T<d;T++){let b=T%3*2/3-1,A=T>2?0:-1,S=[b,A,0,b+2/3,A,0,b+2/3,A+1,0,b,A,0,b+2/3,A+1,0,b,A+1,0];v.set(S,x*m*T),y.set(f,g*m*T);let M=[T,T,T,T,T,T];_.set(M,p*m*T)}let w=new Tt;w.setAttribute("position",new mn(v,x)),w.setAttribute("uv",new mn(y,g)),w.setAttribute("faceIndex",new mn(_,p)),e.push(w),s>va&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xg(i,e,t){let n=new Mi(i,e,t);return n.texture.mapping=Yl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Au(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function qb(i,e,t){let n=new Float32Array(ho),s=new U(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:ho,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function yg(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qd(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function _g(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Qd(){return`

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
	`}function Yb(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===zh||l===Vh,h=l===io||l===so;if(c||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ru(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ru(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function jb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ea("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Kb(i,e,t,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function c(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let w=v[y+0],T=v[y+1],b=v[y+2];f.push(w,T,T,b,b,w)}}else if(m!==void 0){let v=m.array;x=m.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let w=y+0,T=y+1,b=y+2;f.push(w,T,T,b,b,w)}}else return;let g=new(Dd(f)?gl:Gr)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Zb(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*x[v];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Jb(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $b(i,e,t){let n=new WeakMap,s=new _t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let T=new Float32Array(_*w*4*u),b=new ml(T,_,w,u);b.type=Ai,b.needsUpdate=!0;let A=y*4;for(let M=0;M<u;M++){let C=g[M],P=p[M],I=v[M],D=_*w*4*M;for(let O=0;O<C.count;O++){let F=O*A;d===!0&&(s.fromBufferAttribute(C,O),T[D+F+0]=s.x,T[D+F+1]=s.y,T[D+F+2]=s.z,T[D+F+3]=0),m===!0&&(s.fromBufferAttribute(P,O),T[D+F+4]=s.x,T[D+F+5]=s.y,T[D+F+6]=s.z,T[D+F+7]=0),x===!0&&(s.fromBufferAttribute(I,O),T[D+F+8]=s.x,T[D+F+9]=s.y,T[D+F+10]=s.z,T[D+F+11]=I.itemSize===4?s.w:1)}}f={count:u,texture:b,size:new de(_,w)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Qb(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var kg=new xn,vg=new bl(1,1),Bg=new ml,zg=new fh,Vg=new yl,bg=[],Mg=[],Sg=new Float32Array(16),wg=new Float32Array(9),Tg=new Float32Array(4);function Ma(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=bg[s];if(r===void 0&&(r=new Float32Array(s),bg[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function yn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Iu(i,e){let t=Mg[e];t===void 0&&(t=new Int32Array(e),Mg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function eM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function tM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function nM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function iM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function sM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Tg.set(n),i.uniformMatrix2fv(this.addr,!1,Tg),_n(t,n)}}function rM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;wg.set(n),i.uniformMatrix3fv(this.addr,!1,wg),_n(t,n)}}function oM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(yn(t,n))return;Sg.set(n),i.uniformMatrix4fv(this.addr,!1,Sg),_n(t,n)}}function aM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function lM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function cM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function hM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function uM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function dM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function pM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function mM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vg.compareFunction=Id,r=vg):r=kg,t.setTexture2D(e||r,s)}function gM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zg,s)}function xM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Vg,s)}function yM(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bg,s)}function _M(i){switch(i){case 5126:return eM;case 35664:return tM;case 35665:return nM;case 35666:return iM;case 35674:return sM;case 35675:return rM;case 35676:return oM;case 5124:case 35670:return aM;case 35667:case 35671:return lM;case 35668:case 35672:return cM;case 35669:case 35673:return hM;case 5125:return uM;case 36294:return fM;case 36295:return dM;case 36296:return pM;case 35678:case 36198:case 36298:case 36306:case 35682:return mM;case 35679:case 36299:case 36307:return gM;case 35680:case 36300:case 36308:case 36293:return xM;case 36289:case 36303:case 36311:case 36292:return yM}}function vM(i,e){i.uniform1fv(this.addr,e)}function bM(i,e){let t=Ma(e,this.size,2);i.uniform2fv(this.addr,t)}function MM(i,e){let t=Ma(e,this.size,3);i.uniform3fv(this.addr,t)}function SM(i,e){let t=Ma(e,this.size,4);i.uniform4fv(this.addr,t)}function wM(i,e){let t=Ma(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function TM(i,e){let t=Ma(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function AM(i,e){let t=Ma(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function EM(i,e){i.uniform1iv(this.addr,e)}function RM(i,e){i.uniform2iv(this.addr,e)}function CM(i,e){i.uniform3iv(this.addr,e)}function IM(i,e){i.uniform4iv(this.addr,e)}function PM(i,e){i.uniform1uiv(this.addr,e)}function LM(i,e){i.uniform2uiv(this.addr,e)}function DM(i,e){i.uniform3uiv(this.addr,e)}function NM(i,e){i.uniform4uiv(this.addr,e)}function UM(i,e,t){let n=this.cache,s=e.length,r=Iu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||kg,r[o])}function FM(i,e,t){let n=this.cache,s=e.length,r=Iu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||zg,r[o])}function OM(i,e,t){let n=this.cache,s=e.length,r=Iu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Vg,r[o])}function kM(i,e,t){let n=this.cache,s=e.length,r=Iu(t,s);yn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Bg,r[o])}function BM(i){switch(i){case 5126:return vM;case 35664:return bM;case 35665:return MM;case 35666:return SM;case 35674:return wM;case 35675:return TM;case 35676:return AM;case 5124:case 35670:return EM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return IM;case 5125:return PM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return kM}}var Xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_M(t.type)}},qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=BM(t.type)}},Yd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wd=/(\w+)(\])?(\[|\.)?/g;function Ag(i,e){i.seq.push(e),i.map[e.id]=e}function zM(i,e,t){let n=i.name,s=n.length;for(Wd.lastIndex=0;;){let r=Wd.exec(n),o=Wd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ag(t,c===void 0?new Xd(a,i,e):new qd(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Yd(a),Ag(t,u)),t=u}}}var ba=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);zM(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Eg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var VM=37297,HM=0;function GM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Rg=new lt;function WM(i){yt._getMatrix(Rg,yt.workingColorSpace,i);let e=`mat3( ${Rg.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(i)){case dl:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+GM(i.getShaderSource(e),a)}else return r}function XM(i,e){let t=WM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function qM(i,e){let t;switch(e){case Um:t="Linear";break;case Fm:t="Reinhard";break;case Om:t="Cineon";break;case km:t="ACESFilmic";break;case zm:t="AgX";break;case Vm:t="Neutral";break;case Bm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eu=new U;function YM(){yt.getLuminanceCoefficients(Eu);let i=Eu.x.toFixed(4),e=Eu.y.toFixed(4),t=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ql).join(`
`)}function KM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ql(i){return i!==""}function Ig(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var JM=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(i){return i.replace(JM,QM)}var $M=new Map;function QM(i,e){let t=dt[e];if(t===void 0){let n=$M.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return jd(t)}var e2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lg(i){return i.replace(e2,t2)}function t2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function n2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ls&&(e="SHADOWMAP_TYPE_VSM"),e}function i2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case io:case so:e="ENVMAP_TYPE_CUBE";break;case Yl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===so&&(e="ENVMAP_MODE_REFRACTION"),e}function r2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bh:e="ENVMAP_BLENDING_MULTIPLY";break;case Dm:e="ENVMAP_BLENDING_MIX";break;case Nm:e="ENVMAP_BLENDING_ADD";break}return e}function o2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function a2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=n2(t),c=i2(t),h=s2(t),u=r2(t),f=o2(t),d=jM(t),m=KM(r),x=s.createProgram(),g,p,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ql).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ql).join(`
`),p.length>0&&(p+=`
`)):(g=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ql).join(`
`),p=[Dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zs?"#define TONE_MAPPING":"",t.toneMapping!==zs?dt.tonemapping_pars_fragment:"",t.toneMapping!==zs?qM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,XM("linearToOutputTexel",t.outputColorSpace),YM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ql).join(`
`)),o=jd(o),o=Ig(o,t),o=Pg(o,t),a=jd(a),a=Ig(a,t),a=Pg(a,t),o=Lg(o),a=Lg(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+g+o,_=v+p+a,w=Eg(s,s.VERTEX_SHADER,y),T=Eg(s,s.FRAGMENT_SHADER,_);s.attachShader(x,w),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(x)||"",I=s.getShaderInfoLog(w)||"",D=s.getShaderInfoLog(T)||"",O=P.trim(),F=I.trim(),H=D.trim(),z=!0,J=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,w,T);else{let re=Cg(s,w,"vertex"),le=Cg(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+re+`
`+le)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(F===""||H==="")&&(J=!1);J&&(C.diagnostics={runnable:z,programLog:O,vertexShader:{log:F,prefix:g},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(T),A=new ba(s,x),S=ZM(s,x)}let A;this.getUniforms=function(){return A===void 0&&b(this),A};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,VM)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=T,this}var l2=0,Kd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Zd(e),t.set(e,n)),n}},Zd=class{constructor(e){this.id=l2++,this.code=e,this.usedTimes=0}};function c2(i,e,t,n,s,r,o){let a=new na,l=new Kd,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,C,P,I){let D=P.fog,O=I.geometry,F=S.isMeshStandardMaterial?P.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),z=H&&H.mapping===Yl?H.image.height:null,J=m[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let re=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,le=re!==void 0?re.length:0,_e=0;O.morphAttributes.position!==void 0&&(_e=1),O.morphAttributes.normal!==void 0&&(_e=2),O.morphAttributes.color!==void 0&&(_e=3);let fe,Ke,Xe,$;if(J){let St=cs[J];fe=St.vertexShader,Ke=St.fragmentShader}else fe=S.vertexShader,Ke=S.fragmentShader,l.update(S),Xe=l.getVertexShaderID(S),$=l.getFragmentShaderID(S);let Z=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),Ve=I.isInstancedMesh===!0,Ce=I.isBatchedMesh===!0,qe=!!S.map,ut=!!S.matcap,N=!!H,ae=!!S.aoMap,ie=!!S.lightMap,te=!!S.bumpMap,ne=!!S.normalMap,we=!!S.displacementMap,ge=!!S.emissiveMap,Te=!!S.metalnessMap,rt=!!S.roughnessMap,$e=S.anisotropy>0,L=S.clearcoat>0,E=S.dispersion>0,W=S.iridescence>0,j=S.sheen>0,Q=S.transmission>0,K=$e&&!!S.anisotropyMap,Ie=L&&!!S.clearcoatMap,me=L&&!!S.clearcoatNormalMap,Oe=L&&!!S.clearcoatRoughnessMap,De=W&&!!S.iridescenceMap,xe=W&&!!S.iridescenceThicknessMap,Ae=j&&!!S.sheenColorMap,Ze=j&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Ee=!!S.specularColorMap,ot=!!S.specularIntensityMap,B=Q&&!!S.transmissionMap,ve=Q&&!!S.thicknessMap,be=!!S.gradientMap,Pe=!!S.alphaMap,he=S.alphaTest>0,se=!!S.alphaHash,ze=!!S.extensions,it=zs;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(it=i.toneMapping);let Ct={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:fe,fragmentShader:Ke,defines:S.defines,customVertexShaderID:Xe,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Ce,batchingColor:Ce&&I._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&I.instanceColor!==null,instancingMorph:Ve&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Cn,alphaToCoverage:!!S.alphaToCoverage,map:qe,matcap:ut,envMap:N,envMapMode:N&&H.mapping,envMapCubeUVHeight:z,aoMap:ae,lightMap:ie,bumpMap:te,normalMap:ne,displacementMap:f&&we,emissiveMap:ge,normalMapObjectSpace:ne&&S.normalMapType===Km,normalMapTangentSpace:ne&&S.normalMapType===wu,metalnessMap:Te,roughnessMap:rt,anisotropy:$e,anisotropyMap:K,clearcoat:L,clearcoatMap:Ie,clearcoatNormalMap:me,clearcoatRoughnessMap:Oe,dispersion:E,iridescence:W,iridescenceMap:De,iridescenceThicknessMap:xe,sheen:j,sheenColorMap:Ae,sheenRoughnessMap:Ze,specularMap:Ge,specularColorMap:Ee,specularIntensityMap:ot,transmission:Q,transmissionMap:B,thicknessMap:ve,gradientMap:be,opaque:S.transparent===!1&&S.blending===kr&&S.alphaToCoverage===!1,alphaMap:Pe,alphaTest:he,alphaHash:se,combine:S.combine,mapUv:qe&&x(S.map.channel),aoMapUv:ae&&x(S.aoMap.channel),lightMapUv:ie&&x(S.lightMap.channel),bumpMapUv:te&&x(S.bumpMap.channel),normalMapUv:ne&&x(S.normalMap.channel),displacementMapUv:we&&x(S.displacementMap.channel),emissiveMapUv:ge&&x(S.emissiveMap.channel),metalnessMapUv:Te&&x(S.metalnessMap.channel),roughnessMapUv:rt&&x(S.roughnessMap.channel),anisotropyMapUv:K&&x(S.anisotropyMap.channel),clearcoatMapUv:Ie&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Oe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(S.sheenRoughnessMap.channel),specularMapUv:Ge&&x(S.specularMap.channel),specularColorMapUv:Ee&&x(S.specularColorMap.channel),specularIntensityMapUv:ot&&x(S.specularIntensityMap.channel),transmissionMapUv:B&&x(S.transmissionMap.channel),thicknessMapUv:ve&&x(S.thicknessMap.channel),alphaMapUv:Pe&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ne||$e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!O.attributes.uv&&(qe||Pe),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:I.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:_e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:qe&&S.map.isVideoTexture===!0&&yt.getTransfer(S.map.colorSpace)===Ft,decodeVideoTextureEmissive:ge&&S.emissiveMap.isVideoTexture===!0&&yt.getTransfer(S.emissiveMap.colorSpace)===Ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xt,flipSided:S.side===In,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||Ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ct.vertexUv1s=c.has(1),Ct.vertexUv2s=c.has(2),Ct.vertexUv3s=c.has(3),c.clear(),Ct}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function _(S){let M=m[S.type],C;if(M){let P=cs[M];C=og.clone(P.uniforms)}else C=S.uniforms;return C}function w(S,M){let C;for(let P=0,I=h.length;P<I;P++){let D=h[P];if(D.cacheKey===M){C=D,++C.usedTimes;break}}return C===void 0&&(C=new a2(i,M,S,r),h.push(C)),C}function T(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function b(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:T,releaseShaderCache:b,programs:h,dispose:A}}function h2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function u2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ng(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ug(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||u2),n.length>1&&n.sort(f||Ng),s.length>1&&s.sort(f||Ng)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function f2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Ug,i.set(n,[o])):s>=r.length?(o=new Ug,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function d2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new ke};break;case"SpotLight":t={position:new U,direction:new U,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function p2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var m2=0;function g2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function x2(i){let e=new d2,t=p2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new st,o=new st;function a(c){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,v=0,y=0,_=0,w=0,T=0,b=0;c.sort(g2);for(let S=0,M=c.length;S<M;S++){let C=c[S],P=C.color,I=C.intensity,D=C.distance,O=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=P.r*I,u+=P.g*I,f+=P.b*I;else if(C.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(C.sh.coefficients[F],I);b++}else if(C.isDirectionalLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let H=C.shadow,z=t.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=C.shadow.matrix,v++}n.directional[d]=F,d++}else if(C.isSpotLight){let F=e.get(C);F.position.setFromMatrixPosition(C.matrixWorld),F.color.copy(P).multiplyScalar(I),F.distance=D,F.coneCos=Math.cos(C.angle),F.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),F.decay=C.decay,n.spot[x]=F;let H=C.shadow;if(C.map&&(n.spotLightMap[w]=C.map,w++,H.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=H.matrix,C.castShadow){let z=t.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=O,_++}x++}else if(C.isRectAreaLight){let F=e.get(C);F.color.copy(P).multiplyScalar(I),F.halfWidth.set(C.width*.5,0,0),F.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=F,g++}else if(C.isPointLight){let F=e.get(C);if(F.color.copy(C.color).multiplyScalar(C.intensity),F.distance=C.distance,F.decay=C.decay,C.castShadow){let H=C.shadow,z=t.get(C);z.shadowIntensity=H.intensity,z.shadowBias=H.bias,z.shadowNormalBias=H.normalBias,z.shadowRadius=H.radius,z.shadowMapSize=H.mapSize,z.shadowCameraNear=H.camera.near,z.shadowCameraFar=H.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=C.shadow.matrix,y++}n.point[m]=F,m++}else if(C.isHemisphereLight){let F=e.get(C);F.skyColor.copy(C.color).multiplyScalar(I),F.groundColor.copy(C.groundColor).multiplyScalar(I),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==p||A.numDirectionalShadows!==v||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==w||A.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+w-T,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=b,A.directionalLength=d,A.pointLength=m,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=p,A.numDirectionalShadows=v,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=w,A.numLightProbes=b,n.version=m2++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let _=n.rectArea[m];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Fg(i){let e=new x2(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function y2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Fg(i),e.set(s,[a])):r>=o.length?(a=new Fg(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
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
}`;function b2(i,e,t){let n=new ra,s=new de,r=new de,o=new _t,a=new Mh({depthPacking:jm}),l=new Sh,c={},h=t.maxTextureSize,u={[ci]:In,[In]:ci,[Xt]:Xt},f=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:_2,fragmentShader:v2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yd;let p=this.type;this.render=function(T,b,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Bs),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let I=p!==ls&&this.type===ls,D=p===ls&&this.type!==ls;for(let O=0,F=T.length;O<F;O++){let H=T[O],z=H.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let J=z.getFrameExtents();if(s.multiply(J),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,z.mapSize.y=r.y)),z.map===null||I===!0||D===!0){let le=this.type!==ls?{minFilter:En,magFilter:En}:{};z.map!==null&&z.map.dispose(),z.map=new Mi(s.x,s.y,le),z.map.texture.name=H.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let re=z.getViewportCount();for(let le=0;le<re;le++){let _e=z.getViewport(le);o.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),P.viewport(o),z.updateMatrices(H,le),n=z.getFrustum(),_(b,A,z.camera,H,this.type)}z.isPointLightShadow!==!0&&this.type===ls&&v(z,A),z.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,C)};function v(T,b){let A=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Mi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(b,null,A,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(b,null,A,d,x,null)}function y(T,b,A,S){let M=null,C=A.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let P=M.uuid,I=b.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let O=D[I];O===void 0&&(O=M.clone(),D[I]=O,b.addEventListener("dispose",w)),M=O}if(M.visible=b.visible,M.wireframe=b.wireframe,S===ls?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:u[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let P=i.properties.get(M);P.light=A}return M}function _(T,b,A,S,M){if(T.visible===!1)return;if(T.layers.test(b.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===ls)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,T.matrixWorld);let I=e.update(T),D=T.material;if(Array.isArray(D)){let O=I.groups;for(let F=0,H=O.length;F<H;F++){let z=O[F],J=D[z.materialIndex];if(J&&J.visible){let re=y(T,J,S,M);T.onBeforeShadow(i,T,b,A,I,re,z),i.renderBufferDirect(A,null,I,re,T,z),T.onAfterShadow(i,T,b,A,I,re,z)}}}else if(D.visible){let O=y(T,D,S,M);T.onBeforeShadow(i,T,b,A,I,O,null),i.renderBufferDirect(A,null,I,O,T,null),T.onAfterShadow(i,T,b,A,I,O,null)}}let P=T.children;for(let I=0,D=P.length;I<D;I++)_(P[I],b,A,S,M)}function w(T){T.target.removeEventListener("dispose",w);for(let A in c){let S=c[A],M=T.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var M2={[Lh]:Dh,[Nh]:Oh,[Uh]:kh,[Br]:Fh,[Dh]:Lh,[Oh]:Nh,[kh]:Uh,[Fh]:Br};function S2(i,e){function t(){let B=!1,ve=new _t,be=null,Pe=new _t(0,0,0,0);return{setMask:function(he){be!==he&&!B&&(i.colorMask(he,he,he,he),be=he)},setLocked:function(he){B=he},setClear:function(he,se,ze,it,Ct){Ct===!0&&(he*=it,se*=it,ze*=it),ve.set(he,se,ze,it),Pe.equals(ve)===!1&&(i.clearColor(he,se,ze,it),Pe.copy(ve))},reset:function(){B=!1,be=null,Pe.set(-1,0,0,0)}}}function n(){let B=!1,ve=!1,be=null,Pe=null,he=null;return{setReversed:function(se){if(ve!==se){let ze=e.get("EXT_clip_control");se?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=se;let it=he;he=null,this.setClear(it)}},getReversed:function(){return ve},setTest:function(se){se?Z(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(se){be!==se&&!B&&(i.depthMask(se),be=se)},setFunc:function(se){if(ve&&(se=M2[se]),Pe!==se){switch(se){case Lh:i.depthFunc(i.NEVER);break;case Dh:i.depthFunc(i.ALWAYS);break;case Nh:i.depthFunc(i.LESS);break;case Br:i.depthFunc(i.LEQUAL);break;case Uh:i.depthFunc(i.EQUAL);break;case Fh:i.depthFunc(i.GEQUAL);break;case Oh:i.depthFunc(i.GREATER);break;case kh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pe=se}},setLocked:function(se){B=se},setClear:function(se){he!==se&&(ve&&(se=1-se),i.clearDepth(se),he=se)},reset:function(){B=!1,be=null,Pe=null,he=null,ve=!1}}}function s(){let B=!1,ve=null,be=null,Pe=null,he=null,se=null,ze=null,it=null,Ct=null;return{setTest:function(St){B||(St?Z(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(St){ve!==St&&!B&&(i.stencilMask(St),ve=St)},setFunc:function(St,Ni,gi){(be!==St||Pe!==Ni||he!==gi)&&(i.stencilFunc(St,Ni,gi),be=St,Pe=Ni,he=gi)},setOp:function(St,Ni,gi){(se!==St||ze!==Ni||it!==gi)&&(i.stencilOp(St,Ni,gi),se=St,ze=Ni,it=gi)},setLocked:function(St){B=St},setClear:function(St){Ct!==St&&(i.clearStencil(St),Ct=St)},reset:function(){B=!1,ve=null,be=null,Pe=null,he=null,se=null,ze=null,it=null,Ct=null}}}let r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,w=null,T=null,b=new ke(0,0,0),A=0,S=!1,M=null,C=null,P=null,I=null,D=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=H>=2);let J=null,re={},le=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),fe=new _t().fromArray(le),Ke=new _t().fromArray(_e);function Xe(B,ve,be,Pe){let he=new Uint8Array(4),se=i.createTexture();i.bindTexture(B,se),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<be;ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Pe,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(ve+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return se}let $={};$[i.TEXTURE_2D]=Xe(i.TEXTURE_2D,i.TEXTURE_2D,1),$[i.TEXTURE_CUBE_MAP]=Xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[i.TEXTURE_2D_ARRAY]=Xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),$[i.TEXTURE_3D]=Xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Br),te(!1),ne(xd),Z(i.CULL_FACE),ae(Bs);function Z(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function pe(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Ve(B,ve){return u[B]!==ve?(i.bindFramebuffer(B,ve),u[B]=ve,B===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),B===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function Ce(B,ve){let be=d,Pe=!1;if(B){be=f.get(ve),be===void 0&&(be=[],f.set(ve,be));let he=B.textures;if(be.length!==he.length||be[0]!==i.COLOR_ATTACHMENT0){for(let se=0,ze=he.length;se<ze;se++)be[se]=i.COLOR_ATTACHMENT0+se;be.length=he.length,Pe=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Pe=!0);Pe&&i.drawBuffers(be)}function qe(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let ut={[sr]:i.FUNC_ADD,[gm]:i.FUNC_SUBTRACT,[xm]:i.FUNC_REVERSE_SUBTRACT};ut[ym]=i.MIN,ut[_m]=i.MAX;let N={[vm]:i.ZERO,[bm]:i.ONE,[Mm]:i.SRC_COLOR,[ah]:i.SRC_ALPHA,[Rm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[wm]:i.DST_ALPHA,[Sm]:i.ONE_MINUS_SRC_COLOR,[lh]:i.ONE_MINUS_SRC_ALPHA,[Em]:i.ONE_MINUS_DST_COLOR,[Tm]:i.ONE_MINUS_DST_ALPHA,[Cm]:i.CONSTANT_COLOR,[Im]:i.ONE_MINUS_CONSTANT_COLOR,[Pm]:i.CONSTANT_ALPHA,[Lm]:i.ONE_MINUS_CONSTANT_ALPHA};function ae(B,ve,be,Pe,he,se,ze,it,Ct,St){if(B===Bs){x===!0&&(pe(i.BLEND),x=!1);return}if(x===!1&&(Z(i.BLEND),x=!0),B!==mm){if(B!==g||St!==S){if((p!==sr||_!==sr)&&(i.blendEquation(i.FUNC_ADD),p=sr,_=sr),St)switch(B){case kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFunc(i.ONE,i.ONE);break;case _d:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $n:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _d:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}v=null,y=null,w=null,T=null,b.set(0,0,0),A=0,g=B,S=St}return}he=he||ve,se=se||be,ze=ze||Pe,(ve!==p||he!==_)&&(i.blendEquationSeparate(ut[ve],ut[he]),p=ve,_=he),(be!==v||Pe!==y||se!==w||ze!==T)&&(i.blendFuncSeparate(N[be],N[Pe],N[se],N[ze]),v=be,y=Pe,w=se,T=ze),(it.equals(b)===!1||Ct!==A)&&(i.blendColor(it.r,it.g,it.b,Ct),b.copy(it),A=Ct),g=B,S=!1}function ie(B,ve){B.side===Xt?pe(i.CULL_FACE):Z(i.CULL_FACE);let be=B.side===In;ve&&(be=!be),te(be),B.blending===kr&&B.transparent===!1?ae(Bs):ae(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let Pe=B.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ge(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function ne(B){B!==fm?(Z(i.CULL_FACE),B!==C&&(B===xd?i.cullFace(i.BACK):B===dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),C=B}function we(B){B!==P&&(F&&i.lineWidth(B),P=B)}function ge(B,ve,be){B?(Z(i.POLYGON_OFFSET_FILL),(I!==ve||D!==be)&&(i.polygonOffset(ve,be),I=ve,D=be)):pe(i.POLYGON_OFFSET_FILL)}function Te(B){B?Z(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function rt(B){B===void 0&&(B=i.TEXTURE0+O-1),J!==B&&(i.activeTexture(B),J=B)}function $e(B,ve,be){be===void 0&&(J===null?be=i.TEXTURE0+O-1:be=J);let Pe=re[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},re[be]=Pe),(Pe.type!==B||Pe.texture!==ve)&&(J!==be&&(i.activeTexture(be),J=be),i.bindTexture(B,ve||$[B]),Pe.type=B,Pe.texture=ve)}function L(){let B=re[J];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function j(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function me(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xe(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ae(B){fe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),fe.copy(B))}function Ze(B){Ke.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Ke.copy(B))}function Ge(B,ve){let be=c.get(ve);be===void 0&&(be=new WeakMap,c.set(ve,be));let Pe=be.get(B);Pe===void 0&&(Pe=i.getUniformBlockIndex(ve,B.name),be.set(B,Pe))}function Ee(B,ve){let Pe=c.get(ve).get(B);l.get(ve)!==Pe&&(i.uniformBlockBinding(ve,Pe,B.__bindingPointIndex),l.set(ve,Pe))}function ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},J=null,re={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,v=null,y=null,_=null,w=null,T=null,b=new ke(0,0,0),A=0,S=!1,M=null,C=null,P=null,I=null,D=null,fe.set(0,0,i.canvas.width,i.canvas.height),Ke.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Z,disable:pe,bindFramebuffer:Ve,drawBuffers:Ce,useProgram:qe,setBlending:ae,setMaterial:ie,setFlipSided:te,setCullFace:ne,setLineWidth:we,setPolygonOffset:ge,setScissorTest:Te,activeTexture:rt,bindTexture:$e,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:W,texImage2D:De,texImage3D:xe,updateUBOMapping:Ge,uniformBlockBinding:Ee,texStorage2D:me,texStorage3D:Oe,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:K,compressedTexSubImage3D:Ie,scissor:Ae,viewport:Ze,reset:ot}}function w2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,E){return d?new OffscreenCanvas(L,E):Qo("canvas")}function x(L,E,W){let j=1,Q=$e(L);if((Q.width>W||Q.height>W)&&(j=W/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let K=Math.floor(j*Q.width),Ie=Math.floor(j*Q.height);u===void 0&&(u=m(K,Ie));let me=E?m(K,Ie):u;return me.width=K,me.height=Ie,me.getContext("2d").drawImage(L,0,0,K,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+K+"x"+Ie+")."),me}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,E,W,j,Q=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let K=E;if(E===i.RED&&(W===i.FLOAT&&(K=i.R32F),W===i.HALF_FLOAT&&(K=i.R16F),W===i.UNSIGNED_BYTE&&(K=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.R8UI),W===i.UNSIGNED_SHORT&&(K=i.R16UI),W===i.UNSIGNED_INT&&(K=i.R32UI),W===i.BYTE&&(K=i.R8I),W===i.SHORT&&(K=i.R16I),W===i.INT&&(K=i.R32I)),E===i.RG&&(W===i.FLOAT&&(K=i.RG32F),W===i.HALF_FLOAT&&(K=i.RG16F),W===i.UNSIGNED_BYTE&&(K=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RG8UI),W===i.UNSIGNED_SHORT&&(K=i.RG16UI),W===i.UNSIGNED_INT&&(K=i.RG32UI),W===i.BYTE&&(K=i.RG8I),W===i.SHORT&&(K=i.RG16I),W===i.INT&&(K=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGB8UI),W===i.UNSIGNED_SHORT&&(K=i.RGB16UI),W===i.UNSIGNED_INT&&(K=i.RGB32UI),W===i.BYTE&&(K=i.RGB8I),W===i.SHORT&&(K=i.RGB16I),W===i.INT&&(K=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),W===i.UNSIGNED_INT&&(K=i.RGBA32UI),W===i.BYTE&&(K=i.RGBA8I),W===i.SHORT&&(K=i.RGBA16I),W===i.INT&&(K=i.RGBA32I)),E===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),E===i.RGBA){let Ie=Q?dl:yt.getTransfer(j);W===i.FLOAT&&(K=i.RGBA32F),W===i.HALF_FLOAT&&(K=i.RGBA16F),W===i.UNSIGNED_BYTE&&(K=Ie===Ft?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function _(L,E){let W;return L?E===null||E===ur||E===ma?W=i.DEPTH24_STENCIL8:E===Ai?W=i.DEPTH32F_STENCIL8:E===da&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ur||E===ma?W=i.DEPTH_COMPONENT24:E===Ai?W=i.DEPTH_COMPONENT32F:E===da&&(W=i.DEPTH_COMPONENT16),W}function w(L,E){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==En&&L.minFilter!==Rn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function T(L){let E=L.target;E.removeEventListener("dispose",T),A(E),E.isVideoTexture&&h.delete(E)}function b(L){let E=L.target;E.removeEventListener("dispose",b),M(E)}function A(L){let E=n.get(L);if(E.__webglInit===void 0)return;let W=L.source,j=f.get(W);if(j){let Q=j[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&S(L),Object.keys(j).length===0&&f.delete(W)}n.remove(L)}function S(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let W=L.source,j=f.get(W);delete j[E.__cacheKey],o.memory.textures--}function M(L){let E=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let Q=0;Q<E.__webglFramebuffer[j].length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[j][Q]);else i.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)i.deleteFramebuffer(E.__webglFramebuffer[j]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=L.textures;for(let j=0,Q=W.length;j<Q;j++){let K=n.get(W[j]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(W[j])}n.remove(L)}let C=0;function P(){C=0}function I(){let L=C;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),C+=1,L}function D(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function O(L,E){let W=n.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&W.__version!==L.version){let j=L.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(W,L,E);return}}else L.isExternalTexture&&(W.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function F(L,E){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){$(W,L,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function H(L,E){let W=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&W.__version!==L.version){$(W,L,E);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function z(L,E){let W=n.get(L);if(L.version>0&&W.__version!==L.version){Z(W,L,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}let J={[es]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Jo]:i.MIRRORED_REPEAT},re={[En]:i.NEAREST,[Hh]:i.NEAREST_MIPMAP_NEAREST,[ro]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},le={[Zm]:i.NEVER,[ng]:i.ALWAYS,[Jm]:i.LESS,[Id]:i.LEQUAL,[$m]:i.EQUAL,[tg]:i.GEQUAL,[Qm]:i.GREATER,[eg]:i.NOTEQUAL};function _e(L,E){if(E.type===Ai&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Rn||E.magFilter===fa||E.magFilter===ro||E.magFilter===fi||E.minFilter===Rn||E.minFilter===fa||E.minFilter===ro||E.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,J[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,J[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,J[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,re[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,re[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===En||E.minFilter!==ro&&E.minFilter!==fi||E.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function fe(L,E){let W=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",T));let j=E.source,Q=f.get(j);Q===void 0&&(Q={},f.set(j,Q));let K=D(E);if(K!==L.__cacheKey){Q[K]===void 0&&(Q[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),Q[K].usedTimes++;let Ie=Q[L.__cacheKey];Ie!==void 0&&(Q[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&S(E)),L.__cacheKey=K,L.__webglTexture=Q[K].texture}return W}function Ke(L,E,W){return Math.floor(Math.floor(L/W)/E)}function Xe(L,E,W,j){let K=L.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,W,j,E.data);else{K.sort((xe,Ae)=>xe.start-Ae.start);let Ie=0;for(let xe=1;xe<K.length;xe++){let Ae=K[Ie],Ze=K[xe],Ge=Ae.start+Ae.count,Ee=Ke(Ze.start,E.width,4),ot=Ke(Ae.start,E.width,4);Ze.start<=Ge+1&&Ee===ot&&Ke(Ze.start+Ze.count-1,E.width,4)===Ee?Ae.count=Math.max(Ae.count,Ze.start+Ze.count-Ae.start):(++Ie,K[Ie]=Ze)}K.length=Ie+1;let me=i.getParameter(i.UNPACK_ROW_LENGTH),Oe=i.getParameter(i.UNPACK_SKIP_PIXELS),De=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let xe=0,Ae=K.length;xe<Ae;xe++){let Ze=K[xe],Ge=Math.floor(Ze.start/4),Ee=Math.ceil(Ze.count/4),ot=Ge%E.width,B=Math.floor(Ge/E.width),ve=Ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),t.texSubImage2D(i.TEXTURE_2D,0,ot,B,ve,be,W,j,E.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),i.pixelStorei(i.UNPACK_SKIP_ROWS,De)}}function $(L,E,W){let j=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(j=i.TEXTURE_3D);let Q=fe(L,E),K=E.source;t.bindTexture(j,L.__webglTexture,i.TEXTURE0+W);let Ie=n.get(K);if(K.version!==Ie.__version||Q===!0){t.activeTexture(i.TEXTURE0+W);let me=yt.getPrimaries(yt.workingColorSpace),Oe=E.colorSpace===Vs?null:yt.getPrimaries(E.colorSpace),De=E.colorSpace===Vs||me===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let xe=x(E.image,!1,s.maxTextureSize);xe=rt(E,xe);let Ae=r.convert(E.format,E.colorSpace),Ze=r.convert(E.type),Ge=y(E.internalFormat,Ae,Ze,E.colorSpace,E.isVideoTexture);_e(j,E);let Ee,ot=E.mipmaps,B=E.isVideoTexture!==!0,ve=Ie.__version===void 0||Q===!0,be=K.dataReady,Pe=w(E,xe);if(E.isDepthTexture)Ge=_(E.format===ga,E.type),ve&&(B?t.texStorage2D(i.TEXTURE_2D,1,Ge,xe.width,xe.height):t.texImage2D(i.TEXTURE_2D,0,Ge,xe.width,xe.height,0,Ae,Ze,null));else if(E.isDataTexture)if(ot.length>0){B&&ve&&t.texStorage2D(i.TEXTURE_2D,Pe,Ge,ot[0].width,ot[0].height);for(let he=0,se=ot.length;he<se;he++)Ee=ot[he],B?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,he,Ge,Ee.width,Ee.height,0,Ae,Ze,Ee.data);E.generateMipmaps=!1}else B?(ve&&t.texStorage2D(i.TEXTURE_2D,Pe,Ge,xe.width,xe.height),be&&Xe(E,xe,Ae,Ze)):t.texImage2D(i.TEXTURE_2D,0,Ge,xe.width,xe.height,0,Ae,Ze,xe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ge,ot[0].width,ot[0].height,xe.depth);for(let he=0,se=ot.length;he<se;he++)if(Ee=ot[he],E.format!==di)if(Ae!==null)if(B){if(be)if(E.layerUpdates.size>0){let ze=kd(Ee.width,Ee.height,E.format,E.type);for(let it of E.layerUpdates){let Ct=Ee.data.subarray(it*ze/Ee.data.BYTES_PER_ELEMENT,(it+1)*ze/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,it,Ee.width,Ee.height,1,Ae,Ct)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,xe.depth,Ae,Ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,Ge,Ee.width,Ee.height,xe.depth,0,Ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,Ee.width,Ee.height,xe.depth,Ae,Ze,Ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,Ge,Ee.width,Ee.height,xe.depth,0,Ae,Ze,Ee.data)}else{B&&ve&&t.texStorage2D(i.TEXTURE_2D,Pe,Ge,ot[0].width,ot[0].height);for(let he=0,se=ot.length;he<se;he++)Ee=ot[he],E.format!==di?Ae!==null?B?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ee.data):t.compressedTexImage2D(i.TEXTURE_2D,he,Ge,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ee.width,Ee.height,Ae,Ze,Ee.data):t.texImage2D(i.TEXTURE_2D,he,Ge,Ee.width,Ee.height,0,Ae,Ze,Ee.data)}else if(E.isDataArrayTexture)if(B){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,Ge,xe.width,xe.height,xe.depth),be)if(E.layerUpdates.size>0){let he=kd(xe.width,xe.height,E.format,E.type);for(let se of E.layerUpdates){let ze=xe.data.subarray(se*he/xe.data.BYTES_PER_ELEMENT,(se+1)*he/xe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,se,xe.width,xe.height,1,Ae,Ze,ze)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Ze,xe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ge,xe.width,xe.height,xe.depth,0,Ae,Ze,xe.data);else if(E.isData3DTexture)B?(ve&&t.texStorage3D(i.TEXTURE_3D,Pe,Ge,xe.width,xe.height,xe.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Ae,Ze,xe.data)):t.texImage3D(i.TEXTURE_3D,0,Ge,xe.width,xe.height,xe.depth,0,Ae,Ze,xe.data);else if(E.isFramebufferTexture){if(ve)if(B)t.texStorage2D(i.TEXTURE_2D,Pe,Ge,xe.width,xe.height);else{let he=xe.width,se=xe.height;for(let ze=0;ze<Pe;ze++)t.texImage2D(i.TEXTURE_2D,ze,Ge,he,se,0,Ae,Ze,null),he>>=1,se>>=1}}else if(ot.length>0){if(B&&ve){let he=$e(ot[0]);t.texStorage2D(i.TEXTURE_2D,Pe,Ge,he.width,he.height)}for(let he=0,se=ot.length;he<se;he++)Ee=ot[he],B?be&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,Ae,Ze,Ee):t.texImage2D(i.TEXTURE_2D,he,Ge,Ae,Ze,Ee);E.generateMipmaps=!1}else if(B){if(ve){let he=$e(xe);t.texStorage2D(i.TEXTURE_2D,Pe,Ge,he.width,he.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Ze,xe)}else t.texImage2D(i.TEXTURE_2D,0,Ge,Ae,Ze,xe);g(E)&&p(j),Ie.__version=K.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Z(L,E,W){if(E.image.length!==6)return;let j=fe(L,E),Q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+W);let K=n.get(Q);if(Q.version!==K.__version||j===!0){t.activeTexture(i.TEXTURE0+W);let Ie=yt.getPrimaries(yt.workingColorSpace),me=E.colorSpace===Vs?null:yt.getPrimaries(E.colorSpace),Oe=E.colorSpace===Vs||Ie===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let De=E.isCompressedTexture||E.image[0].isCompressedTexture,xe=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let se=0;se<6;se++)!De&&!xe?Ae[se]=x(E.image[se],!0,s.maxCubemapSize):Ae[se]=xe?E.image[se].image:E.image[se],Ae[se]=rt(E,Ae[se]);let Ze=Ae[0],Ge=r.convert(E.format,E.colorSpace),Ee=r.convert(E.type),ot=y(E.internalFormat,Ge,Ee,E.colorSpace),B=E.isVideoTexture!==!0,ve=K.__version===void 0||j===!0,be=Q.dataReady,Pe=w(E,Ze);_e(i.TEXTURE_CUBE_MAP,E);let he;if(De){B&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ot,Ze.width,Ze.height);for(let se=0;se<6;se++){he=Ae[se].mipmaps;for(let ze=0;ze<he.length;ze++){let it=he[ze];E.format!==di?Ge!==null?B?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,0,0,it.width,it.height,Ge,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,ot,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,0,0,it.width,it.height,Ge,Ee,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze,ot,it.width,it.height,0,Ge,Ee,it.data)}}}else{if(he=E.mipmaps,B&&ve){he.length>0&&Pe++;let se=$e(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pe,ot,se.width,se.height)}for(let se=0;se<6;se++)if(xe){B?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ae[se].width,Ae[se].height,Ge,Ee,Ae[se].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Ae[se].width,Ae[se].height,0,Ge,Ee,Ae[se].data);for(let ze=0;ze<he.length;ze++){let Ct=he[ze].image[se].image;B?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,0,0,Ct.width,Ct.height,Ge,Ee,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,ot,Ct.width,Ct.height,0,Ge,Ee,Ct.data)}}else{B?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,0,0,Ge,Ee,Ae[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0,ot,Ge,Ee,Ae[se]);for(let ze=0;ze<he.length;ze++){let it=he[ze];B?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,0,0,Ge,Ee,it.image[se]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze+1,ot,Ge,Ee,it.image[se])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),K.__version=Q.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function pe(L,E,W,j,Q,K){let Ie=r.convert(W.format,W.colorSpace),me=r.convert(W.type),Oe=y(W.internalFormat,Ie,me,W.colorSpace),De=n.get(E),xe=n.get(W);if(xe.__renderTarget=E,!De.__hasExternalTextures){let Ae=Math.max(1,E.width>>K),Ze=Math.max(1,E.height>>K);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,K,Oe,Ae,Ze,E.depth,0,Ie,me,null):t.texImage2D(Q,K,Oe,Ae,Ze,0,Ie,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,Q,xe.__webglTexture,0,we(E)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,Q,xe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(L,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let j=E.depthTexture,Q=j&&j.isDepthTexture?j.type:null,K=_(E.stencilBuffer,Q),Ie=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=we(E);ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,K,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,K,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,L)}else{let j=E.textures;for(let Q=0;Q<j.length;Q++){let K=j[Q],Ie=r.convert(K.format,K.colorSpace),me=r.convert(K.type),Oe=y(K.internalFormat,Ie,me,K.colorSpace),De=we(E);W&&ge(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Oe,E.width,E.height):ge(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,De,Oe,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Oe,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(E.depthTexture);j.__renderTarget=E,(!j.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let Q=j.__webglTexture,K=we(E);if(E.depthTexture.format===$o)ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(E.depthTexture.format===ga)ge(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function qe(L){let E=n.get(L),W=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let j=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),j){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=j}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let j=L.texture.mipmaps;j&&j.length>0?Ce(E.__webglFramebuffer[0],L):Ce(E.__webglFramebuffer,L)}else if(W){E.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[j]),E.__webglDepthbuffer[j]===void 0)E.__webglDepthbuffer[j]=i.createRenderbuffer(),Ve(E.__webglDepthbuffer[j],L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}else{let j=L.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Ve(E.__webglDepthbuffer,L,!1);else{let Q=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,K)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(L,E,W){let j=n.get(L);E!==void 0&&pe(j.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&qe(L)}function N(L){let E=L.texture,W=n.get(L),j=n.get(E);L.addEventListener("dispose",b);let Q=L.textures,K=L.isWebGLCubeRenderTarget===!0,Ie=Q.length>1;if(Ie||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=E.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[me]=[];for(let Oe=0;Oe<E.mipmaps.length;Oe++)W.__webglFramebuffer[me][Oe]=i.createFramebuffer()}else W.__webglFramebuffer[me]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let me=0;me<E.mipmaps.length;me++)W.__webglFramebuffer[me]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let me=0,Oe=Q.length;me<Oe;me++){let De=n.get(Q[me]);De.__webglTexture===void 0&&(De.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ge(L)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let me=0;me<Q.length;me++){let Oe=Q[me];W.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[me]);let De=r.convert(Oe.format,Oe.colorSpace),xe=r.convert(Oe.type),Ae=y(Oe.internalFormat,De,xe,Oe.colorSpace,L.isXRRenderTarget===!0),Ze=we(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ae,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,W.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(W.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),_e(i.TEXTURE_CUBE_MAP,E);for(let me=0;me<6;me++)if(E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)pe(W.__webglFramebuffer[me][Oe],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,Oe);else pe(W.__webglFramebuffer[me],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,Oe=Q.length;me<Oe;me++){let De=Q[me],xe=n.get(De),Ae=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),_e(Ae,De),pe(W.__webglFramebuffer,L,De,i.COLOR_ATTACHMENT0+me,Ae,0),g(De)&&p(Ae)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(me=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,j.__webglTexture),_e(me,E),E.mipmaps&&E.mipmaps.length>0)for(let Oe=0;Oe<E.mipmaps.length;Oe++)pe(W.__webglFramebuffer[Oe],L,E,i.COLOR_ATTACHMENT0,me,Oe);else pe(W.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,me,0);g(E)&&p(me),t.unbindTexture()}L.depthBuffer&&qe(L)}function ae(L){let E=L.textures;for(let W=0,j=E.length;W<j;W++){let Q=E[W];if(g(Q)){let K=v(L),Ie=n.get(Q).__webglTexture;t.bindTexture(K,Ie),p(K),t.unbindTexture()}}}let ie=[],te=[];function ne(L){if(L.samples>0){if(ge(L)===!1){let E=L.textures,W=L.width,j=L.height,Q=i.COLOR_BUFFER_BIT,K=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(L),me=E.length>1;if(me)for(let De=0;De<E.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);let Oe=L.texture.mipmaps;Oe&&Oe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let De=0;De<E.length;De++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let xe=n.get(E[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,W,j,0,0,W,j,Q,i.NEAREST),l===!0&&(ie.length=0,te.length=0,ie.push(i.COLOR_ATTACHMENT0+De),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ie.push(K),te.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let De=0;De<E.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[De]);let xe=n.get(E[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function we(L){return Math.min(s.maxSamples,L.samples)}function ge(L){let E=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Te(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function rt(L,E){let W=L.colorSpace,j=L.format,Q=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||W!==Cn&&W!==Vs&&(yt.getTransfer(W)===Ft?(j!==di||Q!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=H,this.setTextureCube=z,this.rebindTextures=ut,this.setupRenderTarget=N,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ge}function T2(i,e){function t(n,s=Vs){let r,o=yt.getTransfer(s);if(n===Vi)return i.UNSIGNED_BYTE;if(n===Wh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Md)return i.BYTE;if(n===Sd)return i.SHORT;if(n===da)return i.UNSIGNED_SHORT;if(n===Gh)return i.INT;if(n===ur)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===pa)return i.HALF_FLOAT;if(n===Ad)return i.ALPHA;if(n===Ed)return i.RGB;if(n===di)return i.RGBA;if(n===$o)return i.DEPTH_COMPONENT;if(n===ga)return i.DEPTH_STENCIL;if(n===xa)return i.RED;if(n===qh)return i.RED_INTEGER;if(n===Rd)return i.RG;if(n===Yh)return i.RG_INTEGER;if(n===jh)return i.RGBA_INTEGER;if(n===jl||n===Kl||n===Zl||n===Jl)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Kl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Zl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kh||n===Zh||n===Jh||n===$h)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$h)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qh||n===eu||n===tu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qh||n===eu)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nu||n===iu||n===su||n===ru||n===ou||n===au||n===lu||n===cu||n===hu||n===uu||n===fu||n===du||n===pu||n===mu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===iu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===su)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ru)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ou)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===au)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===cu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===du)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mu)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gu||n===xu||n===yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===gu)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_u||n===vu||n===bu||n===Mu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_u)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ma?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var A2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E2=`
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

}`,Jd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ml(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:A2,fragmentShader:E2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$d=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Jd,p={},v=t.getContextAttributes(),y=null,_=null,w=[],T=[],b=new de,A=null,S=new dn;S.viewport=new _t;let M=new dn;M.viewport=new _t;let C=[S,M],P=new Ch,I=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Z=w[$];return Z===void 0&&(Z=new ia,w[$]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function($){let Z=w[$];return Z===void 0&&(Z=new ia,w[$]=Z),Z.getGripSpace()},this.getHand=function($){let Z=w[$];return Z===void 0&&(Z=new ia,w[$]=Z),Z.getHandSpace()};function O($){let Z=T.indexOf($.inputSource);if(Z===-1)return;let pe=w[Z];pe!==void 0&&(pe.update($.inputSource,$.frame,c||o),pe.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let $=0;$<w.length;$++){let Z=T[$];Z!==null&&(T[$]=null,w[$].disconnect(Z))}I=null,D=null,g.reset();for(let $ in p)delete p[$];e.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ve=null,Ce=null;v.depth&&(Ce=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?ga:$o,Ve=v.stencil?ma:ur);let qe={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Mi(f.textureWidth,f.textureHeight,{format:di,type:Vi,depthTexture:new bl(f.textureWidth,f.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,pe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Mi(d.framebufferWidth,d.framebufferHeight,{format:di,type:Vi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Xe.setContext(s),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H($){for(let Z=0;Z<$.removed.length;Z++){let pe=$.removed[Z],Ve=T.indexOf(pe);Ve>=0&&(T[Ve]=null,w[Ve].disconnect(pe))}for(let Z=0;Z<$.added.length;Z++){let pe=$.added[Z],Ve=T.indexOf(pe);if(Ve===-1){for(let qe=0;qe<w.length;qe++)if(qe>=T.length){T.push(pe),Ve=qe;break}else if(T[qe]===null){T[qe]=pe,Ve=qe;break}if(Ve===-1)break}let Ce=w[Ve];Ce&&Ce.connect(pe)}}let z=new U,J=new U;function re($,Z,pe){z.setFromMatrixPosition(Z.matrixWorld),J.setFromMatrixPosition(pe.matrixWorld);let Ve=z.distanceTo(J),Ce=Z.projectionMatrix.elements,qe=pe.projectionMatrix.elements,ut=Ce[14]/(Ce[10]-1),N=Ce[14]/(Ce[10]+1),ae=(Ce[9]+1)/Ce[5],ie=(Ce[9]-1)/Ce[5],te=(Ce[8]-1)/Ce[0],ne=(qe[8]+1)/qe[0],we=ut*te,ge=ut*ne,Te=Ve/(-te+ne),rt=Te*-te;if(Z.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(rt),$.translateZ(Te),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ce[10]===-1)$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let $e=ut+Te,L=N+Te,E=we-rt,W=ge+(Ve-rt),j=ae*N/L*$e,Q=ie*N/L*$e;$.projectionMatrix.makePerspective(E,W,j,Q,$e,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function le($,Z){Z===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Z.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Z=$.near,pe=$.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(pe=g.depthFar)),P.near=M.near=S.near=Z,P.far=M.far=S.far=pe,(I!==P.near||D!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),I=P.near,D=P.far),P.layers.mask=$.layers.mask|6,S.layers.mask=P.layers.mask&3,M.layers.mask=P.layers.mask&5;let Ve=$.parent,Ce=P.cameras;le(P,Ve);for(let qe=0;qe<Ce.length;qe++)le(Ce[qe],Ve);Ce.length===2?re(P,S,M):P.projectionMatrix.copy(S.projectionMatrix),_e($,P,Ve)};function _e($,Z,pe){pe===null?$.matrix.copy(Z.matrixWorld):($.matrix.copy(pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(Z.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Z.projectionMatrix),$.projectionMatrixInverse.copy(Z.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Hr*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return p[$]};let fe=null;function Ke($,Z){if(h=Z.getViewerPose(c||o),m=Z,h!==null){let pe=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let Ve=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,Ve=!0);for(let N=0;N<pe.length;N++){let ae=pe[N],ie=null;if(d!==null)ie=d.getViewport(ae);else{let ne=u.getViewSubImage(f,ae);ie=ne.viewport,N===0&&(e.setRenderTargetTextures(_,ne.colorTexture,ne.depthStencilTexture),e.setRenderTarget(_))}let te=C[N];te===void 0&&(te=new dn,te.layers.enable(N),te.viewport=new _t,C[N]=te),te.matrix.fromArray(ae.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ae.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ie.x,ie.y,ie.width,ie.height),N===0&&(P.matrix.copy(te.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ve===!0&&P.cameras.push(te)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let N=u.getDepthInformation(pe[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Ce&&Ce.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let N=0;N<pe.length;N++){let ae=pe[N].camera;if(ae){let ie=p[ae];ie||(ie=new Ml,p[ae]=ie);let te=u.getCameraImage(ae);ie.sourceTexture=te}}}}for(let pe=0;pe<w.length;pe++){let Ve=T[pe],Ce=w[pe];Ve!==null&&Ce!==void 0&&Ce.update(Ve,Z,c||o)}fe&&fe($,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),m=null}let Xe=new Og;Xe.setAnimationLoop(Ke),this.setAnimationLoop=function($){fe=$},this.dispose=function(){}}},lo=new Kn,R2=new st;function C2(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Nd(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,v,y):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let v=e.get(p),y=v.envMap,_=v.envMapRotation;y&&(g.envMap.value=y,lo.copy(_),lo.x*=-1,lo.y*=-1,lo.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(lo.y*=-1,lo.z*=-1),g.envMapRotation.value.setFromMatrix4(R2.makeRotationFromEuler(lo)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,v,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let v=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I2(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(m(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",g));let w=y.program;n.updateUBOMapping(v,w);let T=e.render.frame;r[v.id]!==T&&(f(v),r[v.id]=T)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),w=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,w=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,b=_.length;T<b;T++){let A=Array.isArray(_[T])?_[T]:[_[T]];for(let S=0,M=A.length;S<M;S++){let C=A[S];if(d(C,T,S,w)===!0){let P=C.__offset,I=Array.isArray(C.value)?C.value:[C.value],D=0;for(let O=0;O<I.length;O++){let F=I[O],H=x(F);typeof F=="number"||typeof F=="boolean"?(C.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+D,C.__data)):F.isMatrix3?(C.__data[0]=F.elements[0],C.__data[1]=F.elements[1],C.__data[2]=F.elements[2],C.__data[3]=0,C.__data[4]=F.elements[3],C.__data[5]=F.elements[4],C.__data[6]=F.elements[5],C.__data[7]=0,C.__data[8]=F.elements[6],C.__data[9]=F.elements[7],C.__data[10]=F.elements[8],C.__data[11]=0):(F.toArray(C.__data,D),D+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,w){let T=v.value,b=y+"_"+_;if(w[b]===void 0)return typeof T=="number"||typeof T=="boolean"?w[b]=T:w[b]=T.clone(),!0;{let A=w[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return w[b]=T,!0}else if(A.equals(T)===!1)return A.copy(T),!0}return!1}function m(v){let y=v.uniforms,_=0,w=16;for(let b=0,A=y.length;b<A;b++){let S=Array.isArray(y[b])?y[b]:[y[b]];for(let M=0,C=S.length;M<C;M++){let P=S[M],I=Array.isArray(P.value)?P.value:[P.value];for(let D=0,O=I.length;D<O;D++){let F=I[D],H=x(F),z=_%w,J=z%H.boundary,re=z+J;_+=J,re!==0&&w-re<H.storage&&(_+=w-re),P.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=H.storage}}}let T=_%w;return T>0&&(_+=w-T),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function g(v){let y=v.target;y.removeEventListener("dispose",g);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Cu=class{constructor(e={}){let{canvas:t=ig(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,v=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,w=!1;this._outputColorSpace=on;let T=0,b=0,A=null,S=-1,M=null,C=new _t,P=new _t,I=null,D=new ke(0),O=0,F=t.width,H=t.height,z=1,J=null,re=null,le=new _t(0,0,F,H),_e=new _t(0,0,F,H),fe=!1,Ke=new ra,Xe=!1,$=!1,Z=new st,pe=new U,Ve=new _t,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qe=!1;function ut(){return A===null?z:1}let N=n;function ae(R,V){return t.getContext(R,V)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){let V="webgl2";if(N=ae(V,R),N===null)throw ae(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ie,te,ne,we,ge,Te,rt,$e,L,E,W,j,Q,K,Ie,me,Oe,De,xe,Ae,Ze,Ge,Ee,ot;function B(){ie=new jb(N),ie.init(),Ge=new T2(N,ie),te=new Vb(N,ie,e,Ge),ne=new S2(N,ie),te.reversedDepthBuffer&&f&&ne.buffers.depth.setReversed(!0),we=new Jb(N),ge=new h2,Te=new w2(N,ie,ne,ge,te,Ge,we),rt=new Gb(_),$e=new Yb(_),L=new i_(N),Ee=new Bb(N,L),E=new Kb(N,L,we,Ee),W=new Qb(N,E,L,we),xe=new $b(N,te,Te),me=new Hb(ge),j=new c2(_,rt,$e,ie,te,Ee,me),Q=new C2(_,ge),K=new f2,Ie=new y2(ie),De=new kb(_,rt,$e,ne,W,d,l),Oe=new b2(_,W,te),ot=new I2(N,we,te,ne),Ae=new zb(N,ie,we),Ze=new Zb(N,ie,we),we.programs=j.programs,_.capabilities=te,_.extensions=ie,_.properties=ge,_.renderLists=K,_.shadowMap=Oe,_.state=ne,_.info=we}B();let ve=new $d(_,N);this.xr=ve,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let R=ie.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=ie.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(R){R!==void 0&&(z=R,this.setSize(F,H,!1))},this.getSize=function(R){return R.set(F,H)},this.setSize=function(R,V,q=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,H=V,t.width=Math.floor(R*z),t.height=Math.floor(V*z),q===!0&&(t.style.width=R+"px",t.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(F*z,H*z).floor()},this.setDrawingBufferSize=function(R,V,q){F=R,H=V,z=q,t.width=Math.floor(R*q),t.height=Math.floor(V*q),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,V,q,Y){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,V,q,Y),ne.viewport(C.copy(le).multiplyScalar(z).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,V,q,Y){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,V,q,Y),ne.scissor(P.copy(_e).multiplyScalar(z).round())},this.getScissorTest=function(){return fe},this.setScissorTest=function(R){ne.setScissorTest(fe=R)},this.setOpaqueSort=function(R){J=R},this.setTransparentSort=function(R){re=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,q=!0){let Y=0;if(R){let G=!1;if(A!==null){let ye=A.texture.format;G=ye===jh||ye===Yh||ye===qh}if(G){let ye=A.texture.type,Le=ye===Vi||ye===ur||ye===da||ye===ma||ye===Wh||ye===Xh,He=De.getClearColor(),Fe=De.getClearAlpha(),Qe=He.r,tt=He.g,Ye=He.b;Le?(m[0]=Qe,m[1]=tt,m[2]=Ye,m[3]=Fe,N.clearBufferuiv(N.COLOR,0,m)):(x[0]=Qe,x[1]=tt,x[2]=Ye,x[3]=Fe,N.clearBufferiv(N.COLOR,0,x))}else Y|=N.COLOR_BUFFER_BIT}V&&(Y|=N.DEPTH_BUFFER_BIT),q&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),De.dispose(),K.dispose(),Ie.dispose(),ge.dispose(),rt.dispose(),$e.dispose(),W.dispose(),Ee.dispose(),ot.dispose(),j.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",gi),ve.removeEventListener("sessionend",Cc),Ss.stop()};function be(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let R=we.autoReset,V=Oe.enabled,q=Oe.autoUpdate,Y=Oe.needsUpdate,G=Oe.type;B(),we.autoReset=R,Oe.enabled=V,Oe.autoUpdate=q,Oe.needsUpdate=Y,Oe.type=G}function he(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function se(R){let V=R.target;V.removeEventListener("dispose",se),ze(V)}function ze(R){it(R),ge.remove(R)}function it(R){let V=ge.get(R).programs;V!==void 0&&(V.forEach(function(q){j.releaseProgram(q)}),R.isShaderMaterial&&j.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,q,Y,G,ye){V===null&&(V=Ce);let Le=G.isMesh&&G.matrixWorld.determinant()<0,He=Nt(R,V,q,Y,G);ne.setMaterial(Y,Le);let Fe=q.index,Qe=1;if(Y.wireframe===!0){if(Fe=E.getWireframeAttribute(q),Fe===void 0)return;Qe=2}let tt=q.drawRange,Ye=q.attributes.position,xt=tt.start*Qe,zt=(tt.start+tt.count)*Qe;ye!==null&&(xt=Math.max(xt,ye.start*Qe),zt=Math.min(zt,(ye.start+ye.count)*Qe)),Fe!==null?(xt=Math.max(xt,0),zt=Math.min(zt,Fe.count)):Ye!=null&&(xt=Math.max(xt,0),zt=Math.min(zt,Ye.count));let nn=zt-xt;if(nn<0||nn===1/0)return;Ee.setup(G,Y,He,q,Fe);let qt,Gt=Ae;if(Fe!==null&&(qt=L.get(Fe),Gt=Ze,Gt.setIndex(qt)),G.isMesh)Y.wireframe===!0?(ne.setLineWidth(Y.wireframeLinewidth*ut()),Gt.setMode(N.LINES)):Gt.setMode(N.TRIANGLES);else if(G.isLine){let Je=Y.linewidth;Je===void 0&&(Je=1),ne.setLineWidth(Je*ut()),G.isLineSegments?Gt.setMode(N.LINES):G.isLineLoop?Gt.setMode(N.LINE_LOOP):Gt.setMode(N.LINE_STRIP)}else G.isPoints?Gt.setMode(N.POINTS):G.isSprite&&Gt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ea("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Gt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))Gt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Je=G._multiDrawStarts,Jt=G._multiDrawCounts,wt=G._multiDrawCount,ri=Fe?L.get(Fe).bytesPerElement:1,Po=ge.get(Y).currentProgram.getUniforms();for(let oi=0;oi<wt;oi++)Po.setValue(N,"_gl_DrawID",oi),Gt.render(Je[oi]/ri,Jt[oi])}else if(G.isInstancedMesh)Gt.renderInstances(xt,nn,G.count);else if(q.isInstancedBufferGeometry){let Je=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Jt=Math.min(q.instanceCount,Je);Gt.renderInstances(xt,nn,Jt)}else Gt.render(xt,nn)};function Ct(R,V,q){R.transparent===!0&&R.side===Xt&&R.forceSinglePass===!1?(R.side=In,R.needsUpdate=!0,ue(R,V,q),R.side=ci,R.needsUpdate=!0,ue(R,V,q),R.side=Xt):ue(R,V,q)}this.compile=function(R,V,q=null){q===null&&(q=R),p=Ie.get(q),p.init(V),y.push(p),q.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==q&&R.traverseVisible(function(G){G.isLight&&G.layers.test(V.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();let Y=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ye=G.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let He=ye[Le];Ct(He,q,G),Y.add(He)}else Ct(ye,q,G),Y.add(ye)}),p=y.pop(),Y},this.compileAsync=function(R,V,q=null){let Y=this.compile(R,V,q);return new Promise(G=>{function ye(){if(Y.forEach(function(Le){ge.get(Le).currentProgram.isReady()&&Y.delete(Le)}),Y.size===0){G(R);return}setTimeout(ye,10)}ie.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let St=null;function Ni(R){St&&St(R)}function gi(){Ss.stop()}function Cc(){Ss.start()}let Ss=new Og;Ss.setAnimationLoop(Ni),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(R){St=R,ve.setAnimationLoop(R),R===null?Ss.stop():Ss.start()},ve.addEventListener("sessionstart",gi),ve.addEventListener("sessionend",Cc),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(V),V=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(_,R,V,A),p=Ie.get(R,y.length),p.init(V),y.push(p),Z.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Ke.setFromProjectionMatrix(Z,Bi,V.reversedDepth),$=this.localClippingEnabled,Xe=me.init(this.clippingPlanes,$),g=K.get(R,v.length),g.init(),v.push(g),ve.enabled===!0&&ve.isPresenting===!0){let ye=_.xr.getDepthSensingMesh();ye!==null&&k(ye,V,-1/0,_.sortObjects)}k(R,V,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(J,re),qe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,qe&&De.addToRenderList(g,R),this.info.render.frame++,Xe===!0&&me.beginShadows();let q=p.state.shadowsArray;Oe.render(q,R,V),Xe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,G=g.transmissive;if(p.setupLights(),V.isArrayCamera){let ye=V.cameras;if(G.length>0)for(let Le=0,He=ye.length;Le<He;Le++){let Fe=ye[Le];ee(Y,G,R,Fe)}qe&&De.render(R);for(let Le=0,He=ye.length;Le<He;Le++){let Fe=ye[Le];X(g,R,Fe,Fe.viewport)}}else G.length>0&&ee(Y,G,R,V),qe&&De.render(R),X(g,R,V);A!==null&&b===0&&(Te.updateMultisampleRenderTarget(A),Te.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(_,R,V),Ee.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],Xe===!0&&me.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function k(R,V,q,Y){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Ke.intersectsSprite(R)){Y&&Ve.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Z);let Le=W.update(R),He=R.material;He.visible&&g.push(R,Le,He,q,Ve.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Ke.intersectsObject(R))){let Le=W.update(R),He=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ve.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Ve.copy(Le.boundingSphere.center)),Ve.applyMatrix4(R.matrixWorld).applyMatrix4(Z)),Array.isArray(He)){let Fe=Le.groups;for(let Qe=0,tt=Fe.length;Qe<tt;Qe++){let Ye=Fe[Qe],xt=He[Ye.materialIndex];xt&&xt.visible&&g.push(R,Le,xt,q,Ve.z,Ye)}}else He.visible&&g.push(R,Le,He,q,Ve.z,null)}}let ye=R.children;for(let Le=0,He=ye.length;Le<He;Le++)k(ye[Le],V,q,Y)}function X(R,V,q,Y){let G=R.opaque,ye=R.transmissive,Le=R.transparent;p.setupLightsView(q),Xe===!0&&me.setGlobalState(_.clippingPlanes,q),Y&&ne.viewport(C.copy(Y)),G.length>0&&Se(G,V,q),ye.length>0&&Se(ye,V,q),Le.length>0&&Se(Le,V,q),ne.buffers.depth.setTest(!0),ne.buffers.depth.setMask(!0),ne.buffers.color.setMask(!0),ne.setPolygonOffset(!1)}function ee(R,V,q,Y){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Mi(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?pa:Vi,minFilter:fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let ye=p.state.transmissionRenderTarget[Y.id],Le=Y.viewport||C;ye.setSize(Le.z*_.transmissionResolutionScale,Le.w*_.transmissionResolutionScale);let He=_.getRenderTarget(),Fe=_.getActiveCubeFace(),Qe=_.getActiveMipmapLevel();_.setRenderTarget(ye),_.getClearColor(D),O=_.getClearAlpha(),O<1&&_.setClearColor(16777215,.5),_.clear(),qe&&De.render(q);let tt=_.toneMapping;_.toneMapping=zs;let Ye=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),Xe===!0&&me.setGlobalState(_.clippingPlanes,Y),Se(R,q,Y),Te.updateMultisampleRenderTarget(ye),Te.updateRenderTargetMipmap(ye),ie.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let zt=0,nn=V.length;zt<nn;zt++){let qt=V[zt],Gt=qt.object,Je=qt.geometry,Jt=qt.material,wt=qt.group;if(Jt.side===Xt&&Gt.layers.test(Y.layers)){let ri=Jt.side;Jt.side=In,Jt.needsUpdate=!0,Me(Gt,q,Y,Je,Jt,wt),Jt.side=ri,Jt.needsUpdate=!0,xt=!0}}xt===!0&&(Te.updateMultisampleRenderTarget(ye),Te.updateRenderTargetMipmap(ye))}_.setRenderTarget(He,Fe,Qe),_.setClearColor(D,O),Ye!==void 0&&(Y.viewport=Ye),_.toneMapping=tt}function Se(R,V,q){let Y=V.isScene===!0?V.overrideMaterial:null;for(let G=0,ye=R.length;G<ye;G++){let Le=R[G],He=Le.object,Fe=Le.geometry,Qe=Le.group,tt=Le.material;tt.allowOverride===!0&&Y!==null&&(tt=Y),He.layers.test(q.layers)&&Me(He,V,q,Fe,tt,Qe)}}function Me(R,V,q,Y,G,ye){R.onBeforeRender(_,V,q,Y,G,ye),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(_,V,q,Y,R,ye),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=In,G.needsUpdate=!0,_.renderBufferDirect(q,V,Y,G,R,ye),G.side=ci,G.needsUpdate=!0,_.renderBufferDirect(q,V,Y,G,R,ye),G.side=Xt):_.renderBufferDirect(q,V,Y,G,R,ye),R.onAfterRender(_,V,q,Y,G,ye)}function ue(R,V,q){V.isScene!==!0&&(V=Ce);let Y=ge.get(R),G=p.state.lights,ye=p.state.shadowsArray,Le=G.state.version,He=j.getParameters(R,G.state,ye,V,q),Fe=j.getProgramCacheKey(He),Qe=Y.programs;Y.environment=R.isMeshStandardMaterial?V.environment:null,Y.fog=V.fog,Y.envMap=(R.isMeshStandardMaterial?$e:rt).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",se),Qe=new Map,Y.programs=Qe);let tt=Qe.get(Fe);if(tt!==void 0){if(Y.currentProgram===tt&&Y.lightsStateVersion===Le)return Ne(R,He),tt}else He.uniforms=j.getUniforms(R),R.onBeforeCompile(He,_),tt=j.acquireProgram(He,Fe),Qe.set(Fe,tt),Y.uniforms=He.uniforms;let Ye=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=me.uniform),Ne(R,He),Y.needsLights=un(R),Y.lightsStateVersion=Le,Y.needsLights&&(Ye.ambientLightColor.value=G.state.ambient,Ye.lightProbe.value=G.state.probe,Ye.directionalLights.value=G.state.directional,Ye.directionalLightShadows.value=G.state.directionalShadow,Ye.spotLights.value=G.state.spot,Ye.spotLightShadows.value=G.state.spotShadow,Ye.rectAreaLights.value=G.state.rectArea,Ye.ltc_1.value=G.state.rectAreaLTC1,Ye.ltc_2.value=G.state.rectAreaLTC2,Ye.pointLights.value=G.state.point,Ye.pointLightShadows.value=G.state.pointShadow,Ye.hemisphereLights.value=G.state.hemi,Ye.directionalShadowMap.value=G.state.directionalShadowMap,Ye.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ye.spotShadowMap.value=G.state.spotShadowMap,Ye.spotLightMatrix.value=G.state.spotLightMatrix,Ye.spotLightMap.value=G.state.spotLightMap,Ye.pointShadowMap.value=G.state.pointShadowMap,Ye.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=tt,Y.uniformsList=null,tt}function at(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=ba.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ne(R,V){let q=ge.get(R);q.outputColorSpace=V.outputColorSpace,q.batching=V.batching,q.batchingColor=V.batchingColor,q.instancing=V.instancing,q.instancingColor=V.instancingColor,q.instancingMorph=V.instancingMorph,q.skinning=V.skinning,q.morphTargets=V.morphTargets,q.morphNormals=V.morphNormals,q.morphColors=V.morphColors,q.morphTargetsCount=V.morphTargetsCount,q.numClippingPlanes=V.numClippingPlanes,q.numIntersection=V.numClipIntersection,q.vertexAlphas=V.vertexAlphas,q.vertexTangents=V.vertexTangents,q.toneMapping=V.toneMapping}function Nt(R,V,q,Y,G){V.isScene!==!0&&(V=Ce),Te.resetTextureUnits();let ye=V.fog,Le=Y.isMeshStandardMaterial?V.environment:null,He=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cn,Fe=(Y.isMeshStandardMaterial?$e:rt).get(Y.envMap||Le),Qe=Y.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,tt=!!q.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ye=!!q.morphAttributes.position,xt=!!q.morphAttributes.normal,zt=!!q.morphAttributes.color,nn=zs;Y.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(nn=_.toneMapping);let qt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Gt=qt!==void 0?qt.length:0,Je=ge.get(Y),Jt=p.state.lights;if(Xe===!0&&($===!0||R!==M)){let zn=R===M&&Y.id===S;me.setState(Y,R,zn)}let wt=!1;Y.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Jt.state.version||Je.outputColorSpace!==He||G.isBatchedMesh&&Je.batching===!1||!G.isBatchedMesh&&Je.batching===!0||G.isBatchedMesh&&Je.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Je.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Je.instancing===!1||!G.isInstancedMesh&&Je.instancing===!0||G.isSkinnedMesh&&Je.skinning===!1||!G.isSkinnedMesh&&Je.skinning===!0||G.isInstancedMesh&&Je.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Je.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Je.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Je.instancingMorph===!1&&G.morphTexture!==null||Je.envMap!==Fe||Y.fog===!0&&Je.fog!==ye||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==me.numPlanes||Je.numIntersection!==me.numIntersection)||Je.vertexAlphas!==Qe||Je.vertexTangents!==tt||Je.morphTargets!==Ye||Je.morphNormals!==xt||Je.morphColors!==zt||Je.toneMapping!==nn||Je.morphTargetsCount!==Gt)&&(wt=!0):(wt=!0,Je.__version=Y.version);let ri=Je.currentProgram;wt===!0&&(ri=ue(Y,V,G));let Po=!1,oi=!1,Ka=!1,$t=ri.getUniforms(),xi=Je.uniforms;if(ne.useProgram(ri.program)&&(Po=!0,oi=!0,Ka=!0),Y.id!==S&&(S=Y.id,oi=!0),Po||M!==R){ne.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),$t.setValue(N,"projectionMatrix",R.projectionMatrix),$t.setValue(N,"viewMatrix",R.matrixWorldInverse);let Yn=$t.map.cameraPosition;Yn!==void 0&&Yn.setValue(N,pe.setFromMatrixPosition(R.matrixWorld)),te.logarithmicDepthBuffer&&$t.setValue(N,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&$t.setValue(N,"isOrthographic",R.isOrthographicCamera===!0),M!==R&&(M=R,oi=!0,Ka=!0)}if(G.isSkinnedMesh){$t.setOptional(N,G,"bindMatrix"),$t.setOptional(N,G,"bindMatrixInverse");let zn=G.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),$t.setValue(N,"boneTexture",zn.boneTexture,Te))}G.isBatchedMesh&&($t.setOptional(N,G,"batchingTexture"),$t.setValue(N,"batchingTexture",G._matricesTexture,Te),$t.setOptional(N,G,"batchingIdTexture"),$t.setValue(N,"batchingIdTexture",G._indirectTexture,Te),$t.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&$t.setValue(N,"batchingColorTexture",G._colorsTexture,Te));let yi=q.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&xe.update(G,q,ri),(oi||Je.receiveShadow!==G.receiveShadow)&&(Je.receiveShadow=G.receiveShadow,$t.setValue(N,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(xi.envMap.value=Fe,xi.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&V.environment!==null&&(xi.envMapIntensity.value=V.environmentIntensity),oi&&($t.setValue(N,"toneMappingExposure",_.toneMappingExposure),Je.needsLights&&ht(xi,Ka),ye&&Y.fog===!0&&Q.refreshFogUniforms(xi,ye),Q.refreshMaterialUniforms(xi,Y,z,H,p.state.transmissionRenderTarget[R.id]),ba.upload(N,at(Je),xi,Te)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(ba.upload(N,at(Je),xi,Te),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&$t.setValue(N,"center",G.center),$t.setValue(N,"modelViewMatrix",G.modelViewMatrix),$t.setValue(N,"normalMatrix",G.normalMatrix),$t.setValue(N,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let zn=Y.uniformsGroups;for(let Yn=0,Af=zn.length;Yn<Af;Yn++){let Cr=zn[Yn];ot.update(Cr,ri),ot.bind(Cr,ri)}}return ri}function ht(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function un(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,V,q){let Y=ge.get(R);Y.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),ge.get(R.texture).__webglTexture=V,ge.get(R.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:q,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let q=ge.get(R);q.__webglFramebuffer=V,q.__useDefaultFramebuffer=V===void 0};let qn=N.createFramebuffer();this.setRenderTarget=function(R,V=0,q=0){A=R,T=V,b=q;let Y=!0,G=null,ye=!1,Le=!1;if(R){let Fe=ge.get(R);if(Fe.__useDefaultFramebuffer!==void 0)ne.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(Fe.__webglFramebuffer===void 0)Te.setupRenderTarget(R);else if(Fe.__hasExternalTextures)Te.rebindTextures(R,ge.get(R.texture).__webglTexture,ge.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(Fe.__boundDepthTexture!==Ye){if(Ye!==null&&ge.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Te.setupDepthRenderbuffer(R)}}let Qe=R.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Le=!0);let tt=ge.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(tt[V])?G=tt[V][q]:G=tt[V],ye=!0):R.samples>0&&Te.useMultisampledRTT(R)===!1?G=ge.get(R).__webglMultisampledFramebuffer:Array.isArray(tt)?G=tt[q]:G=tt,C.copy(R.viewport),P.copy(R.scissor),I=R.scissorTest}else C.copy(le).multiplyScalar(z).floor(),P.copy(_e).multiplyScalar(z).floor(),I=fe;if(q!==0&&(G=qn),ne.bindFramebuffer(N.FRAMEBUFFER,G)&&Y&&ne.drawBuffers(R,G),ne.viewport(C),ne.scissor(P),ne.setScissorTest(I),ye){let Fe=ge.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,q)}else if(Le){let Fe=V;for(let Qe=0;Qe<R.textures.length;Qe++){let tt=ge.get(R.textures[Qe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,q,Fe)}}else if(R!==null&&q!==0){let Fe=ge.get(R.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Fe.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(R,V,q,Y,G,ye,Le,He=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe){ne.bindFramebuffer(N.FRAMEBUFFER,Fe);try{let Qe=R.textures[He],tt=Qe.format,Ye=Qe.type;if(!te.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-G&&(R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(V,q,Y,G,Ge.convert(tt),Ge.convert(Ye),ye))}finally{let Qe=A!==null?ge.get(A).__webglFramebuffer:null;ne.bindFramebuffer(N.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,V,q,Y,G,ye,Le,He=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=ge.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Fe=Fe[Le]),Fe)if(V>=0&&V<=R.width-Y&&q>=0&&q<=R.height-G){ne.bindFramebuffer(N.FRAMEBUFFER,Fe);let Qe=R.textures[He],tt=Qe.format,Ye=Qe.type;if(!te.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),R.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+He),N.readPixels(V,q,Y,G,Ge.convert(tt),Ge.convert(Ye),0);let zt=A!==null?ge.get(A).__webglFramebuffer:null;ne.bindFramebuffer(N.FRAMEBUFFER,zt);let nn=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await sg(N,nn,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,xt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.deleteBuffer(xt),N.deleteSync(nn),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,q=0){let Y=Math.pow(2,-q),G=Math.floor(R.image.width*Y),ye=Math.floor(R.image.height*Y),Le=V!==null?V.x:0,He=V!==null?V.y:0;Te.setTexture2D(R,0),N.copyTexSubImage2D(N.TEXTURE_2D,q,0,0,Le,He,G,ye),ne.unbindTexture()};let Io=N.createFramebuffer(),Tf=N.createFramebuffer();this.copyTextureToTexture=function(R,V,q=null,Y=null,G=0,ye=null){ye===null&&(G!==0?(ea("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=G,G=0):ye=0);let Le,He,Fe,Qe,tt,Ye,xt,zt,nn,qt=R.isCompressedTexture?R.mipmaps[ye]:R.image;if(q!==null)Le=q.max.x-q.min.x,He=q.max.y-q.min.y,Fe=q.isBox3?q.max.z-q.min.z:1,Qe=q.min.x,tt=q.min.y,Ye=q.isBox3?q.min.z:0;else{let yi=Math.pow(2,-G);Le=Math.floor(qt.width*yi),He=Math.floor(qt.height*yi),R.isDataArrayTexture?Fe=qt.depth:R.isData3DTexture?Fe=Math.floor(qt.depth*yi):Fe=1,Qe=0,tt=0,Ye=0}Y!==null?(xt=Y.x,zt=Y.y,nn=Y.z):(xt=0,zt=0,nn=0);let Gt=Ge.convert(V.format),Je=Ge.convert(V.type),Jt;V.isData3DTexture?(Te.setTexture3D(V,0),Jt=N.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Te.setTexture2DArray(V,0),Jt=N.TEXTURE_2D_ARRAY):(Te.setTexture2D(V,0),Jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,V.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,V.unpackAlignment);let wt=N.getParameter(N.UNPACK_ROW_LENGTH),ri=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Po=N.getParameter(N.UNPACK_SKIP_PIXELS),oi=N.getParameter(N.UNPACK_SKIP_ROWS),Ka=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,qt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,qt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,tt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ye);let $t=R.isDataArrayTexture||R.isData3DTexture,xi=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let yi=ge.get(R),zn=ge.get(V),Yn=ge.get(yi.__renderTarget),Af=ge.get(zn.__renderTarget);ne.bindFramebuffer(N.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,Af.__webglFramebuffer);for(let Cr=0;Cr<Fe;Cr++)$t&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(R).__webglTexture,G,Ye+Cr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ge.get(V).__webglTexture,ye,nn+Cr)),N.blitFramebuffer(Qe,tt,Le,He,xt,zt,Le,He,N.DEPTH_BUFFER_BIT,N.NEAREST);ne.bindFramebuffer(N.READ_FRAMEBUFFER,null),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||ge.has(R)){let yi=ge.get(R),zn=ge.get(V);ne.bindFramebuffer(N.READ_FRAMEBUFFER,Io),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tf);for(let Yn=0;Yn<Fe;Yn++)$t?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,yi.__webglTexture,G,Ye+Yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,yi.__webglTexture,G),xi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zn.__webglTexture,ye,nn+Yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zn.__webglTexture,ye),G!==0?N.blitFramebuffer(Qe,tt,Le,He,xt,zt,Le,He,N.COLOR_BUFFER_BIT,N.NEAREST):xi?N.copyTexSubImage3D(Jt,ye,xt,zt,nn+Yn,Qe,tt,Le,He):N.copyTexSubImage2D(Jt,ye,xt,zt,Qe,tt,Le,He);ne.bindFramebuffer(N.READ_FRAMEBUFFER,null),ne.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else xi?R.isDataTexture||R.isData3DTexture?N.texSubImage3D(Jt,ye,xt,zt,nn,Le,He,Fe,Gt,Je,qt.data):V.isCompressedArrayTexture?N.compressedTexSubImage3D(Jt,ye,xt,zt,nn,Le,He,Fe,Gt,qt.data):N.texSubImage3D(Jt,ye,xt,zt,nn,Le,He,Fe,Gt,Je,qt):R.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,xt,zt,Le,He,Gt,Je,qt.data):R.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,xt,zt,qt.width,qt.height,Gt,qt.data):N.texSubImage2D(N.TEXTURE_2D,ye,xt,zt,Le,He,Gt,Je,qt);N.pixelStorei(N.UNPACK_ROW_LENGTH,wt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ri),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Po),N.pixelStorei(N.UNPACK_SKIP_ROWS,oi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ka),ye===0&&V.generateMipmaps&&N.generateMipmap(Jt),ne.unbindTexture()},this.initRenderTarget=function(R){ge.get(R).__webglFramebuffer===void 0&&Te.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Te.setTextureCube(R,0):R.isData3DTexture?Te.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Te.setTexture2DArray(R,0):Te.setTexture2D(R,0),ne.unbindTexture()},this.resetState=function(){T=0,b=0,A=null,ne.reset(),Ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}};var ec=new U;function Ei(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ec.copy(e),ec[n]=0,ec.normalize();let c=.5*o/(o+a),h=1-ec.angleTo(i)/l;return Math.sign(ec[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Pu=class i extends ns{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,x=new U,g=.5/o;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),d[v+0]=Ei(x,c,"z","y",r,n),d[v+1]=1-Ei(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),d[v+0]=1-Ei(x,c,"z","y",r,n),d[v+1]=1-Ei(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),d[v+0]=1-Ei(x,c,"x","z",r,e),d[v+1]=Ei(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),d[v+0]=1-Ei(x,c,"x","z",r,e),d[v+1]=1-Ei(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),d[v+0]=1-Ei(x,c,"x","y",r,e),d[v+1]=1-Ei(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),d[v+0]=Ei(x,c,"x","y",r,e),d[v+1]=1-Ei(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var P2=[["bay","sunShell","\u671D\u971E\u73E0\u8D1D","\u7425\u73C0\u6D45\u6EE9","\u65E5\u51FA\u65F6\uFF0C\u8D1D\u58F3\u4F1A\u628A\u7B2C\u4E00\u7F15\u6668\u5149\u85CF\u8FDB\u73CD\u73E0\u3002",16749174],["bay","coralTree","\u7EEF\u73CA\u745A\u6811","\u73CA\u745A\u5BC6\u6797","\u679D\u68A2\u4E0A\u7684\u5C0F\u91D1\u73E0\uFF0C\u66FE\u4E3A\u8FF7\u8DEF\u7684\u9C7C\u7FA4\u5F15\u822A\u3002",16734329],["jellybay","jellyChime","\u661F\u6E7E\u98CE\u94C3","\u6D6E\u706F\u957F\u5ECA","\u6BCF\u5F53\u6C34\u6BCD\u7FA4\u5347\u8D77\uFF0C\u98CE\u94C3\u5C31\u8DDF\u7740\u6D77\u6D41\u8F7B\u8F7B\u6446\u52A8\u3002",14783743],["jellybay","moonDrop","\u5F26\u6708\u540A\u706F","\u6708\u5F71\u6C34\u9053","\u4E00\u9897\u7559\u5728\u5F2F\u6708\u4E0B\u7684\u661F\u661F\uFF0C\u7167\u4EAE\u4E86\u6574\u6761\u6C34\u9053\u3002",9943807],["daily","tideGlass","\u6D41\u5149\u6C99\u6F0F","\u6F6E\u6C50\u88C2\u9699","\u6C99\u7C92\u6BCF\u5929\u5012\u6D41\u4E00\u6B21\uFF0C\u6D77\u6F6E\u4E5F\u968F\u4E4B\u6539\u53D8\u65B9\u5411\u3002",5439439],["daily","dawnSail","\u9010\u6D6A\u5E06\u8239","\u98CE\u5E06\u6697\u6E2F","\u91D1\u5E06\u4E0B\u5C0F\u5C0F\u7684\u8239\uFF0C\u8BB0\u5F97\u6BCF\u4E00\u7247\u53BB\u8FC7\u7684\u6D77\u3002",16760144],["trench","abyssSpire","\u5E7D\u84DD\u6676\u7C07","\u5BD2\u6676\u6D1E\u7A9F","\u5728\u6700\u6DF1\u7684\u9ED1\u6697\u91CC\uFF0C\u6676\u77F3\u6CBF\u7740\u5FAE\u5149\u751F\u957F\u3002",7072511],["trench","abyssEye","\u6DF1\u6E0A\u4E4B\u773C","\u6F29\u6D41\u4E4B\u5FC3","\u5B9D\u77F3\u6620\u51FA\u7684\u90A3\u70B9\u5149\uFF0C\u6765\u81EA\u6D77\u9762\u4E0A\u7A7A\u7684\u6781\u5149\u3002",10385919],["temple","orrery","\u6C89\u661F\u4EEA","\u7FA4\u661F\u56DE\u5ECA","\u53E4\u8001\u7684\u661F\u8F68\u8BB0\u5F55\u7740\u9CB8\u7FA4\u5F52\u6765\u7684\u65F6\u523B\u3002",6801407],["temple","crownReef","\u6F6E\u6C50\u738B\u51A0","\u6D77\u795E\u5B9D\u6BBF","\u5931\u843D\u7684\u738B\u51A0\u4E0A\uFF0C\u8FD8\u7559\u7740\u6D77\u795E\u795D\u798F\u8FC7\u7684\u661F\u7802\u3002",16755801]],Hi=P2.map(([i,e,t,n,s,r],o)=>({course:i,id:e,name:t,path:n,lore:s,color:r,index:o,treasure:!0,w:1,h:1,group:"\u73CD\u85CF"})),Gi=Object.fromEntries(Hi.map(i=>[i.id,i]));function Hg(i,e){return Object.hasOwn(Gi,e)?i.owned[e]?(i.p+=12,i.s+=1,{id:e,fresh:!1,p:12,s:1}):(i.owned[e]=1,{id:e,fresh:!0,p:0,s:0}):null}var L2={bay:[[[4.65,1.25],[1.15,-1.03],[3.55,.69]],[[1.2,1.25],[-3.65,-1.03],[1.55,.69]]],jellybay:[[[2.35,2.31],[-2.76,1.05],[.55,2.58]],[[4.05,1.65],[.17,2.56],[-3.25,-.75]]],daily:[[[.39,-2.09],[3.7,1.16],[-1.33,-1.52]],[[-1.54,1.72],[2.66,-1.88],[4.1,1.34]]],trench:[[[3.36,-2.42],[-1.64,-.23],[-3.2,-2.31]],[[-.3,-1.88],[-4.2,1.69],[1.05,-2.12]]],temple:[[[-.89,2.22],[3.81,-1.92],[-1.67,.47]],[[2.76,-2.45],[-3.22,1.97],[2.16,-1.35]]]};function Gg(i,e,t){let n=Hi.filter(o=>o.course===i);if(!n.length)return[];let s=4,r=Math.round(e.length*.62);for(;r<e.length-6&&e[r].x*e[s].x>0;)r++;return n.map((o,a)=>{let l=a?r:s,c=e[l],h=-Math.sign(c.x),u={d:c.d,x:3.95*h,y:a?-.75:0,kind:"portal"},f=[e[l-1],u,...L2[i][a].map(([y,_],w)=>({d:e[l+w+1].d,x:y*h,y:_})),e[l+4]],d=f[4];function m(y){let _=1;for(;_<f.length-1&&f[_].d<y;)_++;let w=f[_-1],T=f[_],b=Math.min(1,Math.max(0,(y-w.d-3)/(T.d-w.d-11)));return b=b*b*(3-2*b),[w.x+(T.x-w.x)*b,w.y+(T.y-w.y)*b]}let x=t.indexOf(c),g=t.indexOf(e[l+4]),p=0,v=t.slice(x,g).map(y=>{let[_,w]=m(y.d),T={...y,x:_,y:w,trail:!0};return y.kind==="ring"?(y===c&&(T.portal=!0),y.d===d.d&&(T.treasure=o)):y.kind==="pearl"&&y.d<d.d&&!y.bonus?T.crystal=p++%2===0:y.kind!=="pearl"&&y.kind!=="shell"&&(T.skip=!0),T});for(let y=x-1;y>=0&&t[y].d>e[l-1].d;y--){let _=t[y];if(_.kind!=="mine"&&_.kind!=="vortex")continue;let[w,T]=m(_.d);Math.hypot(w-_.x,T-_.y)<2.65+(_.amp||0)&&(_.skip=!0)}return{main:c,entry:u,side:h,chest:d,guide:m,start:x,alternate:v,treasure:o}})}var Zt=9,kt=(i,e,t=Zt)=>e*t+i,us=(i,e=Zt)=>[i%e,Math.floor(i/e)],Lu=[[0,-1],[1,0],[0,1],[-1,0]],Ri={ivory:"\u8D1D\u767D\u7816",cedar:"\u871C\u7CD6\u6728",rose:"\u8537\u8587\u7816",aqua:"\u6D77\u84DD\u7816",wall:"\u73CD\u73E0\u5899",window:"\u5706\u8237\u7A97",arch:"\u62F1\u95E8",rail:"\u5EAD\u9662\u680F"},pi=["ivory","cedar","rose","aqua"],D2=[["stool","\u6D77\u661F\u8F6F\u51F3",8,0,1,1,"\u8D77\u5C45"],["chair","\u6247\u8D1D\u6276\u6905",16,0,1,1,"\u8D77\u5C45"],["tea","\u73CD\u73E0\u8336\u684C",20,0,1,1,"\u8D77\u5C45"],["sofa","\u73CA\u745A\u7ED2\u6C99\u53D1",42,2,2,1,"\u8D77\u5C45"],["kitchen","\u73CA\u745A\u7076\u53F0",48,2,2,1,"\u8D77\u5C45"],["shelf","\u6C89\u8239\u4E66\u67B6",50,2,2,1,"\u8D77\u5C45"],["piano","\u6F6E\u97F3\u94A2\u7434",126,9,2,1,"\u8D77\u5C45"],["lamp","\u6D77\u6708\u706F",12,0,1,1,"\u5367\u5BA4"],["mirror","\u91D1\u8D1D\u7A7F\u8863\u955C",22,1,1,1,"\u5367\u5BA4"],["vanity","\u4EBA\u9C7C\u68B3\u5986\u53F0",42,2,2,1,"\u5367\u5BA4"],["wardrobe","\u6D77\u84DD\u8863\u67DC",45,3,1,1,"\u5367\u5BA4"],["bed","\u73CD\u73E0\u8D1D\u5E8A",72,4,2,2,"\u5367\u5BA4"],["canopy","\u661F\u7EB1\u5E37\u5E54\u5E8A",142,10,2,2,"\u5367\u5BA4"],["vase","\u7C89\u73CA\u745A\u74F6",10,0,1,1,"\u6446\u4EF6"],["chest","\u6C89\u8239\u5B9D\u7BB1",25,1,1,1,"\u6446\u4EF6"],["globe","\u5C0F\u4E11\u9C7C\u7F38",34,2,1,1,"\u6446\u4EF6"],["jelly","\u6C34\u6BCD\u843D\u5730\u706F",48,3,1,1,"\u6446\u4EF6"],["harp","\u6708\u7259\u7AD6\u7434",66,5,1,1,"\u6446\u4EF6"],["crown","\u6D77\u795E\u738B\u5EA7",168,12,2,2,"\u6446\u4EF6"],["kelp","\u6D77\u8349\u76C6\u683D",6,0,1,1,"\u5EAD\u9662"],["garden","\u6D77\u8475\u82B1\u5703",18,0,1,1,"\u5EAD\u9662"],["beacon","\u5EAD\u9662\u8DEF\u706F",25,1,1,1,"\u5EAD\u9662"],["pink","\u6A31\u73CA\u745A\u6811",52,3,1,1,"\u5EAD\u9662"],["swing","\u53CC\u4EBA\u79CB\u5343",68,4,2,1,"\u5EAD\u9662"],["fountain","\u73CD\u73E0\u55B7\u6CC9",118,8,2,2,"\u5EAD\u9662"]],po=D2.map(([i,e,t,n,s,r,o])=>({id:i,name:e,p:t,s:n,w:s,h:r,group:o})),Sa=[...Hi,...po],Pt=Object.fromEntries(Sa.map(i=>[i.id,i])),wa=["\u78A7\u6D77","\u73CA\u745A","\u661F\u591C"];function mo(){return{tiles:{},edges:[],items:[]}}function Xg(){let i=mo();for(let t=2;t<=6;t++)for(let n=2;n<=5;n++)i.tiles[kt(t,n)]=t===2||t===6||n===2||n===5?"ivory":"cedar";for(let t=2;t<=6;t++)i.edges.push({k:kt(t,2),r:0,id:t%2?"window":"wall"});for(let t=2;t<=5;t++)i.edges.push({k:kt(2,t),r:3,id:t===3?"window":t===5?"arch":"wall"});for(let t=3;t<=5;t++)i.tiles[kt(t,6)]="aqua";for(let t of[2,6])i.edges.push({k:kt(t,5),r:2,id:"rail"});i.edges.push({k:kt(6,5),r:1,id:"rail"},{k:kt(6,2),r:1,id:"window"});for(let t of[3,4])i.edges.push({k:kt(6,t),r:1,id:t===3?"wall":"window"});for(let t of[3,4,5])i.edges.push({k:kt(t,5),r:2,id:t===4?"arch":"window"});i.items=[{id:"bed",k:kt(2,2),r:0},{id:"lamp",k:kt(4,2),r:0},{id:"sofa",k:kt(5,2),r:0},{id:"mirror",k:kt(2,4),r:3},{id:"tea",k:kt(5,4),r:0},{id:"kelp",k:kt(2,5),r:0},{id:"pink",k:kt(7,4),r:3}];let e={stool:1,vase:1,kelp:1};for(let{id:t}of i.items)e[t]=(e[t]||0)+1;return{p:32,s:2,owned:e,plan:i,night:!1,roof:0,found:0,day:ln(),version:1}}var ln=()=>new Date().toLocaleDateString("sv-SE");function tc(i,e=ln()){return i.day===e?!1:(i.day=e,i.found=0,!0)}function ep(i,e,t=null){let n=i.plan.items.filter(s=>s.id===e).length;if(t)for(let s of t)s&&s!==i.plan&&(n+=s.items.filter(r=>r.id===e).length);return(i.owned[e]||0)-n}function qg(i,e){let t=Pt[e];return!t||!po.includes(t)||t.p>i.p||t.s>i.s||(i.owned[e]||0)>=Zt*Zt?!1:(i.p-=t.p,i.s-=t.s,i.owned[e]=(i.owned[e]||0)+1,!0)}var fo=[[5,0],[0,1],[5,0],[0,1]];function Yg(i,e){return!Number.isInteger(e)||!fo[e]||i.found&1<<e?!1:(i.found|=1<<e,i.p+=fo[e][0],i.s+=fo[e][1],!0)}var tp=(i,e=!1,t=0,n=1)=>{let s=t===1?18:t===2?10:t===3?4:0,r=t===1?2:t===2?1:0;return e?[30+s,4+r]:t&&n>=4?[36+s,4+r]:t&&n===3?[28+s,3+r]:t?[18+s,2+r]:i?[25,3]:[10,1]};function jg(i,e,t,n=!1,s=0,r=1){if(e==="pearl")i.p++;else if(e==="shell")i.s++;else if(e==="finish"){let[o,a]=tp(t,n,s,r);i.p+=o,i.s+=a,i.found=0}else return!1;return!0}function Ta(i,e){let{w:t=1,h:n=1}=Pt[i]||{};return e%2?[n,t]:[t,n]}function uo({k:i,id:e,r:t},n=Zt){let[s,r]=us(i,n),[o,a]=Ta(e,t),l=[];if(!Number.isInteger(i)||i<0||s+o>n||r+a>n)return l;for(let c=0;c<o;c++)for(let h=0;h<a;h++)l.push(kt(s+c,r+h,n));return l}var np={sofa:.527,chair:.445,stool:.58,crown:.445,bed:.593,canopy:.593,swing:.628};function pr(i){return Object.hasOwn(Gi,i)?"treasure":Object.hasOwn(np,i)?"sit":i==="mirror"||i==="vanity"?"mirror":i==="wardrobe"?"dress":["lamp","beacon","jelly"].includes(i)?"light":i==="piano"||i==="harp"?"play":i==="kitchen"?"cook":i==="chest"?"chest":i==="fountain"||i==="globe"?"splash":""}function Kg(i,e,t=Zt){let n=e===void 0?kt(Math.floor(t/2),Math.floor(t/2),t):e,s=new Set(i.items.flatMap(c=>uo(c,t))),[r,o]=us(n,t),a=-1,l=1/0;for(let c of Object.keys(i.tiles)){let h=Number(c);if(s.has(h))continue;let[u,f]=us(h,t),d=(r-u)**2+(o-f)**2;d<l&&(a=h,l=d)}return a}function Zg({k:i,r:e},t=Zt){let[n,s]=us(i,t),[r,o]=Lu[e];return n+r<0||n+r>=t||s+o<0||s+o>=t?-1:kt(n+r,s+o,t)}function N2(i,e,t=Zt){return i.k===e.k&&i.r===e.r||Zg(i,t)===e.k&&(i.r+2)%4===e.r}var Wg=(i,e,t=Zt)=>i.includes(e.k)&&i.includes(Zg(e,t));function ip(i,e,t=-1,n=Zt,s=null){let{plan:r}=i,{id:o,k:a,r:l}=e;if(typeof o!="string"||!Number.isInteger(l)||l<0||l>3||!Number.isInteger(a)||a<0||a>=n*n)return"\u8BF7\u9009\u62E9\u5730\u5757\u5185\u7684\u4F4D\u7F6E";if(pi.includes(o))return!r.tiles[a]&&r.items.some(u=>uo(u,n).length>1&&uo(u,n).includes(a))?"\u8BF7\u5148\u79FB\u5F00\u4E0A\u65B9\u7684\u5BB6\u5177":"";if(Object.hasOwn(Ri,o))return r.tiles[a]?r.items.some(u=>Wg(uo(u,n),e,n))?"\u8FD9\u9053\u5899\u4F1A\u7A7F\u8FC7\u5BB6\u5177":"":"\u5148\u5728\u8FD9\u91CC\u94FA\u5730\u677F";let c=Pt[o];if(!Object.hasOwn(Pt,o))return"\u672A\u77E5\u5BB6\u5177";if(t>=0?r.items[t]?.id!==o:ep(i,o,s)<=0)return"\u4ED3\u5E93\u91CC\u6CA1\u6709\u8FD9\u4EF6\u5BB6\u5177";let h=uo(e,n);return h.length?!c.treasure&&c.group!=="\u5EAD\u9662"&&h.some(u=>!r.tiles[u])?"\u5BA4\u5185\u5BB6\u5177\u9700\u8981\u5B8C\u6574\u5730\u677F":h.some(u=>!!r.tiles[u]!=!!r.tiles[a])?"\u8BF7\u9009\u62E9\u540C\u4E00\u9AD8\u5EA6\u7684\u5730\u9762":r.edges.some(u=>Wg(h,u,n))?"\u5BB6\u5177\u4E0D\u80FD\u7A7F\u5899":r.items.some((u,f)=>f!==t&&uo(u,n).some(d=>h.includes(d)))?"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u5BB6\u5177\u4E86":"":"\u8FD9\u91CC\u8D85\u51FA\u5730\u5757\u4E86"}function dr(i,e,t=-1,n=Zt,s=null){let r=ip(i,e,t,n,s);if(r)return r;let{plan:o}=i,{k:a,id:l}=e;return pi.includes(l)?o.tiles[a]=l:Object.hasOwn(Ri,l)?(o.edges=o.edges.filter(c=>!N2(c,e,n)),o.edges.push({...e})):t>=0?o.items[t]={...e}:o.items.push({...e}),""}function Du(i,e,t,n=Zt){let{plan:s}=i;if(e==="tiles"){if(!s.tiles[t])return"\u8FD9\u91CC\u662F\u7A7A\u5730";if(s.items.some(r=>uo(r,n).includes(t)))return"\u8BF7\u5148\u6536\u8D77\u4E0A\u65B9\u7684\u5BB6\u5177";if(s.edges.some(r=>r.k===t))return"\u8BF7\u5148\u62C6\u6389\u8FD9\u5757\u5730\u677F\u4E0A\u7684\u5899\u6216\u95E8\u7A97";delete s.tiles[t]}else if((e==="edges"||e==="items")&&s[e][t])s[e].splice(t,1);else return"\u8BF7\u70B9\u9009\u8981\u6536\u8D77\u7684\u7269\u4EF6";return""}function nc(i,e=Zt){let t=r=>Number.isSafeInteger(r)&&r>=0,n=r=>!!r&&typeof r=="object"&&!Array.isArray(r),s=r=>n(r)&&typeof r.id=="string"&&Object.keys(r).every(o=>["id","k","r"].includes(o));try{if(!n(i)||!n(i.owned)||!n(i.plan)||!n(i.plan.tiles)||i.version!==1||![i.p,i.s,i.found,i.roof].every(t)||i.found>15||i.roof>=wa.length||typeof i.night!="boolean"||typeof i.day!="string")return!1;let r=e*e;if(!Object.entries(i.owned).every(([h,u])=>Object.hasOwn(Pt,h)&&t(u)&&(Pt[h].treasure?u<=1:u<=r)))return!1;let o={...i,plan:mo()},{tiles:a,edges:l,items:c}=i.plan;if(!Array.isArray(l)||!Array.isArray(c)||l.length>2*e*(e+1)||c.length>r)return!1;for(let[h,u]of Object.entries(a))if(!pi.includes(u)||String(+h)!==h||dr(o,{k:+h,id:u,r:0},-1,e))return!1;for(let h of l)if(!s(h)||!Object.hasOwn(Ri,h.id)||pi.includes(h.id)||dr(o,h,-1,e))return!1;if(o.plan.edges.length!==l.length)return!1;for(let h of c)if(!s(h)||!Object.hasOwn(Pt,h.id)||dr(o,h,-1,e))return!1;return!0}catch{return!1}}var At=Math.PI,Ii=At*2,{cos:en,sin:Yt}=Math,sn=16773074,bn=16775397,Ue=16492852,Lt=16772234,vn=2078130,Hn=7534300,fs=1652831,gr=1791616,Gn=16733553,Pn=16751787,Wi=11829501,Ea=7684263,mr=10440511,Ci=14914387,U2=new ns,F2=new Pu(1,1,1,1,.13),O2=new Qr(.5,14,10),k2=new Ll(.5,1),B2=new Zr(.5,.5,1,20),z2=new Zr(.06,.5,1,14),V2=new Zr(.5,.34,1,16),H2=new U(0,1,0),Aa=(...i)=>new U(...i),G2=new Fl({vertexColors:!0,shininess:28,specular:3420985,side:Xt}),sp=new Map,Hs=class{constructor(){this.p=[],this.n=[],this.c=[],this.i=[]}shape(e,t,n,s,r,o,a,l,c=0,h=0,u=0){let f=c.isQuaternion?c:new pn().setFromEuler(new Kn(c,h,u,"YXZ")),d=new st().compose(Aa(n,s,r),f,Aa(o,a,l)),m=new lt().getNormalMatrix(d),x=new ke(t),g=Aa(),p=Aa(),v=this.p.length/3,{position:y,normal:_}=e.attributes;for(let w=0;w<y.count;w++){g.fromBufferAttribute(y,w).applyMatrix4(d),p.fromBufferAttribute(_,w).applyNormalMatrix(m),this.p.push(g.x,g.y,g.z),this.n.push(p.x,p.y,p.z);let T=.9+.1*p.y;this.c.push(x.r*T,x.g*T,x.b*T)}if(e.index)for(let w of e.index.array)this.i.push(v+w);else for(let w=0;w<y.count;w++)this.i.push(v+w)}box(...e){this.shape(F2,...e)}slab(...e){this.shape(U2,...e)}ball(e,t,n,s,r,o=r,a=r,...l){this.shape(O2,e,t,n,s,r,o,a,...l)}stone(...e){this.shape(k2,...e)}disk(e,t,n,s,r,o,a=r,...l){this.shape(B2,e,t,n,s,r,o,a,...l)}taper(...e){this.shape(z2,...e)}planter(...e){this.shape(V2,...e)}beam(e,t,n,s){let r=Aa(...t),o=Aa(...n),a=r.clone().lerp(o,.5),l=new pn().setFromUnitVectors(H2,o.clone().sub(r).normalize());this.disk(e,a.x,a.y,a.z,s,r.distanceTo(o),s,l)}hoop(e,t,n,s,r,o,a=.04,l=0,c=0,h=Ii,u=0){this.shape(new Ul(.5,a/Math.max(r,o),7,28,h),e,t,n,s,r,o,Math.max(r,o),l,c,u)}star(e,t,n,s,r,o=0,a=0){let l=new Jr;for(let c=0;c<10;c++){let h=At/2+c*Ii/10,u=c%2?.24:.51;l[c?"lineTo":"moveTo"](u*en(h),u*Yt(h))}l.closePath(),this.shape(new ca(l,{depth:.11,bevelThickness:.05,bevelSize:.036,bevelSegments:1}),e,t,n,s,r,r,r,o,0,a)}geo(){let e=new Tt;for(let[t,n]of[["position",this.p],["normal",this.n],["color",this.c]])e.setAttribute(t,new nt(n,3));return e.setIndex(this.i),e.computeBoundingBox(),e.computeBoundingSphere(),e}mesh(){return new ft(this.geo(),G2)}};function rp(i,e,t,n,s,r){for(let o=0;o<6;o++){let a=o*Ii/6;i.ball(r,e+en(a)*s*.42,t+Yt(a)*s*.38,n,s*.72,s*.45,s*.32,0,0,a)}i.ball(Lt,e,t,n+s*.11,s*.55)}function op(i,e,t,n,s,r=Pn){for(let o=-4;o<=4;o++){let a=o*.303;i.ball(o%2?r:16767706,e+s*.41*Yt(a),t+s*.41*en(a),n+s*.025*Math.abs(o),s*.32,s*(.96-.02*Math.abs(o)),s*.21,0,0,-a),i.ball(sn,e+s*.79*Yt(a),t+s*(.83-.01*Math.abs(o))*en(a),n+s*(.094+.025*Math.abs(o)),s*.078)}i.ball(Ue,e,t,n+s*.07,s*.38,s*.24,s*.14),i.ball(bn,e,t,n+s*.15,s*.18)}function Uu(i,e,t,n,s,r){let o=(a,l,c,h,u)=>{let f=[e+a*s,t+l*s,n+Math.sin(11*a)*s*.12],d=[e+c*s,t+h*s,n+Math.sin(11*c)*s*.12],m=(u*.024+.036)*s;i.beam(r,f,d,m),i.stone(u?r:16761774,...d,m*1.12,m*1.24,m*1.12),u&&(o(c,h,c+(c-a)*.64+.042,h+.12+u*.028,u-1),o(c,h,c-(c>=0?1:-1)*(.062+u*.038),h+.088+u*.027,u-1))};o(0,0,.01,.34,3),o(0,.1,-.24,.3,2),o(0,.09,.26,.26,2)}function Nu(i,e,t,n,s,r=vn){for(let o=0;o<9;o++){let a=o*2.4,l=(.57+.27*en(o*8))*s,c=.18*s;i.ball(o%2?r:9628319,e+s*.19*Yt(a),t+l*.4,n+s*.19*en(a),c,l,s*.088,.63,a,0)}}function W2(i,{id:e,color:t}){let n=[-1,1],s=(o,a,l=.022,c=Ue)=>i.hoop(c,0,o,0,a,a,l,At/2),r=(o,a,l,c,h,u=t)=>{i.taper(u,o,a+h*.25,l,c,h*.5,c),i.taper(u,o,a-h*.25,l,c,h*.5,c,At)};i.disk(fs,0,.064,0,.81,.12),s(.056,.81,.019),i.disk(Ue,0,.133,0,.75,.048),i.planter(gr,0,.18,0,.59,.13,.59),i.disk(sn,0,.24,0,.68,.065),s(.264,.68);for(let o=0;o<12;o++){let a=o*Ii/12;i.ball(o%3?Lt:t,.38*Yt(a),.102,.38*en(a),o%3?.036:.072)}if(e==="sunShell"){op(i,0,.38,-.16,.54,Gn);for(let o=-4;o<=4;o++){let a=o*.37;i.ball(o%2?Pn:sn,.22*Yt(a),.36,.22*en(a)-.02,.18,.112,.52,-.16,a)}i.ball(bn,0,.575,.073,.437),i.ball(16777215,-.035,.68,.255,.075),i.star(Ue,0,.38,.44,.17)}else if(e==="coralTree"){i.stone(3708307,0,.32,0,.54,.24,.4),i.beam(Gn,[0,.36,0],[0,1.06,0],.082);for(let o of n)for(let a=0;a<3;a++){let l=.45+.209*a,c=o*(.38-a*.098),h=o*(a-1)*.12;i.beam(a%2?Pn:Gn,[0,l,0],[c,l+.16,h],.07),i.beam(Gn,[c,l+.16,h],[c,l+.32,h],.06),i.ball(Lt,c,l+.32,h,.107),i.beam(Pn,[c*.63,l+.1,h*.64],[c*.61,l+.258,h*.64],.042),i.ball(sn,c*.61,l+.258,h*.64,.071)}i.star(Lt,0,1.255,0,.215)}else if(e==="jellyChime"){i.beam(Ue,[0,.29,-.27],[0,1,-.27],.045);for(let o=0;o<8;o++){let a=.302*en(o*At/4),l=.302*Yt(o*At/4),c=.43+o%3*.066;i.beam(Lt,[a,.967,l],[a,c,l],.015),r(a,c,l,.104,.213,o%2?Hn:Pn),i.ball(Pn,a,.94,l,.177)}i.ball(Wi,0,1.014,0,.772,.564,.772),i.ball(15321343,0,1.125,0,.63,.38,.63),s(.976,.791),s(1.27,.418,.016,Lt),i.hoop(Ue,0,1.389,0,.171,.17,.026),i.star(Lt,0,1.104,.379,.199)}else if(e==="moonDrop")i.hoop(Ue,0,.781,0,.814,.898,.068,0,0,At*1.49,At*.268),i.hoop(sn,.094,.814,0,.837,.886,.034,0,0,At*1.34,At*.323),i.star(Lt,.28,1.116,.01,.239,0,-.2),i.beam(Lt,[.023,1.23,0],[.023,.841,0],.023),r(.023,.736,0,.22,.36),i.ball(bn,-.215,.486,.082,.134);else if(e==="tideGlass"){for(let o of n){i.disk(gr,0,.81+o*.515,0,.72,.094),s(.81+o*.48,.706),i.taper(7070708,0,.81+o*.236,0,.505,.453,.505,o>0?At:0),i.taper(vn,0,.81+o*.302,.003,.529,.316,.529,o>0?At:0);for(let a of n)i.beam(Ue,[o*.267,.32,a*.158],[o*.267,1.3,a*.158],.035),i.ball(Lt,o*.267,.814,a*.158,.098)}s(.81,.095,.034),i.star(Lt,0,.449,.264,.135),i.ball(Ue,0,1.373,0,.135)}else if(e==="dawnSail"){for(let o=-1;o<=1;o++)i.ball(o?vn:Hn,.09*o,.324,o*.15,.73,.15,.21);i.planter(mr,0,.477,0,.91,.22,.432),i.disk(Ue,0,.586,0,.95,.042,.46),i.beam(Ci,[0,.59,0],[0,1.417,0],.045);for(let o of n){let a=new Jr;a.moveTo(.033,.62),a.lineTo(.417,.68),a.quadraticCurveTo(.15,.882,.033,o===1?1.173:1.35),a.closePath(),i.shape(new ca(a,{depth:.021,bevelEnabled:!1}),o===1?Gn:bn,0,0,0,1,1,1,0,o===1?0:At)}i.star(Lt,-.125,.8,.06,.158),i.box(Gn,.087,1.382,0,.195,.09,.029)}else if(e==="abyssSpire"){for(let o=0;o<7;o++){let a=o*Ii/7,l=.48+.22*en(o*2.7);i.taper(o%2?4356330:Hn,.292*en(a),.32+l/2,.292*Yt(a),.258,l,.258,.29,-a+At/2)}r(0,.799,0,.452,1.13,5687039),i.hoop(Ue,0,.815,0,.948,.826,.019,1.26,.21),i.ball(Lt,.235,.985,.336,.114)}else if(e==="abyssEye"){i.taper(fs,0,.455,0,.33,.409,.33),i.hoop(Ue,0,.85,0,.706,.706,.042);for(let o=0;o<12;o++){let a=o*At/6;i.taper(o%2?Ea:Ue,.381*Yt(a),.85+.381*en(a),0,.13,.183,.133,0,0,-a)}i.ball(4732060,0,.85,0,.628,.626,.426),i.hoop(Wi,0,.85,.154,.531,.531,.036),i.ball(7333631,0,.85,.215,.36,.41,.12),i.ball(fs,0,.85,.271,.092,.37,.045),i.ball(bn,.072,.951,.283,.078)}else if(e==="orrery"){i.planter(Ue,0,.346,0,.214,.168,.214),i.hoop(Ue,0,.844,0,.889,.889,.026),i.hoop(Lt,0,.844,0,.762,.762,.026,0,-.76),i.hoop(Ue,0,.844,0,.884,.937,.02,1.21,.92),i.ball(2716855,0,.844,0,.498);for(let o=0;o<3;o++)i.hoop(Hn,0,.764+.084*o,0,.479,.48,.012,1.33);i.ball(Gn,-.328,.829,.281,.171),i.ball(Lt,.342,1.123,0,.156),i.star(bn,0,1.367,0,.147)}else if(e==="crownReef"){i.disk(Ea,0,.367,0,.615,.2),i.disk(Ue,0,.509,0,.718,.157),s(.469,.734,.031),s(.589,.734,.026,Lt);for(let o=0;o<8;o++){let a=o*Ii/8,l=o%2?.29:.474;i.taper(Ue,.36*Yt(a),.565+l/2,.36*en(a),.214,l,.084,.18,a),i.ball(o%2?bn:Gn,.403*Yt(a),.558+l,.403*en(a),.111),i.ball(o%2?Wi:Hn,.36*Yt(a),.542,.36*en(a),.104)}r(0,.769,.4,.173,.278,Gn)}}function X2(i){let e=new Hs,t=[-1,1];function n(o,a,l,c=mr){for(let h of t)for(let u of t)e.taper(c,h*o*.39,l/2,u*a*.37,.115,l,.115,At),e.disk(Ue,h*o*.39,.035,u*a*.37,.105,.07)}function s(o=1){e.disk(fs,0,.045,0,.44,.09),e.disk(Ue,0,.1,0,.35,.054),e.disk(Ci,0,o/2,0,.088,o),e.ball(Ue,0,o*.83,0,.17)}function r(){e.planter(sn,0,.19,0,.53,.36,.53),e.disk(Ue,0,.34,0,.56,.07),e.disk(gr,0,.383,0,.45,.035),e.disk(vn,0,.09,0,.42,.075)}if(Object.hasOwn(Gi,i))W2(e,Gi[i]);else if(pi.includes(i)){let o={ivory:16772549,cedar:15178855,rose:16758203,aqua:7658456}[i];if(e.box(9658963,0,-.015,0,.996,.19,.996),i==="cedar")for(let a=-1;a<=1;a++)e.box(a===0?16565644:o,0,.083,a*.33,.987,.074,.32);else{e.box(o,0,.078,0,.987,.081,.987);for(let a of t)for(let l of t)e.slab(i==="ivory"?15381097:sn,a*.412,.12,l*.412,.105,.007,.105,0,.785)}}else if(["wall","arch","window","rail"].includes(i)){let o=i==="rail"?.55:1.62;for(let a of t)e.box(sn,.45*a,o/2,0,.1,o,.16),e.box(Ue,.45*a,o-.03,0,.124,.12,.195),e.ball(bn,.45*a,o+.07,0,.128);if(i==="arch"){e.hoop(sn,0,1.04,0,.88,1.02,.075,0,0,At);for(let a of t)e.hoop(Ue,0,1.04,a*.07,.84,1,.025,0,0,At);e.star(Ue,0,1.53,.08,.25)}else if(e.box(vn,0,o,0,1,.12,.205),e.box(Ue,0,o-.072,0,1,.032,.173),e.box(gr,0,.096,0,1,.19,.158),e.box(Ue,0,.19,0,1,.04,.17),i==="rail")for(let a=-2;a<=2;a++)e.disk(sn,a*.16,.34,0,.07,.34);else{e.box(i==="window"?8510418:16771266,0,o*.5,0,.915,o-.13,.09),e.box(vn,0,.38,0,.92,.34,.105),e.slab(Ue,0,.55,0,.92,.037,.134);for(let a of t)if(i==="window")e.disk(gr,0,1.035,a*.064,.7,.056,.7,At/2),e.disk(5363957,0,1.035,a*.092,.604,.035,.604,At/2),e.hoop(Ue,0,1.035,a*.099,.67,.67,.041),e.slab(sn,0,1.035,a*.121,.037,.58,.035),e.slab(sn,0,1.035,a*.121,.58,.037,.035,0);else{for(let l=-1;l<=1;l++)e.box(16774104,l*.269,1,a*.054,.24,.78,.018);e.hoop(Ci,0,1.02,a*.073,.43,.43,.017),e.star(Ue,0,1.02,a*.078,.3,a<0?At:0)}}}else if(i==="bed"||i==="canopy"){let o=i==="bed";n(1.86,1.75,.19),e.box(Ue,0,.205,0,1.87,.18,1.82),e.box(bn,0,.36,0,1.86,.265,1.82),e.box(o?16417179:7436004,0,.475,.247,1.85,.235,1.31),e.box(o?Pn:Wi,0,.56,-.23,1.82,.135,.225);for(let a of t)e.box(sn,a*.424,.548,-.59,.75,.186,.41,-.19,0,a*.035),e.box(Lt,a*.81,.597,.266,.04,.01,1.16);if(o)op(e,0,.41,-.82,.98);else{e.box(Ea,0,.77,-.827,1.76,.74,.113);for(let a of t)for(let l of t)e.disk(Ue,a*.846,.95,l*.82,.055,1.87),e.ball(Lt,a*.846,1.9,l*.82,.144),e.ball(16763869,a*.81,1.14,l*.8,.208,1.45,.208);e.box(Wi,0,1.81,0,1.87,.137,1.82);for(let a=-2;a<=2;a++)e.ball(Ea,a*.36,1.766,.86,.39,.283,.108)}e.star(Lt,0,.606,.3,.41,-At/2,.23)}else if(i==="chair"||i==="sofa"||i==="crown"){let o=i==="chair",a=i==="crown",l=o?.93:1.85,c=a?Ea:Gn;if(n(l,.88,.19,Ue),e.box(Ue,0,.19,0,l,.171,.84),e.box(c,0,.31,.03,l,.27,.85),o||a)op(e,0,.35,-.328,o?.52:1,a?Wi:Pn);else{e.box(Gn,0,.58,-.31,l,.77,.214,-.15);for(let h of t)e.box(Pn,h*.37,.44,.06,.72,.174,.57),e.box(h===1?Lt:sn,h*.563,.657,-.017,.36,.364,.154,-.28,0,h*.23)}for(let h of t)e.box(a?Ue:Pn,h*(l/2-.085),.486,.019,.186,.37,.804),e.ball(sn,h*(l/2-.085),.526,.411,.115);if(a){e.disk(Ue,0,.1,0,1.85,.2),e.disk(Ea,0,.15,0,1.74,.1);for(let h=-2;h<=2;h++){let u=1.74-.18*Math.abs(h);e.taper(Ue,.34*h,u*.5,-.55,.26,u,.26),e.ball(h===0?Hn:Lt,.34*h,u,-.55,.182)}e.star(Ue,0,1.435,-.34,.41)}}else if(i==="stool"||i==="tea")if(n(.75,.75,.35),e.disk(Ue,0,.333,0,.812,.087),e.disk(i==="stool"?vn:Ci,0,.41,0,.85,.124),i==="stool")e.ball(Hn,0,.48,0,.85,.194,.85),e.star(sn,0,.588,0,.55,-At/2,.33);else{e.disk(sn,0,.48,0,.775,.03),e.ball(vn,-.12,.59,0,.26,.212,.26),e.disk(Ue,-.12,.705,0,.133,.043),e.hoop(Ue,-.257,.62,0,.12,.12,.024),e.beam(vn,[-.06,.6,0],[.097,.696,0],.072);for(let o of t)e.disk(Pn,.138,.516,o*.14,.19,.03),e.planter(vn,.138,.57,o*.14,.119,.082,.119)}else if(i==="shelf"||i==="wardrobe"||i==="piano"||i==="vanity"){let o=i==="wardrobe",a=i==="piano",l=i==="vanity",c=o?.91:1.86,h=l?.63:a?1.08:1.48,u=a?fs:o?gr:l?sn:mr;if(n(c,.68,.24),e.box(u,0,h/2+.116,-.08,c,h,.55),e.box(Ue,0,h+.13,-.08,c+.045,.086,.61),e.box(o?vn:u,0,h+.216,-.08,c+.048,.12,.66),o){for(let f of t)e.box(vn,f*.208,.91,.219,.38,1.25,.08),e.box(gr,f*.208,.91,.262,.291,1.129,.02),e.ball(Ue,f*.085,.865,.298,.08);e.star(Lt,0,1.48,.28,.226)}else if(a){e.box(Ue,0,.603,.26,1.786,.198,.33),e.box(fs,0,.708,.28,1.784,.084,.33);for(let f=0;f<17;f++)e.slab(bn,(f-8)*.099,.76,.285,.09,.05,.29),![2,6].includes(f%7)&&f<16&&e.slab(fs,(f-7.5)*.099,.806,.224,.05,.06,.144);e.box(sn,0,.96,.248,.59,.32,.04,-.18);for(let f=0;f<4;f++)e.slab(mr,0,.876+f*.048,.279,.48,.01,.013)}else if(l){e.hoop(Ue,0,1.193,-.2,.91,.91,.057),e.disk(10287102,0,1.193,-.2,.84,.05,.84,At/2);for(let f of t)e.box(Pn,.44*f,.485,.235,.85,.338,.087),e.ball(Ue,.44*f,.485,.291,.109),e.ball(Wi,.68*f,.956,-.02,.179,.24,.179),e.disk(Ue,.68*f,1.091,-.02,.092,.072)}else for(let f=0;f<3;f++){e.box(fs,0,.452+f*.428,.187,1.69,.426,.057),e.box(Ci,0,.228+f*.428,.15,1.78,.067,.37);for(let d=0;d<10;d++){let m=.26+.096*Math.abs(Yt(d*8+f)),x=(d-4.5)*.153,g=.264+.428*f;e.box([vn,Pn,bn,Wi,Ci][(d+2*f)%5],x,g+m/2,.251,.137,m,.14),e.slab(Ue,x,g+.068,.331,.112,.021,.012)}}}else if(i==="lamp"||i==="beacon"||i==="jelly"){let o=i!=="lamp",a=o?1.3:.65;if(s(a),i==="beacon"){e.disk(gr,0,a-.1,0,.54,.096),e.ball(Lt,0,a+.11,0,.392,.5,.392);for(let l=0;l<5;l++)e.disk(Ue,.22*en(l*Ii/5),a+.13,.22*Yt(l*Ii/5),.032,.5);e.taper(vn,0,a+.526,0,.66,.395,.66),e.ball(Ue,0,a+.749,0,.13)}else if(i==="jelly"){e.ball(Wi,0,a,0,.85,.54,.85),e.ball(16767476,0,a+.09,0,.692,.46,.692);for(let l=0;l<10;l++){let c=.317*en(l*Ii/10),h=.317*Yt(l*Ii/10),u=.41+.16*Yt(4*l);e.ball(Pn,c,a-.12,h,.249,.214,.249),e.disk(Hn,c,a-.14-u/2,h,.028,u),e.ball(bn,c,a-.14-u,h,.081)}}else e.disk(Ue,0,.567,0,.46,.055),e.ball(bn,0,.798,0,.524,.524,.524),e.hoop(Ue,0,.804,0,.696,.696,.027,0,0,Ii),e.star(Lt,0,1.154,0,.2)}else if(i==="mirror"){s(.47),e.hoop(Ue,0,.98,0,.804,1.237,.057),e.disk(10413557,0,.98,0,.756,.084,1.18,At/2);for(let o of t)for(let a=1;a<9;a++){let l=a*At/9;e.ball(a%3?bn:Hn,o*.401*Yt(l),.98+.619*en(l),.046,a%3?.036:.06)}e.star(Ue,0,1.596,.045,.227),e.ball(Hn,0,1.596,.077,.069)}else if(i==="vase"||i==="kelp"||i==="pink")if(r(),i==="kelp")Nu(e,0,.36,0,.795);else if(i==="vase")for(let o=-1;o<=1;o++){let a=o*.247,l=.83-.15*Math.abs(o);e.beam(vn,[0,.38,0],[a,l,0],.042),rp(e,a,l,0,.183,o===0?Gn:Pn)}else Uu(e,0,.331,0,1.47,Gn);else if(i==="garden"){e.box(Ci,0,.16,0,.926,.31,.863),e.box(mr,0,.325,0,.867,.064,.767),Nu(e,0,.331,0,.608);for(let o=0;o<6;o++)rp(e,.296*en(o*At/3),.494+.112*Yt(o*6),.287*Yt(o*At/3),.175,[Gn,Lt,Wi][o%3])}else if(i==="chest"){e.box(mr,0,.285,0,.898,.501,.608),e.box(Ci,0,.571,-.227,.91,.235,.6,-.96);for(let o of t)e.box(Ue,.317*o,.266,0,.076,.542,.62),e.box(Ue,.317*o,.576,-.227,.075,.242,.605,-.96);e.box(Ue,0,.335,.319,.173,.184,.076);for(let o=0;o<9;o++)e.ball([Lt,bn,Hn][o%3],.3*en(o*2.4),.534+.056*Yt(o*3),.134*Yt(o*2.4),.167)}else if(i==="globe")s(.53),e.disk(Ue,0,.428,0,.58,.061),e.ball(3657181,0,.777,0,.853,.759,.853),e.hoop(Ue,0,1.061,0,.59,.59,.039,At/2),e.ball(16741669,.037,.793,.389,.353,.229,.136),e.ball(bn,.013,.793,.407,.08,.219,.156),e.taper(16746799,-.194,.793,.385,.21,.137,.09,0,0,-At/2),e.ball(fs,.136,.824,.447,.044),e.ball(bn,.155,.948,.36,.067);else if(i==="harp"){e.box(mr,0,.116,0,.867,.191,.532),e.beam(Ue,[-.356,.151,0],[-.327,1.366,0],.129),e.beam(Ci,[-.319,.21,0],[.372,1.11,0],.148);for(let o=0;o<6;o++){let a=-.21+o*.089;e.beam(Lt,[a,.286+o*.116,0],[a,1.23-o*.034,0],.021)}e.beam(Ue,[-.336,1.293,0],[.385,1.066,0],.121),e.star(Lt,-.33,1.389,0,.227)}else if(i==="swing"){for(let o of t){for(let a of t)e.beam(mr,[.875*o,0,.405*a],[.813*o,1.658,0],.114);e.disk(Ue,.606*o,1,0,.039,1.215),rp(e,.811*o,1.574,.06,.159,Pn)}e.box(Ci,0,1.64,0,1.948,.118,.144),e.box(vn,0,.419,0,1.412,.131,.602),e.box(Hn,0,.546,0,1.158,.164,.514),e.box(vn,0,.711,-.26,1.325,.493,.102,-.16)}else if(i==="fountain"){for(let[o,a]of[[.16,1.915],[.734,1.122],[1.209,.64]])e.planter(sn,0,o,0,a,.276,a),e.hoop(Ue,0,o+.13,0,a,a,.043,At/2),e.disk(Hn,0,o+.144,0,a*.96,.031),e.disk(sn,0,o+.216,0,a*.273,.542);e.ball(Lt,0,1.604,0,.393);for(let o=0;o<8;o++){let a=o*Ii/8;e.beam(7399678,[.53*en(a),.872,.53*Yt(a)],[.704*en(a),.31,.704*Yt(a)],.044),e.ball(bn,.71*en(a),.36,.71*Yt(a),.124)}}else if(i==="kitchen"){n(1.86,.72,.16),e.box(sn,0,.48,-.02,1.86,.74,.76),e.box(vn,0,.87,-.02,1.92,.09,.82),e.box(Ue,0,.92,-.02,1.94,.035,.84);for(let o of t)e.box(Pn,o*.44,.46,.37,.72,.54,.05),e.ball(Ue,o*.16,.52,.41,.07);e.box(bn,0,1.24,-.37,1.84,.66,.08),e.box(Ci,0,1.4,-.27,1.64,.06,.18);for(let o=-2;o<=2;o++)e.disk([Gn,Hn,Ue,Wi,vn][o+2],o*.28,1.5,-.27,.12,.16);e.disk(fs,-.45,.94,.04,.56,.04),e.planter(16739211,-.45,1.12,.04,.48,.32,.48),e.hoop(Ue,-.45,1.27,.04,.26,.26,.032,At/2),e.disk(Lt,-.45,1.26,.04,.42,.03),e.box(Ci,.46,.95,.06,.56,.05,.38),e.ball(Hn,.38,1.02,.06,.11),e.ball(16752451,.54,1.02,.08,.1)}else throw Error("Missing design: "+i);return e.mesh()}function ic(i){return sp.has(i)||sp.set(i,X2(i)),sp.get(i).clone()}function ap(i,e,t,n=!1){let s=e===0?21:i*e<0?24:n?9:13;return e+(i-e)*Math.exp(-s*t)}function Jg(i,e,t,n){let s=e-i.x,r=t-i.y,o=Math.hypot(s,r);o>n&&(i.x=e-s/o*n,i.y=t-r/o*n);let a=s/Math.max(n,o),l=r/Math.max(n,o),c=h=>{let u=Math.max(0,(Math.abs(h)-.08)/.92);return Math.sign(h)*u*(.68+.32*u)};return{x:a,y:l,ax:c(a),ay:-c(l)}}var Qn=1800,lp=3600,ku=["\u73CA\u745A\u82B1\u56ED","\u6708\u5149\u6C34\u6BCD\u6E7E","\u6C89\u661F\u795E\u6BBF"],ct=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),bt=(i,e,t)=>i+(e-i)*t,jt=(i,e,t)=>{let n=ct((t-i)/(e-i));return n*n*(3-2*n)};function kn(i){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}function Rt(i){return 14*Math.sin(.016*i)+6*Math.sin(.041*i+.5)+18*Math.sin(.009*i-1.3)}function tn(i){return 2.35*Math.sin(i*.028+1.4)+1.7*Math.cos(i*.047)+1.3*Math.sin(i*.015)}function Gs(i){let e=Math.floor(i*100),t=n=>String(n).padStart(2,"0");return t(Math.floor(e/6e3))+":"+t(Math.floor(e/100)%60)+"."+t(e%100)}var cp=28,hp=1.5,up=2.5,Bu=.94,Fu=2.22,fp=.6,sc=.82,dp=.26,pp=[{id:"night",name:"\u591C\u6F9C",preset:"night",suit:2,top:0,base:23.8,lane:-1.65,burst:.72},{id:"frost",name:"\u971C\u6708",preset:"frost",suit:0,top:1,base:22.9,lane:1.65,burst:.58},{id:"amber",name:"\u7425\u73C0",preset:"amber",suit:1,top:2,base:22.1,lane:-.75,burst:.45}];function mp(i,e=0){return i.amp?ct(i.x+Math.sin(e*i.freq+i.phase)*i.amp,-6,6):i.x}var q2=[[0,0],[3.4,1.2],[-2.4,.2],[-4.2,-1.8],[2.2,2.35],[4.1,-1.45],[-2.8,-.6],[-4.2,2.45],[2.8,.5],[.3,-2.3],[-4,1.7],[3.5,-1.1],[1.2,-2.4],[-3.9,2.55],[3.8,1.1],[-2.7,-1.9],[3.9,2.6],[4.4,-2.4],[-3.7,.1],[1.5,2.65],[4.25,-1.9],[-4.15,2.5],[3.75,-1.4],[-3.8,-.6],[3.95,2.55],[-4,-2.35],[3.45,1.6],[-4.25,1.1],[3.8,-2.35],[0,0]],Y2=[[0,0],[3,.8],[-2,.15],[-4,-1.7],[1,1.8],[4,.7],[0,-1.4],[-4,1.4],[-2,-1.2],[3,1.6],[4,-1.65],[-2.5,1.8],[1,.45],[-4,-1.9],[-1,1.6],[4,.5],[2,-1.5],[-3,1.85],[-4,-.6],[2,-1.35],[3,1.5],[-3,-1.65],[0,1.9],[4,-.45],[-2,1.55],[-4,-1.3],[2,-1.85],[4,1.9],[-2,1.25],[0,0]];function xr(i,e,t={}){let n=t.length||Qn,s=(n-60)/Math.max(1,i.length-1),r=[{d:0,x:0,y:0}],o=[],a=[];for(let g=0;g<i.length;g++){let[p,v]=i[g],y=n===Qn&&i.length===30?g*60+47+(e&&g>2&&g<29?[4,-4,0,2][g%4]:0):Math.round(48+g*s+(e&&g>2&&g<i.length-1?[4,-4,0,2][g%4]:0)),_={x:p,y:v,d:y,kind:"ring"};a.push(_),r.push(_),o.push(_)}function l(g){let p=1;for(;p<r.length-1&&r[p].d<g;)p++;let v=r[p-1],y=r[p],_=jt(v.d+4,y.d-9,g);return[bt(v.x,y.x,_),bt(v.y,y.y,_)]}let c=!!t.gp,h=kn(t.seed||701),u=t.jellyEvery||0,f=t.padEvery||0,d=t.vortexEvery||0,m=!!t.movers,x=Math.max(3,Math.floor(a.length/10));for(let g=0;g<a.length;g++){let p=a[g];for(let v=4;v>0;v--){let y=p.d-v*8.1,[_,w]=l(y);o.push({d:y,x:_,y:w,kind:"pearl"})}if(g%x===1&&o.filter(v=>v.kind==="shell").length<(c?14:10)){let v=p.d+8,[y,_]=l(v);o.push({d:v,x:y,y:_,kind:"shell"})}if(g){if(c&&f&&g%f===2&&g<a.length-1){let v=p.d+18,[y,_]=l(v);o.push({d:v,x:ct(y,-4.8,4.8),y:ct(_-.55,-2.9,2.2),kind:"pad"})}if(c&&u&&g%u===Math.min(4,u-1)&&g<a.length-2){let v=p.d+14,[y,_]=l(v),w=ct(_-1.35,-3.1,.2);o.push({d:v,x:y,y:w,kind:"jelly"});let[T,b]=l(v+22),A=ct(Math.max(b+1.45,2.15),1.6,3.15);o.push({d:v+18,x:T,y:A,kind:"pearl",bonus:!0}),o.push({d:v+24,x:T,y:A,kind:"shell",bonus:!0}),o.push({d:v+30,x:T,y:A-.3,kind:"pearl",bonus:!0})}if(c&&d&&g>4&&g%d===3&&g<a.length-2){let v=p.d-19,[y,_]=l(v),w=y>0?-1:1;o.push({d:v,x:ct(y+w*2.95,-5.2,5.2),y:ct(_+(g%2?.5:-.5),-2.4,2.4),kind:"vortex"})}if(e){for(let v of g<8?[24]:[30,11]){let y=p.d-v,[_,w]=l(y),T=g<10?3.35:g<20?3.05:2.8,b=Math.abs(_)>1.5?-Math.sign(_):g%2?-1:1,A=g>=10&&v===30?[b,-b]:[b];for(let S of A){let M=_+S*T;if(Math.abs(M)<=6.1){let C=m&&g>=6&&v===30&&g%2===0;o.push({d:y,x:M,y:w,kind:"mine",amp:C?1.45:0,freq:C?1.55+h()*.65:0,phase:C?h()*Math.PI*2:0})}}}continue}for(let v=0;v<(g>9?2:1);v++){let y=p.d-(v?10:31),[_,w]=l(y),T=_>1?-1:_<-1||(g+v)%2?1:-1,b=ct(_+T*(g%3===1?3.35:4.2),-5.9,5.9),A=ct(w+[0,.9,-1][(g+v)%3],-2.1,2.1),S=m&&g>=8&&v===0&&g%3===0;o.push({d:y,x:b,y:A,kind:"mine",amp:S?1.35:0,freq:S?1.45+h()*.6:0,phase:S?h()*Math.PI*2:0}),g>6&&g%2===0&&!v&&Math.abs(_)<3.4&&o.push({d:y,x:_-T*3.9,y:-w*.65,kind:"mine"})}}}return o.sort((g,p)=>g.d-p.d),{id:t.id||(e?"challenge":"classic"),name:t.name||(e?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6"),stars:t.stars||(e?3:2),subtitle:t.subtitle||"",length:n,gp:c,rivals:!!t.rivals,gates:a,items:o,forks:c?Gg(t.id,a,o):[],pearls:o.filter(g=>g.kind==="pearl").length,shells:o.filter(g=>g.kind==="shell").length,guide:l,timed:e,daily:!!t.daily,day:t.day||""}}function Ra(i,e,t,n,s=!1){let r=kn(e),o=[[0,0]],a=r()<.5?1:-1;for(let l=1;l<i-1;l++){(l===1||r()>(s?.14:.22))&&(a=-a);let c=l/(i-1),h=bt(t*.78,t,c),u=bt(n*.72,n,c),f=+(a*(2.15+r()*Math.max(.5,h-2.15))).toFixed(2),d=+((r()*2-1)*u).toFixed(2);o.push([f,d])}return o.push([0,0]),o}var zu=xr(Y2,!1),$g=xr(q2,!0),{gates:LA,items:DA,pearls:NA,guide:UA}=zu,Ca=xr(Ra(40,20261,4.1,2.2),!1,{id:"bay",name:"\u73CA\u745A\u6D77\u6E7E",stars:2,length:2400,gp:!0,rivals:!0,padEvery:4,jellyEvery:9,vortexEvery:0,movers:!1,seed:311,subtitle:"2,400 m \xB7 4\u4EBA\u7ADE\u901F \xB7 \u6D0B\u6D41\u52A0\u901F\u5E26 \xB7 \u5165\u95E8\u6D77\u57DF"}),rc=xr(Ra(46,20264,4.3,2.45),!1,{id:"jellybay",name:"\u6C34\u6BCD\u661F\u6E7E",stars:2,length:2800,gp:!0,rivals:!0,padEvery:5,jellyEvery:4,vortexEvery:9,movers:!1,seed:443,subtitle:"2,800 m \xB7 \u5BC6\u96C6\u5F39\u8DF3\u6C34\u6BCD\u7FA4 \xB7 \u9AD8\u7A7A\u5F69\u8D1D\u8FD1\u9053"}),oc=xr(Ra(52,20262,4.45,2.65,!0),!1,{id:"trench",name:"\u6DF1\u6E0A\u6D77\u6C9F",stars:3,length:3200,gp:!0,rivals:!0,padEvery:4,jellyEvery:6,vortexEvery:7,movers:!0,seed:577,subtitle:"3,200 m \xB7 \u7ACB\u4F53\u8FD1\u9053 \xB7 \u79FB\u52A8\u6D77\u80C6 \xB7 \u6697\u6D41\u6F29\u6DA1"}),ac=xr(Ra(60,20263,4.65,2.75,!0),!1,{id:"temple",name:"\u6C89\u661F\u56DE\u73AF",stars:4,length:3600,gp:!0,rivals:!0,padEvery:3,jellyEvery:6,vortexEvery:5,movers:!0,seed:919,subtitle:"3,600 m \xB7 \u7EC8\u6781\u957F\u9053 \xB7 \u5168\u673A\u5173 \xB7 \u8D85\u7EA7\u6D0B\u6D41\u96A7\u9053"});function j2(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619)>>>0;return e||1337}function Qg(i=new Date().toLocaleDateString("sv-SE"),e=!1){let t=j2(String(i));if(e)return xr(Ra(50,t,4.45,2.55,!0),!0,{id:"daily",name:"\u6BCF\u65E5\u6D77\u6F6E",stars:3,length:3e3,gp:!0,rivals:!0,daily:!0,day:String(i),padEvery:4,jellyEvery:7,vortexEvery:8,movers:!0,seed:t^21930,subtitle:"3,000 m \xB7 \u4ECA\u65E5\u9650\u5B9A \xB7 \u9650\u65F6\u7EED\u65F6 + 4\u4EBA\u6392\u4F4D"});let n=Ra(30,t,4.3,2.45);return{...xr(n,!0),daily:!0,day:String(i)}}function Vu(i,e,t){if(!i)return null;let n=i.samples,s=n.length-1;if(e===0&&t>n[s][0])return null;let r=0,o=s;if(e===0)for(;o-r>1;){let h=r+o>>1;n[h][0]>t?o=h:r=h}else r=ct(Math.floor(t/3),0,s-1),o=r+1;let a=n[r],l=n[o],c=ct(e===0?(t-a[0])/(l[0]-a[0]):t/3-r);return{d:(r+c)*3,time:bt(a[0],l[0],c),x:bt(a[1],l[1],c),y:bt(a[2],l[2],c)}}function e1(i){if(i.expired)return"C";let e=0;i.rank===1?e+=45:i.rank===2?e+=30:i.rank===3?e+=18:e+=8;let t=i.rings/Math.max(1,i.course.gates.length);return e+=Math.round(t*30),i.hits===0?e+=15:i.hits<=2&&(e+=8),e+=Math.min(15,i.cwwCount*5+i.perfectDrifts*3),e>=82?"S":e>=62?"A":e>=42?"B":"C"}var Ou=class{constructor(e,t=zu){this.course=t,this.event=e,this.reset()}reset(){let e=!!this.course.gp,t=this.course.rivals?pp.map((n,s)=>({...n,d:2.5+s*1.4,x:n.lane,y:0,vx:0,speed:0,boost:0,done:!1,finishTime:0,nextBoost:5+s*3.5})):[];Object.assign(this,{items:this.course.items.slice(),nextFork:0,branch:null,crystals:0,discoveries:[],d:0,x:0,y:0,vx:0,vy:0,time:0,speed:0,count:0,shells:0,rings:0,chain:0,perfect:0,perfectDrifts:0,cwwCount:0,pads:0,jumps:0,longest:0,deadline:this.course.timed?e?34:cp:1/0,expired:!1,taken:new Set,boostBuffer:0,gold:0,section:0,energy:e?55:40,nitros:e?1:0,jet:0,miniReady:0,drift:0,driftCooldown:0,surge:0,cww:0,vortexDrag:0,hit:0,combo:0,cursor:0,done:!1,samples:[[0,0,0]],hits:0,rivals:t,rank:t.length?t.length+1:1,launched:!1,speedMult:1,pearlMult:1})}applyBuff(e){(e==="nitro"||e==="feast")&&(this.nitros=2,this.energy=100),e==="feast"&&(this.speedMult=1.06),e==="pearl"&&(this.pearlMult=1.25)}get length(){return this.course.length||Qn}get remaining(){return Math.max(0,this.deadline-this.time)}addEnergy(e){if(this.energy+=e,this.course.gp)for(;this.energy>=100&&this.nitros<2;)this.energy-=100,this.nitros++,this.event("nitroReady");this.energy=ct(this.energy,0,100)}launch(){return this.launched||this.done||this.time>.65?!1:(this.launched=!0,this.jet=Math.max(this.jet,2.2),this.speed=Math.max(this.speed,26),this.addEnergy(22),this.event("launch"),!0)}triggerCWW(){this.cww=Math.max(this.cww,2.45),this.surge=Math.max(this.surge,2.45),this.cwwCount++,this.hit=0,this.vortexDrag=0,this.event("cww")}boost(){if(!this.done){if(this.course.gp){if(this.nitros>=1&&this.surge<=.4){this.nitros--,this.boostBuffer=0,this.surge=3.25,this.hit=0,this.vortexDrag=0,this.jet>.08||this.miniReady>0?(this.miniReady=0,this.triggerCWW()):this.event("boost");return}if(this.miniReady>0){this.miniReady=0,this.jet=Math.max(this.jet,1.9),this.addEnergy(14),this.surge>.15?this.triggerCWW():this.event("double");return}if(this.surge>0)return;this.energy>=86?this.boostBuffer=.25:this.event("empty");return}if(!(this.surge>0)){if(this.energy<99.99){this.energy>=88?this.boostBuffer=.22:this.event("empty");return}this.boostBuffer=0,this.energy=0,this.surge=2.85,this.hit=0,this.event("boost")}}}choosePath(e){let t=this.course.forks?.[this.nextFork];if(!t||e!==t.main||(this.nextFork++,Math.hypot(this.x-t.entry.x,this.y-t.entry.y)>=Fu))return e;for(let n=0;n<t.alternate.length;n++)this.items[t.start+n]=t.alternate[n];return this.branch=t,this.crystals=0,this.items[t.start]}tick(e,t,n,s){if(this.done)return;let{timed:r,gp:o}=this.course,{items:a}=this,l=this.length;e=Math.min(e,this.remaining);let c=y=>Math.max(0,y-e);this.surge=c(this.surge),this.cww=c(this.cww),this.jet=c(this.jet),this.miniReady=c(this.miniReady),this.hit=c(this.hit),this.vortexDrag=c(this.vortexDrag),this.driftCooldown=c(this.driftCooldown),this.gold=c(this.gold);let h=this.energy;if(s&&!this.driftCooldown){if(Math.abs(t)>.25&&Math.abs(this.x)<6.45&&this.speed>10){let y=this.drift;this.drift=Math.min(1,this.drift+e*1.75*Math.abs(t)),y<sc&&this.drift>=sc&&(this.gold=dp)}}else this.drift>0&&(this.drift>=fp&&(this.gold&&this.perfectDrifts++,this.jet=Math.max(this.jet,this.gold?2.05:.7+this.drift*.65),o&&(this.miniReady=1.15),this.addEnergy(this.gold?28:18*this.drift),this.driftCooldown=1.15,o&&this.surge>.15?this.triggerCWW():this.event("drift")),this.drift=this.gold=0);let u=(o?19.6:18.6)*(this.speedMult||1),f=this.hit>.55?8.5:u+(this.cww>0?19.2:(this.jet>0?7:0)+(this.surge>0?12.2:0))-(this.vortexDrag>0&&this.cww<=0&&this.surge<=0?6.5:0);this.speed=bt(this.speed,f,1-Math.exp(-e*(this.speed<f?3.5:6)));let d=this.d,m=this.x,x=this.y,g=Math.min(e,(l-this.d)/Math.max(.1,this.speed));this.time+=g,this.d+=g*this.speed;let p=this.cww>0?1.28:this.surge?1.23:1;for(this.vx=ap(this.vx,t*p*(this.drift?10.6:8.8),e,this.drift>0),this.vy=ap(this.vy,n*p*6.8,e),this.x=ct(this.x+this.vx*g,-6.5,6.5),this.y=ct(this.y+this.vy*g,-3.7,3.6),Math.abs(this.x)>=6.5&&(this.vx=0),(this.y===3.6||this.y===-3.7)&&(this.vy=0),this.addEnergy(e*(o?1.35:.85));this.cursor<a.length&&this.d>=a[this.cursor].d-.4;){let y=a[this.cursor++];if(y.skip)continue;y.kind==="ring"&&(y=this.choosePath(y));let _=mp(y,this.time),w=Math.hypot(_-this.x,y.y-this.y);if(y.kind==="ring"){if(w<Fu){let T=w<Bu;T&&this.perfect++,r&&(this.deadline+=T?up:hp),this.jet=Math.max(this.jet,1.75),this.chain++,this.longest=Math.max(this.longest,this.chain),this.rings++,this.addEnergy(o?14:12),this.taken.add(y),this.event(T?"perfect":"ring",y)}else this.chain=0,r&&this.event("miss");y.portal&&this.event("branch"),y.treasure&&(this.crystals>=3&&this.taken.has(y)?(this.discoveries.push(y.treasure.id),this.event("treasure",y)):this.event("chestMiss"),this.branch=null)}else if(y.kind==="pad")w<2.35&&(this.pads++,this.jet=Math.max(this.jet,2),this.addEnergy(18),this.taken.add(y),o&&this.surge>.15?this.triggerCWW():this.event("pad",y));else if(y.kind==="jelly")w<2.2&&(this.jumps++,this.vy=11.2,this.jet=Math.max(this.jet,2.1),this.addEnergy(16),this.taken.add(y),o&&this.surge>.15?this.triggerCWW():this.event("jump",y));else if(y.kind==="vortex")w<2.15&&(this.taken.add(y),this.surge>0||this.cww>0?(this.addEnergy(12),this.event("shield",y)):(this.vortexDrag=1.25,this.jet=0,this.vx+=this.x<_?-4.2:4.2,this.event("vortex",y)));else if(y.kind==="shell")w<1.65&&(this.shells++,this.taken.add(y),this.event("shell",y));else if(y.kind==="pearl")w<(y.crystal?1.85:1.45)?(this.addEnergy(8),this.count++,this.combo++,this.taken.add(y),this.event("pearl",y),y.crystal&&(this.crystals++,this.event("crystal"))):this.combo=0;else if(w<1.43&&!this.hit){if(this.taken.add(y),this.surge>0||this.cww>0){this.event("shield",y);continue}this.hit=1.5,this.jet=0,this.hits++,this.chain=0,this.vx=this.x<_?-6:6,this.event("hit",y)}}if(this.boostBuffer>0?(o?this.nitros>=1:this.energy>=100)?this.boost():(this.boostBuffer=c(this.boostBuffer),this.boostBuffer||this.event("empty")):!o&&h<100&&this.energy>=100&&this.event("ready"),this.rivals.length){let y=this.d>=l-1e-6,_=this.rank,w=0;for(let T of this.rivals){if(!T.done){T.boost=Math.max(0,T.boost-g),this.time>=T.nextBoost&&(T.boost=2.1,T.nextBoost=this.time+7.5+(1-T.burst)*6);let b=this.d-T.d,A=ct(b*.045,-3.4,4.4),S=Math.sin(this.time*.6+T.lane*2)*1.1,M=T.base+(T.boost>0?5.6:0)+A+S;T.speed=bt(T.speed,M,1-Math.exp(-g*2.6)),T.d+=T.speed*g;let[C,P]=this.course.guide(T.d+4),I=ct(C+T.lane*Math.cos(this.time*.35+T.base),-5.6,5.6),D=ct(P+Math.sin(this.time*.9+T.lane)*.55,-2.8,3);T.vx=(I-T.x)*3.5,T.x=bt(T.x,I,1-Math.exp(-g*4.5)),T.y=bt(T.y,D,1-Math.exp(-g*4.5)),T.d>=l&&(T.finishTime=this.time-(T.d-l)/T.speed,T.d=l,T.done=!0)}(y?T.done&&T.finishTime<this.time:T.d>this.d)&&w++}this.rank=w+1,this.time>1.8&&this.rank<_&&this.event("overtake")}let v=Math.min(2,Math.floor(this.d/l*3));if(v!==this.section&&(this.section=v,this.event("section")),this.d>=l-1e-6?(this.d=l,this.done=!0):this.remaining<=1e-8&&(this.time=this.deadline,this.expired=this.done=!0),this.d>=this.samples.length*3){let y=ct((this.samples.length*3-d)/(this.d-d));this.samples.push([+(this.time-g+g*y).toFixed(4),+bt(m,this.x,y).toFixed(3),+bt(x,this.y,y).toFixed(3)])}this.done&&this.event(this.expired?"timeout":"finish")}};function gp(i,e){if(e===Cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ya||e===$l){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ya)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Hu=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Sp(t)}),this.register(function(t){return new wp(t)}),this.register(function(t){return new Dp(t)}),this.register(function(t){return new Np(t)}),this.register(function(t){return new Up(t)}),this.register(function(t){return new Ap(t)}),this.register(function(t){return new Ep(t)}),this.register(function(t){return new Rp(t)}),this.register(function(t){return new Cp(t)}),this.register(function(t){return new Mp(t)}),this.register(function(t){return new Ip(t)}),this.register(function(t){return new Tp(t)}),this.register(function(t){return new Lp(t)}),this.register(function(t){return new Pp(t)}),this.register(function(t){return new vp(t)}),this.register(function(t){return new Fp(t)}),this.register(function(t){return new Op(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=ks.extractUrlBase(e);o=ks.resolveURL(c,this.path)}else o=ks.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new ha(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===r1){try{o[gt.KHR_BINARY_GLTF]=new kp(e)}catch(u){s&&s(u);return}r=JSON.parse(o[gt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Xp(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case gt.KHR_MATERIALS_UNLIT:o[u]=new bp;break;case gt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Bp(r,this.dracoLoader);break;case gt.KHR_TEXTURE_TRANSFORM:o[u]=new zp;break;case gt.KHR_MESH_QUANTIZATION:o[u]=new Vp;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K2(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var gt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vp=class{constructor(e){this.parser=e,this.name=gt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ke(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Cn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new hr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Gl(h),c.distance=u;break;case"spot":c=new Hl(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ps(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},bp=class{constructor(){this.name=gt.KHR_MATERIALS_UNLIT}getMaterialType(){return an}extendParams(e,t,n){let s=[];e.color=new ke(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Cn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(s)}},Mp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Sp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new de(a,a)}return Promise.all(r)}},wp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Tp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Ap=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new ke(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Cn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,on)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Ep=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Rp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new ke().setRGB(a[0],a[1],a[2],Cn),Promise.all(r)}},Cp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ip=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new ke().setRGB(a[0],a[1],a[2],Cn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,on)),Promise.all(r)}},Pp=class{constructor(e){this.parser=e,this.name=gt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Lp=class{constructor(e){this.parser=e,this.name=gt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Dp=class{constructor(e){this.parser=e,this.name=gt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Np=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Up=class{constructor(e){this.parser=e,this.name=gt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Fp=class{constructor(e){this.name=gt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},Op=class{constructor(e){this.name=gt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Pi.TRIANGLES&&c.mode!==Pi.TRIANGLE_STRIP&&c.mode!==Pi.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],f=c[0].count,d=[];for(let m of u){let x=new st,g=new U,p=new pn,v=new U(1,1,1),y=new Ls(m.geometry,m.material,f);for(let _=0;_<f;_++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&v.fromBufferAttribute(l.SCALE,_),y.setMatrixAt(_,x.compose(g,p,v));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];y.instanceColor=new lr(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,l[_]);Ot.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},r1="glTF",lc=12,t1={JSON:1313821514,BIN:5130562},kp=class{constructor(e){this.name=gt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,lc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==r1)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-lc,r=new DataView(e,lc),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===t1.JSON){let c=new Uint8Array(e,lc+o,a);this.content=n.decode(c)}else if(l===t1.BIN){let c=lc+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Bp=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=gt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Gp[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Gp[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Ia[f.componentType];c[u]=d.name,l[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=l[m];g!==void 0&&(x.normalized=g)}u(d)},a,c,Cn,f)})})}},zp=class{constructor(){this.name=gt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Vp=class{constructor(){this.name=gt.KHR_MESH_QUANTIZATION}},Gu=class extends Us{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,m=e*c,x=m-c,g=-2*d+3*f,p=d-f,v=1-g,y=p-f+u;for(let _=0;_!==a;_++){let w=o[x+_+a],T=o[x+_+l]*h,b=o[m+_+a],A=o[m+_]*h;r[_]=v*w+y*T+g*b+p*A}return r}},Z2=new pn,Hp=class extends Gu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Z2.fromArray(r).normalize().toArray(r),r}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ia={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n1={9728:En,9729:Rn,9984:Hh,9985:fa,9986:ro,9987:fi},i1={33071:$i,33648:Jo,10497:es},xp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Gp={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J2={CUBICSPLINE:void 0,LINEAR:Vr,STEP:zr},yp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $2(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new eo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ci})),i.DefaultMaterial}function go(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ps(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q2(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],f=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function eS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tS(i){let e,t=i.extensions&&i.extensions[gt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_p(t.attributes):e=i.indices+":"+_p(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+_p(i.targets[n]);return e}function _p(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Wp(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iS=new st,Xp=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Bl(this.options.manager):this.textureLoader=new Wl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ha(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return go(r,a,s),ps(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[gt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(ks.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=xp[s.type],a=Ia[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new mn(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=xp[s.type],c=Ia[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,y=t.cache.get(v);y||(x=new c(a,p*d,s.count*d/h),y=new Wr(x,d/h),t.cache.add(v,y)),g=new ar(y,l,f%d/h,m)}else a===null?x=new c(s.count*l):x=new c(a,f,s.count*l),g=new mn(x,l,m);if(s.sparse!==void 0){let p=xp.SCALAR,v=Ia[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,w=new v(o[1],y,s.sparse.count*p),T=new c(o[2],_,s.sparse.count*l);a!==null&&(g=new mn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,A=w.length;b<A;b++){let S=w[b];if(g.setX(S,T[b*l]),l>=2&&g.setY(S,T[b*l+1]),l>=3&&g.setZ(S,T[b*l+2]),l>=4&&g.setW(S,T[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=n1[f.magFilter]||Rn,h.minFilter=n1[f.minFilter]||fi,h.wrapS=i1[f.wrapS]||es,h.wrapT=i1[f.wrapT]||es,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==En&&h.minFilter!==Rn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let f=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new xn(x);g.needsUpdate=!0,f(g)}),t.load(ks.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),ps(u,o),u.userData.mimeType=o.mimeType||nS(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[gt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[gt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[gt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new cr,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Yr,Fn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return eo}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[gt.KHR_MATERIALS_UNLIT]){let u=s[gt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new ke(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],Cn),a.opacity=f[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,on)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);let h=r.alphaMode||yp.OPAQUE;if(h===yp.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===yp.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new de(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==an&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==an){let u=r.emissiveFactor;a.emissive=new ke().setRGB(u[0],u[1],u[2],Cn)}return r.emissiveTexture!==void 0&&o!==an&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,on)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),ps(u,r),t.associations.set(u,{materials:e}),r.extensions&&go(s,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[gt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return s1(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=tS(c),u=s[h];if(u)o.push(u.promise);else{let f;c.extensions&&c.extensions[gt.KHR_DRACO_MESH_COMPRESSION]?f=r(c):f=s1(new Tt,c,t),s[h]={primitive:c,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?$2(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=o[d],p,v=c[d];if(g.mode===Pi.TRIANGLES||g.mode===Pi.TRIANGLE_STRIP||g.mode===Pi.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Xr(x,v):new ft(x,v),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Pi.TRIANGLE_STRIP?p.geometry=gp(p.geometry,$l):g.mode===Pi.TRIANGLE_FAN&&(p.geometry=gp(p.geometry,ya));else if(g.mode===Pi.LINES)p=new oa(x,v);else if(g.mode===Pi.LINE_STRIP)p=new jr(x,v);else if(g.mode===Pi.LINE_LOOP)p=new vl(x,v);else if(g.mode===Pi.POINTS)p=new Ds(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&eS(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ps(p,r),g.extensions&&go(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&go(s,u[0],r),u[0];let f=new An;r.extensions&&go(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new dn(fr.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ti(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ps(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let f=new st;r!==null&&f.fromArray(r.array,c*16),l.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new _l(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,v=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",v)),c.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let y=0,_=f.length;y<_;y++){let w=f[y],T=d[y],b=m[y],A=x[y],S=g[y];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let M=n._createAnimationTracks(w,T,b,A,S);if(M)for(let C=0;C<M.length;C++)p.push(M[C])}let v=new to(r,void 0,p);return ps(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],f=c[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,iS)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new sa:c.length>1?h=new An:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,f=c.length;u<f;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ps(h,r),r.extensions&&go(n,h,r),r.matrix!==void 0){let u=new st;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new An;n.name&&(r.name=s.createUniqueName(n.name)),ps(r,n),n.extensions&&go(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Fn||f instanceof xn)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];yr[r.path]===yr.weights?e.traverse(function(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}):l.push(a);let c;switch(yr[r.path]){case yr.weights:c=ss;break;case yr.rotation:c=rs;break;case yr.translation:case yr.scale:c=os;break;default:n.itemSize===1?c=ss:c=os;break}let h=s.interpolation!==void 0?J2[s.interpolation]:Vr,u=this._getArrayFromAccessor(n);for(let f=0,d=l.length;f<d;f++){let m=new c(l[f]+"."+yr[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Wp(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof rs?Hp:Gu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sS(i,e,t){let n=e.attributes,s=new hi;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),a.normalized){let h=Wp(Ia[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(l.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),l.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),l.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=Wp(Ia[f.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new jn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function s1(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Gp[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return yt.workingColorSpace!==Cn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`),ps(i,e),sS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Q2(i,e.targets,t):i})}function o1(i){let e=new Map,t=new Map,n=i.clone();return a1(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function a1(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)a1(i.children[n],e.children[n],t)}var cc=["\u6674\u6D77","\u971C\u6708","\u591C\u6F9C","\u7425\u73C0","\u7D2B\u85E4","\u6C50\u6A31"],Wu=["\u6D41\u4E91","\u6708\u7259","\u9AD8\u675F","\u6D77\u5377","\u53CC\u9AFB","\u82B1\u9AFB"],qp=["\u6F84\u6F88","\u661F\u8292","\u91D1\u7802","\u6C34\u5149"],Yp=["\u67D4\u5F27","\u5E73\u7709","\u626C\u7709","\u67F3\u53F6"],l1=[[0,-.36,.23,-.21,.06,.48,.32],[1,.15,-.46,.02,.11,-.32,.06],[2,-.46,.36,-.36,-.16,.75,.31],[3,.26,-.12,.13,-.09,.26,.14],[2,.32,-.34,.12,.18,-.38,-.1],[0,-.12,.02,-.12,-.05,.35,.03]],Pa=[["\u539F\u8272",null],["\u6708\u5149\u94F6","#dbebff"],["\u6D77\u76D0\u84DD","#68badb"],["\u4E01\u9999\u7D2B","#ac8eee"],["\u6A31\u82B1\u7C89","#f6a9bc"],["\u871C\u91D1","#efc079"],["\u7EA2\u8336\u68D5","#ac5c44"],["\u58A8\u84DD","#273250"]],La=[["\u539F\u8272",null],["\u6D77\u84DD","#3c94ff"],["\u7FE1\u7FE0","#31c89a"],["\u7425\u73C0","#ffae35"],["\u66AE\u7D2B","#a176fb"],["\u8537\u8587","#f26899"],["\u82CD\u9752","#48d6e5"],["\u8336\u8910","#9d5c42"]],Xu={width:"\u8138\u5BBD",chin:"\u4E0B\u5DF4\u957F\u5EA6",eyes:"\u773C\u775B\u5927\u5C0F",gap:"\u773C\u8DDD",tilt:"\u773C\u5C3E\u4E0A\u626C",brows:"\u7709\u6BDB\u9AD8\u4F4E",nose:"\u9F3B\u5C16\u9AD8\u5EA6",mouth:"\u5634\u5507\u5BBD\u5EA6",smile:"\u5634\u89D2\u5F27\u5EA6",shoulder:"\u80A9\u5BBD",waist:"\u8170\u8EAB",tail:"\u9C7C\u5C3E\u7C97\u7EC6",fin:"\u5C3E\u9CCD\u5927\u5C0F",length:"\u53D1\u68A2\u957F\u5EA6"},rS={face:cc.length,hair:Wu.length,hairColor:Pa.length,irisColor:La.length,eyeStyle:qp.length+1,browStyle:Yp.length+1};function Ws(i){let e={};for(let[t,n]of Object.entries(rS)){let s=i?.[t];e[t]=Number.isInteger(s)&&s>=0&&s<n?s:0}for(let t of Object.keys(Xu)){let n=i?.[t];e[t]=Number.isFinite(n)?Math.min(100,Math.max(-100,Math.round(n))):0}return e}var oS=[["\u6674\u6D77",{}],["\u971C\u6708",{face:1,hair:1,chin:-14,fin:18}],["\u591C\u6F9C",{face:2,hair:2,eyes:8,tilt:24,length:12}],["\u7425\u73C0",{face:3,hair:3,smile:18,waist:12}],["\u7D2B\u85E4",{face:0,hair:2,hairColor:3,irisColor:6,eyeStyle:2,width:-24,tilt:35,fin:54,waist:-18}],["\u6C50\u6A31",{face:1,hair:0,eyeStyle:4,hairColor:4,irisColor:2,smile:34,chin:-28,eyes:25,length:38}]].map(([i,e])=>({name:i,look:Ws(e)})),aS=[{},{fin:14,waist:-12,mouth:-16,smile:17},{fin:37,length:21,waist:-13,smile:-14,browStyle:3},{smile:46,length:11,waist:9,fin:-15},{eyeStyle:1,smile:13,fin:54,shoulder:-16,length:9},{eyeStyle:4,smile:25,mouth:18,fin:11}],ms=cc.map((i,e)=>({name:i,look:Ws({face:e,hair:e,...aS[e]})}));function c1(i){let e=Ws(i);if(i?.version===2)return e;let t=oS.findIndex(n=>Object.keys(e).every(s=>n.look[s]===e[s]));return t<0?e:Ws(ms[t].look)}var f1=[[9536461,14999294,8183021,238809,16420317,16760146,247007],[1324407,1141911,8060897,6684660,5736191,12775167,5565135],[2036543,4337775,13912458,16400484,10178790,16561236,16746807],[9516876,15757897,16764019,16743216,16336997,16767619,1685135],[5256347,10052065,15897833,10354175,11813882,16238079,6008831],[14049154,16755629,16768946,16270714,16756360,16765820,9597673]].map(i=>i.map(e=>new ke(e))),{PI:ei,sin:Bt,cos:Vt,max:jp,min:hc,pow:lS}=Math,ti=(i,e,t)=>new U(i,e,t),Xi=ti(0,0,1),Wn=[-1,1],Kp=new Map,qu=0,cS=1,qi=2,h1=3,Zp=4,hS=5,Yu=6;function uS(i){let e=[],t=[],n=[],s=[],r=[],o=[],a=0;function l(b,A,S,M,C,P,I){e.push(b.x,b.y,b.z),n.push(A,S),s.push(M,C,P);let D=I?jp(0,hc(4,(.988-b.y)/.161)):0,O=hc(3,Math.floor(D)),F=D-O,H=fr.smoothstep(b.z,-.08,.13);r.push(O===0?9:13+O,14+O,O===0?9:9+O,10+O),o.push((1-F)*(1-H),F*(1-H),(1-F)*H,F*H)}function c(b,A,S){let M=e.length/3;for(let C=0;C<=b;C++)for(let P=0;P<=A;P++)if(S(C/b,P/A),C&&P){let I=M+C*(A+1)+P;t.push(I-A-2,I-A-1,I,I-A-2,I,I-1)}}function h(b,A,S=.45,M=0,C=Xi,P=qu,I=!0,D=16){let O=new is(b.map(J=>ti(...J))),F=++a*.61803399%1,H=Array.isArray(A)?A:null;P===qu&&(D=jp(D,6*(b.length-1)));let z;c(D,P===qi?6:10,(J,re)=>{if(re===0){let fe=O.getPoint(J),Ke=O.getTangent(J),Xe=ti().crossVectors(C,Ke);Xe.lengthSq()<1e-4&&(Xe=ti().crossVectors(ti(0,1,0),Ke)),Xe.normalize(),z&&Xe.dot(z.side)<0&&Xe.negate();let $=ti().crossVectors(Ke,Xe),Z=H?J*(H.length-1):0,pe=Math.floor(Z),Ve=H?fr.lerp(H[pe],H[hc(H.length-1,pe+1)],Z-pe):A;z={center:fe,side:Xe,out:$,radius:Ve}}let le=re*2*ei,_e=z.center.clone().addScaledVector(z.side,z.radius*Vt(le)).addScaledVector(z.out,z.radius*S*Bt(le));l(_e,.5+.5*Vt(le),J,P,M,F,I)})}let u=(b,A=.004)=>h(b,A,1,0,Xi,qi,!1,Math.max(6,b.length*3));function f(b,A,S,M,C=M,P=M,I=h1,D=0,O=0){let F=I===Zp;c(F?4:8,F?8:10,(H,z)=>{let J=(H-.5)*ei,re=2*ei*z,le=Vt(J),_e=M*le*Vt(re),fe=C*Bt(J);l(ti(b+Vt(D)*_e-Bt(D)*fe,A+Bt(D)*_e+Vt(D)*fe,S+P*le*Bt(re)),z,H,I,O,0,!1)})}function d(b,A,S,M,C=0){function P(I,D,O){c(4,8,(F,H)=>{let z=[0,.48,1,.54,0][Math.round(F*4)],J=H*2*ei,re=M*I*z*Vt(J),le=M*I*(F-.5)*3.21;l(ti(b+Vt(C)*re-Bt(C)*le,A+Bt(C)*re+Vt(C)*le,S+D+z*M*.64*Bt(J)),H,F,O,0,0,!1)})}P(1.12,0,qi),P(.834,.292*M,Zp)}let m=(b,A)=>A.map(([S,M,C])=>[b*S,M,C]),x=(b,A,S,M=.5,C=0,P=Xi)=>h(m(b,A),S,M,C,P);c(24,64,(b,A)=>{let S=(A-.5)*ei*2,M=1.74-.55*Vt(S)+.1*(1-Vt(S))-.1*lS(jp(Vt(S),0),4),C=b*M,P=Bt(C)*(1+.013*Vt(23*S+2.2*C));l(ti(.268*Bt(S)*P,1.084+.347*Vt(C),-.092+.309*Vt(S)*P),A,b,cS,0,0,!1)});function g(b,A,S,M=!1){let C=M?15:17;for(let P=0;P<C;P++){let I=P/(C-1),D=1.03+I*(2*ei-2.06),O=Bt(D),F=Vt(D),H=Bt(P*7.3),z=.028*H,J=M?.703+.046*Bt(P*3.68)-.06*O*O:hc(.698,b+.086*Bt(8*I+.2)+.05*Vt(9*P)+.072*O*O),re=A*(.95+.1*H),le=[[.13*O,1.362,-.084+.14*F],[.247*O,1.225,-.086+.264*F],[.273*O,1.057,-.099+.294*F],[(M?.268:.29)*O,.876,-.13+.28*F],[re*O+S*.38,.82+(J-.82)*.34,-.171+.29*F+z],[(re+.035*H)*O+S*.9,.82+(J-.82)*.76,-.226+.289*F+z],[(re+.054)*O+S+.047*H,J,-.23+.262*F+.067*H]];M?le.splice(3,4,[.289*O,.919,-.124+.29*F],[.283*O,.813,-.132+.279*F],[.259*O,.745+J*.03,-.138+.246*F],[.204*O-.026,J,-.125+.194*F]):b>.5&&(le[4]=[re*O,.796,-.125+.28*F],le[5]=[re*.9*O,.738,-.137+.262*F],le[6]=[re*.78*O+.03*H,J,-.114+.23*F]),h(le,[.024,.059,.081,.081,.068,.042,.001],.63,H*.4,ti(O*.65,0,F),qu,!0,24)}}function p(b,A=.005,S=0){let M=(C,P,I,D)=>x(b,C.map(([O,F,H],z)=>[O+(z<2?A:0),F+(z<3?S:0),H]),P,I,D);M([[-.074,1.348,.078],[.014,1.36,.135],[.12,1.294,.196],[.219,1.204,.137],[.284,1.151,.026],[.316,1.167,-.025]],[.04,.074,.082,.062,.025,.001],.52,.15),M([[-.071,1.312,.124],[-.012,1.29,.194],[.09,1.208,.222],[.202,1.149,.163],[.266,1.144,.08]],[.037,.065,.05,.029,.001],.49,.3),M([[-.057,1.286,.168],[.014,1.212,.217],[.091,1.162,.212],[.154,1.142,.179]],[.031,.034,.015,.001],.4,.58),M([[-.071,1.31,.131],[-.133,1.3,.164],[-.205,1.224,.149],[-.239,1.12,.102],[-.212,1.036,.125]],[.045,.072,.056,.03,.001],.56,.32),M([[-.067,1.3,.162],[-.114,1.235,.207],[-.163,1.167,.185],[-.183,1.109,.147]],[.018,.031,.015,.001],.45,.78),M([[-.048,1.323,.164],[-.012,1.287,.24],[.093,1.228,.254],[.212,1.193,.192],[.29,1.202,.079]],[.004,.012,.009,.006,4e-4],.7,.93)}function v(b,A,S){x(b,[[.169,1.302,.108],[.239,1.162,.125],[.237,1.011,.102],[.259,.891,.117],[.309,.79,.148],[.276,.744+(A-.744)*.5,.182],[.234,A,.194]],[.026,.059,.044,.033,.039,.022,.001],.58,S),x(b,[[.22,1.176,.167],[.206,1.065,.152],[.219,.955,.137],[.267,.881,.168],[.273,.799,.194]],[.007,.015,.012,.008,.001],.53,S+.46)}if(i===0){g(.164,.37,.091),p(1),x(1,[[-.066,1.292,.167],[-.053,1.235,.229],[-.026,1.158,.236],[.015,1.104,.217],[.044,1.1,.204]],[.014,.015,.008,.004,4e-4],.49,.7),x(1,[[-.094,1.278,.187],[-.119,1.221,.214],[-.16,1.155,.194],[-.186,1.092,.164],[-.171,1.069,.145]],[.011,.016,.007,.004,4e-4],.58,.85);for(let b of Wn)v(b,.574+b*.036,.26),x(b,[[.222,1.214,.122],[.251,1.096,.153],[.219,.984,.16],[.238,.877,.177],[.268,.812,.186],[.263,.726,.202],[.219,.681,.189]],[.02,.017,.012,.009,.006,.004,4e-4],.44,.98),x(b,[[.242,1.211,.034],[.276,1.102,.004],[.301,.921,-.054],[.387,.762,-.046],[.401,.617,-.11],[.369,.43,-.142],[.403,.312,-.121]],[.037,.034,.021,.022,.017,.014,4e-4],.54,.36),x(b,[[.176,1.356,-.014],[.25,1.25,.061],[.292,1.096,-.027],[.342,.945,-.11],[.364,.815,-.087],[.326,.655,-.069],[.383,.434,-.12],[.473,.393,-.185]],[.025,.058,.064,.057,.054,.049,.031,.001],.64,.15)}else if(i===1){g(.687,.271,-.054,!0),p(-1,-.06,.016),h([[.132,1.311,.134],[.113,1.237,.225],[.064,1.175,.236],[-.064,1.125,.231],[-.177,1.085,.143]],[.017,.024,.016,.006,3e-4],.52,.77);for(let b of Wn){let A=b<0?.665:.867;x(b,[[.15,1.326,.121],[.238,1.228,.131],[.267,1.097,.108],[.26,.959,.115],[.204,A,.143]],[.013,.057,.066,.046,.001],.58,.48),x(b,[[.221,1.223,.122],[.215,1.131,.16],[.219,1.019,.149],[.188,A+.068,.147]],[.008,.026,.018,.001],.4,.8)}}else if(i===2){for(let b=-3;b<=3;b++){let A=b/3;h([[.01,1.32,-.218],[-.06+.086*A,1.451,-.264],[-.21+.1*A,1.389,-.34],[-.305+.105*A,1.161,-.378],[-.346+.097*A,.84,-.368],[-.244+.108*A,.57,-.48],[-.084+.113*A,.348,-.505],[.057+.183*A,.213+.213*A+.02*Bt(4*b),-.551+.124*A]],[.044,.087,.094,.106,.099,.089,.043,.001],.77,.47*A,ti(0,0,-1),qu,!0,28)}f(-.048,1.376,-.23,.119,.065,.112,qi,.38);for(let b of Wn)h([[.072*b,1.387,-.207],[-.057+.104*b,1.47,-.297],[-.251+.159*b,1.32,-.306],[-.365+.151*b,1.067,-.293],[-.368+.141*b,.796,-.341],[-.206+.142*b,.561,-.397],[.015+.123*b,.472-.146*b,-.451],[.174+.112*b,.434-.156*b,-.522]],[.022,.031,.039,.039,.034,.03,.013,2e-4],.55,.63);for(let b=-4;b<=4;b++){let A=.045*b;h([[.45*A,1.41,0],[.78*A,1.338,.142],[A,1.226,.227-1.71*A*A],[A*.95-.008,1.135,.225-1.43*A*A],[A*.9-.018,1.099+.021*Bt(b*1.4),.21-1.5*A*A]],[.021,.042,.036,.028,8e-4],.55,.31*Bt(7*b))}for(let b of Wn)x(b,[[.122,1.344,.091],[.211,1.246,.148],[.243,1.114,.128],[.235,.93,.131],[.222,.716,.125],[.256,.589,.147]],[.026,.065,.066,.049,.029,.001],.51,.29),x(b,[[.213,1.281,.13],[.235,1.104,.177],[.215,.922,.173],[.19,.864,.165]],[.014,.031,.015,.001],.53,.64)}else if(i===3){g(.6,.299,-.02),p(-1,.034,.01),h([[.038,1.314,.134],[.023,1.234,.205],[.011,1.167,.234],[-.025,1.125,.219],[-.073,1.134,.203],[-.066,1.149,.207]],[.013,.022,.012,.008,.006,3e-4],.54,.8);for(let b of Wn){for(let A=0;A<3;A++){let S=A*.036;x(b,[[.137,1.353,.046-S],[.271+S*.39,1.245,.039-S],[.261+S*.5,1.021,.001-S],[.315+S*.46,.904,-.023-S],[.312-S*.23,.779,.038-S],[.225+S*.48,.679,.013-S],[.296+S*.4,.559+S*.86,.085-S],[.357+S*.14,.617+S*.8,.107-S],[.31,.656+S*.79,.141-S]],[.03,.063,.057,.051,.056,.048,.04,.023,.001],.74,A*.19)}v(b,.632+b*.055,.19),x(b,[[.265,1.102,.09],[.296,.889,.094],[.291,.807,.105],[.219,.659,.102],[.28,.526,.139],[.384,.595,.146],[.332,.667,.159]],[.014,.015,.014,.012,.007,.005,3e-4],.54,.72)}}else if(i===4){g(.582,.227,.018);for(let b of Wn){for(let A=0;A<5;A++){let S=(A-2)/2;x(b,[[.176,1.285,-.157],[.294+.045*S,1.315,-.246],[.327+.045*S,1.154,-.278],[.293+.063*S,.943,-.236],[.384+.064*S,.669,-.163],[.429+.075*S,.438,-.127],[.37+.061*S,.247,-.237],[.279+.042*S,.176+S*.124,-.28]],[.02,.065,.072,.068,.07,.074,.04,.001],.75,S*.6);let M=ei*S*.48;x(b,[[.164,1.275,-.087],[.247,1.438+.026*Vt(M),-.083+.09*Bt(M)],[.361+.032*Vt(M),1.385,-.078+.116*Bt(M)],[.35,1.278,-.06+.075*Bt(M)],[.253,1.233,-.113]],[.038,.055,.068,.051,.012],.85,.15*S)}x(b,[[.015,1.349,.099],[.102,1.3,.199],[.184,1.196,.181],[.235,1.084,.112],[.22,.966,.141],[.171,.877,.134]],[.052,.079,.071,.049,.023,.001],.57,.28),x(b,[[.017,1.282,.168],[.067,1.222,.233],[.145,1.148,.206],[.185,1.059,.162]],[.026,.042,.028,.001],.48,.45),v(b,.524,.22)}h([[0,1.301,.183],[.02,1.224,.231],[.008,1.146,.226],[-.026,1.088,.209]],[.034,.029,.012,6e-4],.5,.38)}else{p(1,.052,-.009),h([[-.013,1.35,.112],[.02,1.291,.183],[.029,1.215,.225],[.095,1.138,.217],[.17,1.119,.188]],[.026,.055,.047,.021,3e-4],.58,.35),h([[-.03,1.316,.157],[-.021,1.245,.221],[-.043,1.154,.227],[-.106,1.106,.187],[-.153,1.103,.158]],[.021,.046,.029,.014,3e-4],.49,.44),h([[-.026,1.316,.179],[.003,1.251,.247],[.011,1.181,.249],[.033,1.115,.228],[.073,1.081,.195]],[.014,.016,.011,.006,3e-4],.59,.82);for(let b=0;b<8;b++){let A=b*ei/4;h([[.073,1.207,-.248],[.258+.11*Bt(A),1.377+.052*Vt(A),-.224],[.266+.152*Bt(A),1.265+.094*Vt(A),-.282],[.198+.116*Bt(A),1.173+.045*Vt(A),-.333],[.112,1.123,-.26]],[.036,.101,.095,.091,.028],.8,Vt(A)*.28)}for(let b of Wn)v(b,.72-.086*b,.14),x(b,[[.107,1.384,-.089],[.249,1.265,.063],[.258,1.125,.042],[.235,1.044,-.071],[.275,.878,-.164],[.192,.73,-.196],[.226,.563,-.193]],[.039,.068,.064,.053,.036,.023,.001],.69,.22)}let y=[[[.204,.201],[.194,.087],[.154,.011],[.093,-.046]],[[.158,.19],[.18,.062],[.131,-.023],[.068,-.067]],[[.236,.139],[.192,.04],[.103,-.036]],[[.154,.132],[.185,.062],[.175,-.016],[.127,-.076],[.064,-.084]],[[.204,.162],[.18,.021],[.113,-.061]],[[.138,.193],[.166,.108],[.148,.025],[.08,-.057]]][i];for(let b of Wn){let S=function(D,O,F=0){let[H,z]=y[D],[J,re]=y[hc(D+1,y.length-1)],le=Bt(ei*F),_e=O*(1-le*.16*O),fe=_e*(H+(J-H)*F);return[b*(.246+fe),.962+_e*(z+(re-z)*F)-.019*Bt(ei*O)+.021*(1-(D+F)/(y.length-1)),.151-1.31*fe*O+.017*le*O+.014*Bt(ei*O)]};for(let D=0;D<y.length;D++){D<y.length-1&&c(8,8,(F,H)=>l(ti(...S(D,F,H)),H,F,hS,D,0,!1));let O=[0,.25,.55,.81,1].map(F=>S(D,F));h(O,D===0?[.01,.008,.006,.003,2e-4]:[.007,.004,.003,.002,2e-4],.84,0,Xi,D===0?qi:h1,!1,9)}let M=b*(.246+.012),C=.964,P=.178;f(M,C,P,.023,.024,.013,qi),f(M,C,P+.009,.017);let I=[.138,.207,.109,.082,.171,.123][i];u([[M,C,P],[M+.011*b,C-.03,.185],[M+.014*b,C-I,.215]],.0028),d(M+.014*b,C-I,.217,i===1?.022:.017),i!==3&&(u([[M,C,P],[M+.039*b,C-.008,.178],[M+.043*b,C-I*.58,.19]],.002),f(M+.043*b,C-I*.58,.19,.01))}function _(b,A,S,M,C=5,P=.22){for(let I=0;I<C;I++){let D=P+2*ei*I/C,O=(F,H)=>[b+M*F*Vt(D),A+M*F*Bt(D),S+M*H];h([O(0,0),O(.4,.12),O(.78,.23),O(1,.34)],[.11*M,.276*M,.307*M,.015*M],.38,I/C,Xi,Yu,!1,8)}f(b,A,S+.24*M,.3*M,.3*M,.205*M,qi),f(b,A,S+.409*M,.175*M)}if(i===0){for(let b of Wn)u(m(b,[[0,1.16,.264],[.079,1.24,.278],[.15,1.273,.256],[.201,1.311,.221],[.251,1.355,.13]]),.0065),u(m(b,[[.008,1.212,.283],[.049,1.288,.277],[.093,1.318,.231],[.112,1.379,.169]]),.0042),u(m(b,[[.049,1.287,.277],[.103,1.266,.279],[.154,1.275,.252]]),.0042),f(.099*b,1.265,.279,.011),f(.11*b,1.377,.168,.009),d(.191*b,1.309,.224,.019,-b*.56),h(m(b,[[.19,1.307,.219],[.214,1.333,.184],[.247,1.389,.124],[.255,1.42,.058]]),[.002,.017,.011,2e-4],.52,.2,Xi,qi,!1),u(m(b,[[.198,1.304,.215],[.252,1.266,.168],[.29,1.169,.108]]),.003);d(0,1.213,.28,.043),f(0,1.132,.268,.009),f(-.011,1.226,.312,.005)}else if(i===1){let b=[];for(let A=0;A<=12;A++){let S=.98+A*4.52/12;b.push([.21+.074*Vt(S),1.24+.078*Bt(S),.205-.042*Vt(S)])}h(b,[4e-4,.014,.022,.019,.01,4e-4],.54,.3,Xi,qi,!1,28),d(.222,1.244,.208,.022);for(let A=0;A<4;A++){let S=.252+A*.023;h([[.204,1.18,.178],[S,1.213,.16],[S+.033,1.315-A*.039,.074]],[.002,.015,4e-4],.49,.5,Xi,Yu,!1)}for(let A=0;A<7;A++)f(.225+.009*A,1.168-.023*A,.2-.006*A,A%2?.006:.011)}else if(i===2){for(let b=0;b<3;b++)h([[.186,1.17,.199],[.235,1.225,.182],[.328+b*.043,1.424-b*.088,.015]],[.003,.022,4e-4],.61,.3,Xi,qi,!1),h([[.186,1.17,.212],[.234,1.225,.201],[.322+b*.041,1.407-b*.086,.027]],[.003,.014,4e-4],.57,.1,Xi,Zp,!1);d(.207,1.199,.217,.034,-.53);for(let b=0;b<4;b++)f(.196+.019*b,1.167-.028*b,.204-b*.01,.009);u([[-.173,1.207,.215],[-.23,1.194,.189],[-.294,1.177,.119]],.005),u([[-.179,1.164,.216],[-.23,1.148,.189],[-.289,1.132,.117]],.004)}else if(i===3)for(let b of Wn){let A=(...S)=>u(m(b,S),.006);A([.217,1.182,.154],[.285,1.258,.133],[.312,1.349,.046],[.301,1.407,-.008]),A([.281,1.251,.136],[.337,1.291,.124],[.37,1.366,.046]),A([.308,1.331,.058],[.275,1.355,.049],[.261,1.395,.018]);for(let[S,M,C]of[[.37,1.366,.046],[.301,1.407,-.008],[.261,1.395,.018]])f(b*S,M,C,.012);_(b*.236,1.191,.194,b>0?.089:.066,7),_(b*.302,1.134,.148,.042),f(b*.262,1.086,.162,.013)}else if(i===4)for(let b of Wn){for(let M of Wn)h(m(b,[[.283,1.292,.066],[.283+.069,1.292+M*.044,.088],[.283+.109,1.292+M*.105,.074],[.283+.153,1.292+M*.153,.045]]),[.002,.058,M===1?.044:.018,2e-4],.32,0,Xi,Yu,!1),u(m(b,[[.283,1.292,.103],[.283+.069,1.292+M*.044,.112],[.283+.109,1.292+M*.105,.088],[.283+.153,1.292+M*.153,.045]]),.003);d(b*.283,1.292,.121,.032,b*.17),u(m(b,[[.28,1.286,.14],[.291,1.169,.137],[.345,1.102,.052],[.389,1.159,-.047]]),.003);for(let M=0;M<4;M++)f(b*(.289+.008*M),1.191-.021*M,.156-.011*M,.009)}else{_(.236,1.263,.204,.107),_(.343,1.351,.082,.061,6),_(.287,1.134,.154,.058),_(-.213,1.196,.198,.045);let b=[[-.221,1.193,.186],[-.117,1.301,.229],[.03,1.347,.202],[.157,1.313,.204],[.254,1.25,.141]];u(b,.0035);let A=new is(b.map(S=>ti(...S)));for(let S=0;S<12;S++)f(...A.getPointAt(S/12).toArray(),S%3===0?.015:.008);for(let S=0;S<7;S++)f(.293+.011*Vt(S),1.174-S*.035,.12-.009*S,.01);d(.305,.891,.171,.016)}function w(b,A,S){u(b,.0037);let M=new is(b.map(C=>ti(...C)));for(let C=1;C<A;C++){let P=M.getPointAt(C/A);f(P.x,P.y,P.z,C%S===0?.0114:.006)}}if(i===0){for(let b of Wn)w(m(b,[[.236,1.317,.035],[.293,1.226,-.16],[.223,1.157,-.355],[.102,1.132,-.441],[0,1.166,-.458]]),14,3),u(m(b,[[0,1.154,-.458],[.044,1.098,-.46],[.139,1.122,-.426],[.238,1.206,-.313]]),.004),d(b*.11,1.111,-.455,.014);d(0,1.128,-.477,.037),f(0,1.049,-.487,.012)}else if(i===1)w([[.248,1.209,.084],[.308,1.143,-.129],[.247,1.08,-.316],[.136,1.057,-.428],[.046,1.115,-.452],[-.016,1.236,-.406]],15,3),f(.045,1.104,-.457,.019);else if(i===2){for(let b=0;b<2;b++){let A=1.284-.038*b;u([[-.452,A,-.338],[-.377,A-.019,-.442],[-.259,A-.013,-.485],[-.143,A+.038,-.433],[-.104,A+.127,-.366]],b?.006:.01)}d(-.316,1.247,-.493,.032,.36)}else if(i===3){for(let b of Wn)w(m(b,[[.244,1.224,.017],[.36,1.158,-.134],[.214,1.112,-.372],[0,1.117,-.461]]),13,3),f(.046*b,1.118,-.464,.017);f(0,1.106,-.464,.026,.034,.029,qi)}else if(i===4)for(let b of Wn)w(m(b,[[.372,1.276,-.105],[.416,1.208,-.24],[.353,1.176,-.355],[.26,1.196,-.334],[.215,1.236,-.25]]),12,3),d(.349*b,1.177,-.368,.026);else{w([[-.223,1.191,.04],[-.254,1.169,-.237],[-.138,1.123,-.381],[.023,1.132,-.412],[.18,1.236,-.442],[.316,1.375,-.313]],20,2);for(let b=0;b<6;b++){let A=b*ei/3;f(.241+.038*Vt(A),1.255+.039*Bt(A),-.432,.024,.032,.019,Yu,A+ei*.5)}f(.241,1.255,-.45,.019)}let T=new Tt;for(let[b,A,S]of[["position",e,3],["uv",n,2],["design",s,3],["skinWeight",o,4]])T.setAttribute(b,new nt(A,S));return T.setAttribute("skinIndex",new Gr(r,4)),T.setIndex(t),T.computeVertexNormals(),T}var fS=`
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
`,dS=`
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
`;function u1(i){return Kp.has(i)||Kp.set(i,uS(i)),Kp.get(i)}function d1(i,e,t){let n={...e};for(let o of["rootColor","midColor","tipColor","gemColor","wingColor","metal"])n[o]={value:new ke};let s=new Kt({name:"TidalSilk",uniforms:n,vertexShader:fS,fragmentShader:dS,side:Xt,transparent:t,depthWrite:!t}),r=new Xr(u1(0),s);return r.name="Siren_Hair",r.frustumCulled=!1,r.bind(i.skeleton,i.bindMatrix),i.parent.add(r),{model:r,style(o,a){r.geometry=u1(o);let[l,c,h,u,f,d]=f1[o];if(n.rootColor.value.copy(l),n.midColor.value.copy(c),n.tipColor.value.copy(h),n.gemColor.value.copy(u),n.wingColor.value.copy(f),n.metal.value.copy(d),a){let m=n.midColor.value.set(a);n.rootColor.value.copy(m).multiplyScalar(.33).lerp(l,.15),n.tipColor.value.copy(m).lerp(h,.44)}}}}function p1(i){return f1[i][6]}var gs=[{name:"\u7409\u7483\u6674\u6D77",en:"AZURE TIDE",desc:"\u78A7\u84DD\u6E10\u53D8\u9CDE\u7247 \xB7 \u53CC\u7FFC\u957F\u9CCD",base:[1380424,2376130,1695999,6568130],wing:[4534487,113897,9699322,16752346],gems:3079167,light:"#75faff"},{name:"\u7EEF\u91D1\u9526\u9CA4",en:"GILDED KOI",desc:"\u8D64\u91D1\u6591\u7EB9\u9CDE\u7247 \xB7 \u7EEF\u971E\u957F\u9CCD",base:[8851281,16134709,16750393,16726363],wing:[15471165,16742205,16764503,16775385],gems:16737329,light:"#ffb248"},{name:"\u661F\u591C\u8776\u68A6",en:"NIGHTFALL",desc:"\u661F\u7D2B\u5E7B\u5F69\u9CDE\u7247 \xB7 \u7C89\u7D2B\u957F\u9CCD",base:[2820461,8398318,16734157,7480813],wing:[4199092,10964479,16545496,9371391],gems:16738799,light:"#f795ff"}],xo=[{name:"\u6DF1\u6D77\u938F\u91D1",mesh:"Look_Sapphire",desc:"\u6302\u9888\u91D1\u8FB9 \xB7 \u84DD\u5B9D\u77F3\u80F8\u9488",light:"#70dfff"},{name:"\u73CD\u73E0\u82B1\u6F6E",mesh:"Look_Seafoam",desc:"\u8D1D\u58F3\u77ED\u4E0A\u8863 \xB7 \u73CD\u73E0\u94FE",light:"#62ffe0"},{name:"\u7C89\u6A31\u793C\u670D",mesh:"Look_Peony",desc:"\u7C89\u8272\u9886\u7ED3 \xB7 \u8377\u53F6\u8896\u53E3",light:"#ffbddc"}],ju;async function m1(i){if(ju)return;let e=new Hu,t=h=>{let u=atob(h),f=new Uint8Array(u.length);for(let d=0;d<u.length;d++)f[d]=u.charCodeAt(d);return e.parseAsync(f.buffer,"")},n=[0,0],[s,r]=await Promise.all(["./swimmer-e7174e1e67.glb","./parts-dafe094838.glb"].map((h,u)=>e.loadAsync(h,f=>{n[u]=f.loaded,i?.(Math.min(100,Math.floor((n[0]+n[1])*100/9655600)))})));if(!s.animations.length)throw new Error("Missing swim cycle");let o=s.scene.getObjectByProperty("isSkinnedMesh",!0),a=s.scene.getObjectByName("Rubin"),l=h=>s.scene.getObjectByName(It.sanitizeNodeName(h));l("04 | Victoria").userData.faceIndex=0;for(let h of["05 | Blush","06 | Sea star"])l(h)?.removeFromParent();l("02 | Details").children.find(h=>h.material?.name==="V4_Bun")?.removeFromParent();for(let h of[...r.scene.children])h.userData.faceIndex!=null&&(h.traverse(u=>{if(u.isSkinnedMesh){if(u.skeleton.bones.some((f,d)=>f.name!==o.skeleton.bones[d]?.name))throw new Error("Incompatible face rig");u.bind(o.skeleton,o.bindMatrix)}}),a.add(h));ju=s}var pS=`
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
`,mS=`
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
`,gS={Azure:1,Dorsal:1,Fins:2,Sun:3,Light:3,Lagoon:3,Sapphire:8,Seafoam:8,BlueGem:3,Surf:4,Mist:4,Iris:4,Icing:4,Coral:4,V4_Peony:7,V4_Hands:7,Pearl:4},Xs=class{constructor(e=!1){this.mesh=new An,this.uniform={clock:{value:0},suit:{value:0},opacity:{value:1},ghost:{value:e?1:0},power:{value:0},damage:{value:0},moonlight:{value:0},outline:{value:new _t},expression:{value:new _t},detail:{value:new de},shape:{value:new _t},faceStyle:{value:0},irisTint:{value:new ke}};let t=this.rig=o1(ju.scene),n=new Map;this.looks=xo.map(({mesh:s})=>{let r=t.getObjectByName(s);if(!r)throw new Error("Missing garment "+s);return r}),this.dress(0,0),this.mesh.add(t),this.bones={},this.eyes=[],this.faceGroups=[],this.faces=[],t.traverse(s=>{if(s.isBone&&(this.bones[s.name]=s),s.userData.faceIndex!=null&&(this.faceGroups.push([s,s.userData.faceIndex]),this.faces[s.userData.faceIndex]=new Map),!s.isMesh)return;s.frustumCulled=!1;let r=s.material;s.morphTargetDictionary?.Blink!==void 0&&this.eyes.push([s,s.morphTargetDictionary.Blink]);let o=r.name.startsWith("V4_");r.transparent&&(s.renderOrder=r.name==="V4_EyeGlow"?4:r.name==="V4_Brows"?3:2),n.has(r)||(r.map&&(r.map.anisotropy=4),n.set(r,new Kt({name:r.name,vertexShader:pS,fragmentShader:mS,side:e?ci:o?r.side:Xt,transparent:e||r.transparent,depthWrite:!e&&!r.transparent,uniforms:{...this.uniform,atlas:{value:r.map||null},ink:{value:r.color},glazed:{value:r.map?1:0},part:{value:gS[r.name]||(o?5:0)},feature:{value:{V4_Iris:1,V4_Brows:2,V4_Lashes:3,V4_Eyeliner:3,V4_Cheeks:4}[r.name]||0},alphaMode:{value:r.transparent?2:r.alphaTest>0?1:0}}}))),s.material=n.get(r);let a=s.parent.userData.faceIndex??s.userData.faceIndex;a!=null&&this.faces[a].set(r.name,[s,s.material])}),this.hair=d1(t.getObjectByProperty("isSkinnedMesh",!0),this.uniform,e),this.customize(Ws()),this.rest=Object.values(this.bones).map(s=>{let r=s.getWorldQuaternion(new pn).invert();return{b:s,q:s.quaternion.clone(),last:s.quaternion.clone(),x:new U(1,0,0).applyQuaternion(r),y:new U(0,1,0).applyQuaternion(r),z:new U(0,0,1).applyQuaternion(r)}}),this.fitting=!1,t.rotation.y=Math.PI,this.bends=Object.values(this.bones).filter(s=>/^(Tail|Hair)/.test(s.name)).map(s=>[s,s.quaternion.clone()]),this.mixer=new Xl(t),this.action=this.mixer.clipAction(ju.animations[0]).play()}customize(e){let[t,n,s,r,o,a,l]=l1[e.face];for(let[h,u]of this.faceGroups)h.visible=u===t;this.hair.style(e.hair,Pa[e.hairColor][1]);for(let[h,u]of[["eyeStyle",["V4_Iris","V4_EyeGlow","V4_Lashes","V4_Eyeliner","V4_Sclera","V4_EyeInner"]],["browStyle",["V4_Brows"]]]){let f=this.faces[e[h]?e[h]-1:t];for(let d of u)this.faces[t].get(d)[0].material=f.get(d)[1]}t===1&&(this.faces[1].get("V4_Cheeks")[0].material=this.faces[0].get("V4_Cheeks")[1]);let c=this.uniform;c.outline.value.set(n+e.width/100,s+e.chin/100,r+e.eyes/100,o+e.gap/100),c.expression.value.set(a+e.tilt/100,l+e.brows/100,e.nose/100,e.mouth/100),c.detail.value.set(e.smile/100,e.length/100),c.shape.value.set(e.shoulder/100,e.waist/100,e.tail/100,e.fin/100),c.faceStyle.value=e.face,c.irisTint.value.set(La[e.irisColor][1]||p1(e.face))}dress(e,t=0,n){n&&this.customize(n),this.uniform.suit.value=e;for(let s=0;s<this.looks.length;s++)this.looks[s].visible=s===t}fit(e,t=null){let{seat:n=0,glass:s=0,inside:r=1}=t||{};this.fitting=!0;let o=Math.sin(e*1.6);for(let{b:a,q:l,last:c,x:h,y:u,z:f}of this.rest){c.copy(a.quaternion),a.quaternion.copy(l);let d=a.name,m=d.endsWith("_L")?1:-1;if(d.startsWith("Arm_"))t&&a.rotateOnAxis(h,-.12-n*.18),a.rotateOnAxis(f,-m*(1.07+.037*o+n*.35+s*.28)),t||a.rotateOnAxis(h,-.094);else if(d.startsWith("Cuff_")){let x=s*(m>0?1:0);a.rotateOnAxis(f,-m*(.142+.043*Math.cos(e*1.6)+n*.38+.29*x)),a.rotateOnAxis(u,-m*((t?.28:-.132)+n*.73+x*(1.81+.13*o)))}else if(d.startsWith("Palm_"))a.rotateOnAxis(f,m*.12);else if(d==="Spine")a.rotateOnAxis(h,.026+.024*o);else if(d==="Head")a.rotateOnAxis(h,-.029+.018*Math.cos(e*1.6)),a.rotateOnAxis(f,.052+.037*o),a.rotateOnAxis(u,.065*Math.sin(.96*e)+.11*n-.17*s);else if(d.startsWith("Hair"))a.rotateOnAxis(f,.027*Math.sin(2.43*e-.91*Number(d.slice(-1)))),a.rotateOnAxis(h,.045);else if(t&&d.startsWith("Tail")){let x=Number(d.slice(-1)),g=[-.1,-.13,-.22,-.49,-.49,-.38][x],p=[-1.5,.21,.65,.03,-.61,-.61][x],v=s*[.06,.76,.76,.46,.17,.08][x];a.rotateOnAxis(u,(x===0?.99-n*.73:.068)*(1-1.23*s)),a.rotateOnAxis(h,fr.lerp(g*(1-s)+v,p,n)-(x>1?.057:.012)*Math.sin(e*1.88-x*.67)),a.rotateOnAxis(f,.035*Math.cos(e+x*.33))}else t&&d.startsWith("Blade")?a.rotateOnAxis(h,-.23+.14*Math.sin(1.78*e)):d.startsWith("Tail")?(a.rotateOnAxis(h,-.11-.058*Math.sin(e*1.88-Number(d.slice(-1))*.67)),a.rotateOnAxis(f,.07*Math.cos(e+Number(d.slice(-1))*.33))):d.startsWith("Skirt")&&a.rotateOnAxis(f,.04*m*o);r<1&&a.quaternion.slerp(c,1-r)}}pose(e,t,n,s,r=0){if(this.fitting){for(let{b:c,last:h}of this.rest)c.quaternion.copy(h);this.fitting=!1}let o=this.uniform;o.clock.value=e,o.damage.value=r,o.power.value=s;for(let[c,h]of this.bends)c.quaternion.copy(h);this.mixer.setTime(t/(Math.PI*2)%1+1/60);for(let[c,h]of this.bends)h.copy(c.quaternion);let a=(e+1.18)%4.76,l=a<.073?a/.073:a<.185?1-(a-.073)/.112:0;for(let[c,h]of this.eyes)c.morphTargetInfluences[h]=l*l*(3-2*l);for(let c=0;c<6;c++)this.bones["Tail"+c].rotation.z+=n*.062;for(let c=0;c<3;c++)for(let h=0;h<4;h++){let u=this.bones["Hair"+c+"_"+h];u.rotation.z+=(c===0?.24:1)*n*(.021+.006*c)+(c===0?.005:.021)*Math.sin(2.81*e-h*.84+c*.45)}}};var qs=[{level:1,size:9,name:"\u521D\u59CB\u5C0F\u5C9B",p:0,s:0,appeal:0,bonusAppeal:0,desc:"9 \xD7 9 \u6E29\u99A8\u8D77\u70B9"},{level:2,size:11,name:"\u5EAD\u9662\u6269\u5EFA",p:50,s:3,appeal:80,bonusAppeal:25,desc:"11 \xD7 11 \xB7 \u591A\u51FA 40 \u683C\u5EAD\u9662\u7A7A\u95F4"},{level:3,size:13,name:"\u8C6A\u534E\u6D77\u5C9B",p:110,s:7,appeal:180,bonusAppeal:60,desc:"13 \xD7 13 \xB7 169 \u683C\u8D85\u5927\u6D77\u5C9B"}],Mn=[{id:"main",floor:0,short:"1F \u4E3B\u5C4B",name:"1F \xB7 \u8D1D\u58F3\u4E3B\u5C4B",p:0,s:0,appeal:0,bonusAppeal:0,desc:"\u4E00\u5C42\u6D77\u5C9B\u4E3B\u5B85\u4E0E\u524D\u9662"},{id:"suite",floor:1,short:"2F \u5957\u623F",name:"2F \xB7 \u661F\u6D77\u5957\u623F",p:65,s:4,appeal:60,bonusAppeal:30,desc:"\u4E8C\u5C42\u72EC\u7ACB\u5367\u5BA4\u4E0E\u8863\u5E3D\u7A7A\u95F4"},{id:"view",floor:2,short:"3F \u89C2\u666F",name:"3F \xB7 \u73CA\u745A\u89C2\u666F\u5C42",p:95,s:6,appeal:120,bonusAppeal:45,desc:"\u4E09\u5C42\u5168\u666F\u6D77\u7A97\u4E0E\u4F11\u95F2\u8336\u5BA4"},{id:"terrace",floor:3,short:"4F \u661F\u7A7A",name:"4F \xB7 \u661F\u7A7A\u97F3\u4E50\u9876\u5C42",p:140,s:9,appeal:180,bonusAppeal:65,desc:"\u56DB\u5C42\u9732\u5929\u6D77\u666F\u82B1\u56ED\u4E0E\u97F3\u4E50\u53F0"}],Da=[{id:"frost",name:"\u971C\u6708",suit:0,top:1,minAppeal:0,quotes:["\u300C\u8FD9\u91CC\u7684\u5149\u5F71\u597D\u6E29\u67D4\uFF0C\u5F85\u4E00\u6574\u5929\u90FD\u4E0D\u817B\uFF01\u300D","\u300C\u8D1D\u58F3\u5C0F\u5C4B\u8D8A\u6765\u8D8A\u7CBE\u81F4\u5566\uFF0C\u6536\u4E0B\u8FD9\u70B9\u5FC3\u610F\uFF5E\u300D"]},{id:"amber",name:"\u7425\u73C0",suit:1,top:2,minAppeal:70,quotes:["\u300C\u5E03\u7F6E\u5F97\u8D85\u6709\u54C1\u4F4D\uFF0C\u4E0B\u6B21\u8FD8\u5E26\u670B\u53CB\u6765\u73A9\uFF01\u300D","\u300C\u5750\u5728\u73CA\u745A\u6C99\u53D1\u4E0A\u592A\u8212\u670D\u5566\uFF0C\u8FD9\u662F\u7ED9\u4F60\u7684\u5C0F\u8D39\uFF01\u300D"]},{id:"wisteria",name:"\u7D2B\u85E4",suit:2,top:0,minAppeal:150,quotes:["\u300C\u6D77\u5C9B\u8D8A\u6269\u8D8A\u5927\uFF0C\u7B80\u76F4\u50CF\u6D77\u5E95\u5EA6\u5047\u6751\uFF01\u300D","\u300C\u661F\u591C\u6C1B\u56F4\u7EDD\u7F8E\uFF0C\u4ECA\u5929\u7684\u5C0F\u8D39\u52A0\u500D\u5949\u4E0A\uFF01\u300D"]}],Ku=[{group:"\u8D77\u5C45",name:"\u8D77\u5C45\u96C5\u96C6",need:4,bonusAppeal:35,tipPct:15},{group:"\u5367\u5BA4",name:"\u661F\u591C\u751C\u68A6",need:4,bonusAppeal:45,tipPct:20},{group:"\u6446\u4EF6",name:"\u6DF1\u6D77\u5947\u73CD",need:4,bonusAppeal:50,tipPct:25},{group:"\u73CD\u85CF",name:"\u5BFB\u5B9D\u9648\u5217\u9986",need:5,bonusAppeal:60,tipPct:25},{group:"\u5EAD\u9662",name:"\u73CA\u745A\u76DB\u666F",need:4,bonusAppeal:40,tipPct:20}];function xS(i){let e=Pt[i];return e?e.treasure?22:Math.max(4,Math.round(e.p*.45+e.s*6)):0}function Zu(i,e=Zt){let t=mo(),n=Math.floor(e/2),s=i==="terrace"?"aqua":i==="view"?"ivory":"rose",r=i==="terrace"?"ivory":i==="view"?"aqua":"cedar";for(let o=-2;o<=2;o++)for(let a=-1;a<=1;a++){let l=kt(n+o,n+a,e);t.tiles[l]=Math.abs(o)===2||Math.abs(a)===1?s:r}if(i==="terrace"){for(let o=-2;o<=2;o++)t.edges.push({k:kt(n+o,n-1,e),r:0,id:"rail"}),o!==0&&t.edges.push({k:kt(n+o,n+1,e),r:2,id:"rail"});t.edges.push({k:kt(n,n+1,e),r:2,id:"arch"})}else{for(let o=-2;o<=2;o++)t.edges.push({k:kt(n+o,n-1,e),r:0,id:o%2===0?"window":"wall"});for(let o=-1;o<=1;o++)t.edges.push({k:kt(n-2,n+o,e),r:3,id:o===0?"window":"wall"}),t.edges.push({k:kt(n+2,n+o,e),r:1,id:o===0?"window":"wall"});t.edges.push({k:kt(n,n+1,e),r:2,id:"arch"})}return t}function uc(i,e,t){if(!i||e===t)return i;let n=Math.floor((t-e)/2),s=o=>{let[a,l]=us(o,e);return kt(a+n,l+n,t)},r=mo();for(let[o,a]of Object.entries(i.tiles||{}))r.tiles[s(+o)]=a;return r.edges=(i.edges||[]).map(o=>({...o,k:s(o.k)})),r.items=(i.items||[]).map(o=>({...o,k:s(o.k)})),r}function yS(i=""){return{level:1,activeRoom:"main",unlocked:{main:!0},rooms:{},tips:{frost:!0,amber:!0,wisteria:!0},tipDay:i,tipCount:0}}function Na(i,e=""){let t=yS(e);if(!i||typeof i!="object")return t;if([1,2,3].includes(i.level)&&(t.level=i.level),i.unlocked&&typeof i.unlocked=="object")for(let n of Mn)i.unlocked[n.id]===!0&&(t.unlocked[n.id]=!0);if(typeof i.activeRoom=="string"&&t.unlocked[i.activeRoom]===!0&&(t.activeRoom=i.activeRoom),i.rooms&&typeof i.rooms=="object")for(let n of Mn){if(n.id===t.activeRoom||!t.unlocked[n.id])continue;let s=i.rooms[n.id];s&&typeof s=="object"&&s.tiles&&Array.isArray(s.edges)&&Array.isArray(s.items)&&(t.rooms[n.id]=s)}if(i.tips&&typeof i.tips=="object")for(let n of Da)typeof i.tips[n.id]=="boolean"&&(t.tips[n.id]=i.tips[n.id]);return typeof i.tipDay=="string"&&(t.tipDay=i.tipDay),Number.isSafeInteger(i.tipCount)&&i.tipCount>=0&&(t.tipCount=i.tipCount),t}function Yi(i){return qs.find(e=>e.level===i.level)?.size||Zt}function Ju(i,e){let t=[],n=e?.activeRoom||"main";for(let s of Mn)s.id===n?t.push(i.plan):e?.unlocked?.[s.id]&&e.rooms[s.id]&&t.push(e.rooms[s.id]);return t}function xs(i,e){let t=Ju(i,e),n=0,s=Object.fromEntries(Ku.map(({group:f})=>[f,new Set]));for(let f of t)for(let d of f.items){n+=xS(d.id);let m=Pt[d.id];m&&s[m.group]&&s[m.group].add(d.id)}let r=Ku.filter(f=>s[f.group].size>=f.need),o=r.reduce((f,d)=>f+d.bonusAppeal,0),a=r.reduce((f,d)=>f+d.tipPct,0),l=qs.filter(f=>f.level<=(e?.level||1)).reduce((f,d)=>f+d.bonusAppeal,0),c=Mn.filter(f=>e?.unlocked?.[f.id]).reduce((f,d)=>f+d.bonusAppeal,0),h=n+o+l+c,u=Da.filter(f=>h>=f.minAppeal);return{total:h,furnitureScore:n,setAppeal:o,tipBonusPct:a,activeSets:r,activeGuests:u,groupCounts:Object.fromEntries(Object.entries(s).map(([f,d])=>[f,d.size]))}}function fc(i,e){let t=qs.find(s=>s.level===e.level+1);if(!t)return{ok:!1,reason:"\u5DF2\u6269\u5EFA\u81F3\u6700\u5927\u8C6A\u534E\u6D77\u5C9B"};let{total:n}=xs(i,e);return n<t.appeal?{ok:!1,next:t,reason:"\u9700\u8981\u4EBA\u6C14\u503C\u8FBE\u5230 "+t.appeal}:i.p<t.p||i.s<t.s?{ok:!1,next:t,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0,next:t}}function g1(i,e){let t=fc(i,e);if(!t.ok)return null;let n=Yi(e),s=t.next.size;i.p-=t.next.p,i.s-=t.next.s,i.plan=uc(i.plan,n,s);for(let r of Mn)r.id!==e.activeRoom&&e.rooms[r.id]&&(e.rooms[r.id]=uc(e.rooms[r.id],n,s));return e.level=t.next.level,t.next}function dc(i,e,t){let n=Mn.find(r=>r.id===t);if(!n)return{ok:!1,reason:"\u672A\u77E5\u623F\u95F4"};if(e.unlocked[t])return{ok:!1,room:n,reason:"\u5DF2\u89E3\u9501"};let{total:s}=xs(i,e);return s<n.appeal?{ok:!1,room:n,reason:"\u9700\u8981\u4EBA\u6C14\u503C\u8FBE\u5230 "+n.appeal}:i.p<n.p||i.s<n.s?{ok:!1,room:n,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0,room:n}}function x1(i,e,t){let n=dc(i,e,t);return n.ok?(i.p-=n.room.p,i.s-=n.room.s,e.unlocked[t]=!0,e.rooms[t]=Zu(t,Yi(e)),n.room):null}function $u(i,e,t){return e.unlocked[t]!==!0||e.activeRoom===t?!1:(e.rooms[e.activeRoom]=i.plan,i.plan=e.rooms[t]||Zu(t,Yi(e)),delete e.rooms[t],e.activeRoom=t,!0)}function pc(i,e,t=!1){if(!t&&i.tipDay===e)return!1;i.tipDay=e;for(let n of Da)i.tips[n.id]=!0;return!0}function Jp(i,e,t){let n=Da.find(c=>c.id===t);if(!n||!e.tips[t])return null;let s=xs(i,e);if(!s.activeGuests.some(c=>c.id===t))return null;e.tips[t]=!1,e.tipCount=(e.tipCount||0)+1;let r=6+Math.min(12,Math.floor(s.total/35)),o=Math.round(r*(1+s.tipBonusPct/100)),a=e.tipCount%3===0?1:0;i.p+=o,i.s+=a;let l=n.quotes[e.tipCount%n.quotes.length];return{guest:n,pearls:o,shells:a,quote:l}}var{sin:_r,cos:mc,PI:Ua}=Math,Fa=(i,e,t)=>new U(i,e,t),_S=(i,e,t)=>i+Math.atan2(_r(e-i),mc(e-i))*t,y1=Fa(0,1,0),$p=class{constructor(e){let t=new Mi(384,512);this.target=t,this.camera=new Ti(-1,1,1,-1,.001,8),this.camera.layers.set(1),e.mesh.traverse(o=>o.layers.enable(1));let n=new Kr(1,64),s=n.attributes.uv;for(let o=0;o<s.count;o++)s.setX(o,1-s.getX(o));let r=new Kt({uniforms:{portrait:{value:t.texture},night:{value:0},time:{value:0}},vertexShader:`varying vec2 st;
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
        }`});this.disc=new ft(n,r)}draw(e,t,n,s){let{disc:r,camera:o,target:a}=this,l=t.userData.id==="vanity";r.material.uniforms.night.value=+e.state.night,r.material.uniforms.time.value=e.u.clock.value;let c=l?.415:.374,h=l?.415:.586;r.position.set(0,l?1.193:.98,l?-.171:.045),r.scale.set(c,h,1),r.parent!==t&&t.add(r),o.position.copy(r.position).applyQuaternion(t.quaternion).add(t.position),o.rotation.y=t.rotation.y+Ua,o.left=-c,o.right=c,o.top=h,o.bottom=-h,o.updateProjectionMatrix();let u=s-t.rotation.y,f=o.projectionMatrix;f.elements[8]=Math.tan(u)/c,f.elements[9]=-Math.tan(n)/(h*mc(u)),o.projectionMatrixInverse.copy(f).invert();let d=e.renderer,m=d.getRenderTarget(),x=d.getClearAlpha();try{d.setRenderTarget(a),d.setClearAlpha(0),d.render(e.scene,o)}finally{d.setRenderTarget(m),d.setClearAlpha(x)}}};function vS(i,e,t=9){if(i==="swim"){let[l,c]=us(e,t),h=(t-1)/2;return{pos:Fa(l-h,1.15,c-h),center:Fa(l-h,1.03,c-h),facing:.16,angle:.53,tilt:.22,height:2.13,width:1.75}}let{position:n,rotation:s,userData:{id:r}}=e,o=(l,c,h)=>Fa(l,c,h).applyAxisAngle(y1,s.y).add(n);if(i==="sit"){let l=np[r]+.118,c=r==="bed"||r==="canopy"?.57:r==="stool"||r==="swing"?.04:.11;return{pos:o(0,l,c),center:o(.22,l+.1,c+.34),facing:s.y,angle:s.y-.41,tilt:.23,height:1.89,width:2.05}}if(i==="play")return{pos:o(0,.72,r==="piano"?.74:.62),center:o(0,.94,.16),facing:s.y+Ua,angle:s.y+.54,tilt:.21,height:1.88,width:1.98};let a=r==="vanity";return{pos:o(-.394,a?.71:.54,a?.54:.675),center:o(-.185,a?1.122:.94,.18),facing:s.y+Ua-.48,angle:s.y+.585,tilt:.072,height:1.63,width:1.585}}var Qu=class{constructor(e){this.swimmer=e,this.action="",this.index=-1,this.progress=1,this.current=null,this.turn=0,this.zoom=1}set(e="",t=-1,n=!1){this.action=e,this.index=t,this.turn=0,this.zoom=1,this.from=this.current,this.progress=n||!this.from?1:0,this.glass?.disc.removeFromParent()}rotate(e){this.turn=this.action==="mirror"?ct(e,-.21,.2):e}frame(e,t,n,s,r){let{action:o,index:a}=this,l=o==="sit",c=o==="mirror",h=t*.204+.29,u=e.gridSize||9,f=4.45*(e.islandScale||1),d=o==="swim"?a:e.furniture[a],m=o?vS(o,d,u):{...r,facing:h+Ua/2,pos:Fa(_r(h)*f,1.02+.24*mc(t*1.27),mc(h)*f)};if(o)if(m.angle+=this.turn,m.span=Math.max(m.width/s.width,m.height/s.height)/this.zoom,l&&d?.userData.id==="swing"){let w=.075*_r(t*2.1);m.pos.add(Fa(0,.02*(1-mc(t*2.1)),w).applyAxisAngle(y1,d.rotation.y))}else o==="play"?m.pos.y+=.036*_r(t*3.4):l||(m.pos.y+=.032*_r(1.72*t));let x=this.from?.inside&&o?.76:1.04;this.progress=Math.min(1,this.progress+n/x);let g=jt(0,1,this.progress),p=this.from,v={...m,center:m.center.clone(),inside:+!!o,seat:+l,glass:+c},y=0;if(g<1){for(let S of["inside","seat","glass","tilt"])v[S]=bt(p[S],v[S],g);for(let S of["angle","facing"])v[S]=_S(p[S],m[S],g);v.span=Math.exp(bt(Math.log(p.span),Math.log(m.span),g)),v.center.lerp(p.center,1-g),v.pos=m.pos.clone().lerp(p.pos,1-g);let w=m.pos.x-p.pos.x,T=m.pos.z-p.pos.z,b=Math.hypot(w,T);y=_r(g*Ua)*Math.min(1,b*.78);let A=y*Math.min(.78,.22*b+.13);v.pos.y+=A,v.center.y+=A*.89,v.span*=1+.19*y,v.facing+=y*.64*_r(Math.atan2(w,T)-v.facing)}this.current=v;let _=this.swimmer;return _.mesh.position.copy(v.pos),_.mesh.scale.setScalar(bt(.68,.54,v.inside)),_.mesh.rotation.set(-.143*(1-v.inside)-.23*y*v.inside,v.facing+Ua,.125*_r(t*.96)*(1-v.inside),"YXZ"),_.pose(t,t*2.5,.16,0),v.inside>0&&_.fit(t,v),c&&g>.88&&(this.glass||(this.glass=new $p(_)),this.glass.draw(e,d,v.tilt,v.angle)),v}};var ni=Math.PI,ef=ni*2,{sin:cn,cos:Xn}=Math,Ys=(...i)=>new U(...i),bS=Ys(0,1,0),v1=(i,e=Zt)=>{let[t,n]=us(i,e),s=(e-1)/2;return[t-s,n-s]},MS=new Set(["lamp","jelly","fountain","beacon"]);function b1(i){let e=new zl(16775935,16757422,1.64),t=new hr(16773072,2.08),n=new hr(7989247,1.4);return t.position.set(-4,8,5),n.position.set(4,3,-6),i.add(e,t,n),{sky:e,sun:t,fill:n}}var _1=new WeakMap;function e0(i,e=[...Object.keys(Ri),...Sa.map(t=>t.id)]){let t=_1.get(i);t||_1.set(i,t={});let n=e.filter(h=>!t[h]);if(!n.length)return t;let s=new or,r=new Ti(-1,1,1,-1,.01,30);b1(s),s.background=new ke(1068136);let o=i.getSize(new de),a=i.getPixelRatio();i.setPixelRatio(1),i.setSize(172,152,!1);let l=document.createElement("canvas");l.width=172,l.height=152;let c=l.getContext("2d");try{for(let h of n){let u=ic(h),f=u.geometry.boundingBox,d=f.getCenter(Ys()),m=f.getSize(Ys()),g=Math.max(m.x*.92+m.z*.38,m.y*.94+(m.z*.85+m.x*.36)*.5)*.574;r.left=-g*1.13,r.right=g*1.13,r.top=g,r.bottom=-g;let p=Pt[h]?.treasure;r.position.copy(d).add(p?Ys(1.3,1.6,5.6):Ys(2.2,pi.includes(h)?6.4:3.1,5.2)),r.lookAt(d),r.updateProjectionMatrix(),s.add(u),i.render(s,r),c.drawImage(i.domElement,0,0),t[h]=l.toDataURL("image/png"),u.removeFromParent()}}finally{i.setPixelRatio(a),i.setSize(o.x,o.y,!1)}return t}function SS(){let i=document.createElement("canvas");i.width=i.height=96;let e=i.getContext("2d"),t=e.createRadialGradient(48,48,1,48,48,47);return t.addColorStop(0,"white"),t.addColorStop(.37,"#ffffff8a"),t.addColorStop(1,"#fff0"),e.fillStyle=t,e.fillRect(0,0,96,96),new Ns(i)}function wS(i,e){let t=ic("ivory").material.clone();return t.shininess=42,t.onBeforeCompile=n=>{Object.assign(n.uniforms,e,{ripples:i.u.tile}),n.vertexShader=`varying vec3 place;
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
    `)},t}function TS(i,e){let t=new ft(new wi(2,2),new Kt({depthTest:!1,depthWrite:!1,uniforms:e,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,.999,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
   void main(){
     float q=st.x-.29*st.y;
     float k=q+.006*sin(7.*q+clock*.27);
     float rays=pow(.5+.5*sin(k*29.+cos(k*73.)),4.)*.15+pow(.5+.5*cos(61.*k+clock*.13),9.)*.076;
     float f=st.y*(1.-.54*abs(st.x-.44));
     vec3 day=mix(vec3(.008,.105,.25),vec3(.09,.775,.81),f)+vec3(.3,.8,.72)*f*rays;
     vec3 moon=mix(vec3(.02,.025,.13),vec3(.12,.24,.5),f)+vec3(.15,.29,.45)*f*rays;
     gl_FragColor=vec4(mix(day,moon,night),1.);
   }`}));t.frustumCulled=!1,t.renderOrder=-20,i.add(t)}function AS(i,e){let t=new Hs,n=kn(227),s=15185269;t.disk(1200753,0,-1.24,0,12,1.42),t.disk(2524805,0,-.825,0,12.57,.73),t.disk(s,0,-.42,0,12.92,.54);for(let f=0;f<78;f++){let d=f*ef/78,m=6.27+n()*.32,x=Xn(d)*m,g=cn(d)*m;if(t.stone([3371145,4290704,5085604,7708316][f%4],x,-.76-n()*.17,g,.75+n()*.6,1+n()*.9,.88+n()*.38),t.stone(f%2?16764564:16301176,Xn(d)*6.15,-.323,cn(d)*6.15,.85,.48,.87),f%2===0){let p=.54+n()*.85;f%6===0?Uu(t,x,-.22,g,p*1.24,f%4?16745375:16736572):Nu(t,x,-.19,g,p,f%4?10842347:2942885)}f%7===0&&t.star(f%2?16739640:15684468,x*.851,-.072,g*.851,.3+n()*.32,-ni/2,d)}for(let f=0;f<148;f++){let d=n()*ef,m=5.03+n()*.995,x=.05+n()*.153;t.stone(f%3?16775638:16031831,Xn(d)*m,-.088,cn(d)*m,x,x*.76,x*.81)}for(let f=0;f<35;f++){let d=n()*ef,m=9.9+n()*3,x=Xn(d)*m,g=cn(d)*m;t.stone(f%3?1339787:1137018,x,-4.15,g,3.09,4.9+n()*1.68,2.84),f%2===0&&Uu(t,x,-1.3,g,1.65,3700900)}let r=new An;r.add(t.mesh());let o=new Kt({uniforms:e,vertexShader:"varying vec2 st;void main(){st=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform float clock,night;
 void main(){
  vec2 p=st*.91;float t=clock*.27;
  float q=sin(p.x*4.+sin(2.1*p.y+t))+cos(p.y*4.7+cos(2.9*p.x-t))+.53*sin(dot(p,vec2(6.,2.))+t);
  float l=pow(1.-min(1.,abs(q)*.67),5.);
  float f=smoothstep(4.2,6.4,length(st));
  vec3 sun=mix(vec3(1.,.866,.648),vec3(.83,.630,.42),f)+l*vec3(.108,.122,.154)+.019*sin(p.x*6.+p.y*14.);
  gl_FragColor=vec4(mix(sun,sun*vec3(.30,.48,.75),night),1.);
 }`}),a=new ft(new Kr(6.23,80),o);a.rotation.x=-ni/2,a.position.y=-.101,r.add(a),i.add(r);let l=[];for(let f=0;f<17;f++){let d=new Hs,m=[16755506,16739465,8254964,16770704][f%4];d.ball(m,0,0,0,.19,.293,.558),d.ball(16776155,0,0,.03,.196,.298,.105),d.taper(m,0,0,.31,.24,.22,.095,-ni/2,0,ni/2);for(let g of[-1,1])d.ball(12363,g*.073,.035,-.14,.046);let x=d.mesh();x.scale.setScalar(.67+n()*.68),i.add(x),l.push(x)}let c=[];for(let f=0;f<295;f++)c.push((n()-.5)*24,n()*13-4,(n()-.5)*24);let h=new Tt;h.setAttribute("position",new nt(c,3));let u=new Ds(h,new cr({size:2.4,sizeAttenuation:!1,color:13697023,transparent:!0,opacity:.53,depthWrite:!1}));return i.add(u),{island:r,move:(f,d=1)=>{for(let x=0;x<l.length;x++){let g=l[x],p=x*1.273+.155*f,v=(7.45+.34*cn(x*1.13))*d;g.position.set(cn(p)*v,.19+cn(x*3)*1.04+.17*cn(f*2.51+x),Xn(p)*v),g.rotation.y=p-ni/2+.14*cn(f*6+x)}let m=h.attributes.position;for(let x=0;x<m.count;x++)m.setY(x,(c[x*3+1]+4+f*(.19+.04*(x%7)))%13-4);m.needsUpdate=!0}}}function ES(i,e,t=Zt){let n=new Set(Object.keys(i.tiles).map(Number)),s=new Hs,r=(t-1)/2,[o,a]=[[293260,2872003],[11484004,16743557],[3422347,9800951]][e];for(let l of n){let[c,h]=v1(l,t),u=1,f=1;for(;c+u<=r&&n.has(l+u);)u++;for(;h+f<=r&&Array.from({length:u},(v,y)=>n.has(l+f*t+y)).every(Boolean);)f++;for(let v=0;v<u;v++)for(let y=0;y<f;y++)n.delete(l+y*t+v);let d=c+(u-1)/2,m=h+(f-1)/2,x=Math.min(1,f*.242),g=Math.hypot(f/2,x),p=Math.atan2(x,f/2);for(let v of[-1,1]){let y=1.87+x/2,_=m+v*f/4;s.box(o,d,y,_,u+.17,.15,g+.18,v*p);for(let w=0;w<f;w++){let T=(w+.5)/f;s.box(w%2?a:o,d,1.97+(1-T)*x,m+v*f*T/2,u+.18,.121,g/f+.048,v*p)}for(let w=0;w<=u*2;w++)s.box(w===0||w===u*2?16762468:a,c-.5+w*.5,y+.16,_,.058,.058,g+.18,v*p);s.box(16763750,d,1.92,m+v*(f/2+.094),u+.23,.096,.1);for(let w of[-1,1]){let T=d+w*(u*.5-.052),b=m+v*(f*.5-.052);s.disk(16773309,T,.97,b,.132,1.831),s.disk(15642698,T,.22,b,.19,.25)}for(let w=0;w<Math.ceil(10*x);w++)s.slab(16768945,d+v*(u/2-.042),1.793+w*.1,m,.091,.13,f*(1-w*.1/x));s.ball(16767605,d+v*u/2,2.14+x,m,.218)}s.box(16763240,d,2.06+x,m,u+.35,.14,.19)}return s.p.length?s.mesh():null}function Qp(i,e,t,n=Zt){let{id:s,k:r,r:o}=t,[a,l]=v1(r,n),[c,h]=Ta(s,o);if(i.rotation.y=-o*ni/2,pi.includes(s))i.position.set(a,0,l);else if(Pt[s])i.position.set(a+(c-1)/2,e.tiles[r]?.12:-.095,l+(h-1)/2);else{let[u,f]=Lu[o];i.position.set(a+u*.5,.12,l+f*.5)}}var tf=class{constructor(e){this.renderer=e.renderer,this.thumbs=e0(this.renderer),this.scene=new or,this.cam=new Ti(-8,8,6,-6,.1,110),this.light=b1(this.scene),this.u={night:{value:0},clock:{value:0},closeUp:{value:0},swimmer:{value:Ys()}},this.paint=wS(e,this.u),TS(this.scene,this.u);let t=AS(this.scene,this.u);this.move=t.move,this.island=t.island,this.gridSize=Zt,this.islandScale=1,this.floorIndex=0,this.tower=new An,this.scene.add(this.tower),this.house=new An,this.scene.add(this.house),this.angle=.58,this.zoom=1,this.pan=Ys(),this.edit=!1,this.cover=!1,this.glow=SS(),this.glowMats=new Map,this.sparks=[],this.sparkGroup=new An,this.scene.add(this.sparkGroup),this.ray=new ql,this.ground=new vi(bS,0),this.ghostMat=new an({color:4194268,transparent:!0,opacity:.62,depthWrite:!1,side:Xt}),this.shadowMat=new an({map:this.glow,color:3481666,transparent:!0,opacity:.46,depthWrite:!1}),this.shadowGeo=new wi(1,1),this.ring=new ft(new Nl(.42,.5,40),new an({color:16772720,side:Xt})),this.ring.rotation.x=-ni/2,this.scene.add(this.ring),this.grid=new ua(Zt,Zt,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.pets=new Xs,this.room=new Qu(this.pets),this.scene.add(this.pets.mesh),this.guests=Da.map((n,s)=>{let r=new Xs,o=ms.find(l=>l.name===n.name)?.look;r.dress(n.suit,n.top,o),r.mesh.scale.setScalar(.58),r.mesh.visible=!1;let a=this.flare(s%2?16749768:16768862,1.15);return a.position.set(0,1.9,0),r.mesh.add(a),this.scene.add(r.mesh),{id:n.id,name:n.name,mermaid:r,orb:a,active:!1,hasTip:!1}}),this.treasures=fo.map(([n],s)=>{let r=new Hs,o=.32+s*ni/2;if(n)r.ball(16760621,0,0,0,.42),r.ball(16776161,-.06,.078,.123,.171),r.hoop(16768641,0,0,0,.567,.567,.029);else{for(let l=-3;l<=3;l++)r.ball(l%2?16730505:16751549,.21*cn(l*.39),-.16+.22*Xn(l*.39),0,.157,.49,.164,0,0,-l*.39);r.ball(16773825,0,-.169,.079,.183)}let a=r.mesh();return a.position.set(5.38*Xn(o),.35,5.38*cn(o)),a.userData.find=s,a.add(this.flare(n?16763698:16733831,1.38)),this.scene.add(a),a})}flare(e,t){this.glowMats.has(e)||this.glowMats.set(e,new Si({map:this.glow,color:e,transparent:!0,depthTest:!1,depthWrite:!1,blending:$n}));let n=new zi(this.glowMats.get(e));return n.scale.set(t,t,1),n}burst(e,t="play"){let n={play:[16770168,9435111,16757983],splash:[8321023,14221311,5432014],chest:[16767324,16774576,16751549]},s=n[t]||n.play,r=t==="chest"?16:12;for(let o=0;o<r;o++){let a=o/r*ef+Math.random()*.45,l=(t==="splash"?.55:.42)+Math.random()*.45,c=(t==="chest"?.36:.28)+Math.random()*.18,h=this.flare(s[o%s.length],c);h.position.set(e.x+Xn(a)*.22,e.y+.72+Math.random()*.35,e.z+cn(a)*.22),this.sparkGroup.add(h),this.sparks.push({sp:h,vx:Xn(a)*l,vy:(t==="splash"?1.55:1.1)+Math.random()*.65,vz:cn(a)*l,age:0,life:1.05+Math.random()*.45,base:c,gravity:t==="splash"?1.6:.2})}}snap(e,t,n="\u9010\u6F6E \xB7 Tide Rush"){this.frame(e,t,0);let s=this.renderer.domElement,r=document.createElement("canvas");r.width=s.width,r.height=s.height;let o=r.getContext("2d");o.drawImage(s,0,0);let a=Math.round(Math.min(r.width,r.height)*.028),l=Math.max(14,Math.round(r.height*.022));o.font="700 "+l+'px "PingFang SC","Microsoft YaHei",sans-serif';let c=o.measureText(n).width,h=r.width-a-c-l*1.4,u=r.height-a-l*1.8,f=c+l*1.4,d=l*1.8;return o.fillStyle="rgba(4, 32, 61, 0.62)",o.beginPath(),o.roundRect(h,u,f,d,d/2),o.fill(),o.strokeStyle="rgba(177, 246, 255, 0.42)",o.lineWidth=Math.max(1,l*.07),o.stroke(),o.fillStyle="#e8ffff",o.textBaseline="middle",o.fillText(n,h+l*.7,u+d/2),r.toDataURL("image/png")}setSize(e=Zt){e!==this.gridSize&&(this.gridSize=e,this.islandScale=e===13?1.44:e===11?1.22:1,this.island.scale.set(this.islandScale,1,this.islandScale),this.grid&&(this.grid.removeFromParent(),this.grid.geometry.dispose()),this.grid=new ua(e,e,1075064,1075064),this.grid.position.y=.131,this.grid.geometry.deleteAttribute("color"),this.grid.material.vertexColors=!1,this.grid.material.transparent=!0,this.grid.material.opacity=.56,this.scene.add(this.grid),this.treasures.forEach((t,n)=>{let s=.32+n*ni/2,r=5.38*this.islandScale;t.position.set(r*Xn(s),.35,r*cn(s))}))}syncGuests(e,t){let n=!this.edit&&!this.room.action;for(let s of this.guests)s.active=e.includes(s.id),s.hasTip=!!t[s.id],s.mermaid.mesh.visible=n&&s.active,s.orb.visible=n&&s.active&&s.hasTip}rebuild(e,t=this.gridSize,n=null,s=0){this.setSize(t),this.floorIndex=s,this.state=e,this.extraPlans=n;let{tiles:r,items:o,edges:a}=e.plan;this.house.clear(),this.tower.clear(),this.targets=[],this.furniture=[],this.walls=[],this.clearGhost(),this.roof&&this.roof.geometry.dispose();let l=1.18,c=s*l;if(this.island.position.y=-c,s>0){let h=new Hs;for(let f=0;f<s;f++){let d=-c+f*l,m=5.4+(s-1-f)*.45,x=4.4+(s-1-f)*.35;h.box(f%2?1469829:1737368,0,d+l*.5,0,m,l-.08,x),h.box(16765562,0,d+l-.03,0,m+.18,.09,x+.18);for(let g of[-1,1])for(let p of[-1,1])h.disk(16773309,g*(m*.48),d+l*.5,p*(x*.48),.18,l);for(let g=-1;g<=1;g++)h.ball(16772249,g*1.45,d+l*.52,x*.51,.28),h.ball(16772249,m*.51,d+l*.52,g*1.15,.28)}let u=h.mesh();u.material=this.paint,this.tower.add(u)}this.roof=this.cover?ES(e.plan,e.roof,this.gridSize):null,this.roof&&this.house.add(this.roof);for(let[h,u]of Object.entries(r))this.add({k:+h,id:u,r:0},"tiles",+h);a.forEach((h,u)=>this.add(h,"edges",u)),o.forEach((h,u)=>this.add(h,"items",u)),this.treasures.forEach((h,u)=>{h.position.y=.35-c,h.visible=!(e.found&1<<u)&&!this.edit&&!this.room.action&&s===0}),this.grid.visible=this.edit&&!this.cover,this.grid.material.color.set(e.night?16777215:1397873),this.pets.mesh.visible=!this.edit,this.pets.uniform.moonlight.value=+e.night;for(let h of this.guests)h.mermaid.uniform.moonlight.value=+e.night;this.u.night.value=+e.night,this.light.sky.color.set(e.night?10009343:16775935),this.light.sun.color.set(e.night?12298238:16773072),this.light.sun.intensity=e.night?.88:2.08,this.light.fill.intensity=e.night?1:1.4,this.ring.visible=!1}add(e,t,n){let s=ic(e.id);if(s.material=this.paint,Qp(s,this.state.plan,e,this.gridSize),s.userData={type:t,index:n,...e},this.house.add(s),this.targets.push(s),t==="edges"&&this.walls.push(s),t==="items"){this.furniture[n]=s;let[r,o]=Ta(e.id,e.r),a=new ft(this.shadowGeo,this.shadowMat);a.rotation.x=-ni/2,a.scale.set(r*1.65,o*1.65,1),a.position.copy(s.position),a.position.y+=.013,this.house.add(a),s.shadow=a;let l=Pt[e.id].treasure;if(MS.has(e.id)||l){let c=this.flare(l?Pt[e.id].color:e.id==="jelly"?16626687:16767585,this.state.night?1.94:1.03);c.position.set(0,s.geometry.boundingBox.max.y*.79,.162),l&&c.scale.multiplyScalar(.57),this.room.action&&c.scale.multiplyScalar(.66),s.add(c)}}}clearGhost(){this.ghost&&this.ghost.removeFromParent(),this.ghost=null}preview(e,t){if(!e){this.clearGhost();return}this.ghost?.name!==e.id&&(this.clearGhost(),this.ghost=ic(e.id),this.ghost.name=e.id,this.ghost.material=this.ghostMat,this.scene.add(this.ghost)),Qp(this.ghost,this.state.plan,e,this.gridSize),this.ghost.position.y+=.025,this.ghostMat.color.set(ip(this.state,e,t,this.gridSize,this.extraPlans)?16728927:2555850)}hit(e,t){this.ray.setFromCamera({x:e/innerWidth*2-1,y:1-t/innerHeight*2},this.cam);let n=this.ray.ray.intersectPlane(this.ground,Ys()),s=this.gridSize/2,r=n&&Math.max(Math.abs(n.x),Math.abs(n.z))<s?Math.round(n.x+(this.gridSize-1)/2)+Math.round(n.z+(this.gridSize-1)/2)*this.gridSize:-1,o=c=>this.ray.intersectObjects(c,!1).find(h=>h.object.visible)?.object;if(!this.edit&&!this.room.action)for(let c of this.guests){if(!c.mermaid.mesh.visible)continue;let h=c.mermaid.mesh.position.clone().add(Ys(0,.55,0)).project(this.cam);if(Math.hypot((h.x+1)*innerWidth*.5-e,(1-h.y)*innerHeight*.5-t)<34)return{k:r,guest:c.id,guestPos:c.mermaid.mesh.position.clone()}}let a=o(this.treasures);if(a&&!this.edit)return{k:r,spot:a.userData.find};if(!this.edit)for(let c of this.treasures){let h=c.position.clone().project(this.cam);if(c.visible&&Math.hypot((h.x+1)*innerWidth*.5-e,(1-h.y)*innerHeight*.5-t)<19)return{k:r,spot:c.userData.find}}let l=o(this.targets);return l?.userData.type==="tiles"&&(r=l.userData.index),{k:r,object:l?.userData}}select(e){let t=this.state?.plan.items[e];if(this.ring.visible=!!t,t){Qp(this.ring,this.state.plan,t,this.gridSize),this.ring.rotation.set(-ni/2,0,0),this.ring.position.y+=.027;let[n,s]=Ta(t.id,t.r);this.ring.scale.set(1.18*n,1.18*s,1)}}frame(e,t,n){let s=innerWidth,r=innerHeight,o=this.cam,a=Math.max((this.edit?13.8:11.25)/t.width,(this.edit?10.6:7.94)/t.height)*this.islandScale/this.zoom,l={angle:this.angle,tilt:this.edit?.884:.668,span:a,center:this.pan},{angle:c,tilt:h,span:u,center:f,inside:d}=this.edit?l:this.room.frame(this,e,n,t,l),m=cn(c),x=Xn(c);this.u.closeUp.value=d||0,this.u.swimmer.value.copy(this.pets.mesh.position),this.light.sun.intensity=(this.state.night?.88:2.08)*(1-.12*this.u.closeUp.value);let g=t.left+t.width/2,p=t.top+t.height/2;o.left=-g*u,o.right=(s-g)*u,o.top=p*u,o.bottom=(p-r)*u,o.near=d>.6?20.55:.1,o.position.set(m*Xn(h)*24,cn(h)*24,x*Xn(h)*24).add(f),o.lookAt(f),o.updateProjectionMatrix();let v=this.cover;this.roof&&(this.roof.visible=v);for(let y of this.walls){let[_,w]=Lu[y.userData.r],T=d>.45,b=T?(y.position.x-f.x)*m+(y.position.z-f.z)*x>.08:_*m+w*x>.12;y.scale.y=!v&&b&&(T||y.userData.id!=="rail")?T?.025:.18:1}for(let y of this.furniture){let _=y.position.x-f.x,w=y.position.z-f.z,T=_*m+w*x,b=this.room.action!=="swim"&&y.userData.index===this.room.index,[A,S]=Ta(y.userData.id,y.userData.r),M=this.room.action==="mirror"?1.02:.39,C=T>.12&&Math.abs(_*x-w*m)<M+.45*(A*Math.abs(x)+S*Math.abs(m))&&y.position.y+y.geometry.boundingBox.max.y-T*Math.tan(h)>f.y-.52;y.visible=y.shadow.visible=!(d>.48&&!b&&C)}this.move(e,this.islandScale),this.u.clock.value=e;for(let y=0;y<this.guests.length;y++){let _=this.guests[y];if(!_.mermaid.mesh.visible)continue;let w=-e*(.14+y*.025)+1.85+y*2.09,T=(4.85+y*.28)*this.islandScale;if(_.mermaid.mesh.position.set(cn(w)*T,.96+.18*Xn(e*1.35+y),Xn(w)*T),_.mermaid.mesh.rotation.set(-.12,w+ni/2,.1*cn(e*1.1+y),"YXZ"),_.mermaid.pose(e+y*1.4,e*2.3+y,-.14,0),_.orb.visible){let b=1.08+.18*cn(e*4.5+y);_.orb.scale.set(b,b,1)}}for(let y=0;y<this.treasures.length;y++){let _=this.treasures[y];_.position.y=.42+.135*cn(e*2+y),_.rotation.y=c+.31*cn(e*1.7+y)}for(let y=this.sparks.length-1;y>=0;y--){let _=this.sparks[y];if(_.age+=n,_.age>=_.life){_.sp.removeFromParent(),this.sparks.splice(y,1);continue}_.vy-=_.gravity*n,_.sp.position.x+=_.vx*n,_.sp.position.y+=_.vy*n,_.sp.position.z+=_.vz*n;let w=1-_.age/_.life,T=_.base*(.4+.9*Math.sin(w*ni*.85));_.sp.scale.set(T,T,1)}this.renderer.render(this.scene,o)}};var ii=i=>document.getElementById(i),ys=(i,e)=>{ii(i).textContent!==e&&(ii(i).textContent=e)},t0=i=>i.side<0?"\u5DE6\u4FA7\u91D1\u95E8":"\u53F3\u4FA7\u91D1\u95E8";function M1({courses:i,haven:e,launch:t,display:n,sound:s,cost:r}){let o,a=ii("treasureBook"),l;function c(h){o=h;let u=d=>d.forks.filter(m=>e.treasureStatus(m.treasure.id)).length;ys("collectionCount","\u5DF2\u6536\u85CF "+e.treasureCount()+" / "+Hi.length);for(let d of ii("seas").children){let m=i.find(x=>x.id===d.dataset.sea);d.setAttribute("aria-pressed",String(m===h)),d.querySelector("small").textContent=u(m)+" / "+m.forks.length}ii("findCards").innerHTML=h.forks.map(d=>{let m=d.treasure,x=e.treasureStatus(m.id),g=x?x.room?x.room.short:"\u5DF2\u5165\u5E93":"\u672A\u53D1\u73B0",p=x?'<button data-display="'+m.id+'">'+(x.available?"\u53BB\u6446\u653E":"\u67E5\u770B\u6446\u653E\u4F4D\u7F6E")+" \u203A</button>":"";return'<article class="'+(x?"found":"unfound")+'"><div class="specimen"><span>'+g+'</span><img alt="" src="'+l[m.id]+'"></div><div class="specInfo"><small>'+m.path+"</small><h3>"+(x?m.name:"\u795E\u79D8\u85CF\u54C1")+'</h3><div class="routeTip">'+d.entry.d+" m \xB7 "+t0(d)+"</div>"+p+"</div></article>"}).join("");let f=e.isZoneUnlocked(h.id);ii("hunt").disabled=!f,ys("hunt",f?"\u524D\u5F80"+h.name+"  \xB7  "+r+" \u4F53\u529B":"\u8FD8\u9700 "+(e.zoneRequirement(h.id)-e.getLife().score)+" \u79EF\u5206\u89E3\u9501")}for(let h of i){let u=document.createElement("button");u.dataset.sea=h.id,u.innerHTML=h.name+"<small></small>",u.onclick=()=>{s(),c(h)},ii("seas").append(u)}return ii("findCards").onclick=h=>{let u=h.target.closest("[data-display]")?.dataset.display;u&&(a.close(),s(),n(u))},ii("hunt").onclick=()=>{a.close(),s(),t(o)},ii("closeBook").onclick=()=>a.close(),(h,u)=>{l??(l=e0(u,Hi.map(f=>f.id))),c(i.includes(h)?h:i[0]),a.showModal(),a.scrollTop=0}}function S1(i){let e=ii("expedition"),t=ii("stones"),n={p:0,s:0},s,r=o=>o.discoveries.map(a=>Gi[a].name).join("\u3001");return{gains:n,reset(){s=null,n.p=n.s=0,e.hidden=!0},resolve(o,a){if(a){let l=i.giveTreasure(a.id);n.p+=l.p,n.s+=l.s;let c=l.fresh?"\u5DF2\u653E\u5165\u5BB6\u56ED\u4ED3\u5E93":"+"+l.p+" \u73CD\u73E0  +"+l.s+" \u5F69\u8D1D";s={title:a.name,detail:l.temporary?"\u4E34\u65F6\u4FDD\u5B58\uFF0C\u8BF7\u5BFC\u51FA\u5B58\u6863":c,until:o.time+3}}else s={title:"\u9519\u8FC7\u5B9D\u7BB1",detail:o.crystals<3?"\u8FD8\u5DEE "+(3-o.crystals)+" \u9897\u7D2B\u6676":"\u8981\u4ECE\u5B9D\u7BB1\u73AF\u4E2D\u95F4\u7A7F\u8FC7",until:o.time+2.6}},recap(o){let a=o.course.forks.length,l=o.discoveries.length?r(o):"\u67E5\u770B\u91D1\u95E8\u4F4D\u7F6E";ii("findResult").hidden=!a,a&&ys("findText","\u5BFB\u5B9D "+o.discoveries.length+"/"+a+" \xB7 "+l)},pause(o){let a=o.course.forks[o.nextFork];ii("pauseTreasure").hidden=!o.course.forks.length,ys("pauseTreasure",(o.discoveries.length?"\u5DF2\u5F00\u7BB1 \xB7 "+r(o)+"\u3000":"")+(o.branch?o.branch.treasure.path+" \xB7 \u7D2B\u6676 "+Math.min(3,o.crystals)+"/"+3:a?a.entry.d+" m \xB7 "+t0(a):"\u672C\u5C40\u63A2\u7D22\u7ED3\u675F"))},hud(o){let a=o.branch||o.course.forks[o.nextFork],l=s&&o.time<s.until,c=!l&&(!a||a.entry.d-o.d>104);if(e.hidden!==c&&(e.hidden=c),c)return;let h=o.crystals>=3,u=l?"result":o.branch?h?"ready":"crystals":"fork";if(e.dataset.stage!==u&&(e.dataset.stage=u,t.hidden=!o.branch),l)ys("pathInfo",s.title),ys("pathTarget",s.detail);else if(o.branch){for(let f=0;f<t.children.length;f++)t.children[f].classList.toggle("lit",o.crystals>f);ys("pathInfo",a.treasure.path),ys("pathTarget",h?"\u7A7F\u5B9D\u7BB1\u73AF \xB7 "+Math.ceil(a.chest.d-o.d)+" m":"\u8FD8\u5DEE "+(3-o.crystals)+" \u9897\u7D2B\u6676")}else{let f=a.side<0?"\u2196 ":"\u2197 ";ys("pathInfo",f+t0(a)+" \xB7 \u5BFB\u5B9D"),ys("pathTarget",Math.ceil(a.entry.d-o.d)+" m")}}}}var n0=i=>i!==null&&typeof i=="object"&&!Array.isArray(i),i0=new Set(Mn.map(i=>i.id)),w1=256*1024;function s0(i,e){let t=Yi(e);if(!nc(i,t))return!1;let n={...i.owned};for(let{id:s}of Mn){if(!e.unlocked[s])continue;let r=s===e.activeRoom?i.plan:e.rooms[s];if(s!==e.activeRoom&&!nc({...i,plan:r},t))return!1;for(let o of r.items){if(!(n[o.id]>0))return!1;n[o.id]--}}return!0}function T1(i,e){return JSON.stringify({version:2,state:i,inn:e})}function A1(i){return i?.version!==1?[]:qs.map(({size:e})=>e).filter(e=>nc(i,e))}function RS(i){if(!n0(i)||!n0(i.rooms)||!n0(i.unlocked)||!qs.some(({level:e})=>e===i.level)||!i0.has(i.activeRoom)||i.unlocked[i.activeRoom]!==!0||i.unlocked.main!==!0)return null;for(let[e,t]of Object.entries(i.unlocked))if(!i0.has(e)||typeof t!="boolean")return null;for(let e of Object.keys(i.rooms))if(!i0.has(e)||!i.unlocked[e]||e===i.activeRoom)return null;return Na(i,ln())}function r0(i,e,t){let n,s;if(i?.version===2){if(s=RS(i.inn),!s)return null;n=i.state}else if(i?.version===1){let r=qs.find(a=>a.size===t);if(!r||!nc(i,t))return null;s=Na(e,ln());let o=Yi(s);if(t>o){for(let a of Object.keys(s.rooms))s.rooms[a]=uc(s.rooms[a],o,t);s.level=r.level}n={...i,plan:uc(i.plan,t,Yi(s))}}else return null;return s0(n,s)?(n={...n},tc(n),pc(s,ln()),{state:n,inn:s}):null}var js=[{id:"first_relic",title:"\u91D1\u95E8\u521D\u63A2",desc:"\u4ECE\u4EFB\u4E00\u91D1\u95E8\u652F\u8DEF\u5E26\u56DE\u4E00\u4EF6\u5B9D\u7269",p:30,s:2,target:1,stat:"treasures"},{id:"five_relics",title:"\u6D77\u5E95\u535A\u7269\u9986",desc:"\u96C6\u9F50 5 \u4EF6\u4E0D\u540C\u7684\u8D5B\u9053\u5B9D\u7269",p:60,s:5,target:5,stat:"treasures"},{id:"all_relics",title:"\u6F6E\u6C50\u6536\u85CF\u5BB6",desc:"\u96C6\u9F50\u4E94\u4E2A\u6D77\u57DF\u7684 10 \u4EF6\u5B9D\u7269",p:150,s:12,target:10,stat:"treasures"},{id:"first_finish",title:"\u521D\u63A2\u73CA\u745A\u56DE\u5ECA",desc:"\u5B8C\u6210\u4EFB\u610F 1 \u5C40\u6D77\u5E95\u7ADE\u901F",p:20,s:1,target:1,stat:"finishes"},{id:"daily_clear",title:"\u8FFD\u9010\u4ECA\u65E5\u6D77\u6F6E",desc:"\u5B8C\u6210 1 \u5C40\u300C\u6BCF\u65E5\u6D77\u6F6E\u300D\u8D5B\u9053",p:30,s:2,target:1,stat:"dailyFinishes"},{id:"perfect_5",title:"\u91D1\u8272\u7A7F\u73AF\u624B",desc:"\u5355\u5C40\u8FBE\u6210 5 \u6B21\u5B8C\u7F8E\u7A7F\u73AF",p:25,s:2,target:5,stat:"bestPerfect"},{id:"clean_run",title:"\u65E0\u4F24\u6E38\u5F0B",desc:"\u96F6\u78B0\u649E\u5B8C\u6210 1 \u5C40\u7ADE\u901F",p:35,s:3,target:1,stat:"cleanFinishes"},{id:"drift_master",title:"\u6F6E\u6C50\u7529\u5C3E",desc:"\u5355\u5C40\u89E6\u53D1 3 \u6B21\u5B8C\u7F8E\u7529\u5C3E",p:25,s:2,target:3,stat:"bestPerfectDrifts"},{id:"home_collector",title:"\u73CA\u745A\u6536\u85CF\u5BB6",desc:"\u62E5\u6709\u81F3\u5C11 10 \u6B3E\u4E0D\u540C\u5BB6\u5177",p:30,s:2,target:10,stat:"ownedTypes"},{id:"home_visitor",title:"\u5C0F\u5C4B\u65F6\u5149",desc:"\u8FDB\u5C4B\u5B8C\u6210 1 \u6B21\u5BB6\u5177\u4E92\u52A8",p:15,s:1,target:1,stat:"roomUses"},{id:"look_creator",title:"\u4EBA\u9C7C\u9020\u578B\u5E08",desc:"\u4FDD\u5B58 1 \u6B21\u81EA\u5B9A\u4E49\u4EBA\u9C7C\u9020\u578B",p:15,s:1,target:1,stat:"looksSaved"}],CS=new Set(["bestPerfect","bestPerfectDrifts","ownedTypes","treasures"]);function IS(){return{stats:{treasures:0,finishes:0,dailyFinishes:0,bestPerfect:0,cleanFinishes:0,bestPerfectDrifts:0,ownedTypes:0,roomUses:0,looksSaved:0},claimed:{}}}function E1(i){let e=IS();if(!i||typeof i!="object")return e;if(i.stats&&typeof i.stats=="object")for(let t of Object.keys(e.stats)){let n=i.stats[t];Number.isSafeInteger(n)&&n>0&&(e.stats[t]=n)}if(i.claimed&&typeof i.claimed=="object")for(let t of js)i.claimed[t.id]===!0&&(e.claimed[t.id]=!0);return e}var R1=(i,e)=>Math.min(e.target,i.stats[e.stat]||0),Oa=(i,e)=>(i.stats[e.stat]||0)>=e.target,gc=(i,e)=>Oa(i,e)&&!i.claimed[e.id],C1=i=>js.filter(e=>gc(i,e));function o0(i,e){let t=new Set(js.filter(n=>Oa(i,n)).map(n=>n.id));for(let[n,s]of Object.entries(e))!Object.hasOwn(i.stats,n)||!Number.isFinite(s)||s<=0||(i.stats[n]=CS.has(n)?Math.max(i.stats[n],Math.floor(s)):i.stats[n]+Math.floor(s));return js.filter(n=>!t.has(n.id)&&Oa(i,n))}function I1(i,e,t){let n=js.find(s=>s.id===t);return!n||!gc(i,n)?null:(i.claimed[t]=!0,e.p+=n.p,e.s+=n.s,n)}var ji={appeal:60,p:40,s:2},yo=[{id:"kelp",name:"\u9C9C\u6D77\u5E26",icon:"\u{1F33F}"},{id:"berry",name:"\u91D1\u73E0\u679C",icon:"\u{1F34A}"},{id:"clam",name:"\u871C\u7CD6\u8D1D",icon:"\u{1F41A}"},{id:"dew",name:"\u6708\u5149\u9732",icon:"\u2728"}],_o={nitro:"\u4E0B\u5C40\u8D77\u8DD1\u6EE1\u53CC\u6C2E\u6C14",pearl:"\u4E0B\u5C40\u73CD\u73E0\u6536\u76CA +25%",feast:"\u4E0B\u5C40\u6781\u901F +6% \u4E14\u6EE1\u53CC\u6C2E\u6C14"},a0=[{id:"riceball",name:"\u6D77\u85FB\u996D\u56E2",icon:"\u{1F359}",free:!0,p:0,stamina:25,buff:"",desc:"\u6BCF\u65E5\u514D\u8D39 3 \u4EFD \xB7 \u8F7B\u5DE7\u8865\u5145\u4F53\u529B"},{id:"soup",name:"\u73CA\u745A\u6D77\u9C9C\u6C64",icon:"\u{1F372}",free:!1,p:12,stamina:45,buff:"",desc:"\u6E29\u6DA6\u6696\u80C3 \xB7 \u5FEB\u901F\u56DE\u590D\u8FD1\u534A\u4F53\u529B"},{id:"cake",name:"\u661F\u7802\u8D1D\u58F3\u86CB\u7CD5",icon:"\u{1F370}",free:!1,p:28,stamina:80,buff:"nitro",desc:"\u9AD8\u80FD\u751C\u70B9 \xB7 \u9644\u5E26\u4E0B\u5C40\u8D77\u8DD1\u6EE1\u53CC\u6C2E\u6C14"}],l0=[{id:"sushi",name:"\u6D77\u5E26\u73CD\u73E0\u5BFF\u53F8",icon:"\u{1F363}",need:{kelp:2,berry:1},stamina:40,buff:"",desc:"\u7ECF\u5178\u6D77\u5E95\u6599\u7406 \xB7 \u96F6\u82B1\u8D39\u56DE\u590D\u4F53\u529B"},{id:"chowder",name:"\u871C\u8D1D\u5976\u6CB9\u6D53\u6C64",icon:"\u{1F963}",need:{kelp:2,clam:2},stamina:60,buff:"pearl",desc:"\u9999\u6D53\u9C9C\u751C \xB7 \u4E0B\u5C40\u8D5B\u9053\u73CD\u73E0\u6536\u76CA +25%"},{id:"parfait",name:"\u6708\u5149\u6C34\u679C\u5723\u4EE3",icon:"\u{1F368}",need:{berry:2,dew:1},stamina:75,buff:"nitro",desc:"\u6E05\u51C9\u63D0\u795E \xB7 \u4E0B\u5C40\u8D77\u8DD1\u76F4\u63A5\u6EE1\u53CC\u6C2E\u6C14"},{id:"feast",name:"\u661F\u6D77\u6EE1\u6C49\u5168\u5E2D",icon:"\u{1F371}",need:{kelp:2,berry:2,clam:2,dew:2},stamina:100,buff:"feast",desc:"\u9876\u7EA7\u76DB\u5BB4 \xB7 \u8865\u6EE1\u4F53\u529B + \u4E0B\u5C40\u6781\u901F +6% & \u6EE1\u53CC\u6C2E\u6C14"}],P1={bay:0,jellybay:80,daily:100,trench:200,temple:380};function PS(i="",e=Date.now()){return{stamina:100,lastTick:e,day:i,freeUsed:0,kitchen:!1,bag:{kelp:2,berry:1,clam:0,dew:0},buff:"",score:0,cooked:0}}function L1(i,e="",t=Date.now()){let n=PS(e,t);if(!i||typeof i!="object")return n;if(Number.isFinite(i.stamina)&&(n.stamina=Math.max(0,Math.min(100,Math.floor(i.stamina)))),Number.isFinite(i.lastTick)&&i.lastTick>0&&(n.lastTick=i.lastTick),typeof i.day=="string"&&(n.day=i.day),Number.isSafeInteger(i.freeUsed)&&i.freeUsed>=0&&(n.freeUsed=i.freeUsed),i.kitchen===!0&&(n.kitchen=!0),i.bag&&typeof i.bag=="object")for(let s of yo){let r=i.bag[s.id];Number.isSafeInteger(r)&&r>=0&&(n.bag[s.id]=Math.min(999,r))}return typeof i.buff=="string"&&Object.hasOwn(_o,i.buff)&&(n.buff=i.buff),Number.isSafeInteger(i.score)&&i.score>=0&&(n.score=i.score),Number.isSafeInteger(i.cooked)&&i.cooked>=0&&(n.cooked=i.cooked),vo(n,t,e),n}function vo(i,e=Date.now(),t=""){let n=!1;if(t&&i.day!==t&&(i.day=t,i.freeUsed=0,n=!0),i.stamina<100){let s=Math.max(0,e-(i.lastTick||e)),r=Math.floor(s/9e4);r>0&&(i.stamina=Math.min(100,i.stamina+r),i.lastTick=i.stamina>=100?e:i.lastTick+r*9e4,n=!0)}else i.lastTick=e;return n}function D1(i,e=20,t=Date.now()){return i.stamina<e?!1:(i.stamina===100&&(i.lastTick=t),i.stamina=Math.max(0,i.stamina-e),!0)}function N1(i,e,t=Date.now()){i.stamina=Math.min(100,i.stamina+e),i.stamina>=100&&(i.lastTick=t)}function U1(i,e,t,n=Date.now()){let s=a0.find(r=>r.id===t);if(!s)return{ok:!1,reason:"\u672A\u77E5\u98DF\u7269"};if(s.free){if(i.freeUsed>=3)return{ok:!1,reason:"\u4ECA\u65E5\u514D\u8D39\u9910\u5DF2\u9886\u5B8C"};if(i.stamina>=100)return{ok:!1,reason:"\u4F53\u529B\u5DF2\u7ECF\u6EE1\u6EE1\u7684\u5566"};i.freeUsed++}else{if(e.p<s.p)return{ok:!1,reason:"\u73CD\u73E0\u4E0D\u8DB3"};if(i.stamina>=100&&!s.buff)return{ok:!1,reason:"\u4F53\u529B\u5DF2\u7ECF\u6EE1\u6EE1\u7684\u5566"};e.p-=s.p}return N1(i,s.stamina,n),s.buff&&(i.buff=s.buff),{ok:!0,food:s}}function nf(i,e,t){return i.kitchen?{ok:!1,reason:"\u8D1D\u58F3\u53A8\u623F\u5DF2\u5EFA\u6210"}:t<ji.appeal?{ok:!1,reason:"\u9700\u8981\u5BB6\u56ED\u4EBA\u6C14\u8FBE\u5230 "+ji.appeal}:e.p<ji.p||e.s<ji.s?{ok:!1,reason:"\u73CD\u73E0\u6216\u5F69\u8D1D\u4E0D\u8DB3"}:{ok:!0}}function F1(i,e,t){return nf(i,e,t).ok?(e.p-=ji.p,e.s-=ji.s,i.kitchen=!0,e.owned.kitchen=(e.owned.kitchen||0)+1,!0):!1}function c0(i,e){let t=l0.find(n=>n.id===e);if(!t)return{ok:!1,reason:"\u672A\u77E5\u98DF\u8C31"};if(!i.kitchen)return{ok:!1,reason:"\u8BF7\u5148\u4FEE\u5EFA\u300C\u8D1D\u58F3\u53A8\u623F\u300D"};for(let[n,s]of Object.entries(t.need))if((i.bag[n]||0)<s)return{ok:!1,reason:"\u98DF\u6750\u4E0D\u8DB3"};return{ok:!0,recipe:t}}function O1(i,e,t=Date.now()){let n=c0(i,e);if(!n.ok)return n;let s=n.recipe;for(let[r,o]of Object.entries(s.need))i.bag[r]-=o;return N1(i,s.stamina,t),s.buff&&(i.buff=s.buff),i.cooked++,{ok:!0,recipe:s}}function k1(i,e=0){let t=[["kelp",1],["berry",1],["clam",1],["dew",1]],[n,s]=t[Math.abs(e)%t.length];i.bag[n]=Math.min(999,(i.bag[n]||0)+s);let r=yo.find(o=>o.id===n);return{id:n,n:s,name:r.name,icon:r.icon}}function LS(i=2,e=1,t="A",n=0){let s=i*18,r=e===1?45:e===2?32:e===3?22:14,o=t==="S"?25:t==="A"?16:t==="B"?8:4;return s+r+o+Math.min(20,n*4)}function B1(i,e=2,t=1,n="A",s=0){let r=LS(e,t,n,s);i.score+=r;let o={kelp:1+(e>=2?1:0),berry:1};(t<=2||e>=3)&&(o.clam=1+(t===1?1:0)),(n==="S"||e>=3)&&(o.dew=1+(e>=4?1:0));for(let[a,l]of Object.entries(o))i.bag[a]=Math.min(999,(i.bag[a]||0)+l);return{pts:r,loot:o}}function sf(i,e){let t=P1[e]??0;return(i?.score||0)>=t}function z1(i){return P1[i]??0}var{PI:H1,cos:G1,sin:W1}=Math,ce=i=>document.getElementById(i),So=i=>'<svg aria-hidden="true"><use href="#'+i+'"/></svg>',rf=(i,e)=>'<span><i class="ball"></i>'+i+"</span><span>"+So("shellIcon")+e+"</span>",bo=(i,e,t)=>{let n=[];return(i>0||e===0)&&n.push("<span"+(t&&t.p<i?' class="lack"':"")+'><i class="ball"></i>'+i+"</span>"),e>0&&n.push("<span"+(t&&t.s<e?' class="lack"':"")+">"+So("shellIcon")+e+"</span>"),n.join("")},of="tiderush.1.haven",X1="tiderush.1.goals",q1="tiderush.1.chest",ka="tiderush.1.inn",Y1="tiderush.1.life",af=i=>JSON.parse(JSON.stringify(i)),j1=["\u5168\u90E8","\u8D77\u5C45","\u5367\u5BA4","\u6446\u4EF6","\u5EAD\u9662"];function K1({exit:i,go:e,ui:t,tip:n,closet:s,clearWarning:r,openBook:o}){let a=Xg(),l=!1,c=null,h=null,u=(k,X)=>{try{return JSON.parse(localStorage.getItem(k))??X}catch{return X}},f=(k,X)=>{try{localStorage.setItem(k,JSON.stringify(X))}catch{}},d=E1(u(X1,null)),m=Na(null,ln()),x=L1(u(Y1,null),ln()),g=u(q1,null),p=g&&typeof g=="object"&&typeof g.day=="string"?{day:g.day,opened:!!g.opened,opens:Number(g.opens)||0}:{day:ln(),opened:!1,opens:0},v=()=>f(X1,d),y=()=>f(q1,p),_=()=>f(Y1,x),w=()=>Yi(m),T=()=>Mn.find(k=>k.id===m.activeRoom)?.floor||0,b=()=>Ju(a,m),A=k=>ep(a,k,b()),S=()=>{let k=ln();p.day!==k&&(p.day=k,p.opened=!1,y()),pc(m,k,!1)&&P(),vo(x,Date.now(),k)&&_()},M=(k=!1)=>{try{let X=localStorage.getItem(of),ee=localStorage.getItem(ka);if(!X||X===c&&ee===h)return!1;let Se=JSON.parse(X),Me=JSON.parse(ee),ue=Na(Me,ln());if(ue.activeRoom!=="main"&&!Me?.rooms?.main&&(ue.rooms.main=Zu("main",Yi(ue))),!s0(Se,ue))throw Error("Unknown plan");return a=Se,m=ue,c=X,h=ee,!0}catch{return k||(l=!0),!1}};M();function C(k,X){let ee=JSON.stringify(k),Se=JSON.stringify(X),Me=localStorage.getItem(ka);Se!==Me&&localStorage.setItem(ka,Se);try{localStorage.setItem(of,ee)}catch(ue){throw Se!==Me&&(Me===null?localStorage.removeItem(ka):localStorage.setItem(ka,Me)),ue}c=ee,h=Se}let P=()=>{if(!l)try{C(a,m)}catch{l=!0,n("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u8BF7\u5728\u5BB6\u56ED\u5E2E\u52A9\u91CC\u5BFC\u51FA\u5B58\u6863\u3002")}},I,D=!1,O="view",F="",H=0,z=-1,J=-1,re=[],le=[],_e=null,fe="",Ke=0,Xe="chair",$,Z=0,pe=-1,Ve=0;function Ce(){let k=C1(d).length,X=ce("openGoals");X&&(X.dataset.badge=k?String(k):"",X.title=k?"\u6D77\u6F6E\u76EE\u6807 \xB7 "+k+" \u9879\u5956\u52B1\u5F85\u9886\u53D6":"\u6D77\u6F6E\u76EE\u6807",X.setAttribute("aria-label",X.title));let ee=ce("homeEntry");ee&&(ee.dataset.badge=k?String(k):"")}function qe(k,X=!1){let ee=o0(d,k);return v(),Ce(),fe==="goals"&&ot(),ee.length&&!X&&(n("\u8FBE\u6210\u76EE\u6807\u300C"+ee[0].title+"\u300D\xB7 \u53BB\u76EE\u6807\u9875\u9886\u53D6\u5956\u52B1"),t("goal")),ee}function ut(){vo(x,Date.now(),ln());let k=rf(a.p,a.s);ce("funds").innerHTML=ce("storeMoney").innerHTML=k,ce("goalsMoney")&&(ce("goalsMoney").innerHTML=k),ce("expandMoney")&&(ce("expandMoney").innerHTML=k),ce("kitchenMoney")&&(ce("kitchenMoney").innerHTML=k),ce("havenStamina")&&(ce("havenStamina").textContent=String(x.stamina)),ce("homeEntry").title="\u6D77\u5E95\u5BB6\u56ED \xB7 "+a.p+" \u73CD\u73E0 \xB7 "+a.s+" \u5F69\u8D1D",Ce()}function N(){z=J=-1,F="",H=0,pe=-1,I?.clearGhost(),I?.select(-1)}function ae(k=!1){!l&&M(k)&&(_e=null,re=[],le=[],D&&(I.room.set("",-1,!0),N(),Q(),fe==="shop"&&Ee(),fe==="restore"&&B()))}let ie;function te(){ae(!0),ut()}window.addEventListener("storage",k=>{k.key!==of&&k.key!==ka||!k.newValue||l||(clearTimeout(ie),k.key===of?te():ie=setTimeout(te,30))});function ne(){return Hi.filter(k=>a.owned[k.id]).length}function we(k){if(!a.owned[k])return null;let X=Mn.find(({id:ee})=>(ee===m.activeRoom?a.plan:m.rooms[ee])?.items.some(Se=>Se.id===k));return{room:X,available:!X}}function ge(k){let X=Hg(a,k);return X?(P(),X.fresh&&qe({treasures:ne()},!0),{...X,temporary:l}):null}function Te(k){let X=we(k);!X||!Object.hasOwn(Gi,k)||(X.room&&$u(a,m,X.room.id)&&(re=[],le=[],P()),Ie("items"),Ae(k),ce("tray").querySelector('[data-tool="'+k+'"]')?.scrollIntoView({block:"nearest",inline:"center"}),X.available&&n("\u9009\u4E2D\u300C"+Pt[k].name+"\u300D\xB7 \u70B9\u4E00\u683C\u7A7A\u5730\u6446\u653E"))}function rt(k,X,ee=!1,Se=0,Me=1){jg(a,k,X,ee,Se,Me)&&(k==="finish"&&(p.opened=!1,y(),pc(m,ln(),!0)),P())}function $e(){D&&($=ce("lot").getBoundingClientRect())}function L(){let k=Sa.reduce((X,ee)=>X+A(ee.id),0);ce("enterBag").innerHTML=So("boxIcon")+"\u4ED3\u5E93"+(k?'<b class="bagCount">'+k+"</b>":"")}function E(k){let X=!!I.room.action,ee=ce("roomTabs");if(ee.hidden=X,X)return;let Se=k.activeGuests.filter(Me=>m.tips[Me.id]).length;ee.innerHTML=Mn.map(Me=>{let ue=!!m.unlocked[Me.id],at=m.activeRoom===Me.id;return'<button data-room="'+Me.id+'" aria-pressed="'+at+'"'+(ue?"":' class="locked"')+">"+Me.short+(ue?"":" \u{1F512}")+"</button>"}).join("")+(Se?'<button data-collect-tips="1" class="tipBtn">\u6536\u5C0F\u8D39 \xD7'+Se+"</button>":"")}function W(){vo(x,Date.now(),ln());let k=xs(a,m),X=Math.round(x.stamina/100*100);ce("kitchenSummary").textContent="\u4F53\u529B "+x.stamina+"/"+100+(x.kitchen?" \xB7 \u53A8\u623F\u5DF2\u5EFA\u6210":" \xB7 \u5C1A\u672A\u5EFA\u53A8\u623F"),ce("kitchenMoney").innerHTML=rf(a.p,a.s);let ee=yo.map(ue=>'<span class="ingChip">'+ue.icon+" "+ue.name+" <b>\xD7"+(x.bag[ue.id]||0)+"</b></span>").join(""),Se=a0.map(ue=>{let at=3-x.freeUsed,Ne=ue.free?at<=0||x.stamina>=100:a.p<ue.p||x.stamina>=100&&!ue.buff;return'<div class="expCard'+(Ne?"":" ready")+'"><div><strong>'+ue.icon+" "+ue.name+"\uFF08\u4F53\u529B +"+ue.stamina+"\uFF09</strong><small>"+ue.desc+(ue.free?" \xB7 \u4ECA\u65E5\u5269\u4F59 "+Math.max(0,at)+"/"+3:"")+'</small></div><div class="expSide">'+(ue.free?'<span class="goalTag">\u514D\u8D39</span>':'<span class="cost">'+bo(ue.p,0,a)+"</span>")+'<button data-eat="'+ue.id+'" class="coralAction"'+(Ne?" disabled":"")+">"+(ue.free?"\u514D\u8D39\u4EAB\u7528":"\u8D2D\u4E70\u98DF\u7528")+"</button></div></div>"}).join(""),Me="";if(x.kitchen)Me=l0.map(ue=>{let at=c0(x,ue.id),Ne=Object.entries(ue.need).map(([Nt,ht])=>{let un=yo.find(Io=>Io.id===Nt),qn=x.bag[Nt]||0;return'<span class="'+(qn<ht?"lack":"")+'">'+un.icon+un.name+" "+qn+"/"+ht+"</span>"}).join(" \xB7 ");return'<div class="expCard'+(at.ok?" ready":"")+'"><div><strong>'+ue.icon+" "+ue.name+"\uFF08\u4F53\u529B +"+ue.stamina+"\uFF09</strong><small>"+ue.desc+'</small><small class="ingReq">'+Ne+'</small></div><div class="expSide"><button data-cook="'+ue.id+'" class="coralAction"'+(at.ok?"":" disabled")+">"+(at.ok?"\u70F9\u996A\u98DF\u7528":"\u98DF\u6750\u4E0D\u8DB3")+"</button></div></div>"}).join("");else{let ue=nf(x,a,k.total);Me='<div class="expCard'+(ue.ok?" ready":"")+'"><div><strong>\u{1F373} \u4FEE\u5EFA\u300C\u8D1D\u58F3\u53A8\u623F\u300D</strong><small>\u89E3\u9501 4 \u9053\u6D77\u5E95\u98DF\u8C31\u5408\u6210\u5E76\u8D60\u9001 1 \u53F0 3D\u300C\u73CA\u745A\u7076\u53F0\u300D\uFF08\u6446\u5165\u5C4B\u4E2D\u70B9\u51FB\u5373\u53EF\u505A\u83DC\uFF09\xB7 \u9700\u4EBA\u6C14 '+ji.appeal+'</small></div><div class="expSide"><span class="cost">'+bo(ji.p,ji.s,a)+'</span><button data-build-kitchen="1" class="coralAction"'+(ue.ok?"":" disabled")+">"+(ue.ok?"\u7ACB\u5373\u4FEE\u5EFA":k.total<ji.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button></div></div>"}ce("kitchenBody").innerHTML='<div class="expHero"><div style="flex:1"><strong>\u4EBA\u9C7C\u4F53\u529B '+x.stamina+" / "+100+"</strong><small>\u6BCF\u5C40\u7ADE\u901F\u6D88\u8017 "+20+" \u4F53\u529B \xB7 \u6BCF 90 \u79D2\u81EA\u7136\u56DE\u590D 1 \u70B9"+(x.buff?" \xB7 \u5F53\u524D\u7F8E\u98DF\u52A0\u6210\uFF1A"+_o[x.buff]:"")+'</small><div class="goalTrack"><i style="width:'+X+'%"></i></div></div></div><h3>\u6D77\u6D0B\u98DF\u6750\u80CC\u5305\uFF08\u5C0F\u5C9B\u62FE\u8D1D\u4E0E\u7ADE\u901F\u5B8C\u8D5B\u6389\u843D\uFF09</h3><div class="ingBar">'+ee+'</div><h3>\u6D77\u6D0B\u98DF\u94FA\uFF08\u76F4\u63A5\u8865\u5145\u4F53\u529B\uFF09</h3><div class="expList">'+Se+'</div><h3>\u8D1D\u58F3\u53A8\u623F \xB7 \u98DF\u8C31\u5408\u6210</h3><div class="expList">'+Me+"</div>"}function j(){let k=xs(a,m),X=w(),ee=k.activeGuests.filter(Ne=>m.tips[Ne.id]),Se=fc(a,m);ce("expandSummary").textContent="\u4EBA\u6C14 "+k.total+" \xB7 "+X+"\xD7"+X+" \xB7 \u5E38\u5BA2 "+k.activeGuests.length+" \u4F4D",ce("expandMoney").innerHTML=rf(a.p,a.s);let Me=qs.map(Ne=>{let Nt=m.level>=Ne.level,ht=m.level+1===Ne.level,un=ht&&Se.ok;return'<div class="expCard'+(un?" ready":Nt?" owned":"")+'"><div><strong>Lv.'+Ne.level+" \xB7 "+Ne.name+"\uFF08"+Ne.size+"\xD7"+Ne.size+"\uFF09</strong><small>"+Ne.desc+(Ne.appeal?" \xB7 \u9700\u4EBA\u6C14 "+Ne.appeal:"")+'</small></div><div class="expSide">'+(Nt?'<span class="goalTag">\u5DF2\u6269\u5EFA</span>':ht?'<span class="cost">'+bo(Ne.p,Ne.s,a)+'</span><button data-expand="island" class="coralAction"'+(un?"":" disabled")+">"+(un?"\u7ACB\u5373\u6269\u5EFA":k.total<Ne.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button>":'<span class="goalProg">\u9700\u5148\u5B8C\u6210\u524D\u7EA7</span>')+"</div></div>"}).join(""),ue=Mn.map(Ne=>{let Nt=!!m.unlocked[Ne.id],ht=m.activeRoom===Ne.id,un=dc(a,m,Ne.id);return'<div class="expCard'+(un.ok?" ready":ht?" owned":"")+'"><div><strong>'+Ne.name+"</strong><small>"+Ne.desc+(Ne.appeal&&!Nt?" \xB7 \u9700\u4EBA\u6C14 "+Ne.appeal:"")+'</small></div><div class="expSide">'+(Nt?ht?'<span class="goalTag">\u5F53\u524D\u623F\u95F4</span>':'<button data-room="'+Ne.id+'">\u5207\u6362\u8FDB\u5165</button>':'<span class="cost">'+bo(Ne.p,Ne.s,a)+'</span><button data-unlock="'+Ne.id+'" class="coralAction"'+(un.ok?"":" disabled")+">"+(un.ok?"\u89E3\u9501\u623F\u95F4":k.total<Ne.appeal?"\u4EBA\u6C14\u4E0D\u8DB3":"\u4F59\u989D\u4E0D\u8DB3")+"</button>")+"</div></div>"}).join(""),at=Ku.map(Ne=>{let Nt=k.groupCounts[Ne.group]||0;return'<div class="setChip'+(Nt>=Ne.need?" on":"")+'"><b>'+Ne.name+"</b><small>"+Math.min(Nt,Ne.need)+"/"+Ne.need+" \xB7 \u4EBA\u6C14+"+Ne.bonusAppeal+" \xB7 \u5C0F\u8D39+"+Ne.tipPct+"%</small></div>"}).join("");ce("expandBody").innerHTML='<div class="expHero"><div><strong>\u5BB6\u56ED\u4EBA\u6C14 '+k.total+"</strong><small>\u6765\u8BBF\u597D\u53CB\uFF1A"+k.activeGuests.map(Ne=>Ne.name).join("\u3001")+(k.tipBonusPct?" \xB7 \u5957\u88C5\u5C0F\u8D39 +"+k.tipBonusPct+"%":" \xB7 \u6446\u653E\u66F4\u591A\u5BB6\u5177\u53EF\u5438\u5F15\u65B0\u597D\u53CB")+"</small></div>"+(ee.length?'<button data-collect-tips="1" class="coralAction">\u6536\u5168\u90E8\u5C0F\u8D39 ('+ee.length+")</button>":'<span class="goalTag">\u4ECA\u65E5\u5C0F\u8D39\u5DF2\u9886</span>')+'</div><h3>\u6D77\u5C9B\u6269\u5EFA</h3><div class="expList">'+Me+'</div><h3>\u591A\u623F\u95F4\u89E3\u9501</h3><div class="expList">'+ue+'</div><h3>\u4E3B\u9898\u5957\u88C5\u52A0\u6210</h3><div class="setGrid">'+at+"</div>"}function Q(){I.edit=O!=="view";let{action:k,index:X}=I.room,ee=!!k;ce("haven").dataset.mode=ee?"room":O,ce("haven").dataset.activity=k,ce("haven").dataset.roof=String(I.cover),ce("viewNav").hidden=I.edit||ee,ce("roomNav").hidden=!ee;let Se=xs(a,m),Me=Mn.find(at=>at.id===m.activeRoom)||Mn[0];ce("homeTitle").textContent=ee?"\u8D1D\u58F3\u5C0F\u5C4B":Me.short,ce("appealVal").textContent=String(Se.total);let ue=ce("openExpand");if(ue){let at=fc(a,m).ok||Mn.some(Ne=>dc(a,m,Ne.id).ok);ue.dataset.badge=at?"!":""}if(E(Se),ce("exitBay").title=ee?"\u8FD4\u56DE\u5C0F\u5C9B\u5168\u666F":"\u8FD4\u56DE\u4E3B\u83DC\u5355",ce("exitBay").setAttribute("aria-label",ce("exitBay").title),ce("workbench").hidden=!I.edit,ce("toggleRoof").setAttribute("aria-pressed",String(I.cover)),ce("toggleRoof").innerHTML=So("homeicon")+"\u5C4B\u9876",ce("toggleRoof").title=I.cover?"\u9690\u85CF\u5C4B\u9876\uFF0C\u67E5\u770B\u5BA4\u5185":"\u663E\u793A\u5C4B\u9876",ce("toggleRoof").setAttribute("aria-label",ce("toggleRoof").title),ce("daylight").setAttribute("aria-pressed",String(a.night)),ce("daylight").innerHTML=So("moonIcon")+"\u591C\u666F",ce("daylight").title=a.night?"\u5207\u6362\u4E3A\u767D\u663C\u5149\u7167":"\u5207\u6362\u4E3A\u591C\u666F\u5149\u7167",ce("daylight").setAttribute("aria-label",ce("daylight").title),L(),ce("homeSave").textContent=ee?(a.night?"\u661F\u591C":"\u767D\u663C")+" \xB7 "+(k==="swim"?"\u5BA4\u5185\u6F2B\u6E38":Pt[a.plan.items[X].id].name):l?"\u672C\u6B21\u4E34\u65F6\u4FDD\u5B58":"\u81EA\u52A8\u4FDD\u5B58 \xB7 \u672C\u673A",ee){for(let at of["Swim","Sit","Mirror"])ce("room"+at).setAttribute("aria-pressed",String(k===at.toLowerCase()));for(let[at,Ne,Nt,ht]of[["roomSit","sit","\u5750\u4E0B","\u6DFB\u5EA7"],["roomMirror","mirror","\u7167\u955C","\u6DFB\u955C"]]){let un=a.plan.items.some(qn=>pr(qn.id)===Ne);ce(at).querySelector("span").textContent=un?Nt:ht}ce("roomHint").textContent=k==="swim"?"\u70B9\u5730\u677F\u6E38\u52A8 \xB7 \u62D6\u52A8\u73AF\u987E\u56DB\u5468":k==="sit"?"\u70B9\u5730\u677F\u8D77\u8EAB \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u89D2":k==="play"?"\u518D\u70B9\u4E50\u5668\u5207\u6362\u65CB\u5F8B \xB7 \u70B9\u5730\u677F\u8D77\u8EAB":"\u62D6\u52A8\u8C03\u6574\u89D2\u5EA6 \xB7 \u70B9\u6362\u88C5\u8BD5\u7A7F"}ce("undoHome").disabled=!re.length,ce("redoHome").disabled=!le.length,ce("viewHint").textContent=a.found!==15?"\u76F4\u63A5\u70B9\u79CB\u5343/\u6C99\u53D1/\u955C\u5B50/\u7076\u53F0\u4E92\u52A8 \xB7 \u70B9\u53D1\u5149\u73CD\u73E0\u4E0E\u597D\u53CB\u9886\u6536\u76CA":"\u76F4\u63A5\u70B9\u5BB6\u5177\u5373\u53EF\u4E92\u52A8 \xB7 \u5B8C\u8D5B\u540E\u5C0F\u5C9B\u62FE\u8D1D\u4E0E\u597D\u53CB\u5C0F\u8D39\u90FD\u4F1A\u5237\u65B0",ut(),I.rebuild(a,w(),b(),T()),I.syncGuests(Se.activeGuests.map(at=>at.id),m.tips),I.select(z),K(),$e()}function K(){if(O==="view")return;let k=a.plan.items[z],X=O==="build";ce("chooseBuild").setAttribute("aria-pressed",String(X)),ce("chooseStuff").setAttribute("aria-pressed",String(!X)),ce("scrap").setAttribute("aria-pressed",String(F==="erase")),ce("roofs").hidden=!X,ce("roofs").textContent=wa[a.roof]+"\u74E6",ce("roofs").setAttribute("aria-pressed",String(I.cover)),ce("rotateItem").disabled=!(k||Pt[F]||Ri[F]&&!pi.includes(F));let ee=X?Object.keys(Ri):Sa.filter(Me=>a.owned[Me.id]).sort((Me,ue)=>+(A(ue.id)>0)-+(A(Me.id)>0)).map(Me=>Me.id),Se=ce("tray").scrollLeft;if(ce("tray").innerHTML=(X?"":'<button id="bagBook" class="buyMore">'+So("gemIcon")+"\u5BFB\u5B9D\u56FE\u9274</button>")+ee.map(Me=>{let ue=A(Me),at=!X&&!ue,Ne=Ri[Me]||Pt[Me].name,Nt=F===Me||at&&k?.id===Me;return'<button data-tool="'+Me+'" aria-pressed="'+Nt+'"'+(at?' data-placed="true" title="\u5DF2\u5168\u90E8\u6446\u653E\uFF0C\u70B9\u51FB\u5B9A\u4F4D\u573A\u666F\u4E2D\u7684\u5BB6\u5177"':"")+'><img alt="" src="'+I.thumbs[Me]+'"><span>'+Ne+"</span>"+(X?"":"<b>"+(ue?"\xD7"+ue:"\u5DF2\u6446")+"</b>")+"</button>"}).join("")+'<button data-open="shop" class="buyMore">'+So("shopIcon")+"\u53BB\u5546\u57CE</button>",ce("tray").scrollLeft=Se,ce("selection").hidden=!k||J>=0,k){ce("selName").textContent=Pt[k.id].name;let Me=pr(k.id);ce("useItem").hidden=!Me,ce("useItem").textContent={sit:"\u5750\u4E0B",mirror:"\u7167\u955C",dress:"\u6362\u88C5",light:"\u5F00\u5173\u706F",play:"\u6F14\u594F",cook:"\u505A\u83DC",chest:"\u5F00\u7BB1",splash:"\u4E92\u52A8",treasure:"\u9274\u8D4F"}[Me]||""}ce("helpTool").textContent=I.cover?"\u9884\u89C8"+wa[a.roof]+"\u74E6\u5C4B\u9876 \xB7 \u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\uFF0C\u6216\u9009\u5EFA\u6750\u8FD4\u56DE\u642D\u5EFA":F==="erase"?"\u70B9\u9009\u8981\u62C6\u7684\u90E8\u4EF6\uFF0C\u5BB6\u5177\u4F1A\u653E\u56DE\u4ED3\u5E93":J>=0?"\u70B9\u7A7A\u5730\u653E\u4E0B\uFF0C\u6216\u53D6\u6D88\u79FB\u52A8":Ri[F]?Ri[F]+(pi.includes(F)?" \xB7 \u70B9\u51FB\u94FA\u8BBE\uFF0C\u62D6\u52A8\u53EF\u8FDE\u94FA":" \xB7 \u70B9\u5730\u677F\u5B89\u88C5\uFF0C\u65CB\u8F6C\u5207\u6362\u8FB9\u7F18"):F?Pt[F].name+" \xB7 \u70B9\u7A7A\u4F4D\u6446\u653E\uFF0C\u53EF\u65CB\u8F6C":k?"":"\u70B9\u51FB\u5DF2\u6446\u653E\u7684\u5BB6\u5177\u53EF\u79FB\u52A8\u6216\u6536\u8D77",ce("cancelTool").hidden=!F&&z<0&&!I.cover,I.select(z)}function Ie(k){I.room.set("",-1,!0),N(),O=k,I.cover=!1,I.zoom=1,I.pan.set(0,0,0),k==="build"&&(F="ivory"),ce("tray").scrollLeft=0,Q()}function me(k,X=-1){if(r(),k==="treasure"&&X>=0){let ee=Gi[a.plan.items[X].id],Se=I.furniture[X];Se&&I.burst(Se.position,"chest"),t("relic",ee.index),qe({roomUses:1},!0),n("\u300C"+ee.name+"\u300D"+ee.lore);return}if(k==="cook"){let ee=X>=0?I.furniture[X]:null;ee&&I.burst(ee.position,"play"),B("kitchen");return}if(k==="dress")return Pe.roomDress();if(k==="light"){Pe.daylight(),qe({roomUses:1},!0);return}if(k==="chest"&&X>=0){S();let ee=I.furniture[X];if(ee&&I.burst(ee.position,"chest"),qe({roomUses:1},!0),p.opened)n("\u6C89\u8239\u5B9D\u7BB1\u5DF2\u5F00\u542F \xB7 \u5B8C\u8D5B\u6216\u660E\u65E5\u4F1A\u91CD\u65B0\u88C5\u6EE1\u5B9D\u85CF");else{p.opened=!0,p.opens+=1;let Se=p.opens%2===0?1:0,Me=Se?6:8;a.p+=Me,a.s+=Se,P(),y(),Q(),t("chest"),n(Se?"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+Me+" \xB7 \u5F69\u8D1D +1":"\u5F00\u542F\u6C89\u8239\u5B9D\u7BB1\uFF1A\u73CD\u73E0 +"+Me)}return}if(k==="splash"&&X>=0){let ee=a.plan.items[X],Se=I.furniture[X];Se&&I.burst(Se.position,"splash"),t("splash"),qe({roomUses:1},!0),n(ee?.id==="globe"?"\u7ED9\u5C0F\u4E11\u9C7C\u6492\u4E86\u70B9\u73CA\u745A\u9975\uFF0C\u6C34\u6CE1\u5495\u565C\u5192\u8D77":"\u73CD\u73E0\u55B7\u6CC9\u6FC0\u8D77\u95EA\u4EAE\u6C34\u82B1");return}if(k==="swim"){if(X=Kg(a.plan,X<0?void 0:X,w()),X<0)return n("\u8BF7\u5148\u7559\u4E00\u683C\u7A7A\u5730\u677F\uFF0C\u8BA9\u4EBA\u9C7C\u80FD\u6E38\u8FDB\u5C4B\u5185")}else if(k&&X<0){let ee=a.plan.items.map((Me,ue)=>pr(Me.id)===k?ue:-1).filter(Me=>Me>=0);if(k==="sit"&&ee.sort((Me,ue)=>+(a.plan.items[Me].id==="bed"||a.plan.items[Me].id==="canopy")-+(a.plan.items[ue].id==="bed"||a.plan.items[ue].id==="canopy")),!ee.length){let Me=po.find(ue=>pr(ue.id)===k&&A(ue.id));Me?(Ie("items"),Ae(Me.id),n("\u5148\u6446\u597D"+Me.name+"\uFF0C\u518D\u8FDB\u5C4B\u4E92\u52A8")):(Ke=0,Xe=k==="sit"?"chair":"mirror",B("shop"),ce("shopGoods").querySelector('[data-id="'+Xe+'"]')?.scrollIntoView({block:"nearest"}));return}let Se=I.room.action===k?ee.indexOf(I.room.index):-1;X=ee[(Se+1)%ee.length]}if(_e=null,N(),O="view",I.cover=!1,I.room.set(k,X),Q(),(k==="sit"||k==="mirror"||k==="play")&&qe({roomUses:1},!0),k==="play"){let ee=a.plan.items[X],Se=I.furniture[X];Se&&I.burst(Se.position,"play");let Me=ee?.id==="harp"?"harp":"piano";t(Me,Ve++),n(Me==="harp"?"\u62E8\u52A8\u300A\u6708\u7259\u7AD6\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u548C\u5F26":"\u6F14\u594F\u300A\u6F6E\u97F3\u94A2\u7434\u300B\u266A \u518D\u70B9\u53EF\u6362\u65CB\u5F8B")}}function Oe(k){let X=I.room.action?I.room:I;X.zoom=X===I?ct(X.zoom*k,.76,1.95):ct(X.zoom*k,.64,1.8)}function De(k){JSON.stringify(k)!==JSON.stringify(a.plan)&&(re.push(k),re.length>45&&re.shift(),le=[],P(),Q())}function xe(k,X){k.length&&(X.push(a.plan),a.plan=k.pop(),N(),P(),Q())}function Ae(k){let X=I.cover;if(k&&Pt[k]&&!A(k)){let ee=[];if(a.plan.items.forEach((Me,ue)=>{Me.id===k&&ee.push(ue)}),!ee.length){n(Pt[k].name+" \u5DF2\u6446\u653E\u5728\u5176\u4ED6\u623F\u95F4\uFF0C\u5207\u6362\u623F\u95F4\u53EF\u6536\u56DE");return}let Se=ee[(ee.indexOf(z)+1)%ee.length];N(),z=Se,X?(I.cover=!1,Q()):K(),n("\u5DF2\u9009\u4E2D\u573A\u666F\u4E2D\u7684"+Pt[k].name+"\uFF0C\u53EF\u79FB\u52A8\u3001\u65CB\u8F6C\u6216\u6536\u56DE");return}N(),F=k,X?(I.cover=!1,Q()):K()}function Ze(){if(z>=0&&J<0){let k=a.plan.items[z],X=af(a.plan),ee=dr(a,{...k,r:(k.r+1)%4},z,w(),b());if(ee)return n(ee);De(X);return}ce("rotateItem").disabled||(H=(H+1)%4,pe>=0&&I.preview({id:F,r:H,k:pe},J),n((Ri[F]?"\u5B89\u88C5\u8FB9\u7F18 \xB7 ":"\u671D\u5411 \xB7 ")+["\u5317","\u4E1C","\u5357","\u897F"][H]))}function Ge(k){let{object:X,k:ee,spot:Se,guest:Me,guestPos:ue}=k;if(I.room.action){if(X?.type==="items"){let ht=pr(X.id);ht?me(ht,X.index):n(Pt[X.id].name+" \xB7 \u5728\u5168\u666F\u4E2D\u70B9\u51FB\u53EF\u5E03\u7F6E")}else a.plan.tiles[ee]&&me("swim",ee);return}if(O==="view"){if(Me){let ht=Jp(a,m,Me);if(ht)P(),ue&&I.burst(ue,"chest"),t("chest"),Q(),n(ht.guest.name+"\uFF1A"+ht.quote+" \u73CD\u73E0 +"+ht.pearls+(ht.shells?" \xB7 \u5F69\u8D1D +1":""));else{let un=xs(a,m).activeGuests.find(qn=>qn.id===Me);n((un?.name||"\u597D\u53CB")+"\u6B63\u5728\u5C0F\u5C9B\u505A\u5BA2 \xB7 \u5B8C\u8D5B\u6216\u660E\u65E5\u4F1A\u518D\u9001\u5C0F\u8D39")}return}if(Se!==void 0&&Yg(a,Se)){let[ht,un]=fo[Se],qn=k1(x,Se);P(),_(),Q(),n((ht?"\u73CD\u73E0 +"+ht:"\u5F69\u8D1D +"+un)+" \xB7 "+qn.icon+qn.name+" +1"),t("ready")}else if(!I.cover&&X?.type==="items"){let ht=pr(X.id);ht?me(ht,X.index):n(Pt[X.id].name+" \xB7 \u70B9\u4E0B\u65B9\u300C\u5EFA\u9020/\u4ED3\u5E93\u300D\u53EF\u79FB\u52A8\u6216\u6536\u56DE")}return}if(I.cover){I.cover=!1,Q();return}let at=af(a.plan);if(F==="erase"){let ht=X?Du(a,X.type,X.index,w()):Du(a,"tiles",ee,w());if(ht)return n(ht);De(at),t("ui");return}if(!F){z=X?.type==="items"?X.index:-1,K();return}if(ee<0)return n("\u8BF7\u9009\u62E9\u7F51\u683C\u5185\u7684\u5730\u9762");let Ne=a.plan.items[J];if(Ne?.k===ee&&Ne.r===H)return;let Nt=dr(a,{k:ee,id:F,r:H},J,w(),b());if(Nt)return n(Nt);Pt[F]&&(J>=0||!A(F))&&N(),De(at),t("ui")}function Ee(){let k=po.filter(ue=>!Ke||j1[Ke]===ue.group);k.some(ue=>ue.id===Xe)||(Xe=k[0].id);let X=Pt[Xe];ce("shopTabs").innerHTML=j1.map((ue,at)=>'<button data-tab="'+at+'" aria-pressed="'+(Ke===at)+'">'+ue+"</button>").join("");let ee=ce("shopGoods").scrollTop;ce("shopGoods").innerHTML=k.map(ue=>'<button data-id="'+ue.id+'" aria-pressed="'+(ue.id===Xe)+'"><img src="'+I.thumbs[ue.id]+'" alt=""><strong>'+ue.name+'</strong><span class="cost">'+bo(ue.p,ue.s,a)+"</span>"+(a.owned[ue.id]?"<small>\u5DF2\u62E5\u6709 "+a.owned[ue.id]+"</small>":"")+"</button>").join(""),ce("shopGoods").scrollTop=ee,ce("itemPhoto").src=I.thumbs[X.id],ce("itemName").textContent=X.name,ce("itemDesc").textContent=X.w+" \xD7 "+X.h+" \u683C \xB7 "+(X.group==="\u5EAD\u9662"?"\u5BA4\u5185\u5916\u901A\u7528":"\u653E\u5728\u5730\u677F\u4E0A")+" \xB7 \u5E93\u5B58 "+A(X.id);let Se=[];a.p<X.p&&Se.push(X.p-a.p+" \u9897\u73CD\u73E0"),a.s<X.s&&Se.push(X.s-a.s+" \u679A\u5F69\u8D1D");let Me=a.owned[X.id]>=81;ce("purchase").disabled=ce("buyPlace").disabled=!!Se.length||Me,ce("shopBill").innerHTML=Me?"\u4ED3\u5E93\u5DF2\u6EE1":Se.length?"\u8FD8\u5DEE "+Se.join("\u3001"):bo(X.p,X.s),ce("ownedCount").textContent=po.filter(ue=>a.owned[ue.id]).length+" / "+po.length+" \u6B3E"}function ot(){o0(d,{ownedTypes:Object.keys(a.owned).length,treasures:ne()}),v(),Ce();let k=js.filter(ee=>Oa(d,ee)).length;ce("goalsCount").textContent=k+" / "+js.length+" \u5DF2\u8FBE\u6210",ce("goalsMoney").innerHTML=rf(a.p,a.s);let X=ee=>gc(d,ee)?0:d.claimed[ee.id]?2:1;ce("goalsList").innerHTML=[...js].sort((ee,Se)=>X(ee)-X(Se)).map(ee=>{let Se=R1(d,ee),Me=Oa(d,ee),ue=!!d.claimed[ee.id],at=gc(d,ee),Ne=Math.round(Se/ee.target*100);return'<div class="goalCard'+(at?" ready":ue?" claimed":"")+'"><div class="goalInfo"><strong>'+ee.title+"</strong><small>"+ee.desc+'</small><div class="goalTrack"><i style="width:'+Ne+'%"></i></div></div><div class="goalSide"><span class="cost">'+bo(ee.p,ee.s)+"</span>"+(at?'<button data-claim="'+ee.id+'" class="coralAction">\u9886\u53D6</button>':ue?'<span class="goalTag">\u5DF2\u9886\u53D6</span>':'<span class="goalProg">'+Se+" / "+ee.target+"</span>")+"</div></div>"}).join("")}function B(k=""){k!=="restore"&&(be=null),fe=k,ce("homeModal").hidden=!k;for(let X of["shop","kitchen","expand","goals","manual","clean","restore"])ce(X+"Sheet").hidden=X!==k;ce("bayMain").inert=!!k,k==="shop"&&Ee(),k==="kitchen"&&W(),k==="expand"&&j(),k==="goals"&&ot(),k&&ce("closeSheet").focus()}function ve(k){let X=Xe;if(!qg(a,X))return n("\u4F59\u989D\u4E0D\u8DB3\u6216\u5E93\u5B58\u5DF2\u6EE1");P(),ut(),qe({ownedTypes:Object.keys(a.owned).length},!0),t("perfect"),k?(B(),Ie("items"),Ae(X),ce("tray").querySelector('[data-tool="'+X+'"]')?.scrollIntoView({block:"nearest",inline:"center"}),n("\u5DF2\u5151\u6362\uFF0C\u70B9\u51FB\u5730\u9762\u6446\u653E")):(L(),Ee(),K(),n(Pt[X].name+" \u5DF2\u653E\u5165\u4ED3\u5E93"))}let be=null,Pe={exitBay:()=>{if(I.room.action)return me("");Ct(),i()},sail:()=>{Ct(),e()},enterRoom:()=>me("swim"),leaveRoom:()=>me(""),roomSwim:()=>me("swim"),roomSit:()=>me("sit"),roomMirror:()=>me("mirror"),roomDress:()=>{_e=null,s()},useItem:()=>me(pr(a.plan.items[z].id),z),enterBuild:()=>Ie("build"),enterBag:()=>Ie("items"),bagBook:()=>o(),finishBuild:()=>Ie("view"),chooseBuild:()=>Ie("build"),chooseStuff:()=>Ie("items"),lookLeft:()=>{if(I.room.action)return I.room.rotate(I.room.turn-.54);I.angle-=H1/2},lookRight:()=>{if(I.room.action)return I.room.rotate(I.room.turn+.54);I.angle+=H1/2},zoomIn:()=>Oe(1.23),zoomOut:()=>Oe(1/1.23),centerView:()=>{if(I.room.action){I.room.zoom=1,I.room.turn=0;return}I.angle=.58,I.zoom=1,I.pan.set(0,0,0)},snapHome:()=>{if(!$?.width||!$.height)return;t("snap");let k=ce("haven");k.classList.remove("shutter"),k.offsetWidth,k.classList.add("shutter");try{let X=I.snap(Z,$),ee=document.createElement("a");ee.href=X,ee.download="\u9010\u6F6E\u5BB6\u56ED-"+ln()+".png",ee.click(),n("\u5DF2\u4FDD\u5B58\u5BB6\u56ED\u7EAF\u51C0\u5408\u5F71")}catch{n("\u62CD\u7167\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5")}},daylight:()=>{a.night=!a.night,P(),Q()},toggleRoof:()=>{I.cover=!I.cover,I.cover&&I.edit&&N(),Q()},roofs:()=>{a.roof=(a.roof+1)%wa.length,P(),N(),I.cover=!0,Q(),n("\u5DF2\u6362\u4E0A"+wa[a.roof]+"\u74E6\uFF0C\u70B9\u51FB\u53EF\u7EE7\u7EED\u6362\u8272\u6216\u9009\u5EFA\u6750\u7EE7\u7EED\u642D\u5EFA")},undoHome:()=>xe(re,le),redoHome:()=>xe(le,re),scrap:()=>Ae(F==="erase"?"":"erase"),rotateItem:Ze,cancelTool:()=>Ae(""),closeSheet:()=>B(),neverMind:()=>B(),moveItem:()=>{let k=a.plan.items[z];J=z,F=k.id,H=k.r,K()},takeItem:()=>{let k=af(a.plan);Du(a,"items",z,w()),N(),De(k),n("\u5DF2\u6536\u56DE\u4ED3\u5E93")},clearAll:()=>{let k=a.plan;a.plan=mo(),N(),B(),De(k),n("\u5DF2\u817E\u7A7A\u5730\u5757\uFF0C\u53EF\u6309\u64A4\u9500\u6062\u590D")},purchase:()=>ve(!1),buyPlace:()=>ve(!0),backup:()=>{let k=document.createElement("a");k.href=URL.createObjectURL(new Blob([T1(a,m)],{type:"application/json"})),k.download="\u9010\u6F6E\u5BB6\u56ED-"+ln()+".json",k.click(),setTimeout(()=>URL.revokeObjectURL(k.href),5e3)},importPlan:()=>ce("saveFile").click(),applyPlan:()=>{if(!be)return;let k=r0(be,m,Number(ce("restoreSize").value));if(!k)return n("\u5B58\u6863\u4E0E\u5176\u4ED6\u697C\u5C42\u7684\u5BB6\u5177\u5E93\u5B58\u4E0D\u7B26\uFF0C\u5F53\u524D\u5BB6\u56ED\u672A\u6539\u53D8\u3002");try{C(k.state,k.inn)}catch{return n("\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\uFF0C\u672A\u66FF\u6362\u5F53\u524D\u5BB6\u56ED\u3002\u8BF7\u68C0\u67E5\u5269\u4F59\u7A7A\u95F4\u3002")}a=k.state,m=k.inn,re=[],le=[],l=!1,B(),Ie("view"),n("\u5BB6\u56ED\u5B58\u6863\u5DF2\u6062\u590D")}};ce("saveFile").onchange=async k=>{let X=k.target.files[0];if(k.target.value="",!!X)try{if(X.size>w1)throw Error();let ee=JSON.parse(await X.text()),Se=A1(ee),Me=ce("restoreSize");Me.replaceChildren(...Se.map(ht=>new Option(ht+" \xD7 "+ht,String(ht)))),Se.includes(w())&&(Me.value=String(w())),ce("restoreGrid").hidden=Se.length<2;let ue=r0(ee,m,Number(Me.value));if(!ue){if(Se.length)return n("\u5B58\u6863\u4E0E\u5176\u4ED6\u697C\u5C42\u7684\u5BB6\u5177\u5E93\u5B58\u4E0D\u7B26\uFF0C\u5F53\u524D\u5BB6\u56ED\u672A\u6539\u53D8\u3002");throw Error()}let at=Mn.find(ht=>ht.id===ue.inn.activeRoom).short,Ne=Yi(ue.inn),Nt=Ju(ue.state,ue.inn).length;ce("restoreSummary").textContent=Se.length?"\u65E7\u7248\u5355\u5C42\u5B58\u6863\u5C06\u66FF\u6362\u300C"+at+"\u300D\u7684\u5E03\u7F6E\u3001\u5E93\u5B58\u548C\u4F59\u989D\u3002\u4FDD\u7559\u5176\u4ED6\u697C\u5C42\uFF0C\u8F83\u5C0F\u7684\u5E03\u5C40\u4F1A\u5C45\u4E2D\u653E\u7F6E\u3002":"\u5C06\u6062\u590D "+Ne+" \xD7 "+Ne+" \u6D77\u5C9B\u7684\u5168\u90E8 "+Nt+" \u5C42\u3001\u5E93\u5B58\u548C\u4F59\u989D\uFF0C\u8FDB\u5165\u300C"+at+"\u300D\u3002",be=ee,B("restore")}catch{be=null,n("\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u8BF7\u9009\u62E9\u9010\u6F6E\u5BB6\u56ED\u5BFC\u51FA\u7684 JSON \u5B58\u6863")}},ce("haven").addEventListener("click",k=>{let X=k.target.closest("button");if(!X)return;let{tool:ee,id:Se,tab:Me,open:ue,claim:at,room:Ne,expand:Nt,unlock:ht,collectTips:un,eat:qn,cook:Io,buildKitchen:Tf}=X.dataset;if(t("ui"),qn){let R=U1(x,a,qn);R.ok?(P(),_(),ut(),W(),t("chest"),n("\u4EAB\u7528\u4E86"+R.food.icon+R.food.name+"\uFF1A\u4F53\u529B +"+R.food.stamina+(R.food.buff?" \xB7 "+_o[R.food.buff]:""))):n(R.reason)}else if(Tf){let R=xs(a,m);F1(x,a,R.total)?(P(),_(),I.burst({x:0,y:.5,z:0},"chest"),t("goal"),Q(),W(),n("\u300C\u8D1D\u58F3\u53A8\u623F\u300D\u4FEE\u5EFA\u6210\u529F\uFF01\u5DF2\u8D60\u9001 3D \u73CA\u745A\u7076\u53F0\u81F3\u4ED3\u5E93\uFF0C\u89E3\u9501\u5168\u90E8\u98DF\u8C31")):n(nf(x,a,R.total).reason)}else if(Io){let R=O1(x,Io);R.ok?(_(),ut(),W(),I.burst({x:0,y:.5,z:0},"play"),t("goal"),n("\u70F9\u5236\u5E76\u4EAB\u7528\u4E86"+R.recipe.icon+R.recipe.name+"\uFF1A\u4F53\u529B +"+R.recipe.stamina+(R.recipe.buff?" \xB7 "+_o[R.recipe.buff]:""))):n(R.reason)}else if(at){let R=I1(d,a,at);R&&(P(),v(),ut(),ot(),t("goal"),n("\u5DF2\u9886\u53D6\u300C"+R.title+"\u300D\uFF1A\u73CD\u73E0 +"+R.p+" \xB7 \u5F69\u8D1D +"+R.s))}else if(Nt==="island"){let R=g1(a,m);R?(re=[],le=[],P(),I.burst({x:0,y:.4,z:0},"chest"),t("goal"),Q(),j(),n("\u6D77\u5C9B\u6269\u5EFA\u81F3 "+R.size+"\xD7"+R.size+"\uFF08"+R.name+"\uFF09\uFF01")):n(fc(a,m).reason)}else if(ht){let R=x1(a,m,ht);R?($u(a,m,ht),re=[],le=[],P(),B(),t("goal"),Ie("view"),I.burst({x:0,y:.4,z:0},"chest"),n("\u5DF2\u89E3\u9501\u5E76\u8FDB\u5165\u300C"+R.name+"\u300D\uFF0C\u5F00\u59CB\u5E03\u7F6E\u65B0\u7A7A\u95F4\u5427\uFF01")):n(dc(a,m,ht).reason)}else if(Ne){if(!m.unlocked[Ne]){B("expand");return}if($u(a,m,Ne)){re=[],le=[],P(),fe==="expand"&&B(),Ie("view");let R=Mn.find(V=>V.id===Ne);n("\u5DF2\u5207\u6362\u81F3 "+(R?.name||Ne))}}else if(un){let R=xs(a,m),V=0,q=0,Y=0;for(let G of R.activeGuests){let ye=Jp(a,m,G.id);ye&&(V+=ye.pearls,q+=ye.shells,Y++)}Y&&(P(),I.burst({x:0,y:.5,z:0},"chest"),t("chest"),Q(),fe==="expand"&&j(),n("\u6536\u5230 "+Y+" \u4F4D\u597D\u53CB\u7684\u5C0F\u8D39\uFF1A\u73CD\u73E0 +"+V+(q?" \xB7 \u5F69\u8D1D +"+q:"")))}else ee?Ae(ee):Se?(Xe=Se,Ee()):Me!==void 0?(Ke=+Me,ce("shopGoods").scrollTop=0,Ee()):ue?B(ue):Pe[X.id]?.()});let he=ce("lot"),se=k=>I.hit(k.clientX,k.clientY);he.onpointerdown=k=>{if(_e||k.button!==0)return;he.setPointerCapture(k.pointerId);let X=se(k);_e={id:k.pointerId,x:k.clientX,y:k.clientY,angle:I.angle,turn:I.room.turn,pan:I.pan.clone(),start:X,paint:pi.includes(F)&&X.k>=0,prev:af(a.plan),moved:!1}},he.onpointermove=k=>{if(!D)return;if(!_e){F&&F!=="erase"&&(pe=se(k).k,I.preview(pe<0?null:{id:F,k:pe,r:H},J));return}if(k.pointerId!==_e.id)return;let X=k.clientX-_e.x,ee=k.clientY-_e.y;if(!(!_e.moved&&Math.hypot(X,ee)<7)){if(_e.paint){let Se=se(k).k;_e.moved||dr(a,{k:_e.start.k,id:F,r:0},-1,w(),b()),Se>=0&&a.plan.tiles[Se]!==F?(dr(a,{k:Se,id:F,r:0},-1,w(),b()),I.rebuild(a,w(),b(),T())):_e.moved||I.rebuild(a,w(),b(),T())}else if(I.room.action)I.room.rotate(_e.turn-X*.009);else if(I.zoom>1.01){let Se=I.angle,Me=(I.cam.right-I.cam.left)/innerWidth;I.pan.x=ct(_e.pan.x-(G1(Se)*X+W1(Se)*ee)*Me,-4,4),I.pan.z=ct(_e.pan.z+(W1(Se)*X-G1(Se)*ee)*Me,-4,4)}else I.angle=_e.angle-X*.009;_e.moved=!0}},he.onpointerup=k=>{if(!_e||_e.id!==k.pointerId)return;let X=_e;_e=null,X.moved?X.paint&&De(X.prev):Ge(X.start)},he.onpointercancel=()=>{_e?.paint&&(a.plan=_e.prev,Q()),_e=null},he.onpointerleave=()=>{pe=-1,I?.clearGhost()},he.onwheel=k=>{k.preventDefault(),Oe(Math.exp(-k.deltaY*.0015))};function ze(k){k.code==="Escape"?fe?B():I.edit&&I.cover?(I.cover=!1,Q()):F||z>=0?Ae(""):I.edit?Ie("view"):Pe.exitBay():fe||(k.code==="KeyR"&&I.edit&&Ze(),k.code==="KeyZ"&&I.edit&&Pe.undoHome(),k.code==="ArrowLeft"&&Pe.lookLeft(),k.code==="ArrowRight"&&Pe.lookRight())}function it(k){window.history.replaceState(null,"",location.pathname+location.search+k)}function Ct(){if(location.hash==="#haven")try{it("")}catch{}D=!1,_e=null,B()}function St(k,X,ee,Se){if(I||(I=new tf(k)),l||ae(),location.protocol!=="file:"&&location.hash!=="#haven")try{it("#haven")}catch{}tc(a),S(),qe({ownedTypes:Object.keys(a.owned).length},!0),l||P(),l&&n("\u5B58\u6863\u4E0D\u53EF\u7528\uFF0C\u672C\u6B21\u6539\u52A8\u4EC5\u4E34\u65F6\u4FDD\u7559\u3002\u53EF\u5728\u5E2E\u52A9\u4E2D\u5BFC\u51FA\u3002"),I.pets.dress(X,ee,Se),D=!0,_e=null,Ie("view"),Pe.centerView()}function Ni(){return vo(x,Date.now(),ln())&&_(),x}function gi(){if(vo(x,Date.now(),ln()),!D1(x,20))return{ok:!1,stamina:x.stamina};let k=x.buff;return x.buff="",_(),ut(),{ok:!0,buff:k,stamina:x.stamina}}function Cc(k,X,ee,Se,Me=0){let ue=["bay","jellybay","daily","trench","temple"].filter(Nt=>sf(x,Nt)),at=B1(x,k,X,ee,Se);Me>0&&(a.p+=Me,P()),_(),ut();let Ne=["bay","jellybay","daily","trench","temple"].filter(Nt=>!ue.includes(Nt)&&sf(x,Nt));return{...at,newlyUnlocked:Ne,score:x.score}}function Ss(){B("kitchen")}return{enter:St,leave:Ct,treasureCount:ne,treasureStatus:we,giveTreasure:ge,displayTreasure:Te,openKitchenModal:Ss,getLife:Ni,startRaceCheck:gi,finishRaceLoot:Cc,isZoneUnlocked:k=>sf(x,k),zoneRequirement:z1,returnDressed(k,X,ee){I.pets.dress(k,X,ee),$e()},reward:rt,trackGoal:qe,bounds:$e,money:ut,keyboard:ze,frame(k){D&&(Math.floor(Z/10)!==Math.floor((Z+k)/10)&&!_e&&tc(a)&&(P(),Q()),Z+=k,$?.width&&$.height&&I.frame(Z,$,k))}}}var Mt=Math.PI*2;function Ba(i){return typeof i=="number"?[(i>>16)/255,(i>>8&255)/255,(i&255)/255]:i}function Li(i,e,t){return i=Ba(i),e=Ba(e),[bt(i[0],e[0],t),bt(i[1],e[1],t),bt(i[2],e[2],t)]}function wo(i,e){return i=Ba(i),[i[0]*e,i[1]*e,i[2]*e]}function vr(i,e){let t=ct(e)*(i.length-1),n=Math.min(Math.floor(t),i.length-2);return Li(i[n],i[n+1],t-n)}var Ki=(...i)=>new U(...i),Wt=class{constructor(){this.p=[],this.cols=[],this.uv=[],this.tag=[],this.ind=[]}point(e,t,n,s,r,o,a){let l=Ba(s);this.cols.push(l[0],l[1],l[2]),this.p.push(e,t,n),this.uv.push(r,o),this.tag.push(a)}grid(e,t,n,s=0,r=!1){let o=this.p.length/3;for(let a=0;a<=t;a++)for(let l=0;l<=e;l++){let c=l/e,h=a/t,u=n(c,h,l,a);if(this.point(u[0],u[1],u[2],u[3],c,h,s),l<e&&a<t){let f=o+a*(e+1)+l,d=f+e+1;r?this.ind.push(f,d,f+1,f+1,d,d+1):this.ind.push(f,f+1,d,f+1,d+1,d)}}}oval(e,t,n,s,r,o,a,l=0,c=12,h=8){this.grid(c,h,(u,f)=>{let d=u*Mt,m=(f-.5)*Math.PI,x=Math.cos(m);return[e+Math.cos(d)*s*x,t+Math.sin(m)*r,n-Math.sin(d)*o*x,typeof a=="function"?a(u,f):a]},l)}tube(e,t,n,s=0,r=8,o=12,a=1,l){let c=e.map(m=>Ki(...m)),h=new is(c),u=l||Ki(0,1,0),f=h.getPoint(0),d=[];for(let m=0;m<=o;m++){let x=m/o,g=h.getPoint(x),p=h.getPoint(Math.min(1,x+.003)).sub(f).normalize();f=h.getPoint(Math.max(0,x-.003)),Math.abs(u.dot(p))>.999&&(u=Ki(1,0,0));let v=u.clone().cross(p).normalize();u=p.clone().cross(v).normalize();let y=x*(t.length-1),_=Math.floor(y),w=typeof t=="number"?t:bt(t[_],t[Math.min(t.length-1,_+1)],y-_);d.push([g,v.multiplyScalar(w),u.clone().multiplyScalar(w*a)])}this.grid(r,o,(m,x,g,p)=>{let[v,y,_]=d[p],w=Math.cos(Mt*m),T=Math.sin(Mt*m);return[v.x+y.x*w+_.x*T,v.y+y.y*w+_.y*T,v.z+y.z*w+_.z*T,typeof n=="function"?n(m,x):n]},s)}ring(e,t,n,s,r,o,a=0,l=56,c=6,h=Mt,u=0){this.grid(l,c,(f,d)=>{let m=f*h+u,x=s+r*Math.cos(d*Mt);return[e+x*Math.cos(m),t+x*Math.sin(m),n+r*Math.sin(d*Mt),typeof o=="function"?o(f,d):o]},a)}geo(){let e=new Tt;for(let[t,n,s]of[["position",this.p,3],["color",this.cols,3],["uv",this.uv,2],["kind",this.tag,1]])e.setAttribute(t,new nt(n,s));return e.setIndex(this.ind),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function yc(i,e,t={},n={}){return new Kt({vertexShader:i,fragmentShader:e,vertexColors:!0,side:Xt,uniforms:t,...n})}function DS(){let e=new Uint8Array(262144),t=kn(427),n=Array.from({length:64},()=>[t()*.82+.09,t()*.82+.09]);for(let r=0;r<512;r++)for(let o=0;o<512;o++){let a=o*Mt/512,l=r*Mt/512,c=o*8/512+Math.sin(l*4+Math.sin(a*3))*.17+Math.cos(a+l*6)*.064,h=r*8/512+.21*Math.cos(3*a+Math.sin(l*4))+.066*Math.cos(6*a+2*l),u=10,f=10;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++){let g=Math.floor(c)+x,p=Math.floor(h)+m,[v,y]=n[(g+8)%8+(p+8)%8*8],_=(g+v-c)**2+(p+y-h)**2;_<u?(f=u,u=_):_<f&&(f=_)}let d=Math.sqrt(f)-Math.sqrt(u);e[o+512*r]=Math.floor(255*(.7*Math.exp(-20*d)+.3*Math.exp(-5*d)))}let s=new qr(e,512,512,xa);return s.magFilter=Rn,s.minFilter=fi,s.wrapS=s.wrapT=es,s.generateMipmaps=!0,s.needsUpdate=!0,s}var Z1=`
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
`,NS=`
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
}`,US=Z1+`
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
}`;function J1(i){let e={tm:{value:0},tile:{value:DS()},dusk:{value:0},temple:{value:0}},t=yc(NS,US,e),n=new Kt({uniforms:e,depthWrite:!1,side:In,vertexShader:`varying vec3 d;
    void main(){
      d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
    }`,fragmentShader:Z1+`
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
    }`}),s=new ft(new Qr(158,40,24),n);return s.frustumCulled=!1,s.renderOrder=-5,i.add(s),{uniforms:e,mat:t}}function h0(i){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),n=t.createRadialGradient(64,64,0,64,64,64),s=i==="bubble"?[[0,.04],[.64,.09],[.83,.36],[.9,.74],[.94,.08],[1,0]]:[[0,1],[.14,.61],[.38,.25],[.67,.067],[1,0]];for(let[r,o]of s)n.addColorStop(r,"rgba(255,255,255,"+o+")");return t.fillStyle=n,t.fillRect(0,0,128,128),i==="bubble"&&(t.lineWidth=7,t.lineCap="round",t.strokeStyle="white",t.beginPath(),t.arc(64,64,43,3.84,4.6),t.stroke()),new Ns(e)}var Ks=16760131,_s=16773809,FS=11751423,{cos:To,sin:si,PI:br}=Math,za=[-1,1];function Va(i,e,t,n,s,r,o){for(let a=0;a<6;a++){let l=a*br/3,c=l+br/3;for(let h of za)i.grid(1,1,(u,f)=>{let d=s*(1-f*.995),m=u?l:c;return[e+d*To(m),t+h*r*f,n+d*si(m),o[(a+(h===1?1:0))%o.length]]},7)}}function Q1(){let i=new Wt;Va(i,0,0,0,.45,.81,[9713919,16766207,14702847,7552255]),i.ring(0,0,0,.62,.025,16768255,6,28);for(let e of za)Va(i,e*.64,0,0,.083,.17,[_s,Ks]);return i.geo()}function OS(){let i=new Wt;i.ring(0,0,0,2.16,.085,_s,6,64),i.ring(0,0,0,2.34,.14,Ks,7,64),i.ring(0,0,0,2.54,.033,16769423,6,64);for(let e of za){for(let t=0;t<5;t++){let n=t*.47-1.1,s=e*Math.sqrt(5.9-n*n);i.tube([[s,n,0],[s+e*.37,n+.1,.02],[s+e*(.78-t*.04),n+.67,-.06],[s+e*(1.07-t*.075),n+1.42,-.22]],[.08,.25,.2,.004],(r,o)=>vr([16749102,16768378,16777191],o),7,8,9,.6),i.oval(s,n,.17,.115,.115,.115,_s,9)}for(let t=1;t<=5;t++){let n=t*.24,s=2.48+.32*To(n);i.oval(e*s*si(n),s*To(n),0,.087,.087,.087,_s,9,8,5)}i.ring(0,e*2.44,0,.51,.064,Ks,7,28),Va(i,0,e*2.44,.13,.36,.69,[16735725,9451007,16768511])}return i.geo()}function $1(i){let e=new Wt,t=6367086,n=15174695,s=(r,o,a,l=Ks)=>e.tube([r,o],a,l,7,8,1);if(i){e.grid(1,16,(r,o)=>[(r-.5)*1.88,.66*si(o*br),.62+.62*To(o*br),t],7);for(let r of za){e.grid(1,16,(o,a)=>[r*.94,.66*o*si(a*br),.62+.62*o*To(a*br),n],7);for(let o of[.94,.62]){let a=Array.from({length:13},(l,c)=>[r*o,.68*si(c*br/12),.62+.64*To(c*br/12)]);e.tube(a,.083,Ks,7,7,12)}}s([-1,0,1.25],[1,0,1.25],.085,_s)}else{for(let r of za){e.grid(1,1,(o,a)=>[(o-.5)*1.86,-.59+a,r*.62,t],7),e.grid(1,1,(o,a)=>[r*.93,-.59+a,(o-.5)*1.24,t],7);for(let o of[-.56,.38])s([-.98,o,r*.64],[.98,o,r*.64],.09),s([r*.94,o,-.64],[r*.94,o,.64],.09);for(let o of[.94,.62]){s([r*o,-.56,.64],[r*o,.38,.64],.084);for(let a of[-.38,.18])e.oval(r*o,a,.73,.046,.046,.046,_s,6)}}e.oval(0,.3,0,.93,.28,.61,n,7);for(let r=0;r<16;r++)e.oval(.73*To(r*2.4),.43+.16*si(3*r),.45*si(r*2.4),.18,.16,.18,r%3?_s:Ks,9);e.ring(0,.04,.67,.31,.09,Ks,7,24),Va(e,0,.04,.78,.22,.34,[FS,16748518,16640255])}return e.geo()}function kS(){let i=new Wt;for(let e of za){for(let t=0;t<3;t++){let n=e*(2.95+.27*t),s=-1.7+t*.5;Va(i,n,s,0,.21,.69+t*.19,[7879884,16744685,9891071]),i.oval(n,s+.84+t*.19,0,.087,.087,.087,_s,6,8,5)}i.tube([[e*3,-1.6,0],[e*3.4,1.1,0],[e*2.3,2.94,0],[e*.43,3.67,0]],[.08,.045,.07,.008],16767619,6,6,14);for(let t=0;t<7;t++)i.oval(e*(1.65+t*.16),-1.36,-t,.062,.062,.12,16764825,6,6,4)}return i.geo()}function ex(i,e,t,n){let s=g=>new ft(g,e),r=s(OS()),o=new ft(new wi(7,7),new an({map:n,color:Ks,transparent:!0,blending:$n,depthWrite:!1}));r.add(o);let a=s($1(!1)),l=s($1(!0));l.position.set(0,.38,-.62);let c=new zi(new Si({map:t,color:_s,blending:$n,depthWrite:!1,transparent:!0}));c.position.set(0,.63,.4),c.scale.setScalar(4),a.add(l,c);let h=kS(),u=Array.from({length:6},()=>s(h)),f=new Wt;Va(f,0,0,0,.15,.26,[Ks,_s]);let d=f.geo(),m=new Ls(d,e,20);m.frustumCulled=!1;let x=new Ot;return i.add(r,a,m,...u),(g,p,v)=>{let{d:y,branch:_}=g,w=g.course.forks?.[g.nextFork],T=_||w,b=p&&T&&T.entry.d-y<105,A=!!b&&!_;r.visible=A,a.visible=p&&!!_&&_.chest.d-y<90,m.visible=!!b;for(let D of u)D.visible=!1;if(!b)return;let{entry:S,guide:M}=T;if(A)r.position.set(Rt(S.d)+S.x,tn(S.d)+S.y,-S.d),o.material.opacity=(1-jt(50,102,S.d-y))*(.96+.19*si(v*5));else{let D=T.chest,O=g.crystals>=3;a.position.set(Rt(D.d)+D.x,tn(D.d)+D.y-.23+.09*si(v*3),-D.d+.1),a.rotation.y=.26*si(v*2),l.rotation.x=O?-1.22+.03*si(v*4):0,c.material.opacity=O?.84+.13*si(v*5):0;for(let F=0;F<u.length;F++){let H=S.d+13+F*29;if(H<y-6||H>y+80)continue;let[z,J]=M(H),re=u[F];re.position.set(Rt(H)+z,tn(H)+J,-H),re.rotation.z=si(H+v*.7)*.14,re.visible=!0}}let C=0,P=A?S.d-44:S.d+4,I=A?S.d:T.chest.d;for(let D=P;D<I&&D<y+72;D+=4){if(D<y+1)continue;let[O,F]=M(D);x.position.set(Rt(D)+O,tn(D)+F+(A?0:-.76),-D),x.rotation.y=v*2.6,x.scale.setScalar(.9+.27*si(D*.3+v*5)),x.updateMatrix(),m.setMatrixAt(C++,x.matrix)}m.count=C,m.instanceMatrix.needsUpdate=!0}}var mt=Math.sin,Et=Math.cos,Ln=Math.PI;function sx(i,e){return tn(e)-5.88+mt(e*.31+i*.54)*.32+Et(.6*i-e*.18)*.36+Et(i*.19+e*.12)*.41+jt(5,13,Math.abs(i))*(2.85+mt(i*.32+e*.58)*1.12)+jt(18,40,Math.abs(i))*5}function BS(i){let e=new Wt;return e.grid(70,40,(t,n)=>{let s=(t-.5)*64,r=i+n*30,o=jt(4,13,Math.abs(s)+1.56*Et(s*1.3+r*.78)),a=Li(5160139,11725016,.5+.5*mt(s*.52+r*.25));return a=Li(a,1666965,o*.86),[Rt(r)+s,sx(s,r),-r,a]}),e.geo()}function u0(i,e,t,n,s,r,o,a,l=1328234,c=9,h=6){let u=a()*133,f=a()-.5;i.grid(c,h,(d,m,x,g)=>{let p=Mt*d+g%2*.22,v=(m-.5)*Ln,y=Math.pow(Math.max(.001,Et(v)),.49)*(1+.1*mt(3*p+m*6+u)+.058*Et(5*p+g*.66+u)),_=Math.sign(v)*Math.abs(mt(v))**.72+.12*f*Et(p)+.043*Et(p*4+u),w=Li(l,3181983,jt(.6,1,m)*.87);return w=wo(w,(.68+.32*m)*(.91+.09*mt(p*3+u))),[e+s*y*Et(p),t+r*_,n-o*y*mt(p),w]},1)}function f0(i,e,t,n,s,r,o){let a=(e()-.5)*1.1,l=e()*5;for(let c=0;c<7;c++){let h=c*2.41,u=Et(h),f=mt(h),d=r*(.41+.63*e()),m=.16+.4*e();i.grid(2,7,(x,g)=>{let p=(x-.5)*mt(Ln*g**.68)**.72*d*.216,v=g*m*d+mt(g*7+l+c)*d*.08*g+a*g;return[t+u*v+p*f,n+g*d,s+f*v-u*p+.19*Math.abs(p),wo(Li(407129,o,g**.66),x===.5?1.15:.91)]},2)}}function lf(i,e,t,n,s,r,o,a=3){let l=e()*Ln,c=Et(l),h=mt(l);function u(f,d,m,x,g){let p=Math.sin(d)*m,v=Math.cos(d)*m,y=[f[0]+p*c+(e()-.5)*m*.27,f[1]+v,f[2]+h*p+(e()-.5)*m*.48],_=[bt(f[0],y[0],.55)+.1*m,f[1]+v*.44-.01,bt(f[2],y[2],.51)],w=Li(o,16769967,g===0?.52:g===1?.16:0);i.tube([f,_,y],[x*1.05,x*.87,x*(g===0?.33:.76)],(T,b)=>wo(Li(o,w,b),1.03-g*.082),3,5,2),g?(u(y,d*.55+.21+e()*.69,m*(.63+e()*.26),x*.66,g-1),u(y,d*.5-.22-e()*.66,m*(.61+e()*.28),x*.71,g-1),g===2&&u(_,d-.77,m*.8,x*.52,g-1)):i.oval(...y,x*.51,x*.52,x*.51,w,3,5,3)}for(let f=0;f<3;f++)u([t,n,s],(f-1)*.89,r*.45*(e()*.26+.72),r*.037,a)}function d0(i,e,t,n,s,r,o){let a=o()*6;i.grid(17,4,(l,c)=>{let h=l*Mt,u=s*c*(1+.12*mt(a+h*5)+.09*mt(h*4-a)),f=s*(c**3*.16+.05*mt(h*5+a)*c+.075*Et(h*2+a)*c);return[e+u*Et(h),t+f,n-u*mt(h)*.81,Li(wo(r,.55+c*.65),16768688,jt(.8,1,c)*.65)]},3)}function zS(i,e,t,n,s,r){for(let o=0;o<5;o++){let a=o*2.39,l=e+.46*s*Et(a),c=n+.4*s*mt(a),h=(.12+r()*.11)*s,u=(r()*.71+.43)*s,f=[[.48,-.13],[.85,.56],[1.04,1],[.74,.99],[.56,.4]];i.grid(9,4,(d,m,x,g)=>{let[p,v]=f[g];return[l+Et(a)*v*.15*s+h*p*Et(Mt*d),t+u*v,c+mt(a)*v*.14*s-h*p*mt(Mt*d),[10036561,16609868,16759892,16777108,7741779][g]]},3)}}function VS(i){let e=kn(i+817),t=new Wt,n=[16726893,16736334,16738640,16728222,12730355,16068201,16746034,16757795][i%8];u0(t,0,-1.1,0,2.4,1.8,3.13,e,1460344);for(let s=0;s<5;s++){let r=e()*3.2-1.6,o=-2.34+s*1.18,a=e()*.62-.41;u0(t,r,a-.71,o,.75+e(),1.16,.88+e(),e),s%2===0?f0(t,e,r,a+.14,o,1.6+e()*1.83,i%2?2419644:835010):s===1?zS(t,r,a+.29,o,1.15,e):lf(t,e,r,a+.14,o,1.75+e()*1.53,n,2)}lf(t,e,-.3,.4,.49,2.1+e()*2.1,n);for(let s=0;s<8;s++){let r=s%2===0?1:-1;d0(t,r*(.97+e()*.94),-.2+e()*.58,(e()-.5)*4.36,.44+e()*.96,s%3?n:16747845,e)}for(let s=0;s<4;s++)f0(t,e,(s-1.5)*1.39,-.17,2.03,1.54+e()*1.93,s%2?9891169:1952411);return t.geo()}function HS(i){let e=kn(i+8130),t=new Wt;for(let n=0;n<7;n++){let s=(e()-.5)*6.3,r=(e()-.5)*11,o=2.4+e()*5.2;u0(t,s,o*.22-3,r,2.35+e()*2.73,o,3.3+e()*2.36,e,866658),n%2===0&&lf(t,e,s,o*1.22-3,r,2.18,i%2?16728442:11827711,2);for(let a=0;a<3;a++)d0(t,s+(a%2?1:-1)*2.73,o*.42-1.2+a*.66,r+(e()-.5)*3.1,1.12+e()*.62,a%2?15879008:13580156,e)}return t.geo()}function cf(i,e,t,n,s,r){let o=11848124,a=[[0,1.48],[.08,1.41],[.1,1.1],[.14,1.12],[.17,.89],[.83,.86],[.86,1.06],[.87,1.21],[.9,1.14],[.944,1.48],[1,1.48]];i.grid(32,a.length-1,(l,c,h,u)=>{let[f,d]=a[u],m=Mt*l;return(u===4||u===5)&&(d*=h%2?.925:1),[e+r*d*Et(m),t+f*s,n-r*d*mt(m),u===7||u===2?14855512:wo(o,.65+c*.38-h%2*.087)]},1),i.oval(e,t+s,n,r*1.56,.18,r*1.56,o,1)}function tx(i=!1){let e=new Wt,t=kn(770);for(let n of[-1,1]){cf(e,n*9.85,-8,0,11.1,1.27),cf(e,n*12,-8,-.61,9,.75);for(let s=0;s<4;s++)f0(e,t,n*(9.14+t()*1.61),3,0,1.24+t()*1.58,1356179);lf(e,t,n*10.64,2.92,.5,3.23,16732272,2);for(let s=0;s<3;s++)d0(e,n*9.61,1.64-s*.82,1.22,.76+s*.19,15952994,t);e.oval(n*9.85,.39,1.16,.36,1.17,.31,5373941,6,6,4)}for(let n=0;n<21;n++){let s=(n+.024)*Ln/21,r=(n+.976)*Ln/21,o=t(),a=[[0,-.86],[1,-.86],[1,.86],[.86,.96],[.15,.96],[0,.86],[0,-.86]];e.grid(4,6,(l,c,h,u)=>{let f=bt(s,r,l),[d,m]=a[u],x=8.88+d*1.9+o*.06;return[x*Et(f),2.93+x*mt(f)*.78,m,u===2||u===5?15714168:wo(12836825,.85+o*.21)]},1);for(let l of[s,r])e.grid(2,1,(c,h)=>[(8.94+c*1.76)*Et(l),2.93+(8.94+c*1.76)*mt(l)*.78,-.87+1.74*h,5739676],1)}e.oval(0,10.45,1.06,.84,1.18,.31,16762458,7,8,4),e.oval(0,10.45,1.31,.56,.91,.24,6422526,6,8,4);for(let n=0;n<2;n++)e.grid(64,1,(s,r)=>{let o=Ln*s,a=8.85+n*.51;return[a*Et(o),2.92+a*.78*mt(o)+r*.08,1.01,i?16767584:7143416]},6);if(i)for(let n=0;n<3;n++)for(let s=0;s<32;s++)e.grid(1,1,(r,o)=>[(r+s-16)*.57,5.1+(n+o)*.57+.68*Et(Ln*(s+r)/16),.15,(s+n)%2?1192532:16770432],6);return e.geo()}function GS(){let i=new Wt,e=[[2.96,-7,480631],[2.96,-.66,1274250],[2.54,-.39,16430406],[2.41,-.24,16768913],[2.15,.05,878200],[1.77,1.21,1676445],[2.33,1.41,16758871],[2.19,1.66,16768674],[.66,2.27,940401],[.48,2.51,16172921],[0,2.7,16772004]];i.grid(8,e.length-1,(t,n,s,r)=>{let[o,a,l]=e[r],c=Mt*t+Mt/16;return[Et(c)*o,a,-mt(c)*o,l]},7),i.ring(0,5.48,0,2.78,.139,15645290,7),i.ring(0,5.48,.03,2.39,.039,16772507,6);for(let t=0;t<12;t++){let n=t*Mt/12;i.oval(2.77*Et(n),5.48+2.77*mt(n),0,.155,.155,.19,16774331,6,6,4)}i.grid(8,8,(t,n)=>[Math.cos(t*Mt)*Math.sin(n*Ln)**1.6*.89,3.46+n*4.28,-Math.sin(t*Mt)*Math.sin(n*Ln)**1.6*.89,vr([16741698,16760132,16772243,16770706],n)],7),i.grid(6,4,(t,n)=>[Et(t*Mt)*mt(n*Ln)*.47,4.24+n*2.73,.81-mt(t*Mt)*mt(n*Ln)*.31,16580543],6);for(let t of[-1,1])cf(i,3.45*t,-7,-.38,10.77,.65),i.grid(6,4,(n,s)=>[3.45*t+Et(n*Mt)*mt(s*Ln)*.62,3.8+s*2.71,-.38-mt(n*Mt)*mt(s*Ln)*.62,16764509],7);return i.geo()}function nx(i){let e=new Wt,t=i?6541311:15827199;e.grid(42,16,(n,s)=>{let r=Mt*n,o=s*Ln*.55,a=mt(o)*(1+.044*Et(8*r));return[a*Et(r),Et(o)*.88+.071*Et(r*8)*s,a*mt(r),Li(t,16768511,.27+.25*Et(r*14)+.36*jt(.8,1,s))]},5);for(let n=0;n<10;n++){let s=n*.2*Ln,r=1.5+.7*Et(n*3.86);e.grid(4,13,(o,a)=>{let l=.57+.07*mt(7*a);return[Et(s)*l+.11*Et(s+a*7)+(o-.5)*.113*(1-a*a),-.04-r*a,mt(s)*l+.09*mt(s+a*8),Li(16772607,t,a)]},5)}return e.geo()}function ix(i){let e=new Wt,t=i?16755753:5696767;e.oval(0,0,0,.55,.206,.106,(n,s)=>Li(t,16775636,.31+.25*mt(n*18)),4,10,6),e.grid(3,3,(n,s)=>[.42+.42*n-.11*mt(s*Ln),(.035+.59*n)*(s-.5),0,t],4);for(let n of[-1,1])e.oval(-.313,.043,n*.086,.031,.034,.016,1323861,4,6,4),e.grid(3,3,(s,r)=>[.075+.24*s-.11*r,s*.32*r*n,.014,t],4);return e.geo()}function rx(i,e){let t=kn(2129),n=[],s=[],r=[];function o(p,v,y,_,w=1,T=1,b=1,A=0){let S=new ft(p,e);return S.position.set(Rt(v)+y,tn(v)+_,-v),S.scale.set(T*w,b*w,w),S.rotation.y=A,S.visible=!1,i.add(S),n.push([S,v]),S}let a=Array.from({length:8},(p,v)=>VS(v)),l=Array.from({length:5},(p,v)=>HS(v)),c=tx(),h=[nx(0),nx(1)],u=[ix(0),ix(1)],f=new Wt;cf(f,0,-7,0,16,1.18);let d=f.geo();for(let p=-30;p<lp+150;p+=30){o(BS(p),p+15,0,0).position.set(0,0,0);for(let y of[-1,1]){let _=t()*.58+.72,w=o(l[Math.floor(t()*5)],p+10,(23+t()*3)*y,-3,1.39,_,1.1+t()*1.35,t()*.9);o(l[Math.floor(t()*5)],p+23,(33+t()*5)*y,-5,2.23,.79,1+t()*1.77);for(let T=0;T<4;T++){let b=p+7.5*T+t()*2.6,A=y*(10.38+t()*2.26),S=Math.max(-4.7,sx(A,b)-tn(b))+t()*.64;o(a[Math.floor(t()*8)],b,A,S,1+t()*.43,.96,.91+t()*.48,t()*1.4-.7)}if(p>1160||t()<.27){let T=o(d,p+16,y*(11.6+t()*6),-t()*5+.73,1,1,.7+t()*.95);T.rotation.z=(t()-.5)*.34}if(p>520&&p<1210||p>1950&&p<2850||t()<.072)for(let T=0;T<3;T++){let b=p+t()*25,A=(10.74+t()*4.7)*y,S=t()*8+2.1,M=o(h[T%2],b,A,S,.7+t()*1.84);r.push([M,M.position.y,b])}}if(t()<.84){let y=p+19,_=t()>.5?1:-1,w=new Ls(u[t()>.5?1:0],e,14),T=new Ot;for(let b=0;b<w.count;b++)T.position.set(t()*5,t()*3,t()*4),T.scale.setScalar(.41+t()*.51),T.updateMatrix(),w.setMatrixAt(b,T.matrix);w.rotation.y=_>0?0:Ln,w.position.set(Rt(y)+9*_,tn(y)+t()*6+1.4,-y),i.add(w),s.push([w,y,_])}}for(let p=69;p<lp;p+=265)o(c,p,0,0,1,1,1,-Math.atan((Rt(p+2)-Rt(p-2))/4));let m=GS();for(let p of[1219,1389,1598,1765,2240,2520,2860,3120,3360,3540])for(let v of[-1,1]){let y=-Math.atan((Rt(p+4)-Rt(p-4))*.125);o(m,p,v*15.5,0,1.13,1,1.2,y-v*.57)}let x=new ft(tx(!0),e);x.position.set(Rt(Qn),tn(Qn),-Qn),x.visible=!1,i.add(x);let g=Qn;return function(v,y,_=Qn){_!==g&&(g=_,x.position.set(Rt(_),tn(_),-_)),x.visible=_>v-32&&_<v+129;for(let[w,T]of n)w.visible=T>v-32&&T<v+129;for(let[w,T,b]of r)w.visible&&(w.position.y=T+.73*mt(y*1.26+b));for(let[w,T,b]of s)w.visible=T>v-15&&T<v+112,w.visible&&(w.position.x=Rt(T)+(14-(y*2.2+T*.31)%28)*b)}}var Zs=Math.PI,et=Math.sin,gn=Math.cos;function ox(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=e.createRadialGradient(256,256,0,256,256,256);for(let[n,s]of[[0,0],[.36,.035],[.55,.15],[.63,.38],[.66,.85],[.682,.91],[.704,.48],[.76,.18],[.9,.014],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,512,512),new Ns(i)}function WS(i,e,t){let n=new Wt,s=16759864,r=3735538;n.ring(0,0,0,2.11,.072,14417914,6,72),n.ring(0,0,0,2.25,.049,r,6,72);for(let M=0;M<8;M++){let C=M*Mt/8;n.ring(0,0,0,2.31,.07,M%2?3788778:s,7,12,6,.48,C-.24),n.ring(0,0,0,1.98,.021,r,6,12,6,.35,C+.24);let P=gn(C)*2.25,I=et(C)*2.25;n.grid(4,4,(D,O)=>{let F=.23*et(O*Zs)*gn(D*Mt),H=.39*(O*2-1);return[P+H*gn(C)-F*et(C),I+H*et(C)+F*gn(C),.08+.21*et(D*Mt)*et(O*Zs),M%2?r:s]},M%2?6:7)}let a=n.geo();n=new Wt,n.oval(0,0,0,.255,.255,.255,(M,C)=>vr([16745768,16768583,16776878,16777202],C),9,22,14),n.ring(0,0,0,.324,.016,16768868,6,32,5);for(let M=0;M<4;M++){let C=M*Zs/2;n.grid(4,2,(P,I)=>{let D=et(Zs*I)*.046*gn(Mt*P),O=.22+I*.27;return[gn(C)*O-D*et(C),et(C)*O+D*gn(C),0,16774811]},6)}let l=n.geo();n=new Wt,n.oval(0,0,0,.82,.82,.82,5247029,8,24,14),n.ring(0,0,0,.806,.048,16721717,6);for(let M=0;M<27;M++){let C=1-2*(M+.5)/27,P=Math.sqrt(1-C*C),I=M*2.399,D=Ki(P*gn(I),C,P*et(I));n.tube([D.clone().multiplyScalar(.72).toArray(),D.clone().multiplyScalar(1.01).toArray(),D.clone().multiplyScalar(1.38).toArray()],[.204,.137,.009],(O,F)=>vr([9638215,16730186,16759656],F),8,7,4),n.oval(D.x*.812,D.y*.812,D.z*.812,.2,.19,.19,15148360,8,7,4)}let c=n.geo();n=new Wt;for(let M=-4;M<=4;M++){let C=M*.318;n.oval(.33*et(C),-.25+.35*gn(C),0,.187,.188,.115,M%2?16735643:16761551,9,12,8),n.tube([[0,-.31,0],[.155*et(C),-.25+.16*gn(C),0],[.33*et(C),-.25+.35*gn(C),0]],[.046,.094,.139],M%2?16739753:16767206,9,9,6)}n.oval(0,-.283,.08,.136,.118,.118,16775648,9);let h=n.geo();n=new Wt;for(let M=-1;M<=1;M++){let C=M*1.15;n.tube([[-1.35,0,C+.55],[0,.12,C-.55],[1.35,0,C+.55]],[.14,.22,.14],M===0?16770168:4127999,7,10,5)}let u=n.geo();n=new Wt,n.oval(0,.25,0,1.28,.66,1.28,(M,C)=>vr([8146431,16740039,16765428,16777215],C),9,20,12),n.ring(0,-.05,0,1.15,.1,16757740,6,32,5);for(let M=0;M<6;M++){let C=M*Mt/6;n.tube([[gn(C)*.65,-.08,et(C)*.65],[gn(C)*.52,-.78,et(C)*.52],[gn(C)*.72,-1.45,et(C)*.72]],[.1,.07,.02],10221823,6,8,4)}let f=n.geo();n=new Wt,n.ring(0,0,0,1.68,.14,8141549,6,36,6),n.ring(0,0,.15,1.12,.12,12616956,6,28,6),n.ring(0,0,.3,.54,.1,3718648,6,20,5);let d=n.geo(),m=ox(),x=ex(i,e,t,m),g={crystal:[Q1(),t,15495935,3.7],shell:[h,t,16728734,2.77],pearl:[l,t,16760119,2.07],mine:[c,t,16718118,4.4],ring:[a,m,1243886,6.43],pad:[u,t,4127999,5.2],jelly:[f,t,16743136,5.4],vortex:[d,ox(),10181887,5.8]},p={crystal:[],shell:[],pearl:[],mine:[],ring:[],pad:[],jelly:[],vortex:[]},v={crystal:0,shell:0,pearl:0,mine:0,ring:0,pad:0,jelly:0,vortex:0},y=new wi(1,1),_=new Wt;for(let M=0;M<4;M++){let C=M*Mt/4;_.ring(0,0,0,Bu,.038,16765792,6,16,5,1.05,C-.525)}let w=_.geo(),T=new ft(new Dl(.145),new an({color:16777215,depthWrite:!1})),b=new zi(new Si({map:t,opacity:.88,depthWrite:!1,blending:$n}));b.scale.setScalar(.92),T.add(b),i.add(T);let A=e.clone();A.uniforms={...e.uniforms,fade:{value:0}},A.transparent=!0,A.depthWrite=!1,A.fragmentShader=`uniform float fade;
`+e.fragmentShader.replace("vec4(c,1.)","vec4(c,fade)");function S(M){let[C,P,I,D]=g[M],O=new ft(C,e),F={map:P,color:I,depthWrite:!1,transparent:!0,blending:$n},H=M==="ring"||M==="vortex"?new ft(y,new an({...F,side:Xt})):new zi(new Si(F));if(M==="ring"){let J=new ft(w,new an({color:16768882,transparent:!0,depthWrite:!1,side:Xt}));J.position.z=.04,O.add(J)}i.add(O,H),H.scale.set(D,D,1);let z={body:O,halo:H};return p[M].push(z),z}return function(C,P,I,D){let{x:O,y:F,taken:H,course:z,cursor:J}=D,re=D.items;x(D,I,P),T.visible=!1,v.crystal=v.shell=v.pearl=v.mine=v.ring=v.pad=v.jelly=v.vortex=0;let le=J;for(;le>0&&re[le-1].d>C-7.4;)le--;for(let _e=le;I&&_e<re.length;_e++){let fe=re[_e],Ke=fe.d-C;if(Ke>=112)break;let Xe=fe.kind==="ring"&&_e<J;if(fe.skip||_e<J&&!Xe)continue;let $=fe.crystal?"crystal":fe.kind,{body:Z,halo:pe}=p[$][v[$]++]??S($);Z.visible=pe.visible=!0;let Ve=mp(fe,D.time);Z.position.set(Rt(fe.d)+Ve,tn(fe.d)+fe.y,-fe.d),pe.position.copy(Z.position),pe.position.z+=fe.kind==="pearl"?.21:.06;let Ce=(1-jt(37,83,Ke))*jt(-.75,.8,Ke);if(fe.crystal)Z.rotation.y=.74*et(P*2.4),pe.material.opacity=Ce*(1.05+.19*et(P*6));else if(fe.kind==="pearl")Z.position.y=pe.position.y=tn(fe.d)+fe.y+.07*et(P*2.2+fe.d),pe.material.opacity=Ce*(.93+.08*et(P*6+fe.d)),Z.rotation.z=P*.64;else if(fe.kind==="shell")Z.rotation.y=.42*et(P*2.4),Z.rotation.z=.14*et(P*2.9),pe.material.opacity=Ce*(.89+.1*et(P*3));else if(fe.kind==="mine")Z.rotation.set(.4*P,.8*P,-.34*P),pe.material.opacity=Ce*(.71+.18*et(P*4.8));else if(fe.kind==="pad")Z.rotation.set(0,0,0),Z.scale.setScalar(1+.06*et(P*7+fe.d)),pe.material.opacity=Ce*(.78+.2*et(P*8+fe.d));else if(fe.kind==="jelly"){let qe=1+.1*et(P*4.2+fe.d);Z.position.y=pe.position.y=tn(fe.d)+fe.y+.18*et(P*3+fe.d),Z.scale.set(qe,1/Math.sqrt(qe),qe),Z.rotation.set(0,P*.5,0),pe.material.opacity=Ce*(.85+.14*et(P*5))}else if(fe.kind==="vortex")Z.rotation.set(0,0,-P*3.4),pe.rotation.z=P*2.2,pe.material.opacity=Ce*(.84+.15*et(P*6));else{Z.rotation.z=P*.33,Z.material=Xe?A:e;let qe=Z.children[0];qe.visible=!fe.treasure&&(z.timed||fe.trail)&&!Xe&&Ke<60;let ut=H.has(fe)?1:0;if(Xe){let N=ct((.4-Ke)/7.8);A.uniforms.fade.value=(1-N)**2*.82,Z.scale.setScalar(1+N*.4*ut),pe.scale.setScalar(6.43*(1+N*.4*ut)),pe.material.opacity=A.uniforms.fade.value*(1+ut*.63)}else{Z.scale.setScalar(1),pe.scale.setScalar(6.43);let N=Math.hypot(O-fe.x,F-fe.y),ae=Ke<38&&N<Fu,ie=ae&&z.timed&&N<Bu;if(qe.visible&&(qe.material.opacity=(ie?1:.79)*(1-jt(40,60,Ke)),qe.material.color.set(ie?16774573:16758331),Ke<36)){let te=Math.min(1,2.52/Math.max(.01,N));T.visible=!0,T.position.set(Z.position.x+(O-fe.x)*te,Z.position.y+(F-fe.y)*te,-fe.d+.2),b.material.color.set(ie?16764466:6224639),T.rotation.y=P*2.8}pe.material.color.set(fe.treasure?16763214:fe.trail?12674303:ie?16760900:ae?5963474:1243886),pe.material.opacity=Ce*((ae?1.33:.78)+.13*et(P*2.1))}}}for(let _e in p)for(let fe=v[_e];fe<p[_e].length;fe++){let Ke=p[_e][fe];Ke.body.visible=Ke.halo.visible=!1}}}function XS(i,e){let t=1690,n=new Tt,s=[],r=[],o=[],a=kn(323);for(let u=0;u<t;u++)s.push(a()*72-36,a()*31-12,-a()*80),r.push(.42+a()*.58,.74+a()*.26,1),o.push(.03+a()**4*.19);n.setAttribute("position",new nt(s,3)),n.setAttribute("color",new nt(r,3)),n.setAttribute("size",new nt(o,1));let l={time:{value:0},dist:{value:0},px:{value:800},bubble:{value:e},center:{value:Ki(0,0,0)}},c=yc(`attribute float size;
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
    }`,l,{transparent:!0,depthWrite:!1,blending:$n}),h=new Ds(n,c);return h.frustumCulled=!1,i.add(h),(u,f,d)=>{l.time.value=f,l.dist.value=u,l.px.value=d,l.center.value.set(Rt(u),tn(u),-u)}}function qS(i,e,t){let n=kn(2794),s=new Si({map:e,transparent:!0,depthWrite:!1,blending:$n}),r=Array.from({length:155},()=>{let m=new zi(s.clone());return m.visible=!1,i.add(m),m}),o=0,a=0;function l(m,x,g,p,v,y,_,w=!1){let T=r[o++%r.length];T.visible=!0,T.position.set(m,x,g),T.material.color.set(p),T.material.map=w?t:e,T.userData={size:v,life:y,start:y,x:(n()-.5)*_*2,y:(n()-.43)*_*2,z:(n()-.5)*_}}function c(m,x){if(!m)return;let g=m.treasure?16768107:m.crystal?15900415:m.kind==="shell"?16749773:m.kind==="pearl"?16764741:x?16768853:m.kind==="ring"?4128767:16729122;for(let p=0;p<(m.kind==="pearl"?22:36);p++){let v=Mt*p/36,y=m.kind==="ring"?1.86:0;l(Rt(m.d)+m.x+y*gn(v),tn(m.d)+m.y+y*et(v),-m.d,g,.26+n()*.43,.31+n()*.33,4.6)}}let h=[[],[]],u=[];for(let m=0;m<2;m++){let x=new Wt;x.grid(1,20,()=>[0,0,0,16777215]);let g=yc(`varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,`varying vec2 st;uniform vec3 hue;uniform float power;
       void main(){gl_FragColor=vec4(hue,(.19+.64*power)*pow(1.-st.y,1.65)*(1.-.79*st.x));}`,{hue:{value:Ki()},power:{value:0}},{transparent:!0,depthWrite:!1,blending:$n}),p=new ft(x.geo(),g);p.frustumCulled=!1,i.add(p),u.push(p)}let f=-1;function d(m,x,g,p,v,y){if(!y||g.d<f){h=[[],[]];for(let w of r)w.visible=!1}f=g.d;let _=x.position.z;for(let w=0;w<2;w++){let T=u[w],b=w?1:-1,A=h[w];if(T.visible=y&&g.d>2,!y)continue;let S=x.localToWorld(Ki(b*.91,-.1,.34));m>0&&(A.length>0&&A[0].distanceTo(S)<.13?A[0]=S:A.unshift(S),A.length>21&&A.pop());let M=T.geometry.attributes.position;T.material.uniforms.hue.value.fromArray(Ba(g.cww>0?16767066:gs[v].gems)),T.material.uniforms.power.value=p;for(let C=0;C<=20;C++){let P=A[Math.min(C,A.length-1)]||S;M.setXYZ(C*2,P.x,P.y,P.z),M.setXYZ(C*2+1,P.x+b*(.065+p*.18)*(1+C*.073),P.y+.012,P.z+.09)}M.needsUpdate=!0}if(y)for(a+=m*(66+p*101);a>=1;){a--;let w=n()<.5?1:-1,T=x.localToWorld(Ki(w*(.65+n()*.51),-.34+n()*.58,.31+n()*1.29)),b=n()>.55;l(T.x,T.y,T.z,b?13957887:gs[v].gems,(.057+.16*n())*(b?1:1.73),.37+n()*.16,1.14,b)}for(let w of r)if(w.visible){let T=w.userData;if(T.life-=m,T.life<0||w.position.z-_>7.1){w.visible=!1;continue}w.position.x+=T.x*m,w.position.y+=T.y*m,w.position.z+=T.z*m,w.material.opacity=.93*T.life/T.start,w.scale.setScalar(T.size*(1.05-.39*T.life/T.start))}}return{burst:c,draw:d}}var hf=class{constructor(e){this.renderer=new Cu({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=on,this.scene=new or,this.camera=new dn(57,1,.12,200);let{uniforms:t,mat:n}=J1(this.scene);this.u=t;let s=h0(),r=h0("bubble");this.reef=rx(this.scene,n),this.objects=WS(this.scene,n,s),this.motes=XS(this.scene,r),this.fx=qS(this.scene,s,r),this.hero=new Xs,this.echo=new Xs(!0),this.rivals=pp.map(o=>{let a=new Xs,l=ms.find(c=>c.name===o.name)?.look;return a.dress(o.suit,o.top,l),a.mesh.visible=!1,this.scene.add(a.mesh),a}),this.scene.add(this.hero.mesh,this.echo.mesh),this.t=0,this.phase=0,this.spin=0,this.quality=1,this.reset(),this.resize()}resize(){this.w=innerWidth,this.h=innerHeight;let e=Math.min(devicePixelRatio,1.72,Math.sqrt(24e5/(this.w*this.h)))*this.quality;this.renderer.setPixelRatio(e),this.renderer.setSize(this.w,this.h,!1),this.camera.aspect=this.w/this.h,this.ratio=e}reset(){this.bank=0,this.pitch=0,this.pow=0,this.camx=0,this.camy=0}dress(e,t,n){this.skin=e,this.hero.dress(e,t,n),this.echo.dress(e,t,n)}render(e,t,n,s,r){let o=n==="home",a=n==="style"||o,l=n==="count",c=n==="over",h=a?9:e.d,u=a?0:e.x,f=a?0:e.y,d=Rt(h),m=tn(h),x=!a&&!l&&!c,g=this.camera;this.t+=t;let p=this.t,v=D=>1-Math.exp(-t*D);this.pow=bt(this.pow,x?e.cww>0?1.45:e.surge?1:e.jet?.65:0:0,v(5)),this.bank=bt(this.bank,x?ct(e.vx/9,-1,1):0,v(9)),this.pitch=bt(this.pitch,x?ct(e.vy/6,-1.15,1.15):0,v(10)),this.phase+=t*(x?4.43+e.speed*.093:2.17);let y=this.pow,_=this.bank,w=a?0:ct((e.hit-1.12)/.38),T=e.length||1800,b=h/T;if(this.u.tm.value=p,this.u.dusk.value=jt(.24,.36,b)*(1-jt(.61,.7,b)),this.u.temple.value=jt(.6,.76,b),!a&&e.branch){let D=jt(0,32,h-e.branch.entry.d)*jt(0,27,e.branch.chest.d-h);this.u.dusk.value=bt(this.u.dusk.value,.91,D),this.u.temple.value=bt(this.u.temple.value,.32,D)}this.reef(h,p,T),this.objects(h,p,!a,e),this.motes(h,p,this.h*this.ratio);let A=this.hero.mesh;A.position.set(d+u,m+f+.089*et(this.phase-.6),-h),A.rotation.order="YXZ";let S=(Rt(h+5)-Rt(h-5))*.1,M=(tn(h+5)-tn(h-5))*.1;A.rotation.set((this.pitch<0?this.pitch*.48:this.pitch*.34)+M*.32,-S*.58-_*(e.drift?.58:.28),-_*(e.drift?.88:.54)-.06*et(this.phase*.62),"YXZ"),a&&A.rotation.set(-.12,.12+.15*et(p*.51),-.22+.07*et(p*.72),"YXZ"),o&&A.rotation.set(-.335,-.58+.03*et(p*.51),-.12+.046*et(p*.72),"YXZ"),this.hero.pose(p,this.phase,_,y,w);let C=g.aspect,P=C<=1;if(g.clearViewOffset(),o){let D=-.52+.052*et(p*.43),O=3.44,F=(H,z,J)=>A.localToWorld(Ki(H,z,J));g.position.copy(F(O*et(D),1.29,-.98-O*gn(D))),g.fov=P?Math.max(48,2*Math.atan(.34/C)*180/Zs):Math.max(33,2*Math.atan(.426/C)*180/Zs),g.lookAt(F(0,.57,-.98)),g.rotateZ(-.29),g.setViewOffset(this.w,this.h,P?this.w*.065:-this.w*.075,P?this.h*.216:-this.h*.068,this.w,this.h)}else if(a&&this.fitting){this.hero.fit(p),A.rotation.set(0,0,0,"YXZ");let D=this.angle==="closer",O=this.angle==="figure",F=this.fitTurn+(D?-.044:-.214+.033*et(.94*p)),H=O?8.7:4.92,z=(le,_e,fe)=>A.localToWorld(Ki(le,_e,fe)),J=D?P?1.005:.965:O?-1.15:.41,re=D?P?Math.max(2.99,1.09/C):Math.max(1.31,1.73/C):O?P?14.7:7.05:P?Math.max(4.78,2.07/C):Math.max(2.35,2.64/C);g.position.copy(z(H*et(F),J+(D?.11:O?.32:.35),-H*gn(F))),g.fov=360*Math.atan(.5*re/H)/Zs,g.lookAt(z(0,J,0)),g.setViewOffset(this.w,this.h,P?0:-.167*this.w,P?this.h*.224:(O?.032:-.024)*this.h,this.w,this.h)}else if(a){let D=this.spin+.11*et(p*.36);g.position.set(d-5.37*gn(D)+1.78*et(D),m+4.38+.46*et(p*.65),-h+.79+1.78*gn(D)+5.37*et(D)),g.fov=P?Math.max(48,2*Math.atan(.435/C)*180/Zs):Math.max(36,2*Math.atan(.89/C)*180/Zs),g.lookAt(d,m+.23,-h+1.03),g.rotateZ(.325),g.setViewOffset(this.w,this.h,P?0:-this.w*.139,P?this.h*.136:0,this.w,this.h)}else{let D=l?jt(.08,2.94,r):0,O=P?Math.min(3,.9/C):0;this.camx=bt(this.camx,u,v(13)),this.camy=bt(this.camy,f,v(8));let F=w*.13*et(61*p),H=8.94+y*.35+O+D*1.6,z=ct((Rt(h+15)-Rt(h-4))/19,-.5,.5);g.position.set(d-z*H*.76+this.camx*.87+D*3.22+F,m+3.45+this.camy*.72-M*2.4+D*.53+O*.28+w*.099*gn(65*p),-h+H),g.lookAt(d+z*6.35+u*.78,m+.32+this.camy*.8+M*4.5+O*.18,-h-7.16),g.rotateZ(-_*.032+w*.015*et(p*50)),g.fov=56.8+y*9.5+O*2.9+D*2}g.updateProjectionMatrix(),this.fx.draw(t,A,e,y,this.skin,x);for(let D=0;D<this.rivals.length;D++){let O=this.rivals[D],F=e.rivals?.[D],H=!a&&!!F&&F.d>h-12&&F.d<h+105;if(O.mesh.visible=H,H){O.mesh.position.set(Rt(F.d)+F.x,tn(F.d)+F.y+.08*et(p*3+D),-F.d);let z=(Rt(F.d+5)-Rt(F.d-5))*.1,J=ct(F.vx/9,-1,1);O.mesh.rotation.set(0,-z*.58-J*.3,-J*.5,"YXZ"),O.pose(p+D*1.1,this.phase+D*1.3,J,F.boost>0?1:.15,0)}}let I=this.echo.mesh;if(I.visible=!1,s&&x){let D=Vu(s,0,e.time);if(D){let O=D.d-h;if(O>-3.3&&O<70){let F=Math.hypot(O,D.x-u,D.y-f),H=jt(1.18,4.4,F)*(1-jt(37,67,O))*jt(-3.3,0,O);I.visible=H>.01,I.visible&&(I.position.set(Rt(D.d)+D.x,tn(D.d)+D.y,-D.d),I.rotation.y=-(Rt(D.d+5)-Rt(D.d-5))*.072,this.echo.pose(p,this.phase+.4,0,0),this.echo.uniform.opacity.value=H*.61)}}}this.renderer.render(this.scene,g)}};var uf=class{constructor(e){this.on=e,this.beat=0,this.next=0}unlock(){if(this.on)try{if(!this.ac){let e=this.ac=new(window.AudioContext||window.webkitAudioContext);this.main=e.createGain(),this.main.gain.value=.48,this.main.connect(e.destination);let t=e.createDelay(),n=e.createGain();this.verb=t,t.delayTime.value=.292,n.gain.value=.22,t.connect(n),n.connect(t),n.connect(this.main);let s=e.createBuffer(1,e.sampleRate*3,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;let o=e.createBufferSource();o.buffer=s,o.loop=!0,this.low=e.createBiquadFilter(),this.low.type="lowpass",this.low.Q.value=1.33,this.low.frequency.value=310,this.rush=e.createGain(),this.rush.gain.value=0,o.connect(this.low),this.low.connect(this.rush),this.rush.connect(this.main),o.start()}this.ac.state!=="running"&&this.ac.resume().catch(()=>{})}catch{this.on=!1}}toggle(){this.on=!this.on,this.on&&this.unlock(),this.ac&&this.main.gain.setTargetAtTime(this.on?.48:0,this.ac.currentTime,.028)}note(e,t,n,s="sine",r=0,o=0,a=.012){if(!this.on||!this.ac)return;let l=this.ac,c=l.currentTime+r,h=l.createOscillator(),u=l.createGain();h.type=s,h.frequency.value=e,o&&h.frequency.exponentialRampToValueAtTime(o,c+t),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(n,c+a),u.gain.exponentialRampToValueAtTime(1e-4,c+t),h.connect(u),u.connect(this.main),u.connect(this.verb),h.start(c),h.stop(c+t+.02)}event(e,t=0){switch(e){case"ui":this.note(660,.17,.13),this.note(990,.22,.056,"sine",.04);break;case"pearl":{let n=[659,784,880,988,1175,1319][(t-1)%6];this.note(n,.32,.17),this.note(2*n,.18,.036);break}case"tick":this.note(554,.25,.18,"triangle");break;case"go":this.note(1108,.76,.17),this.note(1661,.61,.084);break;case"perfect":case"perfectDrift":this.note(220,.58,.13,"triangle",0,880),[659,988,1319,1568].forEach((n,s)=>this.note(n,.54,.13,"sine",s*.048));break;case"timeout":[494,392,294,220].forEach((n,s)=>this.note(n,.75,.16,"sine",s*.14));break;case"urgent":this.note(440,.14,.1,"triangle",0,330);break;case"ring":case"drift":case"boost":case"shield":{let n=e==="boost";this.note(138,n?1.31:.59,.17,"triangle",0,n?830:392),[440,659,880,n?1320:990].forEach((s,r)=>this.note(s,.39,.077,"sine",r*.058));break}case"hit":this.note(137,.47,.26,"sawtooth",0,38),this.note(68,.62,.31,"sine",.035,32);break;case"empty":this.note(244,.23,.09,"sine",0,160);break;case"ready":this.note(988,.37,.126),this.note(1319,.49,.13,"sine",.097);break;case"finish":[392,493.88,587.3,784,987.77,1174.6,1568].forEach((n,s)=>this.note(n,.96,.17,"sine",s*.119));break;case"piano":{let n=[[523.25,659.25,783.99,1046.5,987.77,783.99],[587.33,739.99,880,1174.66,987.77,880],[440,523.25,659.25,880,783.99,659.25]],s=n[Math.abs(t)%n.length];s.forEach((r,o)=>{this.note(r,.85,.13,"triangle",o*.16,0,.015),this.note(r*2,.45,.035,"sine",o*.16,0,.01)}),this.note(s[0]/2,1.4,.1,"sine",0,0,.04);break}case"harp":{let n=[[392,493.88,587.33,783.99,987.77,1174.66,1567.98],[329.63,440,523.25,659.25,880,1046.5,1318.51],[349.23,440,587.33,698.46,880,1174.66,1396.91]];n[Math.abs(t)%n.length].forEach((s,r)=>this.note(s,.95,.1,"sine",r*.075,0,.008));break}case"splash":[520,690,880,1160].forEach((n,s)=>this.note(n,.24,.095,"sine",s*.055,n*1.24,.008));break;case"branch":case"crystal":case"treasure":case"relic":{let n=e==="relic"?[392,440,493.88,523.25,587.33,659.25,698.46,784,880,987.77][t]:659;(e==="crystal"?[1.5,2]:e==="branch"?[1,1.25,1.5]:[1,1.25,1.5,2,2.5]).forEach((r,o)=>this.note(n*r,.67,.105,"sine",o*.103));break}case"chest":case"goal":[523.25,659.25,783.99,1046.5,1318.51].forEach((n,s)=>this.note(n,.56,.13,"triangle",s*.07));break;case"snap":this.note(1320,.07,.11,"triangle",0,420,.004),this.note(880,.09,.07,"sine",.045,1120,.005);break;case"launch":case"cww":this.note(165,1.35,.22,"sawtooth",0,988,.01),[523.25,659.25,783.99,1046.5,1318.51,1567.98].forEach((n,s)=>this.note(n,.65,.13,"triangle",s*.042));break;case"double":case"pad":this.note(220,.52,.16,"triangle",0,784,.008),[587.33,880,1174.66].forEach((n,s)=>this.note(n,.36,.11,"sine",s*.045));break;case"jump":this.note(280,.48,.17,"sine",0,1180,.008),this.note(560,.38,.09,"triangle",.06,1480,.01);break;case"vortex":this.note(210,.55,.2,"sawtooth",0,72,.015),this.note(140,.6,.18,"sine",.04,58,.02);break;case"overtake":[659.25,880,1318.51].forEach((n,s)=>this.note(n,.32,.11,"triangle",s*.055));break;case"nitroReady":this.note(880,.24,.12,"triangle"),this.note(1318.51,.36,.13,"sine",.07);break}}update(e,t,n){if(!this.ac||!this.on)return;let s=this.ac.currentTime;if(this.rush.gain.setTargetAtTime(e?.089+t*.0024:0,s,.22),this.low.frequency.setTargetAtTime(245+t*t*.85,s,.21),!e||s<this.next)return;this.next=Math.max(this.next,s-.03)+.219;let r=this.beat++,o=Math.floor(r/16)%4,a=r%16,c=[[146.83,220,293.66,329.63,440,587.33],[116.54,174.61,293.66,349.23,440,523.25],[130.81,196,261.63,329.63,392,523.25],[98,146.83,246.94,293.66,392,493.88]][(o+n)%4];a%4===0&&this.note(109,.23,n===1?.06:.14,"sine",0,43),(a===0||a===10)&&(this.note(c[0]/2,2.5,.14,"triangle",0,0,.15),[1,2,3].forEach((u,f)=>this.note(c[u],2.2,.029,"sine",f*.11,0,.29)));let h=[2,-1,3,4,1,-1,3,-1,4,5,-1,3,1,2,4,-1][a];h>0&&this.note(c[h]*(n===1?2:1),.78,.053,"sine",0,0,.027)}};var Ha=i=>document.getElementById(i),ax=[["presets","\u9884\u8BBE","closer"],["face","\u8138\u578B","closer"],["features","\u4E94\u5B98","closer"],["hair","\u53D1\u578B","bust"],["body","\u8EAB\u5F62","figure"],["wear","\u7A7F\u642D","bust"]];function Bn(i,e,t,n){let s=document.createElement(e);return s.className=t,n!=null&&(s.textContent=n),i.append(s),s}var ff=(i,e)=>Object.keys(i).every(t=>i[t]===e[t]);function lx({inspect:i,preview:e}){let t=Ha("lookPanel"),n=Ha("undoLook"),s=Ha("resetLook"),r={},o=[],a,l,c,h=null,u="eyes",f=y=>{a=y;for(let _ in r)r[_].setAttribute("aria-pressed",_===y);Ha("clothing").hidden=y!=="wear",t.hidden=y==="wear",i(ax.find(_=>_[0]===y)[2]),v()};for(let[y,_]of ax){let w=r[y]=Bn(Ha("lookTabs"),"button","",_);w.id="edit-"+y,w.onclick=()=>f(y)}function d(){e(l),n.disabled=o.length===0,s.disabled=ff(l,c)}function m(y,_=null){let w={...l,...y};ff(w,l)||((!_||_!==h)&&(o.push(l),o.length>48&&o.shift()),h=_,l=w,d(),_||v())}n.onclick=()=>{o.length&&(l=o.pop(),d(),v())},s.onclick=()=>m(c);function x(y,_){let w=Bn(t,"div","group-title");Bn(w,"h3","",y),_&&Bn(w,"small","",_)}function g(y,_,w="traitNames",T=0){let b=Bn(t,"div","studioRow "+w);b.style.setProperty("--count",_.length),_.forEach((A,S)=>{let M=S+T,C=Array.isArray(A)?A[0]:A,P=y==="preset"?ff(ms[S].look,l):l[y]===M,I=Bn(b,"button","");if(I.id=y+"-"+M,I.title=C,I.setAttribute("aria-label",C),I.setAttribute("aria-pressed",P),w==="palette"){let D=Bn(I,"i","tone");S?D.style.background=A[1]:I.classList.add("natural")}else{if(w==="cards"||w==="portraits"){let D=Bn(I,"i","headshot");D.style.backgroundPosition=S%3*50+"% "+(S>2?"100%":"0%"),D.setAttribute("aria-hidden","true")}Bn(I,"span","",C)}I.onclick=()=>m(y==="preset"?ms[S].look:{[y]:M})})}function p(...y){let _=Bn(t,"div","scales");for(let w of y){let T=Bn(_,"label","");Bn(T,"span","",Xu[w]);let b=Bn(T,"input","");b.type="range",b.id="adjust-"+w,b.min=-100,b.max=100,b.step=1,b.value=l[w],b.setAttribute("aria-label",Xu[w]);let A=Bn(T,"output","");A.htmlFor=b.id;let S=()=>{A.textContent=(l[w]>0?"+":"")+l[w],b.style.setProperty("--fill",(l[w]+100)/2+"%")};S(),b.oninput=()=>{m({[w]:b.valueAsNumber},b),S()},b.onchange=b.onblur=()=>{h=null}}}function v(){if(h=null,t.replaceChildren(),Ha("lookShelf").scrollTop=0,a==="presets"){let y=ms.find(_=>ff(_.look,l));x("\u9009\u62E9\u9020\u578B",y?"\u5F53\u524D \xB7 "+y.name:"\u5F53\u524D \xB7 \u81EA\u5B9A\u4E49"),g("preset",ms.map(_=>_.name),"cards")}else if(a==="face")x("\u8138\u578B\u8F6E\u5ED3",cc[l.face]),g("face",cc,"portraits"),p("width","chin");else if(a==="features"){let y=Bn(t,"div","featureTabs");for(let[_,w]of[["eyes","\u773C\u775B"],["brows","\u7709\u6BDB"],["lips","\u9F3B\u5507"]]){let T=Bn(y,"button","",w);T.id="tune-"+_,T.setAttribute("aria-pressed",_===u),T.onclick=()=>{u=_,v()}}u==="eyes"?(x("\u773C\u5986\u4E0E\u8679\u819C"),g("eyeStyle",["\u968F\u8138\u578B",...qp]),x("\u77B3\u8272",La[l.irisColor][0]),g("irisColor",La,"palette"),p("eyes","gap","tilt")):u==="brows"?(x("\u7709\u5F62"),g("browStyle",["\u968F\u8138\u578B",...Yp]),p("brows")):(x("\u9F3B\u5B50\u4E0E\u5634\u5507"),p("nose","mouth","smile"))}else a==="hair"?(x("\u53D1\u578B",Wu[l.hair]),g("hair",Wu,"portraits"),x("\u53D1\u8272",Pa[l.hairColor][0]),g("hairColor",Pa,"palette"),p("length")):a==="body"&&(x("\u8EAB\u5F62\u6BD4\u4F8B","\u4EC5\u6539\u53D8\u5916\u89C2"),p("shoulder","waist","tail","fin"))}return{open(y,_,w,T){c=l={...Ws(y),top:_,suit:w},o.length=0,u="eyes",d(),f(T)},get look(){return Ws(l)},get wearing(){return a==="wear"},clothing(y,_){m({top:y,suit:_})}}}var Be=i=>document.getElementById(i),je=(i,e)=>{let t=Be(i);t.textContent!==String(e)&&(t.textContent=e)},p0=matchMedia("(pointer:coarse)").matches,Ar=(i,e)=>{try{return localStorage.setItem("tiderush.1."+i,JSON.stringify(e)),!0}catch{return!1}},Rr=(i,e=null)=>{try{return JSON.parse(localStorage.getItem("tiderush.1."+i))??e}catch{return e}};function Ao(i,e=Qn){let t=Rr(i);return!Number.isFinite(t?.time)||t.time<=0||!Array.isArray(t.samples)||t.samples.length!==1+Math.floor(e/3)||!t.samples.every((n,s)=>Array.isArray(n)&&n.length===3&&n.every(Number.isFinite)&&(s===0?n[0]===0:n[0]>t.samples[s-1][0]))?null:t}var fx=ln(),_f=Qg(fx,!0),Ga={bay:Ca,jellybay:rc,trench:oc,temple:ac,daily:_f,classic:zu,challenge:$g},Wa=[Ca,rc,_f,oc,ac];function YS(){let i=Ao("dailyBestGP",_f.length);return i&&i.day===fx?i:null}var dx={bay:Ao("best_bay",Ca.length),jellybay:Ao("best_jellybay",rc.length),trench:Ao("best_trench",oc.length),temple:Ao("best_temple",ac.length),daily:YS(),classic:Ao("best",Qn),challenge:Ao("timedBest",Qn)},Mr=Rr("farthest",0);(!Number.isInteger(Mr)||Mr<0||Mr>=Qn)&&(Mr=0);var Dn,Eo,Sr=c1(Rr("look")),mi=Rr("suit",0);(!Number.isInteger(mi)||!gs[mi])&&(mi=0);var Di=Rr("top",0);(!Number.isInteger(Di)||!xo[Di])&&(Di=0);var wr=mi,Tr=Di,px="bust",Ro=Rr("echo",!0),rn=new uf(Rr("sound",!0)),Xa=new Set,We="home",_0="live",Mc="home",qa="home",vt=null,cx=!1,bs=0,wc=0,bc=0,pf=0,gf=0,vf=0,bf=0,Ji=null,Ya=!1,Zi=null,mf=0,xf=0,_c=0,oe,m0=0,vs=0;function mx(){let i=oe.course.timed&&!oe.course.daily&&!Dn&&Mr>0;Be("record").style.display=Dn||i?"flex":"none",je("bestKind",i?"\u6700\u8FDC\u8DDD\u79BB":oe.course.daily?"\u4ECA\u65E5\u6700\u4F73":"\u8D5B\u9053\u6700\u4F73"),je("bestLabel",i?Mr+" m":Dn?Gs(Dn.time)+(Dn.grade?" \xB7 "+Dn.grade+"\u7EA7":""):"")}function jS(){if(!Ht)return;let i=Ht.getLife();je("menuStamina",i.stamina+"/"+100),je("menuScore",i.score),je("bookCount",Ht.treasureCount()+"/"+Hi.length);let e=Be("menuBuff");e.hidden=!i.buff,i.buff&&(e.textContent="\u{1F37D} \u7F8E\u98DF\u52A0\u6210\u751F\u6548\u4E2D\uFF1A"+_o[i.buff]);for(let t of Wa){let n=Be(t.id);if(!n)continue;let s=Ht.isZoneUnlocked(t.id);n.classList.toggle("locked",!s);let r=n.querySelector("small");r&&r.dataset.sub&&(r.textContent=s?r.dataset.sub:"\u{1F512} \u9700 "+Ht.zoneRequirement(t.id)+" \u79EF\u5206")}}function Js(i,e=!0){let t=i.timed,n=!!i.daily,s=i.id||(n?"daily":t?"challenge":"bay");oe=new Ou($S,i),Eo=s,Dn=dx[Eo],document.body.dataset.course=n?"daily":t?"challenge":s;for(let o of["bay","jellybay","trench","temple","daily"])Be(o)?.setAttribute("aria-pressed",String(s===o));let r=!Ht||Ht.isZoneUnlocked(s);if(je("route",r?n?"\u4ECA\u65E5 "+i.day.slice(5)+" \xB7 3,000 m \u9650\u65F6\u6392\u4F4D \xB7 \u7B2C1\u540D\u8D60 48 \u73CD\u73E0 6 \u5F69\u8D1D":s==="bay"?"2,400 m \xB7 4 \u4EBA\u7ADE\u901F \xB7 \u4E24\u5904\u91D1\u95E8":i.subtitle||(t?"\u8D77\u6B65 "+cp+" \u79D2 \xB7 \u7A7F\u73AF\u7EED\u65F6":"\u73CA\u745A\u56DE\u5ECA \xB7 1,800 m"):"\u{1F512} \u9700\u8981 "+Ht.zoneRequirement(s)+" \u6F6E\u6C50\u79EF\u5206\u89E3\u9501\uFF08\u5B8C\u8D5B\u5373\u53EF\u7D2F\u79EF\u79EF\u5206\uFF09"),je("rules",n?"\u6BCF\u65E5\u6839\u636E\u65E5\u671F\u751F\u6210\u5168\u65B0 3,000 \u7C73\u7ACB\u4F53\u8D5B\u9053\uFF0C4 \u4EBA\u540C\u573A\u7ADE\u901F\u5E76\u542F\u7528\u5012\u8BA1\u65F6\u7EED\u65F6\u3002\u8D77\u6B65\u6309\u7A7A\u683C\u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF0C\u5C0F\u55B7\u671F\u95F4\u653E\u6C2E\u6C14\u89E6\u53D1 CWW \u8D85\u55B7\u3002":"4 \u4F4D\u4EBA\u9C7C\u540C\u573A\u7ADE\u901F\uFF0C\u5168\u7A0B 2,400\u20133,600 \u7C73\u3002\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u53EF\u98DE\u8DC3\u9AD8\u7A7A\u8FD1\u9053\uFF0C\u53CC\u69FD\u6C2E\u6C14\u914D\u5C0F\u55B7\u89E6\u53D1 CWW \u8D85\u55B7\uFF0C\u51B2\u523A\u53EF\u51FB\u788E\u6D77\u80C6\u4E0E\u6F29\u6DA1\u3002"),mx(),e&&(Ar("track",s),Object.hasOwn(Ga,location.hash.slice(1))))try{history.replaceState(null,"","#"+s)}catch{}}function gx(){let i=location.hash.slice(1);if(Object.hasOwn(Ga,i))return Ga[i];let e=Rr("track");return Object.hasOwn(Ga,e)&&(!Ht||Ht.isZoneUnlocked(e))?Ga[e]:Ca}window.addEventListener("hashchange",()=>{We==="home"&&location.hash==="#haven"?Co():We==="home"&&location.hash==="#studio"?Rc():We==="home"&&Js(gx(),!1)});var Tc=Be("spray"),hn=Tc.getContext("2d");function xx(){clearTimeout(xf),xf=0,Be("warning").hidden=!0}function Ms(i){let e=Be("warning");e.hidden=!1,e.textContent=i,clearTimeout(xf),xf=setTimeout(()=>{e.hidden=!0},We==="haven"?1900:5e3)}var Ht=K1({exit:()=>wn("home"),go:ja,openBook:Mf,closet:Rc,clearWarning:xx,tip:Ms,ui:(i,e)=>rn.event(i,e)}),Er=S1(Ht),KS=M1({courses:Wa,haven:Ht,cost:20,sound:()=>{rn.unlock(),rn.event("ui")},display(i){We!=="haven"&&Co(),We==="haven"&&Ht.displayTreasure(i)},launch(i){We==="haven"&&Ht.leave(),Js(i),wn("home"),ja()}});function Mf(){Ac()&&(KS(oe.course,vt.renderer),We==="over"&&vt.render(oe,0,"over",null,0))}function Co(i=""){if(Ac()){wn("haven");try{Ht.enter(vt,mi,Di,Sr),i==="kitchen"&&Ht.openKitchenModal(),i==="treasure"&&Mf()}catch(e){console.error(e),wn("home"),Ms("\u65E0\u6CD5\u6253\u5F00\u5BB6\u56ED\uFF0C\u8BF7\u5237\u65B0\u518D\u8BD5\u3002")}}}var v0=!1;Be("homeEntry").disabled=Be("start").disabled=Be("closet").disabled=!0;m1(i=>je("loadLabel",i>=100?"\u51C6\u5907\u4E2D\u2026":"\u52A0\u8F7D "+i+"%")).then(()=>{je("loadLabel","\u5F00\u59CB\u7ADE\u901F"),v0=!0,Be("menuBook").disabled=!1,Be("homeEntry").disabled=Be("start").disabled=Be("closet").disabled=!1,Ac()&&location.hash==="#haven"?Co():location.hash==="#studio"&&Rc()}).catch(i=>{console.error(i),Ms("\u672A\u80FD\u52A0\u8F7D\u4EBA\u9C7C\u6A21\u578B\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u3002"),je("loadLabel","\u91CD\u65B0\u52A0\u8F7D"),Be("start").disabled=!1});function Ac(){if(!v0)return!1;if(vt)return!0;if(!cx)try{let i=Be("ocean");return vt=new hf(i),vt.dress(mi,Di,Sr),vt.render(oe,0,"home",null,0),i.addEventListener("webglcontextlost",e=>{e.preventDefault(),Ec(),Ms("\u56FE\u5F62\u6E32\u67D3\u4E2D\u65AD\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6E38\u620F\u3002")}),!0}catch(i){console.error(i),cx=!0,vt=null}return Ms("\u9700\u8981 WebGL 2\u3002\u8BF7\u7528\u5F00\u542F\u786C\u4EF6\u52A0\u901F\u7684 Chrome \u6216 Safari \u6253\u5F00\u3002"),!1}function yx(){Ht.bounds(),Tc.width=innerWidth,Tc.height=innerHeight,vt&&(vt.resize(),(We==="pause"||We==="help"&&qa==="pause"||We==="over")&&vt.render(oe,0,We==="over"?We:_0,null,bs))}function _x(){Xa.clear(),vf=bf=0,Zi=Ji=null,Ya=!1,Be("stick").style.display="none",Be("slideBtn").style.background=""}function wn(i){let e=We==="count"&&i==="live";We!==i&&xx(),We=i,document.body.dataset.view=i,mf=0,document.body.dataset.under=i==="help"?qa:"",document.activeElement?.blur(),e||_x(),i!=="live"&&i!=="home"&&hn.clearRect(0,0,Tc.width,Tc.height),Be("flash").style.opacity=0,i==="home"&&(mx(),Ht.money(),jS()),i==="over"&&vx(),(i==="pause"||i==="help")&&rn.update(!1,0,0)}function vx(){je("echo",Ro?"\u6700\u4F73\u5E7B\u5F71\u3000\u5F00":"\u6700\u4F73\u5E7B\u5F71\u3000\u5173"),Be("echo").setAttribute("aria-pressed",String(Ro))}function Dt(i,e,t=!0){Be(i).addEventListener("click",()=>{t&&(rn.unlock(),rn.event("ui")),e()})}function ja(){if(!Ac())return;let i=oe.course.id;if(i&&!Ht.isZoneUnlocked(i)){Ms("\u8BE5\u6D77\u57DF\u9700 "+Ht.zoneRequirement(i)+" \u6F6E\u6C50\u79EF\u5206\u89E3\u9501\uFF0C\u5148\u6311\u6218\u5DF2\u5F00\u653E\u6D77\u57DF\u79EF\u7D2F\u79EF\u5206\u5427\uFF01");return}let e=Ht.startRaceCheck();if(!e.ok){Co("kitchen"),Ms("\u4F53\u529B\u4E0D\u8DB3\uFF08\u9700\u8981 "+20+" \u4F53\u529B\uFF09\xB7 \u53EF\u9886\u514D\u8D39\u996D\u56E2\u6216\u505A\u83DC\u6062\u590D\u4F53\u529B");return}oe.reset(),Er.reset(),e.buff&&oe.applyBuff(e.buff),m0=vs=0,vt.reset(),vt.phase=0,vt.dress(mi,Di,Sr),bs=3,pf=0,gf=0,wn("count"),wc=performance.now(),je("bonus",""),je("delta",""),Be("bonus").className="",y0(),b0()}function Ec(){We!=="live"&&We!=="count"||(_0=We,je("pauseInfo",ku[oe.section]+" \xB7 "+Math.floor(oe.d)+" m \xB7 "+(oe.course.timed?"\u5269\u4F59 "+oe.remaining.toFixed(1)+" \u79D2":Gs(oe.time))),Er.pause(oe),wn("pause"))}function g0(){wn(_0),wc=performance.now(),We==="live"?(je("countdown",""),je("bonus",""),Be("bonus").className="",Be("countdown").className=""):(gf=-1,b0())}function ZS(i){wr=i.suit,Tr=i.top,vt.dress(wr,Tr,i);for(let[e,t]of[["skins",wr],["tops",Tr]])for(let[n,s]of[...Be(e).children].entries())s.setAttribute("aria-pressed",String(n===t));je("pieceInfo",xo[Tr].desc),je("finInfo",gs[wr].desc)}var Sf=lx({inspect:wf,preview:ZS}),Sc=["closer","bust","figure","whole"];function wf(i){px=i,vt.fitting=i!=="whole",vt.angle=i;for(let e of Sc)Be(e).setAttribute("aria-pressed",String(e===i))}for(let i of Sc)Dt(i,()=>wf(i));function x0(i,e){i?Tr=(e+xo.length)%xo.length:wr=(e+gs.length)%gs.length,Sf.clothing(Tr,wr),wf(i?"bust":"whole")}function bx(i,e,t){i.forEach((n,s)=>{let r=document.createElement("button");r.className="outfit",r.id=(t?"top":"suit")+s,r.style.setProperty("--light",n.light),r.innerHTML='<span class="sample" aria-hidden="true"></span><strong>'+n.name+'</strong><i><svg><use href="#check"/></svg></i>',Be(e).append(r),Dt(r.id,()=>x0(t,s))})}bx(xo,"tops",!0);bx(gs,"skins",!1);function Rc(){Ac()&&(Mc=We,wn("style"),vt.spin=vt.fitTurn=0,vt.reset(),Sf.open(Sr,Di,mi,Mc==="home"?"presets":"wear"))}function yf(i){let e=!1;if(i){mi=wr,Di=Tr,Sr=Sf.look;let t=Ar("top",Di),n=Ar("suit",mi);e=!Ar("look",{...Sr,version:2})||!t||!n}vt.dress(mi,Di,Sr),wn(Mc),i&&Ht.trackGoal({looksSaved:1}),Mc==="haven"&&Ht.returnDressed(mi,Di,Sr),e&&Ms("\u5DF2\u7A7F\u6234\u3002\u5F53\u524D\u6D4F\u89C8\u5668\u65E0\u6CD5\u4FDD\u5B58\u642D\u914D\uFF0C\u5173\u95ED\u9875\u9762\u540E\u4F1A\u91CD\u7F6E\u3002"),Mc==="over"&&vt.render(oe,0,"over",null,0)}function Mx(){qa=We,wn("help")}function Sx(){let i=Be("volume");i.querySelector("use").setAttribute("href",rn.on?"#soundOn":"#soundOff"),i.title=rn.on?"\u5173\u95ED\u58F0\u97F3":"\u5F00\u542F\u58F0\u97F3",i.setAttribute("aria-label",i.title)}function wx(){rn.toggle(),Ar("sound",rn.on),Sx(),rn.event("ui")}async function JS(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ms("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u5168\u5C4F\uFF0C\u53EF\u4F7F\u7528\u7A97\u53E3\u6A21\u5F0F\u3002")}}document.fullscreenEnabled||(Be("full").style.display="none");document.addEventListener("fullscreenchange",()=>{let i=!!document.fullscreenElement,e=Be("full");e.querySelector("use").setAttribute("href",i?"#compress":"#expand"),e.title=i?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F",e.setAttribute("aria-label",e.title)});Dt("homeEntry",Co);Dt("menuBook",Mf);Dt("findResult",Mf);var Tx=()=>Co(oe.discoveries.length?"treasure":"");Dt("pauseBay",Tx);Dt("bringHome",Tx);Dt("volume",wx,!1);Dt("full",JS,!1);Dt("menuEat",()=>Co("kitchen"));Dt("bay",()=>Js(Ca));Dt("jellybay",()=>Js(rc));Dt("trench",()=>Js(oc));Dt("temple",()=>Js(ac));Dt("daily",()=>Js(_f));Dt("start",()=>v0?ja():location.reload());Dt("pause",Ec);Dt("resume",g0);Dt("redo",ja);Dt("retry",ja);Dt("quit",()=>wn("home"));Dt("returnHome",()=>wn("home"));Dt("guide",Mx);Dt("helpPause",Mx);Dt("ok",()=>wn(qa));Dt("closet",Rc);Dt("change",Rc);Dt("backStyle",()=>yf(!1));Dt("choose",()=>yf(!0));Dt("echo",()=>{Ro=!Ro,Ar("echo",Ro),vx()});function Ax(){if(We==="count"&&bs<=.45){rn.unlock(),oe.launch();return}We==="live"&&(rn.unlock(),oe.time<=.48&&!oe.launched?oe.launch():oe.boost())}Be("charge").addEventListener("pointerdown",i=>{i.button===0&&Ax()});Be("charge").addEventListener("click",i=>{i.detail===0&&Ax()});function Sn(i,e="#fff5b0"){let t=Be("bonus");t.className="",t.offsetWidth,t.style.color=e,t.textContent=i,t.className="pop"}function hx(){let{timed:i,daily:e,gates:t,pearls:n,name:s,stars:r}=oe.course,o=oe.length,a=Math.floor(oe.d),l=e?"\u6BCF\u65E5\u6D77\u6F6E "+oe.course.day.slice(5):s||(i?"\u9650\u65F6\u6311\u6218":"\u7ECF\u5178\u8BA1\u65F6");je("raceTitle",l+" \xB7 "+o.toLocaleString()+" m");let c=oe.rivals.length?oe.rank:0,h=oe.expired?[0,0]:tp(i,e,c,r||2);h[0]+=Er.gains.p,h[1]+=Er.gains.s,Er.recap(oe);let u=e1(oe);je("loot","\u73CD\u73E0 +"+(oe.count+h[0])+"\u3000\u5F69\u8D1D +"+(oe.shells+h[1])),je("sumPearl",oe.count+"/"+n),je("sumRings",oe.rings+"/"+t.length),je("sumCww",oe.cwwCount+"\u6B21"),je("sumHits",oe.hits);let f=Be("podiumBadge");f.hidden=!c,c&&(f.innerHTML='<span class="pRank">\u7B2C '+oe.rank+' \u540D</span><span class="pGrade g'+u+'">'+u+" \u7EA7\u8BC4\u4EF7</span>");let d=Be("standings");if(d.hidden=!c,c){let g=[{name:"\u4F60",d:oe.d,time:oe.time,done:!oe.expired,me:!0},...oe.rivals.map(p=>({name:p.name,d:p.d,time:p.done?p.finishTime:oe.time+(o-p.d)/Math.max(15,p.speed),done:p.done,me:!1}))].sort((p,v)=>v.d!==p.d?v.d-p.d:p.time-v.time);d.innerHTML=g.map((p,v)=>'<div class="stRow'+(p.me?" me":"")+'"><b>#'+(v+1)+"</b><span>"+p.name+"</span><em>"+(p.done||p.d>=o-1?Gs(p.time):Math.floor(p.d)+" m")+"</em></div>").join("")}let m=!1,x=[];if(oe.expired){let g=!e&&a>Mr&&!Dn;g&&(Mr=a,m=!Ar("farthest",a)),je("complete","\u65F6\u95F4\u5230"),g&&je("raceTitle",l+" \xB7 \u65B0\u7684\u6700\u8FDC\u8DDD\u79BB"),je("total",a+" m"),je("improve","\u8DDD\u7EC8\u70B9\u8FD8\u5DEE "+(o-a)+" \u7C73 \xB7 \u7528\u65F6 "+Gs(oe.time)),je("recap",oe.rings<a/90?"\u8DDF\u7D27\u73CD\u73E0\uFF0C\u5148\u7784\u51C6\u5916\u73AF\u7EED\u65F6":oe.cwwCount===0?"\u7529\u5C3E\u6216\u538B\u8FC7\u52A0\u901F\u5E26\u540E\u7ACB\u523B\u6309 Space \u89E6\u53D1 CWW \u8D85\u55B7\uFF01":"\u6EE1\u6C2E\u6C14\u65F6\u51B2\u523A\uFF0C\u53EF\u649E\u788E\u6D77\u80C6\u4E0E\u6697\u6D41\u6F29\u6DA1")}else{let g=Dn,p=!g||oe.time<g.time,v=!0,y=Eo==="daily"?"dailyBestGP":Eo==="classic"?"best":Eo==="challenge"?"timedBest":"best_"+Eo;p&&(Dn=dx[Eo]=e?{day:oe.course.day,time:oe.time,samples:oe.samples,grade:u}:{time:oe.time,samples:oe.samples,grade:u},v=Ar(y,Dn)),x=Ht.trackGoal({finishes:1,dailyFinishes:e?1:0,bestPerfect:oe.perfect,cleanFinishes:oe.hits===0?1:0,bestPerfectDrifts:oe.perfectDrifts},!0),je("complete",c===1?"\u593A\u51A0\u51B2\u7EBF\uFF01":p?g?e?"\u5237\u65B0\u4ECA\u65E5\u6700\u4F73":"\u5237\u65B0\u8D5B\u9053\u7EAA\u5F55":"\u9996\u6B21\u5B8C\u8D5B":"\u62B5\u8FBE\u7EC8\u70B9"),je("total",Gs(oe.time)),je("improve",v?g?p?"\u6BD4\u4E0A\u6B21\u7EAA\u5F55\u5FEB "+(g.time-oe.time).toFixed(2)+" \u79D2":(e?"\u4ECA\u65E5\u6700\u4F73\u3000":"\u8D5B\u9053\u6700\u4F73\u3000")+Gs(Dn.time)+"\u3000+"+(oe.time-Dn.time).toFixed(2)+" \u79D2":"\u5DF2\u8BB0\u5F55\u8D5B\u9053\u6700\u4F73\u5E7B\u5F71\uFF0C\u4E0B\u6B21\u53EF\u6311\u6218\u81EA\u5DF1":"\u672C\u6B21\u8BB0\u5F55\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559");let _=oe.pearlMult>1?Math.round(oe.count*(oe.pearlMult-1)):0,w=Ht.finishRaceLoot(r||2,oe.rank,u,oe.cwwCount,_),T=Object.entries(w.loot).map(([A,S])=>(yo.find(M=>M.id===A)?.icon||"")+"\xD7"+S).join(" "),b=w.newlyUnlocked.map(A=>Ga[A]?.name||A);je("loot","\u73CD\u73E0 +"+(oe.count+h[0]+_)+" \xB7 \u5F69\u8D1D +"+(oe.shells+h[1])+" \xB7 \u79EF\u5206 +"+w.pts),je("recap",b.length?"\u{1F389} \u89E3\u9501\u65B0\u6D77\u57DF\u300C"+b.join("\u3001")+"\u300D! \u6389\u843D\u98DF\u6750\uFF1A"+T:x.length?"\u8FBE\u6210\u76EE\u6807\u300C"+x[0].title+"\u300D\xB7 \u98DF\u6750 "+T:"\u83B7\u5F97\u98DF\u6750\uFF1A"+T+" \xB7 \u5B8C\u7F8E\u7A7F\u73AF "+oe.perfect)}Be("echo").hidden=!Dn,wn("over"),x.length&&rn.event("goal"),m&&Ms("\u6700\u8FDC\u8DDD\u79BB\u4EC5\u5728\u5F53\u524D\u9875\u9762\u4FDD\u7559")}function $S(i,e){let t=oe.course.timed,n=oe.rivals.length?oe.rank:0;switch(rn.event(i==="drift"&&oe.gold?"perfectDrift":i,oe.combo),Ht.reward(i,t,!!oe.course.daily,n,oe.course.stars||2),e&&i!=="treasure"&&vt.fx.burst(e,i==="perfect"||i==="cww"||i==="jump"),i){case"treasure":Er.resolve(oe,e.treasure);break;case"chestMiss":Er.resolve(oe,null);break;case"shell":rn.event("ready"),Sn("\u5F69\u8D1D +1\u3000\u5DF2\u5B58\u5165\u5BB6\u56ED","#ffcada");break;case"hit":Sn("\u649E\u5230\u6D77\u80C6\u3000\u51CF\u901F","#ffb8ac");break;case"vortex":Sn("\u5377\u5165\u6697\u6D41\u6F29\u6DA1\u3000\u6309\u6C2E\u6C14\u53EF\u51B2\u7834","#d5b3ff");break;case"shield":Sn("\u6C2E\u6C14\u7834\u969C\uFF01","#ffe680");break;case"miss":Sn("\u9519\u8FC7\u5149\u73AF","#ffc0ad");break;case"pad":Sn("\u6D0B\u6D41\u52A0\u901F\u5E26\uFF01","#7ef7ff"),vs=oe.time+.5;break;case"jump":Sn("\u6C34\u6BCD\u5F39\u8DF3 \xB7 \u9AD8\u7A7A\u8FD1\u9053\uFF01","#ffb8f2"),vs=oe.time+.7;break;case"launch":Sn("\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01","#ffe97d"),vs=oe.time+.8;break;case"cww":Sn("CWW \u6F6E\u6C50\u8D85\u55B7\uFF01","#fff08a"),vs=oe.time+.9;break;case"double":Sn("\u53CC\u55B7\u52A0\u901F\uFF01","#8effea"),vs=oe.time+.6;break;case"overtake":oe.time>=vs&&Sn("\u8D85\u8F66\uFF01\u5347\u81F3\u7B2C "+oe.rank+" \u540D","#9effd8");break;case"nitroReady":oe.time>=vs&&Sn("\u6C2E\u6C14\u5165\u69FD \xD7"+oe.nitros,"#9efbff");break;case"perfect":case"ring":{let s=i==="perfect",r=s?up:hp,o=s?"\u5B8C\u7F8E\u7A7F\u73AF":oe.chain>1?"\u8FDE\u7EED\u7A7F\u73AF":"\u7A7F\u73AF\u52A0\u901F";Sn(o+(oe.chain>1?" \xD7"+oe.chain:"")+(t?"\u3000+"+r+" \u79D2":""),s?"#ffe57b":"#a2fff5"),vs=oe.time+.7;break}case"timeout":hx();break;case"drift":oe.gold?Sn("\u5B8C\u7F8E\u5C0F\u55B7 \xB7 \u6309 Space \u63A5\u53CC\u55B7/CWW","#ffe57b"):Sn("\u7529\u5C3E\u5C0F\u55B7","#a8fcff");break;case"ready":oe.time>=vs&&Sn(p0?"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u70B9\u51FB\u51B2\u523A":"\u6C2E\u6C14\u5DF2\u6EE1\u3000\u6309\u7A7A\u683C\u51B2\u523A");break;case"empty":Sn("\u7529\u5C3E\u6216\u7A7F\u73AF\u79EF\u6512\u6C2E\u6C14","#baf6ff");break;case"boost":Sn("\u6F6E\u6C50\u6C2E\u6C14\uFF01","#9efcff");break;case"section":Sn("0"+(oe.section+1)+"\u3000"+ku[oe.section]);break;case"finish":hx();break}}function b0(){let i=Math.ceil(Math.max(bs,0));if(gf===i)return;gf=i,rn.event(i?"tick":"go");let e=Be("countdown");e.className="",e.offsetHeight,e.textContent=i||"GO!",e.className="beat"}function y0(){Er.hud(oe);let i=oe,e=i.length,t=i.d/e,n=Math.floor(i.energy),s=!!i.course.gp;je("index","0"+(1+i.section)),je("area",ku[i.section]);let r=Be("rankBadge");r.hidden=!i.rivals.length,i.rivals.length&&(je("rankBadge","\u7B2C "+i.rank+" / "+(i.rivals.length+1)),r.dataset.rank=String(i.rank));let o=i.course.timed,a=o&&i.remaining<8;je("time",o?Math.max(0,Math.ceil(i.remaining*10)/10).toFixed(1)+"s":Gs(i.time)),Be("time").classList.toggle("urgent",a);let l=Math.ceil(i.remaining);a&&l>0&&l<=5&&l!==m0&&(rn.event("urgent"),m0=l),je("km",Math.round(i.speed*3.6)),Be("speed").style.width=ct(i.speed/44)*100+"%",je("pearls",i.count),je("pearlMax",i.course.pearls),je("shellTotal",i.shells),je("percent",Math.floor(100*t)+"%"),Be("pointer").style.left=Be("doneLine").style.width=t*100+"%";let c=s?i.nitros>=1:i.energy===100,h=s&&c&&(i.jet>0||i.miniReady>0);Be("charge").classList.toggle("ready",c||i.surge>0||i.miniReady>0),Be("charge").classList.toggle("cww",i.cww>0||h);let u=Be("nitroPips");u.hidden=!s,s&&(u.children[0].classList.toggle("on",i.nitros>=1),u.children[1].classList.toggle("on",i.nitros>=2)),je("skill",i.cww>0?"CWW \u8D85\u55B7\uFF01":i.surge?"\u6C2E\u6C14\u52A0\u901F\u4E2D":h?"\u53EF\u63A5 CWW\uFF01":i.miniReady>0?"\u53CC\u55B7\u5C31\u7EEA":"\u6F6E\u6C50\u6C2E\u6C14"),je("energy",i.cww>0?i.cww.toFixed(1)+"s":i.surge?i.surge.toFixed(1)+"s":n+"%"),Be("fill").style.width=(i.cww>0?i.cww/2.45*100:i.surge?i.surge/3.25*100:n)+"%",je("fireHint",i.cww>0?"\u6781\u901F\u65E0\u654C \xB7 \u51B2\u7834\u4E00\u5207\u969C\u788D":i.surge?"\u518D\u63A5\u5C0F\u55B7/\u52A0\u901F\u5E26\u89E6\u53D1 CWW":h?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1 CWW \u8D85\u55B7\uFF01":i.miniReady>0?"\u7ACB\u523B\u6309\u7A7A\u683C\u89E6\u53D1\u53CC\u55B7\uFF01":c?p0?"\u70B9\u51FB\u91CA\u653E\u6C2E\u6C14":"\u6309\u7A7A\u683C\u91CA\u653E\u6C2E\u6C14":"\u7529\u5C3E\u6216\u538B\u52A0\u901F\u5E26\u79EF\u6512\u6C2E\u6C14");let f=i.drift>=fp,d=i.gold?"\u5B8C\u7F8E\uFF01\u677E\u5F00":f?"\u677E\u5F00\u52A0\u901F":i.drift?"\u7529\u5C3E\u84C4\u529B":i.driftCooldown?"\u7529\u5C3E\u51B7\u5374\u4E2D":"\u8F6C\u5411\u65F6\u6309\u4F4F\u7529\u5C3E";if(je("drift",d),je("slideBtn",f?"\u677E\u5F00":"\u7529\u5C3E"),Be("slideBtn").classList.toggle("gold",i.gold>0),Be("drift").style.color=i.gold?"#ffe480":f?"#8dffed":"#fff",Be("driftGauge").hidden=!i.drift,i.drift){let g=i.drift<sc?i.drift/sc*65:i.gold>0?65+25*(1-i.gold/dp):100;Be("needle").style.left=g+"%",Be("driftGauge").classList.toggle("gold",i.gold>0),je("driftPrompt",i.gold?"\u677E\u5F00\uFF01\u5B8C\u7F8E\u7529\u5C3E":f?"\u677E\u5F00\u52A0\u901F":"\u91D1\u8272\u533A\u677E\u5F00")}let m=p0?"\u62D6\u52A8\u63A7\u5236\u65B9\u5411":"WASD \u6216\u65B9\u5411\u952E",x=We==="count"?bs<=1.2?"GO \u77AC\u95F4\u6309\u7A7A\u683C\u6216 W \u89E6\u53D1\u5B8C\u7F8E\u8D77\u6B65\u55B7\uFF01":"\u51C6\u5907\u8D77\u8DD1 \xB7 "+oe.course.name:o?i.d<65?m+" \xB7 \u7A7F\u73AF\u7EED\u65F6\u5E76\u8D85\u8D8A\u5BF9\u624B":i.d<145?"\u538B\u8FC7\u84DD\u91D1\u52A0\u901F\u5E26\u6216\u5F39\u8DF3\u6C34\u6BCD\u62A2\u5360\u9AD8\u7A7A\u8FD1\u9053":i.d<225?"\u5C0F\u55B7\u671F\u95F4\u6309 Space \u53EF\u89E6\u53D1 CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"":i.d<65?m+" \xB7 \u7529\u5C3E\u677E\u624B\u89E6\u53D1\u5C0F\u55B7\uFF0C\u518D\u6309 Space \u53CC\u55B7":i.d<145?"\u538B\u8FC7\u6D0B\u6D41\u52A0\u901F\u5E26\u4E0E\u5F39\u8DF3\u6C34\u6BCD\u51B2\u523A\u8D85\u8F66":i.d<225?"\u5C0F\u55B7/\u52A0\u901F\u5E26\u4E2D\u6309 Space \u91CA\u653E CWW \u6F6E\u6C50\u8D85\u55B7\uFF01":"";if(je("lesson",i.drift||!Be("expedition").hidden?"":x),Dn&&Ro&&i.time>1){let g=Vu(Dn,1,i.d),p=i.time-g.time;je("delta",Math.abs(p)<.005?"\u4E0E\u6700\u4F73\u5E7B\u5F71\u5E76\u5217":(p>0?"\u843D\u540E ":"\u9886\u5148 ")+Math.abs(p).toFixed(2)+" s"),Be("delta").style.color=p>0?"#ffe3aa":"#99ffed"}else je("delta",o?"\u7528\u65F6 "+Gs(i.time):"")}var QS={w:"KeyW",a:"KeyA",s:"KeyS",d:"KeyD"},ew=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","ShiftLeft","ShiftRight"]);function Ex(i){return i.code?i.code:QS[i.key?.toLowerCase()]||i.key||""}function tw(i){if(i.metaKey||i.altKey||i.ctrlKey||Be("treasureBook").open)return;if(We==="haven"){Ht.keyboard(i);return}let e=Ex(i);if((e==="Space"||e==="KeyW"||e==="ArrowUp")&&We==="count"&&bs<=.45){i.preventDefault(),i.repeat||(rn.unlock(),oe.launch());return}if(e==="Space"&&We==="live"){i.preventDefault(),i.repeat||(rn.unlock(),oe.time<=.48&&!oe.launched?oe.launch():oe.boost());return}let t=document.activeElement;if(!(We==="style"&&t?.tagName==="INPUT"&&e!=="Escape"&&e!=="Enter")&&!((e==="Enter"||e==="Space")&&t?.tagName==="BUTTON"&&!(e==="Enter"&&t.closest(".tracks")))&&(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Enter"].includes(e)&&i.preventDefault(),ew.has(e)&&Xa.add(e),!i.repeat)){if(Xa.add(e),We==="home"&&(e==="ArrowLeft"||e==="ArrowRight")){let n=Math.max(0,Wa.indexOf(oe.course));Js(Wa[(n+(e==="ArrowLeft"?Wa.length-1:1))%Wa.length]),document.activeElement?.blur();return}if(e==="KeyM"){wx();return}if(e==="Escape"||e==="KeyP")We==="live"||We==="count"?Ec():We==="pause"?g0():We==="help"?wn(qa):We==="style"?yf(!1):We==="over"&&wn("home");else if(e==="Enter"||e==="Space")rn.unlock(),We==="home"||We==="over"?ja():We==="pause"?g0():We==="help"?wn(qa):We==="style"&&yf(!0);else if(We==="style"){if(e==="KeyV"&&wf(Sc[(Sc.indexOf(px)+1)%Sc.length]),!Sf.wearing)return;(e==="ArrowUp"||e==="ArrowDown")&&x0(!0,Tr+(e==="ArrowUp"?-1:1)),(e==="ArrowLeft"||e==="ArrowRight")&&x0(!1,wr+(e==="ArrowLeft"?-1:1))}}}function Rx(i){let e=ct(Math.min(innerWidth,innerHeight)*.118,42,83),{x:t,y:n,ax:s,ay:r}=Jg(Ji,i.clientX,i.clientY,e);if(vf=s,bf=r,i.pointerType==="touch"){let o=Be("stick");Object.assign(o.style,{display:"block",left:Ji.x+"px",top:Ji.y+"px"}),o.firstElementChild.style.transform="translate("+t*30+"px,"+n*30+"px)"}}window.addEventListener("pointerdown",i=>{i.target.closest("button,.outfits")||i.button!==0||(We==="style"&&(Zi={id:i.pointerId,x:i.clientX,spin:vt.fitting?vt.fitTurn:vt.spin}),(We==="live"||We==="count")&&!Ji&&(Ji={id:i.pointerId,x:i.clientX,y:i.clientY},i.target.setPointerCapture?.(i.pointerId),Rx(i)))});window.addEventListener("pointermove",i=>{Zi&&Zi.id===i.pointerId&&(vt.fitting?vt.fitTurn=Zi.spin+(Zi.x-i.clientX)*Math.PI*2/innerWidth:vt.spin=Zi.spin+(Zi.x-i.clientX)*6.28/innerWidth),Ji&&Ji.id===i.pointerId&&Rx(i)});for(let i of["pointerup","pointercancel"])window.addEventListener(i,e=>{Zi&&Zi.id===e.pointerId&&(Zi=null),Ji&&Ji.id===e.pointerId&&(Ji=null,vf=bf=0,Be("stick").style.display="none"),e.pointerId===Ya&&(Ya=!1,Be("slideBtn").style.background="")});Be("slideBtn").addEventListener("pointerdown",i=>{Ya===!1&&(i.currentTarget.setPointerCapture(i.pointerId),Ya=i.pointerId,Be("slideBtn").style.background="#078499")});document.addEventListener("keydown",tw);document.addEventListener("keyup",i=>Xa.delete(Ex(i)));window.addEventListener("resize",yx);window.addEventListener("blur",()=>{_x(),Ec()});document.addEventListener("visibilitychange",()=>{document.hidden&&Ec(),wc=performance.now()});var vc=(i,e)=>+(Xa.has(i)||Xa.has(e)),df=kn(517),ux=Array.from({length:78},()=>[df(),df(),.41+1.51*df(),df()]);function nw(){let i=innerWidth,e=innerHeight;if(hn.clearRect(0,0,i,e),hn.globalCompositeOperation="lighter",We==="home")for(let[t,n,s,r]of ux){let o=t*i+13*Math.sin(bc*.72+r*31),a=(n+10+1-bc*.022*s)%1*e,l=(.52+.38*Math.sin(12*r+bc*s))*(t<.38||t>.7?.7:.28);hn.fillStyle="rgba(203,249,255,"+l+")",hn.beginPath(),hn.arc(o,a,s*1.12,0,6.29),hn.fill(),r<.18&&(hn.strokeStyle="rgba(255,253,197,"+l*.87+")",hn.lineWidth=1,hn.beginPath(),hn.moveTo(o-3*s,a),hn.lineTo(o+3*s,a),hn.moveTo(o,a-4*s),hn.lineTo(o,a+4*s),hn.stroke())}else if(We==="live"){let t=vt.pow,n=ct((oe.hit-.83)/.66),s=t+.17*ct(oe.speed/19);for(let[r,o,a,l]of ux){let c=r*6.2832,h=(o+bc*(a*.73))%1,u=Math.cos(c)*i*.59,f=Math.sin(c)*e*.67,d=.51+.63*h;hn.lineWidth=a*1.24,hn.strokeStyle="rgba(192,250,255,"+.53*Math.sin(h*3.1416)*s*l+")",hn.beginPath(),hn.moveTo(i*.5+u*d,e*.42+f*d),hn.lineTo(i*.5+u*(d+s*.22),e*.42+f*(d+s*.22)),hn.stroke()}Be("flash").style.opacity=n||t*.69,Be("flash").style.background="radial-gradient(ellipse,transparent 47%,"+(n?"#ff385fbb":gs[mi].light+"99")+" 100%)"}}function Cx(i){let e=ct((i-wc)*.001,0,.16);if(wc=i,bc+=e,mf+=e,We==="count"&&(bs-=e,bs<=0&&(bs=0,wn("live"),e=0),y0(),b0()),We==="live"){mf>1&&Be("countdown").textContent&&je("countdown","");let t=ct(vc("KeyD","ArrowRight")-vc("KeyA","ArrowLeft")+vf,-1,1),n=ct(vc("KeyW","ArrowUp")-vc("KeyS","ArrowDown")+bf,-1,1),s=!!Ya||vc("ShiftLeft","ShiftRight");for(pf+=e;pf>=1/120&&!oe.done;)oe.tick(1/120,t,n,s),pf-=1/120;y0(),e>.029?_c++:_c=Math.max(0,_c-1),_c>47&&vt.quality>.58&&(vt.quality*=.82,vt.resize(),_c=0)}(We==="live"||We==="count"||We==="style"||We==="home"&&vt||We==="over"&&mf<1.8)&&vt.render(oe,e,We,Ro?Dn:null,bs),We==="haven"&&Ht.frame(e),rn.update(We==="live",oe.speed,oe.section),(We==="live"||We==="home")&&nw(),requestAnimationFrame(Cx)}Js(gx(),!1);wn("home");Sx();yx();requestAnimationFrame(Cx);})();
